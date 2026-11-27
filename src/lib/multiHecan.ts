import {
  buildMingluCrossResonanceSummary,
  evaluateBaziZiweiCorroboration,
  formatCorroborationSection,
  formatCrossSystemBalanceSection,
} from 'mingyu-v2';
import { runV2, type V2CalculateResult } from './mingyuV2';
import { toV2AstroBirth, toV2BaziBirthOrRange, toV2QimenLifetimeBirth, toV2QizhengBirth, type BirthForm } from './v2Birth';

export type HecanSystemId =
  | 'bazi'
  | 'ziwei'
  | 'astrolabe'
  | 'qizheng'
  | 'qimen-lifetime'
  | 'bazhai';

export interface HecanSystemMeta {
  id: HecanSystemId;
  label: string;
  shortLabel: string;
  needsKnownTime: boolean;
  supportsFlowYear: boolean;
  supportsSitMountain?: boolean;
}

export const HECAN_SYSTEMS: ReadonlyArray<HecanSystemMeta> = [
  { id: 'bazi', label: '八字', shortLabel: '八字', needsKnownTime: false, supportsFlowYear: true },
  { id: 'ziwei', label: '紫微斗数', shortLabel: '紫微', needsKnownTime: false, supportsFlowYear: true },
  { id: 'astrolabe', label: '西洋星盘', shortLabel: '星盘', needsKnownTime: true, supportsFlowYear: true },
  { id: 'qizheng', label: '七政四余', shortLabel: '七政', needsKnownTime: true, supportsFlowYear: true },
  { id: 'qimen-lifetime', label: '奇门终身局', shortLabel: '奇门终身', needsKnownTime: true, supportsFlowYear: false },
  { id: 'bazhai', label: '八宅命卦', shortLabel: '八宅', needsKnownTime: false, supportsFlowYear: false, supportsSitMountain: true },
];

export const DEFAULT_HECAN_SYSTEMS: readonly HecanSystemId[] = ['bazi', 'ziwei'];

export interface MultiHecanRequest {
  birth: BirthForm;
  systems: readonly HecanSystemId[];
  question: string;
  flowYear?: number;
  sitMountain?: string;
  includeClassics?: boolean;
  outputLanguage?: string;
}

export interface MultiHecanEntry {
  systemId: HecanSystemId;
  label: string;
  result: V2CalculateResult;
  skippedReason?: string;
}

export interface MultiHecanResult {
  systems: HecanSystemId[];
  entries: MultiHecanEntry[];
  skipped: Array<{ systemId: HecanSystemId; label: string; reason: string }>;
  corroborationMarkdown: string;
  resonanceMarkdown: string;
  combinedPrompt: string;
}

function isExactBirth(birth: BirthForm) {
  return (birth.clockKind ?? 'exact') === 'exact';
}

export async function runMultiHecan(request: MultiHecanRequest): Promise<MultiHecanResult> {
  const uniqueSystems = [...new Set(request.systems)];
  if (uniqueSystems.length < 2) {
    throw new Error('多盘合参请至少选择两个术数体系。');
  }

  const question = request.question.trim() || '请综合交叉验证所选命盘体系的共同指向与差异。';
  const entries: MultiHecanEntry[] = [];
  const skipped: Array<{ systemId: HecanSystemId; label: string; reason: string }> = [];
  const flowYear = request.flowYear;

  for (const sysId of uniqueSystems) {
    const meta = HECAN_SYSTEMS.find((item) => item.id === sysId)!;
    if (meta.needsKnownTime && !isExactBirth(request.birth)) {
      skipped.push({ systemId: sysId, label: meta.label, reason: '需要精确出生时分秒，当前案例出生时间未定。' });
      continue;
    }

    try {
      let res: V2CalculateResult;
      if (sysId === 'bazi') {
        res = await runV2('bazi', {
          question,
          gender: request.birth.gender,
          ...toV2BaziBirthOrRange(request.birth),
          ...(flowYear && isExactBirth(request.birth) ? { referenceTime: `${flowYear}-06-15T12:00:00+08:00` } : {}),
          ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
          prompt: { includeClassics: request.includeClassics ?? true, detailMode: 'compact' },
        });
      } else if (sysId === 'ziwei') {
        const normalizedBirth = request.birth.clockKind === 'range'
          ? { ...request.birth, clockKind: 'unknown' as const }
          : request.birth;
        res = await runV2('ziwei', {
          question,
          gender: request.birth.gender,
          ...toV2BaziBirthOrRange(normalizedBirth),
          ...(flowYear && isExactBirth(normalizedBirth) ? { referenceTime: `${flowYear}-06-15T12:00:00+08:00` } : {}),
          ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
          prompt: { includeClassics: request.includeClassics ?? true },
        });
      } else if (sysId === 'astrolabe') {
        res = await runV2('astrolabe', {
          question,
          birth: toV2AstroBirth(request.birth),
          ...(flowYear ? { transitAt: `${flowYear}-06-15T12:00:00Z`, scope: 'full' } : {}),
          ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
          prompt: { includeClassics: request.includeClassics ?? true },
        });
      } else if (sysId === 'qizheng') {
        res = await runV2('qizheng', {
          question,
          birth: toV2QizhengBirth(request.birth),
          ...(flowYear ? { gender: request.birth.gender, flow: { kind: 'year', year: flowYear } } : {}),
          ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
          prompt: { includeClassics: request.includeClassics ?? true },
        });
      } else if (sysId === 'qimen-lifetime') {
        res = await runV2('qimen-lifetime', {
          question,
          name: request.birth.name || undefined,
          birth: toV2QimenLifetimeBirth(request.birth),
          gender: request.birth.gender,
          ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
          prompt: { includeClassics: request.includeClassics ?? true, detailMode: 'compact' },
        });
      } else {
        const birthParts = request.birth.date.split('-').map(Number);
        const [hour, minute] = request.birth.time.split(':').map(Number);
        res = await runV2('bazhai', {
          question,
          person: {
            kind: 'birth',
            year: birthParts[0] || 1990,
            month: birthParts[1] || 6,
            day: birthParts[2] || 15,
            gender: request.birth.gender,
            clock: { hour: Number.isFinite(hour) ? hour : 12, minute: Number.isFinite(minute) ? minute : 0, second: 0 },
          },
          ...(request.sitMountain ? { house: { kind: 'mountain', sitMountain: request.sitMountain } } : {}),
          ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
          prompt: { includeClassics: request.includeClassics ?? true },
        });
      }
      entries.push({ systemId: sysId, label: meta.label, result: res });
    } catch (error) {
      skipped.push({
        systemId: sysId,
        label: meta.label,
        reason: error instanceof Error ? error.message : `${meta.label}排盘跳过`,
      });
    }
  }

  let corroborationMarkdown = '';
  const baziEntry = entries.find((e) => e.systemId === 'bazi');
  const ziweiEntry = entries.find((e) => e.systemId === 'ziwei');
  if (baziEntry && ziweiEntry) {
    try {
      const baziChart = (baziEntry.result.data as { chart?: unknown })?.chart;
      const zwNatal = (ziweiEntry.result.data as { natal?: unknown })?.natal;
      if (baziChart && zwNatal) {
        const corr = evaluateBaziZiweiCorroboration(
          baziChart as Parameters<typeof evaluateBaziZiweiCorroboration>[0],
          zwNatal as Parameters<typeof evaluateBaziZiweiCorroboration>[1],
        );
        corroborationMarkdown = [
          formatCorroborationSection(corr),
          formatCrossSystemBalanceSection(corr),
        ].filter(Boolean).join('\n\n');
      }
    } catch {
      // 忽略未知时段未生成单盘交叉的条件。
    }
  }

  let resonanceMarkdown = '';
  try {
    const resInput: Record<string, unknown> = {};
    for (const entry of entries) {
      if (entry.systemId === 'bazi') resInput.bazi = entry.result.data;
      if (entry.systemId === 'ziwei') resInput.ziwei = entry.result.data;
      if (entry.systemId === 'astrolabe') resInput.astrolabe = entry.result.data;
      if (entry.systemId === 'qizheng') resInput.qizheng = entry.result.data;
      if (entry.systemId === 'qimen-lifetime') resInput.qimenLifetime = entry.result.data;
      if (entry.systemId === 'bazhai') resInput.bazhai = entry.result.data;
    }
    const resonance = buildMingluCrossResonanceSummary(resInput as Parameters<typeof buildMingluCrossResonanceSummary>[0]);
    if (resonance && typeof resonance === 'object') {
      const lines = (resonance as { summaryLines?: string[]; lines?: string[] }).summaryLines
        || (resonance as { lines?: string[] }).lines
        || [];
      if (lines.length) resonanceMarkdown = `【跨盘共振摘要】\n${lines.join('\n')}`;
    }
  } catch {
    // 跨盘摘要按可用系统尽最大可能输出。
  }

  const combinedPrompt = [
    ...entries.map((e) => `【${e.label}】\n${e.result.prompt?.text || ''}`),
    corroborationMarkdown,
    resonanceMarkdown,
    skipped.length ? `【跳过体系】\n${skipped.map((s) => `${s.label}：${s.reason}`).join('\n')}` : '',
    `【合参任务】\n请综合以上 ${entries.length} 套已排术数体系，对比相互印证的强信号与各自侧重点，结合问题作答：\n${question}`,
  ].filter(Boolean).join('\n\n');

  return {
    systems: uniqueSystems,
    entries,
    skipped,
    corroborationMarkdown,
    resonanceMarkdown,
    combinedPrompt,
  };
}
