import { s as k } from "./json-value-BssMKh1L.js";
import { s as d, f as j, c as x, d as g, a as y } from "./zhouyi-text-CV-h_YIv.js";
import { b as E } from "./zhouyi-text-CV-h_YIv.js";
import { h as p } from "./huangji-hexagrams-DYOHfWJH.js";
function X(n = {}) {
  return d(n);
}
function M(n) {
  return [
    { field: "卦名", text: n.name },
    { field: "卦辞", text: n.guaCi },
    { field: "彖辞", text: n.tuanCi },
    { field: "大象", text: n.daXiang },
    ...n.wenYan ? [{ field: "文言", text: n.wenYan }] : [],
    ...n.yongCi ? [{ field: "用辞", text: n.yongCi }] : [],
    ...n.yaos.flatMap((e) => [{ field: `${e.positionName}爻辞`, text: e.yaoCi }, { field: `${e.positionName}小象`, text: e.xiaoXiang }])
  ];
}
function w(n) {
  var t, l, u;
  if (n.kind === "hexagram") {
    const s = j((t = n.id) != null ? t : n.name);
    if (!s) throw new Error("未找到该卦；请提供六十四卦卦序、全名或简称。");
    const { sourceRevision: c, shortName: f, ...r } = s, a = { ...r, shortName: f, yaos: n.line ? r.yaos.filter(($) => $.position === n.line) : r.yaos, sourceUrl: x(s) };
    return { input: { query: n }, result: { kind: "hexagram", hexagram: a }, source: g };
  }
  if (n.kind === "wings") {
    const s = d({
      wing: n.wing,
      chapter: n.chapter,
      trigram: n.trigram,
      text: n.text,
      offset: n.offset,
      limit: n.limit
    });
    return { input: { query: n }, result: { kind: "wings", ...s }, source: g };
  }
  const e = y.flatMap((s) => {
    const c = M(s).flatMap(({ field: f, text: r }) => {
      const a = r.indexOf(n.text);
      return a < 0 ? [] : [{ field: f, excerpt: `${a > 20 ? "…" : ""}${r.slice(Math.max(0, a - 20), Math.min(r.length, a + n.text.length + 20))}${a + n.text.length + 20 < r.length ? "…" : ""}` }];
    });
    return c.length ? [{ id: s.id, name: s.name, shortName: s.shortName, matches: c.slice(0, 3), omittedMatches: Math.max(0, c.length - 3), sourceUrl: x(s) }] : [];
  }), i = (l = n.offset) != null ? l : 0, o = (u = n.limit) != null ? u : 10;
  return { input: { query: n }, result: {
    kind: "search",
    items: e.slice(i, i + o),
    total: e.length,
    offset: i,
    limit: o,
    nextOffset: i + o < e.length ? i + o : null
  }, source: g };
}
function N(n) {
  var a, $, h;
  const e = p.find((m) => m.id === n);
  if (!e) return "";
  const i = e.binarySymbol.slice(3) + e.binarySymbol.slice(0, 3), o = (m) => m.slice(3, 6) + m.slice(0, 3), t = (m) => p.find((C) => C.binarySymbol === o(m)), l = [...i].map((m) => m === "1" ? "0" : "1").join(""), u = [...i].reverse().join(""), s = i.slice(1, 4) + i.slice(2, 5), c = t(l), f = t(u), r = t(s);
  return `卦体结构：上卦${e.upper}、下卦${e.lower}（${e.symbol}）；互卦：${(a = r == null ? void 0 : r.name) != null ? a : "待考"}；错卦（旁通卦）：${($ = c == null ? void 0 : c.name) != null ? $ : "待考"}；综卦（反对卦）：${(h = f == null ? void 0 : f.name) != null ? h : "待考"}。`;
}
function b(n, e) {
  let i;
  if (n.result.kind === "hexagram") {
    const t = n.result.hexagram, l = N(t.id);
    i = [
      `第${t.id}卦：${t.name}（简称：${t.shortName}）`,
      l,
      `卦辞：${t.guaCi}`,
      `彖辞：${t.tuanCi}`,
      `大象：${t.daXiang}`,
      t.yongCi ? `用辞：${t.yongCi}` : "",
      t.wenYan ? `文言：${t.wenYan}` : "",
      ...t.yaos.map((s) => `${s.positionName}（第${s.position}爻）：${s.yaoCi}｜小象：${s.xiaoXiang}`)
    ].filter(Boolean).join(`
`);
  } else n.result.kind === "wings" ? i = [
    `共匹配十翼 ${n.result.total} 篇（当前偏移 ${n.result.offset}，上限 ${n.result.limit}）：`,
    ...n.result.items.map((t) => `《${t.wing}·${t.chapter}》${t.title}：${t.text}`)
  ].join(`

`) : i = [
    `共匹配 ${n.result.total} 卦（当前偏移 ${n.result.offset}，上限 ${n.result.limit}）：`,
    ...n.result.items.map((t) => `第${t.id}卦 ${t.name}：${t.matches.map((l) => `［${l.field}］${l.excerpt}`).join("；")}`)
  ].join(`
`);
  return { text: [
    `【周易资料】
${i}`,
    `【来源】
${n.source.attribution}；${n.source.edition}；${n.source.license}（${n.source.licenseUrl}）。${n.source.note}`,
    `【任务】
根据所列经文回答，区分原文与解释，不补造未提供的篇章或现实事实。`,
    `【问题】
${e}`
  ].join(`

`) };
}
function Y(n) {
  var t;
  const e = w(n.query), i = ((t = n.question) == null ? void 0 : t.trim()) || "请解释这些周易经文。", o = e.result.kind === "hexagram" ? e.result.hexagram.name : e.result.kind === "wings" ? `匹配十翼 ${e.result.total} 篇` : `匹配 ${e.result.total} 卦`;
  return { data: e, summary: { title: "周易经文查询", lines: [o] }, prompt: b(e, i) };
}
function H(n, e, i) {
  const o = w(e.query);
  if (!k(n, o)) throw new Error("周易资料与保存的查询不一致。");
  return b(o, i);
}
export {
  E as allWings,
  H as promptForZhouyi,
  X as searchZhouyiWings,
  Y as zhouyi
};
