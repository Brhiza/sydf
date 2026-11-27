import type { AiInterpretationRequest } from './ai';
import { TAROT_DATA, type TarotSpreadId } from 'mingyu-v2/decks';

export type TarotSpreadType = TarotSpreadId;

export const tarotSpreadOptions = (Object.entries(TAROT_DATA.spreads) as Array<[
  TarotSpreadType,
  (typeof TAROT_DATA.spreads)[TarotSpreadType],
]>).map(([value, spread]) => ({
  value,
  label: spread.name,
  count: spread.cardCount,
  description: spread.description,
}));

export interface TarotCardResult {
  id: number;
  name: string;
  position: string;
  reversed: boolean;
  keywords: string[];
  element?: string;
  archetype?: string;
}

export interface TarotReadingResult {
  deckType?: 'tarot';
  deckName?: '塔罗牌';
  spreadType: TarotSpreadType;
  spreadName: string;
  cards: TarotCardResult[];
  timestamp?: number;
  meta?: unknown;
  draw?: unknown;
  v2Result?: unknown;
}

export type WesternDeckType = 'tarot' | 'lenormand' | 'shiyue-oracle';
export type WesternSpreadType = 'single' | 'three' | 'five' | 'relationship' | 'decision' | 'nine' | 'element' | 'grandTableau';

export interface WesternCardResult {
  id: number;
  name: string;
  position: string;
  reversed: boolean;
  keywords: string[];
  meaning?: string;
  guidance?: string;
  subtitle?: string;
  house?: string;
  imageUrl: string;
}

export interface WesternCardReadingResult {
  deckType: Exclude<WesternDeckType, 'tarot'>;
  deckName: '雷诺曼' | '时月神谕';
  spreadType: string;
  spreadName: string;
  cards: WesternCardResult[];
  timestamp?: number;
  meta?: unknown;
  draw?: unknown;
  v2Result?: unknown;
}

export type WesternReadingResult = TarotReadingResult | WesternCardReadingResult;

export interface WesternInterpretationPayload {
  question: string;
  reading: WesternReadingResult;
  request: AiInterpretationRequest;
}

export type TarotInterpretationPayload = WesternInterpretationPayload;
