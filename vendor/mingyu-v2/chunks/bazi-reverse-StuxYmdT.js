import { v as Z, w as q, b as I, J as A, e as rt, x as H, y as ot } from "./calendar-B2sdi6Qs.js";
import { s as it } from "./json-value-BssMKh1L.js";
import { C as st } from "./birth-time-B877_aEw.js";
import { trueSolarTime as Y } from "./true-solar-B98BZutj.js";
import { b as lt, c as dt } from "./pillars-C8OP5cue.js";
import { a as ut, b as ct } from "./situation-digest-B3lJx-Uw.js";
import { a as v, f as N, g as y } from "./civil-time-2-bieQ7Z.js";
const f = 36e5, c = 24 * f, C = Date.UTC(2e3, 0, 1, 4, 0, 0), b = C - 12 * f, V = v(1582, 9, 15, -8), ht = v(1900, 0, 1, -8), S = ["year", "month", "day", "hour"], J = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, D = (t) => String(t).padStart(2, "0");
function K(t) {
  return Math.round((t - 2451545) * 86400) * 1e3 + C;
}
function Q(t) {
  return 2451545 + (t - C) / c;
}
function F(t) {
  return t >= 1583 ? v(t, 0, 1, -8) : K(A.fromYmdHms(t, 1, 1, 0, 0, 0).getDay());
}
function X(t) {
  return ((Math.floor((t - b + f) / c) - 6) % 60 + 60) % 60;
}
function ft(t) {
  const n = ((t - b) % c + c) % c, a = Math.floor(n / f);
  return Math.floor((a + 1) / 2) % 12;
}
function mt(t) {
  const n = Object.fromEntries(S.map((l) => {
    try {
      return [l, Z(t[l])];
    } catch {
      throw new Error(`${J[l]}不是有效的六十甲子。`);
    }
  })), a = n.year % 10, o = (n.month % 12 + 10) % 12;
  if (n.month % 10 !== (a % 5 * 2 + 2 + o) % 10) throw new Error("年柱与月柱不符合五虎遁排月规则。");
  const s = n.day % 10, i = n.hour % 12;
  if (n.hour % 10 !== (s % 5 * 2 + i) % 10) throw new Error("日柱与时柱不符合五鼠遁排时规则。");
  return { yearIndex: n.year, dayIndex: n.day, monthIndex: o, hourBranch: i };
}
function O(t) {
  if (t >= V) return `${N(y(new Date(t), 8))}+08:00`;
  const n = A.fromJulianDay(Q(t)).getSolarTime();
  return `${String(n.getYear()).padStart(4, "0")}-${D(n.getMonth())}-${D(n.getDay())}T${D(n.getHour())}:${D(n.getMinute())}:${D(n.getSecond())}+08:00`;
}
function T(t) {
  return t.getYear() >= 1 ? K(t.getJulianDay().getSolarTime().getJulianDay().getDay()) : Math.floor((t.getJulianDay().getDay() - 2451545) * 86400) * 1e3 + C;
}
function _(t, n) {
  if (t >= ht) {
    const d = rt(new Date(t)).ganzhi;
    if (n === void 0) return d;
    const p = Y(new Date(t), n).effectiveTimestamp, $ = y(new Date(p), 8), h = dt($);
    return { year: d.year, month: d.month, day: h.day, hour: h.hour };
  }
  const a = t >= V ? y(new Date(t), 8).year : A.fromJulianDay(Q(t)).getSolarTime().getYear();
  let e = a;
  t < T(I.fromIndex(a, 3)) ? e = a - 1 : t >= T(I.fromIndex(a + 1, 3)) && (e = a + 1);
  let o = 0;
  for (let d = 11; d >= 0; d--)
    if (t >= T(I.fromIndex(e, 3).next(d * 2))) {
      o = d;
      break;
    }
  const s = n !== void 0 ? Y(new Date(t), n).effectiveTimestamp : t, i = X(s), l = ft(s), u = ((6 * ((i % 5 * 2 + l) % 10) - 5 * l) % 60 + 60) % 60;
  return {
    year: q(e),
    month: ot(e, o),
    day: H(i),
    hour: H(u)
  };
}
function W(t, n, a) {
  const e = _(t, a);
  return S.every((o) => e[o] === n[o]);
}
function L(t, n) {
  const a = _(t - 1e3, n), e = _(t, n);
  return a.year !== e.year || a.month !== e.month ? "节气交接" : a.day !== e.day ? "子时换日" : "时辰交接";
}
function P(t, n) {
  const a = Math.round(n * 24e4 - 288e5);
  let e = Math.round((t - a) / 1e3) * 1e3;
  for (let i = 0; i < 3; i++) {
    const l = Y(new Date(e), n).effectiveTimestamp - e;
    e = Math.round((t - l) / 1e3) * 1e3;
  }
  let o = e - 12e4, s = e + 12e4;
  for (; s - o > 1e3; ) {
    const i = Math.floor((o + s) / 2e3) * 1e3;
    Y(new Date(i), n).effectiveTimestamp < t ? o = i : s = i;
  }
  return s;
}
function gt(t, n) {
  const a = y(new Date(t), 8), e = st.find((l) => l.start[0] === a.year);
  if (!e) return;
  const o = v(e.start[0], e.start[1] - 1, e.start[2], e.start[3] - 1 - 8), s = v(e.end[0], e.end[1] - 1, e.end[2], e.end[3] - 1 - 8);
  return t < s && n > o ? {
    inDst: !0,
    dstWallStart: `${N(y(new Date(t), 9))}+09:00`,
    dstWallEnd: `${N(y(new Date(n), 9))}+09:00`,
    note: "处于 1986–1991 中国夏令时期间；当时拨快 1 小时的夏令时钟表记录对应 dstWallStart 至 dstWallEnd。"
  } : { inDst: !1 };
}
function k(t) {
  if (!Number.isInteger(t.startYear) || !Number.isInteger(t.endYear) || t.startYear < 1 || t.endYear > 2100 || t.startYear > t.endYear) throw new Error("查询年份须在 1 至 2100 之间，且起始年不晚于结束年。");
  if (t.longitude !== void 0 && (!Number.isFinite(t.longitude) || t.longitude < -180 || t.longitude > 180)) throw new Error("经度须在 -180 至 180 度之间。");
  const { yearIndex: n, dayIndex: a, monthIndex: e, hourBranch: o } = mt(t.pillars), s = F(t.startYear), i = F(t.endYear + 1), l = [], r = t.startYear - 1, u = Z(q(r));
  for (let h = r + (n - u + 60) % 60; h <= t.endYear; h += 60) {
    const x = I.fromIndex(h, 3).next(e * 2), M = Math.max(T(x), s), E = Math.min(T(x.next(2)), i);
    if (M >= E) continue;
    const U = Math.floor((M - b) / c) * c + b - c, nt = X(U + 12 * f);
    for (let w = U + (a - nt + 60) % 60 * c; w < E + c; w += 60 * c) {
      const j = o === 0 ? w - f : w + (o * 2 - 1) * f, G = j + 2 * f, et = t.longitude !== void 0 ? P(j, t.longitude) : j, at = t.longitude !== void 0 ? P(G, t.longitude) : G, m = Math.max(M, et), g = Math.min(E, at);
      if (m >= g) continue;
      if (!W(m, t.pillars, t.longitude) || !W(g - 1e3, t.pillars, t.longitude)) throw new Error("反推候选的边界与正向排盘不一致。");
      const B = O(m), R = O(g), z = t.applyChinaDst ? gt(m, g) : void 0;
      l.push({
        start: B,
        end: R,
        startTimestamp: m,
        endTimestamp: g,
        endExclusive: !0,
        startBoundary: m === s ? "查询范围开始" : L(m, t.longitude),
        endBoundary: g === i ? "查询范围结束" : L(g, t.longitude),
        ...z ? { chinaDst: z } : {},
        birthRange: t.longitude !== void 0 ? { start: B, end: R, timezone: 8, timeStandard: "true-solar", longitude: t.longitude } : { start: B, end: R, timezone: 8, pillars: { ...t.pillars } }
      });
    }
  }
  l.sort((h, x) => h.startTimestamp - x.startTimestamp);
  const d = {
    pillars: { ...t.pillars },
    startYear: t.startYear,
    endYear: t.endYear,
    ...t.longitude !== void 0 ? { longitude: t.longitude } : {},
    ...t.applyChinaDst !== void 0 ? { applyChinaDst: t.applyChinaDst } : {}
  }, p = {
    timezone: "标准北京时间 UTC+8",
    month: "节气月",
    dayChange: "23点换日",
    interval: "起点含、终点不含",
    ...t.longitude !== void 0 ? { timeStandard: `真太阳时（经度 ${t.longitude}°）` } : {},
    ...t.applyChinaDst ? { chinaDst: "已标注 1986–1991 中国历史夏令时钟表范围" } : {}
  }, $ = t.longitude !== void 0 ? "候选已按所给经度的真太阳时换算为标准北京时间（UTC+8）范围，不代表已经确定具体出生秒。" : "候选只是满足四柱的时间范围，不代表已经确定实际出生时间；不使用地方历史夏令时或真太阳时。";
  return { input: d, candidates: l, candidateCount: l.length, policy: p, limitation: $ };
}
function tt(t, n) {
  const a = lt(t.input.pillars), e = ut(a), o = S.map((r) => {
    const u = a[r];
    return `${J[r]}：${u.ganZhi}（${u.tenGod}）；藏干 ${u.hiddenStems.map((d) => `${d.stem}${d.tenGod}`).join("、")}；纳音 ${u.naYin}；旬空 ${u.voidBranches.join("、")}；十二长生 ${u.lifeStage}`;
  }).join(`
`), s = e.relations.map((r) => `${r.positions.map((u) => J[u]).join("、")}${r.values.join("")}：${r.name}${r.element ? `（${r.element}）` : ""}`).join("；") || "未见明显干支合冲刑害", i = ct("bazi-reverse", t, n);
  return { text: [
    `【四柱反推】
年、月、日、时：${S.map((r) => t.input.pillars[r]).join(" ")}；公历年份 ${t.input.startYear}–${t.input.endYear}（含两端）${t.input.longitude !== void 0 ? `；真太阳时经度 ${t.input.longitude}°` : ""}${t.input.applyChinaDst ? "；含中国历史夏令时标注" : ""}。`,
    i.length ? `【局势要点】
${i.join(`
`)}` : "",
    `【四柱盘面结构】
${o}
原局干支关系：${s}。`,
    `【候选范围】
${t.candidates.map((r, u) => {
      var p;
      const d = `${r.start.replace("T", " ")} 至 ${r.end.replace("T", " ")}（东八区，四柱 ${S.map(($) => t.input.pillars[$]).join(" ")}${r.birthRange.timeStandard === "true-solar" && r.birthRange.longitude !== void 0 ? `，真太阳时经度 ${r.birthRange.longitude}°` : ""}）`;
      return `${u + 1}. ${r.start} 至 ${r.end}（起点含、终点不含）；开始：${r.startBoundary}；结束：${r.endBoundary}。${(p = r.chinaDst) != null && p.inDst ? `
夏令时民用钟表：${r.chinaDst.dstWallStart} 至 ${r.chinaDst.dstWallEnd}（${r.chinaDst.note}）` : ""}
用于八字、姓名分析或起名的出生范围：${d}`;
    }).join(`
`) || "所查年份没有符合四柱的候选。"}`,
    `【口径】
标准北京时间 UTC+8，节气月，23点换日${t.input.longitude !== void 0 ? `，日时按经度 ${t.input.longitude}° 真太阳时反推` : ""}。${t.limitation}`,
    `【问题】
${n}`
  ].join(`

`) };
}
function xt(t) {
  var e;
  const n = k(t), a = ((e = t.question) == null ? void 0 : e.trim()) || "请列出符合四柱的候选时间范围。";
  return { data: n, summary: { title: "四柱反推", lines: [`${n.candidateCount} 个候选范围`] }, prompt: tt(n, a) };
}
function wt(t, n, a) {
  const e = k(n);
  if (!it(t, e)) throw new Error("四柱反推结果与输入不一致。");
  return tt(e, a);
}
export {
  xt as baziReverse,
  wt as promptForBaziReverse,
  k as searchBaziDates
};
