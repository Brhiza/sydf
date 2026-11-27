import { m as ve, d as Ee, b as Ae, S as He, c as Ce, k as X, F as We, Q as Ne, R as Re } from "./calendar-B2sdi6Qs.js";
import { s as Ie } from "./json-value-BssMKh1L.js";
import { f as Le } from "./prompt-selection-BmH-jNex.js";
import { f as _e, h as Ke } from "./school-algorithms-DDyF6Sar.js";
import { f as Ye, b as Ze } from "./situation-digest-B3lJx-Uw.js";
import { f as Je } from "./ziwei-DHrjizXe.js";
import { u as Ve } from "./pillars-C8OP5cue.js";
import { d as Qe, a as Xe } from "./unknown-time-uDIn9bNz.js";
import { i as qe, a as et, g as tt, b as nt, c as at } from "./relations-DHpbdPo2.js";
import { g as rt, c as ye, a as st } from "./gods-hJmD3jCT.js";
import { b as it, c as ot, d as ct, e as lt, f as mt, h as ut, i as ft, j as ht, k as gt, l as dt, m as $t } from "./rules-C8wSpAYV.js";
import { l as pt } from "./birth-time-B877_aEw.js";
const ee = [..."子丑寅卯辰巳午未申酉戌亥"];
function yt(t, a) {
  if (!ee.includes(t) || !ee.includes(a)) throw new Error("参与人关系需要有效地支。");
  return [
    ...qe(t, a) ? [{ type: "冲" }] : [],
    ...et(t, a) ? [{ type: "刑", detail: tt(t) }] : [],
    ...nt(t, a) ? [{ type: "害" }] : [],
    ...at(t, a) ? [{ type: "破" }] : []
  ];
}
async function bt(t, a, r) {
  var y;
  const { clock: n, ...i } = t.birth;
  let o, g, f, u;
  if (n.kind === "exact") {
    const s = await Ve({ ...i, clock: n }, t.gender);
    if (o = [{ yearBranch: s.pillars.year.zhi, dayBranch: s.pillars.day.zhi, intervals: [] }], g = { precision: "精确时刻", excludedSeconds: 0, utcTimestamp: s.basis.utcTimestamp }, r != null && r.includeBaziMatch) {
      const l = Qe(s);
      f = {
        dayMaster: s.pillars.day.gan,
        dayMasterElement: ve(s.pillars.day.gan),
        incrementStatus: l.incrementStatus,
        favorable: l.favorableWuxing,
        primaryUnfavorable: l.primaryUnfavorableWuxing ? [l.primaryUnfavorableWuxing] : [],
        unfavorable: l.unfavorableWuxing,
        climateReferenceOrder: (y = l.decisionEvidence.climateReferenceOrder) != null ? y : []
      };
    }
  } else {
    const s = await Xe({ ...i, ...n.kind === "shichen" ? { shichenIndex: n.index } : {} }, t.gender);
    o = [];
    for (const l of s.segments) {
      const p = l.pillars.year.zhi, d = l.pillars.day.zhi;
      let h = o.find((M) => M.yearBranch === p && M.dayBranch === d);
      h || (h = { yearBranch: p, dayBranch: d, intervals: [] }, o.push(h));
      const w = h.intervals.at(-1);
      (w == null ? void 0 : w.endTimestamp) === l.startTimestamp ? w.endTimestamp = l.endTimestamp : h.intervals.push({ startTimestamp: l.startTimestamp, endTimestamp: l.endTimestamp, endExclusive: !0 });
    }
    if (!o.length) throw new Error("参与人出生时段没有可用候选。");
    g = { precision: n.kind === "shichen" ? "时辰范围" : "时辰未知", excludedSeconds: s.source.excludedSeconds }, r != null && r.includeBaziMatch && (u = "出生时刻未精确，暂不结合八字喜用五行，仅核对年支日支关系。");
  }
  const c = ee.map((s) => {
    const l = o.map((d) => ({
      yearBranch: d.yearBranch,
      dayBranch: d.dayBranch,
      intervals: d.intervals,
      conflicts: ["year", "day"].flatMap((h) => {
        const w = h === "year" ? d.yearBranch : d.dayBranch;
        return yt(s, w).map((M) => ({ scope: h, targetBranch: w, ...M }));
      })
    })), p = new Set(l.map((d) => JSON.stringify(d.conflicts)));
    return { candidateBranch: s, stability: p.size === 1 ? "稳定" : "有条件", outcomes: l };
  });
  return {
    id: a + 1,
    name: t.name,
    basis: g,
    variants: o,
    relationsByBranch: c,
    ...f ? { baziUsefulGod: f } : {},
    ...u ? { baziUsefulGodNote: u } : {},
    limitation: r != null && r.includeBaziMatch ? "除核对候选日支或时支与参与人年支、日支的刑冲破害外，对精确出生者结合八字喜用与避忌五行比对干支五行；出生时段不确定时须分别核对各候选，不代表概率。" : "只比较候选日支或时支与参与人年支、日支的刑冲破害；不计算喜忌与完整择日合参。出生时段不确定时须分别核对各候选，不代表概率。"
  };
}
function be(t, a, r, n) {
  var o;
  const i = [];
  t.caution.length && i.push({ source: "事项忌项", text: `原始忌项命中：${t.caution.join("、")}`, strength: "明确限制" }), t.restriction && i.push({ source: "通用限制", text: t.restriction, strength: "明确限制" });
  for (const g of (o = n.special) != null ? o : []) i.push({ source: "四离四绝", text: g, strength: "明确限制" });
  n.boundary && i.push({ source: "交节", text: n.boundary, strength: "条件提示" }), n.scope === "day" && !t.support.length && i.push({ source: "事项未明确列宜", text: "原始宜项未命中当前事项，结合具体活动场景酌情取用", strength: "条件提示" }), n.noUsableHours && i.push({ source: "时段限制", text: "所选时间范围内未筛出没有明确限制的时辰", strength: "条件提示" });
  for (const g of r) {
    const f = g.relationsByBranch.find((l) => l.candidateBranch === a);
    if (!f) throw new Error("参与人关系缺少候选地支。");
    const u = f.outcomes.map((l) => new Set(l.conflicts.map((p) => `${p.scope === "year" ? "年支" : "日支"}${p.targetBranch}${p.type}${"detail" in p ? `（${p.detail}）` : ""}`))), c = [...new Set(u.flatMap((l) => [...l]))], y = c.filter((l) => u.every((p) => p.has(l))), s = c.filter((l) => !y.includes(l));
    y.length && i.push({ source: "参与人关系", text: `${g.name}：候选${n.scope === "day" ? "日" : "时"}支${a}与${y.join("、")}`, strength: "明确限制" }), s.length && i.push({ source: "参与人关系", text: `${g.name}：出生时段未定时，候选${n.scope === "day" ? "日" : "时"}支${a}可能与${s.join("、")}（仅部分出生候选触发）`, strength: "条件提示" });
  }
  return {
    status: i.some((g) => g.strength === "明确限制") ? "有明确限制" : i.length ? "需要核对" : "未见已列限制",
    reasons: i,
    limitation: "仅按已列规则初筛，不等于完整择日、现实适宜或成功率。"
  };
}
const wt = /* @__PURE__ */ new Set(["天德", "月德", "天德合", "月德合", "天赦", "天愿", "岁德", "岁德合", "三合", "六合", "母仓", "五富", "天喜", "益后", "续世"]), St = /* @__PURE__ */ new Set(["岁破", "月破", "大耗", "四离", "四绝", "受死", "往亡", "十恶大败", "杨公忌", "三娘煞", "五墓", "天吏", "致死"]), q = /* @__PURE__ */ new Set(["青龙", "明堂", "金匮", "天德", "玉堂", "司命"]), Dt = /* @__PURE__ */ new Set(["成", "开", "定", "满"]), we = /* @__PURE__ */ new Set(["破", "闭"]);
function Se(t, a) {
  const r = a.filter((u) => u.baziUsefulGod);
  if (!r.length || t.length < 2) return;
  const n = ve(t[0]), i = Ee(t[1]);
  let o = 0;
  const g = r.map((u) => {
    const c = u.baziUsefulGod, y = [], s = [];
    return c.favorable.includes(n) ? (y.push(`干${t[0]}(${n})喜用`), o += 4) : (c.primaryUnfavorable.includes(n) || c.unfavorable.includes(n)) && (s.push(`干${t[0]}(${n})忌神`), o -= c.primaryUnfavorable.includes(n) ? 5 : 3), c.favorable.includes(i) ? (y.push(`支${t[1]}(${i})喜用`), o += 5) : (c.primaryUnfavorable.includes(i) || c.unfavorable.includes(i)) && (s.push(`支${t[1]}(${i})忌神`), o -= c.primaryUnfavorable.includes(i) ? 6 : 3), { name: u.name, favorableHits: y, unfavorableHits: s };
  }), f = g.map((u) => {
    const c = [...u.favorableHits, ...u.unfavorableHits];
    return c.length ? `${u.name}:${c.join("、")}` : "";
  }).filter(Boolean);
  return {
    stemElement: n,
    branchElement: i,
    scoreDelta: o,
    participants: g,
    summary: f.join("；") || "干支五行未触及喜忌"
  };
}
function Tt(t) {
  const r = [...t.map((n) => {
    const i = n.gods.filter((s) => wt.has(s.name)).map((s) => s.name), o = n.gods.filter((s) => St.has(s.name)).map((s) => s.name), g = q.has(n.twelveStar), f = n.traditionalFacts.twentyEightStar.luck, u = n.hours.filter((s) => s.screening.status !== "有明确限制" && s.preference.withinWorkHours).sort((s, l) => {
      const p = (d) => {
        var h, w;
        return (d.screening.status === "未见已列限制" ? 10 : 0) + (d.match.support.length ? 6 : 0) + (q.has(d.twelveStar) ? 4 : 0) + (d.preference.preferredTime ? 3 : 0) + ((w = (h = d.baziMatch) == null ? void 0 : h.scoreDelta) != null ? w : 0);
      };
      return p(l) - p(s);
    }).slice(0, 4).map((s) => ({
      name: s.name,
      range: s.range,
      ganzhi: s.ganzhi,
      twelveStar: s.twelveStar,
      huangdao: q.has(s.twelveStar),
      status: s.screening.status,
      ...s.baziMatch ? { baziMatchSummary: s.baziMatch.summary } : {}
    }));
    let c = 0;
    n.screening.status === "未见已列限制" ? c += 40 : n.screening.status === "需要核对" ? c += 15 : c -= 40, n.match.support.length && (c += 20), n.match.caution.length && (c -= 25), o.length && (c -= 20 * o.length), i.length && (c += 6 * Math.min(3, i.length)), g && (c += 8), Dt.has(n.dayOfficer) && (c += 6), we.has(n.dayOfficer) && (c -= 15), f === "吉" && (c += 4), n.preference.matchesWeekend && (c += 5), n.baziMatch && (c += n.baziMatch.scoreDelta);
    const y = n.screening.status === "未见已列限制" && o.length === 0 && !we.has(n.dayOfficer) ? "优选" : n.screening.status !== "有明确限制" && o.length === 0 ? "次选" : "慎用";
    return {
      date: n.date,
      weekday: n.weekday,
      lunarDate: n.lunarDate,
      tier: y,
      rankScore: c,
      huangdao: g,
      dayOfficer: n.dayOfficer,
      keyAuspiciousGods: i,
      majorTabooGods: o,
      ...n.baziMatch ? { baziMatchSummary: n.baziMatch.summary } : {},
      bestHours: u
    };
  })].sort((n, i) => i.rankScore - n.rankScore || n.date.localeCompare(i.date));
  return {
    preferredDays: r.filter((n) => n.tier === "优选"),
    secondaryDays: r.filter((n) => n.tier === "次选"),
    cautionDays: r.filter((n) => n.tier === "慎用"),
    ranked: r,
    rule: "综合原始宜忌、参与人年日支冲克、四离四绝、岁破/月破/受死/十恶大败等大忌、天德/月德/天赦等吉神、建除十二神、黄黑道及二十八宿分级；优选须无明确限制且无大忌神煞。"
  };
}
const vt = {
  xiejibianfang: { label: "协纪辨方书", task: "依建除十二神、月令四时及正统宜忌条例核对吉凶宜忌，优先辨别四离四绝与岁破月破。", basis: "《钦定协纪辨方书》建除、神煞与正统择日例" },
  tongshu: { label: "民间通书", task: "结合通书常见宜忌条目、二十八宿、九星及民间避忌，对照实际事项与时辰可用性。", basis: "民间通书宜忌、二十八宿与彭祖百忌" }
}, kt = {
  move: { label: "搬家入宅", keywords: ["入宅", "移徙"] },
  marriage: { label: "订婚结婚", keywords: ["嫁娶", "纳采", "订盟"] },
  opening: { label: "开业启动", keywords: ["开市"] },
  contract: { label: "签约合作", keywords: ["交易", "立券"] },
  travel: { label: "出行赴任", keywords: ["出行", "赴任"] },
  medical: { label: "就医手术", keywords: ["求医", "治病"] },
  study: { label: "考试学习", keywords: ["入学"] },
  burial: { label: "安葬修坟", keywords: ["安葬", "修坟", "启钻", "立碑", "入殓", "移柩", "成服", "除服"] },
  renovation: { label: "修造动土", keywords: ["修造", "动土", "竖柱", "上梁", "盖屋", "起基"] },
  custom: { label: "自定义事项", keywords: [] }
}, De = ["00:00-01:00", "01:00-03:00", "03:00-05:00", "05:00-07:00", "07:00-09:00", "09:00-11:00", "11:00-13:00", "13:00-15:00", "15:00-17:00", "17:00-19:00", "19:00-21:00", "21:00-23:00", "23:00-24:00"], xt = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
function Te(t, a, r) {
  const n = t.filter((f) => r.some((u) => f.includes(u))), i = a.filter((f) => r.some((u) => f.includes(u))), o = [...t, ...a], g = o.includes("诸事不宜") ? "诸事不宜" : o.some((f) => /[余馀]事勿取/.test(f)) && n.length === 0 ? "余事勿取，事项未列明宜项" : null;
  return { support: n, caution: i, restriction: g };
}
async function ke(t) {
  var D, T, S, F, v, z;
  const a = { topic: t.topic, ...t.customKeyword !== void 0 ? { customKeyword: t.customKeyword } : {}, startDate: t.startDate, endDate: t.endDate, ...t.page ? { page: t.page } : {}, ...t.participants ? { participants: t.participants } : {}, ...t.includeBaziMatch !== void 0 ? { includeBaziMatch: t.includeBaziMatch } : {}, ...t.includeMoonPhase !== void 0 ? { includeMoonPhase: t.includeMoonPhase } : {}, ...t.weekendPreference ? { weekendPreference: t.weekendPreference } : {}, ...t.timePreferences ? { timePreferences: t.timePreferences } : {}, ...t.prompt ? { prompt: t.prompt } : {} }, r = Date.parse(`${a.startDate}T00:00:00Z`), n = Date.parse(`${a.endDate}T00:00:00Z`), i = Number(a.startDate.slice(0, 4)), o = Number(a.endDate.slice(0, 4));
  if (!Number.isFinite(r) || !Number.isFinite(n) || i < 1900 || o > 2100) throw new Error("日期须在 1900 至 2100 年之间。");
  const g = (n - r) / 864e5;
  if (g < 0 || g > 179) throw new Error("结束日期不得早于开始日期，一次最多比较 180 天。");
  const f = g + 1, u = (T = (D = a.page) == null ? void 0 : D.offset) != null ? T : 0, c = a.page ? (S = a.page.limit) != null ? S : 7 : f;
  if (u >= f) throw new Error("黄历分页偏移超出原始日期范围。");
  const y = Math.min(c, f - u), s = a.page ? { offset: u, limit: c, total: f, nextOffset: u + y < f ? u + y : null } : void 0, l = await Promise.all(((F = a.participants) != null ? F : []).map((x, O) => bt(x, O, { includeBaziMatch: a.includeBaziMatch }))), p = kt[a.topic], d = a.topic === "custom" ? [a.customKeyword] : [...p.keywords], h = (v = a.timePreferences) != null ? v : [], w = (z = a.weekendPreference) != null ? z : "any", M = /* @__PURE__ */ new Map();
  for (let x = i; x <= o; x++) for (const O of [3, 9, 15, 21]) {
    const $ = Ae.fromIndex(x, O), P = $.getJulianDay().getSolarTime(), U = new Date(Date.UTC(P.getYear(), P.getMonth() - 1, P.getDay() - 1));
    M.set(U.toISOString().slice(0, 10), $.getName());
  }
  const C = a.includeMoonPhase ? (await import("./moon-phase-evidence-Cjt6Pmyw.js")).calculateCivilMoonPhaseEvidence : void 0, E = Array.from({ length: y }, (x, O) => {
    var fe;
    const $ = new Date(r + (u + O) * 864e5), P = $.getUTCFullYear(), U = $.getUTCMonth() + 1, A = $.getUTCDate(), W = He.fromYmd(P, U, A), L = W.getLunarDay(), Be = Ce.fromYmdHms(P, U, A, 12, 0, 0), H = X(P, U, A, 12, 0, 0), Y = W.getTerm(), _ = Y.getJulianDay().getSolarTime();
    let N = null;
    if (["立春", "惊蛰", "清明", "立夏", "芒种", "小暑", "立秋", "白露", "寒露", "立冬", "大雪", "小寒"].includes(Y.getName()) && _.getSolarDay().toString() === W.toString()) {
      const b = X(P, U, A, 0, 0, 0), j = X(P, U, A, 23, 59, 59);
      b.month !== j.month && (N = { name: Y.getName(), time: [_.getHour(), _.getMinute(), _.getSecond()].map((I) => String(I).padStart(2, "0")).join(":"), before: { year: b.year, month: b.month }, after: { year: j.year, month: j.month } });
    }
    const Z = H.month[1], B = H.day, je = B[0], R = B[1], { recommends: te, avoids: ne } = it(Z, B), K = rt(W, Be).map((b) => ({
      ...b,
      source: ye(b.name)
    }));
    for (const b of st(L.getMonth(), L.getDay(), B))
      K.some((j) => j.name === b.name) || K.push({ name: b.name, luck: "凶", source: ye(b.name) });
    const ae = L.getHours();
    if (ae.length !== De.length) throw new Error("历法时辰资料数量异常。");
    const re = ae.map((b, j) => {
      const I = b.getSixtyCycle().getName(), G = [..."子丑寅卯辰巳午未申酉戌亥子"][j];
      if (!I.endsWith(G)) throw new Error("历法时辰地支与时段不一致。");
      const he = j === 12 ? We(B, 1) : B, { recommends: ge, avoids: de } = ot(he, G), $e = Te(ge, de, d), Ge = !h.includes("work-hours") || "巳午未申".includes(G), Oe = !(h.includes("morning") || h.includes("afternoon")) || h.includes("morning") && "辰巳午".includes(G) || h.includes("afternoon") && "未申酉".includes(G), pe = a.includeBaziMatch ? Se(I, l) : void 0;
      return {
        name: j === 0 ? "早子时" : j === 12 ? "晚子时" : `${G}时`,
        range: De[j],
        ganzhi: I,
        twelveStar: ct(he[1], G),
        recommends: ge,
        avoids: de,
        match: $e,
        screening: be($e, G, l, { scope: "hour" }),
        ...pe ? { baziMatch: pe } : {},
        preference: { withinWorkHours: Ge, preferredTime: Oe }
      };
    }), J = $.toISOString().slice(0, 10), V = (fe = M.get(J)) != null ? fe : null, k = C == null ? void 0 : C(Date.parse(`${J}T04:00:00Z`)), se = k ? {
      utcDateTime: k.utcDateTime,
      eightPhaseName: k.eightPhaseName,
      waxing: k.waxing,
      phaseAngleDegrees: k.phaseAngleDegrees,
      illuminationFraction: k.illuminationFraction,
      previous: { name: k.previousPrincipalPhase.name, utcDateTime: k.previousPrincipalPhase.utcDateTime },
      ...k.currentPrincipalPhase ? { current: { name: k.currentPrincipalPhase.name, utcDateTime: k.currentPrincipalPhase.utcDateTime } } : {},
      next: { name: k.nextPrincipalPhase.name, utcDateTime: k.nextPrincipalPhase.utcDateTime }
    } : void 0, ie = Te(te, ne, d), Me = K.some((b) => b.name === "四离"), ze = a.topic === "custom" ? [] : [...V ? [`四绝（${V}前一日）：当前预设事项列为传统限制`] : [], ...Me ? ["四离：当前预设事项列为传统限制"] : []], Pe = !re.filter((b) => b.preference.withinWorkHours).some((b) => b.screening.status !== "有明确限制"), Fe = be(ie, R, l, { scope: "day", special: ze, noUsableHours: Pe, ...N ? { boundary: `${N.name} ${N.time}交节，需核对具体时刻` } : {} }), Q = $.getUTCDay() === 0 || $.getUTCDay() === 6, oe = lt($.getUTCDay(), R), ce = mt(W), le = ut(R), Ue = ft(H.year[1], B), me = pt({ year: P, month: U, day: A }), ue = a.includeBaziMatch ? Se(B, l) : void 0;
    return {
      date: J,
      weekday: xt[$.getUTCDay()],
      lunarDate: L.toString(),
      ...me ? { lunarDateWarning: me } : {},
      jieBoundary: N,
      fourTermination: V,
      ...se ? { moonPhase: se } : {},
      ganzhi: { year: H.year, month: H.month, day: H.day },
      dayOfficer: $t(Z, R),
      twelveStar: dt(Z, R),
      twentyEightStar: oe.name,
      nineStar: ce.name,
      traditionalFacts: {
        nayin: Re(B),
        kongWang: Ne(B),
        fetusGod: gt(B),
        dailyDirections: ht(je),
        twentyEightStar: oe,
        nineStar: ce,
        ...Ue
      },
      clash: `冲${le.oppositeBranch}，煞${le.ominous}`,
      recommends: te,
      avoids: ne,
      match: ie,
      gods: K,
      screening: Fe,
      ...ue ? { baziMatch: ue } : {},
      preference: { isWeekend: Q, matchesWeekend: w === "any" || (w === "prefer" ? Q : !Q) },
      hours: re
    };
  }), e = Tt(E), m = [...new Set(E.map((x) => x.lunarDateWarning).filter((x) => !!x))];
  return { input: a, ...s ? { page: s } : {}, topicLabel: p.label, keywords: d, preferences: { weekendPreference: w, timePreferences: h }, days: E, participants: l, recommendations: e, limitations: ["日期按北京时间正午历法取日；时辰按北京时间，早晚子时分别列出。交节日的正午日历事实不适用于全部时刻，须按交节前后核对。", "初筛与综合分级结合原始宜忌、四离四绝、岁破月破等核心神煞、建除黄黑道及参与人年支日支关系；逐时状态须与当日状态一并核对。", ...C ? ["月相仅为北京时间正午的天文背景，不参与初筛；几何照明不代表实际可见性，四正事件求根分辨率不等于观测精度。"] : [], ...m, "事项关键词及地支关系不代表现实结果；就医应以医嘱和病情为先。"] };
}
function xe(t, a, r) {
  var E;
  const n = (e) => `宜项命中${e.support.join("、") || "无"}；忌项命中${e.caution.join("、") || "无"}${e.restriction ? `；${e.restriction}` : ""}`, i = r == null ? void 0 : r.dates;
  if (i != null && i.some((e) => !t.days.some((m) => m.date === e))) throw new Error(t.page ? "提示词日期须在当前结果页内。" : "提示词日期须在原始结果范围内。");
  const o = i ? t.days.filter((e) => i.includes(e.date)) : t.days, g = (e) => e ? `
北京时间正午月相背景：${e.eightPhaseName}（${e.waxing ? "盈" : "亏"}），月相角${e.phaseAngleDegrees.toFixed(2)}°，几何照明${(e.illuminationFraction * 100).toFixed(1)}%；前一四正${e.previous.name} UTC ${e.previous.utcDateTime}，${e.current ? `当前四正${e.current.name} UTC ${e.current.utcDateTime}，` : ""}下一四正${e.next.name} UTC ${e.next.utcDateTime}。` : "", f = (E = r == null ? void 0 : r.detailMode) != null ? E : o.length > 7 ? "compact" : "full", u = (e) => {
    var D;
    const m = [
      e.support.length ? `宜:${e.support.join("、")}` : "",
      e.caution.length ? `忌:${e.caution.join("、")}` : "",
      (D = e.restriction) != null ? D : ""
    ].filter(Boolean);
    return m.length ? m.join("，") : "宜忌无命中";
  }, c = (e) => f === "full" ? e.map((m) => {
    const D = m.name === "早子时" || m.name === "晚子时" ? m.range : "", T = m.screening.status === "未见已列限制" ? "无限制" : `${m.screening.status}${m.screening.reasons.length ? `(${m.screening.reasons.map((S) => S.text).join("、")})` : ""}`;
    return `${m.name}${D} ${m.ganzhi}［${u(m.match)}｜${T}${m.preference.withinWorkHours ? "" : "｜工作时间外"}${m.preference.preferredTime ? "" : "｜非优先"}］`;
  }).join("；") : ["未见已列限制", "需要核对", "有明确限制"].flatMap((m) => {
    const D = e.filter((T) => T.screening.status === m).map((T) => `${T.name}${T.preference.withinWorkHours ? "" : "〔工作时间外〕"}${T.preference.preferredTime ? "" : "〔非优先〕"}`);
    return D.length ? [`${m}：${D.join("、")}`] : [];
  }).join("；"), y = o.map((e, m) => {
    const D = e.screening.reasons.length ? `（${e.screening.reasons.map(($) => $.text).join("；")}）` : "", T = e.baziMatch ? `八字喜忌：${e.baziMatch.summary}。` : "", S = `${e.date} ${e.weekday} ${e.lunarDate} ${e.ganzhi.day}日（${e.traditionalFacts.nayin}，旬空${e.traditionalFacts.kongWang.join("")}） ${e.dayOfficer}日 ${e.twelveStar} ${e.clash}：${n(e.match)}。初筛${e.screening.status}${D}；${T}${t.preferences.weekendPreference === "any" ? "周末不限" : `${e.preference.matchesWeekend ? "符合" : "不符合"}周末偏好`}。${e.fourTermination ? `四绝：${e.fourTermination}前一日，${t.input.topic === "custom" ? "自定义事项须逐项核对" : "当前预设事项列为传统限制"}。` : ""}${e.jieBoundary ? `${e.jieBoundary.name}于北京时间${e.jieBoundary.time}交节；前为${e.jieBoundary.before.year}年${e.jieBoundary.before.month}月，后为${e.jieBoundary.after.year}年${e.jieBoundary.after.month}月，正午事实需按具体时刻核对。` : ""}`, F = m === 0 || e.ganzhi.year !== o[m - 1].ganzhi.year, v = e.traditionalFacts.dailyDirections, z = `吉神方：喜神${v.joy}、财神${v.wealth}、福神${v.mascot}、阳贵${v.yangGui}、阴贵${v.yinGui}；胎神：${e.traditionalFacts.fetusGod}`, x = F ? `。年方位（${e.ganzhi.year}年）：${e.traditionalFacts.annualDirections.map(($) => `${$.name}${$.branch}${$.direction}`).join("、")}` : "", O = f === "full" ? `
值日神煞：${e.gods.map(($) => `${$.name}（${$.luck}${$.source === "tongshu-folk" ? "·通书" : ""}）`).join("、") || "未列"}。生肖：${e.traditionalFacts.zodiac}年；二十八宿：${e.traditionalFacts.twentyEightStar.name}${e.traditionalFacts.twentyEightStar.element}${e.traditionalFacts.twentyEightStar.animal}、${e.traditionalFacts.twentyEightStar.direction}方（${e.traditionalFacts.twentyEightStar.luck}）；九星：${e.traditionalFacts.nineStar.fullName}（${e.traditionalFacts.nineStar.color}${e.traditionalFacts.nineStar.wuxing}、${e.traditionalFacts.nineStar.dipper}、${e.traditionalFacts.nineStar.direction}）。${z}。彭祖传统避忌：${e.traditionalFacts.pengzu.stem}，${e.traditionalFacts.pengzu.branch}${x}。` : "";
    return `${S}${O}${g(e.moonPhase)}
时辰${f === "compact" ? "初筛" : ""}：${c(e.hours)}`;
  }), s = t.participants.map((e) => {
    const m = e.variants.map((S, F) => `候选${F + 1}：年支${S.yearBranch}、日支${S.dayBranch}${S.intervals.length ? `；${S.intervals.map((v) => `${new Date(v.startTimestamp).toISOString()}至${new Date(v.endTimestamp).toISOString()}（不含终点）`).join("、")}` : ""}`).join("；"), D = e.relationsByBranch.map((S) => `${S.candidateBranch}支（${S.stability}）：${S.outcomes.map((F, v) => `候选${v + 1}${F.conflicts.map((z) => `${z.scope === "year" ? "年" : "日"}支${z.targetBranch}${z.type}${"detail" in z ? `（${z.detail}）` : ""}`).join("、") || "未见直接刑冲破害"}`).join(" / ")}`).join("；"), T = e.baziUsefulGod ? `
八字喜忌（日主${e.baziUsefulGod.dayMaster}${e.baziUsefulGod.dayMasterElement}）：喜用${e.baziUsefulGod.favorable.join("、") || "无"}；避忌${e.baziUsefulGod.unfavorable.join("、") || "无"}。` : e.baziUsefulGodNote ? `
八字喜忌：${e.baziUsefulGodNote}` : "";
    return `${e.name}（${e.basis.precision}${e.basis.excludedSeconds ? `；排除${e.basis.excludedSeconds}秒` : ""}）：${m}。${T}
${D}。${e.limitation}`;
  }), l = t.page ? `本页为第${t.page.offset + 1}至${t.page.offset + t.days.length}天，共${t.page.total}天；${t.page.nextOffset === null ? "已到最后一页" : `下一页 page.offset=${t.page.nextOffset}，page.limit=${t.page.limit}`}。` : "", p = Le(r == null ? void 0 : r.schools, vt), d = r != null && r.includeClassics ? Ye(Je(o.map((e) => e.dayOfficer))) : "", h = t.recommendations, w = [
    "【综合择日分级与吉时推荐】",
    `优选日期（${h.preferredDays.length}天）：${h.preferredDays.slice(0, 5).map((e) => `${e.date}（${e.weekday}，${e.dayOfficer}日，${e.huangdao ? "黄道" : "黑道"}${e.keyAuspiciousGods.length ? `，吉神${e.keyAuspiciousGods.join("、")}` : ""}；推荐时辰：${e.bestHours.map((m) => `${m.name}${m.huangdao ? "〔黄道〕" : ""}`).join("、") || "无"}）`).join("；") || "无"}`,
    `次选日期（${h.secondaryDays.length}天）：${h.secondaryDays.slice(0, 5).map((e) => `${e.date}（${e.weekday}，${e.dayOfficer}日；可用时辰：${e.bestHours.map((m) => m.name).join("、") || "无"}）`).join("；") || "无"}`,
    `慎用日期（${h.cautionDays.length}天）：${h.cautionDays.slice(0, 5).map((e) => `${e.date}${e.majorTabooGods.length ? `（犯${e.majorTabooGods.join("、")}）` : ""}`).join("、") || "无"}`,
    h.rule
  ].join(`
`), M = Ze("almanac", t, a);
  return { text: [
    `【黄历择日基础资料】
事项：${t.topicLabel}${t.input.customKeyword ? `（${t.input.customKeyword}）` : ""}；匹配关键词：${t.keywords.join("、")}。计算范围：${t.input.startDate}至${t.input.endDate}；${l}提示词列出${o.length}天${i ? `，其余${t.days.length - o.length}天未列入` : t.page ? "（本页全部日期）" : "（全部日期）"}。周末偏好：${{ any: "不限", prefer: "优先周末", avoid: "避开周末" }[t.preferences.weekendPreference]}；时段偏好：${t.preferences.timePreferences.map((e) => ({ "work-hours": "工作时间", morning: "上午优先", afternoon: "下午优先" })[e]).join("、") || "不限"}。`,
    M.length ? `【局势要点】
${M.join(`
`)}` : "",
    w,
    ...f === "compact" ? [`【简版说明】
保留所选全部日期和每个时辰的初筛状态及偏好标记；未展开时辰宜忌、限制原因和传统历注，不能据此断定时辰适宜。须与当日初筛一并核对，不得推测未列原因。北京时间时段：${o[0].hours.map((e) => `${e.name}${e.range}`).join("、")}。可用 prompt.dates 选择日期，或以 prompt.detailMode=full 展开完整提示词；完整资料见结构化结果。`] : [],
    `【逐日及时辰】
${y.join(`
`)}`,
    `【参与人地支关系】
${s.join(`
`) || "未提供参与人，不作个人化关系判断。"}
将各候选日支或时支与上表同名地支对应，保留不同时段的条件。`,
    _e(Ke(t, r == null ? void 0 : r.schools)),
    p,
    d,
    `【限制与任务】
${t.limitations.join(`
`)}
${t.page ? "只比较本页所列日期，其他日期需继续获取；" : ""}请逐日说明支持、限制与尚缺资料，不能将关键词未命中称为适宜，也不能忽视宜忌同时命中。`,
    `【问题】
${a}`
  ].filter(Boolean).join(`

`) };
}
async function Rt(t) {
  const a = await ke(t), r = [...new Set(a.days.map((n) => n.lunarDateWarning).filter((n) => !!n))];
  return { data: a, summary: { title: "黄历择日", lines: [`事项：${a.topicLabel}`, a.page ? `本页：${a.days.length} / ${a.page.total} 天；${a.page.nextOffset === null ? "最后一页" : `下一页偏移 ${a.page.nextOffset}`}` : `日期：${a.days.length} 天`, `参与人：${a.participants.length} 位`, ...r] }, prompt: xe(a, t.question, t.prompt) };
}
async function It(t, a, r, n) {
  const i = await ke(a);
  if (!Ie(t, i)) throw new Error("黄历结果与原始资料不一致。");
  return xe(i, r, n != null ? n : a.prompt);
}
export {
  Rt as almanac,
  It as promptForSavedAlmanac
};
