import { s as Ee } from "./json-value-BssMKh1L.js";
import { f as ue, u as ze, s as Ze } from "./pillars-C8OP5cue.js";
import { l as oe, c as Be } from "./fortune-DWTL6lc-.js";
import { l as V, m as De, s as se, f as Me, d as ke, b as Re } from "./situation-digest-B3lJx-Uw.js";
import { T as we, s as J, r as _, t as Ie } from "./calendar-B2sdi6Qs.js";
import { c as Q } from "./fortune-scope-Dc5KvWtc.js";
import { d as Fe, a as Ye } from "./unknown-time-uDIn9bNz.js";
import { f as Ae } from "./civil-time-2-bieQ7Z.js";
import { s as pe, f as de } from "./useful-strategy-Cm0WKeRO.js";
import { c as $e } from "./ziwei-DHrjizXe.js";
const X = ["year", "month", "day", "hour"], fe = ["person1", "person2"], he = (e, l) => e === l ? "同类" : J(e, l) ? "生对方" : J(l, e) ? "受对方生" : _(e, l) ? "克对方" : "受对方克", ee = (e, l) => we(e, l);
function Se(e, l) {
  const n = { person1: e, person2: l }, r = e.day, o = l.day, s = {
    person1Stem: r.gan,
    person1Element: r.stemElement,
    person2Stem: o.gan,
    person2Element: o.stemElement,
    person1ToPerson2: he(r.stemElement, o.stemElement),
    person2ToPerson1: he(o.stemElement, r.stemElement),
    person2AsPerson1TenGod: ee(r.gan, o.gan),
    person1AsPerson2TenGod: ee(o.gan, r.gan)
  }, a = X.flatMap((p) => X.map((u) => {
    const d = e[p], C = l[u], y = V(d, C);
    return d.zhi === C.zhi && !y.some((Z) => Z.name === "地支同支") && y.push({ name: "地支同支", values: [d.zhi, C.zhi] }), { person1Pillar: p, person2Pillar: u, person1GanZhi: d.ganZhi, person2GanZhi: C.ganZhi, relations: y };
  })), i = De.flatMap((p) => {
    const u = [...p.members].map((d) => ({ branch: d, sources: fe.flatMap((C) => X.filter((y) => n[C][y].zhi === d).map((y) => ({ person: C, pillar: y }))) }));
    return u.some((d) => !d.sources.length) || new Set(u.flatMap((d) => d.sources.map((C) => C.person))).size < 2 ? [] : [{ name: p.name, element: p.element, members: u }];
  }), m = fe.flatMap((p) => {
    const u = p === "person1" ? "person2" : "person1", d = n[p].day.gan;
    return X.map((C) => {
      const y = n[u][C], Z = y.hiddenStems[0].stem;
      return { observer: p, source: u, pillar: C, stem: y.gan, stemTenGod: ee(d, y.gan), branch: y.zhi, mainStem: Z, branchMainTenGod: ee(d, Z) };
    });
  });
  return {
    dayMasterRelation: s,
    comparisons: a,
    combinations: i,
    tenGodMappings: m,
    usefulGodCoverage: { status: "待计算", reason: "独立八字尚未完成双方喜用与忌神分析。" },
    limitation: "双方干支配对、十神映射及三支齐备仅为结构事实；不证明成化、双方感情、相处行为、合作收益或事件结果。"
  };
}
function ye(e, l, n) {
  var p, u;
  const r = e.length * l.length;
  if (!r || r > 2048) throw new Error("双盘候选组合须在 1 至 2048 组之间。");
  const o = /* @__PURE__ */ new Map();
  for (const d of e) for (const C of l) {
    const y = Se(d.pillars, C.pillars), Z = [
      { kind: "日主关系", value: y.dayMasterRelation },
      ...y.comparisons.flatMap((S) => S.relations.map((j) => ({ kind: "跨柱关系", person1Pillar: S.person1Pillar, person2Pillar: S.person2Pillar, ...j }))),
      ...y.combinations.map((S) => ({ kind: "跨盘组合", value: S })),
      ...y.tenGodMappings.map((S) => ({ kind: "双向十神", value: S }))
    ], H = /* @__PURE__ */ new Set();
    for (const S of Z) {
      const j = JSON.stringify(S);
      if (H.has(j)) continue;
      H.add(j);
      const W = o.get(j);
      W ? W.count++ : o.set(j, { fact: S, count: 1, example: { person1Index: d.index, person2Index: C.index } });
    }
  }
  const s = [...o.values()], a = s.filter((d) => d.count < r), i = (p = n == null ? void 0 : n.offset) != null ? p : 0, m = (u = n == null ? void 0 : n.limit) != null ? u : 100;
  if (i > 0 && i >= a.length) throw new Error("候选变化事实分页偏移超出范围。");
  return {
    person1Candidates: e.length,
    person2Candidates: l.length,
    total: r,
    common: s.filter((d) => d.count === r),
    variable: a.slice(i, i + m),
    variableTotal: a.length,
    page: { offset: i, limit: m, nextOffset: i + m < a.length ? i + m : null },
    limitation: "按候选时段组合计数，不按时段长度或出生概率加权；共同出现只表示所列结构在每组候选中存在，不证明现实结果。"
  };
}
const le = ["year", "month", "day", "hour"], ae = (e) => [...new Set(e)];
function ge(e, l) {
  const n = le.flatMap((p) => {
    const u = l[p];
    return [
      { pillar: p, layer: "天干", value: u.gan, element: u.stemElement },
      { pillar: p, layer: "地支", value: u.zhi, element: u.branchElement },
      ...u.hiddenStems.map((d) => ({ pillar: p, layer: "藏干", value: d.stem, element: se(d.stem) }))
    ];
  }), r = (p) => ae(p).map((u) => ({ element: u, sources: n.filter((d) => d.element === u) })), o = (p) => ae(p).map((u) => ({ stem: u, sources: n.filter((d) => d.layer !== "地支" && d.value === u) })), s = r(e.favorable), a = r(e.unfavorable), i = o(e.conditionalFavorableStems), m = o(e.conditionalUnfavorableStems);
  return {
    status: s.length || a.length || i.length || m.length ? "条件候选" : "均衡无偏",
    favorable: s,
    unfavorable: a,
    favorableStems: i,
    unfavorableStems: m,
    limitation: "仅核对对方四柱天干、地支和藏干中是否出现当前取用条件候选；不等同最终喜忌，不判断作用、强弱、互补或关系结果。"
  };
}
function ve(e) {
  const l = { 天干: "干", 地支: "支", 藏干: "藏" }, n = { year: "年", month: "月", day: "日", hour: "时" }, r = (i) => i.map((m) => {
    var p;
    return `${n[m.pillar]}${(p = l[m.layer]) != null ? p : m.layer}${m.value}`;
  }).join("、") || "未出现", o = (i) => i.map((m) => `${m.element}（${r(m.sources)}）`).join("；") || "随运平衡", s = (i) => i.map((m) => `${m.stem}（${r(m.sources)}）`).join("；"), a = [
    e.favorableStems.length ? `条件有利干：${s(e.favorableStems)}` : "",
    e.unfavorableStems.length ? `条件不利干：${s(e.unfavorableStems)}` : ""
  ].filter(Boolean);
  return `条件有利五行：${o(e.favorable)}；条件不利五行：${o(e.unfavorable)}${a.length ? `；${a.join("；")}` : ""}。${e.limitation}`;
}
function be(e, l) {
  var s, a;
  const n = le.flatMap((i) => {
    const m = l[i];
    return [
      { pillar: i, layer: "天干", value: m.gan, element: m.stemElement },
      { pillar: i, layer: "地支", value: m.zhi, element: m.branchElement },
      ...m.hiddenStems.map((p) => ({ pillar: i, layer: "藏干", value: p.stem, element: se(p.stem) }))
    ];
  }), r = (i) => ae(i).map((m) => ({ element: m, sources: n.filter((p) => p.element === m) })), o = (i) => ae(i).map((m) => ({ stem: m, sources: n.filter((p) => p.layer !== "地支" && p.value === m) }));
  return {
    status: e.incrementStatus,
    primaryReason: e.primaryReason,
    useful: e.useful,
    avoid: e.avoid,
    favorable: r(e.favorableWuxing),
    unfavorable: r(e.unfavorableWuxing),
    favorableStems: o((s = e.conditionalFavorableStems) != null ? s : []),
    unfavorableStems: o((a = e.conditionalUnfavorableStems) != null ? a : [])
  };
}
function Pe(e) {
  const l = (n) => n.map((r) => `${r.element}（${r.sources.length}处）`).join("、") || "待定";
  return `裁定状态：${e.status}（${e.primaryReason}，主用${e.useful}，主忌${e.avoid}）；喜用五行在对方盘中：${l(e.favorable)}；忌神五行在对方盘中：${l(e.unfavorable)}。`;
}
function He(e, l) {
  const n = e.day, r = l.day, o = V(n, r).map((u) => u.name);
  let s = "比和";
  o.includes("天干五合") ? s = "五合" : o.includes("天干相冲") ? s = "天干冲" : J(n.stemElement, r.stemElement) || J(r.stemElement, n.stemElement) ? s = "相生" : (_(n.stemElement, r.stemElement) || _(r.stemElement, n.stemElement)) && (s = "相克");
  let a = "无明显刑冲合害";
  n.zhi === r.zhi ? a = "同支" : o.includes("地支六合") ? a = "六合" : o.includes("地支六冲") ? a = "六冲" : Ie(n.zhi, r.zhi) ? a = "相刑" : o.includes("地支六害") ? a = "相害" : J(n.branchElement, r.branchElement) || J(r.branchElement, n.branchElement) ? a = "相生" : (_(n.branchElement, r.branchElement) || _(r.branchElement, n.branchElement)) && (a = "相克");
  const i = s === "五合" && a === "六合", m = (s === "天干冲" || s === "相克") && a === "六冲", p = i ? "日柱天干五合、地支六合，构成天地德合结构；具体合化与相处仍须结合双方原局及现实核验。" : m ? "日柱天干相冲或相克且地支六冲，构成天克地冲结构；须结合双方原局根气及现实磨合核验。" : `日柱天干${s}、地支${a}；作用仍须结合双方原局月令及现实互动核验。`;
  return {
    person1DayGanZhi: n.ganZhi,
    person2DayGanZhi: r.ganZhi,
    stemRelation: s,
    branchRelation: a,
    isTianDeHe: i,
    isTianKeDiChong: m,
    judgment: p
  };
}
function ne(e, l) {
  if (!l.length) return 0;
  const n = new Set(l);
  let r = 0;
  for (const o of le)
    n.has(e[o].stemElement) && r++, n.has(e[o].branchElement) && r++;
  return r;
}
function We(e, l, n, r) {
  var j, W, $, E;
  const o = (j = e.favorableWuxing) != null ? j : [], s = (W = n.favorableWuxing) != null ? W : [], a = ($ = e.unfavorableWuxing) != null ? $ : [], i = (E = n.unfavorableWuxing) != null ? E : [], m = e.incrementStatus === "部分判定", p = n.incrementStatus === "部分判定", u = ne(r, o), d = ne(l, s), C = ne(r, a), y = ne(l, i), Z = !o.length && !s.length ? "双方缺失" : !o.length || !s.length ? "一方缺失" : m && p ? "双方部分判定" : m || p ? "一方部分判定" : "完整";
  let H, S;
  return Z !== "完整" ? (H = "资料不足", S = `${Z}，暂不直接定性双方喜用互补等级；可参照各自已列喜用与忌神五行对照。`) : (H = u > 0 && d > 0 ? "双向喜用覆盖" : u > 0 || d > 0 ? "单向喜用覆盖" : "未见喜用覆盖", S = `第一人喜用（${o.join("、")}）在第二人四柱主气出现 ${u} 处（忌神 ${a.join("、") || "无"} 出现 ${C} 处）；第二人喜用（${s.join("、")}）在第一人四柱主气出现 ${d} 处（忌神 ${i.join("、") || "无"} 出现 ${y} 处）。`), {
    person1Useful: [...o],
    person2Useful: [...s],
    person1CoveredByPerson2Count: u,
    person2CoveredByPerson1Count: d,
    person1AvoidCountInPerson2: C,
    person2AvoidCountInPerson1: y,
    dataStatus: Z,
    level: H,
    judgment: S
  };
}
const te = ["year", "month", "day", "hour"], O = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, re = {
  marriage: {
    label: "婚恋",
    focus: "《三命通会》《渊海子平》合婚首重双方日主中和、用神能否相互补益（寒暖燥湿相济），次看日柱夫妻宫是否暗合、德合或天克地冲，再参看年命纳音与配偶星旺衰。",
    task: "结合双方互动、沟通、需求和边界讨论婚恋与合婚议题，客观指出契合基础与磨合卡点，不预设双方意愿或必然结果。"
  },
  career: {
    label: "合伙",
    focus: "合伙共事重看双方十神互补（如一造食伤生财配一造印比掌舵稳盘）、彼此喜用神能否互助，以及跨柱比劫刑冲是否带来利益分配或决策分歧。",
    task: "结合双方资源、职责分工、决策风格与利益退出边界讨论合伙或职场共事，不保证商业收益。"
  },
  friendship: {
    label: "友情",
    focus: "友邻社交重看日干情谊合化、比劫与食伤互动氛围及大运流年共频节奏，区分长久同频与阶段性聚散。",
    task: "结合双方日常相处方式、情绪支持与心理边界讨论友情搭档。"
  },
  children: {
    label: "子女",
    focus: "亲子互动可参看家长食伤星与对方印枭/比劫配合、双方日主寒暖喜忌反差，以此理解孩子天性与管教沟通方式，避免僵化压制。",
    task: "结合亲子角色、成长阶段与实际相处事实分析沟通引导建议，不以盘面给孩子前途或性格下绝对定论。"
  },
  parents: {
    label: "父母",
    focus: "长幼沟通重看印枭星位与年月柱根基互动，辨析观念代差来源、照护压力点及柔和化解之道。",
    task: "结合亲子角色、家庭照护分工与现实沟通互动给出稳妥建议。"
  },
  siblings: {
    label: "兄弟姐妹",
    focus: "手足互动重看月柱与比肩劫财配置及跨盘冲合，区分同甘共苦与利益边界不清。",
    task: "结合双方责任分工、家庭事务沟通与现实处境分析。"
  }
};
async function xe(e) {
  var W;
  const l = [e.person1, e.person2].some(($) => $.clock.kind !== "exact" && $.candidateIndex === void 0), n = {
    person1: e.person1,
    person2: e.person2,
    relationship: (W = e.relationship) != null ? W : "marriage",
    ...e.referenceTime ? { referenceTime: e.referenceTime } : {},
    ...e.syncYears ? { syncYears: e.syncYears } : {},
    ...e.compareCandidates || l || e.comparisonPage ? { compareCandidates: !0 } : {},
    ...e.comparisonPage ? { comparisonPage: e.comparisonPage } : {}
  }, r = async ($) => {
    var h;
    const { name: E, candidateIndex: x, gender: w, ...Y } = $;
    if (Y.clock.kind === "exact") {
      const P = await ze({ ...Y, clock: Y.clock }, w), b = { ...P, usefulGod: Fe(P), candidate: null }, B = w ? Be(b, w) : null, A = n.referenceTime && B ? oe(b, B, Date.parse(n.referenceTime)) : null;
      return { chart: b, exactChart: b, fortune: B, located: A, gender: w, variants: [{ index: null, pillars: b.pillars }], candidates: [] };
    }
    const { clock: I, ...z } = Y, G = await Ye({ ...z, ...I.kind === "shichen" ? { shichenIndex: I.index } : {} }, w), R = G.segments.map((P, b) => ({
      index: b,
      startTimestamp: P.startTimestamp,
      endTimestamp: P.endTimestamp,
      endExclusive: !0,
      timezone: P.timezone,
      pillars: Object.fromEntries(te.map((B) => [B, P.pillars[B].ganZhi])),
      monthCommander: P.monthCommander.stem
    })), c = G.segments.map((P, b) => ({ index: b, pillars: P.pillars }));
    if (x === void 0) return { chart: null, exactChart: null, fortune: null, located: null, gender: w, variants: c, candidates: R };
    if (!G.segments[x]) throw new Error(`出生时段候选索引超出范围：共有 ${G.segments.length} 个候选。`);
    const t = G.segments[x], v = G.segments.length;
    return { chart: {
      input: Y,
      basis: {
        precision: "candidate",
        localDateTime: Ae(t.localStart),
        timezone: t.timezone,
        ...z.timeZoneId ? { timeZoneId: z.timeZoneId } : {},
        timeStandard: (h = z.timeStandard) != null ? h : "civil"
      },
      pillars: t.pillars,
      natalFacts: t.natalFacts,
      shensha: t.shensha,
      strength: t.strength,
      ordinaryPattern: t.ordinaryPattern,
      transformation: t.transformation,
      quzhi: t.quzhi,
      conger: t.conger,
      extreme: t.extreme,
      patternOverview: t.patternOverview,
      patternEvidence: t.patternEvidence,
      usefulBaseline: t.usefulBaseline,
      climate: t.climate,
      climateDecision: t.climateDecision,
      usefulStrategy: t.usefulStrategy,
      usefulGod: t.usefulGod,
      monthCommander: t.monthCommander,
      candidate: {
        index: x,
        total: v,
        nextIndex: x + 1 < v ? x + 1 : null,
        startTimestamp: t.startTimestamp,
        endTimestamp: t.endTimestamp,
        endExclusive: !0,
        source: G.source,
        candidates: R
      }
    }, exactChart: null, fortune: null, located: null, gender: w, variants: c, candidates: R };
  }, [o, s] = await Promise.all([r(n.person1), r(n.person2)]), a = o.chart, i = s.chart;
  if (!a || !i) return {
    input: n,
    charts: { person1: a, person2: i },
    candidates: { person1: o.candidates, person2: s.candidates },
    compatibility: null,
    candidateComparison: ye(o.variants, s.variants, n.comparisonPage)
  };
  const m = n.referenceTime && o.exactChart && s.exactChart && o.fortune && s.fortune && o.located && s.located ? (() => {
    const $ = o.located, E = s.located, x = (Y, I) => {
      const z = se(Y[0]), G = I.favorableWuxing.includes(z) ? "喜用" : I.unfavorableWuxing.includes(z) ? "忌神" : "中性";
      return { ganZhi: Y, stemElement: z, stemTendency: G };
    }, w = $.cycle && E.cycle ? V($.cycle.pillar, E.cycle.pillar) : [];
    return {
      referenceTime: n.referenceTime,
      sharedYear: $.year.ganZhi,
      sharedMonth: $.month.ganZhi,
      person1: {
        stage: $.cycle ? "大运" : "童限",
        dayun: $.cycle ? { startTimestamp: $.cycle.startTimestamp, endTimestamp: $.cycle.endTimestamp, ...x($.cycle.ganZhi, a.usefulGod) } : null,
        yearTendency: x($.year.ganZhi, a.usefulGod)
      },
      person2: {
        stage: E.cycle ? "大运" : "童限",
        dayun: E.cycle ? { startTimestamp: E.cycle.startTimestamp, endTimestamp: E.cycle.endTimestamp, ...x(E.cycle.ganZhi, i.usefulGod) } : null,
        yearTendency: x(E.year.ganZhi, i.usefulGod)
      },
      crossDayunRelations: w
    };
  })() : void 0, p = n.syncYears && o.exactChart && s.exactChart && o.fortune && s.fortune ? (() => {
    const $ = o.fortune, E = s.fortune, x = (Y, I) => {
      const z = se(Y[0]);
      return I.favorableWuxing.includes(z) ? "喜用" : I.unfavorableWuxing.includes(z) ? "忌神" : "中性";
    }, w = Array.from({ length: n.syncYears.endYear - n.syncYears.startYear + 1 }, (Y, I) => {
      var T, M, q, K;
      const z = n.syncYears.startYear + I, G = Date.UTC(z, 5, 15, 4, 0, 0), R = oe(o.exactChart, $, G), c = oe(s.exactChart, E, G), t = R.year, v = V(t, o.exactChart.pillars.day).map((F) => F.name), g = V(t, s.exactChart.pillars.day).map((F) => F.name), h = x(R.year.ganZhi, a.usefulGod), P = x(c.year.ganZhi, i.usefulGod), b = v.some((F) => F.includes("冲") || F.includes("刑")), B = g.some((F) => F.includes("冲") || F.includes("刑")), A = h === "喜用" && P === "喜用" && !b && !B ? "同向顺遂" : (h === "忌神" || b) && (P === "忌神" || B) ? "同步承压" : h === "忌神" || b || P === "忌神" || B ? "一方承压" : "中性并行";
      return {
        year: z,
        yearGanZhi: R.year.ganZhi,
        person1: { dayun: (M = (T = R.cycle) == null ? void 0 : T.ganZhi) != null ? M : "童限", yearTendency: h, spousePalaceRelations: v },
        person2: { dayun: (K = (q = c.cycle) == null ? void 0 : q.ganZhi) != null ? K : "童限", yearTendency: P, spousePalaceRelations: g },
        crossDayunRelations: R.cycle && c.cycle ? V(R.cycle.pillar, c.cycle.pillar).map((F) => F.name) : [],
        syncAssessment: A
      };
    });
    return {
      startYear: n.syncYears.startYear,
      endYear: n.syncYears.endYear,
      years: w,
      limitation: "流年同步按公历年中立春后干支与双方原局日支、天干喜忌比对，不含流月逐日细节，不代表必然现实事件。"
    };
  })() : void 0, u = Se(a.pillars, i.pillars), d = {
    person1FromPerson2: ge(a.usefulStrategy, i.pillars),
    person2FromPerson1: ge(i.usefulStrategy, a.pillars)
  }, C = {
    person1FromPerson2: be(a.usefulGod, i.pillars),
    person2FromPerson1: be(i.usefulGod, a.pillars)
  }, y = He(a.pillars, i.pillars), Z = We(a.usefulGod, a.pillars, i.usefulGod, i.pillars), H = Oe({
    person1: a,
    person2: i,
    comparisons: u.comparisons,
    combinations: u.combinations,
    spousePalaceDeep: y,
    usefulGodComplementarity: Z
  }), S = o.fortune ? { ...a, fortune: o.fortune, ...o.located ? { located: o.located } : {} } : a, j = s.fortune ? { ...i, fortune: s.fortune, ...s.located ? { located: s.located } : {} } : i;
  return {
    input: n,
    charts: { person1: S, person2: j },
    compatibility: {
      ...u,
      directionCoverage: d,
      finalUsefulGodCoverage: C,
      spousePalaceDeep: y,
      usefulGodComplementarity: Z,
      synastryBalance: H,
      ...m ? { fortuneComparison: m } : {},
      ...p ? { annualSync: p } : {}
    },
    ...n.compareCandidates ? { candidateComparison: ye(o.variants, s.variants, n.comparisonPage) } : {}
  };
}
function Te(e, l) {
  var r, o;
  const n = /* @__PURE__ */ new Map();
  for (const s of l) n.set(s, 0);
  for (const s of te) {
    const a = e[s];
    n.has(a.stemElement) && n.set(a.stemElement, ((r = n.get(a.stemElement)) != null ? r : 0) + 1), n.has(a.branchElement) && n.set(a.branchElement, ((o = n.get(a.branchElement)) != null ? o : 0) + 1);
  }
  return [...n.entries()].map(([s, a]) => ({ element: s, count: a }));
}
function Oe(e) {
  var K, F, L, ie, ce, me;
  const { person1: l, person2: n, comparisons: r, combinations: o, spousePalaceDeep: s, usefulGodComplementarity: a } = e, i = (K = l.usefulGod.favorableWuxing) != null ? K : [], m = (F = n.usefulGod.favorableWuxing) != null ? F : [], p = (L = l.usefulGod.unfavorableWuxing) != null ? L : [], u = (ie = n.usefulGod.unfavorableWuxing) != null ? ie : [], d = Te(n.pillars, i), C = Te(l.pillars, m), y = a.person1CoveredByPerson2Count, Z = a.person2CoveredByPerson1Count, H = a.person1AvoidCountInPerson2, S = a.person2AvoidCountInPerson1;
  let j;
  a.dataStatus !== "完整" ? j = "用神未完整裁定" : y > 0 && Z > 0 ? j = "双向互补" : Z > 0 && y === 0 ? j = "单向补益（第一人补第二人）" : y > 0 && Z === 0 ? j = "单向补益（第二人补第一人）" : j = "未见有效互补";
  const W = (f) => f.filter((D) => D.count > 0).map((D) => `${D.element}${D.count}处`).join("、") || "无主气命中", $ = j === "用神未完整裁定" ? `用神数据状态「${a.dataStatus}」，待补齐后核定单向/双向互补` : `${j}：第一人喜用（${i.join("、")}）得第二人主气补益［${W(d)}］（兼带第一人忌神${H}处）；第二人喜用（${m.join("、")}）得第一人主气补益［${W(C)}］（兼带第二人忌神${S}处）`, E = [], x = i.filter((f) => u.includes(f)), w = m.filter((f) => p.includes(f));
  x.length && E.push(`喜忌对冲：第一人喜用「${x.join("、")}」为第二人忌神（同环境/流年旺${x.join("、")}时一顺一压）`), w.length && E.push(`喜忌对冲：第二人喜用「${w.join("、")}」为第一人忌神（同环境/流年旺${w.join("、")}时一顺一压）`), a.dataStatus === "完整" && H > y && E.push(`补喜兼带忌：第二人盘中第一人忌神（${H}处）多于喜用（${y}处），助力与压力并存`), a.dataStatus === "完整" && S > Z && E.push(`补喜兼带忌：第一人盘中第二人忌神（${S}处）多于喜用（${Z}处），助力与压力并存`);
  const Y = r.find((f) => f.person1Pillar === "day" && f.person2Pillar === "day"), I = r.find((f) => f.person1Pillar === "month" && f.person2Pillar === "month"), z = ((ce = Y == null ? void 0 : Y.relations) != null ? ce : []).map((f) => f.subtype ? `${f.name}（${f.subtype}）` : f.name), G = ((me = I == null ? void 0 : I.relations) != null ? me : []).map((f) => f.subtype ? `${f.name}（${f.subtype}）` : f.name), R = z.some((f) => f.includes("天干五合")), c = s.stemRelation === "天干冲" || s.stemRelation === "相克", t = z.some((f) => f.includes("地支六合")), v = z.some((f) => f.includes("地支六冲") || f.includes("地支相刑") || f.includes("地支六害"));
  let g;
  s.isTianDeHe ? g = "天地德合" : s.isTianKeDiChong ? g = "天克地冲" : R && v ? g = "合中有冲（外合内冲）" : c && t ? g = "克中有合（外克内合）" : R || t ? g = "日柱合和" : v ? g = "日柱冲刑害" : g = "日柱平和";
  const h = [], P = l.pillars.day.zhi, b = n.pillars.day.zhi;
  if (v) {
    const f = r.filter(
      (k) => !(k.person1Pillar === "day" && k.person2Pillar === "day") && (k.person1Pillar === "day" || k.person2Pillar === "day") && k.relations.some((N) => N.name === "地支六合")
    ), D = o.filter(
      (k) => k.members.some((N) => N.sources.some((Ge) => Ge.pillar === "day"))
    ), U = [
      ...f.map((k) => `第一人${O[k.person1Pillar]}${k.person1GanZhi}与第二人${O[k.person2Pillar]}${k.person2GanZhi}地支六合`),
      ...D.map((k) => `跨盘${k.members.map((N) => N.branch).join("")}${k.name}${k.element}`)
    ];
    U.length ? h.push(`冲中有合（贪合减冲）：日支${P}/${b}虽见冲刑害，但别柱见${U.slice(0, 2).join("、")}，形成合解缓冲条件`) : h.push(`日支${P}/${b}冲刑害无别柱六合或跨盘合局直接化解，须待岁运合支调和`);
  }
  if (t || R) {
    const f = r.filter(
      (D) => !(D.person1Pillar === "day" && D.person2Pillar === "day") && (D.person1Pillar === "day" || D.person2Pillar === "day") && D.relations.some((U) => U.name === "地支六冲" || U.name === "地支相刑" || U.name === "地支六害")
    );
    if (f.length) {
      const D = f.slice(0, 2).map((U) => `第一人${O[U.person1Pillar]}${U.person1GanZhi}与第二人${O[U.person2Pillar]}${U.person2GanZhi}（${U.relations.filter((k) => /冲|刑|害/.test(k.name)).map((k) => k.name).join("、")}）`);
      h.push(`合中有冲（别柱牵制）：日柱虽见合和，但别柱${D.join("；")}对日支构成冲刑害牵制`);
    }
  }
  const B = G.some((f) => f.includes("合")), A = G.some((f) => /冲|刑|害/.test(f));
  B && v ? h.push(`月柱相合（${G.join("、")}）缓冲日柱冲刑：现实大方向与原生节奏具相容基础`) : A && (t || R) ? h.push(`日柱相合而月柱冲刑（${G.join("、")}）：近距离相吸但原生节奏/背景存在磨合张力`) : A ? h.push(`双方月柱（提纲）见${G.join("、")}：原生节奏与处事惯性易有摩擦`) : B && h.push(`双方月柱（提纲）见${G.join("、")}：原生环境与节奏基调相合`);
  let T = o.length, M = 0;
  for (const f of r)
    for (const D of f.relations)
      D.name === "天干五合" || D.name === "地支六合" ? T++ : (D.name === "天干相冲" || D.name === "地支六冲" || D.name === "地支相刑" || D.name === "地支六害") && M++;
  const q = T === 0 && M === 0 ? "干支平和" : T > M && M > 0 ? "合多于冲" : M > T && T > 0 ? "冲刑多于合" : T > 0 && M === 0 ? "合多于冲" : M > 0 && T === 0 ? "冲刑多于合" : "合冲并见";
  return {
    usefulDirection: j,
    usefulSummary: $,
    usefulTensions: E,
    dayPillarPattern: g,
    dayPillarRelations: z,
    monthPillarRelations: G,
    crossPillarModulations: h,
    harmonyCount: T,
    clashHarmCount: M,
    overallBalanceTag: q
  };
}
function Ue(e, l) {
  const n = (o) => o.replace(/第一人/g, l.person1).replace(/第二人/g, l.person2);
  return [
    `- 喜用互补方向：${n(e.usefulSummary)}。`,
    ...e.usefulTensions.length ? [`- 喜忌张力条件：${e.usefulTensions.map(n).join("；")}。`] : ["- 喜忌张力条件：未见显著喜忌对冲或忌重于喜失衡。"],
    `- 日柱与月柱互动：日柱呈「${e.dayPillarPattern}」（${e.dayPillarRelations.join("、") || "无直接刑冲合害"}）；月柱（提纲）为「${e.monthPillarRelations.join("、") || "无直接刑冲合害"}」。`,
    `- 干支合冲制衡：全盘跨柱合类（五合/六合/跨盘三合三会）${e.harmonyCount} 处 vs 冲刑害类 ${e.clashHarmCount} 处（${e.overallBalanceTag}）${e.crossPillarModulations.length ? `；${e.crossPillarModulations.map(n).join("；")}` : ""}。`
  ].join(`
`);
}
function Ce(e, l, n) {
  const r = (s) => {
    var m, p;
    const a = s.fact;
    let i;
    return a.kind === "跨柱关系" ? i = `${l.person1}${O[a.person1Pillar]}与${l.person2}${O[a.person2Pillar]}：${a.values.join("、")}${a.name}${a.subtype ? `（${a.subtype}）` : ""}` : a.kind === "日主关系" ? i = `日主${a.value.person1Stem}与${a.value.person2Stem}：${a.value.person1ToPerson2}/${a.value.person2ToPerson1}` : a.kind === "双向十神" ? i = `${l[a.value.observer]}观察${l[a.value.source]}${O[a.value.pillar]}：${a.value.stem}${a.value.stemTenGod}、${a.value.branch}本气${a.value.mainStem}${a.value.branchMainTenGod}` : i = `${a.value.members.map((u) => u.branch).join("")}${a.value.name}${a.value.element}；${a.value.members.map((u) => `${u.branch}来自${u.sources.map((d) => `${l[d.person]}${O[d.pillar]}`).join("、")}`).join("；")}`, `${a.kind}｜${i}｜${s.count}/${e.total}组；示例索引${(m = s.example.person1Index) != null ? m : "精确"}/${(p = s.example.person2Index) != null ? p : "精确"}`;
  }, o = n ? e.variable : e.variable.slice(0, 20);
  return `【全部候选组合比较】
双方候选分别 ${e.person1Candidates} 与 ${e.person2Candidates} 段，共 ${e.total} 组。
共同事实（每组均出现）：
${e.common.map(r).join(`
`) || "无"}
变化事实（当前页 ${e.variable.length} / 全部 ${e.variableTotal} 条，偏移 ${e.page.offset}）：
${o.map(r).join(`
`) || "无"}${e.variable.length > o.length ? `
本页另有 ${e.variable.length - o.length} 条变化事实保存在结构化结果；可用 detailMode=full 列出本页。` : ""}${e.page.nextOffset === null ? "" : `
下一页 comparisonPage.offset=${e.page.nextOffset}。`}
${e.limitation}`;
}
function je(e, l, n) {
  var I, z, G, R;
  const { charts: r, compatibility: o } = e, s = { person1: (I = e.input.person1.name) != null ? I : "第一人", person2: (z = e.input.person2.name) != null ? z : "第二人" }, a = (c) => {
    var v, g;
    const t = r[c];
    return t ? $e(t.pillars.day.gan, t.ordinaryPattern.candidate, t.pillars.month.zhi) : ((g = (v = e.candidates) == null ? void 0 : v[c]) != null ? g : []).flatMap((h) => $e(h.pillars.day.slice(0, 1), void 0, h.pillars.month.slice(1, 2)));
  }, i = n != null && n.includeClassics ? Me(ke([...a("person1"), ...a("person2")]), "典籍片段") : "";
  if (!o || !r.person1 || !r.person2) {
    const c = e.candidateComparison, t = [...new Set((G = n == null ? void 0 : n.schools) != null ? G : [])].map((h) => `${Q[h].label}：${Q[h].task}`), v = (h) => {
      var B, A;
      const P = (A = (B = e.candidates) == null ? void 0 : B[h]) != null ? A : [];
      if (!P.length) return `${s[h]}：精确出生，不需要候选索引。`;
      const b = e.input[h].candidateIndex;
      return `${s[h]}：${b === void 0 ? "未选定" : `当前索引 ${b}`}；候选如下（UTC，终点不含）：
${P.map((T) => `索引 ${T.index}｜${new Date(T.startTimestamp).toISOString()} 至 ${new Date(T.endTimestamp).toISOString()}｜${te.map((M) => T.pillars[M]).join(" ")}｜司权${T.monthCommander}`).join(`
`)}`;
    };
    return { text: [
      `【八字双盘候选比较】
出生时段尚未全部选定，不将任一候选视为确定出生时间。指定双方候选后可查看逐项双盘。`,
      `【出生候选】
${v("person1")}
${v("person2")}`,
      Ce(c, s, (n == null ? void 0 : n.detailMode) === "full"),
      `【资料缺口】
比较仅覆盖日主、跨柱、三合三会和双向十神等结构事实，不包含最终喜忌、神煞汇总或双方岁运；次数不是出生概率。`,
      t.length ? `【解读口径】
${t.join(`
`)}` : "",
      i,
      `【${re[e.input.relationship].label}任务】
${re[e.input.relationship].task} 区分盘面事实、传统取象和现实信息，不虚构已选候选。`,
      `【问题】
${l}`
    ].filter(Boolean).join(`

`) };
  }
  const m = (n == null ? void 0 : n.detailMode) === "full", p = (c) => {
    var b, B, A;
    const t = r[c], v = te.map((T) => {
      const M = t.pillars[T];
      return `${O[T]}${M.ganZhi}（${M.tenGod}，藏${M.hiddenStems.map((q) => `${q.stem}${q.tenGod}`).join("、")}）`;
    }), g = t.candidate ? `候选时段 ${t.candidate.index + 1}/${t.candidate.total}：${new Date(t.candidate.startTimestamp).toISOString()} 至 ${new Date(t.candidate.endTimestamp).toISOString()}（终点不含），当地起点${t.basis.localDateTime}；${t.candidate.nextIndex === null ? "已是最后一个候选" : `下一候选索引${t.candidate.nextIndex}`}；不能当作确定出生时刻或代表全部候选` : `出生钟表${t.basis.localDateTime}`, h = [
      t.transformation ? `化气${t.transformation.pattern}（${t.transformation.status}）` : m ? "化气未见日干配合" : "",
      t.quzhi ? `曲直${t.quzhi.route}（${t.quzhi.status}）` : m ? "曲直未命中" : "",
      (b = t.conger) != null && b.route ? `从儿${t.conger.route}（${t.conger.status}）` : m ? "从儿未命中" : "",
      (B = t.conger) != null && B.competingWealth ? `从财优先${t.conger.competingWealth}` : m ? "从财优先未命中" : ""
    ].filter(Boolean), P = e.input[c].gender === "male" ? "乾造（男）" : e.input[c].gender === "female" ? "坤造（女）" : "";
    return `${s[c]}：${P ? `性别${P}；` : ""}${g}；时区${(A = t.basis.timeZoneId) != null ? A : `UTC${t.basis.timezone >= 0 ? "+" : ""}${t.basis.timezone}`}；日时依据${t.basis.timeStandard === "true-solar" ? "真太阳时" : "民用时间"}。
${v.join("；")}；月令司权${t.monthCommander.stem}；日主${t.pillars.day.gan}${t.pillars.day.stemElement}；旺衰模型${t.strength.status}（月令${t.strength.tendencies.month}、根气${t.strength.tendencies.root}、结构${t.strength.tendencies.structure}）；普通取格候选${t.ordinaryPattern.candidate}（${t.ordinaryPattern.source}）；${h.length ? `${h.join("；")}；` : ""}已核算路线优先${t.patternOverview.pattern}；取用基础取向：有利${t.usefulBaseline.favorable.join("、") || "待判"}，不利${t.usefulBaseline.unfavorable.join("、") || "待判"}；${Ze(t.climate)}。
通根：${t.natalFacts.roots.map((T) => `${O[T.position]}${T.stem}${T.status}`).join("、")}。`;
  }, u = o.dayMasterRelation, d = (() => {
    var M, q, K, F;
    const c = r.person1.pillars.year, t = r.person2.pillars.year, v = r.person1.pillars.day, g = r.person2.pillars.day, h = c.naYin.slice(-1), P = t.naYin.slice(-1), b = o.comparisons.find(
      (L) => L.person1Pillar === "day" && L.person2Pillar === "day"
    ), B = b != null && b.relations.length ? b.relations.map((L) => L.name).join("、") : "无直接刑冲合害", A = o.spousePalaceDeep, T = A.isTianDeHe ? "（天地德合）" : A.isTianKeDiChong ? "（天克地冲）" : "";
    return [
      `年命纳音合参：${s.person1}年柱${c.ganZhi}（${c.naYin}）与${s.person2}年柱${t.ganZhi}（${t.naYin}），纳音五行（${h}与${P}）供传统年命参考。`,
      `夫妻宫（日支）专论${T}：${s.person1}日支${v.zhi}（本气${(q = (M = v.hiddenStems[0]) == null ? void 0 : M.tenGod) != null ? q : ""}，自坐${v.selfLifeStage}）与${s.person2}日支${g.zhi}（本气${(F = (K = g.hiddenStems[0]) == null ? void 0 : K.tenGod) != null ? F : ""}，自坐${g.selfLifeStage}），两盘日柱关系为：${B}；${A.judgment}`
    ].join(`
`);
  })(), C = o.comparisons.filter((c) => c.relations.length).map((c) => `${s.person1}${O[c.person1Pillar]}${c.person1GanZhi}与${s.person2}${O[c.person2Pillar]}${c.person2GanZhi}：${c.relations.map((t) => t.name).join("、")}`), y = o.combinations.map((c) => `${c.members.map((t) => t.branch).join("")}${c.name}${c.element}；${c.members.map((t) => `${t.branch}来自${t.sources.map((v) => `${s[v.person]}${O[v.pillar]}`).join("、")}`).join("；")}`), Z = ["person1", "person2"].map((c) => {
    const t = c === "person1" ? "person2" : "person1", v = o.tenGodMappings.filter((g) => g.observer === c).map((g) => `${O[g.pillar]}（干${g.stem}${g.stemTenGod}/支${g.branch}${g.branchMainTenGod}）`);
    return `${s[c]}观察${s[t]}：${v.join("、")}`;
  }), H = [...new Set((R = n == null ? void 0 : n.schools) != null ? R : [])].map((c) => `${Q[c].label}：${Q[c].task}`), S = re[e.input.relationship], j = Re("bazi-synastry", e, l), W = e.candidateComparison, $ = o.fortuneComparison, E = $ ? [
    "【双方岁运合参】",
    `参考时刻：${$.referenceTime}；流年：${$.sharedYear}，流月：${$.sharedMonth}。`,
    `${s.person1}：当前${$.person1.dayun ? `大运${$.person1.dayun.ganZhi}（天干${$.person1.dayun.stemElement}属${$.person1.dayun.stemTendency}）` : "童限"}；流年天干${$.person1.yearTendency.stemElement}属${$.person1.yearTendency.stemTendency}。`,
    `${s.person2}：当前${$.person2.dayun ? `大运${$.person2.dayun.ganZhi}（天干${$.person2.dayun.stemElement}属${$.person2.dayun.stemTendency}）` : "童限"}；流年天干${$.person2.yearTendency.stemElement}属${$.person2.yearTendency.stemTendency}。`,
    `双方大运跨柱关系：${$.crossDayunRelations.map((c) => c.name).join("、") || "无直接合冲刑害"}。`
  ].join(`
`) : "", x = o.annualSync, w = x ? [
    `【双方多年流年同步（${x.startYear}–${x.endYear}）】`,
    ...x.years.map(
      (c) => `${c.year} ${c.yearGanZhi}年（${c.syncAssessment}）：${s.person1}[大运${c.person1.dayun}，流年${c.person1.yearTendency}${c.person1.spousePalaceRelations.length ? `，日支${c.person1.spousePalaceRelations.join("、")}` : ""}]；${s.person2}[大运${c.person2.dayun}，流年${c.person2.yearTendency}${c.person2.spousePalaceRelations.length ? `，日支${c.person2.spousePalaceRelations.join("、")}` : ""}]${c.crossDayunRelations.length ? `；大运关系：${c.crossDayunRelations.join("、")}` : ""}。`
    ),
    x.limitation
  ].join(`
`) : "";
  return { text: [
    `【八字双盘合盘】
${p("person1")}
${p("person2")}`,
    j.length ? `【局势要点】
${j.join(`
`)}` : "",
    `【双方取用条件候选】
${s.person1}：${pe(r.person1.usefulStrategy)}
${s.person2}：${pe(r.person2.usefulStrategy)}`,
    `【双方条件候选与对方盘面】
${s.person1}的条件候选在${s.person2}盘中：${ve(o.directionCoverage.person1FromPerson2)}
${s.person2}的条件候选在${s.person1}盘中：${ve(o.directionCoverage.person2FromPerson1)}`,
    `【双方用神裁定与跨盘覆盖】
互补等级：${o.usefulGodComplementarity.level}（${o.usefulGodComplementarity.judgment.replace(/第一人/g, s.person1).replace(/第二人/g, s.person2)}）
${s.person1}用神在${s.person2}盘中：${Pe(o.finalUsefulGodCoverage.person1FromPerson2)}
${s.person2}用神在${s.person1}盘中：${Pe(o.finalUsefulGodCoverage.person2FromPerson1)}`,
    `【双盘喜忌互补与干支制衡关系】
${Ue(o.synastryBalance, s)}`,
    `【双方格局透干条件】
${s.person1}：${de(r.person1.patternEvidence)}
${s.person2}：${de(r.person2.patternEvidence)}`,
    `【双方日主】
${s.person1}日主${u.person1Stem}${u.person1Element}对${s.person2}日主${u.person2Stem}${u.person2Element}：${u.person1ToPerson2}；反向：${u.person2ToPerson1}。对方日干相对各自日主分别为${u.person2AsPerson1TenGod}、${u.person1AsPerson2TenGod}。
${d}`,
    `【跨柱关系】
${C.join("；") || "未命中所列跨柱关系。"}`,
    `【跨盘三合三会】
${y.join(`
`) || "未见所列跨盘三合三会成员齐备。"}`,
    `【双向十神】
${Z.join(`
`)}`,
    E,
    w,
    W ? Ce(W, s, (n == null ? void 0 : n.detailMode) === "full") : "",
    `【双方本命神煞】
${s.person1}：${ue(r.person1.shensha, (n == null ? void 0 : n.detailMode) === "full")}
${s.person2}：${ue(r.person2.shensha, (n == null ? void 0 : n.detailMode) === "full")}
${(n == null ? void 0 : n.detailMode) === "full" ? `${r.person1.shensha.rule}
` : ""}${s.person1}：${r.person1.shensha.limitation}
${s.person2}：${r.person2.shensha.limitation}`,
    `【资料缺口】
旺衰、化气、曲直、从儿、普通格局成败及用神裁定采用所列条件模型；${$ ? "双方大运与流年已按参考时刻比较。" : "未提供参考时刻时未展开双方动态岁运对比。"}${r.person1.candidate || r.person2.candidate ? W ? "所选盘面的逐项关系仅适用于当前组合；全部候选比较见上。" : "当前仅分析所选候选组合，不代表其他时段组合。" : ""}${o.limitation}`,
    H.length ? `【解读口径】
${H.join(`
`)}` : "",
    i,
    `【${S.label}任务】
${S.focus}
${S.task} 区分双方盘面事实、传统取象和现实信息；对缺失资料标注待核。`,
    `【问题】
${l}`
  ].filter(Boolean).join(`

`) };
}
async function nn(e) {
  const l = await xe(e);
  return { data: l, summary: { title: "八字双人合盘", lines: l.compatibility && l.charts.person1 && l.charts.person2 ? [`第一人日柱：${l.charts.person1.pillars.day.ganZhi}`, `第二人日柱：${l.charts.person2.pillars.day.ganZhi}`] : [`双方出生候选共 ${l.candidateComparison.total} 组`, "尚未选定完整双盘。"] }, prompt: je(l, e.question, e.prompt) };
}
async function sn(e, l, n, r) {
  const o = await xe(l);
  if (!Ee(e, o)) throw new Error("八字双盘结果与双方出生资料不一致。");
  return je(o, n, r);
}
export {
  nn as baziSynastryIndependent,
  Oe as buildBaziSynastryBalance,
  sn as promptForSavedBaziSynastryIndependent
};
