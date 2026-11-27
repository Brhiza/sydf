import { s as V, h as W, e as X } from "./astrolabe-CzHhfy9_.js";
import { r as ee } from "./civil-time-2-bieQ7Z.js";
import { E as te } from "./chart-BMdd0bCA.js";
const E = new te(X), j = 24405875e-1, k = 864e5, A = (t) => (t % 360 + 360) % 360, B = { sun: "太阳", moon: "月亮", mercury: "水星", venus: "金星", mars: "火星", jupiter: "木星", saturn: "土星", uranus: "天王星", neptune: "海王星", pluto: "冥王星", true_node: "北交点" }, ne = ["jupiter", "saturn", "uranus", "neptune", "pluto", "mars", "venus", "mercury", "sun", "moon", "true_node"], x = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"], se = [{ type: "conjunction", label: "合相", angle: 0, orb: 8 }, { type: "sextile", label: "六合", angle: 60, orb: 6 }, { type: "square", label: "刑相", angle: 90, orb: 7 }, { type: "trine", label: "拱相", angle: 120, orb: 8 }, { type: "opposition", label: "冲相", angle: 180, orb: 8 }], P = { 0: 6, 60: 4, 90: 5, 120: 5, 180: 6 }, z = (t) => new Date(Math.round((t - j) * k)).toISOString();
function ae(t, r) {
  const e = t.reference;
  if (e.kind === "instant") {
    const o = Date.parse(e.at), n = new Date(o).getUTCFullYear();
    if (n < 1900 || n > 2100) throw new Error("推运参考瞬时 UTC 年份须在 1900 至 2100 之间。");
    return { kind: e.kind, utcDateTime: new Date(o).toISOString(), timestamp: o, localDateTime: null, timezone: null };
  }
  const l = { year: e.year, month: e.kind === "year" ? 7 : e.month, day: e.kind === "year" ? 1 : e.kind === "month" ? 15 : e.day, hour: 12, minute: 0, second: 0 }, a = ee({ ...l, ...r.timeZoneId ? { timeZoneId: r.timeZoneId } : { timezone: r.timezone } });
  return { kind: e.kind, utcDateTime: a.utcDateTime, timestamp: a.utcTimestamp, localDateTime: a.localDateTime, timezone: a.timezone };
}
function Z(t, r) {
  return r.map((e) => {
    var a;
    const l = E.position(e, t);
    return { id: e, name: (a = B[e]) != null ? a : e, longitude: l.lon, speed: l.speed, retrograde: l.retrograde };
  });
}
function w(t, r, e, l, a) {
  return t.flatMap((o) => r.flatMap((n) => {
    const p = A(n.longitude - o.longitude), f = Math.min(p, 360 - p);
    return se.flatMap((i) => {
      var _;
      const T = e(o, i.orb, i.angle), y = Math.abs(f - i.angle), D = 100 * (1 - y / T);
      if (D < l) return [];
      const M = -((_ = o.speed) != null ? _ : 0), v = (p > 180 ? -1 : 1) * M, S = M === 0 || f === i.angle ? null : (f - i.angle) * v < 0, R = a ? y < 5e-3 ? "exact" : S === null ? "unknown" : S ? "applying" : "separating" : null;
      return [{ moving: o.id, movingName: o.name, natal: n.id, natalName: n.name, type: i.type, label: i.label, angle: i.angle, actualAngle: f, deviation: y, allowedOrb: T, strength: D, phase: R }];
    });
  })).sort((o, n) => n.strength - o.strength || o.deviation - n.deviation);
}
function oe(t, r) {
  return W(r, t.houses.map((e) => e.longitude));
}
async function ce(t, r, e) {
  var L;
  const l = ae(t, r), a = l.timestamp / k + j, o = e.basis.julianDay, n = (L = t.techniques) != null ? L : ["transit", "solar-return", "secondary", "solar-arc"], p = [...e.points.filter((s) => [...x, "true_node"].includes(s.id)), ...e.derived.filter((s) => s.id === "south_node"), ...e.angles.filter((s) => ["asc", "mc"].includes(s.id))], f = [...e.points.filter((s) => x.includes(s.id)), ...e.angles], i = a < o, T = Date.parse(e.basis.utcDateTime), y = (l.timestamp - T) / (365.2425 * k), D = new Date(T + y * k).getTime(), M = D / k + j, v = !i && (n.includes("secondary") || n.includes("solar-arc")) ? Z(M, ["sun", "moon", "mercury", "venus", "mars"]) : [], S = n.includes("transit") ? Z(a, ne).map((s) => ({ ...s, natalHouse: oe(e, s.longitude) })) : [], R = n.includes("transit") ? { at: l.utcDateTime, points: S, aspects: w(S, p, (s, g) => g, 35, !0) } : null, _ = n.includes("secondary") ? i ? { status: "not-applicable", reason: "参考时刻早于出生瞬时。" } : {
    status: "calculated",
    ageYears: y,
    progressedUtcDateTime: new Date(D).toISOString(),
    points: v,
    aspects: w(v, p, (s) => s.id === "moon" ? 1 : 0.5, 0, !1),
    yearLengthDays: 365.2425
  } : null, H = n.includes("solar-arc") ? i ? { status: "not-applicable", reason: "参考时刻早于出生瞬时。" } : (() => {
    const s = e.points.find((c) => c.id === "sun"), g = A(v.find((c) => c.id === "sun").longitude - s.longitude), b = f.map((c) => ({ ...c, longitude: A(c.longitude + g) }));
    return { status: "calculated", ageYears: y, progressedUtcDateTime: new Date(D).toISOString(), arcDegrees: g, points: b, aspects: w(b, p, () => 1, 0, !1) };
  })() : null, $ = n.includes("solar-return") ? i ? { status: "not-applicable", reason: "参考时刻早于出生瞬时。" } : (() => {
    var Y, C, F;
    const s = Math.max(o - 11574074074074073e-21, a - 370), g = V(E, o, s, a + 370).sort((d, u) => d - u), b = (Y = g.filter((d) => d <= a).at(-1)) != null ? Y : null, c = (C = g.find((d) => d > a)) != null ? C : null;
    if (b === null && c === null) throw new Error("未找到参考时刻附近的太阳返照。");
    const I = (F = t.solarReturnLocation) != null ? F : { latitude: r.latitude, longitude: r.longitude }, G = g.map((d) => {
      const u = E.chartAt(d, I.latitude, I.longitude, { houseSystem: e.basis.houseSystem }), O = x.map((h) => {
        const m = u.bodies[h];
        if (!m) throw new Error(`返照盘缺少 ${h}。`);
        return { id: h, name: B[h], longitude: m.lon, house: m.house, speed: m.speed, retrograde: m.retrograde };
      }), J = [{ id: "asc", name: "上升", longitude: u.angles.asc }, { id: "desc", name: "下降", longitude: A(u.angles.asc + 180) }, { id: "mc", name: "天顶", longitude: u.angles.mc }, { id: "ic", name: "天底", longitude: A(u.angles.mc + 180) }], U = [...O, ...J], K = U.flatMap((h, m) => m < O.length ? w([h], U.slice(m + 1), (N, re, Q) => P[Q], 0, !1) : []);
      return {
        utcDateTime: z(d),
        julianDay: d,
        houseSystem: u.houseSystem,
        houseSystemRequested: u.houseSystemRequested,
        points: O,
        angles: J,
        houses: u.cusps,
        internalAspects: K,
        natalAspects: w(U, p, (h, m, N) => P[N], 0, !1),
        warnings: u.warnings
      };
    });
    return {
      status: "calculated",
      previousUtcDateTime: b === null ? null : z(b),
      nextUtcDateTime: c === null ? null : z(c),
      charts: G,
      location: { ...I, meaning: t.solarReturnLocation ? "指定地点" : "出生地" }
    };
  })() : null, q = t.period ? (await import("./astrolabe-period-B5z4CU8w.js")).scanAstrolabePeriod(t.period, r, e) : null;
  return { reference: l, selected: n, transit: R, solarReturn: $, secondary: _, solarArc: H, period: q, limitations: [
    "行运是参考瞬时的快照，不代表整年、整月或整日的全部变化。",
    "次限采用回归年 365.2425 日换算一岁一日；太阳弧采用推进太阳与本命太阳黄经之差。",
    t.solarReturnLocation ? "太阳返照宫位按指定地点计算；年、月、日参考时点仍按出生地时区定位。" : "太阳返照宫位按出生地计算；可指定返照地点经纬度。",
    ...q ? [] : ["未启用周期事件扫描。"],
    "出生时间范围比较需使用西洋星盘出生范围；传统推运不能保证现实事件。"
  ] };
}
export {
  ce as calculateAstrolabeFlow
};
