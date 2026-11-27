import { s as an } from "./json-value-BssMKh1L.js";
import { r as rn, c as on, d as sn, l as xe } from "./birth-time-B877_aEw.js";
import { g as pe, a as cn, c as ln } from "./civil-time-2-bieQ7Z.js";
import { f as Oe, d as hn, q as un, b as mn, r as dn, t as gn } from "./situation-digest-B3lJx-Uw.js";
import { d as qe } from "./ziwei-DHrjizXe.js";
import { f as yn, l as fn } from "./school-algorithms-DDyF6Sar.js";
import { S as ve, k as $e, w as ue, _ as Ne, O as xn, y as ke, x as pn } from "./calendar-B2sdi6Qs.js";
import { i as $n } from "./fortune-scope-Dc5KvWtc.js";
import { r as Sn, a as In } from "./daily-range-B7wVgKZ8.js";
import { d as jn } from "./defaults-Cl9WzkM4.js";
function Pe(e, n) {
  if (n.mutagen.length !== 4 || n.palaceNames.length !== 12) throw new Error(`紫微${n.name}四化或宫序数据不完整。`);
  return ["禄", "权", "科", "忌"].map((t, a) => {
    const l = n.mutagen[a], o = e.filter((r) => [...r.majorStars, ...r.minorStars].some((c) => c.name === l));
    if (o.length !== 1) throw new Error(`紫微${n.name}化${t}${l}落宫无法确认。`);
    const i = o[0], s = n.palaceNames[i.index];
    if (!s) throw new Error(`紫微${n.name}化${t}的运限宫名缺失。`);
    return { mutagen: t, star: l, targetIndex: i.index, natalPalace: i.name, targetBranch: i.earthlyBranch, scopePalace: s };
  });
}
function je(e) {
  return e.map((n) => `化${n.mutagen}${n.star}→本命${n.natalPalace}（${n.targetBranch}），该运限${n.scopePalace}`).join("；");
}
function wn(e, n) {
  if (e.length !== 12 || n.length !== 12 || new Set(n).size !== 12) throw new Error("紫微运限宫序数据不完整。");
  return e.map((t) => {
    const a = n[t.index];
    if (!a || t.flyingTransformations.length !== 4) throw new Error("紫微运限来源宫位资料不完整。");
    const l = t.flyingTransformations.map((o) => {
      const i = n[o.targetIndex];
      if (!i) throw new Error("紫微运限飞化目标宫位缺失。");
      return {
        mutagen: o.mutagen,
        star: o.star,
        targetIndex: o.targetIndex,
        targetNatalPalace: o.targetName,
        targetScopePalace: i,
        targetBranch: o.targetBranch,
        relation: o.relation
      };
    });
    return {
      index: t.index,
      scopePalace: a,
      natalPalace: t.name,
      heavenlyStem: t.heavenlyStem,
      earthlyBranch: t.earthlyBranch,
      transformations: l
    };
  });
}
function bn(e, n) {
  if (e.length !== 12 || n.length !== 12 || new Set(n).size !== 12) throw new Error("紫微运限宫序数据不完整。");
  return e.map((t) => {
    const a = n[t.index];
    if (!a || t.flyingTransformations.length !== 4) throw new Error("紫微运限来源宫位资料不完整。");
    const l = t.flyingTransformations.map((o) => {
      const i = n[o.targetIndex];
      if (!i) throw new Error("紫微运限飞化目标宫位缺失。");
      return `化${o.mutagen}${o.star}→${i}（本命${o.targetName}·${o.targetBranch}${o.relation === "self" ? "，自化" : o.relation === "opposite" ? "，对宫" : ""}）`;
    });
    return `${a}（本命${t.name}·${t.earthlyBranch}，${t.heavenlyStem}干）：${l.join("；")}`;
  }).join(`
`);
}
function vn(e) {
  return e.map((n) => `${n.name}${n.heavenlyStem}干：${n.flyingTransformations.map((t) => `化${t.mutagen}${t.star}→${t.targetName}${t.targetBranch}宫${t.relation === "self" ? "（自化）" : t.relation === "opposite" ? "（对宫）" : ""}`).join("；")}`).join(`
`);
}
function Dn(e) {
  var r, c, d, u;
  const n = [], t = [], a = [], l = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const p of e) {
    const S = /* @__PURE__ */ new Map();
    for (const g of [...(r = p.majorStars) != null ? r : [], ...(c = p.minorStars) != null ? c : []])
      g.mutagen && S.set(g.name, g.mutagen);
    for (const g of p.flyingTransformations) {
      if (g.relation === "self") {
        n.push(`${p.name}自化${g.mutagen}（${g.star}）`);
        const $ = S.get(g.star);
        $ && a.push(`${p.name}${g.star}生年化${$}兼自化${g.mutagen}`);
      } else g.relation === "opposite" && t.push(`${p.name}化${g.mutagen}${g.star}→对宫${g.targetName}`);
      if (g.mutagen === "禄") {
        const $ = (d = l.get(g.targetName)) != null ? d : [];
        $.push(`${p.name}化禄${g.star}`), l.set(g.targetName, $);
      } else if (g.mutagen === "忌") {
        const $ = (u = o.get(g.targetName)) != null ? u : [];
        $.push(`${p.name}化忌${g.star}`), o.set(g.targetName, $);
      }
    }
  }
  const i = [...l.entries()].filter(([, p]) => p.length >= 2).map(([p, S]) => `${p}（${S.join("、")}）`), s = [...o.entries()].filter(([, p]) => p.length >= 2).map(([p, S]) => `${p}（${S.join("、")}）`);
  return [
    `离心自化：${n.join("；") || "无"}`,
    `生年四化叠自化：${a.join("；") || "无"}`,
    `对宫射入（向心/相冲）：${t.join("；") || "无"}`,
    `多宫集禄焦点（>=2宫化禄入）：${i.join("；") || "无"}`,
    `多宫集忌焦点（>=2宫化忌入）：${s.join("；") || "无"}`
  ].join(`
`);
}
const Bn = /* @__PURE__ */ new Set(["命宫", "夫妻", "财帛", "官禄", "福德", "田宅"]);
function Tn(e, n, t) {
  const a = /* @__PURE__ */ new Set(["命宫", "财帛", "官禄", "迁移"]), l = [];
  for (const o of e) {
    const i = t[o.index];
    if (!(!i || !a.has(i))) {
      for (const s of o.flyingTransformations)
        if ((s.mutagen === "禄" || s.mutagen === "忌") && Bn.has(s.targetName)) {
          const r = t[s.targetIndex];
          l.push(
            `${n}${i}（本命${o.name}·${o.heavenlyStem}干）化${s.mutagen}${s.star}→本命${s.targetName}（${n}${r}）`
          );
        }
    }
  }
  return l.length ? l.join("；") : "未命中重点宫位禄忌引动";
}
function Mn(e, n, t) {
  var s;
  if (e.length !== 12) return [];
  const a = /* @__PURE__ */ new Map(), l = (r, c) => {
    var u;
    const d = (u = a.get(r)) != null ? u : [];
    d.push(c), a.set(r, d);
  };
  for (const r of e)
    for (const c of [...r.majorStars, ...r.minorStars])
      (c.mutagen === "禄" || c.mutagen === "权" || c.mutagen === "科" || c.mutagen === "忌") && l(r.index, { tier: "生年", mutagen: c.mutagen, star: c.name });
  for (const r of n != null ? n : [])
    l(r.targetIndex, {
      tier: "大限",
      mutagen: r.mutagen,
      star: r.star,
      scopePalace: r.scopePalace
    });
  for (const r of t != null ? t : [])
    l(r.targetIndex, {
      tier: "流年",
      mutagen: r.mutagen,
      star: r.star,
      scopePalace: r.scopePalace
    });
  const o = [], i = (r) => `${r.tier}化${r.mutagen}${r.star}${r.scopePalace ? `(${r.tier}${r.scopePalace})` : ""}`;
  for (const r of e) {
    const c = (s = a.get(r.index)) != null ? s : [];
    if (c.length < 2 || new Set(c.map(($) => $.tier)).size < 2) continue;
    const u = e[(r.index + 6) % 12], p = c.filter(($) => $.mutagen === "禄"), S = c.filter(($) => $.mutagen === "忌"), g = c.filter(($) => $.mutagen === "权" || $.mutagen === "科");
    if (S.length >= 2 && o.push({
      palaceIndex: r.index,
      natalPalace: r.name,
      earthlyBranch: r.earthlyBranch,
      oppositeNatalPalace: u.name,
      kind: "multi-ji",
      label: S.length >= 3 ? "三忌叠冲" : "双忌叠冲",
      hits: S,
      detail: `本命${r.name}（${r.earthlyBranch}）叠见${S.map(i).join("＋")}，直冲对宫本命${u.name}`
    }), p.length >= 2 && o.push({
      palaceIndex: r.index,
      natalPalace: r.name,
      earthlyBranch: r.earthlyBranch,
      oppositeNatalPalace: u.name,
      kind: "multi-lu",
      label: p.length >= 3 ? "三禄聚焦" : "双禄叠加",
      hits: p,
      detail: `本命${r.name}（${r.earthlyBranch}）叠见${p.map(i).join("＋")}，照耀对宫本命${u.name}`
    }), p.length >= 1 && S.length >= 1) {
      const $ = [...p, ...S];
      o.push({
        palaceIndex: r.index,
        natalPalace: r.name,
        earthlyBranch: r.earthlyBranch,
        oppositeNatalPalace: u.name,
        kind: "lu-ji-clash",
        label: "禄忌交战",
        hits: $,
        detail: `本命${r.name}（${r.earthlyBranch}）同宫见${$.map(i).join("＋")}（先得后耗/得失并存，波及对宫${u.name}）`
      });
    }
    g.length >= 2 && new Set(g.map(($) => $.tier)).size >= 2 && o.push({
      palaceIndex: r.index,
      natalPalace: r.name,
      earthlyBranch: r.earthlyBranch,
      oppositeNatalPalace: u.name,
      kind: "quan-ke-boost",
      label: "权科叠加",
      hits: g,
      detail: `本命${r.name}（${r.earthlyBranch}）叠见${g.map(i).join("＋")}（职权/声望/执行力加持）`
    });
  }
  return o;
}
function An(e) {
  return e.length ? e.map((n) => `- 【${n.label}】${n.detail}`).join(`
`) : "";
}
const Se = /* @__PURE__ */ new Set(["命宫", "财帛", "官禄", "夫妻", "福德", "迁移", "田宅"]);
function En(e) {
  if (e.length !== 12) return "";
  const n = (c) => {
    var d;
    return /* @__PURE__ */ new Set([
      ...c.majorStars.map((u) => u.name),
      ...c.minorStars.map((u) => u.name),
      ...((d = c.adjectiveStars) != null ? d : []).map((u) => u.name)
    ]);
  }, t = (c, d) => [...c.majorStars, ...c.minorStars].some((u) => u.mutagen === d), a = [];
  for (const c of e) {
    if (c.majorStars.length > 0) continue;
    const d = e[(c.index + 6) % 12], u = c.isBodyPalace ? `${c.name}(身)` : c.name, p = d.majorStars.map((g) => {
      var $;
      return `${g.name}${g.brightness === "不" ? "不得" : ($ = g.brightness) != null ? $ : ""}${g.mutagen ? `·化${g.mutagen}` : ""}`;
    }).join("、") || "无主星", S = ["擎羊", "陀罗", "火星", "铃星", "地空", "地劫"].some((g) => n(c).has(g));
    (Se.has(c.name) || c.isBodyPalace) && a.push(`${u}空宫借对宫${d.name}[${p}]（借星力约七八折${S ? "，本宫见煞防破" : ""}）`);
  }
  const l = [
    { a: "擎羊", b: "陀罗", label: "羊陀夹" },
    { a: "火星", b: "铃星", label: "火铃夹" },
    { a: "地空", b: "地劫", label: "空劫夹" },
    { a: "太阳", b: "太阴", label: "日月夹" },
    { a: "文昌", b: "文曲", label: "昌曲夹" },
    { a: "左辅", b: "右弼", label: "左右夹" },
    { a: "天魁", b: "天钺", label: "魁钺夹" }
  ], o = [];
  for (const c of e) {
    if (!Se.has(c.name) && !c.isBodyPalace) continue;
    const d = e[(c.index + 11) % 12], u = e[(c.index + 1) % 12], p = n(d), S = n(u), g = c.isBodyPalace ? `${c.name}(身)` : c.name;
    for (const f of l)
      (p.has(f.a) && S.has(f.b) || p.has(f.b) && S.has(f.a)) && (f.label === "羊陀夹" && t(c, "忌") ? o.push(`羊陀夹忌（${g}坐生年化忌受邻宫羊陀夹制）`) : o.push(`${f.label}${g}`));
    const $ = t(d, "禄") || t(d, "权") || t(d, "科"), I = t(u, "禄") || t(u, "权") || t(u, "科");
    $ && I && o.push(`科权禄夹${g}`);
  }
  const i = [], s = [];
  for (const c of e)
    if (!(!Se.has(c.name) && !c.isBodyPalace))
      for (const d of c.flyingTransformations)
        d.relation === "self" && (d.mutagen === "禄" || d.mutagen === "忌") ? i.push(`${c.name}自化${d.mutagen}(${d.star})`) : d.relation === "opposite" && (d.mutagen === "禄" || d.mutagen === "忌") && s.push(`${c.name}化${d.mutagen}${d.star}→对宫${d.targetName}`);
  const r = [];
  if (a.length && r.push(`- 空宫借星：${a.join("；")}。`), o.length && r.push(`- 夹宫格局：${o.join("、")}。`), i.length || s.length) {
    const c = [
      i.length ? `核心离心自化：${i.join("、")}` : "",
      s.length ? `对宫射入：${s.slice(0, 4).join("、")}` : ""
    ].filter(Boolean);
    r.push(`- 核心飞化闭环：${c.join("；")}。`);
  }
  return r.join(`
`);
}
const U = [
  "甲",
  "乙",
  "丙",
  "丁",
  "戊",
  "己",
  "庚",
  "辛",
  "壬",
  "癸"
], P = [
  "子",
  "丑",
  "寅",
  "卯",
  "辰",
  "巳",
  "午",
  "未",
  "申",
  "酉",
  "戌",
  "亥"
], Yn = [
  "命宫",
  "父母",
  "福德",
  "田宅",
  "官禄",
  "仆役",
  "迁移",
  "疾厄",
  "财帛",
  "子女",
  "夫妻",
  "兄弟"
], Nn = {
  子: "鼠",
  丑: "牛",
  寅: "虎",
  卯: "兔",
  辰: "龙",
  巳: "蛇",
  午: "马",
  未: "羊",
  申: "猴",
  酉: "鸡",
  戌: "狗",
  亥: "猪"
}, kn = [
  "早子时",
  "丑时",
  "寅时",
  "卯时",
  "辰时",
  "巳时",
  "午时",
  "未时",
  "申时",
  "酉时",
  "戌时",
  "亥时",
  "晚子时"
], Pn = [
  "00:00~01:00",
  "01:00~03:00",
  "03:00~05:00",
  "05:00~07:00",
  "07:00~09:00",
  "09:00~11:00",
  "11:00~13:00",
  "13:00~15:00",
  "15:00~17:00",
  "17:00~19:00",
  "19:00~21:00",
  "21:00~23:00",
  "23:00~00:00"
], De = {
  甲: "丙",
  己: "丙",
  乙: "戊",
  庚: "戊",
  丙: "庚",
  辛: "庚",
  丁: "壬",
  壬: "壬",
  戊: "甲",
  癸: "甲"
}, Re = {
  水二局: 2,
  木三局: 3,
  金四局: 4,
  土五局: 5,
  火六局: 6
}, Cn = [
  "木三局",
  "金四局",
  "水二局",
  "火六局",
  "土五局"
], _n = ["禄", "权", "科", "忌"], he = {
  甲: ["廉贞", "破军", "武曲", "太阳"],
  乙: ["天机", "天梁", "紫微", "太阴"],
  丙: ["天同", "天机", "文昌", "廉贞"],
  丁: ["太阴", "天同", "天机", "巨门"],
  戊: ["贪狼", "太阴", "右弼", "天机"],
  己: ["武曲", "贪狼", "天梁", "文曲"],
  庚: ["太阳", "武曲", "太阴", "天同"],
  辛: ["巨门", "太阳", "文曲", "文昌"],
  壬: ["天梁", "紫微", "左辅", "武曲"],
  癸: ["破军", "巨门", "太阴", "贪狼"]
}, He = {
  default: he,
  zhongzhou: {
    ...he,
    庚: ["太阳", "武曲", "天同", "天相"]
  },
  quanshu: {
    ...he,
    戊: ["贪狼", "太阴", "太阳", "天机"],
    庚: ["太阳", "武曲", "天同", "太阴"],
    壬: ["天梁", "紫微", "天府", "武曲"]
  },
  tianfu: {
    ...he,
    庚: ["太阳", "武曲", "天府", "天同"],
    壬: ["天梁", "紫微", "天府", "武曲"]
  }
}, ne = {
  子: { yinYang: "阳", soul: "贪狼", body: "火星" },
  丑: { yinYang: "阴", soul: "巨门", body: "天相" },
  寅: { yinYang: "阳", soul: "禄存", body: "天梁" },
  卯: { yinYang: "阴", soul: "文曲", body: "天同" },
  辰: { yinYang: "阳", soul: "廉贞", body: "文昌" },
  巳: { yinYang: "阴", soul: "武曲", body: "天机" },
  午: { yinYang: "阳", soul: "破军", body: "火星" },
  未: { yinYang: "阴", soul: "武曲", body: "天相" },
  申: { yinYang: "阳", soul: "廉贞", body: "天梁" },
  酉: { yinYang: "阴", soul: "文曲", body: "天同" },
  戌: { yinYang: "阳", soul: "禄存", body: "文昌" },
  亥: { yinYang: "阴", soul: "巨门", body: "天机" }
}, zn = {
  紫微: ["旺", "旺", "得", "旺", "庙", "庙", "旺", "旺", "得", "旺", "平", "庙"],
  天机: ["得", "旺", "利", "平", "庙", "陷", "得", "旺", "利", "平", "庙", "陷"],
  太阳: ["旺", "庙", "旺", "旺", "旺", "得", "得", "陷", "不", "陷", "陷", "不"],
  武曲: ["得", "利", "庙", "平", "旺", "庙", "得", "利", "庙", "平", "旺", "庙"],
  天同: ["利", "平", "平", "庙", "陷", "不", "旺", "平", "平", "庙", "旺", "不"],
  廉贞: ["庙", "平", "利", "陷", "平", "利", "庙", "平", "利", "陷", "平", "利"],
  天府: ["庙", "得", "庙", "得", "旺", "庙", "得", "旺", "庙", "得", "庙", "庙"],
  太阴: ["旺", "陷", "陷", "陷", "不", "不", "利", "不", "旺", "庙", "庙", "庙"],
  贪狼: ["平", "利", "庙", "陷", "旺", "庙", "平", "利", "庙", "陷", "旺", "庙"],
  巨门: ["庙", "庙", "陷", "旺", "旺", "不", "庙", "庙", "陷", "旺", "旺", "不"],
  天相: ["庙", "陷", "得", "得", "庙", "得", "庙", "陷", "得", "得", "庙", "庙"],
  天梁: ["庙", "庙", "庙", "陷", "庙", "旺", "陷", "得", "庙", "陷", "庙", "旺"],
  七杀: ["庙", "旺", "庙", "平", "旺", "庙", "庙", "庙", "庙", "平", "旺", "庙"],
  破军: ["得", "陷", "旺", "平", "庙", "旺", "得", "陷", "旺", "平", "庙", "旺"],
  文昌: ["陷", "利", "得", "庙", "陷", "利", "得", "庙", "陷", "利", "得", "庙"],
  文曲: ["平", "旺", "得", "庙", "陷", "旺", "得", "庙", "陷", "旺", "得", "庙"],
  火星: ["庙", "利", "陷", "得", "庙", "利", "陷", "得", "庙", "利", "陷", "得"],
  铃星: ["庙", "利", "陷", "得", "庙", "利", "陷", "得", "庙", "利", "陷", "得"],
  擎羊: ["", "陷", "庙", "", "陷", "庙", "", "陷", "庙", "", "陷", "庙"],
  陀罗: ["陷", "", "庙", "陷", "", "庙", "陷", "", "庙", "陷", "", "庙"]
}, Ln = [
  "长生",
  "沐浴",
  "冠带",
  "临官",
  "帝旺",
  "衰",
  "病",
  "死",
  "墓",
  "绝",
  "胎",
  "养"
], On = [
  "博士",
  "力士",
  "青龙",
  "小耗",
  "将军",
  "奏书",
  "飞廉",
  "喜神",
  "病符",
  "大耗",
  "伏兵",
  "官府"
], qn = [
  "岁建",
  "晦气",
  "丧门",
  "贯索",
  "官符",
  "小耗",
  "大耗",
  "龙德",
  "白虎",
  "天德",
  "吊客",
  "病符"
], Rn = [
  "岁建",
  "晦气",
  "丧门",
  "贯索",
  "官符",
  "小耗",
  "岁破",
  "龙德",
  "白虎",
  "天德",
  "吊客",
  "病符"
], Hn = [
  "将星",
  "攀鞍",
  "岁驿",
  "息神",
  "华盖",
  "劫煞",
  "灾煞",
  "天煞",
  "指背",
  "咸池",
  "月煞",
  "亡神"
], Zn = {
  decadal: {
    tiankui: { name: "运魁", type: "soft" },
    tianyue: { name: "运钺", type: "soft" },
    wenchang: { name: "运昌", type: "soft" },
    wenqu: { name: "运曲", type: "soft" },
    lucun: { name: "运禄", type: "lucun" },
    qingyang: { name: "运羊", type: "tough" },
    tuoluo: { name: "运陀", type: "tough" },
    tianma: { name: "运马", type: "tianma" },
    hongluan: { name: "运鸾", type: "flower" },
    tianxi: { name: "运喜", type: "flower" }
  },
  yearly: {
    tiankui: { name: "流魁", type: "soft" },
    tianyue: { name: "流钺", type: "soft" },
    wenchang: { name: "流昌", type: "soft" },
    wenqu: { name: "流曲", type: "soft" },
    lucun: { name: "流禄", type: "lucun" },
    qingyang: { name: "流羊", type: "tough" },
    tuoluo: { name: "流陀", type: "tough" },
    tianma: { name: "流马", type: "tianma" },
    hongluan: { name: "流鸾", type: "flower" },
    tianxi: { name: "流喜", type: "flower" }
  },
  monthly: {
    tiankui: { name: "月魁", type: "soft" },
    tianyue: { name: "月钺", type: "soft" },
    wenchang: { name: "月昌", type: "soft" },
    wenqu: { name: "月曲", type: "soft" },
    lucun: { name: "月禄", type: "lucun" },
    qingyang: { name: "月羊", type: "tough" },
    tuoluo: { name: "月陀", type: "tough" },
    tianma: { name: "月马", type: "tianma" },
    hongluan: { name: "月鸾", type: "flower" },
    tianxi: { name: "月喜", type: "flower" }
  },
  daily: {
    tiankui: { name: "日魁", type: "soft" },
    tianyue: { name: "日钺", type: "soft" },
    wenchang: { name: "日昌", type: "soft" },
    wenqu: { name: "日曲", type: "soft" },
    lucun: { name: "日禄", type: "lucun" },
    qingyang: { name: "日羊", type: "tough" },
    tuoluo: { name: "日陀", type: "tough" },
    tianma: { name: "日马", type: "tianma" },
    hongluan: { name: "日鸾", type: "flower" },
    tianxi: { name: "日喜", type: "flower" }
  },
  hourly: {
    tiankui: { name: "时魁", type: "soft" },
    tianyue: { name: "时钺", type: "soft" },
    wenchang: { name: "时昌", type: "soft" },
    wenqu: { name: "时曲", type: "soft" },
    lucun: { name: "时禄", type: "lucun" },
    qingyang: { name: "时羊", type: "tough" },
    tuoluo: { name: "时陀", type: "tough" },
    tianma: { name: "时马", type: "tianma" },
    hongluan: { name: "时鸾", type: "flower" },
    tianxi: { name: "时喜", type: "flower" }
  }
}, Fn = [..."〇一二三四五六七八九"], Gn = ["", "正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "腊"], Un = [
  "",
  "初一",
  "初二",
  "初三",
  "初四",
  "初五",
  "初六",
  "初七",
  "初八",
  "初九",
  "初十",
  "十一",
  "十二",
  "十三",
  "十四",
  "十五",
  "十六",
  "十七",
  "十八",
  "十九",
  "二十",
  "廿一",
  "廿二",
  "廿三",
  "廿四",
  "廿五",
  "廿六",
  "廿七",
  "廿八",
  "廿九",
  "三十"
];
function m(e, n = 12) {
  const t = (e % n + n) % n;
  return t === 0 ? 0 : t;
}
function Ze(e) {
  return `${e.year}-${String(e.month).padStart(2, "0")}-${String(e.day).padStart(2, "0")}`;
}
function we(e) {
  const n = e.trim().split(/[-/.]/).map((t) => Number(t));
  if (n.length < 3 || n.some((t) => !Number.isInteger(t)))
    throw new Error(`非法公历日期：${e}`);
  return { year: n[0], month: n[1], day: n[2] };
}
function Qn(e) {
  return String(e).split("").map((n) => {
    var t;
    return (t = Fn[Number(n)]) != null ? t : n;
  }).join("");
}
function oe(e) {
  const t = ve.fromYmd(e.year, e.month, e.day).getLunarDay(), a = t.getYear(), l = t.getMonth(), o = Math.abs(l), i = t.getDay(), s = l < 0, r = t.getLunarMonth().getDayCount();
  return {
    lunarYear: a,
    lunarMonth: o,
    lunarDay: i,
    isLeap: s,
    maxDaysInMonth: r,
    toString(c = !1) {
      return c ? `${Qn(a)}年${s ? "闰" : ""}${Gn[o]}月${Un[i]}` : `${a}-${o}-${i}`;
    }
  };
}
function Vn(e) {
  return `${ve.fromYmd(e.year, e.month, e.day).getConstellation().getName()}座`;
}
function te(e) {
  return [e[0], e[1]];
}
function de(e, n, t) {
  return !e.isLeap || t === "same" ? 0 : t === "next" || e.lunarDay > 15 ? 1 : 0;
}
function be(e, n, t) {
  var S;
  const a = Math.max(0, Math.min(12, Math.trunc(n))), l = Math.max(a * 2 - 1, 0), o = t.solarTermMoment, i = ve.fromYmd(e.year, e.month, e.day).getLunarDay(), s = o ? $e(o.year, o.month, o.day, o.hour, o.minute, o.second) : $e(e.year, e.month, e.day, l, 30, 0), r = $e(e.year, e.month, e.day, l, 30, 0), c = t.yearDivide === "exact" ? te(s.year) : te(ue(i.getYear()));
  let d;
  if (t.monthDivide === "exact")
    d = te(s.month);
  else {
    const g = i.getMonth(), $ = (S = t.leapMonthMode) != null ? S : "split-15", I = g < 0 && ($ === "next" || $ === "split-15" && i.getDay() > 15) ? 1 : 0, f = Math.abs(g) - 1 + I, j = De[c[0]], T = U[m(U.indexOf(j) + f, 10)], M = P[m(2 + f)];
    d = [T, M];
  }
  const u = te(r.day), p = te(r.hour);
  return { yearly: c, monthly: d, daily: u, hourly: p };
}
function h(e) {
  return m(P.indexOf(e) - P.indexOf("寅"));
}
function Be(e, n, t) {
  const a = typeof t == "boolean" ? t ? "split-15" : "same" : t, l = oe(e), o = de(l, n, a);
  return m(l.lunarMonth - 1 + o);
}
function ye() {
  return Array.from({ length: 12 }, () => []);
}
function L(e, n, t, a, l, o = !1, i = "default") {
  const s = { name: e, type: n, scope: t };
  if (a !== void 0) {
    const r = Jn(e, a);
    r && (s.brightness = r);
  }
  if (o && l) {
    const r = Kn(e, l, i);
    r && (s.mutagen = r);
  }
  return s;
}
function Jn(e, n) {
  var a;
  const t = zn[e];
  return t && (a = t[m(n)]) != null ? a : "";
}
function re(e, n = "default") {
  return [...He[n][e]];
}
function Kn(e, n, t = "default") {
  const a = He[t][n].indexOf(e);
  return a >= 0 ? _n[a] : void 0;
}
function Te(e) {
  return Array.from({ length: 12 }, (n, t) => Yn[m(t - e)]);
}
function Wn(e, n) {
  const t = Math.floor(U.indexOf(e) / 2) + 1, a = Math.floor(m(P.indexOf(n), 6) / 2) + 1;
  let l = t + a;
  return l > 5 && (l -= 5), Cn[l - 1];
}
function Xn(e) {
  const n = Be(e.solarDate, e.timeIndex, e.leapMonthMode), t = P.indexOf(e.hourBranch), a = m(n - t), l = m(n + t), o = De[e.yearStem], i = U[m(U.indexOf(o) + a, 10)], s = P[m(a + 2)];
  return { soulIndex: a, bodyIndex: l, heavenlyStemOfSoul: i, earthlyBranchOfSoul: s };
}
function et(e) {
  const n = oe(e.solarDate), t = Re[e.fiveElementsClass];
  let a = e.timeIndex === 12 && e.dayDivide !== "current" ? n.lunarDay + 1 : n.lunarDay;
  a > n.maxDaysInMonth && (a -= n.maxDaysInMonth);
  let l = -1, o = 0, i = -1;
  do {
    l++;
    const c = a + l;
    o = Math.floor(c / t), i = c % t;
  } while (i !== 0);
  o %= 12;
  let s = o - 1;
  l % 2 === 0 ? s += l : s -= l, s = m(s);
  const r = m(12 - s);
  return { ziweiIndex: s, tianfuIndex: r };
}
function nt(e) {
  var o;
  const n = ye(), t = (o = e.mutagenSchool) != null ? o : "default", a = ["紫微", "天机", "", "太阳", "武曲", "天同", "", "", "廉贞"], l = ["天府", "太阴", "贪狼", "巨门", "天相", "天梁", "七杀", "", "", "", "破军"];
  return a.forEach((i, s) => {
    if (!i) return;
    const r = m(e.ziweiIndex - s);
    n[r].push(L(i, "major", "origin", r, e.yearStem, !0, t));
  }), l.forEach((i, s) => {
    if (!i) return;
    const r = m(e.tianfuIndex + s);
    n[r].push(L(i, "major", "origin", r, e.yearStem, !0, t));
  }), n;
}
function ge(e, n) {
  let t = 0;
  switch (n) {
    case "寅":
    case "午":
    case "戌":
      t = h("申");
      break;
    case "申":
    case "子":
    case "辰":
      t = h("寅");
      break;
    case "巳":
    case "酉":
    case "丑":
      t = h("亥");
      break;
    case "亥":
    case "卯":
    case "未":
      t = h("巳");
      break;
  }
  let a = "寅";
  switch (e) {
    case "甲":
      a = "寅";
      break;
    case "乙":
      a = "卯";
      break;
    case "丙":
    case "戊":
      a = "巳";
      break;
    case "丁":
    case "己":
      a = "午";
      break;
    case "庚":
      a = "申";
      break;
    case "辛":
      a = "酉";
      break;
    case "壬":
      a = "亥";
      break;
    case "癸":
      a = "子";
      break;
  }
  const l = h(a);
  return {
    luIndex: l,
    maIndex: t,
    yangIndex: m(l + 1),
    tuoIndex: m(l - 1)
  };
}
function Fe(e) {
  switch (e) {
    case "甲":
    case "戊":
    case "庚":
      return { kuiIndex: h("丑"), yueIndex: h("未") };
    case "乙":
    case "己":
      return { kuiIndex: h("子"), yueIndex: h("申") };
    case "辛":
      return { kuiIndex: h("午"), yueIndex: h("寅") };
    case "丙":
    case "丁":
      return { kuiIndex: h("亥"), yueIndex: h("酉") };
    case "壬":
    case "癸":
      return { kuiIndex: h("卯"), yueIndex: h("巳") };
  }
}
function Ge(e) {
  return {
    zuoIndex: m(h("辰") + (e - 1)),
    youIndex: m(h("戌") - (e - 1))
  };
}
function Ue(e) {
  const n = m(e);
  return {
    changIndex: m(h("戌") - n),
    quIndex: m(h("辰") + n)
  };
}
function tt(e) {
  switch (e) {
    case "甲":
      return { changIndex: h("巳"), quIndex: h("酉") };
    case "乙":
      return { changIndex: h("午"), quIndex: h("申") };
    case "丙":
    case "戊":
      return { changIndex: h("申"), quIndex: h("午") };
    case "丁":
    case "己":
      return { changIndex: h("酉"), quIndex: h("巳") };
    case "庚":
      return { changIndex: h("亥"), quIndex: h("卯") };
    case "辛":
      return { changIndex: h("子"), quIndex: h("寅") };
    case "壬":
      return { changIndex: h("寅"), quIndex: h("子") };
    case "癸":
      return { changIndex: h("卯"), quIndex: h("亥") };
  }
}
function at(e) {
  const n = m(e), t = h("亥");
  return {
    kongIndex: m(t - n),
    jieIndex: m(t + n)
  };
}
function rt(e, n) {
  const t = m(n);
  let a, l;
  switch (e) {
    case "寅":
    case "午":
    case "戌":
      a = "丑", l = "卯";
      break;
    case "申":
    case "子":
    case "辰":
      a = "寅", l = "戌";
      break;
    case "巳":
    case "酉":
    case "丑":
      a = "卯", l = "戌";
      break;
    case "亥":
    case "卯":
    case "未":
      a = "酉", l = "戌";
      break;
  }
  return {
    huoIndex: m(h(a) + t),
    lingIndex: m(h(l) + t)
  };
}
function ot(e) {
  var T;
  const n = ye(), t = (T = e.mutagenSchool) != null ? T : "default", a = Be(e.solarDate, e.timeIndex, e.leapMonthMode), { zuoIndex: l, youIndex: o } = Ge(a + 1), { changIndex: i, quIndex: s } = Ue(e.timeIndex), { kuiIndex: r, yueIndex: c } = Fe(e.yearStem), { huoIndex: d, lingIndex: u } = rt(e.yearBranch, e.timeIndex), { kongIndex: p, jieIndex: S } = at(e.timeIndex), g = e.tianmaMode === "month" ? P[m(2 + a)] : e.yearBranch, { luIndex: $, yangIndex: I, tuoIndex: f } = ge(e.yearStem, e.yearBranch), { maIndex: j } = ge(e.yearStem, g);
  return n[l].push(L("左辅", "soft", "origin", l, e.yearStem, !0, t)), n[o].push(L("右弼", "soft", "origin", o, e.yearStem, !0, t)), n[i].push(L("文昌", "soft", "origin", i, e.yearStem, !0, t)), n[s].push(L("文曲", "soft", "origin", s, e.yearStem, !0, t)), n[r].push(L("天魁", "soft", "origin", r)), n[c].push(L("天钺", "soft", "origin", c)), n[$].push(L("禄存", "lucun", "origin", $)), n[j].push(L("天马", "tianma", "origin", j)), n[p].push(L("地空", "tough", "origin", p)), n[S].push(L("地劫", "tough", "origin", S)), n[d].push(L("火星", "tough", "origin", d)), n[u].push(L("铃星", "tough", "origin", u)), n[I].push(L("擎羊", "tough", "origin", I)), n[f].push(L("陀罗", "tough", "origin", f)), n;
}
function Qe(e) {
  const n = m(h("卯") - P.indexOf(e)), t = m(n + 6);
  return { hongluanIndex: n, tianxiIndex: t };
}
function Ve(e) {
  return h(["戌", "酉", "申", "未", "午", "巳", "辰", "卯", "寅", "丑", "子", "亥"][P.indexOf(e)]);
}
function it(e) {
  switch (e) {
    case "寅":
    case "午":
    case "戌":
      return { huagaiIndex: h("戌"), xianchiIndex: h("卯") };
    case "申":
    case "子":
    case "辰":
      return { huagaiIndex: h("辰"), xianchiIndex: h("酉") };
    case "巳":
    case "酉":
    case "丑":
      return { huagaiIndex: h("丑"), xianchiIndex: h("午") };
    case "亥":
    case "未":
    case "卯":
      return { huagaiIndex: h("未"), xianchiIndex: h("子") };
  }
}
function st(e) {
  switch (e) {
    case "寅":
    case "卯":
    case "辰":
      return { guchenIndex: h("巳"), guasuIndex: h("丑") };
    case "巳":
    case "午":
    case "未":
      return { guchenIndex: h("申"), guasuIndex: h("辰") };
    case "申":
    case "酉":
    case "戌":
      return { guchenIndex: h("亥"), guasuIndex: h("未") };
    case "亥":
    case "子":
    case "丑":
      return { guchenIndex: h("寅"), guasuIndex: h("戌") };
  }
}
function ct(e) {
  switch (e) {
    case "申":
    case "子":
    case "辰":
      return 3;
    case "亥":
    case "卯":
    case "未":
      return 6;
    case "寅":
    case "午":
    case "戌":
      return 9;
    case "巳":
    case "酉":
    case "丑":
      return 0;
  }
}
function lt(e) {
  return h(["未", "午", "酉", "申", "亥", "戌", "丑", "子", "卯", "寅", "巳", "辰"][P.indexOf(e)]);
}
function ht(e, n, t, a) {
  const i = P.indexOf(n) % 2 === (e === "男" ? 0 : 1);
  let s = m(5 + t), r = m(7 + t);
  return a === "zhongzhou" && !i && ([r, s] = [s, r]), { tianshangIndex: s, tianshiIndex: r };
}
function Je(e, n) {
  const t = n === "zhongzhou" ? Rn : qn, a = Array(12).fill(""), l = h(e);
  for (let r = 0; r < 12; r++)
    a[m(l + r)] = t[r];
  let o;
  switch (e) {
    case "寅":
    case "午":
    case "戌":
      o = "午";
      break;
    case "申":
    case "子":
    case "辰":
      o = "子";
      break;
    case "巳":
    case "酉":
    case "丑":
      o = "酉";
      break;
    case "亥":
    case "卯":
    case "未":
      o = "卯";
      break;
  }
  const i = h(o), s = Array(12).fill("");
  for (let r = 0; r < 12; r++)
    s[m(i + r)] = Hn[r];
  return { suiqian12: a, jiangqian12: s };
}
function ut(e) {
  const t = h({
    2: "申",
    3: "亥",
    4: "巳",
    5: "申",
    6: "寅"
  }[Re[e.fiveElementsClass]]), l = (e.gender === "男" ? "阳" : "阴") === ne[e.yearBranch].yinYang, o = Array(12).fill("");
  for (let i = 0; i < 12; i++) {
    const s = m(l ? t + i : t - i);
    o[s] = Ln[i];
  }
  return o;
}
function mt(e) {
  const { luIndex: n } = ge(e.yearStem, e.yearBranch), a = (e.gender === "男" ? "阳" : "阴") === ne[e.yearBranch].yinYang, l = Array(12).fill("");
  for (let o = 0; o < 12; o++) {
    const i = m(a ? n + o : n - o);
    l[i] = On[o];
  }
  return l;
}
function dt(e) {
  const n = ye(), t = oe(e.solarDate), a = Be(e.solarDate, e.timeIndex, e.leapMonthMode), { hongluanIndex: l, tianxiIndex: o } = Qe(e.natalYearBranch), i = U.indexOf(e.horoscopeYearStem), s = P.indexOf(e.horoscopeYearBranch), { huagaiIndex: r, xianchiIndex: c } = it(e.horoscopeYearBranch), { guchenIndex: d, guasuIndex: u } = st(e.horoscopeYearBranch), p = m(e.soulIndex + s), S = m(e.bodyIndex + s), g = h(["巳", "午", "子", "巳", "午", "申", "寅", "午", "酉", "亥"][i]), $ = h(["巳", "丑", "酉"][s % 3]), I = h(["申", "酉", "戌", "巳", "午", "未", "寅", "卯", "辰", "亥", "子", "丑"][s]), f = m(h("辰") + s), j = m(h("戌") - s), T = m(h("午") - s), M = m(h("午") + s), q = h(["未", "辰", "巳", "寅", "卯", "酉", "亥", "酉", "戌", "午"][i]), C = h(["酉", "申", "子", "亥", "卯", "寅", "午", "巳", "午", "巳"][i]), x = m(h("酉") + s), v = m(h("巳") + s), b = m(h(e.horoscopeYearBranch) + 1), A = h(["申", "午", "辰", "寅", "子"][i % 5]), E = h(["酉", "未", "巳", "卯", "丑"][i % 5]);
  let N = m(h(e.horoscopeYearBranch) + (9 - i) + 1);
  const D = s % 2;
  D !== N % 2 && (N = m(N + 1));
  const k = D === 0 ? A : E, y = ct(e.horoscopeYearBranch), B = Ve(e.horoscopeYearBranch), _ = lt(e.horoscopeYearBranch), { tianshiIndex: O, tianshangIndex: w } = ht(
    e.gender,
    e.horoscopeYearBranch,
    e.soulIndex,
    e.algorithm
  ), H = h(["申", "戌", "子", "寅", "辰", "午"][Math.floor(a / 2)]), Z = m(h("丑") + a), z = m(h("酉") + a), R = h(["寅", "子", "戌", "申", "午", "辰"][a % 6]), Q = h(["戌", "巳", "辰", "寅", "未", "卯", "亥", "未", "寅", "午", "戌", "寅"][a]), V = h(["巳", "申", "寅", "亥"][a % 4]), { zuoIndex: J, youIndex: fe } = Ge(a + 1), { changIndex: ie, quIndex: se } = Ue(e.timeIndex), K = e.timeIndex >= 12 ? t.lunarDay : t.lunarDay - 1, ee = m((J + K) % 12), Y = m((fe - K) % 12), G = m((ie + K) % 12 - 1), W = m((se + K) % 12 - 1), X = m(e.timeIndex), ce = m(h("午") + X), F = m(h("寅") + X);
  return n[l].push({ name: "红鸾", type: "flower", scope: "origin" }), n[o].push({ name: "天喜", type: "flower", scope: "origin" }), n[Z].push({ name: "天姚", type: "flower", scope: "origin" }), n[c].push({ name: "咸池", type: "flower", scope: "origin" }), n[H].push({ name: "解神", type: "helper", scope: "origin" }), n[ee].push({ name: "三台", type: "adjective", scope: "origin" }), n[Y].push({ name: "八座", type: "adjective", scope: "origin" }), n[G].push({ name: "恩光", type: "adjective", scope: "origin" }), n[W].push({ name: "天贵", type: "adjective", scope: "origin" }), n[f].push({ name: "龙池", type: "adjective", scope: "origin" }), n[j].push({ name: "凤阁", type: "adjective", scope: "origin" }), n[p].push({ name: "天才", type: "adjective", scope: "origin" }), n[S].push({ name: "天寿", type: "adjective", scope: "origin" }), n[ce].push({ name: "台辅", type: "adjective", scope: "origin" }), n[F].push({ name: "封诰", type: "adjective", scope: "origin" }), n[V].push({ name: "天巫", type: "adjective", scope: "origin" }), n[r].push({ name: "华盖", type: "adjective", scope: "origin" }), n[q].push({ name: "天官", type: "adjective", scope: "origin" }), n[C].push({ name: "天福", type: "adjective", scope: "origin" }), n[g].push({ name: "天厨", type: "adjective", scope: "origin" }), n[Q].push({ name: "天月", type: "adjective", scope: "origin" }), n[x].push({ name: "天德", type: "adjective", scope: "origin" }), n[v].push({ name: "月德", type: "adjective", scope: "origin" }), n[b].push({ name: "天空", type: "adjective", scope: "origin" }), n[N].push({ name: "旬空", type: "adjective", scope: "origin" }), e.algorithm === "default" ? (n[A].push({ name: "截路", type: "adjective", scope: "origin" }), n[E].push({ name: "空亡", type: "adjective", scope: "origin" })) : e.algorithm === "beipai" ? n[k].push({ name: "截空", type: "adjective", scope: "origin" }) : (n[e.suiqian12.indexOf("龙德")].push({ name: "龙德", type: "adjective", scope: "origin" }), n[k].push({ name: "截空", type: "adjective", scope: "origin" }), n[y].push({ name: "劫杀", type: "adjective", scope: "origin" }), n[_].push({ name: "大耗", type: "adjective", scope: "origin" })), n[d].push({ name: "孤辰", type: "adjective", scope: "origin" }), n[u].push({ name: "寡宿", type: "adjective", scope: "origin" }), n[I].push({ name: "蜚廉", type: "adjective", scope: "origin" }), n[$].push({ name: "破碎", type: "adjective", scope: "origin" }), n[z].push({ name: "天刑", type: "adjective", scope: "origin" }), n[R].push({ name: "阴煞", type: "adjective", scope: "origin" }), n[T].push({ name: "天哭", type: "adjective", scope: "origin" }), n[M].push({ name: "天虚", type: "adjective", scope: "origin" }), e.gender === "中性" && e.algorithm === "zhongzhou" || (n[O].push({ name: "天使", type: "adjective", scope: "origin" }), n[w].push({ name: "天伤", type: "adjective", scope: "origin" })), n[B].push({ name: "年解", type: "helper", scope: "origin" }), n;
}
function gt(e, n, t) {
  const a = ye(), l = Zn[t], { kuiIndex: o, yueIndex: i } = Fe(e), { changIndex: s, quIndex: r } = tt(e), { luIndex: c, yangIndex: d, tuoIndex: u, maIndex: p } = ge(e, n), { hongluanIndex: S, tianxiIndex: g } = Qe(n);
  t === "yearly" && a[Ve(n)].push({ name: "年解", type: "helper", scope: "yearly" });
  const $ = {
    tiankui: o,
    tianyue: i,
    wenchang: s,
    wenqu: r,
    lucun: c,
    qingyang: d,
    tuoluo: u,
    tianma: p,
    hongluan: S,
    tianxi: g
  };
  for (const I of [
    "tiankui",
    "tianyue",
    "wenchang",
    "wenqu",
    "lucun",
    "qingyang",
    "tuoluo",
    "tianma",
    "hongluan",
    "tianxi"
  ])
    a[$[I]].push({ name: l[I].name, type: l[I].type, scope: t });
  return a;
}
function Ke(e) {
  return jn(e);
}
function yt(e) {
  return e === "male" || e === "男" ? "男" : e === "female" || e === "女" ? "女" : "中性";
}
function ft(e) {
  switch (e) {
    case "寅":
    case "午":
    case "戌":
      return h("辰");
    case "申":
    case "子":
    case "辰":
      return h("戌");
    case "巳":
    case "酉":
    case "丑":
      return h("未");
    case "亥":
    case "卯":
    case "未":
      return h("丑");
  }
}
function xt(e) {
  const n = typeof e.solarDate == "string" ? we(e.solarDate) : e.solarDate, t = Ze(n), a = Ke(e.rules), l = yt(e.gender), o = Math.max(0, Math.min(12, Math.trunc(e.timeIndex))), i = a.dayDivide === "current" && o >= 12 ? 0 : o, s = be(n, i, {
    yearDivide: a.yearDivide,
    monthDivide: a.horoscopeDivide,
    leapMonthMode: a.leapMonthMode,
    solarTermMoment: e.solarTermMoment
  }), r = a.horoscopeDivide === a.yearDivide ? s : be(n, i, {
    yearDivide: a.horoscopeDivide,
    monthDivide: a.horoscopeDivide,
    leapMonthMode: a.leapMonthMode,
    solarTermMoment: e.solarTermMoment
  }), c = oe(n), d = s.yearly[0], u = s.yearly[1], p = s.hourly[1], S = Xn({
    solarDate: n,
    timeIndex: i,
    leapMonthMode: a.leapMonthMode,
    yearStem: d,
    hourBranch: p
  }), g = a.plateType === "earth" ? S.bodyIndex : a.plateType === "human" ? m(S.soulIndex + 2) : S.soulIndex, $ = U.indexOf(De[d]), I = U[m($ + g, 10)], f = P[m(g + 2)], j = Wn(I, f), T = Te(g), { ziweiIndex: M, tianfuIndex: q } = et({
    solarDate: n,
    timeIndex: i,
    dayDivide: a.dayDivide,
    fiveElementsClass: j
  }), C = nt({
    ziweiIndex: M,
    tianfuIndex: q,
    yearStem: d,
    mutagenSchool: a.mutagenSchool
  }), x = ot({
    solarDate: n,
    timeIndex: i,
    leapMonthMode: a.leapMonthMode,
    yearStem: d,
    yearBranch: u,
    mutagenSchool: a.mutagenSchool,
    tianmaMode: a.tianmaMode
  }), v = Je(r.yearly[1], a.algorithm), b = dt({
    solarDate: n,
    timeIndex: i,
    leapMonthMode: a.leapMonthMode,
    gender: l,
    algorithm: a.algorithm,
    soulIndex: g,
    bodyIndex: S.bodyIndex,
    natalYearBranch: u,
    horoscopeYearStem: r.yearly[0],
    horoscopeYearBranch: r.yearly[1],
    suiqian12: v.suiqian12
  }), A = l === "中性", E = A ? Array(12).fill("") : ut({ fiveElementsClass: j, gender: l, yearBranch: u }), N = A ? Array(12).fill("") : mt({ yearStem: d, yearBranch: u, gender: l }), D = Array.from({ length: 12 }, (O, w) => ({
    range: [0, 0],
    heavenlyStem: U[m($ + w, 10)],
    earthlyBranch: P[m(2 + w)]
  })), k = Array.from({ length: 12 }, () => []);
  if (!A) {
    const O = { 水二局: 2, 木三局: 3, 金四局: 4, 土五局: 5, 火六局: 6 }[j], H = (l === "男" ? "阳" : "阴") === ne[u].yinYang;
    for (let z = 0; z < 12; z++) {
      const R = m(H ? g + z : g - z), Q = O + 10 * z, V = m($ + R, 10), J = m(2 + R);
      D[R] = {
        range: [Q, Q + 9],
        heavenlyStem: U[V],
        earthlyBranch: P[J]
      };
    }
    const Z = ft(u);
    for (let z = 0; z < 12; z++) {
      const R = Array.from({ length: 10 }, (V, J) => 12 * J + z + 1), Q = m(l === "男" ? Z + z : Z - z);
      k[Q] = R;
    }
  }
  const y = [];
  A && a.algorithm === "zhongzhou" && y.push(
    { palace: T[m(5 + g)], stars: ["天伤"] },
    { palace: T[m(7 + g)], stars: ["天使"] }
  );
  const B = Array.from({ length: 12 }, (O, w) => {
    const H = U[m($ + w, 10)], Z = P[m(2 + w)];
    return {
      index: w,
      name: T[w],
      isBodyPalace: S.bodyIndex === w,
      isOriginalPalace: Z !== "子" && Z !== "丑" && H === d,
      heavenlyStem: H,
      earthlyBranch: Z,
      majorStars: C[w],
      minorStars: x[w],
      adjectiveStars: b[w],
      changsheng12: E[w],
      boshi12: N[w],
      jiangqian12: v.jiangqian12[w],
      suiqian12: v.suiqian12[w],
      decadal: D[w],
      ages: k[w]
    };
  }), _ = a.algorithm === "zhongzhou" ? ne[u].soul : ne[f].soul;
  return {
    gender: l,
    solarDate: t,
    lunarDate: c.toString(!0),
    chineseDate: `${s.yearly.join("")} ${s.monthly.join("")} ${s.daily.join("")} ${s.hourly.join("")}`,
    rawDates: {
      lunarDate: c,
      chineseDate: s
    },
    time: kn[o],
    timeRange: Pn[o],
    sign: Vn(n),
    zodiac: Nn[u],
    earthlyBranchOfSoulPalace: f,
    earthlyBranchOfBodyPalace: P[m(S.bodyIndex + 2)],
    soul: _,
    body: ne[u].body,
    fiveElementsClass: j,
    palaces: B,
    rules: a,
    ...y.length ? { omittedGenderStars: y } : {}
  };
}
function Ce(e, n, t, a) {
  var N;
  const l = typeof n == "string" ? we(n) : n, o = Ze(l), i = Math.max(0, Math.min(12, Math.trunc(t))), s = e.rawDates.lunarDate, r = oe(l);
  if (e.gender === "中性")
    throw new Error("中性无性别盘不计算大限、小限及个人运限。");
  const c = be(l, i, {
    yearDivide: e.rules.horoscopeDivide,
    monthDivide: e.rules.horoscopeDivide,
    leapMonthMode: e.rules.leapMonthMode,
    solarTermMoment: a == null ? void 0 : a.solarTermMoment
  });
  let d = r.lunarYear - s.lunarYear + 1;
  if (e.rules.ageDivide === "birthday") {
    const D = (N = a == null ? void 0 : a.birthBirthdayMonthDay) != null ? N : we(e.solarDate);
    (l.month < D.month || l.month === D.month && l.day < D.day) && (d -= 1);
  }
  if (d < 1)
    throw new Error("独立紫微预览仅支持 1 岁及以上的有效运限。");
  const u = (d - 1) % 12 + 1, p = e.palaces.find((D) => D.ages.includes(u)), S = Math.min(...e.palaces.map((D) => D.decadal.range[0])), g = d < S ? d : S + (d - S) % 120, $ = e.palaces.find(
    (D) => g >= D.decadal.range[0] && g <= D.decadal.range[1]
  ), I = ["命宫", "财帛", "疾厄", "夫妻", "福德", "官禄"][d - 1], f = I ? e.palaces.find((D) => D.name === I) : void 0, j = $ != null ? $ : f;
  if (!p || !j)
    throw new Error("独立紫微预览无法定位运限宫位。");
  const T = !$ && !!f, M = h(c.yearly[1]), q = de(
    s,
    0,
    e.rules.leapMonthMode
  ), C = de(
    r,
    i,
    e.rules.leapMonthMode
  ), x = P.indexOf(e.rawDates.chineseDate.hourly[1]), v = m(
    M - (s.lunarMonth + q) + x + (r.lunarMonth + C)
  ), b = m(v + r.lunarDay - 1), A = m(b + P.indexOf(c.hourly[1])), E = (D, k, y, B, _) => ({
    index: D,
    name: k,
    heavenlyStem: y,
    earthlyBranch: B,
    palaceNames: Te(D),
    mutagen: re(y, e.rules.mutagenSchool),
    ..._ ? { stars: gt(y, B, _) } : {}
  });
  return {
    solarDate: o,
    lunarDate: r.toString(!0),
    decadal: E(
      j.index,
      T ? "童限" : "大限",
      j.heavenlyStem,
      j.earthlyBranch,
      "decadal"
    ),
    age: {
      ...E(p.index, "小限", p.heavenlyStem, p.earthlyBranch),
      nominalAge: d
    },
    yearly: {
      ...E(M, "流年", c.yearly[0], c.yearly[1], "yearly"),
      yearlyDecStar: Je(c.yearly[1], e.rules.algorithm)
    },
    monthly: E(v, "流月", c.monthly[0], c.monthly[1], "monthly"),
    daily: E(b, "流日", c.daily[0], c.daily[1], "daily"),
    hourly: E(A, "流时", c.hourly[0], c.hourly[1], "hourly")
  };
}
function me(e, n) {
  var o;
  const t = (o = e.brightness) != null ? o : "", a = t === "不" ? "不得" : t, l = a ? n != null && n.parenBrightness ? `(${a})` : a : "";
  return `${e.name}${l}${e.mutagen ? `·化${e.mutagen}` : ""}`;
}
function Me(e) {
  const n = e.filter((t) => t.name === "命宫" || t.isBodyPalace).flatMap((t) => t.majorStars.map((a) => a.name));
  return n.length ? n : e.flatMap((t) => t.majorStars.map((a) => a.name));
}
const Ie = (e) => `${e.year}-${String(e.month).padStart(2, "0")}-${String(e.day).padStart(2, "0")}`, _e = (e) => e === 23 ? 12 : Math.floor((e + 1) / 2), We = {
  life: "整体人生",
  destiny: "命局综述",
  relationship: "婚恋关系",
  "relationship-push": "关系推进",
  "relationship-decision": "关系去留",
  children: "子女亲缘",
  "career-wealth": "事业财运",
  "job-change": "工作变动",
  "startup-partnership": "创业合作",
  "investment-partnership": "投资合作",
  recent: "近期趋势",
  family: "家庭六亲",
  "home-move": "搬家置业",
  "settle-relocate": "定居换城",
  social: "人际合作",
  emotion: "情绪调节",
  health: "健康养护",
  study: "学业成长",
  "study-advance": "考证进修",
  "exam-landing": "考试准备",
  "reconciliation-decision": "复合判断",
  growth: "成长课题",
  talent: "天赋优势",
  chat: "自由问答"
}, Xe = {
  life: "命宫、身宫、福德宫及十二宫关系",
  destiny: "命身宫、主辅星和实际列出的四化",
  relationship: "夫妻宫、命身宫及相关四化",
  "relationship-push": "夫妻宫、福德宫、迁移宫，结合双方意愿与沟通",
  "relationship-decision": "夫妻宫、福德宫及双方已知相处条件",
  "reconciliation-decision": "夫妻宫、福德宫、迁移宫及实际分歧，不预设对方意愿",
  children: "子女宫及其相关星曜",
  "career-wealth": "官禄宫、财帛宫、迁移宫及命身宫",
  "job-change": "官禄宫、迁移宫、福德宫及实际工作选择",
  "startup-partnership": "官禄宫、财帛宫、迁移宫及合作职责",
  "investment-partnership": "财帛宫、田宅宫、福德宫及出资和风险承担",
  recent: "已选运限层级及其与本命的对应",
  family: "父母宫、兄弟宫、子女宫和田宅宫",
  "home-move": "田宅宫、迁移宫及居住成本",
  "settle-relocate": "迁移宫、田宅宫、官禄宫及现实地点选择",
  social: "迁移宫、兄弟宫、夫妻宫及合作边界",
  emotion: "福德宫、命宫、疾厄宫及用户描述的压力",
  health: "疾厄宫、父母宫、福德宫及用户已知情况；传统取象不作为医学诊断",
  study: "官禄宫、父母宫、福德宫及实际学习计划",
  "study-advance": "官禄宫、父母宫、福德宫及学习目标",
  "exam-landing": "官禄宫、父母宫、迁移宫及备考条件，不断言考试结果",
  growth: "命宫、身宫、福德宫及现实成长目标",
  talent: "命宫、身宫、官禄宫及实际训练经历",
  chat: "与问题相关且实际列出的宫位与星曜"
}, Ae = ["decadal", "yearly", "monthly", "daily", "hourly", "age"], ae = { decadal: "大限", yearly: "流年", monthly: "流月", daily: "流日", hourly: "流时", age: "小限" }, en = {
  sanhe: "三合：核对相关宫位、对宫及三方的星曜组合。",
  feixing: "飞星：核对本命宫干四化及所列运限四化落点；若列出运限宫名映射，须按说明沿用本命宫干，不把它当作另起运限宫干或流曜飞化。",
  sihua: "四化：区分生年与各运限四化，逐项核对化星及所在宫。",
  zhongzhou: "中州：核对安星对宫借星、双星同宫、邻宫夹辅与各层流曜叠冲。"
}, pt = {
  default: "默认",
  zhongzhou: "中州",
  beipai: "北派"
}, $t = {
  default: "通行四化",
  zhongzhou: "中州四化",
  quanshu: "全书四化",
  tianfu: "天府科四化"
}, St = {
  heaven: "天盘",
  earth: "地盘（身宫立极）",
  human: "人盘（福德立极）"
}, It = {
  "split-15": "闰月修正启用（十五日分界）",
  same: "闰月修正关闭（沿用本月）",
  next: "闰月按次月处理"
}, jt = {
  normal: "农历年",
  exact: "立春"
}, wt = {
  normal: "农历年",
  exact: "立春"
}, bt = {
  forward: "归次日",
  current: "归当日"
};
function nn(e) {
  var n, t, a;
  return [
    `${pt[e.algorithm]}安星`,
    ...e.mutagenSchool !== "default" ? [$t[e.mutagenSchool]] : [],
    ...e.plateType !== "heaven" ? [St[e.plateType]] : [],
    ...e.tianmaMode !== "year" ? ["月马"] : [],
    It[e.leapMonthMode],
    `年分界=${(n = jt[e.yearDivide]) != null ? n : e.yearDivide}，运限分界=${(t = wt[e.horoscopeDivide]) != null ? t : e.horoscopeDivide}，晚子日界=${(a = bt[e.dayDivide]) != null ? a : e.dayDivide}${e.ageDivide === "birthday" ? "，年龄分界=按生辰" : ""}`
  ].join("；");
}
async function ze(e) {
  var M, q, C;
  const { birth: n } = e;
  if (n.clock.kind !== "exact") throw new Error("独立紫微预览需要精确出生时分秒。");
  const t = {
    year: n.year,
    month: n.month,
    day: n.day,
    ...n.clock,
    calendar: n.calendar,
    leapMonth: n.leapMonth,
    timezone: n.timezone,
    timeZoneId: n.timeZoneId,
    applyChinaDst: n.applyChinaDst,
    timeStandard: n.timeStandard,
    longitude: n.longitude
  }, a = rn(t), l = await on(t, a), o = sn(t), i = pe(new Date(l.timestamp), a.timezone), s = Ke(e.rules), r = _e(i.hour), c = s.dayDivide === "forward" && r === 12 ? pe(new Date(cn(i.year, i.month - 1, i.day + 1)), 0) : i, d = s.dayDivide === "forward" && r === 12 ? 0 : r;
  if (c.year < 1 || c.year > 2500) throw new Error("独立紫微排盘日期须在公元 1 至 2500 年。");
  const u = xt({
    solarDate: { year: c.year, month: c.month, day: c.day },
    timeIndex: d,
    gender: e.gender,
    rules: s,
    solarTermMoment: { year: i.year, month: i.month, day: i.day, hour: i.hour, minute: i.minute, second: i.second }
  }), p = (x) => ({ name: x.name, type: x.type, scope: x.scope, ...x.brightness ? { brightness: x.brightness } : {}, ...x.mutagen ? { mutagen: x.mutagen } : {} }), S = u.palaces.map((x) => {
    const v = re(x.heavenlyStem, s.mutagenSchool);
    if (v.length !== 4) throw new Error(`紫微${x.name}宫干四化数据不完整。`);
    const b = ["禄", "权", "科", "忌"].map((A, E) => {
      const N = u.palaces.filter((k) => [...k.majorStars, ...k.minorStars].some((y) => y.name === v[E]));
      if (N.length !== 1)
        throw new Error(`紫微${x.name}化${A}落宫无法确认。`);
      const D = N[0];
      return {
        mutagen: A,
        star: v[E],
        targetIndex: D.index,
        targetName: D.name,
        targetBranch: D.earthlyBranch,
        relation: D.index === x.index ? "self" : (D.index + 6) % 12 === x.index ? "opposite" : "other"
      };
    });
    return {
      index: x.index,
      name: x.name,
      isBodyPalace: x.isBodyPalace,
      isOriginalPalace: x.isOriginalPalace,
      heavenlyStem: x.heavenlyStem,
      earthlyBranch: x.earthlyBranch,
      majorStars: x.majorStars.map(p),
      minorStars: x.minorStars.map(p),
      adjectiveStars: x.adjectiveStars.map(p),
      changsheng12: x.changsheng12,
      boshi12: x.boshi12,
      jiangqian12: x.jiangqian12,
      suiqian12: x.suiqian12,
      decadal: x.decadal,
      ages: x.ages,
      flyingTransformations: b
    };
  }), g = (q = (M = u.chineseDate) == null ? void 0 : M.match(/^[甲乙丙丁戊己庚辛壬癸]/)) == null ? void 0 : q[0], $ = un(S, g), I = {
    solarDate: u.solarDate,
    lunarDate: u.lunarDate,
    chineseDate: u.chineseDate,
    time: u.time,
    timeRange: u.timeRange,
    sign: u.sign,
    zodiac: u.zodiac,
    soulBranch: u.earthlyBranchOfSoulPalace,
    bodyBranch: u.earthlyBranchOfBodyPalace,
    soul: u.soul,
    body: u.body,
    fiveElementsClass: u.fiveElementsClass,
    palaces: S,
    patterns: $
  }, f = e.referenceTime ? (() => {
    var se, K;
    const x = Date.parse(e.referenceTime);
    if (x < a.utcTimestamp) throw new Error("运限参考时刻不得早于出生瞬时。");
    const v = n.timeZoneId ? ln(n.timeZoneId)(x) : a.timezone, b = pe(new Date(x), v);
    if (b.year < 1 || b.year > 2500) throw new Error("运限当地年份须在公元 1 至 2500 年。");
    const A = _e(b.hour), E = s.dayDivide === "current" && A === 12 ? 0 : A, N = Ce(u, { year: b.year, month: b.month, day: b.day }, E, {
      solarTermMoment: { year: b.year, month: b.month, day: b.day, hour: b.hour, minute: b.minute, second: b.second },
      birthBirthdayMonthDay: { month: i.month, day: i.day }
    }), D = !!e.includeTimeline, k = Object.fromEntries(Ae.map((ee) => {
      const Y = N[ee];
      return [ee, {
        index: Y.index,
        name: Y.name,
        heavenlyStem: Y.heavenlyStem,
        earthlyBranch: Y.earthlyBranch,
        palaceNames: Y.palaceNames,
        mutagen: Y.mutagen,
        mutagenPlacements: Pe(S, Y),
        ...D ? { palaceFlying: wn(S, Y.palaceNames) } : {},
        ..."nominalAge" in Y ? { nominalAge: Y.nominalAge } : {},
        ..."stars" in Y && Y.stars ? { stars: Y.stars.map((G) => G.map(p)) } : {}
      }];
    })), y = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"], _ = (Math.max(0, Ne.indexOf(k.yearly.heavenlyStem)) % 5 * 2 + 2) % 10, O = u.rawDates.lunarDate.lunarMonth + de(u.rawDates.lunarDate, 0, s.leapMonthMode), w = u.rawDates.chineseDate.hourly[1], H = xn.indexOf(w), Z = H >= 0 ? (k.yearly.index - O + H + 1 + 24) % 12 : (k.monthly.index - Math.max(0, y.indexOf(k.monthly.earthlyBranch)) + 12) % 12, z = e.includeTimeline ? Array.from({ length: 12 }, (ee, Y) => {
      const G = (Z + Y) % 12, W = Ne[(_ + Y) % 10], X = y[Y], ce = S[G], F = re(W, s.mutagenSchool), le = Te(G);
      return {
        lunarMonth: Y + 1,
        index: G,
        heavenlyStem: W,
        earthlyBranch: X,
        natalPalaceName: ce.name,
        mutagen: F,
        mutagenPlacements: Pe(S, { name: `流月${Y + 1}月`, mutagen: F, palaceNames: le })
      };
    }) : void 0, R = (K = (se = S[N.decadal.index]) == null ? void 0 : se.decadal) == null ? void 0 : K.range, Q = R == null ? void 0 : R[0], V = R == null ? void 0 : R[1], J = c.year, fe = N.age.nominalAge, ie = e.includeTimeline && typeof Q == "number" && typeof V == "number" ? Array.from({ length: Math.max(0, V - Q + 1) }, (ee, Y) => {
      var le, Ye;
      const G = Q + Y, W = J + G - 1, X = Math.min(28, i.day), F = Ce(u, { year: W, month: i.month, day: X }, E, {
        birthBirthdayMonthDay: { month: i.month, day: X }
      }).yearly;
      return {
        age: G,
        solarYear: W,
        isReferenceAge: G === fe,
        index: F.index,
        heavenlyStem: F.heavenlyStem,
        earthlyBranch: F.earthlyBranch,
        ganZhi: `${F.heavenlyStem}${F.earthlyBranch}`,
        natalPalaceName: (Ye = (le = S[F.index]) == null ? void 0 : le.name) != null ? Ye : "",
        mutagen: F.mutagen
      };
    }) : void 0;
    return {
      utcTimestamp: x,
      localDateTime: `${Ie(b)}T${String(b.hour).padStart(2, "0")}:${String(b.minute).padStart(2, "0")}:${String(b.second).padStart(2, "0")}`,
      timezone: v,
      timeIndex: A,
      calculationIndex: E,
      lunarDate: N.lunarDate,
      layers: k,
      ...z ? { monthlyTimeline: z } : {},
      ...ie ? { yearlyTimeline: ie } : {},
      ...xe(b) ? { lunarDateWarning: xe(b) } : {}
    };
  })() : null, j = e.includeTimeline ? [...S].sort((x, v) => x.decadal.range[0] - v.decadal.range[0]).map((x) => ({
    index: x.index,
    startAge: x.decadal.range[0],
    endAge: x.decadal.range[1],
    heavenlyStem: x.heavenlyStem,
    earthlyBranch: x.earthlyBranch,
    palaceName: x.name,
    mutagens: re(x.heavenlyStem, s.mutagenSchool)
  })) : void 0, T = e.dailyRange ? Sn(e.dailyRange, e.referenceTime ? Date.parse(e.referenceTime) : void 0) : void 0;
  return {
    input: { birth: n, gender: e.gender, ...e.referenceTime ? { referenceTime: e.referenceTime } : {}, ...e.includeTimeline !== void 0 ? { includeTimeline: e.includeTimeline } : {}, ...e.dailyRange ? { dailyRange: e.dailyRange } : {}, ...e.rules ? { rules: e.rules } : {}, ...e.prompt ? { prompt: e.prompt } : {} },
    basis: { utcDateTime: a.utcDateTime, localDateTime: a.localDateTime, timezone: a.timezone, ..."usedChinaDstCorrection" in a && a.usedChinaDstCorrection ? { usedChinaDstCorrection: !0 } : {}, ...o ? { chinaDstWarning: o } : {}, correctedLocalDateTime: `${Ie(i)}T${String(i.hour).padStart(2, "0")}:${String(i.minute).padStart(2, "0")}:${String(i.second).padStart(2, "0")}`, timeIndex: r, effectiveDate: Ie(c), effectiveTimeIndex: d, trueSolarCorrection: (C = l.correction) != null ? C : null, rules: s },
    natal: I,
    reference: f,
    ...j ? { decadalTimeline: j } : {},
    ...T ? { dailyRange: T } : {},
    limitations: [
      ...e.includeTimeline ? ["已开启十二大限、当前大限十年流年、流年十二流月时间线与运限十二宫逐宫飞化结构。"] : ["默认仅展开指定参考瞬时运限四化定位；如需十二大限、十年流年与十二流月时间线，可在排盘设置中开启完整运限时间线。"],
      "运限四化仅定位该层化星的本命与动态宫位，不直接证明现实事件应期。",
      s.ageDivide === "birthday" ? "运限年龄按公历出生日换岁（按生辰换岁口径），超过 120 岁按小限 12 岁、大限 120 岁循环续行；排盘与飞化结果按自研紫微引擎与本命宫干规则计算。" : "运限年龄使用农历自然年换岁（农历年换岁口径），超过 120 岁按小限 12 岁、大限 120 岁循环续行；排盘与飞化结果按自研紫微引擎与本命宫干规则计算。",
      s.yearDivide === "exact" || s.horoscopeDivide === "exact" ? "农历与干支历法基于统一历法引擎计算，按精确交节瞬时分界；重大边界仍建议核对出生记录。" : "农历与干支历法基于统一历法引擎计算，按农历正月初一换年换月分界。",
      ...new Set([xe(c), f == null ? void 0 : f.lunarDateWarning, o].filter((x) => !!x))
    ]
  };
}
async function Ee(e) {
  if (e.birth.clock.kind === "exact") return ze(e);
  const { ziweiBirthSegments: n } = await import("./ziwei-birth-range-CkGpnjfg.js"), t = await n(e.birth);
  if (e.referenceTime && Date.parse(e.referenceTime) < t.segments.at(-1).endTimestamp - 1e3) throw new Error("运限参考时刻不得早于任一出生候选瞬时。");
  const { clock: a, calendar: l, leapMonth: o, ...i } = e.birth, s = [];
  for (const c of t.segments) {
    const d = c.localStart, u = {
      ...i,
      year: d.year,
      month: d.month,
      day: d.day,
      calendar: "solar",
      timezone: c.timezone,
      clock: { kind: "exact", hour: d.hour, minute: d.minute, second: d.second }
    }, p = await ze({ ...e, birth: u, prompt: void 0 });
    s.push({ ...c, chart: p });
  }
  const r = {
    soulBranch: [...new Set(s.map((c) => c.chart.natal.soulBranch))],
    bodyBranch: [...new Set(s.map((c) => c.chart.natal.bodyBranch))],
    fiveElementsClass: [...new Set(s.map((c) => c.chart.natal.fiveElementsClass))]
  };
  return {
    input: { birth: e.birth, gender: e.gender, ...e.referenceTime ? { referenceTime: e.referenceTime } : {}, ...e.includeTimeline !== void 0 ? { includeTimeline: e.includeTimeline } : {}, ...e.dailyRange ? { dailyRange: e.dailyRange } : {}, ...e.rules ? { rules: e.rules } : {}, ...e.prompt ? { prompt: e.prompt } : {} },
    unknown: { source: t.source, possible: r, candidates: s, limitation: "每段首秒为计算样本，不能视为确定出生瞬时；全部候选应结合出生记录核定。" }
  };
}
const vt = 8 * 36e5, Dt = Date.UTC(2e3, 0, 1);
function Bt(e, n, t) {
  const a = Math.round((Date.UTC(e, n - 1, t) - Dt) / 864e5);
  return pn(54 + a);
}
function Tt(e, n) {
  return n === 1 ? ke(e - 1, 11) : ke(e, n - 2);
}
function Mt(e, n, t) {
  var $;
  const a = e.natal.palaces;
  if (!a.length || !a.every((I) => {
    var f;
    return Array.isArray((f = I.decadal) == null ? void 0 : f.range) && I.decadal.range.length === 2;
  }))
    return "";
  const l = e.reference ? e.reference.utcTimestamp : Date.now(), o = e.reference ? Number(e.reference.localDateTime.slice(0, 4)) : NaN, i = Number.isInteger(o) && o >= 1900 && o <= 2100 ? o : new Date(l + vt).getUTCFullYear(), s = e.reference ? `${e.reference.layers.yearly.heavenlyStem}${e.reference.layers.yearly.earthlyBranch}` : "", r = s && ue(i) !== s && ue(i - 1) === s ? i - 1 : i, c = Number(e.basis.effectiveDate.slice(0, 4)), d = typeof (($ = e.reference) == null ? void 0 : $.layers.age.nominalAge) == "number" ? e.reference.layers.age.nominalAge : Number.isFinite(c) ? r - c + 1 : NaN, u = [];
  if (t) {
    const I = [...a].sort((f, j) => f.decadal.range[0] - j.decadal.range[0]).slice(0, 8).map((f) => {
      const [j, T] = f.decadal.range, M = Number.isFinite(d) && d >= j && d <= T;
      return `${f.name}${f.heavenlyStem}${f.earthlyBranch}(${j}-${T}${M ? "·当前" : ""})`;
    }).join("｜");
    u.push(`大限：${I}`);
  }
  const p = $n(n, r, l, Number.isFinite(c) ? c : void 0), S = p.years.map((I) => {
    var A, E;
    const f = ue(I), j = f[0], T = f[1], M = a.find((N) => N.earthlyBranch === T), q = re(j, e.basis.rules.mutagenSchool), C = (A = q[0]) != null ? A : "", x = (E = q[3]) != null ? E : "", v = C && x ? `·禄${C}/忌${x}` : "", b = M ? `落${M.name}${T}` : `落${T}宫`;
    return `${I}${f}(${b}${v})`;
  }).join("｜");
  u.push(`流年：${S}`);
  const g = [];
  if (p.months.length > 0 && g.push(
    `参考流月：${p.months.map((I) => `${I.year}/${I.month}月${Tt(I.year, I.month)}`).join("｜")}`
  ), p.dates.length > 0) {
    const I = p.dates.map((f) => `${f.month}/${f.day}${Bt(f.year, f.month, f.day)}`);
    if (I.length > 8) {
      g.length > 0 && (u.push(g.join("；")), g.length = 0);
      const f = [];
      for (let j = 0; j < I.length; j += 8)
        f.push(I.slice(j, j + 8).join("｜"));
      u.push(`参考流日（共${I.length}天）：
${f.join(`
`)}`);
    } else
      g.push(`参考流日：${I.join("｜")}`);
  }
  return g.length > 0 && u.push(g.join("；")), `【运限动态与流年四化（压平精要）】
${u.join(`
`)}`;
}
function Le(e, n, t) {
  var C, x, v, b, A, E, N, D, k;
  const a = (C = t == null ? void 0 : t.scope) != null ? C : e.reference ? "full" : "origin";
  if (a !== "origin" && !e.reference) throw new Error("选择运限层级必须提供参考时刻。");
  const l = a === "origin" ? [] : a === "full" ? Ae : [a], o = e.natal.palaces, i = o.map((y) => {
    const B = o[(y.index + 6) % 12], _ = y.majorStars.length ? y.majorStars.map((w) => me(w)).join("、") : `无（空宫，借对宫${B.name}${B.earthlyBranch}：${B.majorStars.map((w) => me(w)).join("、") || "无主星"}）`, O = [y.changsheng12 ? `长生${y.changsheng12}` : "", y.boshi12 ? `博士${y.boshi12}` : "", y.suiqian12 ? `岁前${y.suiqian12}` : "", y.jiangqian12 ? `将前${y.jiangqian12}` : ""].filter(Boolean).join("、");
    return `${y.name}（${y.heavenlyStem}${y.earthlyBranch}${y.isBodyPalace ? "，身宫" : ""}）：主星${_}；辅星${y.minorStars.map((w) => `${w.name}${w.mutagen ? `·化${w.mutagen}` : ""}`).join("、") || "无"}；杂曜${y.adjectiveStars.map((w) => w.name).join("、") || "无"}${O ? `；四圈［${O}］` : ""}；大限${y.decadal.range.join("–")}岁`;
  }).join(`
`), s = o.find((y) => y.name === "命宫"), c = [s.index, (s.index + 4) % 12, (s.index + 8) % 12, (s.index + 6) % 12].map((y) => {
    const B = o[y], _ = o[(y + 6) % 12], O = B.majorStars.length ? B.majorStars : _.majorStars, w = B.majorStars.length ? "" : "（借对宫）";
    return `${B.name}${B.earthlyBranch}${w}［${O.map((H) => me(H)).join("、") || "无"}］`;
  }).join(" + "), d = vn(e.natal.palaces), u = (x = t == null ? void 0 : t.schools) != null && x.includes("feixing") ? Dn(e.natal.palaces) : "", p = !!(e.input.includeTimeline || (v = t == null ? void 0 : t.schools) != null && v.includes("zhongzhou")), S = l.map((y) => {
    var O;
    const B = e.reference.layers[y], _ = `${ae[y]}：${B.heavenlyStem}${B.earthlyBranch}，宫位索引${B.index}${B.nominalAge === void 0 ? "" : `，虚岁${B.nominalAge}`}；四化禄权科忌依序为${B.mutagen.join("、")}；${je(B.mutagenPlacements)}`;
    return p ? `${_}；十二宫序${B.palaceNames.join("、")}；流曜${((O = B.stars) == null ? void 0 : O.map((w, H) => w.length ? `${e.natal.palaces[H].earthlyBranch}宫${w.map((Z) => Z.name).join("、")}` : "").filter(Boolean).join("；")) || "未列"}。` : `${_}。`;
  }).join(`
`), g = (b = e.reference) != null && b.layers ? An(
    Mn(
      e.natal.palaces,
      l.includes("decadal") ? e.reference.layers.decadal.mutagenPlacements : void 0,
      l.includes("yearly") ? e.reference.layers.yearly.mutagenPlacements : void 0
    )
  ) : "", $ = (A = t == null ? void 0 : t.schools) != null && A.includes("feixing") ? l.map((y) => {
    const B = e.reference.layers[y], _ = Tn(e.natal.palaces, ae[y], B.palaceNames);
    return `【${ae[y]}宫名对应的本命宫干飞化】
${ae[y]}重点引动（三方命财官迁→本命重点宫禄忌）：${_}
${bn(e.natal.palaces, B.palaceNames)}`;
  }).join(`

`) : "", I = [
    e.decadalTimeline ? `【十二大限】
${e.decadalTimeline.map((y) => `${y.startAge}–${y.endAge}岁：${y.palaceName}（${y.heavenlyStem}${y.earthlyBranch}，宫位索引${y.index}），四化禄权科忌依序为${y.mutagens.join("、")}`).join(`
`)}` : "",
    (E = e.reference) != null && E.yearlyTimeline ? `【当前大限十年流年时间线】
${e.reference.yearlyTimeline.map((y) => `${y.solarYear}年（虚岁${y.age}${y.isReferenceAge ? "，当前" : ""}）${y.ganZhi}：流年命宫叠本命${y.natalPalaceName}（索引${y.index}），四化${y.mutagen.join("、")}`).join(`
`)}` : "",
    (N = e.reference) != null && N.monthlyTimeline ? `【流年十二流月时间线】
${e.reference.monthlyTimeline.map((y) => `农历${y.lunarMonth}月（${y.heavenlyStem}${y.earthlyBranch}）：流月命宫叠本命${y.natalPalaceName}（索引${y.index}）；${je(y.mutagenPlacements)}`).join(`
`)}` : ""
  ].filter(Boolean).join(`

`), f = (D = t == null ? void 0 : t.topic) != null ? D : "life", j = e.input.gender === "male" ? "男" : e.input.gender === "female" ? "女" : "", T = mn("ziwei", e, n), M = En(e.natal.palaces);
  return { text: [
    `【紫微斗数】
${j ? `性别：${j}；` : ""}出生瞬时 ${e.basis.utcDateTime}，出生地钟表 ${e.basis.localDateTime}，排盘钟表 ${e.basis.correctedLocalDateTime}；安星日 ${e.basis.effectiveDate}、时辰索引 ${e.basis.effectiveTimeIndex}。
命宫${e.natal.soulBranch}，身宫${e.natal.bodyBranch}，命主${e.natal.soul}，身主${e.natal.body}，${e.natal.fiveElementsClass}；${e.natal.chineseDate}。
命宫三方四正（命/财/官/迁）：${c}。`,
    T.length ? `【局势要点】
${T.join(`
`)}` : "",
    `【计算口径】
${nn(e.basis.rules)}。`,
    `【本命十二宫】
${i}`,
    `【本命宫干四化】
${d}`,
    M ? `【空宫借星、夹宫与核心自化核验】
${M}` : "",
    u ? `【飞星关键脉络（离心自化/对宫/集禄集忌）】
${u}` : "",
    `【本命格局】
${dn(e.natal.patterns)}`,
    `【格局叠合与成败制衡关系】
${gn(e.natal.palaces, e.natal.patterns)}`,
    Mt(e, n, a === "origin" || a === "full" || a === "decadal"),
    e.dailyRange ? In(e.dailyRange, e.natal.palaces) : "",
    I,
    S ? `【运限】
参考当地 ${e.reference.localDateTime}（UTC${e.reference.timezone >= 0 ? "+" : ""}${e.reference.timezone}）；${S}` : "",
    g ? `【三代四化叠宫引动（本命×大限×流年）】
${g}` : "",
    $ ? `【运限宫名映射说明】
以下将本命物理宫的宫干四化按所选运限宫名重新标注；沿用本命宫干及本命化星，未另起运限宫干，也不计算流曜或跨层飞化。

${$}` : "",
    `【主题】
${We[f]}；优先核对${Xe[f]}。根据盘中列出的实际宫位和星曜回答，列出依据、不同解释及需要现实核验的条件，不虚构未计算的格局或飞化。`,
    yn(fn(e, t == null ? void 0 : t.schools)),
    (k = t == null ? void 0 : t.schools) != null && k.length ? `【解读口径】
${t.schools.map((y) => en[y]).join(`
`)}` : "",
    t != null && t.includeClassics ? Oe(qe(Me(e.natal.palaces)), "典籍片段") : "",
    `【限制】
${e.limitations.join(`
`)}`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
function tn(e, n, t) {
  var S, g, $, I;
  if (!("unknown" in e)) {
    if ((t == null ? void 0 : t.candidateIndex) !== void 0) throw new Error("精确出生不接受候选索引。");
    return Le(e, n, t);
  }
  const { unknown: a } = e, l = t == null ? void 0 : t.candidateIndex;
  if (l !== void 0) {
    const f = a.candidates[l];
    if (!f) throw new Error("紫微出生候选索引超出范围。");
    const j = Le(f.chart, n, t);
    return { text: `【出生候选 ${l}】
范围 UTC ${new Date(f.startTimestamp).toISOString()} 至 ${new Date(f.endTimestamp).toISOString()}（终点不含）。以下出生时刻是该候选首秒的计算样本，不是已核实的出生瞬时。

${j.text}` };
  }
  const o = (S = t == null ? void 0 : t.scope) != null ? S : e.input.referenceTime ? "full" : "origin";
  if (o !== "origin" && !e.input.referenceTime) throw new Error("选择运限层级必须提供参考时刻。");
  const i = o === "origin" ? [] : o === "full" ? Ae : [o], s = a.candidates.map((f, j) => {
    const T = f.chart, M = T.natal, q = M.palaces.map((x) => `${x.name}${x.earthlyBranch}：${x.majorStars.map((v) => `${v.name}${v.mutagen ? `化${v.mutagen}` : ""}`).join("、") || "无主星"}`).join("；"), C = i.map((x) => {
      var b, A;
      const v = T.reference.layers[x];
      return `${ae[x]}${v.heavenlyStem}${v.earthlyBranch}，${(A = (b = M.palaces[v.index]) == null ? void 0 : b.name) != null ? A : `第${v.index + 1}宫`}，${je(v.mutagenPlacements)}`;
    }).join("；");
    return `候选 ${j}：UTC ${new Date(f.startTimestamp).toISOString()} 至 ${new Date(f.endTimestamp).toISOString()}（不含终点），当地 UTC${f.timezone >= 0 ? "+" : ""}${f.timezone}；命宫${M.soulBranch}、身宫${M.bodyBranch}、${M.fiveElementsClass}。
${q}${C ? `
运限：${C}` : ""}`;
  }), r = (g = t == null ? void 0 : t.topic) != null ? g : "life", c = ($ = t == null ? void 0 : t.schools) == null ? void 0 : $.map((f) => en[f]).join(`
`), d = a.candidates[0].chart.basis.rules, u = e.input.gender === "male" ? "男" : e.input.gender === "female" ? "女" : "";
  return { text: [
    `【紫微出生时段候选】
${u ? `性别：${u}；` : ""}当地日 ${a.source.solarDate}；${a.source.shichen ? `指定民用时辰索引 ${a.source.shichen.index}（${a.source.shichen.startHour}:00 至 ${a.source.shichen.endHour}:00，不含终点）` : "出生时辰未知"}；${"timeZoneId" in a.source ? `时区 ${a.source.timeZoneId}` : `时区 UTC${a.source.timezone}`}；${"requiredTimezone" in a.source ? `只保留 UTC${a.source.requiredTimezone}；` : ""}排除 ${a.source.excludedSeconds} 秒；共 ${a.candidates.length} 个连续候选。${a.limitation}`,
    `【计算口径】
${nn(d)}；${e.input.birth.timeStandard === "true-solar" ? `按经度 ${e.input.birth.longitude}° 校正真太阳时` : "采用当地民用时间"}。`,
    `【候选取值】
命宫：${a.possible.soulBranch.join("、")}；身宫：${a.possible.bodyBranch.join("、")}；五行局：${a.possible.fiveElementsClass.join("、")}。`,
    `【候选盘】
${s.join(`

`)}
主星以外的完整星曜与各层运限见结构化结果；可按 candidateIndex 选择一个候选生成详细提示词。`,
    `【主题】
${We[r]}；优先核对${Xe[r]}。分别指出各候选的共同点、差异和现实核验条件，不把任一候选当作已确定命盘。`,
    c ? `【解读口径】
${c}${(I = t == null ? void 0 : t.schools) != null && I.includes("feixing") && i.length ? `
各候选的运限宫名与本命宫干飞化映射未在比较摘要展开；可通过 candidateIndex 选择候选查看。` : ""}` : "",
    t != null && t.includeClassics ? Oe(hn(a.candidates.flatMap((f) => qe(Me(f.chart.natal.palaces)))), "典籍片段") : "",
    `【限制】
${[...new Set(a.candidates.flatMap((f) => f.chart.limitations))].join(`
`)}`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
async function At(e) {
  const n = await Ee(e), t = "unknown" in n ? [`候选时段：${n.unknown.candidates.length}`, `命宫候选：${n.unknown.possible.soulBranch.join("、")}`] : [`命宫：${n.natal.soulBranch}`, `身宫：${n.natal.bodyBranch}`, n.natal.fiveElementsClass];
  return { data: n, summary: { title: "紫微斗数", lines: t }, prompt: tn(n, e.question, e.prompt) };
}
async function Et(e, n, t, a) {
  const l = await Ee(n);
  if (!an(e, l)) throw new Error("紫微盘面与出生资料或运限时刻不一致。");
  return tn(l, t, a != null ? a : n.prompt);
}
const Rt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  calculateZiweiIndependentData: Ee,
  collectZiweiMajorStars: Me,
  formatZiweiStarLabel: me,
  promptForSavedZiweiIndependent: Et,
  ziweiIndependent: At
}, Symbol.toStringTag, { value: "Module" }));
export {
  vn as a,
  xt as b,
  Ee as c,
  Me as d,
  je as e,
  me as f,
  re as g,
  Rt as h,
  Ke as n,
  At as z
};
