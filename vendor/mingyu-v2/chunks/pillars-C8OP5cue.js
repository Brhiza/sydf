import { S as ct, x as ce, v as We, c as yt, u as Dt, a0 as Tt, O as bt, T as De, A as ze, K as ke, U as Ne, e as _e, i as Gt, w as zt, F as kt, P as Pt, g as Le, f as Bt, Q as Ft, R as Et, a1 as Ht, a2 as Rt, n as It, d as Yt, m as Nt } from "./calendar-B2sdi6Qs.js";
import { g as Ae, a as Zt } from "./civil-time-2-bieQ7Z.js";
import { r as At, d as Ut, c as Jt } from "./birth-time-B877_aEw.js";
import { b as _t } from "./defaults-Cl9WzkM4.js";
import { n as qe, s as L, k as Te, a as Lt } from "./situation-digest-B3lJx-Uw.js";
import { c as ft, b as Xt, e as Qt, d as Kt } from "./useful-strategy-Cm0WKeRO.js";
const ei = ct.fromYmd(2e3, 1, 7);
function ti(e) {
  const t = ct.fromYmd(e.year, e.month, e.day).subtract(ei) + (e.hour === 23 ? 1 : 0), n = ce(t), i = We(n) % 10, o = Math.floor((e.hour + 1) / 2) % 12, s = ce(i * 12 + o);
  return { day: n, hour: s };
}
const St = {
  寅: [["戊", 7], ["丙", 7], ["甲", 16]],
  卯: [["甲", 10], ["乙", 20]],
  辰: [["乙", 9], ["癸", 3], ["戊", 18]],
  巳: [["戊", 5], ["庚", 9], ["丙", 16]],
  午: [["丙", 10], ["己", 9], ["丁", 11]],
  未: [["丁", 9], ["乙", 3], ["己", 18]],
  申: [["戊", 7], ["壬", 7], ["庚", 16]],
  酉: [["庚", 10], ["辛", 20]],
  戌: [["辛", 9], ["丁", 3], ["戊", 18]],
  亥: [["戊", 7], ["甲", 7], ["壬", 16]],
  子: [["壬", 10], ["癸", 20]],
  丑: [["癸", 9], ["辛", 3], ["己", 18]]
}, ii = {
  ...St,
  寅: [["戊", 7], ["丙", 5], ["甲", 18]],
  巳: [["戊", 7], ["庚", 5], ["丙", 18]],
  申: [["戊", 7], ["壬", 5], ["庚", 18]],
  亥: [["戊", 7], ["甲", 5], ["壬", 18]]
}, ni = 864e5;
function Xe(e) {
  const t = e.getJulianDay().getSolarTime();
  return Zt(t.getYear(), t.getMonth() - 1, t.getDay(), t.getHour() - 8, t.getMinute(), t.getSecond());
}
function si(e, t = "standard") {
  if (!Number.isSafeInteger(e) || e % 1e3 !== 0) throw new Error("月令时间须为整秒有效瞬时。");
  const n = Ae(new Date(e), 8), i = yt.fromYmdHms(n.year, n.month, n.day, n.hour, n.minute, n.second), { jie: o, beforeYear1XiaoHan: s } = Dt(i);
  if (s) throw new Error("无法确定交节和月令司权范围。");
  const c = o.next(2), m = Xe(o), g = Xe(c), d = Tt[o.getName()];
  if (d === void 0) throw new Error("无法确定交节和月令司权范围。");
  const v = bt[(2 + d) % 12], a = (t === "yuanhai" ? ii : St)[v];
  if (!a || e < m || e >= g) throw new Error("无法确定交节和月令司权范围。");
  let r = m;
  for (let y = 0; y < a.length; y++) {
    const [S, f] = a[y], O = y === a.length - 1 ? g : Math.min(r + f * ni, g);
    if (e < O) return {
      stem: S,
      branch: v,
      index: y,
      startTimestamp: r,
      endTimestamp: O,
      endExclusive: !0,
      previousJie: { name: o.getName(), timestamp: m },
      nextJie: { name: c.getName(), timestamp: g },
      rule: t === "yuanhai" ? "按实际交节瞬时及《渊海子平·详论节气歌》月令分日表（四孟月7/5/18）确定。" : "按实际交节瞬时及本项目月令分日表确定；不同文献的分日口径可能不同。"
    };
    r = O;
  }
  throw new Error("无法定位月令司权阶段。");
}
const Qe = { 甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳", 己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子" }, Ke = { 甲: "卯", 丙: "午", 戊: "午", 庚: "酉", 壬: "子" }, oi = ["month", "hour", "year"];
function ri(e, t) {
  const n = e.day.gan, i = e.month.zhi, o = e.month.hiddenStems, s = (f) => De(n, f), c = (f) => oi.filter((O) => e[O].gan === f), m = o[0];
  if (!m) throw new Error("月支缺少本气藏干。");
  const g = s(t), d = (f) => f === "比肩" && Qe[n] === i ? "建禄格" : f === "劫财" && Ke[n] === i ? "月刃格" : `${f}格`, v = o.map((f, O) => ({ ...f, hiddenIndex: O, positions: c(f.stem) })), b = v.find((f) => f.positions.length && f.tenGod !== "比肩" && f.tenGod !== "劫财"), a = "辰戌丑未".includes(i);
  let r, y, S;
  return Qe[n] === i ? (r = "建禄格", y = "月支禄位", S = m.stem) : Ke[n] === i ? (r = "月刃格", y = "月支刃位", S = m.stem) : m.tenGod === "劫财" ? (r = "劫财格", y = "月支本气", S = m.stem) : c(t).length && g !== "比肩" && g !== "劫财" ? (r = d(g), y = "司权透干", S = t) : b ? (r = `${a && b.stem !== t ? "杂气" : ""}${b.tenGod}格`, y = "月支藏干透干", S = b.stem) : g !== "比肩" && g !== "劫财" ? (r = d(g), y = "司权", S = t) : (r = d(m.tenGod), y = "月支本气", S = m.stem), {
    candidate: r,
    source: y,
    selectedStem: S,
    dayMaster: n,
    monthBranch: i,
    monthPrincipal: { stem: m.stem, tenGod: m.tenGod, pattern: d(m.tenGod) },
    commander: { stem: t, tenGod: g, isMonthHidden: o.some((f) => f.stem === t), positions: c(t), pattern: d(g) },
    monthHiddenStems: v,
    limitation: "仅为普通月令取格候选；特殊格另按所列条件模型核验，也未判断成败、调候或用神。"
  };
}
function ai(e, t, n, i, o, s = "standard") {
  const c = (t == null ? void 0 : t.status) === "成化" ? { pattern: t.pattern, source: "五合化气条件模型" } : (n == null ? void 0 : n.status) === "条件成立" ? { pattern: n.pattern, source: "曲直条件模型" } : i != null && i.competingWealth ? { pattern: "从财格", source: "从财优先条件模型" } : i != null && i.route && i.status === "条件成立" ? { pattern: "从儿格", source: "从儿条件模型" } : (o == null ? void 0 : o.status) === "条件成立" ? { pattern: o.candidate, source: "专旺或通用从格条件模型" } : null;
  return { ...s === "main-qi-first" ? { pattern: e.monthPrincipal.pattern, source: "普通月令取格候选" } : c != null ? c : { pattern: e.candidate, source: "普通月令取格候选" }, ...s !== "standard" ? { mode: s } : {}, limitation: "按化气、曲直、从儿、从财、专旺、通用从格与普通月令路线完成一级排序；格局成败与最终用神见格局裁定与用神层。" };
}
const ae = ["year", "month", "day", "hour"], mi = [
  { pair: ["甲", "己"], element: "土", jealous: "乙" },
  { pair: ["乙", "庚"], element: "金", jealous: "甲" },
  { pair: ["丙", "辛"], element: "水", jealous: "丁" },
  { pair: ["丁", "壬"], element: "木", jealous: "丙" },
  { pair: ["戊", "癸"], element: "火", jealous: "己" }
], we = ze, et = ke, tt = { 甲: "庚", 庚: "甲", 乙: "辛", 辛: "乙", 丙: "壬", 壬: "丙", 丁: "癸", 癸: "丁" }, fe = ft;
function di(e, t) {
  const n = e.day.gan, i = mi.find((l) => l.pair.includes(n)), o = i.pair.find((l) => l !== n), s = ae.map((l, p) => e[l].gan === o ? p : -1).filter((l) => l >= 0);
  if (!s.length) return null;
  s.sort((l, p) => Math.abs(l - 2) - Math.abs(p - 2) || l - p);
  const c = s[0], m = /* @__PURE__ */ new Set([2, c]), g = Math.abs(c - 2) === 1, d = e.month.branchElement === i.element, v = qe(e.month.branchElement, i.element), b = t.formations.filter((l) => l.established && l.element === i.element), a = fe(e, i.element).filter((l) => !m.has(ae.indexOf(l.position))), r = ae.flatMap((l, p) => !m.has(p) && e[l].stemElement === i.element ? [{ position: l, stem: e[l].gan }] : []), y = a.filter((l) => l.kind !== "弱藏" && l.actionable), S = a.filter((l) => l.kind !== "弱藏" && !l.actionable), f = e.day.stemElement, O = fe(e, f), W = f === i.element ? [] : O.filter((l) => l.stem === n ? ["本气", "生禄", "余气"].includes(l.kind) : l.strongStage), x = Object.keys(we).find((l) => we[l] === f), C = f === i.element || x === i.element ? [] : fe(e, x), M = C.filter((l) => l.strongStage), V = Object.keys(et).find((l) => et[l] === i.element), z = ae.flatMap((l, p) => [
    ...!m.has(p) && e[l].stemElement === V ? [{ position: l, type: "天干", value: e[l].gan }] : [],
    ...e[l].branchElement === V ? [{ position: l, type: "地支本气", value: e[l].zhi }] : []
  ]), E = ae.flatMap((l, p) => m.has(p) ? [] : [{ position: l, stem: e[l].gan }]), T = E.filter((l) => l.stem === n || l.stem === o), F = E.filter((l) => l.stem === i.jealous), R = E.filter((l) => l.stem === tt[n] || l.stem === tt[o]), N = ae.filter((l) => e[l].branchElement === i.element).length, D = L(o), Z = fe(e, D), H = Object.keys(we).find((l) => we[l] === D), A = H === i.element ? [] : fe(e, H), _ = !Z.some((l) => l.actionable) && !A.some((l) => l.hiddenRole === "本气"), X = !O.some((l) => l.hiddenRole === "本气") && W.every((l) => e[l.position].branchElement === i.element), Q = R.filter((l) => L(l.stem) !== i.element), U = g && z.length === 0 && T.length === 0 && F.length === 0 && Q.length === 0 && (N === 4 || N >= 3 && r.length >= 2) && X && _, K = [
    ...g ? [] : ["日干与配干隔位"],
    ...!U && W.some((l) => l.actionable) ? ["日干有可用本根或同气强根"] : [],
    ...M.some((l) => l.actionable) ? ["原日主有可用印根，返性未尽"] : [],
    ...z.length ? ["明干或地支本气克制化神"] : [],
    ...T.length ? ["配合天干重复或争合"] : [],
    ...F.length ? [`见${i.jealous}妒合`] : [],
    ...(U ? Q : R).length ? ["配合天干受冲破"] : []
  ], J = [
    ...!d && !b.length ? [`化神${i.element}在月令${v}，未见月令本气或成势支局支持`] : [],
    ...!r.length && !y.length ? ["化神尚无明透或可用独立结构根"] : [],
    ...!U && W.some((l) => !l.actionable) ? ["日干根气受冲减力，返性力度减弱"] : [],
    ...M.some((l) => !l.actionable) ? ["原日主印根受冲减力，生身阻化有限"] : [],
    ...S.length && !r.length && !y.length ? ["化神结构根受冲减力，需岁运扶助引化"] : []
  ], h = d || b.length > 0 || ["旺", "相"].includes(v) || r.length > 0 || y.length > 0 || S.length > 0, j = K.length ? "合绊（合而不化）" : J.length === 0 ? "成化" : h ? "假化（合而不化偏化气）" : "合绊（合而不化）", P = j === "成化" ? U ? `满局化神极旺从化：地支${N}支俱属化神${i.element}且透干引化，配干${o}全无本气印根，纵化神支内暗藏余气亦从满局旺势真纯成化` : `日干与配干紧贴无争妒冲克，化神${i.element}得月令或成势支局支持且透藏有根，化气真纯成格` : j === "假化（合而不化偏化气）" ? `日干与配干紧贴无争妒冲克，具偏化气之势（${J.join("；")}），原局按假化偏化气论；岁运见${i.element}旺地引化可从真，逢克化或助原身运则还原按正格论` : K.length ? `存在明确阻化因素（${K.join("；")}），合而不化按合绊论，仍从原日主正格取用` : `化神${i.element}在月令${v}且无成势支局、无明透及独立根气承接，化气无源，按合绊（合而不化）论`;
  return {
    pattern: `${i.pair.join("")}化${i.element}格`,
    pair: [...i.pair],
    dayStem: n,
    partner: o,
    partnerPosition: ae[c],
    element: i.element,
    status: j,
    verdictReason: P,
    adjacent: g,
    monthSupported: d,
    extremeTransformDominance: U,
    formations: b,
    visibleTransform: r,
    transformRoots: a,
    dayRoots: O,
    resourceElement: x,
    resourceApplicable: f !== i.element && x !== i.element,
    resourceRoots: C,
    controlsFound: z,
    repetition: T,
    jealous: F,
    clashes: R,
    blockers: K,
    pending: J,
    limitation: "按所列化气条件模型裁定成化、假化与合绊；假化与合绊结合岁运引化条件及正格用神层综合权衡。"
  };
}
const me = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };
function rn(e) {
  if (!e) return "未见日干五合配干。";
  const t = (n) => n.map((i) => `${me[i.position]}${i.branch}藏${i.stem}（${i.kind}、${i.stage}、${i.clashStatus}，${i.actionable ? "可参与" : "受冲减力"}）`).join("、") || "未见";
  return `${e.pattern}：${e.status}；配干${e.partner}在${me[e.partnerPosition]}，${e.adjacent ? "紧贴" : "隔位"}；月令本气${e.monthSupported ? "支持" : "不支持"}；成势支局${e.formations.map((n) => n.members + n.name).join("、") || "无"}。
化神明透：${e.visibleTransform.map((n) => `${me[n.position]}${n.stem}`).join("、") || "无"}；独立根：${t(e.transformRoots)}。
日干根：${t(e.dayRoots)}；${e.resourceElement}印根：${e.resourceApplicable ? t(e.resourceRoots) : "同气条件下不作返性阻化判断"}。
克制化神：${e.controlsFound.map((n) => `${me[n.position]}${n.type}${n.value}`).join("、") || "无"}；争合重复：${e.repetition.map((n) => `${me[n.position]}${n.stem}`).join("、") || "无"}；妒合：${e.jealous.map((n) => `${me[n.position]}${n.stem}`).join("、") || "无"}；冲破：${e.clashes.map((n) => `${me[n.position]}${n.stem}`).join("、") || "无"}。
反证：${e.blockers.join("；") || "未见"}；引化条件：${e.pending.join("；") || "条件闭合"}。
裁定依据：${e.verdictReason}。${e.limitation}`;
}
const oe = ["year", "month", "day", "hour"], le = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };
function ui(e) {
  if (!["甲", "乙"].includes(e.day.gan)) return null;
  const t = oe.map((r) => e[r].zhi), n = (r) => [...r].every((y) => t.includes(y)), i = n("亥卯未") ? "亥卯未木局" : n("寅卯辰") && "寅卯辰".includes(e.month.zhi) ? "寅卯辰东方" : null;
  if (!i) return null;
  const o = i === "亥卯未木局" ? "亥卯未" : "寅卯辰", s = i === "亥卯未木局" ? "《三命通会》卷六亥卯未曲直法" : "《渊海子平·神趣八法·类象》春生寅卯辰法", c = [...o].map((r) => ({ branch: r, positions: oe.filter((y) => e[y].zhi === r), hiddenStems: e[oe.find((y) => e[y].zhi === r)].hiddenStems.map((y) => y.stem) })), m = oe.flatMap((r) => ["庚", "辛"].includes(e[r].gan) ? [{ position: r, stem: e[r].gan }] : []), g = oe.flatMap((r) => e[r].hiddenStems.flatMap(({ stem: y }) => ["庚", "辛"].includes(y) ? [{ position: r, branch: e[r].zhi, stem: y }] : [])), d = oe.flatMap((r) => {
    const y = e[r].zhi;
    if (o.includes(y)) return [];
    const S = [...o].filter((f) => Te(y, f));
    return S.length ? [{ position: r, branch: y, targets: S }] : [];
  }), v = oe.flatMap((r) => r !== "day" && ["丙", "丁"].includes(e[r].gan) ? [{ position: r, stem: e[r].gan }] : []), b = oe.flatMap((r) => r !== "day" && ["戊", "己"].includes(e[r].gan) ? [{ position: r, stem: e[r].gan }] : []), a = [
    ...m.length ? ["庚辛透干"] : [],
    ...g.length ? ["庚辛藏支"] : [],
    ...d.length ? ["局外支直接冲局"] : []
  ];
  return {
    pattern: "曲直格",
    route: i,
    method: s,
    status: a.length ? "存在反证" : "条件成立",
    dayStem: e.day.gan,
    monthBranch: e.month.zhi,
    members: c,
    visibleMetal: m,
    hiddenMetal: g,
    externalClashes: d,
    visibleOutput: v,
    visibleWealth: b,
    blockers: a,
    limitation: "按所列传统路线和严格金制口径裁定；火土透出分别记为泄秀与财星条件，破格则归回普通正格，综合取用见用神裁定层。"
  };
}
function an(e) {
  return e ? `${e.pattern}（${e.route}）：${e.status}；${e.method}。成员：${e.members.map((t) => `${t.branch}在${t.positions.map((n) => le[n]).join("、")}，藏${t.hiddenStems.join("、")}`).join("；")}。
庚辛透干：${e.visibleMetal.map((t) => `${le[t.position]}${t.stem}`).join("、") || "未见"}；庚辛藏支：${e.hiddenMetal.map((t) => `${le[t.position]}${t.branch}藏${t.stem}`).join("、") || "未见"}；局外冲：${e.externalClashes.map((t) => `${le[t.position]}${t.branch}冲${t.targets.join("、")}`).join("、") || "未见"}。
食伤明透：${e.visibleOutput.map((t) => `${le[t.position]}${t.stem}`).join("、") || "未见"}；财星明透：${e.visibleWealth.map((t) => `${le[t.position]}${t.stem}`).join("、") || "未见"}。${e.limitation}` : "未命中两条曲直结构路线。";
}
const Y = ["year", "month", "day", "hour"], ie = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, Be = ze, li = ke, hi = { 甲: "己", 己: "甲", 乙: "庚", 庚: "乙", 丙: "辛", 辛: "丙", 丁: "壬", 壬: "丁", 戊: "癸", 癸: "戊" }, it = { 甲: "庚", 庚: "甲", 乙: "辛", 辛: "乙", 丙: "壬", 壬: "丙", 丁: "癸", 癸: "丁" }, Se = (e) => e === "正印" || e === "偏印", ci = (e) => e === "比肩" || e === "劫财", Oe = (e) => e === "食神" || e === "伤官", Ve = (e) => e === "正财" || e === "偏财", nt = (e) => e === "正官" || e === "七杀", Fe = (e, t) => Math.abs(Y.indexOf(e) - Y.indexOf(t)) === 1;
function yi(e, t, n) {
  const i = e.day.stemElement, o = Be[i], s = Be[o], c = /* @__PURE__ */ new Map(), m = (u) => (c.has(u) || c.set(u, ft(e, u).filter((k) => k.kind !== "弱藏")), c.get(u)), g = (u) => m(u).filter((k) => k.actionable), d = Y.filter((u) => u !== "day").map((u) => ({ position: u, stem: e[u].gan, tenGod: e[u].tenGod, element: e[u].stemElement })), v = (u) => g(u.element).length > 0, b = d.filter((u) => Oe(u.tenGod)), a = b.filter(v), r = d.filter((u) => Ve(u.tenGod)), y = d.filter((u) => ci(u.tenGod)), S = t.formations.filter((u) => u.established), f = S.find((u) => u.element === o), O = S.find((u) => u.element === s), W = S.find((u) => u.element === i || Be[u.element] === i), x = Object.fromEntries(Y.map((u) => [u, e[u].hiddenStems[0]])), C = g(i), M = C.filter((u) => u.kind === "本气" || u.kind === "生禄"), V = d.filter((u) => Se(u.tenGod) && v(u) && qe(e.month.branchElement, u.element) !== "死"), z = Y.every((u) => Ve(x[u].tenGod)), E = y.length > 0 && C.length > 0 || V.length > 0 || M.length > 0 || !!W, T = z && b.length > 0 && ["囚", "死"].includes(qe(e.month.branchElement, i)) && !E, F = { allPrincipalWealth: z, daySeason: qe(e.month.branchElement, i), visibleOutput: b, visibleCompanions: y, activeResources: V, dayRoots: C, strongDayRoots: M, samePartyFormation: W != null ? W : null }, R = f ? f.name === "三合局" ? "三合食伤成气" : "三会食伤成气" : Oe(x.month.tenGod) ? "月建食伤当权" : Oe(x.day.tenGod) && a.length >= 2 ? "食伤并透坐支同气" : null;
  if (!R) return T ? { route: null, status: "未命中从儿结构", outputElement: o, wealthElement: s, competingWealth: "四支本气皆财", wealthConditions: F, blockers: [], limitation: "按所列顺局和从财条件模型裁定；综合调候与最终取用见用神裁定层。" } : null;
  const N = g(o), D = m(s), Z = g(s), H = r.length > 0 || !!O || Z.length > 0, A = [], _ = (u, k) => {
    if (!Z.length || li[s] !== L(k)) return !1;
    for (const $ of r) {
      if ($.position !== u && !Fe(u, $.position)) continue;
      if (e[u].gan === k && hi[$.stem] === k) {
        const ee = /* @__PURE__ */ new Set([u, $.position]);
        if (!Y.some((ue) => !ee.has(ue) && (e[ue].gan === it[k] || e[ue].gan === it[$.stem]))) continue;
      }
      const I = `${ie[$.position]}${$.stem}财星有根，制${ie[u]}${k}印星`;
      return A.includes(I) || A.push(I), !0;
    }
    return !1;
  }, X = /* @__PURE__ */ new Set();
  for (let u = 0; u < Y.length - 1; u++) {
    const k = Y[u], $ = Y[u + 1], I = e[k].gan, ee = e[$].gan;
    o !== "木" || !(I === "丁" && ee === "壬" || I === "壬" && ee === "丁") || Y.some((te) => te !== k && te !== $ && (e[te].gan === I || e[te].gan === ee)) || !f && e.month.branchElement !== o || (X.add(`${k}:${I}`), X.add(`${$}:${ee}`), A.push(`${ie[k]}${I}与${ie[$]}${ee}紧贴合木，木气得月建或成局支持，按从儿原例记为食伤同向`));
  }
  const Q = f ? Y.filter((u) => f.members.includes(e[u].zhi)) : [], U = Y.filter((u) => Oe(x[u].tenGod)), J = d.filter((u) => Se(u.tenGod) && v(u)).filter((u) => X.has(`${u.position}:${u.stem}`) ? !1 : (a.some(($) => Fe(u.position, $.position)) || R === "月建食伤当权" || Q.some(($) => $ === u.position || Fe(u.position, $))) && !_(u.position, u.stem)), h = d.filter((u) => nt(u.tenGod) && v(u) && !X.has(`${u.position}:${u.stem}`)), j = Y.flatMap((u) => {
    const k = x[u];
    if (!Se(k.tenGod)) return [];
    const $ = U.find((I) => I !== u && Te(e[u].zhi, e[I].zhi));
    return !$ || _(u, k.stem) ? [] : [{ position: u, branch: e[u].zhi, stem: k.stem, tenGod: k.tenGod, target: $, targetBranch: e[$].zhi }];
  }), P = Se(x.month.tenGod), l = nt(x.month.tenGod), p = P && _("month", x.month.stem), re = Y.some((u) => u !== "day" && Te(e[u].zhi, e.day.zhi)), se = Se(x.day.tenGod) && !re, Me = [
    ...H ? [] : [D.length ? "结构藏财根气受冲减力，承接食伤力度不足" : "未见财星明透、财局或结构藏财承接食伤"],
    ...J.map((u) => `${ie[u.position]}${u.stem}${u.tenGod}明透有根，对食伤形成制约`),
    ...P && !p ? [`月支本气${x.month.stem}${x.month.tenGod}当权，生身制食伤`] : [],
    ...se ? [`日支坐${e.day.zhi}藏${x.day.stem}${x.day.tenGod}贴身本气印根且未遭六冲，日主有倚不轻易从儿`] : [],
    ...j.map((u) => `${ie[u.position]}${u.branch}藏${u.stem}${u.tenGod}直接冲${ie[u.target]}${u.targetBranch}食伤`),
    ...h.map((u) => `${ie[u.position]}${u.stem}${u.tenGod}明透有根，财气转官杀并与食伤交战`),
    ...l ? [`月支本气${x.month.stem}${x.month.tenGod}当权，财气转向官杀`] : []
  ], G = Me.length === 0 && R === "月建食伤当权" && Ve(x.day.tenGod) && Ve(x.hour.tenGod) && r.length > 0 && Z.length > 0 && C.length === 0 && y.length === 0, de = T ? "四支本气皆财" : G ? "食伤当令而财归日时" : null, be = [.../* @__PURE__ */ new Set([...Me, ...G ? ["财星明透有根并归日时，按从财优先"] : []])];
  return {
    route: R,
    status: be.length ? "存在反证" : "条件成立",
    outputElement: o,
    wealthElement: s,
    commanderStem: n,
    competingWealth: de,
    wealthConditions: F,
    visibleOutput: b,
    rootedOutput: a,
    visibleWealth: r,
    outputFormation: f != null ? f : null,
    wealthFormation: O != null ? O : null,
    outputRoots: N,
    wealthRoots: D,
    wealthFlow: H,
    activeResources: J,
    activeOfficers: h,
    hiddenResourceClashes: j,
    monthResource: P,
    monthResourceResolved: p,
    monthOfficer: l,
    resolutions: A,
    blockers: be,
    limitation: "按所列从儿、财星承接及从财优先条件裁定；局部合化与财制印按列明规则执行，未成立时归回普通正格，综合调候与用神见用神裁定层。"
  };
}
const he = (e) => e.map((t) => `${ie[t.position]}${t.stem}`).join("、") || "未见";
function mn(e) {
  var i;
  if (!e) return "未命中所列从儿结构或从财优先条件。";
  const t = (o) => o.map((s) => `${ie[s.position]}${s.branch}藏${s.stem}（${s.kind}、${s.clashStatus}）`).join("、") || "未见", n = `四支本气皆财：${e.wealthConditions.allPrincipalWealth ? "是" : "否"}；日主月令${e.wealthConditions.daySeason}；同党根：${t(e.wealthConditions.dayRoots)}；可用印星：${he(e.wealthConditions.activeResources)}。`;
  return e.route ? `从儿路线${e.route}：${e.status}；食伤${e.outputElement}，财${e.wealthElement}；财气承接${e.wealthFlow ? "满足" : "未满足"}；从财优先${(i = e.competingWealth) != null ? i : "未命中"}。
食伤明透：${he(e.visibleOutput)}；有根食伤：${he(e.rootedOutput)}；财星明透：${he(e.visibleWealth)}；可作用印星：${he(e.activeResources)}；可作用官杀：${he(e.activeOfficers)}。
食伤根：${t(e.outputRoots)}；财根：${t(e.wealthRoots)}。
制化：${e.resolutions.join("；") || "未见"}；反证：${e.blockers.join("；") || "未见"}。
${n}${e.limitation}` : `从财优先路线：${e.competingWealth}。${n}${e.limitation}`;
}
const Ee = ["year", "month", "day", "hour"], gt = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, ne = (e) => ["比肩", "劫财", "正印", "偏印"].includes(e), bi = (e) => ["正印", "偏印"].includes(e), st = (e) => ["正财", "偏财"].includes(e) ? "财" : ["正官", "七杀"].includes(e) ? "官杀" : ["食神", "伤官"].includes(e) ? "食伤" : null;
function fi(e, t, n, i, o) {
  const c = ((h) => De(e.day.gan, h))(n), m = ["year", "month", "hour"].some((h) => ne(e[h].tenGod)), g = Ee.filter((h) => e[h].hiddenStems.some((j) => ne(j.tenGod))), d = g.length === 1 ? g[0] : null, v = (t.status === "身弱" || t.status === "极弱") && !m && d !== null && d !== "day" && e[d].hiddenStems.some((h) => bi(h.tenGod)) && Te(e[d].zhi, e.day.zhi) && t.support.every((h) => !h.actionable) && t.roots.every((h) => !h.actionable) && !ne(c) && !(o != null && o.route);
  if (!["极强", "极弱"].includes(t.status) && !v) return null;
  const b = Ee.flatMap((h) => [
    ...h === "day" ? [] : [{ position: h, source: "天干", stem: e[h].gan, tenGod: e[h].tenGod }],
    { position: h, source: "本气", stem: e[h].hiddenStems[0].stem, tenGod: e[h].hiddenStems[0].tenGod }
  ]), a = Ee.flatMap((h) => e[h].hiddenStems.slice(1).map((j) => ({ position: h, source: "中余气", ...j }))), r = b.filter((h) => ne(h.tenGod)), y = b.filter((h) => !ne(h.tenGod)), S = a.filter((h) => ne(h.tenGod)), f = a.filter((h) => !ne(h.tenGod)), O = t.formations.filter((h) => h.established), W = O.filter((h) => h.effect === "助身" || h.effect === "生身"), x = O.filter((h) => h.effect !== "助身" && h.effect !== "生身"), C = t.status === "极强", M = C ? y : r, V = C ? f : S, z = C ? W : x, E = [...new Set(V.map((h) => h.position))], T = (M.length === 0 || z.length > 0 && M.length <= 1) && (E.length <= 1 || z.length > 0), F = M.length === 0 && V.length === 0, R = C ? ne(c) : !ne(c), N = !!(o != null && o.route) || C && !!i, D = ["极强", "极弱"].includes(t.status) && R && !N && (F || T), Z = [
    ...b.flatMap((h) => {
      const j = st(h.tenGod);
      return j ? [{ source: `${h.position}${h.source}${h.stem}`, category: j }] : [];
    }),
    ...x.map((h) => ({ source: `${h.members}${h.name}`, category: h.effect === "耗身" ? "财" : h.effect === "克身" ? "官杀" : "食伤" }))
  ], H = [...new Set(Z.map((h) => h.category))], A = st(c), _ = A === "官杀" ? "假从杀格" : A === "财" ? "假从财格" : A === "食伤" ? "假从儿格" : "假从势格", Q = C && !(v && !D) ? {
    木: "曲直格",
    火: "炎上格",
    土: "稼穑格",
    金: "从革格",
    水: "润下格"
  }[e.day.stemElement] : void 0, U = v && !D ? _ : C ? "专旺格" : H.length === 1 && H[0] === "财" ? "从财格" : H.length === 1 && H[0] === "官杀" ? "从杀格" : "从势格", K = D ? "条件成立" : v ? "假从候选（印根受日支冲破）" : "存在反证", J = v && !D && d ? `原局天干无印比，唯一微弱印根（${gt[d]}${e[d].zhi}）遭日支${e.day.zhi}直接六冲受破，其余三柱全为财官杀食伤成势，具${_}候选之象；岁运顺从旺势可论假从，见印比扶身则返正格` : void 0;
  return {
    candidate: U,
    ...Q ? { specializedName: Q } : {},
    status: K,
    strengthStatus: t.status,
    commanderStem: n,
    commanderGod: c,
    commanderSatisfied: R,
    competingStructure: N,
    direct: b,
    residual: a,
    sameFormations: W,
    oppositeFormations: x,
    opposingDirect: M,
    opposingResidual: V,
    residualPositions: E,
    forceSatisfied: T,
    pure: F,
    categoryFacts: Z,
    categories: H,
    ...J ? { fakeFollowHint: J } : {},
    limitation: "按当前极强极弱及明干、本气、中余气和成势条件模型裁定；未成立时归回普通正格，综合调候与用神见用神裁定层。"
  };
}
function dn(e) {
  if (!e) return "未进入极强或极弱条件。";
  const t = (o) => o.map((s) => `${gt[s.position]}${s.source}${s.stem}${s.tenGod}`).join("、") || "无", n = e.fakeFollowHint ? `
假从提示：${e.fakeFollowHint}。` : "";
  return `${e.specializedName ? `${e.candidate}（${e.specializedName}）` : e.candidate}：${e.status}；旺衰${e.strengthStatus}，司权${e.commanderStem}${e.commanderGod}（${e.commanderSatisfied ? "符合" : "不符合"}）；其他特殊结构${e.competingStructure ? "存在，不能按本路线取格" : "未命中所列冲突"}。
明干与本气：${t(e.direct)}；中余气：${t(e.residual)}。
反向明干本气：${t(e.opposingDirect)}；反向中余气：${t(e.opposingResidual)}；成势支局：${[...e.sameFormations, ...e.oppositeFormations].map((o) => `${o.members}${o.name}${o.element}`).join("、") || "无"}；结构条件${e.forceSatisfied ? "满足" : "不满足"}。
异党类别：${e.categories.join("、") || "无"}。${n}${e.limitation}`;
}
const je = ze, ge = ke, xe = (e, t) => Object.keys(e).find((n) => e[n] === t);
function Si(e, t, n, i) {
  const o = e.day.stemElement, s = o, c = xe(je, o), m = je[o], g = ge[o], d = xe(ge, o);
  let v, b, a, r, y = [];
  if (n.source === "五合化气条件模型" && (i == null ? void 0 : i.status) === "成化") {
    const S = i.element, f = xe(je, S), O = S === "土" && "亥子丑".includes(e.month.zhi);
    v = "化神顺势", b = O ? [f, S] : [S, f], a = [xe(ge, S)], r = `以化神${S}为取向主体${O ? "；冬月化土先取火温土" : ""}`, y = [`化神偏旺时以所泄${je[S]}疏通、所克${ge[S]}分势；化神偏弱则专取生扶`, `克化神的${xe(ge, S)}在顺势基线列忌，仅在化神过亢无泄时作权变制化参考`];
  } else if (n.source !== "普通月令取格候选")
    switch (n.pattern) {
      case "曲直格":
        v = "曲直顺势", b = [c, s, m], a = [d], r = "印比顺势、食伤泄秀；土财见火通关可用，无火克印则忌";
        break;
      case "专旺格":
        v = "专旺顺势", b = [c, s], a = [g, d], r = "印比顺势", y = ["原局印轻时食伤可泄秀为喜，印重则食伤与印相碍不取"];
        break;
      case "从儿格":
        v = "从儿顺局", b = [g, m], a = [c, d], r = "食伤生财顺局，忌印星制食与官杀逆局", y = ["比劫在财旺时可生食伤助顺局，财轻时则争财转忌"];
        break;
      case "从财格":
        v = "从财顺势", b = [g, m], a = [c, s], r = "财星顺势、食伤生财";
        break;
      case "从杀格":
        v = "从杀顺势", b = [d, g], a = [m, c, s], r = "官杀顺势、财星生杀";
        break;
      case "从势格":
        v = "从势", b = [m, g, d], a = [c, s], r = "异党顺势，按原局最旺异党为主导";
        break;
      default:
        throw new Error(`未知特殊格局：${n.pattern}`);
    }
  else if (["极强", "身强", "偏强"].includes(t.status))
    v = "扶抑身强", b = [m, g, d], a = [c, s], r = "身强先看泄、耗、克";
  else if (["极弱", "身弱", "偏弱"].includes(t.status))
    v = "扶抑身弱", b = [c, s], a = [m, g, d], r = "身弱先看印比扶助";
  else {
    const S = "亥子丑".includes(e.month.zhi), f = "巳午未".includes(e.month.zhi), O = t.support.filter((C) => C.actionable).length + t.roots.filter((C) => C.actionable).length, W = t.constraint.filter((C) => C.actionable).length, x = O > W ? "偏生扶" : W > O ? "偏克泄" : "均衡";
    S ? (v = "中和调候流通", b = [.../* @__PURE__ */ new Set(["火", x === "偏克泄" ? c : m])], a = [...new Set(["水", x === "偏克泄" ? d : s].filter((C) => !b.includes(C)))], r = `中和生于冬月寒湿（微${x}），先取火暖局调候，辅以顺势流通`) : f ? (v = "中和调候流通", b = [.../* @__PURE__ */ new Set(["水", x === "偏克泄" ? c : m])], a = [...new Set(["火", x === "偏克泄" ? d : s].filter((C) => !b.includes(C)))], r = `中和生于夏月炎燥（微${x}），先取水润局调候，辅以顺势流通`) : x === "偏生扶" ? (v = "中和流通", b = [m, g], a = [s], r = "中和微偏生扶，主选食伤泄秀流通、财星适度疏导，忌比劫骤增破衡") : x === "偏克泄" ? (v = "中和流通", b = [c, s], a = [d], r = "中和微偏克泄，主选印星通关护身、比劫适度固本，忌官杀重压破衡") : (v = "中和流通", b = [m, c], a = [d], r = "中和生扶与克泄均衡，平运以食伤流通吐秀、印星护格为主，忌官杀骤克破衡"), y = ["岁运印比骤增转强时顺取泄耗，财官食伤骤增转弱时转取印比护身"];
  }
  return {
    rule: v,
    basedOn: { dayElement: o, strength: t.status, pattern: n.pattern, patternSource: n.source },
    favorable: b,
    unfavorable: a,
    basis: r,
    conditional: y,
    limitation: "仅为所列旺衰和格局模型下的基础取向，并非最终用神或喜忌；尚未综合调候、病药、格局成败、作用位置及岁运，也不能据此判定双方喜忌覆盖。"
  };
}
function un(e) {
  return `${e.rule}：${e.basis}；基础有利方向${e.favorable.join("、") || "随运平衡"}，基础不利方向${e.unfavorable.join("、") || "随运避偏"}。${e.conditional.length ? `条件：${e.conditional.join("；")}。` : ""}${e.limitation}`;
}
const gi = /* @__PURE__ */ JSON.parse('[{"id":"jia-zi-ren-repeated-no-fire","label":"甲木子月壬重缺火照暖","priority":210,"months":["子"],"dayMasters":["木"],"dayStems":["甲"],"minVisibleStemCounts":{"壬":2},"maxStemTotalCounts":{"丙":0,"丁":0},"usefulWuxing":"火","favorableOrder":["火"],"hint":"甲木子月壬水重透、原局无火，丙火照暖与水木扶抑分别核对","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三冬甲木","excerpt":"或壬水重出，丁火全无者，庸人也，得丙方妙。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丙","wuxing":"火","role":"照暖","targetStems":["甲"],"rank":"primary"}]}},{"id":"jia-chou-geng-present-no-ding","label":"甲木丑月庚透缺丁","priority":210,"months":["丑"],"dayMasters":["木"],"dayStems":["甲"],"requiredVisibleStems":["庚"],"maxStemTotalCounts":{"丁":0},"usefulWuxing":"火","favorableOrder":["火"],"hint":"甲木丑月庚透缺丁，核对引丁成暖的作用及庚木根气","policy":{"mode":"within-balance","source":{"title":"穷通宝鉴","section":"三冬甲木","excerpt":"先用庚噼甲，方引丁火始得木火有通明之象，故丁次之。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丁","wuxing":"火","role":"引火成暖","targetStems":["甲"],"rank":"primary"}]}},{"id":"yi-zi-missing-bing-thaw","label":"乙木子月缺丙解冻","priority":210,"months":["子"],"dayMasters":["木"],"dayStems":["乙"],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"火","favorableOrder":["火"],"hint":"乙木子月丙火未见，取丙解冻；丁火与丙火的调候作用分别判断","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三冬乙木","excerpt":"十一月乙木，花木寒冻，一阳来复，喜用丙火解冻。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丙","wuxing":"火","role":"解冻","targetStems":["乙"],"rank":"primary"}]}},{"id":"geng-chou-missing-bing-thaw","label":"庚金丑月缺丙解冻","priority":210,"months":["丑"],"dayMasters":["金"],"dayStems":["庚"],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"火","favorableOrder":["火"],"hint":"庚金丑月丙火未见，先核对解冻所需，再论丁火炼金","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三冬庚金","excerpt":"十二月庚金，寒气太重，且多湿泥，愈寒愈冻，先取丙火解冻，次取丁火炼金，甲亦不可少。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丙","wuxing":"火","role":"解冻","targetStems":["庚"],"rank":"primary"}]}},{"id":"geng-winter-no-fire-warm","label":"庚金亥月无火照暖","priority":210,"months":["亥"],"dayMasters":["金"],"dayStems":["庚"],"maxStemTotalCounts":{"丙":0,"丁":0},"usefulWuxing":"火","favorableOrder":["火"],"hint":"庚金亥月全无丙丁，丙火照暖为当前调候需求，丁火炼金另核条件","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三冬庚金","excerpt":"十月庚金，水冷性寒，非丁莫造，非丙不暖。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丙","wuxing":"火","role":"照暖","targetStems":["庚"],"rank":"primary"},{"stem":"丁","wuxing":"火","role":"锻炼","targetStems":["庚"],"rank":"secondary"}]}},{"id":"xin-zi-no-fire-warm","label":"辛金子月无火照暖","priority":210,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"maxStemTotalCounts":{"丙":0,"丁":0},"forbiddenFormationWuxings":["水"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"辛金子月无火且未成水局，取丙照暖；壬水淘洗另核原局承载","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三冬辛金","excerpt":"冬月辛金，须丙温暖方妙。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丙","wuxing":"火","role":"照暖","targetStems":["辛"],"rank":"primary"}]}},{"id":"gui-winter-missing-bing-thaw","label":"癸水子丑月缺丙解冻","priority":210,"months":["子","丑"],"dayMasters":["水"],"dayStems":["癸"],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"火","favorableOrder":["火"],"hint":"癸水子丑月丙火未见，先论解冻，再核对生扶与制化","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三冬癸水","excerpt":"凡冬季癸水，有丙透解冻，则金温水暖，两两相生","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丙","wuxing":"火","role":"解冻","targetStems":["癸"],"rank":"primary"}]}},{"id":"jia-si-wu-fire-no-water-moisten","label":"甲木巳午月火透无水润燥","priority":210,"months":["巳","午"],"dayMasters":["木"],"dayStems":["甲"],"optionalVisibleStems":["丙","丁"],"maxStemTotalCounts":{"壬":0,"癸":0},"usefulWuxing":"水","favorableOrder":["水"],"hint":"甲木巳午月火透无水，癸水润燥为当前需求；丁庚作用另看制化","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三夏甲木","excerpt":"四月甲木退气，丙火司权，先癸后丁。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"癸","wuxing":"水","role":"润燥","targetStems":["甲"],"rank":"primary"}]}},{"id":"yi-summer-fire-formation-no-water","label":"乙木夏月火局无水滋润","priority":210,"months":["巳","午","未"],"dayMasters":["木"],"dayStems":["乙"],"requiredVisibleStems":["丙"],"requiredFormationWuxings":["火"],"maxStemTotalCounts":{"壬":0,"癸":0},"usefulWuxing":"水","favorableOrder":["水"],"hint":"乙木夏月丙透火局、原局无水，核对癸水滋润与壬水解燥的作用","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三夏乙木","excerpt":"乙木重逢火位，名为气散之文，支成火局，泄乙精神，须用癸滋。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"癸","wuxing":"水","role":"滋润救泄","targetStems":["乙"],"rank":"primary"}]}},{"id":"wu-wu-fire-formation-no-water","label":"戊土午月火局无水润燥","priority":210,"months":["午"],"dayMasters":["土"],"dayStems":["戊"],"requiredFormationWuxings":["火"],"maxStemTotalCounts":{"壬":0,"癸":0},"usefulWuxing":"水","favorableOrder":["水"],"hint":"戊土午月火局无水，壬水润燥为当前需求，甲木疏土另核条件","policy":{"mode":"conditional","source":{"title":"穷通宝鉴","section":"三夏戊土","excerpt":"五月戊土，仲夏火炎，先看壬水，次取甲木，丙火酌用，用癸力微。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"壬","wuxing":"水","role":"润燥","targetStems":["戊"],"rank":"primary"}]}},{"id":"spring-wood-fire-warm","recommendationStems":[],"label":"春木丙丁温扶规则","priority":101,"months":["寅","卯","辰"],"dayMasters":["木"],"usefulWuxing":"火","hint":"春木湿寒，宜火暖扶发生机"},{"id":"spring-earth-fire-dry","recommendationStems":[],"label":"春土丙丁燥湿规则","priority":100,"months":["寅","卯","辰"],"dayMasters":["土"],"usefulWuxing":"火","hint":"春土湿滞，宜火暖燥湿培土"},{"id":"summer-wood-fire-cool","recommendationStems":[],"label":"夏月清润调候规则","priority":100,"months":["巳","午","未"],"dayMasters":["火","木"],"usefulWuxing":"水","hint":"燥热偏盛，宜先润燥降温"},{"id":"winter-water-wood-warm","recommendationStems":[],"label":"冬月温养调候规则","priority":100,"months":["亥","子","丑"],"dayMasters":["水","木"],"usefulWuxing":"火","hint":"寒湿偏盛，宜先温暖扶阳"},{"id":"winter-fire-wood-rescue","recommendationStems":[],"label":"冬火扶木救应规则","priority":110,"months":["亥","子","丑"],"dayMasters":["火"],"usefulWuxing":"木","hint":"冬火体绝，宜木生扶救应"},{"id":"winter-metal-fire-temper","recommendationStems":[],"label":"冬金丙丁锻炼规则","priority":105,"months":["亥","子","丑"],"dayMasters":["金"],"usefulWuxing":"火","hint":"金寒水冷，宜火温养锻炼"},{"id":"summer-metal-water-wash","recommendationStems":[],"label":"夏金壬癸洗淘规则","priority":102,"months":["巳","午","未"],"dayMasters":["金"],"usefulWuxing":"水","hint":"火烈金燥，宜水洗淘降温"},{"id":"winter-earth-fire-thaw","recommendationStems":[],"label":"冬土丙丁暖局规则","priority":101,"months":["亥","子","丑"],"dayMasters":["土"],"usefulWuxing":"火","hint":"土寒湿冻，宜火暖土解冻"},{"id":"autumn-wood-water-moisten","recommendationStems":[],"label":"秋木壬癸润燥规则","priority":103,"months":["申","酉","戌"],"dayMasters":["木"],"usefulWuxing":"水","hint":"秋木燥枯，宜水润滋养"},{"id":"autumn-metal-water-polish","recommendationStems":[],"label":"秋金壬癸清润规则","priority":102,"months":["申","酉","戌"],"dayMasters":["金"],"usefulWuxing":"水","hint":"秋金刚燥，宜水洗清润"},{"id":"yin-month-jia-bing-gui","recommendationStems":["丙","癸"],"label":"甲日寅月丙癸并用规则","priority":118,"months":["寅"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"甲木寅月，先丙后癸，温扶兼滋养"},{"id":"mao-month-jia-geng-wu-first","recommendationStems":["庚","戊"],"label":"甲日卯月庚金财资规则","priority":120,"months":["卯"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"金","favorableOrder":["金","土"],"hint":"甲木卯月庚金得所，须财资之；丁透另论"},{"id":"chen-month-jia-geng-first","recommendationStems":["庚"],"label":"甲日辰月先庚后壬规则","priority":119,"months":["辰"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"甲木辰月，先取庚金裁木成器"},{"id":"si-month-jia-gui-ding-geng","recommendationStems":["癸","丁","庚"],"label":"甲日巳月先癸后丁规则","priority":121,"months":["巳"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"水","favorableOrder":["水","火","金"],"hint":"甲木巳月，先癸后丁，庚金佐助"},{"id":"wu-month-jia-gui-ding-geng","recommendationStems":["癸","丁","庚"],"label":"甲日午月先癸后丁规则","priority":120,"months":["午"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"水","favorableOrder":["水","火","金"],"hint":"甲木午月，先癸后丁，庚金次辅"},{"id":"wu-month-jia-no-gui-use-ding","recommendationStems":["丁","庚"],"label":"甲日午月无癸用丁规则","priority":124,"months":["午"],"dayMasters":["木"],"dayStems":["甲"],"forbiddenVisibleStems":["癸"],"usefulWuxing":"火","favorableOrder":["火","金","水"],"hint":"甲木午月无癸透，可先用丁火，再酌庚金"},{"id":"wei-month-jia-ding-geng","label":"甲日未月先丁后庚规则","priority":119,"months":["未"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"火","favorableOrder":["火","金","水"],"policy":{"mode":"within-balance","source":{"title":"穷通宝鉴","section":"三夏甲木","excerpt":"六月三伏生寒，丁火退气。先丁后庚，无癸亦可。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"丁","wuxing":"火","role":"制金","targetStems":["庚"],"rank":"primary"},{"stem":"庚","wuxing":"金","role":"裁木","targetStems":["甲"],"rank":"secondary"}]},"hint":"甲木未月，丁庚取用需结合木盛、庚盛等条件；身弱时以水木扶助为基础，丁火制金的作用另看原局"},{"id":"shen-month-jia-bing-gui-first","recommendationStems":["丁","庚"],"label":"甲日申月丁尊庚次规则","priority":120,"months":["申"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"火","favorableOrder":["火","金"],"hint":"甲木申月，丁火为尊，庚金次之"},{"id":"you-month-jia-fire-forge","recommendationStems":["丁"],"label":"甲日酉月丁火为先规则","priority":120,"months":["酉"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"火","favorableOrder":["火","金"],"hint":"甲木酉月，先取丁火制金暖木"},{"id":"xu-month-jia-ding-gui-first","recommendationStems":["丁","癸"],"label":"甲日戌月丁癸取用规则","priority":120,"months":["戌"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"甲木戌月，丁火与癸水配合；木多另核庚金"},{"id":"hai-month-jia-bing-gui-first","recommendationStems":["庚","丁","丙"],"label":"甲日亥月庚丁为要丙次规则","priority":121,"months":["亥"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"甲木亥月，庚丁为要，丙火次之"},{"id":"zi-month-jia-ding-geng-bing","recommendationStems":["丁","庚","丙"],"label":"甲日子月丁先庚后丙佐规则","priority":121,"months":["子"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"火","favorableOrder":["火","金"],"hint":"甲木子月，先丁后庚，丙火为佐"},{"id":"chou-month-jia-geng-ding-first","recommendationStems":["庚","丁"],"label":"甲日丑月先庚后丁规则","priority":121,"months":["丑"],"dayMasters":["木"],"dayStems":["甲"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"甲木丑月先庚后丁，庚劈甲以引丁火"},{"id":"yin-month-yi-bing-gui","recommendationStems":["丙","癸"],"label":"乙日寅月先丙后癸规则","priority":117,"months":["寅"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"乙木寅月，先丙后癸"},{"id":"mao-month-yi-bing-gui","recommendationStems":["丙","癸"],"label":"乙日卯月丙癸君臣规则","priority":118,"months":["卯"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"乙木卯月，丙为君，癸为臣"},{"id":"chen-month-yi-gui-bing","recommendationStems":["癸","丙"],"label":"乙日辰月先癸后丙规则","priority":118,"months":["辰"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"乙木辰月，先癸后丙"},{"id":"si-month-yi-bing-gui-first","recommendationStems":["癸","丙"],"label":"乙日巳月先癸后丙规则","priority":121,"months":["巳"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"乙木巳月，先癸后丙"},{"id":"si-month-yi-bing-gui-second","recommendationStems":["癸","丙"],"label":"乙日巳月癸水为先丙火为次规则","priority":120,"months":["巳"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"乙木巳月，癸水为先，丙火为次"},{"id":"wu-month-yi-mangzhong-metal-water-fire-first","recommendationStems":["丙"],"label":"乙日午月上半月金水重丙先规则","priority":124,"months":["午"],"dayMasters":["木"],"dayStems":["乙"],"currentJieqi":["芒种"],"minWuxingCounts":{"金":2,"水":2},"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"乙木午月上半月而金水偏多，丙火为先"},{"id":"wu-month-yi-xiazhi-bing-gui","recommendationStems":["丙","癸"],"label":"乙日午月下半月丙癸齐用规则","priority":123,"months":["午"],"dayMasters":["木"],"dayStems":["乙"],"currentJieqi":["夏至"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"乙木午月下半月，丙癸齐用"},{"id":"wei-month-yi-bing-gui-first","recommendationStems":["癸","丙"],"label":"乙日未月先癸后丙规则","priority":120,"months":["未"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"乙木未月，先癸后丙"},{"id":"shen-month-yi-bing-gui-first","recommendationStems":["丙","癸"],"label":"乙日申月先丙后癸规则","priority":120,"months":["申"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"乙木申月，先丙后癸"},{"id":"you-month-yi-qiufen-bing-no-gui","recommendationStems":["丙","癸"],"label":"乙日酉月秋分后有丙无癸规则","priority":122,"months":["酉"],"dayMasters":["木"],"dayStems":["乙"],"currentJieqi":["秋分"],"requiredVisibleStems":["丙"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"乙木酉月秋分后，有丙无癸，可先取丙火向阳"},{"id":"you-month-yi-qiufen-gui-no-bing","recommendationStems":[],"label":"乙日酉月秋分后有癸无丙规则","priority":121,"months":["酉"],"dayMasters":["木"],"dayStems":["乙"],"currentJieqi":["秋分"],"requiredVisibleStems":["癸"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"乙木酉月秋分后，有癸无丙，多主名利虚花"},{"id":"you-month-yi-bailu-ren-temporary","recommendationStems":["壬"],"label":"乙日酉月白露后无癸姑用壬规则","priority":120,"months":["酉"],"dayMasters":["木"],"dayStems":["乙"],"currentJieqi":["白露"],"requiredVisibleStems":["壬"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"乙木酉月白露后无癸透，可姑用壬水"},{"id":"xu-month-yi-gui-xin-first","recommendationStems":["癸","辛"],"label":"乙日戌月癸辛取用规则","priority":120,"months":["戌"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"乙木戌月癸水滋养，辛金发源"},{"id":"hai-month-yi-bing-gui-first","recommendationStems":["丙","戊"],"label":"乙日亥月丙用戊次规则","priority":121,"months":["亥"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"乙木亥月，丙火为用，戊土次之"},{"id":"zi-month-yi-bing-only","recommendationStems":["丙"],"label":"乙日子月专用丙火解冻规则","priority":121,"months":["子"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"乙木子月专用丙火解冻"},{"id":"chou-month-yi-bing-only","recommendationStems":["丙"],"label":"乙日丑月专取丙火规则","priority":121,"months":["丑"],"dayMasters":["木"],"dayStems":["乙"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"乙木丑月，专取丙火"},{"id":"yin-month-bing-ren-geng-first","recommendationStems":["壬","庚"],"label":"丙日寅月壬水为尊庚金为佐规则","priority":115,"months":["寅"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火寅月，壬水为尊，庚金佐之"},{"id":"yin-month-bing-no-ren-use-gui","recommendationStems":["癸"],"label":"丙日寅月无壬用癸规则","priority":120,"months":["寅"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["癸"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火寅月无壬而癸透，可先取癸水权代"},{"id":"yin-month-bing-double-geng-no-xin","recommendationStems":[],"label":"丙日寅月双庚无辛清贵规则","priority":123,"months":["寅"],"dayMasters":["火"],"dayStems":["丙"],"minVisibleStemCounts":{"庚":2},"maxVisibleStemCounts":{"庚":2},"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火寅月双庚无辛，可上清贵"},{"id":"yin-month-bing-geng-xin-mixed","recommendationStems":[],"label":"丙日寅月庚辛混杂常人规则","priority":122,"months":["寅"],"dayMasters":["火"],"dayStems":["丙"],"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火寅月庚辛并透，多主常人"},{"id":"mao-month-bing-ren-first","recommendationStems":["壬"],"label":"丙日卯月专用壬水规则","priority":115,"months":["卯"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","hint":"丙火卯月，专用壬水"},{"id":"mao-month-bing-no-ren-ji-temporary","recommendationStems":["己"],"label":"丙日卯月无壬己土姑用规则","priority":120,"months":["卯"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["己"],"forbiddenVisibleStems":["壬"],"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"丙火卯月无壬透，可姑用己土"},{"id":"chen-month-bing-ren-first","recommendationStems":["壬"],"label":"丙日辰月壬水为主规则","priority":115,"months":["辰"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","hint":"丙火辰月，以壬水为主；成土局再参甲木"},{"id":"chen-month-bing-jia-no-ren","recommendationStems":[],"label":"丙日辰月有甲无壬浊富规则","priority":121,"months":["辰"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["甲"],"distinctStemGroupCounts":[{"stems":["甲","壬"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"丙火辰月有甲无壬，多主劳碌浊富"},{"id":"si-month-bing-no-ren-use-gui","recommendationStems":["癸"],"label":"丙日巳月无壬用癸规则","priority":121,"months":["巳"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["癸"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火巳月无壬透而癸透，可先取癸水权代"},{"id":"si-month-bing-no-ren-gui-geng","recommendationStems":[],"label":"丙日巳月无壬见庚透癸规则","priority":122,"months":["巳"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["癸","庚"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火巳月无壬而庚癸同透，层次可至不富必贵"},{"id":"wu-month-bing-no-ren-use-gui","recommendationStems":["癸"],"label":"丙日午月无壬用癸规则","priority":121,"months":["午"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["癸"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"丙火午月无壬透而癸透，可先取癸水权代"},{"id":"wu-month-bing-ren-no-geng","recommendationStems":[],"label":"丙日午月独壬无庚页监规则","priority":120,"months":["午"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬"],"maxVisibleStemCounts":{"壬":1},"forbiddenVisibleStems":["庚"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火午月独壬无庚，多主页监"},{"id":"wu-month-bing-ren-geng-tu-misc","recommendationStems":[],"label":"丙日午月壬庚见戊己杂乱规则","priority":122,"months":["午"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬","庚"],"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火午月壬庚高透而见戊己杂乱，多主异路功名"},{"id":"wu-month-bing-ding-ren-he","recommendationStems":[],"label":"丙日午月丁壬紧贴相合待核规则","priority":124,"months":["午"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["丁","壬"],"requiredVisibleStemDistancePairs":[{"stems":["丁","壬"],"maxDistance":1}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火午月丁壬紧贴，核对壬水是否受合绊"},{"id":"wei-month-bing-geng-ren-kejia","recommendationStems":[],"label":"丙日未月庚壬两透名宦规则","priority":123,"months":["未"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["庚","壬"],"requiredVisibleStemDistancePairs":[{"stems":["庚","壬"],"maxDistance":1}],"forbiddenVisibleStems":["戊","己"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火未月庚壬贴身两透且不杂戊己，可云科甲名宦"},{"id":"wei-month-bing-ren-no-geng-no-wu","recommendationStems":[],"label":"丙日未月无庚有壬小贵规则","priority":120,"months":["未"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬"],"forbiddenVisibleStems":["庚","戊","己"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火未月无庚而有壬且不见戊己，多主小富小贵"},{"id":"wei-month-bing-ren-wu-no-geng","recommendationStems":[],"label":"丙日未月无庚有壬见戊规则","priority":120,"months":["未"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬","戊"],"forbiddenVisibleStems":["庚","己"],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"丙火未月无庚而有壬见戊，多主为贤而已"},{"id":"wei-month-bing-ji-mixed-vulgar","recommendationStems":[],"label":"丙日未月己土混杂庸俗规则","priority":121,"months":["未"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["己"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火未月己土出干混杂，多主庸夫俗子"},{"id":"shen-month-bing-wu-xin-first","recommendationStems":["壬"],"label":"丙日申月取壬映光规则","priority":120,"months":["申"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","favorableOrder":["水"],"hint":"丙火申月，取壬映光；壬多时取戊制水"},{"id":"you-month-bing-ren-first","recommendationStems":["壬"],"label":"丙日酉月壬水辅映规则","priority":115,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","hint":"丙火酉月，壬水辅映"},{"id":"you-month-bing-metal-formation-no-xin","recommendationStems":[],"label":"丙日酉月金局无辛饿莩规则","priority":127,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredFormationWuxings":["金"],"forbiddenVisibleStems":["辛","丁"],"maxVisibleStemCounts":{"丙":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月支成金局而无辛出干，多主朱门饿莩"},{"id":"you-month-bing-metal-formation-xin-follow-wealth","recommendationStems":[],"label":"丙日酉月金局辛透从才规则","priority":127,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredFormationWuxings":["金"],"requiredVisibleStems":["辛"],"maxCompanionVisibleCount":0,"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","土"],"hint":"丙火酉月支成金局而辛透且不见比劫，可按从才格看"},{"id":"you-month-bing-wu-heavy-false-scholar","recommendationStems":[],"label":"丙日酉月戊多困水假斯文规则","priority":126,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬","戊"],"minWuxingCounts":{"土":3},"minStemTotalCounts":{"戊":2},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月壬透而戊土偏多，多主假作斯文"},{"id":"you-month-bing-one-ren-rich","recommendationStems":[],"label":"丙日酉月一壬高透富贵规则","priority":125,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬"],"minVisibleStemCounts":{"丙":2,"壬":1},"maxVisibleStemCounts":{"壬":1},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月多丙而一壬高透，可主富贵双全"},{"id":"you-month-bing-hidden-ren-xiucai","recommendationStems":[],"label":"丙日酉月壬藏支秀才规则","priority":124,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"forbiddenVisibleStems":["辛"],"requiredHiddenStems":["壬"],"maxHiddenStemCounts":{"壬":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月壬水藏支不透，多主秀才"},{"id":"you-month-bing-ding-xin-cunning","recommendationStems":[],"label":"丙日酉月丁制辛奸诈规则","priority":123,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["丁","辛"],"maxVisibleStemCounts":{"丁":1},"distinctStemGroupCounts":[{"stems":["丁","辛"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月丁辛同透，多主奸诈不识高低"},{"id":"you-month-bing-xin-poor","recommendationStems":[],"label":"丙日酉月辛透贫苦规则","priority":122,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["辛"],"distinctStemGroupCounts":[{"stems":["丁","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月辛金透干，多主贫苦到老"},{"id":"you-month-bing-no-ren-use-gui","recommendationStems":["癸"],"label":"丙日酉月无壬用癸规则","priority":121,"months":["酉"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["癸"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丙火酉月无壬而癸透，可先取癸水权代，但功名不久"},{"id":"xu-month-bing-jia-ren-first","recommendationStems":["甲","壬"],"label":"丙日戌月先甲后壬规则","priority":115,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丙火戌月，先甲木、次壬水"},{"id":"xu-month-bing-hidden-ren-gui-page","recommendationStems":[],"label":"丙日戌月壬癸藏支页监规则","priority":122,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"distinctStemGroupCounts":[{"stems":["甲","壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"丙火戌月壬癸藏支不透，多主页监而已"},{"id":"xu-month-bing-geng-wu-trap-jia-ren","recommendationStems":[],"label":"丙日戌月庚戊困木水庸才规则","priority":124,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["庚","戊"],"minStemTotalCounts":{"甲":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"scope":"total"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丙火戌月庚戊困住木水，多主庸才"},{"id":"xu-month-bing-hidden-jia-ren-no-geng","recommendationStems":[],"label":"丙日戌月甲藏壬透秀才规则","priority":123,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬"],"requiredHiddenStems":["甲"],"forbiddenVisibleStems":["庚"],"distinctStemGroupCounts":[{"stems":["甲","壬"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丙火戌月甲藏壬透而无庚破甲，可许秀才"},{"id":"xu-month-bing-jia-ren-all","recommendationStems":[],"label":"丙日戌月甲壬两透富贵规则","priority":123,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"distinctStemGroupCounts":[{"stems":["甲","壬"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丙火戌月甲壬两透，多主富贵非凡"},{"id":"xu-month-bing-jia-gui-no-ren","recommendationStems":[],"label":"丙日戌月有甲无壬得癸规则","priority":122,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["甲","癸"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丙火戌月有甲无壬而癸透，可作异路功名"},{"id":"xu-month-bing-no-jia-no-ren-no-gui","recommendationStems":[],"label":"丙日戌月无甲壬癸下格规则","priority":124,"months":["戌"],"dayMasters":["火"],"dayStems":["丙"],"distinctStemGroupCounts":[{"stems":["甲","壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["甲","壬","癸"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丙火戌月无甲壬癸，可直断下格"},{"id":"zi-month-bing-wu-xin-first","recommendationStems":["壬","戊"],"label":"丙日子月壬水为尊戊土为佐规则","priority":121,"months":["子"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"丙火子月，壬水为尊，戊土为佐"},{"id":"zi-month-bing-ren-wu-both-visible","recommendationStems":[],"label":"丙日子月壬戊齐透取用规则","priority":126,"months":["子"],"dayMasters":["火"],"dayStems":["丙"],"requiredVisibleStems":["壬","戊"],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"丙火子月壬戊两透，壬为最、戊为佐"},{"id":"chou-month-bing-wu-xin-first","recommendationStems":["壬"],"label":"丙日丑月取壬及土多取甲规则","priority":121,"months":["丑"],"dayMasters":["火"],"dayStems":["丙"],"usefulWuxing":"水","favorableOrder":["水"],"hint":"丙火丑月，喜壬为用；土多时还须甲木"},{"id":"yin-month-ding-geng-chop-jia","recommendationStems":["庚"],"label":"丁日寅月庚劈甲引丁规则","priority":118,"months":["寅"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"金","favorableOrder":["金","木"],"hint":"丁火寅月，取庚劈甲引丁"},{"id":"mao-month-ding-geng-yi-greedy-combine","recommendationStems":[],"label":"丁日卯月庚乙俱透贪合规则","priority":122,"months":["卯"],"dayMasters":["火"],"dayStems":["丁"],"requiredVisibleStems":["庚","乙"],"usefulWuxing":"金","favorableOrder":["金","木"],"hint":"丁火卯月庚乙俱透，多主贪合贫困"},{"id":"mao-month-ding-jia-geng-first","recommendationStems":["庚","甲"],"label":"丁日卯月先庚后甲规则","priority":118,"months":["卯"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"金","favorableOrder":["金","木"],"hint":"丁火卯月，先庚去乙，后甲引丁"},{"id":"chen-month-ding-jia-geng-first","recommendationStems":["甲","庚"],"label":"丁日辰月先甲后庚规则","priority":119,"months":["辰"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火辰月，先甲后庚；木局时另取庚先"},{"id":"si-month-ding-geng-jia-first","recommendationStems":["甲","庚"],"label":"丁日巳月甲引丁庚劈甲规则","priority":119,"months":["巳"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火巳月，取甲引丁、庚劈甲；甲多时庚为先"},{"id":"wu-month-ding-gui-unique-kill","recommendationStems":[],"label":"丁日午月癸透独杀当权规则","priority":121,"months":["午"],"dayMasters":["火"],"dayStems":["丁"],"requiredVisibleStems":["癸"],"maxVisibleStemCounts":{"癸":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"丁火午月癸水独透，可作独杀当权"},{"id":"wu-month-ding-geng-ren-tu-ordinary","recommendationStems":[],"label":"丁日午月庚壬两透见土常人规则","priority":123,"months":["午"],"dayMasters":["火"],"dayStems":["丁"],"requiredVisibleStems":["庚","壬"],"requiredFormationWuxings":["火"],"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丁火午月支成火局，庚壬两透而土透制壬，多主常人"},{"id":"wu-month-ding-geng-ren-kejia","recommendationStems":[],"label":"丁日午月庚壬两透科甲规则","priority":122,"months":["午"],"dayMasters":["火"],"dayStems":["丁"],"requiredVisibleStems":["庚","壬"],"requiredFormationWuxings":["火"],"minCompanionVisibleCount":1,"forbiddenVisibleStems":["戊","己"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丁火午月支成火局、干见火出，庚壬两透无土制，科甲定然"},{"id":"wei-month-ding-geng-jia-first","recommendationStems":["甲","壬"],"label":"丁日未月甲主壬次规则","priority":119,"months":["未"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"丁火未月，专取甲木，壬水次之"},{"id":"shen-month-ding-geng-jia-first","recommendationStems":["甲","庚"],"label":"丁日申月甲主庚劈甲规则","priority":119,"months":["申"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火申月，甲木为主、庚劈甲引丁，可借丙暖金晒木"},{"id":"you-month-ding-jia-geng-bing","recommendationStems":["甲","庚","丙"],"label":"丁日酉月甲庚丙参用规则","priority":115,"months":["酉"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金","火"],"hint":"丁火酉月，甲木引丁、庚金劈甲，丙火参用"},{"id":"you-month-ding-xin-follow-wealth","recommendationStems":[],"label":"丁日酉月辛金从才规则","priority":127,"months":["酉"],"dayMasters":["火"],"dayStems":["丁"],"requiredFormationWuxings":["金"],"requiredVisibleStems":["辛"],"maxCompanionVisibleCount":0,"minWuxingCounts":{"金":4},"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","土"],"hint":"丁火酉月金势成局而辛透、不见庚且无比劫，可按从才格看"},{"id":"xu-month-ding-geng-jia-first","recommendationStems":["甲","庚"],"label":"丁日戌月甲庚并用规则","priority":119,"months":["戌"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火戌月，专用甲庚，甲引丁、庚劈甲"},{"id":"hai-month-ding-geng-jia-first","recommendationStems":["甲","庚"],"label":"丁日亥月甲尊庚佐规则","priority":119,"months":["亥"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火亥月，甲木为尊，庚金为佐"},{"id":"zi-month-ding-follow-kill-broken-by-companion","recommendationStems":[],"label":"丁日子月从杀见比破格规则","priority":127,"months":["子"],"dayMasters":["火"],"dayStems":["丁"],"requiredVisibleStems":["癸","庚"],"minWuxingCounts":{"水":5,"金":2},"minVisibleStemCounts":{"丁":2},"maxTenGodCategoryTotalCounts":{"印星":0},"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火子月水旺癸强而见丁比出干，多难合从杀格"},{"id":"zi-month-ding-follow-kill-water-prosper","recommendationStems":[],"label":"丁日子月水旺从杀规则","priority":126,"months":["子"],"dayMasters":["火"],"dayStems":["丁"],"requiredVisibleStems":["癸","庚"],"minWuxingCounts":{"水":5,"金":2},"maxTenGodCategoryTotalCounts":{"比劫":0,"印星":0},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"丁火子月水多癸旺而金无比印，可按弃命从杀看"},{"id":"zi-month-ding-jia-geng","recommendationStems":["甲","庚"],"label":"丁日子月甲庚并用规则","priority":116,"months":["子"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火子月，甲木为尊，庚金佐之"},{"id":"chou-month-ding-jia-geng","recommendationStems":["甲","庚"],"label":"丁日丑月甲木为尊庚金佐之规则","priority":116,"months":["丑"],"dayMasters":["火"],"dayStems":["丁"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"丁火丑月，甲木为尊，庚金佐之"},{"id":"yin-mao-month-wu-no-geng-no-resource-follow-kill-fail","recommendationStems":[],"label":"戊日寅卯月无庚无比印难从杀规则","priority":123,"months":["寅","卯"],"dayMasters":["土"],"dayStems":["戊"],"forbiddenVisibleStems":["庚"],"minWuxingCounts":{"木":4},"minTenGodCategoryVisibleCounts":{"官杀":2},"maxTenGodCategoryVisibleCounts":{"比劫":0,"印星":0},"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"戊土寅卯月木多而无庚且无比印，难作从杀"},{"id":"yin-month-wu-bing-jia-first","recommendationStems":["丙","甲"],"label":"戊日寅月先丙后甲规则","priority":119,"months":["寅"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"戊土寅月，先丙后甲"},{"id":"mao-month-wu-bing-jia-first","recommendationStems":["丙","甲"],"label":"戊日卯月先丙后甲规则","priority":119,"months":["卯"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"戊土卯月，先丙后甲"},{"id":"chen-month-wu-officer-party-geng","recommendationStems":["庚"],"label":"戊日辰月官杀会党得庚规则","priority":126,"months":["辰"],"dayMasters":["土"],"dayStems":["戊"],"requiredFormationWuxings":["木"],"requiredFormationTenGodCategories":["官杀"],"requiredVisibleStems":["庚"],"distinctStemGroupCounts":[{"stems":["甲","乙"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"戊土辰月支成木局且甲乙并透，得庚可扫官杀而主富贵"},{"id":"chen-month-wu-officer-party-no-geng","recommendationStems":[],"label":"戊日辰月官杀会党无庚浅薄规则","priority":125,"months":["辰"],"dayMasters":["土"],"dayStems":["戊"],"requiredFormationWuxings":["木"],"requiredFormationTenGodCategories":["官杀"],"forbiddenVisibleStems":["庚"],"distinctStemGroupCounts":[{"stems":["甲","乙"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"火","favorableOrder":["火","金"],"hint":"戊土辰月支成木局而甲乙并透，若无庚多主浅薄"},{"id":"chen-month-wu-follow-kill","recommendationStems":[],"label":"戊日辰月木多无比印从杀规则","priority":124,"months":["辰"],"dayMasters":["土"],"dayStems":["戊"],"forbiddenVisibleStems":["庚"],"minWuxingCounts":{"木":4},"minTenGodCategoryVisibleCounts":{"官杀":2},"maxTenGodCategoryVisibleCounts":{"比劫":0,"印星":0},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"戊土辰月木多而无比印透，可按从杀格看"},{"id":"si-month-wu-gui-bing-first","recommendationStems":["甲","丙","癸"],"label":"戊日巳月甲先丙癸为佐规则","priority":120,"months":["巳"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"木","favorableOrder":["木","火","水"],"hint":"戊土巳月，先甲木疏土，丙火、癸水为佐"},{"id":"wu-month-wu-gui-bing-first","recommendationStems":["壬","甲"],"label":"戊日午月先壬后甲规则","priority":120,"months":["午"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"戊土午月，先壬后甲"},{"id":"wu-month-wu-ren-jia-both-visible","recommendationStems":[],"label":"戊日午月壬甲齐透取用规则","priority":126,"months":["午"],"dayMasters":["土"],"dayStems":["戊"],"requiredVisibleStems":["壬","甲"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"戊土午月壬甲两透，先壬后甲"},{"id":"wei-month-wu-gui-bing-jia","recommendationStems":["癸","丙","甲"],"label":"戊日未月先癸后丙甲规则","priority":119,"months":["未"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"水","favorableOrder":["水","火","木"],"hint":"戊土未月，先看癸水，次用丙火甲木"},{"id":"wei-month-wu-gui-jia-no-bing","recommendationStems":[],"label":"戊日未月有癸无丙见甲规则","priority":121,"months":["未"],"dayMasters":["土"],"dayStems":["戊"],"requiredVisibleStems":["癸","甲"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木","火"],"hint":"戊土未月有癸无丙而见甲，可许秀才"},{"id":"wei-month-wu-gui-no-bing-no-jia","recommendationStems":[],"label":"戊日未月有癸无丙无甲规则","priority":120,"months":["未"],"dayMasters":["土"],"dayStems":["戊"],"requiredVisibleStems":["癸"],"forbiddenVisibleStems":["甲"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","火","木"],"hint":"戊土未月有癸无丙且无甲，仅主略富"},{"id":"shen-month-wu-bing-gui-jia-first","recommendationStems":["丙","癸","甲"],"label":"戊日申月先丙后癸甲木次之规则","priority":115,"months":["申"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"戊土申月，先丙后癸，甲木次之"},{"id":"shen-month-wu-bing-gui-jia-all","recommendationStems":[],"label":"戊日申月丙癸甲全透极品规则","priority":124,"months":["申"],"dayMasters":["土"],"dayStems":["戊"],"requiredVisibleStems":["丙","癸","甲"],"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"戊土申月丙癸甲全透，可至富贵极品"},{"id":"shen-month-wu-gui-jia-no-bing","recommendationStems":["癸","甲"],"label":"戊日申月无丙得癸甲规则","priority":123,"months":["申"],"dayMasters":["土"],"dayStems":["戊"],"requiredVisibleStems":["癸","甲"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木","火"],"hint":"戊土申月无丙得癸甲，可主清雅家富"},{"id":"shen-month-wu-no-gui-no-jia","recommendationStems":[],"label":"戊日申月无癸无甲常人规则","priority":121,"months":["申"],"dayMasters":["土"],"dayStems":["戊"],"distinctStemGroupCounts":[{"stems":["癸","甲"],"maxDistinctCount":0,"scope":"total"}],"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"戊土申月无癸无甲，多主常人"},{"id":"shen-month-wu-no-bing-no-gui-no-jia","recommendationStems":[],"label":"戊日申月丙甲癸俱无下流规则","priority":125,"months":["申"],"dayMasters":["土"],"dayStems":["戊"],"distinctStemGroupCounts":[{"stems":["丙","癸","甲"],"maxDistinctCount":0,"scope":"total"}],"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"戊土申月丙甲癸俱无，下流可断"},{"id":"you-month-wu-bing-gui-first","recommendationStems":["丙","癸"],"label":"戊日酉月先丙后癸规则","priority":115,"months":["酉"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"戊土酉月，丙火先照暖、癸水次滋润"},{"id":"you-month-wu-bing-gui-all","recommendationStems":[],"label":"戊日酉月丙癸两透科甲规则","priority":123,"months":["酉"],"dayMasters":["土"],"dayStems":["戊"],"requiredVisibleStems":["丙","癸"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"戊土酉月丙癸两透，可至科甲"},{"id":"you-month-wu-no-bing-no-gui","recommendationStems":[],"label":"戊日酉月癸丙全无奔流规则","priority":124,"months":["酉"],"dayMasters":["土"],"dayStems":["戊"],"distinctStemGroupCounts":[{"stems":["丙","癸"],"maxDistinctCount":0,"scope":"total"}],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"戊土酉月癸丙全无，多主奔流"},{"id":"xu-month-wu-jia-bing-gui","recommendationStems":["甲","丙","癸"],"label":"戊日戌月先甲后丙癸规则","priority":120,"months":["戌"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"木","favorableOrder":["木","火","水"],"hint":"戊土戌月，先甲疏土，次用丙火癸水"},{"id":"hai-month-wu-bing-jia-first","recommendationStems":["甲","丙"],"label":"戊日亥月先甲后丙规则","priority":120,"months":["亥"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"木","favorableOrder":["木","火"],"hint":"戊土亥月，先甲后丙"},{"id":"zi-month-wu-bing-jia-first","recommendationStems":["丙","甲"],"label":"戊日子月先丙后甲规则","priority":120,"months":["子"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"戊土子月，先丙后甲"},{"id":"chou-month-wu-bing-jia-first","recommendationStems":["丙","甲"],"label":"戊日丑月先丙后甲规则","priority":121,"months":["丑"],"dayMasters":["土"],"dayStems":["戊"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"戊土丑月，先丙后甲"},{"id":"yin-month-ji-bing-jia-first","recommendationStems":["丙"],"label":"己日寅月丙火为尊规则","priority":119,"months":["寅"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"己土寅月，以丙火照暖为尊"},{"id":"mao-month-ji-follow-kill-no-resource","recommendationStems":[],"label":"己日卯月无比印从杀贵规则","priority":124,"months":["卯"],"dayMasters":["土"],"dayStems":["己"],"minWuxingCounts":{"木":4},"maxTenGodCategoryVisibleCounts":{"比劫":0,"印星":0},"maxTenGodCategoryHiddenCounts":{"比劫":0,"印星":0},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"己土卯月木势偏盛而明暗无比印，可作从杀贵论"},{"id":"mao-month-ji-jia-gui-first","recommendationStems":["甲","癸"],"label":"己日卯月先甲后癸规则","priority":119,"months":["卯"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"己土卯月，先取甲木疏土，次取癸水润土"},{"id":"chen-month-ji-bing-gui-jia","recommendationStems":["丙","癸","甲"],"label":"己日辰月先丙后癸再甲规则","priority":119,"months":["辰"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"己土辰月，先丙后癸，再随局取甲疏土"},{"id":"si-wu-wei-month-ji-no-gui-ren-allowed","recommendationStems":["壬"],"label":"己日夏月无癸有壬权代规则","priority":121,"months":["巳","午","未"],"dayMasters":["土"],"dayStems":["己"],"requiredVisibleStems":["壬"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"己土夏月无癸而壬透，可暂取壬水权代"},{"id":"si-month-ji-bing-gui-first","recommendationStems":["癸","丙"],"label":"己日巳月先癸后丙规则","priority":120,"months":["巳"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"己土巳月，先癸后丙"},{"id":"wu-month-ji-gui-bing-first","recommendationStems":["癸","丙"],"label":"己日午月先癸后丙规则","priority":120,"months":["午"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"己土午月，先癸后丙"},{"id":"wei-month-ji-gui-bing-first","recommendationStems":["癸","丙"],"label":"己日未月先癸后丙规则","priority":115,"months":["未"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"己土未月，癸水为要、丙火次之"},{"id":"shen-month-ji-bing-jia-first","recommendationStems":["癸","丙","辛"],"label":"己日申月先癸后丙规则","priority":119,"months":["申"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"水","favorableOrder":["水","火","金"],"hint":"己土申月，先癸后丙，辛金辅癸"},{"id":"you-month-ji-gui-bing","recommendationStems":["癸","丙"],"label":"己日酉月先癸后丙规则","priority":116,"months":["酉"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"己土酉月，先癸后丙"},{"id":"xu-month-ji-gui-bing-jia","recommendationStems":["癸","丙","甲"],"label":"己日戌月先癸后丙兼甲规则","priority":119,"months":["戌"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"水","favorableOrder":["水","火","木"],"hint":"己土戌月，先癸后丙；土盛再核甲木疏土"},{"id":"hai-month-ji-bing-jia-first","recommendationStems":["丙","甲"],"label":"己日亥月先丙后甲规则","priority":120,"months":["亥"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"己土亥月，先丙后甲"},{"id":"zi-month-ji-bing-jia-first","recommendationStems":["丙","甲"],"label":"己日子月先丙后甲规则","priority":120,"months":["子"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"己土子月，先丙后甲"},{"id":"chou-month-ji-bing-jia-first","recommendationStems":["丙","甲"],"label":"己日丑月先丙后甲规则","priority":120,"months":["丑"],"dayMasters":["土"],"dayStems":["己"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"己土丑月，先丙后甲"},{"id":"yin-month-geng-bing-jia-visible","recommendationStems":[],"label":"庚日寅月丙甲两透科甲规则","priority":123,"months":["寅"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丙","甲"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金寅月丙甲两透，科甲显荣"},{"id":"yin-month-geng-bing-jia-first","recommendationStems":["丙","甲","丁"],"label":"庚日寅月先丙甲丁次规则","priority":119,"months":["寅"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金寅月，先用丙暖庚，甲木疏土，丁火次之"},{"id":"mao-month-geng-ding-first","recommendationStems":["丁","甲","庚"],"label":"庚日卯月专用丁火规则","priority":118,"months":["卯"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木","金"],"hint":"庚金卯月，专用丁火，甲引丁、庚劈甲"},{"id":"mao-month-geng-ding-jia-visible-geng-hidden","recommendationStems":[],"label":"庚日卯月丁甲透支见庚规则","priority":123,"months":["卯"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁","甲"],"requiredHiddenStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木","金"],"hint":"庚金卯月丁甲两透、支见庚制甲，得中和方论大贵"},{"id":"mao-month-geng-bing-without-ding","recommendationStems":[],"label":"庚日卯月无丁有丙异路规则","priority":122,"months":["卯"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丙"],"maxStemTotalCounts":{"丁":0},"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金卯月无丁有丙，异路功名"},{"id":"chen-month-geng-jia-ding-first","recommendationStems":["甲","丁"],"label":"庚日辰月先甲后丁规则","priority":119,"months":["辰"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"木","favorableOrder":["木","火"],"hint":"庚金辰月，先甲疏土，后丁炼金"},{"id":"chen-month-geng-jia-ding-visible-no-peer","recommendationStems":[],"label":"庚日辰月丁甲两透无比肩科甲规则","priority":123,"months":["辰"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁","甲"],"maxVisibleStemCounts":{"庚":1},"usefulWuxing":"木","favorableOrder":["木","火"],"hint":"庚金辰月丁甲两透且不见比肩，可论科甲"},{"id":"chen-month-geng-jia-hidden-ding-visible","recommendationStems":[],"label":"庚日辰月甲藏丁透异路规则","priority":122,"months":["辰"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁"],"requiredHiddenStems":["甲"],"maxVisibleStemCounts":{"甲":0},"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金辰月甲藏丁透，异路功名"},{"id":"si-month-geng-ren-wu-bing-first","recommendationStems":["壬","戊","丙"],"label":"庚日巳月先壬次戊丙佐规则","priority":122,"months":["巳"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"水","favorableOrder":["水","土","火"],"hint":"庚金巳月，先壬次戊，丙火佐之"},{"id":"si-month-geng-ren-wu-bing-visible","recommendationStems":[],"label":"庚日巳月壬戊丙俱全登科规则","priority":123,"months":["巳"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["壬","戊","丙"],"usefulWuxing":"水","favorableOrder":["水","土","火"],"hint":"庚金巳月壬戊丙俱透，登科及第"},{"id":"wu-month-geng-ren-first-gui-next","recommendationStems":["壬","癸"],"label":"庚日午月专用壬水癸次规则","priority":122,"months":["午"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"庚金午月，专用壬水，癸水次之"},{"id":"wei-month-geng-ding-jia-first","recommendationStems":["丁","甲"],"label":"庚日未月先丁后甲规则","priority":121,"months":["未"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金未月，先丁后甲；支会土局另论甲先丁后"},{"id":"shen-month-geng-jia-bing-first","recommendationStems":["丁","甲"],"label":"庚日申月丁煅甲引规则","priority":120,"months":["申"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金申月，丁火煅炼，甲木引丁"},{"id":"shen-month-geng-ding-jia-visible","recommendationStems":[],"label":"庚日申月丁甲两透青云规则","priority":123,"months":["申"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁","甲"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金申月丁甲两透，定步青云"},{"id":"you-month-geng-jia-ding-first","recommendationStems":["丁","甲"],"label":"庚日酉月先丁次甲规则","priority":120,"months":["酉"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金酉月，先丁次甲"},{"id":"you-month-geng-ding-jia","recommendationStems":[],"label":"庚日酉月丁甲丙同见规则","priority":123,"months":["酉"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁","甲","丙"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金酉月丁甲透且见丙，原文论功名显赫"},{"id":"xu-month-geng-jia-ren","recommendationStems":["甲","壬"],"label":"庚日戌月甲先壬后规则","priority":120,"months":["戌"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"庚金戌月，甲先疏土，壬后洗金"},{"id":"hai-month-geng-ding-bing-jia","recommendationStems":["丁","丙","甲"],"label":"庚日亥月丁造丙暖规则","priority":121,"months":["亥"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金亥月，丁火造庚、丙火照暖，甲木配丁另核"},{"id":"hai-month-geng-ding-jia-visible-no-water-formation","recommendationStems":["丁","甲"],"label":"庚日亥月丁甲透而无水局规则","priority":122,"months":["亥"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁","甲"],"forbiddenFormationWuxings":["水"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金亥月丁甲两透且支无水局，可参古籍一榜之象"},{"id":"zi-month-geng-ding-jia-visible-bing-hidden","recommendationStems":[],"label":"庚日子月丁甲透丙藏科甲规则","priority":126,"months":["子"],"dayMasters":["金"],"dayStems":["庚"],"requiredVisibleStems":["丁","甲"],"requiredHiddenStems":["丙"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金子月丁甲两透且丙藏支，必主科甲"},{"id":"zi-month-geng-ding-jia-first","recommendationStems":["丁","甲","丙"],"label":"庚日子月丁甲为先丙佐规则","priority":121,"months":["子"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金子月，先丁甲，次取丙火照暖"},{"id":"chou-month-geng-bing-first","recommendationStems":["丙","丁","甲"],"label":"庚日丑月先丙次丁规则","priority":121,"months":["丑"],"dayMasters":["金"],"dayStems":["庚"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"庚金丑月，先丙解冻、次丁炼金，甲亦不可少"},{"id":"chen-month-xin-ren-jia-first","recommendationStems":["壬","甲"],"label":"辛日辰月先壬后甲规则","priority":115,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月，先壬后甲"},{"id":"chen-month-xin-ren-jia-all","recommendationStems":[],"label":"辛日辰月壬甲两透富贵规则","priority":123,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"distinctStemGroupCounts":[{"stems":["壬","甲"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月壬甲两透，多主富贵"},{"id":"chen-month-xin-ren-visible-jia-hidden","recommendationStems":[],"label":"辛日辰月壬透甲藏廪贡规则","priority":122,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"requiredHiddenStems":["甲"],"distinctStemGroupCounts":[{"stems":["壬","甲"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月壬透甲藏，可许廪贡"},{"id":"chen-month-xin-jia-visible-ren-hidden","recommendationStems":[],"label":"辛日辰月甲透壬藏富贵可云规则","priority":121,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["甲"],"requiredHiddenStems":["壬"],"distinctStemGroupCounts":[{"stems":["壬","甲"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金辰月甲透壬藏，亦可云富贵"},{"id":"chen-month-xin-no-ren-no-jia","recommendationStems":[],"label":"辛日辰月壬甲皆无平常规则","priority":120,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"distinctStemGroupCounts":[{"stems":["壬","甲"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","甲"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月壬甲皆无，只作平常之格"},{"id":"chen-month-xin-double-bing-with-gui-scholarly","recommendationStems":["癸"],"label":"辛日辰月月时皆丙得癸制丙采芹规则","priority":126,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStemPillarPairs":[{"stem":"丙","pillars":["month"]},{"stem":"丙","pillars":["hour"]}],"requiredVisibleStems":["癸"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月月时皆丙，若得癸水出干制丙，可许采芹"},{"id":"chen-month-xin-double-bing-argue-combine","recommendationStems":[],"label":"辛日辰月月时皆丙争合风流规则","priority":125,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStemPillarPairs":[{"stem":"丙","pillars":["month"]},{"stem":"丙","pillars":["hour"]}],"forbiddenVisibleStems":["癸"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月月时皆丙，多主争合风流"},{"id":"chen-month-xin-hai-zi-land-with-shen-rank","recommendationStems":[],"label":"辛日辰月支坐亥子之乡又见申高禄规则","priority":124,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredBranchPillarPairs":[{"branch":"申"}],"optionalBranchPillarPairs":[{"branch":"亥"},{"branch":"子"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金辰月若支得亥子之乡而又见申，多主高增禄位"},{"id":"chen-month-xin-wu-control-water-no-jia-yi-leisure","recommendationStems":[],"label":"辛日辰月戊出制水不见甲乙清闲规则","priority":124,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["戊"],"forbiddenVisibleStems":["甲","乙"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"scope":"total"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金辰月戊土出而制水，若不见甲乙，多作清闲之人"},{"id":"chen-month-xin-four-storage-no-jia-dull","recommendationStems":[],"label":"辛日辰月支见四库无甲愚顽规则","priority":125,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"requiredBranchPillarPairs":[{"branch":"辰"},{"branch":"戌"},{"branch":"丑"},{"branch":"未"}],"forbiddenVisibleStems":["甲"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金辰月若四支见四库而不见甲，多主愚顽"},{"id":"chen-month-xin-fire-many-with-gui-relief","recommendationStems":["癸"],"label":"辛日辰月火多得癸可解规则","priority":126,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"minWuxingCounts":{"火":3},"requiredVisibleStems":["癸"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月火多而得癸水出干，可作有救之局"},{"id":"chen-month-xin-fire-many-no-water-monastic","recommendationStems":[],"label":"辛日辰月火多无水缁衣规则","priority":125,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"minWuxingCounts":{"火":3},"forbiddenVisibleStems":["壬","癸"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金辰月火多而无壬癸制伏，多主缁衣"},{"id":"chen-month-xin-companions-heavy-water-weak-jia-noble","recommendationStems":["甲"],"label":"辛日辰月比劫重重甲出无庚贵规则","priority":126,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"minCompanionVisibleCount":2,"requiredVisibleStems":["甲"],"forbiddenVisibleStems":["庚"],"maxWuxingCounts":{"水":2},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金辰月比劫重重而得甲出、不见庚，多可言贵"},{"id":"chen-month-xin-companions-heavy-water-weak-early-loss","recommendationStems":[],"label":"辛日辰月比劫重重壬癸浅弱主夭规则","priority":125,"months":["辰"],"dayMasters":["金"],"dayStems":["辛"],"minCompanionVisibleCount":2,"forbiddenVisibleStems":["甲"],"maxWuxingCounts":{"水":2},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金辰月比劫重重而壬癸浅弱，多主夭折之忧"},{"id":"si-month-xin-metal-formation-water-wood-clarity","recommendationStems":[],"label":"辛日巳月金局水透木制戊科甲规则","priority":125,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["金"],"minStemTotalCounts":{"戊":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"scope":"visible"},{"stems":["甲","乙"],"minDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月支成金局而水透木制戊，多主科甲功名"},{"id":"si-month-xin-ren-hai-hidden-no-wu","recommendationStems":[],"label":"辛日巳月壬藏亥中无戊上达规则","priority":124,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"forbiddenVisibleStems":["甲"],"requiredHiddenStemBranchPairs":[{"branch":"亥","stem":"壬"}],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"hidden"},{"stems":["戊"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月壬水藏亥而戊不透，亦主上达"},{"id":"si-month-xin-gui-visible-ren-hidden","recommendationStems":[],"label":"辛日巳月癸透壬藏富真贵假规则","priority":123,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸"],"requiredHiddenStems":["壬"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月癸透壬藏，多主富真贵假"},{"id":"si-month-xin-ren-hai-hidden-with-wu","recommendationStems":[],"label":"辛日巳月壬藏亥中见戊常人规则","priority":123,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["戊"],"forbiddenVisibleStems":["甲"],"requiredHiddenStemBranchPairs":[{"branch":"亥","stem":"壬"}],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月壬水藏亥而戊透，只作常人格局"},{"id":"si-month-xin-ren-hai-jia-visible","recommendationStems":[],"label":"辛日巳月壬藏亥中甲透衣禄规则","priority":124,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["甲"],"requiredHiddenStemBranchPairs":[{"branch":"亥","stem":"壬"}],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"hidden"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金巳月壬藏亥中而甲木透干，衣禄可求"},{"id":"si-month-xin-ren-gui-hidden-wu-ji-hidden","recommendationStems":[],"label":"辛日巳月壬癸戊己皆藏略富规则","priority":123,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"forbiddenVisibleStems":["甲"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["戊","己"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":2,"scope":"hidden"},{"stems":["戊","己"],"minDistinctCount":2,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月壬癸皆藏、戊己亦藏，多主略富"},{"id":"si-month-xin-fire-formation-water-control","recommendationStems":[],"label":"辛日巳月火局得水制吉规则","priority":123,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"scope":"total"}],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金巳月支成火局而得水制，方可言吉"},{"id":"si-month-xin-fire-formation-no-water-earth","recommendationStems":[],"label":"辛日巳月火局无水取土规则","priority":123,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"辛金巳月支成火局而无水，宜取土泄火"},{"id":"si-month-xin-no-ren-gui-fire-lonely","recommendationStems":[],"label":"辛日巳月壬癸俱无见火鳏独规则","priority":122,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"hidden"},{"stems":["丙","丁"],"minDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月壬癸俱无而火透，多主鳏独"},{"id":"si-month-xin-jia-no-ren-gui","recommendationStems":[],"label":"辛日巳月有甲无壬癸虚浮规则","priority":121,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["甲"],"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金巳月有甲而无壬癸，多主富贵虚浮"},{"id":"si-month-xin-no-ren-gui-jia","recommendationStems":[],"label":"辛日巳月壬癸甲全无下品规则","priority":120,"months":["巳"],"dayMasters":["金"],"dayStems":["辛"],"distinctStemGroupCounts":[{"stems":["壬","癸","甲"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸","甲"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金巳月壬癸甲三者全无，只作下品"},{"id":"wu-month-xin-ren-ji-visible-hidden-gui","recommendationStems":[],"label":"辛日午月壬己两透支见癸显达规则","priority":124,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","己"],"requiredHiddenStems":["癸"],"forbiddenVisibleStems":["癸"],"forbiddenBranchPillarPairs":[{"branch":"子"}],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月壬己两透而支见癸水不冲，多主显达"},{"id":"wu-month-xin-ren-visible-ji-hidden-gui-page","recommendationStems":[],"label":"辛日午月壬透己藏支见癸廪贡规则","priority":123,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"requiredHiddenStems":["己","癸"],"forbiddenVisibleStems":["己","癸"],"forbiddenBranchPillarPairs":[{"branch":"子"}],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月壬透、己藏支而支见癸水不冲，亦主廪贡"},{"id":"wu-month-xin-gui-geng-no-ren-grace","recommendationStems":[],"label":"辛日午月癸出有庚衣锦规则","priority":123,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸","庚"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金午月无壬而癸透又见庚，多主衣锦恩荣"},{"id":"wu-month-xin-no-ren-gui-wu-with-companion","recommendationStems":[],"label":"辛日午月无壬癸戊并见有辛不孤规则","priority":123,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸","戊"],"forbiddenVisibleStems":["庚"],"maxStemTotalCounts":{"壬":0},"minVisibleStemCounts":{"辛":2},"maxVisibleStemCounts":{"辛":3},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月无壬而癸戊并见，若再有一二重辛金，则僧道而不孤"},{"id":"wu-month-xin-no-ren-gui-wu-monastic","recommendationStems":[],"label":"辛日午月无壬癸戊并见僧道规则","priority":122,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸","戊"],"forbiddenVisibleStems":["庚"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月无壬而癸见戊，多主僧道"},{"id":"wu-month-xin-no-ren-ji-visible-alt-path","recommendationStems":[],"label":"辛日午月无壬有己异途规则","priority":121,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["己"],"forbiddenVisibleStems":["癸"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"辛金午月无壬而己透，多主异途进身"},{"id":"wu-month-xin-no-ren-gui-weak-substitute","recommendationStems":["癸"],"label":"辛日午月无壬癸权代规则","priority":122,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸"],"forbiddenVisibleStems":["庚","戊"],"maxStemTotalCounts":{"壬":0},"minStemTotalCounts":{"己":1},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月无壬而癸透，若仍有己土承接，可作权代之用"},{"id":"wu-month-xin-fire-formation-ren-break-fire","recommendationStems":["壬"],"label":"辛日午月火局壬透破火生员规则","priority":124,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"requiredVisibleStems":["壬"],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月支成火局，得壬透破火，方可主生员"},{"id":"wu-month-xin-fire-formation-gui-heavy-no-ren","recommendationStems":[],"label":"辛日午月火局重癸无壬不济规则","priority":123,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"minVisibleStemCounts":{"癸":2},"maxStemTotalCounts":{"壬":0},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月火局既成而无壬透，即便癸水重见，亦不足济火"},{"id":"wu-month-xin-water-earth-heavy-see-jia","recommendationStems":["甲"],"label":"辛日午月水土多见甲方妙规则","priority":120,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["甲"],"minWuxingCounts":{"水":3,"土":3},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"scope":"total"},{"stems":["戊","己"],"minDistinctCount":1,"scope":"total"}],"usefulWuxing":"木","favorableOrder":["木","水","土"],"hint":"辛金午月水土多者，见甲木疏土引流方妙"},{"id":"wu-month-xin-wood-fire-heavy-no-metal-water-warning","recommendationStems":[],"label":"辛日午月木火过盛无金水运败规则","priority":121,"months":["午"],"dayMasters":["金"],"dayStems":["辛"],"minWuxingCounts":{"木":3,"火":3},"maxWuxingCounts":{"金":1,"水":0},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金午月木火过盛而不见金水，多成偏枯之象，行金水运反易败"},{"id":"wei-month-xin-ding-yi-with-ren-geng","recommendationStems":[],"label":"辛日未月丁乙出干兼见庚壬显贵规则","priority":124,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丁","乙"],"distinctStemGroupCounts":[{"stems":["庚","壬"],"minDistinctCount":1,"scope":"visible"},{"stems":["庚","壬"],"minDistinctCount":2,"scope":"total"}],"usefulWuxing":"水","favorableOrder":["水","金","木"],"hint":"辛金未月丁乙透干兼见庚壬，可主显贵"},{"id":"wei-month-xin-ding-yi-no-ren-fails","recommendationStems":[],"label":"辛日未月丁乙出干无壬不成规则","priority":123,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丁","乙"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"水","favorableOrder":["水","金","木"],"hint":"辛金未月丁乙虽透，但无壬润泽，终难成局"},{"id":"wei-month-xin-zi-ren-jia-ordinary","recommendationStems":[],"label":"辛日未月子壬湿泥见甲平人规则","priority":125,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","甲"],"requiredBranchPillarPairs":[{"branch":"子"}],"minStemTotalCounts":{"己":1,"壬":1},"maxStemTotalCounts":{"戊":0,"己":1},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金未月只有未中一己而见子壬水，若甲木再出，只作平人"},{"id":"wei-month-xin-single-ren-single-ji-geng-no-jia","recommendationStems":[],"label":"辛日未月一壬一己见庚无甲方妙规则","priority":124,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","庚"],"forbiddenVisibleStems":["甲","戊","己"],"requiredHiddenStemBranchPairs":[{"branch":"未","stem":"己","pillars":["month"]}],"minStemTotalCounts":{"壬":1,"己":1},"maxStemTotalCounts":{"戊":0,"壬":1,"己":1},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金未月一壬一己而见庚无甲，最为方妙"},{"id":"wei-month-xin-ren-geng-no-wu","recommendationStems":[],"label":"辛日未月壬庚两透无戊科甲规则","priority":123,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"forbiddenVisibleStems":["戊"],"distinctStemGroupCounts":[{"stems":["壬","庚"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金未月壬庚两透而无戊，可主科甲功名"},{"id":"wei-month-xin-wu-visible-no-jia-break","recommendationStems":[],"label":"辛日未月戊出无甲制破局规则","priority":123,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["戊"],"maxStemTotalCounts":{"甲":0},"minStemTotalCounts":{"壬":1},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金未月戊土出干而无甲木制伏，多作破局看待"},{"id":"wei-month-xin-wu-jia-geng-break","recommendationStems":[],"label":"辛日未月庚出制甲破局规则","priority":123,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["戊","甲","庚"],"minStemTotalCounts":{"壬":1,"己":1},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金未月戊出虽有甲木，但庚又出干制甲，难成方吉"},{"id":"wei-month-xin-wu-jia-adjacent-ji","recommendationStems":[],"label":"辛日未月甲贴己贪合下贱规则","priority":123,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["戊","甲","己"],"forbiddenVisibleStems":["庚"],"minStemTotalCounts":{"壬":1},"requiredVisibleStemDistancePairs":[{"stems":["甲","己"],"maxDistance":1}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金未月戊出而甲己相贴，贪合反掩金光，多主下贱"},{"id":"wei-month-xin-wu-jia-separated","recommendationStems":["甲"],"label":"辛日未月戊出甲隔位制土方吉规则","priority":122,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["戊","甲","己"],"forbiddenVisibleStems":["庚"],"minStemTotalCounts":{"壬":1},"requiredVisibleStemDistancePairs":[{"stems":["甲","己"],"minDistance":2}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金未月戊出而得甲隔位制土，方可言吉"},{"id":"wei-month-xin-ren-geng-hidden-glory","recommendationStems":[],"label":"辛日未月壬庚藏支得所荣华规则","priority":122,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"distinctStemGroupCounts":[{"stems":["壬","庚"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","庚"],"minDistinctCount":2,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金未月壬庚虽不透而藏支得所，亦有荣华"},{"id":"wei-month-xin-wood-formation-ren-visible-geng-total","recommendationStems":[],"label":"辛日未月木局壬透见庚富贵规则","priority":122,"months":["未"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["木"],"requiredVisibleStems":["壬"],"minStemTotalCounts":{"庚":1},"usefulWuxing":"水","favorableOrder":["水","金","木"],"hint":"辛金未月支成木局而壬透见庚，可云富贵"},{"id":"shen-month-xin-metal-rich-ren-jia-single-wu","recommendationStems":["壬","甲"],"label":"辛日申月金多壬透一戊见甲富贵规则","priority":125,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"minStemTotalCounts":{"甲":1,"壬":1,"戊":1},"maxStemTotalCounts":{"癸":0,"戊":1},"minWuxingCounts":{"金":4},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金申月金多而壬透、一戊得甲制，多主自然富贵"},{"id":"shen-month-xin-ren-in-shen-no-extra-wu","recommendationStems":[],"label":"辛日申月壬居申中无额外戊清正规则","priority":124,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"forbiddenVisibleStems":["癸"],"requiredHiddenStemBranchPairs":[{"branch":"申","stem":"壬","pillars":["month"]}],"maxStemTotalCounts":{"戊":1},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金申月壬居申中而不另见戊土，多主官清而不富"},{"id":"shen-month-xin-water-rich-wu-supported-longevity","recommendationStems":[],"label":"辛日申月水多戊重得生福寿规则","priority":124,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"戊":2},"minWuxingCounts":{"水":4,"火":1},"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"辛金申月干支水多而戊土重见并得火生，多主福寿"},{"id":"shen-month-xin-earth-with-jia","recommendationStems":["甲"],"label":"辛日申月有土见甲衣衿规则","priority":123,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"甲":1},"minTenGodCategoryTotalCounts":{"印星":2},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金申月局中有土而得甲木疏之，可望衣衿"},{"id":"shen-month-xin-earth-no-jia","recommendationStems":[],"label":"辛日申月有土无甲常人规则","priority":122,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"maxStemTotalCounts":{"甲":0},"minTenGodCategoryTotalCounts":{"印星":2},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金申月局中有土而不见甲木，多作常人"},{"id":"shen-month-xin-gui-only-not-usable","recommendationStems":["甲","戊"],"label":"辛日申月独癸不可为用规则","priority":121,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸"],"forbiddenVisibleStems":["壬"],"usefulWuxing":"木","favorableOrder":["木","土","水"],"hint":"辛金申月若只见癸而不见壬，不宜仍先取水，当退取甲戊"},{"id":"shen-month-xin-metal-many-shallow-water-balance","recommendationStems":["壬"],"label":"辛日申月水浅金多体全规则","priority":120,"months":["申"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"minWuxingCounts":{"金":4},"maxWuxingCounts":{"水":3},"maxVisibleStemCounts":{"壬":1},"usefulWuxing":"水","favorableOrder":["水","木","土"],"hint":"辛金申月金多水浅而壬透不过多，可作体全之象，仍以壬为尊"},{"id":"you-month-xin-pure-xin-single-ren","recommendationStems":["壬"],"label":"辛日酉月一派辛金一壬无庚富贵规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"minVisibleStemCounts":{"辛":3},"maxVisibleStemCounts":{"壬":1},"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"maxTenGodCategoryVisibleDistinctCounts":{"财星":0,"官杀":0,"印星":0},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金酉月一派辛金而只见一壬、无庚杂乱，多主富中取贵"},{"id":"you-month-xin-ren-jia-single-no-geng","recommendationStems":[],"label":"辛日酉月壬甲各一无庚恩荣规则","priority":122,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","甲"],"minVisibleStemCounts":{"辛":2},"maxVisibleStemCounts":{"辛":3,"壬":1,"甲":1},"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金酉月比肩一二而壬甲各一、无庚杂乱，亦有恩荣"},{"id":"you-month-xin-ren-many-jia-no-geng","recommendationStems":[],"label":"辛日酉月一壬甲多无庚奸诈规则","priority":123,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"maxVisibleStemCounts":{"壬":1},"minStemTotalCounts":{"甲":2},"maxStemTotalCounts":{"庚":0},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金酉月一壬而甲多、又无庚制甲，多主奸诈"},{"id":"you-month-xin-ren-many-jia-with-geng","recommendationStems":["庚"],"label":"辛日酉月一壬甲多得庚仁义规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"maxVisibleStemCounts":{"壬":1},"minStemTotalCounts":{"甲":2,"庚":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金酉月一壬而甲多，若得庚制甲，反主仁义"},{"id":"you-month-xin-three-xin-single-ren-many-jia-geng-rich","recommendationStems":["庚"],"label":"辛日酉月三辛一壬甲多庚透大富贵规则","priority":128,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","庚"],"maxVisibleStemCounts":{"壬":1},"minStemTotalCounts":{"辛":3,"甲":2},"maxStemTotalCounts":{"丁":0},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金酉月三辛一壬、甲多而庚透制甲，不见丁者，主大富贵"},{"id":"you-month-xin-three-xin-single-ren-many-jia-geng-ding-refined","recommendationStems":["丁"],"label":"辛日酉月三辛一壬甲多庚透见丁降格规则","priority":129,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","庚"],"maxVisibleStemCounts":{"壬":1},"minStemTotalCounts":{"辛":3,"甲":2,"丁":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金酉月三辛一壬、甲多而庚透，若再见丁火，则多主风雅清高，衣食饶裕"},{"id":"you-month-xin-soil-bury-metal-no-jia","recommendationStems":[],"label":"辛日酉月土厚埋金愚懦规则","priority":123,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"maxStemTotalCounts":{"壬":1,"甲":0},"minStemTotalCounts":{"辛":2,"戊":2},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金酉月比肩并见而一壬、戊土多见又无甲，多主愚懦"},{"id":"you-month-xin-soil-bury-metal-with-jia","recommendationStems":["甲"],"label":"辛日酉月土厚埋金见甲创立规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","甲"],"maxStemTotalCounts":{"壬":1},"minStemTotalCounts":{"辛":2,"戊":2},"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金酉月土厚埋金，若得甲木透出疏土，多主创立有为"},{"id":"you-month-xin-metal-formation-no-ren-with-ding","recommendationStems":["丁"],"label":"辛日酉月金局无壬见丁锻炼规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["金"],"minVisibleStemCounts":{"辛":2},"minStemTotalCounts":{"丁":1},"distinctStemGroupCounts":[{"stems":["壬"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金酉月支成金局而无壬淘洗，已见丁火锻炼"},{"id":"you-month-xin-metal-formation-no-ren-no-ding","recommendationStems":[],"label":"辛日酉月金局无壬无丁凶顽规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["金"],"minVisibleStemCounts":{"辛":2},"forbiddenVisibleStems":["丁"],"forbiddenHiddenStems":["丁"],"distinctStemGroupCounts":[{"stems":["壬"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金酉月支成金局而无壬无丁，多主凶顽无赖"},{"id":"you-month-xin-metal-formation-ren-high","recommendationStems":[],"label":"辛日酉月金局壬高透一清到底规则","priority":126,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["金"],"requiredVisibleStems":["壬"],"minVisibleStemCounts":{"辛":2},"maxVisibleStemCounts":{"辛":4,"壬":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金酉月支成金局而壬水高透，可成一清到底之象"},{"id":"you-month-xin-white-tiger","recommendationStems":[],"label":"辛日酉月金局土透壬透无火白虎规则","priority":125,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["金"],"requiredVisibleStems":["壬"],"forbiddenVisibleStems":["丙","丁"],"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金酉月支成金局而戊己透、壬透无火，可作白虎格"},{"id":"you-month-xin-white-tiger-with-fire-ordinary","recommendationStems":[],"label":"辛日酉月白虎格见丙火平庸规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["金"],"requiredVisibleStems":["壬","丙"],"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"scope":"visible"},{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金酉月白虎格若透丙火，虽有壬出，亦属平庸"},{"id":"you-month-xin-pure-ji-monastic","recommendationStems":[],"label":"辛日酉月一派己土僧道规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"minVisibleStemCounts":{"辛":1,"己":2},"maxVisibleStemCounts":{"辛":2},"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["戊","己"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["甲","乙"],"maxDistinctCount":0,"scope":"visible"},{"stems":["丙","丁"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金酉月一二辛金而一派己土，多主僧道"},{"id":"you-month-xin-ji-with-geng-jia-hidden-leisure","recommendationStems":[],"label":"辛日酉月己透支见庚甲安闲规则","priority":125,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["己"],"requiredHiddenStems":["庚","甲"],"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","金","水"],"hint":"辛金酉月己土透干而地支又见庚甲，多主一生安闲"},{"id":"you-month-xin-water-flood-no-wu","recommendationStems":[],"label":"辛日酉月壬水成派无戊奔波规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"minVisibleStemCounts":{"辛":1,"壬":3},"maxVisibleStemCounts":{"辛":1},"maxStemTotalCounts":{"戊":0},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["甲","乙","丙","丁","戊","己"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"土","favorableOrder":["土","金"],"hint":"辛金酉月一派壬水泄金而无戊止流，多主奔波贫苦"},{"id":"you-month-xin-water-flood-hidden-wu-artistry","recommendationStems":["戊"],"label":"辛日酉月壬水成派支见一戊才略规则","priority":125,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"minVisibleStemCounts":{"辛":1,"壬":3},"maxVisibleStemCounts":{"辛":1,"戊":0},"requiredHiddenStems":["戊"],"maxStemTotalCounts":{"戊":1},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["甲","乙","丙","丁","己"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"土","favorableOrder":["土","金","水"],"hint":"辛金酉月一派壬水而地支独见一戊止流，多主才略与艺术"},{"id":"you-month-xin-yi-wood-no-geng-ren","recommendationStems":[],"label":"辛日酉月一派乙木无庚壬才多身弱规则","priority":124,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"minVisibleStemCounts":{"辛":1,"乙":3},"maxVisibleStemCounts":{"辛":1},"distinctStemGroupCounts":[{"stems":["甲","乙"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["庚","辛"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["丙","丁","戊","己"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金酉月一派乙木而不见庚壬，多主才多身弱"},{"id":"you-month-xin-yi-wood-with-geng","recommendationStems":["庚"],"label":"辛日酉月一派乙木见庚富贵规则","priority":125,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["庚"],"minVisibleStemCounts":{"辛":1,"乙":2},"maxVisibleStemCounts":{"辛":1},"distinctStemGroupCounts":[{"stems":["甲","乙"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["丙","丁","戊","己"],"maxDistinctCount":0,"scope":"visible"}],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金酉月乙木成派而得庚金裁制，富贵可期"},{"id":"you-month-xin-wuzi-chaoyang-authority","recommendationStems":[],"label":"辛日酉月戊子时巳酉丑全位重权高规则","priority":131,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"hourBranches":["子"],"requiredVisibleStemPillarPairs":[{"stem":"戊","pillars":["hour"]}],"requiredBranchPillarPairs":[{"branch":"巳"},{"branch":"丑"}],"forbiddenVisibleStems":["丙","丁"],"distinctStemGroupCounts":[{"stems":["庚","辛"],"minDistinctCount":2,"scope":"total"}],"usefulWuxing":"土","favorableOrder":["土","金","水"],"hint":"辛金酉月戊子时而巳酉丑金局全、庚辛并见，多主位重权高"},{"id":"you-month-xin-wuzi-chaoyang","recommendationStems":[],"label":"辛日酉月戊子时六阴朝阳规则","priority":130,"months":["酉"],"dayMasters":["金"],"dayStems":["辛"],"hourBranches":["子"],"requiredVisibleStemPillarPairs":[{"stem":"戊","pillars":["hour"]}],"forbiddenVisibleStems":["丙","丁"],"usefulWuxing":"土","favorableOrder":["土","金","水"],"hint":"辛金酉月辛日得戊子时而不见丙丁离位，多成六阴朝阳"},{"id":"xu-month-xin-ren-jia-all","recommendationStems":[],"label":"辛日戌月壬甲两透桃洞规则","priority":123,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"distinctStemGroupCounts":[{"stems":["壬","甲"],"minDistinctCount":2,"scope":"visible"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金戌月壬甲两透，多主清贵上达"},{"id":"xu-month-xin-jia-visible-ren-hidden","recommendationStems":[],"label":"辛日戌月甲透壬藏异途规则","priority":122,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["甲"],"requiredHiddenStems":["壬"],"distinctStemGroupCounts":[{"stems":["壬","甲"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"visible"}],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金戌月甲透壬藏，可作异途之仕"},{"id":"xu-month-xin-ren-visible-jia-hidden-with-wu","recommendationStems":[],"label":"辛日戌月壬透甲藏又见戊平人规则","priority":121,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","戊"],"requiredHiddenStems":["甲"],"forbiddenVisibleStems":["甲"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金戌月壬透甲藏而又见戊，只作平人"},{"id":"xu-month-xin-heavy-earth-ren-visible-jia-hidden-rich","recommendationStems":["壬"],"label":"辛日戌月土厚甲不透壬出富可求规则","priority":120,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"requiredHiddenStems":["甲"],"forbiddenVisibleStems":["甲"],"minWuxingCounts":{"土":4},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金戌月土厚而甲不透，若壬水出干，多主富而可求"},{"id":"xu-month-xin-wood-many-earth-thick-no-water-ordinary","recommendationStems":[],"label":"辛日戌月木多土厚无水常人规则","priority":123,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"minWuxingCounts":{"木":3,"土":3},"distinctStemGroupCounts":[{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","癸"],"maxDistinctCount":0,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金戌月木多土厚而无壬癸，多作常人"},{"id":"xu-month-xin-wood-earth-double-gui-rich-hardship","recommendationStems":[],"label":"辛日戌月木土厚重癸重见富而辛苦规则","priority":124,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"minWuxingCounts":{"木":3,"土":3},"minVisibleStemCounts":{"癸":2},"maxStemTotalCounts":{"壬":0},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金戌月木土厚重而癸水重见，多主富而辛苦"},{"id":"xu-month-xin-ji-visible-gui-no-ren-scholarly","recommendationStems":[],"label":"辛日戌月己透无壬有癸衣衿规则","priority":123,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["己","癸"],"forbiddenVisibleStems":["壬"],"maxStemTotalCounts":{"己":1},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金戌月己透而无壬有癸，可许衣衿之贵"},{"id":"xu-month-xin-many-ji-gui-no-ren-cloudy-rich","recommendationStems":[],"label":"辛日戌月己多无壬有癸浊富规则","priority":124,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸"],"forbiddenVisibleStems":["壬"],"minStemTotalCounts":{"己":2},"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金戌月己多无壬而有癸，多主浊富"},{"id":"xu-month-xin-no-ren-jia-bing-xin-slight-noble","recommendationStems":[],"label":"辛日戌月土多无壬甲丙辛略贵规则","priority":122,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStemPillarPairs":[{"stem":"丙","pillars":["month","hour"]},{"stem":"辛","pillars":["month","hour"]}],"maxStemTotalCounts":{"壬":0,"甲":0},"minWuxingCounts":{"土":3},"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"辛金戌月土多而壬甲俱无，若时月多透丙辛，亦可略贵"},{"id":"xu-month-xin-no-ren-jia-bing-xin-with-chen-glory","recommendationStems":[],"label":"辛日戌月土多无壬甲丙辛见辰荣显规则","priority":123,"months":["戌"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStemPillarPairs":[{"stem":"丙","pillars":["month","hour"]},{"stem":"辛","pillars":["month","hour"]}],"requiredBranchPillarPairs":[{"branch":"辰"}],"maxStemTotalCounts":{"壬":0,"甲":0},"minWuxingCounts":{"土":3},"usefulWuxing":"火","favorableOrder":["火","水","木"],"hint":"辛金戌月土多无壬甲，若时月多透丙辛而支见辰，多主荣显"},{"id":"hai-month-xin-ren-bing-all","recommendationStems":[],"label":"辛日亥月壬丙两透金榜规则","priority":124,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","丙"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"辛金亥月壬丙两透，多主金榜题名"},{"id":"hai-month-xin-bing-visible-ren-hidden","recommendationStems":[],"label":"辛日亥月丙透壬藏采芹规则","priority":123,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丙"],"requiredHiddenStems":["壬"],"forbiddenVisibleStems":["壬"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"辛金亥月丙透壬藏，可作采芹之造"},{"id":"hai-month-xin-ren-visible-bing-hidden","recommendationStems":[],"label":"辛日亥月壬透丙藏千金规则","priority":123,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"requiredHiddenStems":["丙"],"forbiddenVisibleStems":["丙"],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"辛金亥月壬透丙藏，多主富有千金"},{"id":"hai-month-xin-ren-bing-hidden","recommendationStems":[],"label":"辛日亥月壬丙在支聪明规则","priority":122,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"requiredHiddenStems":["壬","丙"],"distinctStemGroupCounts":[{"stems":["壬","丙"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","丙"],"minDistinctCount":2,"scope":"hidden"}],"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"辛金亥月壬丙在支，亦主聪明"},{"id":"hai-month-xin-ren-many-no-wu","recommendationStems":[],"label":"辛日亥月壬多无戊汪洋贫贱规则","priority":121,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"壬":2},"maxStemTotalCounts":{"戊":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"辛金亥月壬多无戊，多主汪洋贫贱"},{"id":"hai-month-xin-wu-ren-storage","recommendationStems":[],"label":"辛日亥月戊壬并存积蓄规则","priority":122,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"戊":1,"壬":1},"forbiddenVisibleStems":["丙"],"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"辛金亥月戊壬并存，多主积蓄丰厚"},{"id":"hai-month-xin-wu-many-ren-few-fame","recommendationStems":[],"label":"辛日亥月戊多壬少成名规则","priority":123,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"戊":2,"壬":1},"maxStemTotalCounts":{"丙":0,"壬":1},"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"辛金亥月戊多壬少，多主成名"},{"id":"hai-month-xin-jia-many-wu-few-art","recommendationStems":[],"label":"辛日亥月甲多戊少艺术蓄金规则","priority":122,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"minVisibleStemCounts":{"甲":2},"maxStemTotalCounts":{"戊":1},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金亥月甲多戊少，多因艺术技艺而蓄财"},{"id":"hai-month-xin-ji-many-with-wu-honest","recommendationStems":[],"label":"辛日亥月己多有戊诚实规则","priority":123,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"己":2,"戊":1,"壬":1},"maxStemTotalCounts":{"丙":0},"usefulWuxing":"水","favorableOrder":["水","火"],"hint":"辛金亥月己多而又见戊，多主诚实平常"},{"id":"hai-month-xin-water-many-no-wu-bing","recommendationStems":[],"label":"辛日亥月壬癸多无戊丙劳碌规则","priority":122,"months":["亥"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"壬":1,"癸":1},"minWuxingCounts":{"水":4},"maxStemTotalCounts":{"戊":0,"丙":0},"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金亥月壬癸偏多而无戊丙，多主劳碌辛苦"},{"id":"zi-month-xin-ren-bing-all-no-wu-gui","recommendationStems":[],"label":"辛日子月壬丙两透不见戊癸衣锦规则","priority":124,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","丙"],"forbiddenVisibleStems":["戊","癸"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金子月壬丙两透而不见戊癸，多主衣锦腰金"},{"id":"zi-month-xin-ren-hidden-bing-visible","recommendationStems":[],"label":"辛日子月壬藏丙透一榜规则","priority":123,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丙"],"requiredHiddenStems":["壬"],"forbiddenVisibleStems":["壬","戊","癸"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金子月壬藏丙透，亦可一榜堪图"},{"id":"zi-month-xin-gui-visible-bing-visible-no-ren","recommendationStems":[],"label":"辛日子月癸出困丙规则","priority":122,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["癸","丙"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金子月癸出而丙透、却无壬统摄，多主冻金困火"},{"id":"zi-month-xin-ren-many-with-wu-bing-jia","recommendationStems":[],"label":"辛日子月壬多有戊丙甲出干青云规则","priority":123,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丙","甲"],"minStemTotalCounts":{"壬":2,"戊":1},"usefulWuxing":"火","favorableOrder":["火","木","土"],"hint":"辛金子月壬多有戊而丙甲出干，多主青云直上"},{"id":"zi-month-xin-ren-many-no-wu-bing","recommendationStems":[],"label":"辛日子月壬多无戊丙寒儒规则","priority":121,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"壬":2},"maxStemTotalCounts":{"戊":0,"丙":0},"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金子月壬多而无戊丙，多主寒儒"},{"id":"zi-month-xin-ren-many-jia-yi-heavy-no-bing","recommendationStems":[],"label":"辛日子月壬多甲乙重无丙贫寒规则","priority":122,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["甲","乙"],"minStemTotalCounts":{"壬":2},"minWuxingCounts":{"木":3},"forbiddenBranchPillarPairs":[{"branch":"丑"}],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金子月壬多而甲乙重重、又无丙火，多主贫寒"},{"id":"zi-month-xin-water-formation-gui-two-wu","recommendationStems":["戊"],"label":"辛日子月水局癸透二戊制富贵规则","priority":123,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["水"],"requiredVisibleStems":["癸"],"minStemTotalCounts":{"戊":2},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"辛金子月水局成势而癸透，若再得二戊制水，多主富贵恩荣"},{"id":"zi-month-xin-water-formation-gui-no-wu","recommendationStems":[],"label":"辛日子月水局癸透无戊常人规则","priority":122,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["水"],"requiredVisibleStems":["癸"],"maxStemTotalCounts":{"戊":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"辛金子月水局成势而癸透，若无戊制水，只作常人"},{"id":"zi-month-xin-run-down-prosper","recommendationStems":[],"label":"辛日子月亥子丑全比劫透润下规则","priority":123,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredBranchPillarPairs":[{"branch":"亥"},{"branch":"丑"}],"minCompanionVisibleCount":1,"maxStemTotalCounts":{"丙":0},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金子月亥子丑全而比劫透出、又无丙火，可按润下格论"},{"id":"zi-month-xin-run-down-no-metal-monastic","recommendationStems":[],"label":"辛日子月亥子丑全无庚辛见甲乙僧道规则","priority":122,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredBranchPillarPairs":[{"branch":"亥"},{"branch":"丑"}],"distinctStemGroupCounts":[{"stems":["甲","乙"],"minDistinctCount":1,"scope":"visible"}],"maxCompanionVisibleCount":0,"maxStemTotalCounts":{"庚":0,"戊":0,"丙":0},"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"辛金子月亥子丑全而无庚辛、又见甲乙且无戊丙，多主僧道"},{"id":"zi-month-xin-wood-formation-ding-wu-merit","recommendationStems":[],"label":"辛日子月木局丁戊同见功名规则","priority":122,"months":["子"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["木"],"requiredVisibleStems":["丁","戊"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金子月木局成势而丁戊并见，多主功名特达"},{"id":"chou-month-xin-bing-ren-all","recommendationStems":[],"label":"辛日丑月丙壬两透金马玉堂规则","priority":124,"months":["丑"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丙","壬"],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金丑月丙壬两透，可作金马玉堂之客"},{"id":"chou-month-xin-bing-ren-hidden","recommendationStems":[],"label":"辛日丑月壬丙俱藏游庠规则","priority":123,"months":["丑"],"dayMasters":["金"],"dayStems":["辛"],"requiredHiddenStems":["壬","丙"],"distinctStemGroupCounts":[{"stems":["壬","丙"],"maxDistinctCount":0,"scope":"visible"},{"stems":["壬","丙"],"minDistinctCount":2,"scope":"hidden"}],"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金丑月壬丙俱藏，亦主游庠食廪"},{"id":"chou-month-xin-bing-only-no-ren","recommendationStems":[],"label":"辛日丑月有丙无壬富真贵假规则","priority":122,"months":["丑"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丙"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金丑月有丙无壬，多主富真贵假"},{"id":"chou-month-xin-ren-only-no-bing","recommendationStems":[],"label":"辛日丑月有壬乏丙贫贱规则","priority":122,"months":["丑"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金丑月有壬而无丙，多主贫贱"},{"id":"chou-month-xin-many-bing-no-ren-gui-trade","recommendationStems":[],"label":"辛日丑月丙多无壬有癸贸易规则","priority":123,"months":["丑"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"丙":2,"癸":1},"maxStemTotalCounts":{"壬":0},"usefulWuxing":"火","favorableOrder":["火","水"],"hint":"辛金丑月丙多而无壬、有癸，多主市中贸易"},{"id":"chou-month-xin-water-many-earth-fire-peace","recommendationStems":[],"label":"辛日丑月水多见戊己丙丁安乐规则","priority":122,"months":["丑"],"dayMasters":["金"],"dayStems":["辛"],"minWuxingCounts":{"水":3},"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"scope":"visible"},{"stems":["丙","丁"],"minDistinctCount":1,"scope":"visible"}],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金丑月水多而戊己、丙丁并见，多主衣食充盈、一生安乐"},{"id":"yin-month-xin-ji-ren-first","recommendationStems":["己","壬","庚"],"label":"辛日寅月先己后壬规则","priority":115,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"usefulWuxing":"土","favorableOrder":["土","水","金"],"hint":"辛金寅月，先己后壬，庚金为佐"},{"id":"yin-month-xin-ji-ren-visible-geng-hidden-jia-control","recommendationStems":["庚"],"label":"辛日寅月己壬两透支见庚制甲科甲规则","priority":124,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["己","壬"],"requiredHiddenStems":["庚"],"usefulWuxing":"土","favorableOrder":["土","水","金"],"hint":"辛金寅月己壬两透而支见庚制甲，多主科甲"},{"id":"yin-month-xin-ji-visible-jia-hidden-alt-grace","recommendationStems":[],"label":"辛日寅月己透支有甲异路恩荣规则","priority":123,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["己"],"requiredHiddenStems":["甲"],"forbiddenVisibleStems":["甲"],"usefulWuxing":"土","favorableOrder":["土","水"],"hint":"辛金寅月己土透而支中有甲，可作异路恩荣"},{"id":"yin-month-xin-ren-visible-no-ji-geng-poor","recommendationStems":[],"label":"辛日寅月见壬无己庚贫贱规则","priority":122,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"maxStemTotalCounts":{"己":0,"庚":0},"usefulWuxing":"土","favorableOrder":["土","金"],"hint":"辛金寅月见壬而无己庚，多主贫贱"},{"id":"yin-month-xin-ren-visible-geng-no-ji-incomplete","recommendationStems":[],"label":"辛日寅月壬透庚存己不全难全规则","priority":122.5,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬"],"forbiddenVisibleStems":["己"],"minStemTotalCounts":{"庚":1},"usefulWuxing":"土","favorableOrder":["土","金","水"],"hint":"辛金寅月壬透而己不全、庚尚存，多主富贵难全"},{"id":"yin-month-xin-bing-visible-martial","recommendationStems":[],"label":"辛日寅月丙透武学规则","priority":121.5,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["丙"],"forbiddenVisibleStems":["壬"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金寅月丙火出干，多主武学之途"},{"id":"yin-month-xin-fire-formation-ren-only-ordinary","recommendationStems":[],"label":"辛日寅月火局壬透不克己常人规则","priority":125,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"requiredVisibleStems":["壬"],"minStemTotalCounts":{"己":1},"forbiddenVisibleStems":["庚"],"usefulWuxing":"水","favorableOrder":["水","土"],"hint":"辛金寅月火局成势而仅壬透，多作寻常之人"},{"id":"yin-month-xin-fire-formation-geng-ren-all-distinguished","recommendationStems":[],"label":"辛日寅月火局庚壬两透显达规则","priority":125,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"requiredVisibleStems":["庚","壬"],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金寅月火局成势而庚壬两透，多主显达"},{"id":"yin-month-xin-water-formation-no-bing-ordinary","recommendationStems":[],"label":"辛日寅月水局无丙沉寒平常规则","priority":125,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["水"],"forbiddenVisibleStems":["丙"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"辛金寅月水局成势而无丙，多作平常之士"},{"id":"yin-month-xin-water-formation-bing-visible-rich","recommendationStems":[],"label":"辛日寅月水局得丙照暖富贵规则","priority":125,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["水"],"requiredVisibleStems":["丙"],"usefulWuxing":"火","favorableOrder":["火","土","水"],"hint":"辛金寅月水局成势而丙透照暖，反主富贵"},{"id":"yin-month-xin-mao-day-zi-hour-chaoyang","recommendationStems":[],"label":"辛日寅月卯日子时朝阳规则","priority":126,"months":["寅"],"dayMasters":["金"],"dayStems":["辛"],"hourBranches":["子"],"requiredBranchPillarPairs":[{"branch":"卯","pillars":["day"]}],"usefulWuxing":"土","favorableOrder":["土","水","金"],"hint":"辛金寅月而日坐卯、时逢子，多成朝阳之象"},{"id":"mao-month-xin-ren-first","recommendationStems":["壬"],"label":"辛日卯月壬水为尊规则","priority":115,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"usefulWuxing":"水","hint":"辛金卯月，以壬水为尊；见土病再参甲木"},{"id":"mao-month-xin-ren-jia-all-noble","recommendationStems":[],"label":"辛日卯月壬甲两透贵显规则","priority":124,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","甲"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金卯月壬甲两透，多主贵显"},{"id":"mao-month-xin-ren-sits-hai-no-earth-well-off","recommendationStems":[],"label":"辛日卯月壬坐亥支不见土出小康规则","priority":123,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStemBranchPairs":[{"stem":"壬","branch":"亥"}],"forbiddenVisibleStems":["戊","己"],"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金卯月壬坐亥支而不见戊己透，多主家亦小康"},{"id":"mao-month-xin-shen-hidden-ren-alt-fame","recommendationStems":[],"label":"辛日卯月得申中壬异途名望规则","priority":123,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredHiddenStemBranchPairs":[{"branch":"申","stem":"壬"}],"maxVisibleStemCounts":{"壬":0},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金卯月壬不透而得申中暗壬，多作异途名望"},{"id":"mao-month-xin-ren-wu-visible-no-jia-ordinary","recommendationStems":[],"label":"辛日卯月壬戊透甲不出平常规则","priority":123,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","戊"],"forbiddenVisibleStems":["甲"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金卯月壬戊并透而甲不出，多作平常"},{"id":"mao-month-xin-ren-wu-with-yi-scholarly-false","recommendationStems":[],"label":"辛日卯月乙破戊衣衿假利规则","priority":124,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","戊","乙"],"forbiddenVisibleStems":["甲"],"usefulWuxing":"木","favorableOrder":["木","水"],"hint":"辛金卯月壬戊并透而得乙破戊，虽有衣衿，多是假利"},{"id":"mao-month-xin-ren-flood-with-wu-auspicious","recommendationStems":["戊"],"label":"辛日卯月壬水重重得戊反吉规则","priority":126,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"壬":3,"戊":1},"usefulWuxing":"土","favorableOrder":["土","木","火"],"hint":"辛金卯月壬水重重而得戊，多主反吉"},{"id":"mao-month-xin-ren-flood-no-wu-meager","recommendationStems":[],"label":"辛日卯月壬水汪洋无戊无为规则","priority":125,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"minStemTotalCounts":{"壬":3},"maxStemTotalCounts":{"戊":0},"usefulWuxing":"土","favorableOrder":["土","木"],"hint":"辛金卯月壬水重重而无戊，多主略有衣食、全无作为"},{"id":"mao-month-xin-no-ren-ordinary","recommendationStems":[],"label":"辛日卯月无壬常人规则","priority":122,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"maxStemTotalCounts":{"壬":0},"usefulWuxing":"水","favorableOrder":["水","木"],"hint":"辛金卯月若全无壬水，多作常人"},{"id":"mao-month-xin-wood-formation-with-geng-rich","recommendationStems":[],"label":"辛日卯月木局见庚富贵规则","priority":125,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["木"],"minStemTotalCounts":{"庚":1},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金卯月木局成势而见庚，多主富贵"},{"id":"mao-month-xin-wood-formation-no-geng-ordinary","recommendationStems":[],"label":"辛日卯月木局无庚平人规则","priority":125,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["木"],"maxStemTotalCounts":{"庚":0},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"辛金卯月木局成势而无庚，多作平人"},{"id":"mao-month-xin-fire-formation-double-ren-marvel","recommendationStems":[],"label":"辛日卯月火局二壬制火富贵反奇规则","priority":125,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"minVisibleStemCounts":{"壬":2},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金卯月火局成势而二壬出制，可作富贵反奇"},{"id":"mao-month-xin-fire-formation-base-low","recommendationStems":[],"label":"辛日卯月火局官印相争下流规则","priority":124.8,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredFormationWuxings":["火"],"maxVisibleStemCounts":{"壬":1},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金卯月火局成势而未得二壬出制，多作下流之格"},{"id":"mao-month-xin-pure-ren-no-bing-prominent","recommendationStems":[],"label":"辛日卯月纯壬无丙显达规则","priority":124.5,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"maxStemTotalCounts":{"壬":2,"丙":0,"甲":0,"戊":0,"己":0},"minStemTotalCounts":{"壬":2},"distinctStemGroupCounts":[{"stems":["壬","癸"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"total"}],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"辛金卯月壬水纯一而不见丙甲戊己，多主显达而不贫"},{"id":"mao-month-xin-ren-bing-all-great-wealth","recommendationStems":[],"label":"辛日卯月壬丙齐透大富大贵规则","priority":126,"months":["卯"],"dayMasters":["金"],"dayStems":["辛"],"requiredVisibleStems":["壬","丙"],"usefulWuxing":"水","favorableOrder":["水","火","木"],"hint":"辛金卯月壬丙齐透，多主大富大贵"},{"id":"yin-month-ren-geng-bing-wu","recommendationStems":["庚","丙","戊"],"label":"壬日寅月庚丙戊次第规则","priority":121,"months":["寅"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"金","favorableOrder":["金","火","土"],"hint":"壬水寅月，先庚次丙，再酌戊土"},{"id":"yin-month-ren-geng-bing-first","recommendationStems":["庚","丙"],"label":"壬日寅月先庚次丙规则","priority":120,"months":["寅"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"壬水寅月，先庚次丙"},{"id":"yin-month-ren-geng-bing-wu-visible","recommendationStems":[],"label":"壬日寅月庚丙戊齐透科甲规则","priority":124,"months":["寅"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["庚","丙","戊"],"usefulWuxing":"金","favorableOrder":["金","火","土"],"hint":"壬水寅月庚丙戊齐透，科甲功名"},{"id":"yin-month-ren-geng-first-bing-assist","recommendationStems":["庚","丙"],"label":"壬日寅月庚金为先丙火为佐规则","priority":120,"months":["寅"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"壬水寅月，庚金为先，丙火为佐"},{"id":"mao-month-ren-wu-xin-visible","recommendationStems":[],"label":"壬日卯月戊辛两透题名规则","priority":123,"months":["卯"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["戊","辛"],"usefulWuxing":"土","favorableOrder":["土","金"],"hint":"壬水卯月戊辛两透，雁塔题名"},{"id":"mao-month-ren-wu-xin-first","recommendationStems":["戊","辛","庚"],"label":"壬日卯月先戊后辛规则","priority":118,"months":["卯"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"土","favorableOrder":["土","金"],"hint":"壬水卯月，先戊后辛，庚金次之"},{"id":"chen-month-ren-jia-geng-first","recommendationStems":["甲","庚"],"label":"壬日辰月先甲后庚规则","priority":118,"months":["辰"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"壬水辰月，先甲疏土，次取庚金"},{"id":"chen-month-ren-jia-geng-visible","recommendationStems":[],"label":"壬日辰月甲庚俱透科甲规则","priority":123,"months":["辰"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["甲","庚"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"壬水辰月甲庚俱透，科甲定然"},{"id":"chen-month-ren-jia-visible-geng-hidden","recommendationStems":[],"label":"壬日辰月甲透庚藏修齐规则","priority":122,"months":["辰"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["甲"],"requiredHiddenStems":["庚"],"maxVisibleStemCounts":{"庚":0},"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"壬水辰月甲透庚藏，可论修齐品格"},{"id":"si-month-ren-water-self-support","recommendationStems":["壬"],"label":"壬日巳月比肩为先规则","priority":117,"months":["巳"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"壬水巳月，先取比肩扶助元神"},{"id":"wu-month-ren-gui-geng","recommendationStems":["癸","庚"],"label":"壬日午月癸庚并用规则","priority":118,"months":["午"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"壬水午月，取癸为用，庚金为佐"},{"id":"wei-month-ren-xin-jia-gui","recommendationStems":["辛","甲","癸"],"label":"壬日未月先辛后甲规则","priority":120,"months":["未"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"金","favorableOrder":["金","木","水"],"hint":"壬水未月，先辛后甲，癸水次辅"},{"id":"wei-month-ren-xin-jia-visible","recommendationStems":["辛","甲"],"label":"壬日未月辛甲两透规则","priority":122,"months":["未"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["辛","甲"],"usefulWuxing":"金","favorableOrder":["金","木"],"hint":"壬水未月辛甲两透，可参古籍富贵清高之象"},{"id":"wei-month-ren-xin-hidden-jia-visible","recommendationStems":["甲"],"label":"壬日未月辛藏甲透异途武职规则","priority":121,"months":["未"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["甲"],"requiredHiddenStems":["辛"],"forbiddenVisibleStems":["辛"],"usefulWuxing":"木","favorableOrder":["木"],"hint":"壬水未月辛藏甲透，可参古籍异途武职之象"},{"id":"shen-month-ren-wu-ding","recommendationStems":["戊","丁"],"label":"壬日申月戊丁为用规则","priority":120,"months":["申"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水申月，专用戊土，丁火为佐"},{"id":"you-month-ren-jia-drain-soil","recommendationStems":["甲","庚"],"label":"壬日酉月甲木为先规则","priority":118,"months":["酉"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"木","favorableOrder":["木","金"],"hint":"壬水酉月，专取甲木制土，庚金次之；无甲另用金"},{"id":"you-month-ren-no-jia-gold-source","recommendationStems":["庚","辛"],"label":"壬日酉月无甲用金发源规则","priority":119,"months":["酉"],"dayMasters":["水"],"dayStems":["壬"],"maxStemTotalCounts":{"甲":0},"usefulWuxing":"金","favorableOrder":["金"],"hint":"壬水酉月无甲时，可参金发水源"},{"id":"you-month-ren-jia-wu","recommendationStems":["甲"],"label":"壬日酉月戊病甲制规则","priority":120,"months":["酉"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["甲","戊"],"maxStemTotalCounts":{"庚":0},"usefulWuxing":"木","favorableOrder":["木"],"hint":"壬水酉月戊土为病、甲透制戊且无庚破，参古籍清贵之象"},{"id":"xu-month-ren-jia-bing-first","recommendationStems":["甲","丙"],"label":"壬日戌月先甲后丙规则","priority":120,"months":["戌"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"木","favorableOrder":["木","火"],"hint":"壬水戌月，先甲后丙"},{"id":"xu-month-ren-jia-bing","recommendationStems":["甲","丙"],"label":"壬日戌月甲丙并用规则","priority":118,"months":["戌"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"木","favorableOrder":["木","火"],"hint":"壬水戌月甲丙并见，按甲先丙后核对作用"},{"id":"hai-month-ren-wu-bing","recommendationStems":["戊","丙"],"label":"壬日亥月戊丙并用规则","priority":118,"months":["亥"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水亥月，先取戊土，丙火佐之"},{"id":"hai-month-ren-wu-no-bing","recommendationStems":[],"label":"壬日亥月有戊无丙异路规则","priority":122,"months":["亥"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["戊"],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水亥月戊透而丙不出，多主异路功名"},{"id":"hai-month-ren-no-wu-bing","recommendationStems":[],"label":"壬日亥月戊丙俱无奔流规则","priority":121,"months":["亥"],"dayMasters":["水"],"dayStems":["壬"],"maxStemTotalCounts":{"戊":0,"丙":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水亥月戊丙俱无，多作奔流之命"},{"id":"hai-month-ren-wood-formation-wu","recommendationStems":[],"label":"壬日亥月木局戊透衣禄规则","priority":122,"months":["亥"],"dayMasters":["水"],"dayStems":["壬"],"requiredFormationWuxings":["木"],"requiredVisibleStems":["戊"],"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水亥月木局成势而戊透，衣禄可求"},{"id":"zi-month-ren-wu-bing","recommendationStems":["戊","丙"],"label":"壬日子月戊丙并用规则","priority":118,"months":["子"],"dayMasters":["水"],"dayStems":["壬"],"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水子月，先取戊土，次用丙火"},{"id":"zi-month-ren-wu-bing-visible","recommendationStems":[],"label":"壬日子月戊丙两透富贵规则","priority":124,"months":["子"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["戊","丙"],"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水子月戊丙两透，富贵荣华"},{"id":"zi-month-ren-wu-no-bing","recommendationStems":[],"label":"壬日子月有戊无丙略富规则","priority":122,"months":["子"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["戊"],"maxStemTotalCounts":{"丙":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水子月有戊无丙，略可言富"},{"id":"zi-month-ren-bing-no-wu","recommendationStems":[],"label":"壬日子月有丙无戊好谋无成规则","priority":122,"months":["子"],"dayMasters":["水"],"dayStems":["壬"],"requiredVisibleStems":["丙"],"maxStemTotalCounts":{"戊":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水子月有丙无戊，好谋无成"},{"id":"zi-month-ren-water-formation-no-fire","recommendationStems":[],"label":"壬日子月水局丙不透庸人规则","priority":123,"months":["子"],"dayMasters":["水"],"dayStems":["壬"],"requiredFormationWuxings":["水"],"maxVisibleStemCounts":{"丙":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"壬水子月支成水局而丙不透，多作庸人"},{"id":"zi-month-ren-fire-formation-wealth","recommendationStems":[],"label":"壬日子月支成火局富裕规则","priority":121,"months":["子"],"dayMasters":["水"],"dayStems":["壬"],"requiredFormationWuxings":["火"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"壬水子月支成火局，一富而已"},{"id":"chou-month-ren-xiaohan-bing-only","recommendationStems":["丙"],"label":"壬日丑月小寒后专丙规则","priority":122,"months":["丑"],"dayMasters":["水"],"dayStems":["壬"],"currentJieqi":["小寒"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"壬水丑月小寒后，专用丙火"},{"id":"chou-month-ren-dahan-bing-jia","recommendationStems":["丙","甲"],"label":"壬日丑月大寒后丙甲并用规则","priority":123,"months":["丑"],"dayMasters":["水"],"dayStems":["壬"],"currentJieqi":["大寒"],"usefulWuxing":"火","favorableOrder":["火","木"],"hint":"壬水丑月大寒后，丙火为先，甲木为佐"},{"id":"yin-month-gui-xin-bing","recommendationStems":["辛","丙"],"label":"癸日寅月辛丙并用规则","priority":117,"months":["寅"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"癸水寅月，辛金为主，丙火次之"},{"id":"mao-month-gui-geng-first","recommendationStems":["庚","辛"],"label":"癸日卯月庚辛为先规则","priority":116,"months":["卯"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"癸水卯月，先取庚辛发源护身"},{"id":"chen-month-gui-qingming-bing-only","recommendationStems":["丙"],"label":"癸日辰月清明后专丙规则","priority":122,"months":["辰"],"dayMasters":["水"],"dayStems":["癸"],"currentJieqi":["清明"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"癸水辰月清明后，专用丙火调和"},{"id":"chen-month-gui-guyu-bing-xin-jia","recommendationStems":["丙","辛","甲"],"label":"癸日辰月谷雨后丙辛甲并参规则","priority":123,"months":["辰"],"dayMasters":["水"],"dayStems":["癸"],"currentJieqi":["谷雨"],"usefulWuxing":"火","favorableOrder":["火","金","木"],"hint":"癸水辰月谷雨后，丙火为主，辛甲佐之"},{"id":"si-month-gui-xin-source","label":"癸日巳月辛金发源规则","priority":120,"months":["巳"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","favorableOrder":["金","水"],"policy":{"mode":"within-balance","source":{"title":"穷通宝鉴","section":"三夏癸水","excerpt":"四月癸水，喜辛金为用，无辛用庚。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"辛","wuxing":"金","role":"发源","targetStems":["癸"],"rank":"primary"},{"stem":"庚","wuxing":"金","role":"发源","targetStems":["癸"],"rank":"secondary"}]},"hint":"癸水巳月，辛金发源，无辛用庚，火土偏盛时核对壬水救应"},{"id":"si-month-gui-geng-ren-support","label":"癸日巳月庚壬泄制火土规则","priority":126,"months":["巳"],"dayMasters":["水"],"dayStems":["癸"],"requiredVisibleStems":["庚","壬"],"forbiddenVisibleStems":["丁"],"usefulWuxing":"金","favorableOrder":["金","水"],"policy":{"mode":"within-balance","source":{"title":"穷通宝鉴","section":"三夏癸水","excerpt":"若庚壬两透，泄制火土，名劫印化晋。","url":"https://zh.wikisource.org/w/index.php?title=穷通宝鉴&oldid=2294674"},"effects":[{"stem":"庚","wuxing":"金","role":"生水","targetStems":["癸"],"rank":"primary"},{"stem":"壬","wuxing":"水","role":"制火","targetStems":["丙","丁"],"rank":"secondary"}]},"hint":"癸水巳月庚壬两透、丁火未透，可核对庚金生水与壬水制火的救应路径"},{"id":"wu-month-gui-geng-xin-ren-reference","recommendationStems":["庚","辛","壬"],"label":"癸日午月庚辛壬参用规则","priority":115,"months":["午"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","hint":"癸水午月，庚辛壬参酌并用"},{"id":"wu-wei-month-gui-metal-water-summer-rich","recommendationStems":[],"label":"癸日午未月金水会夏天规则","priority":123,"months":["午","未"],"dayMasters":["水"],"dayStems":["癸"],"minTenGodCategoryVisibleCounts":{"印星":1,"比劫":1},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"癸水午未月见金水透干，调候参考金水相济；须结合金的根气、火制及比劫护印判断作用程度"},{"id":"wu-month-gui-metal-no-visible-water-single-water-rich","recommendationStems":[],"label":"癸日午月无水透而支只一水规则","priority":124,"months":["午"],"dayMasters":["水"],"dayStems":["癸"],"forbiddenFormationTenGodCategories":["财星"],"minTenGodCategoryVisibleCounts":{"印星":1},"maxTenGodCategoryVisibleCounts":{"比劫":0},"minWuxingCounts":{"水":2},"maxWuxingCounts":{"水":2},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"癸水午月无水透而支只一水，虽有庚辛，多主富重贵轻"},{"id":"wu-month-gui-fire-formation-no-ren-monastic","recommendationStems":[],"label":"癸日午月炎局无壬僧道规则","priority":123,"months":["午"],"dayMasters":["水"],"dayStems":["癸"],"requiredFormationTenGodCategories":["财星"],"forbiddenVisibleStems":["壬"],"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"癸水午月支成炎局而无壬出干，多主僧道之流"},{"id":"wu-month-gui-fire-formation-two-ren-one-geng","recommendationStems":["壬","庚"],"label":"癸日午月炎局二壬一庚规则","priority":125,"months":["午"],"dayMasters":["水"],"dayStems":["癸"],"requiredFormationTenGodCategories":["财星"],"minVisibleStemCounts":{"壬":2,"庚":1},"usefulWuxing":"水","favorableOrder":["水","金"],"hint":"癸水午月虽支成炎局，但二壬一庚同透，仍可衣锦腰金"},{"id":"wu-month-gui-ji-pure-follow-kill","recommendationStems":[],"label":"癸日午月一派己土从杀规则","priority":126,"months":["午"],"dayMasters":["水"],"dayStems":["癸"],"minStemTotalCounts":{"己":3},"distinctStemGroupCounts":[{"stems":["戊","己"],"minDistinctCount":1,"maxDistinctCount":1,"scope":"total"}],"forbiddenVisibleStems":["甲"],"maxTenGodCategoryTotalCounts":{"比劫":0,"印星":0,"食伤":0},"usefulWuxing":"土","favorableOrder":["土","火"],"hint":"癸水午月一派己土而无甲出制，可作从杀格看"},{"id":"wu-month-gui-metal-stem-water-formation","recommendationStems":[],"label":"癸日午月金透水局挂名规则","priority":122,"months":["午"],"dayMasters":["水"],"dayStems":["癸"],"minTenGodCategoryVisibleCounts":{"印星":1},"requiredFormationTenGodCategories":["比劫"],"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"癸水午月金透而支成水局，可主金榜挂名"},{"id":"wei-month-gui-geng-xin-first","recommendationStems":["庚","辛"],"label":"癸日未月专用庚辛规则","priority":115,"months":["未"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","hint":"癸水未月，庚辛为用；小暑后与大暑后强弱分别核对"},{"id":"wei-month-gui-xiaoshu-metal-water-rich","recommendationStems":[],"label":"癸日未月小暑后庚辛比劫同扶规则","priority":126,"months":["未"],"dayMasters":["水"],"dayStems":["癸"],"currentJieqi":["小暑"],"minTenGodCategoryVisibleCounts":{"印星":1},"minTenGodCategoryTotalCounts":{"比劫":1},"maxStemTotalCounts":{"丁":0},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"癸水未月小暑后庚辛透干且比劫扶身，可作富贵看"},{"id":"wei-month-gui-dashu-metal-rich","recommendationStems":[],"label":"癸日未月大暑后庚辛有气规则","priority":125,"months":["未"],"dayMasters":["水"],"dayStems":["癸"],"currentJieqi":["大暑"],"minTenGodCategoryVisibleCounts":{"印星":1},"maxStemTotalCounts":{"丁":0},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"癸水未月大暑后庚辛有气，即无比劫亦可论富贵"},{"id":"wei-month-gui-ding-break-metal","recommendationStems":["庚","辛"],"label":"癸日未月丁火破金不吉规则","priority":127,"months":["未"],"dayMasters":["水"],"dayStems":["癸"],"minTenGodCategoryVisibleCounts":{"印星":1},"minStemTotalCounts":{"丁":1},"usefulWuxing":"金","favorableOrder":["金","水"],"hint":"癸水未月庚辛为用而见丁火，多主破局不吉"},{"id":"shen-month-gui-ding-first","recommendationStems":["丁"],"label":"癸日申月丁火制庚规则","priority":120,"months":["申"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"火","favorableOrder":["火"],"hint":"癸水申月取丁火制庚，见甲再核丁火作用"},{"id":"you-month-gui-xin-bing","recommendationStems":["辛","丙"],"label":"癸日酉月辛丙并用规则","priority":117,"months":["酉"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"癸水酉月，辛金为用，丙火佐之"},{"id":"xu-month-gui-xin-jia","recommendationStems":["辛","甲"],"label":"癸日戌月辛甲并用规则","priority":120,"months":["戌"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","favorableOrder":["金","木"],"hint":"癸水戌月，辛金发源、甲木制戊并核"},{"id":"hai-month-gui-geng-xin","recommendationStems":["庚","辛"],"label":"癸日亥月庚辛发源规则","priority":121,"months":["亥"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"金","favorableOrder":["金"],"hint":"癸水亥月，核对庚辛发源及丁火伤金"},{"id":"zi-month-gui-bing-xin","recommendationStems":["丙","辛"],"label":"癸日子月丙辛解冻规则","priority":119,"months":["子"],"dayMasters":["水"],"dayStems":["癸"],"usefulWuxing":"火","favorableOrder":["火","金"],"hint":"癸水子月，先丙解冻，再取辛金滋扶"},{"id":"chou-month-gui-gui-ji-party-night-ding","recommendationStems":["丁"],"label":"癸日丑月癸己会党夜丁规则","priority":128,"yearStems":["丁"],"months":["丑"],"hourBranches":["酉","戌","亥","子","丑","寅"],"dayMasters":["水"],"dayStems":["癸"],"minStemTotalCounts":{"癸":2,"己":1},"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"癸水丑月癸己会党而年透丁火，夜生可取雪后灯光之贵"},{"id":"chou-month-gui-gui-ji-party-no-ding","recommendationStems":[],"label":"癸日丑月癸己会党无丁孤贫规则","priority":127,"months":["丑"],"dayMasters":["水"],"dayStems":["癸"],"minStemTotalCounts":{"癸":2,"己":1},"forbiddenVisibleStems":["丁"],"forbiddenHiddenStems":["丁"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"癸水丑月癸己会党而无丁火，多主孤贫"},{"id":"chou-month-gui-water-formation-no-bing","recommendationStems":[],"label":"癸日丑月支成水局无丙漂泊规则","priority":126,"months":["丑"],"dayMasters":["水"],"dayStems":["癸"],"requiredFormationTenGodCategories":["比劫"],"forbiddenVisibleStems":["丙"],"forbiddenHiddenStems":["丙"],"usefulWuxing":"火","favorableOrder":["火","土"],"hint":"癸水丑月支成水局而无丙火，多主四海漂泊，劳苦奔波"},{"id":"chou-month-gui-fire-formation-metal-support","recommendationStems":[],"label":"癸日丑月支成火局见金规则","priority":125,"months":["丑"],"dayMasters":["水"],"dayStems":["癸"],"requiredFormationTenGodCategories":["财星"],"minTenGodCategoryVisibleCounts":{"印星":1},"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"癸水丑月支成火局而庚辛透干，可得衣食充足"},{"id":"chou-month-gui-fire-formation-no-metal","recommendationStems":[],"label":"癸日丑月支成火局无金孤苦规则","priority":124,"months":["丑"],"dayMasters":["水"],"dayStems":["癸"],"requiredFormationTenGodCategories":["财星"],"maxTenGodCategoryVisibleCounts":{"印星":0},"usefulWuxing":"金","favorableOrder":["金","火"],"hint":"癸水丑月支成火局而无金透，多主孤苦零丁"}]'), ot = ["year", "month", "day", "hour"], rt = ze, at = ke, xi = /* @__PURE__ */ new Set(["id", "label", "description", "priority", "usefulWuxing", "favorableOrder", "hint", "policy", "recommendationStems", "traceHints"]), He = (e, t) => {
  const n = L(e);
  return n === t ? "比劫" : rt[n] === t ? "食伤" : at[n] === t ? "财星" : at[t] === n ? "官杀" : rt[t] === n ? "印星" : "";
}, pi = (e) => e !== void 0 && (typeof e != "object" || e === null || Object.keys(e).length > 0), pe = (e, t) => !(e != null && e.length) || e.includes(t);
function xt(e, t) {
  const n = /* @__PURE__ */ new Set();
  let i = !0;
  const o = (s, c) => {
    const m = s.filter((g) => t[g] === void 0);
    m.length ? m.forEach((g) => n.add(g)) : c() || (i = !1);
  };
  for (const [s, c] of Object.entries(e)) {
    if (xi.has(s) || !pi(c)) continue;
    const m = c, g = { strengths: "strengthStatus", yearStems: "yearStem", months: "monthBranch", hourBranches: "hourBranch", dayMasters: "dayMaster", dayStems: "dayStem", currentJieqi: "currentJieqi" };
    if (s in g) {
      const b = g[s];
      o([b], () => m.includes(t[b]));
      continue;
    }
    const d = {
      requiredVisibleStems: ["visibleStems", "all"],
      optionalVisibleStems: ["visibleStems", "any"],
      forbiddenVisibleStems: ["visibleStems", "none"],
      requiredHiddenStems: ["hiddenStems", "all"],
      optionalHiddenStems: ["hiddenStems", "any"],
      forbiddenHiddenStems: ["hiddenStems", "none"],
      requiredFormationWuxings: ["formationWuxings", "all"],
      forbiddenFormationWuxings: ["formationWuxings", "none"]
    };
    if (s in d) {
      const [b, a] = d[s];
      o([b], () => {
        const r = t[b];
        return a === "all" ? m.every((y) => r.includes(y)) : a === "any" ? m.some((y) => r.includes(y)) : m.every((y) => !r.includes(y));
      });
      continue;
    }
    if (/^(required|optional|forbidden)FormationTenGodCategories$/.test(s)) {
      o(["dayStem", "formationWuxings"], () => {
        const b = t.formationWuxings.map((a) => He(t.dayStem, a));
        return s.startsWith("required") ? m.every((a) => b.includes(a)) : s.startsWith("optional") ? m.some((a) => b.includes(a)) : m.every((a) => !b.includes(a));
      });
      continue;
    }
    if (/^(required|optional|forbidden)(VisibleStemPillarPairs|VisibleStemBranchPairs|VisibleStemDistancePairs|BranchPillarPairs|HiddenStemBranchPairs)$/.test(s)) {
      const b = s.includes("VisibleStem"), a = s.includes("BranchPairs"), r = b ? ["visibleStemSources"] : ["hiddenStemSources"];
      b && a && r.push("hiddenStemSources"), o(r, () => {
        const y = (S) => s.includes("VisibleStemDistancePairs") ? t.visibleStemSources.some((f, O) => f.stem === S.stems[0] && pe(S.leftPillars, f.pillar) && t.visibleStemSources.some((W, x) => {
          const C = Math.abs(ot.indexOf(f.pillar) - ot.indexOf(W.pillar));
          return O !== x && W.stem === S.stems[1] && pe(S.rightPillars, W.pillar) && (S.minDistance === void 0 || C >= S.minDistance) && (S.maxDistance === void 0 || C <= S.maxDistance);
        })) : s.includes("VisibleStemBranchPairs") ? t.visibleStemSources.some((f) => f.stem === S.stem && pe(S.pillars, f.pillar) && t.hiddenStemSources.some((O) => O.pillar === f.pillar && O.branch === S.branch)) : b ? t.visibleStemSources.some((f) => f.stem === S.stem && pe(S.pillars, f.pillar)) : t.hiddenStemSources.some((f) => f.branch === S.branch && pe(S.pillars, f.pillar) && (!s.includes("HiddenStemBranchPairs") || f.stems.includes(S.stem)));
        return s.startsWith("required") ? m.every(y) : s.startsWith("optional") ? m.some(y) : m.every((S) => !y(S));
      });
      continue;
    }
    if (s === "distinctStemGroupCounts") {
      for (const b of m) {
        const a = b.scope === "visible" ? ["visibleStems"] : b.scope === "hidden" ? ["hiddenStems"] : ["visibleStems", "hiddenStems"];
        o(a, () => {
          const r = a.flatMap((S) => t[S]), y = new Set(r.filter((S) => b.stems.includes(S))).size;
          return (b.minDistinctCount === void 0 || y >= b.minDistinctCount) && (b.maxDistinctCount === void 0 || y <= b.maxDistinctCount);
        });
      }
      continue;
    }
    if (s === "minCompanionVisibleCount" || s === "maxCompanionVisibleCount") {
      o(["dayStem", "visibleStems"], () => {
        const b = t.dayStem, a = t.visibleStems, r = Math.max(a.filter((y) => L(y) === L(b)).length - (a.includes(b) ? 1 : 0), 0);
        return s.startsWith("min") ? r >= m : r <= m;
      });
      continue;
    }
    const v = /^(min|max)(VisibleStem|HiddenStem|StemTotal|Wuxing|TenGodCategoryVisibleDistinct|TenGodCategoryTotalDistinct|TenGodCategoryVisible|TenGodCategoryHidden|TenGodCategoryTotal)Counts$/.exec(s);
    if (v) {
      const [, b, a] = v, r = a === "Wuxing" ? ["wuxingCounts"] : a === "VisibleStem" ? ["visibleStems"] : a === "HiddenStem" ? ["hiddenStems"] : a === "StemTotal" ? ["visibleStems", "hiddenStems"] : a.includes("Visible") ? ["dayStem", "visibleStems"] : a.includes("Hidden") ? ["dayStem", "hiddenStems"] : ["dayStem", "visibleStems", "hiddenStems"];
      o(r, () => {
        let y = {};
        if (a === "Wuxing") y = t.wuxingCounts;
        else if (a.startsWith("TenGodCategory")) {
          const S = t.dayStem, f = a.includes("Hidden") ? [] : [...t.visibleStems], O = a.includes("Visible") ? [] : [...t.hiddenStems];
          if (a.includes("Distinct")) {
            const x = [...f.filter((C) => C !== S), ...O];
            for (const C of new Set(x)) {
              const M = He(S, L(C));
              y[M] = (y[M] || 0) + 1;
            }
          } else {
            const x = f.indexOf(S);
            x >= 0 && f.splice(x, 1);
            for (const C of [...f, ...O]) {
              const M = He(S, L(C));
              y[M] = (y[M] || 0) + 1;
            }
          }
        } else {
          const S = a === "VisibleStem" ? t.visibleStems : a === "HiddenStem" ? t.hiddenStems : [...t.visibleStems, ...t.hiddenStems];
          for (const f of S) y[f] = (y[f] || 0) + 1;
        }
        return Object.entries(m).every(([S, f]) => b === "min" ? (y[S] || 0) >= f : (y[S] || 0) <= f);
      });
      continue;
    }
    throw new Error(`未知调候规则条件：${s}`);
  }
  return { status: i ? n.size ? "资料不足" : "满足" : "不满足", missingInputs: [...n] };
}
const Re = ["year", "month", "day", "hour"], pt = gi;
for (const e of pt) xt(e, {});
function Ie(e, t) {
  return !(e != null && e.length) || t === void 0 || e.includes(t);
}
function Ci(e, t, n, i) {
  if (n.source !== "普通月令取格候选") return { applicability: "特殊格暂不套用普通调候", currentJieqi: i != null ? i : null, candidates: [], limitation: "特殊格以顺从旺势为先，不直接套用普通扶抑调候；寒暖需求在不逆破格势前提下配合，见用神权衡层。" };
  const o = Re.map((d) => ({ pillar: d, stem: e[d].gan })), s = Re.map((d) => ({ pillar: d, branch: e[d].zhi, stems: e[d].hiddenStems.map((v) => v.stem) })), c = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const d of Re)
    c[e[d].stemElement]++, c[e[d].branchElement]++;
  const m = {
    strengthStatus: t.status,
    yearStem: e.year.gan,
    monthBranch: e.month.zhi,
    hourBranch: e.hour.zhi,
    dayMaster: e.day.stemElement,
    dayStem: e.day.gan,
    ...i ? { currentJieqi: i } : {},
    visibleStems: o.map((d) => d.stem),
    visibleStemSources: o,
    hiddenStems: s.flatMap((d) => d.stems),
    hiddenStemSources: s,
    formationWuxings: [...new Set(t.formations.filter((d) => d.established).map((d) => d.element))],
    wuxingCounts: c
  }, g = pt.filter((d) => Ie(d.months, m.monthBranch) && Ie(d.dayStems, m.dayStem) && Ie(d.dayMasters, m.dayMaster)).map((d) => ({ rule: d, assessment: xt(d, m) })).filter(({ assessment: d }) => d.status !== "不满足").sort((d, v) => (v.rule.priority || 0) - (d.rule.priority || 0)).map(({ rule: d, assessment: v }) => {
    var b, a, r, y, S;
    return {
      id: d.id,
      label: d.label,
      priority: (b = d.priority) != null ? b : 0,
      status: v.status,
      missingInputs: v.missingInputs,
      mode: (r = (a = d.policy) == null ? void 0 : a.mode) != null ? r : "reference",
      usefulElement: d.usefulWuxing,
      favorableOrder: (y = d.favorableOrder) != null ? y : [],
      recommendationStems: (S = d.recommendationStems) != null ? S : [],
      hint: d.hint,
      ...d.policy ? { source: structuredClone(d.policy.source), effects: structuredClone(d.policy.effects) } : {}
    };
  });
  return {
    applicability: "普通格调候候选",
    currentJieqi: i != null ? i : null,
    candidates: g,
    limitation: "候选仅记录规则条件与资料缺口；优先级与冲突另见调候条件层，格局作用、病药及岁运尚未综合，不可直接作为最终用神。"
  };
}
function ln(e) {
  var t;
  return `${e.applicability}；节气${(t = e.currentJieqi) != null ? t : "按月令当季论"}；${e.candidates.map((n) => `${n.label}（${n.status}）`).join("、") || "未列候选"}；最终用神见用神裁定层`;
}
const Ge = [..."甲乙丙丁戊己庚辛壬癸"], $e = (e) => [...new Set(e.filter(Boolean))], Ct = (e) => typeof e == "string" && e.trim().length > 0;
function Ze(e) {
  var t;
  return Ge.includes(e.stem) && L(e.stem) === e.wuxing && Ct(e.role) && ((t = e.targetStems) != null ? t : []).every((n) => Ge.includes(n));
}
function mt(e) {
  var i;
  if (e.mode !== "conditional") return null;
  const t = e.source;
  if (!t || ![t.title, t.section, t.excerpt, t.url].every(Ct)) return "条件规则缺少完整来源";
  const n = (i = e.effects) != null ? i : [];
  return !n.length || n.some((o) => !Ze(o)) ? "条件规则作用项不完整" : n.some((o) => o.rank === "primary") ? null : "条件规则缺少主作用";
}
function vi(e, t) {
  var y, S, f, O;
  const n = (W) => $e([...W.favorableOrder, W.usefulElement]), i = e.find((W) => W.status === "满足"), o = e.flatMap((W) => {
    const x = mt(W);
    return x ? [{ id: W.id, reason: x }] : [];
  }), s = e.filter((W) => W.status === "满足" && ["conditional", "within-balance"].includes(W.mode) && !mt(W));
  let c = [], m = [];
  if (s.length) {
    const W = s.some((V) => V.mode === "conditional") ? "conditional" : "within-balance", x = s.filter((V) => V.mode === W), C = Math.max(...x.map((V) => V.priority)), M = x.filter((V) => V.priority === C);
    if (W === "within-balance")
      new Set(M.map((V) => n(V).join(">"))).size > 1 ? m = M.map((V) => V.id) : c = [M[0]];
    else {
      const V = /* @__PURE__ */ new Map();
      let z = !1;
      for (const E of M) for (const T of (y = E.effects) != null ? y : []) {
        if (T.rank !== "primary" || !Ze(T)) continue;
        const F = [T.stem, T.wuxing, T.role, [...(S = T.targetStems) != null ? S : []].sort().join(",")].join("|");
        V.has(T.stem) && V.get(T.stem) !== F && (z = !0), V.set(T.stem, F);
      }
      z ? m = M.map((E) => E.id) : c = M;
    }
  }
  let g = [...t.favorable], d = [...t.unfavorable], v = [], b = [], a = [], r = [];
  if (((f = c[0]) == null ? void 0 : f.mode) === "within-balance") {
    const W = n(c[0]).filter((x) => g.includes(x));
    W.length && (g = [...W, ...g.filter((x) => !W.includes(x))], r = c.map((x) => x.id));
  } else if (((O = c[0]) == null ? void 0 : O.mode) === "conditional") {
    const W = c.flatMap((M) => {
      var V;
      return ((V = M.effects) != null ? V : []).filter((z) => z.rank === "primary" && Ze(z));
    });
    v = $e(W.map((M) => M.stem)), a = $e(W.map((M) => M.wuxing));
    const x = a.filter((M) => Ge.filter((V) => L(V) === M).every((V) => v.includes(V))), C = a.filter((M) => !x.includes(M));
    g = [...x, ...g.filter((M) => !x.includes(M))], b = $e(C.flatMap((M) => d.includes(M) ? Ge.filter((V) => L(V) === M && !v.includes(V)) : [])), d = d.filter((M) => !a.includes(M)), r = c.map((M) => M.id);
  }
  return {
    referenceOrder: i ? n(i) : [],
    selected: c.map((W) => W.id),
    applied: r,
    conflicts: m,
    issues: o,
    favorable: g,
    unfavorable: d,
    conditionalFavorableStems: v,
    conditionalUnfavorableStems: b,
    conditionalFavorableElements: a,
    limitation: "仅完成调候候选权限、冲突及基础方向的条件协调；格局成败、病药、具体作用与岁运尚未综合，不是最终用神。"
  };
}
function hn(e, t) {
  const n = (i) => i.map((o) => {
    var s, c;
    return (c = (s = t.find((m) => m.id === o)) == null ? void 0 : s.label) != null ? c : o;
  }).join("、") || "无";
  return `参考顺序：${e.referenceOrder.join("、") || "无"}；选中规则：${n(e.selected)}；实际采用：${n(e.applied)}；同权限冲突：${n(e.conflicts)}。
条件层有利方向：${e.favorable.join("、") || "随运平衡"}；不利方向：${e.unfavorable.join("、") || "随运避偏"}；条件有利干：${e.conditionalFavorableStems.join("、") || "无"}；条件不利干：${e.conditionalUnfavorableStems.join("、") || "无"}。
${e.issues.map((i) => `${i.id}：${i.reason}`).join("；")}${e.issues.length ? "。" : ""}${e.limitation}`;
}
function cn(e) {
  return `调候条件层有利${e.favorable.join("、") || "随运平衡"}、不利${e.unfavorable.join("、") || "随运避偏"}；条件有利干${e.conditionalFavorableStems.join("、") || "无"}、不利干${e.conditionalUnfavorableStems.join("、") || "无"}；冲突${e.conflicts.join("、") || "无"}`;
}
const Ye = ["year", "month", "day", "hour"], Ce = "子丑寅卯辰巳午未申酉戌亥", ve = "甲乙丙丁戊己庚辛壬癸", vt = { 甲: "丑未", 戊: "丑未", 庚: "丑未", 乙: "子申", 己: "子申", 丙: "亥酉", 丁: "亥酉", 壬: "卯巳", 癸: "卯巳", 辛: "寅午" }, Wi = { ...vt, 庚: "寅午" }, Mi = { 甲: "未", 乙: "辰", 丙: "巳", 丁: "寅", 戊: "卯", 己: "戌", 庚: "亥", 辛: "申", 壬: "酉", 癸: "午" }, wi = { 甲: "未", 乙: "辰", 丙: "巳", 丁: "酉", 戊: "丑", 己: "戌", 庚: "亥", 辛: "申", 壬: "酉", 癸: "午" }, Oi = { 甲: "子午", 乙: "子午", 丙: "卯酉", 丁: "卯酉", 戊: "辰戌丑未", 己: "辰戌丑未", 庚: "寅亥", 辛: "寅亥", 壬: "巳申", 癸: "巳申" }, Vi = { 甲: "巳", 乙: "午", 丙: "申", 丁: "酉", 戊: "申", 己: "酉", 庚: "亥", 辛: "子", 壬: "寅", 癸: "卯" }, Wt = { 甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳", 己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子" }, ji = { 甲: "亥", 乙: "戌", 丙: "申", 丁: "未", 戊: "申", 己: "未", 庚: "巳", 辛: "辰", 壬: "寅", 癸: "丑" }, $i = { 甲: "寅子", 丙: "寅子", 乙: "卯丑", 癸: "卯丑", 戊: "申", 己: "未", 丁: "亥", 庚: "午", 辛: "巳", 壬: "辰" }, qi = { 甲: "戌", 乙: "亥", 丙: "丑", 丁: "寅", 戊: "丑", 己: "寅", 庚: "辰", 辛: "巳", 壬: "未", 癸: "申" }, Di = { 甲: "辰", 乙: "巳", 丙: "未", 丁: "申", 戊: "未", 己: "申", 庚: "戌", 辛: "亥", 壬: "丑", 癸: "寅" }, Ti = Object.fromEntries([...ve].map((e, t) => [e, Wt[ve[(t + 2) % 10]]])), Gi = { 甲: "酉", 乙: "戌", 丙: "未", 丁: "申", 戊: "巳", 己: "午", 庚: "辰", 辛: "卯", 壬: "亥", 癸: "寅" }, zi = { 寅: "丑", 卯: "未", 辰: "寅", 巳: "申", 午: "卯", 未: "酉", 申: "辰", 酉: "戌", 戌: "巳", 亥: "亥", 子: "午", 丑: "子" }, ki = { 寅: "丁", 卯: "申", 辰: "壬", 巳: "辛", 午: "亥", 未: "甲", 申: "癸", 酉: "寅", 戌: "丙", 亥: "乙", 子: "巳", 丑: "庚" }, Pi = { 寅: "壬", 卯: "巳", 辰: "丁", 巳: "丙", 午: "寅", 未: "己", 申: "戊", 酉: "亥", 戌: "辛", 亥: "庚", 子: "申", 丑: "乙" }, Bi = { 甲: "己", 乙: "庚", 丙: "辛", 丁: "壬", 戊: "癸", 己: "甲", 庚: "乙", 辛: "丙", 壬: "丁", 癸: "戊" }, Fi = [
  { members: "申子辰", yima: "寅", taohua: "酉", jiangxing: "子", huagai: "辰", wangshen: "亥", jiesha: "巳", zaisha: "午", suisha: "未", liue: "卯", tiesaoMale: "寅", tiesaoFemale: "丑", yuede: "壬" },
  { members: "亥卯未", yima: "巳", taohua: "子", jiangxing: "卯", huagai: "未", wangshen: "寅", jiesha: "申", zaisha: "酉", suisha: "戌", liue: "午", tiesaoMale: "卯", tiesaoFemale: "酉", yuede: "甲" },
  { members: "寅午戌", yima: "申", taohua: "卯", jiangxing: "午", huagai: "戌", wangshen: "巳", jiesha: "亥", zaisha: "子", suisha: "丑", liue: "酉", tiesaoMale: "巳", tiesaoFemale: "申", yuede: "丙" },
  { members: "巳酉丑", yima: "亥", taohua: "午", jiangxing: "酉", huagai: "丑", wangshen: "申", jiesha: "寅", zaisha: "卯", suisha: "辰", liue: "子", tiesaoMale: "未", tiesaoFemale: "戌", yuede: "庚" }
], Mt = {
  魁罡: "庚辰 壬辰 戊戌 庚戌",
  阴差阳错: "丙子 丁丑 戊寅 辛卯 壬辰 癸巳 丙午 丁未 戊申 辛酉 壬戌 癸亥",
  孤鸾煞: "甲寅 乙巳 丙午 丁巳 戊午 戊申 辛亥 壬子",
  十灵日: "甲辰 乙亥 丙辰 丁酉 戊午 庚寅 庚戌 辛亥 壬寅 癸未",
  六秀日: "丙午 丁未 戊子 戊午 己丑 己未",
  八专: "甲寅 乙卯 丁未 戊戌 己未 庚申 辛酉 癸丑",
  九丑: "丁酉 戊子 戊午 己卯 己酉 辛卯 辛酉 壬子 壬午",
  十恶大败: "甲辰 乙巳 丙申 丁亥 戊戌 己丑 庚辰 辛巳 壬申 癸亥",
  日德: "甲寅 丙辰 戊辰 庚辰 壬戌",
  日贵: "丁酉 丁亥 癸卯 癸巳"
}, wt = {
  天赦日: ["戊寅", "甲午", "戊申", "甲子"],
  四废日: ["庚申 辛酉", "壬子 癸亥", "甲寅 乙卯", "丙午 丁巳"],
  天转: ["乙卯", "丙午", "辛酉", "壬子"],
  地转: ["辛卯", "戊午", "癸酉", "丙子"]
}, dt = [
  "天乙贵人",
  "天官贵人",
  "太极贵人",
  "文昌贵人",
  "福星贵人",
  "国印贵人",
  "金舆",
  "天厨贵人",
  "禄神",
  "暗禄",
  "羊刃",
  "飞刃",
  "流霞",
  "驿马",
  "桃花",
  "将星",
  "华盖",
  "亡神",
  "劫煞",
  "灾煞",
  "岁煞",
  "六厄",
  "红鸾",
  "天喜",
  "孤辰",
  "寡宿",
  "丧门",
  "官符",
  "岁破",
  "龙德",
  "紫微",
  "白虎",
  "福德",
  "吊客",
  "病符",
  "披麻",
  "天德贵人",
  "天德合",
  "月德贵人",
  "月德合",
  "天医",
  "血刃",
  "空亡",
  "学堂",
  "词馆",
  "德秀贵人",
  "红艳煞",
  "勾绞煞",
  "天罗地网",
  "童子煞",
  "隔角煞",
  ...Object.keys(Mt),
  ...Object.keys(wt),
  "金神",
  "进神",
  "三奇贵人",
  "拱禄",
  "元辰",
  "铁扫帚"
], Ei = {
  甲: "卯",
  乙: "辰",
  丙: "午",
  丁: "未",
  戊: "午",
  己: "未",
  庚: "酉",
  辛: "戌",
  壬: "子",
  癸: "丑"
}, ut = {
  甲: "亥",
  乙: "午",
  丙: "寅",
  丁: "酉",
  戊: "寅",
  己: "酉",
  庚: "巳",
  辛: "子",
  壬: "申",
  癸: "卯"
}, lt = {
  甲: "寅",
  乙: "卯",
  丙: "巳",
  丁: "午",
  戊: "巳",
  己: "午",
  庚: "申",
  辛: "酉",
  壬: "亥",
  癸: "子"
}, Hi = { 金: "辛巳", 木: "己亥", 水: "甲申", 土: "戊申", 火: "丙寅" }, Ri = { 金: "壬申", 木: "庚寅", 水: "癸亥", 土: "丁亥", 火: "乙巳" };
function Ii(e, t, n, i) {
  var H, A, _, X, Q, U, K, J;
  const o = [], s = bt.find((h) => Ne(e.day.gan, h) === "帝旺");
  if (!s) throw new Error("日干帝旺地支不可用。");
  const c = (H = i == null ? void 0 : i.yangRenMode) != null ? H : "all-stems", m = ve.indexOf(e.day.gan) % 2 === 0, g = c === "yang-only" ? m ? s : void 0 : c === "all-stems-guandai" ? Ei[e.day.gan] : s, d = (A = i == null ? void 0 : i.kongWangMode) != null ? A : "day", v = d === "day-and-year" ? ["year", "day"] : ["day"], b = (_ = i == null ? void 0 : i.shenshaBaseMode) != null ? _ : "year-and-day", a = b === "day-only" ? ["day"] : b === "year-only" ? ["year"] : ["year", "day"], r = (X = i == null ? void 0 : i.xueTangMode) != null ? X : "nayin", y = (Q = i == null ? void 0 : i.tianYiMode) != null ? Q : "standard", S = (U = i == null ? void 0 : i.tianGuanMode) != null ? U : "standard", f = (K = i == null ? void 0 : i.hongYanMode) != null ? K : "standard", O = (J = i == null ? void 0 : i.tongZiMode) != null ? J : "standard", W = y === "classical-geng-yinwu" ? Wi : vt, x = S === "jingji-variant" ? wi : Mi, C = (h, j) => Ce[(Ce.indexOf(h) + j + 12) % 12], M = (h) => {
    const j = Fi.find((P) => P.members.includes(h));
    if (!j) throw new Error("神煞起例地支无效。");
    return j;
  }, V = ["寅卯辰", "巳午未", "申酉戌", "亥子丑"].findIndex((h) => h.includes(e.month.zhi));
  if (V < 0) throw new Error("神煞月令地支无效。");
  for (const h of n ? ["hour"] : Ye) {
    const { zhi: j, gan: P, ganZhi: l } = n != null ? n : e[h], p = (w, q, B) => {
      B.length && o.push({ name: w, position: h, branch: j, targetKind: q, target: q === "干" ? P : q === "支" ? j : l, basis: B });
    }, re = (w) => a.flatMap((q) => {
      var B;
      return (B = w[e[q].gan]) != null && B.includes(j) ? [{ pillar: q, kind: "干", value: e[q].gan, target: j }] : [];
    }), se = (w) => w === j ? [{ pillar: "day", kind: "干", value: e.day.gan, target: w }] : [], Me = (w, q = !1) => a.flatMap((B) => (!q || B !== h) && M(e[B].zhi)[w] === j ? [{ pillar: B, kind: "支", value: e[B].zhi, target: j }] : []), G = (w, q = !1) => (!q || h !== "year") && w === j ? [{ pillar: "year", kind: "支", value: e.year.zhi, target: w }] : [], de = (w, q) => (q === "干" ? P : q === "支" ? j : l) === w ? [{ pillar: "month", kind: "支", value: e.month.zhi, target: w }] : [];
    for (const [w, q] of [["天乙贵人", W], ["天官贵人", x], ["太极贵人", Oi], ["文昌贵人", Vi], ["福星贵人", $i], ["国印贵人", qi], ["金舆", Di], ["天厨贵人", Ti]]) p(w, "支", re(q));
    p("禄神", "支", se(Wt[e.day.gan])), p("暗禄", "支", se(ji[e.day.gan])), g && (p("羊刃", "支", se(g)), p("飞刃", "支", se(C(g, 6)))), p("流霞", "支", se(Gi[e.day.gan]));
    for (const [w, q, B] of [["驿马", "yima", !1], ["桃花", "taohua", !1], ["将星", "jiangxing", !0], ["华盖", "huagai", !0], ["亡神", "wangshen", !1], ["劫煞", "jiesha", !1]]) p(w, "支", Me(q, B));
    p("灾煞", "支", G(M(e.year.zhi).zaisha, !0)), p("岁煞", "支", G(M(e.year.zhi).suisha, !0)), p("六厄", "支", G(M(e.year.zhi).liue, !0));
    const be = Ce.indexOf(e.year.zhi);
    p("红鸾", "支", G(Ce[(3 - be + 12) % 12], !0)), p("天喜", "支", G(Ce[(9 - be + 12) % 12], !0));
    const k = ["亥子丑", "寅卯辰", "巳午未", "申酉戌"].findIndex((w) => w.includes(e.year.zhi));
    p("孤辰", "支", G(["寅", "巳", "申", "亥"][k])), p("寡宿", "支", G(["戌", "丑", "辰", "未"][k])), p("丧门", "支", G(C(e.year.zhi, 2))), p("官符", "支", G(C(e.year.zhi, 4), !0)), p("岁破", "支", G(C(e.year.zhi, 6), !0)), p("龙德", "支", G(C(e.year.zhi, 7), !0)), p("紫微", "支", G(C(e.year.zhi, 7), !0)), p("白虎", "支", G(C(e.year.zhi, 8), !0)), p("福德", "支", G(C(e.year.zhi, 9), !0)), p("吊客", "支", G(C(e.year.zhi, -2))), p("病符", "支", G(C(e.year.zhi, -1), !0)), p("披麻", "支", G(C(e.year.zhi, -3)));
    for (const [w, q] of [["天德贵人", ki[e.month.zhi]], ["天德合", Pi[e.month.zhi]], ["月德贵人", M(e.month.zhi).yuede], ["月德合", Bi[M(e.month.zhi).yuede]]]) {
      const B = ve.includes(q) ? "干" : "支";
      p(w, B, de(q, B));
    }
    p("天医", "支", de(C(e.month.zhi, -1), "支")), p("血刃", "支", de(zi[e.month.zhi], "支")), p("空亡", "支", v.flatMap((w) => e[w].voidBranches.includes(j) ? [{ pillar: w, kind: "柱", value: e[w].ganZhi, target: j }] : []));
    const $ = e.year.naYin.slice(-1), I = { 金: "巳", 木: "亥", 水: "申", 土: "申", 火: "寅" }, ee = { 金: "申", 木: "寅", 水: "亥", 土: "亥", 火: "巳" }, te = (w) => h !== "year" && w === j ? [{ pillar: "year", kind: "纳音", value: e.year.naYin, target: w }] : [], ue = (w) => h !== "year" && w === l ? [{ pillar: "year", kind: "纳音", value: e.year.naYin, target: w }] : [];
    r === "stem-changsheng" ? (p("学堂", "支", re(ut)), p("词馆", "支", re(lt))) : r === "zheng-xuetang" ? (p("学堂", "柱", ue(Hi[$])), p("词馆", "柱", ue(Ri[$]))) : r === "nayin-and-stem" ? (p("学堂", "支", [...te(I[$]), ...re(ut)]), p("词馆", "支", [...te(ee[$]), ...re(lt)])) : (p("学堂", "支", te(I[$])), p("词馆", "支", te(ee[$])));
    const Vt = ["丙丁戊癸", "庚辛乙", "壬癸戊己丙辛甲", "甲乙丁壬"][["寅午戌", "巳酉丑", "申子辰", "亥卯未"].findIndex((w) => w.includes(e.month.zhi))];
    p("德秀贵人", "干", Vt.includes(P) ? [{ pillar: "month", kind: "支", value: e.month.zhi, target: P }] : []);
    const Ue = { 甲: "午", 乙: "午", 丙: "寅", 丁: "未", 戊: "辰", 己: "辰", 庚: "戌", 辛: "酉", 壬: "子", 癸: "申" }, Je = f === "yi-shen" ? { ...Ue, 乙: "申" } : Ue, jt = f === "year-and-day" ? ["year", "day"].flatMap((w) => Je[e[w].gan] === j ? [{ pillar: w, kind: "干", value: e[w].gan, target: j }] : []) : se(Je[e.day.gan]);
    if (p("红艳煞", "支", jt), p("勾绞煞", "支", [...G(C(e.year.zhi, 3)), ...G(C(e.year.zhi, -3))]), t) {
      const w = ve.indexOf(e.year.gan) % 2 === 0, q = w && t === "male" || !w && t === "female" ? 7 : 5;
      if (p("元辰", "支", G(C(e.year.zhi, q))), !n && h === "month") {
        const B = t === "male" ? M(e.year.zhi).tiesaoMale : M(e.year.zhi).tiesaoFemale;
        p("铁扫帚", "支", G(B, !0));
      }
    }
    !n && h === "hour" && C(e.day.zhi, 2) === j && p("隔角煞", "支", [{ pillar: "day", kind: "支", value: e.day.zhi, target: j }]);
    const $t = { 戌: "亥", 亥: "戌", 辰: "巳", 巳: "辰" };
    if (p("天罗地网", "支", a.flatMap((w) => w !== h && $t[e[w].zhi] === j ? [{ pillar: w, kind: "支", value: e[w].zhi, target: j }] : [])), O === "hour-only" ? h === "hour" : h === "day" || h === "hour") {
      const w = V % 2 === 0 ? "寅子" : "卯未辰", q = $ === "金" || $ === "木" ? "午卯" : $ === "水" || $ === "火" ? "酉戌" : $ === "土" ? "辰巳" : "", B = w.includes(j) ? [{ pillar: "month", kind: "支", value: e.month.zhi, target: j }] : [], Pe = q.includes(j) ? [{ pillar: "year", kind: "纳音", value: e.year.naYin, target: j }] : [], qt = O === "strict-both" ? B.length && Pe.length ? [...B, ...Pe] : [] : [...B, ...Pe];
      p("童子煞", "支", qt);
    }
    if (h === "day") {
      for (const [w, q] of Object.entries(Mt)) q.split(" ").includes(l) && p(w, "柱", [{ pillar: "day", kind: "柱", value: l, target: l }]);
      for (const [w, q] of Object.entries(wt)) q[V].split(" ").includes(l) && p(w, "柱", de(l, "柱"));
    }
    (h === "day" || h === "hour") && ["乙丑", "己巳", "癸酉"].includes(l) && p("金神", "柱", [{ pillar: h, kind: "柱", value: l, target: l }]), !n && (h === "day" || h === "hour") && ["甲子", "甲午", "己卯", "己酉"].includes(l) && p("进神", "柱", [{ pillar: h, kind: "柱", value: l, target: l }]);
  }
  const z = [];
  if (!n) {
    const h = Ye.map((P) => e[P].gan).join("");
    for (const P of ["甲戊庚", "乙丙丁", "壬癸辛"]) {
      const l = h.indexOf(P);
      if (l >= 0) {
        z.push({ name: "三奇贵人", basis: Ye.slice(l, l + 3).map((p) => ({ pillar: p, kind: "干", value: e[p].gan, target: P })) });
        break;
      }
    }
    ["癸亥 癸丑", "癸丑 癸亥", "丁巳 丁未", "己未 己巳", "戊辰 戊午"].includes(`${e.day.ganZhi} ${e.hour.ganZhi}`) && z.push({ name: "拱禄", basis: ["day", "hour"].map((P) => ({ pillar: P, kind: "柱", value: e[P].ganZhi, target: e[P].ganZhi })) });
  }
  const E = /* @__PURE__ */ new Set(["元辰", "铁扫帚"]), T = t ? [...dt] : dt.filter((h) => !E.has(h)), F = t ? [] : [
    { name: "元辰", reason: "该查法需要性别，未提供时不推测。" },
    { name: "铁扫帚", reason: "该查法需要性别，未提供时不推测。" }
  ], R = c === "yang-only" ? "羊刃仅取五阳干（阴干不取羊刃飞刃）" : c === "all-stems-guandai" ? "羊刃阳干取帝旺、阴干顺取冠带位" : "羊刃兼取阴干", N = d === "day-and-year" ? "空亡同时采用年柱与日柱旬空" : "空亡仅采用日柱旬空", D = [];
  b === "day-only" ? D.push("贵人与三合神煞仅以日柱起例") : b === "year-only" && D.push("贵人与三合神煞仅以年柱起例"), r === "stem-changsheng" ? D.push("学堂词馆按十天干十二长生/临官查") : r === "zheng-xuetang" ? D.push("学堂词馆按《三命通会》正学堂/正词馆干支同见查") : r === "nayin-and-stem" && D.push("学堂词馆兼查年柱纳音与十天干长生"), y === "classical-geng-yinwu" && D.push("天乙贵人采用古诀甲戊丑未、庚辛寅午"), S === "jingji-variant" && D.push("天官贵人采用《五行精纪》别本口诀（丁酉戊丑）"), f === "yi-shen" ? D.push("红艳煞采用古诀甲午乙申") : f === "year-and-day" && D.push("红艳煞年干日干同查"), O === "hour-only" ? D.push("童子煞仅查时支") : O === "strict-both" && D.push("童子煞须季节与年纳音口诀同中");
  const Z = D.length ? `；${D.join("；")}` : "";
  return {
    included: T,
    unavailable: F,
    entries: o,
    global: z,
    rule: `按列出的年干、日干、年支、日支、月支、年纳音或日柱查找；三奇与拱禄单列为整局组合；将星华盖排除相同起例柱，红鸾天喜、灾煞岁煞、六厄及太岁十二神排除年柱，${R}；${N}${Z}；元辰按年干阴阳及性别查年支顺数五位或七位，铁扫帚按年支三合及性别查月支。`,
    limitation: `仅列${T.length}项本命神煞${t ? "" : "（元辰、铁扫帚因未提供性别未计算）"}，不含其他流派口径或岁运神煞；神煞为传统旁证，不可单凭命中推断现实结果。`
  };
}
function Yi(e, t = !1, n = "所列查法均未命中。") {
  const i = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, o = (m, g) => m.map((d) => `${i[d.pillar]}${d.kind}${d.value}${g ? `查${d.target}` : ""}`).join("、"), s = e.entries.map((m) => `${i[m.position]}${m.target}：${m.name}${t ? `（${o(m.basis, !0)}）` : ""}`), c = e.global.map((m) => `整局：${m.name}${t ? `（${o(m.basis, !1)}）` : ""}`);
  return [...s, ...c].join("；") || n;
}
function yn(e) {
  if (!e.length) throw new Error("神煞候选不能为空。");
  const t = (s) => {
    const c = e.slice(1).map((m) => new Set(m[s].map((g) => JSON.stringify(g))));
    return new Set(e[0][s].map((m) => JSON.stringify(m)).filter((m) => c.every((g) => g.has(m))));
  }, n = t("entries"), i = t("global"), o = (s, c) => ({
    ...s,
    entries: s.entries.filter((m) => n.has(JSON.stringify(m)) === c),
    global: s.global.filter((m) => i.has(JSON.stringify(m)) === c)
  });
  return { common: o(e[0], !0), differences: e.map((s) => o(s, !1)) };
}
function bn(e) {
  return `${Yi(e, !0)}
${e.rule}
${e.limitation}`;
}
const Ni = ["year", "month", "day", "hour"], ht = [
  [0, 30],
  [2, 0],
  [4, 0],
  [6, 0],
  [8, 0],
  [10, 0],
  [12, 0],
  [14, 0],
  [16, 0],
  [18, 0],
  [20, 0],
  [22, 0],
  [23, 30]
], Zi = {
  子: "丑",
  丑: "子",
  寅: "亥",
  卯: "戌",
  辰: "酉",
  巳: "申",
  午: "未",
  未: "午",
  申: "巳",
  酉: "辰",
  戌: "卯",
  亥: "寅"
};
function Ai(e) {
  const t = new Date(e + 288e5);
  return yt.fromYmdHms(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes(), t.getUTCSeconds());
}
function Ui(e, t) {
  if (t !== "civil-day") return e;
  const n = new Date(e + 8 * 36e5);
  return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), 15, 59, 59);
}
function Ji(e, t, n) {
  if (!n || n === "lichun") return t;
  const i = Ai(e);
  if (n === "lunar-new-year") return zt(i.getSolarDay().getLunarDay().getYear());
  const o = i.getTerm().getName();
  return o === "冬至" || o === "小寒" || o === "大寒" ? kt(t, 1) : t;
}
function _i(e, t, n, i, o) {
  if (i !== "split-zi") return { day: n.day, hour: n.hour };
  const s = Ae(new Date(e), t);
  if (s.hour !== 23) return { day: n.day, hour: n.hour };
  const c = ti({ year: s.year, month: s.month, day: s.day, hour: 0 });
  return {
    day: c.day,
    hour: o === "current-day" ? c.hour : n.hour
  };
}
function Li(e, t, n, i = "traditional", o) {
  const s = Pt(e.year[0]), c = We(e.month), m = c % 10, g = c % 12, d = We(e.day), v = d % 10, b = d % 12, a = Le(e.hour[1]), r = i === "solar-position" ? Le(Zi[Bt(t)]) : g, y = ce(s * 12 + (27 - r - a) % 12 + 2), S = ce(s * 12 + (11 + g + a) % 12 + 2), f = ce((m + 1) % 10 * 6 - (g + 3) % 12 * 5), O = ce((v + 5) % 10 * 6 + b * 5 - 65);
  return {
    mingGong: ye(y, n, !1, o),
    shenGong: ye(S, n, !1, o),
    taiYuan: ye(f, n, !1, o),
    taiXi: ye(O, n, !1, o)
  };
}
function ye(e, t, n = !1, i) {
  We(e);
  const o = e[0], s = e[1];
  return {
    ganZhi: e,
    gan: o,
    zhi: s,
    stemElement: Nt(o),
    branchElement: Yt(s),
    stemYinYang: It(o),
    branchYinYang: Rt(s),
    tenGod: n ? "日主" : De(t, o),
    hiddenStems: Ht(s).map((c) => ({ stem: c, tenGod: De(t, c) })),
    naYin: Et(e),
    voidBranches: Ft(e),
    lifeStage: Ne(t, s, i ? { earthRule: i } : void 0),
    selfLifeStage: Ne(o, s, i ? { earthRule: i } : void 0)
  };
}
function Ot(e, t) {
  We(e.day);
  const n = e.day[0];
  return Object.fromEntries(Ni.map((i) => [i, ye(e[i], n, i === "day", t)]));
}
async function Xi(e, t, n) {
  var H;
  if (!Number.isInteger(e.year) || e.year < 1900 || e.year > 2100) throw new Error("出生年份须在 1900 至 2100 之间。");
  if (!e.clock || !["exact", "shichen"].includes(e.clock.kind)) throw new Error("须提供明确时分秒或时辰。");
  if (e.clock.kind === "shichen" && e.timeStandard === "true-solar") throw new Error("真太阳时须提供精确出生时分秒。");
  let i, o, s;
  if (e.clock.kind === "exact") ({ hour: i, minute: o, second: s } = e.clock);
  else {
    if (!Number.isInteger(e.clock.index) || !ht[e.clock.index]) throw new Error("出生时辰索引须在 0 至 12 之间。");
    [i, o] = ht[e.clock.index], s = 0;
  }
  const c = { year: e.year, month: e.month, day: e.day, hour: i, minute: o, second: s, calendar: e.calendar, leapMonth: e.leapMonth, timezone: e.timezone, timeZoneId: e.timeZoneId, applyChinaDst: e.applyChinaDst, timeStandard: e.timeStandard, longitude: e.longitude }, m = At(c), g = Ut(c), d = m.timezone * 60, { timestamp: v, correction: b } = await Jt(c, m), a = _t(n), r = Ui(m.utcTimestamp, a.solarTermMode), y = _e(new Date(r)), S = _e(new Date(v), d), f = _i(v, m.timezone, S.ganzhi, a.ziHourMode, a.nightZiStemMode), O = {
    year: Ji(r, y.ganzhi.year, a.yearBoundary),
    month: y.ganzhi.month,
    day: f.day,
    hour: f.hour
  }, W = Ot(O, a.earthRule), x = si(r, a.commanderMode), C = Xt(W, x.stem), M = ri(W, x.stem), V = di(W, C), z = ui(W), E = yi(W, C, x.stem), T = fi(W, C, x.stem, z, E), F = ai(M, V, z, E, T, a.patternMode), R = Si(W, C, F, V), N = Ci(W, C, F, Gt(r)), D = vi(N.candidates, R), Z = a.includeExtraPalaces ? Li(O, r, W.day.gan, a.mingGongMethod, a.earthRule) : void 0;
  return {
    input: e,
    basis: {
      precision: e.clock.kind,
      localDateTime: m.localDateTime,
      utcTimestamp: m.utcTimestamp,
      timezone: m.timezone,
      ...e.timeZoneId ? { timeZoneId: e.timeZoneId } : {},
      ..."usedChinaDstCorrection" in m && m.usedChinaDstCorrection ? { usedChinaDstCorrection: !0 } : {},
      ...g ? { chinaDstWarning: g } : {},
      timeStandard: (H = e.timeStandard) != null ? H : "civil",
      calculationClock: Ae(new Date(v), m.timezone),
      ...b ? { trueSolar: b } : {},
      ...e.clock.kind === "shichen" ? { limitation: "时辰按区间中点作为示例；区间内可能跨节气、司权或换日，不能据此断言全部时刻相同。" } : {}
    },
    pillars: W,
    ...Z ? { extraPalaces: Z } : {},
    natalFacts: Lt(W, x.stem),
    shensha: Ii(W, t, void 0, {
      yangRenMode: a.yangRenMode,
      kongWangMode: a.kongWangMode,
      shenshaBaseMode: a.shenshaBaseMode,
      xueTangMode: a.xueTangMode,
      tianYiMode: a.tianYiMode,
      tianGuanMode: a.tianGuanMode,
      hongYanMode: a.hongYanMode,
      tongZiMode: a.tongZiMode
    }),
    strength: C,
    ordinaryPattern: M,
    transformation: V,
    quzhi: z,
    conger: E,
    extreme: T,
    patternEvidence: Kt(W, F, x.stem, C.status),
    patternOverview: F,
    usefulBaseline: R,
    climate: N,
    climateDecision: D,
    usefulStrategy: Qt(W, C, F, x.stem, D),
    monthCommander: x
  };
}
const fn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buildPillarFact: ye,
  buildPillarFacts: Ot,
  calculateBaziPillars: Xi
}, Symbol.toStringTag, { value: "Module" }));
export {
  hn as A,
  fn as B,
  cn as a,
  Ot as b,
  ti as c,
  bn as d,
  ye as e,
  Yi as f,
  ri as g,
  di as h,
  ui as i,
  yi as j,
  fi as k,
  ai as l,
  Si as m,
  Ci as n,
  Ii as o,
  yn as p,
  si as q,
  vi as r,
  ln as s,
  Xe as t,
  Xi as u,
  un as v,
  rn as w,
  an as x,
  mn as y,
  dn as z
};
