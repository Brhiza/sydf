import { g as Y, H as _, s as x, r as E, e as Z, f as me, o as le, d as Q, m as re, E as N, h as he, q as ge, p as $e, t as de } from "./calendar-B2sdi6Qs.js";
import { r as fe } from "./random-BgZhAgw2.js";
import { s as se } from "./json-value-BssMKh1L.js";
import { r as be, f as pe } from "./prompt-selection-BmH-jNex.js";
import { f as ye, j as je } from "./school-algorithms-DDyF6Sar.js";
import { d as Se, f as Te, o as ke, b as we } from "./situation-digest-B3lJx-Uw.js";
import "./ziwei-DHrjizXe.js";
import { p as ve, a as Be, b as Ee } from "./divination-range-D0FMS2YL.js";
const Ye = {
  妻动: {
    key: "妻动",
    name: "妻动（上克下）",
    category: "五动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "妻动于妻妾；官财防损折；占人人在家；访人人不悦；外边来索取；卑下有口舌；论物多翻正；下旁或有缺。",
    modernAdvice: "原文以妻妾为事类，并记官财损折及上下、内外应象。"
  },
  官动: {
    key: "官动",
    name: "官动（下克上）",
    category: "五动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "官动利求官；相逢禄位迁；常人公府事；有官望财难；合得官中物；休从外处干；得财防暗损；问病在喉咽。",
    modernAdvice: "原文记求官、禄位与公府之事，并提示有官望财难。"
  },
  贼动: {
    key: "贼动",
    name: "贼动（上克下）",
    category: "五动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "贼动内贼生；勾连诈不明；损财卑幼病；谋望必无成；架媾奸私意；偷攘宛转名；卦爻终暗昧；病恐亦非轻。",
    modernAdvice: "原文记内财受克、失盗、奸私与暗昧等象。"
  },
  财动: {
    key: "财动",
    name: "财动（下克上）",
    category: "五动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "财动利求财；占官定不谐；家中人出外；妻妾并身灾；疾病忧难瘥；营求喜自来；财物终有损；职位恐多乖。",
    modernAdvice: "原文记求财、营求之象，同时指出官位与财物受损。"
  },
  鬼动: {
    key: "鬼动",
    name: "鬼动（下克上）",
    category: "五动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "鬼动忧灾怪；官亨人出外；争讼带他人；乖戾因间外；口舌共喧争；冤仇皆损害；痊病物仰合；家宅未安泰。",
    modernAdvice: "原文记灾怪、争讼、口舌与家宅不宁等象。"
  },
  父母动: {
    key: "父母动",
    name: "父母动（下生上）",
    category: "三动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "方生干为父母动：为印绶，凡占，小干尊，大吉。",
    modernAdvice: "原文称父母动为印绶，并断小干尊、大吉。"
  },
  子孙动: {
    key: "子孙动",
    name: "子孙动（上生下）",
    category: "三动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "干生方为子孙动：凡占，主干子孙之事，小吉。",
    modernAdvice: "原文主子孙之事，断小吉。"
  },
  兄弟动: {
    key: "兄弟动",
    name: "兄弟动（比和）",
    category: "三动",
    book: "《六壬神课金口诀》",
    chapter: "卷之上",
    verse: "干方同为兄弟动：凡占，事在比肩朋友，小凶。",
    modernAdvice: "原文主比肩朋友之事，断小凶。"
  }
};
function Re(e) {
  return {
    book: e.book,
    chapter: e.chapter,
    title: e.name,
    quote: e.verse,
    explanation: e.modernAdvice,
    condition: e.category
  };
}
function xe({
  movements: e
} = {}) {
  if (!(e != null && e.length)) return [];
  const t = [];
  for (const i of e)
    if (i)
      for (const [r, n] of Object.entries(Ye))
        (i === r || i.includes(r)) && t.push(Re(n));
  return Se(t);
}
const Ae = {
  地分: "四象中的田宅、子孙、奴仆、鞍马与六畜位",
  将神: "四象中的己身、妻财、亲戚与内位",
  贵神: "四象中的主、臣、父与官禄位",
  人元: "四象中的客、天、君、祖与外位"
};
function Ie(e) {
  return Ae[e];
}
const ee = /* @__PURE__ */ new Set(["木", "火", "土", "金", "水"]);
function Ne(e, t) {
  if (!ee.has(e) || !ee.has(t))
    throw new Error(`金口诀四位五行无效：${e || "空"} -> ${t || "空"}。`);
  return e === t ? "比和" : x(e, t) ? "生" : x(t, e) ? "被生" : E(e, t) ? "克" : "被克";
}
const Fe = /* @__PURE__ */ new Set(["亥", "子", "丑", "寅", "卯", "辰"]), ae = {
  甲: { day: "丑", night: "未" },
  戊: { day: "丑", night: "未" },
  庚: { day: "丑", night: "未" },
  乙: { day: "子", night: "申" },
  己: { day: "子", night: "申" },
  丙: { day: "亥", night: "酉" },
  丁: { day: "亥", night: "酉" },
  壬: { day: "巳", night: "卯" },
  癸: { day: "巳", night: "卯" },
  辛: { day: "午", night: "寅" }
}, De = [
  "贵人",
  "螣蛇",
  "朱雀",
  "六合",
  "勾陈",
  "青龙",
  "天空",
  "白虎",
  "太常",
  "玄武",
  "太阴",
  "天后"
], Oe = {
  贵人: { stem: "己", branch: "丑", element: "土", yinYang: "阴" },
  螣蛇: { stem: "丁", branch: "巳", element: "火", yinYang: "阴" },
  朱雀: { stem: "丙", branch: "午", element: "火", yinYang: "阳" },
  六合: { stem: "乙", branch: "卯", element: "木", yinYang: "阴" },
  勾陈: { stem: "戊", branch: "辰", element: "土", yinYang: "阳" },
  青龙: { stem: "甲", branch: "寅", element: "木", yinYang: "阳" },
  天空: { stem: "戊", branch: "戌", element: "土", yinYang: "阳" },
  白虎: { stem: "庚", branch: "申", element: "金", yinYang: "阳" },
  太常: { stem: "己", branch: "未", element: "土", yinYang: "阴" },
  玄武: { stem: "壬", branch: "子", element: "水", yinYang: "阳" },
  太阴: { stem: "辛", branch: "酉", element: "金", yinYang: "阴" },
  天后: { stem: "癸", branch: "亥", element: "水", yinYang: "阴" }
}, Ce = {
  ...ae,
  甲: { day: "未", night: "丑" }
};
function Le(e, t, i = "jia-wu-geng-chou-wei") {
  if (i !== "jia-wu-geng-chou-wei" && i !== "jia-yang-wu-geng-niu")
    throw new Error(`未知的金口诀贵人起例口诀: ${String(i)}`);
  const n = (i === "jia-yang-wu-geng-niu" ? Ce : ae)[e];
  if (!n) throw new Error(`无法识别日干“${e}”的金口诀贵人起例。`);
  return t === "昼占" ? n.day : n.night;
}
function _e(e, t) {
  const i = Y(e), r = Y(t);
  if (i < 0 || r < 0) throw new Error("金口诀贵神起例参数包含无效地支。");
  const n = Fe.has(e), o = n ? (r - i + 12) % 12 : (i - r + 12) % 12, a = De[o], m = a ? Oe[a] : void 0;
  if (!a || !m)
    throw new Error(`金口诀贵神“${a || "空"}”缺少本属数据。`);
  return {
    god: a,
    direction: n ? "顺布" : "逆布",
    ...m
  };
}
const Me = {
  甲: "甲",
  己: "甲",
  乙: "丙",
  庚: "丙",
  丙: "戊",
  辛: "戊",
  丁: "庚",
  壬: "庚",
  戊: "壬",
  癸: "壬"
};
function P(e, t) {
  const i = Me[e];
  if (!i)
    throw new Error(`无法识别日干 "${e}" 的五子元遁起干。`);
  const r = _.indexOf(i), n = Y(t);
  if (r < 0 || n < 0)
    throw new Error(`五子元遁计算失败：日干 ${e}，地支 ${t}`);
  return _[(r + n) % _.length];
}
function Pe(e) {
  return [
    `${e.name}${e.stem || ""}${e.branch}`,
    e.god ? `乘${e.god}` : "",
    `${e.yinYang}${e.element}（按${e.elementBasis}）`,
    e.stemElement && e.elementBasis !== "人元干" ? `遁干${e.stem}属${e.stemElement}` : "",
    `月令${e.seasonState}`,
    e.elementBasis === "人元干" ? "" : e.isVoid ? "旬空" : "不空"
  ].filter(Boolean).join("；");
}
const H = {
  time: "时间起课",
  branch: "指定地分",
  number: "数字起课",
  random: "随机起课"
}, Ue = /* @__PURE__ */ new Set(["卯", "辰", "巳", "午", "未", "申"]), Je = /* @__PURE__ */ new Set(["木", "火", "土", "金", "水"]);
function Ve(e) {
  if (!Object.prototype.hasOwnProperty.call(H, e))
    throw new Error(`未知的金口诀起课方式: ${e}`);
}
function ze(e) {
  const t = _.indexOf(e);
  if (t < 0)
    throw new Error(`无法识别天干“${e}”的阴阳。`);
  return t % 2 === 0 ? "阳" : "阴";
}
function ne(e) {
  const t = Y(e);
  if (t < 0)
    throw new Error(`无法识别地支“${e}”的阴阳。`);
  return t % 2 === 0 ? "阳" : "阴";
}
function He(e, t, i) {
  const r = Y(e), n = Y(t), o = Y(i);
  if (r < 0 || n < 0 || o < 0)
    throw new Error("金口诀月将加时参数包含无效地支。");
  return N[(r + o - n + N.length) % N.length];
}
function D(e, t) {
  return Ne(e, t);
}
function L(e) {
  if (!Je.has(e.element))
    throw new Error(
      `金口诀${e.name}五行数据缺失：${e.stem ? `天干${e.stem}` : `地支${e.branch}`}。`
    );
  const t = e.stem ? re(e.stem) : void 0, i = he(e.element, e.monthBranch), r = e.elementBasis !== "人元干" && e.xunKong.includes(e.branch), n = [], o = [];
  return (i === "旺" || i === "相") && n.push(`月令${i}`), (i === "休" || i === "囚" || i === "死") && o.push(`月令${i}`), r && o.push("落日旬空"), {
    name: e.name,
    role: Ie(e.name),
    branch: e.branch,
    stem: e.stem,
    stemElement: t,
    god: e.god,
    element: e.element,
    elementBasis: e.elementBasis,
    yinYang: e.yinYang,
    seasonState: i,
    isVoid: r,
    support: n,
    constraints: o,
    promptText: Pe({
      ...e,
      stemElement: t,
      seasonState: i,
      isVoid: r
    })
  };
}
function Ke(e) {
  const t = Object.values(e), i = t.filter((u) => u.yinYang === "阴").length, r = t.length - i;
  let n, o, a;
  i === 3 ? (n = "三阴一阳", o = t.find((u) => u.yinYang === "阳").name, a = "三阴一阳，以唯一阳位为用") : r === 3 ? (n = "三阳一阴", o = t.find((u) => u.yinYang === "阴").name, a = "三阳一阴，以唯一阴位为用") : i === 2 ? (n = "二阴二阳", o = "将神", a = "二阴二阳，以将神为用") : i === 4 ? (n = "纯阴", o = "将神", a = "纯阴反阳，以将神为用") : (n = "纯阳", o = "贵神", a = "纯阳反阴，以贵神为用");
  const m = t.find((u) => u.name === o);
  if (!m)
    throw new Error(`金口诀阴阳发用找不到${o}。`);
  return { pattern: n, yinCount: i, yangCount: r, usePosition: o, rule: a, isVoid: m.isVoid };
}
function Ge(e) {
  const { renYuan: t, guiShen: i, jiangShen: r, diFen: n } = e, o = [], a = (m, u, h, g, f) => {
    o.push({
      category: m,
      name: u,
      from: h.name,
      to: g.name,
      relation: f,
      trigger: `${h.name}${h.element}${f}${g.name}${g.element}`,
      source: `《六壬神课金口诀古本》“${m === "五动" ? "五动爻诵" : "三动"}”`
    });
  };
  return E(t.element, n.element) && a("五动", "妻动", t, n, "克"), E(i.element, t.element) && a("五动", "官动", i, t, "克"), E(i.element, r.element) && a("五动", "贼动", i, r, "克"), E(r.element, i.element) && a("五动", "财动", r, i, "克"), E(n.element, t.element) && a("五动", "鬼动", n, t, "克"), x(n.element, t.element) && a("三动", "父母动", n, t, "生"), x(t.element, n.element) && a("三动", "子孙动", t, n, "生"), t.element === n.element && a("三动", "兄弟动", t, n, "比和"), o;
}
function We(e) {
  const t = [e.renYuan, e.guiShen, e.jiangShen, e.diFen], i = ["", "一", "二", "三", "四"];
  return ["木", "火", "土", "金", "水"].flatMap((r) => {
    const n = t.filter((o) => o.element === r);
    return n.length >= 2 ? [
      `${r}见${i[n.length]}位（${n.map((o) => o.name).join("、")}）`
    ] : [];
  }).join("；");
}
function qe(e) {
  var r, n;
  if (e.method === "time")
    return {
      branch: e.hourBranch,
      inputBase: Y(e.hourBranch) + 1,
      inputBaseSource: "占时地支序数",
      note: `时间起课以占时${e.hourBranch}为地分`
    };
  if (e.method === "branch") {
    const o = (r = e.branch) == null ? void 0 : r.trim();
    if (!o || !N.includes(o))
      throw new Error("金口诀指定地分必须是子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥之一。");
    const a = Y(o);
    return {
      branch: o,
      inputBase: a + 1,
      inputBaseSource: "指定地分",
      note: `按所测方位或来意指定地分${o}`
    };
  }
  if (e.method === "number") {
    const o = e.number;
    if (!Number.isSafeInteger(o) || !o || o < 1)
      throw new Error("金口诀数字起课必须提供不小于 1 的安全整数。");
    const a = (o - 1) % 12 + 1, m = N[a - 1];
    return {
      branch: m,
      inputBase: o,
      inputBaseSource: "用户数字",
      note: `数字起课以${o}归一为${a}，对应地分${m}`
    };
  }
  const t = (n = e.randomOutcome) != null ? n : fe().integer(12) + 1;
  if (!Number.isInteger(t) || t < 1 || t > 12) throw new Error("金口诀随机地分无效。");
  const i = N[t - 1];
  return {
    branch: i,
    inputBase: t,
    inputBaseSource: "随机数",
    note: `随机起课抽得${t}，对应地分${i}`
  };
}
function Xe(e) {
  var W, q, X;
  const t = e.method;
  Ve(t);
  const i = (W = e.guiRenTable) != null ? W : "jia-wu-geng-chou-wei", r = Z(e.customDate), n = e.termReferenceDate ? Z(e.termReferenceDate) : r, { timestamp: o, timezoneOffsetMinutes: a } = r, m = { ...r.ganzhi, year: n.ganzhi.year, month: n.ganzhi.month }, u = m.day.charAt(0), h = m.month.charAt(1), g = m.hour.charAt(1), f = Ue.has(g) ? "昼占" : "夜占", $ = me((X = (q = e.termReferenceDate) == null ? void 0 : q.getTime()) != null ? X : o), S = Le(u, f, i), T = le(m.day), c = qe({ method: t, branch: e.branch, number: e.number, hourBranch: g, randomOutcome: e.randomOutcome }), p = He($, g, c.branch), d = _e(S, c.branch), l = P(u, c.branch), b = P(u, p), B = P(u, d.branch), y = L({
    name: "地分",
    branch: c.branch,
    element: Q(c.branch),
    elementBasis: "地分支",
    yinYang: ne(c.branch),
    monthBranch: h,
    xunKong: T
  }), w = L({
    name: "将神",
    branch: p,
    stem: b,
    element: Q(p),
    elementBasis: "月将支",
    yinYang: ne(p),
    monthBranch: h,
    xunKong: T
  }), k = L({
    name: "贵神",
    branch: d.branch,
    stem: B,
    god: d.god,
    element: d.element,
    elementBasis: "贵神本属",
    yinYang: d.yinYang,
    monthBranch: h,
    xunKong: T
  }), v = L({
    name: "人元",
    branch: c.branch,
    stem: l,
    element: re(l),
    elementBasis: "人元干",
    yinYang: ze(l),
    monthBranch: h,
    xunKong: T
  }), R = { diFen: y, jiangShen: w, guiShen: k, renYuan: v }, A = Ke(R), F = Ge(R), s = {
    guiToJiang: D(k.element, w.element),
    guiToRen: D(k.element, v.element),
    renToJiang: D(v.element, w.element),
    jiangToDi: D(w.element, y.element),
    renToDi: D(v.element, y.element),
    guiToDi: D(k.element, y.element)
  }, I = Object.values(R).find(
    (j) => j.name === A.usePosition
  );
  if (!I)
    throw new Error(`金口诀找不到发用位${A.usePosition}。`);
  const C = F.length ? F.map((j) => `${j.name}（${j.trigger}）`).join("、") : "未触发五动或三动", G = [
    `阴阳发用：${A.rule}，取${I.promptText}为用`,
    `四位：人元${v.stem}${v.branch}、贵神${k.stem}${k.branch}乘${k.god}、将神${w.stem}${w.branch}、地分${y.branch}`,
    `动爻：${C}`
  ].join("；");
  return {
    method: t,
    methodLabel: H[t],
    ...i === "jia-yang-wu-geng-niu" ? { guiRenTable: i } : {},
    ganzhi: m,
    timestamp: o,
    timezoneOffsetMinutes: a,
    ...e.termReferenceDate ? { termReferenceTimestamp: e.termReferenceDate.getTime() } : {},
    dayNight: f,
    monthLeader: $,
    divinationBranch: g,
    noblemanBranch: S,
    xunKong: T,
    diFenBranch: y.branch,
    positions: R,
    relations: s,
    yinYangUse: A,
    movements: F,
    mainLine: G,
    bihePoem: We(R),
    calculation: {
      method: t,
      methodLabel: H[t],
      inputBase: c.inputBase,
      inputBaseSource: c.inputBaseSource,
      diFenNote: c.note,
      monthLeaderRule: "按已交中气定月将",
      yuanDunRule: "五子元遁分别求人元、神干与将干",
      dayNightRule: "本次按卯至申昼占、酉至寅夜占的固定时支约定起贵人；《六壬神课金口诀·贵神治旦暮》以星没为旦、星出为暮。",
      noblemanRule: `${f}贵人起${S}，从贵人起十二贵神排至地分${y.branch}`,
      noblemanDirection: d.direction,
      guiShenRule: `${d.direction}至地分得${k.god}，贵神本属${d.stem}${d.branch}${d.element}`
    },
    focusEvidence: Object.values(R).map((j) => ({
      target: j.promptText,
      role: j.name === A.usePosition ? "阴阳次第发用位" : j.role,
      level: j.name === A.usePosition ? "主证" : "辅证",
      evidence: j.name === "贵神" ? [
        `${f}贵人起${S}${d.direction}`,
        `排至地分${y.branch}得${k.god}`,
        `贵神按本属${d.branch}${d.element}`
      ] : j.name === "将神" ? [
        `月将${$}加占时${g}`,
        `地分${y.branch}上临${w.branch}`
      ] : j.name === "人元" ? [`日干${u}五子元遁`, `地分${y.branch}遁得${v.stem}`] : [c.note, `地分支五行${y.element}`],
      limitations: j.isVoid ? [`${j.name}支${j.branch}旬空`] : []
    })),
    summary: [
      G,
      `四位：地分${y.branch}、将神${w.stem}${w.branch}、贵神${k.stem}${k.branch}乘${k.god}、人元${v.stem}${v.branch}`,
      `空亡：${T.join("、") || "无"}`
    ].join("。")
  };
}
const Ze = "四位事实只记录地分、将神、贵神、人元的落点、五行、月令与空亡；不得直接写成现实吉凶、人物身份或事件保证", Qe = "四位生克关系只说明盘内作用方向；不得把生克直接写成现实必然顺利、受阻、成功或失败", en = "焦点事实只记录阴阳次第选出的发用位与其依据；不得把固定贵神或将神另立为用", U = "反证只表示当前四位存在空亡、休囚死或受克条件；不得把单项反证直接写成现实失败或灾祸", nn = "动爻只记录四位之间满足的五行触发条件；具体人事须结合所问事项与主客用位，不得按动名直接断定现实结果";
function tn(e) {
  return {
    key: `jinkoujue:position:${e.name}`,
    status: "已计算",
    position: e.name,
    role: e.role,
    branch: e.branch,
    stem: e.stem,
    stemElement: e.stemElement,
    god: e.god,
    element: e.element,
    elementBasis: e.elementBasis,
    yinYang: e.yinYang,
    seasonState: e.seasonState,
    isVoid: e.isVoid,
    support: [...e.support],
    constraints: [...e.constraints],
    promptText: e.promptText,
    sources: [
      "《六壬神课金口诀古本》“入式歌解”",
      "《六壬神课金口诀古本》“十二贵神所属”",
      "《六壬神课金口诀古本》“五子元遁起例”",
      "日旬空亡与月令旺衰"
    ],
    limitation: Ze
  };
}
function O(e, t, i, r) {
  return {
    key: e,
    status: "中性",
    from: t,
    to: i,
    relation: r,
    promptText: `${t}对${i}为${r}`,
    sources: ["《六壬神课金口诀古本》“干类、神类、将类、方类”"],
    limitation: Qe
  };
}
function on(e) {
  const { diFen: t, jiangShen: i, guiShen: r, renYuan: n } = e.positions, o = [
    [r, i, e.relations.guiToJiang],
    [r, n, e.relations.guiToRen],
    [n, i, e.relations.renToJiang],
    [i, t, e.relations.jiangToDi],
    [n, t, e.relations.renToDi],
    [r, t, e.relations.guiToDi]
  ], a = [
    e.positions.diFen,
    e.positions.jiangShen,
    e.positions.guiShen,
    e.positions.renYuan
  ].map(tn), m = [
    O(
      "jinkoujue:relation:gui-jiang",
      `贵神${e.positions.guiShen.god || ""}${e.positions.guiShen.branch}`,
      `将神${e.positions.jiangShen.stem || ""}${e.positions.jiangShen.branch}`,
      e.relations.guiToJiang
    ),
    O(
      "jinkoujue:relation:gui-ren",
      `贵神${e.positions.guiShen.god || ""}${e.positions.guiShen.branch}`,
      `人元${e.positions.renYuan.stem || ""}${e.positions.renYuan.branch}`,
      e.relations.guiToRen
    ),
    O(
      "jinkoujue:relation:ren-jiang",
      `人元${e.positions.renYuan.stem || ""}${e.positions.renYuan.branch}`,
      `将神${e.positions.jiangShen.stem || ""}${e.positions.jiangShen.branch}`,
      e.relations.renToJiang
    ),
    O(
      "jinkoujue:relation:jiang-di",
      `将神${e.positions.jiangShen.stem || ""}${e.positions.jiangShen.branch}`,
      `地分${e.positions.diFen.branch}`,
      e.relations.jiangToDi
    ),
    O(
      "jinkoujue:relation:ren-di",
      `人元${e.positions.renYuan.stem || ""}${e.positions.renYuan.branch}`,
      `地分${e.positions.diFen.branch}`,
      e.relations.renToDi
    ),
    O(
      "jinkoujue:relation:gui-di",
      `贵神${e.positions.guiShen.god || ""}${e.positions.guiShen.branch}`,
      `地分${e.positions.diFen.branch}`,
      e.relations.guiToDi
    )
  ], u = e.movements.map((c, p) => ({
    ...c,
    key: `jinkoujue:movement:${c.category}:${p + 1}:${c.name}`,
    status: "已触发",
    promptText: `${c.name}：${c.trigger}`,
    sources: [c.source],
    limitation: nn
  })), h = e.focusEvidence.map((c, p) => ({
    key: `jinkoujue:focus:${p + 1}:${c.target}`,
    target: c.target,
    role: c.role,
    level: c.level,
    evidence: [...c.evidence],
    limitations: [...c.limitations],
    promptText: `${c.target.split("；")[0]}（${c.role}）：依据${c.evidence.join("、") || "未列"}${c.limitations.length ? `；限制${c.limitations.join("、")}` : ""}`,
    sources: ["《六壬神课金口诀古本》“阴阳次第五用”", "《六壬神课金口诀古本》“四象所属图”"],
    limitation: en
  })), g = [];
  for (const c of a)
    c.isVoid && g.push({
      key: `jinkoujue:counter:void:${c.position}`,
      ownerKey: c.key,
      type: "旬空",
      status: "已触发",
      detail: `${c.position}${c.branch}落日旬空`,
      promptText: `${c.position}${c.branch}落日旬空`,
      sources: ["日柱旬空"],
      limitation: U
    }), c.constraints.some((p) => p.startsWith("月令")) && g.push({
      key: `jinkoujue:counter:season:${c.position}`,
      ownerKey: c.key,
      type: "月令限制",
      status: "已触发",
      detail: `${c.position}月令${c.seasonState}`,
      promptText: `${c.position}处月令${c.seasonState}，力量条件偏弱`,
      sources: ["月令旺衰"],
      limitation: U
    });
  for (const [c, p, d] of o) {
    const l = d === "克" ? c : d === "被克" ? p : void 0, b = d === "克" ? p : d === "被克" ? c : void 0;
    !l || !b || g.push({
      key: `jinkoujue:counter:ke:${b.name}:${l.name}`,
      ownerKey: `jinkoujue:position:${b.name}`,
      type: "受克",
      status: "已触发",
      detail: `${b.name}受${l.name}克`,
      promptText: `${b.name}受${l.name}克`,
      sources: ["《六壬神课金口诀古本》“干类、神类、将类、方类”"],
      limitation: U
    });
  }
  const f = a.find(
    (c) => c.position === e.yinYangUse.usePosition
  ), S = {
    key: "jinkoujue:evidence-summary",
    status: !!(f != null && f.constraints.length) || g.some((c) => c.type === "受克" && c.ownerKey === (f == null ? void 0 : f.key)) ? "主线受限" : "证据链完整",
    positionCount: a.length,
    relationCount: m.length,
    focusCount: h.length,
    counterCount: g.length,
    promptText: `金口诀证据：四位${a.length}项、关系${m.length}项、焦点${h.length}项、反证${g.length}项；主线${e.mainLine}`,
    sources: ["阴阳次第五用", "五动三动", "四位生克与空亡月令核验"],
    limitation: "证据汇总只统计四位、关系、焦点与反证覆盖，不得按数量生成吉凶总分或成功率"
  }, T = {
    key: "jinkoujue:calculation",
    status: "完整",
    method: e.calculation.method,
    methodLabel: e.calculation.methodLabel,
    inputBase: e.calculation.inputBase,
    inputBaseSource: e.calculation.inputBaseSource,
    diFenNote: e.calculation.diFenNote,
    monthLeaderRule: e.calculation.monthLeaderRule,
    yuanDunRule: e.calculation.yuanDunRule,
    dayNightRule: e.calculation.dayNightRule,
    noblemanRule: e.calculation.noblemanRule,
    noblemanDirection: e.calculation.noblemanDirection,
    guiShenRule: e.calculation.guiShenRule,
    yinYangUseRule: e.yinYangUse.rule.startsWith(e.yinYangUse.pattern) ? e.yinYangUse.rule : `${e.yinYangUse.pattern}：${e.yinYangUse.rule}`,
    promptText: [
      `起课方式${e.calculation.methodLabel}`,
      e.calculation.diFenNote,
      e.calculation.monthLeaderRule,
      e.calculation.dayNightRule,
      e.calculation.noblemanRule,
      e.calculation.guiShenRule,
      e.calculation.yuanDunRule,
      e.yinYangUse.rule.startsWith(e.yinYangUse.pattern) ? e.yinYangUse.rule : `${e.yinYangUse.pattern}，${e.yinYangUse.rule}`
    ].map((c) => c.replace(/。$/u, "")).join("；"),
    sources: [
      "《六壬神课金口诀古本》“入式歌解”",
      "《六壬神课金口诀古本》“贵神治旦暮”",
      "《六壬神课金口诀古本》“贵神起例”",
      "《六壬神课金口诀古本》“五子元遁起例”",
      "《六壬神课金口诀古本》“阴阳次第五用”"
    ],
    limitation: "计算事实只证明地分、月将、贵神、遁干与发用如何形成当前课体；不证明现实结论"
  };
  return { key: "jinkoujue:evidence", status: "已计算", mainLine: e.mainLine, calculationFact: T, positions: a, relations: m, movementFacts: u, focusFacts: h, counterEvidenceFacts: g, summaryFact: S };
}
const rn = { siwei: { label: "四位生克法", category: "断法", task: "以地分、将神、贵神、人元四位及其五行生克、阴阳和月令旺衰形成判断。", basis: "《六壬神课金口诀古本》的四位、阴阳次第与五用资料。" }, fayong: { label: "阴阳发用法", category: "断法", task: "先依阴阳次第确定发用位置，再结合发用旺衰、空亡及其与其余三位的作用形成判断。", basis: "《六壬神课金口诀古本》的阴阳发用资料。" }, wudong: { label: "五动三动法", category: "断法", task: "以盘面实际成立的五动、三动为事件主线，结合四位关系说明人物、过程与结果。", basis: "《六壬神课金口诀古本》的五动三动资料。" } }, sn = [{ id: "jinkoujue-four-positions-and-five-movements", book: "六壬神课金口诀古本", chapter: "卷之上·消息妙论、入式歌解", summary: "课式由地分、月将、贵神、人元四位组成；入式歌取大象，五动察大意，再按格局、神煞、空亡月破与四位生克考察事体。", application: "适用于按该书四位法排出的金口诀课；以四位及本次所问事项为依据，配合课式中的五动和生克关系。", sourceUrl: "https://simplelits.com/books/classical/classical-08347-%E5%85%AD%E5%A3%AC%E7%A5%9E%E8%AF%BE%E9%87%91%E5%8F%A3%E8%AF%80/3", textType: "summary" }], te = {
  schools: rn,
  classics: sn
}, J = {
  申: "寅",
  子: "寅",
  辰: "寅",
  寅: "申",
  午: "申",
  戌: "申",
  巳: "亥",
  酉: "亥",
  丑: "亥",
  亥: "巳",
  卯: "巳",
  未: "巳"
}, V = {
  寅: "午",
  申: "午",
  卯: "申",
  酉: "申",
  辰: "戌",
  戌: "戌",
  巳: "子",
  亥: "子",
  午: "寅",
  子: "寅",
  未: "辰",
  丑: "辰"
}, z = {
  甲: "寅",
  乙: "卯",
  丙: "巳",
  戊: "巳",
  丁: "午",
  己: "午",
  庚: "申",
  辛: "酉",
  壬: "亥",
  癸: "子"
};
function ie(e, t) {
  return e === t ? "比和" : x(e, t) ? "上生下" : x(t, e) ? "下生上" : E(e, t) ? "上克下" : "下克上";
}
function an(e) {
  var F;
  const { renYuan: t, guiShen: i, jiangShen: r, diFen: n } = e.positions, o = [
    { upper: t, lower: i },
    { upper: i, lower: r },
    { upper: r, lower: n }
  ].map(({ upper: s, lower: I }) => {
    const C = ie(s.element, I.element);
    return {
      upper: s.name,
      lower: I.name,
      upperElement: s.element,
      lowerElement: I.element,
      kind: C,
      label: `${s.name}（${s.element}）↔${I.name}（${I.element}）：${C}`
    };
  }), a = o.filter((s) => s.kind === "上生下" || s.kind === "下生上").length, m = o.filter((s) => s.kind === "上克下" || s.kind === "下克上").length, u = o.filter((s) => s.kind === "比和").length;
  let h;
  o.every((s) => s.kind === "上生下") ? h = "上生下连环递生（外客气势直达内主）" : o.every((s) => s.kind === "下生上") ? h = "下生上连环递生（内主气势递推外客）" : u === 3 ? h = "四位同气比和" : m === 3 ? h = "三段连环克战" : m === 0 ? h = `顺生流通（生${a}段、比和${u}段，无相邻克战）` : a === 0 ? h = `克战偏重（克${m}段${u ? `、比和${u}段` : ""}，无相邻相生）` : h = `生克交错（生${a}段、克${m}段${u ? `、比和${u}段` : ""}）`;
  const g = ie(t.element, n.element), f = g === "上克下" ? `人元（客，${t.element}）克地分（主，${n.element}），客制主（妻动）` : g === "下克上" ? `地分（主，${n.element}）克人元（客，${t.element}），主制客（鬼动）` : g === "上生下" ? `人元（客，${t.element}）生地分（主，${n.element}），客生主（子孙动）` : g === "下生上" ? `地分（主，${n.element}）生人元（客，${t.element}），主生客（父母动）` : `人元（客，${t.element}）与地分（主，${n.element}）比和（兄弟动）`, $ = [i, r], S = $.filter((s) => s.element === t.element || x(s.element, t.element)).map((s) => `${s.name}（${s.element}${s.element === t.element ? "比和" : "生"}）`), T = $.filter((s) => E(s.element, t.element)).map((s) => `${s.name}（${s.element}克）`), c = $.filter((s) => s.element === n.element || x(s.element, n.element)).map((s) => `${s.name}（${s.element}${s.element === n.element ? "比和" : "生"}）`), p = $.filter((s) => E(s.element, n.element)).map((s) => `${s.name}（${s.element}克）`), d = [t, i, r, n], l = (F = d.find((s) => s.name === e.yinYangUse.usePosition)) != null ? F : r, b = d.filter((s) => s.name !== l.name), B = b.filter((s) => s.element === l.element || x(s.element, l.element)).map((s) => `${s.name}（${s.element}${s.element === l.element ? "比和" : "生扶"}）`), y = b.filter((s) => E(s.element, l.element)).map((s) => `${s.name}（${s.element}克制）`), w = l.seasonState === "旺" || l.seasonState === "相", k = l.isVoid ? w ? `用爻${l.name}（${l.branch}）落日旬空，但月令${l.seasonState}（旺相假空，待出空填实）` : `用爻${l.name}（${l.branch}）落日旬空且月令${l.seasonState}（休囚落空，受制偏重）` : `用爻${l.name}不空，月令${l.seasonState}（${w ? "得令旺相" : "失令休囚"}）`, v = b.filter((s) => s.isVoid).map((s) => `${s.name}（${s.branch}）`), R = e.movements.filter((s) => s.from === l.name || s.to === l.name).map((s) => `${s.name}（${s.trigger}）`), A = [
    `上下递生与克战链：${h}；逐段：${o.map((s) => s.label).join("；")}。`,
    `主客体用制衡：${f}；神将偏向——助客：${S.join("、") || "无"}，克客：${T.join("、") || "无"}；助主：${c.join("、") || "无"}，克主：${p.join("、") || "无"}。`,
    `用爻旺衰与空亡受制：${k}${v.length ? `；其余落空位：${v.join("、")}` : "；四位其余不空"}；课内生扶用爻：${B.join("、") || "无"}；克制用爻：${y.join("、") || "无"}${R.length ? `；涉入动爻：${R.join("、")}` : ""}。`
  ];
  return {
    verticalPairs: o,
    chainPattern: h,
    hostGuestRelation: g,
    assistGuest: S,
    restrainGuest: T,
    assistHost: c,
    restrainHost: p,
    usePosition: l.name,
    useStrong: w,
    useIsVoid: l.isVoid,
    useSupporters: B,
    useRestrainers: y,
    otherVoids: v,
    text: A.join(`
`)
  };
}
function cn(e) {
  var T, c, p;
  const { renYuan: t, guiShen: i, jiangShen: r, diFen: n } = e.positions, o = [
    ["贵神", i.branch, "将神", r.branch],
    ["将神", r.branch, "地分", n.branch],
    ["贵神", i.branch, "地分", n.branch]
  ], a = [];
  for (const [d, l, b, B] of o)
    l === B && a.push(`${d}与${b}同支（${l}）`), ge(l, B) && a.push(`${d}${l}与${b}${B}六合（主和合牵连）`), $e(l, B) && a.push(`${d}${l}与${b}${B}六冲（主散动变迁）`), de(l, B) && a.push(`${d}${l}与${b}${B}相刑（主阻滞拧巴）`);
  const m = (T = e.ganzhi.day[0]) != null ? T : "", u = (c = e.ganzhi.day[1]) != null ? c : "", h = (p = e.ganzhi.month[1]) != null ? p : "", g = Y(h), f = g >= 0 ? N[(g + 11) % 12] : "", $ = (d) => {
    if (!d) return "";
    const l = [i, r, n].filter((b) => b.branch === d).map((b) => b.name);
    return l.length ? `［入${l.join("/")}］` : "";
  }, S = [
    z[m] ? `日禄${z[m]}${$(z[m])}` : "",
    J[u] ? `日马${J[u]}${$(J[u])}` : "",
    V[h] ? `月天马${V[h]}${$(V[h])}` : "",
    f ? `天医${f}${$(f)}` : ""
  ].filter(Boolean);
  return [
    `主客体用：人元${t.stem}（${t.element}）为外为客，地分${n.branch}（${n.element}）为内为主，贵神${i.god}（${i.element}）居尊统摄，将神${r.branch}（${r.element}）主财官内事。`,
    e.bihePoem ? `五行比合：${e.bihePoem}（《入式歌》按同气多寡参详气势聚散）。` : "五行比合：四位五行各异，无同气重见。",
    a.length ? `四位支系冲合刑：${a.join("；")}。` : "",
    S.length ? `课内常用神煞：${S.join("、")}。` : ""
  ].filter(Boolean).join(`
`);
}
function un(e) {
  return { ...e, evidenceAnalysis: on(e) };
}
async function M(e, t = {}, i) {
  var a;
  const r = (a = t.method) != null ? a : "time", n = t.timeStandard === "true-solar" ? (await import("./true-solar-B98BZutj.js")).trueSolarTime(e, t.longitude) : void 0, o = Xe({
    method: r,
    customDate: n ? new Date(n.effectiveTimestamp) : e,
    ...n ? { termReferenceDate: e } : {},
    ...r === "branch" ? { branch: t.branch } : {},
    ...r === "number" ? { number: t.number } : {},
    ...r === "random" && i !== void 0 ? { randomOutcome: i } : {},
    ...t.guiRenTable ? { guiRenTable: t.guiRenTable } : {}
  });
  return n && (o.timeContext = { standard: "true-solar", longitude: n.longitude, referenceTimestamp: e.getTime(), longitudeCorrectionMinutes: n.longitudeCorrectionMinutes, equationOfTimeMinutes: n.equationOfTimeMinutes, totalCorrectionMinutes: n.totalCorrectionMinutes }), un(o);
}
function K(e, t, i, r) {
  const n = e.evidenceAnalysis, o = be("jinkoujue", i), a = pe(i == null ? void 0 : i.schools, te.schools), m = i != null && i.includeClassics ? te.classics.map(($) => `《${$.book}》·${$.chapter}：${$.summary}
适用条件：${$.application}`).join(`
`) : "", u = i != null && i.includeClassics ? Te(
    xe({ movements: e.movements.map(($) => $.name) }),
    "典籍片段"
  ) : "", h = ke(
    t,
    e.timestamp,
    [
      { branch: e.positions.guiShen.branch, god: e.positions.guiShen.god },
      { branch: e.positions.jiangShen.branch, god: e.positions.jiangShen.god },
      { branch: e.positions.diFen.branch, god: "地分" }
    ],
    e.xunKong
  ), g = we("jinkoujue", e, t);
  return { text: [
    `【传统依据】
按地分、月将、贵神与五子元遁建立四位，依阴阳次第确定发用，再结合五动三动、月令与旬空辨析。`,
    g.length ? `【局势要点】
${g.join(`
`)}` : "",
    h,
    e.timeContext ? `【时间】
实际起课：${new Date(e.timeContext.referenceTimestamp).toISOString()}；真太阳时钟表：${new Date(e.timestamp + 8 * 36e5).toISOString().slice(0, 19)}（北京时间钟表口径）；经度 ${e.timeContext.longitude}°，经度修正 ${e.timeContext.longitudeCorrectionMinutes.toFixed(3)} 分钟，均时差 ${e.timeContext.equationOfTimeMinutes.toFixed(3)} 分钟。节气、年月及月将依据实际起课时刻，日时依据真太阳时；提示词时间：${r}。` : `【时间】
起课：${new Date(e.timestamp).toISOString()}；历法时区 UTC+08:00；提示词时间：${r}。`,
    `【起课与发用】
${n.calculationFact.promptText}`,
    `【四位】
${n.positions.map(($) => $.promptText.replace(/（按[^）]+）/gu, "").replace(/；不空$/u, "")).join("｜")}`,
    `【四位关系】
生克：${n.relations.map(($) => $.promptText).join("；")}
${cn(e)}`,
    `【四位生克与主客制衡关系】
${an(e).text}`,
    `【五动三动】
${n.movementFacts.map(($) => $.promptText).join("；") || "未触发已列五动或三动。"}`,
    n.focusFacts.length ? `【发用焦点】
${n.focusFacts.filter(($) => $.level === "主证").map(($) => $.promptText).join("；")}` : "",
    n.counterEvidenceFacts.length ? `【反证】
${n.counterEvidenceFacts.map(($) => $.promptText.replace("，力量条件偏弱", "")).join("；")}` : "",
    o ? `【解读选择】
${o.section}` : "",
    ye(je(e, i == null ? void 0 : i.schools)),
    a,
    m ? `【经典依据】
${m}` : "",
    u,
    `【任务】
围绕问题复核四位、阴阳发用和五动三动，结合生克、月令与空亡说明支持、反证及成立条件。${o ? `
${o.task}` : ""}
盘面关系与动名是传统取象，不单凭一项推断必然结果或唯一日期。`,
    `【问题】
${t}`
  ].filter(Boolean).join(`

`) };
}
function mn(e) {
  const { timestamp: t, termReferenceTimestamp: i, timeContext: r, evidenceAnalysis: n, ...o } = e;
  return JSON.stringify(o);
}
async function ce(e, t = {}, i) {
  var h;
  const { start: r, end: n } = ve(e, "金口诀"), a = ((h = t.method) != null ? h : "time") === "random" ? i != null ? i : (await M(new Date(r), t)).calculation.inputBase : void 0;
  if (a !== void 0 && (!Number.isInteger(a) || a < 1 || a > 12)) throw new Error("金口诀随机地分无效。");
  const u = (await Be({ start: r, end: n }, t, {
    label: "金口诀",
    calculate: (g) => M(new Date(g), t, a),
    fingerprint: mn,
    check: (g) => Ee(e.pillars, g.ganzhi, "金口诀")
  })).map(({ startTimestamp: g, endTimestamp: f, endExclusive: $, first: S }) => ({ startTimestamp: g, endTimestamp: f, endExclusive: $, data: S }));
  return { kind: "range", input: { range: e, jinkoujue: t }, source: { startTimestamp: r, endTimestamp: n, endExclusive: !0, timezone: "UTC+08:00" }, status: u.length === 1 ? "stable" : "conditional", branches: u };
}
function ue(e, t, i, r) {
  const n = (u) => `${new Date(u + 288e5).toISOString().slice(0, 19).replace("T", " ")}（北京时间）`, o = e.branches.map((u, h) => `【分支 ${h + 1}】
${n(u.startTimestamp)} 至 ${n(u.endTimestamp)}（起点含、终点不含）；以下课盘时间为该分支起点的代表时刻。
${K(u.data, t, i, r).text}`), a = e.input.jinkoujue.timeStandard === "true-solar" ? `真太阳时（经度 ${e.input.jinkoujue.longitude}°）` : "北京时间";
  return { text: [
    `【时间范围】
${n(e.source.startTimestamp)} 至 ${n(e.source.endTimestamp)}（起点含、终点不含）；按${a}计算日时，按实际起课时刻计算节气与月将。${e.input.jinkoujue.method === "random" ? "所有分支复用同一次选出的地分。" : ""}`,
    ...o,
    `【范围任务】
分别比较各分支的共同点和差异，结论须标明适用时间段；不能把某一分支起点当作确定起课时刻。`
  ].join(`

`) };
}
function oe(e) {
  return { ...e, branches: e.branches.map((t) => {
    const { evidenceAnalysis: i, ...r } = t.data;
    return { ...t, data: r };
  }) };
}
async function jn(e, t, i) {
  var a, m, u, h, g;
  if (!e || typeof e != "object" || !t.range) throw new Error("金口诀范围结果缺少有效区间。");
  const r = e;
  if (r.kind !== "range" || !r.input || !Array.isArray(r.branches) || !r.branches.length) throw new Error("金口诀范围结果缺少原始输入或分支。");
  const n = ((a = t.jinkoujue) == null ? void 0 : a.method) === "random" ? (h = (u = (m = r.branches[0]) == null ? void 0 : m.data) == null ? void 0 : u.calculation) == null ? void 0 : h.inputBase : void 0;
  if (((g = t.jinkoujue) == null ? void 0 : g.method) === "random" && (!Number.isInteger(n) || n < 1 || n > 12)) throw new Error("金口诀范围结果缺少有效的随机地分。");
  const o = await ce(t.range, t.jinkoujue, n);
  if (!se(oe(r), oe(o))) throw new Error("金口诀范围结果与原始输入不一致。");
  return ue(o, t.question, t.prompt, i);
}
async function Sn(e, t) {
  var r;
  if (e.range) {
    const n = await ce(e.range, e.jinkoujue);
    return {
      data: n,
      summary: { title: "金口诀范围起课", tags: [n.status === "stable" ? "课盘稳定" : "条件分支", `${n.branches.length} 段`], lines: n.branches.map((o, a) => `分支 ${a + 1}：${new Date(o.startTimestamp).toISOString()} 至 ${new Date(o.endTimestamp).toISOString()}（终点不含）；地分${o.data.diFenBranch}，月将${o.data.monthLeader}`) },
      prompt: ue(n, e.question, e.prompt, t)
    };
  }
  const i = await M(new Date((r = e.divinationTime) != null ? r : t), e.jinkoujue);
  return {
    data: i,
    summary: { title: "金口诀排盘", tags: [`地分：${i.diFenBranch}`, `月将：${i.monthLeader}`, `发用：${i.yinYangUse.usePosition}`], lines: [i.mainLine] },
    prompt: K(i, e.question, e.prompt, t)
  };
}
async function Tn(e, t, i, r) {
  var $;
  const n = e && typeof e == "object" ? e : void 0, o = n == null ? void 0 : n.timeContext;
  if (!n || !Number.isSafeInteger(n.timestamp) || !Number.isFinite(new Date(n.timestamp).getTime()) || n.timezoneOffsetMinutes !== 480 || !["time", "branch", "number", "random"].includes(n.method) || !n.calculation || !Number.isSafeInteger(n.calculation.inputBase) || n.calculation.inputBase < 1 || (o ? o.standard !== "true-solar" || !Number.isSafeInteger(o.referenceTimestamp) || !Number.isFinite(new Date(o.referenceTimestamp).getTime()) || !Number.isFinite(o.longitude) || o.longitude < -180 || o.longitude > 180 || n.termReferenceTimestamp !== o.referenceTimestamp : n.termReferenceTimestamp !== void 0))
    throw new Error("金口诀结果缺少有效起课资料。");
  if (n.method === "random" && n.calculation.inputBase > 12) throw new Error("金口诀随机地分无效。");
  if (n.guiRenTable !== void 0 && n.guiRenTable !== "jia-wu-geng-chou-wei" && n.guiRenTable !== "jia-yang-wu-geng-niu")
    throw new Error("金口诀结果包含不支持的贵人起例。");
  const a = {
    method: n.method,
    ...n.method === "branch" ? { branch: n.diFenBranch } : {},
    ...n.method === "number" ? { number: n.calculation.inputBase } : {},
    ...n.guiRenTable ? { guiRenTable: n.guiRenTable } : {},
    ...o ? { timeStandard: "true-solar", longitude: o.longitude } : {}
  }, m = await M(new Date(($ = o == null ? void 0 : o.referenceTimestamp) != null ? $ : n.timestamp), a, n.method === "random" ? n.calculation.inputBase : void 0), { evidenceAnalysis: u, ...h } = n, { evidenceAnalysis: g, ...f } = m;
  if (!se(h, f)) throw new Error("金口诀课盘与起课时间或地分不一致。");
  return K(m, t, i, r);
}
export {
  an as analyzeJinkoujueRelations,
  ce as generateJinkouRange,
  Sn as jinkoujue,
  jn as promptForJinkouRange,
  Tn as promptForJinkoujue
};
