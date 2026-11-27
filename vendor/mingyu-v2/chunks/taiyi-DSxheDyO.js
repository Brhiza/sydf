import { a as ze } from "./civil-time-2-bieQ7Z.js";
import { R as We, Y as qe, s as pe, r as W, S as de, H as Xe, E as Qe, c as et, l as tt, e as fe } from "./calendar-B2sdi6Qs.js";
import { s as ve } from "./json-value-BssMKh1L.js";
import { r as nt, f as it } from "./prompt-selection-BmH-jNex.js";
import { f as ot, k as st } from "./school-algorithms-DDyF6Sar.js";
import { f as at, b as rt } from "./situation-digest-B3lJx-Uw.js";
import { g as ct } from "./ziwei-DHrjizXe.js";
import { p as lt, a as ut, b as ht } from "./divination-range-D0FMS2YL.js";
const B = [
  "开门",
  "休门",
  "生门",
  "伤门",
  "杜门",
  "景门",
  "死门",
  "惊门"
], D = [1, 8, 3, 4, 9, 2, 7, 6], mt = /* @__PURE__ */ new Set(["开门", "休门", "生门"]), $t = /* @__PURE__ */ new Set(["开门", "生门"]), yt = /* @__PURE__ */ new Set([8, 3, 4, 9]), ge = /* @__PURE__ */ new Set(["乾", "子", "艮", "卯", "巽", "午", "坤", "酉"]), Te = {
  子: "水",
  丑: "土",
  艮: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巽: "木",
  巳: "火",
  午: "火",
  未: "土",
  坤: "土",
  申: "金",
  酉: "金",
  戌: "土",
  乾: "金",
  亥: "水"
};
function pt(e, t) {
  const n = (e % t + t) % t;
  return n === 0 ? t : n;
}
function ae(e, t) {
  if (e === t) return "同宫";
  if (e === 5 || t === 5) return;
  const n = D.indexOf(
    e
  ), i = D.indexOf(
    t
  );
  if (n < 0 || i < 0) return;
  const s = Math.abs(n - i), a = Math.min(s, D.length - s);
  if (a === 0) return "同宫";
  if (a === 1) return "迫";
  if (a === 4) return "格";
}
function Pe(e, t, n, i, s) {
  const a = "子丑艮寅卯辰巽巳午未坤申酉戌乾亥", u = a.indexOf(e), r = a.indexOf(t);
  if (u >= 0 && r >= 0) {
    const c = Math.abs(u - r), o = Math.min(c, a.length - c);
    if (o === 0) return "同宫";
    if (o <= 2) return s;
  }
  return ae(n, i) === "格" ? "格" : void 0;
}
function dt(e) {
  const t = pt(e.accumulatedValue, 240), n = Math.floor((t - 1) / 30), i = B[n], s = n + 1, a = D.indexOf(
    e.taiyiPalace
  );
  if (a < 0)
    throw new Error(`太乙直门无法加临中宫：第${e.taiyiPalace}宫`);
  const u = {};
  for (let l = 0; l < B.length; l += 1) {
    const d = D[(a + l) % D.length];
    u[d] = B[(n + l) % B.length];
  }
  const r = [
    {
      role: "太乙",
      position: e.taiyiPosition,
      palace: e.taiyiPalace,
      gate: u[e.taiyiPalace],
      usedForThreeGate: !0
    },
    {
      role: "文昌（主目）",
      position: e.wenChangPosition,
      palace: e.wenChangPalace,
      gate: u[e.wenChangPalace],
      usedForThreeGate: !0
    },
    {
      role: "始击（客目）",
      position: e.shiJiPosition,
      palace: e.shiJiPalace,
      gate: u[e.shiJiPalace],
      usedForThreeGate: !1
    }
  ], c = r.filter(
    (l) => l.usedForThreeGate && l.gate && mt.has(l.gate)
  ).map((l) => `${l.role}${l.gate}`), m = r.filter((l) => l.usedForThreeGate).some((l) => l.gate === "休门"), $ = r.some(
    (l) => l.usedForThreeGate && l.gate !== void 0 && $t.has(l.gate)
  ), p = m ? 3 : $ ? 2 : 0;
  return {
    directGate: i,
    directGateRemainder: t,
    directGateNumber: s,
    gateByPalace: u,
    roles: r,
    gateScope: "太乙、文昌（主目）",
    complete: p === 0,
    status: p === 3 ? "三门不具" : p === 2 ? "两门不具" : "三门具",
    missingGateCount: p,
    blockedRoles: c,
    basis: "依《太乙金镜式经·推三门具不具》按积数入二百四十周、每三十数更一直使，并以直门加临太乙。八宫左行次序为乾一、坎八、艮三、震四、巽九、离二、坤七、兑六，时计八门另见卷一。《太乙统宗宝鉴》卷五“明三门具不具”载：太乙天目在开、生门下为两门不具，在休门下为三门不具，不在开、休、生三门下名为门具。本栏依主目传本取太乙与文昌（主目）判定，并列各自所临之门；始击（客目）门位单列，客方专用门具另取客大将宫。"
  };
}
function Ce(e, t, n, i) {
  return e === t ? `${n}（${e}）与${i}（${t}）比和` : pe(e, t) ? `${n}（${e}）生${i}（${t}）` : pe(t, e) ? `${i}（${t}）生${n}（${e}）` : W(e, t) ? `${n}（${e}）克${i}（${t}）` : W(t, e) ? `${i}（${t}）克${n}（${e}）` : `${n}（${e}）与${i}（${t}）无直接生克`;
}
function ft(e) {
  const t = Te[e.wenChangPosition], n = Te[e.shiJiPosition];
  if (e.scope === "day" && e.ganZhi) {
    const i = We(e.ganZhi), s = qe(e.ganZhi);
    let a = "未判定";
    t && n && (W(n, t) ? a = "客关主" : W(t, n) ? a = "主关客" : n === t ? a = "同类" : a = "未形成五行相制");
    const u = [
      `日计${e.ganZhi}纳音${i}（${s}）`,
      ...t ? [Ce(s, t, "日纳音", `文昌${e.wenChangPosition}`)] : [],
      ...n ? [Ce(s, n, "日纳音", `始击${e.shiJiPosition}`)] : []
    ];
    return {
      hostPosition: e.wenChangPosition,
      hostElement: t,
      guestPosition: e.shiJiPosition,
      guestElement: n,
      dayNayin: i,
      dayNayinElement: s,
      dayNayinSummary: u.join("；"),
      relation: a,
      complete: !0,
      usedForFiveGeneralsLaunch: !1,
      basis: "依《太乙金镜式经》卷四《推主客相关法》：“皆用日计纳音以决之”，已结合日计干支纳音五行及文昌（地目/主）、始击（天目/客）五行相制关系判别主客相关；本栏仍单列作参考，不替代卷三同宫关，亦不参与五将发不发。"
    };
  }
  return {
    hostPosition: e.wenChangPosition,
    hostElement: t,
    guestPosition: e.shiJiPosition,
    guestElement: n,
    relation: "未判定",
    complete: !1,
    usedForFiveGeneralsLaunch: !1,
    basis: "卷四《推主客相关法》称“皆用日计纳音以决之”，并以地目、天目五行相制举例；当前非日计盘只记录二目所在十六神的五行，不判主客相关，亦不参与五将发不发。"
  };
}
function gt(e) {
  const t = Pe(
    e.shiJiPosition,
    e.taiyiPosition,
    e.shiJiPalace,
    e.taiyiPalace,
    "击"
  ), n = Pe(
    e.wenChangPosition,
    e.taiyiPosition,
    e.wenChangPalace,
    e.taiyiPalace,
    "迫"
  ), i = t !== "同宫" && t !== "击", s = n !== "同宫" && n !== "迫", a = [];
  (t === "同宫" || t === "击") && a.push({
    relation: t,
    left: "始击",
    leftPalace: e.shiJiPalace,
    right: "太乙",
    rightPalace: e.taiyiPalace,
    kind: "始击掩/击"
  }), (n === "同宫" || n === "迫") && a.push({
    relation: n,
    left: "文昌",
    leftPalace: e.wenChangPalace,
    right: "太乙",
    rightPalace: e.taiyiPalace,
    kind: "文昌囚/迫"
  }), n === "格" && a.push({
    relation: n,
    left: "文昌",
    leftPalace: e.wenChangPalace,
    right: "太乙",
    rightPalace: e.taiyiPalace,
    kind: "文昌对"
  });
  const u = [
    ["主大将", e.lordGeneral],
    ["主参将", e.lordAssistant]
  ], r = [
    ["客大将", e.guestGeneral],
    ["客参将", e.guestAssistant]
  ];
  for (const [p, y] of u)
    for (const [l, d] of r) {
      const T = ae(y, d);
      T === "同宫" && a.push({
        relation: T,
        left: p,
        leftPalace: y,
        right: l,
        rightPalace: d,
        kind: "主客同宫关"
      });
    }
  for (const [p, y] of [["始击", e.shiJiPalace], ...r]) {
    const l = ae(y, e.taiyiPalace);
    l === "格" && a.push({
      relation: l,
      left: p,
      leftPalace: y,
      right: "太乙",
      rightPalace: e.taiyiPalace,
      kind: "客目/客将格"
    });
  }
  const c = !a.some((p) => p.kind === "主客同宫关"), o = !a.some(
    (p) => p.kind === "客目/客将格" || p.kind === "文昌对"
  ), m = ft(e);
  return {
    shiJiNoCoverOrHit: i,
    shiJiRelationToTaiyi: t,
    wenChangNoImprisonOrPressure: s,
    wenChangRelationToTaiyi: n,
    hostGuestNoSamePalaceRelation: c,
    noGuestOppositionOrWenChangOpposition: o,
    hostGuestElementRelation: m,
    relations: a,
    launched: i && s && c,
    launchRule: "《太乙金镜式经》卷四“推五将发不发”三项：始击无掩击、文昌无囚迫、主客大小将无相关；其中“相关”明确按卷三“推关法”记录四将同宫关。客目/客将格、文昌对及二目五行制化另列，不混入本三项。",
    basis: "依《太乙金镜式经·推五将发不发》卷四，并将“主客大小将无相关”限定为卷三“推关法”的主客四将同宫关；中宫不参加八宫的邻、对关系，但两将同入中宫仍为同宫关。卷三格、对与卷四主客相关法的二目五行制化均单列，不能用同宫事实冒充完整主客相关。"
  };
}
function K(e, t, n, i, s) {
  const a = s % 2 === 0 ? "阴" : "阳";
  return {
    role: e,
    position: t,
    palace: n,
    polarity: i,
    count: s,
    countPolarity: a,
    matched: i !== a,
    basis: "阳位配偶数、阴位配奇数为和；阳位配奇数为重阳，阴位配偶数为重阴，均为不和。"
  };
}
function Tt(e) {
  const t = yt.has(e.taiyiPalace) ? "阳" : "阴", n = ge.has(e.wenChangPosition) ? "阳" : "阴", i = ge.has(e.shiJiPosition) ? "阳" : "阴", s = [
    K("太乙-主算", e.taiyiPosition, e.taiyiPalace, t, e.lordCount),
    K(
      "太乙-客算",
      e.taiyiPosition,
      e.taiyiPalace,
      t,
      e.guestCount
    ),
    K(
      "文昌-主算",
      e.wenChangPosition,
      e.wenChangPalace,
      n,
      e.lordCount
    ),
    K(
      "始击-客算",
      e.shiJiPosition,
      e.shiJiPalace,
      i,
      e.guestCount
    )
  ];
  return {
    matched: s.every((a) => a.matched),
    pairFacts: s,
    basis: "依《太乙金镜式经·推阴阳和不和》：太乙八三四九为阳宫、二七六一为阴宫；下目/上目落正宫为阳、间辰为阴；将主客算的奇偶分别与太乙及两目配合，逐项满足阳偶或阴奇才记为和。"
  };
}
function Pt(e) {
  return {
    threeGates: dt(e),
    fiveGenerals: gt(e),
    yinYangHarmony: Tt(e)
  };
}
const Ct = {
  1: "杂阴",
  2: "纯阴",
  3: "纯阳",
  4: "杂阳",
  6: "纯阴",
  7: "杂阴",
  8: "杂阳",
  9: "纯阳",
  11: "阴中重阳",
  12: "下和",
  13: "杂重阳",
  14: "上和",
  16: "下和",
  17: "阴中重阳",
  18: "上和",
  19: "杂重阳",
  22: "纯阴",
  23: "次和",
  24: "杂重阴",
  26: "纯阴",
  27: "下和",
  28: "杂重阴",
  29: "次和",
  31: "杂重阳",
  32: "次和",
  33: "纯阳",
  34: "下和",
  37: "杂重阳",
  38: "下和",
  39: "纯阳"
};
function te(e) {
  return Ct[e];
}
const At = "核心定位字段是七十二局立成与计神规则的计算事实，只限定太乙盘面取证位置，不单独证明现实吉凶、攻守结果、人物处境或固定应期", Gt = "主客定算、算数属性与将参宫位是传统规则计算结果，只用于比较三方盘面条件，不直接证明现实胜负、行动成败、吉凶比例或人物强弱", wt = "十六神固定定位只作为太乙基础盘辅助索引，未结合具体类神和完整古法细目时不得单独生成现实结论", St = "掩、囚、三门、五将、阴阳和与将参中宫只证明盘面满足对应位置条件；传统动静或攻守解释须结合所问事项与现实资料，不代表必然结果", x = "积数算式只证明本计积数如何折算360周期余数、72数段、60数段与七十二局；数段序号不等同于已经统一版本口径的元纪，也不证明传统解释有效性、现实胜负、吉凶比例、人物强弱或固定应期", It = "反证事实只记录掩、囚、三门、五将、阴阳和与主客将参中宫条件是否命中；未命中不代表现实有利，命中也不证明攻守、胜负或固定应期", bt = "反证汇总只说明传统条件覆盖情况；不得据命中数量生成吉凶总分、成功率、人物强弱或固定应期", Et = "限制事实用于约束太乙四计、七十二局、主客定算和十六神可以支持的解释范围，不得被反向当作现实结果或概率证据", vt = "太乙证据汇总只统计积数计算、核心定位、主客定算、十六神、三门五将阴阳和条件、反证与限制覆盖；不得按数量生成吉凶总分、成功率、人物强弱、攻守胜负或固定应期", Ne = {
  year: "年计",
  month: "月计",
  day: "日计",
  hour: "时计"
};
function Z(e, t) {
  return `${e}（第${t}宫）`;
}
function Ae(e, t) {
  return (e - 1) % t + 1;
}
function Nt(e) {
  return [
    ["太乙", e.taiyiPosition, e.taiyiPalace, "七十二局太乙行宫立成表"],
    ["文昌（主目）", e.wenChangPosition, e.wenChangPalace, "七十二局文昌位置立成表"],
    ["始击（客目）", e.shiJiPosition, e.shiJiPalace, "七十二局始击位置立成表"],
    ["计神", e.jiShenPosition, e.jiShenPalace, "本计阴阳遁与周期地支计神定位规则"]
  ].map(([t, n, i, s]) => ({
    key: `核心定位:${t}`,
    status: "已计算",
    role: t,
    position: n,
    palace: i,
    calculationStepKeys: ["taiyi:calculation:bureau"],
    promptText: `${t}在${n}（第${i}宫）`,
    sources: [s, `${e.model.name}当前第${e.bureau}局结果`],
    limitation: At
  }));
}
function xt(e) {
  var t, n, i;
  return [
    ["主", e.lordCount, (t = e.countNatures) == null ? void 0 : t.lord, e.lordGeneral, e.lordAssistant],
    ["客", e.guestCount, (n = e.countNatures) == null ? void 0 : n.guest, e.guestGeneral, e.guestAssistant],
    ["定", e.setCount, (i = e.countNatures) == null ? void 0 : i.set, e.setGeneral, e.setAssistant]
  ].map(([s, a, u, r, c]) => ({
    key: `三方算将参:${s}`,
    status: "已计算",
    side: s,
    count: a,
    nature: u,
    generalPalace: r,
    assistantPalace: c,
    generalInCenter: r === 5,
    assistantInCenter: c === 5,
    calculationStepKeys: ["taiyi:calculation:bureau"],
    promptText: `${s}算${a}${u ? `（传统算数属性${u}）` : "（未列算数属性）"}；${s}大将第${r}宫，${s}参将第${c}宫${r === 5 || c === 5 ? "；将或参落中宫" : ""}`,
    sources: [
      "《太乙金镜式经》卷二主客目逐宫取算与《武备志》卷一百六十九六合定目取算",
      "三方算数余数定位大将与大将乘三定位参将规则"
    ],
    limitation: Gt
  }));
}
function Ft(e) {
  return e.sixteenGods.map((t, n) => ({
    key: `十六神:${n + 1}:${t.god}`,
    status: "已计算",
    index: n + 1,
    branch: t.branch,
    god: t.god,
    calculationStepKeys: ["taiyi:calculation:bureau"],
    promptText: `第${n + 1}位${t.branch}${t.god}`,
    sources: ["太乙十六神固定定位表", `${e.model.name}基础盘辅助定位`],
    limitation: wt
  }));
}
function xe(e) {
  return [
    e.wenChangPosition === e.taiyiPosition ? "文昌" : void 0,
    e.lordGeneral === e.taiyiPalace ? "主大将" : void 0,
    e.lordAssistant === e.taiyiPalace ? "主参将" : void 0,
    e.guestGeneral === e.taiyiPalace ? "客大将" : void 0,
    e.guestAssistant === e.taiyiPalace ? "客参将" : void 0
  ].filter((t) => t !== void 0);
}
function kt(e) {
  var r, c;
  const t = xe(e), n = e.conditions.threeGates.roles.filter((o) => o.usedForThreeGate).map((o) => {
    var m;
    return `${o.role}${(m = o.gate) != null ? m : "门位未定"}`;
  }).join("、"), i = e.conditions.threeGates.roles.find((o) => !o.usedForThreeGate), s = e.conditions.fiveGenerals, a = [
    s.shiJiNoCoverOrHit ? void 0 : `始击${s.shiJiRelationToTaiyi === "同宫" ? "掩太乙" : "击太乙"}`,
    s.wenChangNoImprisonOrPressure ? void 0 : `文昌${s.wenChangRelationToTaiyi === "同宫" ? "囚太乙" : "迫太乙"}`,
    ...s.relations.filter((o) => o.kind === "主客同宫关").map((o) => `${o.left}与${o.right}同在第${o.leftPalace}宫`)
  ].filter((o) => o !== void 0);
  return [
    {
      kind: "掩",
      matched: e.shiJiPosition === e.taiyiPosition,
      calculationText: `始击${e.shiJiPosition}与太乙${e.taiyiPosition}比较`,
      matchedText: "始击与太乙同宫，传统称掩；只作为客目与太乙位置重合的条件提示",
      unmatchedText: "始击与太乙不同位，未形成掩的位置条件"
    },
    {
      kind: "囚",
      matched: t.length > 0,
      calculationText: `文昌${e.wenChangPosition}与太乙${e.taiyiPosition}比较；主将参第${e.lordGeneral}/${e.lordAssistant}宫、客将参第${e.guestGeneral}/${e.guestAssistant}宫与太乙第${e.taiyiPalace}宫逐项比较`,
      matchedText: `${t.join("、")}与太乙同宫，传统称囚；只作为对应目将与太乙位置重合的条件提示`,
      unmatchedText: "文昌未与太乙同位，主客大小将均未与太乙同宫，未形成囚的位置条件"
    },
    {
      kind: "主将参中宫",
      matched: e.lordGeneral === 5 || e.lordAssistant === 5,
      calculationText: `主大将第${e.lordGeneral}宫、主参将第${e.lordAssistant}宫与中五宫比较`,
      matchedText: "主大将或主参将落中宫，传统上提示主方行动条件受限，须结合现实条件复核，不直接断宜守或成败",
      unmatchedText: "主大将与主参将均未落中宫"
    },
    {
      kind: "客将参中宫",
      matched: e.guestGeneral === 5 || e.guestAssistant === 5,
      calculationText: `客大将第${e.guestGeneral}宫、客参将第${e.guestAssistant}宫与中五宫比较`,
      matchedText: "客大将或客参将落中宫，传统上提示客方行动条件受限，须结合现实条件复核，不直接断宜守或成败",
      unmatchedText: "客大将与客参将均未落中宫"
    },
    {
      kind: "三门",
      matched: e.conditions.threeGates.complete,
      calculationText: `积数${e.accumulatedValue}按二百四十周期、三十换门得直使${e.conditions.threeGates.directGate}；按${e.conditions.threeGates.gateScope}取门，始击（客目）门位单列`,
      matchedText: `太乙与文昌（主目）均未临开、休、生门，三门具；主门位为${n}，直使${e.conditions.threeGates.directGate}；始击（客目）另临${(r = i == null ? void 0 : i.gate) != null ? r : "门位未定"}`,
      unmatchedText: `三门状态为${e.conditions.threeGates.status}；主门位为${n}，命中${e.conditions.threeGates.blockedRoles.join("、") || "三吉门条件"}；始击（客目）另临${(c = i == null ? void 0 : i.gate) != null ? c : "门位未定"}，不得把门条件省略为胜负结论`
    },
    {
      kind: "五将",
      matched: e.conditions.fiveGenerals.launched,
      calculationText: (() => {
        var $, p, y, l;
        const o = e.conditions.fiveGenerals.hostGuestElementRelation, m = o.complete && o.dayNayinSummary ? `；二目五行见文昌${o.hostPosition}（${($ = o.hostElement) != null ? $ : "未定"}）、始击${o.guestPosition}（${(p = o.guestElement) != null ? p : "未定"}），相关判别为${o.relation}（${o.dayNayinSummary}）` : `；二目五行只记录文昌${o.hostPosition}属${(y = o.hostElement) != null ? y : "未定"}、始击${o.guestPosition}属${(l = o.guestElement) != null ? l : "未定"}，非日计未作日计纳音判层`;
        return `按${e.conditions.fiveGenerals.launchRule}${m}`;
      })(),
      matchedText: "始击无掩击、文昌无囚迫，主客四将未见同宫关，按卷四三项条件记为五将发；不直接断战果",
      unmatchedText: `五将不发：${a.join("、")}`
    },
    {
      kind: "阴阳和",
      matched: e.conditions.yinYangHarmony.matched,
      calculationText: e.conditions.yinYangHarmony.pairFacts.map(
        (o) => `${o.role}${o.polarity}${o.count}${o.countPolarity}${o.matched ? "和" : "不和"}`
      ).join("；"),
      matchedText: "太乙及上下二目与对应主客算逐项符合阳偶或阴奇，阴阳和；仍须结合长短与具体占题",
      unmatchedText: `阴阳不和：${e.conditions.yinYangHarmony.pairFacts.filter((o) => !o.matched).map((o) => `${o.role}为${o.polarity}${o.count}（${o.countPolarity}）`).join("、")}`
    }
  ].map((o) => ({
    key: `条件:${o.kind}`,
    status: o.matched ? "已命中" : "未命中",
    kind: o.kind,
    matched: o.matched,
    calculationStepKeys: [
      "taiyi:calculation:bureau",
      o.kind === "三门" ? "taiyi:calculation:three-gates" : o.kind === "五将" ? "taiyi:calculation:five-generals" : o.kind === "阴阳和" ? "taiyi:calculation:yin-yang-harmony" : "taiyi:calculation:bureau"
    ].filter((m, $, p) => p.indexOf(m) === $),
    calculationText: o.calculationText,
    promptText: o.matched ? o.matchedText : o.unmatchedText,
    sources: o.kind === "三门" ? [
      "《太乙金镜式经》卷四·推三门具不具",
      "《太乙统宗宝鉴》卷五·明三门具不具",
      "《太乙金镜式经》卷二·天目、主目与客目定义",
      "三门直使与太乙、文昌主目逐宫比较"
    ] : o.kind === "五将" ? [
      "《太乙金镜式经》卷四·推五将发不发",
      "《太乙金镜式经》卷三·推关法、推格法、推对法",
      "《太乙金镜式经》卷四·推主客相关法（二目五行制化单列）"
    ] : o.kind === "阴阳和" ? ["《太乙金镜式经》·推阴阳和不和", "太乙八宫与十六神正宫、间辰阴阳配算规则"] : ["盘面宫位逐项比较", "太乙掩囚与将参中宫传统条件"],
    limitation: St
  }));
}
function Ot(e) {
  return e.map((t) => ({
    key: `taiyi:counter:${t.kind}`,
    type: t.kind,
    status: t.status,
    ownerConditionKey: t.key,
    ownerFactKeys: [t.key],
    promptText: t.matched ? `${t.kind}条件已命中：${t.promptText}` : `未见${t.kind}：${t.promptText}`,
    sources: t.sources,
    limitation: It
  }));
}
function _t(e) {
  const t = e.filter((n) => n.status === "未命中");
  return {
    key: "taiyi:counter-summary",
    status: t.length ? "存在未命中条件" : "条件均有命中",
    factKeys: t.map((n) => n.key),
    promptText: t.length ? `未见${t.map((n) => n.type).join("、")}；未命中不代表现实有利或不利，只保留条件事实` : "掩、囚、三门、五将、阴阳和与主客将参中宫条件均有命中记录；不得据命中数量生成综合判断",
    sources: ["掩、囚、三门、五将、阴阳和与主客将参中宫条件逐项汇总"],
    limitation: bt
  };
}
function Yt(e, t, n, i, s) {
  const a = [
    ...t.map((r) => r.key),
    ...n.map((r) => r.key),
    ...i.map((r) => r.key),
    ...s.map((r) => r.key)
  ];
  return [
    {
      key: "taiyi:limitation:time-scale",
      type: "时间尺度边界",
      ownerFactKeys: t.map((r) => r.key),
      promptText: `${Ne[e.scope]}只适用于对应时间尺度，年、月、日、时四计不得互相替代；月计按逐月节气换局，日、时计采用现代历法定位，不等同于逐项复原古籍历法常数、小余和气应链`,
      sources: ["《太乙金镜式经》卷一年、月、日、时四计历法条文", e.model.precision]
    },
    {
      key: "taiyi:limitation:traditional-model",
      type: "传统模型边界",
      ownerFactKeys: a,
      promptText: "七十二局立成、宫位、算数与十六神属于传统规则模型，不是现代统计预测模型",
      sources: ["太乙七十二局立成与传统定位规则"]
    },
    {
      key: "taiyi:limitation:evidence-scope",
      type: "实证范围边界",
      ownerFactKeys: a,
      promptText: "古籍与公开实现用于说明规则来源和交叉校验，不代表吉凶解释经过现代实证验证",
      sources: ["传统文献与现代实证范围区分"]
    },
    {
      key: "taiyi:limitation:classic-coverage",
      type: "古法覆盖边界",
      ownerFactKeys: a,
      promptText: "本盘是太乙基础盘的结构化计算，未覆盖全部古法细目，不得据此声称完整复原所有太乙法门",
      sources: ["七十二局基础盘与古法细目范围对照"]
    },
    {
      key: "taiyi:limitation:high-risk-output",
      type: "高风险输出边界",
      ownerFactKeys: a,
      promptText: "宫位、算数、掩囚及十六神不得换算为吉凶总分、成功率、匹配率、必然事件或唯一应期",
      sources: ["盘面事实与现实结果分离原则"]
    }
  ].map((r) => ({
    ...r,
    status: "适用",
    limitation: Et
  }));
}
function Rt(e) {
  const t = e.calculationSteps.length === 7 && e.positionFacts.length === 4 && e.forceFacts.length === 3 && e.sixteenGodFacts.length === 16 && e.conditionFacts.length === 7 ? "证据链完整" : "证据链有缺口";
  return {
    key: "taiyi:evidence-summary",
    status: t,
    factKeys: Array.from(
      /* @__PURE__ */ new Set([
        ...e.calculationSteps.map((n) => n.key),
        ...e.positionFacts.map((n) => n.key),
        ...e.forceFacts.map((n) => n.key),
        ...e.sixteenGodFacts.map((n) => n.key),
        ...e.conditionFacts.map((n) => n.key),
        ...e.counterEvidenceFacts.map((n) => n.key),
        e.counterSummaryFact.key,
        ...e.limitationFacts.map((n) => n.key)
      ])
    ),
    positionFactCount: e.positionFacts.length,
    forceFactCount: e.forceFacts.length,
    sixteenGodFactCount: e.sixteenGodFacts.length,
    conditionFactCount: e.conditionFacts.length,
    counterEvidenceCount: e.counterEvidenceFacts.length,
    limitationFactCount: e.limitationFacts.length,
    promptText: `证据链状态：${t}；核心定位${e.positionFacts.length}项、主客定算${e.forceFacts.length}项、十六神${e.sixteenGodFacts.length}项、条件${e.conditionFacts.length}项、反证${e.counterEvidenceFacts.length}项、限制${e.limitationFacts.length}项`,
    sources: ["太乙积数计算、核心定位、主客定算、十六神、条件、反证与限制事实逐项汇总"],
    limitation: vt
  };
}
function jt(e) {
  var f;
  const t = Ne[e.scope], n = e.conditions.threeGates.roles.filter((h) => h.usedForThreeGate).map((h) => {
    var P;
    return `${h.role}${(P = h.gate) != null ? P : "门位未定"}`;
  }).join("、"), i = e.conditions.threeGates.roles.find((h) => !h.usedForThreeGate), s = e.shiJiPosition === e.taiyiPosition, a = xe(e), u = a.length > 0, r = Nt(e), c = xt(e), o = Ft(e), m = kt(e), $ = [
    {
      key: "taiyi:calculation:entry",
      name: "360周期余数",
      status: "已复算",
      input: e.accumulatedValue,
      operation: `(${e.accumulatedValue} - 1) mod 360 + 1`,
      result: e.entryYears,
      dependsOnStepKeys: [],
      basis: "积数按三百六十数循环，余零按三百六十计；这里只记录周期余数，不命名为统一版本的入纪元数",
      promptText: `360周期余数：${e.accumulatedValue}按三百六十循环得${e.entryYears}`,
      sources: [`${t}${e.accumulatedLabel}规则`, "太乙三百六十数入纪循环规则"],
      limitation: x
    },
    {
      key: "taiyi:calculation:yuan",
      name: "72数段",
      status: "已复算",
      input: e.entryYears,
      operation: `ceil(${e.entryYears} / 72)`,
      result: e.yuan,
      dependsOnStepKeys: ["taiyi:calculation:entry"],
      basis: "三百六十周期余数每七十二数分段；不据此宣称已经统一“元”的版本口径",
      promptText: `72数段：360周期余数${e.entryYears}落在第${e.yuan}段`,
      sources: ["太乙七十二局循环规则", e.model.name],
      limitation: x
    },
    {
      key: "taiyi:calculation:ji",
      name: "60数段",
      status: "已复算",
      input: e.entryYears,
      operation: `ceil(${e.entryYears} / 60)`,
      result: e.ji,
      dependsOnStepKeys: ["taiyi:calculation:entry"],
      basis: "三百六十周期余数每六十数分段；不据此宣称已经统一“纪”的版本口径",
      promptText: `60数段：360周期余数${e.entryYears}落在第${e.ji}段`,
      sources: ["太乙六十数循环规则", e.model.name],
      limitation: x
    },
    {
      key: "taiyi:calculation:bureau",
      name: "局数",
      status: "已复算",
      input: e.accumulatedValue,
      operation: `(${e.accumulatedValue} - 1) mod 72 + 1`,
      result: e.bureau,
      dependsOnStepKeys: ["taiyi:calculation:entry"],
      basis: "积数按七十二局循环，余零按第七十二局计",
      promptText: `局数：${e.accumulatedValue}按七十二局循环得${e.yinYang}第${e.bureau}局`,
      sources: [`${t}${e.accumulatedLabel}与阴阳遁规则`, "太乙七十二局循环规则"],
      limitation: x
    },
    {
      key: "taiyi:calculation:three-gates",
      name: "三门",
      status: "已复算",
      input: e.accumulatedValue,
      operation: `floor((${e.conditions.threeGates.directGateRemainder} - 1) / 30) + 1 定位直使${e.conditions.threeGates.directGate}`,
      result: e.conditions.threeGates.status,
      dependsOnStepKeys: ["taiyi:calculation:bureau"],
      basis: e.conditions.threeGates.basis,
      promptText: `三门：直使${e.conditions.threeGates.directGate}；${e.conditions.threeGates.status}；主门位${n}；始击（客目）另临${(f = i == null ? void 0 : i.gate) != null ? f : "门位未定"}`,
      sources: [
        "《太乙金镜式经》卷四·推三门具不具",
        "《太乙统宗宝鉴》卷五·明三门具不具",
        "《太乙金镜式经》卷二·天目、主目与客目定义",
        "三门直使与太乙、文昌主目逐宫比较"
      ],
      limitation: x
    },
    {
      key: "taiyi:calculation:five-generals",
      name: "五将",
      status: "已复算",
      input: e.bureau,
      operation: "按卷四三项发将条件核验始击掩击、文昌囚迫与主客四将同宫关；格、对及二目五行关系另列",
      result: e.conditions.fiveGenerals.launched ? "发" : "不发",
      dependsOnStepKeys: ["taiyi:calculation:bureau"],
      basis: e.conditions.fiveGenerals.basis,
      promptText: `五将：${e.conditions.fiveGenerals.launched ? "发" : "不发"}；始击${e.conditions.fiveGenerals.shiJiNoCoverOrHit ? "无掩击" : "有掩击"}；文昌${e.conditions.fiveGenerals.wenChangNoImprisonOrPressure ? "无囚迫" : "有囚迫"}；主客四将${e.conditions.fiveGenerals.hostGuestNoSamePalaceRelation ? "无同宫关" : "有同宫关"}`,
      sources: [
        "《太乙金镜式经》卷四·推五将发不发",
        "《太乙金镜式经》卷三·推关法、推格法、推对法",
        "《太乙金镜式经》卷四·推主客相关法（二目五行制化单列）"
      ],
      limitation: x
    },
    {
      key: "taiyi:calculation:yin-yang-harmony",
      name: "阴阳和",
      status: "已复算",
      input: e.bureau,
      operation: "太乙八宫、两目正宫/间辰与主客算奇偶逐项配合",
      result: e.conditions.yinYangHarmony.matched ? "和" : "不和",
      dependsOnStepKeys: ["taiyi:calculation:bureau"],
      basis: e.conditions.yinYangHarmony.basis,
      promptText: `阴阳和：${e.conditions.yinYangHarmony.matched ? "和" : "不和"}；${e.conditions.yinYangHarmony.pairFacts.map(
        (h) => `${h.role}${h.polarity}${h.count}${h.countPolarity}${h.matched ? "和" : "不和"}`
      ).join("、")}`,
      sources: ["《太乙金镜式经·推阴阳和不和》", "太乙八宫与十六神正宫、间辰阴阳配算规则"],
      limitation: x
    }
  ];
  if (Ae(e.accumulatedValue, 360) !== e.entryYears || Math.ceil(e.entryYears / 72) !== e.yuan || Math.ceil(e.entryYears / 60) !== e.ji || Ae(e.accumulatedValue, 72) !== e.bureau)
    throw new Error("太乙积数、360周期余数、数段或局数计算链不一致。");
  const p = [
    e.scope === "year" ? `${t}以${e.dateTime.split("-")[0]}年及本计干支${e.ganZhi}作为时间输入` : `${t}以${e.dateTime}及本计干支${e.ganZhi}作为时间输入${e.termReferenceDateTime ? `，节气与年月干支参照实际占时${e.termReferenceDateTime}` : ""}`,
    `按${t}独立规则得到${e.accumulatedLabel}${e.accumulatedValue}，折算360周期余数${e.entryYears}`,
    `360周期余数${e.entryYears}分别落在第${e.yuan}个72数段、第${e.ji}个60数段；数段不冒充已统一口径的元纪`,
    `积数按七十二局循环定位${e.yinYang}第${e.bureau}局`,
    "按对应阴阳遁七十二局立成定位太乙、文昌、始击与主客算；定算立成采用六合定目、正间逐宫取算法",
    "由主客定算余数定位主客定大将与参将，计神及十六神作为辅助定位资料",
    `按余数定位直使并将直门加临太乙，按${e.conditions.threeGates.gateScope}逐项复算，${e.conditions.threeGates.status}；始击门位单列，客方专用门具不并入本栏`,
    `按卷四三项发将条件复算五将${e.conditions.fiveGenerals.launched ? "发" : "不发"}；主客四将同宫关、客目/客将格、文昌对及二目五行关系分别记录`,
    `按太乙、两目宫辰与主客算奇偶复算阴阳${e.conditions.yinYangHarmony.matched ? "和" : "不和"}`
  ], y = [
    `${e.yinYang}第${e.bureau}局，太乙在${Z(e.taiyiPosition, e.taiyiPalace)}`,
    `文昌（主目）在${Z(e.wenChangPosition, e.wenChangPalace)}，始击（客目）在${Z(e.shiJiPosition, e.shiJiPalace)}`,
    `主算${e.lordCount}、客算${e.guestCount}、定算${e.setCount}`,
    `主大将${e.lordGeneral}宫、主参将${e.lordAssistant}宫；客大将${e.guestGeneral}宫、客参将${e.guestAssistant}宫；定大将${e.setGeneral}宫、定参将${e.setAssistant}宫`
  ];
  s && y.push("掩成立：始击与太乙同宫"), u && y.push(`囚成立：${a.join("、")}与太乙同宫`), y.push(
    `${e.conditions.threeGates.status}：直使${e.conditions.threeGates.directGate}；五将${e.conditions.fiveGenerals.launched ? "发" : "不发"}；阴阳${e.conditions.yinYangHarmony.matched ? "和" : "不和"}`
  );
  const l = [
    `计神在${Z(e.jiShenPosition, e.jiShenPalace)}`,
    `十六神固定定位：${e.sixteenGods.map((h) => `${h.branch}${h.god}`).join("、")}`,
    `门将条件来源与计算基础：${e.conditions.threeGates.basis}`,
    `五将条件来源与计算基础：${e.conditions.fiveGenerals.basis}`,
    `阴阳和条件来源与计算基础：${e.conditions.yinYangHarmony.basis}`
  ], d = Ot(m), T = _t(d), A = d.filter((h) => h.status === "未命中").map((h) => h.promptText), G = Yt(
    e,
    $,
    r,
    c,
    o
  ), v = G.map((h) => h.promptText), g = Rt({
    calculationSteps: $,
    positionFacts: r,
    forceFacts: c,
    sixteenGodFacts: o,
    conditionFacts: m,
    counterEvidenceFacts: d,
    counterSummaryFact: T,
    limitationFacts: G
  });
  return {
    key: "taiyi:evidence",
    status: "已计算",
    calculationChain: p,
    calculationSteps: $,
    positionFacts: r,
    forceFacts: c,
    sixteenGodFacts: o,
    conditionFacts: m,
    primaryFacts: y,
    supportingFacts: l,
    counterEvidence: A,
    counterEvidenceFacts: d,
    counterSummaryFact: T,
    limitations: v,
    limitationFacts: G,
    summaryFact: g,
    methodology: [
      "先按所选计式独立计算积数、360周期余数、72/60数段、阴阳遁与七十二局；数段只用于复算，不替代尚未统一版本口径的元纪。",
      "再按立成定位太乙、文昌、始击与主客算；定算立成采用六合定目、正间逐宫取算法，比较同宫结构并定位将参。",
      "依所采用的《太乙金镜式经》直门法计算三门，按太乙与文昌主目判定主门具否，始击门位及客方专用门具另列。",
      "依卷四三项发将条件记录始击掩击、文昌囚迫与主客四将同宫关；格、对及二目五行制化分别列示，不把不同章节的“关”合成一个条件。",
      "按太乙八宫、两目正宫/间辰与主客算奇偶逐项配合，明确记录阴阳和不和。",
      "计神和十六神只列为辅助定位，不覆盖局数、主客目与主客定算主线。",
      "同时输出成立与不成立的结构，避免只罗列支持证据。",
      "保留传统规则来源与现代实证边界，不生成分数、概率或绝对应期。"
    ]
  };
}
const Dt = {
  1: { gua: "乾", dir: "西北", wu: "金" },
  2: { gua: "离", dir: "南", wu: "火" },
  3: { gua: "艮", dir: "东北", wu: "土" },
  4: { gua: "震", dir: "东", wu: "木" },
  6: { gua: "兑", dir: "西", wu: "金" },
  7: { gua: "坤", dir: "西南", wu: "土" },
  8: { gua: "坎", dir: "北", wu: "水" },
  9: { gua: "巽", dir: "东南", wu: "木" }
}, Jt = [
  { name: "地主", branch: "子" },
  { name: "阳德", branch: "丑" },
  { name: "和德", branch: "艮" },
  { name: "吕申", branch: "寅" },
  { name: "高丛", branch: "卯" },
  { name: "太阳", branch: "辰" },
  { name: "大炅", branch: "巽" },
  { name: "大神", branch: "巳" },
  { name: "大威", branch: "午" },
  { name: "天道", branch: "未" },
  { name: "大武", branch: "坤" },
  { name: "武德", branch: "申" },
  { name: "太簇", branch: "酉" },
  { name: "阴主", branch: "戌" },
  { name: "阴德", branch: "乾" },
  { name: "大义", branch: "亥" }
];
function Lt() {
  return Object.fromEntries(
    Object.entries(Dt).map(([e, t]) => [e, { ...t }])
  );
}
function Mt() {
  return Jt.map((e) => ({ ...e }));
}
const Fe = Array.from({ length: 60 }, (e, t) => Xe[t % 10] + Qe[t % 12]), Ht = () => Fe, Bt = (e) => Fe.includes(e), Ge = 10153917, Kt = "寅卯辰巳午未申酉戌亥子丑", le = Lt();
Object.fromEntries(
  Object.entries(le).map(([e, t]) => [e, { ...t }])
);
const Zt = {
  戌: 1,
  乾: 1,
  巳: 2,
  午: 2,
  丑: 3,
  艮: 3,
  寅: 4,
  卯: 4,
  申: 6,
  酉: 6,
  未: 7,
  坤: 7,
  亥: 8,
  子: 8,
  辰: 9,
  巽: 9
}, ke = Array.from(
  "乾乾乾午午午艮艮艮卯卯卯酉酉酉坤坤坤子子子巽巽巽乾乾乾午午午艮艮艮卯卯卯酉酉酉坤坤坤子子子巽巽巽乾乾乾午午午艮艮艮卯卯卯酉酉酉坤坤坤子子子巽巽巽"
), Ut = [...ke].reverse(), Vt = Array.from(
  "申酉戌乾乾亥子丑艮寅卯辰巽巳午未坤坤申酉戌乾乾亥子丑艮寅卯辰巽巳午未坤坤申酉戌乾乾亥子丑艮寅卯辰巽巳午未坤坤申酉戌乾乾亥子丑艮寅卯辰巽巳午未坤坤"
), zt = Array.from(
  "寅卯辰巽巽巳午未坤申酉戌乾亥子丑艮艮寅卯辰巽巽巳午未坤申酉戌乾亥子丑艮艮寅卯辰巽巽巳午未坤申酉戌乾亥子丑艮艮寅卯辰巽巽巳午未坤申酉戌乾亥子丑艮艮"
), Wt = Array.from(
  "坤戌亥丑寅辰巳坤酉乾丑寅辰午坤酉亥子艮辰巳未申戌亥艮卯巽未申戌子艮卯巳午坤戌亥丑寅辰巳坤酉乾丑寅辰午坤酉亥子艮辰巳未申戌亥艮卯巽未申戌子艮卯巳午"
), qt = [
  [7, 13, 13],
  [6, 1, 1],
  [1, 40, 32],
  [25, 17, 10],
  [25, 14, 1],
  [25, 10, 32],
  [8, 25, 9],
  [1, 22, 3],
  [3, 15, 33],
  [1, 12, 25],
  [4, 4, 13],
  [37, 1, 4],
  [18, 19, 19],
  [10, 9, 9],
  [9, 7, 6],
  [1, 33, 26],
  [7, 27, 16],
  [7, 26, 11],
  [8, 32, 14],
  [7, 26, 2],
  [2, 17, 33],
  [16, 30, 1],
  [16, 23, 32],
  [16, 17, 23],
  [39, 40, 40],
  [32, 31, 31],
  [31, 28, 24],
  [14, 9, 38],
  [13, 39, 26],
  [10, 32, 17],
  [33, 10, 34],
  [25, 8, 24],
  [24, 3, 15],
  [26, 4, 11],
  [25, 28, 1],
  [25, 27, 36],
  [1, 7, 7],
  [6, 35, 35],
  [35, 34, 26],
  [27, 19, 12],
  [27, 16, 3],
  [27, 12, 34],
  [8, 17, 1],
  [33, 14, 32],
  [32, 7, 25],
  [5, 16, 29],
  [4, 8, 17],
  [1, 5, 8],
  [24, 25, 25],
  [16, 15, 15],
  [15, 13, 6],
  [39, 31, 24],
  [38, 25, 14],
  [38, 24, 9],
  [16, 3, 22],
  [15, 34, 10],
  [10, 25, 1],
  [12, 26, 37],
  [12, 19, 28],
  [12, 13, 19],
  [33, 34, 34],
  [26, 25, 25],
  [25, 22, 18],
  [16, 11, 7],
  [15, 1, 28],
  [12, 34, 19],
  [25, 2, 26],
  [17, 8, 16],
  [16, 32, 7],
  [30, 4, 15],
  [29, 32, 5],
  [29, 31, 9]
], Xt = [
  [5, 29, 7],
  [4, 17, 1],
  [1, 16, 30],
  [25, 33, 2],
  [25, 30, 1],
  [17, 26, 30],
  [2, 3, 3],
  [1, 7, 7],
  [7, 33, 27],
  [1, 34, 25],
  [6, 26, 19],
  [35, 23, 8],
  [12, 37, 13],
  [12, 27, 11],
  [11, 25, 4],
  [1, 15, 24],
  [3, 9, 16],
  [3, 8, 9],
  [14, 16, 16],
  [13, 10, 10],
  [10, 1, 39],
  [24, 14, 1],
  [24, 7, 40],
  [16, 1, 29],
  [31, 16, 32],
  [30, 7, 29],
  [29, 4, 16],
  [8, 25, 32],
  [7, 15, 26],
  [2, 8, 15],
  [27, 28, 28],
  [27, 26, 26],
  [26, 18, 15],
  [26, 22, 9],
  [25, 10, 1],
  [25, 9, 34],
  [1, 25, 3],
  [4, 13, 37],
  [37, 12, 26],
  [33, 1, 10],
  [33, 38, 9],
  [25, 34, 38],
  [2, 1, 1],
  [39, 38, 38],
  [38, 31, 25],
  [7, 1, 31],
  [6, 32, 25],
  [1, 29, 14],
  [16, 1, 17],
  [16, 31, 15],
  [15, 29, 4],
  [33, 7, 16],
  [32, 1, 8],
  [32, 8, 1],
  [16, 18, 18],
  [15, 12, 12],
  [12, 3, 1],
  [18, 8, 35],
  [18, 1, 34],
  [10, 35, 23],
  [27, 12, 28],
  [26, 3, 25],
  [25, 4, 12],
  [16, 33, 3],
  [15, 23, 34],
  [10, 16, 23],
  [25, 26, 26],
  [25, 24, 24],
  [24, 16, 13],
  [32, 28, 15],
  [31, 16, 7],
  [31, 15, 1]
], Qt = {
  子: "寅",
  丑: "丑",
  寅: "子",
  卯: "亥",
  辰: "戌",
  巳: "酉",
  午: "申",
  未: "未",
  申: "午",
  酉: "巳",
  戌: "辰",
  亥: "卯"
}, en = {
  子: "申",
  丑: "未",
  寅: "午",
  卯: "巳",
  辰: "辰",
  巳: "卯",
  午: "寅",
  未: "丑",
  申: "子",
  酉: "亥",
  戌: "戌",
  亥: "酉"
}, Oe = Mt();
Oe.map((e) => ({
  ...e
}));
const we = {
  id: "taiyi-four-calculations-72-table",
  name: "太乙四计七十二局基础盘",
  supportedScopes: ["year", "month", "day", "hour"],
  precision: "年计按积年起局；月计按逐月节气换局；日、时计采用现代历法定位，时计按冬夏至分阴阳遁；三门、五将、阴阳和按所列《太乙金镜式经》条文复算，仍属于传统规则条件",
  sources: [
    {
      title: "《太乙金镜式经》",
      url: "https://www.shidianguji.com/book/SK1615/chapter/1l9lir71oidda",
      evidence: "年、月、日、时四计积数规则及太乙行宫、文昌、始击、计神与主客算"
    },
    {
      title: "Kintaiyi",
      url: "https://github.com/kentang2017/kintaiyi/tree/9842d8f35e895ea6f09e9787edf6da5c16fab91b",
      evidence: "用于交叉核对四计积数、阴阳遁、七十二局位置表与初始算表"
    },
    {
      title: "《武备志》卷一百六十九·求定计目法",
      url: "https://www.shidianguji.com/zh/book/CADAL02092259/chapter/1lb3wzm7f2qzs",
      evidence: "六合合神加本计支取定目，正宫按宫数、间神起一，逐宫行算至太乙宫前并定位定将参"
    },
    {
      title: "《太乙金镜式经》三门、五将与阴阳和条文",
      url: "https://www.shidianguji.com/book/SK1615/chapter/1l9lir94lo45l",
      evidence: "用于计算三门直使、五将发不发与太乙及上下二目和算的阴阳配合条件"
    },
    {
      title: "《太乙统宗宝鉴》卷五·明三门具不具",
      url: "https://www.shidianguji.com/book/CADAL02055529/chapter/1l5erimkclsn3",
      evidence: "三门具不具按太乙、天目所临开、休、生门判定；各目所临八门另行保留"
    }
  ]
};
function re(e, t) {
  const n = (e % t + t) % t;
  return n === 0 ? t : n;
}
function U(e) {
  const t = Zt[e];
  if (!t) throw new Error(`太乙宫位数据缺失：${e}`);
  return t;
}
function _e(e) {
  const { lordCount: t, guestCount: n, lordNature: i, guestNature: s } = e, a = (u, r, c) => `${u}算${r}${c ? `（${c}）` : ""}，${r >= 11 ? "为长算，传统取缓而深入" : "为短算，传统取急而浅为"}`;
  return [
    a("主", t, i),
    a("客", n, s),
    "主客胜负须合看三门具否、五将发否、阴阳和否；主客吉凶条件相等时，再以算之长短比较"
  ].join("；");
}
function tn(e) {
  return `${e.threeGates.status}（直使${e.threeGates.directGate}）；五将${e.fiveGenerals.launched ? "发" : "不发"}；阴阳${e.yinYangHarmony.matched ? "和" : "不和"}。`;
}
function nn(e) {
  const { conditions: t } = e, n = t ? `盘面条件：${t.threeGates.status}（直使${t.threeGates.directGate}，${t.threeGates.blockedRoles.length ? `涉及${t.threeGates.blockedRoles.join("、")}` : "太乙与文昌主目均未落三吉门，始击门位单列"}）；五将${t.fiveGenerals.launched ? "发" : "不发"}；阴阳${t.yinYangHarmony.matched ? "和" : "不和"}` : "当前未传入三门、五将、阴阳和盘面事实，不能据长短单独断胜负";
  return `${_e(e)}；${n}`;
}
function ne(e) {
  const t = e % 10;
  return t === 0 ? e % 9 : t;
}
function ie(e) {
  const t = e * 3 % 10;
  return t === 0 ? 5 : t;
}
function j(e) {
  if (e === 5) return "5中宫";
  const t = le[e];
  return t ? `${e}宫（${t.gua}卦、${t.dir}）` : `${e}宫`;
}
function Ye(e) {
  return new Date(ze(e, 6, 1, 4));
}
const on = 8 * 36e5;
function I(e) {
  const t = new Date(e.getTime() + on);
  return {
    year: t.getUTCFullYear(),
    month: t.getUTCMonth() + 1,
    day: t.getUTCDate(),
    hour: t.getUTCHours(),
    minute: t.getUTCMinutes(),
    second: t.getUTCSeconds()
  };
}
function Re(e) {
  try {
    return e();
  } catch (t) {
    throw t instanceof Error && (t.message.startsWith("illegal solar year:") || t.message.startsWith("illegal solar day:")) ? new Error("太乙日期无法在当前历法库支持的范围内换算为干支或节气。", {
      cause: t
    }) : t;
  }
}
function ce(e, t = e) {
  const n = I(e), i = t.getTime() === e.getTime() ? n : I(t);
  return Re(() => tt(i, n));
}
function Se(e, t, n, i) {
  const s = I(e);
  return de.fromYmd(s.year, s.month, s.day).subtract(
    de.fromYmd(t, n, i)
  );
}
function sn(e) {
  const t = I(e), n = Re(
    () => et.fromYmdHms(t.year, t.month, t.day, t.hour, t.minute, t.second).getTerm().getName()
  );
  return [
    "夏至",
    "小暑",
    "大暑",
    "立秋",
    "处暑",
    "白露",
    "秋分",
    "寒露",
    "霜降",
    "立冬",
    "小雪",
    "大雪"
  ].includes(n) ? "summer" : "winter";
}
function an(e, t) {
  return e !== "hour" || sn(t) === "winter" ? "阳遁" : "阴遁";
}
const z = {
  year: { title: "年计", accumulated: "积年" },
  month: { title: "月计", accumulated: "积月" },
  day: { title: "日计", accumulated: "积日" },
  hour: { title: "时计", accumulated: "积时" }
};
function rn(e) {
  var c, o, m, $, p;
  if (!e || typeof e != "object" || Array.isArray(e))
    throw new Error("太乙参数必须是对象。");
  const t = (c = e.scope) != null ? c : "year";
  if (!Object.hasOwn(z, t)) throw new Error(`太乙计式无效：${String(t)}`);
  if (e.date !== void 0 && (!(e.date instanceof Date) || Number.isNaN(e.date.getTime())))
    throw new Error("太乙日期无效。");
  if (e.termReferenceDate !== void 0 && (!(e.termReferenceDate instanceof Date) || Number.isNaN(e.termReferenceDate.getTime())))
    throw new Error("太乙实际占时无效。");
  if (e.termReferenceDate !== void 0 && e.date === void 0)
    throw new Error("太乙实际占时必须与起局日期同时提供。");
  if (t === "year" && e.year === void 0)
    throw new Error("太乙年计必须提供公历年份。");
  if (t === "year" && e.date !== void 0)
    throw new Error("太乙年计只接受 year；月计、日计和时计使用 date。");
  if (t !== "year" && e.date === void 0)
    throw new Error(`太乙${z[t].title}需要提供有效日期和时间。`);
  const n = e.date ? I(e.date).year : void 0;
  if (e.year !== void 0 && n !== void 0 && e.year !== n)
    throw new Error("太乙 year 与 date 的公历年份不一致。");
  const i = (o = e.year) != null ? o : n;
  if (typeof i != "number" || !Number.isSafeInteger(i) || i < 1 || i > 9999)
    throw new Error("太乙年份必须是 1-9999 之间的整数。");
  const s = (m = e.date) != null ? m : Ye(i), a = ($ = e.termReferenceDate) != null ? $ : s, r = ce(s, a)[t];
  if (e.ganZhi !== void 0) {
    if (!Bt(e.ganZhi)) throw new Error(`太乙干支无效：${e.ganZhi}`);
    if (e.ganZhi !== r)
      throw new Error(
        `太乙${z[t].title}干支与日期不一致：应为 ${r}。`
      );
  }
  return { scope: t, year: i, date: s, termReferenceDate: a, ganZhi: (p = e.ganZhi) != null ? p : r };
}
function cn(e, t) {
  const n = Ht().indexOf(t);
  if (n < 0) throw new Error(`太乙干支序缺失：${t}`);
  const i = n + 1, s = re(e, 60);
  return e + (i - s + 60) % 60;
}
function ln(e, t, n, i, s) {
  if (e === "year") return Ge + i;
  if (e === "month") {
    const r = Kt.indexOf(s[1]) + 1;
    if (r === 0) throw new Error(`太乙月建地支无效：${s}`);
    const c = ce(t, n).year === ce(Ye(i)).year ? i : i - 1;
    return (Ge + c - 1) * 12 + 2 + r;
  }
  if (e === "day") {
    const r = I(t).hour === 23 ? 1 : 0, c = 708010920 + Se(t, 1900, 6, 19) + r;
    return cn(c, s);
  }
  const a = 708011105 + Se(t, 1900, 12, 21), u = Math.floor((I(t).hour + 1) / 2);
  return (a - 1) * 12 + u + 1;
}
function Ie(e) {
  var $e, ye;
  const { scope: t, year: n, date: i, termReferenceDate: s, ganZhi: a } = rn(e), u = ln(t, i, s, n, a), r = re(u, 360), c = re(u, 72), o = c - 1, m = an(t, s), $ = (m === "阳遁" ? ke : Ut)[o], p = (m === "阳遁" ? Vt : zt)[o], y = Wt[o], l = U($), d = U(p), T = U(y), A = a[1], G = (m === "阳遁" ? Qt : en)[A], v = U(G), [g, f, h] = (m === "阳遁" ? qt : Xt)[o], P = ne(g), F = ie(P), N = ne(f), k = ie(N), M = ne(h), X = ie(M), Je = Math.ceil(r / 72), Le = Math.ceil(r / 60), O = Pt({
    scope: t,
    ganZhi: a,
    accumulatedValue: u,
    taiyiPosition: $,
    taiyiPalace: l,
    wenChangPosition: p,
    wenChangPalace: d,
    shiJiPosition: y,
    shiJiPalace: T,
    lordCount: g,
    guestCount: f,
    lordGeneral: P,
    lordAssistant: F,
    guestGeneral: N,
    guestAssistant: k
  }), w = [];
  y === $ && w.push("掩：始击与太乙同宫，传统称客目掩太乙。");
  const he = [
    p === $ ? "文昌" : void 0,
    P === l ? "主大将" : void 0,
    F === l ? "主参将" : void 0,
    N === l ? "客大将" : void 0,
    k === l ? "客参将" : void 0
  ].filter((C) => C !== void 0);
  he.length > 0 && w.push(`囚：${he.join("、")}与太乙同宫。`);
  const b = te(g), E = te(f), _ = te(h);
  b && w.push(`主算 ${g} 为${b}。`), E && w.push(`客算 ${f} 为${E}。`), _ && w.push(`定算 ${h} 为${_}。`), (P === 5 || F === 5) && w.push("主大将或主参将居中宫。"), (N === 5 || k === 5) && w.push("客大将或客参将居中宫。");
  const Q = tn(O);
  w.push(Q);
  const me = Oe.map(({ branch: C, name: S }) => ({ branch: C, god: S })), J = le[l], H = z[t], Y = I(i), ee = `${Y.year}-${String(Y.month).padStart(2, "0")}-${String(Y.day).padStart(2, "0")} ${String(Y.hour).padStart(2, "0")}:${String(Y.minute).padStart(2, "0")}:${String(Y.second).padStart(2, "0")}`, R = I(s), L = e.termReferenceDate ? `${R.year}-${String(R.month).padStart(2, "0")}-${String(R.day).padStart(2, "0")} ${String(R.hour).padStart(2, "0")}:${String(R.minute).padStart(2, "0")}:${String(R.second).padStart(2, "0")}` : void 0, Me = jt({
    scope: t,
    dateTime: ee,
    termReferenceDateTime: L,
    ganZhi: a,
    accumulatedLabel: H.accumulated,
    accumulatedValue: u,
    entryYears: r,
    yuan: Je,
    ji: Le,
    yinYang: m,
    bureau: c,
    taiyiPosition: $,
    taiyiPalace: l,
    wenChangPosition: p,
    wenChangPalace: d,
    shiJiPosition: y,
    shiJiPalace: T,
    jiShenPosition: G,
    jiShenPalace: v,
    lordCount: g,
    guestCount: f,
    setCount: h,
    countNatures: {
      lord: b,
      guest: E,
      set: _
    },
    lordGeneral: P,
    lordAssistant: F,
    guestGeneral: N,
    guestAssistant: k,
    setGeneral: M,
    setAssistant: X,
    sixteenGods: me,
    conditions: O,
    model: we
  }), He = {
    lord: b,
    guest: E,
    set: _
  }, Be = nn({
    lordCount: g,
    guestCount: f,
    lordNature: b,
    guestNature: E,
    conditions: O
  }), Ke = O.threeGates.roles.filter((C) => C.usedForThreeGate).map((C) => {
    var S;
    return `${C.role}${(S = C.gate) != null ? S : "门位未定"}`;
  }).join("、"), Ze = (ye = ($e = O.threeGates.roles.find((C) => !C.usedForThreeGate)) == null ? void 0 : $e.gate) != null ? ye : "门位未定", Ue = [
    `门将阴阳和：${Q.replace(/。$/u, "")}`,
    "主门具（太乙、文昌未落开休生反为阻吉之限，实际门位见后）",
    `主门位：${Ke}`,
    `始击（客目）门位单列：${Ze}。`
  ].join("；"), Ve = [
    `【太乙神数 · ${H.title}】`,
    t === "year" ? `分析目标：${n}年年计。` : `分析目标：${ee}（东八区）起局的${H.title}盘。`,
    ...L ? [`节气与年月干支参照实际占时：${L}（东八区）。`] : [],
    `本计干支：${a}。`,
    `${m}第 ${c} 局。`,
    `核心宫位：太乙在${$}（第${l}宫，${J.gua}卦，${J.dir}，五行${J.wu}）；文昌（主目）在${p}（第${d}宫）；始击（客目）在${y}（第${T}宫）；计神在${G}（第${v}宫）。`,
    `主客定算：主算 ${g}${b ? `（${b}）` : ""}；客算 ${f}${E ? `（${E}）` : ""}；定算 ${h}${_ ? `（${_}）` : ""}。`,
    `大局攻守：${_e({ lordCount: g, guestCount: f, lordNature: b, guestNature: E })}。`,
    Ue,
    `将参：主大将${j(P)}、主参将${j(F)}；客大将${j(N)}、客参将${j(k)}；定大将${j(M)}、定参将${j(X)}。`,
    ...(() => {
      const C = w.filter(
        (S) => !/^(主算|客算|定算)\s*\d+\s*为/u.test(S) && S !== Q && S !== "主大将或主参将居中宫。" && S !== "客大将或客参将居中宫。"
      );
      return C.length ? [`判断：${C.join("；")}`] : [];
    })()
  ].join(`
`);
  return {
    scope: t,
    ganZhi: a,
    dateTime: ee,
    ...L ? { termReferenceDateTime: L } : {},
    accumulatedValue: u,
    accumulatedLabel: H.accumulated,
    entryYears: r,
    yinYang: m,
    bureau: c,
    taiyiPosition: $,
    taiyiPalace: l,
    taiyiGua: J.gua,
    taiyiDir: J.dir,
    wenChangPosition: p,
    wenChangPalace: d,
    shiJiPosition: y,
    shiJiPalace: T,
    jiShenPosition: G,
    jiShenPalace: v,
    lordCount: g,
    guestCount: f,
    setCount: h,
    countNatures: He,
    tacticGuidance: Be,
    lordGeneral: P,
    lordAssistant: F,
    guestGeneral: N,
    guestAssistant: k,
    setGeneral: M,
    setAssistant: X,
    sixteenGods: me,
    conditions: O,
    judgments: w,
    model: structuredClone(we),
    evidenceAnalysis: Me,
    prompt: Ve
  };
}
const un = { zhuke: { label: "主客定算法", category: "断法", task: "以主算、客算、定算及主客将参为核心，比较主客强弱、动静与攻守条件。", basis: "《太乙金镜式经》的主客定算与将参资料。" }, gongwei: { label: "宫位神将法", category: "断法", task: "结合太乙、文昌、始击、计神的落宫、阴阳遁和局数形成阶段局势判断。", basis: "《太乙金镜式经》的七十二局与神将落宫资料。" }, jisuan: { label: "积算十六神法", category: "断法", task: "以积年积数推步、十六神落宫及掩迫囚击等反证核验为主线。", basis: "《太乙金镜式经》积算推步与十六神临宫资料。" } }, hn = [{ id: "taiyi-accumulation-and-periods", book: "太乙金镜式经", chapter: "卷一·推上元积年、推入六纪三元法、推太乙所在法", summary: "岁计以统一的上元积年起算，按年递增或递减，再依周纪、纪法和元法取余定位入纪与太乙行宫。", application: "适用于已给出年计纪元、积年和周期口径的太乙盘；采用本次盘面所定纪元，并按相应计法核对行宫。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E5%A4%AA%E4%B9%99%E9%87%91%E9%8F%A1%E5%BC%8F%E7%B6%93_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%85%A8%E8%A6%BD", textType: "summary" }, { id: "taiyi-five-generals-host-guest", book: "太乙金镜式经", chapter: "推五将所主法", summary: "以五将及主客关系组织太乙式中的观察框架；该法原篇以军旅胜负为主要占例。", application: "适用于已给出太乙局式、五将与主客位置的占盘；按该盘配置和原篇所论占事范围取象。", sourceUrl: "https://www.shidianguji.com/zh/book/SK1615/chapter/1l9lir7w2l5ay", textType: "summary" }], be = {
  schools: un,
  classics: hn
}, mn = { year: "yearly", month: "monthly", day: "daily", hour: "hourly" }, V = {
  子: "地主（阳气初生，主生发修德、根基始立）",
  丑: "阳德（二阳渐长，主施恩布德、宽和协济）",
  艮: "和德（东北维神，主阴阳交合、止守修筑）",
  寅: "吕申（三阳开泰，主发号施令、经营开拓）",
  卯: "高丛（万物丛生，主生机条达、显露外张）",
  辰: "太阳（阳气盛张，主声势显赫、威严兴动）",
  巽: "大炅（东南维神，主燥烈光明、文书迅疾）",
  巳: "大神（纯阳临盛，主威权显达、大事兴举）",
  午: "大威（阳极生阴，主威猛刚决、刑威震慑）",
  未: "天道（阴气渐生，主顺时收敛、暗中运筹）",
  坤: "大武（西南维神，主武备变动、严整防卫）",
  申: "武德（金气司权，主刚断整肃、改革裁断）",
  酉: "太簇（万物敛熟，主聚敛更易、赏罚严明）",
  戌: "阴主（群阴用事，主闭藏潜伏、困顿谨守）",
  乾: "阴德（西北天门，主尊贵权威、潜德暗扶）",
  亥: "大义（终始交接，主大义归结、收敛蓄藏）"
};
function oe(e, t, n) {
  const i = t % 2 === 1 ? "单数阳算" : "偶数阴算", s = t >= 11 ? "长算（利缓图、深谋）" : "短算（利速决、浅攻）", a = [];
  return t < 10 && a.push("少十无天（天时或上层助力偏弱）"), t % 10 >= 1 && t % 10 < 5 && a.push("少五无地（地利或基层依托偏薄）"), t % 10 === 0 && a.push("零数无人（人事或协同助力偏弱）"), t >= 15 && t % 10 >= 5 && a.push("天地人三才俱足"), `${e}${t}：${i}、${s}${n ? `、${n}` : ""}${a.length ? `，${a.join("，")}` : ""}`;
}
function se(e) {
  const t = [];
  return e < 10 && t.push("无天"), e % 10 >= 1 && e % 10 < 5 && t.push("无地"), e % 10 === 0 && t.push("无人"), t.length ? t.join("、") : "三才俱足";
}
function $n(e) {
  var g, f;
  const { lordCount: t, guestCount: n, setCount: i } = e, s = t - n, a = s > 0 ? `主算（${t}）多于客算（${n}），主方算力领先 +${s}` : s < 0 ? `客算（${n}）多于主算（${t}），客方算力领先 +${-s}` : `主客算相等（同为 ${t}），双方算力持平`, u = i === t && i === n ? `定算${i}与主客同数` : i === t ? `定算${i}与主算同数` : i === n ? `定算${i}与客算同数` : i > Math.max(t, n) ? `定算${i}高于主客双方` : i < Math.min(t, n) ? `定算${i}低于主客双方` : `定算${i}介于主客之间`, r = [
    `主算${t}（${t >= 11 ? "长算" : "短算"}/${t % 2 === 1 ? "阳" : "阴"}/${se(t)}）`,
    `客算${n}（${n >= 11 ? "长算" : "短算"}/${n % 2 === 1 ? "阳" : "阴"}/${se(n)}）`,
    `定算${i}（${i >= 11 ? "长算" : "短算"}/${i % 2 === 1 ? "阳" : "阴"}/${se(i)}）`
  ], o = [
    { name: "主大将", palace: e.lordGeneral, side: "主" },
    { name: "主参将", palace: e.lordAssistant, side: "主" },
    { name: "客大将", palace: e.guestGeneral, side: "客" },
    { name: "客参将", palace: e.guestAssistant, side: "客" },
    { name: "定大将", palace: e.setGeneral, side: "定" },
    { name: "定参将", palace: e.setAssistant, side: "定" }
  ].filter((h) => h.palace === 5).map((h) => h.name), { threeGates: m, fiveGenerals: $, yinYangHarmony: p } = e.conditions, y = [];
  $.shiJiRelationToTaiyi === "同宫" ? y.push(`掩（始击${e.shiJiPosition}与太乙${e.taiyiPosition}同临第${e.taiyiPalace}宫）`) : $.shiJiRelationToTaiyi === "击" ? y.push(`击（始击${e.shiJiPosition}邻击太乙${e.taiyiPosition}）`) : $.shiJiRelationToTaiyi === "格" && y.push(`格（始击${e.shiJiPosition}对宫格太乙${e.taiyiPosition}）`), $.wenChangRelationToTaiyi === "同宫" ? y.push(`囚（文昌${e.wenChangPosition}与太乙${e.taiyiPosition}同临第${e.taiyiPalace}宫）`) : $.wenChangRelationToTaiyi === "迫" ? y.push(`迫（文昌${e.wenChangPosition}邻迫太乙${e.taiyiPosition}）`) : $.wenChangRelationToTaiyi === "格" && y.push(`对（文昌${e.wenChangPosition}对宫对太乙${e.taiyiPosition}）`);
  for (const h of $.relations)
    h.kind === "主客同宫关" ? y.push(`关（${h.left}与${h.right}同临第${h.leftPalace}宫）`) : h.kind === "客目/客将格" && h.left !== "始击" && y.push(`格（${h.left}第${h.leftPalace}宫格太乙第${h.rightPalace}宫）`);
  const l = `${m.status}（直门${m.directGate}；${m.roles.map((h) => {
    var P;
    return `${h.role}临${(P = h.gate) != null ? P : "中宫"}`;
  }).join("、")}${m.blockedRoles.length ? `；受阻：${m.blockedRoles.join("、")}` : ""}）`, d = p.pairFacts.filter((h) => h.matched).map((h) => h.role), T = p.pairFacts.filter((h) => !h.matched).map((h) => h.role), A = $.hostGuestElementRelation, G = A.complete ? `二目五行与日纳音：${A.relation}（${A.dayNayinSummary}）` : `二目五行：文昌${A.hostPosition}（${(g = A.hostElement) != null ? g : "待考"}）、始击${A.guestPosition}（${(f = A.guestElement) != null ? f : "待考"}）`, v = [
    `主客算力对比：${a}；${u}；结构：${r.join("；")}。`,
    `将神落宫与中宫状态：主大将${e.lordGeneral}宫/主参将${e.lordAssistant}宫，客大将${e.guestGeneral}宫/客参将${e.guestAssistant}宫，定大将${e.setGeneral}宫/定参将${e.setAssistant}宫；五将状态：${$.launched ? "五将已发" : "五将受阻未发"}；入中五宫：${o.length ? `${o.join("、")}落中宫受制` : "六将均未入中五宫"}。`,
    `格象叠加：${y.length ? `命中 ${y.length} 项——${y.join("；")}` : "未见掩、囚、迫、击、关、格、对"}。`,
    `受迫与助势条件：三门${l}；阴阳和——相和：${d.join("、") || "无"}，不和：${T.join("、") || "无"}；${G}。`
  ];
  return {
    diff: s,
    countCompare: a,
    setCompare: u,
    centerTrapped: o,
    patterns: y,
    fiveGeneralsLaunched: $.launched,
    threeGatesStatus: m.status,
    harmonyMatched: d,
    harmonyUnmatched: T,
    text: v.join(`
`)
  };
}
function yn(e) {
  var i, s, a, u, r, c, o;
  const t = [
    `太乙临${e.taiyiPosition}宫${(i = V[e.taiyiPosition]) != null ? i : ""}`,
    `文昌（主目）临${e.wenChangPosition}宫${(s = V[e.wenChangPosition]) != null ? s : ""}`,
    `始击（客目）临${e.shiJiPosition}宫${(a = V[e.shiJiPosition]) != null ? a : ""}`,
    `计神临${e.jiShenPosition}宫${(u = V[e.jiShenPosition]) != null ? u : ""}`
  ], n = [
    oe("主算", e.lordCount, (r = e.countNatures) == null ? void 0 : r.lord),
    oe("客算", e.guestCount, (c = e.countNatures) == null ? void 0 : c.guest),
    oe("定算", e.setCount, (o = e.countNatures) == null ? void 0 : o.set)
  ];
  return [
    `【四神所临十六神职司】
- ${t.join(`
- `)}`,
    `【主客定算三才与单双长短】
- ${n.join(`
- `)}`
  ].join(`

`);
}
async function q(e, t) {
  var r, c;
  const n = (r = e.scope) != null ? r : "year", i = n === "year" ? void 0 : new Date((c = e.date) != null ? c : t), s = i && e.timeStandard === "true-solar" ? (await import("./true-solar-B98BZutj.js")).trueSolarTime(i, e.longitude) : void 0, a = n === "year" ? { scope: n, year: e.year, ...e.ganZhi ? { ganZhi: e.ganZhi } : {} } : { scope: n, date: i.toISOString(), ...e.ganZhi ? { ganZhi: e.ganZhi } : {}, ...e.timeStandard ? { timeStandard: e.timeStandard } : {}, ...e.longitude !== void 0 ? { longitude: e.longitude } : {} }, u = Ie(n === "year" ? { scope: n, year: e.year, ganZhi: e.ganZhi } : { scope: n, date: s ? new Date(s.effectiveTimestamp) : i, ...s ? { termReferenceDate: i } : {}, ganZhi: e.ganZhi });
  return { input: a, result: u, correction: s };
}
function ue(e, t, n, i, s) {
  const a = mn[e.scope];
  if (n != null && n.scope && n.scope !== a) throw new Error("提示词时间范围与太乙计式不一致。");
  const u = nt("taiyi", { ...n, scope: a }), r = it(n == null ? void 0 : n.schools, be.schools), c = n != null && n.includeClassics ? be.classics.map((l) => `《${l.book}》·${l.chapter}：${l.summary}
适用条件：${l.application}`).join(`
`) : "", o = e.evidenceAnalysis, m = [
    "太乙",
    "文昌",
    "始击",
    ...e.lordGeneral ? ["主将"] : [],
    ...e.guestGeneral ? ["客将"] : [],
    ...e.lordAssistant === 5 || e.lordAssistant === e.taiyiPalace ? ["主参"] : [],
    ...e.guestAssistant === 5 || e.guestAssistant === e.taiyiPalace ? ["客参"] : [],
    "计神"
  ], $ = n != null && n.includeClassics ? at(ct(m), "典籍片段") : "", p = rt("taiyi", e, t);
  return { text: [
    p.length ? `【局势要点】
${p.join(`
`)}` : "",
    s ? `【时间】
经度 ${s.longitude}°；经度修正 ${s.longitudeCorrectionMinutes.toFixed(3)} 分钟，均时差 ${s.equationOfTimeMinutes.toFixed(3)} 分钟；日时按真太阳时钟表，节气、年月及阴阳遁按实际起局时刻。提示词时间：${i}。` : `【时间】
提示词时间：${i}。`,
    e.prompt,
    yn(e),
    `【主客算与将神制衡关系】
${$n(e).text}`,
    `【模型口径】
${e.model.precision}`,
    `【计算与条件】
${o.calculationSteps.filter((l) => !["taiyi:calculation:three-gates", "taiyi:calculation:five-generals", "taiyi:calculation:yinyang-harmony"].includes(l.key)).map((l) => l.promptText).join("；")}`,
    ...(() => {
      const l = o.counterEvidenceFacts.filter(
        (d) => !/^未见(?:掩|囚|主将参中宫|客将参中宫)/u.test(d.promptText) && !/^三门条件已命中/u.test(d.promptText)
      );
      return l.length ? [`【反证】
${l.map((d) => d.promptText).join("；")}`] : [];
    })(),
    u ? `【解读选择】
${u.section}` : "",
    ot(st(e, n == null ? void 0 : n.schools)),
    r,
    c ? `【经典依据】
${c}` : "",
    $,
    `【任务】
依据本计积数、主客定算、宫位及门将条件回应问题，分别说明支持、反证、成立条件与适用边界。${u ? `
${u.task}` : ""}
传统模型和条件不能直接证明现实胜负、成功率或唯一应期。`,
    `【问题】
${t}`
  ].filter(Boolean).join(`

`) };
}
function pn(e) {
  const { dateTime: t, termReferenceDateTime: n, prompt: i, evidenceAnalysis: s, ...a } = e;
  return JSON.stringify(a);
}
async function je(e, t) {
  var r;
  const { start: n, end: i } = lt(e, "太乙");
  if (((r = t.scope) != null ? r : "year") === "year" || t.date || t.year !== void 0) throw new Error("太乙范围起局仅支持不指定单一日期的月、日、时计。");
  const u = (await ut({ start: n, end: i }, t, { label: "太乙", calculate: async (c) => {
    const o = new Date(c), m = await q({ ...t, date: o.toISOString() }, o.toISOString());
    if (e.pillars) {
      const $ = m.correction ? new Date(m.correction.effectiveTimestamp) : o, p = fe($).ganzhi, y = fe(o).ganzhi, l = { ...p, year: y.year, month: y.month };
      ht(e.pillars, l, "太乙");
    }
    return m;
  }, fingerprint: (c) => pn(c.result) })).map(({ startTimestamp: c, endTimestamp: o, endExclusive: m, first: $ }) => {
    const { prompt: p, ...y } = $.result;
    return { startTimestamp: c, endTimestamp: o, endExclusive: m, chart: y };
  });
  return { kind: "range", input: { range: e, taiyi: t }, source: { startTimestamp: n, endTimestamp: i, endExclusive: !0, timezone: "UTC+08:00" }, status: u.length === 1 ? "stable" : "conditional", branches: u };
}
async function De(e, t, n, i) {
  const s = (c) => `${new Date(c + 288e5).toISOString().slice(0, 19).replace("T", " ")}（北京时间）`, a = await Promise.all(e.branches.map(async (c, o) => {
    const { result: m, correction: $ } = await q({ ...e.input.taiyi, date: new Date(c.startTimestamp).toISOString() }, i);
    return `【分支 ${o + 1}】
${s(c.startTimestamp)} 至 ${s(c.endTimestamp)}（起点含、终点不含）；以下盘面时间为该分支起点的代表时刻。
${ue(m, t, n, i, $).text}`;
  })), u = e.input.taiyi.timeStandard === "true-solar" ? `真太阳时（经度 ${e.input.taiyi.longitude}°）` : "北京时间";
  return { text: [
    `【时间范围】
${s(e.source.startTimestamp)} 至 ${s(e.source.endTimestamp)}（起点含、终点不含）；按${u}计算日时，节气与阴阳遁按实际起局时刻。`,
    ...a,
    `【范围任务】
分别比较各分支的共同点和差异，结论须标明适用时间段；不能把某一分支起点当作确定起局时刻。`
  ].join(`

`) };
}
function Ee(e) {
  return { ...e, branches: e.branches.map((t) => {
    const { evidenceAnalysis: n, ...i } = t.chart;
    return { ...t, chart: i };
  }) };
}
async function wn(e, t, n) {
  if (!e || typeof e != "object" || !t.range) throw new Error("太乙范围结果缺少有效区间。");
  const i = e;
  if (i.kind !== "range" || !i.input || !Array.isArray(i.branches)) throw new Error("太乙范围结果缺少原始输入或分支。");
  const s = await je(t.range, t.taiyi);
  if (!ve(Ee(i), Ee(s))) throw new Error("太乙范围结果与原始输入不一致。");
  return De(s, t.question, t.prompt, n);
}
async function Sn(e, t) {
  if (e.range) {
    const r = await je(e.range, e.taiyi);
    return {
      data: r,
      summary: { title: "太乙神数范围起局", tags: [r.status === "stable" ? "盘面稳定" : "条件分支", `${r.branches.length} 段`], lines: r.branches.map((c, o) => `分支 ${o + 1}：${new Date(c.startTimestamp).toISOString()} 至 ${new Date(c.endTimestamp).toISOString()}（终点不含）；${c.chart.yinYang}${c.chart.bureau}局`) },
      prompt: await De(r, e.question, e.prompt, t)
    };
  }
  const { input: n, result: i, correction: s } = await q(e.taiyi, t), { prompt: a, ...u } = i;
  return {
    data: { input: n, chart: u },
    summary: { title: `太乙神数${{ year: "年计", month: "月计", day: "日计", hour: "时计" }[i.scope]}`, tags: [`${i.yinYang}${i.bureau}局`, `太乙：${i.taiyiPosition}`], lines: [`主算${i.lordCount}、客算${i.guestCount}、定算${i.setCount}`] },
    prompt: ue(i, e.question, e.prompt, t, s)
  };
}
async function In(e, t, n) {
  var m;
  if (((m = t.taiyi.scope) != null ? m : "year") !== "year" && !t.taiyi.date) throw new Error("太乙结果缺少原始起局时刻。");
  const { result: i, correction: s } = await q(t.taiyi, n);
  if (!e.chart || typeof e.chart != "object" || Array.isArray(e.chart)) throw new Error("太乙结果缺少盘面。");
  const { evidenceAnalysis: a, ...u } = e.chart, { evidenceAnalysis: r, prompt: c, ...o } = i;
  if (!ve(u, o)) throw new Error("太乙盘面与计式或起局资料不一致。");
  return ue(i, t.question, t.prompt, n, s);
}
export {
  $n as analyzeTaiyiRelations,
  je as generateTaiyiRange,
  In as promptForTaiyi,
  wn as promptForTaiyiRange,
  Sn as taiyi
};
