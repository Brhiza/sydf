import {
  ASTEROID_DATA_VERSION,
  CHARACTER_SHARD_VERSION,
  calculate,
  getPromptCatalog,
  methodLabels,
  reprompt,
  type AsteroidName,
  type CharacterShardKind,
  type Method,
  type PromptProfile,
  type RuntimeContext,
  type V2CalculateResult,
  type V2RepromptResult,
} from 'mingyu-v2';
import { applyV2RulesToPayload, loadV2Rules, type V2RulesSettings } from './v2Rules';

export type {
  AsteroidName,
  Method,
  PromptProfile,
  RuntimeContext,
  V2CalculateResult,
  V2RepromptResult,
};
export { methodLabels };

const characterShardCache = new Map<string, Promise<Record<string, string | null>>>();
const asteroidDataCache = new Map<AsteroidName, Promise<unknown>>();

async function loadPublicJson(relativePath: string): Promise<unknown> {
  if (typeof window !== 'undefined' && typeof fetch === 'function') {
    const url = `/mingyu-v2-data/${relativePath}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`静态数据加载失败（${response.status}）：${url}`);
    }
    return response.json();
  }
  // Node / Vitest 环境直接读取 public/mingyu-v2-data（使用动态模块名避免浏览器打包报错）
  const fsModule = 'node:' + 'fs/promises';
  const pathModule = 'node:' + 'path';
  const [{ readFile }, { resolve }] = await Promise.all([
    import(/* @vite-ignore */ fsModule),
    import(/* @vite-ignore */ pathModule),
  ]);
  const filePath = resolve(process.cwd(), 'public/mingyu-v2-data', relativePath);
  const raw = await readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

export async function loadV2CharacterShard(kind: CharacterShardKind, shard: number): Promise<Record<string, string | null>> {
  const padded = String(shard).padStart(2, '0');
  const key = `${kind}-${padded}`;
  let pending = characterShardCache.get(key);
  if (!pending) {
    pending = loadPublicJson(`characters/${CHARACTER_SHARD_VERSION}/${key}.json`) as Promise<Record<string, string | null>>;
    characterShardCache.set(key, pending);
    void pending.catch(() => {
      if (characterShardCache.get(key) === pending) characterShardCache.delete(key);
    });
  }
  return pending;
}

export async function loadV2AsteroidData(name: AsteroidName): Promise<unknown> {
  let pending = asteroidDataCache.get(name);
  if (!pending) {
    pending = loadPublicJson(`asteroids/${ASTEROID_DATA_VERSION}/${name}.json`);
    asteroidDataCache.set(name, pending);
    void pending.catch(() => {
      if (asteroidDataCache.get(name) === pending) asteroidDataCache.delete(name);
    });
  }
  return pending;
}

export function createV2RuntimeContext(overrides: Partial<RuntimeContext> = {}): RuntimeContext {
  const rules = loadV2Rules();
  return {
    characterShard: loadV2CharacterShard,
    asteroidData: loadV2AsteroidData,
    promptProfile: rules.prompt.promptProfile,
    promptGuidance: {
      enableContract: rules.prompt.enableContract,
      replyStyle: rules.prompt.replyStyle,
      topTaskAnchor: rules.prompt.topTaskAnchor,
      customFramework: rules.prompt.customFramework,
    },
    ...overrides,
  };
}

export interface RunV2Options {
  rules?: V2RulesSettings;
  applyRules?: boolean;
  runtimeContext?: Partial<RuntimeContext>;
}

export async function runV2<TData = any>(
  method: Method,
  input: Record<string, unknown>,
  options: RunV2Options = {},
): Promise<V2CalculateResult<TData>> {
  const rules = options.rules ?? loadV2Rules();
  const payload = options.applyRules === false
    ? input
    : applyV2RulesToPayload(method, input, rules);
  const context = createV2RuntimeContext(options.runtimeContext);
  return calculate(method, payload, context) as Promise<V2CalculateResult<TData>>;
}

export async function repromptV2(
  result: V2CalculateResult,
  question: string,
  overrides: {
    prompt?: Record<string, unknown>;
    outputLanguage?: string;
    currentTime?: string;
    runtimeContext?: Partial<RuntimeContext>;
  } = {},
): Promise<V2RepromptResult> {
  const context = createV2RuntimeContext(overrides.runtimeContext);
  return reprompt(
    {
      method: result.method,
      result,
      question,
      ...(overrides.currentTime ? { currentTime: overrides.currentTime } : {}),
      ...(overrides.prompt !== undefined ? { prompt: overrides.prompt } : {}),
      ...(overrides.outputLanguage !== undefined ? { outputLanguage: overrides.outputLanguage } : {}),
    },
    context,
  );
}

let cachedCatalog: Record<string, any> | null = null;
export function getV2MethodCatalog(method?: Method) {
  if (!cachedCatalog) {
    cachedCatalog = getPromptCatalog([
      'instant', 'random-divination', 'calendar', 'zhouyi', 'number-energy', 'character-query',
      'chinese-name', 'chinese-naming', 'bazi-reverse', 'tarot', 'lenormand', 'xiaoliuren',
      'ssgw', 'zhuge', 'wuyun-liuqi', 'huangji-jingshi', 'jinkoujue', 'liuren', 'meihua',
      'liuyao', 'taiyi', 'qimen', 'qimen-lifetime', 'bazi', 'bazi-synastry', 'bazhai',
      'xuankong', 'residential', 'almanac', 'qizheng', 'qizheng-range', 'ziwei',
      'ziwei-synastry', 'bazi-ziwei', 'astrolabe', 'astrolabe-synastry', 'astrolabe-range',
      'minglu', 'fortune',
    ]);
  }
  return method ? cachedCatalog[method] : cachedCatalog;
}
