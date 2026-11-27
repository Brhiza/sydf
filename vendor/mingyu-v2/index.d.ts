export * from './meta';
import type { Method } from './meta';

export type AsteroidName = 'ceres' | 'pallas' | 'juno' | 'vesta';
export type CharacterShardKind = 'definitions' | 'references';
export type CharacterShardLoader = (kind: CharacterShardKind, shard: number) => Promise<Record<string, string | null>>;
export type PromptReplyStyle = 'standard' | 'concise' | 'deep';
export type PromptProfile = 'standard' | 'user' | 'agent' | 'ultra-compact' | 'audit';

export interface PromptGuidanceOptions {
  enableContract?: boolean;
  replyStyle?: PromptReplyStyle;
  topTaskAnchor?: boolean;
  customFramework?: string;
}

export interface RuntimeContext {
  characterShard?: CharacterShardLoader;
  asteroidData?: (name: AsteroidName) => Promise<unknown>;
  enabledMethods?: readonly string[];
  promptGuidance?: PromptGuidanceOptions;
  promptProfile?: PromptProfile;
}

export interface ReportSection {
  id?: string;
  title: string;
  markdown: string;
}

export interface V2Summary {
  title?: string;
  tags?: string[];
  lines?: string[];
  [key: string]: unknown;
}

export interface V2CalculateResult<TData = any> {
  version: string;
  method: Method;
  currentTime: string;
  data: TData;
  summary?: V2Summary;
  prompt?: { text: string; [key: string]: unknown };
  promptOptions?: Record<string, unknown>;
  outputLanguage?: string;
  [key: string]: unknown;
}

export interface V2RepromptResult {
  version: string;
  method: Method;
  currentTime: string;
  source: 'caller-supplied-result';
  prompt: { text: string; [key: string]: unknown };
  outputLanguage?: string;
}

export declare function calculate<M extends Method = Method>(
  method: M,
  value: unknown,
  context?: RuntimeContext,
): Promise<V2CalculateResult>;

export declare function reprompt(
  value: {
    method: Method;
    result: V2CalculateResult | Record<string, unknown>;
    question: string;
    currentTime?: string;
    prompt?: unknown;
    outputLanguage?: string;
  },
  context?: RuntimeContext,
): Promise<V2RepromptResult>;

export declare const inputSchemas: Record<Method, any>;
export declare const repromptInput: any;
export declare function createRepromptInput(enabled: readonly Method[]): any;
export declare const randomDivinationMethods: readonly Method[];
export declare function taiyiScopeMatches(chartScope: string, promptScope?: string): boolean;
export declare function qimenScopeMatches(chartScope: string, promptScope?: string): boolean;
export declare function getPromptCatalog(enabled: readonly Method[]): Record<string, any>;
export declare function normalizeOutputLanguage(raw: unknown): string | undefined;
export declare const OUTPUT_LANGUAGE_HEADER: string;
export declare function resolveEffectivePromptProfile(promptInput?: unknown, override?: PromptProfile): PromptProfile;
export declare function distillPromptForUser(rawText: string, options?: Record<string, unknown>): string;
export declare function distillPromptForAgent(rawText: string, options?: Record<string, unknown>): string;
export declare function sanitizeSourcePromptStandard(rawText: string): string;
export declare function applyPromptProfileToPrompt<T extends { text?: string }>(prompt: T, profile: PromptProfile, options?: { includeClassics?: boolean }): T;
export declare function setDefaultPromptGuidanceProvider(provider: (() => PromptGuidanceOptions | undefined) | null): void;
export declare function buildPromptGuidance(method: Method, promptText: string, question: string, options?: PromptGuidanceOptions, anchorRef?: string): string;
export declare function mergeFrameworkIntoPrompt(promptText: string, frameworkBlock: string): string;
export declare function applyPromptGuidance<T extends { text?: string } | undefined>(
  method: Method,
  prompt: T,
  question: string,
  options?: PromptGuidanceOptions,
  anchorRef?: string,
): T;
export declare function extractReportSections(value: unknown): ReportSection[] | undefined;
export declare function buildMethodSituationDigest(method: string, data: unknown, question?: string): string[];

export type FrameworkId =
  | 'decision-ab' | 'event-verdict' | 'period-roadmap' | 'natal-panorama'
  | 'relationship-diagnosis' | 'crisis-remedy' | 'space-layout' | 'naming-aesthetic';
export type DomainId =
  | 'career' | 'wealth' | 'love' | 'family' | 'study'
  | 'health' | 'travel' | 'dispute' | 'lost_and_misc' | 'general';
export declare const FRAMEWORK_IDS: readonly FrameworkId[];
export declare const DOMAIN_IDS: readonly DomainId[];
export declare const PROMPT_FRAMEWORKS: Record<FrameworkId, { id: FrameworkId; name: string; summary: string; template: string }>;
export declare const DOMAIN_DEFINITIONS: Record<DomainId, any>;
export declare function detectDomain(rawQuery: string, primaryMethod: string): any;
export declare function resolveAutoFrameworkForPrompt(rawQuery: string, method: Method): FrameworkId | null;
export declare function selectPromptFramework(input: { query: string }, primaryMethod: string, domain?: any): any;

export interface ParsedQuestionContext {
  rawQuestion: string;
  cleanQuestion: string;
  gender?: '男' | '女';
  birthYear?: number;
  subjectRole?: string;
  lifeStageContext?: string;
  timeHorizon?: string;
  inferredTopic: string;
  liuyaoCategory?: string;
  liuyaoRelative?: string;
  liuyaoRelativeReason?: string;
  qimenMatterIntent?: string;
  synastryRelationship?: SynastryRelationship;
}

export interface UnifiedQueryAnalysis {
  questionContext: ParsedQuestionContext;
  domain: any;
  fortuneScope: any;
  extractedBirth: any;
  recommendedFramework: any;
}
export interface QuestionQualityReport {
  score: number;
  level: 'brief' | 'good' | 'rich';
  hint?: string;
  quickFixes: Array<{ id: string; label: string; appendText: string; patch?: Record<string, unknown> }>;
}
export interface ChartFollowUpSuggestion {
  id: string;
  label: string;
  question: string;
  targetYear?: number;
  syncYearsPreset?: 'next3' | 'next5';
  reason: string;
}
export interface LocalAgentPlan {
  query: string;
  routing: any;
  analysis: UnifiedQueryAnalysis;
  quality: QuestionQualityReport;
}
export declare function analyzeUserQuery(
  rawQuery: string,
  options?: { method?: Method | string; referenceYear?: number; birthYear?: number; partnerBirthYear?: number },
): UnifiedQueryAnalysis;
export declare function inspectQuestionQuality(rawQuery: string, analysis?: UnifiedQueryAnalysis): QuestionQualityReport;
export declare function generateChartFollowUps(params: any): ChartFollowUpSuggestion[];
export declare function formatFrameworkPromptBlock(frameworkId: FrameworkId): string;
export declare function runLocalAgentPlan(query: string, options?: Record<string, unknown>): Promise<LocalAgentPlan>;

export declare const baziTopicIds: readonly [
  'general', 'recent', 'career', 'job-change', 'startup-partnership', 'investment-partnership',
  'wealth', 'marriage', 'relationship', 'relationship-push', 'relationship-decision',
  'reconciliation-decision', 'children', 'family', 'home-move', 'settle-relocate', 'social',
  'emotion', 'health', 'parents', 'study', 'study-advance', 'exam-landing', 'growth', 'talent',
];
export type BaziTopicId = (typeof baziTopicIds)[number];
export declare const baziTopics: Record<BaziTopicId, { label: string; focus: string; task: string }>;
export declare const baziSchoolIds: readonly ['ziping', 'mangpai', 'xinpai', 'tiaohou', 'geju'];
export type BaziSchoolId = (typeof baziSchoolIds)[number];
export declare const baziSchools: Record<BaziSchoolId, { label: string; task: string }>;
export declare function baziPromptTask(options?: { topic?: BaziTopicId; schools?: BaziSchoolId[] }): string;

export declare const mountains: readonly string[];
export declare const trigrams: readonly string[];
export declare function mountainTrigram(mountain: string): string;
export declare function mountainAt(degree: number): {
  degree: number;
  mountain: string;
  index: number;
  centerDegree: number;
  startDegree: number;
  endDegree: number;
  isBoundary: boolean;
  boundaryMountains?: [string, string];
};
export declare function measureSitDirection(input: {
  degree: number;
  northReference?: 'unspecified' | 'true' | 'magnetic';
  magneticDeclinationDegrees?: number;
  uncertaintyDegrees?: number;
}): any;

export declare function evaluateBaziZiweiCorroboration(bazi: any, ziwei: any): any;
export declare function formatCorroborationSection(result: any): string;
export declare function formatCrossSystemBalanceSection(result: any): string;
export declare function buildMingluCrossResonanceSummary(computed: {
  bazi?: any;
  ziwei?: any;
  astrolabe?: any;
  qizheng?: any;
  qimenLifetime?: any;
  bazhai?: any;
}): any;

export declare function parseQuestionContext(question: string): ParsedQuestionContext;

export type SynastryRelationship = 'marriage' | 'career' | 'friendship' | 'children' | 'parents' | 'siblings';
export interface SynastryRelationshipOption {
  value: SynastryRelationship;
  label: string;
  tagLabel: string;
  stageOptions: ReadonlyArray<{ value: string; label: string }>;
}
export interface QuickFocusPreset {
  label: string;
  prompt: string;
  relationship?: SynastryRelationship;
}
export declare const SYNASTRY_RELATIONSHIP_OPTIONS: readonly SynastryRelationshipOption[];
export declare function isSynastryRelationship(value: string): value is SynastryRelationship;
export declare function getSynastryRelationshipOption(value?: string): SynastryRelationshipOption;
export declare function resolveFocusPresetsForContext(context: any): QuickFocusPreset[];

export declare const ASTRO_HOUSE_SYSTEM_LABELS: Record<string, string>;
export declare const ASTRO_BODY_LABELS: Record<string, string>;
export declare function formatAstroHouseSystem(system: string): string;
export declare const CHARACTER_SHARD_VERSION: string;
export declare const ASTEROID_DATA_VERSION: string;
