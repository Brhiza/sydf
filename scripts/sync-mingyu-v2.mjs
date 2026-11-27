#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const sydfRoot = resolve(__dirname, '..');
const v2Root = resolve(process.env.MINGYU_V2_DIR || resolve(sydfRoot, '../mingyuv2/v2-next'));

if (!existsSync(join(v2Root, 'src/core.ts'))) {
  throw new Error(`未找到命语 V2 源码目录：${v2Root}（可通过 MINGYU_V2_DIR 指定）`);
}

const viteEntry = join(v2Root, 'node_modules/vite/dist/node/index.js');
if (!existsSync(viteEntry)) {
  throw new Error(`未找到命语 V2 构建依赖 Vite：${viteEntry}，请先在 ${v2Root} 安装依赖。`);
}

const { build } = await import(pathToFileURL(viteEntry).href);

const vendorDir = join(sydfRoot, 'vendor/mingyu-v2');
const publicDataDir = join(sydfRoot, 'public/mingyu-v2-data');
const tempDir = mkdtempSync(join(tmpdir(), 'sydf-mingyu-v2-'));

const s = (relPath) => JSON.stringify(join(v2Root, relPath));

try {
  // 1. 生成临时多入口 ESM 源码
  writeFileSync(
    join(tempDir, 'meta.ts'),
    `export {
  methodIds,
  methodLabels,
  methodEnglishLabels,
  type Method,
} from ${s('src/method-meta.ts')};
export {
  METHOD_CATEGORY_GROUPS,
  METHOD_CATEGORY_IDS,
  NON_CLASSICS_METHODS,
  AUTO_SKIP_FRAMEWORK_METHODS,
  BAZI_METHODS,
  ZIWEI_METHODS,
  MULTI_NATAL_METHODS,
  WESTERN_ASTRO_METHODS,
  QIZHENG_METHODS,
  ASTROLOGY_METHODS,
  SYNASTRY_METHODS,
  TRADITIONAL_DIVINATION_METHODS,
  CARD_SIGN_METHODS,
  FENGSHUI_METHODS,
  NAMING_METHODS,
  REFERENCE_LOOKUP_METHODS,
  RANGE_COMPARE_METHODS,
  MACRO_LUCK_METHODS,
  type MethodCategoryId,
  type MethodCategoryGroup,
} from ${s('src/method-registry.ts')};
`,
  );

  writeFileSync(
    join(tempDir, 'location.ts'),
    `export {
  OVERSEAS_CITIES,
  getChinaProvinceOptions,
  getChinaCityOptions,
  getChinaDistrictOptions,
  getOverseasLocations,
  searchLocations,
  resolveLocationCoordinates,
  type LocationLevel,
  type ChinaDistrictNode,
  type ChinaCityNode,
  type ChinaProvinceNode,
  type OverseasCityInput,
  type LocationEntry,
} from ${s('src/systems/location.ts')};
`,
  );

  writeFileSync(
    join(tempDir, 'calendar.ts'),
    `export {
  HEAVENLY_STEMS,
  EARTHLY_BRANCHES,
  getVoidBranches,
  getBranchIndex,
  getBranchWuxing,
  getStemWuxing,
  getStemYinYang,
  isSheng,
  isKe,
  getSeasonState,
  isHe,
  isChong,
  isXing,
  getSolarYmdDaySixtyCycle,
  resolveActiveJie,
  getSolarYmdHmsPillars,
  getSplitSolarPillars,
  getDivinationTime,
  getMonthLeaderByZhongqi,
  getSolarTermName,
} from ${s('src/systems/calendar.ts')};
export {
  calculateSolarTermEvidence,
  calculateSolarTermsForYear,
  findSolarTermEvidence,
  findCivilSolarTermEvidence,
  type SolarTermName,
  type SolarTermEvidence,
} from ${s('src/systems/astronomy/solar-term-evidence.ts')};
export { trueSolarTime } from ${s('src/systems/astronomy/true-solar.ts')};
export { SolarDay, SolarTime, SolarTerm, LunarDay, LunarMonth } from ${s('node_modules/tyme4ts/dist/lib/index.mjs')};
`,
  );

  writeFileSync(
    join(tempDir, 'terms.ts'),
    `import termsData from ${s('src/data/terms.json')};
export const METAPHYSICS_TERMS = termsData;
`,
  );

  writeFileSync(
    join(tempDir, 'decks.ts'),
    `import tarotData from ${s('src/systems/tarot-data.json')};
import lenormandData from ${s('src/systems/lenormand-data.json')};
import zhouyiHexagrams from ${s('src/data/zhouyi/texts.json')};
import zhouyiWings from ${s('src/data/zhouyi/wings.json')};
export const TAROT_DATA = tarotData;
export const LENORMAND_DATA = lenormandData;
export const ZHOUYI_HEXAGRAMS = zhouyiHexagrams;
export const ZHOUYI_WINGS = zhouyiWings;
export {
  allHexagrams,
  allWings,
  findHexagram,
  searchWings,
  type Hexagram,
  type ZhouyiWingEntry,
} from ${s('src/systems/zhouyi-text.ts')};
export { analyzeTarotRelations } from ${s('src/systems/tarot.ts')};
export { analyzeLenormandRelations } from ${s('src/systems/lenormand.ts')};
`,
  );

  writeFileSync(
    join(tempDir, 'range.ts'),
    `export { collectAstrolabeRange } from ${s('src/astrolabe-range-client.ts')};
export { collectQizhengRange } from ${s('src/qizheng-range-client.ts')};
export { astrolabeRange } from ${s('src/systems/astrolabe-range.ts')};
export { qizhengRange } from ${s('src/systems/qizheng-range.ts')};
`,
  );

  writeFileSync(
    join(tempDir, 'index.ts'),
    `export * from './meta';
export { calculate } from ${s('src/calculate.ts')};
export { reprompt } from ${s('src/reprompt.ts')};
export {
  inputSchemas,
  repromptInput,
  createRepromptInput,
  randomDivinationMethods,
  taiyiScopeMatches,
  qimenScopeMatches,
} from ${s('src/schema.ts')};
export { getPromptCatalog } from ${s('src/catalog.ts')};
export { normalizeOutputLanguage, OUTPUT_LANGUAGE_HEADER } from ${s('src/output-language.ts')};
export {
  resolveEffectivePromptProfile,
  distillPromptForUser,
  distillPromptForAgent,
  sanitizeSourcePromptStandard,
  applyPromptProfileToPrompt,
  type PromptProfile,
} from ${s('src/prompt-profile.ts')};
export {
  setDefaultPromptGuidanceProvider,
  buildPromptGuidance,
  mergeFrameworkIntoPrompt,
  applyPromptGuidance,
  type PromptReplyStyle,
  type PromptGuidanceOptions,
} from ${s('src/prompt-guidance.ts')};
export { extractReportSections, type ReportSection } from ${s('src/web-report.ts')};
export { buildMethodSituationDigest } from ${s('src/systems/situation-digest.ts')};
export {
  FRAMEWORK_IDS,
  DOMAIN_IDS,
  PROMPT_FRAMEWORKS,
  DOMAIN_DEFINITIONS,
  detectDomain,
  resolveAutoFrameworkForPrompt,
  selectPromptFramework,
  type FrameworkId,
  type DomainId,
} from ${s('src/router-model/frameworks.ts')};
export {
  analyzeUserQuery,
  inspectQuestionQuality,
  generateChartFollowUps,
  formatFrameworkPromptBlock,
  runLocalAgentPlan,
  type UnifiedQueryAnalysis,
  type QuestionQualityReport,
  type ChartFollowUpSuggestion,
  type LocalAgentPlan,
} from ${s('src/router-model/local-agent.ts')};
export {
  baziTopicIds,
  baziTopics,
  baziSchoolIds,
  baziSchools,
  baziPromptTask,
} from ${s('src/systems/bazi/prompt-options.ts')};
export {
  mountains,
  trigrams,
  mountainTrigram,
  mountainAt,
  measureSitDirection,
} from ${s('src/systems/compass.ts')};
export {
  evaluateBaziZiweiCorroboration,
  formatCorroborationSection,
  formatCrossSystemBalanceSection,
} from ${s('src/systems/bazi-ziwei-corroboration.ts')};
export { buildMingluCrossResonanceSummary } from ${s('src/systems/minglu-resonance.ts')};
export { parseQuestionContext, type ParsedQuestionContext } from ${s('src/systems/question-context.ts')};
export {
  SYNASTRY_RELATIONSHIP_OPTIONS,
  isSynastryRelationship,
  getSynastryRelationshipOption,
  resolveFocusPresetsForContext,
  type SynastryRelationship,
  type QuickFocusPreset,
} from ${s('src/systems/focus-presets.ts')};
export {
  ASTRO_HOUSE_SYSTEM_LABELS,
  ASTRO_BODY_LABELS,
  formatAstroHouseSystem,
} from ${s('src/systems/prompt-format.ts')};
import charVersionData from ${s('src/data/characters/version.json')};
import asteroidVersionData from ${s('src/systems/astrology/data/version.json')};
export const CHARACTER_SHARD_VERSION: string = charVersionData.version;
export const ASTEROID_DATA_VERSION: string = asteroidVersionData.version;
`,
  );

  // 2. 清空并构建 vendor/mingyu-v2
  rmSync(vendorDir, { recursive: true, force: true });
  mkdirSync(vendorDir, { recursive: true });

  await build({
    root: v2Root,
    configFile: false,
    publicDir: false,
    logLevel: 'warn',
    define: {
      __MINGYU_WORKER_ASSETS__: 'true',
      __MINGYU_BROWSER_ASSETS__: 'false',
    },
    build: {
      outDir: vendorDir,
      emptyOutDir: true,
      target: 'chrome79',
      minify: 'esbuild',
      sourcemap: false,
      lib: {
        entry: {
          index: join(tempDir, 'index.ts'),
          meta: join(tempDir, 'meta.ts'),
          location: join(tempDir, 'location.ts'),
          calendar: join(tempDir, 'calendar.ts'),
          terms: join(tempDir, 'terms.ts'),
          decks: join(tempDir, 'decks.ts'),
          range: join(tempDir, 'range.ts'),
        },
        formats: ['es'],
      },
      rollupOptions: {
        output: {
          format: 'es',
          entryFileNames: '[name].js',
          chunkFileNames: 'chunks/[name]-[hash].js',
        },
      },
    },
  });

  // 3. 写入 TypeScript 类型声明文件 (*.d.ts)
  writeTypeDeclarations(vendorDir);

  // 4. 复制康熙字库分片与小行星星历到 public/mingyu-v2-data/
  rmSync(publicDataDir, { recursive: true, force: true });

  const charSrcDir = join(v2Root, 'src/data/characters');
  const { version: charVersion } = JSON.parse(readFileSync(join(charSrcDir, 'version.json'), 'utf8'));
  const charOutDir = join(publicDataDir, 'characters', charVersion);
  mkdirSync(charOutDir, { recursive: true });
  for (const name of readdirSync(charSrcDir)) {
    if (/^(definitions|references)-\d{2}\.json$/.test(name)) {
      cpSync(join(charSrcDir, name), join(charOutDir, name));
    }
  }
  writeFileSync(join(publicDataDir, 'characters/manifest.json'), JSON.stringify({ version: charVersion }, null, 2));

  const asteroidSrcDir = join(v2Root, 'src/systems/astrology/data');
  const { version: asteroidVersion } = JSON.parse(readFileSync(join(asteroidSrcDir, 'version.json'), 'utf8'));
  const asteroidOutDir = join(publicDataDir, 'asteroids', asteroidVersion);
  mkdirSync(asteroidOutDir, { recursive: true });
  for (const name of ['ceres', 'pallas', 'juno', 'vesta']) {
    const mod = await import(pathToFileURL(join(asteroidSrcDir, `${name}_cheb.js`)).href);
    writeFileSync(join(asteroidOutDir, `${name}.json`), JSON.stringify(mod.default));
  }
  writeFileSync(join(publicDataDir, 'asteroids/manifest.json'), JSON.stringify({ version: asteroidVersion }, null, 2));

  // 5. 校验打包产物无 node: 内置依赖或非法 JSON assertion
  const jsFiles = [
    ...readdirSync(vendorDir).filter((f) => f.endsWith('.js')).map((f) => join(vendorDir, f)),
    ...(existsSync(join(vendorDir, 'chunks'))
      ? readdirSync(join(vendorDir, 'chunks')).filter((f) => f.endsWith('.js')).map((f) => join(vendorDir, 'chunks', f))
      : []),
  ];
  for (const filePath of jsFiles) {
    const code = readFileSync(filePath, 'utf8');
    if (/(?:from\s*['"]|import\s*\(\s*['"])node:/.test(code)) {
      throw new Error(`打包产物包含 node: 内置依赖：${filePath}`);
    }
    if (/with\s*\{\s*type\s*:\s*['"]json['"]\s*\}/.test(code)) {
      throw new Error(`打包产物残留 import assertion 语法：${filePath}`);
    }
  }

  console.log(`已同步命语 V2 核心包到 ${vendorDir}（共 ${jsFiles.length} 个 JS 文件）`);
  console.log(`已同步静态分片到 ${publicDataDir}（字库 ${charVersion.slice(0, 8)}，星历 ${asteroidVersion.slice(0, 8)}）`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

function writeTypeDeclarations(dir) {
  writeFileSync(
    join(dir, 'meta.d.ts'),
    `export declare const methodLabels: {
  readonly instant: '即时起盘';
  readonly 'random-divination': '随机起卦';
  readonly calendar: '历法与天文';
  readonly zhouyi: '周易经文';
  readonly 'number-energy': '数字能量';
  readonly 'character-query': '汉字查询';
  readonly 'chinese-name': '姓名分析';
  readonly 'chinese-naming': '中文起名';
  readonly 'bazi-reverse': '四柱反推';
  readonly tarot: '塔罗';
  readonly lenormand: '雷诺曼';
  readonly xiaoliuren: '小六壬';
  readonly ssgw: '三山国王灵签';
  readonly zhuge: '诸葛神数';
  readonly 'wuyun-liuqi': '五运六气';
  readonly 'huangji-jingshi': '皇极经世';
  readonly jinkoujue: '金口诀';
  readonly liuren: '大六壬';
  readonly meihua: '梅花易数';
  readonly liuyao: '六爻';
  readonly taiyi: '太乙神数';
  readonly qimen: '奇门遁甲';
  readonly 'qimen-lifetime': '奇门终身局';
  readonly bazi: '八字排盘';
  readonly 'bazi-synastry': '八字双人合盘';
  readonly bazhai: '八宅';
  readonly xuankong: '玄空飞星';
  readonly residential: '阳宅风水';
  readonly almanac: '黄历择日';
  readonly qizheng: '七政四余';
  readonly 'qizheng-range': '七政四余出生范围';
  readonly ziwei: '紫微斗数';
  readonly 'ziwei-synastry': '紫微合盘';
  readonly 'bazi-ziwei': '八字紫微合参';
  readonly astrolabe: '西洋星盘';
  readonly 'astrolabe-synastry': '西洋星盘合盘';
  readonly 'astrolabe-range': '西洋星盘出生范围';
  readonly minglu: '个人命录';
  readonly fortune: '流运运势';
};
export type Method = keyof typeof methodLabels;
export declare const methodIds: [Method, ...Method[]];
export declare const methodEnglishLabels: Record<Method, string>;

export type MethodCategoryId = 'mingli' | 'ziwei-astro' | 'qimen-liuren' | 'divination' | 'fengshui' | 'name-classics';
export interface MethodCategoryGroup {
  id: MethodCategoryId;
  label: string;
  labelEn: string;
  methods: readonly Method[];
}
export declare const METHOD_CATEGORY_GROUPS: readonly MethodCategoryGroup[];
export declare const METHOD_CATEGORY_IDS: readonly MethodCategoryId[];
export declare const NON_CLASSICS_METHODS: ReadonlySet<Method>;
export declare const AUTO_SKIP_FRAMEWORK_METHODS: ReadonlySet<Method>;
export declare const BAZI_METHODS: ReadonlySet<Method>;
export declare const ZIWEI_METHODS: ReadonlySet<Method>;
export declare const MULTI_NATAL_METHODS: ReadonlySet<Method>;
export declare const WESTERN_ASTRO_METHODS: ReadonlySet<Method>;
export declare const QIZHENG_METHODS: ReadonlySet<Method>;
export declare const ASTROLOGY_METHODS: ReadonlySet<Method>;
export declare const SYNASTRY_METHODS: ReadonlySet<Method>;
export declare const TRADITIONAL_DIVINATION_METHODS: ReadonlySet<Method>;
export declare const CARD_SIGN_METHODS: ReadonlySet<Method>;
export declare const FENGSHUI_METHODS: ReadonlySet<Method>;
export declare const NAMING_METHODS: ReadonlySet<Method>;
export declare const REFERENCE_LOOKUP_METHODS: ReadonlySet<Method>;
export declare const RANGE_COMPARE_METHODS: ReadonlySet<Method>;
export declare const MACRO_LUCK_METHODS: ReadonlySet<Method>;
`,
  );

  writeFileSync(
    join(dir, 'location.d.ts'),
    `export type LocationLevel = 'province' | 'city' | 'district' | 'overseas';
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
`,
  );

  writeFileSync(
    join(dir, 'calendar.d.ts'),
    `export type SolarTermName =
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
`,
  );

  writeFileSync(
    join(dir, 'terms.d.ts'),
    `export type MetaphysicsTermCategory = '八字' | '紫微斗数' | '星盘' | '奇门遁甲' | '六爻' | '大六壬' | '风水' | '通用术数' | string;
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
`,
  );

  writeFileSync(
    join(dir, 'decks.d.ts'),
    `export interface TarotCardSpec {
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
`,
  );

  writeFileSync(
    join(dir, 'range.d.ts'),
    `export declare function collectAstrolabeRange(
  source: unknown,
  fetchPage: (input: any, signal?: AbortSignal) => Promise<any>,
  options?: { signal?: AbortSignal; onProgress?: (completed: number, total: number) => void; yieldControl?: () => Promise<void> },
): Promise<{ data: any; summary: { title: string; lines: string[] }; prompt: { text: string } }>;
export declare function collectQizhengRange(
  source: unknown,
  fetchPage: (input: any, signal?: AbortSignal) => Promise<any>,
  options?: { signal?: AbortSignal; onProgress?: (completed: number, total: number) => void; yieldControl?: () => Promise<void> },
): Promise<{ data: any; summary: { title: string; lines: string[] }; prompt: { text: string } }>;
export declare function astrolabeRange(input: any, context?: any): Promise<any>;
export declare function qizhengRange(input: any): Promise<any>;
`,
  );

  writeFileSync(
    join(dir, 'index.d.ts'),
    `export * from './meta';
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
`,
  );
}
