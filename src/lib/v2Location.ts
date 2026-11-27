import { LunarDay, SolarDay } from 'mingyu-v2/calendar';
import {
  getChinaProvinceOptions,
  getOverseasLocations,
  searchLocations,
  type ChinaCityNode,
  type ChinaDistrictNode,
  type ChinaProvinceNode,
  type LocationEntry,
} from 'mingyu-v2/location';

export interface BirthPlaceProvinceOption {
  id: string;
  label: string;
  displayName?: string;
  longitude: number;
  latitude?: number;
}

export interface BirthPlaceCityOption {
  id: string;
  label: string;
  displayName?: string;
  provinceId: string;
  longitude: number;
  latitude?: number;
}

export interface BirthPlaceDistrictOption {
  id: string;
  label: string;
  displayName: string;
  provinceId: string;
  cityId: string;
  longitude: number;
  latitude?: number;
}

export interface BirthPlaceCascadePath {
  province: BirthPlaceProvinceOption;
  city?: BirthPlaceCityOption;
  district?: BirthPlaceDistrictOption;
}

export interface ResolvedBirthPlace {
  regionId: string;
  label: string;
  displayName: string;
  path: BirthPlaceCascadePath;
}

export interface OverseasRegionOption {
  id: string;
  label: string;
  locationName: string;
  country: string;
  timeZoneId: string;
  timezone: string;
  latitude: string;
  longitude: string;
}

export interface BirthDateValidationInput {
  year: number;
  month: number;
  day: number;
  dateType: 'solar' | 'lunar';
  isLeapMonth?: boolean;
}

export function getBirthDateValidationMessage(input: BirthDateValidationInput): string {
  const { year, month, day, dateType, isLeapMonth } = input;
  if (!Number.isInteger(year) || year < 1900 || year > 2100) {
    return '出生年份需在 1900 至 2100 年之间。';
  }
  if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(day) || day < 1 || day > 31) {
    return '出生月份或日期无效，请重新选择。';
  }
  try {
    if (dateType === 'lunar') {
      LunarDay.fromYmd(year, isLeapMonth ? -Math.abs(month) : month, day);
    } else {
      SolarDay.fromYmd(year, month, day);
    }
    return '';
  } catch {
    return dateType === 'lunar'
      ? (isLeapMonth ? `农历 ${year} 年没有闰${month}月或该月无 ${day} 日。` : `农历 ${year} 年${month}月没有 ${day} 日。`)
      : `公历 ${year} 年 ${month} 月没有 ${day} 日。`;
  }
}

const LEGACY_OVERSEAS_ID_BY_NAME: Record<string, string> = {
  东京: 'tokyo',
  新加坡: 'singapore',
  首尔: 'seoul',
  台北: 'taipei',
  香港: 'hongkong',
  澳门: 'macau',
  伦敦: 'london',
  巴黎: 'paris',
  纽约: 'newyork',
  洛杉矶: 'losangeles',
  旧金山: 'sanfrancisco',
  多伦多: 'toronto',
  温哥华: 'vancouver',
  悉尼: 'sydney',
  墨尔本: 'melbourne',
};

function offsetHoursFromTimeZoneId(timeZoneId?: string): string {
  if (!timeZoneId) return '8';
  try {
    const now = new Date('2024-01-15T12:00:00Z');
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timeZoneId,
      timeZoneName: 'shortOffset',
    }).formatToParts(now);
    const tzName = parts.find((p) => p.type === 'timeZoneName')?.value || '';
    const match = /GMT([+-]?\d+)(?::(\d+))?/.exec(tzName);
    if (match) {
      const hours = Number(match[1]);
      const mins = Number(match[2] || 0);
      const signed = hours >= 0 ? hours + mins / 60 : hours - mins / 60;
      return Number.isInteger(signed) ? String(signed) : String(Math.round(signed * 10) / 10);
    }
  } catch {
    // ignore Intl fallback error
  }
  return '8';
}

export const OVERSEAS_REGIONS: readonly OverseasRegionOption[] = (() => {
  const entries = getOverseasLocations();
  const mapped: OverseasRegionOption[] = entries.map((entry) => {
    const id = LEGACY_OVERSEAS_ID_BY_NAME[entry.name] || `overseas:${entry.name}`;
    return {
      id,
      label: `${entry.name}（${entry.country}）`,
      locationName: entry.name,
      country: entry.country,
      timeZoneId: entry.timeZoneId || 'Asia/Shanghai',
      timezone: entry.timezone !== undefined ? String(entry.timezone) : offsetHoursFromTimeZoneId(entry.timeZoneId),
      latitude: entry.latitude !== undefined ? String(entry.latitude) : '0',
      longitude: String(entry.longitude),
    };
  });
  if (!mapped.some((r) => r.id === 'tokyo')) {
    mapped.unshift({
      id: 'tokyo',
      label: '东京（日本）',
      locationName: '东京',
      country: '日本',
      timeZoneId: 'Asia/Tokyo',
      timezone: '9',
      latitude: '35.6762',
      longitude: '139.6503',
    });
  }
  if (!mapped.some((r) => r.id === 'singapore')) {
    mapped.unshift({
      id: 'singapore',
      label: '新加坡',
      locationName: '新加坡',
      country: '新加坡',
      timeZoneId: 'Asia/Singapore',
      timezone: '8',
      latitude: '1.3521',
      longitude: '103.8198',
    });
  }
  return mapped;
})();

const LEGACY_GB_TO_DISPLAY: Record<string, string> = {
  '11': '北京市',
  '1101': '北京市',
  '110101': '北京市 东城区',
  '31': '上海市',
  '3101': '上海市',
  '310101': '上海市 黄浦区',
  '44': '广东省',
  '4401': '广东省 广州市',
  '440106': '广东省 广州市 天河区',
  '51': '四川省',
  '5101': '四川省 成都市',
  '510107': '四川省 成都市 武侯区',
  '42': '湖北省',
  '4201': '湖北省 武汉市',
  '420106': '湖北省 武汉市 武昌区',
  '61': '陕西省',
  '6101': '陕西省 西安市',
  '610103': '陕西省 西安市 碑林区',
  '81': '香港',
  '8100': '香港',
  '810000': '香港',
  '71': '台湾',
  '7101': '台湾 台北',
  '710101': '台湾 台北',
};

interface BuiltLocationIndex {
  provinces: BirthPlaceProvinceOption[];
  citiesByProvince: Map<string, BirthPlaceCityOption[]>;
  districtsByCity: Map<string, BirthPlaceDistrictOption[]>;
  pathById: Map<string, BirthPlaceCascadePath>;
  byDisplayName: Map<string, BirthPlaceCascadePath>;
}

let cachedIndex: BuiltLocationIndex | null = null;

function cleanSpace(text: string): string {
  return text.replace(/[\s·,/]+/g, '').toLowerCase();
}

function makeDisplayName(parts: Array<string | undefined>): string {
  return [...new Set(parts.filter((p): p is string => Boolean(p && p.trim())))].join(' ');
}

function getLocationIndex(): BuiltLocationIndex {
  if (cachedIndex) return cachedIndex;

  const provinces: BirthPlaceProvinceOption[] = [];
  const citiesByProvince = new Map<string, BirthPlaceCityOption[]>();
  const districtsByCity = new Map<string, BirthPlaceDistrictOption[]>();
  const pathById = new Map<string, BirthPlaceCascadePath>();
  const byDisplayName = new Map<string, BirthPlaceCascadePath>();

  const rawProvinces: readonly ChinaProvinceNode[] = getChinaProvinceOptions();

  for (const p of rawProvinces) {
    const provinceId = p.name;
    const provOpt: BirthPlaceProvinceOption = {
      id: provinceId,
      label: p.name,
      displayName: p.name,
      longitude: p.longitude,
      latitude: p.latitude,
    };
    provinces.push(provOpt);
    const provPath: BirthPlaceCascadePath = { province: provOpt };
    pathById.set(provinceId, provPath);
    byDisplayName.set(cleanSpace(p.name), provPath);

    const cityList: BirthPlaceCityOption[] = [];
    for (const c of p.cities as readonly ChinaCityNode[]) {
      const cityId = `${provinceId}/${c.name}`;
      const cityDisplay = makeDisplayName([p.name, c.name === p.name || c.name === '市辖区' || c.name === '县' ? undefined : c.name]);
      const cityOpt: BirthPlaceCityOption = {
        id: cityId,
        label: c.name,
        displayName: cityDisplay || p.name,
        provinceId,
        longitude: c.longitude,
        latitude: c.latitude,
      };
      cityList.push(cityOpt);
      const cityPath: BirthPlaceCascadePath = { province: provOpt, city: cityOpt };
      pathById.set(cityId, cityPath);
      if (cityOpt.displayName) byDisplayName.set(cleanSpace(cityOpt.displayName), cityPath);
      byDisplayName.set(cleanSpace(`${p.name}${c.name}`), cityPath);

      const districtList: BirthPlaceDistrictOption[] = [];
      for (const d of c.districts as readonly ChinaDistrictNode[]) {
        const districtId = `${cityId}/${d.name}`;
        const distDisplay = makeDisplayName([
          p.name,
          c.name === p.name || c.name === '市辖区' || c.name === '县' ? undefined : c.name,
          d.name,
        ]);
        const distOpt: BirthPlaceDistrictOption = {
          id: districtId,
          label: d.name,
          displayName: distDisplay,
          provinceId,
          cityId,
          longitude: d.longitude,
          latitude: d.latitude,
        };
        districtList.push(distOpt);
        const distPath: BirthPlaceCascadePath = { province: provOpt, city: cityOpt, district: distOpt };
        pathById.set(districtId, distPath);
        byDisplayName.set(cleanSpace(distDisplay), distPath);
        byDisplayName.set(cleanSpace(`${p.name}${c.name}${d.name}`), distPath);
        byDisplayName.set(cleanSpace(d.name), byDisplayName.get(cleanSpace(d.name)) || distPath);
      }
      if (!districtList.length) {
        districtList.push({
          id: cityId,
          label: c.name,
          displayName: cityDisplay || p.name,
          provinceId,
          cityId,
          longitude: c.longitude,
          latitude: c.latitude,
        });
      }
      districtsByCity.set(cityId, districtList);
    }
    citiesByProvince.set(provinceId, cityList);
  }

  cachedIndex = { provinces, citiesByProvince, districtsByCity, pathById, byDisplayName };
  return cachedIndex;
}

export function getBirthPlaceProvinceOptions(): readonly BirthPlaceProvinceOption[] {
  return getLocationIndex().provinces;
}

export function getBirthPlaceCityOptions(provinceId: string): readonly BirthPlaceCityOption[] {
  const mappedId = LEGACY_GB_TO_DISPLAY[provinceId] || provinceId;
  return getLocationIndex().citiesByProvince.get(mappedId)
    || getLocationIndex().citiesByProvince.get(provinceId)
    || [];
}

export function getBirthPlaceDistrictOptions(cityId: string): readonly BirthPlaceDistrictOption[] {
  const mappedId = LEGACY_GB_TO_DISPLAY[cityId];
  const idx = getLocationIndex();
  if (idx.districtsByCity.has(cityId)) return idx.districtsByCity.get(cityId)!;
  if (mappedId) {
    const path = findBirthPlaceByDisplayName(mappedId);
    if (path?.city) return idx.districtsByCity.get(path.city.id) || [];
    if (path?.province) {
      const firstCity = idx.citiesByProvince.get(path.province.id)?.[0];
      if (firstCity) return idx.districtsByCity.get(firstCity.id) || [];
    }
  }
  return [];
}

export function findBirthPlaceByDisplayName(displayName?: string | null): BirthPlaceCascadePath | null {
  if (!displayName?.trim()) return null;
  const idx = getLocationIndex();
  const key = cleanSpace(displayName);
  const direct = idx.byDisplayName.get(key);
  if (direct) return direct;
  // Fuzzy match via searchLocations
  const matches = searchLocations(displayName.trim(), 5);
  for (const m of matches) {
    if (m.level === 'overseas') continue;
    if (m.province && m.city && m.district) {
      const p = idx.pathById.get(`${m.province}/${m.city}/${m.district}`);
      if (p) return p;
    }
    if (m.province && m.city) {
      const p = idx.pathById.get(`${m.province}/${m.city}`);
      if (p) return p;
    }
    if (m.province) {
      const p = idx.pathById.get(m.province);
      if (p) return p;
    }
  }
  return null;
}

export function findBirthPlaceByRegionId(regionId?: string | null): BirthPlaceCascadePath | null {
  if (!regionId?.trim()) return null;
  const idx = getLocationIndex();
  const direct = idx.pathById.get(regionId.trim());
  if (direct) return direct;
  const legacyDisplay = LEGACY_GB_TO_DISPLAY[regionId.trim()];
  if (legacyDisplay) return findBirthPlaceByDisplayName(legacyDisplay);
  return findBirthPlaceByDisplayName(regionId.trim());
}

export function searchBirthPlaces(
  query: string,
  options: { limit?: number; levels?: Array<'province' | 'city' | 'district'> } = {},
): ResolvedBirthPlace[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const limit = options.limit ?? 16;
  const allowedLevels = options.levels ? new Set<string>(options.levels) : null;
  const idx = getLocationIndex();
  const entries: LocationEntry[] = searchLocations(trimmed, limit * 2);
  const results: ResolvedBirthPlace[] = [];
  const seen = new Set<string>();

  for (const entry of entries) {
    if (entry.level === 'overseas') continue;
    if (allowedLevels && !allowedLevels.has(entry.level)) continue;
    let path: BirthPlaceCascadePath | undefined;
    if (entry.province && entry.city && entry.district) {
      path = idx.pathById.get(`${entry.province}/${entry.city}/${entry.district}`);
    } else if (entry.province && entry.city) {
      path = idx.pathById.get(`${entry.province}/${entry.city}`);
    } else if (entry.province) {
      path = idx.pathById.get(entry.province);
    }
    if (!path) {
      path = findBirthPlaceByDisplayName(entry.displayName) || undefined;
    }
    if (!path) continue;
    const nodeId = path.district?.id || path.city?.id || path.province.id;
    if (seen.has(nodeId)) continue;
    seen.add(nodeId);
    results.push({
      regionId: nodeId,
      label: path.district?.label || path.city?.label || path.province.label,
      displayName: path.district?.displayName || path.city?.displayName || path.province.displayName || path.province.label,
      path,
    });
    if (results.length >= limit) break;
  }

  return results;
}

export function resolveBirthPlaceApproximateLatitude(regionId?: string | null): number {
  const path = findBirthPlaceByRegionId(regionId);
  const lat = path?.district?.latitude ?? path?.city?.latitude ?? path?.province.latitude;
  if (typeof lat === 'number' && Number.isFinite(lat)) return lat;
  return 35.0;
}
