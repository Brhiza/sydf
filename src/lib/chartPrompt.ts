import {
  evaluateBaziZiweiCorroboration,
  formatCorroborationSection,
  formatCrossSystemBalanceSection,
} from 'mingyu-v2';
import { compactReadingPrompt } from './aiPrompt';
import type { QizhengChartData, ReadingResult, ZiweiChartData } from './divination';
import { repromptV2, type V2CalculateResult } from './mingyuV2';
import { appendPromptSchoolGuidance } from './promptSchools';
import { loadV2Rules } from './v2Rules';

export type ChartPromptKind = 'bazi' | 'ziwei' | 'astrolabe' | 'qizheng';

export interface BaziFortuneRequest {
  scope: 'natal' | 'full' | 'dayun' | 'year' | 'month' | 'day' | 'hour';
  cycleIndex?: number;
  year?: number;
  ganZhi?: string;
}

export interface ChartReadingPromptOptions {
  question?: string;
  baziFortune?: BaziFortuneRequest | null;
  currentTime?: Date;
  schools?: readonly string[];
  includeClassics?: boolean;
  outputLanguage?: string;
  detailMode?: 'compact' | 'full';
}

function includesAny(value: string, keywords: readonly string[]) {
  return keywords.some((keyword) => value.includes(keyword));
}

export function inferBaziTopic(question: string): string {
  if (includesAny(question, ['换工作', '跳槽', '转岗', '离职'])) return 'job-change';
  if (includesAny(question, ['创业', '合伙开业'])) return 'startup-partnership';
  if (includesAny(question, ['投资', '合伙投资'])) return 'investment-partnership';
  if (includesAny(question, ['事业', '工作', '职业', '升职', '职场'])) return 'career';
  if (includesAny(question, ['财运', '财富', '收入', '赚钱', '资产'])) return 'wealth';
  if (includesAny(question, ['复合'])) return 'reconciliation-decision';
  if (includesAny(question, ['婚姻', '结婚', '姻缘', '配偶'])) return 'marriage';
  if (includesAny(question, ['感情', '恋爱', '关系'])) return 'relationship';
  if (includesAny(question, ['子女', '孩子', '生育', '求子'])) return 'children';
  if (includesAny(question, ['父母', '父亲', '母亲'])) return 'parents';
  if (includesAny(question, ['家庭', '六亲', '兄弟', '姐妹'])) return 'family';
  if (includesAny(question, ['健康', '疾病', '身体', '疾厄'])) return 'health';
  if (includesAny(question, ['考试', '上岸', '录取'])) return 'exam-landing';
  if (includesAny(question, ['学业', '学习', '读书'])) return 'study';
  if (includesAny(question, ['天赋', '擅长', '能力'])) return 'talent';
  if (includesAny(question, ['近况', '近期', '最近'])) return 'recent';
  return 'general';
}

export function inferBaziFortuneRequest(question: string, currentTime = new Date()): BaziFortuneRequest | null {
  const text = question.replace(/[\s，。！？、；：,.!?;:（）()【】\[\]“”"']/g, '');
  const currentYear = currentTime.getFullYear();
  if (
    includesAny(text, ['完整命书', '一生命书', '一生运势', '终身运势', '完整大运流年', '完整岁运', '一生大运', '终身大运', '未来几年', '未来数年'])
    || /未来[一二三四五六七八九十\d]+年/.test(text)
  ) {
    return { scope: 'full' };
  }
  const explicitYear = text.match(/(?:19|20|21)\d{2}年?/)?.[0];
  if (explicitYear) return { scope: 'year', year: Number(explicitYear.slice(0, 4)) };
  if (includesAny(text, ['明年'])) return { scope: 'year', year: currentYear + 1 };
  if (includesAny(text, ['后年'])) return { scope: 'year', year: currentYear + 2 };
  if (includesAny(text, ['去年'])) return { scope: 'year', year: currentYear - 1 };
  if (includesAny(text, ['前年'])) return { scope: 'year', year: currentYear - 2 };
  if (includesAny(text, ['今年', '本年', '当前流年', '本流年', '流年'])) return { scope: 'year', year: currentYear };
  if (includesAny(text, ['当前大运', '本大运', '这步大运', '大运'])) return { scope: 'dayun' };
  if (includesAny(text, ['本命', '原局', '命局', '先天'])) return { scope: 'natal' };
  return null;
}

function extractV2Result(result: unknown): V2CalculateResult | null {
  if (!result || typeof result !== 'object') return null;
  const record = result as { v2Result?: V2CalculateResult };
  return record.v2Result?.version ? record.v2Result : null;
}

function limitCombinedSection(value: string, maxLength = 12500) {
  if (value.length <= maxLength) return value;
  const sliced = value.slice(0, maxLength);
  const lastBreak = sliced.lastIndexOf('\n');
  return `${lastBreak > maxLength * 0.8 ? sliced.slice(0, lastBreak) : sliced}\n（其余低优先级明细已省略）`;
}

export async function buildChartReadingPromptAsync(
  kind: ChartPromptKind,
  result: ReadingResult,
  options: ChartReadingPromptOptions = {},
): Promise<string> {
  const rules = loadV2Rules();
  const question = options.question?.trim() || '请结合本次完整排盘分析核心格局与走势。';
  const outputLanguage = options.outputLanguage ?? rules.prompt.outputLanguage;
  const includeClassics = options.includeClassics ?? rules.prompt.includeClassics;
  const v2Result = extractV2Result(result);

  if (v2Result) {
    const requestedScope = options.baziFortune?.scope;
    const hasLocated = Boolean((v2Result.data as Record<string, unknown> | undefined)?.located);
    const resolvedScope = requestedScope
      ? (requestedScope === 'natal' || requestedScope === 'full' || hasLocated ? requestedScope : 'full')
      : undefined;
    const promptOverrides: Record<string, unknown> = {
      ...(options.schools?.length ? { schools: [...options.schools] } : {}),
      includeClassics,
      ...(options.detailMode ? { detailMode: options.detailMode } : {}),
      ...(kind === 'bazi' && resolvedScope ? { scope: resolvedScope } : {}),
      ...(kind === 'bazi' ? { topic: inferBaziTopic(question) } : {}),
    };
    const reprompted = await repromptV2(v2Result, question, {
      prompt: promptOverrides,
      outputLanguage,
    });
    return compactReadingPrompt(reprompted.prompt.text);
  }

  return buildChartReadingPrompt(kind, result, options);
}

export function buildChartReadingPrompt(
  kind: ChartPromptKind,
  result: ReadingResult,
  options: ChartReadingPromptOptions = {},
): string {
  const v2Result = extractV2Result(result);
  const baseText = v2Result?.prompt?.text
    || (typeof (result as { prompt?: unknown })?.prompt === 'string'
      ? String((result as { prompt?: unknown }).prompt)
      : '');
  if (baseText) {
    const withSchools = options.schools?.length
      ? appendPromptSchoolGuidance(baseText, kind, options.schools)
      : baseText;
    const withQuestion = options.question?.trim() && !withSchools.includes(options.question.trim())
      ? `${withSchools}\n\n【问题】\n${options.question.trim()}`
      : withSchools;
    return compactReadingPrompt(withQuestion);
  }

  const question = options.question?.trim() || '请结合命盘客观资料给出清晰解读。';
  return compactReadingPrompt(`【术数】\n${kind}\n\n【摘要】\n${JSON.stringify(result).slice(0, 4000)}\n\n【问题】\n${question}`);
}

export async function buildBaziZiweiCombinedPromptAsync(
  bazi: ReadingResult,
  ziwei: ZiweiChartData,
  options: ChartReadingPromptOptions & { baziSchools?: readonly string[]; ziweiSchools?: readonly string[] } = {},
): Promise<string> {
  const [baziPrompt, ziweiPrompt] = await Promise.all([
    buildChartReadingPromptAsync('bazi', bazi, { ...options, schools: options.baziSchools ?? options.schools }),
    buildChartReadingPromptAsync('ziwei', ziwei, { ...options, schools: options.ziweiSchools ?? options.schools }),
  ]);

  let corroborationText = '';
  try {
    const baziData = bazi as unknown as { chart?: unknown; pillars?: unknown; strength?: unknown; usefulGod?: unknown };
    const baziChart = (baziData.chart ?? baziData) as Parameters<typeof evaluateBaziZiweiCorroboration>[0];
    const zwChart = (ziwei.natal ?? ziwei) as Parameters<typeof evaluateBaziZiweiCorroboration>[1];
    if (baziChart?.pillars && zwChart?.palaces) {
      const corr = evaluateBaziZiweiCorroboration(baziChart, zwChart);
      corroborationText = [
        formatCorroborationSection(corr),
        formatCrossSystemBalanceSection(corr),
      ].filter(Boolean).join('\n\n');
    }
  } catch {
    // 非精确或残缺盘面不强行交叉比对。
  }

  return compactReadingPrompt([
    `【八字盘面】\n${limitCombinedSection(baziPrompt)}`,
    `【紫微盘面】\n${limitCombinedSection(ziweiPrompt)}`,
    corroborationText,
  ].filter(Boolean).join('\n\n'));
}

export function buildBaziZiweiCombinedPrompt(
  bazi: ReadingResult,
  ziwei: ZiweiChartData,
  options: ChartReadingPromptOptions & { baziSchools?: readonly string[]; ziweiSchools?: readonly string[] } = {},
): string {
  const baziPrompt = buildChartReadingPrompt('bazi', bazi, { ...options, schools: options.baziSchools ?? options.schools });
  const ziweiPrompt = buildChartReadingPrompt('ziwei', ziwei, { ...options, schools: options.ziweiSchools ?? options.schools });
  return compactReadingPrompt([
    `【八字盘面】\n${limitCombinedSection(baziPrompt)}`,
    `【紫微盘面】\n${limitCombinedSection(ziweiPrompt)}`,
  ].join('\n\n'));
}

export type { QizhengChartData };
