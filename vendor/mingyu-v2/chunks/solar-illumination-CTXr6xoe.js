import { A as n } from "./engine-tztGd8Py.js";
import { b as v, c as A, f as E, g as Z } from "./civil-time-2-bieQ7Z.js";
function b(t) {
  const e = t.timeZoneId ? { timeZoneId: t.timeZoneId } : { timezone: t.timezone }, o = v({ year: t.year, month: t.month, day: t.day, ...e });
  if (t.timestamp < o.startUtcMs || t.timestamp >= o.endUtcMs) throw new Error("出生时刻不在指定当地民用日内。");
  const i = new n.Observer(t.latitude, t.longitude, 0), r = t.timeZoneId ? A(t.timeZoneId) : () => t.timezone, h = (d) => {
    const s = r(d);
    return { timezone: s, localDateTime: E(Z(new Date(d), s)) };
  }, l = (d) => {
    const s = new Date(d), a = n.Equator(n.Body.Sun, s, i, !0, !0), w = n.Horizon(s, i, a.ra, a.dec, "");
    return { altitude: w.altitude, azimuth: w.azimuth, declination: a.dec, distance: a.dist };
  }, c = (d, s) => {
    const a = [];
    for (const [m, y] of [[1, "上行"], [-1, "下行"]]) {
      let u = o.startUtcMs;
      for (; u < o.endUtcMs; ) {
        const T = (o.endUtcMs - u) / 864e5 + 1, D = s === -0.833 ? n.SearchRiseSet(n.Body.Sun, i, m, new Date(u), T) : n.SearchAltitude(n.Body.Sun, i, m, new Date(u), T, s);
        if (!D) break;
        const g = D.date.getTime();
        if (g >= o.endUtcMs) break;
        if (g < u) throw new Error("太阳高度交点未按时间递增。");
        if (a.push({ direction: y, utcTimestamp: g, ...h(g) }), u = g + 1e3, a.length > 16) throw new Error("太阳高度交点数量异常。");
      }
    }
    a.sort((m, y) => m.utcTimestamp - y.utcTimestamp);
    let w = "正常交点";
    if (!a.length) {
      const m = l((o.startUtcMs + o.endUtcMs) / 2);
      w = (s === -0.833 ? m.altitude + Math.asin(695700 / n.KM_PER_AU / m.distance) * 180 / Math.PI : m.altitude) < (s === -0.833 ? -34 / 60 : s) ? "全天低于阈值" : "全天高于阈值";
    }
    return { name: d, threshold: s, status: w, crossings: a };
  }, M = c("日出日落", -0.833), f = c("民用曙暮光", -6), z = c("航海曙暮光", -12), S = c("天文曙暮光", -18);
  return { facts: { window: o, sunriseSunset: M, civilTwilight: f, nauticalTwilight: z, astronomicalTwilight: S }, horizontal: l };
}
function U(t) {
  if (!Number.isFinite(t.timestamp) || !Number.isFinite(t.latitude) || Math.abs(t.latitude) > 90 || !Number.isFinite(t.longitude) || Math.abs(t.longitude) > 180) throw new Error("太阳光照需要有效时刻及经纬度。");
}
function I(t, e, o) {
  var M;
  const { window: i, sunriseSunset: r } = e.facts;
  if (t.timestamp < i.startUtcMs || t.timestamp >= i.endUtcMs) throw new Error("出生时刻不在指定当地民用日内。");
  const h = r.crossings;
  let l;
  if (r.status !== "正常交点") l = r.status === "全天高于阈值";
  else {
    const f = h.filter((z) => z.utcTimestamp <= t.timestamp).at(-1);
    l = ((M = f == null ? void 0 : f.direction) != null ? M : h[0].direction === "上行" ? "下行" : "上行") === "上行";
  }
  const c = e.horizontal(t.timestamp);
  return {
    ...o ? structuredClone(e.facts) : e.facts,
    daylight: l,
    sun: { geometricAltitudeDegrees: c.altitude, azimuthDegrees: c.azimuth, declinationDegrees: c.declination },
    limitation: "日出日落按太阳上缘及标准近地平折射（太阳中心名义高度约 -0.833°）；其余交点按无折射太阳中心高度。结果不计天气、地形和遮挡。"
  };
}
function N(t) {
  return U(t), I(t, b(t), !1);
}
function O() {
  const t = /* @__PURE__ */ new Map();
  return (e) => {
    var r;
    U(e);
    const o = JSON.stringify([e.year, e.month, e.day, e.latitude, e.longitude, (r = e.timeZoneId) != null ? r : null, e.timeZoneId ? null : e.timezone]);
    let i = t.get(o);
    return i || (i = b(e), t.set(o, i)), I(e, i, !0);
  };
}
export {
  O as createSolarIlluminationCalculator,
  N as solarIllumination
};
