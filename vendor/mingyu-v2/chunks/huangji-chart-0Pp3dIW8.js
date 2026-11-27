import { s as we } from "./json-value-BssMKh1L.js";
import { r as Pe, f as Ze } from "./prompt-selection-BmH-jNex.js";
import { b as Ge, f as Je } from "./situation-digest-B3lJx-Uw.js";
import { h as ke } from "./ziwei-DHrjizXe.js";
import { h as ee } from "./huangji-hexagrams-DYOHfWJH.js";
import { b as Ie, j as qe, e as Ye } from "./calendar-B2sdi6Qs.js";
import { i as ge, e as Q, r as P, f as Ce, h as Xe, g as We, d as Ve, a as Ke } from "./civil-time-2-bieQ7Z.js";
import { p as Qe, a as ea, b as aa } from "./divination-range-D0FMS2YL.js";
const na = "甲乙丙丁戊己庚辛壬癸", he = [..."子丑寅卯辰巳午未申酉戌亥"], ye = Array.from({ length: 60 }, (e, n) => na[n % 10] + he[n % 12]), Ne = {
  乾: "乾为天",
  兑: "兑为泽",
  离: "离为火",
  震: "震为雷",
  巽: "巽为风",
  坎: "坎为水",
  艮: "艮为山",
  坤: "坤为地"
}, ve = {
  乾: "姤",
  坤: "复",
  离: "革",
  坎: "蒙"
};
function R(e) {
  const n = Ne[e], a = ee.find(
    (t) => n ? t.name === n : t.name.endsWith(e)
  );
  if (!a) throw new Error(`缺少皇极经世卦象资料：${e}。`);
  return a;
}
function U(e) {
  const n = ee.find((a) => a.binarySymbol === e);
  if (!n) throw new Error(`缺少皇极经世卦画资料：${e}。`);
  return n;
}
function Z(e) {
  const n = Object.entries(Ne).find(([, a]) => a === e.name);
  return (n == null ? void 0 : n[0]) || e.name.slice(2);
}
function b(e) {
  return {
    id: e.id,
    name: e.name,
    shortName: Z(e),
    symbol: e.symbol,
    upper: e.upper,
    lower: e.lower,
    judgment: e.description
  };
}
function Te(e) {
  return [
    e[3],
    e[4],
    e[5],
    e[0],
    e[1],
    e[2]
  ];
}
function L(e) {
  return `${e.slice(3, 6).join("")}${e.slice(0, 3).join("")}`;
}
const z = Object.freeze({
  model: "先天圆图值年卦通行排法",
  yuanStartYear: -67017,
  annualAnchorYear: 1984,
  annualAnchorHexagram: "鼎",
  calendar: "公元纪年（无公元0年）"
}), v = Object.freeze([
  "复",
  "颐",
  "屯",
  "益",
  "震",
  "噬嗑",
  "随",
  "无妄",
  "明夷",
  "贲",
  "既济",
  "家人",
  "丰",
  "革",
  "同人",
  "临",
  "损",
  "节",
  "中孚",
  "归妹",
  "睽",
  "兑",
  "履",
  "泰",
  "大畜",
  "需",
  "小畜",
  "大壮",
  "大有",
  "夬",
  "姤",
  "大过",
  "鼎",
  "恒",
  "巽",
  "井",
  "蛊",
  "升",
  "讼",
  "困",
  "未济",
  "解",
  "涣",
  "蒙",
  "师",
  "遁",
  "咸",
  "旅",
  "小过",
  "渐",
  "蹇",
  "艮",
  "谦",
  "否",
  "萃",
  "晋",
  "豫",
  "观",
  "比",
  "剥"
]), ie = 2160, se = 360, ce = 60, me = 10, ta = 129600, de = 10800;
function H(e) {
  if (!Number.isSafeInteger(e) || e === 0)
    throw new Error("公元纪年必须是非零安全整数。");
  return e > 0 ? e : e + 1;
}
function G(e) {
  if (!Number.isSafeInteger(e)) throw new Error("内部年份超出安全整数范围。");
  const n = e > 0 ? e : e - 1;
  if (!Number.isSafeInteger(n)) throw new Error("公元年份超出安全整数范围。");
  return n;
}
function J(e) {
  return e < 0 ? `公元前${Math.abs(e)}年` : `公元${e}年`;
}
function De(e, n) {
  return (e % n + n) % n;
}
function le(e, n) {
  if (!Number.isInteger(n) || n < 1 || n > 6) throw new Error("变爻必须介于1至6。");
  const a = Te(e.binarySymbol);
  return a[n - 1] = a[n - 1] === "1" ? "0" : "1", U(L(a));
}
function oa(e) {
  const n = Z(e), a = ve[n];
  return a ? R(a) : e;
}
function q(e, n, a, t, o) {
  var r;
  return {
    hexagram: b(e),
    startYear: G(n),
    endYear: G(n + a - 1),
    durationYears: a,
    ...t ? { derivedFrom: Z(t) } : {},
    ...o ? {
      changedLine: o,
      ...(r = t == null ? void 0 : t.yaoCi) != null && r[o - 1] ? { changedLineText: t.yaoCi[o - 1] } : {}
    } : {}
  };
}
function ra(e) {
  const n = Te(e.binarySymbol), a = [n[1], n[2], n[3], n[2], n[3], n[4]], t = n.map((r) => r === "1" ? "0" : "1"), o = [...n].reverse();
  return {
    mutual: b(U(L(a))),
    opposite: b(U(L(t))),
    reversed: b(U(L(o)))
  };
}
function be(e) {
  const n = H(e), a = H(z.yuanStartYear), t = n - a;
  if (!Number.isSafeInteger(t)) throw new Error("纪元差值超出安全整数范围。");
  if (t < 0)
    throw new Error(
      `year 不能早于${J(z.yuanStartYear)}。`
    );
  const o = De(t, ta), r = n - o, i = Math.floor(o / de) + 1, c = r + (i - 1) * de, d = Math.floor(o / ie), s = R(v[d]), m = r + d * ie, h = n - m, g = Math.floor(h / se) + 1, x = le(s, g), S = m + (g - 1) * se, I = n - S, E = Math.floor(I / ce) + 1, Y = le(x, E), w = oa(Y), l = S + (E - 1) * ce, y = n - l, f = Math.floor(y / me) + 1, u = le(w, f), D = l + (f - 1) * me, $ = Z(w), p = v.indexOf(
    $
  );
  if (p < 0) throw new Error(`值年卦序缺少六十年统卦：${$}。`);
  const ae = v[(p + y) % v.length], C = R(ae), Be = n - H(z.annualAnchorYear), Se = ye[De(Be, ye.length)], ne = q(
    s,
    m,
    ie
  ), te = q(
    x,
    S,
    se,
    s,
    g
  ), oe = {
    ...q(
      w,
      l,
      ce,
      x,
      E
    ),
    ...Y.id !== w.id ? { normalizedFrom: Z(Y) } : {}
  }, re = q(
    u,
    D,
    me,
    w,
    f
  ), _ = { ...b(C), year: e, ganzhi: Se };
  return {
    model: z,
    hui: {
      indexInYuan: i,
      branch: he[i - 1],
      startYear: G(c),
      endYear: G(c + de - 1)
    },
    hexagrams: { governing: ne, yun: te, sixtyYear: oe, decade: re, annual: _ },
    relatedHexagrams: ra(C),
    reading: {
      headline: `${J(e)}（${Se}）值年卦为${_.name}`,
      cycleContext: `${he[i - 1]}会，${ne.hexagram.shortName}统卦、${te.hexagram.shortName}运卦、${oe.hexagram.shortName}六十年统卦、${re.hexagram.shortName}十年卦`,
      annualFocus: `${_.upper}上${_.lower}下；卦辞：${_.judgment}`,
      interpretationOrder: [
        `以${_.shortName}值年卦为目标年的主要取象`,
        `以${re.hexagram.shortName}十年卦和${oe.hexagram.shortName}六十年统卦说明当前阶段`,
        `以${te.hexagram.shortName}运卦和${ne.hexagram.shortName}统卦说明长期背景`,
        "以互卦、错卦、综卦补充过程、对照与换位观察"
      ]
    }
  };
}
function ia(e) {
  var m;
  const n = (m = e == null ? void 0 : e.hexagrams) == null ? void 0 : m.annual, a = ee.find((h) => h.id === (n == null ? void 0 : n.id));
  if (!n || !a) throw new Error("值年卦资料无效。");
  const t = a.upper === a.lower ? a.upper : a.name.slice(2);
  if (n.name !== a.name || n.shortName !== t || n.upper !== a.upper || n.lower !== a.lower)
    throw new Error("值年卦名称与卦画资料不一致。");
  const o = [...a.binarySymbol].filter((h) => h === "1").length, r = 6 - o, i = a.binarySymbol[3] === "1", c = i ? "复至乾的阳半周" : "姤至坤的阴半周";
  let d, s;
  return t === "乾" ? (d = "极盛防变", s = "六爻纯阳，处于圆图阳半周终点，取阳极阴生之象") : t === "坤" || t === "剥" ? (d = "剥极将生", s = t === "坤" ? "六爻纯阴，处于圆图阴半周终点，取阴极阳生之象" : "五阴在下、一阳在上，处于圆图阴半周近末，取剥尽而复之象") : (d = i ? "阳息进取" : "阴长阳消", s = `初爻为${i ? "阳" : "阴"}，属于${c}，取${i ? "阳息" : "阳消阴长"}之象`), {
    phase: d,
    yangLineCount: o,
    yinLineCount: r,
    trendNature: s,
    summary: `圆图消息：值年${t}卦为${o}阳${r}阴；${s}。`
  };
}
const T = Object.freeze({
  shi: 30,
  yun: 360,
  hui: 10800,
  yuan: 129600
}), sa = [
  {
    title: "《皇极经世》",
    scope: "元、会、运、世的层级周期框架。"
  },
  {
    title: "蔡元定《皇极经世指要》",
    scope: "一元消长之数及元会运世换算的传统整理。"
  },
  {
    title: "先天六十四卦圆图值年卦通行排法",
    scope: "会内统卦、运卦、六十年统卦、十年卦和值年卦的层级推演。"
  },
  {
    title: "《皇极经世书绪言》卷一、卷三",
    scope: "子半时段及月日时分直卦的经纬层级思路。"
  }
];
function A(e, n) {
  if (!Number.isSafeInteger(e))
    throw new Error(`${n}必须是安全范围内的整数。`);
}
function Ae(e, n) {
  if (A(e, n), e < 0) throw new Error(`${n}不能小于 0。`);
}
function M(e, n, a) {
  const t = e + n;
  return A(t, a), t;
}
function ca(e) {
  if (!e || typeof e != "object") throw new Error("皇极经世输入不能为空。");
  const n = e.year !== void 0, a = e.elapsedYears !== void 0;
  if (e.epochYear === void 0) {
    if (!n || a)
      throw new Error("通行公元值年卦模式必须只提供 year。");
    A(e.year, "year");
    const o = H(e.year), r = H(z.yuanStartYear), i = o - r;
    if (A(i, "纪元差值"), i < 0)
      throw new Error(
        `year 不能早于${J(z.yuanStartYear)}。`
      );
    return {
      mode: "通行公元年",
      calendar: "公元纪年（无公元0年）",
      epochYear: z.yuanStartYear,
      year: e.year,
      elapsedYears: i,
      axisEpochYear: r,
      axisYear: o,
      standardMode: !0
    };
  }
  if (A(e.epochYear, "epochYear"), n === a)
    throw new Error("year 与 elapsedYears 必须且只能提供一个。");
  if (a) {
    Ae(e.elapsedYears, "elapsedYears");
    const o = M(e.epochYear, e.elapsedYears, "目标年坐标");
    return {
      mode: "已过年数",
      calendar: "整数坐标",
      epochYear: e.epochYear,
      year: o,
      elapsedYears: e.elapsedYears,
      axisEpochYear: e.epochYear,
      axisYear: o,
      standardMode: !1
    };
  }
  A(e.year, "year");
  const t = e.year - e.epochYear;
  if (A(t, "纪元差值"), t < 0) throw new Error("year 不能早于 epochYear。");
  return {
    mode: "年坐标",
    calendar: "整数坐标",
    epochYear: e.epochYear,
    year: e.year,
    elapsedYears: t,
    axisEpochYear: e.epochYear,
    axisYear: e.year,
    standardMode: !1
  };
}
function X(e, n, a) {
  return { startYear: e, endYear: M(e, n - 1, `${a}结束年`) };
}
function W(e, n, a, t) {
  const o = n - e.startYear;
  if (Ae(o, `${t}内已过年数`), o >= a || n > e.endYear)
    throw new Error(`${t}进度超出当前周期范围。`);
  const r = o + 1;
  return {
    currentYearIndex: r,
    completedYears: o,
    remainingYearsAfterCurrent: a - r,
    nextCycleStartYear: M(e.endYear, 1, `下一${t}开始年`)
  };
}
function V(e) {
  const n = ca(e), a = n.elapsedYears, t = Math.floor(a / T.yuan), o = a % T.yuan, r = Math.floor(o / T.hui) + 1, i = Math.floor(o / T.yun) + 1, c = Math.floor(o % T.hui / T.yun) + 1, d = Math.floor(o / T.shi) + 1, s = Math.floor(o % T.yun / T.shi) + 1, m = o % T.shi + 1, h = M(
    n.axisEpochYear,
    t * T.yuan,
    "元开始年"
  ), g = M(h, (r - 1) * T.hui, "会开始年"), x = M(
    h,
    (i - 1) * T.yun,
    "运开始年"
  ), S = M(
    h,
    (d - 1) * T.shi,
    "世开始年"
  ), I = X(h, T.yuan, "元"), E = X(g, T.hui, "会"), Y = X(x, T.yun, "运"), w = X(S, T.shi, "世"), l = (p) => n.standardMode ? G(p) : p, y = (p) => ({
    startYear: l(p.startYear),
    endYear: l(p.endYear)
  }), f = (p) => ({
    ...p,
    nextCycleStartYear: l(p.nextCycleStartYear)
  }), u = n.standardMode ? be(n.year) : void 0;
  return {
    input: {
      mode: n.mode,
      calendar: n.calendar,
      epochYear: n.epochYear,
      year: n.year,
      elapsedYears: n.elapsedYears
    },
    position: {
      yuan: {
        indexFromEpoch: t + 1,
        ...y(I)
      },
      hui: {
        indexInYuan: r,
        ...y(E)
      },
      yun: {
        indexInYuan: i,
        indexInHui: c,
        ...y(Y)
      },
      shi: {
        indexInYuan: d,
        indexInYun: s,
        ...y(w)
      },
      year: {
        coordinate: n.year,
        indexInShi: m,
        indexInYuan: o + 1
      }
    },
    progress: {
      yuan: f(
        W(I, n.axisYear, T.yuan, "元")
      ),
      hui: f(
        W(E, n.axisYear, T.hui, "会")
      ),
      yun: f(
        W(Y, n.axisYear, T.yun, "运")
      ),
      shi: f(
        W(w, n.axisYear, T.shi, "世")
      )
    },
    conversion: {
      yearsPerShi: 30,
      shiPerYun: 12,
      yearsPerYun: 360,
      yunPerHui: 30,
      yearsPerHui: 10800,
      huiPerYuan: 12,
      yearsPerYuan: 129600
    },
    calculationChain: u ? [
      `${J(n.year)}距本元起点已过${o}年，位于第${r}会（${u.hui.branch}会）`,
      `${u.hexagrams.governing.hexagram.shortName}统卦第${u.hexagrams.yun.changedLine}爻变为${u.hexagrams.yun.hexagram.shortName}运卦`,
      u.hexagrams.sixtyYear.normalizedFrom ? `${u.hexagrams.yun.hexagram.shortName}运卦第${u.hexagrams.sixtyYear.changedLine}爻变为${u.hexagrams.sixtyYear.normalizedFrom}卦，再依六十卦圆图顺取${u.hexagrams.sixtyYear.hexagram.shortName}六十年统卦` : `${u.hexagrams.yun.hexagram.shortName}运卦第${u.hexagrams.sixtyYear.changedLine}爻变为${u.hexagrams.sixtyYear.hexagram.shortName}六十年统卦`,
      `${u.hexagrams.sixtyYear.hexagram.shortName}六十年统卦第${u.hexagrams.decade.changedLine}爻变为${u.hexagrams.decade.hexagram.shortName}十年卦；本年轮值${u.hexagrams.annual.shortName}卦`
    ] : [
      `${n.year} - ${n.epochYear} = ${a}（距纪元已过年数）`,
      `${a} ÷ 129600 定位第 ${t + 1} 元，本元内偏移 ${o} 年`,
      `本元第 ${r} 会、第 ${i} 运、第 ${d} 世`,
      `本运第 ${s} 世，本世第 ${m} 年`
    ],
    sources: sa.map((p) => ({ ...p })),
    limitations: u ? [
      "值年卦描述年度公共时势取象，个人事项需结合现实背景分析。",
      "公元纪年按无公元0年的连续年序换算，跨公元前后边界时已作校正。"
    ] : [
      "结果使用整数年坐标，不自动解释为公元、民国或其他历史纪年。",
      "纪元由调用方明确提供；更换纪元会改变全部元会运世位置。",
      "自定义纪元模式只计算元会运世位置，不附通行值年卦。"
    ],
    ...u ? { forecast: u, eraTrend: ia(u) } : {}
  };
}
const ma = 864e5;
function da(e) {
  const n = e.getJulianDay().getSolarTime(), a = /* @__PURE__ */ new Date(0);
  return a.setUTCFullYear(n.getYear(), n.getMonth() - 1, n.getDay()), a.setUTCHours(n.getHour(), n.getMinute(), n.getSecond(), 0), a.getTime() - 8 * 36e5;
}
const la = [
  "子",
  "丑",
  "寅",
  "卯",
  "辰",
  "巳",
  "午",
  "未",
  "申",
  "酉",
  "戌",
  "亥"
];
function F(e, n) {
  if (!Number.isInteger(n) || n < 1 || n > 6) throw new Error("变爻必须介于1至6。");
  const a = R(e.shortName), t = Te(a.binarySymbol);
  return t[n - 1] = t[n - 1] === "1" ? "0" : "1", {
    ...b(U(L(t))),
    derivedFrom: e.shortName,
    changedLine: n
  };
}
function ua(e) {
  const n = ve[e.shortName] || e.shortName, a = v.indexOf(
    n
  );
  if (a < 0) throw new Error(`先天六十卦序缺少${e.shortName}卦。`);
  return a;
}
function ha(e, n) {
  if (!Number.isInteger(n) || n < 0 || n >= 60)
    throw new Error("皇极六十卦序偏移必须介于0至59。");
  const a = ua(e), t = v[a], o = v[(a + n) % 60];
  return {
    ...b(R(o)),
    derivedFrom: e.shortName,
    sequenceOffset: n,
    sequenceStart: t
  };
}
function N(e) {
  return String(e).padStart(2, "0");
}
function ze(e) {
  return new Date(e.getTime() + 480 * 60 * 1e3);
}
function Me(e) {
  const n = e.getUTCFullYear(), a = e.getUTCMonth() + 1, t = e.getUTCDate(), o = e.getUTCHours(), r = e.getUTCMinutes(), i = e.getUTCSeconds(), c = e.getUTCMilliseconds();
  return `${n}-${N(a)}-${N(t)} ${N(o)}:${N(r)}:${N(i)}${c ? `.${String(c).padStart(3, "0")}` : ""}`;
}
function He(e, n = e) {
  const a = ze(e), t = a.getUTCFullYear(), o = a.getUTCMonth() + 1, r = a.getUTCDate(), i = a.getUTCHours(), c = a.getUTCMinutes(), d = a.getUTCSeconds(), s = n.getTime(), m = [];
  for (const y of [t, t + 1]) {
    const f = y === 1 ? 1 : 0, u = y === t ? 23 : 1;
    for (let D = f; D <= u; D += 1) {
      const $ = Ie.fromIndex(y, D);
      m.push({
        forecastYear: y,
        index: D,
        name: $.getName(),
        utcTimestamp: da($)
      });
    }
  }
  const h = m.filter((y) => y.utcTimestamp <= s).sort((y, f) => f.utcTimestamp - y.utcTimestamp)[0];
  if (!h) throw new Error("无法定位起盘时间所属的皇极节气。");
  const g = Math.floor((s - h.utcTimestamp) / ma) + 1, x = Math.max(1, Math.min(g, 15)), S = h.index * 15 + x, I = Math.floor((S - 1) / 30) + 1, E = (S - 1) % 30 + 1, Y = Math.floor(i / 4) + 1, w = (Y - 1) * 4, l = Y * 4;
  return {
    dateTime: Me(a),
    timezone: "北京时间（UTC+8）",
    year: t,
    month: o,
    day: r,
    hour: i,
    minute: c,
    second: d,
    forecastYear: h.forecastYear,
    activeSolarTerm: h.name,
    actualDayInSolarTerm: g,
    mappedDayInSolarTerm: x,
    monthIndex: I,
    monthBranch: la[I - 1],
    dayOfMonth: E,
    dayOfYear: S,
    hourSegment: Y,
    hourRange: `${N(w)}:00—${N(l)}:00`
  };
}
function ya(e, n) {
  if (!(e instanceof Date) || Number.isNaN(e.getTime()))
    throw new Error("皇极经世年月日时起盘时间不是有效日期。");
  if (n !== void 0 && (!(n instanceof Date) || Number.isNaN(n.getTime())))
    throw new Error("皇极经世实际占时不是有效日期。");
  const a = He(e, n), t = n ? Me(ze(n)) : void 0, r = be(a.forecastYear).hexagrams.annual, i = a.dayOfYear - 1, c = Math.floor(i / 60) + 1, d = F(r, c), s = i % 60, m = Math.floor(s / 10) + 1, h = F(d, m), g = ha(d, s), x = F(g, a.hourSegment);
  return {
    model: "经纬卦年月日时推衍",
    civilTime: {
      dateTime: a.dateTime,
      ...t ? { termReferenceDateTime: t } : {},
      timezone: a.timezone,
      year: a.year,
      month: a.month,
      day: a.day,
      hour: a.hour,
      minute: a.minute,
      second: a.second
    },
    calendar: {
      forecastYear: a.forecastYear,
      activeSolarTerm: a.activeSolarTerm,
      actualDayInSolarTerm: a.actualDayInSolarTerm,
      mappedDayInSolarTerm: a.mappedDayInSolarTerm,
      monthIndex: a.monthIndex,
      monthBranch: a.monthBranch,
      dayOfMonth: a.dayOfMonth,
      dayOfYear: a.dayOfYear,
      hourSegment: a.hourSegment,
      hourRange: a.hourRange
    },
    hexagrams: { annual: r, monthJing: d, xunWei: h, daily: g, hourJing: x },
    calculationChain: [
      `${a.dateTime}按${t ? `真太阳时钟表起盘，节气参照实际占时${t}` : "北京时间起盘"}，定位于${a.activeSolarTerm}后第${a.actualDayInSolarTerm}日，对应皇极${a.monthBranch}月第${a.dayOfMonth}日`,
      `${r.shortName}值年卦第${c}爻变为${d.shortName}月经卦，统${c * 2 - 1}至${c * 2}月`,
      `${d.shortName}月经卦第${m}爻变为${h.shortName}旬纬卦，日卦再由月经卦顺行六十卦序第${s + 1}位得${g.shortName}卦`,
      `${g.shortName}日卦第${a.hourSegment}爻变为${x.shortName}时经卦，对应${a.hourRange}`
    ],
    sources: [
      {
        title: "《皇极经世书绪言》卷三",
        scope: "以运经世段提出由年卦推求月日时分直卦的经纬层级思路。"
      },
      {
        title: "《皇极经世书绪言》卷三值年卦例",
        scope: "原例由小畜起甲子，依六十卦序逐年顺行；本算法将同序应用于月经卦下的日序。"
      },
      {
        title: "《皇极经世书绪言》卷一子半时段",
        scope: "时经卦自子半起，每四小时对应一爻。"
      }
    ],
    limitations: [
      "年月日时层以冬至为年界，并将每个节气映射为十五个皇极日；实际节气超过十五日的尾段沿用第十五日位置。",
      "年月日时卦用于具体时点取象，长期背景仍以元会运世、统卦、运卦、十年卦和值年卦为准。"
    ]
  };
}
function $a(e) {
  const n = ye.indexOf(e);
  if (n < 0) throw new Error(`干支组合无效：${e}`);
  return n;
}
const k = "six-day-explicit-epoch", O = "six-day-seven-part", $e = 8, j = 360, K = 864e5, je = [
  {
    title: "《皇极经世书绪言》卷一",
    scope: "冬至甲子日子半起复，六日逐爻变，每四小时对应一爻。"
  },
  {
    title: "《皇极经世书绪言》卷八上",
    scope: "以三百六十为正数、另列六日余分；现代公历入口按所选模型表达正数与岁余关系。"
  },
  {
    title: "《皇极经世书解》卷十二",
    scope: "说明余分六藏于六甲；现代比例入口不把余分暗化为固定整日闰位。"
  },
  {
    title: "《皇极经世观物外篇衍义》卷一",
    scope: "三百六十正数与六日余分、六日七分的卦气换算说明。"
  }
];
function _e(e) {
  if (!e || !Number.isInteger(e.elapsedDays) || e.elapsedDays < 0 || e.elapsedDays > 359)
    throw new Error("六日逐爻已经过日数必须为0至359的整数。");
  if (!Number.isInteger(e.hour) || e.hour < 0 || e.hour > 23)
    throw new Error("六日逐爻小时必须为0至23的整数。");
  const n = Math.floor(e.elapsedDays / 6), a = e.elapsedDays % 6 + 1, t = Math.floor(e.hour / 4) + 1, o = b(R(v[n])), r = F(o, a);
  return {
    model: "书绪言六日逐爻",
    elapsedDays: e.elapsedDays,
    hour: e.hour,
    dayOfCycle: e.elapsedDays + 1,
    jingIndex: n + 1,
    dayLine: a,
    hourLine: t,
    hourRange: `${N((t - 1) * 4)}:00—${N(t * 4)}:00`,
    hexagrams: { jing: o, daily: r, hourly: F(r, t) }
  };
}
function Oe(e) {
  const n = e != null ? e : 0;
  if (!Number.isInteger(n) || n < 0 || n > 999)
    throw new Error("六日逐爻毫秒必须为0至999的整数。");
  return n;
}
function fa(e) {
  if (e === "Z") return 0;
  const n = e.startsWith("-") ? -1 : 1, [a, t, o] = e.slice(1).split(":"), r = Number(a), i = Number(t), c = o === void 0 ? 0 : Number(o);
  if (!Number.isInteger(r) || !Number.isInteger(i) || i > 59 || !Number.isInteger(c) || c > 59)
    throw new Error("六日逐爻公历时间的时区偏移无效。");
  const d = n * (r + i / 60 + c / 3600);
  return ge(d, "六日逐爻公历时间的 timezone"), d;
}
function fe(e, n) {
  if (typeof e != "string") throw new Error(`${n}必须是 ISO 8601 字符串。`);
  const a = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2}(?::\d{2})?)?$/u.exec(
    e
  );
  if (!a)
    throw new Error(
      `${n}必须为 YYYY-MM-DDTHH:mm[:ss[.SSS]]，并明确提供时区偏移或 timeZoneId。`
    );
  const t = a[7] || "";
  return {
    year: Number(a[1]),
    month: Number(a[2]),
    day: Number(a[3]),
    hour: Number(a[4]),
    minute: Number(a[5]),
    second: a[6] ? Number(a[6]) : 0,
    millisecond: t ? Number(t.padEnd(3, "0")) : 0,
    ...a[8] ? { embeddedTimezone: fa(a[8]) } : {}
  };
}
function ga(e, n, a, t) {
  var r;
  if (a !== void 0 && ge(a, "六日逐爻公历时间的 timezone"), t !== void 0) {
    if (a !== void 0 && e.embeddedTimezone !== void 0 && e.embeddedTimezone !== a)
      throw new Error("sixDayDateTime 的时区偏移与 timezone 不一致。");
    return a != null ? a : e.embeddedTimezone;
  }
  const o = (r = a != null ? a : e.embeddedTimezone) != null ? r : n.embeddedTimezone;
  if (o === void 0)
    throw new Error("timezone 与 timeZoneId 至少需要提供一项。");
  if (e.embeddedTimezone !== void 0 && e.embeddedTimezone !== o || n.embeddedTimezone !== void 0 && n.embeddedTimezone !== o)
    throw new Error("sixDayDateTime 与 sixDayEpochDateTime 的时区偏移必须一致。");
  return o;
}
function Ta(e, n, a) {
  if (n !== void 0 && ge(n, "六日逐爻公历时间的 timezone"), a !== void 0) {
    if (n !== void 0 && e.embeddedTimezone !== void 0 && e.embeddedTimezone !== n)
      throw new Error("六日逐爻公历时间内的时区偏移与 timezone 不一致。");
    return n != null ? n : e.embeddedTimezone;
  }
  const t = n != null ? n : e.embeddedTimezone;
  if (t === void 0)
    throw new Error("timezone 与 timeZoneId 至少需要提供一项。");
  if (e.embeddedTimezone !== void 0 && e.embeddedTimezone !== t)
    throw new Error("六日逐爻公历时间内的时区偏移与 timezone 不一致。");
  return t;
}
function xa(e, n, a, t, o) {
  if (t !== k && t !== O)
    throw new Error(
      `六日逐爻公历换算暂只支持${k}或${O}模型。`
    );
  const r = fe(e, "六日逐爻公历时间");
  if (t === O) {
    if (o !== void 0)
      throw new Error(
        "six-day-seven-part 现代比例模型不使用 sixDayEpochDateTime；需要显式历元时应选择 six-day-explicit-epoch。"
      );
    const d = Ta(r, n, a);
    return {
      year: r.year,
      month: r.month,
      day: r.day,
      hour: r.hour,
      minute: r.minute,
      second: r.second,
      millisecond: r.millisecond,
      ...d !== void 0 ? { timezone: d } : {},
      ...a !== void 0 ? { timeZoneId: a } : {},
      calendarModel: t
    };
  }
  if (typeof o != "string" || !o.trim())
    throw new Error("六日逐爻公历时间必须同时提供经校定的 sixDayEpochDateTime。");
  const i = fe(o, "六日逐爻显式历元"), c = ga(r, i, n, a);
  if (i.hour !== 0 || i.minute !== 0 || i.second !== 0 || i.millisecond !== 0)
    throw new Error("六日逐爻显式历元必须是当地子半（00:00:00.000）。");
  return {
    year: r.year,
    month: r.month,
    day: r.day,
    hour: r.hour,
    minute: r.minute,
    second: r.second,
    millisecond: r.millisecond,
    ...c !== void 0 ? { timezone: c } : {},
    ...a !== void 0 ? { timeZoneId: a } : {},
    calendarModel: t,
    epochDateTime: o
  };
}
function B(e, n, a) {
  return `${Ce(e)}${n ? `.${String(n).padStart(3, "0")}` : ""}${Q(a)}`;
}
function pa(e) {
  return {
    year: e.getYear(),
    month: e.getMonth(),
    day: e.getDay(),
    hour: e.getHour(),
    minute: e.getMinute(),
    second: e.getSecond()
  };
}
function Re(e) {
  if (e < 2 || e > 1e4)
    throw new Error("六日逐爻现代比例换算缺少所需的下一冬至历表。");
  const a = Ie.fromName(e, "冬至").getJulianDay().getSolarTime(), t = pa(a), o = P({ ...t, timezone: $e });
  return {
    termYear: e,
    civilTime: t,
    utcTimestamp: o.utcTimestamp,
    utcDateTime: o.utcDateTime
  };
}
function Ue(e, n) {
  const a = n.timeZoneId ? Xe(new Date(e.utcTimestamp), n.timeZoneId) : n.timezone, t = We(
    new Date(e.utcTimestamp),
    a
  ), o = n.timeZoneId ? Ve({
    year: t.year,
    month: t.month,
    day: t.day,
    timeZoneId: n.timeZoneId
  }) : P({
    year: t.year,
    month: t.month,
    day: t.day,
    hour: 0,
    minute: 0,
    second: 0,
    timezone: a
  }), r = qe(
    t.year,
    t.month,
    t.day,
    0
  ), i = o.localTime.hour === 0 && o.localTime.minute === 0 && o.localTime.second === 0 ? "当地子半" : "当地日首个实际时刻";
  return {
    ...e,
    localTermTime: t,
    localTermTimezone: a,
    dayStartCivilTime: o.localTime,
    dayStartUtcTimestamp: o.utcTimestamp,
    dayStartUtcDateTime: o.utcDateTime,
    dayStartTimezone: o.timezone,
    dayGanZhi: r,
    dayIndex: $a(r),
    dayBoundary: i
  };
}
function Sa(e, n) {
  const a = e.localTime.year, o = [a, a + 1].filter((r) => r >= 2 && r <= 1e4).map(Re).map((r) => Ue(r, e)).filter((r) => r.utcTimestamp <= n).sort((r, i) => i.utcTimestamp - r.utcTimestamp)[0];
  if (!o) throw new Error("无法定位六日逐爻公历时间所属的冬至锚点。");
  return o;
}
function Ya(e, n) {
  if (!Number.isFinite(e) || e < 0 || !Number.isFinite(n) || n <= 0)
    throw new Error("六日逐爻公历时间不在冬至子半至下一冬至子半的单年范围内。");
  const t = Math.min(
    e,
    n - 1
  ) / n * j, o = Math.min(j - 1, Math.floor(t));
  return {
    logicalPosition: t,
    logicalElapsedDays: o,
    logicalDayFraction: t - o,
    endpointClamped: e >= n
  };
}
function Ee(e) {
  return Ke(e.year, e.month - 1, e.day) / K;
}
function Da(e, n) {
  return Ee(n) - Ee(e);
}
function Ea(e, n) {
  const a = fe(e.epochDateTime, "六日逐爻显式历元");
  if (e.timeZoneId === void 0 && e.timezone !== void 0 && a.embeddedTimezone !== void 0 && a.embeddedTimezone !== e.timezone)
    throw new Error("sixDayEpochDateTime 的时区偏移与 timezone 不一致。");
  if (a.hour !== 0 || a.minute !== 0 || a.second !== 0 || a.millisecond !== 0)
    throw new Error("六日逐爻显式历元必须是当地子半（00:00:00.000）。");
  const t = e.timeZoneId !== void 0 ? a.embeddedTimezone : e.timezone, o = P({
    year: e.year,
    month: e.month,
    day: e.day,
    hour: e.hour,
    minute: e.minute,
    second: e.second,
    ...e.timezone !== void 0 ? { timezone: e.timezone } : {},
    ...e.timeZoneId !== void 0 ? { timeZoneId: e.timeZoneId } : {}
  }), r = P({
    year: a.year,
    month: a.month,
    day: a.day,
    hour: a.hour,
    minute: a.minute,
    second: a.second,
    ...t !== void 0 ? { timezone: t } : {},
    ...e.timeZoneId !== void 0 ? { timeZoneId: e.timeZoneId } : {}
  }), i = Da(r.localTime, o.localTime);
  if (!Number.isInteger(i))
    throw new Error("六日逐爻公历历元与目标日期无法形成完整的当地公历日坐标。");
  if (i < 0 || i >= j)
    throw new Error("六日逐爻公历时间超出显式历元后0至359日的已定义坐标范围。");
  const c = o.utcTimestamp + n, d = r.utcTimestamp + a.millisecond;
  if (c < d)
    throw new Error("六日逐爻目标真实瞬时不能早于显式历元起点。");
  return {
    target: o,
    epoch: r,
    epochMillisecond: a.millisecond,
    targetTimestamp: c,
    epochTimestamp: d,
    actualElapsedDays: i
  };
}
function wa(e) {
  const n = Oe(e.millisecond), a = Ea(e, n), { target: t, epoch: o, targetTimestamp: r, epochTimestamp: i, actualElapsedDays: c } = a, d = Math.floor((r - i) / 1e3), s = c, m = _e({
    elapsedDays: s,
    hour: t.localTime.hour
  }), h = B(t.localTime, n, t.timezone), g = B(
    o.localTime,
    a.epochMillisecond,
    o.timezone
  ), x = {
    model: k,
    mapping: "explicit-epoch-civil-days",
    targetYear: He(new Date(r)).forecastYear,
    actualElapsedDays: c,
    actualElapsedSeconds: d,
    logicalElapsedDays: c,
    logicalDayFraction: 0,
    coordinateSpanDays: j,
    cycleDay: s + 1
  };
  return {
    ...m,
    model: "书绪言六日逐爻·显式历元",
    civilTime: {
      dateTime: h,
      utcDateTime: new Date(r).toISOString(),
      timezone: t.timezone,
      ...t.timeZoneId ? { timeZoneId: t.timeZoneId } : {},
      ...t.localTime,
      millisecond: n
    },
    anchor: {
      kind: "explicit-epoch",
      dateTime: g,
      utcDateTime: new Date(i).toISOString(),
      timezone: o.timezone,
      ...o.timeZoneId ? { timeZoneId: o.timeZoneId } : {},
      dayBoundary: "当地子半"
    },
    calendar: x,
    calculationChain: [
      `${h}解析为 UTC${Q(t.timezone)} 的当地公历时刻，保留真实 UTC 瞬时点。`,
      `${g}是经校定的当地子半起点，对应六日逐爻已过日数0、子半时刻。`,
      `按当地公历日期从显式历元至目标时间经过${c}个完整日，直接取得六日逐爻坐标第${s + 1}日；实际 UTC 瞬时相隔${d}秒。`,
      `长期值年背景按目标真实瞬时的北京时间冬至换年，取${x.targetYear}年。`,
      `第${m.jingIndex}经卦第${m.dayLine}爻当日，第${m.hourLine}个四小时段取${m.hexagrams.hourly.shortName}卦。`
    ],
    sources: je.map((S) => ({ ...S })),
    limitations: [
      "原典的冬至甲子子半是抽象条件，并未给出现代公历唯一历元；本入口要求调用者提供已经校定的公历子半起点。",
      "显式历元只确定六日逐爻坐标；长期值年背景按目标真实瞬时的北京时间冬至换年。",
      "公历适配直接使用显式历元与目标当地日期的整数日差，未使用太阳年比例压缩，也未把日干支序号加入六日坐标。",
      "三百六十日坐标之后的六日余分没有在本入口定义换算，目标时间必须位于显式历元后第0至359个当地公历日。",
      "小时爻沿用当地子半起的四小时段；分钟、秒和毫秒保留在真实时刻资料中，不改变四小时段。"
    ]
  };
}
function Ia(e) {
  const n = Oe(e.millisecond), a = P({
    year: e.year,
    month: e.month,
    day: e.day,
    hour: e.hour,
    minute: e.minute,
    second: e.second,
    ...e.timezone !== void 0 ? { timezone: e.timezone } : {},
    ...e.timeZoneId !== void 0 ? { timeZoneId: e.timeZoneId } : {}
  }), t = a.utcTimestamp + n, o = Sa(a, t), i = Ue(
    Re(o.termYear + 1),
    a
  ).dayStartUtcTimestamp - o.dayStartUtcTimestamp, c = t - o.dayStartUtcTimestamp, d = Math.floor(c / K), s = Math.floor(c / 1e3), m = Ya(c, i), h = (o.dayIndex + m.logicalElapsedDays) % j, g = _e({
    elapsedDays: h,
    hour: a.localTime.hour
  }), x = ["冬", "春", "夏", "秋"], S = Math.floor(m.logicalElapsedDays / 90), I = B(a.localTime, n, a.timezone), E = `${Ce(o.civilTime)}${Q($e)}`, Y = B(
    o.localTermTime,
    0,
    o.localTermTimezone
  ), w = B(
    o.dayStartCivilTime,
    0,
    o.dayStartTimezone
  ), l = {
    model: O,
    mapping: "winter-solstice-proportional-360",
    targetYear: o.termYear,
    actualElapsedDays: d,
    actualElapsedMilliseconds: c,
    actualElapsedSeconds: s,
    logicalPosition: m.logicalPosition,
    logicalElapsedDays: m.logicalElapsedDays,
    logicalDayFraction: m.logicalDayFraction,
    endpointClamped: m.endpointClamped,
    coordinateSpanDays: j,
    yearLengthDays: i / K,
    yearLengthMilliseconds: i,
    yearLengthSeconds: i / 1e3,
    logicalDayLengthSeconds: i / 1e3 / j,
    cycleDay: h + 1,
    cardinalSeason: x[Math.min(S, x.length - 1)],
    cardinalDay: m.logicalElapsedDays % 90 + 1
  };
  return {
    ...g,
    model: "书绪言六日逐爻·现代冬至岁周换算",
    civilTime: {
      dateTime: I,
      utcDateTime: new Date(t).toISOString(),
      timezone: a.timezone,
      ...a.timeZoneId ? { timeZoneId: a.timeZoneId } : {},
      ...a.localTime,
      millisecond: n
    },
    anchor: {
      kind: "winter-solstice-civil-midnight",
      term: "冬至",
      winterSolsticeGregorianYear: o.civilTime.year,
      dateTime: E,
      utcDateTime: o.utcDateTime,
      timezone: $e,
      localDateTime: Y,
      localTimezone: o.localTermTimezone,
      dayStartDateTime: w,
      dayStartUtcDateTime: o.dayStartUtcDateTime,
      dayStartTimezone: o.dayStartTimezone,
      dayGanZhi: o.dayGanZhi,
      dayIndex: o.dayIndex,
      dayBoundary: o.dayBoundary
    },
    calendar: l,
    calculationChain: [
      `${I}解析为 UTC${Q(a.timezone)} 的当地公历时刻，保留真实 UTC 瞬时点。`,
      `以${E}的冬至天文时刻确定所属${o.termYear}冬至岁周；该瞬时在目标地点为${Y}。`,
      `以冬至所在当地公历日${w}${o.dayBoundary === "当地子半" ? "子半" : "首个实际时刻"}为起点，至下一冬至当地公历日首点的实际跨度为${(i / K).toFixed(6)}日（${i}毫秒），按三百六十逻辑日比例映射。`,
      `目标距当地日首点实际经过${s}秒（${d}个完整UTC日），逻辑位置为${m.logicalPosition.toFixed(9)}日，即第${m.logicalElapsedDays + 1}个逻辑日的${m.logicalDayFraction.toFixed(9)}。`,
      `以冬至所在当地公历日首点对应的${o.dayGanZhi}接续六日逐爻周期，得到周期第${h + 1}日；每四小时取一爻，当前为${g.hourRange}。`
    ],
    sources: je.map((y) => ({ ...y })),
    limitations: [
      "原典给出冬至甲子日子半、六日逐爻和六日七分的传统条件，没有给出现代公历唯一对应的甲子历元；本结果是明确标注的现代比例换算，不宣称是古籍唯一算法。",
      "本模型以实际冬至瞬时确定所属冬至岁周，以该冬至所在当地公历日首点至下一冬至当地公历日首点的实测 UTC 间隔等分三百六十逻辑日；当地午夜存在时日首点即子半，午夜因时区调整缺失时采用该日首个实际时刻。",
      "六日七分的传统余分有不同传承；本模型不把六个余分硬插为六个公历整日，也不以该比例换算替代既有年月日时十五日节气链。",
      "若下一冬至发生在其当地公历日首点之后，该日期日首点至真实节气前仍属上一岁周；因下一岁周的日首端点已先到，逻辑位置封顶在上一岁周最后一个逻辑日，并保留实际跨度字段。",
      "小时爻沿用目标地点当地钟表从子半开始的四小时段；分钟、秒和毫秒保留在真实时刻资料中，不改变已取的四小时段。",
      "节气时刻采用天文历表的 UTC+8 表达，实际精度受所用历表与 IANA 时区数据库版本边界影响。"
    ]
  };
}
function Ca(e) {
  if (!e || typeof e != "object") throw new Error("六日逐爻公历输入不能为空。");
  if (e.calendarModel === k)
    return wa(e);
  if (e.calendarModel === O)
    return Ia(e);
  throw new Error(
    `六日逐爻公历换算暂只支持${k}或${O}模型。`
  );
}
const Na = [{ id: "huangji-yuanhui-coordinate", book: "皇极经世书（四库全书本）", chapter: "卷一上·观物篇一·以元经会一", summary: "本篇以元、会、运、世及年月日时层级记数，展示由大周期逐层推至细部的时间坐标。", application: "适用于已按本书纪数法给出的元会运世与年月日时盘面；先确定所用起算纪元，再据盘中坐标释读。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E7%9A%87%E6%A5%B5%E7%B6%93%E4%B8%96%E6%9B%B8_%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29/%E5%8D%B701%E4%B8%8A", textType: "summary" }], va = {
  classics: Na
}, ba = {
  yuanhui: { label: "元会运世法", task: "以元、会、运、世的时间层级定位当前阶段，再结合已提供的值年卦观察长期与年度主题。", basis: "《皇极经世》的元会运世时间体系资料。" },
  guaqi: { label: "值年卦气法", task: "以实际提供的值年卦、互卦、错卦、综卦及所列变爻为主线，结合卦气与时间位置分析。", basis: "《皇极经世》值年卦与传统卦气资料。" }
};
async function xe(e) {
  if (e.mode === "year") return V({ year: e.year });
  if (e.mode === "coordinate") return V({ epochYear: e.epochYear, year: e.year, elapsedYears: e.elapsedYears });
  if (e.mode === "six-day") {
    const r = xa(e.dateTime, e.timezone, e.timeZoneId, e.calendarModel, e.epochDateTime), i = Ca(r), c = V({ year: i.calendar.targetYear });
    return {
      ...c,
      input: { ...c.input, mode: "六日逐爻公历" },
      calculationChain: [...c.calculationChain, ...i.calculationChain],
      limitations: [...c.limitations, ...i.limitations],
      sixDayCycle: i
    };
  }
  if (!e.date) throw new Error("皇极经世年月日时模式缺少起盘时刻。");
  const n = new Date(e.date), a = e.timeStandard === "true-solar" ? (await import("./true-solar-B98BZutj.js")).trueSolarTime(n, e.longitude) : void 0, t = ya(a ? new Date(a.effectiveTimestamp) : n, a ? n : void 0), o = V({ year: t.calendar.forecastYear });
  return {
    ...o,
    input: { ...o.input, mode: "年月日时" },
    calculationChain: [...o.calculationChain, ...t.calculationChain],
    limitations: [...o.limitations, ...t.limitations],
    dateTimeForecast: t,
    ...a ? { timeContext: { standard: "true-solar", longitude: a.longitude, referenceTimestamp: n.getTime(), longitudeCorrectionMinutes: a.longitudeCorrectionMinutes, equationOfTimeMinutes: a.equationOfTimeMinutes, totalCorrectionMinutes: a.totalCorrectionMinutes } } : {}
  };
}
function ue(e) {
  const n = ee.find((o) => o.id === e);
  if (!n) throw new Error("皇极卦画资料无效。");
  const a = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"], t = n.binarySymbol.slice(3) + n.binarySymbol.slice(0, 3);
  return `${n.name}：${[...t].map((o, r) => `${a[r]}${o === "1" ? "阳" : "阴"}`).join("、")}`;
}
function pe(e, n, a, t) {
  const { input: o, position: r, progress: i, forecast: c } = e, d = "dateTimeForecast" in e ? e.dateTimeForecast : void 0, s = "sixDayCycle" in e ? e.sixDayCycle : void 0, m = (l) => o.calendar === "公元纪年（无公元0年）" ? J(l) : String(l), h = Pe("huangji-jingshi", a), g = Ze(a == null ? void 0 : a.schools, ba), x = [
    `模式：${o.mode}；纪年口径：${o.calendar}；纪元：${m(o.epochYear)}；目标年：${m(o.year)}；已过${o.elapsedYears}年。`,
    `元：第${r.yuan.indexFromEpoch}元，${m(r.yuan.startYear)}至${m(r.yuan.endYear)}；会：第${r.hui.indexInYuan}会，${m(r.hui.startYear)}至${m(r.hui.endYear)}。`,
    `运：本元第${r.yun.indexInYuan}运、本会第${r.yun.indexInHui}运，${m(r.yun.startYear)}至${m(r.yun.endYear)}。`,
    `世：本元第${r.shi.indexInYuan}世、本运第${r.shi.indexInYun}世，${m(r.shi.startYear)}至${m(r.shi.endYear)}。`,
    `年：本世第${r.year.indexInShi}年、本元第${r.year.indexInYuan}年；本世尚余${i.shi.remainingYearsAfterCurrent}个完整年，下一世始于${m(i.shi.nextCycleStartYear)}，下一运始于${m(i.yun.nextCycleStartYear)}。`
  ].join(`
`), S = c && (() => {
    var f, u;
    const l = c.hexagrams, y = [["会内统卦", l.governing], ["运卦", l.yun], ["六十年统卦", l.sixtyYear], ["十年卦", l.decade]];
    return [
      `先天圆图以${c.model.annualAnchorYear}年${c.model.annualAnchorHexagram}卦为锚点；${c.hui.branch}会。`,
      ...y.map(([D, $]) => `${D}：${$.hexagram.name}（${m($.startYear)}至${m($.endYear)}）；卦辞：${$.hexagram.judgment}${$.changedLine ? `；由${$.derivedFrom}第${$.changedLine}爻变得${$.normalizedFrom ? `，先得${$.normalizedFrom}卦，再依六十卦序调整` : ""}${$.changedLineText ? `；变爻原文：${$.changedLineText}` : ""}` : ""}。`),
      `值年卦：${l.annual.name}（${l.annual.ganzhi}，${l.annual.symbol}，${l.annual.upper}上${l.annual.lower}下）；卦辞：${l.annual.judgment}。`,
      `值年取序：从${m(l.sixtyYear.startYear)}的六十年统卦${l.sixtyYear.hexagram.name}按六十卦圆图顺行${H(l.annual.year) - H(l.sixtyYear.startYear)}位取得本年卦；十年取卦另以六十年统卦为起点。`,
      `值年卦爻象：${ue(l.annual.id)}。`,
      Object.entries(c.relatedHexagrams).map(([D, $]) => `${{ mutual: "互卦", opposite: "错卦", reversed: "综卦" }[D]}：${$.name}（卦辞：${$.judgment}）`).join("；") + "。",
      (u = (f = e.eraTrend) == null ? void 0 : f.summary) != null ? u : ""
    ].filter(Boolean).join(`
`);
  })(), I = d && (() => {
    const { civilTime: l, calendar: y, hexagrams: f } = d, u = (y.dayOfYear - 1) % 60 + 1, D = y.dayOfYear - u + 1, $ = Math.floor((u - 1) / 10) * 10 + 1, p = [["月经卦", f.monthJing], ["旬纬卦", f.xunWei], ["日卦", f.daily], ["时经卦", f.hourJing]];
    return [
      "timeContext" in e && e.timeContext ? `真太阳时钟表：${l.dateTime}（按北京时间钟表口径）；实际占时：${l.termReferenceDateTime}（${l.timezone}）；经度${e.timeContext.longitude}°，经度修正${e.timeContext.longitudeCorrectionMinutes.toFixed(3)}分钟，均时差${e.timeContext.equationOfTimeMinutes.toFixed(3)}分钟。节气、皇极年及日序依据实际占时，时段依据真太阳时钟表。` : `起盘时间：${l.dateTime}（${l.timezone}）。`,
      `皇极历位：${m(y.forecastYear)}，${y.monthBranch}月第${y.dayOfMonth}日，${y.activeSolarTerm}后实际第${y.actualDayInSolarTerm}日；映射为本节气第${y.mappedDayInSolarTerm}日、皇极年内第${y.dayOfYear}日。`,
      `月经卦统皇极年内第${D}至${D + 59}日，当前为本月经第${u}日；旬纬卦统本月经第${$}至${$ + 9}日，当前为本旬第${u - $ + 1}日。`,
      `日卦从月经卦${f.monthJing.shortName}${f.daily.sequenceStart !== f.monthJing.shortName ? `接续${f.daily.sequenceStart}入` : "入"}六十卦序，顺行${f.daily.sequenceOffset}位；时经卦对应${y.hourRange}。`,
      ...p.map(([ae, C]) => `${ae}：${C.name}${C.changedLine ? `（由${C.derivedFrom}第${C.changedLine}爻变得）` : ""}；卦辞：${C.judgment}；爻象：${ue(C.id)}。`)
    ].join(`
`);
  })(), E = s && (() => {
    const { civilTime: l, calendar: y, anchor: f, hexagrams: u } = s, D = s.model === "书绪言六日逐爻·显式历元" ? [
      `显式历元：${s.anchor.dateTime}（真实瞬时${s.anchor.utcDateTime}）为经校定的当地子半起点。`,
      `从历元到目标当地日期经过${s.calendar.actualElapsedDays}个完整公历日；实际 UTC 瞬时相隔${s.calendar.actualElapsedSeconds}秒，直接定位三百六十日中的第${s.dayOfCycle}日。`
    ] : [
      `现代冬至岁周换算模型：以${s.anchor.dateTime}的冬至真实瞬时确定${s.calendar.targetYear}岁周，该瞬时在目标地点为${s.anchor.localDateTime}。`,
      `${s.anchor.dayBoundary}锚点：${s.anchor.dayStartDateTime}（真实瞬时${s.anchor.dayStartUtcDateTime}）；至下一冬至当地日首点实际跨度为${s.calendar.yearLengthMilliseconds}毫秒，按三百六十逻辑日比例映射。`,
      `实际经过${s.calendar.actualElapsedSeconds}秒；逻辑位置${s.calendar.logicalPosition.toFixed(9)}日，即第${s.calendar.logicalElapsedDays + 1}个逻辑日的${s.calendar.logicalDayFraction.toFixed(9)}。`,
      ...s.calendar.endpointClamped ? ["下一冬至当地日首点已到、冬至真实瞬时尚未到，当前仍属上一岁周，逻辑位置封顶于上一岁周末端。"] : [],
      `冬至所在当地公历日干支：${s.anchor.dayGanZhi}。`
    ];
    return [
      `六日逐爻公历时间：${l.dateTime}（真实瞬时${l.utcDateTime}${l.timeZoneId ? `，${l.timeZoneId}` : ""}）。`,
      ...D,
      `值年背景按目标真实瞬时的北京时间冬至换年，取${m(y.targetYear)}；周期第${s.dayOfCycle}日，经卦第${s.dayLine}爻当日，${s.hourRange}对应第${s.hourLine}爻。`,
      ...[["经卦", u.jing], ["当日变卦", u.daily], ["时变卦", u.hourly]].map(([$, p]) => `${$}：${p.name}；卦辞：${p.judgment}；爻象：${ue(p.id)}。`),
      `时段依据：当地钟表自子半起每四小时一爻；${l.hour}时属于${s.hourRange}。`,
      `资料来源：${s.sources.map(($) => `${$.title}：${$.scope}`).join("；")}`
    ].join(`
`);
  })(), Y = Ge("huangji-jingshi", e, n);
  return { text: [
    `【传统依据】
按一元十二会、一会三十运、一运十二世、一世三十年的周期定位；通行公元年另依先天圆图推值年卦。`,
    Y.length ? `【局势要点】
${Y.join(`
`)}` : "",
    `【时间】
提示词时间：${t}。`,
    `【周期资料】
${x}`,
    S ? `【值年卦及层级】
${S}` : `【资料限制】
自定义纪元只计算周期坐标，没有通行值年卦，不得虚构卦象。`,
    I ? `【年月日时卦】
${I}` : "",
    E ? `【六日逐爻】
${E}` : "",
    `【适用边界】
${e.limitations.join(`
`)}`,
    h ? `【解读选择】
${h.section}` : "",
    g,
    a != null && a.includeClassics ? `【经典依据】
${va.classics.map((l) => `《${l.book}》·${l.chapter}：${l.summary}
适用条件：${l.application}`).join(`
`)}` : "",
    a != null && a.includeClassics ? Je(ke(), "典籍片段") : "",
    `【任务】
${s ? "以六日逐爻经卦、当日变卦与四小时段时变卦为当前时点的主要取象，以值年卦、十年卦、六十年统卦、运卦和会内统卦交代长期背景。" : d ? "以时经卦与日卦为当前时点的主要取象，以旬纬、月经和值年卦说明近远层级，再结合十年卦、六十年统卦、运卦和会内统卦交代长期背景。" : c ? "以值年卦为主，结合十年卦、六十年统卦、运卦和会内统卦逐层解释问题；个人事项结合现实背景作条件化分析。" : "依据周期坐标说明层级、当前进度与下一周期边界；纪元由调用方指定。"}${h ? `
${h.task}` : ""}`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
function Aa(e) {
  if (!("dateTimeForecast" in e) || !e.dateTimeForecast) throw new Error("皇极范围缺少年月日时盘面。");
  const { calculationChain: n, dateTimeForecast: a, timeContext: t, ...o } = e, { civilTime: r, calculationChain: i, ...c } = a;
  return JSON.stringify({ ...o, dateTimeForecast: c });
}
async function Le(e, n) {
  const { start: a, end: t } = Qe(e, "皇极经世");
  if (n.date) throw new Error("皇极经世范围起盘不能同时提供单一时刻。");
  const i = (await ea({ start: a, end: t }, n, {
    label: "皇极经世",
    calculate: async (c) => {
      const d = new Date(c), s = await xe({ ...n, date: d.toISOString() });
      if (e.pillars) {
        const m = "timeContext" in s && s.timeContext ? (await import("./true-solar-B98BZutj.js")).trueSolarTime(d, s.timeContext.longitude).effectiveTimestamp : c, h = Ye(new Date(m)).ganzhi, g = Ye(d).ganzhi;
        aa(e.pillars, { ...h, year: g.year, month: g.month }, "皇极经世");
      }
      return s;
    },
    fingerprint: Aa,
    termOffsetsDays: Array.from({ length: 17 }, (c, d) => d),
    clockHours: [0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15, 16, 17, 19, 20, 21, 23]
  })).map(({ startTimestamp: c, endTimestamp: d, endExclusive: s, first: m }) => ({ startTimestamp: c, endTimestamp: d, endExclusive: s, chart: m }));
  return { kind: "range", input: { range: e, huangji: n }, source: { startTimestamp: a, endTimestamp: t, endExclusive: !0, timezone: "UTC+08:00" }, status: i.length === 1 ? "stable" : "conditional", branches: i };
}
function Fe(e, n, a, t) {
  const o = (d) => `${new Date(d + 288e5).toISOString().slice(0, 19).replace("T", " ")}（北京时间）`, r = e.branches.map((d, s) => `【分支 ${s + 1}】
${o(d.startTimestamp)} 至 ${o(d.endTimestamp)}（起点含、终点不含）；以下盘面时间为该分支起点的代表时刻。
${pe(d.chart, n, a, t).text}`), i = e.input.huangji.timeStandard === "true-solar" ? `真太阳时（经度 ${e.input.huangji.longitude}°）` : "北京时间";
  return { text: [
    `【时间范围】
${o(e.source.startTimestamp)} 至 ${o(e.source.endTimestamp)}（起点含、终点不含）；按${i}确定时段，节气和皇极日序依据实际起盘时刻。`,
    ...r,
    `【范围任务】
分别比较各分支的共同点和差异，结论须标明适用时间段；不能把某一分支起点当作确定起盘时刻。`
  ].join(`

`) };
}
async function La(e, n, a) {
  if (!e || typeof e != "object" || !n.range || n.huangji.mode !== "datetime") throw new Error("皇极经世范围结果缺少有效区间。");
  const t = e;
  if (t.kind !== "range" || !t.input || !Array.isArray(t.branches)) throw new Error("皇极经世范围结果缺少原始输入或分支。");
  const o = await Le(n.range, n.huangji);
  if (!we(t, o)) throw new Error("皇极经世范围结果与原始输入不一致。");
  return Fe(o, n.question, n.prompt, a);
}
async function Fa(e, n) {
  if (e.range) {
    if (e.huangji.mode !== "datetime") throw new Error("皇极范围仅支持年月日时模式。");
    const t = await Le(e.range, e.huangji);
    return {
      data: t,
      summary: {
        title: "皇极经世范围起盘",
        tags: [t.status === "stable" ? "盘面稳定" : "条件分支", `${t.branches.length} 段`],
        lines: t.branches.map((o, r) => `分支 ${r + 1}：${new Date(o.startTimestamp).toISOString()} 至 ${new Date(o.endTimestamp).toISOString()}（终点不含）`)
      },
      prompt: Fe(t, e.question, e.prompt, n)
    };
  }
  const a = await xe(e.huangji);
  return {
    data: { input: e.huangji, chart: a },
    summary: {
      title: "皇极经世",
      tags: [`模式：${a.input.mode}`, `目标年：${a.input.year}`, ...a.forecast ? [`值年卦：${a.forecast.hexagrams.annual.name}`] : []],
      lines: [`元：${a.position.yuan.indexFromEpoch}；会：${a.position.hui.indexInYuan}；运：${a.position.yun.indexInHui}；世：${a.position.shi.indexInYun}`]
    },
    prompt: pe(a, e.question, e.prompt, n)
  };
}
async function Ba(e, n, a) {
  const t = await xe(n.huangji);
  if (!we(e.chart, t)) throw new Error("皇极经世盘面与起盘资料不一致。");
  return pe(t, n.question, n.prompt, a);
}
export {
  Le as generateHuangjiRange,
  Fa as huangjiChart,
  Ba as promptForHuangjiChart,
  La as promptForHuangjiRange
};
