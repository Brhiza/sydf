import { C } from "./calendar-B2sdi6Qs.js";
import { r as g, g as f, f as p } from "./civil-time-2-bieQ7Z.js";
const T = [1986, 1987, 1988, 1989, 1990, 1991], v = [
  { start: [1986, 5, 4, 3], end: [1986, 9, 14, 2] },
  { start: [1987, 4, 12, 3], end: [1987, 9, 13, 2] },
  { start: [1988, 4, 17, 3], end: [1988, 9, 11, 2] },
  { start: [1989, 4, 16, 3], end: [1989, 9, 17, 2] },
  { start: [1990, 4, 15, 3], end: [1990, 9, 16, 2] },
  { start: [1991, 4, 14, 3], end: [1991, 9, 15, 2] }
], m = 36e5;
function d(e, n, o, t, r = 0) {
  const u = { inDst: !1, offsetMinutes: 0, ambiguous: !1, nonexistent: !1 };
  if (!T.includes(e)) return u;
  const i = Date.UTC(e, n - 1, o, t, r);
  for (const { start: a, end: s } of v) {
    if (a[0] !== e) continue;
    const c = Date.UTC(a[0], a[1] - 1, a[2], a[3], 0), l = Date.UTC(s[0], s[1] - 1, s[2], s[3], 0);
    if (i >= c - m && i < c)
      return { inDst: !0, offsetMinutes: -60, ambiguous: !1, nonexistent: !0 };
    if (i >= c && i < l)
      return {
        inDst: !0,
        offsetMinutes: -60,
        ambiguous: i >= l - m,
        nonexistent: !1
      };
  }
  return u;
}
const D = "2057 年 9 月 28 日至 10 月 27 日的农历日期在当前历表与香港天文台预测中相差一天；新月接近午夜，相关排盘需按历表口径另行核对。", y = "2097 年 8 月 7 日至 9 月 4 日的农历日期因朔日新月贴近东八区午夜（仅约 15 秒差值），不同历表对初一所属公历日可能相差一天；相关排盘需按历表口径另行核对。";
function z(e) {
  return e === D || e === y;
}
function M(e) {
  if (e.year === 2057 && (e.month === 9 && e.day >= 28 || e.month === 10 && e.day <= 27))
    return D;
  if (e.year === 2097 && (e.month === 8 && e.day >= 7 || e.month === 9 && e.day <= 4))
    return y;
}
function A(e) {
  return M(f(new Date(e), 8));
}
const E = "出生时刻落于 1986–1991 年中国大陆历史夏令时区间（当前未启用夏令时校正）；若出生记录为当时夏令时钟表，实际标准北京时间应减 1 小时，可能影响时柱、起运或命宫，请核对后在设置中开启历史夏令时校正或选择中国标准时区。";
function x(e) {
  if (e.applyChinaDst || e.timeZoneId || e.timezone !== void 0 && e.timezone !== 8) return;
  let n = e.year, o = e.month, t = e.day;
  return e.calendar === "lunar" && ({ year: n, month: o, day: t } = w(e.year, e.month, e.day, e.leapMonth)), d(n, o, t, e.hour, e.minute).inDst ? E : void 0;
}
function w(e, n, o, t) {
  if (!Number.isInteger(n) || n < 1 || n > 12) throw new Error("农历月份须在 1 至 12 之间。");
  if (e === 2057 && !t && (n === 8 && o === 30 || n === 9))
    throw new Error("2057 年农历八月三十或九月的日期在不同历表中相差一天；请核对出生记录并使用公历日期。");
  const r = C.fromYmdHms(e, t ? -n : n, o, 12, 0, 0).getSolarTime();
  return { year: r.getYear(), month: r.getMonth(), day: r.getDay() };
}
function O(e) {
  var i, a, s;
  if (!e || !["solar", "lunar"].includes((i = e.calendar) != null ? i : "solar")) throw new Error("出生历法须为公历或农历。");
  if (!["civil", "true-solar"].includes((a = e.timeStandard) != null ? a : "civil")) throw new Error("未知出生时间标准。");
  if (e.calendar !== "lunar" && e.leapMonth !== void 0) throw new Error("只有农历可指定闰月。");
  if (e.timeStandard === "true-solar" ? e.longitude === void 0 : e.longitude !== void 0) throw new Error("真太阳时必须提供经度；民用时间不接受经度。");
  if (e.applyChinaDst) {
    if (e.timeZoneId) throw new Error("timeZoneId 已包含历史夏令时规则，不能同时启用 applyChinaDst。");
    if (e.timezone !== void 0 && e.timezone !== 8) throw new Error("中国历史夏令时校正仅适用于东八区钟表时间。");
  }
  let n = { year: e.year, month: e.month, day: e.day, hour: e.hour, minute: e.minute, second: e.second };
  e.calendar === "lunar" && (n = { ...w(e.year, e.month, e.day, e.leapMonth), hour: e.hour, minute: e.minute, second: e.second });
  const o = g({ ...n, timezone: (s = e.timezone) != null ? s : e.timeZoneId ? void 0 : 8, timeZoneId: e.timeZoneId });
  if (!Number.isInteger(o.timezone * 60)) throw new Error("当前排盘仅支持整分钟 UTC 偏移。");
  if (!e.applyChinaDst) return o;
  const t = d(n.year, n.month, n.day, n.hour, n.minute);
  if (t.nonexistent) throw new Error("该中国历史钟表时间处于夏令时跳时缺口，实际并不存在。");
  if (t.ambiguous) throw new Error("该中国历史钟表时间处于夏令时回拨重复时段，无法唯一定时。");
  if (!t.inDst) return { ...o, usedChinaDstCorrection: !1 };
  const r = o.utcTimestamp - m, u = f(new Date(r), 8);
  return {
    ...o,
    localTime: u,
    localDateTime: p(u),
    utcTimestamp: r,
    utcDateTime: new Date(r).toISOString(),
    usedChinaDstCorrection: !0
  };
}
async function Z(e, n) {
  if (e.timeStandard !== "true-solar") return { timestamp: n.utcTimestamp, correction: void 0 };
  const { trueSolarTime: o } = await import("./true-solar-B98BZutj.js"), t = o(new Date(n.utcTimestamp), e.longitude), r = t.longitudeCorrectionMinutes + 480 - n.timezone * 60;
  return {
    timestamp: t.effectiveTimestamp + (480 - n.timezone * 60) * 6e4,
    correction: { longitude: t.longitude, longitudeCorrectionMinutes: r, equationOfTimeMinutes: t.equationOfTimeMinutes, totalCorrectionMinutes: r + t.equationOfTimeMinutes }
  };
}
export {
  v as C,
  w as a,
  A as b,
  Z as c,
  x as d,
  z as i,
  M as l,
  O as r
};
