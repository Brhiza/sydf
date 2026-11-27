import type { AlmanacProfile } from './almanac';
import { isAlmanacProfileComplete } from './almanac';
import type { FortuneStatus } from './fortuneStatus';
import { runV2, type V2CalculateResult } from './mingyuV2';
import { getModernAlmanacForDate, type ModernAlmanacResult } from './modernAlmanac';
import { toV2BaziBirthOrRange, toV2Location, type BirthForm } from './v2Birth';

export type FortunePeriod = 'today' | 'month' | 'year';
export type FortuneTone = 'favorable' | 'neutral' | 'cautious';

export interface DailyFortuneProfile extends BirthForm {
  id: string;
  label: string;
}

export interface DailyFortuneTimeWindow {
  name: string;
  range: string;
  coverage: string;
}

export interface DailyFortuneCategory {
  key: string;
  icon: string;
  label: string;
  score: number;
  status: string;
  detail: string;
  basis: string;
  tone: FortuneTone;
}

export interface DailyFortuneTrendPoint {
  dateKey: string;
  label: string;
  dateLabel?: string;
  status: string;
  focus: string;
  tone: FortuneTone;
}

export interface DailyFortuneEvidenceInsight {
  key: string;
  label: string;
  title: string;
  detail: string;
  impact?: number;
  tone: FortuneTone;
}

export interface DailyFortuneActionTip {
  sourceKey: string;
  label: string;
  text: string;
  tone: 'positive' | 'support' | 'caution';
}

export interface DailyFortuneReference {
  itemSymbol: string;
  element: string;
  item: string;
  symbolicNote: string;
  itemNote: string;
  direction: string;
  directionNote: string;
}

export interface DailyFortuneScoreFactor {
  label: string;
  category: string;
  impact: number;
  sentiment: 'positive' | 'caution' | 'neutral';
  detail: string;
}

export interface DailyFortuneLuckyElements {
  wuxing: string[];
  colors: string[];
  directions: string[];
  numbers: number[];
  hours: string[];
  focusTip: string;
}

export interface DailyFortuneResult {
  dateKey: string;
  period: FortunePeriod;
  scope: 'daily' | 'monthly' | 'yearly';
  mode: 'general' | 'personalized';
  grade: FortuneStatus;
  tone: FortuneTone;
  overallScore: number;
  overallTier: string;
  title: string;
  summary: string;
  keywords: string[];
  weekday: string;
  jieqi: string;
  windowTitle: string;
  timeWindows: DailyFortuneTimeWindow[];
  categories: DailyFortuneCategory[];
  periodTrend: DailyFortuneTrendPoint[];
  evidenceInsights: DailyFortuneEvidenceInsight[];
  scoreFactors: DailyFortuneScoreFactor[];
  actionTips: DailyFortuneActionTip[];
  luckyElements: DailyFortuneLuckyElements;
  reference: DailyFortuneReference;
  modernAlmanac: ModernAlmanacResult | null;
  sections: Array<{ id: string; title: string; markdown: string }>;
  markdown: string;
  prompt: string;
  v2Result: V2CalculateResult;
}

const MEMORY_CACHE = new Map<string, DailyFortuneResult>();
const STORAGE_PREFIX = 'shiyue-v2-fortune-';

function pad2(value: number) {
  return String(value).padStart(2, '0');
}

function toDateKey(date: Date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function periodToScope(period: FortunePeriod): 'daily' | 'monthly' | 'yearly' {
  if (period === 'month') return 'monthly';
  if (period === 'year') return 'yearly';
  return 'daily';
}

function profileCacheKey(date: Date, profile: DailyFortuneProfile | null | undefined, period: FortunePeriod) {
  const datePart = period === 'today'
    ? toDateKey(date)
    : period === 'month'
      ? `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`
      : String(date.getFullYear());
  const who = profile ? `${profile.id}:${profile.date}:${profile.time}:${profile.clockKind ?? 'exact'}` : 'general';
  return `${period}:${datePart}:${who}`;
}

export function clearDailyFortuneCache() {
  MEMORY_CACHE.clear();
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      for (const key of Object.keys(window.localStorage)) {
        if (key.startsWith(STORAGE_PREFIX)) window.localStorage.removeItem(key);
      }
    } catch {
      // 忽略只读或受限存储环境。
    }
  }
}

export function isDailyFortuneProfileComplete(profile?: DailyFortuneProfile | AlmanacProfile | null) {
  return isAlmanacProfileComplete(profile);
}

export function getCachedDailyFortune(
  referenceDate: Date,
  profile: DailyFortuneProfile | null | undefined,
  period: FortunePeriod = 'today',
): DailyFortuneResult | null {
  const key = profileCacheKey(referenceDate, profile, period);
  if (MEMORY_CACHE.has(key)) return MEMORY_CACHE.get(key) || null;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (raw) {
        const parsed = JSON.parse(raw) as DailyFortuneResult;
        if (parsed?.v2Result?.version) {
          MEMORY_CACHE.set(key, parsed);
          return parsed;
        }
      }
    } catch {
      return null;
    }
  }
  return null;
}

function saveDailyFortuneCache(
  referenceDate: Date,
  profile: DailyFortuneProfile | null | undefined,
  period: FortunePeriod,
  result: DailyFortuneResult,
) {
  const key = profileCacheKey(referenceDate, profile, period);
  MEMORY_CACHE.set(key, result);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(result));
    } catch {
      // 忽略配额限制。
    }
  }
}

function scoreToGrade(score: number): FortuneStatus {
  if (score >= 85) return '大吉';
  if (score >= 75) return '吉';
  if (score >= 66) return '小吉';
  if (score >= 55) return '平';
  if (score >= 45) return '小凶';
  if (score >= 32) return '凶';
  return '大凶';
}

function gradeToTone(grade: FortuneStatus): FortuneTone {
  if (grade === '大吉' || grade === '吉' || grade === '小吉') return 'favorable';
  if (grade === '平') return 'neutral';
  return 'cautious';
}

function sentimentToTone(sentiment?: string): FortuneTone {
  if (sentiment === 'positive' || sentiment === '旺') return 'favorable';
  if (sentiment === 'caution' || sentiment === '谨') return 'cautious';
  return 'neutral';
}

const dimensionIcons: Record<string, string> = {
  career: '业',
  wealth: '财',
  relationship: '情',
  health: '身',
  decision: '决',
};

const categoryLabels: Record<string, string> = {
  almanac: '历象',
  bazi: '命局',
  ziwei: '紫微',
  astrolabe: '星盘',
  wuyun: '运气',
};

export async function generateDailyFortune(
  referenceDate: Date,
  profile: DailyFortuneProfile | null | undefined,
  period: FortunePeriod = 'today',
  options?: { topic?: 'general' | 'career' | 'wealth' | 'relationship' | 'academic' | 'health' | 'decision'; includeClassics?: boolean; outputLanguage?: string },
): Promise<DailyFortuneResult> {
  const scope = periodToScope(period);
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth() + 1;
  const day = referenceDate.getDate();
  const dateKey = toDateKey(referenceDate);

  const target = scope === 'daily'
    ? { year, month, day }
    : scope === 'monthly'
      ? { year, month }
      : { year };

  const validProfile = profile && isAlmanacProfileComplete(profile) ? profile : null;
  const birthPayload = validProfile ? toV2BaziBirthOrRange(validProfile) : {};
  const locationPayload = validProfile ? toV2Location(validProfile) : undefined;
  const scopeLabel = period === 'today' ? '日运' : period === 'month' ? '月运' : '年运';

  const v2Result = await runV2('fortune', {
    question: `${validProfile?.name ? `${validProfile.name}的` : ''}${year}年${scope !== 'yearly' ? `${month}月` : ''}${scope === 'daily' ? `${day}日` : ''}${scopeLabel}运势推演`,
    scope,
    target,
    ...birthPayload,
    ...(validProfile ? { gender: validProfile.gender } : {}),
    ...(validProfile?.name || validProfile?.label ? { caseName: validProfile.name || validProfile.label } : {}),
    ...(locationPayload && birthPayload.birth && (validProfile?.clockKind ?? 'exact') === 'exact' && validProfile?.dateType === 'solar'
      ? { location: locationPayload }
      : {}),
    ...(options?.outputLanguage ? { outputLanguage: options.outputLanguage } : {}),
    prompt: {
      ...(options?.topic ? { topic: options.topic } : {}),
      detailMode: 'compact',
      includeClassics: options?.includeClassics ?? false,
    },
  });

  const data = v2Result.data as Record<string, any>;
  const overview = data.overview || {};
  const cal = data.calendar || {};
  const overallScore = Number(overview.overallScore ?? 70);
  const grade = scoreToGrade(overallScore);
  const tone = gradeToTone(grade);

  const categories: DailyFortuneCategory[] = (overview.dimensions || []).map((dim: any) => ({
    key: dim.id,
    icon: dimensionIcons[dim.id] || dim.label?.slice(0, 1) || '运',
    label: dim.label,
    score: Number(dim.score ?? overallScore),
    status: `${dim.trend || '平'} · ${dim.score ?? overallScore}分`,
    detail: dim.summary || '',
    basis: '',
    tone: sentimentToTone(dim.trend),
  }));

  const scoreFactors: DailyFortuneScoreFactor[] = overview.scoreFactors || [];
  const evidenceInsights: DailyFortuneEvidenceInsight[] = scoreFactors.map((factor, idx) => ({
    key: `${factor.category || 'factor'}-${idx}`,
    label: categoryLabels[factor.category] || '依据',
    title: `${factor.label}${factor.impact ? `（${factor.impact > 0 ? `+${factor.impact}` : factor.impact}）` : ''}`,
    detail: factor.detail,
    impact: factor.impact,
    tone: sentimentToTone(factor.sentiment),
  }));

  const actionGuide = overview.actionGuide || {};
  const actionTips: DailyFortuneActionTip[] = [
    ...(actionGuide.suitable || []).map((text: string, idx: number) => ({
      sourceKey: `suit-${idx}`,
      label: idx === 0 ? '优先推进' : '顺势可为',
      text,
      tone: 'positive' as const,
    })),
    ...(actionGuide.caution || []).map((text: string, idx: number) => ({
      sourceKey: `caut-${idx}`,
      label: idx === 0 ? '重点留意' : '稳妥边界',
      text,
      tone: 'caution' as const,
    })),
  ];

  const lucky: DailyFortuneLuckyElements = actionGuide.luckyElements || {
    wuxing: [],
    colors: [],
    directions: [],
    numbers: [],
    hours: [],
    focusTip: '',
  };

  const reference: DailyFortuneReference = {
    itemSymbol: lucky.wuxing?.[0] || '运',
    element: lucky.wuxing?.join('、') || '平衡',
    item: [lucky.colors?.slice(0, 2).join('/'), lucky.numbers?.length ? `幸运数 ${lucky.numbers.slice(0, 3).join('·')}` : ''].filter(Boolean).join(' · ') || '顺应节律',
    symbolicNote: lucky.focusTip || '日常穿戴与节奏保持协调即可。',
    itemNote: lucky.hours?.length ? `优选时段：${lucky.hours.join('、')}。` : '',
    direction: lucky.directions?.[0] || '不固定',
    directionNote: lucky.directions?.length
      ? `有利方位：${lucky.directions.join('、')}。${cal.dailyDirections ? `（财神${cal.dailyDirections.wealth} · 喜神${cal.dailyDirections.joy}）` : ''}`
      : '今日方位无特别限制。',
  };

  const timeline = data.timeline || {};
  let timeWindows: DailyFortuneTimeWindow[] = [];
  let periodTrend: DailyFortuneTrendPoint[] = [];

  if (period === 'today') {
    const hours = Array.isArray(timeline.hours) ? timeline.hours : [];
    const preferred = hours.filter((h: any) => h.rating === '吉' || h.rating === '佳' || String(h.note || '').includes('黄道'));
    const chosen = (preferred.length ? preferred : hours).slice(0, 4);
    timeWindows = chosen.map((h: any) => ({
      name: h.name || '',
      range: h.range || '',
      coverage: `${h.ganzhi || ''} · ${h.twelveStar || ''}${h.note ? `（${h.note}）` : ''}`,
    }));
    periodTrend = hours.slice(0, 7).map((h: any, idx: number) => ({
      dateKey: `${dateKey}-h${idx}`,
      label: h.name || `时段${idx + 1}`,
      dateLabel: h.range || '',
      status: h.rating || '平',
      focus: `${h.ganzhi || ''} ${h.twelveStar || ''}${h.note ? ` · ${h.note}` : ''}`,
      tone: h.rating === '吉' || h.rating === '佳' || String(h.note || '').includes('黄道')
        ? 'favorable'
        : h.rating === '凶' || h.rating === '慎'
          ? 'cautious'
          : 'neutral',
    }));
  } else if (period === 'month') {
    const terms = Array.isArray(timeline.solarTerms) ? timeline.solarTerms : [];
    const days = Array.isArray(timeline.days) ? timeline.days : [];
    timeWindows = terms.slice(0, 4).map((t: any) => ({
      name: t.name || '节气节点',
      range: t.date || t.utcDateTime?.slice(0, 10) || '',
      coverage: t.summary || '节令转换留意作息与安排过渡',
    }));
    const chunkSize = Math.max(1, Math.ceil(days.length / 5));
    for (let i = 0; i < days.length; i += chunkSize) {
      const slice = days.slice(i, i + chunkSize);
      const first = slice[0];
      const last = slice[slice.length - 1];
      const avgScore = slice.reduce((acc: number, d: any) => acc + Number(d.score ?? 70), 0) / slice.length;
      const itemTone: FortuneTone = avgScore >= 74 ? 'favorable' : avgScore < 60 ? 'cautious' : 'neutral';
      periodTrend.push({
        dateKey: first.date || `w-${i}`,
        label: `第 ${Math.floor(i / chunkSize) + 1} 段`,
        dateLabel: `${String(first.date || '').slice(5)}–${String(last.date || '').slice(5)}`,
        status: avgScore >= 74 ? '顺畅' : avgScore < 60 ? '稳守' : '平稳',
        focus: first.ganzhi ? `${first.ganzhi}起 · ${first.summary || first.dayOfficer || '按节律推进'}` : '按阶段节奏推进',
        tone: itemTone,
      });
    }
  } else {
    const months = Array.isArray(timeline.months) ? timeline.months : [];
    timeWindows = months.slice(0, 4).map((m: any) => ({
      name: m.label || `${m.month}月`,
      range: m.ganzhi || '',
      coverage: m.summary || m.solarTerm || '',
    }));
    periodTrend = months.map((m: any) => {
      const mScore = Number(m.score ?? 70);
      return {
        dateKey: `${year}-${pad2(Number(m.month || 1))}`,
        label: m.label || `${m.month}月`,
        dateLabel: m.ganzhi || '',
        status: m.tier || (mScore >= 75 ? '顺遂' : mScore < 60 ? '谨慎' : '平稳'),
        focus: m.summary || m.solarTerm || '循序推进',
        tone: mScore >= 75 ? 'favorable' : mScore < 60 ? 'cautious' : 'neutral',
      };
    });
  }

  const modernAlmanac = period === 'today' ? await getModernAlmanacForDate(dateKey) : null;

  const result: DailyFortuneResult = {
    dateKey,
    period,
    scope,
    mode: data.mode === 'personalized' ? 'personalized' : 'general',
    grade,
    tone,
    overallScore,
    overallTier: overview.overallTier || '平稳',
    title: overview.headline || v2Result.summary?.title || `${scopeLabel}运势`,
    summary: overview.keywords?.join(' · ') || v2Result.summary?.lines?.[0] || '',
    keywords: overview.keywords || [],
    weekday: cal.weekday || '',
    jieqi: cal.solarTerm || '',
    windowTitle: period === 'today' ? '当日良时参考' : period === 'month' ? '本月节气节点' : '全年重点月份',
    timeWindows,
    categories,
    periodTrend,
    evidenceInsights,
    scoreFactors,
    actionTips,
    luckyElements: lucky,
    reference,
    modernAlmanac,
    sections: data.sections || [],
    markdown: data.markdown || '',
    prompt: v2Result.prompt?.text || '',
    v2Result,
  };

  saveDailyFortuneCache(referenceDate, profile, period, result);
  return result;
}
