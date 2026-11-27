export type SolarTermName =
  | '冬至' | '小寒' | '大寒' | '立春' | '雨水' | '惊蛰'
  | '春分' | '清明' | '谷雨' | '立夏' | '小满' | '芒种'
  | '夏至' | '小暑' | '大暑' | '立秋' | '处暑' | '白露'
  | '秋分' | '寒露' | '霜降' | '立冬' | '小雪' | '大雪';
export interface SolarTermEvidence {
  key: string;
  status: string;
  name: SolarTermName;
  index: number;
  isJie: boolean;
  targetLongitudeDegrees: number;
  utcTimestamp: number;
  utcDateTime: string;
  julianDayUtc: number;
  modelRootUtcTimestamp: number;
  modelRootUtcDateTime: string;
  solarLongitudeDegrees: number;
  residualDegrees: number;
  seedUtcDateTime: string;
  seedDifferenceSeconds: number;
  promptText: string;
}
export declare const HEAVENLY_STEMS: readonly string[];
export declare const EARTHLY_BRANCHES: readonly string[];
export declare function getVoidBranches(day: string): string[];
export declare function getBranchIndex(branch: string): number;
export declare function getBranchWuxing(branch: string): string;
export declare function getStemWuxing(stem: string): string;
export declare function getStemYinYang(stem: string): '阳' | '阴';
export declare function isSheng(from: string, to: string): boolean;
export declare function isKe(from: string, to: string): boolean;
export declare function getSeasonState(monthBranch: string, element: string): string;
export declare function isHe(a: string, b: string): boolean;
export declare function isChong(a: string, b: string): boolean;
export declare function isXing(a: string, b: string): boolean;
export declare function getSolarYmdDaySixtyCycle(year: number, month: number, day: number, hour?: number): string;
export declare function resolveActiveJie(st: unknown): { jie: unknown; beforeYear1XiaoHan: boolean };
export declare function getSolarYmdHmsPillars(year: number, month: number, day: number, hour: number, minute: number, second: number): {
  year: string;
  month: string;
  day: string;
  hour: string;
  solarTermYear: number;
  jieName: string;
};
export declare function getSplitSolarPillars(
  termClock: { year: number; month: number; day: number; hour: number; minute: number; second: number },
  dayClock: { year: number; month: number; day: number; hour: number },
): { year: string; month: string; day: string; hour: string };
export declare function getDivinationTime(date: Date, timezoneOffsetMinutes?: number): {
  ganzhi: { year: string; month: string; day: string; hour: string };
  timestamp: number;
  timezoneOffsetMinutes: number;
};
export declare function getMonthLeaderByZhongqi(timestamp: number): string;
export declare function getSolarTermName(timestamp: number): string;
export declare function calculateSolarTermEvidence(year: number, index: number): SolarTermEvidence;
export declare function calculateSolarTermsForYear(year: number): SolarTermEvidence[];
export declare function findSolarTermEvidence(name: SolarTermName, year: number): SolarTermEvidence;
export declare function findCivilSolarTermEvidence(name: SolarTermName, year: number): SolarTermEvidence;
export declare function trueSolarTime(date: Date, longitude: number): {
  longitude: number;
  longitudeCorrectionMinutes: number;
  equationOfTimeMinutes: number;
  totalCorrectionMinutes: number;
  effectiveTimestamp: number;
};
export declare const SolarDay: any;
export declare const SolarTime: any;
export declare const SolarTerm: any;
export declare const LunarDay: any;
export declare const LunarMonth: any;
