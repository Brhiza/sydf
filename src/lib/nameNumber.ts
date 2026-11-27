import type { AiInterpretationRequest } from './ai';
import { runV2, type V2CalculateResult } from './mingyuV2';
import type { snapshotReadingProfile } from './readingProfile';
import { toV2BaziBirthOrRange, type BirthForm } from './v2Birth';

export type NamingGender = 'male' | 'female' | 'general' | '男' | '女' | '通用';
export type NumberPurpose = 'phone' | 'plate' | 'general';
export type Wuxing = '金' | '木' | '水' | '火' | '土';
export type ZhugeSubMode = 'text' | 'numbers' | 'coins';

export const nameNumberTools = [
  { value: 'naming', label: '起名' },
  { value: 'name', label: '姓名解析' },
  { value: 'characters', label: '汉字查询' },
  { value: 'search', label: '选字' },
  { value: 'number', label: '数字能量' },
  { value: 'zhuge', label: '诸葛神数' },
  { value: 'zhouyi', label: '周易经文' },
] as const;

export type NameNumberTool = typeof nameNumberTools[number]['value'] | 'kongming';

export interface NameNumberInput {
  tool: NameNumberTool;
  text: string;
  surname: string;
  surnameLength: 1 | 2;
  givenNameLength: 1 | 2;
  gender: NamingGender;
  preferredCharacters: string;
  forbiddenCharacters: string;
  generationCharacter: string;
  generationPosition: 'first' | 'second';
  preferredElements?: Wuxing[];
  purpose: NumberPurpose;
  pattern: string;
  strokes: string;
  strokesMin?: string;
  strokesMax?: string;
  radical?: string;
  wuxing: Wuxing | '';
  zhugeMode?: ZhugeSubMode;
  zhugeNumbers?: [number, number, number];
  zhouyiKind?: 'hexagram' | 'search' | 'wings';
  zhouyiWing?: string;
  zhouyiTrigram?: string;
  zhouyiLine?: number;
  question: string;
}

export interface NameNumberResult {
  title: string;
  summary: string;
  sections: Array<{ title: string; text: string }>;
  prompt: string;
}

export interface NameNumberHistoryRecord {
  id: string;
  kind: 'name-number';
  methodLabel: string;
  tool: NameNumberTool;
  question: string;
  caseId: string | null;
  caseLabel?: string;
  profile: ReturnType<typeof snapshotReadingProfile>;
  context?: { label?: string };
  result: NameNumberResult;
  createdAt: number;
  interpretation?: string;
  interpretationError?: string;
  input?: NameNumberInput;
  useBirth?: boolean;
  conversation?: AiInterpretationRequest['conversation'];
}

const v2ResultByOutput = new WeakMap<NameNumberResult, V2CalculateResult>();

export function getNameNumberV2Result(result: NameNumberResult): V2CalculateResult | null {
  return v2ResultByOutput.get(result) ?? null;
}

function attachV2Result(out: NameNumberResult, v2Result: V2CalculateResult): NameNumberResult {
  v2ResultByOutput.set(out, v2Result);
  return out;
}

function normalizeNamingGender(gender: NamingGender): 'male' | 'female' | 'general' {
  if (gender === 'male' || gender === '男') return 'male';
  if (gender === 'female' || gender === '女') return 'female';
  return 'general';
}

export function namingBirthInput(profile: BirthForm) {
  return toV2BaziBirthOrRange(profile);
}

function buildBirthArgs(profile: BirthForm | null) {
  if (!profile) return {};
  const converted = toV2BaziBirthOrRange(profile);
  return {
    ...(converted.birth ? { birth: converted.birth } : {}),
    ...(converted.birthRange ? { birthRange: converted.birthRange } : {}),
  };
}

export async function calculateNameNumber(input: NameNumberInput, profile: BirthForm | null): Promise<NameNumberResult> {
  const question = input.question.trim() || '请结合结构、五行与传统文献分析当前结果。';

  if (input.tool === 'naming') {
    const v2Result = await runV2('chinese-naming', {
      question,
      surname: input.surname.trim(),
      gender: normalizeNamingGender(input.gender),
      givenNameLength: input.givenNameLength,
      ...(input.preferredElements?.length ? { preferredElements: input.preferredElements } : {}),
      ...(input.preferredCharacters.trim() ? { preferredCharacters: input.preferredCharacters.trim() } : {}),
      ...(input.forbiddenCharacters.trim() ? { forbiddenCharacters: input.forbiddenCharacters.trim() } : {}),
      ...(input.generationCharacter.trim() ? {
        generationCharacter: input.generationCharacter.trim(),
        generationPosition: input.generationPosition,
      } : {}),
      limit: 20,
      ...buildBirthArgs(profile),
    });
    const data = v2Result.data as {
      candidates: Array<{
        fullName: string;
        analysis: {
          chars: Array<{ char: string; pinyin?: string; definition?: string }>;
          sancai: { combo: string };
          gridDerivations: Array<{ name: string; value: number }>;
        };
      }>;
    };
    const candidates = data.candidates || [];
    if (!candidates.length) throw new Error('当前条件下没有可用候选，请调整偏好字、避用字或辈分字。');
    return attachV2Result({
      title: `${input.surname}姓起名`,
      summary: `${candidates.length} 个候选姓名`,
      sections: candidates.map((item) => ({
        title: item.fullName,
        text: item.analysis.chars
          .map((char) => `${char.char}（${char.pinyin || '读音待考'}）：${char.definition || '字义资料暂缺'}`)
          .join('\n')
          + `\n三才：${item.analysis.sancai.combo}\n${item.analysis.gridDerivations.map((g) => `${g.name}：${g.value}`).join(' · ')}`,
      })),
      prompt: v2Result.prompt?.text || '',
    }, v2Result);
  }

  if (input.tool === 'name') {
    const v2Result = await runV2('chinese-name', {
      question,
      fullName: input.text.trim(),
      surnameLength: input.surnameLength,
      ...(input.preferredElements?.length ? { preferredElements: input.preferredElements } : {}),
      ...buildBirthArgs(profile),
    });
    const data = v2Result.data as {
      input?: { fullName?: string };
      analysis: {
        surname: string;
        given: string;
        chars: Array<{ char: string; surnameReading?: string; pinyin?: string; kangxiStrokes: number; wuxing?: string; definition?: string }>;
        sancai: { combo: string };
        gridDerivations: Array<{ name: string; expression: string }>;
        sancaiEvidence: { relations: Array<{ explanation: string }> };
      };
    };
    const analysis = data.analysis;
    return attachV2Result({
      title: `${analysis.surname}${analysis.given}`,
      summary: `三才：${analysis.sancai.combo}`,
      sections: [
        ...analysis.chars.map((char) => ({
          title: char.char,
          text: `${char.surnameReading || char.pinyin || '读音待考'} · 康熙笔画 ${char.kangxiStrokes} · ${char.wuxing || '五行待考'}\n${char.definition || '字义资料暂缺'}`,
        })),
        {
          title: '三才五格',
          text: analysis.gridDerivations.map((g) => `${g.name}：${g.expression}`).join('\n')
            + '\n'
            + analysis.sancaiEvidence.relations.map((item) => item.explanation).join('\n'),
        },
      ],
      prompt: v2Result.prompt?.text || '',
    }, v2Result);
  }

  if (input.tool === 'characters' || input.tool === 'search') {
    if (input.tool === 'search') {
      if (input.strokes && (!/^\d+$/.test(input.strokes) || Number(input.strokes) < 1 || Number(input.strokes) > 64)) {
        throw new Error('笔画数请输入 1 至 64 的整数。');
      }
      if (input.strokesMin && (!/^\d+$/.test(input.strokesMin) || Number(input.strokesMin) < 1 || Number(input.strokesMin) > 64)) {
        throw new Error('最小笔画请输入 1 至 64 的整数。');
      }
      if (input.strokesMax && (!/^\d+$/.test(input.strokesMax) || Number(input.strokesMax) < 1 || Number(input.strokesMax) > 64)) {
        throw new Error('最大笔画请输入 1 至 64 的整数。');
      }
    }
    const queryPayload = input.tool === 'characters'
      ? { kind: 'text', text: input.text.trim(), includeReferences: true }
      : {
          kind: 'search',
          ...(input.strokes ? { strokes: Number(input.strokes) } : {}),
          ...(input.strokesMin ? { strokesMin: Number(input.strokesMin) } : {}),
          ...(input.strokesMax ? { strokesMax: Number(input.strokesMax) } : {}),
          ...(input.wuxing ? { wuxing: input.wuxing } : {}),
          ...(input.radical?.trim() ? { radical: input.radical.trim() } : {}),
          ...(input.text.trim() ? { pinyin: input.text.trim() } : {}),
          commonOnly: true,
          limit: 50,
        };
    const v2Result = await runV2('character-query', {
      question,
      query: queryPayload,
    });
    const data = v2Result.data as {
      result?: {
        characters?: Array<{
          char?: string;
          detail?: {
            simplified?: string;
            pinyin?: string;
            radical?: string;
            wuxing?: string;
            simplifiedStrokes?: number;
            kangxiStrokes: number;
            definition?: string;
            kangxiText?: string;
          };
        }>;
        items?: Array<{
          simplified: string;
          pinyin?: string;
          radical?: string;
          wuxing?: string;
          simplifiedStrokes?: number;
          kangxiStrokes: number;
          definition?: string;
        }>;
      };
    };
    const resultBlock = data.result;
    const entries = resultBlock?.characters
      ? resultBlock.characters.map((c) => ({ char: c.char || c.detail?.simplified || '', detail: c.detail }))
      : (resultBlock?.items || []).map((detail) => ({ char: detail.simplified, detail }));
    if (!entries.length) throw new Error('没有符合条件的汉字，请调整筛选条件。');
    return attachV2Result({
      title: input.tool === 'characters' ? input.text : '选字结果',
      summary: `${entries.length} 个字`,
      sections: entries.map(({ char, detail }) => ({
        title: char,
        text: detail
          ? `${detail.pinyin || '读音待考'} · ${detail.radical || '部首待考'} · ${detail.wuxing || '五行待考'}\n简体笔画 ${detail.simplifiedStrokes ?? '待考'} · 康熙笔画 ${detail.kangxiStrokes}\n${detail.definition || '字义资料暂缺'}${'kangxiText' in detail && detail.kangxiText ? `\n\n康熙字典原文\n${detail.kangxiText}` : ''}`
          : '字典尚未收录此字。',
      })),
      prompt: v2Result.prompt?.text || '',
    }, v2Result);
  }

  if (input.tool === 'number') {
    const v2Result = await runV2('number-energy', {
      question,
      value: input.text.trim(),
      purpose: input.purpose,
    });
    const analysis = v2Result.data as {
      normalized: string;
      primaryIndex: number;
      formula: string;
      energyPairs: Array<{ span: string; name: string; nature: string; keywords: string[]; meaning: string }>;
      excludedCharacters: string[];
    };
    return attachV2Result({
      title: analysis.normalized,
      summary: `数理 ${analysis.primaryIndex}`,
      sections: [
        { title: '取数', text: analysis.formula },
        ...analysis.energyPairs.map((pair) => ({
          title: `${pair.span} · ${pair.name}`,
          text: `${pair.nature} · ${pair.keywords.join('、')}\n${pair.meaning}`,
        })),
        ...(analysis.excludedCharacters.length ? [{ title: '未参与计算的字符', text: analysis.excludedCharacters.join('、') }] : []),
      ],
      prompt: v2Result.prompt?.text || '',
    }, v2Result);
  }

  if (input.tool === 'zhouyi') {
    const kind = input.zhouyiKind ?? 'hexagram';
    const raw = input.text.trim();
    const query = kind === 'hexagram'
      ? (/^\d+$/.test(raw)
        ? { kind: 'hexagram', id: Number(raw), ...(input.zhouyiLine ? { line: input.zhouyiLine } : {}) }
        : { kind: 'hexagram', name: raw || '乾', ...(input.zhouyiLine ? { line: input.zhouyiLine } : {}) })
      : kind === 'search'
        ? { kind: 'search', text: raw || '潜龙', limit: 15 }
        : {
            kind: 'wings',
            ...(input.zhouyiWing ? { wing: input.zhouyiWing } : {}),
            ...(input.zhouyiTrigram ? { trigram: input.zhouyiTrigram } : {}),
            ...(raw ? { text: raw } : {}),
            limit: 30,
          };
    const v2Result = await runV2('zhouyi', { query });
    const summaryText = v2Result.summary?.lines?.join(' · ') || '周易经文查询结果';
    return attachV2Result({
      title: raw ? `周易 · ${raw}` : '周易经文',
      summary: summaryText,
      sections: [{ title: '经文原文', text: v2Result.prompt?.text || '' }],
      prompt: v2Result.prompt?.text || '',
    }, v2Result);
  }

  // 诸葛神数（含合并后的孔明五枚铜钱）
  const mode: ZhugeSubMode = input.tool === 'kongming' ? 'coins' : (input.zhugeMode ?? 'text');
  const zhugePayload = mode === 'coins'
    ? { method: 'coins', ...(input.pattern.trim() ? { pattern: input.pattern.trim() } : {}) }
    : mode === 'numbers'
      ? { method: 'numbers', numbers: input.zhugeNumbers ?? [1, 2, 3] }
      : { method: 'text', text: input.text.trim() };

  const v2Result = await runV2('zhuge', {
    question,
    zhuge: zhugePayload,
  });
  const res = v2Result.data as Record<string, any>;
  if (mode === 'coins') {
    const detail = res.interpretation;
    return attachV2Result({
      title: `${res.name} · ${res.grade}`,
      summary: res.poem,
      sections: [
        { title: '签诗', text: res.poem },
        { title: '卦象', text: res.symbol },
        ...(detail ? [
          { title: '诗意', text: detail.imageMeaning },
          { title: '解读', text: detail.interpretation },
          { title: '变化条件', text: detail.condition },
        ] : []),
      ],
      prompt: v2Result.prompt?.text || '',
    }, v2Result);
  }

  const detail = res.interpretation;
  const poem = res.sign?.poem || '';
  return attachV2Result({
    title: `诸葛神数 · 第 ${res.number} 签`,
    summary: poem,
    sections: [
      { title: '签诗', text: poem },
      ...(Array.isArray(res.strokes)
        ? [{ title: '取数', text: res.chars.map((char: string, index: number) => `${char}：${res.strokes[index]} 画`).join(' · ') }]
        : [{ title: '取数', text: res.sourceSummary || `数字：${(res.numbers || []).join('·')}` }]),
      ...(detail ? [
        { title: '诗意', text: detail.imageMeaning },
        { title: '解读', text: detail.interpretation },
        { title: '变化条件', text: detail.condition },
      ] : []),
    ],
    prompt: v2Result.prompt?.text || '',
  }, v2Result);
}
