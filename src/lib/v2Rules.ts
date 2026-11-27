import {
  NON_CLASSICS_METHODS,
  setDefaultPromptGuidanceProvider,
  type Method,
  type PromptProfile,
  type PromptReplyStyle,
} from 'mingyu-v2';

const STORAGE_KEY = 'sydf:v2-rules:v1';

export type AstroHouseSystemId =
  | 'placidus'
  | 'whole_sign'
  | 'equal'
  | 'koch'
  | 'porphyry'
  | 'regiomontanus'
  | 'campanus'
  | 'alcabitius'
  | 'morinus'
  | 'meridian'
  | 'polich_page'
  | 'vehlow';

export interface V2RulesSettings {
  bazi: {
    yearBoundary: 'lichun' | 'lunar-new-year' | 'dongzhi';
    ziHourMode: '23:00' | 'split-zi';
    nightZiStemMode: 'next-day' | 'current-day';
    solarTermMode: 'exact-instant' | 'civil-day';
    patternMode: 'standard' | 'main-qi-first' | 'special-first';
    kongWangMode: 'day' | 'day-and-year';
    fortuneRule: 'exact-3days' | 'round-day';
    includeExtraPalaces: boolean;
    mingGongMethod: 'traditional' | 'solar-position';
    yangRenMode: 'all-stems' | 'yang-only' | 'all-stems-guandai';
    shenshaBaseMode: 'year-and-day' | 'day-only' | 'year-only';
    xueTangMode: 'nayin' | 'stem-changsheng' | 'zheng-xuetang' | 'nayin-and-stem';
    tianYiMode: 'standard' | 'classical-geng-yinwu';
    tianGuanMode: 'standard' | 'jingji-variant';
    hongYanMode: 'standard' | 'yi-shen' | 'year-and-day';
    tongZiMode: 'standard' | 'hour-only' | 'strict-both';
    commanderMode: 'standard' | 'yuanhai';
    earthRule: 'follow-fire' | 'follow-water' | 'independent';
  };
  ziwei: {
    ageDivide: 'normal' | 'birthday';
    algorithm: 'default' | 'zhongzhou' | 'beipai';
    mutagenSchool: 'default' | 'zhongzhou' | 'quanshu' | 'tianfu';
    leapMonthMode: 'split-15' | 'same' | 'next';
    plateType: 'heaven' | 'earth' | 'human';
    tianmaMode: 'year' | 'month';
    yearDivide: 'normal' | 'exact';
    horoscopeDivide: 'normal' | 'exact';
    dayDivide: 'forward' | 'current';
    includeTimeline: boolean;
  };
  qizheng: {
    mingGongMethod: 'mao-palace' | 'ascendant';
    nodeModel: 'true' | 'mean';
    includeStarMeanings: boolean;
  };
  qimen: {
    juMethod: 'chaibu' | 'zhirun' | 'maoshan';
    centerPalace: 'kun2' | 'yang-gen8-yin-kun2';
    feipanMode: 'star-only' | 'all-fly';
  };
  liuren: {
    guiRenTable: 'jia-wu-geng-chou-wei' | 'jia-yang-wu-geng-niu';
  };
  jinkoujue: {
    guiRenTable: 'jia-wu-geng-chou-wei' | 'jia-yang-wu-geng-niu';
  };
  liuyao: {
    ziHourMode: '23:00' | '00:00';
  };
  xiaoliuren: {
    rule: 'common' | 'duoneng';
    ziHourMode: '00:00' | '23:00';
    leapMonthMode: 'same' | 'next' | 'split-15';
  };
  astro: {
    houseSystem: AstroHouseSystemId;
    includeAsteroids: boolean;
  };
  tarot: {
    deckScope: 'all' | 'major';
    reversalMode: 'realistic' | 'balanced' | 'upright-only';
  };
  prompt: {
    includeClassics: boolean;
    outputLanguage: string;
    promptProfile: PromptProfile;
    enableContract: boolean;
    replyStyle: PromptReplyStyle;
    topTaskAnchor: boolean;
    customFramework: string;
  };
}

export const DEFAULT_V2_RULES: V2RulesSettings = {
  bazi: {
    yearBoundary: 'lichun',
    ziHourMode: '23:00',
    nightZiStemMode: 'next-day',
    solarTermMode: 'exact-instant',
    patternMode: 'standard',
    kongWangMode: 'day',
    fortuneRule: 'exact-3days',
    includeExtraPalaces: true,
    mingGongMethod: 'traditional',
    yangRenMode: 'all-stems',
    shenshaBaseMode: 'year-and-day',
    xueTangMode: 'nayin',
    tianYiMode: 'standard',
    tianGuanMode: 'standard',
    hongYanMode: 'standard',
    tongZiMode: 'standard',
    commanderMode: 'standard',
    earthRule: 'follow-fire',
  },
  ziwei: {
    ageDivide: 'normal',
    algorithm: 'default',
    mutagenSchool: 'default',
    leapMonthMode: 'split-15',
    plateType: 'heaven',
    tianmaMode: 'year',
    yearDivide: 'normal',
    horoscopeDivide: 'normal',
    dayDivide: 'forward',
    includeTimeline: false,
  },
  qizheng: {
    mingGongMethod: 'mao-palace',
    nodeModel: 'true',
    includeStarMeanings: false,
  },
  qimen: {
    juMethod: 'chaibu',
    centerPalace: 'kun2',
    feipanMode: 'star-only',
  },
  liuren: {
    guiRenTable: 'jia-wu-geng-chou-wei',
  },
  jinkoujue: {
    guiRenTable: 'jia-wu-geng-chou-wei',
  },
  liuyao: {
    ziHourMode: '23:00',
  },
  xiaoliuren: {
    rule: 'common',
    ziHourMode: '00:00',
    leapMonthMode: 'same',
  },
  astro: {
    houseSystem: 'placidus',
    includeAsteroids: false,
  },
  tarot: {
    deckScope: 'all',
    reversalMode: 'realistic',
  },
  prompt: {
    includeClassics: true,
    outputLanguage: 'zh-CN',
    promptProfile: 'user',
    enableContract: true,
    replyStyle: 'standard',
    topTaskAnchor: true,
    customFramework: '',
  },
};

export const V2_OUTPUT_LANGUAGE_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: 'zh-CN', label: '简体中文（默认）' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
  { value: 'vi', label: 'Tiếng Việt' },
];

export const ASTRO_HOUSE_SYSTEM_OPTIONS: ReadonlyArray<{ value: AstroHouseSystemId; label: string }> = [
  { value: 'placidus', label: '普拉西德 Placidus（默认）' },
  { value: 'whole_sign', label: '整宫制 Whole Sign' },
  { value: 'equal', label: '等宫制 Equal' },
  { value: 'koch', label: '科赫 Koch' },
  { value: 'porphyry', label: '波菲利 Porphyry' },
  { value: 'regiomontanus', label: '雷吉奥蒙塔努斯 Regiomontanus' },
  { value: 'campanus', label: '坎帕努斯 Campanus' },
  { value: 'alcabitius', label: '阿尔卡比特 Alcabitius' },
  { value: 'morinus', label: '莫里努斯 Morinus' },
  { value: 'meridian', label: '子午圈 Meridian' },
  { value: 'polich_page', label: '波利希-佩奇 Polich-Page' },
  { value: 'vehlow', label: '维洛等宫 Vehlow' },
];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function cloneDefaultV2Rules(): V2RulesSettings {
  return JSON.parse(JSON.stringify(DEFAULT_V2_RULES)) as V2RulesSettings;
}

function mergeGroup<T extends Record<string, unknown>>(defaults: T, raw: unknown): T {
  const result: Record<string, unknown> = { ...defaults };
  if (!isPlainObject(raw)) return result as T;
  for (const key of Object.keys(defaults)) {
    const defVal = defaults[key];
    const nextVal = raw[key];
    if (typeof defVal === 'boolean' && typeof nextVal === 'boolean') result[key] = nextVal;
    else if (typeof defVal === 'string' && typeof nextVal === 'string') result[key] = nextVal;
  }
  return result as T;
}

export function normalizeV2Rules(raw: unknown): V2RulesSettings {
  const defaults = cloneDefaultV2Rules();
  if (!isPlainObject(raw)) return defaults;
  return {
    bazi: mergeGroup(defaults.bazi, raw.bazi),
    ziwei: mergeGroup(defaults.ziwei, raw.ziwei),
    qizheng: mergeGroup(defaults.qizheng, raw.qizheng),
    qimen: mergeGroup(defaults.qimen, raw.qimen),
    liuren: mergeGroup(defaults.liuren, raw.liuren),
    jinkoujue: mergeGroup(defaults.jinkoujue, raw.jinkoujue),
    liuyao: mergeGroup(defaults.liuyao, raw.liuyao),
    xiaoliuren: mergeGroup(defaults.xiaoliuren, raw.xiaoliuren),
    astro: mergeGroup(defaults.astro, raw.astro),
    tarot: mergeGroup(defaults.tarot, raw.tarot),
    prompt: mergeGroup(defaults.prompt, raw.prompt),
  };
}

export function loadV2Rules(): V2RulesSettings {
  try {
    if (typeof localStorage === 'undefined') return cloneDefaultV2Rules();
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeV2Rules(JSON.parse(raw)) : cloneDefaultV2Rules();
  } catch {
    return cloneDefaultV2Rules();
  }
}

export function saveV2Rules(settings: V2RulesSettings): V2RulesSettings {
  const normalized = normalizeV2Rules(settings);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    }
  } catch {
    // 忽略隐私模式或配额限制
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent('sydf:v2-rules-changed', { detail: normalized }));
  }
  return normalized;
}

export function resetV2Rules(): V2RulesSettings {
  return saveV2Rules(cloneDefaultV2Rules());
}

function collectDiff<T extends Record<string, unknown>>(current: T, defaults: T): Partial<T> {
  const diff: Partial<T> = {};
  for (const key of Object.keys(defaults) as Array<keyof T>) {
    if (current[key] !== defaults[key]) diff[key] = current[key];
  }
  return diff;
}

function mergeNested(target: Record<string, unknown>, key: string, additions: Record<string, unknown>): void {
  if (!Object.keys(additions).length) return;
  const existing = isPlainObject(target[key]) ? target[key] : {};
  target[key] = { ...additions, ...existing };
}

export function applyV2RulesToPayload(
  method: Method,
  payload: Record<string, unknown>,
  settings: V2RulesSettings = loadV2Rules(),
): Record<string, unknown> {
  const next: Record<string, unknown> = { ...payload };

  if (method === 'bazi') {
    mergeNested(next, 'rules', collectDiff(settings.bazi, DEFAULT_V2_RULES.bazi));
  }

  if (method === 'ziwei' || method === 'ziwei-synastry' || method === 'bazi-ziwei' || method === 'minglu') {
    const { includeTimeline: _omit, ...ziweiCurrent } = settings.ziwei;
    const { includeTimeline: _omitDef, ...ziweiDefault } = DEFAULT_V2_RULES.ziwei;
    const ziweiDiff = collectDiff(ziweiCurrent, ziweiDefault);
    if (Object.keys(ziweiDiff).length) {
      if (method === 'ziwei') {
        mergeNested(next, 'rules', ziweiDiff);
      } else if (method === 'ziwei-synastry') {
        if (isPlainObject(next.person1)) {
          const p1 = { ...next.person1 };
          mergeNested(p1, 'rules', ziweiDiff);
          next.person1 = p1;
        }
        if (isPlainObject(next.person2)) {
          const p2 = { ...next.person2 };
          mergeNested(p2, 'rules', ziweiDiff);
          next.person2 = p2;
        }
      } else {
        mergeNested(next, 'ziweiRules', ziweiDiff);
      }
    }
    if (method === 'ziwei' && settings.ziwei.includeTimeline && next.includeTimeline === undefined) {
      next.includeTimeline = true;
    }
  }

  if (method === 'instant' && (next.type === 'ziwei' || next.type === 'bazi-ziwei')) {
    if (settings.ziwei.algorithm !== DEFAULT_V2_RULES.ziwei.algorithm && next.ziweiAlgorithm === undefined) {
      next.ziweiAlgorithm = settings.ziwei.algorithm;
    }
  }

  if (method === 'qizheng' || method === 'qizheng-range') {
    const { includeStarMeanings, ...qizhengEngine } = settings.qizheng;
    const { includeStarMeanings: defStar, ...qizhengDef } = DEFAULT_V2_RULES.qizheng;
    mergeNested(next, 'options', collectDiff(qizhengEngine, qizhengDef));
    if (includeStarMeanings !== defStar) {
      mergeNested(next, 'prompt', { includeStarMeanings });
    }
  }

  if (method === 'qimen') {
    const qimenDiff = collectDiff(settings.qimen, DEFAULT_V2_RULES.qimen);
    const existingQimen = isPlainObject(next.qimen) ? next.qimen : {};
    const existingScope = typeof existingQimen.scope === 'string' ? existingQimen.scope : 'hour';
    const existingMethod = typeof existingQimen.method === 'string' ? existingQimen.method : 'zhuanpan';
    const filtered: Record<string, unknown> = { ...qimenDiff };
    if (existingScope === 'month' || existingScope === 'year') delete filtered.juMethod;
    if (existingMethod !== 'feipan') delete filtered.feipanMode;
    mergeNested(next, 'qimen', filtered);
  }

  if (method === 'qimen-lifetime' && settings.qimen.juMethod === 'zhirun' && next.juMethod === undefined) {
    next.juMethod = 'zhirun';
  }

  if (method === 'liuren') {
    mergeNested(next, 'liuren', collectDiff(settings.liuren, DEFAULT_V2_RULES.liuren));
  }

  if (method === 'jinkoujue') {
    mergeNested(next, 'jinkoujue', collectDiff(settings.jinkoujue, DEFAULT_V2_RULES.jinkoujue));
  }

  if (method === 'liuyao') {
    mergeNested(next, 'liuyao', collectDiff(settings.liuyao, DEFAULT_V2_RULES.liuyao));
  }

  if (method === 'xiaoliuren') {
    mergeNested(next, 'xiaoliuren', collectDiff(settings.xiaoliuren, DEFAULT_V2_RULES.xiaoliuren));
  }

  if (method === 'astrolabe' || method === 'astrolabe-range' || method === 'astrolabe-synastry') {
    const astroDiff = collectDiff(settings.astro, DEFAULT_V2_RULES.astro);
    if (method === 'astrolabe-synastry') {
      const { includeAsteroids: _omit, ...synastryDiff } = astroDiff;
      mergeNested(next, 'options', synastryDiff);
    } else {
      mergeNested(next, 'options', astroDiff);
    }
  }

  if (method === 'tarot') {
    const existingTarot = isPlainObject(next.tarot) ? next.tarot : {};
    const tarotDiff: Record<string, unknown> = {};
    if (existingTarot.manualCards === undefined) {
      if (settings.tarot.deckScope !== DEFAULT_V2_RULES.tarot.deckScope && existingTarot.deckScope === undefined) {
        tarotDiff.deckScope = settings.tarot.deckScope;
      }
      if (settings.tarot.reversalMode !== DEFAULT_V2_RULES.tarot.reversalMode && existingTarot.reversalMode === undefined) {
        tarotDiff.reversalMode = settings.tarot.reversalMode;
      }
    }
    mergeNested(next, 'tarot', tarotDiff);
  }

  if (!NON_CLASSICS_METHODS.has(method) && settings.prompt.includeClassics) {
    mergeNested(next, 'prompt', { includeClassics: true });
  }

  if (
    settings.prompt.outputLanguage
    && settings.prompt.outputLanguage !== 'zh-CN'
    && next.outputLanguage === undefined
  ) {
    next.outputLanguage = settings.prompt.outputLanguage;
  }

  return next;
}

if (typeof window !== 'undefined') {
  setDefaultPromptGuidanceProvider(() => {
    const { prompt } = loadV2Rules();
    return {
      enableContract: prompt.enableContract,
      replyStyle: prompt.replyStyle,
      topTaskAnchor: prompt.topTaskAnchor,
      customFramework: prompt.customFramework,
    };
  });
}
