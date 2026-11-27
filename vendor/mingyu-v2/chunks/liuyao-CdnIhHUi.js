import { r as gn } from "./random-BgZhAgw2.js";
import { f as Mn } from "./defaults-Cl9WzkM4.js";
import { E as Ci, s as Y, r as G, d as Si, h as Ji, e as Qi, o as kn, q as wi, p as Pi, t as pn, g as In } from "./calendar-B2sdi6Qs.js";
import { C as Ln, S as Fn, i as ei, d as X, e as _n, b as Yi, a as si, g as qi } from "./relations-DHpbdPo2.js";
import { h as _i } from "./huangji-hexagrams-DYOHfWJH.js";
import { s as Nn } from "./json-value-BssMKh1L.js";
import { r as Yn, f as Bn } from "./prompt-selection-BmH-jNex.js";
import { d as Vn, p as Xi, f as Hn, b as On } from "./situation-digest-B3lJx-Uw.js";
import { i as Gn } from "./ziwei-DHrjizXe.js";
import { e as Pn } from "./zhouyi-text-CV-h_YIv.js";
const qn = [
  {
    category: "wealth",
    title: "黄金策 · 求财篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "财福同旺，何须卜筮；财衰鬼旺，买卖多乖。兄爻发动，破耗难免；子孙持世，日进斗金。",
    explanation: "以妻财为用神，子孙为原神，兄弟为忌神，官鬼为泄神。财旺子兴为大吉，兄鬼持世动发为破败之兆。"
  },
  {
    category: "career",
    title: "黄金策 · 求官篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "官星克世，显贵之兆；鬼旺身衰，反成灾祸。父母持世文书稳，子孙发动罢官归。",
    explanation: "以官鬼为用神，父母为原神（主文书权柄），子孙为忌神（克官），兄弟为竞争。官旺印成必得晋升。"
  },
  {
    category: "marriage",
    title: "黄金策 · 婚姻篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "男占财为妇，女占鬼为夫；应世相生相合者，百年琴瑟喜和谐。世克应爻妻听从，应克世爻夫受屈。",
    explanation: "男测以妻财为用，女测以官鬼为用，兼看应爻（对方）与世爻（自己）之生克比和。六合大吉，六冲主散。"
  },
  {
    category: "health",
    title: "黄金策 · 疾病篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "官鬼为病子为药，世爻受克病沉疴。鬼爻入墓缠绵久，子孙持世霍然愈。",
    explanation: "以官鬼为病症，子孙为医药，世爻为患者本身。官弱子旺则疾自消，鬼旺世衰则危殆。"
  },
  {
    category: "travel",
    title: "黄金策 · 出行篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "世动身摇心欲往，应爻受阻迟不发。子孙临世平安路，官鬼当头盗贼惊。",
    explanation: "以世爻为自身，应爻为目的地，子孙为平安福神，官鬼兄弟为险阻破耗。世动子旺一路顺风。"
  },
  {
    category: "lost",
    title: "黄金策 · 失物篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "鬼临玄武贼人盗，财落空亡寻不见。用神旺相在内卦，不出家门自可寻。",
    explanation: "以所失之物之六亲为用神（金银钱物看财，书画文书看父，车船看父，牲畜小宠看子）。内卦在家中，外卦在远方。"
  },
  {
    category: "litigation",
    title: "黄金策 · 词讼篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "官鬼为官府，世应判输赢。世克应爻我必胜，应克世爻彼占优。子孙发动争端息，父母文书理分明。",
    explanation: "世为我方，应为对方，官鬼为法官裁判，父母为诉状案卷。世旺克应或得官生者胜诉。"
  },
  {
    category: "house",
    title: "黄金策 · 家宅篇",
    book: "黄金策",
    chapter: "分类篇",
    verse: "父母为堂屋，官鬼为门庭。子孙兴隆家道泰，兄弟争克耗资财。六爻安谧人口吉，四野清宁福禄来。",
    explanation: "以初爻为宅基地，二爻为房屋，三爻为门，四爻为户，五爻为人，六爻为栋梁栋宇。六亲各有所主。"
  }
], Un = {
  wealth: "wealth",
  求财: "wealth",
  财运: "wealth",
  caifu: "wealth",
  career: "career",
  求官: "career",
  事业: "career",
  shiye: "career",
  marriage: "marriage",
  婚姻: "marriage",
  感情: "marriage",
  ganqing: "marriage",
  health: "health",
  疾病: "health",
  健康: "health",
  travel: "travel",
  出行: "travel",
  lost: "lost",
  失物: "lost",
  litigation: "litigation",
  词讼: "litigation",
  官司: "litigation",
  house: "house",
  家宅: "house"
}, nn = [
  {
    key: "change_advance",
    trigger: "动化进神",
    book: "增删卜易",
    originalVerse: "化进神者，如日方升，如春发木；吉事增吉，凶事增凶，后劲绵长。",
    generalMeaning: "爻由弱变强、由退变进（如寅化卯、申化酉、丑化辰）。代表势头不可阻挡，蓬勃发展。"
  },
  {
    key: "change_retreat",
    trigger: "动化退神",
    book: "增删卜易",
    originalVerse: "化退神者，如日西斜，如秋凋叶；吉事渐消，凶事渐退，虎头蛇尾。",
    generalMeaning: "爻由盛转衰（如卯化寅、酉化申、未化辰）。代表动力不足、渐渐萎缩。"
  },
  {
    key: "change_birth",
    trigger: "动化回头生",
    book: "黄金策",
    originalVerse: "化回头生者，如旱苗得雨，如枯木逢春；自强不息，源源不竭。",
    generalMeaning: "变出之爻反过来生助本爻（如木爻化子水、火爻化卯木）。绝处生机，后劲极大。"
  },
  {
    key: "change_clash",
    trigger: "动化回头克",
    book: "黄金策",
    originalVerse: "化回头克者，如草遭霜，如树遭斧；始勤终怠，反受其戕。",
    generalMeaning: "变出之爻反过来克伐本爻（如木爻化申金、金爻化午火）。自己作茧自缚，后果反噬。"
  }
], Ti = {
  伏神: {
    trigger: "飞伏神藏透",
    book: "增删卜易",
    chapter: "飞伏神章",
    originalVerse: "伏神虽隐，透出亦能成用；最喜飞来生伏、日月生扶，最忌伏神空破、飞神克害。",
    generalMeaning: "本卦缺失某个六亲时，由本宫首卦借出伏神作线索；待冲开飞神、出空或得月日帮扶时事情可现形。"
  },
  六冲卦: {
    trigger: "六冲卦象",
    book: "黄金策",
    chapter: "千金赋",
    originalVerse: "六冲主散，近病逢冲即愈，久病逢冲则危；新谋多生波折，旧怨易见拆离。",
    generalMeaning: "六爻上下皆冲，代表事情节奏急促、聚散分明。利清障解纷、短平快处理，不利图谋久远安稳。"
  },
  六合卦: {
    trigger: "六合卦象",
    book: "黄金策",
    chapter: "千金赋",
    originalVerse: "六合主和，谋事易成，婚姻美满，合作缠绵；若占脱身解纷，反恐牵连难断。",
    generalMeaning: "六爻两两相合，利于缔结关系、谈判撮合、稳步推进，但遇到想快速抽身止损之事反主拖延纠缠。"
  },
  反吟: {
    trigger: "卦遇反吟",
    book: "增删卜易",
    chapter: "反吟伏吟章",
    originalVerse: "反吟主事反复难定，去而复来、成而复败，须防半途生变。",
    generalMeaning: "本卦与变卦干支冲克反复，代表推进中易有来回拉扯或二次折腾，宜留足备选方案。"
  },
  伏吟: {
    trigger: "卦遇伏吟",
    book: "增删卜易",
    chapter: "反吟伏吟章",
    originalVerse: "伏吟之象，事多停滞难伸，欲进不得，宜忍耐静待冲开动象。",
    generalMeaning: "本变卦爻支重逢不动或同支相吟，说明局势闷局卡顿，强攻收效微，需待外因或时节打破僵局。"
  }
};
function Kn({
  movingCount: i,
  hasFuShen: n,
  category: t,
  changeTypes: e,
  isSixClash: o,
  isSixHarmony: s,
  fanFuYin: a,
  originalHexagram: u,
  changedHexagram: p
} = {}) {
  const g = [];
  if (t) {
    const c = Un[t.trim()], $ = qn.find(
      (d) => d.category === (c != null ? c : t.trim())
    );
    $ && g.push({
      book: $.book,
      chapter: $.chapter,
      title: $.title,
      quote: $.verse,
      explanation: $.explanation,
      condition: $.title.replace("黄金策 · ", "")
    });
  }
  if (e !== void 0) {
    const c = e.join(" ");
    for (const $ of nn) {
      const d = $.trigger.replace(/^动化/, "");
      c.includes(d) && g.push({
        book: $.book,
        chapter: $.chapter,
        title: $.trigger,
        quote: $.originalVerse,
        explanation: $.generalMeaning,
        condition: `本卦命中${$.trigger}`
      });
    }
  } else if (typeof i == "number" && i > 0)
    for (const c of nn)
      g.push({
        book: c.book,
        chapter: c.chapter,
        title: c.trigger,
        quote: c.originalVerse,
        explanation: c.generalMeaning,
        condition: `共 ${i} 爻发动`
      });
  if (o) {
    const c = Ti.六冲卦;
    g.push({ book: c.book, chapter: c.chapter, title: c.trigger, quote: c.originalVerse, explanation: c.generalMeaning, condition: "主卦六冲" });
  }
  if (s) {
    const c = Ti.六合卦;
    g.push({ book: c.book, chapter: c.chapter, title: c.trigger, quote: c.originalVerse, explanation: c.generalMeaning, condition: "主卦六合" });
  }
  if (a != null && a.includes("反吟")) {
    const c = Ti.反吟;
    g.push({ book: c.book, chapter: c.chapter, title: c.trigger, quote: c.originalVerse, explanation: c.generalMeaning, condition: "卦象反吟" });
  }
  if (a != null && a.includes("伏吟")) {
    const c = Ti.伏吟;
    g.push({ book: c.book, chapter: c.chapter, title: c.trigger, quote: c.originalVerse, explanation: c.generalMeaning, condition: "卦象伏吟" });
  }
  if (n) {
    const c = Ti.伏神;
    g.push({ book: c.book, chapter: c.chapter, title: c.trigger, quote: c.originalVerse, explanation: c.generalMeaning, condition: "本卦带伏神" });
  }
  const h = Gn({
    baseHexagram: u,
    targetHexagram: p
  });
  return h && g.push(h), g.push(
    ...Pn({
      originalHexagram: u,
      changedHexagram: p,
      movingCount: i
    })
  ), Vn(g);
}
function Wn(i) {
  let n = 2166136261;
  const t = `时间起卦:${i}`;
  for (let e = 0; e < t.length; e++) n = Math.imul(n ^ t.charCodeAt(e), 16777619);
  return n = n >>> 0 || 1, () => {
    n = n + 1831565813 >>> 0;
    let e = n;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}
function fn(i) {
  if (i !== void 0 && (!Array.isArray(i) || i.length !== 18)) throw new Error("蓍草分堆记录必须恰好包含十八变。");
  const n = i ? void 0 : gn(), t = [];
  for (let e = 0; e < 6; e++) {
    let o = 49;
    const s = [];
    for (let a = 0; a < 3; a++) {
      let u;
      if (i) u = i[e * 3 + a];
      else {
        const $ = n.integer(4) + 1, d = Math.floor((o - 2 - $) / 4) + 1;
        u = $ + 4 * n.integer(d);
      }
      if (!Number.isInteger(u) || u < 1 || u > o - 2) throw new Error(`第${e + 1}爻第${a + 1}变左堆须为1至${o - 2}的整数。`);
      const p = o - u, g = (u - 1) % 4 + 1, h = (p - 2) % 4 + 1, c = 1 + g + h;
      s.push({ initial: o, left: u, right: p, hanging: 1, leftRemainder: g, rightRemainder: h, removed: c, remaining: o - c }), o -= c;
    }
    t.push({ changes: s, value: o / 4 });
  }
  return { lines: t, yaos: t.map((e) => e.value), samplingModel: i ? "手工分堆" : "余数等概率，类内分堆等概率" };
}
function Ni(i, n = {}) {
  var s;
  const t = (s = n.method) != null ? s : n.yaos !== void 0 ? "manual" : "time";
  if (t === "yarrow") {
    if (n.yaos !== void 0 || n.coinThrows !== void 0) throw new Error("蓍草起卦不能同时提供手工爻值或铜钱记录。");
    const a = fn(n.yarrowSplits);
    return { yaos: a.yaos, generation: { method: t, yarrow: a } };
  }
  if (n.yarrowSplits !== void 0) throw new Error("蓍草分堆记录只适用于蓍草起卦。");
  if (t === "manual") {
    if (n.coinThrows !== void 0) throw new Error("六爻手工起卦不能同时提供手摇记录。");
    if (!Array.isArray(n.yaos) || n.yaos.length !== 6 || !n.yaos.every((a) => Number.isInteger(a) && a >= 6 && a <= 9)) throw new Error("六爻手工爻值必须是六个 6、7、8、9。");
    return { yaos: [...n.yaos], generation: { method: t } };
  }
  if (t !== "coins" && t !== "time") throw new Error(`未知的六爻起卦方式：${t}`);
  if (n.yaos !== void 0) throw new Error("时间或三钱起卦不能同时提供手工爻值。");
  if (t === "time" && n.coinThrows !== void 0) throw new Error("六爻时间起卦不能同时提供手摇记录。");
  const e = [];
  if (n.coinThrows !== void 0) {
    if (!Array.isArray(n.coinThrows) || n.coinThrows.length !== 6) throw new Error("六爻手摇记录必须恰好包含 6 爻。");
    for (const [a, u] of n.coinThrows.entries()) {
      if (!u || !Array.isArray(u.coins) || u.coins.length !== 3 || !u.coins.every((h) => h === 2 || h === 3)) throw new Error(`第${a + 1}爻必须包含三枚有效铜钱。`);
      const p = [...u.coins], g = p.reduce((h, c) => h + c, 0);
      if (g !== u.total) throw new Error(`第${a + 1}爻的铜钱合计与爻值不一致。`);
      e.push({ coins: p, total: g });
    }
  } else {
    const a = gn(t === "time" ? Wn(i) : void 0);
    for (let u = 0; u < 6; u++) {
      const p = Array.from({ length: 3 }, () => a.integer(2) === 0 ? 2 : 3);
      e.push({ coins: p, total: p.reduce((g, h) => g + h, 0) });
    }
  }
  const o = e.map((a) => a.total);
  return t === "time" ? { yaos: o, generation: { method: t } } : { yaos: o, generation: { method: t, coinSource: n.coinThrows === void 0 ? "simulated" : "user-record", coinThrows: e } };
}
function Li(i, n) {
  const e = {
    金: "巳",
    木: "亥",
    火: "寅",
    水: "申",
    土: "申"
  }[i];
  if (!e)
    throw new Error(`六爻十二长生无法识别五行 "${i}"。`);
  const o = Ci.indexOf(e), s = Ci.indexOf(n);
  if (o === -1 || s === -1)
    throw new Error(`六爻十二长生无法识别地支 "${n}"。`);
  const a = ((s - o) % 12 + 12) % 12, u = Ln[a];
  if (!u)
    throw new Error(`六爻十二长生无法定位 ${i} 在 ${n} 支的状态。`);
  return u;
}
function en(i, n, t) {
  const e = new Set(i);
  for (const [o, s] of Object.entries(Fn)) {
    if (!s.includes(n)) continue;
    if (s.filter((u) => u !== n).every((u) => e.has(u)))
      return {
        group: o,
        members: [...s],
        description: `${t}${n}与动变爻同见三合${o}三支`
      };
  }
  return null;
}
const Jn = { 木: 1, 火: 1, 土: 1, 金: 1, 水: 1 }, tn = new Set(Object.keys(Jn));
function Xn(i, n, t, e, o) {
  const s = $n(
    i,
    n,
    t,
    e,
    o
  );
  if (o) return "化空";
  const a = s[0];
  if (!a)
    throw new Error(`动变五行关系无法判定：${i}→${n}`);
  return a;
}
function $n(i, n, t, e, o) {
  if (!tn.has(i) || !tn.has(n))
    throw new Error(`六爻动变五行无效：${i || "空"}→${n || "空"}`);
  if (!Ci.includes(t) || !Ci.includes(e))
    throw new Error(`六爻动变地支无效：${t || "空"}→${e || "空"}`);
  if (typeof o != "boolean")
    throw new Error("六爻变爻旬空标记必须是布尔值");
  const s = Y(n, i) ? "回头生" : G(n, i) ? "回头克" : i === n ? "比和" : Y(i, n) ? "化泄" : G(i, n) ? "化耗" : (() => {
    throw new Error(`动变五行关系无法判定：${i}→${n}`);
  })(), a = ei(t, e) ? ["回头冲", s] : [s];
  return o && a.push("化空"), a;
}
const Zn = {
  亥: "子",
  寅: "卯",
  巳: "午",
  申: "酉",
  丑: "辰",
  辰: "未",
  未: "戌"
}, Qn = {
  子: "亥",
  卯: "寅",
  午: "巳",
  酉: "申",
  辰: "丑",
  未: "辰",
  戌: "未"
};
function ie(i, n) {
  return Zn[i] === n ? "化进神" : Qn[i] === n ? "化退神" : null;
}
const ne = { 金: ["申", "酉"], 木: ["寅", "卯"], 水: ["子", "亥"], 火: ["巳", "午"], 土: ["辰", "戌", "丑", "未"] }, ee = { 金: { 金: "兄弟", 木: "妻财", 水: "子孙", 火: "官鬼", 土: "父母" }, 木: { 木: "兄弟", 土: "妻财", 火: "子孙", 金: "官鬼", 水: "父母" }, 水: { 水: "兄弟", 火: "妻财", 木: "子孙", 土: "官鬼", 金: "父母" }, 火: { 火: "兄弟", 金: "妻财", 土: "子孙", 水: "官鬼", 木: "父母" }, 土: { 土: "兄弟", 水: "妻财", 金: "子孙", 木: "官鬼", 火: "父母" } }, te = { 乾: { name: "乾", wuxing: "金" }, 兑: { name: "兑", wuxing: "金" }, 离: { name: "离", wuxing: "火" }, 震: { name: "震", wuxing: "木" }, 巽: { name: "巽", wuxing: "木" }, 坎: { name: "坎", wuxing: "水" }, 艮: { name: "艮", wuxing: "土" }, 坤: { name: "坤", wuxing: "土" } }, oe = { 乾: ["乾为天", "天风姤", "天山遁", "天地否", "风地观", "山地剥", "火地晋", "火天大有"], 坎: ["坎为水", "水泽节", "水雷屯", "水火既济", "泽火革", "雷火丰", "地火明夷", "地水师"], 艮: ["艮为山", "山火贲", "山天大畜", "山泽损", "火泽睽", "天泽履", "风泽中孚", "风山渐"], 震: ["震为雷", "雷地豫", "雷水解", "雷风恒", "地风升", "水风井", "泽风大过", "泽雷随"], 巽: ["巽为风", "风天小畜", "风火家人", "风雷益", "天雷无妄", "火雷噬嗑", "山雷颐", "山风蛊"], 离: ["离为火", "火山旅", "火风鼎", "火水未济", "山水蒙", "风水涣", "天水讼", "天火同人"], 坤: ["坤为地", "地雷复", "地泽临", "地天泰", "雷天大壮", "泽天夬", "水天需", "水地比"], 兑: ["兑为泽", "泽水困", "泽地萃", "泽山咸", "水山蹇", "地山谦", "雷山小过", "雷泽归妹"] }, se = { 乾为天: "乾", 天风姤: "乾", 天山遁: "乾", 天地否: "乾", 风地观: "乾", 山地剥: "乾", 火地晋: "乾", 火天大有: "乾", 坎为水: "坎", 水泽节: "坎", 水雷屯: "坎", 水火既济: "坎", 泽火革: "坎", 雷火丰: "坎", 地火明夷: "坎", 地水师: "坎", 艮为山: "艮", 山火贲: "艮", 山天大畜: "艮", 山泽损: "艮", 火泽睽: "艮", 天泽履: "艮", 风泽中孚: "艮", 风山渐: "艮", 震为雷: "震", 雷地豫: "震", 雷水解: "震", 雷风恒: "震", 地风升: "震", 水风井: "震", 泽风大过: "震", 泽雷随: "震", 巽为风: "巽", 风天小畜: "巽", 风火家人: "巽", 风雷益: "巽", 天雷无妄: "巽", 火雷噬嗑: "巽", 山雷颐: "巽", 山风蛊: "巽", 离为火: "离", 火山旅: "离", 火风鼎: "离", 火水未济: "离", 山水蒙: "离", 风水涣: "离", 天水讼: "离", 天火同人: "离", 坤为地: "坤", 地雷复: "坤", 地泽临: "坤", 地天泰: "坤", 雷天大壮: "坤", 泽天夬: "坤", 水天需: "坤", 水地比: "坤", 兑为泽: "兑", 泽水困: "兑", 泽地萃: "兑", 泽山咸: "兑", 水山蹇: "兑", 地山谦: "兑", 雷山小过: "兑", 雷泽归妹: "兑" }, ae = { 乾为天: ["子", "寅", "辰", "午", "申", "戌"], 天风姤: ["丑", "亥", "酉", "午", "申", "戌"], 天山遁: ["辰", "午", "申", "午", "申", "戌"], 天地否: ["未", "巳", "卯", "午", "申", "戌"], 风地观: ["未", "巳", "卯", "未", "巳", "卯"], 山地剥: ["未", "巳", "卯", "戌", "子", "寅"], 火地晋: ["未", "巳", "卯", "酉", "未", "巳"], 火天大有: ["子", "寅", "辰", "酉", "未", "巳"], 坎为水: ["寅", "辰", "午", "申", "戌", "子"], 水泽节: ["巳", "卯", "丑", "申", "戌", "子"], 水雷屯: ["子", "寅", "辰", "申", "戌", "子"], 水火既济: ["卯", "丑", "亥", "申", "戌", "子"], 泽火革: ["卯", "丑", "亥", "亥", "酉", "未"], 雷火丰: ["卯", "丑", "亥", "午", "申", "戌"], 地火明夷: ["卯", "丑", "亥", "丑", "亥", "酉"], 地水师: ["寅", "辰", "午", "丑", "亥", "酉"], 艮为山: ["辰", "午", "申", "戌", "子", "寅"], 山火贲: ["卯", "丑", "亥", "戌", "子", "寅"], 山天大畜: ["子", "寅", "辰", "戌", "子", "寅"], 山泽损: ["巳", "卯", "丑", "戌", "子", "寅"], 火泽睽: ["巳", "卯", "丑", "酉", "未", "巳"], 天泽履: ["巳", "卯", "丑", "午", "申", "戌"], 风泽中孚: ["巳", "卯", "丑", "未", "巳", "卯"], 风山渐: ["辰", "午", "申", "未", "巳", "卯"], 震为雷: ["子", "寅", "辰", "午", "申", "戌"], 雷地豫: ["未", "巳", "卯", "午", "申", "戌"], 雷水解: ["寅", "辰", "午", "午", "申", "戌"], 雷风恒: ["丑", "亥", "酉", "午", "申", "戌"], 地风升: ["丑", "亥", "酉", "丑", "亥", "酉"], 水风井: ["丑", "亥", "酉", "申", "戌", "子"], 泽风大过: ["丑", "亥", "酉", "亥", "酉", "未"], 泽雷随: ["子", "寅", "辰", "亥", "酉", "未"], 巽为风: ["丑", "亥", "酉", "未", "巳", "卯"], 风天小畜: ["子", "寅", "辰", "未", "巳", "卯"], 风火家人: ["卯", "丑", "亥", "未", "巳", "卯"], 风雷益: ["子", "寅", "辰", "未", "巳", "卯"], 天雷无妄: ["子", "寅", "辰", "午", "申", "戌"], 火雷噬嗑: ["子", "寅", "辰", "酉", "未", "巳"], 山雷颐: ["子", "寅", "辰", "戌", "子", "寅"], 山风蛊: ["丑", "亥", "酉", "戌", "子", "寅"], 离为火: ["卯", "丑", "亥", "酉", "未", "巳"], 火山旅: ["辰", "午", "申", "酉", "未", "巳"], 火风鼎: ["丑", "亥", "酉", "酉", "未", "巳"], 火水未济: ["寅", "辰", "午", "酉", "未", "巳"], 山水蒙: ["寅", "辰", "午", "戌", "子", "寅"], 风水涣: ["寅", "辰", "午", "未", "巳", "卯"], 天水讼: ["寅", "辰", "午", "午", "申", "戌"], 天火同人: ["卯", "丑", "亥", "午", "申", "戌"], 坤为地: ["未", "巳", "卯", "丑", "亥", "酉"], 地雷复: ["子", "寅", "辰", "丑", "亥", "酉"], 地泽临: ["巳", "卯", "丑", "丑", "亥", "酉"], 地天泰: ["子", "寅", "辰", "丑", "亥", "酉"], 雷天大壮: ["子", "寅", "辰", "午", "申", "戌"], 泽天夬: ["子", "寅", "辰", "亥", "酉", "未"], 水天需: ["子", "寅", "辰", "申", "戌", "子"], 水地比: ["未", "巳", "卯", "申", "戌", "子"], 兑为泽: ["巳", "卯", "丑", "亥", "酉", "未"], 泽水困: ["寅", "辰", "午", "亥", "酉", "未"], 泽地萃: ["未", "巳", "卯", "亥", "酉", "未"], 泽山咸: ["辰", "午", "申", "亥", "酉", "未"], 水山蹇: ["辰", "午", "申", "申", "戌", "子"], 地山谦: ["辰", "午", "申", "丑", "亥", "酉"], 雷山小过: ["辰", "午", "申", "午", "申", "戌"], 雷泽归妹: ["巳", "卯", "丑", "午", "申", "戌"] }, vi = {
  wuxing: ne,
  liuqinRelations: ee,
  palaces: te,
  palaceHexagrams: oe,
  hexagramPalaceMap: se,
  hexagramNaJia: ae
}, on = vi.wuxing, re = vi.liuqinRelations, dn = vi.hexagramNaJia, ce = vi.palaces, mn = vi.hexagramPalaceMap, xn = vi.palaceHexagrams, le = {
  1: "子",
  2: "丑",
  3: "寅",
  4: "卯",
  5: "辰",
  6: "巳"
}, ue = {
  1: "午",
  2: "未",
  3: "申",
  4: "酉",
  5: "戌",
  6: "亥"
};
function he(i, n) {
  if (!Number.isInteger(i) || i < 1 || i > 6)
    throw new Error(`六爻世爻位置无效：${i}`);
  if (typeof n != "boolean")
    throw new Error("六爻世爻阴阳标记必须是布尔值");
  const t = (n ? le : ue)[i];
  if (!t)
    throw new Error(`六爻月卦身资料缺失：世爻${i}，${n ? "阳" : "阴"}`);
  return t;
}
function ge(i, n) {
  return ei(i, n);
}
function pe(i, n, t, e, o) {
  if (e || !ei(i, t) || ei(i, n))
    return !1;
  const s = Ji(Si(i), n);
  return o || s === "旺" || s === "相";
}
function fe(i, n) {
  return ei(i, n);
}
function sn(i) {
  var S, E;
  const { yao: n, monthBranch: t, dayBranch: e, activeYaos: o = [] } = i, s = Si(t), a = Si(e), u = (S = n.seasonState) != null ? S : Ji(n.wuxing, t), p = (E = n.changeRelations) != null ? E : [], g = p.includes("回头克") || n.changedLifeStage === "绝" || n.changeDirection === "化退神", h = [], c = [];
  n.isMonthBreak && c.push("月破兼空"), u === "旺" || u === "相" ? h.push(`月令${u}`) : c.push(`月令${u}`), n.najiaDizhi === t && h.push("值月建"), n.najiaDizhi === e && h.push("值日辰"), Y(s, n.wuxing) && h.push("月建生扶"), Y(a, n.wuxing) && h.push("日辰生扶"), n.isHiddenMove && h.push("日冲冲空为实"), n.isChanging && !g && h.push("明动不为空"), n.isChanging && g && c.push(
    p.includes("回头克") ? "动而化回头克" : n.changedLifeStage === "绝" ? "动而化绝" : "动而化退神"
  );
  const $ = o.some(
    (j) => j.position !== n.position && (j.isChanging || j.isHiddenMove) && Y(j.wuxing, n.wuxing)
  );
  return $ && h.push("卦中动爻生扶"), o.some(
    (j) => j.position !== n.position && (j.isChanging || j.isHiddenMove) && G(j.wuxing, n.wuxing)
  ) && c.push("受动爻克制"), G(a, n.wuxing) && c.push("受日辰克制"), n.isMonthBreak && n.najiaDizhi !== e && !Y(a, n.wuxing) && !$ || h.length === 0 ? {
    status: "真空",
    reasons: c.length ? c : ["休囚无生扶且静空"],
    condition: "真空无气，须待出空且得旺相值令或有力生扶之期"
  } : {
    status: "假空",
    reasons: h,
    condition: "假空不空，待出空、值日或冲空填实之际起用"
  };
}
function $e(i) {
  var a;
  const { yao: n, dayBranch: t, activeYaos: e = [] } = i, o = Si(t), s = [];
  return n.najiaDizhi === t && s.push("值日辰（破而逢日不破）"), X(n.najiaDizhi, t) && s.push("得日辰六合解破"), Y(o, n.wuxing) && s.push("得日辰生扶"), n.isChanging && ((a = n.changeRelations) != null && a.includes("回头生") || n.changeDirection === "化进神") && s.push(n.changeDirection === "化进神" ? "发动化进神" : "发动化回头生"), e.some(
    (u) => u.position !== n.position && (u.isChanging || u.isHiddenMove) && Y(u.wuxing, n.wuxing)
  ) && s.push("得卦中动爻生扶"), {
    hasRescue: s.length > 0,
    reasons: s,
    condition: s.length ? `月破有救（${s.join("、")}），待出月填实或逢值/合之期起用` : "月破且无直接日动生合救应，须待出月补破"
  };
}
const an = [
  [0, 3],
  [1, 4],
  [2, 5]
], de = {
  乾: "巽",
  巽: "乾",
  坎: "离",
  离: "坎",
  震: "兑",
  兑: "震",
  坤: "艮",
  艮: "坤"
};
function rn(i) {
  return i.replace(/卦$/, "");
}
function cn(i) {
  const n = Ki(i);
  return an.every(([t, e]) => X(n[t], n[e])) ? "六合卦" : an.every(
    ([t, e]) => ei(n[t], n[e])
  ) ? "六冲卦" : null;
}
function me(i, n, t) {
  const e = cn(i), o = t && n ? cn(n) : null, s = e && o ? `${rn(e)}变${rn(o)}` : null;
  return {
    original: e,
    changed: o,
    transition: s
  };
}
function xe(i) {
  const n = Array.from(new Set(i)), t = [], e = [
    ["寅", "巳", "申"],
    ["丑", "戌", "未"],
    ["子", "卯"]
  ];
  for (const o of e) {
    const s = o.filter((a) => n.includes(a));
    if (s.length >= 2 && s.some(
      (a, u) => s.slice(u + 1).some((p) => si(a, p))
    )) {
      const a = qi(s[0]);
      a && t.push({ branches: s, type: a });
    }
  }
  for (const o of ["辰", "午", "酉", "亥"])
    if (i.filter((s) => s === o).length >= 2 && si(o, o)) {
      const s = qi(o);
      s && t.push({ branches: [o, o], type: s });
    }
  return t;
}
function ye(i) {
  return _i.find((n) => n.name === i);
}
function Ui(i) {
  const n = ye(i);
  if (!n)
    throw new Error(`找不到卦象 "${i}"。`);
  return n;
}
function Ki(i) {
  Ui(i);
  const n = dn[i];
  if (!n || n.length !== 6)
    throw new Error(`找不到卦象 "${i}" 的完整纳甲信息。`);
  return n;
}
function ln(i, n) {
  return de[i] === n;
}
function we(i, n) {
  return i && n ? "内外" : i ? "内卦" : n ? "外卦" : null;
}
function yn(i) {
  return i === "内外" ? ["内卦", "外卦"] : [i];
}
function Se(i, n) {
  return i === "爻反吟" ? n === "内外" ? "内外爻反吟" : `${n}爻反吟` : n === "内外" ? "内外反吟" : `${n}反吟`;
}
function ve(i, n, t, e) {
  const o = yn(n).map(
    (a) => a === "内卦" ? `内卦${t.lower}变${e.lower}` : `外卦${t.upper}变${e.upper}`
  ), s = i === "爻反吟" ? "对应纳甲地支逐位相冲" : "按乾巽、坎离、震兑、坤艮相变";
  return `${o.join("，")}，${s}`;
}
function je(i, n, t) {
  return `${yn(i).map(
    (o) => o === "内卦" ? `内卦${n.lower}变${t.lower}` : `外卦${n.upper}变${t.upper}`
  ).join("，")}，动变后纳甲地支不变`;
}
function Hi(i, n, t, e, o) {
  !n || !t || i.push({
    kind: n,
    scope: t,
    label: Se(n, t),
    description: ve(n, t, e, o)
  });
}
function Re(i, n, t) {
  const e = { fanyin: [], fuyin: [], labels: [] }, o = Ui(i), s = Ki(i);
  if (!t || !n)
    return e;
  const a = Ui(n), u = Ki(n), p = s.slice(0, 3).every((_, M) => ei(_, u[M])), g = s.slice(3).every((_, M) => ei(_, u[M + 3])), h = ln(o.lower, a.lower), c = ln(o.upper, a.upper), $ = p ? "爻反吟" : h ? "卦反吟" : null, d = g ? "爻反吟" : c ? "卦反吟" : null, b = [];
  $ && $ === d ? Hi(b, $, "内外", o, a) : (Hi(b, $, $ ? "内卦" : null, o, a), Hi(b, d, d ? "外卦" : null, o, a));
  const S = o.lower !== a.lower && s.slice(0, 3).every((_, M) => _ === u[M]), E = o.upper !== a.upper && s.slice(3).every((_, M) => _ === u[M + 3]), j = we(S, E), N = j ? [
    {
      kind: "伏吟",
      scope: j,
      label: j === "内外" ? "内外伏吟" : `${j}伏吟`,
      description: je(j, o, a)
    }
  ] : [];
  return {
    fanyin: b,
    fuyin: N,
    labels: [...b, ...N].map((_) => _.label)
  };
}
function be(i) {
  const n = mn[i], t = ce[n];
  if (!t)
    throw new Error(`找不到卦象 "${i}" 的所属宫位。`);
  return { ...t };
}
function Wi(i, n) {
  const t = [], e = dn[i];
  if (!e)
    throw new Error(`找不到卦象 "${i}" 的纳甲信息。`);
  for (let o = 0; o < 6; o++) {
    const s = e[o], a = Object.keys(on).find(
      (g) => on[g].includes(s)
    );
    if (!a)
      throw new Error(`无法根据地支 "${s}" 推导五行属性。`);
    const u = re[n.wuxing];
    if (!u)
      throw new Error(`找不到宫位五行 "${n.wuxing}" 的六亲关系。`);
    const p = u[a];
    if (!p)
      throw new Error(`找不到 "${n.wuxing}" 与 "${a}" 的六亲关系。`);
    t.push({ dizhi: s, wuxing: a, liuqin: p });
  }
  return t;
}
function De(i) {
  const { hiddenWuxing: n, hiddenVoid: t, flyingWuxing: e, flyingDizhi: o, flyingVoid: s, monthBranch: a } = i, u = [];
  t && u.push("伏神旬空，出伏需核日月、动爻、旺衰及出空条件");
  const p = a ? ei(o, a) : !1;
  s && u.push("飞神旬空，覆盖力减弱"), p && u.push("飞神月破，覆盖力减弱");
  let g;
  return Y(e, n) ? g = "飞神生伏，存在飞神生扶条件" : G(n, e) ? g = "伏神克飞，存在伏神克制飞神条件" : G(e, n) ? g = "飞神克伏，存在飞神压制条件" : Y(n, e) ? g = "伏神生飞，存在伏神泄气条件" : n === e ? g = "飞伏比和，二者五行同气" : g = "飞伏无直接五行生克", [...u, g, "出伏仍需结合日月、动爻及旺衰综合核验"].join("；");
}
function Te(i) {
  var g;
  const { originalName: n, palace: t, yaosDetail: e, voidBranches: o, monthBranch: s } = i, a = (g = xn[t.name]) == null ? void 0 : g[0];
  if (!a || a === n)
    return [];
  const u = new Set(e.map((h) => h.sixRelative));
  return Wi(a, t).map((h, c) => {
    const $ = {
      position: e[c].position,
      sixRelative: e[c].sixRelative,
      najiaDizhi: e[c].najiaDizhi,
      wuxing: e[c].wuxing
    }, d = o.includes(h.dizhi), b = o.includes($.najiaDizhi);
    return {
      sixRelative: h.liuqin,
      position: c + 1,
      najiaDizhi: h.dizhi,
      wuxing: h.wuxing,
      isVoid: d,
      underYao: $,
      interactionEffect: De({
        hiddenWuxing: h.wuxing,
        hiddenVoid: d,
        flyingWuxing: $.wuxing,
        flyingDizhi: $.najiaDizhi,
        flyingVoid: b,
        monthBranch: s
      })
    };
  }).filter((h) => !u.has(h.sixRelative));
}
function wn(i, n) {
  const t = [
    "首卦",
    "一世",
    "二世",
    "三世",
    "四世",
    "五世",
    "游魂",
    "归魂"
  ], e = n || mn[i], o = xn[e];
  if (!o)
    throw new Error(`找不到宫位 "${e}" 的卦象列表。`);
  const s = o.indexOf(i);
  if (s === -1)
    throw new Error(`卦象 "${i}" 不在宫位 "${e}" 的列表中。`);
  return t[s];
}
function ze(i, n) {
  const t = {
    首卦: 6,
    一世: 1,
    二世: 2,
    三世: 3,
    四世: 4,
    五世: 5,
    游魂: 4,
    归魂: 3
  }, e = wn(i, n), o = t[e], s = o + 3 > 6 ? o - 3 : o + 3;
  return { shi: o, ying: s };
}
function Ae(i) {
  const n = ["", "", "", "", "", ""];
  return n[i.shi - 1] = "世", n[i.ying - 1] = "应", n;
}
function Ce(i, n) {
  return i === 0 ? {
    specialPattern: "静卦",
    specialAdvice: "六爻安静，以本卦卦意和世应用神为主，不取变爻之象。",
    isChaotic: !1
  } : i === 5 ? {
    specialPattern: "独静卦",
    specialAdvice: "五爻俱动，一爻独静。常见取法以独静爻为关键，同时兼看变卦所示趋势。",
    isChaotic: !1
  } : i === 6 ? n === "乾为天" ? {
    specialPattern: "乾卦用九",
    specialAdvice: "乾卦六爻皆动，宜以用九“见群龙无首，吉”为主，兼参之卦总势，不按常规逐爻细断。",
    isChaotic: !1
  } : n === "坤为地" ? {
    specialPattern: "坤卦用六",
    specialAdvice: "坤卦六爻皆动，宜以用六“利永贞”为主，兼参之卦总势，不按常规逐爻细断。",
    isChaotic: !1
  } : {
    specialPattern: "全动卦",
    specialAdvice: "六爻全动，宜总观本卦与变卦气势，不宜按常规逐爻细碎分断。",
    isChaotic: !0,
    chaoticReason: "六爻全动，属于乱动卦。传统上此类卦不宜按常规多爻细断，宜另取用神旺衰总观。"
  } : {
    isChaotic: !1
  };
}
function Oi(i) {
  if (i.length !== 6)
    throw new Error(`六爻卦象必须恰好包含 6 爻，实际 ${i.length} 爻。`);
  if (!i.every((t) => t === "阳" || t === "阴"))
    throw new Error("六爻卦象只能包含阴爻或阳爻。");
  const n = i.map((t) => t === "阳" ? "1" : "0");
  return [...n.slice(3, 6), ...n.slice(0, 3)].join("");
}
function Sn(i, n, t = 480, e = Mn()) {
  if (e !== "23:00" && e !== "00:00")
    throw new Error(`未知的早晚子时换日口径：${String(e)}`);
  const { ganzhi: o, timestamp: s } = Qi(i, t), a = new Date(s + t * 6e4), u = e === "00:00" && a.getUTCHours() === 23 ? { ...o, day: Qi(new Date(s - 2 * 36e5), t).ganzhi.day } : o, p = n, g = n.yaos, h = g.map((f) => f === 7 || f === 9 ? "阳" : "阴"), c = g.map((f, k) => f === 6 ? "阳" : f === 9 ? "阴" : h[k]), $ = Oi(h), d = Oi(c), S = ((f) => {
    const k = f.slice(1, 4), U = f.slice(2, 5);
    return [...k, ...U];
  })(h), E = Oi(S), j = _i.find((f) => f.binarySymbol === $), N = _i.find((f) => f.binarySymbol === d), _ = _i.find((f) => f.binarySymbol === E);
  if (!j || !N || !_)
    throw new Error(`卦象查找失败: 主=${$}, 变=${d}, 互=${E}`);
  const M = u.day.substring(0, 1), L = u.day.substring(1), T = u.month.substring(1), P = _n(M), D = be(j.name), R = Wi(j.name, D), y = ze(j.name, D.name), K = wn(j.name, D.name), q = kn(u.day), pi = Wi(N.name, D), O = g.map((f, k) => ({
    position: k + 1,
    isChanging: f === 6 || f === 9,
    type: f === 6 ? "老阴" : f === 9 ? "老阳" : "静爻"
  })).filter((f) => f.isChanging), { specialPattern: fi, specialAdvice: $i, isChaotic: ai, chaoticReason: di } = Ce(
    O.length,
    j.name
  ), mi = me(
    j.name,
    N.name,
    O.length > 0
  ), xi = Re(
    j.name,
    N.name,
    O.length > 0
  ), ri = R.flatMap(
    (f, k) => g[k] === 6 || g[k] === 9 ? [{ position: k + 1, branch: f.dizhi }] : []
  ), Z = R.map((f, k) => {
    const U = g[k] === 6 || g[k] === 9, z = U ? pi[k] : null, oi = ge(f.dizhi, L), ji = fe(f.dizhi, T), Bi = z ? ie(f.dizhi, z.dizhi) : null, I = Ji(f.wuxing, T), W = pe(
      f.dizhi,
      T,
      L,
      U,
      q.includes(f.dizhi)
    ), yi = !U && oi && !W, Ei = z ? Xn(
      f.wuxing,
      z.wuxing,
      f.dizhi,
      z.dizhi,
      q.includes(z.dizhi)
    ) : null, Mi = z ? $n(
      f.wuxing,
      z.wuxing,
      f.dizhi,
      z.dizhi,
      q.includes(z.dizhi)
    ) : [], Ri = Li(f.wuxing, L), C = ri.filter(({ position: F }) => F !== k + 1).map(({ position: F, branch: V }) => ({
      position: F,
      branch: V,
      stage: Li(f.wuxing, V)
    })), Q = z ? Li(f.wuxing, z.dizhi) : void 0, hi = C.some(({ stage: F }) => F === "墓"), gi = Q === "墓", bi = Ri === "墓";
    return {
      position: k + 1,
      rawValue: g[k],
      yaoType: h[k],
      isChanging: U,
      changeType: g[k] === 6 ? "老阴" : g[k] === 9 ? "老阳" : "静爻",
      sixGod: P[k],
      sixRelative: f.liuqin,
      najiaDizhi: f.dizhi,
      wuxing: f.wuxing,
      isWorld: y.shi === k + 1,
      isResponse: y.ying === k + 1,
      isVoid: q.includes(f.dizhi),
      isDayClash: oi,
      isDayBreak: yi,
      isMonthBreak: ji,
      isHiddenMove: W,
      seasonState: I,
      changeDirection: Bi,
      changeRelation: Ei,
      changeRelations: Mi,
      // 新增长支关系检测
      isSanxing: si(f.dizhi, L) || si(f.dizhi, T),
      sanxingType: (si(f.dizhi, L) || si(f.dizhi, T)) && qi(f.dizhi) || void 0,
      isLiuhe: X(f.dizhi, L) || X(f.dizhi, T),
      liuhePartner: X(f.dizhi, L) ? L : X(f.dizhi, T) ? T : void 0,
      isLiuhai: Yi(f.dizhi, L) || Yi(f.dizhi, T),
      isRuMu: bi || hi || gi,
      dayLifeStage: Ri,
      movingLifeStages: C,
      changedLifeStage: Q,
      isDongMu: hi,
      isHuaMu: gi,
      shiErGong: Li(f.wuxing, f.dizhi),
      isRiMu: bi,
      changedYao: z ? {
        dizhi: z.dizhi,
        wuxing: z.wuxing,
        liuqin: z.liuqin,
        isVoid: q.includes(z.dizhi)
      } : null
    };
  }), ci = Te({
    originalName: j.name,
    palace: D,
    yaosDetail: Z,
    voidBranches: q,
    monthBranch: T
  }), li = R.map((f) => f.dizhi), ti = Z.flatMap((f) => !f.isChanging && !f.isHiddenMove ? [] : f.changedYao ? [f.najiaDizhi, f.changedYao.dizhi] : [f.najiaDizhi]), ui = en(ti, L, "日辰"), l = en(ti, T, "月建"), w = xe(li), m = h[y.shi - 1];
  if (m !== "阳" && m !== "阴")
    throw new Error(`六爻世爻资料缺失：第${y.shi}爻`);
  const r = he(y.shi, m === "阳"), x = R.find((f) => f.dizhi === r), A = x ? {
    branch: r,
    sixRelative: x.liuqin,
    position: R.indexOf(x) + 1
  } : null;
  return {
    originalName: j.name,
    changedName: N.name,
    interName: _.name,
    yaoArray: g,
    changingYaos: O,
    sixGods: P,
    sixRelatives: R.map((f) => f.liuqin),
    najiaDizhi: R.map((f) => f.dizhi),
    wuxing: R.map((f) => f.wuxing),
    worldAndResponse: Ae(y),
    voidBranches: q,
    palace: D,
    palaceStage: K,
    ganzhi: u,
    specialPattern: fi,
    specialAdvice: $i,
    isChaotic: ai,
    chaoticReason: di,
    yaosDetail: Z,
    hiddenSpirits: ci,
    hexagramRelations: mi,
    fanfuRelations: xi,
    sanheWithDay: ui,
    sanheWithMonth: l,
    sanxingInYaos: w,
    guaShen: A,
    generation: p.generation,
    timestamp: s,
    timezoneOffsetMinutes: t,
    ...e === "00:00" ? { ziHourMode: e } : {}
  };
}
function Ee(i) {
  return [
    `分堆方式：${i.samplingModel}`,
    ...i.lines.map(
      (n, t) => `第${t + 1}爻：${n.changes.map(
        (e, o) => `第${o + 1}变${e.initial}策，左${e.left}右${e.right}，右挂一，左余${e.leftRemainder}右余${e.rightRemainder}，去${e.removed}余${e.remaining}`
      ).join("；")}，爻值${n.value}`
    )
  ].join("；");
}
const Me = /* @__PURE__ */ new Set(["长生", "帝旺", "墓", "绝"]), vn = ["木", "火", "土", "金", "水"], ke = "逐爻字段是纳甲、世应、月日旺衰与动变规则的计算事实，只限定六爻取证条件，不单独证明现实吉凶、事件、身份、疾病、官非、关系或财务结果", Ie = "伏神结构只证明本卦六亲排布中存在伏藏关系；透出、受制或得助仍须结合飞神、月日、动变与现实进展复核", Le = "起卦来源只说明卦象如何生成以及六个爻值如何录入或生成，不提高卦象证据等级，也不证明预测有效性或现实结果", Fe = "用神候选只记录由明确指定、问题主题或世应动爻提出的取用范围及其盘面匹配；候选不等于已证明现实事项，也不得按候选顺序、数量或匹配数量换算吉凶分与成功率", _e = "原神、忌神与仇神只按已选候选五行的生克链定义，并记录盘中是否有对应爻；盘中有无对应不直接证明现实助力、阻碍、吉凶或结果", Ne = "六爻覆盖状态只说明当前结果能否完整核验初爻至上爻；缺少、重复或越界爻位时不得反推纳甲、六亲、六神、世应、空破墓或动变内容", Ye = "伏神覆盖状态只说明当前结果是否明确保存伏神数组以及是否检出伏神；字段缺失时不得把无记录解释为无伏神，也不得反推伏神位置与六亲", Be = "用神选择状态只说明当前候选是否在本卦或伏神中找到匹配；缺少匹配时不得硬取用神，已有匹配也仍须结合具体问题语义、求测者身份与现实资料复核", Ve = "反证事实只表示候选用神命中空亡、月破、日破、休囚死、入墓、回头克冲、化空、化退或未匹配等限制；不得把单项反证直接写成现实失败、灾祸或必然结果", He = "反证汇总只说明当前候选核验是否发现明确限制；未见明确反证不代表现实风险为零，也不得按反证数量换算吉凶分或成功率", zi = "六爻应期事实只提供动爻、出空冲实、伏神透出与静卦复核等触发条件；未给期限时不得把爻位、支序或卦数换算唯一日期，也不证明事件必然发生", Oe = "应期汇总只说明当前盘面保存了哪些触发与边界条件；不得按条件数量、爻位或地支序换算固定天数、绝对日期或事件概率", Ge = "整卦六合六冲、反吟伏吟、特殊卦象与日月三合只描述已计算的卦内结构；不得直接写成现实和合、冲散、反复、成功、失败或固定应期", Ai = "计算步骤只证明起卦来源、逐爻、伏神、用神候选、五行作用链、反证与应期事实如何形成当前证据；不证明现实吉凶、预测有效性、事件概率或固定应期", Pe = {
  父母: "传统常取文书、消息、单位、房屋、长辈、辛劳等类象",
  兄弟: "传统常取同辈、竞争、合作分配、朋友、资源消耗等类象",
  官鬼: "传统常取职责、职位、压力、忧虑、疾病、官非等类象",
  妻财: "传统常取财物、交易、资源、伴侣或关系对象等类象",
  子孙: "传统常取产出、子女、放松、解忧、医药、财源等类象"
};
function qe(i) {
  return i.replace(/事势增强/g, "传统上视为合局条件较集中").replace(/事体不虚/g, "传统上可作为事项线索").replace(/主(?!(?:卦|轴|证|判|要|动|客))/g, "传统类象提示").replace(/必然/g, "可能").replace(/必定/g, "较可能");
}
function un(i) {
  return i.charAt(1);
}
function jn(i) {
  var t;
  const n = (t = i.changeRelations) != null && t.length ? i.changeRelations : i.changeRelation ? [i.changeRelation] : [];
  return [...new Set(n)];
}
function Fi(i) {
  const n = i.changedYao ? `→${i.changedYao.sixRelative}${i.changedYao.branch}${i.changedYao.wuxing}${i.changedYao.relations.length ? `（${i.changedYao.relations.join("、")}）` : i.changedYao.isVoid ? "（变爻空亡）" : ""}${i.changedYao.direction ? `（${i.changedYao.direction}）` : ""}` : "";
  return `${i.source}${i.position}爻${i.sixRelative}${i.branch}${i.wuxing}${n}`;
}
function Rn(i, n, t) {
  var p, g, h, c, $;
  const e = jn(i), o = (g = (p = i.movingLifeStages) == null ? void 0 : p.filter((d) => d.stage === "长生" || d.stage === "帝旺").map((d) => `第${d.position}爻${d.branch}${d.stage}`)) != null ? g : [], s = (c = (h = i.movingLifeStages) == null ? void 0 : h.filter((d) => d.stage === "墓" || d.stage === "绝").map((d) => `第${d.position}爻${d.branch}${d.stage}`)) != null ? c : [], a = [
    i.isWorld ? "临世" : "",
    i.isResponse ? "临应" : "",
    i.isChanging ? "发动" : "",
    i.isHiddenMove ? "暗动" : "",
    i.seasonState === "旺" || i.seasonState === "相" ? `月令${i.seasonState}` : "",
    i.najiaDizhi === n ? "值月建" : "",
    i.najiaDizhi === t ? "值日辰" : "",
    X(i.najiaDizhi, n) ? "合月建" : "",
    X(i.najiaDizhi, t) ? "合日辰" : "",
    e.includes("回头生") ? "回头生" : "",
    i.changeDirection === "化进神" ? "化进神" : "",
    i.dayLifeStage === "长生" || i.dayLifeStage === "帝旺" ? `日辰${i.dayLifeStage}` : "",
    ...o,
    i.changedLifeStage === "长生" || i.changedLifeStage === "帝旺" ? `化${i.changedLifeStage}` : ""
  ].filter(Boolean), u = [
    i.isVoid ? "本爻空亡" : "",
    i.isMonthBreak ? "月破" : "",
    i.isDayBreak ? "日破" : "",
    i.seasonState === "休" || i.seasonState === "囚" || i.seasonState === "死" ? `月令${i.seasonState}` : "",
    i.isRiMu ? "入日墓" : "",
    i.isDongMu ? "入动墓" : "",
    i.isHuaMu ? "动而化墓" : "",
    i.dayLifeStage === "绝" ? "日辰逢绝" : "",
    ...s.filter((d) => d.endsWith("绝")),
    i.changedLifeStage === "绝" ? "动而化绝" : "",
    e.includes("回头克") ? "回头克" : "",
    e.includes("回头冲") ? "回头冲" : "",
    e.includes("化空") || ($ = i.changedYao) != null && $.isVoid ? "变爻空亡" : "",
    i.changeDirection === "化退神" ? "化退神" : ""
  ].filter(Boolean);
  return {
    key: `liuyao:reference:line:${i.position}`,
    factKey: `本卦:第${i.position}爻`,
    source: "本卦",
    status: "已匹配",
    position: i.position,
    sixRelative: i.sixRelative,
    branch: i.najiaDizhi,
    wuxing: i.wuxing,
    isWorld: i.isWorld,
    isResponse: i.isResponse,
    isChanging: i.isChanging,
    isVoid: i.isVoid,
    support: a,
    constraints: u,
    ...i.changedYao ? {
      changedYao: {
        sixRelative: i.changedYao.liuqin,
        branch: i.changedYao.dizhi,
        wuxing: i.changedYao.wuxing,
        isVoid: i.changedYao.isVoid,
        relation: i.changeRelation,
        relations: e,
        direction: i.changeDirection
      }
    } : {}
  };
}
function bn(i) {
  return {
    key: `liuyao:reference:hidden:${i.position}:${i.sixRelative}`,
    factKey: `伏神:第${i.position}爻:${i.sixRelative}`,
    source: "伏神",
    status: "已匹配",
    position: i.position,
    sixRelative: i.sixRelative,
    branch: i.najiaDizhi,
    wuxing: i.wuxing,
    isVoid: i.isVoid,
    support: [],
    constraints: [
      "伏藏待透",
      `受飞神${i.underYao.sixRelative}${i.underYao.najiaDizhi}${i.underYao.wuxing}覆盖`,
      i.isVoid ? "伏神空亡" : ""
    ].filter(Boolean)
  };
}
function Ue(i, n, t) {
  var e;
  return [
    ...i.yaosDetail.map((o) => Rn(o, n, t)),
    ...((e = i.hiddenSpirits) != null ? e : []).map(bn)
  ];
}
function Ke(i, n, t) {
  return i.yaosDetail.map((e) => {
    var b;
    const o = Rn(e, n, t), s = [
      ...e.isWorld ? ["世爻"] : [],
      ...e.isResponse ? ["应爻"] : []
    ], a = [
      e.najiaDizhi === n ? "值月建" : "",
      X(e.najiaDizhi, n) ? "合月建" : "",
      e.isMonthBreak ? "月破" : "",
      Yi(e.najiaDizhi, n) ? "与月建相害" : "",
      si(e.najiaDizhi, n) ? "与月建成刑" : ""
    ].filter(Boolean), u = [
      e.najiaDizhi === t ? "值日辰" : "",
      X(e.najiaDizhi, t) ? "合日辰" : "",
      e.isHiddenMove ? "日冲暗动" : e.isDayBreak ? "日冲成破" : e.isChanging && e.isDayClash ? "日辰冲动" : "",
      e.isRiMu ? "入日墓" : "",
      Yi(e.najiaDizhi, t) ? "与日辰相害" : "",
      si(e.najiaDizhi, t) ? "与日辰成刑" : ""
    ].filter(Boolean), p = [e.isDongMu ? "入动墓" : "", e.isHuaMu ? "动而化墓" : ""].filter(
      Boolean
    ), g = e.isChanging ? "明动" : e.isHiddenMove ? "暗动" : "静爻", h = jn(e), c = (b = e.movingLifeStages) == null ? void 0 : b.filter(
      (S) => ["长生", "帝旺", "墓", "绝"].includes(S.stage)
    ), $ = e.changedYao ? {
      sixRelative: e.changedYao.liuqin,
      branch: e.changedYao.dizhi,
      wuxing: e.changedYao.wuxing,
      isVoid: e.changedYao.isVoid,
      relation: e.changeRelation,
      relations: h,
      direction: e.changeDirection
    } : void 0, d = [
      `第${e.position}爻${e.sixRelative}${e.najiaDizhi}${e.wuxing}`,
      `六神${e.sixGod}`,
      s.length ? s.join("、") : "",
      g,
      e.seasonState ? `月令${e.seasonState}` : "",
      a.join("、"),
      u.join("、"),
      p.join("、"),
      e.isVoid ? "本爻空亡" : "",
      e.dayLifeStage && ["长生", "帝旺", "墓", "绝"].includes(e.dayLifeStage) ? `日辰生旺墓绝：${e.dayLifeStage}` : "",
      c != null && c.length ? `动爻生旺墓绝${c.map((S) => `第${S.position}爻${S.branch}${S.stage}`).join("、")}` : "",
      $ ? `化${$.sixRelative}${$.branch}${$.wuxing}${e.changedLifeStage && Me.has(e.changedLifeStage) ? `、化${e.changedLifeStage}` : ""}${$.direction ? `、${$.direction}` : ""}${$.relations.length ? `、${$.relations.join("、")}` : $.isVoid ? "、变爻空亡" : ""}` : ""
    ].filter(Boolean).join("；");
    return {
      key: `本卦:第${e.position}爻`,
      status: "已计算",
      position: e.position,
      rawValue: e.rawValue,
      yaoType: e.yaoType,
      changeType: e.changeType,
      sixGod: e.sixGod,
      sixRelative: e.sixRelative,
      najia: { branch: e.najiaDizhi, wuxing: e.wuxing },
      roles: s,
      activity: g,
      monthState: {
        branch: n,
        seasonState: e.seasonState,
        relations: a
      },
      dayState: { branch: t, relations: u },
      traditionalRelations: {
        twelveStage: e.shiErGong,
        dayLifeStage: e.dayLifeStage,
        movingLifeStages: e.movingLifeStages,
        changedLifeStage: e.changedLifeStage,
        sanxingType: e.isSanxing ? e.sanxingType : void 0,
        liuhePartner: e.isLiuhe ? e.liuhePartner : void 0,
        isLiuhai: !!e.isLiuhai,
        isRuMu: !!e.isRuMu
      },
      isVoid: e.isVoid,
      support: o.support,
      constraints: o.constraints,
      ...$ ? { changedYao: $ } : {},
      promptText: d,
      sources: [
        "京房八宫纳甲与六亲排布",
        "日干起六神与八宫安世应",
        "起卦月建、日辰、旬空与动变计算"
      ],
      limitation: ke
    };
  });
}
function We(i) {
  var n;
  return ((n = i.hiddenSpirits) != null ? n : []).map((t) => {
    const e = bn(t);
    return {
      key: `伏神:第${t.position}爻:${t.sixRelative}`,
      status: "已计算",
      position: t.position,
      sixRelative: t.sixRelative,
      najia: { branch: t.najiaDizhi, wuxing: t.wuxing },
      isVoid: t.isVoid,
      coveringLine: t.underYao,
      support: e.support,
      constraints: e.constraints,
      promptText: `第${t.position}爻伏神${t.sixRelative}${t.najiaDizhi}${t.wuxing}，飞神${t.underYao.sixRelative}${t.underYao.najiaDizhi}${t.underYao.wuxing}覆盖${t.isVoid ? "，伏神空亡" : ""}${t.interactionEffect ? `，${t.interactionEffect}` : ""}`,
      sources: ["本宫首卦六亲全集与当前本卦六亲差集", "当前爻位飞伏配对与旬空计算"],
      limitation: Ie
    };
  });
}
function Je(i) {
  const n = [1, 2, 3, 4, 5, 6], t = i.map((p) => p.position), e = [...new Set(t)].sort((p, g) => p - g), o = n.filter(
    (p) => !e.includes(p)
  ), s = e.filter(
    (p) => t.filter((g) => g === p).length > 1
  ), a = e.filter(
    (p) => !Number.isInteger(p) || p < 1 || p > 6
  ), u = s.length || a.length ? "爻位异常" : o.length ? "缺少爻位" : "完整";
  return {
    key: "liuyao:line-coverage",
    status: u,
    expectedPositions: n,
    actualPositions: e,
    missingPositions: o,
    duplicatePositions: s,
    invalidPositions: a,
    lineFactKeys: i.map((p) => p.key),
    promptText: u === "完整" ? "六爻资料完整覆盖初爻至上爻，可逐爻核验" : u === "缺少爻位" ? `六爻资料缺少第${o.join("、")}爻，不得补造缺失爻内容` : `六爻位置异常：重复${s.join("、") || "无"}；越界${a.join("、") || "无"}`,
    sources: ["当前逐爻详情的位置、数量与唯一性核验"],
    limitation: Ne
  };
}
function Xe(i, n) {
  const t = Array.isArray(i.hiddenSpirits) ? n.length ? "有伏神" : "无伏神" : "字段缺失";
  return {
    key: "liuyao:hidden-spirit-coverage",
    status: t,
    hiddenSpiritFactKeys: n.map((e) => e.key),
    promptText: t === "有伏神" ? `当前记录${n.length}条伏神与飞神配对事实` : t === "无伏神" ? "当前结果明确记录伏神数组为空，不补造伏神" : "旧结果未提供伏神字段，不能据此断定无伏神，也不得反推伏神位置",
    sources: ["当前伏神字段存在性与伏神事实数量核验"],
    limitation: Ye
  };
}
function Ze(i) {
  var e, o, s, a, u;
  const n = [], t = (p, g, h, c) => {
    h.trim() && n.push({
      key: p,
      kind: g,
      status: "已计算",
      originalText: h,
      promptText: qe(h),
      sources: c,
      limitation: Ge
    });
  };
  return i.hexagramRelations && t(
    "liuyao:structure:hexagram-relation",
    "整卦六合六冲",
    [
      i.hexagramRelations.original ? `主卦${i.hexagramRelations.original}` : "",
      i.hexagramRelations.changed ? `变卦${i.hexagramRelations.changed}` : "",
      (e = i.hexagramRelations.transition) != null ? e : ""
    ].filter(Boolean).join("；"),
    ["主卦与变卦六支六合、六冲完整性核验"]
  ), [...(s = (o = i.fanfuRelations) == null ? void 0 : o.fanyin) != null ? s : [], ...(u = (a = i.fanfuRelations) == null ? void 0 : a.fuyin) != null ? u : []].forEach(
    (p, g) => t(
      `liuyao:structure:fanfu:${g + 1}:${p.kind}:${p.scope}`,
      "反吟伏吟",
      `${p.label}：${p.description}`,
      ["主卦与变卦内外卦纳甲地支反吟伏吟核验"]
    )
  ), i.specialPattern && t(
    `liuyao:structure:special:${i.specialPattern}`,
    "特殊卦象",
    `${i.specialPattern}${i.specialAdvice ? `：${i.specialAdvice}` : ""}`,
    ["六爻动静数量、乾坤用爻与特殊卦象核验"]
  ), !i.specialPattern && (i.isChaotic || i.chaoticReason) && t("liuyao:structure:chaotic", "特殊卦象", i.chaoticReason || "当前卦象标记为乱动结构", [
    "动爻数量与乱动条件核验"
  ]), i.sanheWithDay && t("liuyao:structure:sanhe-day", "日辰三合", i.sanheWithDay.description, [
    "当前动爻、变爻与日支三合成员完整性核验"
  ]), i.sanheWithMonth && t("liuyao:structure:sanhe-month", "月建三合", i.sanheWithMonth.description, [
    "当前动爻、变爻与月支三合成员完整性核验"
  ]), n;
}
function hn(i) {
  var n;
  return (n = vn.find((t) => Y(t, i))) != null ? n : "";
}
function Qe(i) {
  var n;
  return (n = vn.find((t) => G(t, i))) != null ? n : "";
}
function it(i, n) {
  var s;
  const t = (s = n.topic) != null ? s : "general", e = i.yaosDetail.find((a) => a.isWorld), o = i.yaosDetail.find((a) => a.isResponse);
  return n.usefulGodRelative ? [
    {
      label: "指定用神",
      relative: n.usefulGodRelative,
      reason: "按明确指定的六亲取用，并以盘面检索结果裁定。"
    }
  ] : t === "shiye" ? [
    { label: "事业用神", relative: "官鬼", reason: "事业工作以官鬼为用神。" },
    { label: "文书辅证", relative: "父母", reason: "父母爻作为文书、单位与消息辅证。" }
  ] : t === "caifu" ? [
    { label: "财运用神", relative: "妻财", reason: "财运交易以妻财为用神。" },
    { label: "财源辅证", relative: "子孙", reason: "子孙爻作为财源与经营能力辅证。" }
  ] : t === "guaishen" ? [
    {
      label: "怪异事项候选",
      relative: "官鬼",
      reason: "仅按传统取官鬼为候选，不能据此证明超自然原因。"
    },
    ...e ? [
      {
        label: "求测者主轴",
        position: e.position,
        reason: "仍须先检查世爻状态与现实因素。"
      }
    ] : []
  ] : t === "ganqing" ? [
    ...e ? [
      {
        label: "关系我方",
        position: e.position,
        reason: "感情关系以世爻为我方。"
      }
    ] : [],
    ...o ? [
      {
        label: "关系对方",
        position: o.position,
        reason: "感情关系以应爻为对方。"
      }
    ] : []
  ] : [
    ...e ? [
      {
        label: "通用主轴",
        position: e.position,
        reason: "未另指定用神时，以世爻为求测者主轴。"
      }
    ] : [],
    ...o ? [{ label: "应爻辅轴", position: o.position, reason: "应爻用于观察对方与外部条件。" }] : [],
    ...i.yaosDetail.filter((a) => a.isChanging && !a.isWorld && !a.isResponse).slice(0, 2).map((a) => ({
      label: `动爻触发第${a.position}爻`,
      position: a.position,
      reason: "动爻作为事件变化触发点，并回扣世应主线。"
    }))
  ];
}
function nt(i) {
  var p, g;
  const n = i.generation, t = n.method, e = t === "yarrow" ? ((p = n.yarrow) == null ? void 0 : p.samplingModel) === "手工分堆" ? "调用方提供的蓍草分堆" : "程序随机模拟蓍草分堆" : t === "coins" ? "三钱起卦" : t === "manual" ? "手工录入六爻值" : "时间起卦", o = ((g = n.coinThrows) != null ? g : []).map((h) => ({ coins: [...h.coins], total: h.total })), s = n.yarrow, a = t === "yarrow" ? s.lines.length : t === "coins" ? o.length : i.yaoArray.length, u = t === "yarrow" ? Ee(s) : t === "manual" ? `手工爻值为${i.yaoArray.join("、")}` : t === "time" ? `按起卦时间戳确定性模拟三钱得到六爻值${i.yaoArray.join("、")}；未实摇铜钱，也不是按年月日时取数的传统起法` : `${n.coinSource === "user-record" ? "三钱结果由调用方提供，服务无法证明线下投掷来源" : "三钱结果由程序随机模拟，并非线下实摇"}；${o.map((h, c) => `第${c + 1}爻${h.coins.join("+")}=${h.total}（${h.total === 6 ? "老阴" : h.total === 7 ? "少阳" : h.total === 8 ? "少阴" : "老阳"}）`).join("；")}`;
  return {
    key: `generation:liuyao:${t}`,
    status: "可核验",
    method: t,
    methodLabel: e,
    yaoValues: [...i.yaoArray],
    coinThrows: o,
    ...t === "yarrow" ? { yarrow: s } : {},
    expectedLineCount: 6,
    recordedLineCount: a,
    promptText: `起卦方式为${e}；${u}`,
    sources: [t === "yarrow" ? "《周易衍义》揲蓍十八变与分堆记录" : t === "manual" ? "调用方手工录入的六个爻值" : t === "time" ? "项目时间戳确定性模拟规则" : n.coinSource === "user-record" ? "调用方提供的逐爻三钱结果" : "程序随机模拟的逐爻三钱结果", "六爻起卦方式与原始爻值结果"],
    limitation: Le
  };
}
function et(i) {
  var n;
  return [
    {
      key: "liuyao:calculation:lines",
      stage: "六爻逐爻计算",
      status: i.lineCoverageFact.status === "完整" ? "已计算" : "资料不足",
      inputs: {
        expectedPositions: i.lineCoverageFact.expectedPositions.map(String),
        recordedLineCount: i.lineFacts.length
      },
      result: {
        coverageStatus: i.lineCoverageFact.status,
        actualPositions: i.lineCoverageFact.actualPositions.map(String),
        missingPositions: i.lineCoverageFact.missingPositions.map(String)
      },
      dependsOnStepKeys: ["liuyao:calculation:generation"],
      promptText: `${i.lineCoverageFact.promptText}；已形成${i.lineFacts.length}项逐爻纳甲、世应、月日与动变事实`,
      sources: ["起卦六个爻值", ...i.lineCoverageFact.sources, "逐爻纳甲与动变计算"],
      limitation: Ai
    },
    {
      key: "liuyao:calculation:hidden-spirits",
      stage: "伏神资料核验",
      status: i.hiddenSpiritCoverageFact.status === "字段缺失" ? "资料不足" : "已计算",
      inputs: { lineFactCount: i.lineFacts.length },
      result: {
        coverageStatus: i.hiddenSpiritCoverageFact.status,
        hiddenSpiritFactCount: i.hiddenSpiritFacts.length
      },
      dependsOnStepKeys: ["liuyao:calculation:lines"],
      promptText: i.hiddenSpiritCoverageFact.promptText,
      sources: i.hiddenSpiritCoverageFact.sources,
      limitation: Ai
    },
    {
      key: "liuyao:calculation:candidates",
      stage: "用神候选筛选",
      status: i.selectionFact.status === "已选定候选" ? "已计算" : "资料不足",
      inputs: {
        candidateCount: i.candidates.length,
        candidateKeys: i.candidates.map((t) => t.key)
      },
      result: {
        selectionStatus: i.selectionFact.status,
        matchedCandidateCount: i.candidates.filter((t) => t.status === "已匹配").length,
        selectedCandidateKey: (n = i.selectionFact.selectedCandidateKey) != null ? n : "无"
      },
      dependsOnStepKeys: ["liuyao:calculation:lines", "liuyao:calculation:hidden-spirits"],
      promptText: i.selectionFact.promptText,
      sources: i.selectionFact.sources,
      limitation: Ai
    },
    {
      key: "liuyao:calculation:god-chain",
      stage: "原忌仇神作用链",
      status: i.godChain.length ? "已计算" : "资料不足",
      inputs: { selectionStatus: i.selectionFact.status },
      result: {
        godChainFactCount: i.godChain.length,
        roles: i.godChain.map((t) => t.role)
      },
      dependsOnStepKeys: ["liuyao:calculation:candidates"],
      promptText: i.godChain.length ? `按所选候选五行建立${i.godChain.map((t) => t.role).join("、")}作用链` : "当前没有可用候选，未强定原神、忌神与仇神",
      sources: ["所选候选五行与五行生克关系", "本卦与伏神逐项五行匹配"],
      limitation: Ai
    },
    {
      key: "liuyao:calculation:counter-timing",
      stage: "反证与应期核验",
      status: "已计算",
      inputs: {
        candidateCount: i.candidates.length,
        lineFactCount: i.lineFacts.length
      },
      result: {
        counterEvidenceCount: i.counterEvidenceFacts.length,
        timingFactCount: i.timingFacts.length
      },
      dependsOnStepKeys: [
        "liuyao:calculation:lines",
        "liuyao:calculation:candidates",
        "liuyao:calculation:god-chain"
      ],
      promptText: `逐项核验候选限制${i.counterEvidenceFacts.length}项，并记录应期触发与边界${i.timingFacts.length}项`,
      sources: ["候选空破墓退等限制", "动爻、旬空、伏神与反吟伏吟触发条件"],
      limitation: Ai
    }
  ];
}
const tt = [
  "逐爻与伏神事实只记录纳甲、六亲、六神、世应、月日、空破墓及动变条件；资料缺失时不得补造爻位或伏神，资料完整也不单独证明现实吉凶",
  "主题默认用神只是候选；实际问题语义、求测者身份与所问对象可能改变取用。原神、忌神和仇神只按候选五行建立盘内关系，不证明现实助力、阻碍或结果",
  "整卦六合六冲、反吟伏吟、三合、特殊卦象与六亲类象只提供盘内结构和传统事项候选；不得直接写成现实和合冲散、疾病官非、财运关系或固定应期",
  "空亡、月破、日破、休囚死、入墓、回头克冲、化空化退等反证须与支持证据并列；应期只保留触发条件，未给期限时不得换算唯一日期或事件概率",
  "不得按候选、支持、反证或动爻数量生成吉凶总分与成功率；不得仅凭官鬼、白虎、螣蛇等单项证明疾病、灾祸或超自然原因，也不得替代医疗、法律、财务与安全核验"
];
function Dn(i, n = {}) {
  var Z, ci, li, ti, ui, l, w, m;
  const t = (Z = n.topic) != null ? Z : "general", e = un(i.ganzhi.month), o = un(i.ganzhi.day), s = Ue(i, e, o), a = Ke(i, e, o), u = We(i), p = Je(a), g = Xe(i, u), h = n.usefulGodRelative ? "用户指定" : t === "general" ? "盘面补齐" : "主题默认", c = it(i, n).map((r, x) => {
    var U;
    const A = s.filter(
      (z) => r.position ? z.position === r.position && z.source === "本卦" : z.sixRelative === r.relative
    ), B = A.length ? Array.from(new Set(A.flatMap((z) => z.constraints))) : [`${(U = r.relative) != null ? U : "指定爻位"}未在本卦或伏神中找到，不能硬取为主证`], f = Array.from(new Set(A.flatMap((z) => z.support))), k = r.reason.replace(/。$/u, "");
    return {
      key: `liuyao:candidate:${x + 1}:${r.label}`,
      status: A.length ? "已匹配" : "未匹配",
      sourceStatus: h,
      ...r,
      references: A,
      referenceKeys: A.map((z) => z.key),
      support: f,
      constraints: B,
      promptText: A.length ? [
        `${r.label}（${k}）：匹配${A.map(Fi).join("、")}`,
        f.length ? `支持：${f.join("、")}` : ""
      ].filter(Boolean).join("；") : `${r.label}（${k}）：${B.join("、")}`,
      sources: ["当前问题取用范围", "本卦与伏神六亲、爻位及五行逐项匹配"],
      limitation: Fe
    };
  }), $ = !!n.usefulGodRelative || t === "shiye" || t === "caifu", d = $ && ((ci = c[0]) != null && ci.references.length) ? c[0] : null, b = {
    key: "liuyao:useful-god-selection",
    status: d ? "已选定候选" : $ ? "缺少可用候选" : "待按问题取用",
    topic: t,
    requestedRelative: (li = n.usefulGodRelative) != null ? li : null,
    selectedCandidateKey: (ti = d == null ? void 0 : d.key) != null ? ti : null,
    candidateKeys: c.map((r) => r.key),
    promptText: d ? `本次用神取${d.label}（盘面匹配${d.references.map(Fi).join("、")}）` : $ ? `本次${(l = (ui = c[0]) == null ? void 0 : ui.label) != null ? l : "主用神"}未匹配；${c.slice(1).some((r) => r.references.length) ? `已有辅证：${c.slice(1).filter((r) => r.references.length).map(
      (r) => `${r.label}见${r.references.map(Fi).join("、")}`
    ).join("；")}；主用神未显，改以世应及现有辅证爻并参裁定` : "本卦与伏神均未见本次候选对应爻，改以世应、动变与月日旺衰综合裁定"}；世应与动变作为现有盘面线索保留` : "事项用神待按具体问题取用（以下先列世应与动爻盘面线索）",
    sources: ["候选顺序、匹配状态与逐爻引用核验"],
    limitation: Be
  }, S = (m = (w = d == null ? void 0 : d.references[0]) == null ? void 0 : w.wuxing) != null ? m : "", E = S ? hn(S) : "", j = S ? Qe(S) : "", N = j ? hn(j) : "", M = (S ? [
    ["用神", S, "本次用神五行"],
    ["原神", E, `${E}生${S}`],
    ["忌神", j, `${j}克${S}`],
    ["仇神", N, `${N}生${j}并克${E}`]
  ] : []).map(([r, x, A]) => {
    const B = s.filter((f) => f.wuxing === x);
    return {
      key: `liuyao:god-chain:${r}`,
      role: r,
      status: B.length ? "盘中有对应" : "盘中未见",
      wuxing: x,
      relation: A,
      references: B,
      referenceKeys: B.map((f) => f.key),
      promptText: `${r}${x}：${A}；${B.length ? `盘中对应${B.map(Fi).join("、")}` : "盘中未见对应爻"}`,
      sources: ["当前选定候选五行", "五行生克公共关系", "本卦与伏神逐爻五行"],
      limitation: _e
    };
  }), L = Array.from(new Set(s.map((r) => r.sixRelative))).map(
    (r) => {
      var A;
      const x = (A = Pe[r]) != null ? A : "传统类象未单列";
      return {
        key: `liuyao:traditional-symbol:${r}`,
        status: "已映射",
        relative: r,
        positions: s.filter((B) => B.sixRelative === r).map((B) => B.position),
        originalText: x,
        promptText: `${x}，须先结合问题主题。`,
        source: "传统六亲类象表与当前六亲排布",
        sources: ["传统六亲类象表", "当前本卦与伏神六亲排布"],
        limitation: "六亲只提供随问题变化的事项候选，不证明现实身份、疾病、官非、财运或关系结果"
      };
    }
  ), T = Ze(i), P = nt(i), D = [], R = a.filter((r) => r.activity === "明动");
  R.length && D.push({
    key: `liuyao:timing:changing-line:${R.map((r) => r.position).join("-")}`,
    type: "动爻触发",
    sourceStatus: "由盘面生成",
    ownerFactKeys: R.map((r) => r.key),
    promptText: `动爻触发：${R.map((r) => `第${r.position}爻${r.sixRelative}${r.najia.branch}发动${r.changedYao ? `化${r.changedYao.sixRelative}${r.changedYao.branch}` : ""}`).join("、")}`,
    sources: ["当前逐爻明动与变爻事实"],
    limitation: zi
  });
  const y = a.filter((r) => {
    var x;
    return r.isVoid || ((x = r.changedYao) == null ? void 0 : x.isVoid);
  }), K = u.filter((r) => r.isVoid);
  if (y.length || K.length) {
    const r = [
      ...y.flatMap((x) => {
        var A;
        return [
          ...x.isVoid ? [`第${x.position}爻${x.najia.branch}`] : [],
          ...(A = x.changedYao) != null && A.isVoid ? [`第${x.position}爻变爻${x.changedYao.branch}`] : []
        ];
      }),
      ...K.map((x) => `第${x.position}爻伏神${x.najia.branch}`)
    ];
    D.push({
      key: "liuyao:timing:void",
      type: "空亡填实",
      sourceStatus: "由盘面生成",
      ownerFactKeys: [...y, ...K].map((x) => x.key),
      promptText: `旬空${i.voidBranches.join("、")}命中${r.join("、")}（待出空或冲实）`,
      sources: ["日柱旬空地支", "本卦、变爻与伏神空亡标记"],
      limitation: zi
    });
  }
  u.length && D.push({
    key: "liuyao:timing:hidden-spirit",
    type: "伏神透出",
    sourceStatus: "由盘面生成",
    ownerFactKeys: u.map((r) => r.key),
    promptText: "伏神待透出、飞神受冲或得月日生扶触发",
    sources: ["伏神与飞神配对事实", "伏神透出及得助触发口径"],
    limitation: zi
  });
  const q = T.filter((r) => r.kind === "反吟伏吟");
  q.length && D.push({
    key: "liuyao:timing:fanfu",
    type: "反吟伏吟节奏",
    sourceStatus: "由盘面生成",
    ownerFactKeys: q.map((r) => r.key),
    promptText: "反吟伏吟取反复、停滞节奏",
    sources: ["当前反吟伏吟结构事实"],
    limitation: zi
  }), R.length || D.push({
    key: "liuyao:timing:static",
    type: "静卦边界",
    sourceStatus: "由盘面生成",
    ownerFactKeys: a.map((r) => r.key),
    promptText: "静卦以世应用神与月日旺衰为主要依据",
    sources: ["当前六爻动静状态"],
    limitation: zi
  });
  const pi = {
    key: "liuyao:timing-summary",
    status: D.some((r) => !["静卦边界", "期限边界"].includes(r.type)) ? "已提供触发条件" : "仅有边界",
    factKeys: D.map((r) => r.key),
    promptText: `应期状态：已记录${D.length}项触发与边界条件，未给期限时不换算唯一日期`,
    sources: ["逐项应期事实汇总"],
    limitation: Oe
  }, O = c.filter((r) => r.constraints.length > 0).map((r, x) => {
    const A = r.constraints.join("、");
    return {
      key: `liuyao:counter:${x + 1}`,
      ownerCandidateKey: r.key,
      candidateLabel: r.label,
      status: "已触发",
      detail: A,
      referenceKeys: r.referenceKeys,
      promptText: `${r.label}限制：${A}`,
      sources: ["当前用神候选匹配结果", "对应本卦或伏神支持与限制字段"],
      limitation: Ve
    };
  }), fi = {
    key: "liuyao:counter-summary",
    status: O.length ? "有明确反证" : "未见明确反证",
    factKeys: O.map((r) => r.key),
    promptText: O.length ? `当前${O.length}项候选限制已逐项记录，须与支持证据同时核验` : "当前候选未见明确空破墓退限制，但仍须核实现实风险",
    sources: ["候选 constraints 字段逐项汇总"],
    limitation: He
  }, $i = et({
    lineCoverageFact: p,
    lineFacts: a,
    hiddenSpiritCoverageFact: g,
    hiddenSpiritFacts: u,
    candidates: c,
    selectionFact: b,
    godChain: M,
    counterEvidenceFacts: O,
    timingFacts: D
  }), ai = {
    key: "liuyao:calculation:generation",
    stage: "起卦来源核验",
    status: "已记录",
    result: { method: i.generation.method, yaos: [...i.yaoArray] },
    promptText: `起卦方式：${i.generation.method}；六爻值：${i.yaoArray.join("、")}。`,
    limitation: "起卦方式及爻值只记录盘面来源，不单独证明现实结果。"
  }, di = {
    key: "liuyao:calculation:summary",
    stage: "证据汇总",
    status: "已整理",
    result: { lineFactCount: a.length, candidateCount: c.length, counterEvidenceCount: O.length, timingFactCount: D.length },
    promptText: `逐爻 ${a.length} 项；用神候选 ${c.length} 项；反证 ${O.length} 项；应期条件 ${D.length} 项。`,
    limitation: "事实数量不能转换为吉凶总分、成功率或固定日期。"
  }, mi = [ai, ...$i, di];
  function xi(r, x, A, B, f, k, U) {
    var Ei, Mi, Ri;
    const z = [...new Set(U != null ? U : [])];
    if (!z.length) return [];
    const oi = x.find((C) => C.roles.includes("世爻")), ji = x.find((C) => C.roles.includes("应爻")), Bi = (Mi = (Ei = B == null ? void 0 : B.references.find((C) => C.source === "本卦")) == null ? void 0 : Ei.position) != null ? Mi : oi == null ? void 0 : oi.position, I = (Ri = x.find((C) => C.position === Bi)) != null ? Ri : oi, W = B != null && B.references.some((C) => C.source === "本卦") ? `主用神${B.label}` : "世爻", yi = (C, Q) => {
      if (!C) return `${Q}未定位`;
      const hi = [C.monthState.seasonState, ...C.monthState.relations].filter(Boolean).join("、") || "平势", gi = C.dayState.relations.join("、") || "无特殊生克冲合";
      return `${Q}（第${C.position}爻${C.sixRelative}${C.najia.branch}${C.najia.wuxing}）：月建${f}[${hi}]，日辰${k}[${gi}]${C.isVoid ? "，逢旬空" : ""}`;
    };
    return z.map((C) => {
      var hi, gi, bi;
      if (C === "zengshanbuyi") {
        const F = [];
        F.push(yi(I, W)), ji && ji.position !== (I == null ? void 0 : I.position) && F.push(yi(ji, "应爻"));
        const V = [], H = [];
        for (const v of r.yaosDetail) {
          if (!v.isChanging) continue;
          const ni = (hi = v.changeRelations) != null ? hi : [], Ii = v.changeDirection === "化进神" || ni.includes("回头生") || ni.includes("比和"), Di = v.changeDirection === "化退神" || ni.some((En) => ["化破", "化空", "回头克", "回头冲", "化墓"].includes(En)), Cn = [v.changeDirection, ...ni].filter(Boolean).join("、") || "动变平势", Vi = `第${v.position}爻${v.sixRelative}${v.najiaDizhi}动变（${Cn}）`;
          Di ? H.push(Vi) : V.push(Vi);
        }
        V.length && F.push(`动变有用/进生：${V.join("；")}`), H.length && F.push(`动变退克/受制：${H.join("；")}`);
        const ii = [], J = [];
        for (const v of r.yaosDetail) {
          !v.isChanging && v.isMonthBreak && v.isDayClash ? ii.push(`第${v.position}爻${v.sixRelative}${v.najiaDizhi}月破又逢日冲，依《增删卜易》定作日破不起用，不作暗动`) : v.isHiddenMove ? (ii.push(`第${v.position}爻${v.sixRelative}${v.najiaDizhi}旺相逢日冲具暗动资格，可即刻生克他爻`), J.push(`暗动${v.najiaDizhi}主事态速动或当日/逢合日应`)) : !v.isChanging && v.isDayBreak && ii.push(`第${v.position}爻${v.sixRelative}${v.najiaDizhi}休囚逢日冲作日破，目下失力`);
          const ni = x.find((Ii) => Ii.position === v.position);
          ni != null && ni.isVoid && ((v.isChanging || v.seasonState === "旺" || v.seasonState === "相" || v.isDayClash || ni.dayState.relations.some((Di) => Di.includes("生") || Di.includes("扶") || Di.includes("冲"))) && !v.isMonthBreak ? (ii.push(`第${v.position}爻${v.sixRelative}${v.najiaDizhi}属假空（旺相或动冲得助），出空填实即有用`), J.push(`${v.najiaDizhi}旬空待出空、填实或冲实之日应验`)) : ii.push(`第${v.position}爻${v.sixRelative}${v.najiaDizhi}休囚破损又逢旬空，偏近真空难即成`));
        }
        ii.length && F.push(`暗动/日破/旬空辨析：${ii.slice(0, 4).join("；")}`);
        const ki = !!(I && (I.monthState.seasonState === "旺" || I.monthState.seasonState === "相" || I.dayState.relations.some((v) => v.includes("生") || v.includes("扶") || v.includes("合")))), An = !!(I && (I.monthState.relations.includes("月破") || I.dayState.relations.includes("日破") || I.constraints.some((v) => v.includes("回头克") || v.includes("化退")))) ? `吉凶倾向：${W}逢破或受动变回头克退，阻力偏重、难速成，宜守避防损或待合破旺时再图` : ki && !(I != null && I.isVoid) ? `吉凶倾向：${W}得月日生扶且无破空拖累，根基扎实，整体偏吉可成` : ki && (I != null && I.isVoid) ? `吉凶倾向：${W}旺相逢假空，属先虚后实之象，出空填实后可成` : H.length > V.length ? "吉凶倾向：盘面动变多见退破受制，推进易生折损，宜收紧预期稳步核验" : `吉凶倾向：${W}旺衰持平，宜凭动爻指向与世应协调稳健推进`;
        return J.length || (I != null && I.monthState.relations.includes("月破") ? J.push("月破之爻须待出月、填实或逢合之日缓解") : V.length ? J.push("以发动有用之爻值日、逢合或冲开羁绊之时为应期") : J.push(`静卦或平势以${W}（${(gi = I == null ? void 0 : I.najia.branch) != null ? gi : ""}）值日、逢生扶之期应验`)), F.push(`${An}；应期条件：${[...new Set(J)].slice(0, 3).join("；")}`), {
          school: C,
          label: "增删卜易口径",
          guaShenRule: "不拘月卦身（专以用神、世应、月日与动变生克定成败）",
          dayClashRule: "静爻月破逢日冲仍作日破；暗动须旺相或旬空冲起，并严辨真空假空与化进退神",
          findings: F
        };
      }
      if (C === "bushizhengzong") {
        const F = [], V = r.guaShen;
        if (!V || typeof V.position != "number")
          F.push(`月卦身${(bi = V == null ? void 0 : V.branch) != null ? bi : ""}伏藏未上主卦，依《卜筮正宗》主事体尚缺依托或关键条件未显`);
        else {
          const H = r.yaosDetail.find((ki) => ki.position === V.position), ii = r.voidBranches.includes(V.branch) ? "逢旬空" : "", J = [
            H != null && H.isWorld ? "临世" : H != null && H.isResponse ? "临应" : "",
            ii,
            H != null && H.isMonthBreak ? "月破" : "",
            H != null && H.isDayBreak ? "日破" : ""
          ].filter(Boolean);
          F.push(`月卦身${V.branch}（${V.sixRelative}）落第${V.position}爻${J.length ? `［${J.join("、")}］` : "（未见空破）"}`);
        }
        F.push(yi(oi, "世爻"));
        for (const H of A)
          F.push(H.promptText);
        return {
          school: C,
          label: "卜筮正宗口径",
          guaShenRule: "专重月卦身（上卦与否、空破及与世应关系纳入核心核验）",
          dayClashRule: "兼参日冲暗动、飞伏生克与世应生克比和",
          findings: F
        };
      }
      const Q = [
        `卦属${r.palace.name}（${r.palaceStage}）`,
        yi(I, W)
      ];
      for (const F of r.yaosDetail)
        !F.isChanging && F.isDayBreak && Q.push(`第${F.position}爻${F.sixRelative}${F.najiaDizhi}休囚逢日冲（增删法作日破，古法结合神煞与旺衰细辨冲散或微动）`);
      return r.guaShen && Q.push(`月卦身${r.guaShen.branch}（${typeof r.guaShen.position == "number" ? `落第${r.guaShen.position}爻` : "未上主卦"}）`), {
        school: C,
        label: "火珠林口径",
        guaShenRule: "兼参月卦身与卦宫归属（游魂/归魂定体象）",
        dayClashRule: "古法重日辰冲静爻之引动，需在旺衰边界细辨冲起与冲散",
        findings: Q
      };
    });
  }
  const ri = xi(
    i,
    a,
    u,
    d,
    e,
    o,
    n.schools
  );
  return {
    key: "liuyao:evidence",
    status: "已计算",
    topic: t,
    monthBranch: e,
    dayBranch: o,
    candidates: c,
    selectedCandidate: d,
    godChain: M,
    traditionalSymbols: L,
    structureFacts: T,
    lineCoverageFact: p,
    lineFacts: a,
    hiddenSpiritCoverageFact: g,
    hiddenSpiritFacts: u,
    selectionFact: b,
    generationFact: P,
    timingFacts: D,
    timingSummaryFact: pi,
    counterEvidenceFacts: O,
    counterSummaryFact: fi,
    ...ri.length ? { schoolAlgorithms: ri } : {},
    calculationSteps: mi,
    limitations: [ai.limitation, ...tt],
    methodology: [
      "先由明确指定或问题主题提出用神候选，再在本卦与伏神中检索，不把候选当成已证实结论。",
      "逐爻保留世应、发动、暗动、月令、月日同支合冲、空破墓、回头生克和进退神证据。",
      "原神取生用神者，忌神取克用神者，仇神取生忌神并克原神者。",
      "六亲类象保留传统原始范围，提示词只把它作为随问题变化的候选，不把单一持世六亲写成现实事件。",
      "只输出支持、反证、限制和触发条件，不生成吉凶总分或成功率。"
    ]
  };
}
const ot = { huozhulin: { label: "火珠林法", category: "断法", task: "以纳甲、六亲、世应、用神和月日旺衰为主线，结合动变、空破与伏神形成判断。", basis: "京房八宫纳甲体系及《火珠林》的纳甲占断资料。" }, bushizhengzong: { label: "《卜筮正宗》法", category: "断法", task: "先定用神与原忌仇神，再结合月建日辰、动变生克、旬空月破和进退反伏形成判断。", basis: "《卜筮正宗》的用神、生克制化、动变与病药资料。" }, zengshanbuyi: { label: "《增删卜易》法", category: "断法", task: "以用神真实旺衰和日月动变的有效作用为核心，结合应期与卦中实际触发形成判断。", basis: "《增删卜易》的用神旺衰、日月动变与应期资料。" } }, st = [{ id: "liuyao-select-use-deity", book: "增删卜易", chapter: "卷一·八宫图第三", summary: "六亲、世应与五行依八宫装卦；用神随所问事项选取，世爻标示占者。", application: "适用于纳甲六爻盘；先依据所问事项确定用神，再结合世应与六亲位置分析。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E5%A2%9E%E5%88%AA%E5%8D%9C%E6%98%93", textType: "summary" }, { id: "liuyao-strength-and-change", book: "增删卜易", chapter: "卷一·八宫图第三及用神诸例", summary: "用神的判断合看旬空、月破、日月生克、冲刑、动爻与变爻关系。", application: "适用于已排出纳甲、世应、六亲和动变信息的卦；按本次占问的用神核对月日与动变。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E5%A2%9E%E5%88%AA%E5%8D%9C%E6%98%93", textType: "summary" }], at = { general: "通用", ganqing: "感情关系；主题取用：以世爻标记求测者，以应爻和问题所指对象作为关系候选；再列出盘面妻财、官鬼等六亲候选，按爻位、动静、旺衰、空破及世应关系逐项核对主次", shiye: "事业工作；主题取用：以世爻标记求测者，官鬼可作职位或约束候选，父母可作文书或制度候选；逐项核对实际爻位及动静、旺衰、空破，再联系世应确定主线", caifu: "财运交易；主题取用：以妻财作财物或收益候选，兄弟作分夺或支出候选，父母作契约或凭据候选；按实际爻位、动静、旺衰、空破与世应关系比较主次", guaishen: "鬼神怪异；主题取用：以世爻和问题中的现实主体为主轴，鬼神、冲犯及异常感受列为盘面候选；逐项核对对应爻位、动静、旺衰、空破，并把环境、身心与现实线索作为并行条件" }, Gi = {
  schools: ot,
  classics: st,
  templates: at
}, rt = {
  甲: ["丑", "未"],
  戊: ["丑", "未"],
  庚: ["丑", "未"],
  乙: ["子", "申"],
  己: ["子", "申"],
  丙: ["亥", "酉"],
  丁: ["亥", "酉"],
  壬: ["卯", "巳"],
  癸: ["卯", "巳"],
  辛: ["午", "寅"]
}, ct = {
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
}, lt = {
  甲: "卯",
  乙: "寅",
  丙: "午",
  戊: "午",
  丁: "巳",
  己: "巳",
  庚: "酉",
  辛: "申",
  壬: "子",
  癸: "亥"
}, ut = {
  甲: "巳",
  乙: "午",
  丙: "申",
  戊: "申",
  丁: "酉",
  己: "酉",
  庚: "亥",
  辛: "子",
  壬: "寅",
  癸: "卯"
}, ht = {
  申: { yima: "寅", taohua: "酉", huagai: "辰", jiangxing: "子", jiesha: "巳", zaisha: "午", mouxing: "戌" },
  子: { yima: "寅", taohua: "酉", huagai: "辰", jiangxing: "子", jiesha: "巳", zaisha: "午", mouxing: "戌" },
  辰: { yima: "寅", taohua: "酉", huagai: "辰", jiangxing: "子", jiesha: "巳", zaisha: "午", mouxing: "戌" },
  寅: { yima: "申", taohua: "卯", huagai: "戌", jiangxing: "午", jiesha: "亥", zaisha: "子", mouxing: "辰" },
  午: { yima: "申", taohua: "卯", huagai: "戌", jiangxing: "午", jiesha: "亥", zaisha: "子", mouxing: "辰" },
  戌: { yima: "申", taohua: "卯", huagai: "戌", jiangxing: "午", jiesha: "亥", zaisha: "子", mouxing: "辰" },
  巳: { yima: "亥", taohua: "午", huagai: "丑", jiangxing: "酉", jiesha: "寅", zaisha: "卯", mouxing: "未" },
  酉: { yima: "亥", taohua: "午", huagai: "丑", jiangxing: "酉", jiesha: "寅", zaisha: "卯", mouxing: "未" },
  丑: { yima: "亥", taohua: "午", huagai: "丑", jiangxing: "酉", jiesha: "寅", zaisha: "卯", mouxing: "未" },
  亥: { yima: "巳", taohua: "子", huagai: "未", jiangxing: "卯", jiesha: "申", zaisha: "酉", mouxing: "丑" },
  卯: { yima: "巳", taohua: "子", huagai: "未", jiangxing: "卯", jiesha: "申", zaisha: "酉", mouxing: "丑" },
  未: { yima: "巳", taohua: "子", huagai: "未", jiangxing: "卯", jiesha: "申", zaisha: "酉", mouxing: "丑" }
}, gt = {
  寅: "戌",
  卯: "戌",
  辰: "戌",
  巳: "丑",
  午: "丑",
  未: "丑",
  申: "辰",
  酉: "辰",
  戌: "辰",
  亥: "未",
  子: "未",
  丑: "未"
};
function pt(i) {
  var M, L, T, P;
  const n = i.guaShen, t = n && i.voidBranches.includes(n.branch) ? "（逢旬空）" : "", e = n ? typeof n.position == "number" ? `月卦身：${n.branch}（${n.sixRelative}），落第${n.position}爻${t}。` : `月卦身：${n.branch}（${n.sixRelative}），伏藏未上主卦${t}（《卜筮正宗》以卦身不现主事体未显或尚缺依托）。` : "月卦身：伏藏未上主卦（《卜筮正宗》以卦身不现主事体未显或尚缺依托）。", o = i.yaosDetail.find((D) => D.isWorld), s = i.yaosDetail.find((D) => D.isResponse);
  let a = "";
  if (o && s) {
    const D = o.wuxing === s.wuxing ? "世应比和" : Y(o.wuxing, s.wuxing) ? "世生应（我生彼，主我方主动付出或迁就）" : Y(s.wuxing, o.wuxing) ? "应生世（彼生我，主他方助益或事就我）" : G(o.wuxing, s.wuxing) ? "世克应（我克彼，主我方掌控或主动求取）" : "应克世（彼克我，主外境施压或对方占优）", R = [];
    wi(o.najiaDizhi, s.najiaDizhi) && R.push("世应六合"), Pi(o.najiaDizhi, s.najiaDizhi) && R.push("世应六冲"), pn(o.najiaDizhi, s.najiaDizhi) && R.push("世应相刑"), a = `世应枢机：世居第${o.position}爻${o.sixRelative}${o.najiaDizhi}${o.wuxing}（${o.sixGod}），应居第${s.position}爻${s.sixRelative}${s.najiaDizhi}${s.wuxing}（${s.sixGod}）；${D}${R.length ? `，${R.join("、")}` : ""}。`;
  }
  const u = (M = i.ganzhi.day[0]) != null ? M : "", p = (L = i.ganzhi.day[1]) != null ? L : "", g = (T = i.ganzhi.month[1]) != null ? T : "", h = In(g), c = h >= 0 ? Ci[(h + 11) % 12] : "", $ = (P = gt[g]) != null ? P : "", d = ht[p], b = (D) => {
    const R = i.yaosDetail.filter((y) => D.includes(y.najiaDizhi)).map((y) => `${y.position}爻${y.sixRelative}${y.najiaDizhi}`);
    return R.length ? `［临${R.join("/")}］` : "";
  }, S = [], E = rt[u];
  E && S.push(`天乙贵人${E.join("、")}${b(E)}`);
  const j = ct[u];
  j && S.push(`禄神${j}${b([j])}`);
  const N = lt[u];
  N && S.push(`羊刃${N}${b([N])}`);
  const _ = ut[u];
  return _ && S.push(`文昌${_}${b([_])}`), d && (S.push(`驿马${d.yima}${b([d.yima])}`), S.push(`桃花${d.taohua}${b([d.taohua])}`), S.push(`华盖${d.huagai}${b([d.huagai])}`), S.push(`将星${d.jiangxing}${b([d.jiangxing])}`), S.push(`谋星${d.mouxing}${b([d.mouxing])}`), S.push(`劫煞${d.jiesha}${b([d.jiesha])}`), S.push(`灾煞${d.zaisha}${b([d.zaisha])}`)), c && S.push(`天医（月）${c}${b([c])}`), $ && S.push(`天喜（月）${$}${b([$])}`), [
    e,
    a,
    S.length ? `常用神煞：${S.join("；")}。` : ""
  ].filter(Boolean).join(`
`);
}
function Tn(i, n) {
  var y, K, q, pi, O, fi, $i, ai, di, mi, xi, ri, Z, ci, li, ti, ui;
  const t = (y = i.ganzhi.month[1]) != null ? y : "", e = (K = i.ganzhi.day[1]) != null ? K : "", o = t ? Si(t) : "", s = e ? Si(e) : "", a = i.yaosDetail.filter((l) => l.isChanging), u = i.yaosDetail.filter((l) => !l.isChanging && l.isHiddenMove), p = [...a, ...u], h = [i.specialPattern ? i.specialPattern : a.length === 1 ? `独发（第${a[0].position}爻${a[0].sixRelative}${a[0].najiaDizhi}发动）` : `多动（共${a.length}爻明动：${a.map((l) => `第${l.position}爻${l.sixRelative}${l.najiaDizhi}`).join("、")}）`];
  u.length && h.push(
    `暗动${u.map((l) => `第${l.position}爻${l.sixRelative}${l.najiaDizhi}`).join("、")}`
  ), (q = i.hexagramRelations) != null && q.transition ? h.push(i.hexagramRelations.transition) : ((pi = i.hexagramRelations) != null && pi.original && h.push(`主卦${i.hexagramRelations.original}`), (O = i.hexagramRelations) != null && O.changed && h.push(`变卦${i.hexagramRelations.changed}`)), ($i = (fi = i.fanfuRelations) == null ? void 0 : fi.labels) != null && $i.length && h.push(i.fanfuRelations.labels.join("、")), i.sanheWithDay && h.push(`日合${i.sanheWithDay.group}`), i.sanheWithMonth && h.push(`月合${i.sanheWithMonth.group}`);
  const c = i.yaosDetail.find((l) => l.isWorld), $ = i.yaosDetail.find((l) => l.isResponse);
  let d = "";
  if (c && $) {
    const l = c.wuxing === $.wuxing ? "世应比和" : Y(c.wuxing, $.wuxing) ? "世生应" : Y($.wuxing, c.wuxing) ? "应生世" : G(c.wuxing, $.wuxing) ? "世克应" : "应克世", w = [
      wi(c.najiaDizhi, $.najiaDizhi) ? "六合" : "",
      Pi(c.najiaDizhi, $.najiaDizhi) ? "六冲" : "",
      pn(c.najiaDizhi, $.najiaDizhi) ? "相刑" : ""
    ].filter(Boolean);
    d = `世爻（第${c.position}爻${c.sixRelative}${c.najiaDizhi}${c.wuxing}）与应爻（第${$.position}爻${$.sixRelative}${$.najiaDizhi}${$.wuxing}）呈${l}${w.length ? `兼${w.join("、")}` : ""}`;
  }
  const b = `- 主线格局与世应：${h.join("；")}${d ? `；${d}` : ""}。`, S = n.selectionFact.selectedCandidateKey ? n.candidates.find((l) => l.key === n.selectionFact.selectedCandidateKey) : void 0, E = S ? S.references.filter((l) => l.source === "本卦").map((l) => i.yaosDetail.find((w) => w.position === l.position)).filter((l) => !!l) : c ? [c] : [], j = S ? S.references.filter((l) => l.source === "伏神").map(
    (l) => {
      var w;
      return ((w = i.hiddenSpirits) != null ? w : []).find(
        (m) => m.position === l.position && m.sixRelative === l.sixRelative
      );
    }
  ).filter((l) => !!l) : [], N = S ? `用神${S.label}` : c ? `世爻第${c.position}爻${c.sixRelative}${c.najiaDizhi}` : "主轴爻", _ = (ri = (xi = (mi = (ai = E[0]) == null ? void 0 : ai.wuxing) != null ? mi : (di = j[0]) == null ? void 0 : di.wuxing) != null ? xi : c == null ? void 0 : c.wuxing) != null ? ri : "", M = [], L = [], T = [];
  for (const l of E) {
    const w = `第${l.position}爻${l.sixRelative}${l.najiaDizhi}${l.wuxing}`, m = [], r = [];
    if (l.seasonState === "旺" || l.seasonState === "相" ? m.push(`月令${l.seasonState}`) : l.seasonState && r.push(`月令${l.seasonState}`), l.najiaDizhi === t ? m.push("值月建") : o && Y(o, l.wuxing) ? m.push(`月建${t}生扶`) : o && G(o, l.wuxing) && r.push(`月建${t}克制`), l.najiaDizhi === e ? m.push("值日辰") : s && Y(s, l.wuxing) ? m.push(`日辰${e}生扶`) : s && G(s, l.wuxing) && r.push(`日辰${e}克制`), wi(l.najiaDizhi, t) && m.push("合月建"), wi(l.najiaDizhi, e) && m.push("合日辰"), l.isChanging) {
      const x = (Z = l.changeRelations) != null ? Z : [];
      l.changeDirection === "化进神" && m.push("发动化进神"), x.includes("回头生") && m.push("化回头生"), (l.changedLifeStage === "长生" || l.changedLifeStage === "帝旺") && m.push(`化${l.changedLifeStage}`), x.includes("回头克") && r.push("化回头克"), x.includes("回头冲") && r.push("化回头冲"), l.changeDirection === "化退神" && r.push("化退神"), l.isHuaMu && r.push("动而化墓"), l.changedLifeStage === "绝" && r.push("动而化绝"), (x.includes("化空") || (ci = l.changedYao) != null && ci.isVoid) && r.push("化空");
    }
    if (l.isMonthBreak) {
      r.push("月破");
      const x = $e({ yao: l, dayBranch: e, activeYaos: p });
      T.push(`${w}月破：${x.condition}`);
    }
    if (l.isDayBreak && r.push("日破"), l.isRiMu && r.push("入日墓"), l.isDongMu && r.push("入动墓"), l.isVoid) {
      const x = sn({ yao: l, monthBranch: t, dayBranch: e, activeYaos: p });
      r.push(`旬空（${x.status}）`), T.push(`${w}${x.status}（${x.reasons.join("、")}）：${x.condition}`);
    }
    m.length && M.push(`${w}得${m.join("、")}`), r.length && L.push(`${w}见${r.join("、")}`);
  }
  for (const l of j) {
    const w = `伏神第${l.position}爻${l.sixRelative}${l.najiaDizhi}${l.wuxing}`, m = `飞神${l.underYao.sixRelative}${l.underYao.najiaDizhi}${l.underYao.wuxing}`;
    Y(l.underYao.wuxing, l.wuxing) ? M.push(`${w}得${m}飞神生伏`) : G(l.underYao.wuxing, l.wuxing) ? L.push(`${w}受${m}飞神克伏`) : Y(l.wuxing, l.underYao.wuxing) ? L.push(`${w}生${m}泄气`) : G(l.wuxing, l.underYao.wuxing) && M.push(`${w}克${m}（伏克飞为出暴）`), o && (Y(o, l.wuxing) || o === l.wuxing) && M.push(`${w}得月建${t}生扶`), s && (Y(s, l.wuxing) || s === l.wuxing) && M.push(`${w}得日辰${e}生扶`);
    const r = i.yaosDetail.find((A) => A.position === l.position), x = [];
    r != null && r.isVoid && x.push("飞神旬空"), r != null && r.isMonthBreak && x.push("飞神月破"), (r != null && r.isDayBreak || r != null && r.isDayClash) && x.push("飞神受日冲"), l.isVoid && (L.push(`${w}逢旬空`), x.push("伏神待出空")), T.push(
      `${w}伏藏于${m}下${x.length ? `（现见${x.join("、")}）` : ""}：出伏须待飞神受冲克/空破或伏神得月日旺相生扶透出`
    );
  }
  if (_) {
    const l = p.filter(
      (m) => !E.some((r) => r.position === m.position) && Y(m.wuxing, _)
    ), w = p.filter(
      (m) => !E.some((r) => r.position === m.position) && G(m.wuxing, _)
    );
    for (const m of l) {
      const r = m.isChanging ? "明动" : "暗动", x = m.isMonthBreak || m.isVoid || ((li = m.changeRelations) == null ? void 0 : li.includes("回头克")) || m.changeDirection === "化退神";
      M.push(
        `原神第${m.position}爻${m.sixRelative}${m.najiaDizhi}${m.wuxing}${r}生扶${N}${x ? "（但原神自身带空破/退克，生力打折）" : ""}`
      );
    }
    for (const m of w) {
      const r = m.isChanging ? "明动" : "暗动", x = (ti = m.changeRelations) != null ? ti : [], A = [
        x.includes("回头克") ? "化回头克" : "",
        m.changeDirection === "化退神" ? "化退神" : "",
        x.includes("化空") || (ui = m.changedYao) != null && ui.isVoid ? "化空" : "",
        m.changedLifeStage === "绝" ? "化绝" : "",
        m.isMonthBreak ? "月破" : "",
        m.isVoid ? "自身旬空" : ""
      ].filter(Boolean);
      L.push(
        `忌神第${m.position}爻${m.sixRelative}${m.najiaDizhi}${m.wuxing}${r}克制${N}`
      ), A.length && T.push(
        `忌神第${m.position}爻${m.sixRelative}${m.najiaDizhi}虽动但见${A.join("、")}，克制${N}之力受限`
      );
    }
    if (w.length > 0 && l.length > 0) {
      const m = w.map((x) => `第${x.position}爻${x.sixRelative}${x.najiaDizhi}${x.wuxing}`).join("、"), r = l.map((x) => `第${x.position}爻${x.sixRelative}${x.najiaDizhi}${x.wuxing}`).join("、");
      T.push(
        `贪生忘克通关：忌神${m}发动，但原神${r}同动通关，形成“忌神生原神→原神生${N}”转化链`
      );
    }
  }
  for (const l of p)
    if (l.isVoid && !E.some((w) => w.position === l.position)) {
      const w = sn({ yao: l, monthBranch: t, dayBranch: e, activeYaos: p });
      T.push(
        `动爻第${l.position}爻${l.sixRelative}${l.najiaDizhi}逢${w.status}（${w.reasons.join("、")}）：${w.condition}`
      );
    }
  p.length === 0 && T.push("静卦无明动与暗动爻，生克制衡以月建、日辰、世应及伏神条件为主");
  const P = {
    子: "午",
    午: "子",
    丑: "未",
    未: "丑",
    寅: "申",
    申: "寅",
    卯: "酉",
    酉: "卯",
    辰: "戌",
    戌: "辰",
    巳: "亥",
    亥: "巳"
  }, D = {
    子: "丑",
    丑: "子",
    寅: "亥",
    亥: "寅",
    卯: "戌",
    戌: "卯",
    辰: "酉",
    酉: "辰",
    巳: "申",
    申: "巳",
    午: "未",
    未: "午"
  }, R = [];
  for (const l of E.slice(0, 2)) {
    const w = l.najiaDizhi, m = P[w], r = D[w];
    i.voidBranches.includes(w) ? R.push(`用神/主轴${w}逢空→待${w}（填实）或${m}（冲空）月/日`) : t && Pi(w, t) ? R.push(`用神/主轴${w}月破→待${r}（合破）或${w}（出月填实）月/日`) : wi(w, e) || wi(w, t) ? R.push(`用神/主轴${w}逢合→待${m}（合处逢冲）月/日引动`) : l.isChanging ? R.push(`用神/主轴${w}发动→重点看${w}（逢值）或${r}（逢合）月/日`) : R.push(`用神/主轴${w}静守→重点看${w}（值日/月）或${m}（逢冲动起）`);
  }
  for (const l of j.slice(0, 1)) {
    const w = i.yaosDetail.find((r) => r.position === l.position), m = w ? P[w.najiaDizhi] : "";
    R.push(
      `伏神${l.sixRelative}${l.najiaDizhi}→待${l.najiaDizhi}（值日透出）${m ? `或${m}（冲开飞神${w == null ? void 0 : w.najiaDizhi}）` : ""}月/日`
    );
  }
  if (!R.length && a.length === 1) {
    const l = a[0];
    R.push(`独发第${l.position}爻${l.najiaDizhi}→看${l.najiaDizhi}（逢值）或${D[l.najiaDizhi]}（逢合）月/日`);
  }
  return [
    b,
    `- 成事链（生扶与助力，主轴=${N}）：${M.length ? M.join("；") : "未见明显月日生扶或动变助益"}。`,
    `- 阻力链（克制与损耗，主轴=${N}）：${L.length ? L.join("；") : "未见明显忌神动克或空破退克阻力"}。`,
    `- 救应与转化条件：${T.length ? T.join("；") : "无特殊空破伏藏救应触发，按常规月日旺衰与动变直断"}。`,
    R.length ? `- 应期地支候选窗：${R.join("；")}。` : ""
  ].filter(Boolean).join(`
`);
}
async function Zi(i, n, t, e, o, s = "起卦") {
  var _, M, L, T, P, D, R;
  const a = Yn("liuyao", e), u = Xi(t), p = (_ = e == null ? void 0 : e.liuyaoTemplate) != null ? _ : u.inferredTopic === "ganqing" || u.inferredTopic === "shiye" || u.inferredTopic === "caifu" || u.inferredTopic === "guaishen" ? u.inferredTopic : "general", g = Bn(e == null ? void 0 : e.schools, Gi.schools, {
    multiNote: "多口径合参：分别依据各口径判断，再比较共同点、分歧与对应卦爻依据。"
  }), h = e != null && e.includeClassics ? Gi.classics.map((y) => `《${y.book}》·${y.chapter}：${y.summary}
适用条件：${y.application}`).join(`
`) : "", c = e != null && e.includeClassics ? (await import("./zhouyi-text-CV-h_YIv.js").then((y) => y.g)).hexagramClassics(i.originalName, i.changedName, i.changingYaos.filter((y) => y.isChanging).map((y) => y.position)) : "", $ = i.yaosDetail.filter((y) => y.isChanging).flatMap((y) => {
    var K;
    return [y.changeDirection, ...(K = y.changeRelations) != null ? K : []];
  }).filter((y) => !!y), d = n.structureFacts.map((y) => y.promptText).join(" "), b = e != null && e.includeClassics ? Hn(
    Kn({
      movingCount: i.changingYaos.filter((y) => y.isChanging).length,
      hasFuShen: n.hiddenSpiritFacts.length > 0,
      category: (M = u.liuyaoCategory) != null ? M : p === "general" ? void 0 : p,
      changeTypes: $,
      isSixClash: d.includes("六冲"),
      isSixHarmony: d.includes("六合"),
      fanFuYin: d,
      originalHexagram: i.originalName,
      changedHexagram: (L = i.changedName) != null ? L : i.originalName
    }),
    "典籍片段"
  ) : "", S = On("liuyao", { ...i, evidenceAnalysis: n }, t), E = (T = n.schoolAlgorithms) != null && T.length ? `【流派算法口径核验】
${n.schoolAlgorithms.map((y) => `${y.label}：卦身口径＝${y.guaShenRule}；日冲口径＝${y.dayClashRule}；本盘核验：${y.findings.join("；")}。`).join(`
`)}` : "";
  return { text: [
    `【传统依据】
依八宫纳甲、六亲世应、月日旺衰与动变取证；用神须结合实际所问事项。`,
    S.length ? `【局势要点】
${S.join(`
`)}` : "",
    `【时间】
${s}：${new Date(i.timestamp).toISOString()}；时区偏移：UTC${((P = i.timezoneOffsetMinutes) != null ? P : 480) >= 0 ? "+" : "-"}${String(Math.floor(Math.abs((D = i.timezoneOffsetMinutes) != null ? D : 480) / 60)).padStart(2, "0")}:${String(Math.abs((R = i.timezoneOffsetMinutes) != null ? R : 480) % 60).padStart(2, "0")}；提示词时间：${o}。`,
    `【起卦方式】
${n.generationFact.promptText}`,
    `【卦盘】
主卦：${i.originalName}；变卦：${i.changedName}；互卦：${i.interName}；卦宫：${i.palace.name}（${i.palace.wuxing}），${i.palaceStage}。
干支：${[i.ganzhi.year, i.ganzhi.month, i.ganzhi.day, i.ganzhi.hour].join(" ")}；旬空：${i.voidBranches.join("、")}；六爻值（初至上）：${i.yaoArray.join("、")}。
${pt(i)}`,
    `【逐爻与伏神】
${n.lineFacts.map((y) => y.promptText).join(`
`)}${n.hiddenSpiritFacts.length ? `
伏神：${n.hiddenSpiritFacts.map((y) => y.promptText).join("；")}` : `
伏神：无已记录伏神。`}`,
    `【用神与作用链】
${u.liuyaoRelativeReason ? `${u.liuyaoRelativeReason}
` : ""}${n.selectionFact.promptText}
${n.candidates.map((y) => y.promptText).join(`
`)}${n.godChain.length ? `
${n.godChain.map((y) => y.promptText).join("；")}` : ""}`,
    `【卦象组合与生克制衡关系】
${Tn(i, n)}`,
    n.structureFacts.length ? `【卦内结构】
${n.structureFacts.map((y) => y.promptText).join("；")}` : "",
    n.counterEvidenceFacts.length ? `【反证条件】
${n.counterEvidenceFacts.map((y) => y.promptText).join("；")}` : "",
    n.timingFacts.length ? `【应期条件】
${n.timingFacts.map((y) => y.promptText).join("；")}` : "",
    `【问题范围】
${Gi.templates[p]}`,
    a ? `【解读选择】
${a.section}` : "",
    g,
    E,
    h ? `【经典依据】
${h}` : "",
    c ? `【周易经文】
${c}` : "",
    b,
    `【任务】
围绕问题先定世应和用神候选，逐项核对月日、动变、空破、伏神及支持和反证；区分传统取义、现实事实和成立条件。${a ? `
${a.task}` : ""}
应期只按已列触发条件讨论，不将爻位或空亡机械换算成确定日期。`,
    `【问题】
${t}`
  ].filter(Boolean).join(`

`) };
}
function zn(i) {
  var a;
  if (!i || !Number.isSafeInteger(i.timestamp) || !Number.isFinite(new Date(i.timestamp).getTime()) || !Number.isInteger(i.timezoneOffsetMinutes) || i.timezoneOffsetMinutes < -720 || i.timezoneOffsetMinutes > 840 || !i.generation)
    throw new Error("六爻结果缺少有效的起卦时间、时区或起卦记录。");
  const n = i.generation;
  let t;
  if (n.method === "manual")
    t = Ni(i.timestamp, { method: "manual", yaos: i.yaoArray });
  else if (n.method === "time")
    t = Ni(i.timestamp, { method: "time" });
  else if (n.method === "coins") {
    if (!Array.isArray(n.coinThrows)) throw new Error("六爻结果缺少三钱记录。");
    if (!["user-record", "simulated"].includes((a = n.coinSource) != null ? a : "")) throw new Error("六爻结果缺少有效的三钱来源。");
    const u = Ni(i.timestamp, { method: "coins", coinThrows: n.coinThrows });
    t = { ...u, generation: { ...u.generation, coinSource: n.coinSource } };
  } else if (n.method === "yarrow") {
    const u = n.yarrow;
    if (!u || !Array.isArray(u.lines) || u.lines.length !== 6 || !u.lines.every((h) => Array.isArray(h == null ? void 0 : h.changes) && h.changes.length === 3) || !["手工分堆", "余数等概率，类内分堆等概率"].includes(u.samplingModel))
      throw new Error("六爻结果缺少有效的蓍草分堆记录。");
    const g = { ...fn(u.lines.flatMap((h) => h.changes.map((c) => c.left))), samplingModel: u.samplingModel };
    t = { yaos: g.yaos, generation: { method: "yarrow", yarrow: g } };
  } else
    throw new Error("六爻结果的起卦方式无效。");
  if (i.ziHourMode !== void 0 && i.ziHourMode !== "23:00" && i.ziHourMode !== "00:00")
    throw new Error("六爻结果的早晚子时换日口径无效。");
  const e = Sn(new Date(i.timestamp), t, i.timezoneOffsetMinutes, i.ziHourMode), { evidenceAnalysis: o, ...s } = i;
  if (!Nn(s, e)) throw new Error("六爻卦盘与起卦记录不一致。");
  return { chart: e, cast: t };
}
async function ft(i, n) {
  var h, c, $, d, b, S, E;
  if (i.range) return (await import("./liuyao-range-BdtggidI.js")).calculateLiuyaoRange(i, n);
  const t = new Date((h = i.divinationTime) != null ? h : n), e = Ni(t.getTime(), i.liuyao), o = Sn(t, e, (c = i.liuyao) == null ? void 0 : c.timezoneOffsetMinutes, ($ = i.liuyao) == null ? void 0 : $.ziHourMode), s = Xi(i.question), a = i.question.includes("【求测背景】"), u = (b = (d = i.prompt) == null ? void 0 : d.liuyaoTemplate) != null ? b : s.inferredTopic === "ganqing" || s.inferredTopic === "shiye" || s.inferredTopic === "caifu" || s.inferredTopic === "guaishen" ? s.inferredTopic : "general", p = Dn(o, {
    topic: u,
    ...a && s.liuyaoRelative ? { usefulGodRelative: s.liuyaoRelative } : {},
    ...(E = (S = i.prompt) == null ? void 0 : S.schools) != null && E.length ? { schools: i.prompt.schools } : {}
  }), g = {
    title: "六爻起卦结果",
    tags: [`主卦：${o.originalName}`, `变卦：${o.changedName}`, `互卦：${o.interName}`],
    lines: [p.selectionFact.promptText, ...p.structureFacts.map((j) => j.promptText)]
  };
  return { data: { ...o, evidenceAnalysis: p }, summary: g, prompt: await Zi(o, p, i.question, i.prompt, n) };
}
function $t(i, n, t, e) {
  var p, g;
  const { chart: o } = zn(i && typeof i == "object" ? i : {}), s = Xi(n), a = n.includes("【求测背景】"), u = (p = t == null ? void 0 : t.liuyaoTemplate) != null ? p : s.inferredTopic === "ganqing" || s.inferredTopic === "shiye" || s.inferredTopic === "caifu" || s.inferredTopic === "guaishen" ? s.inferredTopic : "general";
  return Zi(
    o,
    Dn(o, {
      topic: u,
      ...a && s.liuyaoRelative ? { usefulGodRelative: s.liuyaoRelative } : {},
      ...(g = t == null ? void 0 : t.schools) != null && g.length ? { schools: t.schools } : {}
    }),
    n,
    t,
    e
  );
}
const Tt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  buildLiuyaoPatternRelations: Tn,
  buildPrompt: Zi,
  liuyao: ft,
  promptForLiuyao: $t,
  reconstruct: zn
}, Symbol.toStringTag, { value: "Module" }));
export {
  Dn as a,
  Zi as b,
  Ni as c,
  Sn as g,
  Tt as l,
  zn as r
};
