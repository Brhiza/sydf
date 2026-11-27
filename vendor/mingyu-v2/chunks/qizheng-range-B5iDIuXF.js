import { s as Y } from "./json-value-BssMKh1L.js";
import { r as W } from "./birth-time-B877_aEw.js";
import { c as X, g as H } from "./civil-time-2-bieQ7Z.js";
import { r as ee, a as ne, b as te, c as se, d as oe, Q as ie, e as re } from "./qizheng-4oxqppHH.js";
import { f as ae, b as le } from "./situation-digest-B3lJx-Uw.js";
import { s as ge } from "./ziwei-DHrjizXe.js";
import { createSolarIlluminationCalculator as ce } from "./solar-illumination-CTXr6xoe.js";
function v(e) {
  const i = /* @__PURE__ */ new Map();
  return [...e].sort((t, o) => t.utcTimestamp - o.utcTimestamp).map((t) => {
    var a, n, f, p, $, w, h;
    const o = JSON.stringify([t.kind, t.movingStar, (a = t.targetStar) != null ? a : null, (n = t.aspectType) != null ? n : null, (f = t.aspectDirection) != null ? f : null, (p = t.stationDirection) != null ? p : null, ($ = t.palace) != null ? $ : null, (w = t.signBranch) != null ? w : null, t.timezone]), s = (h = i.get(o)) != null ? h : 0;
    return i.set(o, s + 1), { identity: `${o}#${s}`, event: t };
  });
}
function Q(e) {
  return e.map(({ name: i, kind: t, xiu: o, sevenStar: s, signIndex: a, signBranch: n, palace: f, retrograde: p, dignity: $, source: w, precision: h }) => ({ name: i, kind: t, xiu: o, sevenStar: s, signIndex: a, signBranch: n, palace: f, retrograde: p, dignity: $, source: w, precision: h }));
}
function G(e) {
  return e.map(({ star1: i, star2: t, type: o, closeness: s, precisionClass: a }) => ({ star1: i, star2: t, type: o, closeness: s, precisionClass: a })).sort((i, t) => {
    const o = `${i.star1}:${i.star2}:${i.type}`, s = `${t.star1}:${t.star2}:${t.type}`;
    return o < s ? -1 : o > s ? 1 : 0;
  });
}
function me(e) {
  var i, t;
  return JSON.stringify({
    localDate: e.basis.localDateTime.slice(0, 10),
    timezone: e.basis.timezone,
    timeBranchIndex: e.basis.timeBranchIndex,
    mingGong: e.mingGong,
    shenGong: e.shenGong,
    mingZhu: e.mingZhu,
    twelvePalaces: e.twelvePalaces,
    stars: Q(e.stars),
    aspects: G(e.aspects),
    shensha: e.shensha,
    enNan: e.enNan,
    moonPhase: { eightPhaseName: e.moonPhase.eightPhaseName, waxing: e.moonPhase.waxing, previous: e.moonPhase.previous.name, current: (t = (i = e.moonPhase.current) == null ? void 0 : i.name) != null ? t : null, next: e.moonPhase.next.name },
    illumination: { daylight: e.illumination.daylight, sunriseSunset: e.illumination.sunriseSunset.status, civilTwilight: e.illumination.civilTwilight.status, nauticalTwilight: e.illumination.nauticalTwilight.status, astronomicalTwilight: e.illumination.astronomicalTwilight.status },
    flowing: e.flowing ? {
      time: e.flowing.time,
      stars: Q(e.flowing.stars),
      transits: G(e.flowing.transits),
      period: e.flowing.period ? { mode: e.flowing.period.mode, startUtcMs: e.flowing.period.startUtcMs, endUtcMs: e.flowing.period.endUtcMs, movingStars: e.flowing.period.movingStars, natalStars: e.flowing.period.natalStars, aspectTypes: e.flowing.period.aspectTypes, identities: v(e.flowing.period.events).map((o) => o.identity).sort() } : null
    } : null,
    timeLords: e.timeLords
  });
}
function de(e) {
  var i, t, o, s, a;
  return [
    ...e.stars.flatMap((n) => [[`stars.${n.name}.longitude`, n.longitude, 360], [`stars.${n.name}.xiuDegree`, n.xiuDegree]]),
    ...e.aspects.flatMap((n) => [[`aspects.${n.star1}.${n.star2}.${n.type}.actualAngle`, n.actualAngle], [`aspects.${n.star1}.${n.star2}.${n.type}.orb`, n.orb]]),
    ...(t = (i = e.flowing) == null ? void 0 : i.stars.flatMap((n) => [[`flowing.stars.${n.name}.longitude`, n.longitude, 360], [`flowing.stars.${n.name}.xiuDegree`, n.xiuDegree]])) != null ? t : [],
    ...(s = (o = e.flowing) == null ? void 0 : o.transits.flatMap((n) => [[`flowing.transits.${n.star1}.${n.star2}.${n.type}.actualAngle`, n.actualAngle], [`flowing.transits.${n.star1}.${n.star2}.${n.type}.orb`, n.orb], [`flowing.transits.${n.star1}.${n.star2}.${n.type}.orbRatio`, n.orbRatio]])) != null ? s : [],
    ...(a = e.flowing) != null && a.period ? v(e.flowing.period.events).map(({ identity: n, event: f }) => [`period.events.${n}.utcTimestamp`, f.utcTimestamp]) : [],
    ["sun.geometricAltitudeDegrees", e.illumination.sun.geometricAltitudeDegrees],
    ["sun.azimuthDegrees", e.illumination.sun.azimuthDegrees, 360],
    ["moon.phaseAngleDegrees", e.moonPhase.phaseAngleDegrees, 360],
    ["moon.illuminationFraction", e.moonPhase.illuminationFraction],
    ["moon.approximateMoonAgeDays", e.moonPhase.approximateMoonAgeDays]
  ];
}
function Z(e, i) {
  for (const [t, o, s] of de(i)) {
    const a = e[t];
    if (!a) {
      e[t] = { first: o, last: o, min: o, max: o, ...s ? { circularPeriod: s } : {} };
      continue;
    }
    const n = s ? o + Math.round((a.last - o) / s) * s : o;
    a.last = n, a.min = Math.min(a.min, n), a.max = Math.max(a.max, n);
  }
}
async function q(e) {
  var h, I, E;
  const i = Date.parse(e.range.start), t = Date.parse(e.range.end), o = (t - i) / 1e3;
  if (!Number.isInteger(o) || o < 1 || o > 7200) throw new Error("七政出生范围必须为 1 至 7200 秒的半开区间。");
  const s = { ...e.birth, second: (h = e.birth.second) != null ? h : 0, ...e.birth.timeStandard === "true-solar" ? {} : { longitude: void 0 } };
  if (W(s).utcTimestamp !== i) throw new Error("出生钟表时间必须与范围起点表示同一瞬时。");
  const a = (I = e.range.cursor) != null ? I : 0, n = Math.min(o, a + ((E = e.range.pageSize) != null ? E : e.periodEvents ? 1 : 30));
  if (a >= o) throw new Error("范围游标超出待计算的秒数。");
  const f = e.birth.timeZoneId ? X(e.birth.timeZoneId) : () => e.birth.timezone, p = H(new Date(t - 1e3), f(t - 1e3));
  if (p.year < 1900 || p.year > 2200) throw new Error("七政出生范围必须完全位于当地 1900 至 2200 年。");
  if (e.gender && e.flow) {
    const d = te(e.flow, e.birth);
    if (d.timestamp < t - 1e3 || d.flowYear < p.year) throw new Error("行限的流曜时刻不得早于出生时刻；出生范围的所有候选均须满足。");
  }
  const $ = [], w = {
    solarIllumination: ce(),
    moonPhase: re(),
    ...e.periodEvents && n - a > 1 ? { periodSamples: se() } : {}
  };
  for (let d = a; d < n; d++) {
    const M = i + d * 1e3, z = f(M), b = H(new Date(M), z);
    if (b.year < 1900 || b.year > 2200) throw new Error("七政出生范围必须完全位于当地 1900 至 2200 年。");
    const k = { ...e.birth, ...b, timezone: z }, D = await oe({ birth: k, gender: e.gender, flow: e.flow, periodEvents: e.periodEvents, options: e.options, prompt: e.prompt }, w), g = me(D), c = $.at(-1);
    if ((c == null ? void 0 : c.fingerprint) === g)
      c.endIndex = d + 1, c.last = D, Z(c.metrics, D);
    else {
      const m = {};
      Z(m, D), $.push({ startIndex: d, endIndex: d + 1, fingerprint: g, first: D, last: D, metrics: m });
    }
  }
  return {
    input: { birth: e.birth, range: e.range, ...e.gender ? { gender: e.gender } : {}, ...e.flow ? { flow: e.flow } : {}, ...e.periodEvents !== void 0 ? { periodEvents: e.periodEvents } : {}, ...e.options ? { options: e.options } : {}, ...e.prompt ? { prompt: e.prompt } : {} },
    range: { startUtc: new Date(i).toISOString(), endUtc: new Date(t).toISOString(), totalSeconds: o, startIndex: a, endIndex: n, nextCursor: n < o ? n : null, complete: a === 0 && n === o, endExclusive: !0 },
    branches: $,
    limitation: `逐秒采样仅覆盖本页；相邻页指纹相同的边界分支属于同一连续分支。连续指标为采样最小最大值；圆周指标相对分支首值展开，可能超出 0–360。${e.periodEvents ? "周期事件仅覆盖结果列出的星曜与相位；时间范围为出生采样所得最小值和最大值。" : "流曜仅为指定瞬时，未扫描周期事件。"}`
  };
}
function F(e, i, t) {
  const o = `【七政四余出生时间范围】
UTC ${e.range.startUtc} 至 ${e.range.endUtc}（不含终点），共 ${e.range.totalSeconds} 秒；${e.range.complete ? "已覆盖整个区间。" : `本页覆盖第 ${e.range.startIndex} 至 ${e.range.endIndex - 1} 秒。${e.range.nextCursor === null ? "没有下一页。" : `下一页 cursor=${e.range.nextCursor}；本页不能代表完整区间。`}`}
${e.limitation}`, s = t != null ? t : e.input.prompt, a = s != null && s.includeStarMeanings ? ee(e.branches[0].first.stars) : "", n = s != null && s.includeClassics ? ae(ge(ie), "典籍片段") : "", f = s && (s.includeStarMeanings || s.includeClassics) ? { ...s, includeStarMeanings: !1, includeClassics: !1 } : s, p = /* @__PURE__ */ new Set(["【主题与任务】", "【限制】", "【问题】"]), $ = /* @__PURE__ */ new Set(["【局势要点】"]), w = (g) => g.split(/\n{2,}(?=【[^】\n]+】)/u).map((c) => {
    var u;
    const m = /^(【[^】\n]+】)/u.exec(c.trim());
    return { header: (u = m == null ? void 0 : m[1]) != null ? u : "", block: c.trim() };
  });
  let h = [], I = /* @__PURE__ */ new Map();
  const E = /* @__PURE__ */ new Set(), d = (g, c) => {
    const m = /^【([^】\n]+)】/u.exec(g);
    if (!m) return g;
    const u = m[0];
    return E.has(u) ? `【分支 ${c + 1} · ${m[1]}】${g.slice(u.length)}` : (E.add(u), g);
  }, M = e.branches.map((g, c) => {
    var O, j, L;
    const m = (s == null ? void 0 : s.scope) === "natal" ? [] : v((L = (j = (O = g.first.flowing) == null ? void 0 : O.period) == null ? void 0 : j.events) != null ? L : []), u = (s == null ? void 0 : s.eventDetail) === "full" ? m : m.slice(0, 20), P = u.length ? `【周期事件出生范围】
共 ${m.length} 项，列出 ${u.length} 项；事件时刻为分支内出生秒采样的最小至最大 UTC。
${u.map(({ identity: l, event: r }) => {
      var x;
      const y = g.metrics[`period.events.${l}.utcTimestamp`], S = Number(l.slice(l.lastIndexOf("#") + 1)) + 1;
      return `${r.kind} ${r.movingStar}${r.targetStar ? ` → ${r.targetStar}` : ""}${r.aspectType ? ` ${r.aspectType}` : ""}${r.aspectDirection ? ` ${r.aspectDirection}` : ""}${r.stationDirection ? ` ${r.stationDirection}` : ""}${r.signBranch ? ` ${r.signBranch}宫${(x = r.palace) != null ? x : ""}` : ""}（同类第${S}次）：${new Date(y.min).toISOString()} 至 ${new Date(y.max).toISOString()}`;
    }).join(`
`)}` : "", N = P ? `

${d(P, c)}` : "", _ = ne(g.first, i, f).text, R = w(_), A = R.filter((l) => !p.has(l.header) && !$.has(l.header));
    if (c === 0) {
      h = R.filter((r) => p.has(r.header)).map((r) => r.block), I = new Map(A.map((r) => [r.header, r.block]));
      const l = A.map((r) => d(r.block, c));
      return `【${e.range.complete ? "区间" : "本页"}分支 1】
第 ${g.startIndex} 至 ${g.endIndex - 1} 秒；以下仅为该分支首秒盘面，连续指标范围见结构化结果。

${l.join(`

`)}${N}`;
    }
    const B = (l) => l.replace(/\d+(?:\.\d+)?°/g, "°").replace(/\s+/g, " ").trim(), T = [], C = [];
    for (const l of A) {
      const r = l.header ? I.get(l.header) : void 0;
      if (l.header && r) {
        if (r === l.block) {
          T.push(l.header.slice(1, -1));
          continue;
        }
        if (l.header === "【吊照】" && B(r) === B(l.block)) {
          T.push("吊照（仅度数微动）");
          continue;
        }
        if (l.header === "【十一星】") {
          const y = r.split(`
`).slice(1), S = l.block.split(`
`).slice(1), x = S.filter((V, K) => {
            var U;
            return B(V) !== B((U = y[K]) != null ? U : "");
          });
          x.length === 0 ? T.push("十一星（仅黄经微动）") : C.push(d(`【十一星（仅列变化项）】
${x.join(`
`)}
其余 ${S.length - x.length} 颗星曜宿宫与分支 1 一致（仅黄经微动）。`, c));
          continue;
        }
        if (l.header === "【七政四余本命】") {
          const y = new Set(r.split(`
`).slice(1)), S = l.block.split(`
`).slice(1).filter((x) => !y.has(x));
          if (S.length > 0 && S.length < l.block.split(`
`).length - 1) {
            C.push(d(`【七政四余本命（与分支 1 差异项）】
${S.join(`
`)}`, c));
            continue;
          }
        }
      }
      C.push(d(l.block, c));
    }
    const J = [T.length ? `与分支 1 完全相同的段落（略去重复）：${T.join("、")}。` : "", ...C].filter(Boolean).join(`

`);
    return `【${e.range.complete ? "区间" : "本页"}分支 ${c + 1}】
第 ${g.startIndex} 至 ${g.endIndex - 1} 秒；以下仅为该分支首秒盘面（与分支 1 相同项已折叠），连续指标范围见结构化结果。

${J}${N}`;
  }), z = e.branches.length > 1 ? `【分支差异速览】
${e.branches.map((g, c) => {
    const m = g.first, u = m.stars.find((P) => P.name === "月亮");
    return `分支 ${c + 1}（第 ${g.startIndex}–${g.endIndex - 1} 秒）：命宫${m.mingGong}、身宫${m.shenGong}、命主${m.mingZhu}、度主${m.mingDu.duZhu}${u ? `、月亮在${u.signBranch}宫${u.palace}` : ""}`;
  }).join(`
`)}` : "", b = le("qizheng-range", e, i), k = b.length ? `【局势要点】
${b.join(`
`)}` : "";
  return { text: [o, k, z, a, n, ...M, ...h].filter(Boolean).join(`

`) };
}
async function De(e) {
  const i = await q(e);
  return { data: i, summary: { title: "七政四余出生范围", lines: [`本页 ${i.range.endIndex - i.range.startIndex}/${i.range.totalSeconds} 秒`, `本页分支：${i.branches.length}`, i.range.nextCursor === null ? "已到末页" : `下一页：${i.range.nextCursor}`] }, prompt: F(i, e.question, e.prompt) };
}
async function be(e, i, t, o) {
  const s = await q(i);
  if (!Y(e, s, 1e-9)) throw new Error("七政出生范围结果与输入不一致。");
  return F(s, t, o);
}
export {
  be as promptForSavedQizhengRange,
  v as qizhengPeriodEventOccurrences,
  De as qizhengRange,
  me as qizhengRangeFingerprint,
  de as qizhengRangeSamples,
  F as renderQizhengRange
};
