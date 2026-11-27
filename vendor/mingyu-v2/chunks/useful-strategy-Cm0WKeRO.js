import { A as de, K as ge, U as $e, T as me } from "./calendar-B2sdi6Qs.js";
import { s as Q, m as pe, n as K, k as ue } from "./situation-digest-B3lJx-Uw.js";
const I = ["year", "month", "day", "hour"], ye = ["木", "火", "土", "金", "水"], ne = de, se = ge;
function _(e, a) {
  if (e === a) return "助身";
  if (ne[e] === a) return "生身";
  if (ne[a] === e) return "泄身";
  if (se[a] === e) return "耗身";
  if (se[e] === a) return "克身";
  throw new Error(`无效五行关系：${e}/${a}`);
}
const W = (e) => e === "助身" || e === "生身", oe = (e, a) => e > a ? "扶身" : e < a ? "制身" : "相持";
function he(e, a) {
  return I.filter((d) => d !== a && ue(e[a].zhi, e[d].zhi)).map((d) => ({ position: d, branch: e[d].zhi }));
}
const ie = { 旺: 4, 相: 3, 休: 2, 囚: 1, 死: 0 };
function fe(e, a) {
  const d = e.month.branchElement;
  return I.flatMap((G) => {
    const S = e[G], g = he(e, G);
    return S.hiddenStems.flatMap(({ stem: n }, l) => {
      var p;
      if (Q(n) !== a) return [];
      const h = g.length === 0, E = l === 0 && S.branchElement === a, m = "辰戌".includes(S.zhi) ? "戊" : "丑未".includes(S.zhi) ? "己" : void 0, z = !h && a === "土" && E && n === m && g.every((t) => e[t.position].branchElement === "土"), f = !h && E && ["旺", "相"].includes(K(d, a)) && g.every((t) => {
        const u = e[t.position].branchElement;
        return u !== a && ["囚", "死"].includes(K(d, u));
      });
      let c;
      if (h) c = "未受冲";
      else if (z) c = "库土本气同类冲动";
      else if (f) c = "得令本气受失令异类冲";
      else {
        const t = (p = ie[K(d, a)]) != null ? p : 2, u = Math.max(...g.map((r) => {
          var y;
          return (y = ie[K(d, e[r.position].branchElement)]) != null ? y : 2;
        }));
        c = t > u ? "受冲减力（旺冲衰，余气犹存）" : t < u ? "受冲减力（衰逢旺冲，根气大损）" : "受冲减力（势均互损）";
      }
      return [{
        position: G,
        branch: S.zhi,
        stem: n,
        hiddenIndex: l,
        hiddenRole: ["本气", "中气", "余气"][l],
        source: E ? "branch-main-qi" : "hidden-qi",
        stable: h,
        actionable: h || z || f,
        clashStatus: c,
        clashSources: g
      }];
    });
  });
}
const Ee = { 辰: "癸", 戌: "丁", 丑: "辛", 未: "乙" }, Se = { 辰: "乙", 戌: "辛", 丑: "癸", 未: "丁" }, ae = /* @__PURE__ */ new Set(["长生", "临官", "帝旺"]);
function Z(e, a) {
  return fe(e, a).map((d) => {
    const G = $e(d.stem, d.branch), S = d.hiddenIndex === 0 ? "本气" : Ee[d.branch] === d.stem ? "正库" : Se[d.branch] === d.stem ? "余气" : ae.has(G) ? "生禄" : "弱藏";
    return { ...d, stage: G, kind: S, strongStage: ae.has(G) };
  });
}
function Re(e, a) {
  const d = e.day.stemElement, G = e.month.branchElement, S = Object.fromEntries(ye.map((b) => [b, fe(e, b)])), g = S[d], n = [], l = [];
  for (const b of I) {
    const x = e[b], q = he(e, b).length === 0, R = (A, O, L, ee, be) => {
      const te = _(O, d);
      (W(te) ? n : l).push({ position: b, value: A, element: O, effect: te, source: L, stable: ee, actionable: be });
    };
    if (b !== "day") {
      const A = S[x.stemElement];
      R(x.gan, x.stemElement, "visible-stem", A.some((O) => O.stable), A.some((O) => O.actionable));
    }
    const B = _(x.branchElement, d);
    if (B !== "助身") {
      const A = S[x.branchElement];
      R(x.zhi, x.branchElement, "branch-main-qi", q, A.some((O) => O.position === b && O.hiddenIndex === 0 && O.actionable));
    }
    x.hiddenStems.forEach(({ stem: A }, O) => {
      const L = Q(A);
      _(L, d) === "助身" || O === 0 && L === x.branchElement && B !== "助身" || R(`${x.zhi}(${A})`, L, "hidden-qi", q, q);
    });
  }
  const h = pe.flatMap((b) => {
    if (![...b.members].every((R) => I.some((B) => e[B].zhi === R))) return [];
    const x = K(G, b.element), q = I.filter((R) => !b.members.includes(e[R].zhi) && [...b.members].some((B) => ue(B, e[R].zhi))).map((R) => ({ position: R, branch: e[R].zhi }));
    return [{ ...b, monthState: x, externalClashes: q, established: ["旺", "相"].includes(x) && q.length === 0, effect: _(b.element, d) }];
  }), E = K(G, d), m = _(Q(a), d), z = ["旺", "相"].includes(E) ? "扶身" : ["囚", "死"].includes(E) ? "制身" : "相持", f = W(m) ? "扶身" : "制身", c = z === "相持" ? f : z === f ? z : "相持", p = g.length > 0, t = g.some((b) => b.source === "branch-main-qi" && b.stable), u = t ? "扶身" : p ? "相持" : "制身", r = g.filter((b) => b.actionable), y = n.filter((b) => b.actionable), $ = l.filter((b) => b.actionable), v = h.filter((b) => b.established), o = v.filter((b) => W(b.effect)).length, M = v.length - o, C = (b) => b.source !== "hidden-qi", s = r.filter(C).length + y.filter(C).length, i = $.filter(C).length, w = oe(o + s, M + i), T = w !== "相持" ? w : oe(r.length + y.length - s, $.length - i), P = [c, u, T], k = P.filter((b) => b === "扶身").length, j = P.filter((b) => b === "制身").length;
  let F = "中和";
  return c === "扶身" && t && T === "扶身" && i === 0 && !l.some((b) => b.source === "visible-stem") && !M ? F = "极强" : !p && c !== "扶身" && s === 0 && !n.some((b) => b.source === "visible-stem") && !o ? F = "极弱" : !p && c !== "扶身" ? F = "身弱" : k >= 2 && j === 0 && (t || y.length >= 2) ? F = "身强" : k > j ? F = "偏强" : j >= 2 && k === 0 ? F = "身弱" : j > k && (F = "偏弱"), {
    status: F,
    dayMaster: e.day.gan,
    element: d,
    month: { branch: e.month.zhi, season: E, commanderStem: a, commanderEffect: m },
    tendencies: { month: c, root: u, structure: T },
    hasRoot: p,
    strongRoot: t,
    roots: g,
    support: n,
    constraint: l,
    formations: h,
    limitation: "此为所列条件下的旺衰模型；受冲按旺衰对比判为减力或激旺，成势支局仍须结合合化、格局与用神层综合裁定。"
  };
}
const X = ["year", "month", "day", "hour"], N = ["正印", "偏印"], U = ["正财", "偏财"], V = ["比肩", "劫财"], Y = ["食神", "伤官"], ce = ["正官", "七杀"];
function ve(e, a, d, G, S) {
  if (d !== "普通月令取格候选") return [];
  const g = a.replace(/^杂气/, "").replace(/^偏官/, "七杀"), n = () => {
    const f = Z(e, e.day.stemElement), c = f.some((p) => p.actionable && p.kind !== "弱藏");
    return {
      position: "day",
      stem: e.day.gan,
      tenGod: "日主",
      rooted: f.length > 0,
      actionable: c,
      monthControlled: !1,
      effective: c && !S.some((p) => p.blocked && p.participants.some((t) => t.position === "day"))
    };
  }, l = (f) => G.some((c) => f.includes(c.tenGod)), h = (f) => {
    const c = [...G.filter((r) => f.includes(r.tenGod)), ...f.includes("日主") ? [n()] : []], p = c.length > 0 || X.some((r) => e[r].hiddenStems.some((y) => f.includes(y.tenGod))), t = c.filter((r) => r.actionable), u = c.some((r) => r.rooted && !r.actionable && r.monthControlled);
    return { items: c, exists: p, rooted: t, uncertain: u, failed: c.length > 0 && t.length === 0 && !u, available: t.filter((r) => r.effective) };
  }, E = ({ position: f, stem: c, tenGod: p }) => ({ position: f, stem: c, tenGod: p }), m = (f, c, p, t) => {
    const u = h(p), r = h(t), y = (v, o, M = []) => ({ key: f, label: c, status: v, reason: o, pairs: M });
    if (!u.exists || !r.exists) return y("不满足", `缺少${u.exists ? "作用对象" : "来源"}`);
    if ((!u.items.length || !r.items.length) && !u.failed && !r.failed) return y("暗藏待透", "存在仅藏不透的作用端");
    if (!u.rooted.length || !r.rooted.length) return y(u.failed || r.failed ? "不满足" : "根浅受制", "作用端缺少可用根气或受月令本气克制减力");
    if (!u.available.length || !r.available.length) return y("不满足", "作用端被合绊阻断");
    const $ = u.available.flatMap((v) => r.available.filter((o) => Math.abs(X.indexOf(v.position) - X.indexOf(o.position)) === 1).map((o) => ({ source: E(v), target: E(o) })));
    return $.length ? y("满足", "两端透干、有可用根气、紧贴且未被合绊阻断", $) : y("遥隔力缓", "两端可用但未见紧贴柱位");
  }, z = (f, c, p, t) => {
    const u = p.pairs.flatMap((v) => t.pairs.filter((o) => v.target.position === o.source.position && v.target.stem === o.source.stem).map((o) => ({ source: v.source, via: v.target, target: o.target }))), y = ["根浅受制", "暗藏待透", "遥隔力缓"].find((v) => p.status === v || t.status === v), $ = p.status === "不满足" || t.status === "不满足" ? "不满足" : y != null ? y : u.length ? "满足" : "不满足";
    return { key: f, label: c, status: $, reason: `${p.label}：${p.status}；${t.label}：${t.status}${$ === "不满足" && p.status === "满足" && t.status === "满足" ? "；两段未由同一柱位的中间干承接" : ""}`, pairs: $ === "满足" ? u : [] };
  };
  if (g.includes("正官")) return [
    ...l(["伤官"]) ? [m("印制伤官", "印星制伤官护官", N, ["伤官"])] : [],
    ...l(["七杀"]) ? [m("食神制七杀", "食神制七杀取清", ["食神"], ["七杀"])] : []
  ];
  if (g.includes("正财") || g.includes("偏财")) {
    if (!l(V)) return [];
    const f = m("比劫生食伤", "比劫泄秀生食伤", V, Y), c = m("食伤生财", "食伤泄比生财", Y, [g.includes("偏财") ? "偏财" : "正财"]);
    return [f, c, z("比劫泄秀生财", "比劫→食伤→财", f, c), m("官杀护财", "官杀制比护财", ce, V)];
  }
  if (g.includes("正印") || g.includes("偏印")) return l(U) ? [m("比劫护印", "比劫制财存印", V, U)] : [];
  if (g.includes("食神")) return [
    ...l(["偏印"]) ? [m("财制偏印", "财星制枭护食", U, ["偏印"])] : [],
    ...l(U) ? [m("食神生财", "食神泄秀生财", ["食神"], U)] : []
  ];
  if (g.includes("七杀")) {
    const f = m("七杀生印", "七杀生印", ["七杀"], N), c = m("印生身", "印星生身", N, ["日主"]);
    return [m("食神制杀", "食神制七杀", ["食神"], ["七杀"]), f, c, z("印化杀", "七杀→印→身", f, c)];
  }
  return g.includes("伤官") ? [
    ...l(["正官"]) ? [m("印配伤官", "印星配伤官制伤", N, ["伤官"])] : [],
    ...l(U) ? [m("伤官生财", "伤官泄秀生财", ["伤官"], U)] : []
  ] : ["建禄", "月刃", "劫财", "比肩"].some((f) => g.includes(f)) ? [
    m("官杀制比劫", "官杀制身", ce, ["日主"]),
    m("食伤泄秀", "日主生食伤泄秀", ["日主"], Y),
    m("财星承禄劫", "日主克财承载", ["日主"], U)
  ] : [];
}
const re = ["year", "month", "day", "hour"], Ge = { 甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳", 己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子" }, ke = { 甲: "卯", 丙: "午", 戊: "午", 庚: "酉", 壬: "子" };
function Me(e, a, d, G, S, g, n) {
  if (d !== "普通月令取格候选") return null;
  const l = a.replace(/^杂气/, "").replace(/^偏官/, "七杀"), h = ["正官", "七杀", "正财", "偏财", "正印", "偏印", "食神", "伤官", "比肩", "劫财"].find((s) => l.includes(s)), E = l.includes("建禄"), m = l.includes("月刃");
  if (!h && !E && !m) return null;
  const z = me(e.day.gan, G), f = E ? e.month.zhi === Ge[e.day.gan] : m ? e.month.zhi === ke[e.day.gan] : e.month.hiddenStems.some((s) => s.tenGod === h) || z === h, c = (s) => S.filter((i) => s.includes(i.tenGod)), p = (s) => {
    const i = c(s), w = i.filter((k) => k.effective), T = i.some((k) => !k.actionable);
    return { status: i.length ? w.length ? T ? "透而减力" : "满足" : T ? "透而减力" : "不满足" : "不满足", effective: w.length > 0, uncertain: T, stems: w.map(({ position: k, stem: j, tenGod: F }) => ({ position: k, stem: j, tenGod: F })) };
  }, t = (s) => c([s]).length > 0 || re.some((i) => e[i].hiddenStems.some((w) => w.tenGod === s)), u = h ? c([h]) : [];
  let r = E || m ? f ? "满足" : "不满足" : !h || !t(h) ? "不满足" : u.length ? u.some((s) => s.rooted) ? u.some((s) => s.effective) ? "满足" : p([h]).status : "不满足" : "暗藏待透";
  if (h === "比肩" || h === "劫财") {
    const s = Z(e, e.day.stemElement), i = s.filter((k) => k.actionable && k.kind !== "弱藏"), w = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" }, P = re.flatMap((k) => e[k].hiddenStems.filter((j) => j.tenGod === h).map((j) => ({ position: k, stem: j.stem }))).some((k) => i.length > 0 && (k.position !== "month" || k.stem === e.month.hiddenStems[0].stem || w[e.month.branchElement] !== e.day.stemElement || i.some((j) => j.kind === "本气")));
    r = !t(h) || !s.length ? "不满足" : (u.length ? u.some((k) => k.actionable) : P) ? "满足" : "暗藏待透";
  }
  const y = (s) => g.find((i) => i.key === s), v = (l.includes("正官") ? [
    { label: "伤官见官", gods: ["伤官"], repairs: ["印制伤官"] },
    { label: "官杀混杂", gods: ["七杀"], repairs: ["食神制七杀"] }
  ] : l.includes("正财") || l.includes("偏财") ? [{ label: "比劫夺财", gods: ["比肩", "劫财"], repairs: ["比劫泄秀生财", "官杀护财"] }] : l.includes("正印") || l.includes("偏印") ? [{ label: "财星破印", gods: ["正财", "偏财"], repairs: ["比劫护印"] }] : l.includes("食神") ? [{ label: "枭神夺食", gods: ["偏印"], repairs: ["财制偏印"] }] : l.includes("伤官") ? [{ label: "伤官见官", gods: ["正官"], repairs: ["印配伤官"] }] : []).map(({ label: s, gods: i, repairs: w }) => {
    const T = p(i), P = w.map(y).filter((j) => j !== void 0), k = P.some((j) => j.status === "满足") ? "满足" : P.some((j) => j.status !== "满足" && j.status !== "不满足") ? "暗藏或遥隔待引" : "不满足";
    return { label: s, ...T, repairStatus: k, repairPaths: P.map((j) => j.key) };
  });
  let o, M;
  if (!f)
    o = "平常", M = "月令及司权未满足当前格局条件";
  else if (E || m || h === "比肩" || h === "劫财") {
    const s = (m ? ["官杀制比劫"] : ["官杀制比劫", "食伤泄秀", "财星承禄劫"]).map(y).filter((i) => i !== void 0);
    o = s.some((i) => i.status === "满足") ? "成格" : s.some((i) => i.status !== "满足" && i.status !== "不满足") ? "偏成待运引透" : "破格", M = m ? "按官杀驾刃路径核对" : "按官杀制身、食伤泄秀或财星承载路径核对";
  } else if (r !== "满足")
    o = r === "暗藏待透" ? "格神暗藏待透" : "破格", M = `格神条件${r}`;
  else if (h === "七杀") {
    const s = ["食神制杀", "印化杀"].map(y).filter((i) => i !== void 0);
    o = s.some((i) => i.status === "满足") ? "成格" : s.some((i) => i.status !== "满足" && i.status !== "不满足") ? "偏成待运引透" : "破格", M = "按食神制杀或七杀生印、印星生身的连续路径核对";
  } else {
    const s = v.filter((i) => i.effective);
    s.some((i) => i.repairStatus === "不满足") ? (o = "破格", M = "存在有效破格项且未见有效救应") : v.some((i) => i.uncertain) ? (o = "轻度破格偏破", M = "破格项透出但根气受冲或受月令克制减力，按轻度破格偏破论（岁运扶助易转实破）") : s.length ? s.some((i) => i.repairStatus === "暗藏或遥隔待引") ? (o = "破格有救意", M = "有效破格项存在潜在救应但仅藏不透或隔位未紧贴，按破格有救意（岁运引出救应可复成）论") : (o = "破而复成", M = "各有效破格项均有列出的有效救应路径") : (o = "成格", M = "格神可用且未见有效明透破格项");
  }
  const C = h === "正财" || h === "偏财" ? ["极强", "身强", "偏强", "中和"].includes(n != null ? n : "") ? "满足" : "不满足" : null;
  return C && C !== "满足" && (o === "成格" || o === "破而复成") && (M = `有限格神结构为${o}，须岁运比印扶身承财；${M}`, o = "格成待扶承财"), {
    status: o,
    reason: M,
    monthGate: f ? "满足" : "不满足",
    target: h != null ? h : E ? "建禄" : "月刃",
    targetCondition: r,
    breakers: v,
    wealthBearing: C,
    limitation: "仅为当前列出条件下的普通格局模型，不代表其他流派或最终用神；旧规则对照不等于独立文献核验。"
  };
}
const H = ["year", "month", "day", "hour"], J = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, je = { 甲: "己", 己: "甲", 乙: "庚", 庚: "乙", 丙: "辛", 辛: "丙", 丁: "壬", 壬: "丁", 戊: "癸", 癸: "戊" }, le = { 甲: "庚", 庚: "甲", 乙: "辛", 辛: "乙", 丙: "壬", 壬: "丙", 丁: "癸", 癸: "丁" }, ze = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
function Te(e, a, d, G) {
  const S = H.flatMap((t, u) => H.slice(u + 1).flatMap((r) => {
    const y = e[t].gan, $ = e[r].gan;
    if (je[y] !== $) return [];
    const v = H.filter((o) => o !== t && o !== r && (e[o].gan === le[y] || e[o].gan === le[$])).map((o) => ({ position: o, stem: e[o].gan }));
    return [{
      participants: [{ position: t, stem: y }, { position: r, stem: $ }],
      adjacent: Math.abs(H.indexOf(t) - H.indexOf(r)) === 1,
      clashSources: v,
      blocked: v.length === 0
    }];
  })), g = /* @__PURE__ */ new Map(), n = (t) => (g.has(t) || g.set(t, Z(e, t)), g.get(t)), l = H.filter((t) => t !== "day").map((t) => {
    const u = e[t], r = n(u.stemElement), y = r.filter((s) => s.actionable && s.kind !== "弱藏"), $ = e.month.hiddenStems[0].stem, v = e.month.branchElement, o = t === "month" && $ !== u.gan && ze[v] === u.stemElement, M = y.length > 0 && (!o || y.some((s) => s.kind === "本气")), C = S.filter((s) => s.participants.some((i) => i.position === t) && s.blocked);
    return {
      position: t,
      stem: u.gan,
      tenGod: u.tenGod,
      element: u.stemElement,
      rooted: r.length > 0,
      rootType: r.some((s) => s.stem === u.gan) ? "本根" : r.length ? "同类根" : "无根",
      roots: structuredClone(r),
      monthControlled: o,
      ...o ? { controller: $ } : {},
      actionable: M,
      harmony: C,
      effective: M && C.length === 0
    };
  }), h = a.pattern.replace(/^杂气/, "").replace(/^偏官/, "七杀"), E = ["正官", "七杀", "正财", "偏财", "正印", "偏印", "食神", "伤官"].find((t) => h.includes(t)), m = e.month.hiddenStems.filter((t) => t.tenGod === E), z = me(e.day.gan, d), f = a.source === "普通月令取格候选" && E ? {
    target: E,
    status: m.length || z === E ? "满足" : "不满足",
    monthHiddenStems: m.map((t) => t.stem),
    commanderStem: d,
    commanderGod: z,
    commanderMatches: z === E
  } : null, c = ve(e, a.pattern, a.source, l, S), p = Me(e, a.pattern, a.source, d, l, c, G);
  return {
    visible: l,
    harmonies: S,
    monthGate: f,
    paths: c,
    decision: p,
    limitation: "以上按月令取格、透干根气与制化路径直接裁定，终局喜忌并见用神层。"
  };
}
function Fe(e) {
  const a = e.visible.map((n) => `${J[n.position]}${n.stem}${n.tenGod}（${n.rootType}${n.monthControlled ? `，受月支本气${n.controller}克` : ""}${n.harmony.length ? "，存在合绊" : ""}，${n.effective ? "可用" : n.harmony.length ? "合绊受阻" : n.monthControlled ? "受月令克制减力" : "无可用强根"}）`), d = e.monthGate ? `${e.monthGate.target}月令条件${e.monthGate.status}；月支藏干${e.monthGate.monthHiddenStems.join("、") || "无"}；司权${e.monthGate.commanderStem}${e.monthGate.commanderGod}${e.monthGate.commanderMatches ? "符合" : "不符"}。` : e.decision ? `${e.decision.target}月令条件${e.decision.monthGate}。` : "当前格局不适用普通格神月令门槛。", G = (n) => {
    if (n.pairs.length)
      return `${n.label}：${n.status}（${n.pairs.map(({ source: l, via: h, target: E }) => `${J[l.position]}${l.stem}→${h ? `${J[h.position]}${h.stem}→` : ""}${J[E.position]}${E.stem}`).join("、")}）`;
    if (n.status === "暗藏待透" || n.status === "遥隔力缓" || n.status === "根浅受制") {
      const l = n.reason.includes("：") ? `（${n.reason}）` : "";
      return `${n.label}：${n.status}${l}`;
    }
    return `${n.label}：${n.status}（${n.reason}）`;
  }, S = e.paths.map(G), g = e.decision ? `普通格局条件模型：${e.decision.status}（${e.decision.reason}）；格神条件${e.decision.targetCondition}${e.decision.wealthBearing ? `；身承财条件${e.decision.wealthBearing === "满足" ? "满足" : "偏弱待扶"}` : ""}。${e.decision.breakers.map((n) => `${n.label}：${n.status}，救应${n.repairStatus}`).join("；")}
` : "";
  return `${d}
透干：${a.join("；")}
${S.length ? `制化路径：${S.join("；")}
` : ""}${g}${e.limitation}`;
}
const Ce = ["year", "month", "day", "hour"], D = de, xe = [
  { elements: ["水", "火"], bridge: "木" },
  { elements: ["木", "金"], bridge: "水" },
  { elements: ["木", "土"], bridge: "火" },
  { elements: ["土", "水"], bridge: "金" },
  { elements: ["金", "火"], bridge: "土" }
];
function Pe(e, a, d, G, S) {
  var y;
  const g = e.day.stemElement, n = d.source !== "普通月令取格候选", l = ["极强", "身强", "偏强"].includes(a.status), h = ["极弱", "身弱", "偏弱"].includes(a.status), E = Q(G);
  let m = [...S.favorable];
  const z = !n && m.includes(E);
  z && (m = [E, ...m.filter(($) => $ !== E)]);
  const f = !n && l && g === "土" && "辰戌丑未".includes(e.month.zhi) ? D[g] : null, c = f !== null && m.includes(f);
  c && (m = [f, ...m.filter(($) => $ !== f)]);
  const p = Object.keys(D).find(($) => D[$] === g), t = n ? { status: "不适用", reason: "特殊格以顺从旺势为主线，不套用常规扶抑病药" } : !l && !h ? { status: "候选", direction: "中和流通", element: (y = m[0]) != null ? y : D[g], reason: "中和命局以疏通流通、调候寒暖及护持格局清纯为先，岁运偏枯再转扶抑" } : {
    status: "候选",
    direction: l ? "身强泄化" : "身弱生扶",
    element: l ? D[g] : p,
    reason: l ? "核对食伤是否有根承泄、是否影响官杀与格局" : "核对印星根气及受财克制，并与比劫扶身比较"
  }, u = Ce.flatMap(($) => [
    { position: $, type: "天干", value: e[$].gan, element: e[$].stemElement },
    { position: $, type: "地支本气", value: e[$].zhi, element: e[$].branchElement }
  ]), r = xe.flatMap(($) => {
    const [v, o] = $.elements, M = m.includes(v) && S.unfavorable.includes(o) || m.includes(o) && S.unfavorable.includes(v), C = u.filter((i) => i.element === v), s = u.filter((i) => i.element === o);
    return !M || !C.length || !s.length ? [] : [{
      elements: [...$.elements],
      bridge: $.bridge,
      sources: [...C, ...s],
      conditions: `核对${v}与${o}的月令、根气和位置是否形成实际相克，再核${$.bridge}能否承接及是否符合全局取用`
    }];
  });
  return {
    commander: { stem: G, element: E, applied: z },
    therapeutic: { candidate: f, applied: c },
    favorable: m,
    unfavorable: [...S.unfavorable],
    conditionalFavorableStems: [...S.conditionalFavorableStems],
    conditionalUnfavorableStems: [...S.conditionalUnfavorableStems],
    disease: t,
    bridges: r,
    limitation: "病药与通关仅为所列模型的候选，五行出现不等于力量或实际作用；格局成败、病药作用及岁运尚未综合，不是最终用神。"
  };
}
function Ae(e) {
  const a = e.disease.status === "候选" ? `${e.disease.direction}，候选${e.disease.element}（${e.disease.reason}）` : `不适用（${e.disease.reason}）`, d = e.bridges.length ? `${e.bridges.map((G) => `${G.elements.join("、")}候选${G.bridge}`).join("；")}（须核对相克两端月令、根气与位置是否实际相战，再核通关神能否承接）` : "未见";
  return `司权${e.commander.stem}${e.commander.element}${e.commander.applied ? "参与排序" : "未调整排序"}；土月疏泄${e.therapeutic.candidate ? `${e.therapeutic.candidate}（${e.therapeutic.applied ? "参与排序" : "未在当前有利方向中"}）` : "未命中"}。
条件层方向：有利${e.favorable.join("、") || "随运平衡"}，不利${e.unfavorable.join("、") || "随运避偏"}；条件有利干${e.conditionalFavorableStems.join("、") || "无"}，条件不利干${e.conditionalUnfavorableStems.join("、") || "无"}。
病药：${a}。
通关候选：${d}。${e.limitation}`;
}
function Ue(e) {
  return `条件层有利${e.favorable.join("、") || "随运平衡"}、不利${e.unfavorable.join("、") || "随运避偏"}；病药${e.disease.status === "候选" ? `候选${e.disease.element}` : "不适用"}；通关${e.bridges.map((a) => `${a.elements.join("、")}候选${a.bridge}`).join("、") || "未见候选"}`;
}
export {
  Ae as a,
  Re as b,
  Z as c,
  Te as d,
  Pe as e,
  Fe as f,
  Ue as s
};
