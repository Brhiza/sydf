import { s as l } from "./json-value-BssMKh1L.js";
import { l as w, s as j } from "./characters-COunUcyG.js";
async function h(r, e) {
  var t;
  return r.kind === "text" ? { query: r, result: await w(r.text, (t = r.includeReferences) != null ? t : !0, e) } : { query: r, result: await j(r, e) };
}
function g(r, e) {
  var $;
  const t = "characters" in r.result ? r.result.characters.map(({ char: s, detail: n }) => {
    var o, i, a, f, x, p, m, k;
    return n ? [
      `【${s}】简体${n.simplified}；繁体${n.traditional}；姓名学康熙笔画${n.kangxiStrokes}，简体${(o = n.simplifiedStrokes) != null ? o : "待考"}画、繁体${(i = n.traditionalStrokes) != null ? i : "待考"}画。`,
      `读音：${(a = n.pinyin) != null ? a : "待考"}${n.readingNote ? `；${n.readingNote}` : ""}。部首${(f = n.radical) != null ? f : "待考"}，结构${(x = n.structure) != null ? x : "待考"}，姓名学五行${(p = n.wuxing) != null ? p : "待考"}。`,
      `字义：${(m = n.definition) != null ? m : "待考"}${n.strokeNote ? `
笔画说明：${n.strokeNote}` : ""}`,
      "kangxiText" in n ? `康熙字典原文：${(k = n.kangxiText) != null ? k : "未收录。"}` : "未请求康熙字典原文。"
    ].join(`
`) : `【${s}】字典资料缺失。`;
  }).join(`

`) : "items" in r.result ? r.result.items.map((s) => {
    var n, o, i;
    return `${s.char}（${(n = s.pinyin) != null ? n : "待考"}，${s.kangxiStrokes}画，${(o = s.wuxing) != null ? o : "五行待考"}）：${(i = s.definition) != null ? i : "字义待考"}`;
  }).join(`
`) || "当前页无匹配汉字。" : "";
  return { text: [`【汉字资料】
${"items" in r.result ? `筛选共${r.result.total}字；本页起点${r.result.offset}，下一页${($ = r.result.nextOffset) != null ? $ : "无"}。` : ""}
${t}`, `【任务】
结合实际资料说明字形、读音、字义及姓名使用；区分字书原文与推测，姓名学五行和笔画为传统取象。原有字库和来源尚待独立校勘，缺失原文不可补造。`, `【问题】
${e}`].join(`

`) };
}
async function S(r, e) {
  const t = await h(r.query, e), c = "characters" in t.result ? t.result.characters.length : t.result.items.length;
  return { data: t, summary: { title: "汉字查询", lines: [`本次返回 ${c} 字`] }, prompt: g(t, r.question) };
}
async function C(r, e, t, c) {
  const u = await h(e, c);
  if (!l(r, u)) throw new Error("汉字查询结果与输入不一致。");
  return g(u, t);
}
export {
  S as characterQuery,
  C as promptForSavedCharacterQuery
};
