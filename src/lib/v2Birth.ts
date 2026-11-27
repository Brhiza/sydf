import {
  LunarDay,
  SolarDay,
  calculateSolarTermsForYear,
  getSolarYmdHmsPillars,
  trueSolarTime,
} from 'mingyu-v2/calendar';

export type BirthClockKind = 'exact' | 'shichen' | 'unknown' | 'range';

export interface BirthForm {
  name: string;
  gender: 'male' | 'female';
  date: string;
  dateType: 'solar' | 'lunar';
  isLeapMonth: boolean;
  time: string;
  timeBasis: 'clock' | 'trueSolar';
  locationName: string;
  latitude: string;
  longitude: string;
  timezone: string;
  /** V2 扩展字段（可选，旧案例缺省按 exact 处理） */
  clockKind?: BirthClockKind;
  shichenIndex?: number;
  second?: number;
  rangeStart?: string;
  rangeEnd?: string;
  rangePillars?: { year: string; month: string; day: string; hour: string };
  timeZoneId?: string;
  applyChinaDst?: boolean;
}

export interface BirthCalendarInfo {
  solar: string;
  lunar: string;
  ganzhi: string;
  shichen: string;
  jieqi: string;
  trueSolar?: {
    correctedDateTime: string;
    shichen: string;
    totalCorrectionMinutes: number;
    longitudeCorrectionMinutes: number;
    equationOfTimeMinutes: number;
  };
}

export const SHICHEN_NAMES = ['早子时', '丑时', '寅时', '卯时', '辰时', '巳时', '午时', '未时', '申时', '酉时', '戌时', '亥时', '晚子时'] as const;
const BRANCH_SHICHEN = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

export function hourToShichenIndex(hour: number): number {
  if (hour === 23) return 12;
  if (hour === 0) return 0;
  return Math.floor((hour + 1) / 2);
}

export function shichenNameAtHour(hour: number): string {
  const idx = Math.floor(((hour + 1) % 24) / 2);
  return `${BRANCH_SHICHEN[idx]}时`;
}

export function parseBirthDateParts(birth: Pick<BirthForm, 'date' | 'time' | 'clockKind' | 'shichenIndex' | 'second'>) {
  const [year, month, day] = birth.date.split('-').map(Number);
  if (!year || !month || !day) throw new Error('请填写完整的出生日期。');
  const kind = birth.clockKind ?? 'exact';
  if (kind === 'exact') {
    const [hour, minute] = birth.time.split(':').map(Number);
    if (!Number.isInteger(hour) || hour < 0 || hour > 23 || !Number.isInteger(minute) || minute < 0 || minute > 59) {
      throw new Error('请填写完整的出生时间。');
    }
    const second = Number.isInteger(birth.second) && birth.second! >= 0 && birth.second! <= 59 ? birth.second! : 0;
    return { year, month, day, hour, minute, second, kind };
  }
  if (kind === 'shichen') {
    const index = Number.isInteger(birth.shichenIndex) ? birth.shichenIndex! : hourToShichenIndex(Number(birth.time.split(':')[0] || 12));
    const repHour = index === 0 ? 0 : index === 12 ? 23 : index * 2;
    return { year, month, day, hour: repHour, minute: index === 0 || index === 12 ? 30 : 0, second: 0, kind, shichenIndex: index };
  }
  return { year, month, day, hour: 12, minute: 0, second: 0, kind };
}

export function toSolarYmd(birth: Pick<BirthForm, 'date' | 'dateType' | 'isLeapMonth'>): { year: number; month: number; day: number } {
  const [year, month, day] = birth.date.split('-').map(Number);
  if (!year || !month || !day) throw new Error('请填写完整的出生日期。');
  if (birth.dateType !== 'lunar') return { year, month, day };
  const lunarMonth = birth.isLeapMonth ? -Math.abs(month) : month;
  const solar = LunarDay.fromYmd(year, lunarMonth, day).getSolarDay();
  return { year: solar.getYear(), month: solar.getMonth(), day: solar.getDay() };
}

function two(n: number) {
  return String(n).padStart(2, '0');
}

function formatDateTimeParts(v: { year: number; month: number; day: number; hour: number; minute: number }) {
  return `${v.year}年${two(v.month)}月${two(v.day)}日 ${two(v.hour)}:${two(v.minute)}`;
}

export function getBirthCalendarInfo(birth: BirthForm): BirthCalendarInfo {
  const parts = parseBirthDateParts(birth);
  const solarYmd = toSolarYmd(birth);
  const solarDay = SolarDay.fromYmd(solarYmd.year, solarYmd.month, solarYmd.day);
  const lunarDay = solarDay.getLunarDay();
  const pillars = getSolarYmdHmsPillars(solarYmd.year, solarYmd.month, solarYmd.day, parts.hour, parts.minute, parts.second);
  const terms = calculateSolarTermsForYear(solarYmd.year);
  const targetTs = Date.UTC(solarYmd.year, solarYmd.month - 1, solarYmd.day, parts.hour - (Number(birth.timezone) || 8), parts.minute, parts.second);
  const currentTerm = [...terms].reverse().find((t) => t.utcTimestamp <= targetTs) ?? terms[0];

  const lunarMonthText = lunarDay.getLunarMonth().toString().replace(/.*年/, '');
  const info: BirthCalendarInfo = {
    solar: formatDateTimeParts({ ...solarYmd, hour: parts.hour, minute: parts.minute }),
    lunar: `农历${lunarDay.getLunarMonth().getLunarYear().getName()}${lunarMonthText}${lunarDay.getName()}`,
    ganzhi: `${pillars.year}年 ${pillars.month}月 ${pillars.day}日 ${pillars.hour}时`,
    shichen: parts.kind === 'unknown' ? '未知时辰' : parts.kind === 'shichen' ? SHICHEN_NAMES[parts.shichenIndex ?? 0] ?? shichenNameAtHour(parts.hour) : shichenNameAtHour(parts.hour),
    jieqi: currentTerm?.name || pillars.jieName,
  };

  if (birth.timeBasis === 'trueSolar') {
    const lon = Number(birth.longitude);
    const tz = Number(birth.timezone) || 8;
    if (Number.isFinite(lon)) {
      const utcMs = Date.UTC(solarYmd.year, solarYmd.month - 1, solarYmd.day, parts.hour, parts.minute, parts.second) - tz * 3_600_000;
      const tst = trueSolarTime(new Date(utcMs), lon);
      const corrected = new Date(tst.effectiveTimestamp + tz * 3_600_000);
      const cYear = corrected.getUTCFullYear();
      const cMonth = corrected.getUTCMonth() + 1;
      const cDay = corrected.getUTCDate();
      const cHour = corrected.getUTCHours();
      const cMinute = corrected.getUTCMinutes();
      info.trueSolar = {
        correctedDateTime: `${cYear}-${two(cMonth)}-${two(cDay)} ${two(cHour)}:${two(cMinute)}`,
        shichen: shichenNameAtHour(cHour),
        totalCorrectionMinutes: Math.round(tst.totalCorrectionMinutes * 10) / 10,
        longitudeCorrectionMinutes: Math.round(tst.longitudeCorrectionMinutes * 10) / 10,
        equationOfTimeMinutes: Math.round(tst.equationOfTimeMinutes * 10) / 10,
      };
    }
  }
  return info;
}

function buildTimezoneFields(birth: BirthForm) {
  if (birth.timeZoneId?.trim()) {
    return { timeZoneId: birth.timeZoneId.trim() };
  }
  const tz = Number(birth.timezone);
  return {
    timezone: Number.isFinite(tz) ? tz : 8,
    ...(birth.applyChinaDst !== undefined ? { applyChinaDst: birth.applyChinaDst } : { applyChinaDst: true }),
  };
}

export function normalizeIsoRangeEndpoint(raw: string, timezoneHours = 8): string {
  const trimmed = raw.trim();
  if (/Z$|[+-]\d{2}:\d{2}$/.test(trimmed)) return trimmed;
  const match = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!match) return trimmed;
  const sign = timezoneHours >= 0 ? '+' : '-';
  const abs = Math.abs(timezoneHours);
  const hh = String(Math.floor(abs)).padStart(2, '0');
  const mm = String(Math.round((abs % 1) * 60)).padStart(2, '0');
  return `${match[1]}T${match[2]}:${match[3] ?? '00'}${sign}${hh}:${mm}`;
}

export function toV2BaziBirthOrRange(birth: BirthForm): { birth?: Record<string, unknown>; birthRange?: Record<string, unknown> } {
  if (birth.clockKind === 'range' && birth.rangeStart && birth.rangeEnd) {
    const tz = Number(birth.timezone);
    const offset = Number.isFinite(tz) ? tz : 8;
    const lon = Number(birth.longitude);
    const useTrueSolar = birth.timeBasis === 'trueSolar' && Number.isFinite(lon) && !birth.rangePillars;
    return {
      birthRange: {
        start: normalizeIsoRangeEndpoint(birth.rangeStart, offset),
        end: normalizeIsoRangeEndpoint(birth.rangeEnd, offset),
        ...(birth.timeZoneId && !birth.rangePillars ? { timeZoneId: birth.timeZoneId } : { timezone: birth.rangePillars ? 8 : offset }),
        ...(useTrueSolar ? { timeStandard: 'true-solar', longitude: lon } : { timeStandard: 'civil' }),
        ...(birth.rangePillars ? { pillars: birth.rangePillars } : {}),
      },
    };
  }

  const parts = parseBirthDateParts(birth);
  const clock = parts.kind === 'unknown'
    ? { kind: 'unknown' as const }
    : parts.kind === 'shichen'
      ? { kind: 'shichen' as const, index: Math.max(0, Math.min(12, parts.shichenIndex ?? 0)) }
      : { kind: 'exact' as const, hour: parts.hour, minute: parts.minute, second: parts.second };

  const lon = Number(birth.longitude);
  const useTrueSolar = birth.timeBasis === 'trueSolar' && Number.isFinite(lon);

  return {
    birth: {
      year: parts.year,
      month: parts.month,
      day: parts.day,
      clock,
      calendar: birth.dateType === 'lunar' ? 'lunar' : 'solar',
      ...(birth.dateType === 'lunar' && birth.isLeapMonth ? { leapMonth: true } : {}),
      ...buildTimezoneFields(birth),
      timeStandard: useTrueSolar ? 'true-solar' : 'civil',
      ...(useTrueSolar ? { longitude: lon } : {}),
    },
  };
}

export function toV2AstroBirth(birth: BirthForm) {
  const parts = parseBirthDateParts(birth);
  const solar = toSolarYmd(birth);
  const latitude = Number(birth.latitude);
  const longitude = Number(birth.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error('西洋星盘需要完整的出生地区经纬度。');
  }
  const tz = Number(birth.timezone);
  return {
    ...(birth.name.trim() ? { name: birth.name.trim() } : {}),
    gender: birth.gender,
    year: solar.year,
    month: solar.month,
    day: solar.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
    latitude,
    longitude,
    ...(birth.timeZoneId?.trim() ? { timeZoneId: birth.timeZoneId.trim() } : { timezone: Number.isFinite(tz) ? tz : 8 }),
    ...(birth.locationName.trim() ? { locationName: birth.locationName.trim() } : {}),
    useTrueSolarTime: birth.timeBasis === 'trueSolar',
  };
}

export function toV2QizhengBirth(birth: BirthForm) {
  const parts = parseBirthDateParts(birth);
  const solar = toSolarYmd(birth);
  const latitude = Number(birth.latitude);
  const longitude = Number(birth.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error('七政四余需要完整的出生地区经纬度。');
  }
  const tz = Number(birth.timezone);
  return {
    year: solar.year,
    month: solar.month,
    day: solar.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
    latitude,
    longitude,
    ...(birth.timeZoneId?.trim() ? { timeZoneId: birth.timeZoneId.trim() } : { timezone: Number.isFinite(tz) ? tz : 8 }),
    timeStandard: birth.timeBasis === 'trueSolar' ? ('true-solar' as const) : ('civil' as const),
  };
}

export function toV2QimenLifetimeBirth(birth: BirthForm) {
  const parts = parseBirthDateParts(birth);
  const lon = Number(birth.longitude);
  const useTrueSolar = birth.timeBasis === 'trueSolar' && Number.isFinite(lon);
  const tz = Number(birth.timezone);
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
    calendar: birth.dateType === 'lunar' ? ('lunar' as const) : ('solar' as const),
    ...(birth.dateType === 'lunar' && birth.isLeapMonth ? { leapMonth: true } : {}),
    ...(birth.timeZoneId?.trim() ? { timeZoneId: birth.timeZoneId.trim() } : { timezone: Number.isFinite(tz) ? tz : 8 }),
    timeStandard: useTrueSolar ? ('true-solar' as const) : ('civil' as const),
    ...(useTrueSolar ? { longitude: lon } : {}),
  };
}

export function toV2Location(birth: Pick<BirthForm, 'latitude' | 'longitude' | 'locationName'>) {
  const latitude = Number(birth.latitude);
  const longitude = Number(birth.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return undefined;
  return {
    latitude,
    longitude,
    ...(birth.locationName.trim() ? { locationName: birth.locationName.trim() } : {}),
  };
}

export function wholeSecondIsoNow(date = new Date()): string {
  return new Date(Math.floor(date.getTime() / 1000) * 1000).toISOString().replace('.000Z', 'Z');
}
