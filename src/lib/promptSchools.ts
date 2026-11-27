import type { Method } from 'mingyu-v2';
import type { DisplayLevel } from './ai';
import { getV2MethodCatalog } from './mingyuV2';

export type PromptSchoolMethod =
  | 'bazi'
  | 'ziwei'
  | 'astrolabe'
  | 'qizheng'
  | 'qimen'
  | 'liuyao'
  | 'liuren'
  | 'jinkoujue'
  | 'meihua'
  | 'xiaoliuren'
  | 'taiyi'
  | 'wuyun-liuqi'
  | 'huangji-jingshi'
  | 'tarot'
  | 'lenormand'
  | 'almanac'
  | 'bazhai'
  | 'xuankong'
  | 'residential';

export type PromptSchoolChoice = 'all' | string;
export type PromptSchoolChoices = Partial<Record<PromptSchoolMethod, PromptSchoolChoice>>;

const SCHOOL_METHOD_LABELS: Record<PromptSchoolMethod, Record<string, string>> = {
  bazi: {
    ziping: '子平派',
    mangpai: '盲派',
    xinpai: '新派',
    tiaohou: '调候派',
    geju: '古法格局派',
  },
  ziwei: {
    sanhe: '三合派',
    feixing: '飞星派',
    sihua: '四化派',
    zhongzhou: '中州派',
  },
  astrolabe: {
    modern: '现代心理占星',
    traditional: '古典占星',
    hellenistic: '希腊占星',
    timing: '推运流年派',
  },
  qizheng: {
    guolao: '果老星宗',
    qintang: '琴堂指金',
  },
  qimen: {
    gongwei: '宫位生克派',
    geju: '格局象意派',
    zhuke: '主客动静派',
  },
  liuyao: {
    huozhulin: '火珠林法',
    bushizhengzong: '《卜筮正宗》法',
    zengshanbuyi: '《增删卜易》法',
  },
  liuren: {
    keti: '课体传神派',
    bifafu: '《毕法赋》法',
    leishen: '类神用神派',
  },
  jinkoujue: {
    siwei: '四位生克法',
    fayong: '阴阳发用法',
    wudong: '五动三动法',
  },
  meihua: {
    tiyong: '体用生克法',
    xiangshu: '八卦万物类象',
    yaoci: '卦爻辞直断',
  },
  xiaoliuren: {
    shunshu: '掌诀直断',
    gongjue: '传统歌诀',
    daoliu: '道流六壬',
  },
  taiyi: {
    zhuke: '主客定算法',
    gongwei: '十六神宫位法',
    jisuan: '积年算数法',
  },
  'wuyun-liuqi': {
    yunqi: '五运主客法',
    sitian: '司天在泉法',
    kezhu: '六步加临法',
  },
  'huangji-jingshi': {
    yuanhui: '元会运世推步',
    guaqi: '值年卦气法',
  },
  tarot: {
    rws: '伟特 RWS 图像',
    yuansu: '四元素牌理',
    narrative: '叙事心理学',
    marseille: '马赛传统数理',
  },
  lenormand: {
    combination: '双牌组合法',
    eventline: '事件线推演',
    significator: '指示牌近身法',
  },
  almanac: {
    xiejibianfang: '《协纪辨方书》',
    tongshu: '通书民俗法',
  },
  bazhai: {
    bazhaimingjing: '《八宅明镜》',
    yangzhaisanyao: '《阳宅三要》',
  },
  xuankong: {
    shenshi: '沈氏玄空',
    wuchang: '无常派玄空',
  },
  residential: {
    bazhaimingjing: '《八宅明镜》',
    shenshi: '沈氏玄空',
    hecan: '宅命飞星合参',
  },
};

export const PROMPT_SCHOOL_METHODS = Object.keys(SCHOOL_METHOD_LABELS) as PromptSchoolMethod[];

export function getPromptSchoolMethod(kind: string): PromptSchoolMethod | null {
  if (kind in SCHOOL_METHOD_LABELS) return kind as PromptSchoolMethod;
  if (kind === 'qimen-lifetime') return 'qimen';
  if (kind === 'bazi-synastry') return 'bazi';
  if (kind === 'ziwei-synastry') return 'ziwei';
  if (kind === 'astrolabe-synastry') return 'astrolabe';
  return null;
}

export function isPromptSchoolChoiceEnabled(method: PromptSchoolMethod | null): method is PromptSchoolMethod {
  return Boolean(method && method in SCHOOL_METHOD_LABELS);
}

export function getPromptSchoolChoiceOptions(method: PromptSchoolMethod) {
  const catalogEntry = getV2MethodCatalog(method as Method);
  const labels = SCHOOL_METHOD_LABELS[method] ?? {};
  const ids = Array.isArray(catalogEntry?.schools)
    ? (catalogEntry.schools as Array<string | { id: string; label: string }>).map((item) =>
        typeof item === 'string' ? { value: item, label: labels[item] || item } : { value: item.id, label: item.label || labels[item.id] || item.id },
      )
    : Object.entries(labels).map(([value, label]) => ({ value, label }));
  return [{ value: 'all', label: '综合解读（默认）' }, ...ids];
}

export function normalizePromptSchoolChoices(value: unknown): PromptSchoolChoices {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const normalized: PromptSchoolChoices = {};
  for (const method of Object.keys(value) as PromptSchoolMethod[]) {
    const labels = SCHOOL_METHOD_LABELS[method];
    if (!labels) continue;
    const choice = (value as Record<string, unknown>)[method];
    normalized[method] = choice === 'all' || (typeof choice === 'string' && choice in labels) ? choice : 'all';
  }
  return normalized;
}

export function resolvePromptSchoolIds(
  method: PromptSchoolMethod | null,
  displayLevel: DisplayLevel | undefined,
  choices: PromptSchoolChoices | undefined,
): string[] {
  if (!method || !isPromptSchoolChoiceEnabled(method) || displayLevel !== 'master') return [];
  const options = getPromptSchoolChoiceOptions(method).filter((item) => item.value !== 'all').map((item) => item.value);
  const choice = choices?.[method] ?? 'all';
  if (choice === 'all' || !options.includes(choice)) {
    return displayLevel === 'master' ? options : [];
  }
  return [choice];
}

export function getPromptSchoolsForKind(kind: string): Array<{ id: string; name?: string; label: string; description?: string }> {
  const method = getPromptSchoolMethod(kind);
  if (!method) return [];
  const labels = SCHOOL_METHOD_LABELS[method] ?? {};
  return Object.entries(labels).map(([id, label]) => ({ id, name: label, label }));
}

export function appendPromptSchoolGuidance(
  prompt: string,
  method: PromptSchoolMethod | null,
  schools?: readonly string[],
): string {
  if (!method || !schools?.length) return prompt;
  const labels = SCHOOL_METHOD_LABELS[method] ?? {};
  const names = schools.map((id) => labels[id] || id).join('、');
  if (!names) return prompt;
  return prompt.includes(names) ? prompt : `${prompt}\n\n[解读流派偏好：${names}]`;
}
