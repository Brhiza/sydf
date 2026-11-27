import { b as R } from "./calendar-B2sdi6Qs.js";
import { c as U, a as p } from "./civil-time-2-bieQ7Z.js";
const O = 36e5, f = 24 * O, d = 8 * O;
async function x(a, c, e, l = [0], w = [0, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]) {
  const E = /* @__PURE__ */ new Set([a, c]), y = (t) => {
    t > a && t < c && E.add(t);
  }, I = Math.floor((a + d) / f) * f - d, D = Math.floor((c - 1e3 + d) / f) * f - d;
  for (let t = I; t <= D; t += f) for (const r of w) y(t + r * O);
  if (e.timeStandard === "civil") {
    const t = e.timeZoneId ? U(e.timeZoneId) : () => e.timezone, r = (n) => {
      const i = t(n);
      if (!Number.isFinite(i) || i < -12 || i > 14 || Math.abs(i * 60 - Math.round(i * 60)) >= 1e-8) throw new Error("地方时区须为 UTC-12 至 UTC+14 的整分钟偏移。");
      return Math.round(i * 60) * 6e4;
    }, o = [a];
    let m = a, h = r(a);
    for (let n = Math.min(a + 6e4, c - 1e3); ; n = Math.min(n + 6e4, c - 1e3)) {
      const i = r(n);
      if (i !== h) {
        let g = m / 1e3, s = n / 1e3;
        for (; s - g > 1; ) {
          const u = Math.floor((g + s) / 2);
          r(u * 1e3) === h ? g = u : s = u;
        }
        const T = s * 1e3;
        o.push(T), y(T), h = i;
      }
      if (m = n, n === c - 1e3) break;
    }
    o.push(c);
    for (let n = 0; n < o.length - 1; n++) {
      const i = o[n], g = o[n + 1], s = r(i), T = Math.floor((i + s) / f) * f - s, u = Math.floor((g - 1e3 + s) / f) * f - s;
      for (let S = T; S <= u; S += f) for (const v of w) {
        const M = S + v * O;
        M > i && M < g && y(M);
      }
    }
  }
  if (e.timeStandard === "true-solar") {
    if (e.longitude === void 0) throw new Error("真太阳时必须提供经度。");
    const { trueSolarTime: t } = await import("./true-solar-B98BZutj.js"), r = (s) => t(new Date(s * 1e3), e.longitude).effectiveTimestamp, o = a / 1e3, m = c / 1e3 - 1, h = r(o), n = r(m), i = Math.floor((h + d) / f) * f - d, g = Math.floor((n + d) / f) * f - d;
    for (let s = i; s <= g; s += f) for (const T of w) {
      const u = s + T * O;
      if (u <= h || u > n) continue;
      let S = o, v = m;
      for (; v - S > 1; ) {
        const M = Math.floor((S + v) / 2);
        r(M) >= u ? v = M : S = M;
      }
      y(v * 1e3);
    }
  }
  const b = new Date(a + d).getUTCFullYear();
  for (const t of [b, b + 1]) for (let r = t === 1 ? 1 : 0; r < (t === 1e4 ? 1 : 24); r++) {
    const o = R.fromIndex(t, r).getJulianDay().getSolarTime(), m = p(o.getYear(), o.getMonth() - 1, o.getDay(), o.getHour() - 8, o.getMinute(), o.getSecond());
    for (const h of l) y(m + h * f);
  }
  return [...E].sort((t, r) => t - r);
}
function $(a, c) {
  const e = Date.parse(a.start), l = Date.parse(a.end);
  if (!Number.isSafeInteger(e) || !Number.isSafeInteger(l) || e % 1e3 || l % 1e3 || l <= e || l - e > 72e5) throw new Error(`${c}范围须为整秒、起点在前且不超过两小时的半开区间。`);
  return { start: e, end: l };
}
function k(a, c, e) {
  if (a && Object.keys(a).some((l) => c[l] !== a[l])) throw new Error(`${e}范围内的干支与所给四柱来源不一致。`);
}
async function C(a, c, e) {
  var y, I;
  const l = await x(a.start, a.end, c, e.termOffsetsDays, e.clockHours), w = [];
  let E;
  for (let D = 0; D < l.length - 1; D++) {
    const b = l[D], t = l[D + 1], r = await e.calculate(b), o = b === t - 1e3 ? r : await e.calculate(t - 1e3);
    (y = e.check) == null || y.call(e, r), (I = e.check) == null || I.call(e, o);
    const m = e.fingerprint(r);
    if (m !== e.fingerprint(o)) throw new Error(`${e.label}范围存在未覆盖的盘面边界，不能安全合并。`);
    const h = w.at(-1);
    h && E === m ? (h.endTimestamp = t, h.last = o) : (w.push({ startTimestamp: b, endTimestamp: t, endExclusive: !0, first: r, last: o }), E = m);
  }
  if (!w.length) throw new Error(`${e.label}范围没有有效分支。`);
  return w;
}
export {
  C as a,
  k as b,
  $ as p
};
