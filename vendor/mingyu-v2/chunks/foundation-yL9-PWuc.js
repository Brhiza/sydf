import { b, s as f, r as v } from "./calendar-B2sdi6Qs.js";
import { a as u, d as g } from "./civil-time-2-bieQ7Z.js";
import { r as w } from "./birth-time-B877_aEw.js";
import { t as k, a as E } from "./index-DuPuJ9LM.js";
import { b as y } from "./palaces-DRPf0kxr.js";
const I = { 1: "坎", 2: "坤", 3: "震", 4: "巽", 6: "乾", 7: "兑", 8: "艮", 9: "离" }, h = (e) => {
  if (!k.includes(e)) throw new Error("命卦须为八卦之一。");
  return "坎离震巽".includes(e) ? "东四" : "西四";
};
function S(e, o) {
  if (!Number.isSafeInteger(e) || e < 0 || e > 9999 || !["male", "female"].includes(o)) throw new Error("命卦需要有效年份和性别。");
  const a = ((o === "male" ? 11 - e % 9 : 4 + e % 9) - 1 + 9) % 9 + 1, r = a === 5 ? o === "male" ? 2 : 8 : a, t = I[r];
  return { year: e, gender: o, number: r, gua: t, group: h(t) };
}
const P = {
  生气: ["贪狼", "木"],
  延年: ["武曲", "金"],
  天医: ["巨门", "土"],
  伏位: ["左辅", "木"],
  绝命: ["破军", "金"],
  五鬼: ["廉贞", "火"],
  六煞: ["文曲", "水"],
  祸害: ["禄存", "土"]
}, A = { 坎: "水", 艮: "土", 震: "木", 巽: "木", 离: "火", 坤: "土", 兑: "金", 乾: "金" }, C = {
  乾: { familyRole: "老父/长辈尊长", houseBranch: "戌乾亥", bodyParts: "首、骨、肺、大肠", element: "金" },
  坤: { familyRole: "老母/主妇", houseBranch: "未坤申", bodyParts: "腹、脾胃、肌肉", element: "土" },
  震: { familyRole: "长男/长房", houseBranch: "甲卯乙", bodyParts: "足、肝胆、筋脉", element: "木" },
  巽: { familyRole: "长女/长房女", houseBranch: "辰巽巳", bodyParts: "股、胆气、呼吸神经", element: "木" },
  坎: { familyRole: "中男/二房", houseBranch: "壬子癸", bodyParts: "耳、肾、泌尿血液", element: "水" },
  离: { familyRole: "中女/二房女", houseBranch: "丙午丁", bodyParts: "目、心、小肠心血管", element: "火" },
  艮: { familyRole: "少男/三房", houseBranch: "丑艮寅", bodyParts: "手、背、鼻、脾胃", element: "土" },
  兑: { familyRole: "少女/三房女", houseBranch: "庚酉辛", bodyParts: "口舌、齿咽、肺支气管", element: "金" }
}, D = {
  生气: { rank: "上吉（第一吉星）", domain: "生发活力、科名功名、添丁创富", layoutAdvice: "宜设大门、书房、办公位或主卧，灶口朝向此方主生发" },
  延年: { rank: "上吉（第二吉星）", domain: "婚姻和睦、人际贵人、健康寿考、守成聚财", layoutAdvice: "最宜设夫妻主卧、大门、客厅核心区，利感情稳定与解厄" },
  天医: { rank: "次吉（第三吉星）", domain: "祛病康健、贵人扶助、稳健财禄", layoutAdvice: "宜设长辈房、卧室、厨房灶口朝向（病者尤为适宜）" },
  伏位: { rank: "小吉（第四吉星）", domain: "平顺守旧、静思蓄势、小富安稳", layoutAdvice: "宜设静室、书房或次卧，主守成不主突进" },
  绝命: { rank: "大凶（第一凶星）", domain: "决裂耗损、意外伤病、竞争退败", layoutAdvice: "忌开门或设主卧，宜设卫生间、储物间镇压（凶方宜压）" },
  五鬼: { rank: "大凶（第二凶星）", domain: "口舌官非、虚惊火烛、是非暗耗", layoutAdvice: "忌设大门、主卧或厨房火灶，宜作库房或保持整洁静置" },
  六煞: { rank: "次凶（第三凶星）", domain: "桃花纠葛、情绪烦乱、肠胃水厄", layoutAdvice: "忌设夫妻房或正门，宜设洗手间、排水区以水泄化" },
  祸害: { rank: "小凶（第四凶星）", domain: "日常口角、琐碎争执、慢性疲乏", layoutAdvice: "忌作主卧或核心会客区，宜作次要通道、楼梯或杂物间" }
};
function G(e) {
  return y(e).map((o) => {
    const [a, r] = P[o.label], t = A[o.gua], m = r === t ? "星与宫比和" : f(r, t) ? "星生宫" : f(t, r) ? "宫生星" : v(r, t) ? "星克宫" : "宫克星";
    return { gua: o.gua, direction: o.direction, label: o.label, star: a, starElement: r, palaceElement: t, relation: m };
  });
}
function N(e, o) {
  const a = E(o), r = h(e), t = h(a), m = y(e), s = y(a);
  return {
    mingGua: e,
    mingGroup: r,
    sitMountain: o,
    houseGua: a,
    houseGroup: t,
    match: r === t ? "同组" : "异组",
    directions: m.map((n, l) => ({ gua: n.gua, direction: n.direction, ming: n.label, house: s[l].label, mingLuck: n.luck, houseLuck: s[l].luck }))
  };
}
function U(e) {
  var l;
  if (!Number.isInteger(e.year) || e.year < 1900 || e.year > 2100) throw new Error("出生年份须在 1900 至 2100 之间。");
  if (e.month === void 0 != (e.day === void 0) || e.clock && e.month === void 0) throw new Error("出生月日须同时提供，出生时刻须提供完整日期。");
  if (e.month === void 0 || e.day === void 0) {
    if (e.timezone !== void 0 || e.timeZoneId !== void 0) throw new Error("仅有年份时不接受时区设置。");
    return { years: [e.year - 1, e.year], status: "交界双候选", rule: "未提供出生月日，列出立春前后年份候选。" };
  }
  const o = b.fromIndex(e.year, 3).getJulianDay().getSolarTime(), a = u(o.getYear(), o.getMonth() - 1, o.getDay(), o.getHour() - 8, o.getMinute(), o.getSecond());
  if (e.clock)
    return { years: [w({ year: e.year, month: e.month, day: e.day, ...e.clock, timezone: e.timezone, timeZoneId: e.timeZoneId }).utcTimestamp < a ? e.year - 1 : e.year], status: "已核定", boundary: a, rule: "按实际出生瞬时与立春瞬时比较。" };
  if (e.timeZoneId && e.timezone !== void 0) throw new Error("仅提供出生日期时不能同时按固定偏移筛选 IANA 时区，请提供精确时刻。");
  const r = (l = e.timezone) != null ? l : e.timeZoneId ? void 0 : 8, t = g({ year: e.year, month: e.month, day: e.day, timezone: r, timeZoneId: e.timeZoneId }).utcTimestamp, m = u(e.year, e.month - 1, e.day);
  let s;
  for (let c = 1; c <= 3; c++) {
    const i = new Date(m + c * 864e5);
    try {
      s = g({ year: i.getUTCFullYear(), month: i.getUTCMonth() + 1, day: i.getUTCDate(), timezone: r, timeZoneId: e.timeZoneId }).utcTimestamp;
      break;
    } catch (d) {
      if (!(d instanceof Error) || !d.message.includes("整日不存在")) throw d;
    }
  }
  if (s === void 0 || s <= t) throw new Error("无法确定出生当地日的完整范围。");
  const n = t < a && s > a ? [e.year - 1, e.year] : [s <= a ? e.year - 1 : e.year];
  return { years: n, status: n.length > 1 ? "交界双候选" : "已核定", boundary: a, rule: "按当地公历日与立春瞬时比较；跨立春时保留两种候选。" };
}
export {
  D as a,
  U as b,
  N as c,
  h as g,
  S as m,
  G as s,
  C as t
};
