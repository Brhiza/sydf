import { e as Y, w as C, F as v } from "./calendar-B2sdi6Qs.js";
import { c as E, a as b, s as F, b as M } from "./luck-BjviQpFh.js";
import { o as G, e as u, q as B } from "./pillars-C8OP5cue.js";
import { l as D, m as P } from "./situation-digest-B3lJx-Uw.js";
const j = ["year", "month", "day", "hour"];
function k(i, t) {
  const n = j.map((a) => ({ id: `natal-${a}`, ganZhi: i[a].ganZhi, pillar: i[a] })), s = t.flatMap((a, o) => [...n, ...t.slice(0, o)].map((h) => {
    const m = D(a.pillar, h.pillar);
    return (a.id === "year" && h.id === "dayun" || a.id === "dayun" && h.id === "year") && a.ganZhi === h.ganZhi && m.push({ name: "岁运并临", values: [a.ganZhi, h.ganZhi] }), { source: a.id, sourceGanZhi: a.ganZhi, target: h.id, targetGanZhi: h.ganZhi, relations: m };
  })), e = new Set(n.map((a) => a.pillar.zhi)), c = [...n, ...t], l = P.flatMap((a) => {
    const o = [...a.members];
    if (o.every((r) => e.has(r)) || !o.every((r) => c.some((d) => d.pillar.zhi === r))) return [];
    const h = c.filter((r) => o.includes(r.pillar.zhi)).map((r) => ({ layer: r.id, branch: r.pillar.zhi })), m = o.filter((r) => !e.has(r));
    return [{
      name: a.name,
      element: a.element,
      branches: o,
      participants: h,
      triggers: t.filter((r) => m.includes(r.pillar.zhi)).map((r) => ({ layer: r.id, branch: r.pillar.zhi }))
    }];
  });
  return {
    comparisons: s,
    formations: l,
    limitation: "只比较所列原局及岁运层级的固定干支关系；三支齐全不等于成化，关系成立也不单独决定事件、吉凶或应期。"
  };
}
const S = [
  "天乙贵人",
  "天官贵人",
  "太极贵人",
  "文昌贵人",
  "福星贵人",
  "国印贵人",
  "金舆",
  "天厨贵人",
  "禄神",
  "暗禄",
  "羊刃",
  "飞刃",
  "流霞",
  "驿马",
  "桃花",
  "将星",
  "华盖",
  "亡神",
  "劫煞",
  "灾煞",
  "岁煞",
  "六厄",
  "红鸾",
  "天喜",
  "孤辰",
  "寡宿",
  "丧门",
  "官符",
  "岁破",
  "龙德",
  "紫微",
  "白虎",
  "福德",
  "吊客",
  "病符",
  "披麻",
  "天德贵人",
  "天德合",
  "月德贵人",
  "月德合",
  "天医",
  "血刃",
  "空亡",
  "学堂",
  "词馆",
  "德秀贵人",
  "红艳煞",
  "勾绞煞",
  "天罗地网",
  "元辰"
], A = new Set(S);
function L(i, t, n, s) {
  const e = t.map(({ id: c, pillar: l }) => {
    const o = G(i, n, l, s).entries.filter((h) => h.position === "hour" && A.has(h.name)).map(({ position: h, ...m }) => m);
    return { id: c, ganZhi: l.ganZhi, entries: o };
  });
  return {
    included: [...S],
    layers: e,
    rule: "将各岁运干支作为查找目标；起例仍使用实际本命年、月、日柱及性别，不替换本命年柱。",
    limitation: "仅核对所列可按固定本命起例的神煞；不将日柱专属、时柱专属或整局规则套作岁运神煞，未命中也不代表吉凶。不同流派的岁运查法尚未核验。"
  };
}
const N = { dayun: "大运", year: "流年", month: "流月", day: "流日", hour: "流时" }, q = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" };
function K(i, t, n = !1) {
  const s = i.layers.filter((c) => t.includes(c.id));
  return s.length ? `${s.map((c) => `${N[c.id]}${c.ganZhi}：${c.entries.map((l) => `${l.target}${l.name}${n ? `（${l.basis.map((a) => `${q[a.pillar]}${a.kind}${a.value}查${a.target}`).join("、")}）` : ""}`).join("；") || "所列规则未命中"}`).join(`
`)}
${i.rule}
${i.limitation}` : "";
}
function I(i, t) {
  const n = i.month - 1 + t, s = i.year + Math.floor(n / 12), e = n % 12 + 1, c = s % 4 === 0 && (s % 100 !== 0 || s % 400 === 0), l = e === 2 ? c ? 29 : 28 : [4, 6, 9, 11].includes(e) ? 30 : 31;
  return { ...i, year: s, month: e, day: Math.min(i.day, l) };
}
function O(i, t, n) {
  if (i.basis.precision !== "exact") throw new Error("计算精确起运需要明确出生时分秒，不能使用时辰中点。");
  const s = i.basis.utcTimestamp, e = E(s, t, {
    yearStem: i.pillars.year.gan,
    monthPillar: i.pillars.month.ganZhi
  }), c = i.pillars.day.gan;
  let { startAge: l, firstTimestamp: a, cycles: o } = e, h = "按出生真实瞬时与节气计算，阳男阴女顺行、阴男阳女逆行；三日折一年，大运十年一交。";
  if (n === "round-day") {
    const m = Math.round(Math.abs(e.term.timestamp - s) / 864e5), r = Math.floor(m / 3), d = m % 3 * 4;
    l = { years: r, months: d, days: 0, hours: 0, minutes: 0 };
    const y = I(e.birth, r * 12 + d);
    a = b(y), o = e.cycles.map((f, p) => ({
      ...f,
      startTimestamp: b(F(y, p * 10)),
      endTimestamp: b(F(y, (p + 1) * 10))
    })), h = "按出生真实瞬时与节气时差四舍五入取整日，阳男阴女顺行、阴男阳女逆行；三日折一年，不计余时，大运十年一交。";
  }
  return {
    birthTimestamp: s,
    gender: t,
    direction: e.direction,
    term: e.term,
    startAge: l,
    firstTimestamp: a,
    childhood: a > s ? { startTimestamp: s, endTimestamp: a, endExclusive: !0 } : null,
    cycles: o.map((m) => ({ ...m, pillar: u(m.ganZhi, c) })),
    rule: h,
    limitation: "起运依赖具体出生秒；不得把时辰中点或未知时辰的候选当成确定起运。"
  };
}
function Q(i, t, n, s) {
  if (!Number.isSafeInteger(n) || n % 1e3 !== 0 || !Number.isFinite(new Date(n).getTime())) throw new Error("岁运参考时刻须为整秒有效瞬时。");
  if (i.basis.precision !== "exact" || i.basis.utcTimestamp !== t.birthTimestamp) throw new Error("岁运与本命出生瞬时不一致。");
  if (n < t.birthTimestamp) throw new Error("岁运参考时刻不能早于出生。");
  const e = t.cycles.find((g) => g.startTimestamp <= n && n < g.endTimestamp), c = t.childhood && t.childhood.startTimestamp <= n && n < t.childhood.endTimestamp;
  if (!e && !c) throw new Error("岁运参考时刻超出已计算的大运范围。");
  const l = Y(new Date(n)), a = M(n), o = i.pillars.day.gan, h = l.ganzhi.year, r = C(a.year) === h ? a.year : a.year - 1, d = M(t.birthTimestamp).year, y = i.pillars.year.ganZhi, f = C(d) === y ? d : d - 1, p = Math.max(1, r - f + 1), x = v(i.pillars.hour.ganZhi, t.direction === "forward" ? p : -p), Z = u(l.ganzhi.year, o), T = u(l.ganzhi.month, o), w = u(l.ganzhi.day, o), z = u(l.ganzhi.hour, o), $ = [
    ...e ? [{ id: "dayun", ganZhi: e.pillar.ganZhi, pillar: e.pillar }] : [],
    ...[{ id: "year", pillar: Z }, { id: "month", pillar: T }, { id: "day", pillar: w }, { id: "hour", pillar: z }].map((g) => ({ ...g, ganZhi: g.pillar.ganZhi }))
  ];
  return {
    timestamp: n,
    timezone: "UTC+08:00",
    cycle: e != null ? e : null,
    inChildhood: !!c,
    flowYear: r,
    year: Z,
    month: T,
    day: w,
    hour: z,
    evidence: k(i.pillars, $),
    shensha: L(i.pillars, $, t.gender, s),
    smallFortune: { nominalAge: p, pillar: u(x, o) },
    monthCommander: B(n),
    limitation: "流年按立春、流月按交节定位；流日与流时按北京时间计算。小运按本命时柱与所列虚岁顺逆推算。"
  };
}
export {
  k as b,
  O as c,
  K as f,
  Q as l
};
