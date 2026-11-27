const s = (e) => String(e).padStart(2, "0");
function U(e, t, r = 1, o = 0, n = 0, i = 0) {
  const m = /* @__PURE__ */ new Date(0);
  return m.setUTCFullYear(e, t, r), m.setUTCHours(o, n, i, 0), m.getTime();
}
function T(e, t = "timezone") {
  if (!Number.isFinite(e) || e < -12 || e > 14) throw new Error(`${t} 需在 UTC-12 到 UTC+14 之间。`);
}
function A(e) {
  T(e);
  const t = Math.round(Math.abs(e) * 3600), r = Math.floor(t / 3600), o = Math.floor(t % 3600 / 60), n = t % 60;
  return `${e >= 0 ? "+" : "-"}${s(r)}:${s(o)}${n ? `:${s(n)}` : ""}`;
}
function w(e) {
  return `${String(e.year).padStart(4, "0")}-${s(e.month)}-${s(e.day)}T${s(e.hour)}:${s(e.minute)}:${s(e.second)}`;
}
function b(e) {
  if (!Number.isInteger(e.year) || e.year < 1 || e.year > 9999) throw new Error("公历年份需在 1-9999 之间。");
  if (!Number.isInteger(e.month) || e.month < 1 || e.month > 12) throw new Error("月份需在 1-12 之间。");
  const t = e.year % 4 === 0 && (e.year % 100 !== 0 || e.year % 400 === 0), r = e.month === 2 ? t ? 29 : 28 : [4, 6, 9, 11].includes(e.month) ? 30 : 31;
  if (!Number.isInteger(e.day) || e.day < 1 || e.day > r) throw new Error(`${e.year}年${e.month}月不存在第${e.day}日。`);
  if (![e.hour, e.minute, e.second].every(Number.isInteger) || e.hour < 0 || e.hour > 23 || e.minute < 0 || e.minute > 59 || e.second < 0 || e.second > 59) throw new Error("当地钟表时间需使用有效的 24 小时时分秒。");
}
function $(e) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: e, calendar: "gregory", numberingSystem: "latn", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  } catch {
    throw new RangeError(`无法识别 IANA 时区 ${e}。`);
  }
}
function y(e, t) {
  const r = Object.fromEntries(e.formatToParts(new Date(t)).filter((o) => o.type !== "literal").map((o) => [o.type, Number(o.value)]));
  return { year: r.year, month: r.month, day: r.day, hour: r.hour, minute: r.minute, second: r.second };
}
function d(e) {
  return U(e.year, e.month - 1, e.day, e.hour, e.minute, e.second);
}
function E(e, t) {
  return (d(y(e, t)) - Math.floor(t / 1e3) * 1e3) / 36e5;
}
function M(e) {
  if (!(e != null && e.trim())) throw new Error("IANA 时区名不能为空。");
  const t = $(e.trim());
  return (r) => {
    if (!Number.isFinite(r) || Number.isNaN(new Date(r).getTime())) throw new Error("历史时区参考时间不是有效日期。");
    return E(t, r);
  };
}
function l(e, t) {
  const r = d(e), o = /* @__PURE__ */ new Set();
  for (let n = -36; n <= 36; n++) o.add(E(t, r + n * 36e5));
  return [...o].map((n) => ({ offset: n, timestamp: r - n * 36e5 })).filter((n) => d(y(t, n.timestamp)) === r).sort((n, i) => n.timestamp - i.timestamp);
}
function S(e, t) {
  if (!(e instanceof Date) || Number.isNaN(e.getTime())) throw new Error("历史时区参考时间不是有效日期。");
  if (!(t != null && t.trim())) throw new Error("IANA 时区名不能为空。");
  return M(t)(e.getTime());
}
function F(e, t = 8) {
  if (!(e instanceof Date) || Number.isNaN(e.getTime())) throw new Error("参考时间不是有效日期。");
  T(t);
  const r = new Date(e.getTime() + t * 36e5);
  return { year: r.getUTCFullYear(), month: r.getUTCMonth() + 1, day: r.getUTCDate(), hour: r.getUTCHours(), minute: r.getUTCMinutes(), second: r.getUTCSeconds() };
}
function g(e) {
  var i;
  const t = { year: e.year, month: e.month, day: e.day, hour: e.hour, minute: e.minute, second: e.second };
  b(t), e.timezone !== void 0 && T(e.timezone);
  const r = (i = e.timeZoneId) == null ? void 0 : i.trim();
  if (e.timeZoneId !== void 0 && !r) throw new Error("IANA 时区名不能为空。");
  let o = e.timezone, n;
  if (r) {
    const m = l(t, $(r));
    if (!m.length) throw new Error(`${r} 的当地钟表时间 ${w(t)} 不存在，通常由夏令时跳时造成。`);
    if (m.length > 1 && o === void 0) throw new Error(`${r} 的当地钟表时间 ${w(t)} 存在夏令时回拨歧义，请同时提供与原始记录一致的 timezone 固定偏移。`);
    const c = o === void 0 ? m[0] : m.find((h) => Math.abs(h.offset - o) <= 1e-6);
    if (!c) throw new Error(`timezone 固定偏移 UTC${A(o)} 与 ${r} 在该当地时刻的历史偏移不一致。`);
    o = c.offset, n = c.timestamp;
  } else {
    if (o === void 0) throw new Error("timezone 与 timeZoneId 至少需要提供一项。");
    n = d(t) - o * 36e5;
  }
  return { localTime: t, localDateTime: w(t), timezone: o, ...r ? { timeZoneId: r } : {}, utcTimestamp: n, utcDateTime: new Date(n).toISOString() };
}
function D(e) {
  var C, z, N;
  const t = { year: e.year, month: e.month, day: e.day, hour: 0, minute: 0, second: 0 };
  b(t);
  const r = (C = e.timeZoneId) == null ? void 0 : C.trim();
  if (!r) return g({ ...t, timezone: e.timezone });
  const o = $(r), n = l(t, o);
  if (n.length) return g({ ...t, timeZoneId: r, timezone: (z = e.timezone) != null ? z : n[0].offset });
  const i = (a) => a.year * 1e4 + a.month * 100 + a.day, m = i(t), c = d(t);
  let h = c - 36 * 36e5, f = c + 36 * 36e5;
  for (; f - h > 1e3; ) {
    const a = h + Math.floor((f - h) / 2e3) * 1e3;
    i(y(o, a)) < m ? h = a : f = a;
  }
  const u = y(o, f);
  if (i(u) !== m) throw new Error(`${r} 的当地公历日 ${e.year}-${s(e.month)}-${s(e.day)} 整日不存在。`);
  return g({ ...u, timeZoneId: r, timezone: (N = e.timezone) != null ? N : E(o, f) });
}
function I(e) {
  const t = e.timeZoneId ? { timeZoneId: e.timeZoneId } : { timezone: e.timezone }, r = D({ year: e.year, month: e.month, day: e.day, ...t }).utcTimestamp;
  for (let o = 1; o <= 3; o++) {
    const n = new Date(U(e.year, e.month - 1, e.day + o));
    try {
      const i = D({ year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate(), ...t }).utcTimestamp;
      if (i <= r) throw new Error("当地日期终点必须晚于起点。");
      return { startUtcMs: r, endUtcMs: i, endExclusive: !0 };
    } catch (i) {
      if (!(i instanceof Error) || !i.message.includes("整日不存在")) throw i;
    }
  }
  throw new Error("无法确定当地民用日的终点。");
}
export {
  U as a,
  I as b,
  M as c,
  D as d,
  A as e,
  w as f,
  F as g,
  S as h,
  T as i,
  g as r
};
