import { s as un } from "./json-value-BssMKh1L.js";
import { b as _e } from "./defaults-Cl9WzkM4.js";
import { e as je, u as dn, p as $n, f as ve, s as hn, a as mn, v as Ye, d as gn, w as fn, x as pn, y as yn, z as bn, A as jn } from "./pillars-C8OP5cue.js";
import { c as vn, l as Tn, b as Sn, f as xn } from "./fortune-DWTL6lc-.js";
import { c as Gn, a as wn, d as Mn, f as En } from "./unknown-time-uDIn9bNz.js";
import { i as Cn, g as Fe, h as Pn } from "./fortune-scope-Dc5KvWtc.js";
import { A as Rn, K as zn, z as Bn, B as kn, I as Vn, M as An, w as Yn, y as We, x as Fn } from "./calendar-B2sdi6Qs.js";
import { f as Wn } from "./school-algorithms-DDyF6Sar.js";
import { k as De, f as Ze, d as Dn, s as Zn, g as Ln, b as On, e as Un } from "./situation-digest-B3lJx-Uw.js";
import { s as Hn, f as Le, a as Oe } from "./useful-strategy-Cm0WKeRO.js";
import { r as In, f as _n } from "./daily-range-B7wVgKZ8.js";
import { c as Ue } from "./ziwei-DHrjizXe.js";
const X = { year: "年", month: "月", day: "日", hour: "时" }, ue = /* @__PURE__ */ new Set(["day", "hour"]), Nn = /* @__PURE__ */ new Set(["year", "month"]), Se = /* @__PURE__ */ new Set(["日主", "比肩", "劫财", "正印", "偏印", "食神", "伤官"]), me = /* @__PURE__ */ new Set(["正财", "偏财", "正官", "七杀"]), de = /* @__PURE__ */ new Set(["日主", "比肩", "劫财", "正印", "偏印"]), Ge = /* @__PURE__ */ new Set(["正财", "偏财"]), Ne = /* @__PURE__ */ new Set(["正官", "七杀"]), Xe = /* @__PURE__ */ new Set(["食神", "伤官"]), qe = /* @__PURE__ */ new Set(["正印", "偏印"]), Te = /* @__PURE__ */ new Set(["辰", "戌", "丑", "未"]), He = { 辰: "水库", 戌: "火库", 丑: "金库", 未: "木库" }, Xn = { 辰: "戌", 戌: "辰", 丑: "未", 未: "丑" }, Je = Bn, qn = kn, Ke = Rn, Jn = An, Qe = zn, Kn = Vn;
function ae(e, a = 10, t = 98) {
  return Math.max(a, Math.min(t, Math.round(e)));
}
function en(e) {
  return e.strength.element || e.pillars.day.stemElement || Je[e.pillars.day.gan] || "木";
}
function nn(e) {
  const a = [Jn[e], e].filter(Boolean), t = [Ke[e], Qe[e], Kn[e]].filter(Boolean);
  return { support: a, drain: t };
}
function tn(e) {
  const a = /* @__PURE__ */ new Set();
  for (const t of ["year", "month", "day", "hour"]) {
    const i = e.pillars[t], o = i.stemElement || Je[i.gan], c = i.branchElement || qn[i.zhi];
    o && a.add(o), c && a.add(c);
  }
  return a;
}
function sn(e) {
  var c;
  const a = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), i = {}, o = (n) => {
    var r;
    !n || n === "日主" || (t.add(n), i[n] = ((r = i[n]) != null ? r : 0) + 1);
  };
  for (const n of ["year", "month", "day", "hour"]) {
    const r = e.pillars[n];
    n !== "day" && r.tenGod && (a.add(r.tenGod), o(r.tenGod));
    const l = (c = r.hiddenStems[0]) == null ? void 0 : c.tenGod;
    l && o(l);
  }
  return { stems: a, all: t, counts: i };
}
function Qn(e) {
  return Se.has(e) ? "体" : me.has(e) ? "用" : "未知";
}
function Ie(e) {
  const a = [];
  return e.some((t) => Ge.has(t.tenGod)) && a.push("财库"), e.some((t) => Ne.has(t.tenGod)) && a.push("官杀库"), e.some((t) => qe.has(t.tenGod)) && a.push("印库"), e.some((t) => Xe.has(t.tenGod)) && a.push("食伤库"), a.length ? a.join("/") : "比劫土库";
}
function et(e) {
  var J, oe;
  const a = [], t = [], i = [], o = [], c = [];
  for (const d of ["year", "month", "day", "hour"]) {
    const k = e.pillars[d], F = (oe = (J = k.hiddenStems[0]) == null ? void 0 : J.tenGod) != null ? oe : "", O = `${X[d]}柱${k.ganZhi}(${k.tenGod}${F ? `/支${F}` : ""})`;
    ue.has(d) ? (a.push(O), d !== "day" && me.has(k.tenGod) && c.push(`${X[d]}干${k.tenGod}`), me.has(F) && c.push(`${X[d]}支${F}`)) : t.push(O), d !== "day" && Se.has(k.tenGod) && i.push(`${X[d]}干${k.tenGod}`), d !== "day" && me.has(k.tenGod) && o.push(`${X[d]}干${k.tenGod}`), Se.has(F) && i.push(`${X[d]}支${F}`), me.has(F) && o.push(`${X[d]}支${F}`);
  }
  const n = [], r = [], l = [], $ = [], f = [], w = [];
  let x = 0, R = !1, p = 30;
  for (const d of e.natalFacts.relations) {
    if (![
      "六合",
      "六冲",
      "六害",
      "相刑",
      "天干五合",
      "天干相冲",
      "生地半合",
      "墓地半合",
      "三合局",
      "三会局"
    ].includes(d.name))
      continue;
    const k = d.positions.some((C) => ue.has(C)), F = d.positions.some((C) => Nn.has(C)), O = k && F ? "主宾联动" : k ? "主位内做功" : "宾位互作用";
    k && F && (x += 1);
    const ee = d.name === "天干五合" || d.name === "天干相冲", q = d.positions.map((C) => {
      var W, K;
      const A = e.pillars[C], y = ee ? A.tenGod : (K = (W = A.hiddenStems[0]) == null ? void 0 : W.tenGod) != null ? K : "";
      return { pos: C, isHost: ue.has(C), god: y, role: Qn(y), val: ee ? A.gan : A.zhi };
    }), ie = d.name === "六冲" && d.values.some((C) => Te.has(C)) ? "·冲开墓库" : "", U = d.positions.map((C) => X[C]).join("");
    n.push(`${U}${d.values.join("")}${d.name}(${O}${ie})`);
    const re = q.some((C) => C.role === "体"), ne = q.some((C) => C.role === "用");
    if (["六合", "天干五合", "生地半合", "墓地半合", "三合局", "三会局"].includes(d.name))
      if (k && F) {
        const C = q.filter((y) => !y.isHost && y.role === "用"), A = q.filter((y) => y.isHost && y.role === "用");
        C.length > 0 ? (R = !0, p += 15, l.push(`主位合取宾位${C.map((y) => y.god).join("、")}(${U}${d.values.join("")}${d.name})`)) : A.length > 0 ? (p -= 10, w.push(`宾位合分主位${A.map((y) => y.god).join("、")}(${U}${d.values.join("")}${d.name})`), l.push(`宾位合动主位${A.map((y) => y.god).join("、")}(${U}${d.values.join("")}${d.name}，防分夺外流)`)) : (p += 6, l.push(`主宾合气(${U}${d.values.join("")}${d.name})`));
      } else k && ne && (p += 12, l.push(`主位自合得用(${U}${d.values.join("")}${d.name})`));
    if (d.name === "六害") {
      const C = q.filter((y) => y.isHost && y.role === "体"), A = q.filter((y) => !y.isHost && y.role === "用");
      k && F && C.length > 0 && A.length > 0 ? (R = !0, p += 16, $.push(`主位体神穿制宾位${A.map((y) => y.god).join("、")}(${U}${d.values.join("")}穿，制用快而带折损)`)) : k && F && C.length > 0 ? (p -= 15, w.push(`宾位${U}${d.values.join("")}相穿伤及主位体神，防反制`)) : re && ne && (p += 8, $.push(`${O}穿制(${U}${d.values.join("")}害)`));
    }
    if (["六冲", "相刑", "天干相冲"].includes(d.name)) {
      if (re && ne) {
        const C = q.filter((y) => y.isHost && y.role === "用"), A = q.filter((y) => !y.isHost && y.role === "用");
        k && A.length > 0 ? (R = !0, p += 18, r.push(`主位冲刑制宾位${A.map((y) => y.god).join("、")}(${U}${d.values.join("")}${d.name})`)) : k && C.length > 0 && F ? (p -= 15, w.push(`宾位${U}${d.values.join("")}${d.name}冲动主位财官，须防动摇`)) : (p += 10, r.push(`${O}制用(${U}${d.values.join("")}${d.name})`));
      }
      if (d.name === "六冲" || d.name === "相刑")
        for (const C of d.positions) {
          const A = e.pillars[C].zhi;
          if (!Te.has(A)) continue;
          const y = Ie(e.pillars[C].hiddenStems), W = ue.has(C) ? "主位" : "宾位";
          y.includes("财库") || y.includes("官杀库") ? (ue.has(C) || k ? (R = !0, p += 20) : p += 10, f.push(`${X[C]}支${A}(${W}${He[A]}/${y})逢${d.name}开库得财官`)) : (p += 8, f.push(`${X[C]}支${A}(${W}${He[A]}/${y})逢${d.name}开库引动`));
        }
    }
  }
  const M = [];
  for (const d of ["year", "month", "day", "hour"]) {
    const k = e.pillars[d].zhi;
    if (!Te.has(k)) continue;
    if (!e.natalFacts.relations.some(
      (O) => (O.name === "六冲" || O.name === "相刑") && O.positions.includes(d)
    )) {
      const O = Ie(e.pillars[d].hiddenStems), ee = ue.has(d) ? "主位" : "宾位";
      p += 3, M.push(
        `${X[d]}支${k}(${ee}${O}闭藏，待岁运见${Xn[k]}冲开)`
      );
    }
  }
  const { all: P } = sn(e), g = [];
  [...Ne].some((d) => P.has(d)) && [...qe].some((d) => P.has(d)) && (p += 12, g.push("官杀生印→印生身（化官杀归主，温和持久）")), [...Xe].some((d) => P.has(d)) && [...Ge].some((d) => P.has(d)) && (p += 12, g.push("食伤生财（以体生用，主技艺/经营求财）")), c.length > 0 && (p += 8);
  const u = ae(p, 10, 98), b = [];
  r.length && b.push(`制用：${r.slice(0, 3).join("、")}`), $.length && b.push(`穿制：${$.slice(0, 2).join("、")}`), l.length && b.push(`合用：${l.slice(0, 3).join("、")}`), g.length && b.push(`化用：${g.join("、")}`), f.length && b.push(`开库：${[...new Set(f)].slice(0, 3).join("、")}`), M.length && b.push(`闭库待开：${M.slice(0, 2).join("、")}`);
  const T = f.some((d) => d.includes("财官")), B = w.length >= 2 && !R ? "宾反制主（防损耗）" : T ? "主位开财官库做功" : r.length > 0 || $.length > 0 ? "以体冲穿制用做功" : l.some((d) => d.includes("主位合取") || d.includes("自合得用")) ? "以体合用做功" : g.length > 0 ? "化用流通做功" : w.length > 0 ? "宾反制主（局部受扰）" : "平缓流通/待岁运引动", v = (r.length > 0 ? 1 : 0) + ($.length > 0 ? 1 : 0) + (l.length > 0 ? 1 : 0) + (g.length > 0 ? 1 : 0) + (f.length > 0 ? 1 : 0);
  let m = "偏低";
  (R || T) && v >= 2 && w.length === 0 ? m = "高" : (R || c.length > 0 || v >= 2 || x > 0) && (m = "中");
  const j = u >= 80 ? "高效率做功（主位强收宾用，富贵层次偏高）" : u >= 60 ? "中上效率做功（路径清晰，实干累积成势）" : u >= 42 ? "中等做功（局部得用，须借大运流年加力）" : "做功偏弱或见反制（宜守成避险、待岁运开库合冲）", S = c.length ? `主位自坐${c.slice(0, 3).join("、")}${R ? "且主宾联动取宾位财官" : ""}` : R ? "主位虽未自坐财官，但通过合冲穿开库将宾位财官收归主位" : "主位暂未直接占财官，亦乏强力收宾路径，须借大运流年合冲引动做功", V = w.length ? `；反制警示：${w.slice(0, 2).join("、")}` : "", Z = [];
  return T && Z.push("冲刑开财官墓库做功"), r.length && Z.push(`制用路径${r.length}条`), $.length && Z.push(`穿制路径${$.length}条`), l.some((d) => !d.includes("防分夺")) && Z.push("合用收宾/自合得用"), g.length && Z.push(g.join("、")), c.length && Z.push(`主位坐${c.slice(0, 2).join("、")}`), {
    findings: [
      `宾位[年月]：${t.join("、")}；主位[日时]：${a.join("、")}`,
      `体用归属：体（日主/印/比/食伤）=${i.slice(0, 6).join("、") || "无显"}；用（财/官杀）=${o.slice(0, 6).join("、") || "无显"}`,
      `做功路径候选：${n.slice(0, 8).join("；") || "未见典型合冲穿刑做功，宜察生克流通"}`,
      `做功方式与墓库：${b.join("；") || "未见明显制化合穿开库，属平缓流通结构"}`,
      `盲派断语要点：做功效率「${m}」；主位得用判断：${S}${V}；做功量化：${u}/100（主轴：${B}）`
    ],
    structuredVerdict: {
      stance: `盲派做功·${B}（效率${m}）`,
      primaryFocus: "宾主宫位、体用制化合穿与墓库开合效率",
      favorableSignals: Z.length ? Z : ["原局做功平缓，待岁运合冲引动"],
      riskSignals: w.length ? w : M.length ? [`墓库闭藏待冲：${M[0]}`] : [],
      score: u,
      keyConclusion: `做功分${u}/100，主轴「${B}」，层次定性：${j}。`
    }
  };
}
function nt(e) {
  var ee, q, ie, U, re, ne, C, A;
  const a = new Set(e.pillars.day.voidBranches), t = new Set(e.pillars.year.voidBranches), i = [], o = a.has(e.pillars.month.zhi), c = a.has(e.pillars.year.zhi), n = a.has(e.pillars.hour.zhi);
  for (const y of ["year", "month", "day", "hour"]) {
    const W = e.pillars[y].zhi;
    a.has(W) ? i.push(`${X[y]}支${W}(日空)`) : t.has(W) && i.push(`${X[y]}支${W}(年空)`);
  }
  const r = new Map(e.natalFacts.roots.map((y) => [y.position, y.status])), l = e.natalFacts.roots.filter((y) => y.status.includes("无根") || y.status.includes("虚浮")).map((y) => `${X[y.position]}干${y.stem}(${y.status})`), $ = en(e), { support: f, drain: w } = nn($), x = ["身强", "偏强", "极强"].includes(e.strength.status), R = ["身弱", "偏弱", "极弱"].includes(e.strength.status), p = ((ee = r.get("month")) != null ? ee : "").includes("无根"), M = ((q = r.get("hour")) != null ? q : "").includes("无根"), P = a.has(e.pillars.day.zhi) || t.has(e.pillars.day.zhi), g = (U = (ie = e.pillars.year.hiddenStems[0]) == null ? void 0 : ie.tenGod) != null ? U : "", u = (ne = (re = e.pillars.day.hiddenStems[0]) == null ? void 0 : re.tenGod) != null ? ne : "", b = (A = (C = e.pillars.month.hiddenStems[0]) == null ? void 0 : C.tenGod) != null ? A : "";
  let T, B = !1;
  const v = [];
  if (o) {
    const y = de.has(g), W = de.has(u), K = de.has(e.pillars.month.tenGod), te = de.has(e.pillars.hour.tenGod);
    let I = 0;
    I += y ? 2.2 : -2.2, I += P ? W ? 0.5 : -0.5 : W ? 1.4 : -1.4, I += K ? 0.5 : -0.5, I += n ? te ? 0.5 : -0.5 : te ? 1 : -1, T = I >= 0.8 ? "新派身旺" : I <= -0.8 ? "新派身弱" : "新派中和", B = x && T === "新派身弱" || R && T === "新派身旺";
    const le = y ? "生扶日主（增旺倾向）" : "克泄耗日主（减力倾向）";
    v.push(
      `月支${e.pillars.month.zhi}落日空：新派以月令空亡不决定旺衰，改以年支${e.pillars.year.zhi}(${g})论旺衰，年支表现为${le}→新派重算旺衰为「${T}」${B ? `（较传统「${e.strength.status}」发生旺衰反转！）` : ""}`
    );
  } else {
    const y = de.has(b) || e.strength.month.commanderEffect.includes("生") || e.strength.month.commanderEffect.includes("比");
    x ? T = "新派身旺" : R ? T = "新派身弱" : T = y ? "新派身旺" : "新派中和", v.push(
      `月支${e.pillars.month.zhi}未落日空，旺衰仍以月令（${e.strength.month.season}）为第一权重→新派定性为「${T}」`
    );
  }
  c && v.push(`年支${e.pillars.year.zhi}落日空：祖业/外缘根基减力，年干实效打折`), n && v.push(`时支${e.pillars.hour.zhi}落日空：时干虚实易变，晚运与成果落位须待岁运填实`), t.has(e.pillars.day.zhi) && v.push(`日支${e.pillars.day.zhi}落年空（互换空亡）：配偶宫与日主坐下之气带虚象，易触发反断`);
  const m = T === "新派身旺", j = T === "新派身弱", S = [], V = [], Z = [], J = (y, W, K, te) => {
    const I = de.has(W), le = I ? "生扶日主" : "克泄耗日主";
    let ce = "中性待岁运定喜忌", s = "中性";
    m ? (s = I ? "忌神" : "用神", ce = I ? "紧贴为忌神（增旺助身）" : "紧贴为用神（泄耗克身）") : j && (s = I ? "用神" : "忌神", ce = I ? "紧贴为用神（直接助身）" : "紧贴为忌神（直接耗克）");
    const h = [];
    return K && h.push("坐空减力/防反断"), te && h.push("虚浮无根/待岁运变实"), K || te ? Z.push(`${y}(${W}·原判${s}，因${K ? "坐空" : "虚浮"}带反断倾向)`) : s === "用神" ? S.push(`${y}(${W}·紧贴实用)`) : s === "忌神" && V.push(`${y}(${W}·紧贴实忌)`), `${y}[${W}·${le}→${ce}${h.length ? `；${h.join("，")}` : ""}]`;
  }, oe = [
    J(`月干${e.pillars.month.gan}`, e.pillars.month.tenGod, o, p),
    J(`日支${e.pillars.day.zhi}`, u, P, !1),
    J(`时干${e.pillars.hour.gan}`, e.pillars.hour.tenGod, n, M)
  ], d = [];
  l.length > 0 && d.push(`虚干（${l.join("、")}）在原局力弱，须待大运流年见同气实神时方显吉凶`), (o || P || n) && d.push("空亡宫位易触发新派反断（原局忌神受制反作吉论，用神受制反作凶论）"), d.length || d.push("天干皆有根且紧贴宫位未落空亡，以正断生克为主，岁运再察干支虚实转换");
  const k = m ? w : j ? f : [...f.slice(0, 1), ...w.slice(0, 1)], F = ae(
    56 + S.length * 10 - V.length * 9 - Z.length * 4 + (B ? -3 : 3)
  ), O = `${T}·喜${k.join("、")}${o ? "（月空改看年支）" : ""}`;
  return {
    findings: [
      `紧贴作用链：月干${e.pillars.month.gan}(${e.pillars.month.tenGod})、日支${e.pillars.day.zhi}(${u})、时干${e.pillars.hour.gan}(${e.pillars.hour.tenGod})直接紧贴日主`,
      `紧贴三字喜忌：${oe.join("；")}`,
      `旬空落支：${i.join("、") || "四柱地支未落入日/年旬空"}（${v.join("；")}）`,
      `天干虚实（百神论参考）：${l.join("、") || "所透天干均见同气藏干"}；反断提示：${d.join("；")}`
    ],
    structuredVerdict: {
      stance: O,
      primaryFocus: o ? "月令空亡改看年支重算与紧贴三字反断" : "紧贴三字用忌与天干虚实转换",
      favorableSignals: [
        `新派喜用五行：${k.join("、")}`,
        ...S
      ],
      riskSignals: [
        ...V,
        ...Z,
        ...B ? [`月空改看年支导致旺衰与传统「${e.strength.status}」反转`] : []
      ],
      score: F,
      keyConclusion: `${O}；紧贴实用${S.length}字、实忌${V.length}字、虚空反断${Z.length}字（评分${F}/100）。`
    }
  };
}
function tt(e, a) {
  return a ? { mode: "顺势特殊格", xiangshen: ["顺势五行"], breakers: ["逆势冲克五行"], rescues: ["通关转化之神"] } : e.includes("正官") ? { mode: "顺用", xiangshen: ["正财", "偏财", "正印", "偏印"], breakers: ["伤官", "七杀"], rescues: ["正印", "偏印", "食神"] } : e.includes("七杀") || e.includes("偏官") ? { mode: "逆用", xiangshen: ["食神", "正印", "偏印"], breakers: ["正财", "偏财"], rescues: ["正印", "偏印", "比肩", "劫财"] } : e.includes("正财") || e.includes("偏财") ? { mode: "顺用", xiangshen: ["食神", "伤官", "正官"], breakers: ["比肩", "劫财"], rescues: ["正官", "食神", "伤官"] } : e.includes("正印") ? { mode: "顺用", xiangshen: ["正官", "七杀", "比肩", "劫财"], breakers: ["正财", "偏财"], rescues: ["正官", "比肩", "劫财"] } : e.includes("偏印") || e.includes("枭") ? { mode: "逆用", xiangshen: ["偏财", "正财", "正官"], breakers: ["食神"], rescues: ["偏财", "正财"] } : e.includes("食神") ? { mode: "顺用", xiangshen: ["正财", "偏财", "比肩"], breakers: ["偏印"], rescues: ["偏财", "正财"] } : e.includes("伤官") ? { mode: "逆用", xiangshen: ["正印", "偏印", "正财", "偏财"], breakers: ["正官"], rescues: ["正财", "偏财", "正印"] } : e.includes("刃") || e.includes("劫财") ? { mode: "月外取用", xiangshen: ["七杀", "正官"], breakers: ["比肩", "劫财"], rescues: ["七杀", "正官", "食神"] } : { mode: "月外取用", xiangshen: ["正官", "七杀", "正财", "偏财", "食神", "伤官"], breakers: ["比肩", "劫财"], rescues: ["正官", "七杀", "食神"] };
}
function st(e, a) {
  var u, b, T, B, v, m;
  const t = e.patternOverview.source !== "普通月令取格候选", i = t ? e.patternOverview.pattern : e.ordinaryPattern.candidate, o = tt(i, t), { stems: c, all: n } = sn(e), r = t ? e.usefulGod.favorableWuxing.length ? e.usefulGod.favorableWuxing.map((j) => `顺势${j}`) : ["顺势流通"] : o.xiangshen.filter((j) => n.has(j)), l = t ? r : o.xiangshen.filter((j) => c.has(j)), $ = (B = (T = (b = (u = e.patternEvidence) == null ? void 0 : u.decision) == null ? void 0 : b.breakers) == null ? void 0 : T.filter((j) => j.effective)) != null ? B : [], f = t ? [] : o.breakers.filter((j) => !(!n.has(j) || o.mode === "月外取用" && r.length > 0 || (i.includes("七杀") || i.includes("偏官")) && Ge.has(j) && (n.has("正印") || n.has("偏印")))), w = t ? [] : [...new Set(
    f.flatMap((j) => i.includes("正官") && j === "伤官" ? ["正印", "偏印"].filter((S) => n.has(S)) : i.includes("正官") && j === "七杀" ? ["食神"].filter((S) => n.has(S)) : o.rescues.filter((S) => n.has(S) && !f.includes(S)))
  )], x = $.some((j) => j.repairStatus.includes("未救") || j.repairStatus.includes("无救")), R = $.length > 0 && !x;
  let p, M;
  x || f.length > 0 && w.length === 0 ? (p = "破格待救", M = ae(38 - f.length * 5 - $.length * 4 + (l.length > 0 ? 6 : 0))) : R || f.length > 0 && w.length > 0 ? (p = "破格有救", M = ae(62 + w.length * 4 - f.length * 3)) : l.length > 0 || t && ((m = (v = e.usefulGod.tradeoffAnalysis) == null ? void 0 : v.followEdgeAssessment) == null ? void 0 : m.kind) !== "假从/从格边缘" ? (p = "上格清纯", M = ae(84 + Math.min(10, l.length * 4))) : (p = "成格微瑕", M = ae(68 + r.length * 3));
  const P = $.length ? `有效破格项：${$.map((j) => `${j.label}(救应${j.repairStatus})`).join("、")}` : f.length ? `格局破忌：见${f.join("、")}${w.length ? `（幸有${w.join("、")}救应）` : "（缺显性救应）"}` : "未见明透有效破格项", g = r.length ? `相神护格：${r.join("、")}${l.length ? `（明透${l.join("、")}）` : "（藏支待透）"}` : `相神（需${o.xiangshen.slice(0, 3).join("/")}）原局未显，待岁运引出`;
  return {
    findings: [
      `月令取格：${e.ordinaryPattern.candidate}（${e.ordinaryPattern.source}·${e.ordinaryPattern.selectedStem}；${o.mode}）`,
      `路线总序：${e.patternOverview.pattern}（${e.patternOverview.source}）；${P}`,
      `格局成败等级「${p}」（${M}/100）：${g}`,
      `格局与扶抑调候权衡：${a.patternView}；${a.priorityRule}`
    ],
    structuredVerdict: {
      stance: `${i}（${o.mode}）·${p}`,
      primaryFocus: "月令立格、相神护格与破格救应成败",
      favorableSignals: [
        ...r.length ? [`格局相神：${r.join("、")}`] : [],
        ...w.length && f.length ? [`救应之神：${w.join("、")}`] : []
      ],
      riskSignals: [
        ...f.length ? [`破格忌神：${f.join("、")}`] : [],
        ...$.map((j) => `${j.label}(${j.repairStatus})`)
      ],
      score: M,
      keyConclusion: `立「${i}」按${o.mode}定为「${p}」（${M}/100）；${g}。`
    }
  };
}
function at(e, a) {
  var g, u, b;
  const t = e.monthCommander.branch || e.pillars.month.zhi, i = tn(e);
  let o, c, n, r;
  ["亥", "子", "丑"].includes(t) ? (o = "冬令极寒", c = "极急", n = ["火", "木"], r = "水冷金寒/湿冻失温") : ["巳", "午", "未"].includes(t) ? (o = "夏令极燥", c = "极急", n = ["水", "金"], r = "火炎土燥/枯焦失润") : t === "戌" ? (o = "季秋燥土", c = "中等", n = ["水", "木"], r = "秋末燥土脆金耗水") : t === "辰" ? (o = "季春湿土", c = "中等", n = ["火", "木"], r = "暮春湿重易晦火") : t === "寅" ? (o = "初春余寒", c = "中等", n = ["火", "水"], r = "初春余寒未尽需暖") : ["申", "酉"].includes(t) ? (o = "秋令微凉偏燥", c = "从缓", n = ["水", "火"], r = "秋肃微燥需淘洗或炼制") : (o = "仲春平和", c = "从缓", n = ["火", "水"], r = "气候平和，寒暖冲突轻");
  const l = (g = e.climate.candidates.find((T) => T.usefulElement)) == null ? void 0 : g.usefulElement;
  l && !n.includes(l) ? n = [l, ...n] : l && n[0] !== l && (n = [l, ...n.filter((T) => T !== l)]);
  const $ = n[0], f = i.has($), w = n[1] ? i.has(n[1]) : !1;
  let x = c === "极急" ? 48 : c === "中等" ? 62 : 74;
  f ? x += 26 : w ? x += 10 : c === "极急" && (x -= 14), x = ae(x);
  const R = e.climate.candidates.slice(0, 4).map((T) => `${T.label}(${T.status})`).join("、"), p = (u = e.usefulGod.tradeoffAnalysis) == null ? void 0 : u.climateVsBalance, M = f ? `原局已见调候首选「${$}」` : `原局缺调候首选「${$}」，须待岁运补足`, P = `调候${c}·${o}（首选${$}）`;
  return {
    findings: [
      `节气${(b = e.climate.currentJieqi) != null ? b : "按月令当季论"}，月令${e.strength.month.season}（月支${t}·${o}；调候急缓：「${c}」，专属首选五行：${n.join("、")}，${M}）`,
      `调候候选：${R || "未命中显性调候条目"}`,
      `调候与扶抑权衡：${p ? `[${p.status}] ${p.summary}；优先级建议：${p.priorityAdvice}` : a.priorityRule}`
    ],
    structuredVerdict: {
      stance: P,
      primaryFocus: "月令寒暖燥湿急缓与调候首选五行得失",
      favorableSignals: [
        `调候首选五行：${n.join("、")}`,
        ...f ? [`原局已得${$}调候`] : []
      ],
      riskSignals: [
        ...c !== "从缓" ? [`${o}（${r}）`] : [],
        ...f ? [] : [`原局缺调候主药${$}`],
        ...(p == null ? void 0 : p.status) === "冲突" ? ["调候与扶抑存在冲突张力"] : []
      ],
      score: x,
      keyConclusion: `月支${t}属${o}（急缓=${c}），首选${$}，${M}（调候分${x}/100）。`
    }
  };
}
function it(e, a) {
  var g, u, b;
  const t = e.patternOverview.source !== "普通月令取格候选", i = en(e), { support: o, drain: c } = nn(i), n = ["身强", "偏强", "极强"].includes(e.strength.status), r = ["身弱", "偏弱", "极弱"].includes(e.strength.status), l = e.usefulGod.favorableWuxing.length ? e.usefulGod.favorableWuxing : n ? c : r ? o : [Ke[i], Qe[i]].filter(Boolean), $ = e.usefulGod.unfavorableWuxing.length ? e.usefulGod.unfavorableWuxing : n ? o : r ? c : [], f = tn(e), w = l.some((T) => f.has(T)), x = (u = (g = e.usefulGod.tradeoffAnalysis) == null ? void 0 : g.mediationPaths) != null ? u : [], R = ((b = e.usefulGod.tradeoffAnalysis) == null ? void 0 : b.climateVsBalance.status) === "冲突";
  let p = e.strength.status === "中和" ? 78 : t ? 74 : 62;
  w && (p += 10), e.strength.strongRoot && r && (p += 6), R && (p -= 8), p -= Math.min(12, x.length * 4), p = ae(p);
  const M = t ? `特殊格顺势（${e.patternOverview.pattern}·喜${l.join("、")}）` : n ? `扶抑抑强·喜${l.join("、")}` : r ? `扶抑扶弱·喜${l.join("、")}` : `中和动态平衡·顺${l.join("、")}`, P = x.length ? `病药通关：${x.map((T) => `${T.conflictType}→${T.primaryRemedy}`).join("；")}` : "";
  return {
    findings: [
      `月支${e.monthCommander.branch}司权${e.monthCommander.stem}；日主旺衰模型为「${e.strength.status}」`,
      `取格候选「${e.ordinaryPattern.candidate}」（${e.ordinaryPattern.source}）；用神主用「${e.usefulGod.useful}」（喜${l.join("、") || "随运平衡"}）`,
      `扶抑·调候·格局三线权衡：${a.priorityRule}（${a.conflictSummary}）`,
      ...P ? [P] : []
    ],
    structuredVerdict: {
      stance: M,
      primaryFocus: "月令司权、日主根气与五行扶抑平衡",
      favorableSignals: [
        `扶抑喜用五行：${l.join("、")}`,
        ...w ? ["原局已见喜用五行呼应"] : [],
        ...e.strength.hasRoot ? ["日主地支有根可承"] : []
      ],
      riskSignals: [
        ...$.length ? [`扶抑忌神五行：${$.join("、")}`] : [],
        ...R ? ["与寒暖调候存在张力"] : [],
        ...x.slice(0, 2).map((T) => `${T.conflictType}需${T.primaryRemedy}`)
      ],
      score: p,
      keyConclusion: `${M}；忌${$.join("、") || "偏枯"}（扶抑平衡分${p}/100）。`
    }
  };
}
function ot(e) {
  var w, x, R, p, M, P, g, u;
  const a = e.patternOverview.source !== "普通月令取格候选", t = e.usefulGod.tradeoffAnalysis, i = a ? `特殊格（${e.patternOverview.pattern}）按顺势取用（喜${e.usefulGod.favorableWuxing.join("、") || "顺势流通"}）` : `日主「${e.strength.status}」，扶抑方向喜${e.usefulGod.favorableWuxing.join("、") || "随运平衡"}、忌${e.usefulGod.unfavorableWuxing.join("、") || "随运避偏"}`, o = e.climate.candidates.filter((b) => b.status === "满足" || b.mode === "reference"), c = o.length ? `节气${(w = e.climate.currentJieqi) != null ? w : "当令"}，调候关注${o.slice(0, 2).map((b) => b.label).join("、")}` : `月令${e.strength.month.season}未命中显性急迫调候条目`, n = (R = (x = e.patternEvidence) == null ? void 0 : x.decision) == null ? void 0 : R.status, r = (M = (p = e.patternEvidence) == null ? void 0 : p.decision) == null ? void 0 : M.reason, l = a ? `特殊成格路线「${e.patternOverview.pattern}」（${e.patternOverview.source}）` : `月令立格「${e.ordinaryPattern.candidate}」${n ? `（当前条件：${n}${r ? `，${r}` : ""}）` : ""}`;
  let $, f;
  return a ? ($ = "特殊格顺势优先于常规扶抑；调候仅在顺从大势前提下兼顾", f = ((P = t == null ? void 0 : t.followEdgeAssessment) == null ? void 0 : P.kind) === "假从/从格边缘" ? `注意存在假从边缘特征（${t.followEdgeAssessment.summary}），岁运须辨真假切换` : "以维持特殊格纯粹气势为核心，忌逆势冲破") : (t == null ? void 0 : t.climateVsBalance.status) === "冲突" ? ($ = `调候与扶抑存在张力：${t.climateVsBalance.priorityAdvice}`, f = `${t.climateVsBalance.summary}${n === "破格" ? "；且格局见破格，须兼顾相神救应" : ""}`) : n === "破格" ? ($ = "格局救应优先于单纯五行扶抑（先去破格之病、护住月令格神，再以扶抑与调候润色）", f = "月令格神有破损风险，不宜只按旺衰增减五行而忽略破格救应") : e.strength.status === "中和" ? ($ = "中和命局不强分五行喜忌，优先顺序为：调候寒暖 > 护持格局清纯 > 随岁运偏向动态扶抑", f = (u = (g = t == null ? void 0 : t.neutralGuidance) == null ? void 0 : g.tendencyNote) != null ? u : "原局气势平衡，重点观格局与岁运引动方向") : (t == null ? void 0 : t.climateVsBalance.status) === "一致" ? ($ = "扶抑、调候与格局三线同向协同，用神清纯有力，可直接以主用神为核心展开岁运推演", f = t.climateVsBalance.summary) : ($ = "无急迫调候冲突时，按「格局成败定层次 → 扶抑强弱定喜忌 → 病药通关解冲突」顺序综合权衡", f = t != null && t.mediationPaths.length ? `原局存在${t.mediationPaths.map((b) => b.conflictType).join("、")}，宜结合病药通关化解` : "三线未见明显背离，以扶抑用神与月令格神配合为主"), { balanceView: i, climateView: c, patternView: l, priorityRule: $, conflictSummary: f };
}
function rt(e, a) {
  const t = [...new Set(a != null ? a : [])], i = ot(e);
  return t.map((o) => {
    if (o === "ziping") {
      const n = it(e, i);
      return {
        school: o,
        label: "子平派口径",
        ruleFocus: "以月令司权、透干根气、格局成败与扶抑调候综合权衡为本",
        findings: n.findings,
        structuredVerdict: n.structuredVerdict
      };
    }
    if (o === "mangpai") {
      const n = et(e);
      return {
        school: o,
        label: "盲派做功口径",
        ruleFocus: "分宾主宫位、定体用十神、察制用/化用/合用/穿制与墓库开合之做功效率",
        findings: n.findings,
        structuredVerdict: n.structuredVerdict
      };
    }
    if (o === "xinpai") {
      const n = nt(e);
      return {
        school: o,
        label: "新派口径",
        ruleFocus: "重紧贴三字喜忌、月令及年日空亡对旺衰影响、天干虚实与百神反断",
        findings: n.findings,
        structuredVerdict: n.structuredVerdict
      };
    }
    if (o === "tiaohou") {
      const n = at(e, i);
      return {
        school: o,
        label: "《穷通》调候派口径",
        ruleFocus: "以节气寒暖燥湿为第一要义，权衡调候与扶抑/格局之轻重缓急",
        findings: n.findings,
        structuredVerdict: n.structuredVerdict
      };
    }
    const c = st(e, i);
    return {
      school: o,
      label: "《子平真诠》格局派口径",
      ruleFocus: "专重月令立格、相神辅格与顺用逆用破格救应，兼衡扶抑调候",
      findings: c.findings,
      structuredVerdict: c.structuredVerdict
    };
  });
}
function ge(e) {
  const a = e.match(/[木火土金水]/g);
  return a ? [...new Set(a)] : [];
}
function lt(e) {
  var M, P, g, u, b, T, B, v;
  const a = e.filter(
    (m) => !!m.structuredVerdict
  );
  if (a.length < 2)
    return { consensus: [], divergences: [], formattedText: "" };
  const t = new Map(a.map((m) => [m.school, m])), i = t.get("ziping"), o = t.get("geju"), c = t.get("tiaohou"), n = t.get("mangpai"), r = t.get("xinpai"), l = [], $ = [], f = i ? ge((M = i.structuredVerdict.favorableSignals.find((m) => m.includes("喜用五行"))) != null ? M : i.structuredVerdict.stance) : [], w = i ? ge((P = i.structuredVerdict.riskSignals.find((m) => m.includes("忌神五行"))) != null ? P : "") : [], x = r ? ge((g = r.structuredVerdict.favorableSignals.find((m) => m.includes("喜用五行"))) != null ? g : r.structuredVerdict.stance) : [], R = c ? ge((u = c.structuredVerdict.favorableSignals.find((m) => m.includes("调候首选"))) != null ? u : c.structuredVerdict.stance) : [];
  if (i && r) {
    const m = i.structuredVerdict.stance.includes("扶弱"), j = i.structuredVerdict.stance.includes("抑强"), S = r.structuredVerdict.stance.includes("身弱"), V = r.structuredVerdict.stance.includes("身旺"), Z = r.structuredVerdict.stance.includes("月空改看年支");
    j && S || m && V ? $.push({
      topic: "旺衰与喜用五行立场相反",
      schools: ["子平派", "新派"],
      details: `子平扶抑判「${i.structuredVerdict.stance}」，而新派判「${r.structuredVerdict.stance}」`,
      rootCause: Z ? "月令空亡反断机制差异：子平仍以月令司权定旺衰，新派因月支落日空改以年支重算旺衰" : "旺衰权重算法差异：子平重全局月令根气，新派重紧贴三字与虚实空亡"
    }) : f.some((J) => x.includes(J)) && l.push(
      `子平与新派喜用方向一致（均偏向${f.filter((J) => x.includes(J)).join("、")}）`
    );
  }
  if (i && c) {
    const m = R[0], j = c.structuredVerdict.stance.includes("极急");
    m && w.includes(m) ? $.push({
      topic: "调候主药与扶抑喜忌冲突",
      schools: ["子平派", "《穷通》调候派"],
      details: `子平扶抑忌「${m}」（${i.structuredVerdict.stance}），而调候派因${c.structuredVerdict.stance}将「${m}」列为首选`,
      rootCause: j ? "冬夏极寒极燥下《穷通》以暖局/润燥为第一要义，优先于常规五行扶抑" : "寒暖湿燥调候取向与日主强弱扶抑取向的先后权重不同"
    }) : m && f.includes(m) && l.push(`扶抑与调候同向协同：均喜用「${m}」，用神清纯度高`);
  }
  if (i && o) {
    const m = o.structuredVerdict.stance.includes("破格待救"), j = o.structuredVerdict.stance.includes("上格清纯"), S = o.structuredVerdict.stance;
    m && ((b = i.structuredVerdict.score) != null ? b : 50) >= 65 ? $.push({
      topic: "扶抑平衡与格局破损评价分化",
      schools: ["子平派", "《子平真诠》格局派"],
      details: `子平扶抑平衡分较高（${i.structuredVerdict.score}/100），但格局派检出「${S}」（${o.structuredVerdict.riskSignals.join("、") || "格神受损"}）`,
      rootCause: "格局派以护持月令格神与相神为先，不因五行强弱平衡而忽略破格之病"
    }) : j ? l.push(`子平扶抑与格局派共振：${S}，格局根基稳健`) : $.push({
      topic: "取用焦点差异（扶抑强弱 vs 护格相神）",
      schools: ["子平派", "《子平真诠》格局派"],
      details: `子平重「${i.structuredVerdict.stance}」，格局派重「${S}」（${(T = o.structuredVerdict.favorableSignals[0]) != null ? T : "相神护格"}）`,
      rootCause: "子平从日主旺衰平衡切入，格局派从月令十神顺逆用与相神救应切入"
    });
  }
  if (n && (i || o)) {
    const m = (B = n.structuredVerdict.score) != null ? B : 50, j = o != null ? o : i, S = (v = j.structuredVerdict.score) != null ? v : 50, V = n.structuredVerdict.stance;
    m >= 68 && S >= 68 ? l.push(`盲派做功（${m}/100，${V}）与${j.label.replace("口径", "")}（${S}/100）形成正向共振`) : (Math.abs(m - S) >= 18 || V.includes("宾反制主") || V.includes("开财官库")) && $.push({
      topic: "做功效率视角与传统旺衰/格局视角分化",
      schools: ["盲派", j.label.replace("口径", "")],
      details: `盲派依「${V}」评${m}/100，${j.label.replace("口径", "")}依「${j.structuredVerdict.stance}」评${S}/100`,
      rootCause: "盲派以宾主宫位与制化合穿开库做功论成败，不拘传统日主身强身弱与常规扶抑喜忌"
    });
  }
  if (!l.length && !$.length) {
    const m = a.map((S) => S.structuredVerdict.score).filter((S) => typeof S == "number");
    (m.length >= 2 ? Math.max(...m) - Math.min(...m) : 0) >= 15 ? $.push({
      topic: "各流派量化评估存在明显分化",
      schools: a.map((S) => S.label.replace("口径", "")),
      details: a.map((S) => {
        var V;
        return `${S.label.replace("口径", "")}(${(V = S.structuredVerdict.score) != null ? V : "-"}分·${S.structuredVerdict.stance})`;
      }).join(" vs "),
      rootCause: "不同流派核心算法权重与取象口径侧重不同"
    }) : l.push(
      `所选${a.length}个流派整体评估趋势相近（${a.map((S) => {
        var V;
        return `${S.label.replace("口径", "")}${(V = S.structuredVerdict.score) != null ? V : "-"}分`;
      }).join("／")}）`
    );
  }
  const p = ["【跨流派共识与分歧研判】"];
  return l.length && p.push(`共识项：${l.join("；")}。`), $.length && p.push(
    `分歧项与根因：
${$.map((m, j) => `${j + 1}. [${m.topic}]（${m.schools.join(" vs ")}）：${m.details}｜分歧根因：${m.rootCause}`).join(`
`)}`
  ), {
    consensus: l,
    divergences: $,
    formattedText: p.join(`
`)
  };
}
const ct = 8 * 36e5, ut = Date.UTC(2e3, 0, 1);
function dt(e, a, t) {
  const i = Math.round((Date.UTC(e, a - 1, t) - ut) / 864e5);
  return Fn(54 + i);
}
function $t(e, a) {
  return a === 1 ? We(e - 1, 11) : We(e, a - 2);
}
function fe(e) {
  return new Date(e + ct).getUTCFullYear();
}
function pe(e, a, t) {
  const i = e.stemElement, o = e.branchElement, c = a.has(i), n = a.has(o), r = t.has(i), l = t.has(o), $ = i === o ? i : `${i}${o}`;
  return c && n ? { tag: `喜${$}`, score: 2 } : r && l ? { tag: `忌${$}`, score: -2 } : c && l ? { tag: `喜${i}忌${o}`, score: 0 } : r && n ? { tag: `忌${i}喜${o}`, score: 0 } : c ? { tag: `喜${i}`, score: 1 } : n ? { tag: `喜${o}`, score: 1 } : r ? { tag: `忌${i}`, score: -1 } : l ? { tag: `忌${o}`, score: -1 } : { tag: `平${$}`, score: 0 };
}
function ye(e, a) {
  var l;
  if (!a.length)
    return { triggersRemedy: !1, triggersPathogen: !1, remedyTag: "", pathogenTag: "" };
  const t = new Set([e.tenGod, (l = e.hiddenStems[0]) == null ? void 0 : l.tenGod].filter(Boolean)), i = ($) => $.some((f) => t.has(f));
  let o = "", c = "";
  for (const $ of a) {
    const f = $.conflict;
    f.includes("枭神夺食") ? i(["正财", "偏财"]) ? o || (o = "补药制枭") : i(["偏印"]) && (c || (c = "引动枭夺")) : f.includes("伤官见官") ? i(["正财", "偏财"]) ? o || (o = "补药通官") : i(["正印", "偏印"]) ? o || (o = "补药制伤") : i(["伤官", "正官"]) && (c || (c = "引动伤官")) : f.includes("印重成病") ? i(["正财", "偏财"]) ? o || (o = "补药破印") : i(["食神", "伤官"]) ? o || (o = "补药泄秀") : i(["正印", "偏印", "正官", "七杀"]) && (c || (c = "引动印病")) : f.includes("贪财坏印") ? i(["比肩", "劫财"]) ? o || (o = "补药护印") : i(["正官", "七杀"]) ? o || (o = "补药通印") : i(["正财", "偏财"]) && (c || (c = "引动坏印")) : f.includes("官杀混杂") && (i(["正印", "偏印"]) ? o || (o = "补药化杀") : i(["食神"]) ? o || (o = "补药制杀") : i(["正官", "七杀"]) && (c || (c = "引动混杀")));
  }
  const n = !!o;
  return { triggersRemedy: n, triggersPathogen: !n && !!c, remedyTag: o, pathogenTag: c };
}
function be(e, a) {
  const t = [], i = De(e.zhi, a.day.zhi), o = De(e.zhi, a.month.zhi);
  return i && o ? t.push("冲月日支") : (i && t.push("冲日支"), o && t.push("冲月支")), t;
}
function ht(e) {
  var g;
  const { chart: a, fortune: t, patternRelations: i, question: o = "" } = e, c = new Set(a.usefulGod.favorableWuxing), n = new Set(a.usefulGod.unfavorableWuxing), r = typeof e.referenceTime == "number" ? e.referenceTime : typeof e.referenceTime == "string" && Number.isFinite(Date.parse(e.referenceTime)) ? Date.parse(e.referenceTime) : Date.now(), l = (g = e.referenceYear) != null ? g : fe(r), $ = fe(t.birthTimestamp), f = Cn(o, l, r, $), w = t.cycles.slice(0, 8).map((u) => {
    const b = fe(u.startTimestamp), T = fe(u.endTimestamp), B = Math.max(0, b - $), v = Math.max(B, T - $ - 1), m = u.startTimestamp <= r && r < u.endTimestamp, j = pe(u.pillar, c, n), S = ye(u.pillar, i.conflictChains), V = be(u.pillar, a.pillars), Z = j.score + (S.triggersRemedy ? 1.5 : 0) - (S.triggersPathogen ? 1.5 : 0);
    return {
      index: u.index,
      ganZhi: u.ganZhi,
      startAge: B,
      endAge: v,
      startYear: b,
      endYear: T,
      isCurrent: m,
      wuxingTag: j.tag,
      favorableScore: Z,
      triggersRemedy: S.triggersRemedy,
      triggersPathogen: S.triggersPathogen,
      remedyTag: S.remedyTag,
      pathogenTag: S.pathogenTag,
      clashTags: V
    };
  }), x = a.pillars.day.gan, R = f.years.map((u) => {
    const b = Yn(u), T = je(b, x), B = pe(T, c, n), v = ye(T, i.conflictChains), m = be(T, a.pillars), j = B.score + (v.triggersRemedy ? 1.5 : 0) - (v.triggersPathogen ? 1.5 : 0);
    return {
      year: u,
      ganZhi: b,
      wuxingTag: B.tag,
      favorableScore: j,
      triggersRemedy: v.triggersRemedy,
      triggersPathogen: v.triggersPathogen,
      remedyTag: v.remedyTag,
      pathogenTag: v.pathogenTag,
      clashTags: m
    };
  }), p = f.months.map(({ year: u, month: b }) => {
    const T = $t(u, b), B = je(T, x), v = pe(B, c, n), m = ye(B, i.conflictChains), j = be(B, a.pillars), S = v.score + (m.triggersRemedy ? 1.5 : 0) - (m.triggersPathogen ? 1.5 : 0);
    return {
      year: u,
      month: b,
      ganZhi: T,
      wuxingTag: v.tag,
      favorableScore: S,
      triggersRemedy: m.triggersRemedy,
      triggersPathogen: m.triggersPathogen,
      remedyTag: m.remedyTag,
      pathogenTag: m.pathogenTag,
      clashTags: j
    };
  }), M = f.dates.map(({ year: u, month: b, day: T }) => {
    const B = dt(u, b, T), v = je(B, x), m = pe(v, c, n), j = ye(v, i.conflictChains), S = be(v, a.pillars), V = m.score + (j.triggersRemedy ? 1.5 : 0) - (j.triggersPathogen ? 1.5 : 0);
    return {
      year: u,
      month: b,
      day: T,
      ganZhi: B,
      wuxingTag: m.tag,
      favorableScore: V,
      triggersRemedy: j.triggersRemedy,
      triggersPathogen: j.triggersPathogen,
      remedyTag: j.remedyTag,
      pathogenTag: j.pathogenTag,
      clashTags: S
    };
  }), P = [...w].filter((u) => u.favorableScore > 0).sort((u, b) => b.favorableScore - u.favorableScore || u.index - b.index).slice(0, 2);
  return {
    scope: f,
    favorableWuxing: [...a.usefulGod.favorableWuxing],
    unfavorableWuxing: [...a.usefulGod.unfavorableWuxing],
    dayun: w,
    years: R,
    months: p,
    days: M,
    bestDayun: P
  };
}
function mt(e) {
  const { scope: a, favorableWuxing: t, unfavorableWuxing: i, dayun: o, years: c, months: n, days: r, bestDayun: l } = e, $ = t.join("") || "平衡", f = i.join("") || "无定", w = c.length > 1 ? `${c[0].year}-${c[c.length - 1].year}` : c.length === 1 ? `${c[0].year}` : `${a.referenceYear}`, x = a.focus === "lifetime" && l.length > 0 ? `｜佳运:${l.map((g) => `${g.ganZhi}(${g.startAge}-${g.endAge})`).join("、")}` : "", R = `喜忌：喜${$}/忌${f}｜窗：${a.reason}(${w})${x}`, p = "大运：" + o.map((g) => {
    const u = `${g.startAge}-${g.endAge}${g.isCurrent ? "·当前" : ""}`, b = [
      g.wuxingTag,
      ...g.triggersRemedy ? ["补药救格"] : [],
      ...g.triggersPathogen ? ["引动病灶"] : [],
      ...g.isCurrent && g.clashTags.length ? g.clashTags : []
    ].join("·");
    return `${g.ganZhi}(${u}):${b}`;
  }).join("｜"), M = "流年：" + c.map((g) => {
    const u = [
      g.wuxingTag,
      ...g.triggersRemedy ? [g.remedyTag || "补药救格"] : [],
      ...g.triggersPathogen ? [g.pathogenTag || "引动病灶"] : [],
      ...g.clashTags
    ].join("·");
    return `${g.year}${g.ganZhi}(${u})`;
  }).join("｜"), P = [R, p, M];
  if (n.length > 0) {
    const g = "流月(按节气月建)：" + n.map((u) => {
      const b = [
        u.wuxingTag,
        ...u.triggersRemedy ? [u.remedyTag || "补药"] : [],
        ...u.triggersPathogen ? [u.pathogenTag || "引病"] : [],
        ...u.clashTags
      ].join("·");
      return `${u.year}/${u.month}月${u.ganZhi}(${b})`;
    }).join("｜");
    P.push(g);
  }
  if (r.length > 0) {
    const g = r.map((u) => {
      const b = [...u.clashTags];
      return b.length > 0 ? `${u.month}/${u.day}${u.ganZhi}(${b.join("·")})` : `${u.month}/${u.day}${u.ganZhi}`;
    });
    if (g.length <= 8)
      P.push(`流日：${g.join("｜")}`);
    else {
      P.push(`流日（共${g.length}天）：`);
      for (let u = 0; u < g.length; u += 8)
        P.push(g.slice(u, u + 8).join("｜"));
    }
  }
  return P.join(`
`);
}
const $e = ["year", "month", "day", "hour"], H = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, Q = { year: "流年", month: "流月", day: "流日", hour: "流时", dayun: "大运", "natal-year": "原局年柱", "natal-month": "原局月柱", "natal-day": "原局日柱", "natal-hour": "原局时柱" }, N = (e) => new Date(e).toISOString();
function gt(e) {
  const a = _e(e), t = (R, p) => {
    var M;
    return (M = R[p]) != null ? M : p;
  }, i = { lichun: "立春", "lunar-new-year": "正月初一", dongzhi: "冬至" }, o = { "23:00": "23点换日", "split-zi": "早晚子分日", "00:00": "0点换日" }, c = { "next-day": "次日干", "current-day": "当日干" }, n = { "exact-instant": "交节瞬时", "civil-day": "交节当日整日" }, r = { standard: "常规取格", "main-qi-first": "本气优先", "special-first": "外格优先" }, l = { traditional: "古法命宫", "solar-position": "过宫按节气真太阳", "ziwei-sync": "紫微同步" }, $ = { day: "日柱旬空", "day-and-year": "年日互换" }, f = { "exact-3days": "三天折一年（精确）", "round-day": "三天折一年（取整）", "whole-day": "三天折一年（取整）", "year-only": "按年折算" }, w = { "follow-fire": "土随火行", "follow-water": "土随水行", "follow-wood": "土随木行", independent: "土分阴阳独立" }, x = {
    standard: "通行",
    classic: "古法",
    "all-stems": "十干均论",
    "yang-only": "仅论阳干",
    "yang-stems": "仅论阳干",
    "all-stems-guandai": "十干带冠带",
    "year-and-day": "年日并查",
    "day-only": "仅查日支",
    "year-only": "仅查年支",
    nayin: "纳音",
    "stem-changsheng": "天干长生",
    "zheng-xuetang": "正学堂",
    "nayin-and-stem": "纳音兼天干",
    "classical-geng-yinwu": "古诀甲戊丑未庚辛寅午",
    "jingji-variant": "京氏变例",
    "yi-shen": "依神",
    "hour-only": "仅查时支",
    "strict-both": "季月纳音同中",
    yuanhai: "渊海",
    "day-stem": "日干",
    ziping: "子平",
    traditional: "古法",
    expanded: "扩展",
    branch: "地支",
    season: "季月"
  };
  return [
    `换年=${t(i, a.yearBoundary)}`,
    `子时=${t(o, a.ziHourMode)}`,
    `晚子时干=${t(c, a.nightZiStemMode)}`,
    `节气=${t(n, a.solarTermMode)}`,
    `格局=${t(r, a.patternMode)}`,
    `命宫=${t(l, a.mingGongMethod)}`,
    `辅助宫位=${a.includeExtraPalaces ? "开启" : "关闭"}`,
    `旬空=${t($, a.kongWangMode)}`,
    `起运=${t(f, a.fortuneRule)}`,
    ...e != null && e.yangRenMode ? [`羊刃=${t(x, e.yangRenMode)}`] : [],
    ...e != null && e.shenshaBaseMode ? [`神煞基准=${t(x, e.shenshaBaseMode)}`] : [],
    ...e != null && e.xueTangMode ? [`学堂=${t(x, e.xueTangMode)}`] : [],
    ...e != null && e.tianYiMode ? [`天乙=${t(x, e.tianYiMode)}`] : [],
    ...e != null && e.tianGuanMode ? [`天官=${t(x, e.tianGuanMode)}`] : [],
    ...e != null && e.hongYanMode ? [`红艳=${t(x, e.hongYanMode)}`] : [],
    ...e != null && e.tongZiMode ? [`童子=${t(x, e.tongZiMode)}`] : [],
    ...e != null && e.commanderMode ? [`司令=${t(x, e.commanderMode)}`] : [],
    ...e != null && e.earthRule ? [`土行长生=${t(w, e.earthRule)}`] : []
  ].join("，");
}
async function an(e) {
  var $;
  const a = {
    ...e.birth ? { birth: e.birth } : {},
    ...e.birthRange ? { birthRange: e.birthRange } : {},
    ...e.gender ? { gender: e.gender } : {},
    ...e.referenceTime ? { referenceTime: e.referenceTime } : {},
    ...e.timelineYear !== void 0 ? { timelineYear: e.timelineYear } : {},
    ...e.dailyRange ? { dailyRange: e.dailyRange } : {},
    ...e.rules ? { rules: e.rules } : {}
  };
  if (a.birthRange) {
    const { start: f, end: w, pillars: x, ...R } = a.birthRange, p = await Gn({ ...R, startTimestamp: Date.parse(f), endTimestamp: Date.parse(w) }, a.gender);
    if (x && p.segments.some((M) => $e.some((P) => M.pillars[P].ganZhi !== x[P]))) throw new Error("出生范围内的干支与所给四柱来源不一致。");
    return { input: a, chart: null, unknown: p, fortune: null, located: null };
  }
  if (!a.birth) throw new Error("缺少出生资料或出生范围。");
  if (a.birth.clock.kind !== "exact") {
    const { clock: f, ...w } = a.birth;
    return { input: a, chart: null, unknown: await wn({ ...w, ...f.kind === "shichen" ? { shichenIndex: f.index } : {} }, a.gender), fortune: null, located: null };
  }
  const t = await dn({ ...a.birth, clock: a.birth.clock }, a.gender, a.rules), i = { ...t, usefulGod: Mn(t) }, o = a.gender && a.birth.clock.kind === "exact" ? vn(i, a.gender, ($ = a.rules) == null ? void 0 : $.fortuneRule) : null, c = _e(a.rules), n = a.referenceTime && o ? Tn(i, o, Date.parse(a.referenceTime), {
    yangRenMode: c.yangRenMode,
    kongWangMode: c.kongWangMode,
    shenshaBaseMode: c.shenshaBaseMode,
    xueTangMode: c.xueTangMode,
    tianYiMode: c.tianYiMode,
    tianGuanMode: c.tianGuanMode,
    hongYanMode: c.hongYanMode,
    tongZiMode: c.tongZiMode
  }) : null, r = a.timelineYear !== void 0 && o ? (await import("./fortune-timeline-BGcIZxmh.js")).calculateFortuneYear(i, o, a.timelineYear) : void 0, l = a.dailyRange ? In(a.dailyRange, a.referenceTime ? Date.parse(a.referenceTime) : void 0) : void 0;
  return { input: a, chart: i, unknown: null, fortune: o, located: n, ...r ? { timeline: r } : {}, ...l ? { dailyRange: l } : {} };
}
async function xe(e, a, t) {
  var ne, C, A, y, W, K, te, I, le, ce;
  const i = (ne = t == null ? void 0 : t.scope) != null ? ne : "full", o = (t == null ? void 0 : t.detailMode) === "full" ? (await import("./climate-details-I3QzdOmI.js")).default : null, c = (s) => {
    var E;
    const h = o == null ? void 0 : o[s];
    return h ? `；说明：${h.description}${(E = h.traceHints) != null && E.length ? `；提示：${h.traceHints.join("、")}` : ""}` : "";
  };
  if (i !== "full" && i !== "natal" && !e.located) throw new Error("选择具体岁运层级需要精确出生时间、性别和已保存的参考时刻。");
  if (!e.chart) {
    const s = e.unknown, h = $n(s.segments.map((G) => G.shensha)), E = s.segments.map((G, he) => {
      var Me, Ee, Ce, Pe, Re, ze, Be, ke, Ve;
      const on = $e.map((_) => `${H[_]}${G.pillars[_].ganZhi}`).join("、"), rn = (t == null ? void 0 : t.detailMode) === "full" ? `；原局关系：${G.natalFacts.relations.map((_) => {
        var Ae;
        return `${_.positions.map((cn) => H[cn]).join("、")}${_.name}${(Ae = _.element) != null ? Ae : ""}`;
      }).join("、") || "未命中所列关系"}；调候说明：${G.climate.candidates.map((_) => `${_.label}${c(_.id)}`).join("；") || "无"}` : "", ln = `格神月令${(Pe = (Ce = (Me = G.patternEvidence.monthGate) == null ? void 0 : Me.status) != null ? Ce : (Ee = G.patternEvidence.decision) == null ? void 0 : Ee.monthGate) != null ? Pe : "不适用"}；普通格局条件模型${(ze = (Re = G.patternEvidence.decision) == null ? void 0 : Re.status) != null ? ze : "不适用"}；可参与透干${G.patternEvidence.visible.filter((_) => _.effective).map((_) => `${H[_.position]}${_.stem}${_.tenGod}`).join("、") || "无"}`;
      return `${he + 1}｜${N(G.startTimestamp)} 至 ${N(G.endTimestamp)}（终点不含）；当地 UTC${G.timezone >= 0 ? "+" : ""}${G.timezone}；${on}；神煞${ve(h.differences[he], (t == null ? void 0 : t.detailMode) === "full", "无额外命中")}；司权${G.monthCommander.stem}；旺衰模型${G.strength.status}；普通取格候选${G.ordinaryPattern.candidate}；化气${G.transformation ? `${G.transformation.pattern}（${G.transformation.status}）` : "未见日干配合"}；曲直${G.quzhi ? `${G.quzhi.route}（${G.quzhi.status}）` : "未命中"}；从儿${(Be = G.conger) != null && Be.route ? `${G.conger.route}（${G.conger.status}）` : "未命中"}；从财优先${(Ve = (ke = G.conger) == null ? void 0 : ke.competingWealth) != null ? Ve : "未命中"}；已核算路线优先${G.patternOverview.pattern}；${ln}；基础有利方向${G.usefulBaseline.favorable.join("、") || "随运平衡"}、不利方向${G.usefulBaseline.unfavorable.join("、") || "随运避偏"}；${hn(G.climate)}；${mn(G.climateDecision)}；${Hn(G.usefulStrategy)}；用神裁定${G.usefulGod.incrementStatus}（主用${G.usefulGod.useful}、喜${G.usefulGod.favorableWuxing.join("、") || "随运平衡"}、忌${G.usefulGod.unfavorableWuxing.join("、") || "随运避偏"}）${rn}`;
    }), z = $e.map((G) => {
      var he;
      return `${H[G]}：${(he = s.common[G]) != null ? he : `不确定（${s.possible[G].join("、")}）`}`;
    }).join("；"), L = s.source.shichen, D = e.input.birthRange, Y = t != null && t.includeClassics ? Ze(
      Dn(s.segments.flatMap((G) => Ue(G.pillars.day.gan, G.ordinaryPattern.candidate))),
      "典籍片段"
    ) : "", se = e.input.gender === "male" ? "乾造（男）" : e.input.gender === "female" ? "坤造（女）" : "";
    return { text: [
      `【八字出生时段】
${se ? `性别：${se}；` : ""}${D ? "指定出生范围；" : `当地公历日 ${s.source.solarDate}；${L ? `选择当地民用钟表 ${String(L.startHour).padStart(2, "0")}:00 至 ${String(L.endHour).padStart(2, "0")}:00（终点不含）；` : "时辰未知；"}`}日时依据：${s.input.timeStandard === "true-solar" ? `真太阳时，经度 ${s.input.longitude}°` : "当地民用时间"}；${D ? "所选范围覆盖的" : "当地日覆盖的"}真实瞬时范围 ${N(s.source.startTimestamp)} 至 ${N(s.source.endTimestamp)}（终点不含）；所选范围或偏移以外排除 ${s.source.excludedSeconds} 秒。${D != null && D.pillars ? "四柱来源已核对所有分段。" : ""}`,
      `【稳定与候选】
${z}；月令司权：${(C = s.commonMonthCommander) != null ? C : `不确定（${s.possibleMonthCommanders.join("、")}）`}；旺衰模型：${(A = s.commonStrength) != null ? A : `不确定（${s.possibleStrengths.join("、")}）`}；普通取格候选：${(y = s.commonOrdinaryPattern) != null ? y : `不确定（${s.possibleOrdinaryPatterns.join("、")}）`}。`,
      `【各候选共同的神煞】
${ve(h.common, (t == null ? void 0 : t.detailMode) === "full", "没有共同命中项")}
【候选时段：神煞仅列与共同项的差异】
${E.join(`
`)}
${(t == null ? void 0 : t.detailMode) === "full" ? `${s.segments[0].shensha.rule}
` : ""}${s.segments[0].shensha.limitation}`,
      Y,
      Fe(t),
      `【限制与任务】
${s.limitation} 不得将某个候选时段当作已确定出生时间。逐项比较稳定事实与候选差异，明确资料缺口；不虚构大运或具体应期。旺衰、普通格局成败、化气、曲直和从儿仅按各时段所列条件模型计算，不能据此确定出生时辰；其他特殊格、完整成败和最终用神尚未完成。双人合盘需另用 bazi-synastry，仍有专业分析缺口。`,
      `【问题】
${a}`
    ].filter(Boolean).join(`

`) };
  }
  const { chart: n, fortune: r, located: l } = e, $ = n.natalFacts, f = $e.map((s) => {
    const h = n.pillars[s];
    return `${H[s]}：${h.ganZhi}（${h.tenGod}）；藏干 ${h.hiddenStems.map((E) => `${E.stem}${E.tenGod}`).join("、")}；纳音 ${h.naYin}；旬空 ${h.voidBranches.join("、")}；日主十二长生 ${h.lifeStage}；自坐 ${h.selfLifeStage}`;
  }), w = $.relations.map((s) => `${s.positions.map((h) => H[h]).join("、")} ${s.values.join("、")}：${s.name}${s.subtype ? `（${s.subtype}）` : ""}${s.element ? `（${s.element}）` : ""}`), x = $.roots.map((s, h) => {
    const E = $.exposedStems[h], z = E ? `月令${E.seasonStatus}，${E.matchesCommander ? "司权透出" : E.monthHiddenIndex >= 0 ? `月支藏干第${E.monthHiddenIndex + 1}位透出` : E.sameElementAsMonthBranch ? "与月支同气" : "未见月支同气"}；` : "", L = s.sources.map((D) => `${H[D.position]}${D.branch}藏${D.stem}（${D.hiddenRole}、${D.kind}${D.clashSources.length ? `；与${D.clashSources.map((Y) => `${H[Y.position]}${Y.branch}`).join("、")}六冲` : ""}）`).join("、") || "未见同气藏干";
    return `${H[s.position]}${s.stem}：${z}${s.status}；${L}`;
  }), R = $.tenGodDistribution.filter((s) => s.visible.length || s.hidden.length).map((s) => {
    const h = s.visible.length ? `透${s.visible.map((z) => H[z]).join("、")}` : "", E = s.hidden.length ? `藏${s.hidden.map((z) => `${H[z.position]}${z.stem}`).join("、")}` : "";
    return `${s.tenGod}（${[h, E].filter(Boolean).join("，")}）`;
  }), p = (() => {
    const s = ["木", "火", "土", "金", "水"], h = Object.fromEntries(s.map((Y) => [Y, { stem: 0, branch: 0, hidden: 0 }]));
    for (const Y of $e) {
      const se = n.pillars[Y];
      se.stemElement in h && (h[se.stemElement].stem += 1), se.branchElement in h && (h[se.branchElement].branch += 1);
      for (const we of se.hiddenStems) {
        const G = Zn(we.stem);
        G in h && (h[G].hidden += 1);
      }
    }
    const E = s.filter((Y) => h[Y].stem === 0 && h[Y].hidden === 0), z = s.filter((Y) => h[Y].stem === 0 && h[Y].branch === 0 && h[Y].hidden > 0), L = s.map((Y) => `${Y}（干${h[Y].stem}/支${h[Y].branch}/藏${h[Y].hidden}）`).join("、"), D = E.length ? `原局明暗缺${E.join("、")}` : z.length ? `五行俱全（干支明字不见${z.join("、")}，仅存于藏干）` : "四柱明字五行俱全";
    return `五行分布：${L}；${D}。`;
  })(), M = r == null ? void 0 : r.cycles.map((s) => {
    var D, Y;
    const h = (Y = (D = s.pillar.hiddenStems[0]) == null ? void 0 : D.tenGod) != null ? Y : "", E = new Date(s.startTimestamp + 8 * 36e5).getUTCFullYear(), z = new Date(s.endTimestamp + 8 * 36e5).getUTCFullYear(), L = `${s.pillar.tenGod}/${h}，${s.pillar.naYin}，${s.pillar.lifeStage}`;
    return (t == null ? void 0 : t.detailMode) === "full" ? `${s.index + 1}：${s.ganZhi}（${L}），${N(s.startTimestamp)} 至 ${N(s.endTimestamp)}（终点不含）` : `${s.index + 1}：${s.ganZhi}（${L}），${E}–${z}年`;
  }), P = ["dayun", "year", "month", "day", "hour"], g = i === "full" ? 4 : i === "natal" ? -1 : P.indexOf(i), u = l && g >= 0 ? [
    ...l.cycle ? [{ id: "dayun", pillar: l.cycle.pillar }] : [],
    { id: "year", pillar: l.year },
    { id: "month", pillar: l.month },
    { id: "day", pillar: l.day },
    { id: "hour", pillar: l.hour }
  ].filter((s) => P.indexOf(s.id) <= g).map((s) => ({ ...s, ganZhi: s.pillar.ganZhi })) : [], b = l && g >= 0 ? Sn(n.pillars, u) : void 0, T = (() => {
    var h;
    if (!b) return;
    if ((t == null ? void 0 : t.detailMode) === "full")
      return b.comparisons.map(
        (E) => `${Q[E.source]}${E.sourceGanZhi}与${Q[E.target]}${E.targetGanZhi}：${E.relations.map((z) => z.name).join("、") || "未命中所列关系"}`
      );
    const s = /* @__PURE__ */ new Map();
    for (const E of b.comparisons) {
      if (!E.relations.length) continue;
      const z = `${Q[E.source]}${E.sourceGanZhi}`, L = (h = s.get(z)) != null ? h : [];
      L.push(`${Q[E.target]}${E.targetGanZhi}（${E.relations.map((D) => D.name).join("、")}）`), s.set(z, L);
    }
    return [...s.entries()].map(([E, z]) => `${E}与${z.join("、")}`);
  })(), B = b == null ? void 0 : b.formations.map((s) => `${s.branches.join("")} ${s.name}${s.element}；参与：${s.participants.map((h) => `${Q[h.layer]}${h.branch}`).join("、")}；补全来源：${s.triggers.map((h) => `${Q[h.layer]}${h.branch}`).join("、")}`), v = (t == null ? void 0 : t.detailMode) === "full", m = (s, h) => h ? s.endsWith(h) ? s.slice(0, -h.length).trimEnd() : s.replace(h, "").trimEnd() : s, j = l && g >= 0 ? (() => {
    const s = xn(l.shensha, u.map((h) => h.id), v);
    return v ? s : m(m(s, l.shensha.limitation), l.shensha.rule);
  })() : "", S = Ln({ pillars: n.pillars, strength: n.strength, patternOverview: n.patternOverview, ordinaryPattern: n.ordinaryPattern, usefulGod: n.usefulGod }), V = i === "full" && r ? `【岁运动态与格局引动（压平精要）】
${mt(ht({
    chart: n,
    fortune: r,
    patternRelations: S,
    question: a,
    ...l ? { referenceTime: l.timestamp, referenceYear: l.flowYear } : e.input.referenceTime ? { referenceTime: e.input.referenceTime } : {}
  }))}` : "", Z = i !== "full" ? "" : r ? v ? `【大运】
${r.rule}
${r.direction === "forward" ? "顺行" : "逆行"}；起运 ${N(r.firstTimestamp)}；年龄 ${r.startAge.years}年${r.startAge.months}月${r.startAge.days}日${r.startAge.hours}小时${r.startAge.minutes}分。
${M.join(`
`)}` : V ? `【大运】
${r.direction === "forward" ? "顺行" : "逆行"}；起运 ${new Date(r.firstTimestamp + 8 * 36e5).getUTCFullYear()}年（${r.startAge.years}年${r.startAge.months}月${r.startAge.days}日）。` : `【大运】
${r.direction === "forward" ? "顺行" : "逆行"}；起运 ${new Date(r.firstTimestamp + 8 * 36e5).getUTCFullYear()}年（${r.startAge.years}年${r.startAge.months}月${r.startAge.days}日）。
${[M.slice(0, 4).join("；"), M.slice(4, 8).join("；"), M.slice(8, 12).join("；")].filter(Boolean).join(`
`)}` : `【大运】
未计算：需要明确出生时分秒及性别。`, J = i === "full" && "timeline" in e && e.timeline ? `【${e.timeline.year}立春年流月时间线】
${e.timeline.segments.map((s) => {
    const h = s.evidence.comparisons.filter((z) => z.relations.length).map((z) => `${Q[z.source]}${z.sourceGanZhi}与${Q[z.target]}${z.targetGanZhi}：${z.relations.map((L) => L.name).join("、")}`), E = s.evidence.formations.map((z) => `${z.branches.join("")}${z.name}${z.element}（${z.participants.map((L) => `${Q[L.layer]}${L.branch}`).join("、")}）`);
    return `${N(s.startTimestamp)} 至 ${N(s.endTimestamp)}（终点不含）：${s.jie.name}节令，${s.cycle ? `大运${s.cycle.ganZhi}` : "童限"}，流年${s.year.ganZhi}、流月${s.month.ganZhi}；${h.join("；") || "未命中所列干支关系"}${E.length ? `；${E.join("；")}` : ""}`;
  }).join(`
`)}
${e.timeline.limitation}` : "", oe = g < 0 ? "" : l && b ? `【指定时刻岁运】
参考时刻 ${N(l.timestamp)}；${l.inChildhood ? "童限，尚无大运；" : ""}${u.map((s) => `${Q[s.id]}${s.ganZhi}`).join("、") || "当前没有所选岁运层级"}${l.cycle ? v ? `；大运区间 ${N(l.cycle.startTimestamp)} 至 ${N(l.cycle.endTimestamp)}（终点不含）` : `；大运${new Date(l.cycle.startTimestamp + 8 * 36e5).getUTCFullYear()}–${new Date(l.cycle.endTimestamp + 8 * 36e5).getUTCFullYear()}年` : ""}${g >= 1 ? `；小运${l.smallFortune.pillar.ganZhi}（虚岁${l.smallFortune.nominalAge}）` : ""}。${v ? "岁运按北京时间和真实参考时刻定位，所列关系只针对该时点。" : ""}
${T.join(`
`) || "未命中所列层级关系。"}
${B.join(`
`) || "未由所列岁运补全三合三会。"}${v ? `
${b.limitation}` : ""}` : `【指定时刻岁运】
未提供可计算的参考时刻，不得虚构流年、流月、流日或流时。`, d = n.extraPalaces ? `【辅助宫位（命宫/身宫/胎元/胎息）】
${[
    ["命宫", n.extraPalaces.mingGong],
    ["身宫", n.extraPalaces.shenGong],
    ["胎元", n.extraPalaces.taiYuan],
    ["胎息", n.extraPalaces.taiXi]
  ].map(([s, h]) => `${s}：${h.ganZhi}（${h.tenGod}，${h.naYin}，旬空${h.voidBranches.join("、")}，长生${h.lifeStage}）`).join("；")}` : "", k = ((W = e.input.rules) == null ? void 0 : W.kongWangMode) === "day-and-year" ? `
旬空查法（年日互换）：日柱旬空 ${n.pillars.day.voidBranches.join("、")}；年柱旬空 ${n.pillars.year.voidBranches.join("、")}。` : "", F = On("bazi", e, a), O = v ? Le(n.patternEvidence) : m(Le(n.patternEvidence), n.patternEvidence.limitation), ee = v ? Ye(n.usefulBaseline) : `${m(Ye(n.usefulBaseline), n.usefulBaseline.limitation)}。`, q = v ? Oe(n.usefulStrategy) : m(Oe(n.usefulStrategy), n.usefulStrategy.limitation), ie = e.input.gender === "male" ? "乾造（男）" : e.input.gender === "female" ? "坤造（女）" : "";
  return { text: [
    `【八字命盘】
${ie ? `性别：${ie}；` : ""}出生当地钟表：${n.basis.localDateTime}；真实出生瞬时：${N(n.basis.utcTimestamp)}；时区：${(K = n.basis.timeZoneId) != null ? K : `UTC${n.basis.timezone >= 0 ? "+" : ""}${n.basis.timezone}`}${n.basis.usedChinaDstCorrection ? "（已减 1 小时校正中国历史夏令时）" : ""}；日时依据：${n.basis.timeStandard === "true-solar" ? "真太阳时" : "当地民用时间"}；排盘口径：${gt(e.input.rules)}。${"limitation" in n.basis ? n.basis.limitation : ""}${n.basis.chinaDstWarning ? `
⚠️ ${n.basis.chinaDstWarning}` : ""}`,
    F.length ? `【局势要点】
${F.join(`
`)}` : "",
    `【四柱】
${f.join(`
`)}${k}
月支${n.monthCommander.branch}，分日司权${n.monthCommander.stem}${v ? `；范围 ${N(n.monthCommander.startTimestamp)} 至 ${N(n.monthCommander.endTimestamp)}（终点不含）。${n.monthCommander.rule}` : "。"}`,
    d,
    `【本命神煞（${n.shensha.included.length}项）】
${v ? gn(n.shensha) : `${ve(n.shensha, !1)}${n.shensha.unavailable.length ? `
${n.shensha.unavailable.map((s) => s.name).join("、")}因未提供性别未计算。` : ""}`}`,
    `【本命结构】
${w.length ? w.join("；") : "未命中所列干支关系。"}${v ? `
${$.limitation}` : ""}`,
    v ? `【通根与月令透干】
${x.join(`
`)}` : "",
    `【日主旺衰条件模型】
${n.strength.status}；月令${n.strength.month.season}、司权${n.strength.month.commanderStem}${n.strength.month.commanderEffect}；月令与司权${n.strength.tendencies.month}、根气${n.strength.tendencies.root}、结构${n.strength.tendencies.structure}。
日主根气：${n.strength.roots.map((s) => `${H[s.position]}${s.branch}藏${s.stem}（${s.hiddenRole}，${s.clashStatus}；${s.actionable ? "参与结构" : "受冲减力"}）`).join("、") || "未见同气根"}。
扶身来源：${n.strength.support.map((s) => `${H[s.position]}${s.value}${s.effect}${s.actionable ? "" : "（受冲减力）"}`).join("、") || "无"}；克泄耗来源：${n.strength.constraint.map((s) => `${H[s.position]}${s.value}${s.effect}${s.actionable ? "" : "（受冲减力）"}`).join("、") || "无"}。
${n.strength.formations.map((s) => `${s.members}${s.name}${s.element}：月令${s.monthState}，${s.established ? "满足模型成势条件" : "不满足模型成势条件"}`).join("；") || "未见完整三合三会。"}${v ? `
${n.strength.limitation}` : ""}`,
    `【普通月令取格候选】
${n.ordinaryPattern.candidate}；依据${n.ordinaryPattern.source}（${n.ordinaryPattern.selectedStem}）。月支本气${n.ordinaryPattern.monthPrincipal.stem}${n.ordinaryPattern.monthPrincipal.tenGod}，本气候选${n.ordinaryPattern.monthPrincipal.pattern}；分日司权${n.ordinaryPattern.commander.stem}${n.ordinaryPattern.commander.tenGod}，${n.ordinaryPattern.commander.positions.length ? `透于${n.ordinaryPattern.commander.positions.map((s) => H[s]).join("、")}` : "未透年、月、时干"}。
月支藏干：${n.ordinaryPattern.monthHiddenStems.map((s) => `${s.stem}${s.tenGod}（${s.positions.length ? `透于${s.positions.map((h) => H[h]).join("、")}` : "未透年、月、时干"}）`).join("、")}。${v ? `
${n.ordinaryPattern.limitation}` : ""}`,
    n.transformation || v ? `【日干五合化气】
${fn(n.transformation)}` : "",
    n.quzhi || v ? `【曲直格条件】
${pn(n.quzhi)}` : "",
    (te = n.conger) != null && te.route || (I = n.conger) != null && I.competingWealth || v ? `【从儿与从财条件】
${yn(n.conger)}` : "",
    (le = n.extreme) != null && le.candidate || v ? `【专旺与通用从格条件】
${bn(n.extreme)}` : "",
    v ? `【已迁移路线的格局排序】
${n.patternOverview.pattern}（${n.patternOverview.source}）。${n.patternOverview.limitation}` : "",
    `【格局组合与互制关系】
${Un(S, { compact: !v })}`,
    `【格局透干与根气条件】
${O}`,
    v ? `【取用基础取向】
${ee}` : "",
    `【调候条件候选】
节气${(ce = n.climate.currentJieqi) != null ? ce : "按月令当季论"}；${n.climate.applicability}。
${n.climate.candidates.map((s) => `${s.label}（${s.status}，${Pn(s.mode)}）：${s.hint}${s.missingInputs.length ? `；缺少${s.missingInputs.join("、")}` : ""}${c(s.id)}`).join(`
`) || "未命中可列候选。"}${v ? `
${n.climate.limitation}` : ""}`,
    v ? `【调候条件协调】
${jn(n.climateDecision, n.climate.candidates)}` : "",
    `【司权、病药与通关候选】
${q}`,
    `【用神裁定与落位】
${En(n.usefulGod)}`,
    `【十神分布】
${R.join("；") || "无可用透藏记录。"}
${p}${v ? `
日干作为参照，不计作透出的比肩；数量不等于力量。` : ""}`,
    Z,
    V,
    "dailyRange" in e && e.dailyRange ? _n(e.dailyRange, n.pillars) : "",
    J,
    oe,
    j ? `【岁运神煞】
${j}` : "",
    t != null && t.includeClassics ? Ze(Ue(n.pillars.day.gan, n.ordinaryPattern.candidate, n.pillars.month.zhi), "典籍片段") : "",
    (() => {
      const s = rt(n, t == null ? void 0 : t.schools), h = lt(s);
      return Wn(s, h.formattedText);
    })(),
    Fe(t),
    `【任务】
结合用户问题与上述旺衰、格局成败、兼带外象、调候用神及岁运引动综合推演，区分盘面事实、传统取象与条件性推论，指出必要的反证与资料缺口；未在盘面直接给出的具体应期日期与现实结果，不得将其当成已经算出的结论。双人合盘需另用八字合盘。`,
    `【问题】
${a}`
  ].filter(Boolean).join(`

`) };
}
async function Et(e) {
  const a = await an(e);
  return a.chart ? {
    data: a,
    summary: {
      title: "八字命盘",
      tags: $e.map((t) => a.chart.pillars[t].ganZhi),
      lines: [a.chart.basis.precision === "shichen" ? "时辰使用中点，不能代表整个时段。" : "已按明确出生时分秒排盘。", a.fortune ? "已计算十二步大运。" : "未计算大运。", a.located ? "已定位指定时刻岁运。" : "未指定岁运时刻。"]
    },
    prompt: await xe(a, e.question, e.prompt)
  } : { data: a, summary: {
    title: "八字出生时段",
    tags: [a.input.birthRange ? "指定出生范围" : a.unknown.source.shichen ? "指定时辰" : "未知时辰", `${a.unknown.segments.length} 个候选时段`],
    lines: ["候选时段不能当作已确定的出生时间。", "未计算精确起运。"]
  }, prompt: await xe(a, e.question, e.prompt) };
}
async function Ct(e, a, t, i) {
  const o = await an(a);
  if (!un(e, o)) throw new Error("八字预览结果与出生资料或岁运时刻不一致。");
  return xe(o, t, i);
}
export {
  Et as baziIndependent,
  an as calculateBaziIndependentData,
  Ct as promptForBaziIndependent
};
