import { s as I } from "./json-value-BssMKh1L.js";
import { c as P, g as x, f as D, a as k } from "./civil-time-2-bieQ7Z.js";
import { f as B, a as A, n as Z, b as E, g as N } from "./ziwei-lbqiw7_2.js";
import { b as O } from "./situation-digest-B3lJx-Uw.js";
import { f as F, a as M } from "./fortune-scope-Dc5KvWtc.js";
import { f as G, a as U } from "./useful-strategy-Cm0WKeRO.js";
import { r as L, c as R, l as W } from "./birth-time-B877_aEw.js";
import "./calendar-B2sdi6Qs.js";
const q = { bazi: "八字", ziwei: "紫微", "bazi-ziwei": "八字紫微", astrolabe: "西洋星盘", qizheng: "七政四余" };
async function T(e, c) {
  var y;
  const i = e.at ? Date.parse(e.at) : Math.floor(Date.parse(c) / 1e3) * 1e3, n = new Date(i).toISOString(), a = e.observer, s = (y = e.timeStandard) != null ? y : "beijing", d = s === "true-solar" || e.type === "astrolabe" || e.type === "qizheng", p = a != null && a.timeZoneId ? P(a.timeZoneId)(i) : a == null ? void 0 : a.timezone;
  if (a != null && a.timeZoneId && a.timezone !== void 0 && Math.abs(p - a.timezone) > 1e-6) throw new Error("观测地点固定偏移与起盘时刻的 IANA 时区不一致。");
  const u = d ? p : 8;
  if (!Number.isInteger(u * 60)) throw new Error("即时盘仅支持整分钟 UTC 偏移。");
  const g = x(new Date(i), u);
  if (g.year < 1900 || g.year > 2100) throw new Error("即时盘支持当地 1900 至 2100 年。");
  const m = { timezone: u, ...d && (a != null && a.timeZoneId) ? { timeZoneId: a.timeZoneId } : {} }, w = {
    year: g.year,
    month: g.month,
    day: g.day,
    clock: { kind: "exact", hour: g.hour, minute: g.minute, second: g.second },
    ...m,
    ...s === "true-solar" ? { timeStandard: "true-solar", longitude: a.longitude } : {}
  };
  let $, t, l, h;
  if ((e.type === "bazi" || e.type === "bazi-ziwei") && ($ = await Q(w)), (e.type === "ziwei" || e.type === "bazi-ziwei") && (t = await H(w, e.ziweiAlgorithm)), e.type === "astrolabe" || e.type === "qizheng") {
    const f = { ...g, ...m, longitude: a.longitude, latitude: a.latitude };
    e.type === "astrolabe" ? l = await J(f, s === "true-solar") : h = await V(f, s === "true-solar");
  }
  const o = l == null ? void 0 : l.basis.trueSolarTimeCorrection, z = s !== "true-solar" ? void 0 : $ ? D($.calculationClock) : t ? t.correctedLocalDateTime : h ? D(h.basis.palaceClock) : o ? D(x(new Date(Math.floor((i + o.totalCorrectionMinutes * 6e4) / 1e3) * 1e3), u)) : void 0;
  return {
    input: { type: e.type, at: n, timeStandard: s, ...a ? { observer: a } : {}, ...e.ziweiAlgorithm ? { ziweiAlgorithm: e.ziweiAlgorithm } : {} },
    basis: { utcDateTime: n, localDateTime: D(g), timezone: u, clockSource: d ? "observer" : "beijing", ...z ? { trueSolarDateTime: z } : {} },
    ...$ ? { bazi: $ } : {},
    ...t ? { ziwei: t } : {},
    ...l ? { astrolabe: l } : {},
    ...h ? { qizheng: h } : {},
    limitation: `即时盘记录起盘时刻，不是个人出生盘；不提供个人性别、大运、岁限或个人命理结论。真太阳时只调整有关排盘口径，不改变天体计算的真实瞬时。${t != null && t.lunarDateWarning ? `
${t.lunarDateWarning}` : ""}`
  };
}
async function Q(e) {
  var n;
  const { calculateBaziPillars: c } = await import("./pillars-C8OP5cue.js").then((a) => a.B), i = await c(e);
  return {
    pillars: i.pillars,
    monthCommander: i.monthCommander,
    natalFacts: i.natalFacts,
    strength: i.strength,
    ordinaryPattern: i.ordinaryPattern,
    transformation: i.transformation,
    quzhi: i.quzhi,
    conger: i.conger,
    extreme: i.extreme,
    patternOverview: i.patternOverview,
    patternEvidence: i.patternEvidence,
    usefulBaseline: i.usefulBaseline,
    climate: i.climate,
    climateDecision: i.climateDecision,
    usefulStrategy: i.usefulStrategy,
    calculationClock: i.basis.calculationClock,
    trueSolar: (n = i.basis.trueSolar) != null ? n : null
  };
}
async function H(e, c) {
  var l, h;
  const i = { year: e.year, month: e.month, day: e.day, ...e.clock, timezone: e.timezone, timeZoneId: e.timeZoneId, timeStandard: e.timeStandard, longitude: e.longitude }, n = L(i), a = await R(i, n), s = x(new Date(a.timestamp), n.timezone), d = Z({ algorithm: c }), p = s.hour === 23 ? 12 : Math.floor((s.hour + 1) / 2), u = d.dayDivide === "forward" && p === 12 ? x(new Date(k(s.year, s.month - 1, s.day + 1)), 0) : s, g = d.dayDivide === "forward" && p === 12 ? 0 : p, m = E({
    solarDate: { year: u.year, month: u.month, day: u.day },
    timeIndex: g,
    gender: "neutral",
    rules: d,
    solarTermMoment: { year: s.year, month: s.month, day: s.day, hour: s.hour, minute: s.minute, second: s.second }
  }), w = (o) => ({
    name: o.name,
    type: o.type,
    scope: o.scope,
    ...o.brightness ? { brightness: o.brightness } : {},
    ...o.mutagen ? { mutagen: o.mutagen } : {}
  }), $ = m.palaces.map((o) => {
    const z = N(o.heavenlyStem, d.mutagenSchool), y = ["禄", "权", "科", "忌"].map((f, r) => {
      const S = m.palaces.filter((j) => [...j.majorStars, ...j.minorStars].some((v) => v.name === z[r]));
      if (S.length !== 1) throw new Error(`紫微${o.name}化${f}落宫无法确认。`);
      const b = S[0];
      return {
        mutagen: f,
        star: z[r],
        targetIndex: b.index,
        targetName: b.name,
        targetBranch: b.earthlyBranch,
        relation: b.index === o.index ? "self" : (b.index + 6) % 12 === o.index ? "opposite" : "other"
      };
    });
    return {
      index: o.index,
      name: o.name,
      isBodyPalace: o.isBodyPalace,
      isOriginalPalace: o.isOriginalPalace,
      heavenlyStem: o.heavenlyStem,
      earthlyBranch: o.earthlyBranch,
      majorStars: o.majorStars.map(w),
      minorStars: o.minorStars.map(w),
      adjectiveStars: o.adjectiveStars.map(w),
      flyingTransformations: y
    };
  }), t = W(u);
  return {
    solarDate: m.solarDate,
    lunarDate: m.lunarDate,
    chineseDate: m.chineseDate,
    time: m.time,
    timeRange: m.timeRange,
    soulBranch: m.earthlyBranchOfSoulPalace,
    bodyBranch: m.earthlyBranchOfBodyPalace,
    soul: m.soul,
    body: m.body,
    fiveElementsClass: m.fiveElementsClass,
    palaces: $,
    omitted: (l = m.omittedGenderStars) != null ? l : [],
    rules: d,
    correctedLocalDateTime: D(s),
    trueSolarCorrection: (h = a.correction) != null ? h : null,
    ...t ? { lunarDateWarning: t } : {}
  };
}
async function J(e, c) {
  const { calculateAstrolabeIndependentData: i } = await import("./astrolabe-CzHhfy9_.js").then((a) => a.i), n = await i({ birth: { ...e, useTrueSolarTime: c, coordinateAccuracy: "user-provided" } });
  return {
    basis: n.basis,
    points: n.points,
    derived: n.derived,
    angles: n.angles,
    houses: n.houses,
    aspects: n.aspects,
    distributions: n.distributions,
    patterns: n.patterns,
    warnings: n.warnings,
    limitations: n.limitations.filter((a) => a.includes("改用") || a.includes("未计算谷神"))
  };
}
async function V(e, c) {
  const { calculateQizhengData: i } = await import("./qizheng-4oxqppHH.js").then((a) => a.f), n = await i({ birth: { ...e, ...c ? { timeStandard: "true-solar" } : {} } });
  return {
    basis: n.basis,
    mansionModel: n.mansionModel,
    mansionBoundaries: n.mansionBoundaries,
    stars: n.stars,
    mingGong: n.mingGong,
    shenGong: n.shenGong,
    mingZhu: n.mingZhu,
    twelvePalaces: n.twelvePalaces,
    aspects: n.aspects,
    shensha: n.shensha,
    enNan: n.enNan,
    illumination: n.illumination,
    moonPhase: n.moonPhase,
    sky: n.sky,
    limitations: n.limitations
  };
}
function C(e, c) {
  var $;
  const i = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, n = e.bazi ? Object.entries(e.bazi.pillars).map(([t, l]) => `${i[t]}${l.ganZhi}（十神${l.tenGod}，藏干${l.hiddenStems.map((h) => h.stem).join("、")}）`).join("；") : "", a = ($ = e.ziwei) != null && $.omitted.length ? `
排除男女不同的星曜：${e.ziwei.omitted.map((t) => `${t.palace}${t.stars.join("、")}`).join("；")}` : "", s = e.ziwei ? `五行局：${e.ziwei.fiveElementsClass}；命主：${e.ziwei.soul}；身主：${e.ziwei.body}；命宫：${e.ziwei.soulBranch}；身宫：${e.ziwei.bodyBranch}
${e.ziwei.palaces.map((t, l, h) => {
    const o = h[(l + 6) % 12], z = t.majorStars.length === 0 && o && o.majorStars.length > 0 ? `［空宫，借对宫${o.name}${o.majorStars.map((y) => B(y, { parenBrightness: !0 })).join("、")}］` : t.majorStars.length === 0 ? "［空宫］" : "";
    return `${t.name}${t.heavenlyStem}${t.earthlyBranch}${z}：${[...t.majorStars, ...t.minorStars, ...t.adjectiveStars].map((y) => B(y, { parenBrightness: !0 })).join("、") || "无所列星曜"}`;
  }).join(`
`)}
【本命宫干四化】
${A(e.ziwei.palaces)}${a}` : "", d = e.bazi ? `月令司权${e.bazi.monthCommander.stem}；旺衰条件${e.bazi.strength.status}；普通取格候选${e.bazi.ordinaryPattern.candidate}；已核算路线${e.bazi.patternOverview.pattern}。
柱间关系：${e.bazi.natalFacts.relations.map((t) => {
    var l;
    return `${t.positions.map((h) => i[h]).join("、")}${t.values.join("、")}${t.name}${(l = t.element) != null ? l : ""}`;
  }).join("；") || "未命中所列关系"}。
${G(e.bazi.patternEvidence)}
${U(e.bazi.usefulStrategy)}` : "", p = e.astrolabe ? (() => {
    const t = e.astrolabe, l = Object.fromEntries(t.points.map((r) => [r.id, r.name])), h = [...t.points, ...t.derived, ...t.angles].map((r) => {
      const S = "dignity" in r && Array.isArray(r.dignity) && r.dignity.length ? `（${r.dignity.map((j) => {
        var v;
        return (v = { domicile: "入庙", exaltation: "耀升", detriment: "失势", fall: "落陷" }[j]) != null ? v : j;
      }).join("、")}）` : "", b = "retrograde" in r && r.retrograde ? "（逆行）" : "";
      return `${r.name} ${r.sign}${r.degreeInSign.toFixed(2)}°${b}${S} 第${r.house}宫`;
    }).join(`
`), o = t.houses.map((r) => `${r.house}宫${r.sign}${r.degreeInSign.toFixed(2)}°`).join("；"), z = t.aspects.map((r) => `${l[r.first]}与${l[r.second]}${r.name}，偏差${r.deviation.toFixed(2)}°`).join("；") || "未命中所列相位", y = t.patterns.map((r) => `${r.label}（${r.members.map((S) => S.name).join("、")}）`).join("；") || "未见所列格局", f = F(t.warnings);
    return `${h}
${M(t.basis.houseSystem)}宫位制：${o}
相位：${z}
星体格局：${y}
星历提醒：${f.length ? f.join("；") : "无"}。${t.limitations.join("；")}`;
  })() : "", u = e.qizheng ? `${e.qizheng.stars.map((t) => `${t.name} 黄经${t.longitude.toFixed(4)}° ${t.xiu}宿${t.xiuDegree.toFixed(4)}° ${t.palace} ${t.dignity}${"retrograde" in t && t.retrograde ? " 逆行" : ""}`).join(`
`)}
十二宫：${e.qizheng.twelvePalaces.map((t) => `${t.palace}${t.signBranch}`).join("、")}
吊照：${e.qizheng.aspects.map((t) => `${t.star1}与${t.star2}${t.type}（偏差${t.orb}°）`).join("；") || "未命中所列相位"}
神煞：${e.qizheng.shensha.stars.map((t) => `${t.name}${t.value}`).join("、")}。
恩难仇用：${e.qizheng.enNan.sect}，命宫主宰星${e.qizheng.enNan.mingZhu}；恩${e.qizheng.enNan.enStars.join("、")}、难${e.qizheng.enNan.nanStars.join("、")}、仇${e.qizheng.enNan.chouStars.join("、")}、用${e.qizheng.enNan.yongStars.join("、")}。
月相：${e.qizheng.moonPhase.eightPhaseName}，照明约${(e.qizheng.moonPhase.illuminationFraction * 100).toFixed(1)}%；太阳高度${e.qizheng.illumination.sun.geometricAltitudeDegrees.toFixed(2)}°。
${e.qizheng.mansionModel.limitation}` : "", g = {
    bazi: "四柱日时按真太阳时，年月交节按真实瞬时确定。",
    ziwei: "紫微排盘使用校正后的钟表，晚子换日另依所选规则。",
    "bazi-ziwei": "四柱日时及紫微排盘使用校正钟表，四柱年月交节按真实瞬时确定。",
    astrolabe: "西洋星盘仍按真实瞬时计算，真太阳时仅作参考。",
    qizheng: "真太阳时用于命身宫时辰，星位仍按真实瞬时计算。"
  }[e.input.type], m = O("instant", e, c);
  return { text: [
    `【${q[e.input.type]}即时盘】
起盘 UTC ${e.basis.utcDateTime}；${e.basis.clockSource === "beijing" ? "北京时间" : "观测地民用时间"} ${e.basis.localDateTime} UTC${e.basis.timezone >= 0 ? "+" : ""}${e.basis.timezone}。${e.basis.trueSolarDateTime ? `真太阳时钟表 ${e.basis.trueSolarDateTime}；${g}` : ""}`,
    m.length ? `【局势要点】
${m.join(`
`)}` : "",
    n ? `【即时四柱】
${n}
【四柱条件证据】
${d}` : "",
    s ? `【即时紫微】
${s}` : "",
    p ? `【即时星位】
${p}` : "",
    u ? `【即时七政星位】
${u}` : "",
    `【任务与限制】
${e.limitation} 根据所列即时盘面与问题解释，区分事实与推论，不虚构未提供的个人资料。`,
    `【问题】
${c}`
  ].filter(Boolean).join(`

`) };
}
async function ae(e, c) {
  const i = await T(e, c), n = `${i.basis.clockSource === "beijing" ? "北京时间" : "当地时间"} ${i.basis.localDateTime.replace("T", " ")}`;
  return { data: i, summary: { title: `${q[e.type]}即时盘`, lines: [n, "即时盘不代表个人出生盘"] }, prompt: C(i, e.question) };
}
async function oe(e, c, i) {
  if (!c.at) throw new Error("即时盘结果缺少原始起盘时刻。");
  const n = await T(c, c.at);
  if (!I(e, n, 1e-9)) throw new Error("即时盘与起盘时刻或观测资料不一致。");
  return C(n, i);
}
export {
  ae as instant,
  oe as promptForSavedInstant
};
