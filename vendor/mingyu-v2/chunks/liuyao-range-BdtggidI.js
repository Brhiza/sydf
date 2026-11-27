import { c as E, i as T } from "./calendar-B2sdi6Qs.js";
import { s as d } from "./json-value-BssMKh1L.js";
import { g as D } from "./civil-time-2-bieQ7Z.js";
import { l as k } from "./birth-time-B877_aEw.js";
import { p as v, a as S, b as M } from "./divination-range-D0FMS2YL.js";
import { r as N, c as y, g as L, a as z, b as A } from "./liuyao-CdnIhHUi.js";
function O(e, a) {
  const r = D(new Date(e), a / 60), o = E.fromYmdHms(r.year, r.month, r.day, r.hour, r.minute, r.second).getLunarHour().getLunarDay(), n = o.getLunarMonth(), t = k(r);
  return {
    solar: { year: r.year, month: r.month, day: r.day },
    ...t ? { lunarDateWarning: t } : {},
    lunar: { year: n.getYear(), month: Math.abs(n.getMonth()), day: o.getDay(), monthName: n.getName(), dayName: o.getName(), isLeapMonth: n.getMonth() < 0 },
    solarTerm: T(e)
  };
}
function R(e, a, r) {
  var n, t;
  const o = (n = a.method) != null ? n : a.yaos !== void 0 ? "manual" : "time";
  if (r.generation.method !== o) throw new Error("六爻范围起卦方式与记录不一致。");
  if (o === "coins") {
    const i = r.generation.coinThrows;
    if (!i || a.coinThrows && !d(a.coinThrows, i)) throw new Error("六爻范围三钱记录与输入不一致。");
    const c = a.coinThrows === void 0 ? "simulated" : "user-record";
    if (r.generation.coinSource !== c) throw new Error("六爻范围三钱来源与输入不一致。");
    const m = y(e, { ...a, coinThrows: i });
    if (!d({ ...m, generation: { ...m.generation, coinSource: c } }, r)) throw new Error("六爻范围三钱记录无效。");
  } else if (o === "yarrow") {
    const i = r.generation.yarrow;
    if (!i) throw new Error("六爻范围缺少蓍草记录。");
    const c = i.lines.flatMap((h) => h.changes.map((s) => s.left));
    if (a.yarrowSplits && !d(a.yarrowSplits, c) || i.samplingModel !== (a.yarrowSplits ? "手工分堆" : "余数等概率，类内分堆等概率")) throw new Error("六爻范围蓍草记录与输入不一致。");
    const m = y(e, { ...a, yarrowSplits: c });
    if (!d(m.yaos, r.yaos) || !d((t = m.generation.yarrow) == null ? void 0 : t.lines, i.lines)) throw new Error("六爻范围蓍草记录无效。");
  } else if (!d(y(e, a), r)) throw new Error("六爻范围起卦记录与输入不一致。");
}
async function p(e, a, r, o) {
  var h;
  const n = v(e, "六爻"), t = (h = a.timezoneOffsetMinutes) != null ? h : 480;
  if (!Number.isInteger(t) || t < -720 || t > 840) throw new Error("时区偏移必须是 -720 至 840 分钟的整数。");
  const i = o != null ? o : y(n.start, a);
  R(n.start, a, i);
  const m = (await S(n, { timeStandard: "civil", timezone: t / 60 }, {
    label: "六爻",
    calculate: (s) => ({ chart: L(new Date(s), i, t, a.ziHourMode), background: O(s, t) }),
    fingerprint: ({ chart: s, background: w }) => {
      const { timestamp: l, ...u } = s;
      return JSON.stringify({ chart: u, background: w });
    },
    check: ({ chart: s }) => M(e.pillars, s.ganzhi, "六爻")
  })).map(({ startTimestamp: s, endTimestamp: w, first: l }) => {
    var u, g;
    return {
      startTimestamp: s,
      endTimestamp: w,
      endExclusive: !0,
      background: l.background,
      data: { ...l.chart, evidenceAnalysis: z(l.chart, { topic: (u = r == null ? void 0 : r.liuyaoTemplate) != null ? u : "general", ...(g = r == null ? void 0 : r.schools) != null && g.length ? { schools: r.schools } : {} }) }
    };
  });
  return {
    kind: "range",
    input: { range: e, liuyao: a },
    source: { startTimestamp: n.start, endTimestamp: n.end, endExclusive: !0, timezoneOffsetMinutes: t },
    status: m.length === 1 ? "stable" : "conditional",
    branches: m
  };
}
async function b(e, a, r, o) {
  var h;
  const n = (s) => new Date(s).toISOString(), i = ((h = e.branches[0].data.generation) == null ? void 0 : h.method) === "time" ? "时间起卦以整个范围的起点取数一次；起点只是取数代表，不代表已确定实际起卦时刻。" : "本次只起一卦，所有时间分支共用同一卦象及起卦记录。", c = await Promise.all(e.branches.map(async (s, w) => {
    const { solar: l, lunar: u, solarTerm: g } = s.background, $ = s.data.evidenceAnalysis;
    return `【分支 ${w + 1}】
${n(s.startTimestamp)} 至 ${n(s.endTimestamp)}（起点含、终点不含）；盘面时间为该分支的代表时刻。
历法背景：公历 ${l.year}-${l.month}-${l.day}；农历 ${u.year} 年${u.monthName}${u.dayName}；节气 ${g}。${s.background.lunarDateWarning ? `
${s.background.lunarDateWarning}` : ""}
${(await A(s.data, $, a, r, o, "分支代表时刻")).text}`;
  }));
  return { text: [
    `【起卦时间范围】
${n(e.source.startTimestamp)} 至 ${n(e.source.endTimestamp)}（起点含、终点不含）；时区偏移 ${e.source.timezoneOffsetMinutes} 分钟。${i}`,
    ...c,
    `【范围解读要求】
分别说明各分支的共同点与差异，不能假定具体时刻或给候选分支赋予概率。`
  ].join(`

`) };
}
function f(e) {
  return { ...e, branches: e.branches.map((a) => {
    const { evidenceAnalysis: r, ...o } = a.data;
    return { ...a, data: o };
  }) };
}
async function q(e, a) {
  var n;
  if (!e.range) throw new Error("六爻范围缺少起止时间。");
  const r = await p(e.range, (n = e.liuyao) != null ? n : {}, e.prompt), o = [...new Set(r.branches.map((t) => t.background.lunarDateWarning).filter((t) => !!t))];
  return {
    data: r,
    summary: { title: "六爻范围起卦", tags: [`${r.branches.length} 个时间分支`, `主卦：${r.branches[0].data.originalName}`], lines: o },
    prompt: await b(r, e.question, e.prompt, a)
  };
}
async function F(e, a, r) {
  var c;
  if (!e || typeof e != "object" || !a.range) throw new Error("六爻范围结果缺少有效区间。");
  const o = e;
  if (o.kind !== "range" || !Array.isArray(o.branches) || !o.branches.length) throw new Error("六爻范围结果缺少分支。");
  const n = o.branches[0].data, { cast: t } = N(n);
  if (n.timestamp !== Date.parse(a.range.start)) throw new Error("六爻范围起卦代表时间与范围不一致。");
  const i = await p(a.range, (c = a.liuyao) != null ? c : {}, a.prompt, t);
  if (!d(f(o), f(i))) throw new Error("六爻范围结果与起卦记录或时间分支不一致。");
  return b(i, a.question, a.prompt, r);
}
export {
  q as calculateLiuyaoRange,
  F as promptForLiuyaoRange
};
