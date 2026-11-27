import { b as v } from "./calendar-B2sdi6Qs.js";
import { s as g, a as f } from "./ephemeris-CPhXZSdD.js";
const w = [
  "冬至",
  "小寒",
  "大寒",
  "立春",
  "雨水",
  "惊蛰",
  "春分",
  "清明",
  "谷雨",
  "立夏",
  "小满",
  "芒种",
  "夏至",
  "小暑",
  "大暑",
  "立秋",
  "处暑",
  "白露",
  "秋分",
  "寒露",
  "霜降",
  "立冬",
  "小雪",
  "大雪"
], h = "节气计算步骤只证明目标黄经、采用历表、低阶模型求根和两者差值如何形成；不得把二分区间或输出小数位解释为观测级精度", R = "独立模型差值只用于核验采用历表没有明显偏离节气定义；不得用低阶模型覆盖采用历表，也不得据差值生成可信度百分比", U = "限制事实用于约束节气历表与独立太阳黄经核验可以支持的精度声明，不得被反向当作现实事件、吉凶或应期证据", J = "节气证据汇总只统计目标黄经、采用历表、独立低阶模型求根、差值核验与限制覆盖；不得按差值大小或数值位数生成可信度百分比、观测精度声明、现实吉凶或固定应期";
function j(t, e) {
  const o = v.fromIndex(t, e).getJulianDay().getSolarTime();
  return Date.UTC(
    o.getYear(),
    o.getMonth() - 1,
    o.getDay(),
    o.getHour(),
    o.getMinute(),
    o.getSecond()
  ) - 8 * 36e5;
}
function M(t, e) {
  if (!Number.isInteger(t) || t < 1900 || t > 2200)
    throw new Error("节气证据年份需在 1900-2200 之间。");
  if (!Number.isInteger(e) || e < 0 || e > 23)
    throw new Error("节气索引需为 0-23 的整数。");
  return y(t, e);
}
function y(t, e) {
  const o = w[e], r = (270 + e * 15) % 360, c = j(t, e), m = 18;
  let i = c - m * 36e5, a = c + m * 36e5, S = g(f(i), r);
  const b = g(f(a), r);
  if (S === 0) a = i;
  else if (b !== 0 && S * b > 0)
    throw new Error(`${t}年${o}初值附近未找到太阳黄经过零区间。`);
  const A = 1;
  let u = 0;
  for (; a - i > A * 1e3 && u < 64; ) {
    const s = Math.round((i + a) / 2), L = g(
      f(s),
      r
    );
    S * L <= 0 ? a = s : (i = s, S = L), u += 1;
  }
  const I = Math.round((i + a) / 2 / 1e3) * 1e3, $ = new Date(I).toISOString(), K = Math.abs(
    g(f(I), r)
  ), p = c, D = f(p), O = Math.abs(g(D, r)), d = new Date(p).toISOString(), _ = new Date(c).toISOString(), n = Number(((I - c) / 1e3).toFixed(3)), k = "排盘采用 tyme4ts 节气历表；另以前后 18 小时包围搜索，对 Meeus/NOAA 低阶太阳视黄经二分至 1 秒区间作独立核验", C = "节气定义采用太阳视运动每隔 15° 的回归黄经；太阳视黄经采用 Meeus/NOAA 低阶公式，tyme4ts 提供独立历表初值", N = [
    "Meeus/NOAA 低阶太阳公式适合民用历法级节气核验，但二分到 1 秒只表示数值求根区间，不等于观测级一秒精度。",
    "未接入实时 UT1、完整章动项或 JPL 高精度星历；保留与 tyme4ts 历表的差值。出生时间无法满足排盘精度要求时应拒绝进入排盘流程，不生成候选盘。"
  ], l = [
    {
      key: `solar-term:${t}:${e}:calculation:target`,
      stage: "目标黄经",
      status: "已计算",
      dependsOnStepKeys: [],
      inputs: { year: t, index: e, name: o },
      result: { targetLongitudeDegrees: r, isJie: e % 2 === 1 },
      promptText: `${o}按二十四节气序列定位目标回归黄经${r}°`,
      sources: ["二十四节气每隔15°回归黄经定义"],
      limitation: h
    },
    {
      key: `solar-term:${t}:${e}:calculation:adopted-table`,
      stage: "历表时刻",
      status: "已采用",
      dependsOnStepKeys: [`solar-term:${t}:${e}:calculation:target`],
      inputs: { year: t, index: e },
      result: {
        utcDateTime: d,
        utcTimestamp: p,
        solarLongitudeDegrees: Number(D.toFixed(8)),
        residualDegrees: Number(O.toFixed(8))
      },
      promptText: `排盘边界采用 tyme4ts 历表 UTC ${d}`,
      sources: ["tyme4ts 节气历表"],
      limitation: h
    },
    {
      key: `solar-term:${t}:${e}:calculation:model-root`,
      stage: "独立求根",
      status: "已计算",
      dependsOnStepKeys: [`solar-term:${t}:${e}:calculation:target`],
      inputs: { searchWindowHours: m, refinementToleranceSeconds: A, targetLongitudeDegrees: r },
      result: {
        modelRootUtcDateTime: $,
        refinementIterations: u,
        residualDegrees: Number(K.toFixed(8))
      },
      promptText: `Meeus/NOAA 低阶太阳视黄经在前后${m}小时窗口二分至${A}秒区间，独立求根为${$}`,
      sources: ["Meeus/NOAA 低阶太阳视黄经公式", "二分求根"],
      limitation: h
    },
    {
      key: `solar-term:${t}:${e}:calculation:comparison`,
      stage: "差值核验",
      status: "已计算",
      dependsOnStepKeys: [
        `solar-term:${t}:${e}:calculation:adopted-table`,
        `solar-term:${t}:${e}:calculation:model-root`
      ],
      inputs: { adoptedUtcDateTime: d, modelRootUtcDateTime: $ },
      result: { seedDifferenceSeconds: n },
      promptText: `独立模型与采用历表相差${n >= 0 ? "+" : ""}${n.toFixed(1)}秒`,
      sources: ["采用历表与独立低阶模型逐时刻比较"],
      limitation: h
    }
  ], T = {
    key: `solar-term:${t}:${e}:verification`,
    status: "已记录差值",
    adoptedStepKey: `solar-term:${t}:${e}:calculation:adopted-table`,
    modelStepKey: `solar-term:${t}:${e}:calculation:model-root`,
    seedDifferenceSeconds: n,
    promptText: `采用历表与独立低阶模型差值为${n >= 0 ? "+" : ""}${n.toFixed(1)}秒；排盘仍采用历表`,
    sources: ["tyme4ts 节气历表", "Meeus/NOAA 低阶太阳视黄经独立求根"],
    limitation: R
  }, F = [
    {
      key: `solar-term:${t}:${e}:limitation:numerical-root`,
      type: "数值求根精度",
      status: "适用",
      ownerFactKeys: [T.key],
      ownerStepKeys: [`solar-term:${t}:${e}:calculation:model-root`],
      promptText: N[0],
      sources: ["低阶太阳公式与二分求根精度说明"],
      limitation: U
    },
    {
      key: `solar-term:${t}:${e}:limitation:ephemeris`,
      type: "星历模型边界",
      status: "适用",
      ownerFactKeys: [T.key],
      ownerStepKeys: [
        `solar-term:${t}:${e}:calculation:adopted-table`,
        `solar-term:${t}:${e}:calculation:model-root`
      ],
      promptText: N[1],
      sources: ["UT1、章动项与高精度星历覆盖范围"],
      limitation: U
    }
  ], E = {
    key: `solar-term:${t}:${e}:evidence-summary`,
    status: "历表已采用并完成独立核验",
    factKeys: [
      ...l.map((s) => s.key),
      T.key,
      ...F.map((s) => s.key)
    ],
    calculationStepCount: l.length,
    verificationFactCount: 1,
    limitationFactCount: F.length,
    promptText: `${o}节气证据已采用历表并完成独立低阶模型核验；记录计算步骤${l.length}项、差值核验1项、限制${F.length}项`,
    sources: ["二十四节气目标黄经、采用历表、独立低阶太阳模型、差值与限制逐项汇总"],
    limitation: J
  };
  return {
    key: `solar-term:${t}:${e}:${o}`,
    status: "历表已采用并独立核验",
    name: o,
    index: e,
    isJie: e % 2 === 1,
    targetLongitudeDegrees: r,
    utcTimestamp: p,
    utcDateTime: d,
    julianDayUtc: Number((p / 864e5 + 24405875e-1).toFixed(9)),
    modelRootUtcTimestamp: I,
    modelRootUtcDateTime: $,
    solarLongitudeDegrees: Number(D.toFixed(8)),
    residualDegrees: Number(O.toFixed(8)),
    seedUtcDateTime: _,
    seedDifferenceSeconds: n,
    searchWindowHours: m,
    refinementToleranceSeconds: A,
    refinementIterations: u,
    method: k,
    source: C,
    calculationSteps: l,
    calculationChain: l.map((s) => s.promptText),
    verificationFact: T,
    summaryFact: E,
    limitations: N,
    limitationFacts: F,
    promptText: `节气交接证据：${o}定义为太阳回归黄经${r}°，排盘采用 tyme4ts 历表 UTC ${d}；该时刻按 Meeus/NOAA 低阶公式得视黄经${D.toFixed(6)}°，差目标${O.toFixed(6)}°。独立模型求根为${$}，与采用历表相差${n >= 0 ? "+" : ""}${n.toFixed(1)}秒，迭代${u}次。计算链：${l.map((s) => s.promptText).join(" → ")}。差值核验：${T.promptText}。证据汇总：${E.promptText}。方法：${k}。来源：${C}。限制：${N.join("；")}`
  };
}
function H(t) {
  if (!Number.isInteger(t) || t < 1900 || t > 2199)
    throw new Error("全年节气证据年份需在 1900-2199 之间。");
  return [
    ...Array.from({ length: 23 }, (e, o) => M(t, o + 1)),
    M(t + 1, 0)
  ];
}
function P(t, e) {
  const o = w.indexOf(t);
  if (o < 0) throw new Error(`无法识别节气 ${t}。`);
  return M(e, o);
}
function V(t, e) {
  const o = w.indexOf(t);
  if (o < 0) throw new Error(`无法识别节气 ${t}。`);
  return e === 2201 && o === 0 ? y(e, o) : M(e, o);
}
export {
  M as calculateSolarTermEvidence,
  H as calculateSolarTermsForYear,
  V as findCivilSolarTermEvidence,
  P as findSolarTermEvidence
};
