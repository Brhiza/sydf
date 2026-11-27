import type { Method as V2MethodId } from 'mingyu-v2';
import { compactReadingPrompt } from './aiPrompt';
import { repromptV2, runV2, type V2CalculateResult } from './mingyuV2';
import { appendPromptSchoolGuidance, getPromptSchoolMethod } from './promptSchools';
import {
  getBirthCalendarInfo,
  parseBirthDateParts,
  toV2AstroBirth,
  toV2BaziBirthOrRange,
  toV2QizhengBirth,
  wholeSecondIsoNow,
  type BirthCalendarInfo,
  type BirthForm,
} from './v2Birth';
import { loadV2Rules } from './v2Rules';

export type { BirthCalendarInfo, BirthForm };
export { getBirthCalendarInfo };

export type DivinationKind =
  | 'meihua'
  | 'liuyao'
  | 'ssgw'
  | 'zhuge'
  | 'xiaoliuren'
  | 'jinkoujue'
  | 'qimen'
  | 'qimen-lifetime'
  | 'liuren'
  | 'taiyi'
  | 'wuyun-liuqi'
  | 'huangji-jingshi'
  | 'almanac'
  | 'bazi'
  | 'astrolabe'
  | 'qizheng'
  | 'ziwei'
  | 'bazi-ziwei'
  | 'bazi-reverse'
  | 'bazhai'
  | 'xuankong'
  | 'residential'
  | 'minglu'
  | 'zhouyi'
  | 'calendar'
  | 'random-divination';

export interface ZiweiStarItem {
  name: string;
  type?: string;
  scope?: string;
  brightness?: string;
  mutagen?: string;
}

export interface ZiweiPalaceItem {
  index: number;
  name: string;
  isBodyPalace: boolean;
  isOriginalPalace?: boolean;
  heavenlyStem: string;
  earthlyBranch: string;
  majorStars: ZiweiStarItem[];
  minorStars: ZiweiStarItem[];
  adjectiveStars: ZiweiStarItem[];
  changsheng12?: string;
  boshi12?: string;
  jiangqian12?: string;
  suiqian12?: string;
  decadal?: { range: [number, number]; heavenlyStem: string; earthlyBranch: string };
  ages?: number[];
  flyingTransformations?: Array<{
    mutagen: string;
    star: string;
    targetIndex: number;
    targetName: string;
    targetBranch: string;
    relation: string;
  }>;
}

export interface ZiweiChartData {
  kind: 'ziwei';
  input?: Record<string, unknown>;
  basis?: Record<string, unknown>;
  natal?: {
    solarDate: string;
    lunarDate: string;
    chineseDate: string;
    time: string;
    timeRange: string;
    sign?: string;
    zodiac?: string;
    soulBranch: string;
    bodyBranch: string;
    soul: string;
    body: string;
    fiveElementsClass: string;
    palaces: ZiweiPalaceItem[];
    patterns?: Array<{ name: string; description?: string; level?: string }>;
  };
  reference?: Record<string, unknown>;
  unknown?: Record<string, unknown>;
  candidates?: Array<Record<string, unknown>>;
  limitations?: string[];
  prompt?: string;
  ziweiFortuneScope?: ZiweiFortuneRequest['scope'];
  fortuneDate?: string;
  birth: {
    name: string;
    gender: 'male' | 'female';
    date: string;
    time: string;
    locationName: string;
  };
  calendar: BirthCalendarInfo;
  v2Result?: V2CalculateResult;
  /** 兼容历史 UI 读取 */
  [key: string]: unknown;
}

export interface ZiweiFortuneRequest {
  scope: 'origin' | 'natal' | 'full' | 'decadal' | 'yearly' | 'monthly' | 'daily';
  year?: number;
  currentTime?: Date;
}

export interface QizhengChartData {
  kind: 'qizheng';
  input?: Record<string, unknown>;
  basis?: Record<string, unknown>;
  mansionModel?: Record<string, unknown>;
  mansionBoundaries?: Array<Record<string, unknown>>;
  stars: Array<{
    name: string;
    kind?: string;
    key?: string;
    longitude: number;
    retrograde?: boolean;
    xiu: string;
    xiuDegree: number;
    sevenStar?: string;
    signIndex: number;
    signBranch?: string;
    palace: string;
    dignity?: string;
    [key: string]: unknown;
  }>;
  mingGong: number;
  shenGong: number;
  mingZhu: string;
  mingDu?: unknown;
  twelvePalaces: Array<{
    signIndex: number;
    signBranch?: string;
    palace: string;
    [key: string]: unknown;
  }>;
  aspects?: Array<Record<string, unknown>>;
  shensha:
    | Array<{ name: string; value: string | string[]; [key: string]: unknown }>
    | { stars?: Array<{ name: string; value: string | string[] }>; basis?: unknown; limitation?: string; [key: string]: unknown };
  enNan?: unknown;
  illumination?: unknown;
  moonPhase?: unknown;
  flowing?: Record<string, unknown>;
  timeLords?: unknown;
  sky?: unknown;
  limitations?: string[];
  birth: {
    name: string;
    gender: 'male' | 'female';
    date: string;
    time: string;
    locationName: string;
  };
  calendar: BirthCalendarInfo;
  v2Result?: V2CalculateResult;
  [key: string]: unknown;
}

export type ReadingResult = Record<string, any>;

export interface DivinationOptions {
  question?: string;
  outputLanguage?: string;
  includeClassics?: boolean;
  schools?: string[];
  almanacTopic?: string;
  almanacStartDate?: string;
  almanacEndDate?: string;
  almanacWeekendPreference?: 'any' | 'prefer' | 'avoid';
  almanacTimePreferences?: Array<'work-hours' | 'morning' | 'afternoon'>;
  qimenScope?: 'hour' | 'day' | 'month' | 'year';
  qimenLayout?: 'zhuanpan' | 'feipan';
  qimenFeipanMode?: 'star-only' | 'all-fly';
  qimenJuMethod?: 'chaibu' | 'zhirun' | 'maoshan';
  qimenCenterPalace?: 'kun2' | 'yang-gen8-yin-kun2';
  taiyiScope?: 'year' | 'month' | 'day' | 'hour';
  taiyiYear?: number;
  wuyunYear?: number;
  huangjiMode?: 'year' | 'date';
  huangjiYear?: number;
  huangjiDate?: Date;
  liurenGuiRenTable?: 'jia-wu-geng-chou-wei' | 'jia-yang-wu-geng-niu';
  liuyaoZiHourMode?: '23:00' | '00:00';
  xiaoliurenRule?: 'common' | 'duoneng';
  xiaoliurenZiHourMode?: '00:00' | '23:00';
  xiaoliurenLeapMonthMode?: 'same' | 'next' | 'split-15';
  range?: { start: string; end: string };
}

export interface LiuyaoCoinThrow {
  coins: [2 | 3, 2 | 3, 2 | 3];
  total: 6 | 7 | 8 | 9;
}

export type CastingMode = 'auto' | 'manual' | 'specified';
export type CastingPreference = Exclude<CastingMode, 'specified'>;
export type CastingDivinationKind = 'meihua' | 'liuyao' | 'xiaoliuren' | 'jinkoujue' | 'qimen' | 'liuren' | 'taiyi';

export interface CompatibilityRecordData {
  type: string;
  primaryCaseId: string;
  partnerCaseId: string;
  primaryLabel: string;
  partnerLabel: string;
  reading: {
    summary: string;
    data: unknown;
    prompt?: string;
    method: string;
    v2Result?: V2CalculateResult;
  };
}

export interface ReadingRecord {
  caseId?: string | null;
  profile?: Partial<import('./ai').AiProfileContext> | null;
  id: string;
  kind: DivinationKind;
  methodLabel: string;
  question: string;
  createdAt: number;
  result: ReadingResult;
  relatedResults?: Array<{
    kind: DivinationKind;
    result: ReadingResult;
  }>;
  context?: {
    label: string;
    date: string;
    time: string;
    locationName: string;
  };
  compatibility?: CompatibilityRecordData;
  interpretation?: string;
  interpretationError?: string;
}

export interface ToolMeta {
  label: string;
  eyebrow: string;
  description: string;
  icon: string;
  accent: string;
  group: '常用' | '古法' | '命盘' | '择日' | '参考';
  needsBirth?: boolean;
}

export const kindMeta: Record<DivinationKind, ToolMeta> = {
  meihua: { label: '梅花易数', eyebrow: '多法起卦', description: '从当下的时间与数字里寻找脉络。', icon: '梅', accent: 'terracotta', group: '常用' },
  liuyao: { label: '六爻', eyebrow: '手动摇卦', description: '看事情的发展、变化与可行方向。', icon: '爻', accent: 'indigo', group: '常用' },
  ssgw: { label: '三山国王灵签', eyebrow: '抽签掷杯', description: '让一支签回应此刻的犹豫。', icon: '签', accent: 'gold', group: '常用' },
  zhuge: { label: '诸葛神数', eyebrow: '文字 · 数字 · 铜钱', description: '三字取数、三数求签与孔明五枚铜钱三十二课。', icon: '葛', accent: 'amber', group: '常用' },
  xiaoliuren: { label: '小六壬', eyebrow: '六宫掌诀', description: '以月、日、时或三数推看眼前吉凶。', icon: '六', accent: 'green', group: '古法' },
  jinkoujue: { label: '金口诀', eyebrow: '四位起课', description: '以人元、贵神、将神、地分取象。', icon: '金', accent: 'amber', group: '古法' },
  qimen: { label: '奇门遁甲', eyebrow: '九宫排盘', description: '看时势、方位和行动节奏。', icon: '奇', accent: 'blue', group: '古法' },
  'qimen-lifetime': { label: '奇门终身局', eyebrow: '终身九宫', description: '按出生时刻推算终身奇门与阶段运势。', icon: '终', accent: 'blue', group: '命盘', needsBirth: true },
  liuren: { label: '大六壬', eyebrow: '四课三传', description: '从四课三传观察事情如何推进。', icon: '壬', accent: 'teal', group: '古法' },
  taiyi: { label: '太乙神数', eyebrow: '年 · 月 · 日 · 时四计', description: '以太乙、主客定算观察不同时间层次。', icon: '乙', accent: 'plum', group: '古法' },
  'wuyun-liuqi': { label: '五运六气', eyebrow: '年度气运', description: '查看一年的中运、司天在泉与六步气候节奏。', icon: '气', accent: 'teal', group: '古法' },
  'huangji-jingshi': { label: '皇极经世', eyebrow: '元会运世', description: '从值年卦及月、日、时卦与坐标历元观察时势。', icon: '皇', accent: 'gold', group: '古法' },
  almanac: { label: '黄历择日', eyebrow: '日期筛选', description: '比较未来几天适合做什么事。', icon: '历', accent: 'orange', group: '择日' },
  bazi: { label: '八字排盘', eyebrow: '出生资料', description: '查看四柱、旺衰用神与岁运节奏。', icon: '命', accent: 'plum', group: '命盘', needsBirth: true },
  astrolabe: { label: '西洋星盘', eyebrow: '出生资料', description: '查看星体、宫位、相位与行运。', icon: '星', accent: 'sky', group: '命盘', needsBirth: true },
  qizheng: { label: '七政四余', eyebrow: '传统星命', description: '查看七政四余、二十八宿与命身十二宫。', icon: '政', accent: 'indigo', group: '命盘', needsBirth: true },
  ziwei: { label: '紫微斗数', eyebrow: '十二宫盘', description: '查看命宫、星曜、飞星与十二宫结构。', icon: '紫', accent: 'plum', group: '命盘', needsBirth: true },
  'bazi-ziwei': { label: '八字紫微合参', eyebrow: '双盘交叉', description: '八字与紫微同源交叉印证。', icon: '参', accent: 'plum', group: '命盘', needsBirth: true },
  'bazi-reverse': { label: '四柱反推', eyebrow: '干支溯源', description: '由已知四柱反推公历出生时间范围。', icon: '推', accent: 'teal', group: '参考' },
  bazhai: { label: '八宅命卦', eyebrow: '宅命相配', description: '计算个人命卦与八宅大游年方位。', icon: '宅', accent: 'green', group: '择日' },
  xuankong: { label: '玄空飞星', eyebrow: '九宫飞星', description: '下卦替卦与流年流月飞星推演。', icon: '玄', accent: 'indigo', group: '择日' },
  residential: { label: '住宅综合', eyebrow: '八宅 · 玄空', description: '整合宅主命卦与住宅坐向分析。', icon: '居', accent: 'green', group: '择日' },
  minglu: { label: '命录综合', eyebrow: '多维总览', description: '以八字为基础聚合多体系综合报告。', icon: '录', accent: 'gold', group: '命盘', needsBirth: true },
  zhouyi: { label: '周易经文', eyebrow: '六十四卦 · 十翼', description: '查询卦辞、爻辞、象传与十翼原文。', icon: '易', accent: 'terracotta', group: '参考' },
  calendar: { label: '天文历算', eyebrow: '节气 · 月相 · 光照', description: '查询精密节气交节、月相与时间尺度。', icon: '天', accent: 'sky', group: '参考' },
  'random-divination': { label: '随机起卦', eyebrow: '随缘起占', description: '自动抽取一种术数并直接完成起盘。', icon: '占', accent: 'gold', group: '常用' },
};

function toDateOnly(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function defaultQuestion(kind: DivinationKind, options?: DivinationOptions) {
  return options?.question?.trim() || `请解读本次${kindMeta[kind]?.label || '推演'}结果。`;
}

function wrapV2ChartData(v2Result: V2CalculateResult, extra: Record<string, unknown> = {}): ReadingResult {
  const data = (v2Result.data || {}) as Record<string, unknown>;
  const nestedChart = data.chart && typeof data.chart === 'object' ? (data.chart as Record<string, unknown>) : null;
  return {
    ...(nestedChart || {}),
    ...data,
    ...extra,
    v2Result,
    timestamp: Date.parse(v2Result.currentTime) || Date.now(),
  };
}

export async function runDivination(
  kind: DivinationKind,
  now = new Date(),
  birth?: BirthForm,
  options: DivinationOptions = {},
): Promise<ReadingResult> {
  const rules = loadV2Rules();
  const question = defaultQuestion(kind, options);
  const timeIso = wholeSecondIsoNow(now);
  const commonBase = {
    question,
    ...(options.outputLanguage ? { outputLanguage: options.outputLanguage } : {}),
  };
  const promptCommon = {
    ...(options.schools?.length ? { schools: options.schools } : {}),
    includeClassics: options.includeClassics ?? rules.prompt.includeClassics,
  };

  switch (kind) {
    case 'meihua':
      return wrapV2ChartData(await runV2('meihua', {
        ...commonBase,
        ...(options.range ? { range: options.range } : { divinationTime: timeIso }),
        meihua: { method: 'random' },
        prompt: promptCommon,
      }));
    case 'liuyao':
      return wrapV2ChartData(await runV2('liuyao', {
        ...commonBase,
        ...(options.range ? { range: options.range } : { divinationTime: timeIso }),
        liuyao: { method: 'time', ziHourMode: options.liuyaoZiHourMode ?? rules.liuyao.ziHourMode },
        prompt: promptCommon,
      }));
    case 'ssgw':
      return wrapV2ChartData(await runV2('ssgw', {
        ...commonBase,
        divinationTime: timeIso,
        ssgw: { method: 'random' },
        prompt: promptCommon,
      }));
    case 'xiaoliuren':
      return wrapV2ChartData(await runV2('xiaoliuren', {
        ...commonBase,
        divinationTime: timeIso,
        xiaoliuren: {
          rule: options.xiaoliurenRule ?? rules.xiaoliuren.rule,
          ziHourMode: options.xiaoliurenZiHourMode ?? rules.xiaoliuren.ziHourMode,
          leapMonthMode: options.xiaoliurenLeapMonthMode ?? rules.xiaoliuren.leapMonthMode,
        },
        prompt: promptCommon,
      }));
    case 'jinkoujue':
      return wrapV2ChartData(await runV2('jinkoujue', {
        ...commonBase,
        ...(options.range ? { range: options.range } : { divinationTime: timeIso }),
        jinkoujue: {
          method: 'time',
          guiRenTable: options.liurenGuiRenTable ?? rules.liuren.guiRenTable,
        },
        prompt: promptCommon,
      }));
    case 'qimen': {
      const scope = options.qimenScope ?? 'hour';
      const method = options.qimenLayout ?? 'zhuanpan';
      const juMethod = options.qimenJuMethod ?? rules.qimen.juMethod;
      return wrapV2ChartData(await runV2('qimen', {
        ...commonBase,
        ...(options.range ? { range: options.range } : { divinationTime: timeIso }),
        qimen: {
          method,
          ...(method === 'feipan' ? { feipanMode: options.qimenFeipanMode ?? rules.qimen.feipanMode } : {}),
          scope,
          ...(scope === 'hour' || scope === 'day' ? { juMethod } : {}),
          centerPalace: options.qimenCenterPalace ?? rules.qimen.centerPalace,
        },
        prompt: promptCommon,
      }));
    }
    case 'liuren':
      return wrapV2ChartData(await runV2('liuren', {
        ...commonBase,
        ...(options.range ? { range: options.range } : { divinationTime: timeIso }),
        liuren: { guiRenTable: options.liurenGuiRenTable ?? rules.liuren.guiRenTable },
        prompt: promptCommon,
      }));
    case 'taiyi': {
      const scope = options.taiyiScope ?? 'year';
      return wrapV2ChartData(await runV2('taiyi', {
        ...commonBase,
        ...(options.range && scope !== 'year' ? { range: options.range } : {}),
        taiyi: scope === 'year'
          ? { scope: 'year', year: options.taiyiYear ?? now.getFullYear() }
          : { scope, ...(options.range ? {} : { date: timeIso }) },
        prompt: promptCommon,
      }));
    }
    case 'wuyun-liuqi':
      return wrapV2ChartData(await runV2('wuyun-liuqi', {
        ...commonBase,
        wuyun: { year: options.wuyunYear ?? now.getFullYear() },
        prompt: promptCommon,
      }));
    case 'huangji-jingshi':
      return wrapV2ChartData(await runV2('huangji-jingshi', {
        ...commonBase,
        huangji: options.huangjiMode === 'date'
          ? { mode: 'datetime', date: wholeSecondIsoNow(options.huangjiDate ?? now) }
          : { mode: 'year', year: options.huangjiYear ?? now.getFullYear() },
        prompt: promptCommon,
      }));
    case 'almanac': {
      const startDate = options.almanacStartDate ?? toDateOnly(now);
      const endDate = options.almanacEndDate ?? toDateOnly(addDays(new Date(`${startDate}T12:00:00`), 6));
      const topic = options.almanacTopic ?? 'study';
      return wrapV2ChartData(await runV2('almanac', {
        ...commonBase,
        topic,
        ...(topic === 'custom' ? { customKeyword: '日常' } : {}),
        startDate,
        endDate,
        ...(options.almanacWeekendPreference ? { weekendPreference: options.almanacWeekendPreference } : {}),
        ...(options.almanacTimePreferences?.length ? { timePreferences: options.almanacTimePreferences } : {}),
        prompt: promptCommon,
      }));
    }
    case 'random-divination':
      return wrapV2ChartData(await runV2('random-divination', {
        ...commonBase,
      }));
    case 'bazi': {
      if (!birth) throw new Error('请先填写出生资料。');
      const v2Result = await runV2('bazi', {
        ...commonBase,
        gender: birth.gender,
        ...toV2BaziBirthOrRange(birth),
        ...((birth.clockKind ?? 'exact') === 'exact' ? { referenceTime: timeIso } : {}),
        rules: rules.bazi,
        prompt: { detailMode: 'compact', ...promptCommon },
      });
      return wrapV2ChartData(v2Result, {
        birth: {
          name: birth.name || '未命名',
          gender: birth.gender,
          date: birth.date,
          time: birth.time,
          locationName: birth.locationName,
        },
        calendar: getBirthCalendarInfo(birth),
      });
    }
    case 'astrolabe': {
      if (!birth) throw new Error('请先填写出生资料。');
      const v2Result = await runV2('astrolabe', {
        ...commonBase,
        birth: toV2AstroBirth(birth),
        options: {
          houseSystem: rules.astro.houseSystem,
          includeAsteroids: rules.astro.includeAsteroids,
        },
        prompt: promptCommon,
      });
      return wrapV2ChartData(v2Result, {
        birth: {
          name: birth.name || '未命名',
          gender: birth.gender,
          date: birth.date,
          time: birth.time,
          locationName: birth.locationName,
        },
        calendar: getBirthCalendarInfo(birth),
      });
    }
    case 'qizheng': {
      if (!birth) throw new Error('请先填写出生资料。');
      const v2Result = await runV2('qizheng', {
        ...commonBase,
        birth: toV2QizhengBirth(birth),
        options: {
          mingGongMethod: rules.qizheng.mingGongMethod,
          nodeModel: rules.qizheng.nodeModel,
        },
        prompt: {
          includeStarMeanings: rules.qizheng.includeStarMeanings,
          ...promptCommon,
        },
      });
      return wrapV2ChartData(v2Result, {
        kind: 'qizheng',
        birth: {
          name: birth.name || '未命名',
          gender: birth.gender,
          date: birth.date,
          time: birth.time,
          locationName: birth.locationName,
        },
        calendar: getBirthCalendarInfo(birth),
      });
    }
    case 'ziwei':
      if (!birth) throw new Error('请先填写出生资料。');
      return await runZiweiChart(birth, { scope: 'full' });
    case 'bazi-ziwei': {
      if (!birth) throw new Error('请先填写出生资料。');
      const normalized = birth.clockKind === 'range' ? { ...birth, clockKind: 'unknown' as const } : birth;
      const v2Result = await runV2('bazi-ziwei', {
        ...commonBase,
        gender: normalized.gender,
        ...toV2BaziBirthOrRange(normalized),
        ziweiRules: rules.ziwei,
      });
      return wrapV2ChartData(v2Result);
    }
    default: {
      const methodId = kind as V2MethodId;
      return wrapV2ChartData(await runV2(methodId, { ...commonBase }));
    }
  }
}

export interface DivinationReadingPromptOptions {
  question?: string;
  schools?: readonly string[];
  includeClassics?: boolean;
  outputLanguage?: string;
  topicId?: string;
  subtopicId?: string;
  scope?: string;
}

export async function buildDivinationReadingPrompt(
  kind: DivinationKind,
  result: ReadingResult,
  options: DivinationReadingPromptOptions = {},
): Promise<string> {
  if (kind === 'bazi' || kind === 'ziwei' || kind === 'astrolabe' || kind === 'qizheng') return '';
  const question = options.question?.trim() || defaultQuestion(kind);
  const rules = loadV2Rules();
  const v2Result = result?.v2Result as V2CalculateResult | undefined;
  const schools = options.schools || [];
  const schoolMethod = getPromptSchoolMethod(kind);

  if (v2Result?.version) {
    const promptOverrides: Record<string, unknown> = {
      ...(schools.length ? { schools: [...schools] } : {}),
      includeClassics: options.includeClassics ?? rules.prompt.includeClassics,
      ...(options.topicId ? { topicId: options.topicId } : {}),
      ...(options.subtopicId ? { subtopicId: options.subtopicId } : {}),
      ...(options.scope ? { scope: options.scope } : {}),
    };
    const reprompted = await repromptV2(v2Result, question, {
      prompt: promptOverrides,
      outputLanguage: options.outputLanguage ?? rules.prompt.outputLanguage,
    });
    return compactReadingPrompt(reprompted.prompt.text);
  }

  const fallback = typeof result?.prompt === 'string'
    ? result.prompt
    : `【术数】\n${kindMeta[kind]?.label || kind}\n\n【摘要】\n${formatReadingSummary(kind, result)}\n\n【问题】\n${question}`;
  return compactReadingPrompt(schoolMethod ? appendPromptSchoolGuidance(fallback, schoolMethod, schools) : fallback);
}

export async function runManualLiuyao(coinThrows: readonly LiuyaoCoinThrow[], now = new Date()): Promise<ReadingResult> {
  const rules = loadV2Rules();
  return wrapV2ChartData(await runV2('liuyao', {
    question: '手动摇六爻占问',
    divinationTime: wholeSecondIsoNow(now),
    liuyao: {
      method: 'coins',
      coinThrows: coinThrows.map((t) => ({ coins: [...t.coins], total: t.total })),
      ziHourMode: rules.liuyao.ziHourMode,
    },
    prompt: { includeClassics: rules.prompt.includeClassics },
  }));
}

export async function runSpecifiedLiuyao(yaos: readonly (6 | 7 | 8 | 9)[], now = new Date()): Promise<ReadingResult> {
  if (yaos.length !== 6) throw new Error('请依初爻至上爻填写六个爻值。');
  const rules = loadV2Rules();
  return wrapV2ChartData(await runV2('liuyao', {
    question: '指定爻象六爻占问',
    divinationTime: wholeSecondIsoNow(now),
    liuyao: {
      method: 'manual',
      yaos: [...yaos],
      ziHourMode: rules.liuyao.ziHourMode,
    },
    prompt: { includeClassics: rules.prompt.includeClassics },
  }));
}

export async function runYarrowLiuyao(yarrowSplits?: readonly number[], now = new Date()): Promise<ReadingResult> {
  const rules = loadV2Rules();
  return wrapV2ChartData(await runV2('liuyao', {
    question: '大衍蓍草起卦占问',
    divinationTime: wholeSecondIsoNow(now),
    liuyao: {
      method: 'yarrow',
      ...(yarrowSplits?.length === 18 ? { yarrowSplits: [...yarrowSplits] } : {}),
      ziHourMode: rules.liuyao.ziHourMode,
    },
    prompt: { includeClassics: rules.prompt.includeClassics },
  }));
}

export async function runConfiguredMeihua(
  method: 'time' | 'number' | 'sound' | 'character' | 'direction' | 'random',
  config?: number | {
    number?: number;
    soundCount?: number;
    characterText?: string;
    characterCount?: number;
    characterTones?: number[];
    characterStrokeCounts?: number[];
    characterLeftStrokes?: number;
    characterRightStrokes?: number;
    direction?: string;
    objectType?: string;
  },
  now = new Date(),
): Promise<ReadingResult> {
  const rules = loadV2Rules();
  const meihuaConfig: Record<string, unknown> = typeof config === 'number'
    ? (method === 'number' ? { method, number: config } : { method })
    : { method, ...(config || {}) };
  return wrapV2ChartData(await runV2('meihua', {
    question: '梅花易数起卦占问',
    divinationTime: wholeSecondIsoNow(now),
    meihua: meihuaConfig,
    prompt: { includeClassics: rules.prompt.includeClassics },
  }));
}

export async function runConfiguredJinkoujue(
  method: 'time' | 'branch' | 'number' | 'random',
  value?: number | string,
  now = new Date(),
): Promise<ReadingResult> {
  const rules = loadV2Rules();
  const payload: Record<string, unknown> = {
    method,
    guiRenTable: rules.liuren.guiRenTable,
  };
  if (method === 'number') payload.number = Number(value);
  if (method === 'branch') payload.branch = String(value || '');
  return wrapV2ChartData(await runV2('jinkoujue', {
    question: '金口诀起课占问',
    divinationTime: wholeSecondIsoNow(now),
    jinkoujue: payload,
    prompt: { includeClassics: rules.prompt.includeClassics },
  }));
}

export async function runAutomaticCasting(
  kind: CastingDivinationKind,
  now = new Date(),
  options: DivinationOptions = {},
): Promise<ReadingResult> {
  if (kind === 'jinkoujue') return await runConfiguredJinkoujue('random', undefined, now);
  return runDivination(kind, now, undefined, options);
}

export async function runTimeCasting(
  kind: 'xiaoliuren' | 'qimen' | 'liuren',
  now = new Date(),
  options: DivinationOptions = {},
): Promise<ReadingResult> {
  return runDivination(kind, now, undefined, options);
}

export async function runTaiyiYear(year: number): Promise<ReadingResult> {
  return runDivination('taiyi', new Date(), undefined, { taiyiScope: 'year', taiyiYear: year });
}

export async function runTaiyi(
  scope: 'year' | 'month' | 'day' | 'hour',
  date: Date,
  year = date.getFullYear(),
): Promise<ReadingResult> {
  return runDivination('taiyi', date, undefined, { taiyiScope: scope, taiyiYear: year });
}

export async function runSpecifiedSsgw(number: number, now = new Date()): Promise<ReadingResult> {
  if (!Number.isInteger(number) || number < 1 || number > 92) throw new Error('签号应在 1 至 92 之间。');
  const rules = loadV2Rules();
  return wrapV2ChartData(await runV2('ssgw', {
    question: `三山国王灵签第${number}签解读`,
    divinationTime: wholeSecondIsoNow(now),
    ssgw: { method: 'manual', number },
    prompt: { includeClassics: rules.prompt.includeClassics },
  }));
}

export async function previewInteractiveSsgw(signSample: number, now = new Date()): Promise<ReadingResult> {
  if (!Number.isFinite(signSample) || signSample < 0 || signSample >= 1) throw new Error('抽签随机样本无效。');
  const number = Math.floor(signSample * 92) + 1;
  return runSpecifiedSsgw(number, now);
}

function evaluateCupThrow(pair: readonly [number, number]) {
  const firstFlat = pair[0] < 0.5;
  const secondFlat = pair[1] < 0.5;
  if (firstFlat !== secondFlat) return { kind: '圣杯', confirmed: true };
  if (firstFlat && secondFlat) return { kind: '笑杯', confirmed: false };
  return { kind: '阴杯', confirmed: false };
}

export async function finishInteractiveSsgw(
  signSample: number,
  cupSamples: readonly number[],
  now = new Date(),
): Promise<ReadingResult> {
  if (!Number.isFinite(signSample) || signSample < 0 || signSample >= 1) throw new Error('抽签随机样本无效。');
  if (cupSamples.length % 2 !== 0) throw new Error('每次掷杯必须包含两枚杯面。');
  const number = Math.floor(signSample * 92) + 1;
  const base = await runSpecifiedSsgw(number, now);
  const throws: Array<{ kind: string; confirmed: boolean }> = [];
  for (let i = 0; i < cupSamples.length; i += 2) {
    throws.push(evaluateCupThrow([cupSamples[i]!, cupSamples[i + 1]!]));
  }
  const confirmed = throws.some((t) => t.confirmed);
  return {
    ...base,
    draw: {
      ...(base.draw || {}),
      mode: 'interactive',
      throws,
      confirmed,
      statusText: confirmed ? '掷得圣杯定签' : '掷杯未获圣杯，可静心重抽',
    },
  };
}

function ziweiTargetDate(currentTime: Date, targetYear?: number) {
  const year = Number.isInteger(targetYear) && targetYear! >= 1900 && targetYear! <= 2199
    ? targetYear!
    : currentTime.getFullYear();
  const month = currentTime.getMonth();
  const day = Math.min(currentTime.getDate(), new Date(year, month + 1, 0).getDate());
  return new Date(year, month, day, currentTime.getHours(), currentTime.getMinutes(), 0, 0);
}

function localDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export async function runZiweiChart(birth: BirthForm, options: ZiweiFortuneRequest = { scope: 'full' }): Promise<ZiweiChartData> {
  const rules = loadV2Rules();
  const currentTime = options.currentTime ?? new Date();
  const targetTime = ziweiTargetDate(currentTime, options.year);
  const horoscopeDate = localDateKey(targetTime);
  const normalizedBirth = birth.clockKind === 'range'
    ? { ...birth, clockKind: 'unknown' as const }
    : birth;
  const isExact = (normalizedBirth.clockKind ?? 'exact') === 'exact';
  const mappedScope = options.scope === 'natal' ? 'origin' : options.scope;

  const v2Result = await runV2('ziwei', {
    question: '请解析本命十二宫、四化飞星与岁运走势。',
    gender: normalizedBirth.gender,
    ...toV2BaziBirthOrRange(normalizedBirth),
    ...(isExact ? { referenceTime: wholeSecondIsoNow(targetTime) } : {}),
    includeTimeline: rules.ziwei.includeTimeline,
    rules: {
      algorithm: rules.ziwei.algorithm,
      mutagenSchool: rules.ziwei.mutagenSchool,
      leapMonthMode: rules.ziwei.leapMonthMode,
      plateType: rules.ziwei.plateType,
      tianmaMode: rules.ziwei.tianmaMode,
      yearDivide: rules.ziwei.yearDivide,
      horoscopeDivide: rules.ziwei.horoscopeDivide,
      ageDivide: rules.ziwei.ageDivide,
      dayDivide: rules.ziwei.dayDivide,
    },
    prompt: {
      ...(isExact && ['origin', 'full', 'decadal', 'yearly', 'monthly', 'daily'].includes(mappedScope)
        ? { scope: mappedScope }
        : {}),
      includeClassics: rules.prompt.includeClassics,
    },
  });

  const rawData = v2Result.data as Record<string, any>;
  parseBirthDateParts(normalizedBirth);
  return {
    kind: 'ziwei',
    ...rawData,
    prompt: compactReadingPrompt(v2Result.prompt?.text || ''),
    ziweiFortuneScope: options.scope,
    fortuneDate: horoscopeDate,
    birth: {
      name: birth.name || '未命名',
      gender: birth.gender,
      date: birth.date,
      time: birth.time,
      locationName: birth.locationName,
    },
    calendar: getBirthCalendarInfo(normalizedBirth),
    v2Result,
  };
}

export function formatReadingSummary(kind: DivinationKind, result: ReadingResult): string {
  const v2Summary = result?.v2Result?.summary;
  if (v2Summary?.lines?.length) {
    const tags = Array.isArray(v2Summary.tags) && v2Summary.tags.length ? `${v2Summary.tags.join(' · ')}。` : '';
    return `${tags}${v2Summary.lines[0]}`;
  }
  if (kind === 'meihua' && result?.mainHexagram) {
    return `主卦「${result.mainHexagram.name}」${result.changedHexagram ? `变「${result.changedHexagram.name}」` : ''}，体用关系为${result.analysis?.tiYongRelation || '已排出'}。`;
  }
  if (kind === 'liuyao') {
    return `本卦「${result.originalName}」${result.changedName ? `，动而化「${result.changedName}」` : '，此卦暂无动爻'}。`;
  }
  if (kind === 'ssgw') {
    return `第 ${result.number} 签 · ${result.title}。${result.poem}`;
  }
  if (kind === 'xiaoliuren' && result?.sequence) {
    return `月宫${result.sequence.month.name}、日宫${result.sequence.day.name}、时宫${result.sequence.hour.name}，以${result.primary?.name}为本课主象。`;
  }
  if (kind === 'jinkoujue') {
    return typeof result.summary === 'string' ? result.summary : '金口诀四位已排出。';
  }
  if (kind === 'qimen') {
    return `${result.isYangDun ? '阳遁' : '阴遁'}${result.juShu}局，值符${result.zhiFu}、值使${result.zhiShi}。`;
  }
  if (kind === 'liuren') {
    const trans = Array.isArray(result.threeTransmissions) ? result.threeTransmissions.map((i: any) => `${i.stage || ''}${i.branch}`).join('、') : '';
    return `${result.transmissionRule || '四课三传'}：${trans}`;
  }
  if (kind === 'taiyi') {
    return `${result.ganZhi || ''}太乙${result.yinYang || ''}第${result.bureau || ''}局，主算${result.lordCount ?? ''}、客算${result.guestCount ?? ''}。`;
  }
  if (kind === 'wuyun-liuqi') {
    return `${result.input?.yearGanZhi || ''}年中运${result.annualMovement?.name || ''}，${result.sitian?.name || ''}司天、${result.zaiquan?.name || ''}在泉。`;
  }
  if (kind === 'huangji-jingshi') {
    return `皇极经世已排出。`;
  }
  if (kind === 'almanac') {
    const first = result.days?.[0];
    return first ? `${result.topicLabel}可优先看 ${first.date}（${first.weekday}）。` : '这段日期内没有可展示的择日结果。';
  }
  if (kind === 'bazi') {
    const p = result.chart?.pillars || result.pillars;
    if (p?.year) return `四柱为${p.year.ganZhi} ${p.month.ganZhi} ${p.day.ganZhi} ${p.hour.ganZhi}。`;
    return '八字出生时段候选差异分析已完成。';
  }
  if (kind === 'ziwei') {
    const natal = result.natal;
    if (natal) return `${result.birth?.name || ''}命宫在${natal.soulBranch}，身宫在${natal.bodyBranch}，${natal.fiveElementsClass}。`;
    return '紫微斗数十二宫盘已完成。';
  }
  if (kind === 'qizheng') {
    return `${result.birth?.name || ''}的七政四余盘已完成，命主${result.mingZhu}，共 ${result.stars?.length || 0} 曜。`;
  }
  if (kind === 'astrolabe') {
    return `${result.birth?.name || ''}的西洋星盘已计算完成。`;
  }
  return kindMeta[kind]?.label || '推演已完成';
}

export function getReadingTimestamp(result: ReadingResult, fallback = Date.now()) {
  if (result && typeof result === 'object') {
    if ('timestamp' in result && typeof result.timestamp === 'number') return result.timestamp;
    if (result.v2Result?.currentTime) {
      const parsed = Date.parse(result.v2Result.currentTime);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return fallback;
}

export function formatReadingTime(timestamp: number): string {
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}
