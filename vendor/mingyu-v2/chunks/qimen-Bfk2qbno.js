import { s as N } from "./json-value-BssMKh1L.js";
import { g as $, a as v, r as D, b as R, c as G } from "./qimen-reference-l7At11b_.js";
import { c as O, e as y } from "./civil-time-2-bieQ7Z.js";
import { f as Z, h as q, i as k, j as W, b as B } from "./situation-digest-B3lJx-Uw.js";
import { r as U, f as J } from "./prompt-selection-BmH-jNex.js";
import { f as L, g as Y } from "./school-algorithms-DDyF6Sar.js";
import { p as H, a as K, b as V } from "./divination-range-D0FMS2YL.js";
import "./ziwei-DHrjizXe.js";
async function T(e, n, i = !0) {
  if ((n == null ? void 0 : n.timeStandard) === "civil") {
    const l = n.timeZoneId ? O(n.timeZoneId)(e.getTime()) : n.timezone;
    if (l === void 0 || !Number.isFinite(l) || l < -12 || l > 14 || Math.abs(l * 60 - Math.round(l * 60)) >= 1e-8) throw new Error("地方时区须为 UTC-12 至 UTC+14 的整分钟偏移。");
    const u = $(e, n.method, n.scope, n.juMethod, void 0, Math.round(l * 60), n.timeZoneId, { evidence: i, centerPalace: n.centerPalace, feipanMode: n.feipanMode });
    return u.civilTime = n.timeZoneId ? { timeZoneId: n.timeZoneId } : { timezone: n.timezone }, u;
  }
  if ((n == null ? void 0 : n.timeStandard) !== "true-solar") return $(e, n == null ? void 0 : n.method, n == null ? void 0 : n.scope, n == null ? void 0 : n.juMethod, void 0, 480, void 0, { evidence: i, centerPalace: n == null ? void 0 : n.centerPalace, feipanMode: n == null ? void 0 : n.feipanMode });
  if (n.longitude === void 0) throw new Error("真太阳时必须提供经度。");
  const { trueSolarTime: r } = await import("./true-solar-B98BZutj.js"), c = r(e, n.longitude), a = $(new Date(c.effectiveTimestamp), n.method, n.scope, n.juMethod, e, 480, void 0, { evidence: i, centerPalace: n == null ? void 0 : n.centerPalace, feipanMode: n == null ? void 0 : n.feipanMode });
  return a.timeContext = {
    standard: "true-solar",
    longitude: c.longitude,
    referenceTimestamp: e.getTime(),
    longitudeCorrectionMinutes: c.longitudeCorrectionMinutes,
    equationOfTimeMinutes: c.equationOfTimeMinutes,
    totalCorrectionMinutes: c.totalCorrectionMinutes
  }, a;
}
function X(e) {
  var o;
  const { timestamp: n, termReferenceTimestamp: i, timeContext: r, evidenceAnalysis: c, seasonality: a, ...l } = e;
  if (!a) return JSON.stringify(l);
  if (e.scope === "month" || e.scope === "year") return JSON.stringify({ ...l, lunarDateWarning: (o = a.lunarDateWarning) != null ? o : null });
  const { moonPhaseEvidence: u, lunarPhaseConsistency: s, ...f } = a;
  return JSON.stringify({ ...l, seasonality: f });
}
async function A(e, n = {}) {
  var u;
  const { start: i, end: r } = H(e, "奇门"), a = (await K({ start: i, end: r }, n, {
    label: "奇门",
    termOffsetsDays: [0, 5, 10],
    calculate: (s) => T(new Date(s), n, !1),
    fingerprint: X,
    check: (s) => {
      if (V(e.pillars, s.ganzhi, "奇门"), !s.seasonality) throw new Error("奇门范围缺少月相证据。");
    }
  })).map(({ startTimestamp: s, endTimestamp: f, endExclusive: o, first: t, last: p }) => (t.evidenceAnalysis = v(t), {
    startTimestamp: s,
    endTimestamp: f,
    endExclusive: o,
    data: t,
    moonPhaseEvidence: { start: t.seasonality.moonPhaseEvidence, end: p.seasonality.moonPhaseEvidence }
  })), l = n.timeStandard === "civil" ? (u = n.timeZoneId) != null ? u : `UTC${y(n.timezone)}` : "UTC+08:00";
  return { kind: "range", input: { range: e, qimen: n }, source: { startTimestamp: i, endTimestamp: r, endExclusive: !0, timezone: l }, status: a.length === 1 ? "stable" : "conditional", branches: a };
}
const ee = { hour: "hourly", day: "daily", month: "monthly", year: "yearly" };
function ne(e) {
  var i;
  const n = e.seasonality;
  return !n || !["hour", "day"].includes((i = e.scope) != null ? i : "") ? "" : `实际节气${n.currentJieQi}；定局${e.timeInfo.juTerm || e.timeInfo.solarTerm}${e.timeInfo.epoch}；季节五行${n.seasonalElement}；日干${n.dayStem}属${n.dayElement}，${n.seasonRelationDescription}；月相${n.lunarPhase}（${n.lunarPhaseDetail}）；建除${n.dayOfficer}（${n.dayOfficerFortuneLabel}）；四柱互动${n.ganzhiInteractions.map((r) => r.description).join("、") || "未检出明确合冲刑害"}`;
}
async function ie(e) {
  var s, f, o, t;
  if (!e || !Number.isSafeInteger(e.timestamp) || !["hour", "day", "month", "year"].includes((s = e.scope) != null ? s : "") || !["zhuanpan", "feipan"].includes((f = e.method) != null ? f : "") || !Number.isInteger(e.timezoneOffsetMinutes))
    throw new Error("奇门结果缺少有效时间、层级、时区或排盘方式。");
  if (!e.civilTime && e.timezoneOffsetMinutes !== 480 || ["hour", "day"].includes(e.scope) && !["chaibu", "zhirun", "maoshan"].includes((o = e.juMethod) != null ? o : "") || ["month", "year"].includes(e.scope) && e.juMethod !== void 0 || e.centerPalace !== void 0 && !["kun2", "yang-gen8-yin-kun2"].includes(e.centerPalace) || e.feipanMode !== void 0 && (e.method !== "feipan" || !["star-only", "all-fly"].includes(e.feipanMode)))
    throw new Error("奇门结果包含当前入口不支持的排盘设置。");
  const n = e.timeContext;
  if (e.civilTime && n) throw new Error("奇门结果不能同时使用地方时与真太阳时。");
  if (e.civilTime && (typeof e.civilTime != "object" || Array.isArray(e.civilTime) || e.civilTime.timezone === void 0 == (e.civilTime.timeZoneId === void 0) || e.civilTime.timezone !== void 0 && (typeof e.civilTime.timezone != "number" || !Number.isFinite(e.civilTime.timezone)) || e.civilTime.timeZoneId !== void 0 && (typeof e.civilTime.timeZoneId != "string" || !e.civilTime.timeZoneId.trim()))) throw new Error("奇门地方时区配置无效。");
  if (n && (n.standard !== "true-solar" || !Number.isSafeInteger(n.referenceTimestamp) || !Number.isFinite(n.longitude) || n.longitude < -180 || n.longitude > 180 || e.termReferenceTimestamp !== n.referenceTimestamp)) throw new Error("真太阳时结果缺少有效的实际占时或经度。");
  if (!n && e.termReferenceTimestamp !== void 0) throw new Error("奇门结果缺少真太阳时设置。");
  const i = { method: e.method, ...e.feipanMode ? { feipanMode: e.feipanMode } : {}, scope: e.scope, juMethod: e.juMethod, ...e.centerPalace ? { centerPalace: e.centerPalace } : {}, ...n ? { timeStandard: "true-solar", longitude: n.longitude } : e.civilTime ? { timeStandard: "civil", ...e.civilTime } : {} }, r = await T(new Date((t = n == null ? void 0 : n.referenceTimestamp) != null ? t : e.timestamp), i), { evidenceAnalysis: c, ...a } = e, { evidenceAnalysis: l, ...u } = r;
  if (!N(a, u)) throw new Error("奇门盘面与起局时间和排盘设置不一致。");
  return r;
}
const oe = /* @__PURE__ */ new Set([1, 8, 3, 4]), te = /* @__PURE__ */ new Set([9, 2, 7, 6]), re = [
  { stem: "戊", gong: 3, label: "甲子戊落震3宫击刑（子卯刑）" },
  { stem: "己", gong: 2, label: "甲戌己落坤2宫击刑（戌未刑）" },
  { stem: "庚", gong: 8, label: "甲申庚落艮8宫击刑（申寅刑）" },
  { stem: "辛", gong: 9, label: "甲午辛落离9宫自刑（午午自刑）" },
  { stem: "壬", gong: 4, label: "甲辰壬落巽4宫自刑（辰辰自刑）" },
  { stem: "癸", gong: 4, label: "甲寅癸落巽4宫击刑（寅巳刑）" }
], ce = {
  乙: 6,
  丙: 6,
  戊: 6,
  丁: 8,
  己: 8,
  庚: 8,
  辛: 4,
  壬: 4,
  癸: 2
};
function ae(e) {
  var f;
  const n = e.isYangDun ? oe : te, i = (o) => n.has(o), r = e.jiuGongGe.find((o) => o.tianPan.star === e.zhiFu), c = e.jiuGongGe.find((o) => o.renPan.door === e.zhiShi), a = [];
  r && r.gong !== 5 && a.push(`值符${e.zhiFu}落${r.name}（${i(r.gong) ? "内盘·主近主快" : "外盘·主远主慢"}）`), c && c.gong !== 5 && a.push(`值使${e.zhiShi}落${c.name}（${i(c.gong) ? "内盘·主近主快" : "外盘·主远主慢"}）`);
  let l = "";
  if (r && c && r.gong !== 5 && c.gong !== 5) {
    const o = i(r.gong), t = i(c.gong);
    l = o && t ? "（符使俱在内盘，事偏近、应期偏快）" : !o && !t ? "（符使俱在外盘，事偏远、宜防拉长周期）" : "（符使一内一外，主过程有缓急转折或异地联动）";
  }
  const u = [], s = new Set(((f = e.voidPalaces) != null ? f : []).map((o) => o.palace));
  for (const o of e.jiuGongGe) {
    if (o.gong === 5) continue;
    const t = [], p = o.tianPan.stem;
    if (re.find((d) => d.stem === p && d.gong === o.gong) && t.push("击刑"), p && ce[p] === o.gong && t.push(`天盘${p}入墓`), s.has(o.gong) && t.push("旬空"), o.renPan.door && o.element) {
      const d = o.renPan.door === "休门" ? "水" : o.renPan.door === "生门" || o.renPan.door === "死门" ? "土" : o.renPan.door === "伤门" || o.renPan.door === "杜门" ? "木" : o.renPan.door === "景门" ? "火" : "金";
      (d === "木" && o.element === "土" || d === "土" && o.element === "水" || d === "水" && o.element === "火" || d === "火" && o.element === "金" || d === "金" && o.element === "木") && t.push(`${o.renPan.door}门迫`);
    }
    t.length && u.push(`${o.name}（${t.join("＋")}）`);
  }
  return [
    a.length ? `- 内外盘与节奏：${a.join("；")}${l}。` : "",
    u.length ? `- 九宫四害分级核查（门迫/击刑/入墓/旬空）：${u.join("；")}。` : "- 九宫四害核查：未见明显门迫/击刑/入墓叠加宫。"
  ].filter(Boolean).join(`
`);
}
function S(e, n, i, r) {
  var M, I, j, z, x, C, F;
  const c = (M = e.evidenceAnalysis) != null ? M : v(e), a = U("qimen", { ...i, scope: (I = i == null ? void 0 : i.scope) != null ? I : ee[e.scope] }), l = J(i == null ? void 0 : i.schools, D.schools, {
    multiNote: "多口径合参：分别依据各口径分析，再比较共同点、分歧及其对应盘面依据。"
  }), u = L(Y(e, i == null ? void 0 : i.schools)), s = i != null && i.includeClassics ? D.classics.map((m) => `《${m.book}》·${m.chapter}：${m.summary}
适用条件：${m.application}`).join(`
`) : "", f = i != null && i.includeClassics ? Z(
    q({
      zhiFu: e.zhiFu,
      zhiShi: e.zhiShi,
      deities: e.jiuGongGe.map((m) => m.shenPan.god).filter(Boolean),
      stemPairs: e.jiuGongGe.flatMap((m) => [
        `${m.tianPan.stem}${m.diPan.stem}`,
        ...m.tianPan.companionStem ? [`${m.tianPan.companionStem}${m.diPan.stem}`] : []
      ])
    }),
    "典籍片段"
  ) : "", o = R(e), t = ne(e), p = (z = (j = c.ruleSourceFacts[0]) == null ? void 0 : j.promptText) != null ? z : "", h = G(e), d = (x = e.patternTags) != null && x.length ? [`全局格局标签：${e.patternTags.join("、")}`] : [], P = [
    k(e),
    ae(e)
  ].filter(Boolean).join(`
`), g = c.counterEvidenceFacts.map((m) => m.promptText).filter((m) => !/同宫，宜防阻力、口舌或反复。$/u.test(m)), w = c.directionFacts.filter((m) => m.kind !== "候选宫方位"), _ = W(
    n,
    e.jiuGongGe,
    e.voidBranches,
    e.zhiFu,
    e.ganzhi
  ), E = B("qimen", e, n);
  return { text: [
    `【传统依据】
按本次排盘层级和定局方法确定九宫；先结合问题确定主体、事项用神与主客，再以门星神、天地盘干及实际命中格局取证。`,
    E.length ? `【局势要点】
${E.join(`
`)}` : "",
    _,
    e.timeContext ? `【时间】
实际起局：${new Date(e.timeContext.referenceTimestamp).toISOString()}；真太阳时钟表：${new Date(e.timestamp + 8 * 36e5).toISOString().slice(0, 19)}（按北京时间钟表口径校正）；经度 ${e.timeContext.longitude}°，经度修正 ${e.timeContext.longitudeCorrectionMinutes.toFixed(3)} 分钟，均时差 ${e.timeContext.equationOfTimeMinutes.toFixed(3)} 分钟，合计 ${e.timeContext.totalCorrectionMinutes.toFixed(3)} 分钟。节气及年月按实际起局瞬时确定，日时按真太阳时确定；提示词时间：${r}。` : `【时间】
起局：${new Date(e.timestamp).toISOString()}；历法时区 UTC${y(e.timezoneOffsetMinutes / 60)}${(C = e.civilTime) != null && C.timeZoneId ? `（${e.civilTime.timeZoneId}）` : ""}；提示词时间：${r}。`,
    `【起局与规则】
${c.calculationEvidenceFacts.map((m) => m.promptText).join("；")}${p ? `
${p}` : ""}`,
    o ? `【特殊条件】
${o}` : "",
    t ? `【节令背景】
${t}` : "",
    (F = e.seasonality) != null && F.lunarDateWarning ? `【历法差异】
${e.seasonality.lunarDateWarning}` : "",
    `【九宫】
${c.palaceFacts.map((m) => m.promptText).join(`
`)}${h ? `
${h}` : ""}`,
    d.length ? `【盘面格局】
${d.join(`
`)}` : "",
    `【格局叠加与吉凶制衡关系】
${P}`,
    c.relations.length ? `【候选宫间关系】
${c.relations.map((m) => m.promptText).join("；")}` : "",
    g.length ? `【反证】
${g.join("；")}` : "",
    c.timingFacts.length ? `【应期条件】
${c.timingFacts.map((m) => m.promptText).join("；")}` : "",
    w.length ? `【方位条件】
${w.map((m) => m.promptText).join("；")}` : "",
    a ? `【解读选择】
${a.section}` : "",
    l,
    u,
    s ? `【经典依据】
${s}` : "",
    f,
    `【任务】
围绕问题先明确主体、事项用神和主客身份，逐宫核验门星神、天地盘干、空亡马星及命中格局；列出支持、反证、成立条件与现实核验点。${a ? `
${a.task}` : ""}`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
function Q(e, n, i, r) {
  const c = e.input.qimen.timeStandard === "civil", a = e.input.qimen.timeZoneId, l = c && a ? O(a) : void 0, u = (t) => {
    const p = c ? l ? l(t) : e.input.qimen.timezone : 8;
    return `${new Date(t + p * 36e5).toISOString().slice(0, 19).replace("T", " ")}（${c ? `UTC${y(p)}${a ? `，${a}` : ""}` : "北京时间"}）`;
  }, s = e.branches.map((t, p) => {
    const h = t.data.scope === "hour" || t.data.scope === "day" ? `月相起止采样：${u(t.moonPhaseEvidence.start.utcTimestamp)} ${t.moonPhaseEvidence.start.eightPhaseName}，照明 ${t.moonPhaseEvidence.start.illuminationPercent.toFixed(3)}%；${u(t.moonPhaseEvidence.end.utcTimestamp)} ${t.moonPhaseEvidence.end.eightPhaseName}，照明 ${t.moonPhaseEvidence.end.illuminationPercent.toFixed(3)}%；月相连续变化，采样值只代表所标注时刻。` : "";
    return [`【分支 ${p + 1}】
${u(t.startTimestamp)} 至 ${u(t.endTimestamp)}（起点含、终点不含）`, h, S(t.data, n, i, r).text].filter(Boolean).join(`
`);
  }), f = e.input.qimen.timeStandard === "true-solar" ? `真太阳时（经度 ${e.input.qimen.longitude}°）` : e.input.qimen.timeStandard === "civil" ? `地方民用时（${e.source.timezone}）` : "北京时间";
  return { text: [`【时间范围】
${u(e.source.startTimestamp)} 至 ${u(e.source.endTimestamp)}（起点含、终点不含）；按${f}的时辰、日界及实际瞬时的节气、节令阶段切分，共 ${e.branches.length} 段。`, ...s, `【范围任务】
分别分析每个分支的共同点和差异，结论须标明适用时间段；不将任一分支当作整个范围的确定结果。`].join(`

`) };
}
function b(e) {
  return { ...e, branches: e.branches.map((n) => {
    const { evidenceAnalysis: i, ...r } = n.data;
    return { ...n, data: r };
  }) };
}
async function me(e, n) {
  if (!e || typeof e != "object") throw new Error("奇门范围结果无效。");
  const i = e;
  if (i.kind !== "range" || !i.input || !Array.isArray(i.branches)) throw new Error("奇门范围结果缺少原始输入或分支。");
  if (!n.range) throw new Error("奇门范围结果缺少有效区间。");
  const r = await A(n.range, n.qimen);
  if (!N(b(i), b(r))) throw new Error("奇门范围结果与原始输入不一致。");
  return r;
}
async function Te(e, n) {
  var a, l, u;
  if (e.range) {
    const s = await A(e.range, e.qimen), f = { title: "奇门遁甲范围起局", tags: [s.status === "stable" ? "盘面稳定" : "条件分支", `${s.branches.length} 段`], lines: [...s.branches.map((o, t) => `分支 ${t + 1}：${new Date(o.startTimestamp).toISOString()} 至 ${new Date(o.endTimestamp).toISOString()}（终点不含）；${o.data.isYangDun ? "阳遁" : "阴遁"}${o.data.juShu}局，值符${o.data.zhiFu}，值使${o.data.zhiShi}`), ...new Set(s.branches.flatMap((o) => {
      var t;
      return (t = o.data.seasonality) != null && t.lunarDateWarning ? [o.data.seasonality.lunarDateWarning] : [];
    }))] };
    return { data: s, summary: f, prompt: Q(s, e.question, e.prompt, n) };
  }
  const i = await T(new Date((a = e.divinationTime) != null ? a : n), e.qimen), r = (l = i.evidenceAnalysis) != null ? l : v(i), c = {
    title: "奇门遁甲排盘结果",
    tags: [`${i.isYangDun ? "阳遁" : "阴遁"}${i.juShu}局`, `值符：${i.zhiFu}`, `值使：${i.zhiShi}`],
    lines: [...r.calculationEvidenceFacts.map((s) => s.promptText), ...(u = i.seasonality) != null && u.lunarDateWarning ? [i.seasonality.lunarDateWarning] : []]
  };
  return { data: i, summary: c, prompt: S(i, e.question, e.prompt, n) };
}
async function Se(e, n, i) {
  const r = await me(e, n);
  return Q(r, n.question, n.prompt, i);
}
async function Pe(e, n, i, r) {
  return S(await ie(e && typeof e == "object" ? e : {}), n, i, r);
}
export {
  Pe as promptForQimen,
  Se as promptForQimenRange,
  Te as qimen
};
