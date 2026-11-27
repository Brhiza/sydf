import { s as z } from "./json-value-BssMKh1L.js";
import { r as f, c as j } from "./birth-time-B877_aEw.js";
import { g as y, f as U } from "./civil-time-2-bieQ7Z.js";
function p(e) {
  return { name: e.name, utcTimestamp: e.utcTimestamp, utcDateTime: e.utcDateTime, residualDegrees: e.residualDegrees };
}
async function C(e) {
  var g, $, h, x;
  if (e.kind === "solar-term") {
    const { calculateSolarTermEvidence: c, calculateSolarTermsForYear: t } = await import("./solar-term-evidence-D2EQoP0Z.js"), l = (e.index === void 0 ? t(e.year) : [c(e.year, e.index)]).map((n) => ({
      name: n.name,
      index: n.index,
      isJie: n.isJie,
      targetLongitudeDegrees: n.targetLongitudeDegrees,
      utcTimestamp: n.utcTimestamp,
      utcDateTime: n.utcDateTime,
      modelRootUtcDateTime: n.modelRootUtcDateTime,
      modelDifferenceSeconds: n.seedDifferenceSeconds,
      adoptedLongitudeResidualDegrees: n.residualDegrees
    }));
    return { input: { calendar: e }, result: { kind: e.kind, terms: l }, limitations: [
      "排盘采用精密节气历表；太阳视黄经低阶模型仅作交叉核验，不覆盖历表。",
      "数值求根到秒不等于观测级精度；单项索引 0 为序列起点冬至，通常位于上一公历年。"
    ] };
  }
  if (e.kind === "moon-phase") {
    const { calculateCivilMoonPhaseEvidence: c } = await import("./moon-phase-evidence-Cjt6Pmyw.js"), t = c(Date.parse(e.at));
    return {
      input: { calendar: e },
      result: {
        kind: e.kind,
        utcDateTime: t.utcDateTime,
        julianDayUtc: t.julianDayUtc,
        sunLongitudeDegrees: t.sunLongitudeDegrees,
        moonLongitudeDegrees: t.moonLongitudeDegrees,
        phaseAngleDegrees: t.phaseAngleDegrees,
        elongationDegrees: t.elongationDegrees,
        illuminationFraction: t.illuminationFraction,
        waxing: t.waxing,
        eightPhaseName: t.eightPhaseName,
        approximateMoonAgeDays: t.approximateMoonAgeDays,
        previousPrincipalPhase: p(t.previousPrincipalPhase),
        nextPrincipalPhase: p(t.nextPrincipalPhase),
        ...t.currentPrincipalPhase ? { currentPrincipalPhase: p(t.currentPrincipalPhase) } : {}
      },
      limitations: ["日月地心位置来自 Caelus 星历；月龄为平均朔望月近似。", "前后四正月相为数值求根结果，不表示当地可见性或月食。"]
    };
  }
  if (e.kind === "true-solar") {
    const c = { ...e.birth, second: (g = e.birth.second) != null ? g : 0, timeStandard: "true-solar", longitude: e.longitude }, t = f(c), r = await j(c, t), l = y(new Date(r.timestamp), t.timezone), n = t.localTime, T = Math.sign(Date.UTC(l.year, l.month - 1, l.day) - Date.UTC(n.year, n.month - 1, n.day));
    return {
      input: { calendar: e },
      result: {
        kind: e.kind,
        utcDateTime: t.utcDateTime,
        localDateTime: t.localDateTime,
        timezone: t.timezone,
        timeZoneId: ($ = c.timeZoneId) != null ? $ : null,
        trueSolarDateTime: U(l),
        dayChange: T,
        shichenIndex: Math.floor((l.hour + 1) % 24 / 2),
        correction: r.correction
      },
      limitations: ["真太阳时由经度与均时差修正民用钟表，不改变实际 UTC 瞬时。", "固定时区不自动套用历史夏令时；IANA 重复时刻须用固定偏移消歧。", "没有提供真实经度时不能以所在地名称猜测。"]
    };
  }
  const o = { ...e.time, second: (h = e.time.second) != null ? h : 0 }, i = f(o), a = i.utcTimestamp;
  if (e.kind === "time-scales") {
    const { estimateDeltaTSeconds: c } = await import("./delta-t-BqCiCUI1.js"), t = new Date(a), r = t.getUTCFullYear(), l = Date.UTC(r, 0, 1), n = Date.UTC(r + 1, 0, 1), T = r + (a - l) / (n - l), P = c(T), D = a / 864e5 + 24405875e-1;
    return {
      input: { calendar: e },
      result: {
        kind: e.kind,
        localDateTime: i.localDateTime,
        timezone: i.timezone,
        timeZoneId: (x = o.timeZoneId) != null ? x : null,
        utcDateTime: i.utcDateTime,
        utcTimestamp: a,
        julianDayUtc: D,
        approximateJulianDayUt1: D,
        deltaTSeconds: P,
        approximateJulianDayTt: D + P / 86400
      },
      limitations: [
        "未读取实测 DUT1；以 UTC 近似 UT1，再使用 NASA/Espenak–Meeus 分段多项式估算 ΔT，所得 TT 仅为近似。",
        "历史日期使用推算的民用时间与 UTC；闰秒和历史授时细节未单独建模。"
      ]
    };
  }
  const { solarIllumination: u } = await import("./solar-illumination-CTXr6xoe.js"), s = u({
    timestamp: a,
    year: i.localTime.year,
    month: i.localTime.month,
    day: i.localTime.day,
    latitude: e.latitude,
    longitude: e.longitude,
    timezone: i.timezone,
    timeZoneId: o.timeZoneId
  }), { solarNoons: w } = await import("./solar-noon-oJtFK48M.js"), F = w(s.window.startUtcMs, s.window.endUtcMs, e.latitude, e.longitude, i.timezone, o.timeZoneId);
  return {
    input: { calendar: e },
    result: {
      kind: e.kind,
      utcDateTime: i.utcDateTime,
      localDateTime: i.localDateTime,
      timezone: i.timezone,
      latitude: e.latitude,
      longitude: e.longitude,
      ...s,
      apparentSolarNoons: F
    },
    limitations: [s.limitation, "视太阳正午为太阳上中天，极夜时不表示太阳可见。曙暮光、日出日落和太阳正午按当地民用日列出全部交点。"]
  };
}
function m(e) {
  return e.replace("T", " ").replace(/\.\d{3}Z$/u, " UTC").replace(/Z$/u, " UTC");
}
function d(e) {
  return e.replace("T", " ");
}
function I(e) {
  if (e.kind === "solar-term")
    return e.terms.map((i) => {
      const a = d(U(y(new Date(i.utcTimestamp), 8)));
      return `${i.index}. ${i.name}（${i.isJie ? "节" : "中气"}，太阳视黄经 ${i.targetLongitudeDegrees}°）：北京时间 ${a}｜${m(i.utcDateTime)}`;
    }).join(`
`);
  if (e.kind === "moon-phase")
    return [
      `观测瞬时：${m(e.utcDateTime)}（儒略日 ${e.julianDayUtc.toFixed(6)}）`,
      `月相状态：${e.eightPhaseName}（${e.waxing ? "盈" : "亏"}），月相角 ${e.phaseAngleDegrees.toFixed(2)}°，日月黄经差 ${e.elongationDegrees.toFixed(2)}°，月面照明 ${(e.illuminationFraction * 100).toFixed(2)}%，朔望月龄 ${e.approximateMoonAgeDays.toFixed(2)} 日`,
      `黄经位置：太阳 ${e.sunLongitudeDegrees.toFixed(4)}°，太阴 ${e.moonLongitudeDegrees.toFixed(4)}°`,
      `前后四正：前一四正 ${e.previousPrincipalPhase.name}（${m(e.previousPrincipalPhase.utcDateTime)}）${e.currentPrincipalPhase ? `；当前四正 ${e.currentPrincipalPhase.name}（${m(e.currentPrincipalPhase.utcDateTime)}）` : ""}；下一四正 ${e.nextPrincipalPhase.name}（${m(e.nextPrincipalPhase.utcDateTime)}）`
    ].join(`
`);
  if (e.kind === "true-solar")
    return [
      `当地民用时间：${d(e.localDateTime)}（UTC${e.timezone >= 0 ? "+" : ""}${e.timezone}${e.timeZoneId ? `，${e.timeZoneId}` : ""}）；真实瞬时 ${m(e.utcDateTime)}`,
      `真太阳时钟表：${d(e.trueSolarDateTime)}（跨日偏移：${e.dayChange === 0 ? "同日" : e.dayChange > 0 ? "进一日" : "退一日"}；对应时辰索引：${e.shichenIndex}）`,
      e.correction ? `修正明细：经度 ${e.correction.longitude}°，经度修正 ${e.correction.longitudeCorrectionMinutes.toFixed(3)} 分钟，均时差 ${e.correction.equationOfTimeMinutes.toFixed(3)} 分钟，合计修正 ${e.correction.totalCorrectionMinutes.toFixed(3)} 分钟` : ""
    ].filter(Boolean).join(`
`);
  if (e.kind === "time-scales")
    return [
      `当地民用时间：${d(e.localDateTime)}（UTC${e.timezone >= 0 ? "+" : ""}${e.timezone}${e.timeZoneId ? `，${e.timeZoneId}` : ""}）；${m(e.utcDateTime)}`,
      `儒略日（JD_UTC / 近似 JD_UT1）：${e.julianDayUtc.toFixed(8)}`,
      `地球自转参数估算 ΔT：${e.deltaTSeconds.toFixed(3)} 秒；近似地球力学时儒略日（JD_TT）：${e.approximateJulianDayTt.toFixed(8)}`
    ].join(`
`);
  const o = [e.sunriseSunset, e.civilTwilight, e.nauticalTwilight, e.astronomicalTwilight].map(
    (i) => `${i.name}（阈值 ${i.threshold}°）：${i.crossings.length ? i.crossings.map((a) => `${a.direction} ${d(a.localDateTime)}（UTC${a.timezone >= 0 ? "+" : ""}${a.timezone}）`).join("、") : i.status}`
  );
  return [
    `观测地时间：${d(e.localDateTime)}（UTC${e.timezone >= 0 ? "+" : ""}${e.timezone}），纬度 ${e.latitude}°，经度 ${e.longitude}°；昼夜状态：${e.daylight ? "白昼" : "夜晚"}`,
    `太阳几何高度角：${e.sun.geometricAltitudeDegrees.toFixed(3)}°，方位角：${e.sun.azimuthDegrees.toFixed(3)}°`,
    `视太阳正午（上中天）：${e.apparentSolarNoons.map((i) => `${d(i.localDateTime)}（${m(i.utcDateTime)}）`).join("、") || "无"}`,
    ...o
  ].join(`
`);
}
function k(e, o) {
  return { text: [
    `【历法与天文资料】
${I(e.result)}`,
    `【计算限制】
${e.limitations.join(`
`)}`,
    `【任务】
依据已计算资料回答；区分真实瞬时、当地钟表和近似模型，不补造未计算的位置或精度。`,
    `【问题】
${o}`
  ].join(`

`) };
}
async function A(e) {
  var u;
  const o = await C(e.calendar), i = ((u = e.question) == null ? void 0 : u.trim()) || "请解释这些历法与天文资料。";
  return { data: o, summary: { title: "历法与天文资料", lines: [{ "solar-term": "节气", "moon-phase": "月相", "time-scales": "天文时间尺度", "true-solar": "真太阳时", "solar-illumination": "太阳光照" }[o.result.kind]] }, prompt: k(o, i) };
}
async function M(e, o, i) {
  const a = await C(o.calendar);
  if (!z(e, a, 1e-9)) throw new Error("历法结果与保存的输入不一致。");
  return k(a, i);
}
export {
  A as calendarTool,
  M as promptForCalendar
};
