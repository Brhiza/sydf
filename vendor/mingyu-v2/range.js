import { e as y, q as M } from "./chunks/fortune-scope-Dc5KvWtc.js";
import { s as S } from "./chunks/json-value-BssMKh1L.js";
import { renderAstrolabeRange as O, astrolabeRangeSamples as q, astrolabeRangeFingerprint as C } from "./chunks/astrolabe-range-K00il3iW.js";
import { astrolabeRange as W } from "./chunks/astrolabe-range-K00il3iW.js";
import { renderQizhengRange as D, qizhengRangeSamples as $, qizhengRangeFingerprint as F } from "./chunks/qizheng-range-B5iDIuXF.js";
import { qizhengRange as Y } from "./chunks/qizheng-range-B5iDIuXF.js";
function N(r, t) {
  if (r.circularPeriod !== t.circularPeriod) throw new Error("连续指标周期不一致。");
  const i = r.circularPeriod, e = i ? Math.round((r.last - t.first) / i) * i : 0;
  return { first: r.first, last: t.last + e, min: Math.min(r.min, t.min + e), max: Math.max(r.max, t.max + e), ...i ? { circularPeriod: i } : {} };
}
function j(r) {
  return r && [r.first, r.last, r.min, r.max].every(Number.isFinite) && r.min <= r.max && r.first >= r.min && r.first <= r.max && r.last >= r.min && r.last <= r.max && (r.circularPeriod === void 0 || Number.isFinite(r.circularPeriod) && r.circularPeriod > 0);
}
function k(r, t, i, e) {
  const n = new Map(t.map(([l, s, f]) => [l, { value: s, period: f }])), g = new Map(i.map(([l, s, f]) => [l, { value: s, period: f }]));
  if (n.size !== t.length || g.size !== i.length || Object.keys(r).length !== n.size || n.size !== g.size) return !1;
  const a = (l, s) => Number.isFinite(l) && Number.isFinite(s) && Math.abs(l - s) <= 1e-8;
  for (const [l, s] of n) {
    const f = g.get(l), m = r[l];
    if (!f || !m || !j(m) || s.period !== f.period || m.circularPeriod !== s.period || !a(m.first, s.value)) return !1;
    const d = m.last - f.value;
    if (!a(d, s.period ? Math.round(d / s.period) * s.period : 0) || e === 1 && (!a(m.min, m.first) || !a(m.max, m.first) || !a(m.last, m.first))) return !1;
  }
  return !0;
}
function A(r, t) {
  if (r.endIndex !== t.startIndex || r.fingerprint !== t.fingerprint) throw new Error("只有相邻的相同分支可以合并。");
  const i = Object.keys(r.metrics).sort(), e = Object.keys(t.metrics).sort();
  if (!S(i, e)) throw new Error("相邻分支的连续指标不一致。");
  r.metrics = Object.fromEntries(i.map((n) => [n, N(r.metrics[n], t.metrics[n])])), r.endIndex = t.endIndex, r.last = t.last;
}
function z(r, t, i, e) {
  var w, p, u, h, x, b, I, E, P;
  if (!r || !r.input || !r.range || !Array.isArray(r.branches)) throw new Error("出生范围分页格式无效。");
  const n = Date.parse(t.range.start), g = Date.parse(t.range.end), a = (g - n) / 1e3, l = (w = t.range.pageSize) != null ? w : e.defaultPageSize, s = Math.min(a, i + l), f = r.input, m = t;
  if (e.inputKeys.some((o) => !S(f[o], m[o])) || Date.parse((u = (p = r.input.range) == null ? void 0 : p.start) != null ? u : "") !== n || Date.parse((x = (h = r.input.range) == null ? void 0 : h.end) != null ? x : "") !== g || ((I = (b = r.input.range) == null ? void 0 : b.cursor) != null ? I : 0) !== i || ((P = (E = r.input.range) == null ? void 0 : E.pageSize) != null ? P : e.defaultPageSize) !== l)
    throw new Error("出生范围分页输入不一致。");
  const { range: d } = r;
  if (!Number.isInteger(a) || a < 1 || a > 7200 || d.startUtc !== new Date(n).toISOString() || d.endUtc !== new Date(g).toISOString() || d.totalSeconds !== a || d.startIndex !== i || d.endIndex !== s || d.nextCursor !== (s < a ? s : null) || d.complete !== (i === 0 && s === a) || d.endExclusive !== !0)
    throw new Error("出生范围分页游标或覆盖范围不一致。");
  let c = i;
  for (const o of r.branches) {
    if (!o || o.startIndex !== c || !Number.isInteger(o.endIndex) || o.endIndex <= c || o.endIndex > s || !o.metrics || !Object.keys(o.metrics).length)
      throw new Error("出生范围分页分支不连续。");
    if (e.timestampOf(o.first) !== n + o.startIndex * 1e3 || e.timestampOf(o.last) !== n + (o.endIndex - 1) * 1e3 || e.fingerprint(o.first) !== o.fingerprint || e.fingerprint(o.last) !== o.fingerprint || !k(o.metrics, e.samples(o.first), e.samples(o.last), o.endIndex - o.startIndex))
      throw new Error("出生范围分页盘面或指标不一致。");
    c = o.endIndex;
  }
  if (c !== s) throw new Error("出生范围分页存在缺失。");
}
async function R(r, t, i, e = {}) {
  var l, s, f, m;
  if (((l = r.range.cursor) != null ? l : 0) !== 0) throw new Error("完整区间收集必须从游标 0 开始。");
  const n = [];
  let g = 0, a;
  for (; ; ) {
    if ((s = e.signal) != null && s.aborted) throw new Error("出生范围收集已取消。");
    const d = { ...r, range: { ...r.range, cursor: g } }, c = await t(d, e.signal);
    if ((f = e.signal) != null && f.aborted) throw new Error("出生范围收集已取消。");
    i(c, d, g);
    for (const w of c.branches) {
      const p = structuredClone(w), u = n.at(-1);
      u && u.endIndex === p.startIndex && u.fingerprint === p.fingerprint ? A(u, p) : n.push(p);
    }
    if (a = c, (m = e.onProgress) == null || m.call(e, c.range.endIndex, c.range.totalSeconds), c.range.nextCursor === null) break;
    g = c.range.nextCursor, e.yieldControl && await e.yieldControl();
  }
  return { lastPage: a, branches: n };
}
function K(r, t, i) {
  z(r, t, i, {
    defaultPageSize: t.flow ? 1 : 10,
    inputKeys: ["birth", "options", "flow", "prompt"],
    timestampOf: (e) => {
      var n;
      return Date.parse((n = e == null ? void 0 : e.basis) == null ? void 0 : n.utcDateTime);
    },
    fingerprint: C,
    samples: q
  });
}
async function V(r, t, i = {}) {
  var l;
  const e = y.parse(r), { lastPage: n, branches: g } = await R(e, t, K, i), a = {
    ...n,
    input: { birth: e.birth, range: e.range, ...e.options ? { options: e.options } : {}, ...e.flow ? { flow: e.flow } : {}, ...e.prompt ? { prompt: e.prompt } : {} },
    range: { ...n.range, startIndex: 0, endIndex: n.range.totalSeconds, complete: !0, nextCursor: null },
    branches: g,
    limitation: `已按整秒覆盖完整出生区间；首末盘为候选秒，不代表确定出生时刻。连续指标为逐秒采样最小值和最大值，圆周值按顺序展开，可能超出 0–360。${(l = e.flow) != null && l.period ? "周期事件只覆盖当前周期页，事件时刻范围来自各出生秒采样。" : "未启用出生范围的周期事件扫描。"}收集器只校验分页一致性，不证明来源真实性。`
  };
  return { data: a, summary: { title: "西洋星盘出生范围（完整收集）", lines: [`完整覆盖 ${a.range.totalSeconds} 秒`, `连续分支：${g.length}`] }, prompt: O(a, e.question, e.prompt) };
}
function B(r, t, i) {
  z(r, t, i, {
    defaultPageSize: t.periodEvents ? 1 : 30,
    inputKeys: ["birth", "prompt", "flow", "gender", "periodEvents"],
    timestampOf: (e) => {
      var n;
      return (n = e == null ? void 0 : e.basis) == null ? void 0 : n.utcTimestamp;
    },
    fingerprint: F,
    samples: $
  });
}
async function G(r, t, i = {}) {
  const e = M.parse(r), { lastPage: n, branches: g } = await R(e, t, B, i), a = {
    ...n,
    input: { birth: e.birth, range: e.range, ...e.gender ? { gender: e.gender } : {}, ...e.flow ? { flow: e.flow } : {}, ...e.periodEvents !== void 0 ? { periodEvents: e.periodEvents } : {}, ...e.prompt ? { prompt: e.prompt } : {} },
    range: { ...n.range, startIndex: 0, endIndex: n.range.totalSeconds, complete: !0, nextCursor: null },
    branches: g,
    limitation: `已按整秒覆盖完整区间；连续指标为采样最小最大值。圆周指标从首值开始逐秒展开，可能超出 0–360。${e.periodEvents ? "周期事件仅覆盖结果列出的星曜与相位；时间范围为出生采样所得最小值和最大值。" : "流曜仅为指定瞬时，未扫描周期事件。"}收集器只校验分页一致性，不证明来源真实性。`
  };
  return { data: a, summary: { title: "七政四余出生范围（完整收集）", lines: [`完整覆盖 ${a.range.totalSeconds} 秒`, `连续分支：${g.length}`] }, prompt: D(a, e.question, e.prompt) };
}
export {
  W as astrolabeRange,
  V as collectAstrolabeRange,
  G as collectQizhengRange,
  Y as qizhengRange
};
