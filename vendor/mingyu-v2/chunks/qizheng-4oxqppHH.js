import { s as Ve } from "./json-value-BssMKh1L.js";
import { e as He } from "./defaults-Cl9WzkM4.js";
import { r as Ke, c as We } from "./birth-time-B877_aEw.js";
import { b as Xe, e as me, E as fe, n as en, r as $e, s as pe, N as Ee, w as nn } from "./calendar-B2sdi6Qs.js";
import { t as tn, i as on } from "./fortune-scope-Dc5KvWtc.js";
import { c as ze, g as ee, r as sn, f as an, a as Be, b as rn, d as cn, e as ln } from "./civil-time-2-bieQ7Z.js";
import { A as x } from "./engine-tztGd8Py.js";
import { estimateDeltaTSeconds as mn } from "./delta-t-BqCiCUI1.js";
import { n as F, s as ye, J as Ne, t as un, U as gn } from "./ephemeris-CPhXZSdD.js";
import { solarIllumination as hn } from "./solar-illumination-CTXr6xoe.js";
import { c as dn } from "./moon-geometry-CPK2E2fn.js";
import { f as fn } from "./prompt-selection-BmH-jNex.js";
import { f as $n, n as pn } from "./school-algorithms-DDyF6Sar.js";
import { b as yn, f as Sn } from "./situation-digest-B3lJx-Uw.js";
import { s as Mn } from "./ziwei-DHrjizXe.js";
const bn = [
  ["角", "角宿一", "* alf Vir", 201.298247361563, -11.161319485112, -42.35, -30.67],
  ["亢", "亢宿一", "* kap Vir", 213.223936885957, -10.273703461482, 6.674, 138.987],
  ["氐", "氐宿一", "* alf Lib", 222.71963789158, -16.041776519834, -105.68, -68.4],
  ["房", "房宿一", "* pi Sco", 239.712971824167, -26.114107945, -11.42, -26.83],
  ["心", "心宿一", "* sig Sco", 245.297148805833, -25.592792076667, -10.6, -16.28],
  ["尾", "尾宿一", "* mu.01 Sco", 252.96761814529, -38.047399464, -10.451, -18.315],
  ["箕", "箕宿一", "* gam Sgr", 271.452033745, -30.424089849444, -48.839, -204.86],
  ["斗", "斗宿一", "* phi Sgr", 281.414123094121, -26.990782645111, 49.919, -0.09],
  ["牛", "牛宿一", "* bet Cap", 305.25277749238, -14.78140760208, 44.133, 0.36],
  ["女", "女宿一", "* eps Aqr", 311.918956553417, -9.495776926901, 33.923, -34.936],
  ["虚", "虚宿一", "* bet Aqr", 322.889716983479, -5.571174828064, 19.214, -8.163],
  ["危", "危宿一", "* alf Aqr", 331.445981440948, -0.319850955424, 18.59, -10.45],
  ["室", "室宿一", "* alf Peg", 346.190222691426, 15.205267147928, 60.4, -41.3],
  ["壁", "壁宿一", "* gam Peg", 3.308968120905, 15.183598429594, 0.492, -10.73],
  ["奎", "奎宿一", "* eta And", 14.301667830111, 23.417650023124, -43.008, -45.254],
  ["娄", "娄宿一", "* bet Ari", 28.660045788845, 20.808031471916, 98.74, -110.41],
  ["胃", "胃宿一", "* 35 Ari", 40.8629761644, 27.70714940929, 8.502, -11.433],
  ["昴", "昴宿一", "* 17 Tau", 56.218904540788, 24.11333785002, 20.542, -46.081],
  ["毕", "毕宿一", "* eps Tau", 67.154167729665, 19.180434205814, 107.526, -36.2],
  ["觜", "觜宿一", "* lam Ori", 83.784490021032, 9.934155874167, -0.34, -2.94],
  ["参", "参宿一", "* zet Ori", 85.189694427931, -1.942573585972, 3.19, 2.03],
  ["井", "井宿一", "* mu. Gem", 95.740111926196, 22.513582745904, 56.39, -110.03],
  ["鬼", "鬼宿一", "* tet Cnc", 127.89887483425, 18.09441817296, -59.639, -56.615],
  ["柳", "柳宿一", "* del Hya", 129.41403113663, 5.70378776223, -68.867, -7.551],
  ["星", "星宿一", "* alf Hya", 141.896844595859, -8.658599531746, -15.23, 34.37],
  ["张", "张宿一", "* ups01 Hya", 147.869479078842, -14.846628713347, 31.037, -26.862],
  ["翼", "翼宿一", "* alf Crt", 164.943604815762, -18.298786220616, -462.303, 128.614],
  ["轸", "轸宿一", "* gam Crv", 183.951545037377, -17.541930457603, -158.61, 21.86]
].map(
  ([e, n, t, o, s, r, i]) => ({
    mansion: e,
    chineseName: n,
    simbadId: t,
    raJ2000Degrees: o,
    decJ2000Degrees: s,
    pmRaMasPerYear: r,
    pmDecMasPerYear: i
  })
), Q = (e) => (e % 360 + 360) % 360;
function wn(e) {
  if (!(e instanceof Date) || !Number.isFinite(e.getTime())) throw new Error("距星边界日期无效。");
  const n = e.getUTCFullYear(), t = Date.UTC(n, 0, 1), o = Date.UTC(n + 1, 0, 1), s = n + (e.getTime() - t) / (o - t), r = s - 2e3, i = (e.getTime() - Date.UTC(2e3, 0, 1, 12)) / 864e5 + mn(s) / 86400, c = x.AstroTime.FromTerrestrialTime(i), f = x.Rotation_EQJ_ECT(c), d = bn.map((g) => {
    const m = (g.decJ2000Degrees + g.pmDecMasPerYear * r / 36e5) * Math.PI / 180, $ = (g.raJ2000Degrees + g.pmRaMasPerYear * r / (36e5 * Math.cos(g.decJ2000Degrees * Math.PI / 180))) * Math.PI / 180, N = new x.Vector(Math.cos(m) * Math.cos($), Math.cos(m) * Math.sin($), Math.sin(m), c), p = x.RotateVector(f, N);
    return { ...g, longitude: Q(Math.atan2(p.y, p.x) * 180 / Math.PI), widthDegrees: 0 };
  }).sort((g, m) => g.longitude - m.longitude);
  return d.map((g, m) => ({ ...g, widthDegrees: Q(d[(m + 1) % 28].longitude - g.longitude) }));
}
function Ue(e, n) {
  var i;
  if (!Number.isFinite(e) || n.length !== 28) throw new Error("宿度需要有效黄经及完整二十八宿边界。");
  const t = [...n].sort((c, f) => c.longitude - f.longitude), o = Q(e);
  if (new Set(t.map((c) => c.mansion)).size !== 28 || t.some((c, f) => !Number.isFinite(c.longitude) || !Number.isFinite(c.widthDegrees) || c.widthDegrees <= 0 || Math.abs(Q(t[(f + 1) % 28].longitude - c.longitude) - c.widthDegrees) > 1e-7)) throw new Error("距星边界缺失或不连续。");
  const s = t.find((c) => Math.min(Q(o - c.longitude), Q(c.longitude - o)) <= 1e-9), r = (i = s != null ? s : [...t].reverse().find((c) => c.longitude < o)) != null ? i : t[27];
  return { xiu: r.mansion, xiuDegree: s ? 0 : Q(o - r.longitude) };
}
const { MakeTime: je, Rotation_EQJ_ECT: Dn, GeoMoon: K, RotateState: vn, StateVector: Tn } = x, ke = 36525, An = 5.1453964, L = [
  -13.12045233711,
  -0.00113821591258,
  -9646018347184e-18,
  31.468347198839,
  0.0476835758578,
  -3421689790404e-16,
  -6.84707090541,
  -0.005834100476561,
  -2905334122698e-16,
  -5.663161722088,
  0.005722859298199,
  -8466472828815e-17
];
function X(e) {
  return (e % 1296e3 + 1296e3) % 1296e3;
}
function Pe(e) {
  const n = (e - Ne) / ke, t = n * n, o = n % 1, s = X(
    1739232e3 * o + 295263.0983 * n - 0.207941990176 * n + 335779.55755
  ), r = X(
    1731456e3 * o + 110837283264e-5 * n - 0.6784914260953 * n + 785939.95571
  ), i = s + ((L[2] * n + L[1]) * n + L[0]) * t, c = r + ((L[11] * n + L[10]) * n + L[9]) * t;
  return F(((c - i) / 3600 + 360) % 360);
}
function In(e) {
  const n = (e - Ne) / ke, t = n * n, o = n % 1, s = X(
    17172e5 * o + 715923.4728 * n - 0.2035946368532 * n + 485868.28096
  ), r = X(
    1731456e3 * o + 110837283264e-5 * n - 0.6784914260953 * n + 785939.95571
  ), i = s + ((L[5] * n + L[4]) * n + L[3]) * t, c = r + ((L[11] * n + L[10]) * n + L[9]) * t;
  return F((X(c - i + 648e3) / 3600 + 360) % 360);
}
function Ce(e) {
  const n = je(new Date(e)), t = Dn(n), o = K(n), s = 1 / 24, r = K(n.AddDays(-s)), i = K(n.AddDays(s)), c = K(n.AddDays(-2 * s)), f = K(n.AddDays(2 * s)), d = (N) => (8 * (i[N] - r[N]) - (f[N] - c[N])) / (12 * s), g = vn(
    t,
    new Tn(
      o.x,
      o.y,
      o.z,
      d("x"),
      d("y"),
      d("z"),
      n
    )
  ), m = g.y * g.vz - g.z * g.vy, $ = g.z * g.vx - g.x * g.vz;
  return F(Math.atan2(m, -$) * (180 / Math.PI));
}
function re(e) {
  const n = e / 864e5 + gn, t = Pe(n), s = (In(n) - t) * Math.PI / 180;
  return F(
    t + Math.atan2(Math.cos(An * Math.PI / 180) * Math.sin(s), Math.cos(s)) * (180 / Math.PI)
  );
}
const Le = [
  ["太阳", x.Body.Sun, "日"],
  ["太阴", x.Body.Moon, "月"],
  ["辰星(水)", x.Body.Mercury, "水"],
  ["太白(金)", x.Body.Venus, "金"],
  ["荧惑(火)", x.Body.Mars, "火"],
  ["岁星(木)", x.Body.Jupiter, "木"],
  ["镇星(土)", x.Body.Saturn, "土"]
];
function ie(e, n) {
  const t = x.MakeTime(new Date(n));
  return e === x.Body.Moon ? x.EclipticGeoMoon(t).lon : x.Ecliptic(x.GeoVector(e, t, !0)).elon;
}
function Fe(e, n) {
  if (!Number.isFinite(e)) throw new Error("星位计算时刻无效。");
  const t = new Set(n), o = [];
  for (const [s, r] of Le) t.has(s) && o.push({ name: s, longitude: F(ie(r, e)) });
  if (t.has("罗睺(火余)") || t.has("计都(土余)")) {
    const s = Ce(e);
    t.has("罗睺(火余)") && o.push({ name: "罗睺(火余)", longitude: s }), t.has("计都(土余)") && o.push({ name: "计都(土余)", longitude: F(s + 180) });
  }
  if (t.has("月孛(水余)") && o.push({ name: "月孛(水余)", longitude: re(e) }), t.has("紫炁(木余)") && o.push({ name: "紫炁(木余)", longitude: F(237.038993 + (e - Date.UTC(1995, 11, 31)) / 864e5 * (360 / 10227.1792)) }), o.length !== t.size) throw new Error("周期采样包含未知星曜。");
  return o;
}
function ue(e, n) {
  if (!Number.isFinite(e)) throw new Error("星位计算时刻无效。");
  const t = Le.map(([c, f, d]) => ({
    name: c,
    kind: "七政",
    key: d,
    longitude: F(ie(f, e)),
    retrograde: f === x.Body.Sun || f === x.Body.Moon ? !1 : ye(ie(f, e - 432e3), ie(f, e + 432e3)) < 0,
    source: "Astronomy Engine 地心视黄经",
    precision: "现代天文计算"
  })), o = (n == null ? void 0 : n.nodeModel) === "mean", s = re(e), r = o ? Pe(un(e)) : Ce(e), i = [
    { name: "罗睺(火余)", longitude: r, retrograde: void 0, source: o ? "Moshier 平均月交点" : "Astronomy Engine 真月交点", precision: "现代天文计算" },
    { name: "计都(土余)", longitude: F(r + 180), retrograde: void 0, source: o ? "平均月交点对宫" : "真月交点对宫", precision: "现代天文计算" },
    { name: "月孛(水余)", longitude: s, retrograde: ye(re(e - 864e5), re(e + 864e5)) < 0, source: "Moshier 平均月孛模型", precision: "现代天文计算" },
    { name: "紫炁(木余)", longitude: F(237.038993 + (e - Date.UTC(1995, 11, 31)) / 864e5 * (360 / 10227.1792)), retrograde: !1, source: "《七政算内篇》紫炁均速模型", precision: "传统均速模型" }
  ].map((c) => ({ ...c, kind: "四余", key: null }));
  return [...t, ...i];
}
function xn(e, n, t) {
  const o = je(new Date(e)), s = x.SiderealTime(o), r = F(s * 15 + t) * (Math.PI / 180), i = x.e_tilt(o).tobl * (Math.PI / 180), c = n * (Math.PI / 180);
  return F(
    Math.atan2(Math.cos(r), -(Math.sin(i) * Math.tan(c) + Math.cos(i) * Math.sin(r))) * (180 / Math.PI)
  );
}
function En(e, n, t) {
  const o = x.MakeTime(new Date(e)), s = new x.Observer(n, t, 0), r = x.Equator(x.Body.Sun, o, s, !0, !0), i = x.Horizon(o, s, r.ra, r.dec, "normal");
  return {
    sunAltitudeDegrees: i.altitude,
    sunAzimuthDegrees: i.azimuth,
    limitation: "太阳视高度采用标准大气折射和海拔零米，不等于实际可见光照或日出日落时刻。"
  };
}
const ge = (e) => {
  const n = Xe.fromIndex(e, 3).getJulianDay().getSolarTime();
  return Be(n.getYear(), n.getMonth() - 1, n.getDay(), n.getHour() - 8, n.getMinute(), n.getSecond());
};
function zn(e, n) {
  var d, g, m;
  const t = n.timeZoneId, o = t ? ze(t) : () => n.timezone;
  let s, r, i;
  if (e.kind === "year")
    s = ge(e.year), r = e.year, i = "年度流曜取立春交节瞬时；不代表整年。";
  else if (e.kind === "instant") {
    s = Date.parse(e.at);
    const $ = ee(new Date(s), o(s));
    if ($.year < 1900 || $.year > 2200) throw new Error("流曜当地年份须在 1900 至 2200 之间。");
    r = $.year, i = "流曜取指定瞬时；不代表整日或整个周期。";
  } else {
    const $ = e.kind === "day" ? e.clock : void 0;
    s = sn({
      year: e.year,
      month: e.month,
      day: e.kind === "day" ? e.day : 15,
      hour: (d = $ == null ? void 0 : $.hour) != null ? d : 12,
      minute: (g = $ == null ? void 0 : $.minute) != null ? g : 0,
      second: (m = $ == null ? void 0 : $.second) != null ? m : 0,
      ...t ? { timeZoneId: t, ...e.kind === "day" && e.timezone !== void 0 ? { timezone: e.timezone } : {} } : { timezone: n.timezone }
    }).utcTimestamp, r = e.year, i = e.kind === "month" ? "月度流曜取当地 15 日正午；不代表整月。" : $ ? "日度流曜取指定当地时刻；不代表整日。" : "日度流曜取当地正午；不代表整日。";
  }
  const c = o(s);
  if (!Number.isInteger(c * 60)) throw new Error("流曜仅支持整分钟 UTC 偏移。");
  const f = ee(new Date(s), c);
  return { kind: e.kind, flowYear: r, timestamp: s, utcDateTime: new Date(s).toISOString(), localDateTime: an(f), timezone: c, note: i };
}
function Bn(e, n, t) {
  if (e.kind === "year") return { mode: "yearly", startUtcMs: ge(e.year), endUtcMs: ge(e.year + 1) };
  const o = n.timeZoneId ? { timeZoneId: n.timeZoneId } : { timezone: n.timezone }, s = ee(new Date(t.timestamp), t.timezone), r = (c, f, d) => {
    for (let g = 0; g <= 3; g++) {
      const m = new Date(Be(c, f - 1, d + g));
      try {
        return cn({ year: m.getUTCFullYear(), month: m.getUTCMonth() + 1, day: m.getUTCDate(), ...o }).utcTimestamp;
      } catch ($) {
        if (!($ instanceof Error) || !$.message.includes("整日不存在")) throw $;
      }
    }
    throw new Error("无法确定流曜周期的当地日期边界。");
  };
  if (e.kind === "month") return { mode: "monthly", startUtcMs: r(e.year, e.month, 1), endUtcMs: r(e.year, e.month + 1, 1) };
  const i = rn({ year: s.year, month: s.month, day: s.day, ...o });
  return { mode: "daily", startUtcMs: i.startUtcMs, endUtcMs: i.endUtcMs };
}
const Nn = { 相貌: 10, 福德: 11, 官禄: 15, 迁移: 8, 疾厄: 7, 妻妾: 11, 奴仆: 4.5, 男女: 4.5, 田宅: 4.5, 兄弟: 5, 财帛: 5 }, Se = 15;
function Un(e) {
  var v;
  if (e.palaces.length !== 12) throw new Error("行限需要完整十二宫。");
  if (e.flowTimestamp < e.birthTimestamp || e.flowYear < e.birthYear) throw new Error("行限的流曜时刻不得早于出生时刻。");
  const n = me(new Date(e.birthTimestamp)).ganzhi.year, t = me(new Date(e.flowTimestamp)).ganzhi.year, o = n[1], s = t[1], r = e.flowYear - e.birthYear + 1, i = (fe.indexOf(s) - fe.indexOf(o) + 12) % 12, c = { ...e.palaces[i], nominalAge: r }, f = e.palaces.find((y) => y.signBranch === s);
  if (!f) throw new Error("流年地支无法对应本命十二宫。");
  const d = Array.from({ length: 12 }, (y, T) => {
    const S = e.palaces[(12 - T) % 12], A = T === 0 ? null : Nn[S.palace];
    if (A === void 0) throw new Error("洞微年分宫名无效。");
    return { ...S, years: A };
  });
  let g = 1;
  const m = d.map((y, T) => {
    const S = T === 0 ? Se : y.years, A = g, B = g + S;
    return g = B, { palace: y.palace, signIndex: y.signIndex, signBranch: y.signBranch, years: S, startAge: A, endAge: B };
  }), $ = g - 1, N = (r - 1) % $ + 1, p = (v = m.find((y) => N >= y.startAge && N < y.endAge)) != null ? v : m.at(-1);
  return {
    yearStem: n[0],
    yearStemYinYang: en(n[0]),
    gender: e.gender,
    direction: "顺行",
    nominalAge: r,
    model: "洞微年分",
    mingDegree: null,
    childLimitEndNominalAge: null,
    majorLimitStatus: "按洞微百岁定式推算",
    currentMajorLimit: null,
    majorLimits: [],
    majorPalaceYears: d,
    dongweiStandard: { mingGongYears: Se, totalCycleYears: $, limits: m, activeLimit: p },
    currentMinorLimit: c,
    annualBranch: s,
    annualPalace: f,
    ageNote: `民用公元年${e.flowYear}减出生年${e.birthYear}加一得名义虚岁${r}；小限按节令年支定位。`,
    limitation: "命宫宿度与出童限岁数未核定，不能推断当前大限或交限时间；所附洞微定式按命宫十五年常法折算，仅供流派参考。"
  };
}
const Ze = ["太阳", "太白(金)", "荧惑(火)", "岁星(木)", "镇星(土)", "罗睺(火余)"], jn = [...Ze, "辰星(水)", "太阴"], Me = [{ type: "同宫", angle: 0 }, { type: "六合", angle: 60 }, { type: "四正", angle: 90 }, { type: "三方", angle: 120 }, { type: "对照", angle: 180 }], kn = [..."戌酉申未午巳辰卯寅丑子亥"], le = (e) => (e % 360 + 360) % 360, ne = (e) => {
  const n = le(e);
  return n > 180 ? n - 360 : n;
}, W = (e) => Math.floor(le(e) / 30) % 12, J = (e) => Math.abs(e) <= Number.EPSILON * Math.max(1, Math.abs(e)), te = (e) => J(le(e) / 30 - Math.round(le(e) / 30));
function be(e = Fe) {
  const n = /* @__PURE__ */ new Map();
  return (t, o) => {
    let s = n.get(t);
    s || (n.size >= 12e3 && n.delete(n.keys().next().value), s = /* @__PURE__ */ new Map(), n.set(t, s));
    const r = o.filter((i) => !s.has(i));
    if (r.length) for (const i of e(t, r)) s.set(i.name, i.longitude);
    for (const i of o) if (!Number.isFinite(s.get(i))) throw new Error(`周期扫描缺少${i}的有效黄经。`);
    return s;
  };
}
function Pn(e, n) {
  var h, I;
  if (!Number.isFinite(e.startUtcMs) || !Number.isFinite(e.endUtcMs) || e.startUtcMs >= e.endUtcMs || e.endUtcMs - e.startUtcMs > 370 * 864e5) throw new Error("七政周期窗口无效或超过一年。");
  if (e.palaces.length !== 12 || e.natalStars.some((a) => !Number.isFinite(a.longitude))) throw new Error("周期扫描需要完整本命宫位及有效星曜黄经。");
  const t = e.mode === "yearly" ? Ze : jn, o = e.mode === "yearly" ? e.natalStars.filter((a) => ["太阳", "太阴", "岁星(木)", "镇星(土)"].includes(a.name)) : e.natalStars, s = e.mode === "yearly" ? Me.filter((a) => ["同宫", "三方", "对照"].includes(a.type)) : Me, r = e.sample ? be(e.sample) : n != null ? n : be(), i = (a, u) => {
    const b = r(a - 6e4, [u]).get(u), D = r(a + 6e4, [u]).get(u), w = ne(D - b);
    return Math.abs(w) < 1e-10 ? 0 : w;
  }, c = (a, u, M) => {
    let b = a, D = u, w = M(b);
    if (J(w)) return b;
    if (J(M(D))) return D;
    for (let E = 0; E < 32; E++) {
      if (J(w)) return b;
      const l = (b + D) / 2, z = M(l);
      if (l === b || l === D) break;
      Math.sign(w) === Math.sign(z) || J(z) ? (b = l, w = z) : D = l;
    }
    return D;
  }, f = e.mode === "yearly" ? 2 * 864e5 : e.mode === "monthly" ? 12 * 36e5 : 36e5, d = [];
  for (let a = e.startUtcMs; a < e.endUtcMs; a += f) d.push(a);
  d.push(e.endUtcMs);
  const g = [];
  for (let a = 1; a < d.length; a++) for (const u of t) {
    const M = d[a - 1], b = d[a], D = i(M, u), w = i(b, u), E = D === 0 ? i(M - 6e4, u) : D, l = w === 0 ? i(b + 6e4, u) : w;
    if (E === 0 || l === 0 || Math.sign(E) === Math.sign(l)) continue;
    const z = D === 0 ? M : w === 0 ? b : c(M, b, (U) => i(U, u));
    z >= e.startUtcMs && z < e.endUtcMs && g.push({ name: u, at: z, direction: l < 0 ? "逆行" : "顺行" });
  }
  const m = [.../* @__PURE__ */ new Set([...d, ...g.map((a) => a.at)])].sort((a, u) => a - u), $ = e.timeZoneId ? ze(e.timeZoneId) : () => e.timezone, N = (a) => {
    const u = $(a), M = ee(new Date(a), u), b = (D) => String(D).padStart(2, "0");
    return { timezone: u, localDateTime: `${M.year}-${b(M.month)}-${b(M.day)}T${b(M.hour)}:${b(M.minute)}:${b(M.second)}` };
  }, p = (a) => Math.floor(a / 1e3) * 1e3, v = [], y = (a, u, M) => {
    if (a < e.startUtcMs || a >= e.endUtcMs) return;
    const b = p(a), D = N(b);
    v.push({ ...u, utcTimestamp: b, ...D, text: `${D.localDateTime} UTC${ln(D.timezone)} ${M}` });
  };
  for (const a of g) y(a.at, { kind: "停逆", movingStar: a.name, stationDirection: a.direction }, `流曜${a.name}${a.direction === "逆行" ? "由顺转逆" : "由逆转顺"}`);
  for (let a = 1; a < m.length; a++) {
    const u = m[a - 1], M = m[a], b = r(u, t), D = r(M, t);
    for (const w of t) {
      const E = b.get(w), l = D.get(w), z = W(E), U = W(l), k = te(E) && z === U && ne(l - E) > 0;
      if ((z !== U || k) && !(M === e.endUtcMs && te(l))) {
        const C = te(E) ? u : te(l) ? M : c(u, M, (j) => W(r(j, [w]).get(w)) === z ? -1 : 1), P = W(r(C - 2e3, [w]).get(w)), Y = W(r(C + 2e3, [w]).get(w));
        if (P !== Y) {
          const j = e.palaces.find((G) => G.signIndex === Y), O = (h = j == null ? void 0 : j.signBranch) != null ? h : kn[Y];
          y(C, { kind: "换宫", movingStar: w, signBranch: O, ...j ? { palace: j.palace } : {} }, `流曜${w}换入本命${O}宫${(I = j == null ? void 0 : j.palace) != null ? I : ""}`);
        }
      }
      for (const C of o) for (const P of s) for (const Y of P.angle === 0 || P.angle === 180 ? [P.angle] : [P.angle, -P.angle]) {
        const j = (q) => ne(ne(q - C.longitude) - Y), O = j(E), G = j(l);
        if (Math.sign(O) === Math.sign(G) || M === e.endUtcMs && J(G) || Math.abs(G - O) >= 180) continue;
        const R = J(O) ? u : J(G) ? M : c(u, M, (q) => j(r(q, [w]).get(w))), Z = Y >= 0 ? "正向" : "逆向";
        y(R, { kind: "精确吊照", movingStar: w, targetStar: C.name, aspectType: P.type, aspectDirection: Z }, `流曜${w}与本命${C.name}成${P.type === "同宫" ? "合相" : P.type}（${Z}），目标角${P.angle}°`);
      }
    }
  }
  const T = /* @__PURE__ */ new Map();
  for (const a of v.sort((u, M) => u.utcTimestamp - M.utcTimestamp)) {
    const u = [a.kind, a.movingStar, a.targetStar, a.aspectType, a.aspectDirection, a.stationDirection, a.signBranch, a.utcTimestamp].join(":");
    T.has(u) || T.set(u, a);
  }
  const S = [...T.values()], A = [];
  for (const a of S) {
    const u = A.at(-1), M = u == null ? void 0 : u.at(-1);
    u && M && a.utcTimestamp - M.utcTimestamp <= 5 * 864e5 ? u.push(a) : A.push([a]);
  }
  const B = A.filter((a) => a.length >= 2).map((a) => ({
    startUtcMs: a[0].utcTimestamp,
    endUtcMs: a.at(-1).utcTimestamp,
    count: a.length,
    kinds: [...new Set(a.map((u) => u.kind))].map((u) => ({ kind: u, count: a.filter((M) => M.kind === u).length })),
    movingStars: [...new Set(a.map((u) => u.movingStar))]
  })).sort((a, u) => u.count - a.count || a.startUtcMs - u.startUtcMs).slice(0, 8);
  return {
    mode: e.mode,
    startUtcMs: e.startUtcMs,
    endUtcMs: e.endUtcMs,
    endExclusive: !0,
    movingStars: [...t],
    natalStars: o.map((a) => a.name),
    aspectTypes: s.map((a) => a.type),
    events: S,
    windows: B,
    limitation: "按固定采样步长扫描所列星曜及相位，事件时刻以秒为分辨率；窗口按相邻事件不超过五日串联，不是现实应期。未列星曜或相位不代表无事件，也不保证现实结果。"
  };
}
const Cn = { 甲: "丑未", 戊: "丑未", 庚: "丑未", 乙: "子申", 己: "子申", 丙: "亥酉", 丁: "亥酉", 壬: "卯巳", 癸: "卯巳", 辛: "寅午" }, Ln = [{ members: "申子辰", values: "寅巳酉辰" }, { members: "寅午戌", values: "申亥卯戌" }, { members: "巳酉丑", values: "亥寅午丑" }, { members: "亥卯未", values: "巳申子未" }], Fn = [{ members: "亥子丑", values: "寅戌" }, { members: "寅卯辰", values: "巳丑" }, { members: "巳午未", values: "申辰" }, { members: "申酉戌", values: "亥未" }];
function Zn(e, n) {
  const { ganzhi: t } = me(new Date(e), n * 60), o = t.day[0], s = t.year[1], r = Ln.find((d) => d.members.includes(s)), i = Fn.find((d) => d.members.includes(s)), c = Cn[o];
  if (!r || !i || !c) throw new Error("七政神煞年支或日干无效。");
  const f = [c, ...r.values, ...i.values];
  return {
    basis: { yearGanZhi: t.year, dayGanZhi: t.day, dayStandard: "出生地民用时间" },
    stars: ["天乙贵人", "驿马", "劫煞", "咸池", "华盖", "孤辰", "寡宿"].map((d, g) => ({ name: d, value: f[g] })),
    limitation: "只列传统年支及日干对应，不直接推断现实结果。"
  };
}
const ce = { 太阳: "火", 太阴: "水", 水星: "水", 金星: "金", 火星: "火", 木星: "木", 土星: "土", 紫炁: "木", 月孛: "水", 罗睺: "火", 计都: "土" }, we = { 日: "太阳", 月: "太阴", 水: "水星", 金: "金星", 火: "火星", 木: "木星", 土: "土星", 辰星: "水星", 太白: "金星", 荧惑: "火星", 岁星: "木星", 镇星: "土星" }, oe = (e) => {
  const n = e.replace(/[（(].*$/, "").trim();
  return Object.hasOwn(ce, n) ? n : Object.hasOwn(we, n) ? we[n] : void 0;
}, De = { 同宫: [0, 8], 六合: [60, 4], 四正: [90, 6], 三方: [120, 6], 对照: [180, 8] };
function Yn(e) {
  const n = oe(e.mingZhu), t = n ? ce[n] : void 0;
  if (!n || !t) throw new Error("七政恩难命主名称无效。");
  const o = [..."木火土金水"], s = o.find((m) => pe(m, t)), r = o.find((m) => $e(m, t)), i = o.find((m) => pe(t, m)), c = o.find((m) => $e(m, s)), f = { enStars: [], nanStars: [], chouStars: [], yongStars: [] };
  for (const [m, $] of Object.entries(ce))
    m !== n && ($ === s ? f.enStars.push(m) : $ === r ? f.nanStars.push(m) : $ === c ? f.chouStars.push(m) : $ === i && f.yongStars.push(m));
  const d = new Map(e.stars.map((m) => [oe(m.name), m.longitude])), g = e.aspects.flatMap((m) => {
    const $ = oe(m.star1), N = oe(m.star2), p = d.get($), v = d.get(N), y = Object.hasOwn(De, m.type) ? De[m.type] : void 0;
    if (!$ || !N || $ !== n && N !== n || !Number.isFinite(p) || !Number.isFinite(v) || !y) return [];
    const T = Math.abs(((p - v) % 360 + 360) % 360), S = Math.min(T, 360 - T);
    if (Math.abs(S - y[0]) > y[1]) return [];
    const A = $ === n ? m.star2 : m.star1, B = $ === n ? N : $, h = ce[B], I = h === r ? "难星" : h === s ? "恩星" : null;
    return I ? [{ role: I, star: A, aspect: m.type === "同宫" ? "合相" : m.type }] : [];
  });
  return {
    sect: e.daylight ? "昼生" : "夜生",
    sectSummary: e.daylight ? "昼生以日为尊" : "夜生以月为重",
    mingZhu: e.mingZhu,
    mingElement: t,
    ...f,
    interactions: g,
    limitation: "以本命星位和传统五行关系描述恩难交会；昼夜按当地太阳上缘升落划分，不推断现实吉凶。"
  };
}
const On = ["朔", "上弦", "望", "下弦"], Gn = ["新月", "蛾眉月", "上弦月", "盈凸月", "满月", "亏凸月", "下弦月", "残月"], Ye = (e) => (e % 360 + 360) % 360, se = (e) => (e + 540) % 360 - 180, ae = (e) => {
  const n = Fe(e, ["太阳", "太阴"]);
  return Ye(n[1].longitude - n[0].longitude);
};
function Oe(e) {
  let n = x.SearchMoonQuarter(new Date(e - 864e6));
  const t = [];
  for (let o = 0; o < 5 && n.time.date.getTime() <= e + 10 * 864e5; o++, n = x.NextMoonQuarter(n)) {
    const s = n.quarter * 90, r = n.time.date.getTime();
    let i = r - 2 * 36e5, c = r + 2 * 36e5, f = se(ae(i) - s);
    const d = se(ae(c) - s);
    if (f * d > 0) throw new Error("无法包围四正月相交点。");
    for (; c - i > 10; ) {
      const m = Math.round((i + c) / 2), $ = se(ae(m) - s);
      f * $ <= 0 ? c = m : (i = m, f = $);
    }
    const g = Math.round((i + c) / 2e3) * 1e3;
    t.push({ name: On[n.quarter], targetAngleDegrees: s, utcTimestamp: g, residualDegrees: Math.abs(se(ae(g) - s)) });
  }
  return t;
}
function Ge(e, n) {
  var r;
  const t = e.filter((i) => i.utcTimestamp < n).at(-1), o = (r = e.find((i) => i.utcTimestamp === n)) != null ? r : null, s = e.find((i) => i.utcTimestamp > n);
  return t && s ? { previous: t, current: o, next: s } : void 0;
}
function Re(e, n) {
  if (!Number.isFinite(e)) throw new Error("月相需要有效出生时刻。");
  const t = x.MakeTime(new Date(e)), o = x.Ecliptic(x.GeoVector(x.Body.Sun, t, !0)), s = x.EclipticGeoMoon(t), r = Ye(s.lon - o.elon), i = dn({ sunLongitude: o.elon, sunLatitude: o.elat, sunDistance: o.vec.Length(), moonLongitude: s.lon, moonLatitude: s.lat, moonDistance: s.dist }), { previous: c, current: f, next: d } = n(e);
  return {
    phaseAngleDegrees: r,
    elongationDegrees: i.elongationDegrees,
    illuminationFraction: i.illuminationFraction,
    eightPhaseName: Gn[Math.floor((r + 22.5) / 45) % 8],
    waxing: r < 180,
    approximateMoonAgeDays: r / 360 * 29.530588861,
    previous: { ...c },
    current: f ? { ...f } : null,
    next: { ...d },
    limitation: "月龄按平均朔望月与相位角近似换算，不是从实际朔时起算；照明为地心几何近似，求根分辨率不等于观测精度。"
  };
}
function _e(e, n) {
  const t = Ge(e, n);
  if (!t) throw new Error("无法确定前后四正月相。");
  return t;
}
function Rn(e) {
  return Re(e, (n) => _e(Oe(n), n));
}
function Tt() {
  let e = [];
  return (n) => Re(n, (t) => {
    const o = Ge(e, t);
    return o || (e = Oe(t), _e(e, t));
  });
}
const _n = {
  general: { palaces: [], task: "先概括命主、十二宫、星曜与吊照，再根据问题选取相关证据；不要用单一星曜代替全盘。" },
  relationship: { palaces: ["妻妾", "命宫", "福德"], task: "结合关系相关宫位及其星曜和吊照，讨论相处模式与条件；单人盘不能代表对方的真实想法。", subtopics: {
    partner: "区分自身关系倾向与双方实际匹配；缺少对方资料时说明无法合盘。",
    reconciliation: "围绕沟通、冲突及修复条件提出可检验的观察，不断言复合结果。",
    marriage: "讨论长期相处、责任和边界，并指出需要双方共同确认的条件。"
  } },
  career: { palaces: ["官禄", "命宫", "财帛"], task: "结合事业相关宫位的星曜与吊照，区分工作环境、个人取向和资源条件。", subtopics: {
    "job-change": "比较变动的动机、机会和约束；缺少具体职位信息时不要虚构选项。",
    startup: "讨论创业所需资源、分工与合作条件，区分盘面取象和现实经营数据。",
    workplace: "关注职责、团队关系及成长空间，结合现有信息提出可执行的观察。"
  } },
  wealth: { palaces: ["财帛", "官禄", "福德"], task: "结合财务相关宫位的星曜与吊照，区分收入、支出和资源使用条件。", subtopics: {
    income: "关注收入来源、积累习惯及不确定因素，不推断具体金额。",
    investment: "列出需要核实的风险和期限，不能仅凭盘面断言收益。",
    partnership: "关注资源投入、分配及责任边界，缺少合伙人资料时说明限制。"
  } },
  health: { palaces: ["疾厄", "命宫", "福德"], task: "只讨论盘面中的传统身心取象及用户提供的背景，不依据星盘诊断疾病或替代医疗判断。", subtopics: {
    body: "区分传统取象和实际身体情况；无法从盘面确定疾病。",
    emotion: "关注压力和情绪体验，避免推断精神疾病或具体症状。",
    routine: "讨论可自行观察的作息与压力管理，避免给出诊疗方案。"
  } },
  family: { palaces: ["田宅", "男女", "福德"], task: "结合家庭相关宫位和实际问题，区分家庭关系与居住条件。", subtopics: {
    parents: "讨论与长辈相处所需的信息，不凭单人盘断言长辈状况。",
    children: "讨论亲子互动和支持条件，不推断子女数量或具体事件。",
    home: "关注居住、家庭分工和现实约束，不凭盘面断言房产结果。"
  } },
  academic: { palaces: ["命宫", "官禄", "福德"], task: "结合学习问题与相关宫位，区分个人偏好、学习环境和实际准备。", subtopics: {
    exam: "关注准备节奏与现实要求，不预测录取或考试结果。",
    "advanced-study": "比较学习目标、时间和资源，不虚构课程或资格要求。",
    talent: "讨论可能的学习偏好，并建议结合实际经历验证。"
  } },
  timing: { palaces: ["命宫", "官禄", "福德"], task: "先检查是否提供流曜与周期事件；将单点流曜、周期事件和现实计划分别说明，不把单点当作整个周期。", subtopics: {
    recent: "以明确的时间范围讨论近期关注点；没有范围时不要编造日期。",
    yearly: "以所选年度及已提供的流曜或事件为依据；没有年度数据时明确说明。",
    decision: "区分盘面时间资料和现实决策条件，不把吊照直接当作确定应期。"
  } }
}, qn = {
  太阳: "光明、名位、父兄君长与领导。",
  太阴: "柔润、田宅、母亲妻子与内在感受。",
  "岁星(木)": "仁慈、学术、师友与福寿。",
  "荧惑(火)": "果决、行动、威仪与争执。",
  "镇星(土)": "稳重、土地、积累与迟滞。",
  "太白(金)": "才艺、财帛、审美与情感。",
  "辰星(水)": "思辨、文书、交流与商贸。",
  "罗睺(火余)": "权威、开拓、激烈与风险。",
  "计都(土余)": "隐伏、谋划、坚韧与阻滞。",
  "月孛(水余)": "才思、变化、情感与纠葛。",
  "紫炁(木余)": "道德、学术、清修与解困。"
};
function Jn(e) {
  return `【十一曜传统取象参考】
${e.map(({ name: t }) => {
    const o = qn[t];
    if (!o) throw new Error(`缺少七政星曜取象参考：${t}`);
    return `${t}：${o}`;
  }).join(`
`)}
以上为项目整理的传统取象，未经古籍原文校核，不是对本盘的事实断言；须结合宫位、庙旺、吊照与资料限制分析。`;
}
const qe = ["太阳", "太阴", "木星", "火星", "土星", "金星", "水星", "紫气", "月孛", "罗睺", "计都"], Qn = {
  guolao: {
    label: "果老星宗",
    task: "以命宫、命主及十一曜经纬庙旺为主，结合神煞、恩难仇用与限度生克核对吉凶。",
    basis: "《张果星宗》十一曜定局与限度法"
  },
  qintang: {
    label: "琴堂派",
    task: "重度主、命主与日月昼夜生克，兼察四余化气、五星朝拱与宫分清浊。",
    basis: "《琴堂指金》《五星集腋》论星度清浊"
  }
}, _ = [..."戌酉申未午巳辰卯寅丑子亥"], Vn = ["命宫", "财帛", "兄弟", "田宅", "男女", "奴仆", "妻妾", "疾厄", "迁移", "官禄", "福德", "相貌"], H = { 子: "土", 丑: "土", 寅: "木", 卯: "火", 辰: "金", 巳: "水", 午: "日", 未: "月", 申: "水", 酉: "金", 戌: "火", 亥: "木" }, Hn = {
  日: ["戌", "巳", "寅", "午"],
  月: ["戌", "酉", "亥", "未"],
  水: ["午", "子巳", "辰", "巳申"],
  金: ["辰", "午亥", "", "辰酉"],
  火: ["卯", "丑", "申", "卯戌"],
  木: ["亥", "未亥", "未", "亥寅"],
  土: ["丑", "卯辰", "午", "子丑"]
}, Kn = [{ type: "同宫", angle: 0, orb: 8 }, { type: "六合", angle: 60, orb: 4 }, { type: "四正", angle: 90, orb: 6 }, { type: "三方", angle: 120, orb: 6 }, { type: "对照", angle: 180, orb: 8 }], Wn = { general: "通用", relationship: "感情", career: "事业", wealth: "财运", health: "身心", family: "家庭", academic: "学业", timing: "时机" };
function ve(e, n, t = ue(e)) {
  const o = wn(new Date(e)), s = t.map((r) => {
    const i = Math.floor(r.longitude / 30), c = _[i], f = Ue(r.longitude, o), d = ["庙", "旺", "喜", "乐"], g = r.key ? Hn[r.key].flatMap((m, $) => m.includes(c) ? [d[$]] : []) : [];
    return {
      ...r,
      ...f,
      sevenStar: Ee(f.xiu),
      signIndex: i,
      signBranch: c,
      palace: n.find((m) => m.signIndex === i).palace,
      dignity: r.key ? g.join("/") || "平" : "—"
    };
  });
  return { boundaries: o, stars: s };
}
function Te(e, n, t) {
  const o = Math.abs(e.longitude - n.longitude), s = Math.min(o, 360 - o), r = Kn.map((c) => ({ ...c, deviation: Math.abs(s - c.angle) })).filter((c) => c.deviation <= c.orb).sort((c, f) => c.deviation / c.orb - f.deviation / f.orb)[0];
  if (!r) return [];
  const i = r.deviation / r.orb;
  return [{
    star1: `${t ? "流曜" : ""}${e.name}`,
    star2: `${t ? "本命" : ""}${n.name}`,
    type: r.type,
    exactAngle: r.angle,
    actualAngle: Number(s.toFixed(4)),
    orb: Number(r.deviation.toFixed(4)),
    allowedOrb: r.orb,
    orbRatio: Number(i.toFixed(4)),
    closeness: i <= 1 / 3 ? "紧密" : i <= 2 / 3 ? "中等" : "宽松",
    precisionClass: e.precision === "现代天文计算" && n.precision === "现代天文计算" ? "同层现代天文" : "混合模型"
  }];
}
const Ae = (e) => e.sort((n, t) => n.orbRatio - t.orbRatio || n.orb - t.orb);
async function he(e, n) {
  var C, P, Y, j, O, G;
  const t = { birth: e.birth, ...e.gender ? { gender: e.gender } : {}, ...e.flow ? { flow: e.flow } : {}, ...e.periodEvents !== void 0 ? { periodEvents: e.periodEvents } : {}, ...e.options ? { options: e.options } : {}, ...e.prompt ? { prompt: e.prompt } : {} }, o = t.birth, s = {
    year: o.year,
    month: o.month,
    day: o.day,
    hour: o.hour,
    minute: o.minute,
    second: (C = o.second) != null ? C : 0,
    timezone: o.timezone,
    timeZoneId: o.timeZoneId,
    timeStandard: o.timeStandard,
    ...o.timeStandard === "true-solar" ? { longitude: o.longitude } : {}
  }, r = Ke(s), i = await We(s, r), c = r.utcTimestamp, f = ee(new Date(i.timestamp), r.timezone), d = Math.floor((f.hour + 1) / 2) % 12, g = He(e.options), m = ue(c, g), $ = Math.floor(m[0].longitude / 30), N = Math.floor(m[1].longitude / 30), p = g.mingGongMethod === "ascendant", v = p ? xn(c, o.latitude, o.longitude) : void 0, y = p ? Math.floor(v / 30) % 12 : ($ - 3 + d + 12) % 12, T = (N - d + 9 + 12) % 12, S = Vn.map((R, Z) => ({ palace: R, signIndex: (y + Z) % 12, signBranch: _[(y + Z) % 12] })), { boundaries: A, stars: B } = ve(c, S, m), h = m[0].longitude % 30, I = p ? v % 30 : h, a = p ? v : (y * 30 + h) % 360, u = Ue(a, A), M = {
    method: p ? "地平真上升点（ASC）立命" : "太阳同度立命",
    longitude: Number(a.toFixed(6)),
    degreeInSign: Number(I.toFixed(6)),
    signBranch: _[y],
    xiu: u.xiu,
    xiuDegree: Number(u.xiuDegree.toFixed(6)),
    duZhu: Ee(u.xiu)
  }, b = Ae(B.flatMap((R, Z) => B.slice(Z + 1).flatMap((q) => Te(R, q, !1)))), D = ((P = n == null ? void 0 : n.solarIllumination) != null ? P : hn)({ timestamp: c, year: o.year, month: o.month, day: o.day, latitude: o.latitude, longitude: o.longitude, timezone: r.timezone, timeZoneId: o.timeZoneId }), w = ((Y = n == null ? void 0 : n.moonPhase) != null ? Y : Rn)(c), E = Zn(c, r.timezone), l = Yn({ daylight: D.daylight, mingZhu: H[_[y]], stars: B, aspects: b }), z = t.flow ? zn(t.flow, o) : null, U = z && t.gender ? Un({ gender: t.gender, birthYear: o.year, flowYear: z.flowYear, birthTimestamp: c, flowTimestamp: z.timestamp, palaces: S }) : null, k = z ? (() => {
    var q;
    const R = ve(z.timestamp, S, ue(z.timestamp, g)), Z = t.periodEvents && t.flow ? Pn({ ...Bn(t.flow, o, z), timezone: (q = o.timezone) != null ? q : z.timezone, timeZoneId: o.timeZoneId, natalStars: B, palaces: S }, n == null ? void 0 : n.periodSamples) : null;
    return {
      time: z,
      mansionBoundaries: R.boundaries,
      stars: R.stars,
      transits: Ae(R.stars.flatMap((Je) => B.flatMap((Qe) => Te(Je, Qe, !0)))),
      period: Z,
      limitation: Z ? "流曜盘为单点；周期事件仅覆盖所列星曜与相位。" : "仅列目标时刻流曜与本命吊照，不代表整个周期；未启用周期事件扫描。"
    };
  })() : null;
  return {
    input: t,
    basis: {
      utcTimestamp: c,
      utcDateTime: new Date(c).toISOString(),
      localDateTime: r.localDateTime,
      timezone: r.timezone,
      timeZoneId: (j = o.timeZoneId) != null ? j : null,
      latitude: o.latitude,
      longitude: o.longitude,
      palaceTimeStandard: (O = o.timeStandard) != null ? O : "civil",
      palaceClock: f,
      trueSolarCorrection: (G = i.correction) != null ? G : null,
      timeBranchIndex: d
    },
    mansionModel: { epoch: "J2000 / ICRS", source: "SIMBAD 距星坐标和自行；Astronomy Engine J2000 到目标日期真黄道变换", limitation: "现代距星坐标复原不等于某一历史历元的古赤道距度表；距宿界 1e-9° 内按边界处理。" },
    mansionBoundaries: A,
    stars: B,
    mingGong: y,
    shenGong: T,
    mingZhu: H[_[y]],
    mingDu: M,
    twelvePalaces: S,
    aspects: b,
    shensha: E,
    enNan: l,
    illumination: D,
    moonPhase: w,
    flowing: k,
    timeLords: U,
    sky: { ...En(c, o.latitude, o.longitude), moonPhaseDegrees: w.phaseAngleDegrees, moonIlluminationFraction: w.illuminationFraction },
    limitations: ["命宫宿度与洞微百岁定式已提供参考；实测交限童限岁数依各派校法不同，未作唯一裁定。", "紫炁为传统均速模型，与现代天文星位精度不同；庙旺与吊照为传统规则，不证明现实结果。", "真太阳时只校正命身宫的时辰，不改变天体实际计算瞬时或神煞的民用日干。"]
  };
}
const V = {
  日: "太阳",
  月: "太阴",
  木: "岁星(木)",
  火: "荧惑(火)",
  土: "镇星(土)",
  金: "太白(金)",
  水: "辰星(水)",
  炁: "紫炁(木余)",
  气: "紫炁(木余)",
  孛: "月孛(水余)",
  罗: "罗睺(火余)",
  计: "计都(土余)",
  木星: "岁星(木)",
  火星: "荧惑(火)",
  土星: "镇星(土)",
  金星: "太白(金)",
  水星: "辰星(水)",
  紫气: "紫炁(木余)",
  紫炁: "紫炁(木余)",
  月孛: "月孛(水余)",
  罗睺: "罗睺(火余)",
  计都: "计都(土余)"
}, Xn = {
  甲: ["火星", "木星", "土星", "金星", "水星", "太阴", "太阳", "紫气", "月孛", "罗睺"],
  乙: ["月孛", "罗睺", "计都", "木星", "火星", "土星", "金星", "水星", "太阳", "太阴"],
  丙: ["木星", "火星", "土星", "金星", "水星", "太阳", "太阴", "罗睺", "计都", "紫气"],
  丁: ["金星", "水星", "太阳", "太阴", "紫气", "月孛", "罗睺", "计都", "木星", "火星"],
  戊: ["土星", "金星", "水星", "太阴", "太阳", "火星", "木星", "月孛", "罗睺", "计都"],
  己: ["太阴", "太阳", "紫气", "月孛", "罗睺", "计都", "木星", "火星", "土星", "金星"],
  庚: ["水星", "太阳", "太阴", "罗睺", "计都", "紫气", "月孛", "木星", "火星", "土星"],
  辛: ["紫气", "月孛", "罗睺", "计都", "木星", "火星", "土星", "金星", "水星", "太阳"],
  壬: ["太阳", "太阴", "火星", "木星", "土星", "金星", "水星", "计都", "紫气", "月孛"],
  癸: ["罗睺", "计都", "木星", "火星", "土星", "金星", "水星", "太阳", "太阴", "紫气"]
}, et = ["天禄（爵禄主）", "天暗（暗昧耗）", "天福（福德救）", "天耗（破耗散）", "天荫（庇荫贵）", "天贵（清贵显）", "天刑（刑煞克）", "天印（权印信）", "天囚（羁绊困）", "天权（威权柄）"], Ie = {
  日: "火",
  月: "水",
  水: "水",
  金: "金",
  火: "火",
  木: "木",
  土: "土",
  太阳: "火",
  太阴: "水",
  水星: "水",
  金星: "金",
  火星: "火",
  木星: "木",
  土星: "土",
  紫炁: "木",
  紫气: "木",
  月孛: "水",
  罗睺: "火",
  计都: "土"
}, nt = {
  日: "子辰",
  月: "卯丑",
  水: "寅亥",
  金: "卯戌",
  火: "辰酉",
  木: "巳申",
  土: "午未"
}, xe = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" }, tt = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
function ot(e) {
  var T, S, A, B;
  const n = /* @__PURE__ */ new Map(), t = (h) => h.replace(/[（(].*$/, "").trim(), o = {
    太阳: "太阳",
    太阴: "太阴",
    水星: "辰星(水)",
    金星: "太白(金)",
    火星: "荧惑(火)",
    木星: "岁星(木)",
    土星: "镇星(土)",
    紫炁: "紫炁(木余)",
    紫气: "紫炁(木余)",
    月孛: "月孛(水余)",
    罗睺: "罗睺(火余)",
    计都: "计都(土余)"
  };
  for (const h of e.stars)
    n.set(h.name, h), n.set(t(h.name), h);
  const s = (h) => {
    var I, a;
    return (a = n.get((I = o[h]) != null ? I : h)) != null ? a : n.get(h);
  }, r = (h) => {
    var M;
    const I = /庙|旺|喜|乐/.test(h.dignity), a = !!(h.key && ((M = nt[h.key]) != null && M.includes(h.signBranch))), u = [];
    return I ? u.push(h.dignity) : a ? u.push("失陷") : u.push(h.dignity === "—" ? "余奴" : "平"), h.retrograde && u.push("逆行"), { strong: I && !h.retrograde, weak: a || !!h.retrograde, label: u.join("·") };
  }, i = (h, I) => {
    const a = Math.abs(h - I), u = Math.min(a, 12 - a);
    return u === 0 ? "同宫" : u === 4 ? "三方" : u === 6 ? "对照" : u === 3 ? "四正" : null;
  }, c = (h, I) => e.aspects.find((a) => a.star1 === h.name && a.star2 === I.name || a.star1 === I.name && a.star2 === h.name), f = [], d = s((T = V[e.mingZhu]) != null ? T : e.mingZhu), g = s((S = V[e.mingDu.duZhu]) != null ? S : e.mingDu.duZhu);
  if (d && g) {
    const h = (A = Ie[e.mingZhu]) != null ? A : e.enNan.mingElement, I = (B = Ie[e.mingDu.duZhu]) != null ? B : "", a = r(d), u = r(g), M = d.name === g.name ? "命主与度主同星（气脉归一）" : h === I ? "命主与度主五行比和" : xe[I] === h ? "度主生命主（得度相扶）" : xe[h] === I ? "命主生度主（气泄于度）" : tt[I] === h ? "度主克命主（内耗受制）" : "命主克度主（以主制用）", b = d.name === g.name ? null : c(d, g);
    f.push(
      `命主与度主协同：命主${d.name}（${d.palace}·${a.label}）、度主${g.name}（${g.palace}·${u.label}），${M}${b ? `，且成${b.type}吊照` : ""}。`
    );
  }
  const m = e.enNan.enStars.map(s).filter((h) => !!h), $ = e.enNan.yongStars.map(s).filter((h) => !!h), N = e.enNan.nanStars.map(s).filter((h) => !!h), p = e.enNan.chouStars.map(s).filter((h) => !!h), v = (h, I) => I.map((a) => {
    const u = r(a), M = i(a.signIndex, e.mingGong), b = d && d.name !== a.name ? c(a, d) : null, D = [M ? `${M}照命宫` : "", b ? `${b.type}命主` : ""].filter(Boolean), w = u.strong ? "得位有力" : u.weak ? "失陷/逆行减力" : "中平";
    return `${h}${a.name}（${a.palace}·${u.label}·${w}${D.length ? `；${D.join("、")}` : ""}）`;
  });
  f.push(`恩星助益：${v("恩", m).join("；") || "无"}。`), f.push(`用星生发：${v("用", $).join("；") || "无"}。`);
  const y = [];
  for (const h of N) {
    const I = r(h), a = i(h.signIndex, e.mingGong), u = d ? c(h, d) : null;
    if (!a && !u) continue;
    const M = m.flatMap((E) => {
      const l = i(E.signIndex, h.signIndex), z = i(E.signIndex, e.mingGong), U = c(E, h), k = r(E);
      if (l === "同宫" || l === "三方" || (U == null ? void 0 : U.type) === "同宫" || (U == null ? void 0 : U.type) === "三方" || z === "同宫" || z === "三方") {
        const C = l === "同宫" ? "同宫化难" : l === "三方" ? "三方化难" : "照命解救";
        return [`恩星${E.name}（${k.label}·${C}）`];
      }
      return [];
    }), b = $.flatMap((E) => {
      const l = i(E.signIndex, h.signIndex), z = c(E, h), U = r(E);
      if (l === "同宫" || l === "三方" || l === "对照" || z) {
        const k = l === "同宫" ? "同宫制难" : l === "三方" ? "三方制难" : "吊照制难";
        return [`用星${E.name}（${U.label}·${k}）`];
      }
      return [];
    }), D = [a ? `${a}克命宫` : "", u ? `${u.type}克命主` : ""].filter(Boolean).join("、"), w = [...M, ...b].join("、") || "无同宫/三方恩用明救，难星克制直接";
    y.push(`难星${h.name}（${h.palace}·${I.label}，${D}）→解救：${w}`);
  }
  for (const h of p) {
    const I = r(h), a = m.map((D) => {
      var l;
      const w = i(h.signIndex, D.signIndex), E = c(h, D);
      return w === "同宫" || w === "对照" || w === "四正" || E ? `${D.name}（${(l = E == null ? void 0 : E.type) != null ? l : w}）` : null;
    }).filter((D) => !!D), u = i(h.signIndex, e.mingGong);
    if (!a.length && u !== "同宫" && u !== "对照") continue;
    const M = d && (i(d.signIndex, h.signIndex) === "同宫" || i(d.signIndex, h.signIndex) === "三方" || c(d, h)) ? `命主${d.name}可制仇` : "", b = [a.length ? `伤恩星${a.join("、")}` : "", u === "同宫" || u === "对照" ? `${u}临命` : ""].filter(Boolean).join("、");
    y.push(`仇星${h.name}（${h.palace}·${I.label}，${b}）→制衡：${M || "须防恩星受克减力"}`);
  }
  return f.push(`难仇克制与解救链：${y.join("；") || "难星与仇星未与命宫、命主或恩星形成直接同宫/三方/四正/对照冲克"}。`), f.join(`
`);
}
function st(e) {
  var N, p, v;
  const n = Object.fromEntries(e.stars.map((y) => [y.name, y])), t = (N = V[e.mingZhu]) != null ? N : e.mingZhu, o = _[e.shenGong], s = H[o], r = (p = V[s]) != null ? p : s, i = (v = V[e.mingDu.duZhu]) != null ? v : e.mingDu.duZhu, c = (y, T) => {
    const S = n[T];
    return S ? `${y}${T}落${S.palace}（${S.signBranch}宫·${S.xiu}宿${S.xiuDegree.toFixed(2)}°，${S.dignity}${S.retrograde ? "，逆行" : ""}）` : `${y}${T}`;
  }, f = `三主定位：${c("命主", t)}；${c("身主", r)}；${c("度主", i)}。`, d = `十二宫主飞宫：${e.twelvePalaces.map((y) => {
    var B;
    const T = H[y.signBranch], S = (B = V[T]) != null ? B : T, A = n[S];
    return `${y.palace}（${y.signBranch}）主${T}飞${A ? `${A.palace}［${A.dignity}］` : "待考"}`;
  }).join("；")}。`, g = e.shensha.basis.yearGanZhi[0], m = Xn[g], $ = m ? `生年（${e.shensha.basis.yearGanZhi}年·${g}干）十干化曜：${et.map((y, T) => {
    var h;
    const S = m[T], A = (h = V[S]) != null ? h : S, B = n[A];
    return `${y}＝${S}${B ? `（入${B.palace}）` : ""}`;
  }).join("、")}。` : "";
  return [f, d, $].filter(Boolean).join(`
`);
}
const at = {
  日: "太阳",
  月: "太阴",
  水: "水星",
  金: "金星",
  火: "火星",
  木: "木星",
  土: "土星"
}, rt = {
  命宫: 15,
  相貌: 10,
  福德: 11,
  官禄: 15,
  迁移: 8,
  疾厄: 7,
  妻妾: 11,
  奴仆: 4.5,
  男女: 4.5,
  田宅: 4.5,
  兄弟: 5,
  财帛: 5
};
function it(e, n, t, o) {
  var N;
  const s = e.input.birth.year, r = t == null ? void 0 : t.time.flowYear, i = t == null ? void 0 : t.time.timestamp, c = on(n, r, i, s);
  let f = c.years.filter((p) => p >= s);
  for (f.length || (f = [Math.max(c.referenceYear, s)]); f.length < 3; ) f.push(f[f.length - 1] + 1);
  f.length > 5 && (f = f.slice(0, 5));
  const d = (p) => {
    var y;
    if (p === e.mingZhu) return "命主";
    const v = (y = at[p]) != null ? y : p;
    return e.enNan.enStars.includes(v) ? "恩" : e.enNan.yongStars.includes(v) ? "用" : e.enNan.chouStars.includes(v) ? "仇" : e.enNan.nanStars.includes(v) ? "难" : "比";
  };
  let g;
  if (o) {
    const p = o.dongweiStandard.activeLimit, v = H[p.signBranch];
    g = `洞微大限：${o.nominalAge}虚岁行${p.signBranch}宫${p.palace}（${p.startAge}–${p.endAge}岁·主星${v}[${d(v)}]）｜流年太岁${o.annualBranch}入${o.annualPalace.palace}`;
  } else {
    const p = Math.max(1, c.referenceYear - s + 1);
    let v = 1;
    const y = Array.from({ length: 12 }, (h, I) => {
      var D;
      const a = e.twelvePalaces[(12 - I) % 12], u = (D = rt[a.palace]) != null ? D : 10, M = v, b = v + u;
      return v = b, { ...a, startAge: M, endAge: b };
    }), T = v - 1, S = (p - 1) % T + 1, A = (N = y.find((h) => S >= h.startAge && S < h.endAge)) != null ? N : y.at(-1), B = H[A.signBranch];
    g = `洞微大限：${p}虚岁行${A.signBranch}宫${A.palace}（${A.startAge}–${A.endAge}岁·主星${B}[${d(B)}]·常法定式）｜命主${e.mingZhu}(${e.enNan.mingElement})`;
  }
  const $ = `流年小限：${f.map((p) => {
    const v = nn(p), y = p - s + 1, T = e.twelvePalaces[((y - 1) % 12 + 12) % 12], S = H[T.signBranch], A = d(S), B = p === c.referenceYear ? "·当前" : "";
    return `${p}${v}(${y}虚岁·小限${T.signBranch}${T.palace}·主星${S}[${A}]${B})`;
  }).join("｜")}`;
  return `${g}
${$}`;
}
function de(e, n, t) {
  var M, b, D, w, E;
  const o = (M = t == null ? void 0 : t.topicId) != null ? M : "general", s = tn.subtopics, r = t != null && t.subtopicId ? (b = s[o]) == null ? void 0 : b.find((l) => l.id === t.subtopicId) : void 0;
  if (t != null && t.subtopicId && !r) throw new Error("所选子主题不属于当前主题。");
  const i = (D = t == null ? void 0 : t.scope) != null ? D : e.flowing ? "full" : "natal";
  if (i !== "natal" && !e.flowing) throw new Error("所选流曜范围需要原始流曜时点。");
  if (t != null && t.eventDetail && (i === "natal" || !((w = e.flowing) != null && w.period))) throw new Error("事件明细需要启用周期扫描并选择流曜范围。");
  const c = i === "yearly" ? "year" : i === "monthly" ? "month" : i === "daily" ? "day" : void 0;
  if (c && e.flowing && (c === "day" ? !["day", "instant"].includes(e.flowing.time.kind) : e.flowing.time.kind !== c)) throw new Error("提示词范围与流曜时点类型不一致。");
  const f = e.stars.map((l) => `${l.name}：黄经${l.longitude.toFixed(4)}°，${l.xiu}宿${l.xiuDegree.toFixed(4)}°、${l.signBranch}宫、${l.palace}，${l.dignity}${l.retrograde === void 0 ? "" : l.retrograde ? "，逆行" : "，顺行"}`), d = e.aspects.map((l) => `${l.star1}与${l.star2}${l.type}（夹角${l.actualAngle}°、偏差${l.orb}°、${l.closeness}）`), g = i !== "natal" ? e.flowing : null, m = i !== "natal" ? e.timeLords : null, $ = g ? `【流曜取样】
当地${g.time.localDateTime}（UTC${g.time.timezone >= 0 ? "+" : ""}${g.time.timezone}），瞬时${g.time.utcDateTime}。${g.time.note}
${g.stars.map((l) => `流曜${l.name}：${l.xiu}宿${l.xiuDegree.toFixed(4)}°，入本命${l.signBranch}宫${l.palace}，${l.dignity}`).join("；")}
【流曜与本命吊照】
${g.transits.map((l) => `${l.star1}与${l.star2}${l.type}（夹角${l.actualAngle}°、偏差${l.orb}°、${l.closeness}）`).join("；") || "未命中所列相位。"}
${g.limitation}` : "", N = m ? `【行限】
${m.ageNote}
小限${m.currentMinorLimit.signBranch}宫${m.currentMinorLimit.palace}；流年太岁${m.annualBranch}入${m.annualPalace.palace}。
洞微宫序：${m.majorPalaceYears.map((l) => `${l.signBranch}宫${l.palace}${l.years === null ? "15年（常法基准）" : `${l.years}年`}`).join("；")}。
洞微百岁定式参考（命宫15年起）：当前虚岁${m.nominalAge}对应${m.dongweiStandard.activeLimit.signBranch}宫${m.dongweiStandard.activeLimit.palace}（${m.dongweiStandard.activeLimit.startAge}–${m.dongweiStandard.activeLimit.endAge}岁）。${m.limitation}` : g ? `【行限】
未提供性别，不计算小限或洞微年分。` : "", p = g == null ? void 0 : g.period, v = p ? (t == null ? void 0 : t.eventDetail) === "full" ? p.events : p.events.slice(0, 20) : [], y = p ? `【流曜周期事件】
UTC ${new Date(p.startUtcMs).toISOString()} 至 ${new Date(p.endUtcMs).toISOString()}（终点不含）。扫描流曜：${p.movingStars.join("、")}；本命：${p.natalStars.join("、")}；相位：${p.aspectTypes.join("、")}。共${p.events.length}项，提示词列出${v.length}项${v.length < p.events.length ? `，其余${p.events.length - v.length}项见结构化结果` : ""}。
事件聚集：${p.windows.map((l) => `${new Date(l.startUtcMs).toISOString()}至${new Date(l.endUtcMs).toISOString()}（${l.count}项：${l.kinds.map((z) => `${z.kind}${z.count}项`).join("、")}）`).join("；") || "未形成多个事件的聚集窗口"}。
${v.map((l) => l.text).join(`
`) || "所列范围未见事件。"}
${p.limitation}` : "", T = `${e.illumination.sunriseSunset.name}：${e.illumination.sunriseSunset.crossings.length ? e.illumination.sunriseSunset.crossings.map((l) => `${l.direction}${l.localDateTime}（UTC${l.timezone >= 0 ? "+" : ""}${l.timezone}）`).join("、") : e.illumination.sunriseSunset.status}`, S = e.enNan, A = _n[o], B = A.palaces.map((l) => {
    const z = e.twelvePalaces.find((k) => k.palace === l), U = e.stars.filter((k) => k.palace === l).map((k) => `${k.name}（${k.dignity}）`);
    return `${l}${z.signBranch}宫：${U.join("、") || "无所列星曜"}`;
  }), h = t != null && t.subtopicId ? (E = A.subtopics) == null ? void 0 : E[t.subtopicId] : void 0, I = e.input.gender === "male" ? "男" : e.input.gender === "female" ? "女" : "", a = yn("qizheng", e, n);
  return { text: [
    `【七政四余本命】
${I ? `性别：${I}；` : ""}出生瞬时${e.basis.utcDateTime}；时区 UTC${e.basis.timezone >= 0 ? "+" : ""}${e.basis.timezone}；宫位取${e.basis.palaceTimeStandard === "true-solar" ? "真太阳时" : "民用时间"}。
命宫${_[e.mingGong]}，身宫${_[e.shenGong]}，命主${e.mingZhu}；${e.mingDu.method}度：${e.mingDu.xiu}宿${e.mingDu.xiuDegree.toFixed(2)}°（度主${e.mingDu.duZhu}）。
${st(e)}`,
    a.length ? `【局势要点】
${a.join(`
`)}` : "",
    `【十一星】
${f.join(`
`)}`,
    t != null && t.includeStarMeanings ? Jn(e.stars) : "",
    `【吊照】
${d.join("；") || "未命中所列相位。"}`,
    `【神煞】
节气年${e.shensha.basis.yearGanZhi}、出生地民用日${e.shensha.basis.dayGanZhi}：${e.shensha.stars.map((l) => `${l.name}${l.value}`).join("、")}。${e.shensha.limitation}`,
    `【恩难仇用】
${S.sect}（${S.sectSummary}），命主${S.mingZhu}${S.mingZhu === S.mingElement ? "" : `（五行${S.mingElement}）`}；恩${S.enStars.join("、")}，难${S.nanStars.join("、")}，仇${S.chouStars.join("、")}，用${S.yongStars.join("、")}。
${S.interactions.map((l) => `${l.role}${l.star}与命主形成${l.aspect}吊照`).join("；") || "命主未见所列恩难交会。"}
${S.limitation}`,
    `【恩用仇难与星曜制衡关系】
${ot(e)}`,
    `【行限与流年小限（压平精要）】
${it(e, n, g, m)}`,
    $,
    N,
    y,
    `【出生时天文背景】
太阳视高度${e.sky.sunAltitudeDegrees.toFixed(2)}°（${T}）；${e.moonPhase.eightPhaseName}${e.moonPhase.waxing ? "盈" : "亏"}，月相角${e.moonPhase.phaseAngleDegrees.toFixed(2)}°，月面照明约${(e.moonPhase.illuminationFraction * 100).toFixed(1)}%，朔望月龄${e.moonPhase.approximateMoonAgeDays.toFixed(2)}日。
前一四正${e.moonPhase.previous.name}：UTC ${new Date(e.moonPhase.previous.utcTimestamp).toISOString()}；${e.moonPhase.current ? `当前四正${e.moonPhase.current.name}；` : ""}下一四正${e.moonPhase.next.name}：UTC ${new Date(e.moonPhase.next.utcTimestamp).toISOString()}。`,
    $n(pn({ ...e, enNan: S }, t == null ? void 0 : t.schools)),
    fn(t == null ? void 0 : t.schools, Qn),
    t != null && t.includeClassics ? Sn(
      Mn([
        e.mingZhu,
        e.mingDu.duZhu,
        ...e.stars.filter((l) => l.palace === "命宫" || /庙|旺/.test(l.dignity)).map((l) => l.name),
        ...qe
      ]),
      "典籍片段"
    ) : "",
    `【主题与任务】
主题：${Wn[o]}${r ? `（${r.label}）` : ""}；范围：${i === "natal" ? "本命" : "本命与指定流曜时点"}。
${B.length ? `建议优先核对：${B.join("；")}。` : "建议结合问题核对全部宫位。"}
${A.task}${h ? ` ${h}` : ""}${o === "timing" && !g ? " 当前未选择流曜资料，不能据此判断具体时机。" : ""}
结合所列星宿、宫位与吊照解释传统取象，分开事实与推论，说明反证与触发边界。`,
    `【限制】
${e.limitations.join(`
`)}
${e.mansionModel.limitation}`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
async function ct(e) {
  const n = await he(e);
  return { data: n, summary: { title: "七政四余", lines: [`命宫：${_[n.mingGong]}`, `本命星曜：${n.stars.length}`, `流曜：${n.flowing ? n.flowing.time.localDateTime : "未指定"}`] }, prompt: de(n, e.question, e.prompt) };
}
async function lt(e, n, t, o) {
  const s = await he(n);
  if (!Ve(e, s, 1e-9)) throw new Error("七政四余结果与出生资料不一致。");
  return de(s, t, o != null ? o : n.prompt);
}
const At = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  QIZHENG_ELEVEN_STARS: qe,
  calculateQizhengData: he,
  promptForSavedQizheng: lt,
  qizheng: ct,
  renderQizhengData: de
}, Symbol.toStringTag, { value: "Module" }));
export {
  qe as Q,
  de as a,
  zn as b,
  be as c,
  he as d,
  Tt as e,
  At as f,
  ct as q,
  Jn as r
};
