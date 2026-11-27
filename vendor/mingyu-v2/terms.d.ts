export type MetaphysicsTermCategory = '八字' | '紫微斗数' | '星盘' | '奇门遁甲' | '六爻' | '大六壬' | '风水' | '通用术数' | string;
export interface MetaphysicsTerm {
  term: string;
  category: MetaphysicsTermCategory;
  pinyin?: string;
  summary: string;
  positive?: string;
  negative?: string;
  advice?: string;
  detail?: string;
  classicRef?: string;
  aliases?: string[];
  tags?: string[];
}
export declare const METAPHYSICS_TERMS: readonly MetaphysicsTerm[];
