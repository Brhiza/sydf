import { c as I, g as x, v as b, E as g } from "./calendar-B2sdi6Qs.js";
import { g as k, a as p } from "./rules-C8wSpAYV.js";
const y = /* @__PURE__ */ new Set(["甲辰", "乙巳", "丙申", "丁亥", "戊戌", "己丑", "庚辰", "辛巳", "壬申", "癸亥"]), B = /* @__PURE__ */ new Set([3, 7, 13, 18, 22, 27]), O = /* @__PURE__ */ new Set(["1-13", "2-11", "3-9", "4-7", "5-5", "6-3", "7-1", "7-29", "8-27", "9-25", "10-23", "11-21", "12-19"]);
function D(s, n, r) {
  const e = Math.abs(s), o = [];
  return y.has(r) && o.push({ name: "十恶大败", luck: "凶", source: "tongshu-folk" }), B.has(n) && o.push({ name: "三娘煞", luck: "凶", source: "tongshu-folk" }), O.has(`${e}-${n}`) && o.push({ name: "杨公忌", luck: "凶", source: "tongshu-folk" }), o;
}
const _ = /* @__PURE__ */ new Set(["十恶大败", "三娘煞", "杨公忌"]);
function T(s) {
  return _.has(s) ? "tongshu-folk" : "xiejibianfang";
}
function E(s, n) {
  const r = x(s[1]);
  if (r < 0) throw new Error(`月柱无效：${s}`);
  const e = (r - 2 + 12) % 12, o = b(n), l = n[0], c = n[1], i = x(c), h = {
    天德: ["丁", null, "壬", "辛", null, "甲", "癸", null, "丙", "乙", null, "庚"][e],
    天德合: ["壬", null, "丁", "丙", null, "己", "戊", null, "辛", "庚", null, "乙"][e],
    月德: ["丙", "甲", "壬", "庚"][e % 4],
    月德合: ["辛", "己", "丁", "乙"][e % 4],
    月恩: ["丙", "丁", "庚", "己", "戊", "辛", "壬", "癸", "庚", "乙", "甲", "辛"][e],
    月空: ["壬", "庚", "丙", "甲"][e % 4]
  }, t = Object.fromEntries(
    Object.entries(h).map(([a, d]) => [a, l === d])
  ), u = Math.floor(e / 3), m = {
    时德: "午辰子寅"[u],
    守日: "辰未戌丑"[u],
    相日: "巳申亥寅"[u],
    四击: "戌丑辰未"[u],
    九空: "辰丑戌未"[e % 4],
    五富: "亥寅巳申"[e % 4],
    生气: g[e],
    普护: "申寅酉卯戌辰亥巳子午丑未"[e],
    福生: "酉卯戌辰亥巳子午丑未寅申"[e],
    玉宇: "卯酉辰戌巳亥午子未丑申寅"[e],
    金堂: "辰戌巳亥午子未丑申寅酉卯"[e],
    天仓: "寅丑子亥戌酉申未午巳辰卯"[e],
    天巫: g[(e + 4) % 12],
    福德: g[(e + 4) % 12],
    阳德: "戌子寅辰午申"[e % 6],
    阴德: "酉未巳卯丑亥"[e % 6],
    解神: "申戌子寅辰午"[Math.floor(e / 2)],
    时阳: g[e],
    时阴: g[(e + 6) % 12],
    玉堂: "未酉亥丑卯巳"[e % 6],
    金匮: "辰午申戌子寅"[e % 6],
    血支: g[(e + 1) % 12],
    血忌: "丑未寅申卯酉辰戌巳亥午子"[e],
    天刑: "寅辰午申戌子"[e % 6],
    白虎: "午申戌子寅辰"[e % 6],
    天牢: "申戌子寅辰午"[e % 6],
    朱雀: "卯巳未酉亥丑"[e % 6],
    勾陈: "亥丑卯巳未酉"[e % 6],
    天贼: "丑子亥戌酉申未午巳辰卯寅"[e],
    致死: "酉午卯子"[e % 4],
    月虚: "丑戌未辰"[e % 4],
    小耗: g[(e + 7) % 12],
    归忌: "丑寅子"[e % 3],
    土符: "丑巳酉寅午戌卯未亥辰申子"[e],
    土府: s[1],
    地火: "戌酉申未午巳辰卯寅丑子亥"[e],
    天吏: "酉午卯子"[e % 4],
    小时: s[1],
    大煞: "戌巳午未寅卯辰亥子丑申酉"[e],
    劫煞: "亥申巳寅"[e % 4],
    死神: g[(e + 5) % 12],
    游祸: "巳寅亥申"[e % 4],
    天火: "子酉午卯"[e % 4],
    灾煞: "子酉午卯"[e % 4],
    三丧: "辰未戌丑"[u],
    天符: "戌子寅辰午申"[e % 6],
    河魁: "亥午丑申卯戌巳子未寅酉辰"[e]
  };
  for (const [a, d] of Object.entries(m))
    t[a] = c === d;
  t.月厌 = i === (10 - e + 12) % 12, t.六合 = (13 - r) % 12 === i, t.五合 = "寅卯".includes(c), t.除神 = "申酉".includes(c), t.五虚 = ["巳酉丑", "申子辰", "亥卯未", "寅午戌"][u].includes(c), t.鸣吠 = c === "酉" || "午申".includes(c) && "甲丙庚壬".includes(l), t.鸣吠对 = c === "子" && "丙庚壬".includes(l) || c === "寅" && "甲丙庚壬".includes(l) || c === "卯" && "乙丁辛癸".includes(l), t.月刑 = c === [..."巳子辰申午丑寅酉未亥卯戌"][e], t.天恩 = o < 5 || o >= 15 && o < 20 || o >= 45 && o < 50;
  const f = [
    "丙丁己庚辛",
    "乙丙丁己庚",
    "甲乙丙丁己",
    "甲乙丙丁戊",
    "甲乙丙戊癸",
    "甲乙戊壬癸",
    "甲乙戊壬癸",
    "甲戊辛壬癸",
    "戊庚辛壬癸",
    "己庚辛壬癸",
    "丁己庚辛壬",
    "丙丁己庚辛"
  ];
  t.不将 = f[e].includes(l) && (i + e + 1) % 12 < 5, t.大会 = ["甲戌", "乙酉", "", "", "丙午", "丁巳", "庚辰", "辛卯", "", "", "壬子", "癸亥"][e] === n, t.阳破阴冲 = e === 5 && n === "癸丑" || e === 11 && n === "丁未", t.八专 = ["甲寅", "丁未", "己未", "庚申", "癸丑"].includes(n), t.重日 = "巳亥".includes(c), t.四离 = !1, t.阳错阴冲 = !1, t.成日 = !1, t.解除 = !1, t.孤辰 = [
    "",
    "",
    "戊申庚申壬申",
    "己未辛未癸未",
    "",
    "",
    "",
    "",
    "甲寅丙寅戊寅",
    "乙丑丁丑己丑",
    "",
    ""
  ][e].includes(n);
  const S = k(e, n).filter(
    (a) => !Object.hasOwn(t, a.name) || t[a.name]
  );
  for (const [a, d] of Object.entries(t))
    d && !S.some((A) => A.name === a) && S.push({ name: a, luck: p(a) });
  return S;
}
function M(s, n = I.fromYmdHms(
  s.getYear(),
  s.getMonth(),
  s.getDay(),
  12,
  0,
  0
)) {
  if (n.getSolarDay().toString() !== s.toString())
    throw new Error("黄历参考时刻与查询日期必须是同一天。");
  const r = n.getSixtyCycleHour().getSixtyCycleDay(), e = r.getMonth(), o = r.getSixtyCycle(), l = n.getTerm(), i = l.next((3 - l.getIndex() + 24) % 6 || 6).getJulianDay().getSolarTime().subtract(n), h = i > 0 && i <= 18 * 86400, t = Math.floor(e.getEarthBranch().next(-2).getIndex() / 3), u = h ? "巳午" : ["亥子", "寅卯", "辰戌丑未", "申酉"][t], m = E(e.getName(), o.getName()).filter(
    (a) => a.name !== "母仓"
  );
  u.includes(o.getEarthBranch().getName()) && m.push({ name: "母仓", luck: "吉" });
  const f = s.getTerm();
  return f.next((24 - f.getIndex()) % 6 || 6).getJulianDay().getSolarTime().getSolarDay().subtract(s) === 1 && m.push({ name: "四离", luck: "凶" }), m;
}
export {
  D as a,
  T as c,
  M as g
};
