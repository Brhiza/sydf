import { b as I, e as S } from "./calendar-B2sdi6Qs.js";
import { b as F } from "./fortune-DWTL6lc-.js";
import { t as M, e as E } from "./pillars-C8OP5cue.js";
function Y(r, i, n) {
  if (!Number.isInteger(n) || n < 1900 || n > 2199) throw new Error("流月时间线年份须在 1900 至 2199 之间。");
  if (r.basis.precision !== "exact" || r.basis.utcTimestamp !== i.birthTimestamp) throw new Error("岁运与本命出生瞬时不一致。");
  const Z = I.fromIndex(n, 3), a = Array.from({ length: 13 }, (t, s) => {
    const c = Z.next(s * 2);
    return { name: c.getName(), timestamp: M(c) };
  }), T = a[0].timestamp, g = a[12].timestamp, m = Math.max(T, i.birthTimestamp), o = Math.min(g, i.cycles.at(-1).endTimestamp);
  if (m >= o) throw new Error("所选流年与出生后已计算的大运范围没有交集。");
  const u = [...new Set([m, o, ...a.map((t) => t.timestamp), ...i.cycles.map((t) => t.startTimestamp)].filter((t) => t >= m && t <= o))].sort((t, s) => t - s), x = r.pillars.day.gan, f = u.slice(0, -1).map((t, s) => {
    var b;
    const c = u[s + 1], l = a.findIndex((d) => d.timestamp > t) - 1, e = (b = i.cycles.find((d) => d.startTimestamp <= t && t < d.endTimestamp)) != null ? b : null, y = !!i.childhood && i.childhood.startTimestamp <= t && t < i.childhood.endTimestamp;
    if (l < 0 || l >= 12 || !e && !y) throw new Error("无法定位流月或大运区间。");
    const w = S(new Date(t)).ganzhi, p = E(w.year, x), h = E(w.month, x), v = [
      ...e ? [{ id: "dayun", ganZhi: e.ganZhi, pillar: e.pillar }] : [],
      { id: "year", ganZhi: p.ganZhi, pillar: p },
      { id: "month", ganZhi: h.ganZhi, pillar: h }
    ];
    return {
      startTimestamp: t,
      endTimestamp: c,
      endExclusive: !0,
      jie: a[l],
      nextJie: a[l + 1],
      cycle: e ? { index: e.index, ganZhi: e.ganZhi, startTimestamp: e.startTimestamp, endTimestamp: e.endTimestamp } : null,
      childhood: y,
      year: p,
      month: h,
      evidence: F(r.pillars, v)
    };
  });
  return {
    year: n,
    timezone: "UTC+08:00",
    yearStartTimestamp: T,
    yearEndTimestamp: g,
    startTimestamp: m,
    endTimestamp: o,
    endExclusive: !0,
    segments: f,
    limitation: "按北京时间立春年至下一立春，流月按交节切分；仅覆盖出生后已计算的大运范围。区间关系只涉及本命、大运、流年和流月，不代表整段内的流日、流时或现实事件。"
  };
}
export {
  Y as calculateFortuneYear
};
