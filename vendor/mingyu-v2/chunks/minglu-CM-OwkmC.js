import { s as x } from "./json-value-BssMKh1L.js";
import { G as te } from "./calendar-B2sdi6Qs.js";
import { g as ae } from "./astrolabe-CzHhfy9_.js";
import { bazhai as ie } from "./bazhai-Kp1fuqL9.js";
import { baziIndependent as ne } from "./bazi-CiMKEX4c.js";
import { f as se, d as le, b as re, e as oe, g as ce } from "./situation-digest-B3lJx-Uw.js";
import { q as he } from "./qizheng-4oxqppHH.js";
import { qimenLifetime as me } from "./qimen-lifetime-Co5VY1c7.js";
import { z as de, d as W } from "./ziwei-lbqiw7_2.js";
import { d as ue, f as fe, e as be } from "./index-DuPuJ9LM.js";
import { c as J, d as K, a as ge } from "./ziwei-DHrjizXe.js";
const pe = [
  { term: "甲木", category: "干支", pinyin: "jiǎ mù", shortDesc: "阳木，位居十干之首，常取参天大木之象。", fullDesc: "甲为阳木。《滴天髓》以参天之木为喻，指出旺木得火而敷荣；春秋取用分别随原局气势而变。", classicSource: "《滴天髓·天干论·甲木》：“甲木参天，脱胎要火。”", relatedTerms: ["乙木", "阳木", "天干五合", "仁"] },
  { term: "乙木", category: "干支", pinyin: "yǐ mù", shortDesc: "阴木，象征花草藤萝、枝叶柔木。", fullDesc: "乙为阴木，古籍以柔木、藤萝为喻。《滴天髓》分别讨论得丙丁、系甲木及虚湿之地等组合。", classicSource: "《滴天髓·天干论·乙木》：“乙木虽柔，刲羊解牛。”", relatedTerms: ["甲木", "藤萝系甲", "阴木"] },
  { term: "丙火", category: "干支", pinyin: "bǐng huǒ", shortDesc: "阳火，传统常以烈火、日光取象。", fullDesc: "丙为阳火。《滴天髓》以猛烈之火论其与庚辛金、旺水及木火之势的不同关系；具体强弱和取用仍看组合。", classicSource: "《滴天髓·天干论·丙火》：“丙火猛烈，欺霜侮雪。”", relatedTerms: ["丁火", "壬水", "水火既济", "礼"] },
  { term: "丁火", category: "干支", pinyin: "dīng huǒ", shortDesc: "阴火，古籍取柔中有明之象。", fullDesc: "丁为阴火。《滴天髓》取柔中有明之象，并以秋冬得甲木为条件讨论其生扶。", classicSource: "《滴天髓·天干论·丁火》：“丁火柔中，内性昭融。”", relatedTerms: ["丙火", "阴火", "文明"] },
  { term: "戊土", category: "干支", pinyin: "wù tǔ", shortDesc: "阳土，传统常取山冈厚土之象。", fullDesc: "戊为阳土。《滴天髓》以固重、喜润恶燥论其气象，并指出坐寅或申时冲动根气的条件。", classicSource: "《滴天髓·天干论·戊土》：“戊土固重，既中且正。”", relatedTerms: ["己土", "厚德载物", "信"] },
  { term: "己土", category: "干支", pinyin: "jǐ tǔ", shortDesc: "阴土，古籍取卑湿蓄藏之象。", fullDesc: "己为阴土，古籍以田园湿土取象。《滴天髓》论其蓄藏与生木、纳水的关系，火金多少也有不同条件。", classicSource: "《滴天髓·天干论·己土》：“己土卑湿，中正蓄藏。”", relatedTerms: ["戊土", "田园之土"] },
  { term: "庚金", category: "干支", pinyin: "gēng jīn", shortDesc: "阳金，古籍取刚强带煞之象。", fullDesc: "庚为阳金。《滴天髓》以刚强带煞为喻，分别讨论得水、得火及土之燥湿的影响。", classicSource: "《滴天髓·天干论·庚金》：“庚金带煞，刚强为最。”", relatedTerms: ["辛金", "丁火", "义"] },
  { term: "辛金", category: "干支", pinyin: "xīn jīn", shortDesc: "阴金，古籍取温润清柔之象。", fullDesc: "辛为阴金。《滴天髓》取温润清柔之象，论及厚土埋金、水多秀金与寒热配合。", classicSource: "《滴天髓·天干论·辛金》：“辛金软弱，温润而清。”", relatedTerms: ["庚金", "壬水淘洗"] },
  { term: "壬水", category: "干支", pinyin: "rén shuǐ", shortDesc: "阳水，古籍取汪洋周流之象。", fullDesc: "壬为阳水。《滴天髓》以汪洋周流论之，同时分别讨论通根、透癸、从化等情形。", classicSource: "《滴天髓·天干论·壬水》：“壬水汪洋，能泄金气。”", relatedTerms: ["癸水", "戊土防洪", "智"] },
  { term: "癸水", category: "干支", pinyin: "guǐ shuǐ", shortDesc: "阴水，古籍取至弱而能化之象。", fullDesc: "癸为阴水。《滴天髓》以至弱、通达作比喻，后文论及合戊见火等化气条件。", classicSource: "《滴天髓·天干论·癸水》：“癸水至弱，达于天津。”", relatedTerms: ["壬水", "雨露之水"] },
  { term: "正官", category: "十神", pinyin: "zhèng guān", shortDesc: "克我而阴阳相配者，常用来表示约束、规范与职分。", fullDesc: "正官是克制日主且阴阳相配的十神。正官格重视财印相辅，以及伤官克官、官杀混杂等条件。", classicSource: "《子平真诠·论正官》：“官以克身，虽与七煞有别，终受彼制。”", relatedTerms: ["七杀", "官印相生", "伤官见官"] },
  { term: "七杀", category: "十神", pinyin: "qī shā", shortDesc: "克我而阴阳同性者，亦称偏官，取象于制约与压力。", fullDesc: "七杀又称偏官。其格局作用随日主强弱、制杀及化杀等配合而变。", classicSource: "《渊海子平·论七杀》：“夫七杀者，亦名偏官。”", relatedTerms: ["食神制杀", "杀印相生", "羊刃驾杀"] },
  { term: "正印", category: "十神", pinyin: "zhèng yìn", shortDesc: "生我而阴阳相配者，常取庇护、学识与资助之象。", fullDesc: "正印是生扶日主且阴阳相配的十神。印格须看印的根气、官星生印及财星坏印等配合。", classicSource: "《三命通会·卷六·论印绶》：“印绶者，乃五行生我之名。”", relatedTerms: ["偏印", "财星破印", "官印相生"] },
  { term: "偏印", category: "十神", pinyin: "piān yìn", shortDesc: "生我而阴阳同性者，亦称枭神，取象于偏向性的生扶。", fullDesc: "偏印与正印同属生我之神，阴阳关系不同。原典所论“倒食”着重偏印克制食神、影响食神生财的配合。", classicSource: "《渊海子平·论倒食》：“用食神亦忌见之。”", relatedTerms: ["枭神夺食", "直觉与偏门智慧"] },
  { term: "正财", category: "十神", pinyin: "zhèng cái", shortDesc: "我克而阴阳相配者，属财星，取象于可支配的资源。", fullDesc: "正财是日主所克且阴阳相配的十神。财格论中须看日主能否任财、食伤生财、比劫争财及财生官等条件。", classicSource: "《子平真诠·论财》：“财为我克，使用之物也，以能生官，所以为美。”", relatedTerms: ["偏财", "比劫夺财", "食伤生财"] },
  { term: "偏财", category: "十神", pinyin: "piān cái", shortDesc: "我克而阴阳同性者，属财星，传统称为众人之财。", fullDesc: "偏财是日主所克且阴阳同性的十神。传统将其与共享、流动的财源相联系，格局作用随财星旺衰、比劫及食伤等配置而变。", classicSource: "《渊海子平·论偏财》：“偏财者，乃众人之财也。”", relatedTerms: ["正财", "偏财格", "商机运作"] },
  { term: "食神", category: "十神", pinyin: "shí shén", shortDesc: "我生而阴阳同性者，属食伤，取象于日主的输出与生发。", fullDesc: "食神是日主所生且阴阳同性的十神。格局中可考察食神生财、食神制杀及偏印克食等组合。", classicSource: "《三命通会·卷六·论食神》：“食神一名寿星，一名爵星。”", relatedTerms: ["食神生财", "食神制杀", "寿星"] },
  { term: "伤官", category: "十神", pinyin: "shāng guān", shortDesc: "我生而阴阳相配者，属食伤，取象于日主的输出与表达。", fullDesc: "伤官是日主所生且阴阳相配的十神。伤官格须分辨见官、用财、配印等不同条件。", classicSource: "《渊海子平·论伤官》：“伤官者，我生彼之谓也；以阳见阴，阴见阳。”", relatedTerms: ["伤官见官", "伤官配印", "伤官生财"] },
  { term: "比肩", category: "十神", pinyin: "bǐ jiān", shortDesc: "与日主五行相同、阴阳同性者，属比劫。", fullDesc: "比肩与日主五行和阴阳属性均相同。传统格局论将其视作同类帮身或争财的一种因素，具体作用取决于日主强弱及财官配置。", relatedTerms: ["劫财", "比劫帮身", "同侪竞争"] },
  { term: "劫财", category: "十神", pinyin: "jié cái", shortDesc: "与日主五行相同、阴阳相配者，属比劫。", fullDesc: "劫财与日主五行相同而阴阳相配。传统论法既讨论同类帮身，也讨论争财，其作用随日主强弱和财星配置而变。", classicSource: "《渊海子平·论劫财》：“如乙见甲为劫财。”", relatedTerms: ["比肩", "羊刃", "比劫夺财"] },
  { term: "天乙贵人", category: "神煞", pinyin: "tiān yǐ guì rén", shortDesc: "八字神煞之一，传统取贵人扶助之象。", fullDesc: "天乙贵人按天干查相应地支，是传统八字神煞的贵人取象；具体解读结合四柱格局。", relatedTerms: ["太极贵人", "天德贵人", "吉神"] },
  { term: "文昌贵人", category: "神煞", pinyin: "wén chāng guì rén", shortDesc: "八字神煞之一，传统取文思与学业之象。", fullDesc: "文昌贵人按天干与地支关系查取，常用于文思、学业方面的传统取象；此条属于八字神煞体系。", relatedTerms: ["学堂词馆", "食神", "科名"] },
  { term: "驿马", category: "神煞", pinyin: "yì mǎ", shortDesc: "八字神煞之一，传统取行旅、迁动之象。", fullDesc: "驿马按三合局与所冲地支查取，传统用作行旅、迁动的象征；解读结合所临十神、旺衰与四柱关系。", relatedTerms: ["禄马交驰", "财禄夹马", "迁移"] },
  { term: "华盖", category: "神煞", pinyin: "huá gài", shortDesc: "八字神煞之一，传统取清静、专注之象。", fullDesc: "华盖按三合局墓库地支查取，因宝盖之象常与清静、宗教或艺术联系。", relatedTerms: ["孤辰寡宿", "艺术灵性"] },
  { term: "羊刃", category: "神煞", pinyin: "yáng rèn", shortDesc: "八字神煞之一，传统取刚强、竞争之象。", fullDesc: "阳刃古法以五阳干取刃：甲卯、丙戊午、庚酉、壬子；另有神煞查法兼取阴干刃位。格局论结合七杀、印绶及日主强弱等配合。", classicSource: "《渊海子平·论阳刃》：“如命中有刃，不可便言凶。”", relatedTerms: ["七杀", "羊刃驾杀", "帝旺"] },
  { term: "咸池（桃花）", category: "神煞", pinyin: "xián chí", shortDesc: "八字神煞之一，又称桃花，传统取情感与交际之象。", fullDesc: "咸池又称桃花，按三合局及沐浴之地等传统关系查取。古法将其与情感、交际联系。", relatedTerms: ["红鸾天喜", "沐浴", "艺术人缘"] },
  { term: "紫微星", category: "星曜", pinyin: "zǐ wēi xīng", shortDesc: "紫微斗数主星，属土，古籍称中天尊星、帝座。", fullDesc: "紫微星在传统斗数中取帝座之象。古籍重视其庙旺及辅弼、昌曲等会照条件。", classicSource: "《紫微斗数全书·卷一·问紫微所主若何》：“紫微属土，乃中天之尊星为帝座。”", relatedTerms: ["天府星", "君臣庆会", "北斗星系"] },
  { term: "天府星", category: "星曜", pinyin: "tiān fǔ xīng", shortDesc: "紫微斗数南斗主星，属土，传统取财库之象。", fullDesc: "天府星在斗数中属南斗，古籍将其与财帛、田宅、衣禄相联系，同时讨论会吉、受煞及所居宫位等条件。", classicSource: "《紫微斗数全书·卷一·问天府所主若何》：“天府属土，南斗主令第一星也。”", relatedTerms: ["紫微星", "府相朝垣", "南斗星系"] },
  { term: "生年四化", category: "格局", pinyin: "shēng nián sì huà", shortDesc: "紫微斗数依出生年干所定的化禄、化权、化科、化忌。", fullDesc: "生年四化由年干确定四类化曜，传统以化禄、化权、化科、化忌描述星曜作用的变化。解读结合实际化曜、落宫及会照。", relatedTerms: ["化禄", "化权", "化科", "化忌"] },
  { term: "三方四正", category: "宫位", pinyin: "sān fāng sì zhèng", shortDesc: "斗数中本宫、两处三合宫与对宫的合参范围。", fullDesc: "以某宫为本宫，连同两处三合宫和相对的对宫，合称三方四正。斗数中合参这些宫位的星曜及四化。", relatedTerms: ["对宫", "三合宫", "宫位会照"] },
  { term: "上升星座", category: "占星", pinyin: "shàng shēng xīng zuò", shortDesc: "出生时东方地平线与黄道的交点，其黄道位置对应上升星座。", fullDesc: "上升点（Ascendant）是黄道与当地东方地平线的交点；其黄经落入的黄道十二宫区段称为上升星座。象限分宫制多以上升点为第一宫宫头；整宫制以其所在区段的起点为第一宫宫头。", relatedTerms: ["天顶MC", "太阳星座", "月亮星座"] },
  { term: "天顶", category: "占星", pinyin: "tiān dǐng", shortDesc: "黄道与当地子午圈的上中天交点，常用于职业取象。", fullDesc: "天顶（Midheaven / Medium Coeli，MC）是黄道与当地子午圈的上中天交点，占星中常联系职业和公共角色。在普拉西德等象限分宫制中通常为第十宫宫头。", relatedTerms: ["上升点ASC", "第十宫", "职业成就"] },
  { term: "八宅游年", category: "风水", pinyin: "bā zhái yóu nián", shortDesc: "八宅风水中按宅卦推算八方游星的传统方法。", fullDesc: "八宅游年依宅卦推算生气、延年、天医、伏位、绝命、五鬼、六煞、祸害八种游星方位。传统将其分为四吉、四凶，用于宅内方位分析。", relatedTerms: ["本命卦", "生气", "延年", "天医", "伏位"] }
], X = {
  甲: "甲木",
  乙: "乙木",
  丙: "丙火",
  丁: "丁火",
  戊: "戊土",
  己: "己土",
  庚: "庚金",
  辛: "辛金",
  壬: "壬水",
  癸: "癸水"
};
function ze(e) {
  const t = /* @__PURE__ */ new Set();
  for (const i of e.dayStems)
    X[i] && t.add(X[i]);
  for (const i of e.tenGods) t.add(i);
  for (const i of e.shenshaNames)
    i === "咸池" || i === "桃花" ? t.add("咸池（桃花）") : t.add(i);
  return e.hasZiwei && (t.add("生年四化"), t.add("三方四正"), e.ziweiStars.includes("紫微") && t.add("紫微星"), e.ziweiStars.includes("天府") && t.add("天府星")), e.hasAstrolabe && (t.add("上升星座"), t.add("天顶")), e.hasBazhai && t.add("八宅游年"), pe.filter((i) => t.has(i.term));
}
const U = {
  overview: "综合命录总览",
  career: "事业与职业路径",
  wealth: "财富与资源配置",
  relationships: "情感与人际关系",
  family: "家庭与六亲结构",
  health: "身心状态与节律",
  timing: "岁运与阶段节奏"
};
function ye(e, t, i, n, m, r, c, o) {
  const h = (p, s) => {
    const u = (d) => s === "bazi" ? d.replace(/^【八字命盘】/u, "【八字命盘概况】") : s === "ziwei" ? d.replace(/^【紫微斗数】/u, "【紫微命盘概况】") : s === "astrolabe" ? d.replace(/^【西洋星盘本命】/u, "【西洋星盘概况】") : s === "qizheng" ? d.replace(/^【七政四余本命】/u, "【七政四余概况】") : s === "qimen-lifetime" ? d.replace(/^【奇门终身局基础盘】/u, "【奇门终身局概况】") : d, w = p.split(`

`).filter((d) => !(/^【(?:局势要点|任务|限制与任务|限制|问题)】/u.test(d) || s === "bazhai" && /未提供住宅坐山|缺少住宅方向/u.test(d) || o !== "full" && s === "ziwei" && (d.startsWith("【本命宫干四化】") || d.startsWith("【计算口径】")) || o !== "full" && s === "bazhai" && d.startsWith("【八方六亲归宫与门主灶布局指引】"))).map(u);
    return o === "full" ? w.join(`

`) : w.slice(0, 4).join(`

`);
  }, g = h(e.prompt.text, "bazi"), b = e.data.chart, z = o !== "full" && b && !g.includes("【格局组合与互制关系】") ? `【格局组合与互制关系】
${oe(ce({
    pillars: b.pillars,
    strength: b.strength,
    patternOverview: b.patternOverview,
    ordinaryPattern: b.ordinaryPattern,
    usefulGod: b.usefulGod
  }))}` : "", f = [
    { id: "bazi", title: "一、八字资料", markdown: z ? `${g}

${z}` : g }
  ];
  return t && f.push({ id: "ziwei", title: "二、紫微斗数资料", markdown: h(t.prompt.text, "ziwei") }), i && f.push({ id: "astrolabe", title: "三、西洋星盘资料", markdown: h(i.prompt.text, "astrolabe") }), n && f.push({ id: "bazhai", title: "四、八宅命卦资料", markdown: h(n.prompt.text, "bazhai") }), m && f.push({ id: "qizheng", title: "五、七政四余资料", markdown: h(m.prompt.text, "qizheng") }), r && f.push({ id: "qimen-lifetime", title: "六、奇门终身局资料", markdown: h(r.prompt.text, "qimen-lifetime") }), c.length && f.push({
    id: "omitted",
    title: "未计算项目与原因",
    markdown: c.map((p) => `- **${p.system}**：${p.reason}`).join(`
`)
  }), f;
}
async function ee(e, t, i) {
  var f, p, s, u, w, d, S, T, j, k;
  const n = [], m = await ne({
    question: t,
    ...e.birth ? { birth: e.birth } : {},
    ...e.birthRange ? { birthRange: e.birthRange } : {},
    ...e.gender ? { gender: e.gender } : {},
    ...e.referenceTime ? { referenceTime: e.referenceTime } : {},
    ...e.timelineYear !== void 0 ? { timelineYear: e.timelineYear } : {}
  });
  let r = null;
  ((f = e.include) == null ? void 0 : f.ziwei) === !1 ? n.push({ system: "紫微斗数", reason: "调用方已关闭紫微斗数。" }) : e.birth ? e.gender ? r = await de({
    question: t,
    birth: e.birth,
    gender: e.gender,
    ...e.referenceTime ? { referenceTime: e.referenceTime } : {},
    ...e.ziweiRules ? { rules: e.ziweiRules } : {}
  }) : n.push({ system: "紫微斗数", reason: "未提供性别，无法排定紫微大限顺逆。" }) : n.push({ system: "紫微斗数", reason: "仅提供 birthRange 时暂不直接组装紫微盘面，请改用 ziwei。" });
  let c = null;
  ((p = e.include) == null ? void 0 : p.astrolabe) === !1 ? n.push({ system: "西洋星盘", reason: "调用方已关闭西洋星盘。" }) : !e.birth || e.birth.clock.kind !== "exact" ? n.push({ system: "西洋星盘", reason: "未提供精确时分秒出生资料，不以候选首秒或中点冒充确定本命盘。" }) : e.birth.calendar === "lunar" ? n.push({ system: "西洋星盘", reason: "当前仅对公历精确出生直接组装西洋星盘。" }) : e.location ? e.birth.timezone === void 0 && !e.birth.timeZoneId ? n.push({ system: "西洋星盘", reason: "未提供固定时区偏移或 IANA 时区，无法组装西洋星盘。" }) : c = await ae({
    question: t,
    birth: {
      year: e.birth.year,
      month: e.birth.month,
      day: e.birth.day,
      hour: e.birth.clock.hour,
      minute: e.birth.clock.minute,
      second: e.birth.clock.second,
      latitude: e.location.latitude,
      longitude: e.location.longitude,
      ...e.birth.timezone !== void 0 ? { timezone: e.birth.timezone } : {},
      ...e.birth.timeZoneId ? { timeZoneId: e.birth.timeZoneId } : {},
      ...e.location.locationName ? { locationName: e.location.locationName } : {},
      ...e.birth.timeStandard === "true-solar" ? { useTrueSolarTime: !0 } : {}
    }
  }, i) : n.push({ system: "西洋星盘", reason: "未提供出生地经纬度，无法计算西洋星盘宫位与四轴。" });
  let o = null;
  ((s = e.include) == null ? void 0 : s.bazhai) === !1 ? n.push({ system: "八宅命卦", reason: "调用方已关闭八宅命卦。" }) : e.birth ? e.gender ? e.birth.calendar === "lunar" ? n.push({ system: "八宅命卦", reason: "命卦立春换年按公历出生资料核对；当前未直接换算农历。" }) : o = ie({
    question: t,
    person: {
      kind: "birth",
      year: e.birth.year,
      month: e.birth.month,
      day: e.birth.day,
      gender: e.gender,
      ...e.birth.clock.kind === "exact" ? { clock: { hour: e.birth.clock.hour, minute: e.birth.clock.minute, second: e.birth.clock.second } } : {},
      ...e.birth.timezone !== void 0 ? { timezone: e.birth.timezone } : {},
      ...e.birth.timeZoneId ? { timeZoneId: e.birth.timeZoneId } : {}
    },
    ...e.house ? { house: e.house } : {}
  }) : n.push({ system: "八宅命卦", reason: "未提供性别，无法计算八宅命卦。" }) : n.push({ system: "八宅命卦", reason: "仅提供 birthRange 时不推断单一年份命卦。" });
  let h = null;
  (((u = e.include) == null ? void 0 : u.qizheng) === !0 || ((w = e.include) == null ? void 0 : w.all) === !0 && ((d = e.include) == null ? void 0 : d.qizheng) !== !1) && (!e.birth || e.birth.clock.kind !== "exact" ? n.push({ system: "七政四余", reason: "未提供精确时分秒出生资料，无法直接排定七政四余本命盘。" }) : e.birth.calendar === "lunar" ? n.push({ system: "七政四余", reason: "当前仅对公历精确出生直接组装七政四余。" }) : e.location ? e.birth.timezone === void 0 && !e.birth.timeZoneId ? n.push({ system: "七政四余", reason: "未提供固定时区偏移或 IANA 时区，无法组装七政四余。" }) : h = await he({
    question: t,
    birth: {
      year: e.birth.year,
      month: e.birth.month,
      day: e.birth.day,
      hour: e.birth.clock.hour,
      minute: e.birth.clock.minute,
      second: e.birth.clock.second,
      latitude: e.location.latitude,
      longitude: e.location.longitude,
      ...e.birth.timezone !== void 0 ? { timezone: e.birth.timezone } : {},
      ...e.birth.timeZoneId ? { timeZoneId: e.birth.timeZoneId } : {},
      ...e.location.locationName ? { locationName: e.location.locationName } : {}
    },
    ...e.referenceTime ? { flow: { kind: "year", year: new Date(Date.parse(e.referenceTime)).getUTCFullYear() } } : {}
  }) : n.push({ system: "七政四余", reason: "未提供出生地经纬度，无法计算七政四余命度与宫位。" }));
  let b = null;
  if (((S = e.include) == null ? void 0 : S.qimenLifetime) === !0 || ((T = e.include) == null ? void 0 : T.all) === !0 && ((j = e.include) == null ? void 0 : j.qimenLifetime) !== !1)
    if (!e.birth || e.birth.clock.kind !== "exact")
      n.push({ system: "奇门终身局", reason: "未提供精确时分秒出生资料，无法直接排定奇门终身局。" });
    else {
      const { clock: D, ...F } = e.birth;
      b = await me({
        question: t,
        birth: {
          ...F,
          hour: D.hour,
          minute: D.minute,
          second: D.second
        },
        ...e.gender ? { gender: e.gender } : {}
      }, (k = e.referenceTime) != null ? k : (/* @__PURE__ */ new Date()).toISOString());
    }
  return { baziResult: m, ziweiResult: r, astrolabeResult: c, bazhaiResult: o, qizhengResult: h, qimenLifetimeResult: b, omitted: n };
}
function we(e, t) {
  var z, f, p, s, u, w, d, S, T, j, k, D, F, q, C, Z, M, G, L, P, B, l, R, $, _, v, Q, E, N, A, I, y;
  const i = e.baziResult.data.chart, n = (z = e.ziweiResult) == null ? void 0 : z.data, m = n && !("unknown" in n) ? n : null, r = (p = (f = e.astrolabeResult) == null ? void 0 : f.data) != null ? p : null, c = (u = (s = e.bazhaiResult) == null ? void 0 : s.data) != null ? u : null, o = (d = (w = e.qizhengResult) == null ? void 0 : w.data) != null ? d : null, h = (T = (S = e.qimenLifetimeResult) == null ? void 0 : S.data) != null ? T : null, g = i && m ? be(i, m) : null, b = [
    {
      id: "temperament",
      label: "本命心性与能量分布",
      baziFocus: i ? `日主${i.pillars.day.gan}${i.pillars.day.stemElement}（旺衰${i.strength.status}，格局${i.patternOverview.pattern}，主用${i.usefulGod.useful}）` : "出生时段未定（见各候选四柱与用神方向）",
      ziweiFocus: m ? `命宫${m.natal.soulBranch}（${((j = m.natal.palaces.find((a) => a.name === "命宫")) == null ? void 0 : j.majorStars.map((a) => a.name).join("、")) || "无主星"}）、身宫${m.natal.bodyBranch}、${m.natal.fiveElementsClass}` : null,
      astrolabeFocus: r ? `太阳${(D = (k = r.points.find((a) => a.id === "sun")) == null ? void 0 : k.sign) != null ? D : ""}、月亮${(q = (F = r.points.find((a) => a.id === "moon")) == null ? void 0 : F.sign) != null ? q : ""}、上升${(Z = (C = r.angles.find((a) => a.id === "asc")) == null ? void 0 : C.sign) != null ? Z : ""}；四元素分布${r.distributions.elements.map((a) => `${a.label}${a.members.length}`).join("/")}` : null,
      qizhengFocus: o ? `命宫${(G = (M = o.twelvePalaces.find((a) => a.palace === "命宫")) == null ? void 0 : M.signBranch) != null ? G : ""}宫（命主${o.mingZhu}，度主${o.mingDu.duZhu}）` : null,
      qimenFocus: h != null && h.baseChart ? `${h.baseChart.isYangDun ? "阳遁" : "阴遁"}${h.baseChart.juShu}局（值符${h.baseChart.zhiFu}、值使${h.baseChart.zhiShi}）` : null,
      bazhaiFocus: c ? `命卦${c.mingPalaces.map((a) => `${a.gua}卦`).join(" / ")}` : null
    },
    {
      id: "career-wealth",
      label: "事业与财富通道",
      baziFocus: i ? `月柱${i.pillars.month.ganZhi}（${i.pillars.month.tenGod}）、时柱${i.pillars.hour.ganZhi}（${i.pillars.hour.tenGod}）；喜用五行${i.usefulGod.favorableWuxing.join("、") || "待定"}` : "需先确定出生时辰以核对时柱与最终用神落位",
      ziweiFocus: m ? `官禄宫（${((L = m.natal.palaces.find((a) => a.name === "官禄")) == null ? void 0 : L.majorStars.map((a) => a.name).join("、")) || "借对宫"}）、财帛宫（${((P = m.natal.palaces.find((a) => a.name === "财帛")) == null ? void 0 : P.majorStars.map((a) => a.name).join("、")) || "借对宫"}）` : null,
      astrolabeFocus: r ? `天顶${(l = (B = r.angles.find((a) => a.id === "mc")) == null ? void 0 : B.sign) != null ? l : ""}；第10宫星体：${r.points.filter((a) => a.house === 10).map((a) => a.name).join("、") || "无"}；第2宫星体：${r.points.filter((a) => a.house === 2).map((a) => a.name).join("、") || "无"}` : null,
      qizhengFocus: o ? "参考七政官禄宫/财帛宫星曜躔度与恩难" : null,
      qimenFocus: h != null && h.stages ? `终身局分 ${h.stages.length} 个阶段（详见奇门终身局分节）` : null,
      bazhaiFocus: c ? `生气方：${c.mingPalaces.map((a) => {
        var O, Y;
        return (Y = (O = a.palaces.find((H) => H.label === "生气")) == null ? void 0 : O.direction) != null ? Y : "";
      }).join("/")}；延年方：${c.mingPalaces.map((a) => {
        var O, Y;
        return (Y = (O = a.palaces.find((H) => H.label === "延年")) == null ? void 0 : O.direction) != null ? Y : "";
      }).join("/")}` : null
    },
    {
      id: "relationships",
      label: "情感与合作结构",
      baziFocus: i ? `日支夫妻宫${i.pillars.day.zhi}（藏${i.pillars.day.hiddenStems.map((a) => `${a.stem}${a.tenGod}`).join("、")}）` : `日支候选：${($ = (R = e.baziResult.data.unknown) == null ? void 0 : R.possible.day.map((a) => a[1]).join("、")) != null ? $ : "跨日界多候选"}`,
      ziweiFocus: m ? `夫妻宫（${((_ = m.natal.palaces.find((a) => a.name === "夫妻")) == null ? void 0 : _.majorStars.map((a) => a.name).join("、")) || "借对宫"}）、福德宫（${((v = m.natal.palaces.find((a) => a.name === "福德")) == null ? void 0 : v.majorStars.map((a) => a.name).join("、")) || "借对宫"}）` : null,
      astrolabeFocus: r ? `下降点${(E = (Q = r.angles.find((a) => a.id === "desc")) == null ? void 0 : Q.sign) != null ? E : ""}；金星${(A = (N = r.points.find((a) => a.id === "venus")) == null ? void 0 : N.sign) != null ? A : ""}（第${(y = (I = r.points.find((a) => a.id === "venus")) == null ? void 0 : I.house) != null ? y : ""}宫）、第7宫星体：${r.points.filter((a) => a.house === 7).map((a) => a.name).join("、") || "无"}` : null,
      qizhengFocus: o ? "参考七政夫妻宫主星与难星照临" : null,
      qimenFocus: null,
      bazhaiFocus: null
    }
  ];
  return {
    topic: t,
    topicLabel: U[t],
    dimensions: b,
    baziZiweiCorroboration: g,
    note: "跨体系对照将八字干支、紫微宫星、西洋黄道宫位与八宅方位的同题观察点并列整理；不同体系推演逻辑独立，不作机械加权打分。"
  };
}
function $e(e) {
  var o, h, g, b, z, f, p;
  const t = e.baziResult.data, i = t.chart ? [t.chart.pillars.day.gan] : [...new Set((h = (o = t.unknown) == null ? void 0 : o.segments.map((s) => s.pillars.day.gan)) != null ? h : [])], n = t.chart ? t.chart.natalFacts.tenGodDistribution.filter((s) => s.visible.length || s.hidden.length).map((s) => s.tenGod) : [...new Set((b = (g = t.unknown) == null ? void 0 : g.segments.flatMap((s) => s.natalFacts.tenGodDistribution.filter((u) => u.visible.length || u.hidden.length).map((u) => u.tenGod))) != null ? b : [])], m = t.chart ? [...t.chart.shensha.global.map((s) => s.name), ...t.chart.shensha.entries.map((s) => s.name)] : [...new Set((f = (z = t.unknown) == null ? void 0 : z.segments.flatMap((s) => [...s.shensha.global.map((u) => u.name), ...s.shensha.entries.map((u) => u.name)])) != null ? f : [])], r = (p = e.ziweiResult) == null ? void 0 : p.data, c = r ? "unknown" in r ? [...new Set(r.unknown.candidates.flatMap((s) => W(s.chart.natal.palaces)))] : W(r.natal.palaces) : [];
  return ze({
    dayStems: i,
    tenGods: n,
    shenshaNames: m,
    ziweiStars: c,
    hasZiwei: !!e.ziweiResult,
    hasAstrolabe: !!e.astrolabeResult,
    hasBazhai: !!e.bazhaiResult
  });
}
function V(e, t, i, n) {
  var d, S, T, j, k, D, F, q, C, Z, M, G, L, P, B;
  const m = (d = n == null ? void 0 : n.detailMode) != null ? d : "compact", r = (S = n == null ? void 0 : n.topic) != null ? S : "overview", c = ye(
    t.baziResult,
    t.ziweiResult,
    t.astrolabeResult,
    t.bazhaiResult,
    t.qizhengResult,
    t.qimenLifetimeResult,
    t.omitted,
    m
  ), o = we(t, r), h = $e(t), g = ue({
    bazi: t.baziResult.data,
    ziwei: (T = t.ziweiResult) == null ? void 0 : T.data,
    astrolabe: (j = t.astrolabeResult) == null ? void 0 : j.data,
    qizheng: (k = t.qizhengResult) == null ? void 0 : k.data
  }), b = [
    `【跨体系同题合参对照（${o.topicLabel}）】`,
    ...o.dimensions.map((l) => [
      `- **${l.label}**：`,
      `  - 八字：${l.baziFocus}`,
      ...l.ziweiFocus ? [`  - 紫微：${l.ziweiFocus}`] : [],
      ...l.astrolabeFocus ? [`  - 西洋星盘：${l.astrolabeFocus}`] : [],
      ...l.qizhengFocus ? [`  - 七政四余：${l.qizhengFocus}`] : [],
      ...l.qimenFocus ? [`  - 奇门终身局：${l.qimenFocus}`] : [],
      ...l.bazhaiFocus ? [`  - 八宅命卦：${l.bazhaiFocus}`] : []
    ].join(`
`)),
    ...o.baziZiweiCorroboration ? [fe(o.baziZiweiCorroboration)] : [],
    ...g.formattedText ? [g.formattedText] : []
  ].join(`
`), z = m === "full" && h.length ? `【盘面命中核心术语释义（共 ${h.length} 条）】
${h.map((l) => `- **${l.term}**（${l.category}）：${l.shortDesc}${l.classicSource ? ` ${l.classicSource}` : ""}`).join(`
`)}` : "", f = ["# 命录综合资料", ...c.map((l) => `## ${l.title}

${l.markdown}`)].join(`

`), p = n != null && n.includeClassics ? (() => {
    var E, N, A, I;
    const l = t.baziResult.data, R = l.chart ? J(l.chart.pillars.day.gan, l.chart.ordinaryPattern.candidate) : (N = (E = l.unknown) == null ? void 0 : E.segments.flatMap((y) => J(y.pillars.day.gan, y.ordinaryPattern.candidate))) != null ? N : [], $ = (A = t.ziweiResult) == null ? void 0 : A.data, _ = $ ? "unknown" in $ ? $.unknown.candidates.flatMap((y) => K(W(y.chart.natal.palaces))) : K(W($.natal.palaces)) : [], v = (I = t.bazhaiResult) == null ? void 0 : I.data, Q = v ? ge([
      ...v.mingPalaces.flatMap((y) => y.palaces.map((a) => a.label)),
      ...v.housePalaces.flatMap((y) => y.starPalaces.map((a) => a.label))
    ]) : [];
    return se(
      le([...R, ..._, ...Q]),
      "典籍片段"
    );
  })() : "", s = e.location && e.location.latitude < 0 ? (() => {
    const l = t.baziResult.data.chart, R = l == null ? void 0 : l.pillars.month.zhi, $ = R ? te(R) : null;
    return `出生地位于南半球（纬度 ${e.location.latitude}°）：八字主盘仍按全球统一节气（太阳黄经）起${R ? `${R}月` : "月令"}；若按南半球寒暖季节反推调候派参看，对应季节月令约为${$ ? `${$}月` : "对冲六合节令"}，仅作流派对照附注。`;
  })() : void 0, u = re("minglu", {
    bazi: t.baziResult.data,
    ziwei: (F = (D = t.ziweiResult) == null ? void 0 : D.data) != null ? F : null,
    astrolabe: (C = (q = t.astrolabeResult) == null ? void 0 : q.data) != null ? C : null,
    crossResonance: g
  }, i), w = [
    `【命录综合资料（V2 聚合）】
${e.gender === "male" ? "性别：乾造（男）；" : e.gender === "female" ? "性别：坤造（女）；" : ""}主题：${U[r]}；详略：${m === "full" ? "完整" : "精简"}。`,
    u.length ? `【局势要点】
${u.join(`
`)}` : "",
    ...s ? [`【南半球节令对照说明】
${s}`] : [],
    b,
    ...c.map((l) => `【${l.title}】
${l.markdown}`),
    z,
    p,
    `【任务】
围绕「${U[r]}」分开陈述各已计算体系的盘面依据、成立条件与资料缺口；未计算项目不得凭空补造。

【问题】
${i}`
  ].filter(Boolean).join(`

`);
  return {
    data: {
      input: e,
      bazi: t.baziResult.data,
      ziwei: (M = (Z = t.ziweiResult) == null ? void 0 : Z.data) != null ? M : null,
      astrolabe: (L = (G = t.astrolabeResult) == null ? void 0 : G.data) != null ? L : null,
      bazhai: (B = (P = t.bazhaiResult) == null ? void 0 : P.data) != null ? B : null,
      ...t.qizhengResult ? { qizheng: t.qizhengResult.data } : {},
      ...t.qimenLifetimeResult ? { qimenLifetime: t.qimenLifetimeResult.data } : {},
      omitted: t.omitted,
      crossSynthesis: o,
      ...s ? { southernHemisphereNote: s } : {},
      matchedGlossary: h,
      sections: c,
      markdown: f
    },
    prompt: { text: w }
  };
}
async function Ze(e, t) {
  const { question: i, currentTime: n, prompt: m, ...r } = e, c = await ee(r, i, t), o = V(r, c, i, m), h = [
    "八字",
    ...c.ziweiResult ? ["紫微"] : [],
    ...c.astrolabeResult ? ["西洋星盘"] : [],
    ...c.bazhaiResult ? ["八宅"] : []
  ];
  return {
    data: o.data,
    summary: {
      title: "命录综合资料",
      tags: h,
      lines: [
        `已聚合：${h.join("、")}`,
        ...c.omitted.length ? [`未计算：${c.omitted.map((g) => g.system).join("、")}`] : []
      ]
    },
    prompt: o.prompt
  };
}
async function Me(e, t, i, n, m) {
  const r = await ee(t, i, m), c = V(t, r, i, n).data;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("命录结果格式无效。");
  const o = e;
  if (!x(o.input, c.input) || !x(o.bazi, c.bazi) || !x(o.ziwei, c.ziwei) || !x(o.astrolabe, c.astrolabe, 1e-9) || !x(o.bazhai, c.bazhai) || !x(o.omitted, c.omitted) || !x(o.matchedGlossary, c.matchedGlossary))
    throw new Error("命录结果与保存的出生资料不一致。");
  return V(t, r, i, n).prompt;
}
export {
  Ze as minglu,
  Me as promptForSavedMinglu
};
