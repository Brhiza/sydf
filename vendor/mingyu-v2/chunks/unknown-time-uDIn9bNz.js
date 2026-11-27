import { A as Fe, K as Oe, W as ze, e as We, c as Be } from "./calendar-B2sdi6Qs.js";
import { a as ke } from "./birth-time-B877_aEw.js";
import { c as Ce, g as pe, a as Ne, d as Pe } from "./civil-time-2-bieQ7Z.js";
import { c as De, b as Ze, g as He, h as qe, i as Ye, j as Ve, k as Ke, l as Xe, m as Je, n as Qe, r as en, o as nn, q as tn, t as xe } from "./pillars-C8OP5cue.js";
import { s as be, a as on } from "./situation-digest-B3lJx-Uw.js";
import { c as an, b as sn, d as rn, e as ln } from "./useful-strategy-Cm0WKeRO.js";
import { b as cn } from "./defaults-Cl9WzkM4.js";
const re = ["year", "month", "day", "hour"], ie = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, F = Fe, W = Oe, B = (e, r) => Object.keys(e).find((c) => e[c] === r) || "", _e = /* @__PURE__ */ new Set(["正印", "偏印"]), dn = /* @__PURE__ */ new Set(["食神", "伤官"]), Ee = [
  {
    id: "quzhi-follow-wood",
    label: "曲直格顺势泄秀规则",
    description: "曲直格以水木顺势、火泄木秀，金为制破；土财只按实际作用另论，不因出现便列为破格或固定忌神。",
    priority: 110,
    patterns: ["曲直格"],
    favorable: "resource_companion_output",
    unfavorable: "officer",
    trace: "曲直格取水木顺势、火泄秀；土财见火通关可用，无火克印则忌",
    primaryReason: "曲直顺势泄秀"
  },
  {
    id: "follow-special-strong",
    label: "专旺格顺势规则",
    description: "通用专旺格以印比顺势为确定取向；原局印轻时食伤可泄秀为喜，印重则食伤与印相碍不取，若已有印食具体冲克则按实际作用干限制。",
    priority: 100,
    patterns: ["专旺格"],
    favorable: "resource_companion",
    unfavorable: "wealth_officer",
    trace: "专旺格以印比顺势；原局印轻时食伤可泄秀，印重则不取食伤",
    primaryReason: "顺势"
  },
  {
    id: "follow-conger",
    label: "从儿格顺局规则",
    description: "《滴天髓阐微·顺局》从儿以食伤生财为喜，印星制食伤为首忌，官杀耗财逆局次忌；比劫在财旺时助生食伤可用，财轻时争财转忌。",
    priority: 105,
    patterns: ["从儿格"],
    favorable: "wealth_output",
    unfavorable: "resource_officer",
    trace: "从儿格取财星、食伤顺局，忌印星、官杀逆局；比劫财旺可用、财轻争财转忌",
    primaryReason: "从儿顺局"
  },
  {
    id: "follow-kill",
    label: "从杀格顺杀规则",
    description: "从杀格以官杀顺势为主，财星生杀为辅；食伤制杀、印比扶身逆势。",
    priority: 105,
    patterns: ["从杀格"],
    favorable: "officer_wealth",
    unfavorable: "output_resource_companion",
    trace: "从杀格取官杀顺势、财星生杀，忌食伤制杀与印比扶身",
    primaryReason: "从杀顺势"
  },
  {
    id: "follow-wealth",
    label: "从财格顺财规则",
    description: "从财格以财星为主，食伤生财为辅；印比扶身逆势。",
    priority: 105,
    patterns: ["从财格"],
    favorable: "wealth_output",
    unfavorable: "resource_companion",
    trace: "从财格取财星顺势、食伤生财，忌印比扶身",
    primaryReason: "从财顺势"
  },
  {
    id: "follow-special-weak",
    label: "从格从势规则",
    description: "混杂从势格保留食伤、财星与官杀多种异党取向，具体作用仍按原局核验。",
    priority: 100,
    patterns: ["从格", "从势格"],
    favorable: "output_wealth_officer",
    unfavorable: "resource_companion",
    trace: "从格从势取用",
    primaryReason: "从势"
  },
  {
    id: "balance-strong",
    label: "身强扶抑规则",
    description: "普通身强命局以泄耗克为先，抑其太过。",
    priority: 50,
    strengths: ["身强", "偏强", "极强"],
    favorable: "output_wealth_officer",
    unfavorable: "resource_companion",
    trace: "身强取泄耗克",
    primaryReason: "扶抑"
  },
  {
    id: "balance-weak",
    label: "身弱扶抑规则",
    description: "普通身弱命局以印比扶助为先，培元固本。",
    priority: 50,
    strengths: ["身弱", "偏弱", "极弱"],
    favorable: "resource_companion",
    unfavorable: "output_wealth_officer",
    trace: "身弱取印比",
    primaryReason: "扶抑"
  },
  {
    id: "balance-neutral",
    label: "中和动态取用规则",
    description: "中和命局不机械套用整五行扶抑；结合月令寒暖调候、原局生扶/克泄微偏及病药流通给出明确一级主选方向，并随岁运偏枯动态切换。",
    priority: 50,
    strengths: ["中和"],
    favorable: "none",
    unfavorable: "none",
    trace: "中和命局先观寒暖调候、次看原局微偏与病药流通定一级主选方向，岁运偏枯再转扶抑",
    primaryReason: "中和流通调候"
  }
], Te = {
  id: "transformed-element-following",
  label: "化神顺势取用",
  description: "《子平真诠》从化取用以所化之物及生化神者为基础，化神偏旺时以食伤财星疏泄分势；《滴天髓》化土阴寒先取火温养。"
}, Ue = {
  id: "earth-month-release-output",
  label: "土月疏泄病药规则",
  description: "辰戌丑未月土日主身强而土重壅滞时，优先取食伤以疏泄。"
}, Me = [
  {
    id: "strength-strong-stagnation",
    label: "身强壅滞病药提示",
    description: "身强多壅，宜疏泄流通。",
    strengths: ["身强", "偏强", "极强"],
    hint: "病在壅滞，宜疏泄流通"
  },
  {
    id: "strength-weak-deficiency",
    label: "身弱不足病药提示",
    description: "身弱多虚，宜扶助培元。",
    strengths: ["身弱", "偏弱", "极弱"],
    hint: "病在不足，宜扶助培元"
  }
], mn = Object.fromEntries(
  [...Ee, Te, Ue, ...Me].map((e) => [
    e.id,
    { id: e.id, label: e.label, description: e.description }
  ])
);
function un(e) {
  const r = e, c = F[e], i = W[e], s = B(W, e), a = B(F, e);
  return {
    none: [],
    resource_companion_output: [a, r, c].filter(Boolean),
    wealth_officer: [i, s].filter(Boolean),
    officer_wealth: [s, i].filter(Boolean),
    output_wealth_officer: [c, i, s].filter(Boolean),
    output_resource_companion: [c, a, r].filter(Boolean),
    resource_companion: [a, r].filter(Boolean),
    wealth_output: [i, c].filter(Boolean),
    resource_officer: [a, s].filter(Boolean),
    officer: [s].filter(Boolean)
  };
}
function $e(e, r) {
  return r === e ? "比劫" : r === F[e] ? "食伤" : r === W[e] ? "财星" : r === B(W, e) ? "官杀" : r === B(F, e) ? "印星" : "待定";
}
function fn(e) {
  return {
    [e]: ["比肩", "劫财"],
    [F[e]]: ["食神", "伤官"],
    [W[e]]: ["正财", "偏财"],
    [B(W, e)]: ["正官", "七杀"],
    [B(F, e)]: ["正印", "偏印"]
  };
}
function pn(e, r) {
  const c = new Map(
    r.map((i) => [i.id, { id: i.id, label: i.label, description: i.hint }])
  );
  return e.map((i) => {
    var s;
    return (s = mn[i]) != null ? s : c.get(i);
  }).filter((i) => !!i).map((i) => ({ ...i }));
}
function vn(e, r, c, i) {
  var h, $, x;
  if (r.source === "普通月令取格候选" || r.pattern !== "专旺格") return e;
  const s = F[i], a = c.paths.filter(
    (f) => f.status === "满足" && f.pairs.length > 0 && f.pairs.every(
      (p) => _e.has(p.source.tenGod) && dn.has(p.target.tenGod)
    )
  ), d = [
    ...new Set(a.flatMap((f) => f.pairs.map((p) => p.target.stem)))
  ], o = ((h = e.conditionalFavorableStems) != null ? h : []).filter(
    (f) => !d.includes(f)
  ), w = [
    .../* @__PURE__ */ new Set([...($ = e.conditionalUnfavorableStems) != null ? $ : [], ...d])
  ], t = [
    .../* @__PURE__ */ new Set([...(x = e.conditionalFavorableWuxing) != null ? x : [], s])
  ], u = a.map(
    (f) => `${f.label}[${[...new Set(f.pairs.map((p) => p.source.stem))].join("、")} -> ${[...new Set(f.pairs.map((p) => p.target.stem))].join("、")}]`
  ).join("；"), y = e.decisionEvidence.appliedLayers.includes("专旺食伤条件") ? e.decisionEvidence.appliedLayers : [...e.decisionEvidence.appliedLayers, "专旺食伤条件"];
  return {
    ...e,
    conditionalFavorableStems: o,
    conditionalUnfavorableStems: w,
    conditionalFavorableWuxing: t,
    trace: [
      ...e.trace,
      `食伤条件:${s}仅在原局印轻且食伤泄秀作用成立时纳入喜用`,
      ...u ? [`印食作用限制:${u}，只限制已证作用对象干，不扩大为${s}忌`] : []
    ],
    decisionEvidence: {
      ...e.decisionEvidence,
      conditionalFavorableStems: o,
      conditionalUnfavorableStems: w,
      conditionalFavorableWuxing: t,
      appliedLayers: y,
      conflicts: u ? [...e.decisionEvidence.conflicts, `印食具体作用:${u}`] : e.decisionEvidence.conflicts
    }
  };
}
function hn(e, r, c, i, s) {
  var p;
  if (i || !["身弱", "偏弱", "极弱"].includes(c)) return e;
  const a = B(F, s), d = W[s];
  if (!a || !e.favorableWuxing.includes(a) || !e.favorableWuxing.includes(s))
    return e;
  const o = (p = r.month.hiddenStems[0]) == null ? void 0 : p.stem;
  if (!o || be(o) !== d) return e;
  const w = (m) => an(r, m).filter((C) => C.actionable && C.kind !== "弱藏"), t = w(a).filter((m) => ["本气", "生禄"].includes(m.kind)), u = w(s), y = re.filter((m) => r[m].stemElement === a).map((m) => ({
    pillar: m,
    stem: r[m].gan
  }));
  if (!y.length || t.length || !y.every(({ pillar: m }) => {
    var n;
    const C = (n = r[m].hiddenStems[0]) == null ? void 0 : n.stem;
    return C && be(C) === d;
  }))
    return e;
  const h = re.filter(
    (m) => m !== "day" && r[m].stemElement === s && u.length > 0
  ).map((m) => r[m].gan);
  if (!h.length) return e;
  const $ = [s, ...e.favorableWuxing.filter((m) => m !== s)], x = [
    ...new Set(u.map((m) => m.kind === "正库" || m.kind === "余气" ? `${m.kind}轻根` : m.kind))
  ].join("、"), f = `月令本气为财，${y.map((m) => m.stem).join("、")}印坐财受制且缺少可用结构根；${h.join("、")}比劫透而有根（${x}），先以${s}扶身制财护印，再取${a}生身，印比配合`;
  return {
    ...e,
    favorableWuxing: $,
    primaryReason: "扶抑护印",
    trace: [...e.trace, `取用调整:${f}`],
    decisionEvidence: {
      ...e.decisionEvidence,
      balanceAdjustment: { reason: f, favorableOrder: $ },
      appliedLayers: [...e.decisionEvidence.appliedLayers, "扶抑护印"]
    }
  };
}
function gn(e, r, c) {
  var t, u, y;
  if (r || ((t = c.decision) == null ? void 0 : t.status) !== "破格") return e;
  const i = c.decision.breakers.filter(
    (h) => h.repairStatus === "不满足" && h.stems.length > 0
  );
  if (!i.length) return e;
  const s = [...new Set(i.flatMap((h) => h.stems.map(($) => $.stem)))], a = ((u = e.conditionalFavorableStems) != null ? u : []).filter(
    (h) => !s.includes(h)
  ), d = [
    .../* @__PURE__ */ new Set([...(y = e.conditionalUnfavorableStems) != null ? y : [], ...s])
  ], o = e.decisionEvidence.appliedLayers.includes("格局成败") ? e.decisionEvidence.appliedLayers : [...e.decisionEvidence.appliedLayers, "格局成败"], w = i.map((h) => `${h.label}:${h.stems.map(($) => `${$.stem}${$.tenGod}`).join("、")}`).join("；");
  return {
    ...e,
    conditionalFavorableStems: a,
    conditionalUnfavorableStems: d,
    trace: [...e.trace, `格局破格限制:${w}，救应明确不成立`],
    decisionEvidence: {
      ...e.decisionEvidence,
      conditionalFavorableStems: a,
      conditionalUnfavorableStems: d,
      patternBreakerRestrictions: i.map((h) => ({
        label: h.label,
        repairStatus: h.repairStatus,
        stems: h.stems
      })),
      appliedLayers: o
    }
  };
}
function yn(e, r, c) {
  const i = [], s = (o, w) => {
    const t = o !== "" && r.includes(o), u = o !== "" && c.includes(o);
    return t && u ? "喜忌冲突" : t ? w === "透出" ? "喜用五行透出" : "喜用五行藏支" : u ? w === "透出" ? "忌神五行透出" : "忌神五行藏支" : "中性";
  };
  for (const o of re) {
    const w = e[o];
    i.push({
      pillar: o,
      stem: w.gan,
      tenGod: w.tenGod,
      status: s(w.stemElement, "透出"),
      evidence: `${w.gan}透于${o}`
    });
    for (const t of w.hiddenStems)
      i.push({
        pillar: o,
        branch: w.zhi,
        stem: t.stem,
        tenGod: t.tenGod,
        status: s(be(t.stem), "藏支"),
        evidence: `${t.stem}藏于${w.zhi}`
      });
  }
  const a = i.filter((o) => o.status.startsWith("喜用")).length, d = i.filter((o) => o.status.startsWith("忌神")).length;
  return { items: i, favorableCount: a, unfavorableCount: d, summary: "用神落点分析" };
}
const bn = /* @__PURE__ */ new Set(["正财", "偏财"]), $n = /* @__PURE__ */ new Set(["比肩", "劫财"]);
function Sn(e, r, c, i) {
  if (i) return [];
  const s = ["身弱", "偏弱", "极弱"].includes(c), a = B(F, r), d = F[r], o = W[r], w = B(W, r), t = re.filter((R) => R !== "day").map((R) => ({
    pillar: R,
    label: `${ie[R].slice(0, 1)}干${e[R].gan}(${e[R].tenGod})`,
    tenGod: e[R].tenGod
  })), u = re.map((R) => {
    var S, j;
    const v = e[R].hiddenStems[0];
    return {
      pillar: R,
      label: `${ie[R].slice(0, 1)}支${e[R].zhi}(${(S = v == null ? void 0 : v.tenGod) != null ? S : ""})`,
      tenGod: (j = v == null ? void 0 : v.tenGod) != null ? j : ""
    };
  }), y = [...t, ...u], h = (R) => ({
    visible: t.filter((v) => R.has(v.tenGod)),
    all: y.filter((v) => R.has(v.tenGod))
  }), $ = [], x = h(bn), f = h(_e);
  if (x.all.length > 0 && f.all.length > 0 && (x.visible.length > 0 || f.visible.length > 0)) {
    const R = x.visible.length > 0 && f.visible.length > 0, v = [...x.all.slice(0, 2), ...f.all.slice(0, 2)].map((S) => S.label);
    $.push({
      conflictType: "财印相战",
      severity: R ? "显性明透" : "干支暗战",
      involved: v,
      primaryRemedy: s ? `身弱财破印，优先取比劫（${r}）制财护印，稳住印星生身之源` : `优先取官杀（${w}）通关（财生官、官生印），化财印相克为连续相生`,
      alternativeRemedy: s ? `次选官杀（${w}）引财生印，但须防官杀泄财反克弱身，需配印星有根` : `若官杀无力或忌官杀，可察食伤（${d}）泄身生财，但须避印重夺食`
    });
  }
  const p = h(/* @__PURE__ */ new Set(["正官"])), m = h(/* @__PURE__ */ new Set(["七杀"]));
  if (p.all.length > 0 && m.all.length > 0 && (p.visible.length > 0 || m.visible.length > 0)) {
    const R = p.visible.length > 0 && m.visible.length > 0, v = [...p.all.slice(0, 2), ...m.all.slice(0, 2)].map((S) => S.label);
    $.push({
      conflictType: "官杀混杂",
      severity: R ? "显性明透" : "干支暗战",
      involved: v,
      primaryRemedy: s ? `身弱遇官杀混杂，宜取印星（${a}）化杀生身，以印通关化浊为清` : `优先取食伤（${d}）制杀留官或合杀留官，去浊留清`,
      alternativeRemedy: s ? `次选合杀留官或轻用比劫（${r}）抗杀，慎用重食伤再泄弱身` : `若原局带印，亦可用印星（${a}）化杀护身，忌财星再党杀攻身`
    });
  }
  const C = h(/* @__PURE__ */ new Set(["伤官"]));
  if (C.all.length > 0 && p.all.length > 0 && (C.visible.length > 0 || p.visible.length > 0)) {
    const R = C.visible.length > 0 && p.visible.length > 0, v = [...C.all.slice(0, 2), ...p.all.slice(0, 2)].map((S) => S.label);
    $.push({
      conflictType: "伤官见官",
      severity: R ? "显性明透" : "干支暗战",
      involved: v,
      primaryRemedy: `优先取印星（${a}）制伤护官（伤官佩印），护住官星清气`,
      alternativeRemedy: `次选财星（${o}）通关（伤官生财、财生正官），化相克为相生`
    });
  }
  const n = h(/* @__PURE__ */ new Set(["偏印"])), U = h(/* @__PURE__ */ new Set(["食神"]));
  if (n.all.length > 0 && U.all.length > 0 && (n.visible.length > 0 || U.visible.length > 0)) {
    const R = n.visible.length > 0 && U.visible.length > 0, v = [...n.all.slice(0, 2), ...U.all.slice(0, 2)].map((S) => S.label);
    $.push({
      conflictType: "枭神夺食",
      severity: R ? "显性明透" : "干支暗战",
      involved: v,
      primaryRemedy: `优先取财星（${o}，尤以偏财为佳）制枭护食，解倒食之病`,
      alternativeRemedy: `次选比劫（${r}）泄枭生食，缓冲偏印直克食神之势`
    });
  }
  const T = h($n);
  if (x.all.length > 0 && (T.all.length >= 2 || T.visible.length > 0 && x.visible.length > 0)) {
    const R = T.visible.length > 0 && x.visible.length > 0, v = [...T.all.slice(0, 2), ...x.all.slice(0, 2)].map((S) => S.label);
    $.push({
      conflictType: "比劫夺财",
      severity: R ? "显性明透" : "干支暗战",
      involved: v,
      primaryRemedy: s ? `身弱比劫原为助身，若财多身弱可借比劫（${r}）分担财势，待身健再取食伤生财` : `身强比劫争财，优先取食伤（${d}）通关（比劫生食伤、食伤生财）`,
      alternativeRemedy: s ? "忌再增重财破印，宜以印比护身后再议求财" : `次选官杀（${w}）制劫护财，约束比劫不夺财星`
    });
  }
  return $;
}
function Ie(e, r, c, i) {
  var Q;
  const { pillars: s, strength: a, patternOverview: d, patternEvidence: o, climate: w, climateDecision: t } = e, u = [], y = r.decisionEvidence.base.favorable, h = r.decisionEvidence.base.unfavorable, $ = [
    .../* @__PURE__ */ new Set([
      ...t.referenceOrder,
      ...w.candidates.filter((E) => E.status === "满足" || E.mode === "reference").flatMap((E) => [...E.favorableOrder, E.usefulElement]).filter(Boolean)
    ])
  ], x = ["亥", "子", "丑", "巳", "午", "未"].includes(s.month.zhi);
  let f;
  if (i)
    f = {
      status: "特殊格从势优先",
      summary: `${d.pattern}以顺从旺势为先，不按常规扶抑倒置喜忌`,
      priorityAdvice: $.length ? `若兼见寒暖需求（${$.join("、")}），须在不逆破${d.pattern}气势的前提下顺势配合` : `以维护${d.pattern}纯粹气势为第一要义`
    };
  else if (!$.length)
    f = {
      status: "调候未触发",
      summary: `月令${s.month.zhi}（${a.month.season}）未触发显性调候条目，以扶抑与格局成败为主线`,
      priorityAdvice: "优先围绕日主扶抑与月令格局相神取用，兼看原局病药通关"
    };
  else {
    const E = $[0], _ = h.includes(E) || $.some((O) => h.includes(O)), L = y.includes(E);
    _ ? (u.push("调候与扶抑冲突"), f = {
      status: "冲突",
      summary: `调候需${$.join("、")}，与${a.status}扶抑基线忌神（${h.join("、")}）存在张力`,
      priorityAdvice: x ? `冬夏急候先顾调候（以${E}调和寒暖燥湿），但须配扶抑喜用（${y.slice(0, 2).join("、") || "印比/泄耗"}）护身或通关，切忌单用${E}而伤日主` : `非冬夏极候时以扶抑与格局为本（喜${y.slice(0, 2).join("、") || "流通护格"}），调候${E}作辅助润色`
    }) : L ? f = {
      status: "一致",
      summary: `调候主需（${$.join("、")}）与${a.status}扶抑喜用方向一致`,
      priorityAdvice: `调候与扶抑同向共振，优先取${E}可一举兼顾寒暖与强弱`
    } : a.status === "中和" ? f = {
      status: "一致",
      summary: `中和命局不预设扶抑偏枯，以调候（${$.join("、")}）作为优先抓手`,
      priorityAdvice: `先取${E}调和气候，再随岁运偏枯动态微调扶抑`
    } : f = {
      status: "一致",
      summary: `调候参考（${$.join("、")}）未与扶抑基线直接冲突`,
      priorityAdvice: `以扶抑喜用（${y.slice(0, 2).join("、") || "流通护格"}）为主，遇${E}岁运可兼顾气候平衡`
    };
  }
  let p;
  if (!i && a.status === "中和") {
    u.push("中和动态取用");
    const E = a.support.filter((K) => K.actionable).length + a.roots.filter((K) => K.actionable).length, _ = a.constraint.filter((K) => K.actionable).length, L = E > _ ? "微偏生扶侧（印比略多）" : _ > E ? "微偏克泄耗侧（财官食伤略多）" : "生扶与克泄耗大致均衡", O = B(F, c), D = F[c];
    p = {
      tendencyNote: `原局中和而${L}，不宜机械套用整五行喜忌；应先护持「${d.pattern}」清气${$.length ? `及调候${$[0]}` : ""}`,
      dynamicTrigger: `岁运见印比（${O}、${c}）骤增转强时，顺取食伤财官泄耗；岁运见财官食伤骤增转弱时，转取印比（${O}、${c}）护身；平运宜用${D}或相神疏通流通`
    };
  }
  let m;
  const C = /* @__PURE__ */ new Set(["比肩", "劫财", "正印", "偏印"]), n = a.status === "极强" || ["曲直格", "专旺格", "炎上格", "稼穑格", "从革格", "润下格"].includes(d.pattern), U = /* @__PURE__ */ new Set(["比肩", "劫财", "正印", "偏印", "食神", "伤官"]), T = re.flatMap((E) => {
    const _ = s[E], L = [];
    if (E !== "day") {
      const D = n ? U.has(_.tenGod) : C.has(_.tenGod);
      (n && !D || !n && D) && L.push(`${ie[E].slice(0, 1)}干${_.gan}${_.tenGod}`);
    }
    const O = _.hiddenStems[0];
    if (O) {
      const D = n ? U.has(O.tenGod) : C.has(O.tenGod);
      (n && !D || !n && D) && L.push(`${ie[E].slice(0, 1)}支${_.zhi}${O.tenGod}`);
    }
    return L;
  }), R = re.flatMap(
    (E) => s[E].hiddenStems.slice(1).flatMap((_) => {
      const L = n ? U.has(_.tenGod) : C.has(_.tenGod);
      return n && !L || !n && L ? [`${ie[E].slice(0, 1)}支藏${_.stem}${_.tenGod}`] : [];
    })
  );
  if (i && d.source !== "五合化气条件模型")
    if (T.length === 0 && R.length === 0)
      m = {
        kind: "真从纯格",
        summary: `${d.pattern}气势纯粹，四柱无反向杂气牵制`,
        fortuneSwitchRule: "岁运宜一味顺势（喜用不逆），最忌突逢逆势旺运破局"
      };
    else {
      u.push("真假从格边缘");
      const E = [...T, ...R].slice(0, 3).join("、");
      m = {
        kind: "假从/从格边缘",
        summary: `虽取「${d.pattern}」，但原局犹存反向气机（${E}），属假从边缘`,
        fortuneSwitchRule: "行顺势岁运可去杂成真；若行逆势岁运引动原局暗藏杂气，易由从转扶抑，切忌死板一味按真从断"
      };
    }
  else !i && (a.status === "极强" || a.status === "极弱" || a.status === "身弱" && !a.strongRoot && a.roots.filter((E) => E.actionable).length === 0 && a.support.filter((E) => E.actionable).length <= 1) && (u.push("真假从格边缘"), m = {
    kind: "扶抑近从边界",
    summary: `旺衰已至「${a.status}」且接近从格边界，因原局仍存微根/反向牵制故暂按扶抑论`,
    fortuneSwitchRule: "若岁运冲拔微根或合去唯一印比，易滑向假从势；若岁运得强根生扶，则仍按普通扶抑起运，须随岁运动态辨真假"
  });
  const v = Sn(s, c, a.status, i);
  for (const E of v)
    u.includes(E.conflictType) || u.push(E.conflictType);
  const S = !i && ((Q = o.decision) == null ? void 0 : Q.status) === "破格";
  S && u.push("格局破格待救");
  const j = [];
  return f.status === "冲突" ? j.push(`调候与扶抑有张力：${f.priorityAdvice}`) : f.status === "一致" && j.push(f.summary), p && j.push(p.tendencyNote), m && m.kind !== "真从纯格" && j.push(`${m.kind}：${m.summary}`), v.length > 0 && j.push(
    `原局见${v.map((E) => `${E.conflictType}(${E.severity})`).join("、")}，病药宜${v[0].primaryRemedy}`
  ), S && j.push("普通格局现破格迹象，须先救应格神再议常规扶抑"), j.length || j.push(`${f.summary}；${f.priorityAdvice}`), {
    scenarioTags: u,
    climateVsBalance: f,
    ...p ? { neutralGuidance: p } : {},
    ...m ? { followEdgeAssessment: m } : {},
    mediationPaths: v,
    synthesis: j.join("；")
  };
}
function Ge(e, r, c, i, s) {
  var R;
  const a = fn(c), d = new Set(
    ((R = e.decisionEvidence.patternBreakerRestrictions) != null ? R : []).flatMap((v) => v.stems.map((S) => S.tenGod))
  ), o = (v) => v.filter((S) => !d.has(S)), w = e.favorableWuxing[0] || "", t = e.favorableWuxing.slice(1), u = e.unfavorableWuxing[0] || "", y = e.unfavorableWuxing.slice(1), $ = (/* @__PURE__ */ new Set([...e.favorableWuxing, ...e.unfavorableWuxing])).size === ze.length ? "已判定" : "部分判定", x = o(e.favorableWuxing.flatMap((v) => a[v] || [])), f = [
    .../* @__PURE__ */ new Set([
      ...e.unfavorableWuxing.flatMap((v) => a[v] || []),
      ...d
    ])
  ], p = w ? o(a[w] || []) : [], m = o(
    t.flatMap((v) => a[v] || [])
  ), C = u ? a[u] || [] : [], n = [
    .../* @__PURE__ */ new Set([
      ...y.flatMap((v) => a[v] || []),
      ...[...d].filter((v) => !C.includes(v))
    ])
  ], U = w ? p.length === 1 ? p[0] : (p.length > 1, $e(c, w)) : "流通护格", T = u ? $e(c, u) : "过偏破衡";
  return {
    favorable: x,
    unfavorable: f,
    primaryFavorable: p,
    secondaryFavorable: m,
    primaryUnfavorable: C,
    secondaryUnfavorable: n,
    useful: U,
    avoid: T,
    favorableWuxing: e.favorableWuxing,
    unfavorableWuxing: e.unfavorableWuxing,
    primaryFavorableWuxing: w,
    secondaryFavorableWuxing: t,
    primaryUnfavorableWuxing: u,
    secondaryUnfavorableWuxing: y,
    primaryUseful: U,
    primaryAvoid: T,
    incrementStatus: $,
    ...e.conditionalFavorableStems !== void 0 ? { conditionalFavorableStems: e.conditionalFavorableStems } : {},
    ...e.conditionalUnfavorableStems !== void 0 ? { conditionalUnfavorableStems: e.conditionalUnfavorableStems } : {},
    ...e.conditionalFavorableWuxing !== void 0 ? { conditionalFavorableWuxing: e.conditionalFavorableWuxing } : {},
    decisionEvidence: e.decisionEvidence,
    strategyTrace: e.trace,
    primaryReason: e.primaryReason,
    matchedRules: pn(e.matchedRuleIds, i),
    placement: yn(r, e.favorableWuxing, e.unfavorableWuxing),
    ...s ? { tradeoffAnalysis: s } : {}
  };
}
function wn(e, r, c, i, s) {
  var n, U;
  if (i || !["身强", "偏强", "极强"].includes(c)) return e;
  const a = B(W, s), d = W[s], o = ["year", "month", "hour"].map((T) => r[T].tenGod), w = o.filter((T) => T === "正印" || T === "偏印").length, t = o.filter((T) => T === "偏印").length, u = o.filter((T) => T === "食神").length, y = o.filter((T) => T === "正财" || T === "偏财").length, h = (U = (n = r.month.hiddenStems[0]) == null ? void 0 : n.tenGod) != null ? U : "", $ = h === "正印" || h === "偏印", x = w >= 2 && $, f = (t >= 2 || t >= 1 && h === "偏印") && u >= 1 && y === 0;
  if (!x && !f) return e;
  let p = e.favorableWuxing.filter((T) => T !== a);
  f && p.includes(d) && (p = [d, ...p.filter((T) => T !== d)]);
  const m = e.unfavorableWuxing.includes(a) ? e.unfavorableWuxing : [...e.unfavorableWuxing, a];
  if (p.length === 0) return e;
  const C = f ? `重枭夺食忌官杀生枭:优先取${d}制枭、移除${a}` : `印重成病忌官杀生印:移除${a}`;
  return {
    ...e,
    favorableWuxing: p,
    unfavorableWuxing: m,
    trace: [...e.trace, C],
    decisionEvidence: {
      ...e.decisionEvidence,
      appliedLayers: e.decisionEvidence.appliedLayers.includes("病药") ? e.decisionEvidence.appliedLayers : [...e.decisionEvidence.appliedLayers, "病药"]
    }
  };
}
function En(e) {
  var k, H, q, se, z, ae, X, ne, Y, ve, he, V, Re;
  const { pillars: r, strength: c, patternOverview: i, patternEvidence: s, transformation: a, climate: d, climateDecision: o, monthCommander: w } = e, t = r.day.stemElement, u = r.month.zhi, y = i.source !== "普通月令取格候选";
  if (i.source === "五合化气条件模型" && (a == null ? void 0 : a.status) === "成化") {
    const l = a.element, G = B(F, l), M = F[l], ge = W[l], J = B(W, l), de = l === "土" && ["亥", "子", "丑"].includes(u), me = de ? [G, l] : [l, G], ue = [J], fe = `按《子平真诠》从化口径，以化神${l}为取用主体，` + (de ? "化土生于冬月，先取火温土，再论土气承接。" : `以${l}同气与${G}生化神为顺势基础。`) + "原日主旺衰保留作本命事实，十神称谓仍按原日干对应。", N = [
      `日干与配干${a.adjacent ? "紧贴" : "隔位"}；月令本气${a.monthSupported ? "支持" : "不支持"}`,
      `${M}泄化神、${ge}为化神所克，须核对化神能否承受泄耗及岁运配合，再定是否可用。`,
      `克化神的${J}在顺势基线列忌；若化神过亢无泄，方按《滴天髓》权变取泄耗疏通，常规仍以护持化神纯粹为主。`
    ], le = {
      favorableWuxing: me,
      unfavorableWuxing: ue,
      trace: [fe, ...N],
      primaryReason: "化神顺势",
      matchedRuleIds: [Te.id],
      decisionEvidence: {
        base: { favorable: [...me], unfavorable: [...ue], ruleId: Te.id },
        climateCandidates: [],
        transformation: { element: l, basis: fe, conditions: N },
        appliedLayers: ["化神顺势"],
        conflicts: []
      }
    };
    return Ge(
      le,
      r,
      t,
      d.candidates,
      Ie(e, le, t, !0)
    );
  }
  const h = y ? Ee.find((l) => {
    var G;
    return (G = l.patterns) == null ? void 0 : G.includes(i.pattern);
  }) : Ee.find((l) => {
    var G;
    return (G = l.strengths) == null ? void 0 : G.includes(c.status);
  });
  if (!h)
    throw new Error(y ? `特殊格局缺少取用规则：${i.pattern}` : `旺衰状态缺少取用规则：${c.status}`);
  const $ = un(t);
  let x = $[h.favorable], f = $[h.unfavorable], p = h.primaryReason;
  const m = [];
  if (!y && c.status === "中和") {
    const l = t, G = B(F, t), M = F[t], ge = W[t], J = B(W, t), de = ["亥", "子", "丑"].includes(u), me = ["巳", "午", "未"].includes(u), ue = c.support.filter((P) => P.actionable).length + c.roots.filter((P) => P.actionable).length, fe = c.constraint.filter((P) => P.actionable).length, N = ue > fe ? "偏生扶" : fe > ue ? "偏克泄" : "均衡", le = o.referenceOrder[0];
    if (le) {
      const P = N === "偏克泄" ? G : M;
      x = [.../* @__PURE__ */ new Set([le, P])], f = [de ? "水" : me ? "火" : N === "偏克泄" ? J : l].filter((Ae) => !x.includes(Ae)), p = "中和调候", m.push(`中和命局微${N}，优先取调候${le}并辅以${P}流通`);
    } else if (de) {
      const P = N === "偏克泄" ? G : M;
      x = [.../* @__PURE__ */ new Set(["火", P])], f = ["水", N === "偏克泄" ? J : l].filter((ye) => !x.includes(ye)), p = "中和调候", m.push(`中和生于冬月（微${N}），先取火调候暖局，辅以${P}流通`);
    } else if (me) {
      const P = N === "偏克泄" ? G : M;
      x = [.../* @__PURE__ */ new Set(["水", P])], f = ["火", N === "偏克泄" ? J : l].filter((ye) => !x.includes(ye)), p = "中和调候", m.push(`中和生于夏月（微${N}），先取水调候润局，辅以${P}流通`);
    } else N === "偏生扶" ? (x = [M, ge], f = [l], p = "中和流通", m.push(`中和微偏生扶，主选${M}泄秀、${ge}疏导，忌${l}骤增破衡`)) : N === "偏克泄" ? (x = [G, l], f = [J], p = "中和流通", m.push(`中和微偏克泄，主选${G}护身、${l}固本，忌${J}重压破衡`)) : (x = [M, G], f = [J], p = "中和流通", m.push(`中和生扶克泄均衡，平运以${M}吐秀流通、${G}护格为主，忌${J}骤克破衡`));
  }
  const C = y ? [] : [`普通格局:${i.pattern}，喜忌先按${c.status}基线裁定，再综合调候、司权与格局救应`];
  let n = vn(
    {
      favorableWuxing: [...x],
      unfavorableWuxing: [...f],
      trace: [...C, h.trace, ...m],
      primaryReason: p,
      matchedRuleIds: [h.id],
      decisionEvidence: {
        base: { favorable: [...x], unfavorable: [...f], ruleId: h.id },
        climateCandidates: [],
        appliedLayers: [p],
        conflicts: []
      }
    },
    i,
    s,
    t
  );
  const U = new Set(o.conflicts), T = new Set(o.applied), R = d.candidates.map((l) => ({
    ruleId: l.id,
    mode: l.mode,
    status: U.has(l.id) ? "冲突" : l.status,
    requestedOrder: [...new Set([...l.favorableOrder, l.usefulElement].filter(Boolean))],
    missingInputs: l.missingInputs,
    adopted: T.has(l.id)
  })), v = d.candidates.filter((l) => T.has(l.id)), S = [...n.decisionEvidence.appliedLayers];
  let j = n.primaryReason;
  if (v.length) {
    const l = v.some((M) => M.mode === "conditional"), G = l ? "调候" : "调候参考";
    if (S.includes(G) || S.push(G), l) {
      const M = (q = (H = (k = v[0].effects) == null ? void 0 : k[0]) == null ? void 0 : H.role) != null ? q : "";
      M.includes("制化") || M.includes("裁") || M.includes("通关") ? j = "制化" : (M.includes("调候") || M.includes("暖") || M.includes("润") || M.includes("燥")) && (j = "调候");
    }
  }
  const Q = o.conflicts.length ? [`同权限调候候选冲突:${o.conflicts.join("、")}`] : [], E = [
    ...n.trace,
    ...o.referenceOrder.length ? [`调候参考:${o.referenceOrder.join(" -> ")}`] : [],
    ...Q
  ], _ = o.conditionalFavorableStems.length ? [.../* @__PURE__ */ new Set([...(se = n.conditionalFavorableStems) != null ? se : [], ...o.conditionalFavorableStems])].filter(
    (l) => {
      var G;
      return !((G = n.conditionalUnfavorableStems) != null ? G : []).includes(l);
    }
  ) : n.conditionalFavorableStems, L = o.conditionalUnfavorableStems.length ? [.../* @__PURE__ */ new Set([...(z = n.conditionalUnfavorableStems) != null ? z : [], ...o.conditionalUnfavorableStems])] : n.conditionalUnfavorableStems, O = o.conditionalFavorableElements.length ? [.../* @__PURE__ */ new Set([...(ae = n.conditionalFavorableWuxing) != null ? ae : [], ...o.conditionalFavorableElements])] : n.conditionalFavorableWuxing, D = d.candidates.find((l) => l.status === "满足"), K = T.size ? [...T] : D ? [D.id] : [];
  n = {
    ...n,
    favorableWuxing: o.applied.length ? [...o.favorable] : n.favorableWuxing,
    unfavorableWuxing: o.applied.length ? [...o.unfavorable] : n.unfavorableWuxing,
    primaryReason: j,
    trace: E,
    matchedRuleIds: [.../* @__PURE__ */ new Set([...n.matchedRuleIds, ...K])],
    conditionalFavorableStems: _,
    conditionalUnfavorableStems: L,
    conditionalFavorableWuxing: O,
    decisionEvidence: {
      ...n.decisionEvidence,
      climateCandidates: R,
      ...o.referenceOrder.length ? { climateReferenceOrder: [...o.referenceOrder] } : {},
      ...o.applied.length ? { climateAppliedRuleIds: [...o.applied] } : {},
      conditionalFavorableStems: _,
      conditionalUnfavorableStems: L,
      conditionalFavorableWuxing: O,
      appliedLayers: S,
      conflicts: [...n.decisionEvidence.conflicts, ...Q]
    }
  };
  const te = y ? "" : be(w.stem);
  if (te && n.favorableWuxing.includes(te)) {
    const l = n.decisionEvidence.appliedLayers.includes("司令") ? n.decisionEvidence.appliedLayers : [...n.decisionEvidence.appliedLayers, "司令"];
    n = {
      ...n,
      favorableWuxing: [te, ...n.favorableWuxing.filter((G) => G !== te)],
      trace: [...n.trace, `司令排序:${te}`],
      primaryReason: n.primaryReason === "调候" ? n.primaryReason : "司令",
      decisionEvidence: { ...n.decisionEvidence, appliedLayers: l }
    };
  }
  if (!y && t === "土" && ["辰", "戌", "丑", "未"].includes(u) && ["身强", "偏强", "极强"].includes(c.status)) {
    const l = F[t];
    if (n.favorableWuxing.includes(l)) {
      const G = n.decisionEvidence.appliedLayers.includes("病药") ? n.decisionEvidence.appliedLayers : [...n.decisionEvidence.appliedLayers, "病药"];
      n = {
        ...n,
        favorableWuxing: [l, ...n.favorableWuxing.filter((M) => M !== l)],
        trace: [...n.trace, `病药优先:${l}`],
        primaryReason: "病药",
        matchedRuleIds: [.../* @__PURE__ */ new Set([...n.matchedRuleIds, Ue.id])],
        decisionEvidence: { ...n.decisionEvidence, appliedLayers: G }
      };
    }
  }
  n = hn(n, r, c.status, y, t), n = wn(n, r, c.status, y, t), n = gn(n, y, s);
  const Z = y ? void 0 : d.candidates.find((l) => l.status === "满足"), ee = !y && !Z ? Me.find((l) => l.strengths.includes(c.status)) : void 0, ce = (ne = (X = Z == null ? void 0 : Z.hint) != null ? X : ee == null ? void 0 : ee.hint) != null ? ne : "", oe = (ve = (Y = Z == null ? void 0 : Z.id) != null ? Y : ee == null ? void 0 : ee.id) != null ? ve : "", g = new Set(
    ((he = n.decisionEvidence.patternBreakerRestrictions) != null ? he : []).flatMap((l) => l.stems.map((G) => G.stem))
  ), I = (Z ? [
    .../* @__PURE__ */ new Set([
      ...Z.recommendationStems,
      ...(Re = (V = Z.effects) == null ? void 0 : V.map((l) => l.stem)) != null ? Re : []
    ])
  ] : []).some((l) => g.has(l));
  I && oe ? n = { ...n, matchedRuleIds: n.matchedRuleIds.filter((l) => l !== oe) } : oe && !n.matchedRuleIds.includes(oe) && (n = { ...n, matchedRuleIds: [...n.matchedRuleIds, oe] });
  const A = Ie(e, n, t, y);
  return Ge(
    {
      ...n,
      trace: [
        ...n.trace,
        ...ce && !I ? [`病药提示:${ce}`] : [],
        `最终取用:${n.favorableWuxing.join(" -> ")}`
      ]
    },
    r,
    t,
    d.candidates,
    A
  );
}
function jn(e) {
  var o, w;
  const r = e.placement.items.filter((t) => t.status.startsWith("喜用") || t.status.startsWith("主用")).map((t) => {
    var u;
    return `${ie[t.pillar]}${(u = t.branch) != null ? u : ""}${t.stem}（${t.tenGod}）`;
  }), c = e.placement.items.filter((t) => t.status.startsWith("忌神")).map((t) => {
    var u;
    return `${ie[t.pillar]}${(u = t.branch) != null ? u : ""}${t.stem}（${t.tenGod}）`;
  }), i = e.placement.items.filter((t) => t.status === "喜忌冲突").map((t) => {
    var u;
    return `${ie[t.pillar]}${(u = t.branch) != null ? u : ""}${t.stem}（${t.tenGod}）`;
  }), s = [
    r.length ? `喜用［${r.join("、")}］` : "",
    c.length ? `忌神［${c.join("、")}］` : "",
    i.length ? `喜忌冲突［${i.join("、")}］` : ""
  ].filter(Boolean).join("；") || "未见明显喜忌落位", a = [
    (o = e.conditionalFavorableStems) != null && o.length ? `条件有利干${e.conditionalFavorableStems.join("、")}` : "",
    (w = e.conditionalUnfavorableStems) != null && w.length ? `条件不利干${e.conditionalUnfavorableStems.join("、")}` : ""
  ].filter(Boolean).join("；"), d = [];
  if (e.tradeoffAnalysis) {
    const t = e.tradeoffAnalysis;
    if (d.push(`权衡要点：${t.synthesis}。`), t.neutralGuidance && d.push(`中和动态取用：${t.neutralGuidance.dynamicTrigger}。`), t.followEdgeAssessment && t.followEdgeAssessment.kind !== "真从纯格" && d.push(`从格边界提示：${t.followEdgeAssessment.fortuneSwitchRule}。`), t.mediationPaths.length > 0) {
      const u = t.mediationPaths.map((y) => `${y.conflictType}[${y.severity}：${y.involved.join("、")}]→首选${y.primaryRemedy}（备选：${y.alternativeRemedy}）`).join("；");
      d.push(`病药通关路径：${u}。`);
    }
  }
  return [
    `主裁定：${e.primaryReason}（${e.incrementStatus}）；主用神：${e.useful}；主忌神：${e.avoid}。`,
    `喜用五行：${e.favorableWuxing.join("、") || "随运平衡"}（十神：${e.favorable.join("、") || "随运平衡"}）；忌神五行：${e.unfavorableWuxing.join("、") || "随运避偏"}（十神：${e.unfavorable.join("、") || "随运避偏"}）。${a ? `${a}。` : ""}`,
    `用神落位（喜用${e.placement.favorableCount}处、忌神${e.placement.unfavorableCount}处）：${s}。`,
    `裁定层级：${e.decisionEvidence.appliedLayers.join(" → ")}。`,
    ...d
  ].join(`
`);
}
const je = 36e5, Tn = 24 * je, Se = ["year", "month", "day", "hour"], we = (e) => `${e.year}-${String(e.month).padStart(2, "0")}-${String(e.day).padStart(2, "0")}`;
async function Le(e, r) {
  var D, K, te, Z, ee, ce, oe;
  if (!Number.isInteger(e.year) || e.year < 1900 || e.year > 2100) throw new Error("出生年份须在 1900 至 2100 之间。");
  if (e.shichenIndex !== void 0 && (!Number.isInteger(e.shichenIndex) || e.shichenIndex < 0 || e.shichenIndex > 12)) throw new Error("出生时辰索引须在 0 至 12 之间。");
  if (!["solar", "lunar"].includes((D = e.calendar) != null ? D : "solar")) throw new Error("出生历法须为公历或农历。");
  if (e.calendar !== "lunar" && e.leapMonth !== void 0) throw new Error("只有农历可指定闰月。");
  if (!["civil", "true-solar"].includes((K = e.timeStandard) != null ? K : "civil")) throw new Error("未知出生时间标准。");
  if (e.timeStandard === "true-solar" ? e.longitude === void 0 : e.longitude !== void 0) throw new Error("真太阳时必须提供经度；民用时间不接受经度。");
  if (e.longitude !== void 0 && (!Number.isFinite(e.longitude) || e.longitude < -180 || e.longitude > 180)) throw new Error("经度须在 -180 至 180 度之间。");
  if (e.timezone !== void 0 && (!Number.isFinite(e.timezone) || e.timezone < -12 || e.timezone > 14 || !Number.isInteger(e.timezone * 60))) throw new Error("时区须为 UTC-12 至 UTC+14 的整分钟偏移。");
  if (e.range && (e.shichenIndex !== void 0 || e.calendar === "lunar" || e.leapMonth !== void 0 || e.timeZoneId !== void 0 && e.timezone !== void 0)) throw new Error("出生范围不能同时指定农历、时辰或固定偏移与 IANA 时区。");
  if (e.range && (!Number.isSafeInteger(e.range.startTimestamp) || !Number.isSafeInteger(e.range.endTimestamp) || e.range.startTimestamp % 1e3 !== 0 || e.range.endTimestamp % 1e3 !== 0 || e.range.endTimestamp <= e.range.startTimestamp || e.range.endTimestamp - e.range.startTimestamp > 72e5)) throw new Error("出生范围须为整秒、起点在前且不超过两小时的半开区间。");
  let c = { year: e.year, month: e.month, day: e.day };
  if (e.calendar === "lunar") {
    if (!Number.isInteger(e.month) || e.month < 1 || e.month > 12) throw new Error("农历月份须在 1 至 12 之间。");
    c = ke(e.year, e.month, e.day, e.leapMonth);
  }
  const i = (te = e.timeZoneId) == null ? void 0 : te.trim();
  if (e.timeZoneId !== void 0 && !i) throw new Error("IANA 时区名不能为空。");
  const s = (Z = e.timezone) != null ? Z : 8, a = (g) => Pe({ ...g, ...i ? { timeZoneId: i } : { timezone: s } }).utcTimestamp, d = (ce = (ee = e.range) == null ? void 0 : ee.startTimestamp) != null ? ce : a(c);
  let o = (oe = e.range) == null ? void 0 : oe.endTimestamp;
  if (!e.range) {
    const g = Ne(c.year, c.month - 1, c.day);
    for (let b = 1; b <= 3; b++) {
      const I = new Date(g + b * Tn);
      try {
        o = a({ year: I.getUTCFullYear(), month: I.getUTCMonth() + 1, day: I.getUTCDate() });
        break;
      } catch (A) {
        if (!(A instanceof Error) || !A.message.includes("整日不存在")) throw A;
      }
    }
  }
  if (o === void 0 || o <= d || o - d > 49 * je) throw new Error("无法确定当地出生日期的完整时间范围。");
  const w = i ? Ce(i) : void 0, t = (g) => {
    if (!w) return s;
    const b = w(g);
    if (!Number.isInteger(b * 60) || b < -12 || b > 14) throw new Error("当前八字排盘仅支持整分钟 UTC 偏移。");
    return b;
  }, u = e.timeStandard === "true-solar" ? (await import("./true-solar-B98BZutj.js")).trueSolarTime : void 0;
  let y;
  const h = (g) => ((!y || g < y.startTimestamp || g >= y.endTimestamp) && (y = tn(g)), y);
  let $;
  const x = (g) => {
    if (!$ || g < $.start || g >= $.end) {
      const b = pe(new Date(g), 8), I = Be.fromYmdHms(b.year, b.month, b.day, b.hour, b.minute, b.second).getTerm();
      $ = { name: I.getName(), start: xe(I), end: xe(I.next(1)) };
    }
    return $.name;
  }, f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = we(c), C = e.shichenIndex === void 0 || e.shichenIndex === 0 ? 0 : 2 * e.shichenIndex - 1, n = e.shichenIndex === void 0 || e.shichenIndex === 12 ? 24 : e.shichenIndex === 0 ? 1 : C + 2, U = (g) => {
    const b = t(g), I = pe(new Date(g), b);
    if (e.range && (I.year < 1900 || I.year > 2100)) throw new Error("出生范围的当地年份须在 1900 至 2100 之间。");
    if (!e.range && (we(I) !== m || I.hour < C || I.hour >= n || i && e.timezone !== void 0 && b !== e.timezone)) return { key: "excluded", offset: b, local: I };
    const A = h(g), k = x(g), H = A.previousJie.timestamp;
    let q = f.get(H);
    if (!q) {
      const Y = We(new Date(g)).ganzhi;
      q = { year: Y.year, month: Y.month }, f.set(H, q);
    }
    const se = u ? u(new Date(g), e.longitude).effectiveTimestamp + (480 - b * 60) * 6e4 : g, z = pe(new Date(se), b), ae = `${z.year}:${z.month}:${z.day}:${z.hour}`;
    let X = p.get(ae);
    X || (X = De(z), p.set(ae, X));
    const ne = { ...X, ...q };
    return { key: `${b}:${Se.map((Y) => ne[Y]).join(":")}:${A.stem}:${k}`, offset: b, local: I, names: ne, monthCommander: A, currentJieqi: k };
  }, T = [];
  let R = 0, v = d, S = U(d);
  const j = (g) => {
    if (S.names && S.monthCommander) {
      const b = Ze(S.names), I = sn(b, S.monthCommander.stem), A = He(b, S.monthCommander.stem), k = qe(b, I), H = Ye(b), q = Ve(b, I, S.monthCommander.stem), se = Ke(b, I, S.monthCommander.stem, H, q), z = Xe(A, k, H, q, se), ae = rn(b, z, S.monthCommander.stem, I.status), X = Je(b, I, z, k), ne = Qe(b, I, z, S.currentJieqi), Y = en(ne.candidates, X), ve = ln(b, I, z, S.monthCommander.stem, Y), he = En({ pillars: b, strength: I, patternOverview: z, transformation: k, patternEvidence: ae, climate: ne, climateDecision: Y, monthCommander: S.monthCommander }), V = cn();
      T.push({ startTimestamp: v, endTimestamp: g, endExclusive: !0, timezone: S.offset, localStart: S.local, pillars: b, natalFacts: on(b, S.monthCommander.stem), shensha: nn(b, r, void 0, { yangRenMode: V.yangRenMode, kongWangMode: V.kongWangMode, shenshaBaseMode: V.shenshaBaseMode, xueTangMode: V.xueTangMode, tianYiMode: V.tianYiMode, tianGuanMode: V.tianGuanMode, hongYanMode: V.hongYanMode, tongZiMode: V.tongZiMode }), strength: I, ordinaryPattern: A, transformation: k, quzhi: H, conger: q, extreme: se, patternOverview: z, patternEvidence: ae, usefulBaseline: X, climate: ne, climateDecision: Y, usefulStrategy: ve, usefulGod: he, monthCommander: S.monthCommander });
    } else R += (g - v) / 1e3;
  };
  for (let g = Math.min(d + 6e4, o - 1e3); ; g = Math.min(g + 6e4, o - 1e3)) {
    let b = U(g);
    for (; b.key !== S.key; ) {
      let I = v / 1e3, A = g / 1e3;
      for (; A - I > 1; ) {
        const H = Math.floor((I + A) / 2);
        U(H * 1e3).key === S.key ? I = H : A = H;
      }
      const k = A * 1e3;
      j(k), v = k, S = U(k), b = U(g);
    }
    if (g === o - 1e3) break;
  }
  if (j(o), !T.length) throw new Error("指定当地日、时辰或时区偏移没有有效候选时刻。");
  const Q = Object.fromEntries(Se.map((g) => [g, [...new Set(T.map((b) => b.pillars[g].ganZhi))]])), E = Object.fromEntries(Se.map((g) => [g, Q[g].length === 1 ? Q[g][0] : null])), _ = [...new Set(T.map((g) => g.monthCommander.stem))], L = [...new Set(T.map((g) => g.strength.status))], O = [...new Set(T.map((g) => g.ordinaryPattern.candidate))];
  return {
    input: e,
    possibleStrengths: L,
    commonStrength: L.length === 1 ? L[0] : null,
    possibleOrdinaryPatterns: O,
    commonOrdinaryPattern: O.length === 1 ? O[0] : null,
    source: { solarDate: we(c), startTimestamp: d, endTimestamp: o, endExclusive: !0, ...e.shichenIndex !== void 0 ? { shichen: { index: e.shichenIndex, startHour: C, endHour: n, clock: "civil" } } : {}, ...i ? { timeZoneId: i } : { timezone: s }, ...i && e.timezone !== void 0 ? { requiredTimezone: e.timezone } : {}, excludedSeconds: R },
    common: E,
    possible: Q,
    possibleMonthCommanders: _,
    commonMonthCommander: _.length === 1 ? _[0] : null,
    segments: T,
    limitation: "只比较所列实际时段的四柱与基础事实；起运时刻及依赖具体出生秒的分析仍须明确候选时刻。"
  };
}
async function Rn(e, r) {
  if (!Number.isSafeInteger(e.startTimestamp) || !Number.isSafeInteger(e.endTimestamp) || e.startTimestamp % 1e3 !== 0 || e.endTimestamp % 1e3 !== 0 || e.endTimestamp <= e.startTimestamp || e.endTimestamp - e.startTimestamp > 72e5) throw new Error("出生范围须为整秒、起点在前且不超过两小时的半开区间。");
  if (e.timeZoneId !== void 0 && e.timezone !== void 0) throw new Error("出生范围只能选择固定偏移或 IANA 时区。");
  const c = e.timeZoneId ? Ce(e.timeZoneId) : () => {
    var d;
    return (d = e.timezone) != null ? d : 8;
  }, i = c(e.startTimestamp), s = pe(new Date(e.startTimestamp), i), a = pe(new Date(e.endTimestamp - 1e3), c(e.endTimestamp - 1e3));
  if (s.year < 1900 || s.year > 2100 || a.year < 1900 || a.year > 2100) throw new Error("出生范围当地年份须在 1900 至 2100 之间。");
  return Le({
    year: s.year,
    month: s.month,
    day: s.day,
    ...e.timeZoneId !== void 0 ? { timeZoneId: e.timeZoneId } : e.timezone !== void 0 ? { timezone: e.timezone } : {},
    ...e.timeStandard !== void 0 ? { timeStandard: e.timeStandard } : {},
    ...e.longitude !== void 0 ? { longitude: e.longitude } : {},
    range: { startTimestamp: e.startTimestamp, endTimestamp: e.endTimestamp }
  }, r);
}
const Ln = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calculateBaziTimeRange: Rn,
  calculateUnknownBaziTime: Le
}, Symbol.toStringTag, { value: "Module" }));
export {
  Le as a,
  Rn as c,
  En as d,
  jn as f,
  Ln as u
};
