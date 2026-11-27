import { runV2 } from './mingyuV2';
import { toV2BaziBirthOrRange } from './v2Birth';
import { caseBirthSummary, caseDisplayName, type SelectableCaseProfile } from './caseSelection';

export interface FengShuiResidentBaziEntry {
  id: string;
  name: string;
  birth: string;
  prompt: string;
}

export interface FengShuiResidentBaziContext {
  entries: FengShuiResidentBaziEntry[];
  prompt: string;
}

const MAX_ENTRY_LENGTH = 4600;
const MAX_TOTAL_LENGTH = 15000;

function compactPrompt(value: string, maxLength = MAX_ENTRY_LENGTH) {
  if (value.length <= maxLength) return value;
  const slice = value.slice(0, maxLength);
  const breakAt = slice.lastIndexOf('\n');
  return (breakAt > maxLength * .75 ? slice.slice(0, breakAt) : slice).trimEnd();
}

export async function buildFengShuiResidentBaziContext(profiles: readonly SelectableCaseProfile[]): Promise<FengShuiResidentBaziContext> {
  const uniqueProfiles = profiles.filter((profile, index, all) => profile.available !== false
    && all.findIndex((candidate) => candidate.id === profile.id) === index);
  const entries: FengShuiResidentBaziEntry[] = [];
  let remaining = MAX_TOTAL_LENGTH;

  for (const profile of uniqueProfiles) {
    if (remaining <= 600) break;
    try {
      const birthInput = toV2BaziBirthOrRange(profile);
      const res = await runV2('bazi', {
        question: '居住人八字命理补充参考',
        ...birthInput,
        gender: profile.gender,
        prompt: { topic: 'home-move', detailMode: 'compact' },
      });
      const prompt = compactPrompt(res.prompt?.text || '', Math.min(MAX_ENTRY_LENGTH, remaining));
      entries.push({
        id: profile.id,
        name: caseDisplayName(profile),
        birth: caseBirthSummary(profile),
        prompt,
      });
      remaining -= prompt.length;
    } catch {
      // 单个旧案例资料无法排盘时忽略该成员
    }
  }

  if (!entries.length) return { entries, prompt: '' };
  const prompt = [
    '【居住成员命理补充】',
    '以下八字资料只用于补充不同居住成员的作息、空间使用和五行偏向。住宅的真实坐向、户型、动线、采光、通风、安全与实际需求优先；不得仅凭八字否定现实可用的布局。多人取向不一致时分别说明，并优先寻找公共空间与个人空间的兼容方案。',
    ...entries.map((entry) => `【成员：${entry.name}】\n${entry.birth}\n${entry.prompt}`),
  ].join('\n\n');
  return { entries, prompt };
}
