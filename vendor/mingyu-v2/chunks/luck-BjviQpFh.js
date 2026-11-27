import { c as P, k as Y, v as A, F } from "./calendar-B2sdi6Qs.js";
import { a as H, g as k } from "./civil-time-2-bieQ7Z.js";
function J(t) {
  return k(new Date(t), 8);
}
function y(t) {
  return H(t.year, t.month - 1, t.day, t.hour - 8, t.minute, t.second);
}
function M(t, a) {
  const e = t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0);
  return a === 2 ? e ? 29 : 28 : [4, 6, 9, 11].includes(a) ? 30 : 31;
}
function E(t, a) {
  const e = t.year + a;
  if (!Number.isInteger(a) || e < 1 || e > 9999) throw new RangeError("大运日期超出支持的公历年份。");
  return { ...t, year: e, day: Math.min(t.day, M(e, t.month)) };
}
function L(t) {
  return { year: t.getYear(), month: t.getMonth(), day: t.getDay(), hour: t.getHour(), minute: t.getMinute(), second: t.getSecond() };
}
function O(t, a, e, n, g, f) {
  let h = t.minute + f, c = t.hour + g + Math.floor(h / 60);
  h %= 60;
  let m = t.day + n + Math.floor(c / 24);
  c %= 24;
  const i = (t.year + a) * 12 + (t.month - 1) + e;
  let o = Math.floor(i / 12), s = i % 12 + 1, l = M(o, s);
  for (; m > l; )
    m -= l, s += 1, s > 12 && (s = 1, o += 1), l = M(o, s);
  return { year: o, month: s, day: m, hour: c, minute: h, second: t.second };
}
function _(t, a, e) {
  var C, x;
  if (!Number.isSafeInteger(t) || t % 1e3 !== 0 || !Number.isFinite(new Date(t).getTime())) throw new Error("十年大运须提供整秒的有效出生瞬时。");
  if (a !== "male" && a !== "female") throw new Error("十年干支大运需要提供性别，以确定顺逆行。");
  const n = J(t), g = P.fromYmdHms(n.year, n.month, n.day, n.hour, n.minute, n.second), f = Y(n.year, n.month, n.day, n.hour, n.minute, n.second), h = (C = e == null ? void 0 : e.yearStem) != null ? C : f.year[0], c = (x = e == null ? void 0 : e.monthPillar) != null ? x : f.month;
  A(c);
  const m = ["甲", "丙", "戊", "庚", "壬"].includes(h), i = a === "male" ? m : !m;
  let o = g.getTerm();
  o.isJie() || (o = o.next(-1)), i && (o = o.next(2));
  const s = L(o.getJulianDay().getSolarTime()), l = y(s);
  let r = Math.abs(l - t) / 1e3;
  const w = Math.trunc(r / 259200);
  r %= 259200;
  const S = Math.trunc(r / 21600);
  r %= 21600;
  const T = Math.trunc(r / 720);
  r %= 720;
  const p = Math.trunc(r / 30);
  r %= 30;
  const D = r * 2, I = { years: w, months: S, days: T, hours: p, minutes: D }, d = O(n, w, S, T, p, D), N = Array.from({ length: 12 }, (R, u) => ({
    index: u,
    ganZhi: F(c, i ? u + 1 : -u - 1),
    startTimestamp: y(E(d, u * 10)),
    endTimestamp: y(E(d, (u + 1) * 10)),
    endExclusive: !0
  }));
  return {
    birth: n,
    direction: i ? "forward" : "backward",
    monthPillar: c,
    startAge: I,
    term: { name: o.getName(), timestamp: l },
    firstTimestamp: y(d),
    cycles: N
  };
}
export {
  y as a,
  J as b,
  _ as c,
  E as s
};
