import { LunarDay, SolarDay } from 'mingyu-v2/calendar';
import { runV2, type V2CalculateResult } from './mingyuV2';
import { toV2BaziBirthOrRange, type BirthForm } from './v2Birth';
import { getCalendarEvents } from './calendarEvents';

export type AlmanacMode = 'general' | 'personal';

export interface AlmanacProfile extends BirthForm {
  id: string;
  label: string;
}

export type AlmanacTopic =
  | 'move'
  | 'marriage'
  | 'opening'
  | 'contract'
  | 'travel'
  | 'medical'
  | 'study'
  | 'burial'
  | 'renovation'
  | 'custom';

export type AlmanacCandidateStatus = '未见已列限制' | '需要核对' | '有明确限制';

export interface AlmanacScreeningReason {
  source: '事项忌项' | '通用限制' | '参与人关系' | '四离四绝' | '交节' | '事项未明确列宜' | '时段限制';
  text: string;
  strength: '明确限制' | '条件提示';
}

export interface AlmanacScreening {
  status: AlmanacCandidateStatus;
  reasons: AlmanacScreeningReason[];
  limitation: string;
}

export interface AlmanacBaziMatch {
  stemElement: string;
  branchElement: string;
  scoreDelta: number;
  participants: Array<{
    name: string;
    favorableHits: string[];
    unfavorableHits: string[];
  }>;
  summary: string;
}

export interface AlmanacMoonPhase {
  utcDateTime: string;
  eightPhaseName: string;
  waxing: boolean;
  phaseAngleDegrees: number;
  illuminationFraction: number;
  previous?: { name: string; utcDateTime: string };
  current?: { name: string; utcDateTime: string };
  next?: { name: string; utcDateTime: string };
}

export interface AlmanacHourCandidate {
  name: string;
  range: string;
  ganzhi: string;
  twelveStar: string;
  recommends: string[];
  avoids: string[];
  match: { support: string[]; caution: string[]; restriction: string | null };
  screening: AlmanacScreening;
  baziMatch?: AlmanacBaziMatch;
  preference: { withinWorkHours: boolean; preferredTime: boolean };
}

export interface AlmanacDayCandidate {
  date: string;
  weekday: string;
  lunarDate: string;
  lunarDateWarning?: string;
  jieBoundary: string | null;
  fourTermination: string | null;
  moonPhase?: AlmanacMoonPhase | null;
  ganzhi: { year: string; month: string; day: string };
  dayOfficer: string;
  twelveStar: string;
  twentyEightStar: string;
  nineStar: string;
  traditionalFacts: {
    nayin: string;
    kongWang: string[];
    fetusGod: string;
    dailyDirections: {
      joy: string;
      wealth: string;
      mascot: string;
      yangGui: string;
      yinGui: string;
    };
    twentyEightStar: { name: string; element: string; animal: string; direction: string; luck: string };
    nineStar: { name: string; fullName: string; color: string; wuxing: string; dipper: string; direction: string };
    zodiac: string;
    pengzu: { stem: string; branch: string };
    annualDirections: Array<{ name: string; branch: string; direction: string }>;
    limitation: string;
  };
  clash: string;
  recommends: string[];
  avoids: string[];
  match: { support: string[]; caution: string[]; restriction: string | null };
  gods: Array<{ name: string; luck: string; source?: string }>;
  screening: AlmanacScreening;
  baziMatch?: AlmanacBaziMatch;
  preference: { isWeekend: boolean; matchesWeekend: boolean };
  hours: AlmanacHourCandidate[];
}

export interface AlmanacParticipantRelationConflict {
  scope: 'year' | 'day';
  targetBranch: string;
  type: '冲' | '刑' | '害' | '破';
  detail?: string;
}

export interface AlmanacParticipantProfile {
  id: string;
  name: string;
  dayMaster?: string;
  basis: { precision: string; excludedSeconds: number; utcTimestamp?: number };
  variants: Array<{
    yearBranch: string;
    dayBranch: string;
    intervals: Array<{ startTimestamp: number; endTimestamp: number; endExclusive: true }>;
  }>;
  relationsByBranch: Array<{
    candidateBranch: string;
    stability: '稳定' | '有条件';
    outcomes: Array<{
      yearBranch: string;
      dayBranch: string;
      conflicts: AlmanacParticipantRelationConflict[];
    }>;
  }>;
  baziUsefulGod?: {
    dayMaster: string;
    dayMasterElement: string;
    incrementStatus: string;
    favorable: string[];
    primaryUnfavorable: string[];
    unfavorable: string[];
    climateReferenceOrder: string[];
  };
  baziUsefulGodNote?: string;
  limitation: string;
}

export interface AlmanacRecommendationDay {
  date: string;
  weekday: string;
  lunarDate: string;
  tier: '优选' | '次选' | '慎用';
  rankScore: number;
  huangdao: boolean;
  dayOfficer: string;
  keyAuspiciousGods: string[];
  majorTabooGods: string[];
  baziMatchSummary?: string;
  bestHours: Array<{
    name: string;
    range: string;
    ganzhi: string;
    twelveStar: string;
    huangdao: boolean;
    status: string;
    baziMatchSummary?: string;
  }>;
}

export interface AlmanacData {
  input: Record<string, unknown>;
  topicLabel: string;
  keywords: string[];
  preferences: {
    weekendPreference: 'any' | 'prefer' | 'avoid';
    timePreferences: Array<'work-hours' | 'morning' | 'afternoon'>;
  };
  page?: { offset: number; limit: number; total: number; nextOffset: number | null };
  days: AlmanacDayCandidate[];
  participants: AlmanacParticipantProfile[];
  recommendations: {
    preferredDays: AlmanacRecommendationDay[];
    secondaryDays: AlmanacRecommendationDay[];
    cautionDays: AlmanacRecommendationDay[];
    ranked: AlmanacRecommendationDay[];
    rule: string;
  };
  limitations: string[];
  v2Result?: V2CalculateResult;
}

export interface LocalAlmanacRequest {
  mode: AlmanacMode;
  topic: AlmanacPurpose | 'custom';
  startDate: string;
  endDate: string;
  profile?: AlmanacProfile | null;
  profiles?: AlmanacProfile[] | null;
  customKeyword?: string;
  page?: { offset?: number; limit?: number };
  includeBaziMatch?: boolean;
  includeMoonPhase?: boolean;
  weekendPreference?: 'any' | 'prefer' | 'avoid';
  timePreferences?: Array<'work-hours' | 'morning' | 'afternoon'>;
  detailMode?: 'compact' | 'full';
  schools?: string[];
  includeClassics?: boolean;
  outputLanguage?: string;
}

export interface AlmanacCalendarDateMeta {
  lunarLabel: string;
  eventLabel: string;
  eventType: 'festival' | 'term' | null;
}

type CoreAlmanacTopic = Exclude<AlmanacTopic, 'custom'>;

export type AlmanacPurpose =
  | 'career-interview'
  | 'career-onboarding'
  | 'career-project-launch'
  | 'career-product-launch'
  | 'property-purchase'
  | 'property-rental'
  | 'purchase-vehicle'
  | 'purchase-major'
  | 'office-relocation'
  | 'home-device-install'
  | 'home-cleaning'
  | 'home-pet-arrival'
  | 'life-family-meeting'
  | 'life-gathering'
  | 'life-haircut'
  | 'medical-checkup'
  | 'marriage-engagement'
  | 'marriage-registration'
  | 'marriage-wedding'
  | 'move-relocation'
  | 'move-entry'
  | 'move-bed'
  | 'renovation-start'
  | 'renovation-ground'
  | 'renovation-beam'
  | 'renovation-door'
  | 'opening-business'
  | 'opening-work'
  | 'contract-signing'
  | 'contract-trading'
  | 'contract-finance'
  | 'travel-trip'
  | 'travel-appointment'
  | 'study-enrollment'
  | 'study-exam'
  | 'study-training'
  | 'study-prayer'
  | 'study-worship'
  | 'study-child'
  | 'medical-visit'
  | 'medical-treatment'
  | 'medical-recovery'
  | 'burial-funeral'
  | 'burial-tomb'
  | 'burial-relocation';

export type AlmanacAuspiceLevel = '大吉' | '吉' | '小吉' | '平' | '慎用' | '不宜';

export interface AlmanacPurposeOption {
  value: AlmanacPurpose;
  label: string;
  coreTopic: AlmanacTopic;
  keywords: string[];
}

export interface AlmanacPurposeEvaluation {
  level: AlmanacAuspiceLevel;
  usable: boolean;
  reason: string;
  matchedRecommends: string[];
  matchedAvoids: string[];
  goodGodCount: number;
  badGodCount: number;
}

const calendarDateMetaCache = new Map<string, AlmanacCalendarDateMeta>();

export const almanacTopicGroups: Array<{ label: string; options: AlmanacPurposeOption[] }> = [
  { label: '职场与项目', options: [
    { value: 'career-interview', label: '求职面试', coreTopic: 'custom', keywords: ['雇佣', '会亲友'] },
    { value: 'career-onboarding', label: '入职到岗', coreTopic: 'travel', keywords: ['赴任', '出行'] },
    { value: 'career-project-launch', label: '项目启动', coreTopic: 'opening', keywords: ['开市', '祈福'] },
    { value: 'career-product-launch', label: '产品或网站上线', coreTopic: 'opening', keywords: ['开市', '挂匾'] },
  ] },
  { label: '房产与消费', options: [
    { value: 'property-purchase', label: '买房签约', coreTopic: 'contract', keywords: ['置产', '交易', '立券'] },
    { value: 'property-rental', label: '租房签约', coreTopic: 'contract', keywords: ['交易', '立券'] },
    { value: 'purchase-vehicle', label: '购车提车', coreTopic: 'contract', keywords: ['交易', '纳财'] },
    { value: 'purchase-major', label: '大额采购', coreTopic: 'contract', keywords: ['交易', '纳财'] },
  ] },
  { label: '现代居家', options: [
    { value: 'office-relocation', label: '办公室搬迁', coreTopic: 'move', keywords: ['移徙', '入宅'] },
    { value: 'home-device-install', label: '安装重要设备', coreTopic: 'custom', keywords: ['安机械'] },
    { value: 'home-cleaning', label: '搬家清洁或大扫除', coreTopic: 'custom', keywords: ['扫舍'] },
    { value: 'home-pet-arrival', label: '迎接宠物到家', coreTopic: 'custom', keywords: ['纳畜'] },
  ] },
  { label: '日常生活', options: [
    { value: 'life-family-meeting', label: '见家长', coreTopic: 'custom', keywords: ['会亲友', '归宁'] },
    { value: 'life-gathering', label: '聚会或团建', coreTopic: 'custom', keywords: ['会亲友'] },
    { value: 'life-haircut', label: '理发造型', coreTopic: 'custom', keywords: ['理发', '整手足甲', '沐浴'] },
    { value: 'medical-checkup', label: '体检复查', coreTopic: 'medical', keywords: ['求医'] },
  ] },
  { label: '婚嫁', options: [
    { value: 'marriage-engagement', label: '订婚纳采', coreTopic: 'marriage', keywords: ['纳采', '订盟'] },
    { value: 'marriage-registration', label: '登记领证', coreTopic: 'marriage', keywords: ['嫁娶'] },
    { value: 'marriage-wedding', label: '举办婚礼', coreTopic: 'marriage', keywords: ['嫁娶', '会亲友', '安床'] },
  ] },
  { label: '搬迁与修造', options: [
    { value: 'move-relocation', label: '搬家移徙', coreTopic: 'move', keywords: ['移徙'] },
    { value: 'move-entry', label: '入宅乔迁', coreTopic: 'move', keywords: ['入宅'] },
    { value: 'move-bed', label: '安床置床', coreTopic: 'move', keywords: ['安床'] },
    { value: 'renovation-start', label: '装修开工', coreTopic: 'renovation', keywords: ['修造', '拆卸'] },
    { value: 'renovation-ground', label: '动土起基', coreTopic: 'renovation', keywords: ['动土', '起基'] },
    { value: 'renovation-beam', label: '上梁盖屋', coreTopic: 'renovation', keywords: ['竖柱', '上梁', '盖屋'] },
    { value: 'renovation-door', label: '安装门户', coreTopic: 'renovation', keywords: ['安门'] },
  ] },
  { label: '事业与交易', options: [
    { value: 'opening-business', label: '开业开张', coreTopic: 'opening', keywords: ['开市', '挂匾'] },
    { value: 'opening-work', label: '开工启用', coreTopic: 'opening', keywords: ['开市', '祈福'] },
    { value: 'contract-signing', label: '签约立券', coreTopic: 'contract', keywords: ['立券'] },
    { value: 'contract-trading', label: '交易买卖', coreTopic: 'contract', keywords: ['交易'] },
    { value: 'contract-finance', label: '纳财开仓', coreTopic: 'contract', keywords: ['纳财', '开仓', '出货财'] },
  ] },
  { label: '出行与赴任', options: [
    { value: 'travel-trip', label: '出行远游', coreTopic: 'travel', keywords: ['出行'] },
    { value: 'travel-appointment', label: '上任赴职', coreTopic: 'travel', keywords: ['赴任'] },
  ] },
  { label: '学业与祈愿', options: [
    { value: 'study-enrollment', label: '入学报名', coreTopic: 'study', keywords: ['入学'] },
    { value: 'study-exam', label: '考试应试', coreTopic: 'study', keywords: ['入学', '祈福'] },
    { value: 'study-training', label: '拜师进修', coreTopic: 'study', keywords: ['入学', '会亲友'] },
    { value: 'study-prayer', label: '祈福还愿', coreTopic: 'study', keywords: ['祈福'] },
    { value: 'study-worship', label: '祭祀礼拜', coreTopic: 'study', keywords: ['祭祀'] },
    { value: 'study-child', label: '求嗣祈子', coreTopic: 'study', keywords: ['求嗣'] },
  ] },
  { label: '医疗与康复', options: [
    { value: 'medical-visit', label: '求医问诊', coreTopic: 'medical', keywords: ['求医', '治病'] },
    { value: 'medical-treatment', label: '手术治疗', coreTopic: 'medical', keywords: ['治病', '解除'] },
    { value: 'medical-recovery', label: '康复调养', coreTopic: 'medical', keywords: ['解除', '沐浴'] },
  ] },
  { label: '丧葬与修坟', options: [
    { value: 'burial-funeral', label: '入殓安葬', coreTopic: 'burial', keywords: ['入殓', '安葬', '移柩', '成服', '除服'] },
    { value: 'burial-tomb', label: '修坟立碑', coreTopic: 'burial', keywords: ['修坟', '立碑'] },
    { value: 'burial-relocation', label: '迁坟启钻', coreTopic: 'burial', keywords: ['启钻', '移柩'] },
  ] },
];

export const almanacTopicOptions = almanacTopicGroups.flatMap((group) => group.options);
const almanacPurposeMap = new Map(almanacTopicOptions.map((item) => [item.value, item]));

export function getDefaultAlmanacPurpose(topic: AlmanacTopic): AlmanacPurpose {
  const defaults: Record<CoreAlmanacTopic, AlmanacPurpose> = {
    marriage: 'marriage-wedding',
    move: 'move-entry',
    opening: 'opening-business',
    contract: 'contract-signing',
    travel: 'travel-trip',
    medical: 'medical-visit',
    study: 'study-exam',
    burial: 'burial-funeral',
    renovation: 'renovation-start',
  };
  return topic === 'custom' ? 'study-exam' : defaults[topic];
}

function requireAlmanacPurpose(purpose: AlmanacPurpose) {
  const definition = almanacPurposeMap.get(purpose);
  if (!definition) throw new Error('请选择需要择日的具体事项。');
  return definition;
}

function formatDateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function getAlmanacCalendarDateMeta(dateKey: string): AlmanacCalendarDateMeta {
  const cached = calendarDateMetaCache.get(dateKey);
  if (cached) return cached;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) throw new Error('日期格式不正确。');
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (formatDateKey(date) !== dateKey) throw new Error('日期不存在。');

  const events = getCalendarEvents(dateKey);
  const event = events[0];
  const lunar = SolarDay.fromYmd(year, month, day).getLunarDay();
  const meta: AlmanacCalendarDateMeta = {
    lunarLabel: `${lunar.getLunarMonth().getName()}${lunar.getName()}`,
    eventLabel: event?.label || '',
    eventType: event?.type === 'term' ? 'term' : event ? 'festival' : null,
  };
  calendarDateMetaCache.set(dateKey, meta);
  return meta;
}

function parseBirth(profile: BirthForm) {
  const [year, month, day] = profile.date.split('-').map(Number);
  const [hour, minute] = profile.time.split(':').map(Number);
  if (![year, month, day].every(Number.isFinite)) throw new Error('当前案例的出生日期不完整。');
  const kind = profile.clockKind ?? 'exact';
  if (kind === 'exact' && (!Number.isFinite(hour) || !Number.isFinite(minute))) {
    throw new Error('当前案例的出生时间不完整。');
  }
  return {
    year,
    month,
    day,
    hour: Number.isFinite(hour) ? hour : 12,
    minute: Number.isFinite(minute) ? minute : 0,
  };
}

export function getDefaultAlmanacMonth(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export function getAlmanacMonthRange(monthKey: string) {
  const match = /^(\d{4})-(\d{2})$/.exec(monthKey);
  if (!match) throw new Error('月份格式不正确。');
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12) throw new Error('请选择 1900 年至 2100 年之间的月份。');
  const start = new Date(year, month - 1, 1, 12, 0, 0, 0);
  const end = new Date(year, month, 0, 12, 0, 0, 0);
  return { startDate: formatDateKey(start), endDate: formatDateKey(end) };
}

export function getAlmanacPeriodRange(monthCount: 1 | 3 | 6 | 12, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  const targetMonthStart = new Date(start.getFullYear(), start.getMonth() + monthCount, 1, 12, 0, 0, 0);
  const targetMonthLastDay = new Date(targetMonthStart.getFullYear(), targetMonthStart.getMonth() + 1, 0, 12, 0, 0, 0).getDate();
  const endExclusive = new Date(
    targetMonthStart.getFullYear(),
    targetMonthStart.getMonth(),
    Math.min(start.getDate(), targetMonthLastDay),
    12,
    0,
    0,
    0,
  );
  const end = new Date(endExclusive);
  end.setDate(end.getDate() - 1);
  if (end.getFullYear() > 2100) throw new Error('查看范围不能超过 2100 年。');
  return { startDate: formatDateKey(start), endDate: formatDateKey(end) };
}

export function getAlmanacDateChunks(startDate: string, endDate: string) {
  const parseDate = (value: string) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) throw new Error('日期格式不正确。');
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
    if (formatDateKey(date) !== value) throw new Error('日期不存在。');
    return date;
  };
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (end < start) throw new Error('查看范围不正确。');
  const chunks: Array<{ startDate: string; endDate: string }> = [];
  let cursor = start;
  while (cursor <= end) {
    const chunkEnd = new Date(cursor);
    chunkEnd.setDate(chunkEnd.getDate() + 30);
    if (chunkEnd > end) chunkEnd.setTime(end.getTime());
    chunks.push({ startDate: formatDateKey(cursor), endDate: formatDateKey(chunkEnd) });
    cursor = new Date(chunkEnd);
    cursor.setDate(cursor.getDate() + 1);
  }
  return chunks;
}

export function shiftAlmanacMonth(monthKey: string, amount: number) {
  const range = getAlmanacMonthRange(monthKey);
  const [year, month] = range.startDate.split('-').map(Number);
  const shifted = new Date(year, month - 1 + amount, 1, 12, 0, 0, 0);
  return getDefaultAlmanacMonth(shifted);
}

export function isAlmanacProfileComplete(profile?: AlmanacProfile | null) {
  if (!profile) return false;
  const kind = profile.clockKind ?? 'exact';
  if (kind === 'range') {
    return Boolean(profile.rangeStart && profile.rangeEnd);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(profile.date)) return false;
  if (kind === 'exact' && !/^\d{2}:\d{2}$/.test(profile.time)) return false;
  try {
    const { year, month, day, hour, minute } = parseBirth(profile);
    if (year < 1900 || year > 2100) return false;
    if (kind === 'exact' && (hour < 0 || hour > 23 || minute < 0 || minute > 59)) return false;
    if (profile.dateType === 'lunar') {
      LunarDay.fromYmd(year, profile.isLeapMonth ? -Math.abs(month) : month, day).getSolarDay();
    } else {
      const solar = SolarDay.fromYmd(year, month, day);
      if (solar.getYear() !== year || solar.getMonth() !== month || solar.getDay() !== day) return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function createAlmanacParticipant(profile: AlmanacProfile) {
  const normalized: AlmanacProfile = profile.clockKind === 'range'
    ? { ...profile, clockKind: 'unknown' }
    : profile;
  const { birth } = toV2BaziBirthOrRange(normalized);
  if (!birth) throw new Error('当前案例的出生资料不完整。');
  return {
    name: profile.name.trim() || profile.label,
    gender: profile.gender,
    birth,
  };
}

export async function generateLocalAlmanac(request: LocalAlmanacRequest): Promise<AlmanacData> {
  const selectedProfiles = request.mode === 'personal'
    ? requirePersonalProfiles(request.profiles?.length ? request.profiles : request.profile ? [request.profile] : [])
    : [];
  const participants = selectedProfiles.map(createAlmanacParticipant);

  const purpose = request.topic === 'custom' ? null : requireAlmanacPurpose(request.topic);
  const coreTopic: AlmanacTopic = purpose?.coreTopic || 'custom';
  const promptConfig = {
    ...(request.detailMode ? { detailMode: request.detailMode } : {}),
    ...(request.schools?.length ? { schools: request.schools } : {}),
    ...(request.includeClassics !== undefined ? { includeClassics: request.includeClassics } : {}),
  };

  const v2Result = await runV2('almanac', {
    question: purpose ? `${purpose.label}择日与时辰评估` : '黄历每日宜忌与时辰评估',
    topic: coreTopic,
    ...(coreTopic === 'custom' ? { customKeyword: request.customKeyword?.trim() || '日常' } : {}),
    startDate: request.startDate,
    endDate: request.endDate,
    ...(request.page ? { page: request.page } : {}),
    ...(participants.length ? { participants } : {}),
    includeBaziMatch: request.includeBaziMatch ?? (request.mode === 'personal'),
    includeMoonPhase: request.includeMoonPhase ?? true,
    ...(request.weekendPreference ? { weekendPreference: request.weekendPreference } : {}),
    ...(request.timePreferences?.length ? { timePreferences: request.timePreferences } : {}),
    ...(request.outputLanguage ? { outputLanguage: request.outputLanguage } : {}),
    ...(Object.keys(promptConfig).length ? { prompt: promptConfig } : {}),
  });

  const rawData = v2Result.data as AlmanacData;
  const mappedParticipants: AlmanacParticipantProfile[] = (rawData.participants || []).map((participant, index) => ({
    ...participant,
    id: selectedProfiles[index]?.id || String(participant.id),
    dayMaster: participant.baziUsefulGod?.dayMaster,
  }));

  return {
    ...rawData,
    participants: mappedParticipants,
    topicLabel: purpose ? purpose.label : rawData.topicLabel,
    v2Result,
  };
}

function requirePersonalProfile(profile?: AlmanacProfile | null): AlmanacProfile {
  if (!isAlmanacProfileComplete(profile)) throw new Error('请先添加并完善出生日期和时间，再使用个人历。');
  return profile as AlmanacProfile;
}

function requirePersonalProfiles(profiles: Array<AlmanacProfile | null | undefined>): AlmanacProfile[] {
  const uniqueProfiles = profiles
    .filter((profile): profile is AlmanacProfile => Boolean(profile))
    .filter((profile, index, all) => all.findIndex((candidate) => candidate.id === profile.id) === index)
    .map(requirePersonalProfile);
  if (!uniqueProfiles.length) throw new Error('请先选择至少一个资料完整的案例，再使用个人历。');
  return uniqueProfiles;
}

export function getAlmanacCandidateStatus(_result: AlmanacData, day: AlmanacDayCandidate): AlmanacCandidateStatus {
  return day.screening.status;
}

function matchAlmanacKeywords(values: string[], keywords: string[]) {
  return [...new Set(values.filter((value) => keywords.some((keyword) => value.includes(keyword))))];
}

export function evaluateAlmanacPurposeDay(
  _result: AlmanacData,
  day: AlmanacDayCandidate,
  purpose: AlmanacPurpose,
): AlmanacPurposeEvaluation {
  const definition = requireAlmanacPurpose(purpose);
  const matchedRecommends = matchAlmanacKeywords(day.recommends, definition.keywords);
  const matchedAvoids = matchAlmanacKeywords(day.avoids, definition.keywords);
  const goodGodCount = day.gods.filter((fact) => fact.luck === '吉').length;
  const badGodCount = day.gods.filter((fact) => fact.luck === '凶').length;
  const relevantReasons = day.screening.reasons.filter((reason) => reason.source !== '事项未明确列宜');
  const directConflictCount = relevantReasons.filter(
    (reason) => reason.source === '参与人关系' && reason.strength === '明确限制',
  ).length;
  const strongConstraintCount = relevantReasons.filter((reason) => reason.strength === '明确限制').length;
  const hasConditionalWarning = relevantReasons.some((reason) => reason.strength === '条件提示');

  let level: AlmanacAuspiceLevel;
  if (matchedAvoids.length || strongConstraintCount > 0) {
    level = matchedAvoids.length > 1 || directConflictCount > 0 || strongConstraintCount > 1 ? '不宜' : '慎用';
  } else if (hasConditionalWarning) {
    level = '慎用';
  } else if (!matchedRecommends.length) {
    level = '平';
  } else {
    const godBalance = goodGodCount - badGodCount;
    if ((matchedRecommends.length >= 2 && godBalance > 0) || godBalance >= 4) level = '大吉';
    else if (matchedRecommends.length >= 2 || godBalance >= 0) level = '吉';
    else level = '小吉';
  }

  const reason = level === '大吉'
    ? '各项条件较协调，可优先考虑。'
    : level === '吉'
      ? '条件相符且无明显冲突，可与其他日期比较。'
      : level === '小吉'
        ? '基本条件相符，可作为备选。'
        : level === '平'
          ? '没有明显利弊，按现实安排决定。'
          : level === '慎用'
            ? '存在需要避让的条件，非必要可换一天。'
            : '不利条件较明显，不建议选择。';

  return {
    level,
    usable: level === '大吉' || level === '吉' || level === '小吉',
    reason,
    matchedRecommends,
    matchedAvoids,
    goodGodCount,
    badGodCount,
  };
}
