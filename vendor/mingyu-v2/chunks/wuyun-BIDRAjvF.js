import { c as r, f as y } from "./index-oPJ288Sd.js";
import { s as d } from "./json-value-BssMKh1L.js";
import { r as f, f as $ } from "./prompt-selection-BmH-jNex.js";
import { f as p, d as b } from "./school-algorithms-DDyF6Sar.js";
import { f as w, b as z } from "./situation-digest-B3lJx-Uw.js";
import { e as q } from "./ziwei-DHrjizXe.js";
const S = { yunqi: { label: "五运六气法", category: "断法", task: "以岁运、司天、在泉、主气和客气为骨架，说明全年气候与阶段气化主线。", basis: "《黄帝内经·素问》七篇大论的五运六气资料。" }, sitian: { label: "司天在泉法", category: "断法", task: "以司天主上半年、在泉主下半年的气化关系为主线，结合间气与时段变化形成判断。", basis: "《素问·天元纪大论》《素问·六微旨大论》等司天在泉资料。" }, kezhu: { label: "客主加临法", category: "断法", task: "逐步比较主运客运、主气客气的加临、生克与顺逆，观察各阶段偏盛偏衰。", basis: "《素问》运气七篇的主客运气与加临资料。" } }, k = [{ id: "wuyun-year-stem-and-six-qi", book: "黄帝内经素问", chapter: "天元纪大论", summary: "篇中以岁干配五运，并以司天、在泉及左右间气构成年度气化框架。", application: "适用于明确岁干、岁支及所用运气历法的年度运气盘；依当年五运六气配置讨论时令气化。", sourceUrl: "https://www.shidianguji.com/book/DZ1018/chapter/1k85j5ct44fmu", textType: "summary" }], l = {
  schools: S,
  classics: k
}, v = {
  厥阴风木: {
    condition: "厥阴在泉，风淫于内",
    zangfu: "病本于脾",
    pathology: "洒洒振寒，善伸数欠，心痛支满，两胁里急，饮食不下，膈咽不通，食则呕，腹胀善噫",
    guideline: "治以辛凉，佐以苦，以甘缓之，以辛散之"
  },
  少阴君火: {
    condition: "少阴在泉，热淫于内",
    zangfu: "病本于肺",
    pathology: "腹中常鸣，气上冲胸，喘不能久立，寒热皮肤痛，目瞑齿痛，鼽衄",
    guideline: "治以咸寒，佐以甘苦，以酸收之，以苦发之"
  },
  太阴湿土: {
    condition: "太阴在泉，湿淫于内",
    zangfu: "病本于肾",
    pathology: "饮积心痛，耳聋，浑浑焞焞，嗌肿喉痹，阴病血见，少腹痛肿，不得小便",
    guideline: "治以苦热，佐以酸淡，以苦燥之，以淡泄之"
  },
  少阳相火: {
    condition: "少阳在泉，火淫于内",
    zangfu: "病本于肺",
    pathology: "注泄赤白，少腹痛，溺赤，甚则血便",
    guideline: "治以咸冷，佐以苦辛，以酸收之，以苦发之"
  },
  阳明燥金: {
    condition: "阳明在泉，燥淫于内",
    zangfu: "病本于肝",
    pathology: "洒洒振寒，善太息，呕苦，胸中痛，胁支满，尻阴股膝髀腨胻足病",
    guideline: "治以苦温，佐以甘辛，以苦下之"
  },
  太阳寒水: {
    condition: "太阳在泉，寒淫于内",
    zangfu: "病本于心",
    pathology: "少腹控睾，引腰脊，上冲心痛，血见，嗌痛颔肿",
    guideline: "治以甘热，佐以苦辛，以咸写之，以辛润之，以苦坚之"
  }
}, x = {
  "木:太过": "《素问·气交变大论》岁木太过，风气流行，脾土受邪；《三因》五运方文献参“苓术汤”（平气参“敷和汤”）。",
  "木:不及": "《素问·气交变大论》岁木不及，燥乃大行，肝木受邪，复则炎暑流火；《三因》五运方文献参“苁蓉牛膝汤”（平气参“敷和汤”）。",
  "火:太过": "《素问·气交变大论》岁火太过，炎暑流行，肺金受邪；《三因》五运方文献参“麦门冬汤”（平气参“升明汤”）。",
  "火:不及": "《素问·气交变大论》岁火不及，寒乃大行，心火受邪，复则埃郁大雨；《三因》五运方文献参“黄芪茯神汤”（平气参“升明汤”）。",
  "土:太过": "《素问·气交变大论》岁土太过，雨湿流行，肾水受邪；《三因》五运方文献参“附子山茱萸汤”（平气参“备化汤”）。",
  "土:不及": "《素问·气交变大论》岁土不及，风乃大行，脾土受邪，复则收政严峻；《三因》五运方文献参“白术厚朴汤”（平气参“备化汤”）。",
  "金:太过": "《素问·气交变大论》岁金太过，燥气流行，肝木受邪；《三因》五运方文献参“牛膝木瓜汤”（平气参“审平汤”）。",
  "金:不及": "《素问·气交变大论》岁金不及，炎火乃行，肺金受邪，复则寒雨暴至；《三因》五运方文献参“紫菀汤”（平气参“审平汤”）。",
  "水:太过": "《素问·气交变大论》岁水太过，寒气流行，心火受邪；《三因》五运方文献参“川连茯苓汤”（平气参“静顺汤”）。",
  "水:不及": "《素问·气交变大论》岁水不及，湿乃大行，肾水受邪，复则大风暴发；《三因》五运方文献参“五味子汤”（平气参“静顺汤”）。"
};
function M(n) {
  var i;
  const e = n.pathomechanism, a = v[n.zaiquan.name], t = (i = x[`${n.annualMovement.element}:${n.annualMovement.strength}`]) != null ? i : "", o = e.climaticPathology.replace(/^[^的]+的/u, ""), s = e.treatmentGuideline.replace(/^[^的]+的/u, "");
  return [
    "【传统运气病机与治则文献（仅作古籍考据，非医疗处方）】",
    `- 岁运纪运与受邪：${e.pingQiBasis}${t ? ` ${t}` : ""}`,
    `- 司天（上半年主气势）《至真要大论》：${e.affectedZangFu}${o}${s}`,
    ...a ? [
      `- 在泉（下半年主气势）《至真要大论》：${a.condition}时，原文称“${a.zangfu}”；病候摘录：“${a.pathology}”；传统治则摘录：“${a.guideline}”。`
    ] : []
  ].join(`
`);
}
function m(n, e, a, t) {
  const o = f("wuyun-liuqi", { ...a, scope: "yearly" }), s = $(a == null ? void 0 : a.schools, l.schools), i = a != null && a.includeClassics ? l.classics.map((c) => `《${c.book}》·${c.chapter}：${c.summary}
适用条件：${c.application}`).join(`
`) : "", h = { 土: "甲己化土", 金: "乙庚化金", 水: "丙辛化水", 木: "丁壬化木", 火: "戊癸化火" }[n.annualMovement.element], g = a != null && a.includeClassics ? w(
    q([h, `${n.sitian.name}司天`, `${n.zaiquan.name}在泉`]),
    "典籍片段"
  ) : "", u = z("wuyun-liuqi", n, e);
  return { text: [
    `【传统依据】
按年干支定岁运、司天在泉及五步主客运、六步主客气；区分传统交司日期与现代节气参考时刻。`,
    u.length ? `【局势要点】
${u.join(`
`)}` : "",
    `【时间】
提示词时间：${t}。`,
    `【年度运气资料】
${y(n)}`,
    M(n),
    `【适用边界】
${n.limitations.join(`
`)}`,
    o ? `【解读选择】
${o.section}` : "",
    p(b(n, a == null ? void 0 : a.schools)),
    s,
    i ? `【经典依据】
${i}` : "",
    g,
    `【任务】
结合所问事项说明岁运、司天在泉与各阶段主客关系，标明传统口径、交司条件与适用边界。${o ? `
${o.task}` : ""}
年度传统模型不能推断个人诊断、疾病风险或治疗方案；病候与治则材料仅作传统文献背景。`,
    `【问题】
${e}`
  ].filter(Boolean).join(`

`) };
}
function O(n, e) {
  const a = r(n.wuyun), t = a;
  return {
    data: { input: n.wuyun, chart: t },
    summary: { title: "五运六气", tags: [a.input.yearGanZhi, `${a.annualMovement.name}${a.annualMovement.strength}`, `司天：${a.sitian.name}`, `在泉：${a.zaiquan.name}`], lines: [a.calendarDateStatus, a.annualRelation.basis] },
    prompt: m(a, n.question, n.prompt, e)
  };
}
function T(n, e, a) {
  const t = r(e.wuyun), o = t;
  if (!d(n.chart, o)) throw new Error("五运六气盘面与年份或年干支不一致。");
  return m(t, e.question, e.prompt, a);
}
export {
  T as promptForWuyun,
  O as wuyun
};
