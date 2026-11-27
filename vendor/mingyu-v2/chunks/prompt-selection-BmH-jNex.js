import { c as g } from "./situation-digest-B3lJx-Uw.js";
const m = { general: "通用", relationship: "感情", career: "事业", wealth: "财运", health: "身心", family: "家庭", academic: "学业", timing: "时机" }, h = { event: "当前事项", hourly: "流时/时计", daily: "流日/日计", monthly: "流月/月计", yearly: "流年/年计", cycle: "周期", custom: "自定义范围" }, b = {
  tarot: { label: "塔罗", facts: "牌位、正逆位、牌序和元素关系" },
  lenormand: { label: "雷诺曼", facts: "牌位、相邻组合和实际布局" },
  xiaoliuren: { label: "小六壬", facts: "顺数过程、时宫和对应歌诀" },
  liuyao: { label: "六爻", facts: "世应、六亲、用神候选、月日旺衰与动变" },
  liuren: { label: "大六壬", facts: "天地盘、四课取传、三传、天将及类神位置" },
  jinkoujue: { label: "金口诀", facts: "地分、将神、贵神、人元、阴阳发用及五动三动" },
  taiyi: { label: "太乙神数", facts: "四计积数、局数、主客定算、门将和宫位神将" },
  "wuyun-liuqi": { label: "五运六气", facts: "年度岁运、五步主客运、司天在泉及六步主客气" },
  "huangji-jingshi": { label: "皇极经世", facts: "元会运世位置、周期进度与实际提供的值年卦资料" },
  ssgw: { label: "三山国王灵签", facts: "签诗原文、典故及所问事项相关的解签资料" },
  zhuge: { label: "诸葛神数", facts: "三字/数字取数或五枚铜钱卦象、签诗卦辞和辅助解说" },
  meihua: { label: "梅花易数", facts: "主互变卦、动爻、体用生克和月令旺衰" },
  qimen: { label: "奇门遁甲", facts: "主体与事项用神、九宫门星神、天地盘干及宫间关系" }
};
function v(l, e, a) {
  var n, f, u;
  const t = [...new Set(l != null ? l : [])].map((c) => e[c]);
  if (!t.length) return "";
  const o = (n = a == null ? void 0 : a.heading) != null ? n : "解读口径", i = (f = a == null ? void 0 : a.basisLabel) != null ? f : "传统依据", s = (u = a == null ? void 0 : a.multiNote) != null ? u : "多口径分别分析，再比较共同依据与分歧。", r = t.map(
    (c) => typeof c == "string" ? c : `${c.label}：${c.task}
${i}：${c.basis}`
  );
  return t.length > 1 && r.push(s), `【${o}】
${r.join(`
`)}`;
}
function y(l, e) {
  var u, c, $;
  if (!e || e.topicId === void 0 && e.subtopicId === void 0 && e.scope === void 0) return null;
  const a = g[l], t = (u = e.topicId) != null ? u : "general";
  if (!a.topicIds.includes(t)) throw new Error(`${b[l].label}不支持主题：${t}`);
  const o = a.subtopics, i = e.subtopicId === void 0 || (c = o[t]) == null ? void 0 : c.find((d) => d.id === e.subtopicId);
  if (e.subtopicId !== void 0 && !i) throw new Error("所选子主题不属于当前主题。");
  const s = ($ = e.scope) != null ? $ : a.defaultScope;
  if (!a.scopeIds.includes(s)) throw new Error(`${b[l].label}不支持范围：${s}`);
  const r = m[t], n = h[s], f = t === "general" ? `先组织${b[l].facts}，说明整体主线与相互制约。` : `围绕${r}${i ? `（${i.label}）` : ""}，结合${b[l].facts}说明主题主线、成立条件和现实核验点。`;
  return {
    section: [`方法：${b[l].label}`, `解读主题：${r}`, i ? `主题细项：${i.label}` : "", `分析范围：${n}`].filter(Boolean).join(`
`),
    task: `${f} 以${n}为问题边界，区分盘面事实、传统取义和条件性判断；未提供对应时间资料时明确说明缺口。`
  };
}
export {
  v as f,
  y as r
};
