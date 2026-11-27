import { s as V } from "./json-value-BssMKh1L.js";
import { f as Q } from "./prompt-selection-BmH-jNex.js";
import { f as W, b as nn } from "./situation-digest-B3lJx-Uw.js";
import { b as en } from "./ziwei-DHrjizXe.js";
import { f as tn, i as on } from "./school-algorithms-DDyF6Sar.js";
import { b as x, a as v, t as G, m as rn } from "./index-DuPuJ9LM.js";
import { b as an } from "./foundation-yL9-PWuc.js";
import { c as sn } from "./defaults-Cl9WzkM4.js";
import { S as O, b as z, c as H, w as cn, V as un, g as ln, X as mn } from "./calendar-B2sdi6Qs.js";
import { n as fn, f as hn } from "./rules-C8wSpAYV.js";
import { r as A } from "./civil-time-2-bieQ7Z.js";
const dn = [
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9]
], j = ["qian", "zhen", "li"], I = ["kan", "xun", "dui"];
function Y(n) {
  return ((n - 1) % 9 + 9) % 9 + 1;
}
function X(n) {
  const e = [...n].sort((t, i) => t - i);
  return dn.some((t) => t[0] === e[0] && t[1] === e[1] && t[2] === e[2]);
}
function gn(n) {
  const e = new Set(n);
  return e.size !== 3 ? !1 : [...e].some((t) => e.has(Y(t + 1)) && e.has(Y(t + 2)));
}
function $n(n, e, t) {
  const i = n.map((r) => [r.period, r.mountain, r.water]);
  if (i.every(X)) {
    t.push({
      name: "父母三般卦",
      kind: "auspicious",
      note: "全局九宫皆成 147/258/369，综合三元旺气，大吉。258 宫位防二黑五黄。"
    });
    return;
  }
  if (i.every(gn)) {
    const r = e.get("center");
    if (!r) throw new Error("缺少中宫");
    const a = r.water === Y(r.period - 1) ? "向星连珠：运、山、向顺飞相连，主财富、名声、事业。" : r.mountain === Y(r.period - 1) ? "山星连珠：运、山、向逆飞相连，主健康、人丁、家庭。" : "运、山、向三盘相连，凶位不凶，上山下水亦不忌。";
    t.push({ name: "连珠三般卦", kind: "auspicious", note: a });
  }
}
function wn(n, e) {
  n.every((t) => t.mountain + t.period === 10) && e.push({
    name: "山星合十",
    kind: "auspicious",
    note: "全盘山星与运盘合十，主人丁，通关化煞；当旺或刚退运时有力。"
  }), n.every((t) => t.water + t.period === 10) && e.push({
    name: "向星合十",
    kind: "auspicious",
    note: "全盘向星与运盘合十，主财禄，通关化煞；当旺或刚退运时有力。"
  });
}
function pn(n, e) {
  for (const [t, i] of [
    ["山星", (r) => r.mountain],
    ["向星", (r) => r.water]
  ]) {
    const r = t === "山星" ? "健康、人丁、家庭" : "财富、事业、名声";
    if (n.every((a) => i(a) === a.earth))
      e.push({
        name: `全盘伏吟（${t}）`,
        kind: "inauspicious",
        note: `${t}与元旦盘全盘相同，主忧虑滞涩、顽疾，影响${r}。`
      });
    else if (n.every((a) => i(a) + a.earth === 10))
      e.push({
        name: `全盘反吟（${t}）`,
        kind: "inauspicious",
        note: `${t}与元旦盘全盘合十，主突发灾祸、破败，影响${r}。`
      });
    else {
      const a = n.filter((l) => i(l) === l.earth).map((l) => l.key), c = n.filter((l) => i(l) + l.earth === 10).map((l) => l.key);
      a.length && e.push({
        name: `单宫伏吟（${t}）`,
        kind: "inauspicious",
        palaces: a,
        note: `${t}与元旦盘相同；除非外有形煞引动，破坏不大。`
      }), c.length && e.push({
        name: `单宫反吟（${t}）`,
        kind: "inauspicious",
        palaces: c,
        note: `${t}与元旦盘合十；除非外有形煞引动，破坏不大。`
      });
    }
  }
}
function yn(n, e, t) {
  const i = e.get("center");
  if (!i) throw new Error("缺少中宫");
  i.mountain === n && t.push({
    name: "山星入囚",
    kind: "inauspicious",
    note: "当运山星入中宫受囚，主人丁不旺、健康受损；中宫见光、动气可破囚。"
  }), i.water === n && t.push({
    name: "向星入囚",
    kind: "inauspicious",
    note: "当运向星入中宫受囚，主财源受阻、事业不顺；中宫见光、动气可破囚。"
  });
}
function Sn(n, e, t, i, r) {
  if (n !== "双星到向") return;
  const a = (d) => d.map((s) => t.get(s).water), c = i.every((d) => d.mountain === d.earth), l = c ? "（山星5入中顺飞犯全盘伏吟，打劫不可用）" : "";
  j.includes(e) && X(a(j)) ? r.push({
    name: "七星真打劫",
    kind: c ? "inauspicious" : "auspicious",
    palaces: j,
    note: `双星到向，乾·震·离三宫向星连成 147/258/369，劫取未来旺气，力强。布水、开门、通气引动。${l}`
  }) : I.includes(e) && X(a(I)) && r.push({
    name: "七星假打劫",
    kind: c ? "inauspicious" : "auspicious",
    palaces: I,
    note: `双星到向，坎·巽·兑三宫向星连成 147/258/369；力不及真打劫，仍可引动旺气。${l}`
  });
}
function bn(n, e, t, i) {
  const r = new Map(i.map((c) => [c.key, c])), a = [];
  return $n(i, r, a), wn(i, a), pn(i, a), yn(n, r, a), Sn(e, t, r, i, a), a;
}
const F = [
  { key: "xun", name: "巽", direction: "东南", earth: 4, row: 0, col: 0 },
  { key: "li", name: "离", direction: "南", earth: 9, row: 0, col: 1 },
  { key: "kun", name: "坤", direction: "西南", earth: 2, row: 0, col: 2 },
  { key: "zhen", name: "震", direction: "东", earth: 3, row: 1, col: 0 },
  { key: "center", name: "中", direction: "中", earth: 5, row: 1, col: 1 },
  { key: "dui", name: "兑", direction: "西", earth: 7, row: 1, col: 2 },
  { key: "gen", name: "艮", direction: "东北", earth: 8, row: 2, col: 0 },
  { key: "kan", name: "坎", direction: "北", earth: 1, row: 2, col: 1 },
  { key: "qian", name: "乾", direction: "西北", earth: 6, row: 2, col: 2 }
], kn = {
  1: ["壬", "子", "癸"],
  2: ["未", "坤", "申"],
  3: ["甲", "卯", "乙"],
  4: ["辰", "巽", "巳"],
  6: ["戌", "乾", "亥"],
  7: ["庚", "酉", "辛"],
  8: ["丑", "艮", "寅"],
  9: ["丙", "午", "丁"]
}, xn = [
  ["子癸甲申", 1],
  ["壬卯乙未坤", 2],
  ["乾亥辰巽巳戌", 6],
  ["酉辛丑艮丙", 7],
  ["寅午庚丁", 9]
], R = { 坎: 1, 坤: 2, 震: 3, 巽: 4, 乾: 6, 兑: 7, 艮: 8, 离: 9 }, vn = "壬甲丙庚艮寅巽巳坤申乾亥";
function k(n, e) {
  if (!Number.isInteger(n) || n < 1 || n > 9 || !["顺飞", "逆飞"].includes(e))
    throw new Error("飞星须提供 1 至 9 的入中星与明确顺逆。");
  const t = Array(9);
  return [5, 6, 7, 8, 9, 1, 2, 3, 4].forEach((r, a) => {
    t[r - 1] = (n - 1 + (e === "顺飞" ? a : -a) + 18) % 9 + 1;
  }), t;
}
function N(n) {
  if (!Number.isInteger(n) || n < 1800 || n > 2200)
    throw new Error("建造或起运年份须在 1800 至 2200 之间。");
  const e = Math.floor((n - 1864) / 20), t = (e % 9 + 9) % 9 + 1, i = 1864 + e * 20;
  return {
    year: n,
    yun: t,
    yuan: t <= 3 ? "上元" : t <= 6 ? "中元" : "下元",
    startYear: i,
    endYear: i + 19,
    boundaryUncertain: n === i
  };
}
function C(n, e) {
  var c;
  const t = x.indexOf(n);
  if (t < 0) throw new Error("坐向须为二十四山。");
  const i = (t + 1) % 3, r = e === 5 ? n : (c = kn[e]) == null ? void 0 : c[i];
  if (!r) throw new Error("无法确定飞星参考山。");
  const a = vn.includes(r) ? "顺飞" : "逆飞";
  return { yuan: i, referenceMountain: r, direction: a };
}
function P(n, e) {
  var a;
  const { referenceMountain: t, direction: i } = C(n, e), r = e === 5 ? 5 : (a = xn.find(([c]) => c.includes(t))) == null ? void 0 : a[1];
  if (!r) throw new Error("无法确定替星。");
  return { originalCenterStar: e, referenceMountain: t, replacementStar: r, direction: i };
}
function Dn(n, e, t, i, r) {
  return i[e - 1] === n && r[t - 1] === n ? "旺山旺向" : i[t - 1] === n && r[e - 1] === n ? "上山下水" : i[t - 1] === n && r[t - 1] === n ? "双星到向" : i[e - 1] === n && r[e - 1] === n ? "双星到坐" : "替卦未成四正局";
}
function zn(n, e, t) {
  const i = N(n), r = x.indexOf(e);
  if (r < 0 || !["下卦", "替卦"].includes(t)) throw new Error("须提供有效二十四坐山及起法。");
  const a = x[(r + 12) % 24], c = R[v(e)], l = R[v(a)], d = k(i.yun, "顺飞"), s = k(d[c - 1], C(e, d[c - 1]).direction), m = k(d[l - 1], C(a, d[l - 1]).direction), u = t === "替卦" ? {
    mountain: P(e, d[c - 1]),
    facing: P(a, d[l - 1])
  } : void 0, f = u ? k(u.mountain.replacementStar, u.mountain.direction) : s, o = u ? k(u.facing.replacementStar, u.facing.direction) : m, $ = !!(u && (u.mountain.originalCenterStar !== u.mountain.replacementStar || u.facing.originalCenterStar !== u.facing.replacementStar)), w = Dn(i.yun, c, l, f, o), h = i.yun === 4 && "甲庚".includes(e) || i.yun === 8 && "丑未".includes(e), S = u && w === "旺山旺向" && !$ && h ? "替卦到山到向未成旺局" : w, p = F.map((y) => ({
    ...y,
    period: d[y.earth - 1],
    mountain: f[y.earth - 1],
    water: o[y.earth - 1]
  })), g = [...p].sort((y, q) => y.earth - q.earth), D = F.find((y) => y.earth === l).key, b = bn(
    i.yun,
    S,
    D,
    u ? g : p
  );
  return {
    period: i,
    sitMountain: e,
    facingMountain: a,
    mode: t,
    plates: { yun: d, shan: f, xiang: o },
    formation: S,
    replacement: u,
    replacementApplied: $,
    palaces: g,
    combinations: b,
    arrival: {
      shanToMountain: f[c - 1] === i.yun,
      xiangToFacing: o[l - 1] === i.yun
    },
    limitation: "替卦须由调用方核定兼向；山向盘与格局为传统计算结果，不包含形峦或现实结果。"
  };
}
const Nn = ["小寒", "立春", "惊蛰", "清明", "立夏", "芒种", "小暑", "立秋", "白露", "寒露", "立冬", "大雪"], T = ["一白", "二黑", "三碧", "四绿", "五黄", "六白", "七赤", "八白", "九紫"];
function K(n) {
  const e = mn(n);
  return { year: n, centerStar: e, starName: T[e - 1], plate: k(e, "顺飞") };
}
function Yn(n) {
  if (!Number.isInteger(n) || n < 1900 || n > 2100) throw new Error("流年须在 1900 至 2100 之间。");
  return { ...K(n), rule: "以所指定立春节气年取年紫白，顺飞九宫。" };
}
function En(n, e, t) {
  if (!Number.isInteger(n) || n < 1900 || n > 2100) throw new Error("流月年份须在 1900 至 2100 之间。");
  A({ year: n, month: e, day: t, hour: 12, minute: 0, second: 0, timezone: 8 });
  const i = O.fromYmd(n, e, t), r = z.fromName(n, Nn[e - 1]), a = H.fromYmdHms(n, e, t, 12, 0, 0), c = r.getJulianDay().getSolarTime(), l = i.subtract(r.getSolarDay()) === 0, s = (l && a.isBefore(c) ? i.next(-1) : i).getSixtyCycleDay().getSixtyCycleMonth(), m = s.getSixtyCycleYear().getYear(), u = cn(m)[1], f = s.getSixtyCycle().getEarthBranch().getName(), o = un(u, f);
  return {
    date: { year: n, month: e, day: t },
    solarTermYear: m,
    monthBranch: f,
    centerStar: o,
    starName: T[o - 1],
    plate: k(o, "顺飞"),
    yearPlate: K(m),
    rule: `按北京时间正午所属节气月取月紫白${l ? `；该日${r.getName()}交节，前后可能属不同节气月` : ""}。`
  };
}
function Mn(n) {
  const e = n.getYear(), t = z.fromIndex(e, 0).getSolarDay(), i = z.fromIndex(e, 12).getSolarDay(), r = z.fromIndex(e + 1, 0).getSolarDay();
  return !n.isBefore(r) || !n.isBefore(t) && n.isBefore(i);
}
function Tn(n, e, t) {
  if (!Number.isInteger(n) || n < 1900 || n > 2100) throw new Error("流日年份须在 1900 至 2100 之间。");
  A({ year: n, month: e, day: t, hour: 12, minute: 0, second: 0, timezone: 8 });
  const i = O.fromYmd(n, e, t), r = fn(i), a = hn(i), c = ["一", "二", "三", "四", "五", "六", "七", "八", "九"].indexOf(a.name) + 1, l = r ? "顺飞" : "逆飞";
  return {
    date: { year: n, month: e, day: t },
    centerStar: c,
    starName: T[c - 1],
    direction: l,
    plate: k(c, l),
    rule: `按${r ? "冬至前后最近甲子日阳遁顺飞" : "夏至前后最近甲子日阴遁逆飞"}起流日紫白。`
  };
}
function Gn(n, e, t, i) {
  if (!Number.isInteger(n) || n < 1900 || n > 2100) throw new Error("流时年份须在 1900 至 2100 之间。");
  A({ year: n, month: e, day: t, hour: i, minute: 0, second: 0, timezone: 8 });
  const r = H.fromYmdHms(n, e, t, i, 0, 0), a = r.getSolarDay(), c = Mn(a), l = r.getSixtyCycleHour().getDay().getEarthBranch().getName(), d = Math.floor((i + 1) / 2) % 12, s = [8, 5, 2][ln(l) % 3], u = ((c ? 8 + d - s : s - d) % 9 + 9) % 9 + 1, f = c ? "顺飞" : "逆飞";
  return {
    date: { year: n, month: e, day: t, hour: i },
    dayBranch: l,
    centerStar: u,
    starName: T[u - 1],
    direction: f,
    plate: k(u, f),
    rule: `按${c ? "冬至后阳遁顺飞" : "夏至后阴遁逆飞"}与日支仲孟季起流时紫白。`
  };
}
const B = [1, 8, 3, 4, 9, 2, 7, 6], jn = "壬甲丙庚艮寅巽巳坤申乾亥";
function In(n, e) {
  const t = x.indexOf(e);
  if (t < 0) throw new Error("城门朝向须为有效的二十四山。");
  const i = k(n, "顺飞"), r = (t + 1) % 3, a = G.indexOf(v(e)), c = B[a], l = [-1, 1].map((d) => {
    const s = (a + d + 8) % 8, m = B[s], u = G[s], f = x.find((p, g) => v(p) === u && (g + 1) % 3 === r), o = i[m - 1], $ = o === 5 ? n : o, w = x.find((p, g) => B[G.indexOf(v(p))] === $ && (g + 1) % 3 === r), h = jn.includes(w) ? "顺飞" : "逆飞", S = k(o, h)[m - 1];
    return {
      gong: m,
      gongName: u,
      mountain: f,
      role: Math.abs(c - m) === 5 ? "正城门" : "副城门",
      yunStar: o,
      flyDirection: h,
      arrivalStar: S,
      status: S === n ? "旺星到位" : "旺星未到位"
    };
  });
  return {
    hasWangStarGate: l.some((d) => d.status === "旺星到位"),
    candidates: l,
    limitation: "仅按运盘计算旺星是否到位；实际可用性须结合水口、门路与实地形势核对。"
  };
}
const Bn = {
  shenshi: { label: "沈氏玄空", task: "重挨星排盘、令星入囚、三般卦与合十等星盘格局，结合实地门路纳气核验。", basis: "《沈氏玄空学》九星生克与格局" },
  wuchang: { label: "无常派玄空", task: "重向首、城门一诀与流年太岁飞星引动，辨别当令旺星与衰死之气的实地受气。", basis: "《玄空秘旨》《紫白诀》城门与引动" }
};
function _(n) {
  var $, w;
  const e = { construction: n.construction, orientation: n.orientation, ...n.mode ? { mode: n.mode } : {}, ...n.confirmJianXiang !== void 0 ? { confirmJianXiang: n.confirmJianXiang } : {}, ...n.flow ? { flow: n.flow } : {} }, t = sn(e.mode);
  if (t === "替卦" ? e.confirmJianXiang !== !0 : e.confirmJianXiang === !0) throw new Error("替卦须显式确认已核定兼向；下卦不接受兼向确认。");
  const { year: i, month: r, day: a } = e.construction;
  if (r === void 0 != (a === void 0)) throw new Error("建造或起运月日须同时提供。");
  const c = r !== void 0 && a !== void 0 ? an({ year: i, month: r, day: a, timezone: 8 }) : null, d = (c ? c.years : N(i).boundaryUncertain ? [i - 1, i] : [i]).filter((h, S, p) => p.findIndex((g) => N(g).startYear === N(h).startYear) === S), s = e.orientation, m = s.kind === "degree" ? rn({ ...s, degree: s.reading === "facing" ? (s.degree + 180) % 360 : s.degree }) : null;
  if (t === "替卦" && m) {
    const h = Math.abs((m.correctedDegree - m.primary.centerDegree + 540) % 360 - 180);
    if (m.input.northReference === "unspecified" || m.candidates.length !== 1 || h - m.input.uncertaintyDegrees <= 4.5 || h + m.input.uncertaintyDegrees >= 7.5)
      throw new Error("替卦须确认北向基准，且测量误差范围完整位于同一山的兼向外侧三度。");
  }
  const u = s.kind === "mountain" ? [s.sitMountain] : m.candidates.map((h) => h.sitMountain);
  for (const h of u) v(h);
  const f = (($ = e.flow) == null ? void 0 : $.kind) === "year" ? { year: Yn(e.flow.year), month: null, day: null, hour: null } : ((w = e.flow) == null ? void 0 : w.kind) === "date" ? (() => {
    const h = En(e.flow.year, e.flow.month, e.flow.day), S = Tn(e.flow.year, e.flow.month, e.flow.day), p = e.flow.hour !== void 0 ? Gn(e.flow.year, e.flow.month, e.flow.day, e.flow.hour) : null;
    return { year: h.yearPlate, month: h, day: S, hour: p };
  })() : null, o = d.flatMap((h) => u.map((S) => {
    const p = zn(h, S, t);
    return {
      ...p,
      castleGate: In(p.period.yun, p.facingMountain),
      palaces: p.palaces.map((g) => ({
        ...g,
        ...f ? { yearStar: f.year.plate[g.earth - 1] } : {},
        ...f != null && f.month ? { monthStar: f.month.plate[g.earth - 1] } : {},
        ...f != null && f.day ? { dayStar: f.day.plate[g.earth - 1] } : {},
        ...f != null && f.hour ? { hourStar: f.hour.plate[g.earth - 1] } : {}
      }))
    };
  }));
  return {
    input: e,
    periodYears: d,
    periodBoundary: d.length > 1 ? "交界双候选" : "已核定",
    measurement: m,
    flow: f,
    charts: o,
    limitation: "本预览按所列运期与山向排盘；城门只计算盘面旺星到位，未核实实地可用性；不包含形峦或住宅合参。传统格局不单独证明现实结果。"
  };
}
const Xn = {
  1: { zheng: "坎（正北，宜收山忌见水）", ling: "离（正南，宜见水见门）", zhao: "坤（西南，照神催官辅水）" },
  2: { zheng: "坤（西南，宜收山忌见水）", ling: "艮（东北，宜见水见门）", zhao: "巽（东南，照神辅水）" },
  3: { zheng: "震（正东，宜收山忌见水）", ling: "兑（正西，宜见水见门）", zhao: "乾（西北，照神辅水）" },
  4: { zheng: "巽（东南，宜收山忌见水）", ling: "乾（西北，宜见水见门）", zhao: "震（正东，照神辅水）" },
  5: { zheng: "中五寄坤艮（前十年艮、后十年坤）", ling: "前十年坤、后十年艮", zhao: "坎离互参" },
  6: { zheng: "乾（西北，宜收山忌见水）", ling: "巽（东南，宜见水见门）", zhao: "兑（正西，照神辅水）" },
  7: { zheng: "兑（正西，宜收山忌见水）", ling: "震（正东，宜见水见门）", zhao: "离（正南，照神辅水）" },
  8: { zheng: "艮（东北，宜收山忌见水）", ling: "坤（西南，宜见水见门）", zhao: "坎（正北，照神辅水）" },
  9: { zheng: "离（正南，宜收山忌见水）", ling: "坎（正北，宜见水见门）", zhao: "艮（东北，照神辅水）" }
}, E = {
  14: "一四同宫（文昌科名）",
  41: "四一同宫（文昌显达）",
  16: "一六共宗（水天官贵）",
  61: "六一官星（文武皆利）",
  23: "二三斗牛煞（口舌争执）",
  32: "三二斗牛煞（是非兴讼）",
  25: "二五交加（病符重煞）",
  52: "五二交加（灾病损耗）",
  37: "三七穿途（劫盗争端）",
  73: "七三穿途（口舌官非）",
  67: "六七交剑煞（金刃争斗）",
  76: "七六交剑煞（竞争伤损）",
  68: "六八同宫（武科富贵）",
  86: "八六同宫（地产功名）",
  79: "七九穿途（回禄火患）",
  97: "九七合辙（祝融火煞）",
  89: "八九相生（婚喜庆典）",
  98: "九八辅弼（添丁进财）",
  59: "五九相聚（火生五黄毒煞）",
  95: "九五相聚（廉贞烈火顽疾）"
}, J = /* @__PURE__ */ new Set(["14", "41", "16", "61", "68", "86", "89", "98"]), Cn = /* @__PURE__ */ new Set(["23", "32", "25", "52", "37", "73", "67", "76", "79", "97", "59", "95"]);
function M(n, e) {
  if (n === e) return "旺";
  const t = e % 9 + 1, i = (e + 1) % 9 + 1, r = (e - 2 + 9) % 9 + 1;
  return n === t && n !== 5 ? "生" : n === i && n !== 5 ? "进气" : n === r && n !== 5 ? "退" : n === 5 ? "五黄煞" : n === 2 ? "二黑病" : "失令";
}
function U(n) {
  const e = [];
  return n.palaces.every((i) => i.mountain + i.water === 10) && e.push("山向合十（夫妇合十·山水通气）"), e;
}
const L = {
  1: "一白文昌桃花",
  2: "二黑病符",
  3: "三碧是非",
  4: "四绿文曲",
  5: "五黄煞",
  6: "六白武曲",
  7: "七赤破军",
  8: "八白财星",
  9: "九紫喜庆"
};
function An(n) {
  var t;
  const e = [];
  for (const [i, r] of n.charts.entries()) {
    const a = r.period.yun, c = n.charts.length > 1 ? `候选盘${i + 1}（${r.period.yun}运${r.sitMountain}山${r.facingMountain}向）` : `${r.period.yun}运${r.sitMountain}山${r.facingMountain}向`, l = r.castleGate.candidates.filter((o) => o.status === "旺星到位").map((o) => `${o.role}${o.mountain}方（${o.gongName}宫，到星${o.arrivalStar}）`), d = {
      旺山旺向: "当令山星到坐、向星到向，丁财双旺，忌坐空向实",
      上山下水: "当令山星到向、向星到坐，丁财失位，须借形峦倒骑龙或合十/三般卦/城门救应",
      双星到向: "当令山向双星齐聚向首，旺财而坐山丁气偏弱，宜向首见水背后有靠",
      双星到坐: "当令山向双星齐聚坐山，旺丁而向首财气偏弱，宜借零神方或城门引水催财"
    };
    e.push(
      `${c}格局定位：${r.formation}（${(t = d[r.formation]) != null ? t : "替卦变局，按各宫当令星核验"}）；可用城门：${l.join("、") || "盘面无可用城门"}。`
    );
    const s = [], m = [], u = /* @__PURE__ */ new Set();
    for (const o of r.palaces) {
      const $ = M(o.mountain, a), w = M(o.water, a), h = `${o.mountain}${o.water}`, S = o.mountain === 5 || o.water === 5 || o.yearStar === 5, p = o.mountain === 2 || o.water === 2 || o.yearStar === 2, g = (y) => y === "旺" || y === "生" || y === "进气", D = o.direction === "中" && o.name === "中" ? "中宫" : `${o.direction}${o.name}宫`;
      if ((g($) || g(w) || J.has(h)) && !S && !(p && a !== 9)) {
        const y = [];
        g($) && y.push(`山${o.mountain}${$}`), g(w) && y.push(`向${o.water}${w}`), J.has(h) && y.push(E[h]), s.push(`${D}（${y.join("、")}）`);
      }
      const b = [];
      o.mountain === 5 && a !== 5 && b.push("山星五黄"), o.water === 5 && a !== 5 && b.push("向星五黄"), o.yearStar === 5 && b.push("流年五黄叠临"), o.mountain === 2 && a !== 2 && b.push(a === 9 ? "山星二黑（九运进气仍防病符余气）" : "山星二黑"), o.water === 2 && a !== 2 && b.push(a === 9 ? "向星二黑（九运进气仍防病符余气）" : "向星二黑"), o.yearStar === 2 && b.push("流年二黑叠临"), Cn.has(h) && b.push(E[h]), b.length && (m.push(`${D}（${b.join("、")}）`), (S || p) && u.add("五黄/二黑属土煞：宜金泄耗（金属器物/铜铃/白色静置），忌红黄火土与动土修造"), (h === "23" || h === "32") && u.add("二三斗牛煞（木克土）：宜火通关（暖光/红色点缀泄木生土）"), (h === "37" || h === "73" || h === "67" || h === "76") && u.add("三七穿途/六七交剑（金木相战或金刃相交）：宜水通关（静水/黑蓝色泄金生木）"), (h === "79" || h === "97") && u.add("七九火煞（火克金）：宜土通关（陶瓷/米黄色泄火生金）"));
    }
    e.push(`${c}旺生吉位：${s.join("、") || "无纯净旺生吉位"}。`), e.push(`${c}五黄二黑与凶煞位：${m.join("、") || "无显著五黄二黑及凶双星"}。`), u.size && e.push(`${c}五行通关化解路径：${[...u].join("；")}。`);
    const f = [...r.combinations.map((o) => o.name), ...U(r)];
    if (f.length) {
      const o = f.filter((w) => /合十|三般卦|打劫/.test(w)), $ = f.filter((w) => /伏吟|反吟|入囚/.test(w));
      (o.length || $.length) && e.push(
        `${c}特殊格局制衡：${o.length ? `解救增益格局［${o.join("、")}］` : ""}${o.length && $.length ? "；" : ""}${$.length ? `受制风险格局［${$.join("、")}］` : ""}。`
      );
    }
  }
  return e.join(`
`);
}
function Z(n, e, t) {
  const i = n.charts.map((s) => {
    const m = s.period.yun, u = Xn[m], f = U(s);
    return [
      `${s.period.yuan}${m}运（${s.period.startYear}–${s.period.endYear}），${s.sitMountain}山${s.facingMountain}向，${s.mode}，${s.formation}。`,
      `到山：${s.arrival.shanToMountain ? "是" : "否"}；到向：${s.arrival.xiangToFacing ? "是" : "否"}。`,
      `元运水神（正零照）：正神${u.zheng}；零神${u.ling}；照神${u.zhao}。`,
      ...s.replacement ? [`替星：山${s.replacement.mountain.originalCenterStar}→${s.replacement.mountain.replacementStar}（${s.replacement.mountain.referenceMountain}、${s.replacement.mountain.direction}）；向${s.replacement.facing.originalCenterStar}→${s.replacement.facing.replacementStar}（${s.replacement.facing.referenceMountain}、${s.replacement.facing.direction}）。`] : [],
      `城门盘面：${s.castleGate.candidates.map((o) => `${o.role}${o.mountain}方（${o.gongName}宫），运星${o.yunStar}${o.flyDirection}，到星${o.arrivalStar}，${o.status}`).join("；")}。${s.castleGate.limitation}`,
      ...s.palaces.map((o) => {
        const $ = o.direction === "中" && o.name === "中" ? "中宫" : `${o.direction}${o.name}`, w = `${o.mountain}${o.water}`, h = E[w] ? `［${E[w]}］` : "", S = o.yearStar ? `、年${o.yearStar}${L[o.yearStar] ? `(${L[o.yearStar]})` : ""}` : "";
        return `${$}（${o.earth}宫）：运${o.period}、山${o.mountain}（${M(o.mountain, m)}）、向${o.water}（${M(o.water, m)}）${S}${o.monthStar ? `、月${o.monthStar}` : ""}${o.dayStar ? `、日${o.dayStar}` : ""}${o.hourStar ? `、时${o.hourStar}` : ""}${h}`;
      }),
      `组合：${[...s.combinations.map((o) => o.name), ...f].join("、") || "未命中已列组合"}。`
    ].join(`
`);
  }), r = n.measurement ? `修正后坐山${n.measurement.correctedDegree}°；${n.measurement.stability}；${n.measurement.warnings.join("；") || "未跨二十四山边界"}。` : "按用户给定坐山排盘。", a = Q(t == null ? void 0 : t.schools, Bn), c = t != null && t.includeClassics ? W(en(n.charts.flatMap(
    (s) => s.palaces.flatMap((m) => [m.period, m.mountain, m.water, m.yearStar, m.monthStar, m.dayStar, m.hourStar].filter((u) => typeof u == "number"))
  ))) : "", l = nn("xuankong", n, e);
  return { text: [
    `【玄空飞星】
${r}
运期${n.periodBoundary === "交界双候选" ? "跨立春交运边界，保留多个候选" : "按所给精度确定"}；共${n.charts.length}盘。`,
    l.length ? `【局势要点】
${l.join(`
`)}` : "",
    n.flow ? `【流年流月${n.flow.day ? "流日" : ""}${n.flow.hour ? "流时" : ""}】
年${n.flow.year.year}，中宫${n.flow.year.centerStar}${n.flow.month ? `；${n.flow.month.rule} 月支${n.flow.month.monthBranch}，中宫${n.flow.month.centerStar}` : "；年星以所指定立春节气年计算。"}${n.flow.day ? `；流日${n.flow.day.direction}，中宫${n.flow.day.centerStar}` : ""}${n.flow.hour ? `；流时（${n.flow.hour.date.hour}时）${n.flow.hour.direction}，中宫${n.flow.hour.centerStar}` : ""}` : `【流年流月】
未指定流年或日期，不附加流年飞星。`,
    `【候选盘】
${i.join(`

`)}`,
    `【方位格局与理气制衡关系】
${An(n)}`,
    tn(on(n, t == null ? void 0 : t.schools)),
    a,
    c,
    `【限制与任务】
${n.limitation} 如存在多个运期或坐山，应逐盘比较，不能把某一候选当作已经确定。`,
    `【问题】
${e}`
  ].filter(Boolean).join(`

`) };
}
function qn(n) {
  var t;
  const e = _(n);
  return { data: e, summary: { title: "玄空飞星", lines: [`候选盘：${e.charts.length}`, `起法：${(t = n.mode) != null ? t : "下卦"}`] }, prompt: Z(e, n.question, n.prompt) };
}
function Vn(n, e, t, i) {
  const r = _(e);
  if (!V(n, r)) throw new Error("玄空盘面与输入资料不一致。");
  return Z(r, t, i);
}
export {
  Vn as promptForSavedXuankong,
  qn as xuankong
};
