export interface TarotCardSpec {
  name: string;
  type: string;
  number: number;
  keywords: string[];
  element: string;
  archetype: string;
}
export interface TarotSpreadSpec {
  name: string;
  description: string;
  positions: string[];
  cardCount: number;
}
export type TarotSpreadId =
  | 'single' | 'three' | 'love' | 'career' | 'decision' | 'celtic'
  | 'chakra' | 'year' | 'mindBodySpirit' | 'horseshoe' | 'holyTriangle' | 'universal'
  | 'fourElements' | 'hexagram' | 'relationship' | 'wealth' | 'problemSolving' | 'twelveHouses';
export interface LenormandCardSpec {
  id: number;
  name: string;
  keywords: string[];
  meaning: string;
}
export interface LenormandSpreadSpec {
  name: string;
  positions: string[];
}
export type LenormandSpreadId = 'single' | 'three' | 'five' | 'relationship' | 'decision' | 'nine' | 'element' | 'grandTableau';
export interface Hexagram {
  id: number;
  name: string;
  shortName: string;
  upper: string;
  lower: string;
  palace: string;
  guaCi: string;
  tuanCi: string;
  daXiang: string;
  wenYan?: string;
  yongCi?: string;
  yaos: Array<{
    position: number;
    positionName: string;
    yaoCi: string;
    xiaoXiang: string;
    explanation?: string;
  }>;
  sourceRevision: number;
}
export interface ZhouyiWingEntry {
  id: string;
  wing: string;
  chapter: string;
  title: string;
  trigrams?: string[];
  text: string;
}
export declare const TAROT_DATA: {
  source: unknown;
  cards: readonly TarotCardSpec[];
  spreads: Record<TarotSpreadId, TarotSpreadSpec>;
  frameworks: Record<string, unknown>;
  schools: Record<string, unknown>;
};
export declare const LENORMAND_DATA: {
  source: unknown;
  cards: readonly LenormandCardSpec[];
  spreads: Record<LenormandSpreadId, LenormandSpreadSpec>;
  fixed: Record<string, string>;
  schools: Record<string, unknown>;
};
export declare const ZHOUYI_HEXAGRAMS: readonly Hexagram[];
export declare const ZHOUYI_WINGS: readonly ZhouyiWingEntry[];
export declare const allHexagrams: readonly Hexagram[];
export declare const allWings: readonly ZhouyiWingEntry[];
export declare function findHexagram(value: number | string): Hexagram | undefined;
export declare function searchWings(params?: {
  wing?: string;
  chapter?: string;
  trigram?: string;
  text?: string;
  offset?: number;
  limit?: number;
}): {
  items: Array<ZhouyiWingEntry & { excerpt?: string }>;
  total: number;
  offset: number;
  limit: number;
  nextOffset: number | null;
};
export declare function analyzeTarotRelations(cards: any[]): any;
export declare function analyzeLenormandRelations(spreadType: string, cards: any[], combinations: any[]): any;
