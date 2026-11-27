import { s as T } from "./json-value-BssMKh1L.js";
import { f as Y } from "./prompt-selection-BmH-jNex.js";
import { f as E, d as X, b as J } from "./situation-digest-B3lJx-Uw.js";
import { a as L, b as A } from "./ziwei-DHrjizXe.js";
import { bazhai as H } from "./bazhai-Kp1fuqL9.js";
import { xuankong as F } from "./xuankong-CDPbJPOZ.js";
import { m as I, a as U, b as G } from "./index-DuPuJ9LM.js";
import { s as K } from "./foundation-yL9-PWuc.js";
import { b as O } from "./palaces-DRPf0kxr.js";
const _ = {
  bazhaimingjing: { label: "八宅明镜", task: "以八宅人宅适配为主线，优先对照命卦与宅卦的东四西四及八方游年吉凶。", basis: "《八宅明镜》游年翻卦与人宅相配" },
  shenshi: { label: "沈氏玄空", task: "以玄空宅运、山向飞星与当令旺衰为主线，核对各宫挨星与流年引动。", basis: "《沈氏玄空学》宅运与飞星格局" },
  hecan: { label: "八宅玄空合参", task: "将八宅人宅适配与玄空宅运飞星同宫并列对照，分辨共同关注点与口径差异。", basis: "八宅人宅层与玄空宅运层同宫分层对照" }
};
function q(r) {
  var m, u, a;
  const { bazhaiData: t, xuanData: n, measurement: e, xuankongStatus: h, northReferenceUnspecified: f } = r, $ = [];
  if (!t && !n)
    return [{ level: "资料不足", title: "缺少可用资料", detail: "至少提供山向或居住人信息之一，才能形成住宅风水结果。" }];
  if (t && !n && $.push({
    level: "资料不足",
    title: "仅完成八宅人宅层",
    detail: h === "缺少建造年或起运年" ? "已有命卦与山向资料，但缺少住宅建造年或起运年，暂不排玄空宅运盘。" : "已有命卦方位，但缺少明确山向，暂不能排玄空宅运盘。"
  }), !t && n && $.push({
    level: "资料不足",
    title: "仅完成玄空宅运层",
    detail: "已有山向与运盘，但未提供居住人出生年性别或命卦，暂不做八宅人宅适配。"
  }), t && n) {
    const p = ((u = (m = n.measurement) == null ? void 0 : m.candidates.length) != null ? u : 0) > 1, y = (e == null ? void 0 : e.stability) === "宅卦不稳定", g = ((a = t.birth) == null ? void 0 : a.status) === "交界双候选", c = n.periodBoundary === "交界双候选", S = n.charts[0], v = `${c ? "暂按" : ""}${S.period.yuan}${S.period.yun}运（${S.period.startYear}–${S.period.endYear}）`, d = [...new Set(n.charts.map((s) => s.formation))].join(" / "), x = [...new Set(t.persons.map((s) => s.gua))].join("或"), l = new Set(t.comparisons.map((s) => s.match)), b = l.size > 1, k = [...l][0];
    $.push({
      level: "可互补",
      title: "宅运与人宅分层并观",
      detail: `玄空见${v}、${f ? "按原始读数暂列的" : ""}${d}${p ? "（中心读数盘，待复测核定）" : ""}；八宅${g ? "暂按" : ""}命卦${x}、${g || f ? "暂按" : ""}${b ? `候选命宅关系${[...l].join("或")}` : `命宅关系${k}`}。宅运结构与人宅适配分层并列。`
    }), b ? $.push({
      level: "资料不足",
      title: "命宅关系随候选坐向变化",
      detail: `${f ? "按原始读数暂列：" : ""}测量误差范围内，${t.comparisons.map((s) => `${s.sitMountain}山${s.houseGua}宅命宅${s.match}`).join("、")}；需${f ? "核定北向基准并" : ""}复测坐向后确定命宅关系。`
    }) : !p && !f && !g && !c && $.push(
      k === "同组" ? { level: "一致关注", title: "命宅同组可提高关注优先级", detail: "八宅显示命宅同组，与玄空中的山向、当运结构并列作为关注资料。" } : { level: "口径不同需分述", title: "命宅不同组需分开说明", detail: "八宅显示命宅异组，个人吉方与住宅山向结构分列。" }
    ), p && $.push({
      level: "资料不足",
      title: y ? "山向与宅卦边界仍敏感" : "山向边界仍敏感",
      detail: y ? "测量误差范围内的候选山向与宅卦一并列出。" : "测量误差范围内的候选山向已列出，宅卦仍属同一卦。"
    });
  }
  return $;
}
function N(r) {
  var u, a, p, y, g;
  const { bazhaiData: t, xuanData: n, measurement: e, agreements: h, xuankongStatus: f, northReferenceUnspecified: $ } = r, m = [];
  if (n) {
    const c = n.charts[0], S = n.periodBoundary === "交界双候选", v = ((a = (u = n.measurement) == null ? void 0 : u.candidates.length) != null ? a : 0) > 1, d = [...new Set(n.charts.map((x) => x.formation))].join(" / ");
    m.push(
      `先看宅运：${S ? "暂按" : ""}${c.period.yuan}${c.period.yun}运（${c.period.startYear}–${c.period.endYear}），坐${c.sitMountain}向${c.facingMountain}，${c.mode}，${d}${v ? "（中心读数盘，待复测核定）" : ""}${$ ? "（坐向按原始读数暂列）" : ""}${S ? "；需按建造或起运日期核定运期" : ""}。`
    );
  }
  if (t) {
    const c = ((p = t.birth) == null ? void 0 : p.status) === "交界双候选", S = new Set(t.comparisons.map((l) => l.match)), v = t.comparisons.length ? S.size > 1 ? `候选命宅关系${[...S].join("或")}` : `命宅关系${[...S][0]}` : "未提供住宅坐向，暂不计算命宅关系", d = t.persons.map((l) => `${l.gua}（${l.group}）`).join("、"), x = ((g = (y = t.mingPalaces[0]) == null ? void 0 : y.palaces) != null ? g : []).filter((l) => l.luck === "吉").slice(0, 4).map((l) => `${l.direction}${l.label}`).join("、");
    m.push(
      `再看人宅：${c ? "暂按" : ""}命卦${d}，${c || $ ? "暂按" : ""}${v}${x ? `；命卦较利方位可参考 ${x}` : ""}。`
    ), c && m.push("补充出生月日或准确出生时刻后复核命卦与个人方位。");
  }
  if (h.some((c) => c.level === "口径不同需分述") && m.push("两边有分歧时，分别保留宅运结构与个人方位依据，不硬统一成一个总分。"), $ && m.push("请核定坐向读数的北向基准；若采用磁北，还需提供当地磁偏角，再复核宅卦、命宅关系与宅运盘。"), h.some((c) => c.level === "资料不足")) {
    const c = (e == null ? void 0 : e.stability) === "宅卦不稳定";
    m.push(
      f === "缺少建造年或起运年" ? "请先补充住宅建造年或起运年，再排玄空宅运盘并讨论具体布局。" : t && n ? c ? "请复测坐向，核定候选山向与宅卦后再讨论具体布局。" : "请复测坐向，核定候选山向后再讨论具体布局。" : "资料不足处先补山向或居住人信息，再做更细的布局讨论。"
    );
  }
  return m.length || m.push("请补充山向或居住人信息后重新排盘。"), m;
}
function R(r) {
  var x, l, b, k;
  const t = {
    ...r.person ? { person: r.person } : {},
    ...r.orientation ? { orientation: r.orientation } : {},
    ...r.construction ? { construction: r.construction } : {},
    ...r.mode ? { mode: r.mode } : {},
    ...r.confirmJianXiang !== void 0 ? { confirmJianXiang: r.confirmJianXiang } : {},
    ...r.flow ? { flow: r.flow } : {}
  };
  if (!t.person && !t.orientation) throw new Error("须提供居住人资料或住宅坐向。");
  if (t.construction && !t.orientation) throw new Error("提供建造或起运年份时还需住宅坐向。");
  if ((t.mode !== void 0 || t.confirmJianXiang !== void 0 || t.flow !== void 0) && (!t.construction || !t.orientation)) throw new Error("玄空起法或流年流月需要建造年份及住宅坐向。");
  const n = t.orientation, e = (n == null ? void 0 : n.kind) === "degree" ? n.reading === "facing" ? (n.degree + 180) % 360 : n.degree : void 0, h = (n == null ? void 0 : n.kind) === "degree" ? I({ ...n, degree: e }) : null, f = (n == null ? void 0 : n.kind) === "mountain" ? (() => {
    const s = n.sitMountain, o = U(s);
    return [{ sitMountain: s, facingMountain: G[(G.indexOf(s) + 12) % 24], houseGua: o }];
  })() : (x = h == null ? void 0 : h.candidates) != null ? x : [], $ = (n == null ? void 0 : n.kind) === "mountain" ? { kind: "mountain", sitMountain: n.sitMountain } : (n == null ? void 0 : n.kind) === "degree" ? {
    kind: "measurement",
    reading: "sit",
    degree: e,
    ...n.northReference !== void 0 ? { northReference: n.northReference } : {},
    ...n.magneticDeclinationDegrees !== void 0 ? { magneticDeclinationDegrees: n.magneticDeclinationDegrees } : {},
    ...n.uncertaintyDegrees !== void 0 ? { uncertaintyDegrees: n.uncertaintyDegrees } : {}
  } : void 0, m = (n == null ? void 0 : n.kind) === "mountain" ? { kind: "mountain", sitMountain: n.sitMountain } : (n == null ? void 0 : n.kind) === "degree" ? { ...n, reading: n.reading === "facing" ? "facing" : "sit" } : void 0, u = t.person ? H({ question: "住宅资料", person: t.person, ...$ ? { house: $ } : {} }) : null, a = t.construction && m ? F({ question: "住宅资料", construction: t.construction, orientation: m, mode: t.mode, confirmJianXiang: t.confirmJianXiang, flow: t.flow }) : null, p = u && a ? u.data.comparisons.flatMap((s) => a.data.charts.flatMap((o, i) => {
    if (o.sitMountain !== s.sitMountain) return [];
    const j = s.directions.map((w) => {
      const M = o.palaces.find((P) => P.direction === w.direction);
      if (!M) throw new Error(`无法对齐八宅与玄空的${w.direction}方。`);
      return {
        direction: w.direction,
        gua: w.gua,
        ming: w.ming,
        house: w.house,
        yunStar: M.period,
        shanStar: M.mountain,
        xiangStar: M.water,
        ...M.yearStar !== void 0 ? { yearStar: M.yearStar } : {},
        ...M.monthStar !== void 0 ? { monthStar: M.monthStar } : {},
        ...M.dayStar !== void 0 ? { dayStar: M.dayStar } : {},
        ...M.hourStar !== void 0 ? { hourStar: M.hourStar } : {}
      };
    });
    return [{
      personYear: s.year,
      mingGua: s.mingGua,
      sitMountain: s.sitMountain,
      houseGua: s.houseGua,
      mingHouseMatch: s.match,
      xuanChartIndex: i,
      yun: o.period.yun,
      xuanFormation: o.formation,
      directions: j
    }];
  })) : [], y = (l = u == null ? void 0 : u.data) != null ? l : null, g = (b = a == null ? void 0 : a.data) != null ? b : null, c = g ? "已排盘" : f.length > 0 ? "缺少建造年或起运年" : "缺少山向", S = (n == null ? void 0 : n.kind) === "degree" && ((k = n.northReference) != null ? k : "unspecified") === "unspecified", v = q({ bazhaiData: y, xuanData: g, measurement: h, xuankongStatus: c, northReferenceUnspecified: S }), d = N({ bazhaiData: y, xuanData: g, measurement: h, agreements: v, xuankongStatus: c, northReferenceUnspecified: S });
  return { data: {
    input: t,
    measurement: h,
    houses: f,
    housePalaces: f.map((s) => ({ sitMountain: s.sitMountain, houseGua: s.houseGua, palaces: O(s.houseGua), starPalaces: K(s.houseGua) })),
    bazhai: y,
    xuankong: g,
    links: p,
    agreements: v,
    advice: d,
    limitations: ["两套体系分别保留规则与证据，不生成综合吉凶总分。", "未提供建造或起运年份时不排玄空；形峦、实地状况和完整专业规则未涵盖。"]
  }, bazhaiResult: u, xuanResult: a };
}
const z = /* @__PURE__ */ new Set(["生气", "延年", "天医", "伏位"]), D = {
  25: "二五交加",
  52: "五二交加",
  59: "五九毒煞",
  95: "九五毒煞",
  23: "二三斗牛煞",
  32: "三二斗牛煞",
  37: "三七穿途",
  73: "七三穿途",
  67: "六七交剑煞",
  76: "七六交剑煞",
  79: "七九火煞",
  97: "九七火煞"
};
function B(r, t) {
  const n = t % 9 + 1, e = (t + 1) % 9 + 1;
  return r === t || r === n && r !== 5 || r === e && r !== 5;
}
function V(r) {
  if (!r.links.length)
    return "缺少居住人命卦、住宅坐向或建造年份之一，暂仅具备单层结果，待补齐双层资料后可输出八宅×玄空叠合制衡关系。";
  const t = [];
  for (const n of r.links) {
    const e = n.yun, h = `命卦${n.mingGua}${n.personYear === null ? "" : `（${n.personYear}年）`} × ${n.sitMountain}山${n.houseGua}宅（八宅${n.mingHouseMatch}｜玄空${e}运${n.xuanFormation}）`, f = [], $ = [], m = [], u = /* @__PURE__ */ new Set();
    for (const a of n.directions) {
      const p = z.has(a.ming), y = z.has(a.house), g = p || y, c = p && y, S = !p || !y, v = B(a.shanStar, e) || B(a.xiangStar, e), d = `${a.shanStar}${a.xiangStar}`, x = D[d], l = a.shanStar === 5 && e !== 5 || a.xiangStar === 5 && e !== 5 || a.yearStar === 5, b = a.shanStar === 2 && e !== 2 || a.xiangStar === 2 && e !== 2 || a.yearStar === 2, k = l || b && e !== 9 || !!x;
      if (g && v && !k) {
        const s = c ? `命${a.ming}/宅${a.house}双吉` : p ? `命${a.ming}吉（宅${a.house}）` : `宅${a.house}吉（命${a.ming}）`, o = [
          B(a.shanStar, e) ? `山${a.shanStar}` : "",
          B(a.xiangStar, e) ? `向${a.xiangStar}` : ""
        ].filter(Boolean).join("+");
        f.push(`${a.direction}方（${s}＋玄空${o}当令旺生）`);
      }
      if (g && k) {
        const s = [
          l ? "五黄煞" : "",
          b && e !== 9 ? "二黑病符" : "",
          x != null ? x : ""
        ].filter(Boolean).join("、");
        $.push(`${a.direction}方［八宅吉（命${a.ming}/宅${a.house}）受玄空${s}压制］：须先化煞再启用`);
      } else if (!g && v) {
        const s = [
          B(a.shanStar, e) ? `山${a.shanStar}` : "",
          B(a.xiangStar, e) ? `向${a.xiangStar}` : ""
        ].filter(Boolean).join("+");
        $.push(`${a.direction}方［玄空${s}旺生但八宅命${a.ming}/宅${a.house}双凶］：宜动静分层（可作通明纳气，避作命主长期卧床）`);
      } else g && S && v && !k && $.push(`${a.direction}方［人宅异组冲突：命${a.ming}/宅${a.house}，玄空山${a.shanStar}向${a.xiangStar}旺生］：外局从宅、床桌从命`);
      if (l || b) {
        const s = [
          a.shanStar === 5 && e !== 5 ? "山五黄" : "",
          a.xiangStar === 5 && e !== 5 ? "向五黄" : "",
          a.yearStar === 5 ? "年五黄" : "",
          a.shanStar === 2 && e !== 2 ? `山二黑${e === 9 ? "(进气防病气)" : ""}` : "",
          a.xiangStar === 2 && e !== 2 ? `向二黑${e === 9 ? "(进气防病气)" : ""}` : "",
          a.yearStar === 2 ? "年二黑" : ""
        ].filter(Boolean).join("+"), o = !p && !y ? `叠八宅双凶（命${a.ming}/宅${a.house}）凶上加凶，宜静压设储物/卫浴、忌动土` : g ? `压制八宅吉位（命${a.ming}/宅${a.house}），先以金泄土化煞再使用` : `命${a.ming}/宅${a.house}，宜静置减动`, i = d === "25" || d === "52" || d === "59" || d === "95" ? `［${D[d]}高危］` : "";
        m.push(`${a.direction}方（${s}${i}；${o}）`), u.add("五黄/二黑土煞化解：以金属器物/铜铃/素白金气泄耗土煞，严忌红黄火土色、明火及动土修造");
      }
      (d === "23" || d === "32") && u.add("二三斗牛煞化解：以暖光/红色火气通关泄木生土"), (d === "37" || d === "73" || d === "67" || d === "76") && u.add("三七/六七金木相战化解：以静水/黑蓝色水气通关泄金"), (d === "79" || d === "97") && u.add("七九火煞化解：以陶瓷/米黄色土气通关泄火生金");
    }
    t.push(`${h}`), t.push(`- 同向叠加吉位：${f.join("；") || "无八宅与玄空同向纯净吉位"}。`), t.push(`- 冲突争议位：${$.join("；") || "未见显著跨体系冲突位"}。`), t.push(`- 五黄二黑压制位：${m.join("；") || "八方未见非当运五黄二黑落宫"}。`), u.size && t.push(`- 化解路径：${[...u].join("；")}。`);
  }
  return t.join(`
`);
}
function C(r, t, n) {
  var l, b, k, s;
  const { data: e, bazhaiResult: h, xuanResult: f } = r, $ = e.housePalaces.map((o) => `${o.sitMountain}山${o.houseGua}宅：${o.starPalaces.map((i) => `${i.direction}${i.gua}宫${i.palaceElement}，${i.label}${i.star}${i.starElement}，${i.relation}`).join("；")}（伏位取左辅木）`), m = e.links.map((o) => `命卦${o.mingGua}${o.personYear === null ? "" : `（${o.personYear}年）`}、${o.sitMountain}山${o.houseGua}宅：八宅${o.mingHouseMatch}；玄空${o.yun}运、${o.xuanFormation}（候选盘${o.xuanChartIndex + 1}）。
${o.directions.map((i) => `${i.direction}方：命${i.ming}、宅${i.house}；运${i.yunStar}、山${i.shanStar}、向${i.xiangStar}${i.yearStar !== void 0 ? `、年${i.yearStar}` : ""}${i.monthStar !== void 0 ? `、月${i.monthStar}` : ""}${i.dayStar !== void 0 ? `、日${i.dayStar}` : ""}${i.hourStar !== void 0 ? `、时${i.hourStar}` : ""}`).join("；")}`), u = e.input.orientation, a = (u == null ? void 0 : u.kind) === "degree" ? `【输入与方位换算】
原始读数${u.degree}°，来源${u.reading === "facing" ? "住宅朝向" : u.reading === "sit" ? "住宅坐山" : "大门朝屋内"}。${u.reading === "facing" ? "八宅层使用加 180° 的坐山读数，再按北向基准修正。" : "该读数按坐山方向处理，并按北向基准修正。"}` : "", p = Y(n == null ? void 0 : n.schools, _), y = n != null && n.includeClassics ? E(X([
    ...L([
      ...e.housePalaces.flatMap((o) => o.starPalaces.map((i) => i.label)),
      ...(b = (l = e.bazhai) == null ? void 0 : l.mingPalaces.flatMap((o) => o.palaces.map((i) => i.label))) != null ? b : []
    ]),
    ...A(
      (s = (k = e.xuankong) == null ? void 0 : k.charts.flatMap(
        (o) => o.palaces.flatMap((i) => [i.period, i.mountain, i.water, i.yearStar, i.monthStar, i.dayStar, i.hourStar].filter((j) => typeof j == "number"))
      )) != null ? s : []
    )
  ])) : "", g = (o, i) => {
    let j = o.split(/【(?:任务与限制|限制与任务|问题)】/u)[0].replace(/\n{2,}【局势要点】[\s\S]*?(?=\n{2,}【|$)/gu, "");
    return i && (j = j.replace(/\n{2,}【方位格局与理气制衡关系】[\s\S]*?(?=\n{2,}【|$)/gu, "")), j.trim();
  }, c = !!(h && f), S = h ? g(h.prompt.text, c) : `【八宅宅卦】
${$.join(`
`) || "缺少住宅坐向，未计算宅卦。"}
未提供居住人命卦，不计算命宅适配。`, v = f ? g(f.prompt.text, c) : `【玄空】
${e.input.construction ? "缺少住宅坐向，未排盘。" : "未提供建造或起运年份，未排盘。"}`, d = J("residential", e, t);
  return { text: [
    `【阳宅风水】
八宅与玄空分开计算，仅按相同坐山连接；多个候选须分别分析。`,
    d.length ? `【局势要点】
${d.join(`
`)}` : "",
    a,
    S,
    v,
    `【同一坐山的分层对照】
${m.join(`
`) || "缺少居住人资料、住宅坐向或建造年份，无法同时列出两层对照。"}`,
    `【方位格局与理气制衡关系】
${V(e)}`,
    `【合参要点】
${e.agreements.map((o) => `[${o.level}] ${o.title}：${o.detail}`).join(`
`)}`,
    `【勘察建议】
${e.advice.map((o, i) => `${i + 1}. ${o}`).join(`
`)}`,
    p,
    y,
    `【限制与任务】
${e.limitations.join(`
`)} 结合问题和实际布局分别解释两套资料，不将一套判断直接替换为另一套。`,
    `【问题】
${t}`
  ].filter(Boolean).join(`

`) };
}
function rn(r) {
  const t = R(r);
  return { data: t.data, summary: { title: "阳宅风水", lines: [`坐山候选：${t.data.houses.length}`, `八宅：${t.data.bazhai ? "已计算" : "未提供居住人资料"}`, `玄空：${t.data.xuankong ? "已计算" : "未计算"}`] }, prompt: C(t, r.question, r.prompt) };
}
function cn(r, t, n, e) {
  const h = R(t);
  if (!T(r, h.data)) throw new Error("住宅风水结果与原始资料不一致。");
  return C(h, n, e);
}
export {
  cn as promptForSavedResidential,
  rn as residential
};
