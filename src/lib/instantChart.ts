import { repromptV2, runV2, type V2CalculateResult } from './mingyuV2';
import { wholeSecondIsoNow } from './v2Birth';
import { loadV2Rules } from './v2Rules';

export type InstantChartType = 'bazi' | 'ziwei' | 'bazi-ziwei' | 'astrolabe' | 'qizheng';
export type InstantTimeStandard = 'beijing' | 'true-solar';
export type InstantZiweiAlgorithm = 'default' | 'zhongzhou' | 'beipai';

export interface InstantObserver {
  locationName: string;
  longitude: number;
  latitude: number;
  timezone: number;
  timeZoneId?: string;
}

export interface InstantChartResponse {
  type: InstantChartType;
  label: string;
  timeStandard: InstantTimeStandard;
  observer?: InstantObserver;
  wallClock: { year: number; month: number; day: number; hour: number; minute: number; second: number };
  basis: {
    utcDateTime: string;
    localDateTime: string;
    timezone: number;
    clockSource: 'beijing' | 'observer';
    trueSolarDateTime?: string;
  };
  result: unknown;
  v2Result: V2CalculateResult;
}

export const instantChartOptions: ReadonlyArray<{
  kind: InstantChartType;
  label: string;
  fullLabel: string;
  icon: string;
  description: string;
  requiresObserver: 'never' | 'true-solar' | 'always';
}> = [
  { kind: 'bazi', label: '八字', fullLabel: '八字即时盘', icon: '八', description: '以当前四柱看事件结构', requiresObserver: 'true-solar' },
  { kind: 'ziwei', label: '紫微', fullLabel: '紫微即时盘', icon: '紫', description: '以当前十二宫与星曜起紫占', requiresObserver: 'true-solar' },
  { kind: 'bazi-ziwei', label: '八字紫微合参', fullLabel: '八字紫微即时盘', icon: '合', description: '同一时刻两盘交叉判断', requiresObserver: 'true-solar' },
  { kind: 'astrolabe', label: '星盘', fullLabel: '星盘即时盘', icon: '星', description: '看当前星体、宫位与相位', requiresObserver: 'always' },
  { kind: 'qizheng', label: '七政四余', fullLabel: '七政四余即时盘', icon: '政', description: '看当前七政四余与二十八宿', requiresObserver: 'always' },
];

export function instantChartNeedsObserver(type: InstantChartType, standard: InstantTimeStandard) {
  const definition = instantChartOptions.find((item) => item.kind === type)!;
  return definition.requiresObserver === 'always'
    || (definition.requiresObserver === 'true-solar' && standard === 'true-solar');
}

export function buildInstantObserver(input: {
  locationName: string;
  longitude: string | number;
  latitude: string | number;
  timezone: string | number;
  timeZoneId?: string;
}): InstantObserver | undefined {
  const longitude = Number(input.longitude);
  const latitude = Number(input.latitude);
  const timezone = Number(input.timezone);
  if (!input.locationName.trim() || !Number.isFinite(longitude) || !Number.isFinite(latitude) || (!Number.isFinite(timezone) && !input.timeZoneId)) {
    return undefined;
  }
  return {
    locationName: input.locationName.trim(),
    longitude,
    latitude,
    timezone: Number.isFinite(timezone) ? timezone : 8,
    ...(input.timeZoneId ? { timeZoneId: input.timeZoneId } : {}),
  };
}

function parseLocalWallClock(localDateTime: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/.exec(localDateTime);
  if (!match) {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), minute: d.getMinutes(), second: d.getSeconds() };
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4]),
    minute: Number(match[5]),
    second: Number(match[6] ?? 0),
  };
}

export async function runInstantChart(options: {
  type: InstantChartType;
  timeStandard: InstantTimeStandard;
  observer?: InstantObserver;
  now?: Date;
  ziweiAlgorithm?: InstantZiweiAlgorithm;
  question?: string;
  outputLanguage?: string;
}): Promise<InstantChartResponse> {
  const rules = loadV2Rules();
  const label = instantChartOptions.find((item) => item.kind === options.type)?.fullLabel || '即时盘';
  const observerPayload = options.observer
    ? {
        longitude: options.observer.longitude,
        latitude: options.observer.latitude,
        ...(options.observer.timeZoneId
          ? { timeZoneId: options.observer.timeZoneId }
          : { timezone: options.observer.timezone }),
        locationName: options.observer.locationName,
      }
    : undefined;

  const v2Result = await runV2('instant', {
    type: options.type,
    question: options.question?.trim() || `请整体解读这张${label}。`,
    at: wholeSecondIsoNow(options.now ?? new Date()),
    timeStandard: options.timeStandard,
    ...(observerPayload ? { observer: observerPayload } : {}),
    ...(options.type === 'ziwei' || options.type === 'bazi-ziwei'
      ? { ziweiAlgorithm: options.ziweiAlgorithm ?? rules.ziwei.algorithm }
      : {}),
    ...(options.outputLanguage ? { outputLanguage: options.outputLanguage } : {}),
  });

  const data = v2Result.data as {
    basis: InstantChartResponse['basis'];
    bazi?: unknown;
    ziwei?: unknown;
    astrolabe?: unknown;
    qizheng?: unknown;
  };
  const result = options.type === 'bazi'
    ? data.bazi
    : options.type === 'ziwei'
      ? data.ziwei
      : options.type === 'bazi-ziwei'
        ? { bazi: data.bazi, ziwei: data.ziwei }
        : options.type === 'astrolabe'
          ? data.astrolabe
          : data.qizheng;

  return {
    type: options.type,
    label,
    timeStandard: options.timeStandard,
    observer: options.observer,
    wallClock: parseLocalWallClock(data.basis.localDateTime),
    basis: data.basis,
    result,
    v2Result,
  };
}

function twoDigits(value: number) {
  return String(value).padStart(2, '0');
}

export function formatInstantWallClock(response: InstantChartResponse) {
  const time = response.wallClock;
  return `${time.year}年${time.month}月${time.day}日 ${twoDigits(time.hour)}:${twoDigits(time.minute)}`;
}

export function instantTimeBasisLabel(response: InstantChartResponse) {
  const standard = response.timeStandard === 'true-solar' ? '真太阳时' : '北京时间';
  const location = response.observer?.locationName ? ` · ${response.observer.locationName}` : '';
  const corrected = response.basis?.trueSolarDateTime ? `（真太阳时 ${response.basis.trueSolarDateTime}）` : '';
  return `${standard} · ${formatInstantWallClock(response)}${location}${corrected}`;
}

export function instantChartDataText(response: InstantChartResponse) {
  return response.v2Result?.prompt?.text || JSON.stringify(response.result, null, 2);
}

export function instantChartSummary(response: InstantChartResponse) {
  const summaryLines = response.v2Result?.summary?.lines;
  if (Array.isArray(summaryLines) && summaryLines.length) {
    return summaryLines.join(' · ');
  }
  const res = response.result as Record<string, any> | undefined;
  if (response.type === 'bazi' && res?.pillars) {
    const p = res.pillars;
    return `${p.year?.ganZhi} ${p.month?.ganZhi} ${p.day?.ganZhi} ${p.hour?.ganZhi}`;
  }
  if (response.type === 'ziwei' && res) {
    return `${res.fiveElementsClass || ''} · 命主${res.soul || '—'} · 身主${res.body || '—'}`;
  }
  if (response.type === 'bazi-ziwei') return '八字四柱与紫微十二宫同刻合参';
  if (response.type === 'astrolabe' && res) {
    return `行星 ${Array.isArray(res.points) ? res.points.length : 0} 颗 · 宫位 ${Array.isArray(res.houses) ? res.houses.length : 0} 个`;
  }
  if (response.type === 'qizheng' && res) {
    return `命宫 ${res.mingGong ?? '—'} · ${Array.isArray(res.stars) ? res.stars.length : 0} 曜`;
  }
  return response.label;
}

export function buildInstantAiPrompt(response: InstantChartResponse, question: string) {
  const baseText = response.v2Result?.prompt?.text || instantChartDataText(response);
  const q = question.trim();
  if (!q || baseText.includes(q)) return baseText;
  return `${baseText}\n\n【追问】\n${q}`;
}

export async function buildInstantAiPromptAsync(
  response: InstantChartResponse,
  question: string,
  outputLanguage?: string,
): Promise<string> {
  if (response.v2Result && question.trim()) {
    const res = await repromptV2(response.v2Result, question.trim(), { outputLanguage });
    return res.prompt.text;
  }
  return buildInstantAiPrompt(response, question);
}
