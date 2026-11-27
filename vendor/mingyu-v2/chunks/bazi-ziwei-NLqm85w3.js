import { s as me } from "./json-value-BssMKh1L.js";
import { calculateBaziIndependentData as de } from "./bazi-CiMKEX4c.js";
import { c as ue, d as he, f as A, e as K, a as fe } from "./ziwei-lbqiw7_2.js";
import { i as $e } from "./birth-time-B877_aEw.js";
import { f as we, d as pe, b as ge } from "./situation-digest-B3lJx-Uw.js";
import { c as ze, d as be } from "./ziwei-DHrjizXe.js";
import { c as Q } from "./fortune-scope-Dc5KvWtc.js";
import { s as X, a as Y, p as ye, f as R, d as ve } from "./pillars-C8OP5cue.js";
import { s as L, f as ee } from "./useful-strategy-Cm0WKeRO.js";
import { f as ne } from "./unknown-time-uDIn9bNz.js";
import { f as Se } from "./fortune-DWTL6lc-.js";
import { e as O, f as xe, c as ke } from "./index-DuPuJ9LM.js";
const P = [
  { id: "overview", label: "命局总纲", pillars: ["year", "month", "day", "hour"], palaces: ["命宫", "福德", "迁移"] },
  { id: "character", label: "性情与能力", pillars: ["month", "day", "hour"], palaces: ["命宫", "福德"] },
  { id: "career", label: "事业与发展", pillars: ["month", "day", "hour"], palaces: ["官禄", "命宫", "迁移", "财帛"] },
  { id: "wealth", label: "财帛与资源", pillars: ["month", "day", "hour"], palaces: ["财帛", "田宅", "官禄"] },
  { id: "relationships", label: "感情与关系", pillars: ["day", "hour"], palaces: ["夫妻", "福德", "命宫"] },
  { id: "family", label: "家庭与六亲", pillars: ["year", "month", "day", "hour"], palaces: ["父母", "兄弟", "子女", "田宅"] },
  { id: "wellbeing", label: "身心与健康", pillars: ["month", "day", "hour"], palaces: ["疾厄", "福德", "命宫"] },
  { id: "mobility", label: "迁移与环境", pillars: ["year", "month", "day"], palaces: ["迁移", "田宅", "官禄"] },
  { id: "inner-world", label: "内在状态", pillars: ["month", "day", "hour"], palaces: ["福德", "命宫"] },
  { id: "timing", label: "大运与流年", pillars: ["year", "month", "day", "hour"], palaces: ["命宫", "官禄", "财帛"] }
], T = { year: "年", month: "月", day: "日", hour: "时" }, Te = { sanhe: "三合：核对命身宫与三方四正所列星曜及吉煞成败。", feixing: "飞星：核对本命宫干化星、落宫与离心/向心自化，以及已列运限四化落点（逐宫运限飞化按本命宫干映射参断）。", sihua: "四化：分别核对生年和所列运限的四化及我宫/他宫归属。", zhongzhou: "中州：核对对宫借星、双星组合、邻宫夹辅与运限流曜。" };
async function ae(n) {
  var h;
  const l = { birth: n.birth, gender: n.gender, ...n.referenceTime ? { referenceTime: n.referenceTime } : {}, ...n.ziweiRules ? { ziweiRules: n.ziweiRules } : {}, ...n.prompt ? { prompt: n.prompt } : {} }, m = l.birth.clock.kind === "exact", a = await de({ birth: l.birth, gender: l.gender, ...m && l.referenceTime ? { referenceTime: l.referenceTime } : {} }), c = await ue({ birth: l.birth, gender: l.gender, referenceTime: l.referenceTime, rules: l.ziweiRules });
  let r;
  if (a.chart && !("unknown" in c)) {
    if (a.chart.basis.utcTimestamp !== Date.parse(c.basis.utcDateTime)) throw new Error("八字与紫微出生瞬时不一致。");
    r = { kind: "exact", timestamp: a.chart.basis.utcTimestamp };
  } else if (a.unknown && "unknown" in c) {
    const t = a.unknown.segments, g = c.unknown.candidates, f = a.unknown.source, x = c.unknown.source;
    if (f.startTimestamp !== x.startTimestamp || f.endTimestamp !== x.endTimestamp || f.excludedSeconds !== x.excludedSeconds) throw new Error("八字与紫微的出生范围不一致。");
    const v = [];
    let w = 0, z = 0;
    for (; w < t.length && z < g.length; ) {
      const b = Math.max(t[w].startTimestamp, g[z].startTimestamp), y = Math.min(t[w].endTimestamp, g[z].endTimestamp);
      if (b < y) {
        if (t[w].timezone !== g[z].timezone) throw new Error("八字与紫微候选时区不一致。");
        v.push({ startTimestamp: b, endTimestamp: y, endExclusive: !0, timezone: t[w].timezone, baziIndex: w, ziweiIndex: z });
      }
      t[w].endTimestamp <= g[z].endTimestamp ? w++ : z++;
    }
    const j = v.reduce((b, y) => b + y.endTimestamp - y.startTimestamp, 0);
    if (!v.length || j !== f.endTimestamp - f.startTimestamp - f.excludedSeconds * 1e3) throw new Error("八字与紫微候选交集没有覆盖全部有效出生时间。");
    r = { kind: "candidates", source: f, candidates: v };
  } else throw new Error("八字与紫微出生精度不一致。");
  const p = ("unknown" in c ? c.unknown.candidates.flatMap((t) => t.chart.limitations) : c.limitations).filter($e);
  let $;
  if (r.kind === "exact" && a.chart && !("unknown" in c))
    $ = O(a.chart, c);
  else if (r.kind === "candidates" && ((h = l.prompt) == null ? void 0 : h.candidateIndex) !== void 0 && a.unknown && "unknown" in c) {
    const t = r.candidates[l.prompt.candidateIndex];
    t && ($ = O(a.unknown.segments[t.baziIndex], c.unknown.candidates[t.ziweiIndex].chart));
  }
  return {
    input: l,
    charts: { bazi: a, ziwei: c },
    alignment: r,
    ...$ ? { corroboration: $ } : {},
    themes: structuredClone(P),
    limitations: ["两套体系共用真实出生瞬时，但干支、历法与时区分界口径可能不同，不能强行认定结果相同。", "八字旺衰、化气、曲直、从儿及普通格局成败为所列条件模型；紫微本命宫干四化、本命格局及所列运限四化落点均已展开，跨层逐宫飞化按本命宫干映射参断。", "不确定出生时只比较真实时间有交集的候选；八字精确起运和岁运未计算，候选首秒不是确定出生时刻。", "跨体系并列证据不等于独立验证或对现实结果的保证。", ...new Set(p)]
  };
}
function te(n, l, m) {
  var F, M, W, U;
  const { bazi: a, ziwei: c } = n.charts, r = m == null ? void 0 : m.candidateIndex;
  if (n.alignment.kind === "exact" && r !== void 0) throw new Error("精确出生不接受候选索引。");
  if (n.alignment.kind === "candidates" && r !== void 0 && !n.alignment.candidates[r]) throw new Error("合参出生候选索引超出范围。");
  const p = m == null ? void 0 : m.topic, $ = p ? P.filter((s) => s.id === p) : P, h = (F = m == null ? void 0 : m.detailLevel) != null ? F : "standard", t = (s) => {
    if (n.alignment.kind === "exact") {
      if (!a.chart || "unknown" in c) throw new Error("合参缺少精确盘面。");
      return { pillars: a.chart.pillars, natalFacts: a.chart.natalFacts, shensha: a.chart.shensha, strength: a.chart.strength, ordinaryPattern: a.chart.ordinaryPattern, transformation: a.chart.transformation, quzhi: a.chart.quzhi, conger: a.chart.conger, patternOverview: a.chart.patternOverview, patternEvidence: a.chart.patternEvidence, usefulBaseline: a.chart.usefulBaseline, climate: a.chart.climate, climateDecision: a.chart.climateDecision, usefulStrategy: a.chart.usefulStrategy, usefulGod: a.chart.usefulGod, monthCommander: a.chart.monthCommander, ziwei: c.natal, ziweiReference: c.reference, baziLocated: a.located };
    }
    const e = n.alignment.candidates[s];
    if (!a.unknown || !("unknown" in c)) throw new Error("合参缺少出生候选。");
    const o = a.unknown.segments[e.baziIndex], i = c.unknown.candidates[e.ziweiIndex].chart;
    return { pillars: o.pillars, natalFacts: o.natalFacts, shensha: o.shensha, strength: o.strength, ordinaryPattern: o.ordinaryPattern, transformation: o.transformation, quzhi: o.quzhi, conger: o.conger, patternOverview: o.patternOverview, patternEvidence: o.patternEvidence, usefulBaseline: o.usefulBaseline, climate: o.climate, climateDecision: o.climateDecision, usefulStrategy: o.usefulStrategy, usefulGod: o.usefulGod, monthCommander: o.monthCommander, ziwei: i.natal, ziweiReference: i.reference, baziLocated: null };
  }, g = (s) => {
    var _, H;
    const e = t(s), o = Object.keys(T).map((u) => `${T[u]}柱${e.pillars[u].ganZhi}（${e.pillars[u].tenGod}）`).join("、"), i = e.ziwei.chineseDate.split(/\s+/)[2], Z = i && i !== e.pillars.day.ganZhi ? `八字日柱${e.pillars.day.ganZhi}与紫微排盘日柱${i}不同，应核对各自分界口径。` : "两体系所列日柱相同，仍应分别核对分界口径。", B = $.map((u) => {
      const E = u.pillars.map((d) => `${T[d]}${e.pillars[d].ganZhi}${e.pillars[d].tenGod}`).join("、"), J = e.ziwei.palaces.filter((d) => u.palaces.includes(d.name) || d.isBodyPalace && ["overview", "character", "inner-world"].includes(u.id)).map((d) => {
        const ce = h === "concise" ? d.majorStars : h === "standard" ? [...d.majorStars, ...d.minorStars] : [...d.majorStars, ...d.minorStars, ...d.adjectiveStars], D = e.ziwei.palaces[(d.index + 6) % 12], le = d.majorStars.length === 0 && D && D.majorStars.length > 0 ? `［空宫，借对宫${D.name}${D.majorStars.map((G) => A(G)).join("、")}］` : "";
        return `${d.name}${d.earthlyBranch}${d.isBodyPalace ? "（身）" : ""}${le}：${ce.map((G) => A(G)).join("、") || "未列星曜"}`;
      }), N = u.id === "timing" ? `；八字${e.baziLocated ? `当前${e.baziLocated.cycle ? `大运${e.baziLocated.cycle.ganZhi}` : "童限"}、流年${e.baziLocated.year.ganZhi}` : "精确起运或岁运未计算"}；紫微${e.ziweiReference ? `大限${e.ziweiReference.layers.decadal.heavenlyStem}${e.ziweiReference.layers.decadal.earthlyBranch}（${K(e.ziweiReference.layers.decadal.mutagenPlacements)}）、流年${e.ziweiReference.layers.yearly.heavenlyStem}${e.ziweiReference.layers.yearly.earthlyBranch}（${K(e.ziweiReference.layers.yearly.mutagenPlacements)}）` : "未指定运限参考时刻"}` : "", V = $.length > 1 && u.id !== "overview" ? `关联八字柱位：${u.pillars.map((d) => `${T[d]}柱`).join("、")}` : `八字：${E}；月令司权${e.monthCommander.stem}`;
      return $.length > 1 ? `【${u.label}】${V}｜紫微：${J.join("；") || "未找到相应宫位"}${N}。` : `【${u.label}】
${V}。
紫微：${J.join("；") || "未找到相应宫位"}${N}。`;
    }).join($.length > 1 ? `
` : `

`), I = e.ziwei.palaces.filter((u) => !p || $.some((E) => E.palaces.includes(u.name) || u.isBodyPalace && ["overview", "character", "inner-world"].includes(E.id))), k = [
      e.transformation ? `化气${e.transformation.pattern}（${e.transformation.status}）` : h === "professional" ? "化气未见日干配合" : "",
      e.quzhi ? `曲直${e.quzhi.route}（${e.quzhi.status}）` : h === "professional" ? "曲直未命中" : "",
      (_ = e.conger) != null && _.route ? `从儿${e.conger.route}（${e.conger.status}）` : h === "professional" ? "从儿未命中" : "",
      (H = e.conger) != null && H.competingWealth ? `从财优先${e.conger.competingWealth}` : h === "professional" ? "从财优先未命中" : ""
    ].filter(Boolean), C = n.input.gender === "male" ? "乾造（男）" : n.input.gender === "female" ? "坤造（女）" : "";
    return `【双系统盘面】
${C ? `性别：${C}；` : ""}八字${o}；旺衰模型${e.strength.status}（月令${e.strength.tendencies.month}、根气${e.strength.tendencies.root}、结构${e.strength.tendencies.structure}）；普通取格候选${e.ordinaryPattern.candidate}（${e.ordinaryPattern.source}）；${k.length ? `${k.join("；")}；` : ""}已核算路线优先${e.patternOverview.pattern}；取用基础方向有利${e.usefulBaseline.favorable.join("、") || "中和随运调衡"}、不利${e.usefulBaseline.unfavorable.join("、") || "随岁运偏颇防忌"}；${X(e.climate)}；${Y(e.climateDecision)}；紫微命宫${e.ziwei.soulBranch}、身宫${e.ziwei.bodyBranch}、命主${e.ziwei.soul}、身主${e.ziwei.body}、${e.ziwei.fiveElementsClass}。${Z}

${B}

【紫微相关宫位的本命宫干四化】
${fe(I)}`;
  };
  let f;
  if (n.alignment.kind === "exact") f = g();
  else if (r !== void 0) {
    const s = n.alignment.candidates[r];
    f = `【合参出生候选 ${r}】
UTC ${new Date(s.startTimestamp).toISOString()} 至 ${new Date(s.endTimestamp).toISOString()}（不含终点）；八字候选 ${s.baziIndex}、紫微候选 ${s.ziweiIndex}。该区间并非确定出生时刻。

${g(r)}`;
  } else {
    const s = n.alignment.candidates.map((e, o) => {
      var B, I, k;
      const i = t(o), Z = Object.keys(T).map((C) => i.pillars[C].ganZhi).join(" ");
      return `候选 ${o}：UTC ${new Date(e.startTimestamp).toISOString()} 至 ${new Date(e.endTimestamp).toISOString()}（不含终点），UTC${e.timezone >= 0 ? "+" : ""}${e.timezone}；八字${Z}，旺衰模型${i.strength.status}，普通取格候选${i.ordinaryPattern.candidate}，化气${i.transformation ? `${i.transformation.pattern}（${i.transformation.status}）` : "未见日干配合"}，曲直${i.quzhi ? `${i.quzhi.route}（${i.quzhi.status}）` : "未命中"}，从儿${(B = i.conger) != null && B.route ? `${i.conger.route}（${i.conger.status}）` : "未命中"}，从财优先${(k = (I = i.conger) == null ? void 0 : I.competingWealth) != null ? k : "未命中"}，已核算路线优先${i.patternOverview.pattern}，基础有利${i.usefulBaseline.favorable.join("、") || "中和随运调衡"}、不利${i.usefulBaseline.unfavorable.join("、") || "随岁运偏颇防忌"}；${X(i.climate)}；${Y(i.climateDecision)}；紫微命宫${i.ziwei.soulBranch}、身宫${i.ziwei.bodyBranch}、${i.ziwei.fiveElementsClass}。${p ? `
${g(o)}` : ""}`;
    });
    f = `【出生时间交集】
共 ${s.length} 段，只组合实际时间重叠的八字与紫微候选；不能将任一候选当作确定出生时刻。
${s.join(`
`)}
完整双盘见结构化结果；用 candidateIndex 选择一个交集候选查看十项主题证据。`;
  }
  const x = (M = m == null ? void 0 : m.baziSchools) == null ? void 0 : M.map((s) => `${Q[s].label}：${Q[s].task}`).join(`
`), v = (W = m == null ? void 0 : m.ziweiSchools) == null ? void 0 : W.map((s) => Te[s]).join(`
`), w = n.alignment.kind === "exact" ? `${L(t().usefulStrategy)}
${ne(t().usefulGod)}` : r !== void 0 ? `${L(t(r).usefulStrategy)}
${ne(t(r).usefulGod)}` : n.alignment.candidates.map((s, e) => `候选 ${e}：${L(t(e).usefulStrategy)}；用神裁定${t(e).usefulGod.incrementStatus}（主用${t(e).usefulGod.useful}、喜${t(e).usefulGod.favorableWuxing.join("、") || "中和随运调衡"}、忌${t(e).usefulGod.unfavorableWuxing.join("、") || "随岁运偏颇防忌"}）`).join(`
`), z = n.alignment.kind === "exact" ? ee(t().patternEvidence) : r !== void 0 ? ee(t(r).patternEvidence) : "格局透干根气按各出生候选分别保存在结构化结果；选择候选后可展开。", j = (s) => h === "professional" ? ve(s) : `${R(s, !1)}${s.unavailable.length ? `
${s.unavailable.map((e) => e.name).join("、")}因未提供性别未计算。` : ""}`;
  let b;
  if (n.alignment.kind === "exact") b = j(t().shensha);
  else if (r !== void 0) b = j(t(r).shensha);
  else {
    const s = ye(n.alignment.candidates.map((o, i) => t(i).shensha)), e = h === "professional";
    b = `各候选共同：${R(s.common, e, "没有共同命中项")}
各候选仅列与共同项的差异：
${s.differences.map((o, i) => `候选 ${i}：${R(o, e, "无额外命中")}`).join(`
`)}
${e ? `${s.common.rule}
` : ""}${s.common.limitation}`;
  }
  const y = (!p || p === "timing") && n.alignment.kind === "exact" && a.located ? Se(a.located.shensha, ["dayun", "year", "month", "day", "hour"], h === "professional") : "", S = n.alignment.kind === "exact" ? n.corroboration : r !== void 0 ? r === ((U = n.input.prompt) == null ? void 0 : U.candidateIndex) && n.corroboration ? n.corroboration : O(
    a.unknown.segments[n.alignment.candidates[r].baziIndex],
    "unknown" in c ? c.unknown.candidates[n.alignment.candidates[r].ziweiIndex].chart : c
  ) : void 0, ie = S ? xe(S) : "跨盘互证条件按各出生候选分别核验；选择候选后可展开。", re = S ? ke(S) : "跨体系同向共振与分歧制衡按各出生候选分别核验；选择候选后可展开。", se = m != null && m.includeClassics ? (() => {
    const s = n.alignment.kind === "exact" ? [t()] : r !== void 0 ? [t(r)] : n.alignment.candidates.map((e, o) => t(o));
    return we(
      pe(
        s.flatMap((e) => [
          ...ze(e.pillars.day.gan, e.ordinaryPattern.candidate, e.pillars.month.zhi),
          ...be(he(e.ziwei.palaces))
        ])
      ),
      "典籍片段"
    );
  })() : "", oe = S && S !== n.corroboration ? { ...n, corroboration: S, ...r !== void 0 ? { selectedCandidateIndex: r } : {} } : r !== void 0 ? { ...n, selectedCandidateIndex: r } : n, q = ge("bazi-ziwei", oe, l);
  return { text: [
    q.length ? `【局势要点】
${q.join(`
`)}` : "",
    f,
    `【八字本命神煞】
${b}`,
    y ? `【八字岁运神煞】
${y}` : "",
    `【八字取用条件候选】
${w}`,
    `【八字格局根气条件】
${z}`,
    `【跨盘互证条件】
${ie}`,
    `【跨体系同向共振与分歧制衡】
${re}`,
    x ? `【八字口径】
${x}` : "",
    v ? `【紫微口径】
${v}` : "",
    se,
    `【合参任务】
先分别说明两套体系实际列出的事实，再比较相同、不同和未提供前提之处；不要将不同方法的相似描述直接当作相互证明。${p === "wellbeing" ? "传统取象不能替代医疗判断。" : ""}`,
    `【限制】
${n.limitations.join(`
`)}`,
    `【问题】
${l}`
  ].filter(Boolean).join(`

`) };
}
async function Fe(n) {
  const l = await ae(n);
  return { data: l, summary: { title: "八字紫微合参", lines: [l.alignment.kind === "exact" ? "两盘共用精确出生瞬时" : `出生时间交集：${l.alignment.candidates.length} 段`, `主题：${P.length} 项`] }, prompt: te(l, n.question, n.prompt) };
}
async function Me(n, l, m, a) {
  const c = await ae(l);
  if (!me(n, c, 1e-9)) throw new Error("八字紫微合参与出生资料不一致。");
  return te(c, m, a != null ? a : l.prompt);
}
export {
  Fe as baziZiweiIndependent,
  Me as promptForSavedBaziZiweiIndependent
};
