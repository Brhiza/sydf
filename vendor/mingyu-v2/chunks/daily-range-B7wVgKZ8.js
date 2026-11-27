import { p as u, x as _ } from "./calendar-B2sdi6Qs.js";
const b = 8 * 36e5, A = Date.UTC(2e3, 0, 1), C = 31;
function T(t) {
  return String(t).padStart(2, "0");
}
function d(t) {
  return `${t.year}-${T(t.month)}-${T(t.day)}`;
}
function f(t) {
  const a = t.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!a) throw new Error(`无效日期格式：${t}，请使用 YYYY-MM-DD`);
  const e = Number(a[1]), o = Number(a[2]), s = Number(a[3]), n = new Date(Date.UTC(e, o - 1, s));
  if (n.getUTCFullYear() !== e || n.getUTCMonth() + 1 !== o || n.getUTCDate() !== s)
    throw new Error(`不存在的公历日期：${t}`);
  return { year: e, month: o, day: s };
}
function E(t) {
  const a = typeof t == "number" && Number.isFinite(t) ? t : Date.now(), e = new Date(a + b);
  return { year: e.getUTCFullYear(), month: e.getUTCMonth() + 1, day: e.getUTCDate() };
}
function U(t, a) {
  const e = new Date(Date.UTC(t.year, t.month - 1, t.day + a));
  return { year: e.getUTCFullYear(), month: e.getUTCMonth() + 1, day: e.getUTCDate() };
}
function w(t, a, e) {
  const o = Math.round((Date.UTC(t, a - 1, e) - A) / 864e5);
  return _(54 + o);
}
function F(t, a) {
  var l, D;
  const e = E(a);
  if ("preset" in t) {
    if (t.preset === "week") {
      const i = t.anchorDate ? f(t.anchorDate) : e, h = Array.from({ length: 7 }, (S, Y) => U(i, Y));
      return {
        startDate: d(h[0]),
        endDate: d(h[h.length - 1]),
        daysCount: h.length,
        label: `整周流日（${d(h[0])} 至 ${d(h[6])}，共7天）`,
        dates: h
      };
    }
    const y = t.anchorDate ? f(t.anchorDate) : e, c = (l = t.year) != null ? l : y.year, m = (D = t.month) != null ? D : y.month, $ = new Date(Date.UTC(c, m, 0)).getUTCDate(), g = Array.from({ length: $ }, (i, h) => ({ year: c, month: m, day: h + 1 }));
    return {
      startDate: d(g[0]),
      endDate: d(g[g.length - 1]),
      daysCount: g.length,
      label: `整月流日（${c}年${m}月，共${$}天）`,
      dates: g
    };
  }
  const o = f(t.startDate), s = f(t.endDate), n = Math.round(
    (Date.UTC(s.year, s.month - 1, s.day) - Date.UTC(o.year, o.month - 1, o.day)) / 864e5
  );
  if (n < 0)
    throw new Error(`流日区间结束日期（${t.endDate}）不能早于开始日期（${t.startDate}）`);
  if (n + 1 > C)
    throw new Error(`单次手动区间流日最多支持 ${C} 天（当前请求 ${n + 1} 天）`);
  const r = Array.from({ length: n + 1 }, (y, c) => U(o, c));
  return {
    startDate: t.startDate,
    endDate: t.endDate,
    daysCount: r.length,
    label: `指定区间流日（${t.startDate} 至 ${t.endDate}，共${r.length}天）`,
    dates: r
  };
}
function M(t, a) {
  const e = [];
  for (let o = 0; o < t.length; o += a)
    e.push(t.slice(o, o + a));
  return e;
}
function j(t, a) {
  const e = a.day.zhi, o = a.month.zhi, s = t.dates.map((r) => {
    const l = w(r.year, r.month, r.day), D = l[1], y = u(D, e), c = u(D, o), m = y && c ? "(冲月日支)" : y ? "(冲日支)" : c ? "(冲月支)" : "";
    return `${r.month}/${r.day}${l}${m}`;
  }), n = M(s, 8).map((r) => r.join("｜"));
  return ["【手动区间流日一览】", `${t.label}`, ...n].join(`
`);
}
const N = {
  甲: "太阳",
  乙: "太阴",
  丙: "廉贞",
  丁: "巨门",
  戊: "天机",
  己: "文曲",
  庚: "天同",
  辛: "文昌",
  壬: "武曲",
  癸: "贪狼"
};
function k(t, a) {
  const e = /* @__PURE__ */ new Map();
  for (const n of a)
    e.set(n.earthlyBranch, n.name);
  const o = t.dates.map((n) => {
    const r = w(n.year, n.month, n.day), l = r[0], D = r[1], y = e.get(D) || D, c = N[l] || "";
    return `${n.month}/${n.day}${r}(${y}${c ? `·忌${c.slice(0, 2)}` : ""})`;
  }), s = M(o, 6).map((n) => n.join("｜"));
  return ["【手动区间流日一览】", `${t.label}（按流日干支对应本命宫位与日干化忌）`, ...s].join(`
`);
}
export {
  k as a,
  j as f,
  F as r
};
