import { s as H } from "./json-value-BssMKh1L.js";
import { r as _ } from "./birth-time-B877_aEw.js";
import { c as V, g as z } from "./civil-time-2-bieQ7Z.js";
import { c as W, f as G, a as K, b as Q, d as X, r as v } from "./astrolabe-CzHhfy9_.js";
import { A as ee } from "./fortune-scope-Dc5KvWtc.js";
import { b as te } from "./situation-digest-B3lJx-Uw.js";
const P = (s) => Math.floor((s % 360 + 360) % 360 / 30), I = (s) => s.map((t) => {
  var e;
  return [t.moving, t.natal, t.type, (e = t.phase) != null ? e : null];
}).sort((t, e) => JSON.stringify(t).localeCompare(JSON.stringify(e))), D = (s) => s.map((t) => {
  var e, i;
  return { id: t.id, sign: P(t.longitude), house: (e = t.house) != null ? e : null, retrograde: (i = t.retrograde) != null ? i : null };
});
function B(s) {
  const t = /* @__PURE__ */ new Map();
  return [...s].sort((e, i) => e.utcTimestamp - i.utcTimestamp).map((e) => {
    var p, f, m, g, h, $, x, S, l, o;
    const i = ((p = e.touches) != null ? p : []).map((a) => [a.point, a.aspect]).sort((a, c) => JSON.stringify(a).localeCompare(JSON.stringify(c))), r = JSON.stringify([e.kind, (f = e.moving) != null ? f : null, (m = e.target) != null ? m : null, (g = e.aspect) != null ? g : null, (h = e.direction) != null ? h : null, ($ = e.sign) != null ? $ : null, (x = e.house) != null ? x : null, (S = e.phase) != null ? S : null, (l = e.eclipse) != null ? l : null, e.timezone, i]), n = (o = t.get(r)) != null ? o : 0;
    return t.set(r, n + 1), { identity: `${r}#${n}`, sequence: n, event: e };
  });
}
function se(s) {
  var i, r;
  const t = s.flow;
  if (!t) return null;
  const e = t.solarReturn;
  return {
    selected: t.selected,
    transit: t.transit ? { points: D(t.transit.points.map((n) => ({ ...n, house: n.natalHouse }))), aspects: I(t.transit.aspects) } : null,
    secondary: ((i = t.secondary) == null ? void 0 : i.status) === "calculated" ? { status: t.secondary.status, points: D(t.secondary.points), aspects: I(t.secondary.aspects) } : t.secondary,
    solarArc: ((r = t.solarArc) == null ? void 0 : r.status) === "calculated" ? { status: t.solarArc.status, points: D(t.solarArc.points), aspects: I(t.solarArc.aspects) } : t.solarArc,
    solarReturn: (e == null ? void 0 : e.status) === "calculated" ? {
      status: e.status,
      previousIndex: e.charts.findIndex((n) => n.utcDateTime === e.previousUtcDateTime),
      nextIndex: e.charts.findIndex((n) => n.utcDateTime === e.nextUtcDateTime),
      charts: e.charts.map((n) => ({ date: n.utcDateTime.slice(0, 10), houseSystem: n.houseSystem, points: D(n.points), angles: D(n.angles), houses: n.houses.map(P), internalAspects: I(n.internalAspects), natalAspects: I(n.natalAspects), warnings: n.warnings.map((p) => p.kind) }))
    } : e,
    period: t.period ? { page: t.period.page, bodies: t.period.bodies, kinds: t.period.kinds, identities: B(t.period.events).map((n) => n.identity).sort() } : null
  };
}
function ne(s) {
  return JSON.stringify({
    localDate: s.input.birth.year + "-" + s.input.birth.month + "-" + s.input.birth.day,
    timezone: s.basis.timezone,
    dayChart: s.basis.dayChart,
    houseSystem: s.basis.houseSystem,
    points: D(s.points).map((t, e) => ({ ...t, dignities: s.points[e].dignities })),
    derived: D(s.derived),
    angles: D(s.angles),
    houses: s.houses.map((t) => t.signIndex),
    aspects: s.aspects.map((t) => [t.first, t.second, t.type, t.applying]).sort((t, e) => JSON.stringify(t).localeCompare(JSON.stringify(e))),
    patterns: s.patterns.map((t) => {
      var e, i, r, n;
      return [t.type, t.members.map((p) => p.id), (i = (e = t.apex) == null ? void 0 : e.id) != null ? i : null, (r = t.sign) != null ? r : null, (n = t.house) != null ? n : null];
    }),
    warnings: s.warnings.map((t) => t.kind),
    flow: se(s)
  });
}
function oe(s) {
  var f, m, g, h, $, x, S, l;
  const t = [], e = (o, a, c) => {
    a != null && Number.isFinite(a) && t.push([o, a, c]);
  };
  for (const o of s.points)
    e(`points.${o.id}.longitude`, o.longitude, 360), e(`points.${o.id}.latitude`, o.latitude), e(`points.${o.id}.distance`, o.distance), e(`points.${o.id}.speed`, o.speed);
  for (const o of [...s.derived, ...s.angles]) e(`points.${o.id}.longitude`, o.longitude, 360);
  for (const o of s.houses) e(`houses.${o.house}.longitude`, o.longitude, 360);
  for (const o of s.aspects) {
    const a = `aspects.${o.first}.${o.second}.${o.type}`;
    e(`${a}.deviation`, o.deviation), e(`${a}.separation`, o.separation), e(`${a}.strength`, o.strength);
  }
  for (const o of s.patterns) e(`patterns.${JSON.stringify([o.type, o.members.map((a) => a.id), (m = (f = o.apex) == null ? void 0 : f.id) != null ? m : null, (g = o.sign) != null ? g : null, (h = o.house) != null ? h : null])}.maxOrb`, o.maxOrb);
  const i = s.basis.trueSolarTimeCorrection;
  i && (e("trueSolar.longitudeCorrectionMinutes", i.longitudeCorrectionMinutes), e("trueSolar.equationOfTimeMinutes", i.equationOfTimeMinutes), e("trueSolar.totalCorrectionMinutes", i.totalCorrectionMinutes));
  const r = s.flow;
  if (!r) return t;
  const n = (o, a) => a.forEach((c) => {
    e(`${o}.points.${c.id}.longitude`, c.longitude, 360), e(`${o}.points.${c.id}.speed`, c.speed);
  }), p = (o, a) => a.forEach((c) => {
    const d = `${o}.aspects.${c.moving}.${c.natal}.${c.type}`;
    e(`${d}.deviation`, c.deviation), e(`${d}.angle`, c.actualAngle), e(`${d}.strength`, c.strength);
  });
  if (r.transit && (n("flow.transit", r.transit.points), p("flow.transit", r.transit.aspects)), (($ = r.secondary) == null ? void 0 : $.status) === "calculated" && (e("flow.secondary.ageYears", r.secondary.ageYears), e("flow.secondary.progressedTimestamp", Date.parse(r.secondary.progressedUtcDateTime)), n("flow.secondary", r.secondary.points), p("flow.secondary", r.secondary.aspects)), ((x = r.solarArc) == null ? void 0 : x.status) === "calculated" && (e("flow.solarArc.ageYears", r.solarArc.ageYears), e("flow.solarArc.arcDegrees", r.solarArc.arcDegrees, 360), n("flow.solarArc", r.solarArc.points), p("flow.solarArc", r.solarArc.aspects)), ((S = r.solarReturn) == null ? void 0 : S.status) === "calculated") for (const [o, a] of r.solarReturn.charts.entries()) {
    const c = `flow.solarReturn.${o}`;
    e(`${c}.timestamp`, Date.parse(a.utcDateTime)), n(c, [...a.points, ...a.angles]), a.houses.forEach((d, b) => e(`${c}.houses.${b + 1}.longitude`, d, 360)), p(`${c}.internal`, a.internalAspects), p(`${c}.natal`, a.natalAspects);
  }
  if (r.period) for (const { identity: o, event: a } of B(r.period.events)) {
    const c = `flow.period.events.${o}`;
    e(`${c}.utcTimestamp`, a.utcTimestamp);
    for (const d of (l = a.touches) != null ? l : []) e(`${c}.touch.${d.point}.${d.aspect}.deviation`, d.deviation);
  }
  return t;
}
function L(s, t) {
  for (const [e, i, r] of oe(t)) {
    const n = s[e];
    if (!n) {
      s[e] = { first: i, last: i, min: i, max: i, ...r ? { circularPeriod: r } : {} };
      continue;
    }
    const p = r ? i + Math.round((n.last - i) / r) * r : i;
    n.last = p, n.min = Math.min(n.min, p), n.max = Math.max(n.max, p);
  }
}
async function Y(s, t) {
  var x, S, l, o;
  const e = Date.parse(s.range.start), i = Date.parse(s.range.end), r = (i - e) / 1e3;
  if (!Number.isInteger(r) || r < 1 || r > 7200) throw new Error("西洋星盘出生范围须为 1 至 7200 秒的半开区间。");
  const n = s.birth, p = { year: n.year, month: n.month, day: n.day, hour: n.hour, minute: n.minute, second: (x = n.second) != null ? x : 0, timezone: n.timezone, timeZoneId: n.timeZoneId };
  if (_(p).utcTimestamp !== e) throw new Error("出生钟表时间必须与范围起点表示同一瞬时。");
  const f = (S = s.range.cursor) != null ? S : 0, m = Math.min(r, f + ((l = s.range.pageSize) != null ? l : s.flow ? 1 : 10));
  if (f >= r) throw new Error("出生范围游标超出范围。");
  const g = n.timeZoneId ? V(n.timeZoneId) : () => n.timezone, h = z(new Date(i - 1e3), g(i - 1e3));
  if (h.year < 1900 || h.year > 2100) throw new Error("出生范围须完全位于出生地当地 1900 至 2100 年。");
  const $ = [];
  for (let a = f; a < m; a++) {
    const c = e + a * 1e3, d = g(c), b = z(new Date(c), d);
    if (b.year < 1900 || b.year > 2100) throw new Error("出生范围须完全位于出生地当地 1900 至 2100 年。");
    const O = { ...n, ...b, timezone: d }, y = await W({ birth: O, options: s.options, flow: s.flow, prompt: s.prompt }, t);
    if (Date.parse(y.basis.utcDateTime) !== c) throw new Error("出生候选与真实瞬时不一致。");
    const C = ne(y), A = $.at(-1);
    if ((A == null ? void 0 : A.fingerprint) === C)
      A.endIndex = a + 1, A.last = y, L(A.metrics, y);
    else {
      const T = {};
      L(T, y), $.push({ startIndex: a, endIndex: a + 1, fingerprint: C, first: y, last: y, metrics: T });
    }
  }
  return {
    input: { birth: s.birth, range: s.range, ...s.options ? { options: s.options } : {}, ...s.flow ? { flow: s.flow } : {}, ...s.prompt ? { prompt: s.prompt } : {} },
    range: { startUtc: new Date(e).toISOString(), endUtc: new Date(i).toISOString(), totalSeconds: r, startIndex: f, endIndex: m, nextCursor: m < r ? m : null, complete: f === 0 && m === r, endExclusive: !0 },
    branches: $,
    limitation: `逐秒仅计算本页；邻页相同指纹的边界分支可合并。首末盘为实际候选秒，不代表确定出生时刻；连续指标为逐秒采样最小值和最大值，圆周值按顺序展开，可能超出 0–360。${(o = s.flow) != null && o.period ? "周期事件仅覆盖所选事件类型、星体与当前周期页；事件时刻范围来自各出生秒的采样。" : "未启用出生范围的周期事件扫描。"}`
  };
}
function re(s, t) {
  var r;
  const e = /^points\.(asc|mc|desc|ic|sun|moon)\.longitude$/.exec(s);
  if (e)
    return `${`${(r = ee[e[1]]) != null ? r : e[1]}黄经`}：${t.min.toFixed(4)}° 至 ${t.max.toFixed(4)}°${t.circularPeriod ? `（圆周 ${t.circularPeriod}°）` : ""}`;
  if (s === "flow.solarArc.arcDegrees")
    return `太阳弧推进度数：${t.min.toFixed(4)}° 至 ${t.max.toFixed(4)}°`;
  if (s === "flow.secondary.progressedTimestamp")
    return `次限推进时刻：${new Date(t.min).toISOString()} 至 ${new Date(t.max).toISOString()}`;
  const i = /^flow\.solarReturn\.(\d+)\.timestamp$/.exec(s);
  return i ? `第 ${Number(i[1]) + 1} 次太阳返照时刻：${new Date(t.min).toISOString()} 至 ${new Date(t.max).toISOString()}` : `${s}：${t.min} 至 ${t.max}${t.circularPeriod ? `（圆周 ${t.circularPeriod}）` : ""}`;
}
function Z(s, t, e) {
  const i = s.range.complete ? "已覆盖整个区间。" : `本页第 ${s.range.startIndex} 至 ${s.range.endIndex - 1} 秒。${s.range.nextCursor === null ? "没有下一页。" : `下一页游标：${s.range.nextCursor}；本页不能代表整个区间。`}`, r = `【西洋星盘出生范围】
UTC ${s.range.startUtc} 至 ${s.range.endUtc}（不含终点），共 ${s.range.totalSeconds} 秒；${i}
${s.limitation}`, n = e != null ? e : s.input.prompt, p = G(n == null ? void 0 : n.includeClassics), f = n != null && n.includeClassics ? { ...n, includeClassics: !1 } : n, m = /* @__PURE__ */ new Set(), g = (l, o) => {
    const a = /^【([^】\n]+)】/u.exec(l.trim());
    if (!a) return l;
    const c = a[0];
    return m.has(c) ? `【分支 ${o + 1} · ${a[1]}】${l.trim().slice(c.length)}` : (m.add(c), l.trim());
  }, h = s.branches.map((l, o) => {
    var j;
    const c = Object.entries(l.metrics).filter(([w]) => /^points\.(asc|mc|desc|ic|sun|moon)\.longitude$/.test(w) || /^flow\.(solarReturn\.\d+\.timestamp|solarArc\.arcDegrees|secondary\.progressedTimestamp)$/.test(w)).map(([w, M]) => re(w, M)).join(`
`), d = (j = l.first.flow) == null ? void 0 : j.period, b = d ? B(d.events) : [], O = (n == null ? void 0 : n.eventDetail) === "full" ? b : b.slice(0, 20), y = d ? `【周期事件出生范围】
UTC ${d.page.start} 至 ${d.page.end}（不含终点）；${d.page.nextCursor ? `下一周期页游标：${d.page.nextCursor}` : "该周期没有下一页"}。共 ${b.length} 项，列出 ${O.length} 项；时刻是该分支出生秒采样的最早至最晚 UTC。
${O.map(({ identity: w, sequence: M, event: u }) => {
      var J, U, k;
      const N = l.metrics[`flow.period.events.${w}.utcTimestamp`];
      if (!N) throw new Error("周期事件缺少时间范围。");
      const q = [u.movingName, u.targetName ? `${u.kind === "transit_aspect" ? "本命" : ""}${u.targetName}` : void 0, u.aspectName, u.sign, u.house ? `第${u.house}宫` : void 0, u.direction ? (J = K[u.direction]) != null ? J : u.direction : void 0, u.phase, u.eclipse ? (U = Q[u.eclipse]) != null ? U : u.eclipse : void 0].filter(Boolean).join(" "), F = (k = u.touches) == null ? void 0 : k.map((E) => {
        const R = l.metrics[`flow.period.events.${w}.touch.${E.point}.${E.aspect}.deviation`];
        if (!R) throw new Error("周期事件缺少本命触及范围。");
        return `${E.pointName}${E.aspect}偏差${R.min.toFixed(4)}°至${R.max.toFixed(4)}°`;
      }).join("、");
      return `${X[u.kind]} ${q}（同类第${M + 1}次）：${new Date(N.min).toISOString()} 至 ${new Date(N.max).toISOString()}${F ? `；${F}` : ""}`;
    }).join(`
`) || "本页无所选事件。"}
${d.limitations.join(`
`)}` : "", C = v(l.first, t, f, { includePeriod: !1 }).text.split(/\n{2,}(?=【[^】\n]+】)/u).filter((w) => !w.trim().startsWith("【局势要点】")).map((w) => g(w, o)), A = g(`【连续指标】
${c}
完整指标见结构化结果。`, o), T = y ? g(y, o) : "";
    return [
      `【${s.range.complete ? "区间" : "本页"}分支 ${o + 1}】
第 ${l.startIndex} 至 ${l.endIndex - 1} 秒；下列为首秒盘，实际范围见指标。`,
      ...C,
      A,
      T
    ].filter(Boolean).join(`

`);
  }), $ = te("astrolabe-range", s, t), x = $.length ? `【局势要点】
${$.join(`
`)}` : "";
  return { text: [r, x, p, ...h].filter(Boolean).join(`

`) };
}
async function ue(s, t) {
  const e = await Y(s, t);
  return { data: e, summary: { title: "西洋星盘出生范围", lines: [`本页 ${e.range.endIndex - e.range.startIndex}/${e.range.totalSeconds} 秒`, `分支 ${e.branches.length} 个`, e.range.nextCursor === null ? "已到末页" : `下一页：${e.range.nextCursor}`] }, prompt: Z(e, s.question, s.prompt) };
}
async function me(s, t, e, i, r) {
  const n = await Y(t, r);
  if (!H(s, n, 1e-9)) throw new Error("西洋星盘出生范围结果与输入不一致。");
  return Z(n, e, i);
}
export {
  B as astrolabePeriodOccurrences,
  ue as astrolabeRange,
  ne as astrolabeRangeFingerprint,
  oe as astrolabeRangeSamples,
  Y as calculateAstrolabeRangeData,
  me as promptForSavedAstrolabeRange,
  Z as renderAstrolabeRange
};
