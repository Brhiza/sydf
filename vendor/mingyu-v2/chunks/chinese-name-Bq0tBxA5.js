import { s as V } from "./json-value-BssMKh1L.js";
import { s as q, n as C, b as O, a as _, c as I, d as K, e as Q, f as W } from "./naming-foundation-C5z35Lou.js";
import { b as X } from "./situation-digest-B3lJx-Uw.js";
function Y(n) {
  var r;
  const i = "surnameReading" in n && typeof n.surnameReading == "string" ? n.surnameReading : n.pinyin;
  return (r = (i != null ? i : "").split(/[,，、/\s]+/)[0]) != null ? r : "";
}
function L(n) {
  return n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function Z(n) {
  return n ? /[āēīōūǖáéíóúǘ]/u.test(n) ? "平" : /[ǎěǐǒǔǚàèìòùǜ]/u.test(n) ? "仄" : "待考" : "待考";
}
function ee(n, i, r) {
  var z;
  const [s, a] = n.sancaiEvidence.relations, o = (e) => e === "生" || e === "被生", c = (e) => e === "克" || e === "被克";
  let l;
  s.relation === "同" && a.relation === "同" ? l = "三才同气比和" : !c(s.relation) && !c(a.relation) ? l = o(s.relation) || o(a.relation) ? "三才顺生流通（无相克）" : "三才平稳比和" : c(s.relation) && c(a.relation) ? l = "天人、人地双重受克（流通受阻）" : l = `半通半克（${c(s.relation) ? "天人相克、人地可通" : "天人可通、人地相克"}）`;
  const u = Object.values(n.grids), j = u.filter((e) => e.level === "大吉" || e.level === "吉").length, S = u.filter((e) => e.level === "半吉").length, A = u.filter((e) => e.level === "凶" || e.level === "大凶").length, d = n.chars.map((e) => ({ char: e.char, reading: Y(e) })), $ = [];
  for (let e = 1; e < d.length; e += 1) {
    const t = d[e - 1], f = d[e];
    !t.reading || !f.reading || (t.reading === f.reading ? $.push(`${t.char}${f.char}（完全同音 ${f.reading}）`) : L(t.reading) === L(f.reading) && $.push(`${t.char}${f.char}（近音同韵 ${t.reading}/${f.reading}）`));
  }
  const g = d.map((e) => Z(e.reading)), b = g.every((e) => e !== "待考" && e === g[0]) ? `${g.join("–")}（平仄单一）` : g.includes("平") && g.includes("仄") ? `${g.join("–")}（平仄错落）` : g.join("–"), E = n.chars.map((e) => {
    var t;
    return (t = e.structure) != null ? t : "待考";
  }), D = new Set(E.filter((e) => e !== "待考")), y = n.chars.filter((e) => e.structure === "全包围" || e.structure === "穿插").map((e) => e.char), F = n.chars.map((e) => e.kangxiStrokes), M = Math.max(...F) - Math.min(...F), P = `${E.join("–")}（${D.size > 1 ? "结构错落" : "结构单一"}${y.length ? `，含繁复结构：${y.join("、")}` : ""}；康熙笔画跨度 ${M} 画）`, w = n.chars.filter((e) => !e.isSurname), h = n.grids.ren.wuxing, p = n.grids.zong.wuxing, T = r ? r.segments[0].unfavorable.filter(
    (e) => r.segments.every((t) => t.unfavorable.includes(e))
  ) : [], B = r ? r.segments[0].usefulGod.unfavorable.filter(
    (e) => r.segments.every((t) => t.usefulGod.unfavorable.includes(e))
  ) : [], x = [.../* @__PURE__ */ new Set([...T, ...B])], v = [.../* @__PURE__ */ new Set([...i.stable, ...(z = r == null ? void 0 : r.stableUsefulGod) != null ? z : []])], G = w.filter((e) => e.wuxing && v.includes(e.wuxing)).map((e) => `${e.char}（${e.wuxing}）`), N = w.filter((e) => e.wuxing && !v.includes(e.wuxing) && i.conditional.includes(e.wuxing)).map((e) => `${e.char}（${e.wuxing}）`), R = w.filter((e) => e.wuxing && x.includes(e.wuxing)).map((e) => `${e.char}（${e.wuxing}）`), m = [];
  v.includes(h) ? m.push(`人格${h}合喜用`) : x.includes(h) && m.push(`人格${h}涉忌神`), v.includes(p) ? m.push(`总格${p}合喜用`) : x.includes(p) && m.push(`总格${p}涉忌神`);
  const J = v.length || i.conditional.length || x.length ? `喜忌五行制衡：名字补益喜用：${G.join("、") || "无"}${N.length ? `（条件喜用：${N.join("、")}）` : ""}；涉忌神冲突：${R.join("、") || "无"}${m.length ? `；数理五行呼应：${m.join("、")}` : ""}。` : `喜忌五行制衡：未指定喜用或出生资料，名字用字五行：${w.map((e) => {
    var t;
    return `${e.char}（${(t = e.wuxing) != null ? t : "待考"}）`;
  }).join("、")}；人格属${h}、总格属${p}。`, U = [
    `三才五格流通：${n.sancaiEvidence.combo}（${l}；成功运：${s.explanation}，基础运：${a.explanation}）；五格吉凶分布：吉 ${j}、半吉 ${S}、凶 ${A}。`,
    `音形义与谐音检查：读音 ${d.map((e) => `${e.char}(${e.reading || "待考"})`).join(" ")}，平仄 ${b}；相邻同音/近音：${$.length ? $.join("、") : "无同音或近音冲突"}；字形：${P}。`,
    J
  ];
  return {
    sancaiFlow: l,
    homophones: $,
    toneSummary: b,
    charFavorableHits: G,
    charAvoidHits: R,
    gridCoordination: m,
    text: U.join(`
`)
  };
}
async function k(n, i) {
  const { chars: r, surnameLength: s, surname: a, given: o } = q(n.fullName, n.surnameLength);
  if (r.some((S) => !new RegExp("\\p{Script=Han}", "u").test(S))) throw new Error("姓名只能包含汉字。");
  if (r.length <= s || r.length > s + 2) throw new Error("姓名需由一至二字姓氏和一至二字名字组成。");
  const [c, l] = await Promise.all([C(r, i), O(n.birth, n.birthRange)]), u = _(n.preferredElements, l), j = I(a, o, c, u.stable, u.conditional);
  return { input: n, birthContext: l, preference: u, analysis: j };
}
function H(n, i, r) {
  const s = ee(n.analysis, n.preference, n.birthContext), a = X("chinese-name", { ...n, relations: s }, i);
  return { text: [
    a.length ? `【局势要点】
${a.join(`
`)}` : "",
    `【姓名资料与计算】
${K(n.analysis)}`,
    `【音形义与三才喜忌制衡关系】
${s.text}`,
    `【出生与五行参考】
五行方向来源：${n.preference.source}。
${Q(n.birthContext)}`,
    `【传统语境】
《左传·桓公六年》记载命名五法；五格三才为后世姓名学数理取象，两者并非同一套规则。字库和资料来源仍需独立校勘。`,
    W(r, "name-analysis"),
    `【任务】
根据实际姓名、字义、读音、字形、五格三才和已列出生资料回答问题。分开说明字义与姓名学取象，具体读音以本人及家族用法为准；不要把数理或条件模型写成现实必然结果，不要虚构未提供的出生资料。`,
    `【问题】
${i}`
  ].filter(Boolean).join(`

`) };
}
async function se(n, i) {
  const { question: r, currentTime: s, ...a } = n, o = await k(a, i);
  return { data: o, summary: { title: "姓名分析", lines: [`${o.analysis.surname}${o.analysis.given}`, `三才：${o.analysis.sancaiEvidence.combo}`] }, prompt: H(o, r, n.prompt) };
}
async function te(n, i, r, s, a) {
  const o = await k(i, a);
  if (!V(n, o)) throw new Error("姓名分析结果与输入不一致。");
  return H(o, r, s != null ? s : i.prompt);
}
export {
  ee as analyzeChineseNameRelations,
  se as chineseName,
  te as promptForSavedChineseName
};
