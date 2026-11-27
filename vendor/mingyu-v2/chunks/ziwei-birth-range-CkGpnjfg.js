import { a as D } from "./birth-time-B877_aEw.js";
import { b as I, c as h, g as S } from "./civil-time-2-bieQ7Z.js";
const y = (e) => `${e.year}-${String(e.month).padStart(2, "0")}-${String(e.day).padStart(2, "0")}`, C = (e) => e === 23 ? 12 : Math.floor((e + 1) / 2);
async function A(e) {
  var g, z, v;
  if (e.clock.kind === "exact") throw new Error("精确出生不需要时段候选。");
  if (((g = e.calendar) != null ? g : "solar") !== "lunar" && e.leapMonth !== void 0) throw new Error("只有农历可指定闰月。");
  let f = { year: e.year, month: e.month, day: e.day };
  e.calendar === "lunar" && (f = D(e.year, e.month, e.day, e.leapMonth));
  const c = (z = e.timeZoneId) == null ? void 0 : z.trim();
  if (e.timeZoneId !== void 0 && !c) throw new Error("IANA 时区名不能为空。");
  const l = (v = e.timezone) != null ? v : 8;
  if (!Number.isInteger(l * 60)) throw new Error("当前排盘仅支持整分钟 UTC 偏移。");
  const n = I({ ...f, ...c ? { timeZoneId: c } : { timezone: l } });
  if (n.endUtcMs - n.startUtcMs > 49 * 36e5) throw new Error("无法确定当地出生日期的完整时间范围。");
  const E = c ? h(c) : () => l, x = e.timeStandard === "true-solar" ? (await import("./true-solar-B98BZutj.js")).trueSolarTime : void 0, u = e.clock.kind === "shichen" && e.clock.index !== 0 ? 2 * e.clock.index - 1 : 0, M = e.clock.kind !== "shichen" || e.clock.index === 12 ? 24 : e.clock.index === 0 ? 1 : u + 2, T = y(f), i = (t) => {
    const o = E(t);
    if (!Number.isInteger(o * 60) || o < -12 || o > 14) throw new Error("当前排盘仅支持 UTC-12 至 UTC+14 的整分钟偏移。");
    const r = S(new Date(t), o);
    if (y(r) !== T || r.hour < u || r.hour >= M || c && e.timezone !== void 0 && o !== e.timezone) return { key: "excluded", offset: o, local: r };
    const d = x ? x(new Date(t), e.longitude).effectiveTimestamp + (480 - o * 60) * 6e4 : t, a = S(new Date(d), o);
    return { key: `${o}:${y(a)}:${C(a.hour)}`, offset: o, local: r, corrected: a };
  }, w = [];
  let U = 0, m = n.startUtcMs, s = i(n.startUtcMs);
  const p = (t) => {
    s.corrected ? w.push({ startTimestamp: m, endTimestamp: t, endExclusive: !0, timezone: s.offset, localStart: s.local, correctedStart: s.corrected }) : U += (t - m) / 1e3;
  };
  for (let t = Math.min(n.startUtcMs + 6e4, n.endUtcMs - 1e3); ; t = Math.min(t + 6e4, n.endUtcMs - 1e3)) {
    let o = i(t);
    for (; o.key !== s.key; ) {
      let r = m / 1e3, d = t / 1e3;
      for (; d - r > 1; ) {
        const k = Math.floor((r + d) / 2);
        i(k * 1e3).key === s.key ? r = k : d = k;
      }
      const a = d * 1e3;
      p(a), m = a, s = i(a), o = i(t);
    }
    if (t === n.endUtcMs - 1e3) break;
  }
  if (p(n.endUtcMs), !w.length) throw new Error("指定当地日、时辰或时区偏移没有有效候选时刻。");
  return { source: {
    solarDate: T,
    startTimestamp: n.startUtcMs,
    endTimestamp: n.endUtcMs,
    endExclusive: !0,
    ...e.clock.kind === "shichen" ? { shichen: { index: e.clock.index, startHour: u, endHour: M, clock: "civil" } } : {},
    ...c ? { timeZoneId: c } : { timezone: l },
    ...c && e.timezone !== void 0 ? { requiredTimezone: e.timezone } : {},
    excludedSeconds: U
  }, segments: w };
}
export {
  A as ziweiBirthSegments
};
