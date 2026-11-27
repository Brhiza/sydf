export type LocationLevel = 'province' | 'city' | 'district' | 'overseas';
export interface ChinaDistrictNode {
  name: string;
  longitude: number;
  latitude?: number;
}
export interface ChinaCityNode {
  name: string;
  longitude: number;
  latitude?: number;
  districts: readonly ChinaDistrictNode[];
}
export interface ChinaProvinceNode {
  name: string;
  longitude: number;
  latitude?: number;
  cities: readonly ChinaCityNode[];
}
export interface OverseasCityInput {
  name: string;
  country: string;
  aliases: readonly string[];
  timeZoneId: string;
  longitude: number;
  latitude: number;
}
export interface LocationEntry {
  name: string;
  displayName: string;
  level: LocationLevel;
  country: string;
  province?: string;
  city?: string;
  district?: string;
  longitude: number;
  latitude?: number;
  timezone?: number;
  timeZoneId?: string;
}
export declare const OVERSEAS_CITIES: readonly OverseasCityInput[];
export declare function getChinaProvinceOptions(): readonly ChinaProvinceNode[];
export declare function getChinaCityOptions(provinceName: string): readonly ChinaCityNode[];
export declare function getChinaDistrictOptions(provinceName: string, cityName: string): readonly ChinaDistrictNode[];
export declare function getOverseasLocations(): LocationEntry[];
export declare function searchLocations(query: string, limit?: number): LocationEntry[];
export declare function resolveLocationCoordinates(provinceOrCity: string, city?: string, district?: string): LocationEntry | null;
