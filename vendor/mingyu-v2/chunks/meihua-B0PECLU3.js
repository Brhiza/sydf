import { s as Z, r as E, E as H, e as He, c as _e, i as Ke, d as We, h as oe } from "./calendar-B2sdi6Qs.js";
import { h as Ue } from "./huangji-hexagrams-DYOHfWJH.js";
import { t as U } from "./trigrams-Dv5Zua2I.js";
import { r as Be } from "./random-BgZhAgw2.js";
import { s as De } from "./json-value-BssMKh1L.js";
import { b as ae } from "./birth-time-B877_aEw.js";
import { r as Pe, f as ze } from "./prompt-selection-BmH-jNex.js";
import { f as Qe, m as Je } from "./school-algorithms-DDyF6Sar.js";
import { d as Ve, f as Xe, b as qe } from "./situation-digest-B3lJx-Uw.js";
import { i as et } from "./ziwei-DHrjizXe.js";
import { e as tt } from "./zhouyi-text-CV-h_YIv.js";
const we = {
  体用比和: {
    relationType: "体用比和",
    classicSummary: "体用比和，则百事顺遂。",
    context: "结合体卦旺衰、互卦与变卦判断本局。"
  },
  体克用: {
    relationType: "体克用",
    classicSummary: "体克用，诸事吉。",
    context: "结合体卦旺衰、互卦与变卦判断本局。"
  },
  用克体: {
    relationType: "用克体",
    classicSummary: "用克体，诸事凶。",
    context: "结合体卦旺衰、互卦与变卦判断本局。"
  },
  体生用: {
    relationType: "体生用",
    classicSummary: "体生用，有耗失之患。",
    context: "结合体卦旺衰、互卦与变卦判断本局。"
  },
  用生体: {
    relationType: "用生体",
    classicSummary: "用生体，有进益之喜。",
    context: "结合体卦旺衰、互卦与变卦判断本局。"
  }
}, Se = {
  乾: {
    trigram: "乾",
    name: "乾为天",
    nature: "刚健纯粹、至高无上、圆融权威",
    wuxing: "金",
    family: "父亲、长辈、君主、领袖",
    matters: "高层决策、国家政事、金融核心、重要考试、创始开局",
    verse: "乾为天，天风姤，天山遁，天地否，风地观，山地剥，火地晋，火天大有。乾者健也，纯阳至尊。"
  },
  坤: {
    trigram: "坤",
    name: "坤为地",
    nature: "厚德载物、柔顺包容、承载滋养",
    wuxing: "土",
    family: "母亲、妻子、老妇、众人",
    matters: "土地地产、农业仓储、服务支持、团队培育、长线蓄力",
    verse: "坤为地，地雷复，地泽临，地天泰，雷天大壮，泽天夬，水天需，水地比。坤者顺也，纯阴厚德。"
  },
  震: {
    trigram: "震",
    name: "震为雷",
    nature: "奋发震荡、雷厉风行、开拓革新",
    wuxing: "木",
    family: "长男、兄长、青年骨干、执法者",
    matters: "紧急出击、立项攻坚、车辆交通、发布会、名声大噪",
    verse: "震为雷，雷地豫，雷水解，雷风恒，地风升，水风井，泽风大过，泽雷随。震者动也，阳气初生。"
  },
  巽: {
    trigram: "巽",
    name: "巽为风",
    nature: "顺势而入、无孔不入、流通传播",
    wuxing: "木",
    family: "长女、文人、商人、中介",
    matters: "进出口贸易、信息流通、文化教育、商务谈判、自由职业",
    verse: "巽为风，风天小畜，风火家人，风雷益，天雷无妄，火雷噬嗑，山雷颐，山风蛊。巽者入也，柔顺申命。"
  },
  坎: {
    trigram: "坎",
    name: "坎为水",
    nature: "潜藏润下、曲折多艰、深谋睿智",
    wuxing: "水",
    family: "中男、智囊、隐士、探险家",
    matters: "水利航运、隐秘情报、危机公关、学术研发、资金周转",
    verse: "坎为水，水泽节，水雷屯，水火既济，泽火革，雷火丰，地火明夷，地水师。坎者陷也，险中求胜。"
  },
  离: {
    trigram: "离",
    name: "离为火",
    nature: "光明丽天、热情文明、虚荣附丽",
    wuxing: "火",
    family: "中女、文士、名人、艺人",
    matters: "文书合同、文化传媒、视觉艺术、名誉评奖、前沿科技",
    verse: "离为火，火山旅，火风鼎，火水未济，山水蒙，风水涣，天水讼，天火同人。离者丽也，附丽光明。"
  },
  艮: {
    trigram: "艮",
    name: "艮为山",
    nature: "止而不动、稳重守静、止戈为武",
    wuxing: "土",
    family: "少男、门卫、山民、守护者",
    matters: "守静安分、不动产购置、闭关研发、防守避险、终结归档",
    verse: "艮为山，山火贲，山天大畜，山泽损，火泽睽，天泽履，风泽中孚，风山渐。艮者止也，动静不失其时。"
  },
  兑: {
    trigram: "兑",
    name: "兑为泽",
    nature: "喜悦和悦、口舌言辞、破损决断",
    wuxing: "金",
    family: "少女、演说家、律师、翻译、歌者",
    matters: "演说辩论、法律诉讼、娱乐餐饮、商业谈判、公关销售",
    verse: "兑为泽，泽水困，泽地萃，泽山咸，水山蹇，地山谦，雷山小过，雷泽归妹。兑者说也，和悦以使民。"
  }
};
function nt({
  trigrams: t,
  relation: e,
  originalHexagram: r,
  changedHexagram: n
} = {}) {
  const i = [];
  if (e) {
    const a = Object.keys(we).find(
      (s) => e === s || e.includes(s)
    );
    if (a) {
      const s = we[a];
      i.push({
        book: "梅花易数",
        chapter: "体用总诀",
        title: s.relationType,
        quote: s.classicSummary,
        explanation: s.context,
        condition: s.relationType
      });
    }
  }
  if (t != null && t.length)
    for (const a of t) {
      if (!a) continue;
      const s = [a.slice(0, 1), a].find(
        (l) => Object.hasOwn(Se, l)
      );
      if (!s) continue;
      const u = Se[s];
      i.push({
        book: "梅花易数",
        chapter: "八卦万物类象",
        title: u.name,
        quote: u.verse,
        explanation: `性情：${u.nature}；五行：${u.wuxing}；人物：${u.family}；人事：${u.matters}`,
        condition: u.trigram
      });
    }
  const o = et({
    baseHexagram: r,
    targetHexagram: n
  });
  return o && i.push(o), i.push(
    ...tt({
      trigrams: t,
      originalHexagram: r,
      changedHexagram: n
    })
  ), Ve(i);
}
const rt = Ue.map((t) => ({
  number: t.id,
  name: t.name,
  symbol: t.symbol,
  description: t.description,
  yaoCi: t.yaoCi,
  yongCi: t.id === 1 ? "见群龙无首，吉" : t.id === 2 ? "利永贞" : void 0
}));
function be(t, e, r) {
  if (!Number.isInteger(r) || r < 1 || r > 6)
    throw new Error(`动爻位置必须在 1-6 之间，当前为 ${r}。`);
  return r > 3 ? {
    tiGua: e,
    yongGua: t
  } : {
    tiGua: t,
    yongGua: e
  };
}
function V(t, e) {
  if (!Number.isInteger(t) || t < 1 || t > 8)
    throw new Error(`上卦索引必须在 1-8 之间，当前为 ${t}。`);
  if (!Number.isInteger(e) || e < 1 || e > 8)
    throw new Error(`下卦索引必须在 1-8 之间，当前为 ${e}。`);
  const r = t, n = e, i = U[r], o = U[n];
  if (!i || !o)
    throw new Error(`无法根据上下卦索引 (${t}, ${e}) 找到对应八卦。`);
  const a = rt.find(
    (s) => s.symbol === `${i.symbol}${o.symbol}`
  );
  if (!a)
    throw new Error(`未能匹配到符号为 "${i.symbol}${o.symbol}" 的六十四卦。`);
  return {
    ...a,
    yaoCi: a.yaoCi ? [...a.yaoCi] : void 0
  };
}
function it(t) {
  const e = [], { movingYaoIndex: r, tiElement: n, yongElement: i, seasonState: o } = t, a = {
    1: "初爻动，先观察事情刚开始或基层条件的变化",
    2: "二爻动，先观察内部配合与近端条件的变化",
    3: "三爻动，先观察由内向外过渡时的变化",
    4: "四爻动，先观察外部环境开始介入时的变化",
    5: "五爻动，先观察核心决策与主导条件的变化",
    6: "上爻动，先观察事情末端、退出或重新定局的变化"
  };
  return e.push(a[r] || "触发层位须结合实际事件再验"), i === n ? e.push("体用比和，关系同气，可优先观察条件同步时的进展") : Z(i, n) ? e.push("用生体，外部条件对体卦有生扶，可观察助力实际出现时的进展") : E(i, n) ? e.push("用克体，外部事项对体卦形成压力，须先观察阻力是否缓解") : E(n, i) ? e.push("体克用，体卦能够制约事项，但须核验投入和消耗是否可承受") : Z(n, i) && e.push("体生用，体卦向事项泄气，可观察投入消耗与恢复条件"), o === "旺" || o === "相" ? e.push(`体卦月令${o}，可作应期偏快的盘内参考`) : (o === "休" || o === "囚" || o === "死") && e.push(`体卦月令${o}，可作应期偏缓的盘内参考`), e;
}
function ot(t) {
  const r = t.yearInChinese.replace(/^农历/, "").charAt(1);
  if (!H.includes(r))
    throw new Error(`梅花易数无法识别农历年支 "${t.yearInChinese}"。`);
  return r;
}
function j(t, e, r, n) {
  if (!Number.isInteger(t) || t < r || t > n)
    throw new Error(`${e}必须是 ${r}-${n} 之间的整数。`);
}
function at(t) {
  const e = t.hour.substring(1, 2);
  if (!H.includes(e))
    throw new Error(`梅花易数无法识别时支 "${t.hour}"。`);
  return e;
}
const st = {
  northwest: 1,
  west: 2,
  south: 3,
  east: 4,
  southeast: 5,
  north: 6,
  northeast: 7,
  southwest: 8
}, ct = {
  heaven: 1,
  lake: 2,
  fire: 3,
  thunder: 4,
  wind: 5,
  water: 6,
  mountain: 7,
  earth: 8
};
function W(t, e) {
  if (!Number.isSafeInteger(t) || (t != null ? t : 0) <= 0)
    throw new Error(`${e}必须提供安全范围内的正整数`);
  return t;
}
function ut(t, e) {
  const r = ot(e), n = e.monthNumber, i = e.dayNumber;
  j(n, "农历月份", 1, 12), j(i, "农历日期", 1, 30);
  const o = at(t), a = H.indexOf(r) + 1, s = H.indexOf(o) + 1, u = (a + n + i) % 8 || 8, l = (a + n + i + s) % 8 || 8, m = (a + n + i + s) % 6 || 6;
  return {
    upperTrigramIndex: u,
    lowerTrigramIndex: l,
    movingYaoIndex: m,
    calculation: {
      method: "年月日时起卦法",
      methodKey: "time",
      yearZhi: r,
      yearZhiIndex: a,
      month: n,
      day: i,
      timeZhi: o,
      timeZhiIndex: s,
      upperTrigramIndex: u,
      lowerTrigramIndex: l,
      movingYaoIndex: m
    }
  };
}
function mt(t, e) {
  W(t, "数字起卦");
  const r = H.indexOf(e) + 1;
  if (r <= 0)
    throw new Error("数字起卦无法识别起卦时辰");
  const n = t % 8 || 8, i = t + r;
  if (!Number.isSafeInteger(i))
    throw new Error("数字与时辰序数之和必须在安全整数范围内");
  const o = r % 8 || 8, a = i % 6 || 6;
  return {
    upperTrigramIndex: n,
    lowerTrigramIndex: o,
    movingYaoIndex: a,
    calculation: {
      method: "数字起卦法",
      methodKey: "number",
      number: t,
      timeZhi: e,
      timeZhiIndex: r,
      totalWithTime: i,
      upperTrigramIndex: n,
      lowerTrigramIndex: o,
      movingYaoIndex: a
    }
  };
}
function lt(t, e) {
  W(t, "声音数");
  const r = H.indexOf(e) + 1;
  if (r <= 0)
    throw new Error("声音起卦无法识别起卦时辰");
  const n = t % 8 || 8, i = t + r;
  if (!Number.isSafeInteger(i))
    throw new Error("声音数与时辰序数之和必须在安全整数范围内");
  const o = i % 8 || 8, a = i % 6 || 6;
  return {
    upperTrigramIndex: n,
    lowerTrigramIndex: o,
    movingYaoIndex: a,
    calculation: {
      method: "声音起卦法",
      methodKey: "sound",
      soundCount: t,
      timeZhi: e,
      timeZhiIndex: r,
      totalWithTime: i,
      upperTrigramIndex: n,
      lowerTrigramIndex: o,
      movingYaoIndex: a
    }
  };
}
function P(t, e) {
  return t.reduce((r, n) => {
    const i = r + n;
    if (!Number.isSafeInteger(i))
      throw new Error(`${e}超出安全整数范围`);
    return i;
  }, 0);
}
function gt(t) {
  var g, $, w;
  const e = t.characterText, r = e === void 0 ? void 0 : e.trim(), n = r === void 0 ? void 0 : Array.from(r);
  if (n && n.length === 0)
    throw new Error("字数起卦的文字不能为空");
  const i = W(
    (w = (g = t.characterCount) != null ? g : n == null ? void 0 : n.length) != null ? w : ($ = t.characterStrokeCounts) == null ? void 0 : $.length,
    "字数起卦的字符数"
  );
  if (i > 100)
    throw new Error("字数起卦的字符数必须不超过100");
  if (n && n.length !== i)
    throw new Error("字数起卦的 characterCount 必须与 characterText 的字符数一致");
  if (i !== 1 && (t.characterLeftStrokes !== void 0 || t.characterRightStrokes !== void 0))
    throw new Error("左右分笔数只适用于单字起卦");
  const o = t.characterTones;
  if (o !== void 0) {
    if (o.length !== i)
      throw new Error("字数起卦的声调数必须与字符数一致");
    if (i < 4 || i > 10)
      throw new Error("字数起卦仅支持4-10字输入传统平上去入声数");
    Array.from(o).forEach(
      (T, x) => j(T, `第${x + 1}字传统平上去入声数`, 1, 4)
    );
  }
  const a = t.characterStrokeCounts;
  if (a !== void 0) {
    if (a.length !== i)
      throw new Error("字数起卦的逐字笔画数必须与字符数一致");
    if (i < 2 || i > 3)
      throw new Error("字数起卦仅支持2-3字输入逐字笔画数");
    Array.from(a).forEach(
      (T, x) => W(T, `第${x + 1}字笔画数`)
    );
  }
  let s, u, l;
  if (i === 1) {
    if (o !== void 0)
      throw new Error("单字起卦应提供左右分笔数，不使用传统平上去入声数");
    if (a !== void 0)
      throw new Error("单字起卦应提供左右分笔数，不使用逐字笔画数");
    const T = W(t.characterLeftStrokes, "单字左侧笔画数"), x = W(t.characterRightStrokes, "单字右侧笔画数");
    s = T, u = x, l = "单字按左右分笔取上下卦";
  } else if (i <= 3) {
    const T = Math.floor(i / 2);
    if (o !== void 0)
      throw new Error("2-3字起卦按逐字笔画数取数，不使用传统平上去入声数");
    if (a === void 0)
      throw new Error("2-3字起卦必须提供 characterStrokeCounts 逐字笔画数");
    s = P(a.slice(0, T), "字数起卦的上卦取数"), u = P(a.slice(T), "字数起卦的下卦取数"), l = "2-3字按各字笔画数分半取上下卦";
  } else if (i <= 10) {
    if (a !== void 0)
      throw new Error("4-10字起卦按传统平上去入声数取数，不使用逐字笔画数");
    if (o === void 0)
      throw new Error("4-10字起卦必须提供 characterTones 传统平上去入声数");
    const T = Math.floor(i / 2);
    s = P(o.slice(0, T), "字数起卦的上卦取数"), u = P(o.slice(T), "字数起卦的下卦取数"), l = "4-10字按传统平、上、去、入声类分别取1、2、3、4数，再分半取上下卦（不等同于普通话一至四声）";
  } else {
    if (o !== void 0 || a !== void 0)
      throw new Error("11-100字起卦只按字数分半取数，不使用声数或逐字笔画数");
    const T = Math.floor(i / 2), x = i - T;
    s = T, u = x, l = "11-100字按字数分半取上下卦";
  }
  const m = s % 8 || 8, h = u % 8 || 8, d = P([s, u], "字数起卦的总取数") % 6 || 6;
  return {
    upperTrigramIndex: m,
    lowerTrigramIndex: h,
    movingYaoIndex: d,
    calculation: {
      method: "字数起卦法",
      methodKey: "character",
      ...r ? { characterText: r } : {},
      characterCount: i,
      ...o ? { characterTones: [...o] } : {},
      ...a ? { characterStrokeCounts: [...a] } : {},
      ...i === 1 ? {
        characterLeftStrokes: s,
        characterRightStrokes: u
      } : {},
      characterUpperNumber: s,
      characterLowerNumber: u,
      characterRule: l,
      upperTrigramIndex: m,
      lowerTrigramIndex: h,
      movingYaoIndex: d
    }
  };
}
function ht(t, e, r) {
  const n = st[t], i = ct[e];
  if (!n || !i)
    throw new Error("方位起卦必须提供有效的后天八卦方位和所见物类");
  const o = H.indexOf(r) + 1;
  if (o <= 0)
    throw new Error("方位起卦无法识别起卦时辰");
  const a = i + n + o, s = a % 6 || 6;
  return {
    upperTrigramIndex: i,
    lowerTrigramIndex: n,
    movingYaoIndex: s,
    calculation: {
      method: "方位取象起卦法",
      methodKey: "direction",
      direction: t,
      objectType: e,
      objectTrigramIndex: i,
      directionTrigramIndex: n,
      timeZhi: r,
      timeZhiIndex: o,
      totalWithTime: a,
      upperTrigramIndex: i,
      lowerTrigramIndex: n,
      movingYaoIndex: s
    }
  };
}
function pt(t) {
  var o, a, s;
  t && (j(t.upperTrigramIndex, "上卦索引", 1, 8), j(t.lowerTrigramIndex, "下卦索引", 1, 8), j(t.movingYaoIndex, "动爻索引", 1, 6));
  const e = t ? void 0 : Be(), r = (o = t == null ? void 0 : t.upperTrigramIndex) != null ? o : e.integer(8) + 1, n = (a = t == null ? void 0 : t.lowerTrigramIndex) != null ? a : e.integer(8) + 1, i = (s = t == null ? void 0 : t.movingYaoIndex) != null ? s : e.integer(6) + 1;
  return j(r, "上卦索引", 1, 8), j(n, "下卦索引", 1, 8), j(i, "动爻索引", 1, 6), { upperTrigramIndex: r, lowerTrigramIndex: n, movingYaoIndex: i, calculation: {
    method: "随机起卦法",
    methodKey: "random",
    upperTrigramIndex: r,
    lowerTrigramIndex: n,
    movingYaoIndex: i
  } };
}
const z = {
  getSeasonByJieQi(t) {
    const e = { 春: "立春 雨水 惊蛰 春分 清明 谷雨", 夏: "立夏 小满 芒种 夏至 小暑 大暑", 秋: "立秋 处暑 白露 秋分 寒露 霜降", 冬: "立冬 小雪 大雪 冬至 小寒 大寒" };
    for (const [r, n] of Object.entries(e)) if (n.split(" ").includes(t)) return r;
    return "未知";
  },
  getSeasonByMonth(t) {
    if (!Number.isInteger(t) || t < 1 || t > 12) throw new Error("农历月份无效。");
    return ["春", "夏", "秋", "冬"][Math.floor((t - 1) / 3)];
  },
  getElementRelation(t, e) {
    if (t === e) return "体用比和";
    if (Z(t, e)) return "用生体";
    if (Z(e, t)) return "体生用";
    if (E(t, e)) return "用克体";
    if (E(e, t)) return "体克用";
    throw new Error(`无法判断用卦${t}与体卦${e}的五行关系。`);
  }
}, se = /* @__PURE__ */ new Set(["木", "火", "土", "金", "水"]), dt = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"], Ze = [
  "number",
  "soundCount",
  "characterText",
  "characterCount",
  "characterTones",
  "characterStrokeCounts",
  "characterLeftStrokes",
  "characterRightStrokes",
  "direction",
  "objectType"
], yt = {
  time: [],
  number: ["number"],
  sound: ["soundCount"],
  character: Ze.filter((t) => t.startsWith("character")),
  direction: ["direction", "objectType"],
  random: []
};
function ce(t, e) {
  if (!se.has(t) || !se.has(e))
    throw new Error(`梅花易数体用五行无效：用${t || "空"}、体${e || "空"}。`);
  return t === e ? "比和" : Z(t, e) ? "用生体" : Z(e, t) ? "体生用" : E(t, e) ? "用克体" : E(e, t) ? "体克用" : "杂";
}
function ue(t, e, r) {
  if (!se.has(e) || !se.has(r))
    throw new Error(
      `梅花易数${t}五行无效：${t}${e || "空"}、原体${r || "空"}。`
    );
  if (e === r) return `${t}与原体比和`;
  if (Z(e, r)) return `${t}生原体`;
  if (Z(r, e)) return `原体生${t}`;
  if (E(e, r)) return `${t}克原体`;
  if (E(r, e)) return `原体克${t}`;
  throw new Error(
    `梅花易数无法判断${t}${e}与原体${r}的关系。`
  );
}
function xt(t, e, r) {
  const n = e === "旺" || e === "相", i = r === "旺" || r === "相", o = `体卦月令${e}、用卦月令${r}`;
  switch (t) {
    case "用克体":
      return n && !i ? `主卦用克体，${o}；体旺用衰，体卦足以抗克，克体阻力较轻` : !n && i ? `主卦用克体，${o}；用旺体衰，克体阻力较重` : n && i ? `主卦用克体，${o}；体用皆旺，克抗相持` : `主卦用克体，${o}；体用皆休囚死，克制与抗衡均偏弱`;
    case "体克用":
      return `主卦体克用，${o}；体卦${n ? "旺相，制用条件较强" : "休囚死，制用条件较弱"}`;
    case "用生体":
      return `主卦用生体，${o}；用卦${i ? "旺相，生体条件较强" : "休囚死，生体条件较弱"}`;
    case "体生用":
      return `主卦体生用，${o}；体卦${n ? "旺相，虽有泄气尚可承泄" : "休囚死，再逢泄气消耗偏重"}`;
    case "比和":
      return `体用同五行，比和相应；${o}${n ? "，气势充实" : "，气势偏弱"}`;
    default:
      return `主卦体用关系未定，${o}`;
  }
}
function Tt(t) {
  const {
    tiElement: e,
    originalYongElement: r,
    interTiElement: n,
    interYongElement: i,
    changedYongElement: o,
    changedTiElement: a = e
  } = t, s = ce(r, e), u = ue("体互", n, e), l = ue("用互", i, e), m = ce(o, a), h = s === "用生体" || s === "比和" || s === "体克用", y = s === "用克体" || s === "体生用", d = [u, l], g = d.every(
    (I) => I.includes("生原体") || I.includes("与原体比和") || I.startsWith("原体克")
  ), $ = d.some(
    (I) => I.includes("克原体") || I.startsWith("原体生")
  ), w = m === "用生体" || m === "比和" || m === "体克用", T = m === "用克体" || m === "体生用", x = `主卦用/体：${s}；互卦：${u}、${l}；变卦用/体：${m}`;
  return y && w ? {
    trend: "先难后易",
    summary: x
  } : h && T ? {
    trend: "先顺后阻",
    summary: x
  } : h && w && g ? {
    trend: "始末顺畅",
    summary: x
  } : y && T && $ ? {
    trend: "始终受制",
    summary: x
  } : $ ? {
    trend: "中途多阻",
    summary: x
  } : {
    trend: "未形成单向走势",
    summary: x
  };
}
function Ae(t, e, r) {
  var fe, $e;
  const { ganzhi: n, timestamp: i } = He(t), o = new Date(i + 8 * 36e5), a = _e.fromYmdHms(o.getUTCFullYear(), o.getUTCMonth() + 1, o.getUTCDate(), o.getUTCHours(), o.getUTCMinutes(), 0).getLunarHour().getLunarDay(), s = { yearInChinese: a.toString().split("年")[0] + "年", monthNumber: Math.abs(a.getMonth()), dayNumber: a.getDay() }, u = { jieQi: Ke(i) }, l = (fe = e == null ? void 0 : e.method) != null ? fe : "time", m = yt[l];
  if (m) {
    for (const k of Ze)
      if ((e == null ? void 0 : e[k]) !== void 0 && !m.includes(k)) throw new Error(`梅花易数${l}起卦不接受 ${k}。`);
  }
  const h = (() => {
    var k, Y;
    switch (l) {
      case "number":
        return mt((k = e == null ? void 0 : e.number) != null ? k : 0, n.hour.slice(-1));
      case "sound":
        return lt((Y = e == null ? void 0 : e.soundCount) != null ? Y : 0, n.hour.slice(-1));
      case "character":
        return gt(e != null ? e : {});
      case "direction": {
        if (!(e != null && e.direction) || !e.objectType)
          throw new Error("方位起卦必须提供 direction 和 objectType");
        return ht(
          e.direction,
          e.objectType,
          n.hour.slice(-1)
        );
      }
      case "random":
        return pt(r);
      case "time":
        return ut(n, s);
      default:
        throw new Error(`未知的梅花易数起卦方式: ${l}`);
    }
  })(), { upperTrigramIndex: y, lowerTrigramIndex: d, movingYaoIndex: g, calculation: $ } = h;
  $.timezoneOffsetMinutes = 480;
  const w = U[y], T = U[d];
  if (!w || !T)
    throw new Error(`梅花易数卦象索引越界: upper=${y}, lower=${d}`);
  const x = V(y, d), I = [...T.lines, ...w.lines], F = [...I];
  F[g - 1] = 1 - F[g - 1];
  const A = y === d && (y === 1 || y === 8) ? F : I, O = A.slice(1, 4), R = A.slice(2, 5), b = (k) => {
    for (let Y = 1; Y <= 8; Y++) {
      const K = U[Y];
      if (K && K.lines.length === k.length) {
        let Ie = !0;
        for (let re = 0; re < k.length; re++)
          if (K.lines[re] !== k[re]) {
            Ie = !1;
            break;
          }
        if (Ie) return { index: Y, trigram: K };
      }
    }
    return null;
  }, M = b(O), p = b(R);
  if (!M || !p)
    throw new Error(
      `梅花易数互卦经卦匹配失败：下互${O.join("")}、上互${R.join("")}。`
    );
  const C = V(p.index, M.index), X = F.slice(0, 3), pe = F.slice(3, 6), q = b(X), ee = b(pe);
  if (!q || !ee)
    throw new Error(
      `梅花易数变卦经卦匹配失败：下卦${X.join("")}、上卦${pe.join("")}。`
    );
  const _ = V(
    ee.index,
    q.index
  ), { tiGua: N, yongGua: G } = be(w, T, g), te = g <= 3, B = te ? p.trigram : M.trigram, D = te ? M.trigram : p.trigram, v = be(
    ee.trigram,
    q.trigram,
    g
  ), de = dt[g - 1];
  if (!de)
    throw new Error(`梅花易数动爻层位无效：${g}。`);
  const ye = ($e = x.yaoCi) == null ? void 0 : $e[g - 1];
  if (!ye)
    throw new Error(`梅花易数${x.name}缺少第${g}爻爻辞。`);
  const je = I.map((k, Y) => {
    const K = Y < 3 ? te : !te;
    return {
      position: Y + 1,
      yaoType: k === 1 ? "阳" : "阴",
      isChanging: Y === g - 1,
      tiYong: K ? "用" : "体"
    };
  }), ne = n.month.slice(-1), Oe = We(ne), le = oe(N.element, ne), xe = oe(G.element, ne), Te = z.getSeasonByJieQi(u.jieQi), Le = Te !== "未知" ? Te : z.getSeasonByMonth(s.monthNumber);
  return {
    originalName: x.name,
    changedName: _.name,
    interName: C.name,
    // 核心体用关系
    tiGua: { name: N.name, element: N.element, nature: N.nature },
    yongGua: { name: G.name, element: G.element, nature: G.nature },
    changedTiGua: {
      name: v.tiGua.name,
      element: v.tiGua.element,
      nature: v.tiGua.nature
    },
    changedYongGua: {
      name: v.yongGua.name,
      element: v.yongGua.element,
      nature: v.yongGua.nature
    },
    interTiGua: {
      name: B.name,
      element: B.element,
      nature: B.nature
    },
    interYongGua: {
      name: D.name,
      element: D.element,
      nature: D.nature
    },
    // 卦象详情
    mainHexagram: {
      name: x.name,
      symbol: x.symbol,
      upper: w.name,
      lower: T.name,
      description: x.description,
      yaoCi: x.yaoCi,
      movingYaoCi: ye,
      yongCi: x.yongCi
    },
    changedHexagram: {
      name: _.name,
      symbol: _.symbol,
      upper: ee.trigram.name,
      lower: q.trigram.name,
      description: _.description,
      yaoCi: _.yaoCi,
      yongCi: _.yongCi
    },
    interHexagram: {
      name: C.name,
      symbol: C.symbol,
      upper: p.trigram.name,
      lower: M.trigram.name,
      description: C.description,
      yaoCi: C.yaoCi,
      yongCi: C.yongCi
    },
    // 动爻信息
    movingYao: {
      position: g,
      description: `第${g}爻动`,
      yaoName: de
    },
    analysis: {
      season: Le,
      monthBranch: ne,
      monthElement: Oe,
      tiYongRelation: z.getElementRelation(G.element, N.element),
      tiSeasonState: le,
      yongSeasonState: xe,
      // 体互最紧、用互次之，二者分别与原体核验，不把上下互的位置写反。
      inter1Relation: ue("体互", B.element, N.element),
      inter2Relation: ue("用互", D.element, N.element),
      changedRelation: z.getElementRelation(
        v.yongGua.element,
        v.tiGua.element
      ),
      changedTiYongRelation: z.getElementRelation(
        v.yongGua.element,
        v.tiGua.element
      ),
      tiYongRaw: ce(G.element, N.element),
      tiYongSeasonEvaluation: xt(
        ce(G.element, N.element),
        le,
        xe
      ),
      timelineTrend: Tt({
        tiElement: N.element,
        originalYongElement: G.element,
        interTiElement: B.element,
        interYongElement: D.element,
        changedYongElement: v.yongGua.element,
        changedTiElement: v.tiGua.element
      }),
      yingQi: it({
        movingYaoIndex: g,
        tiElement: N.element,
        yongElement: G.element,
        seasonState: le
      })
    },
    ganzhi: n,
    timestamp: i,
    yaosDetail: je,
    calculation: $
  };
}
const ft = [
  ["northwest", "西北（乾）"],
  ["west", "正西（兑）"],
  ["south", "正南（离）"],
  ["east", "正东（震）"],
  ["southeast", "东南（巽）"],
  ["north", "正北（坎）"],
  ["northeast", "东北（艮）"],
  ["southwest", "西南（坤）"]
].map(([t, e]) => ({ value: t, label: e })), $t = [
  ["heaven", "天（乾）"],
  ["lake", "泽（兑）"],
  ["fire", "火（离）"],
  ["thunder", "雷（震）"],
  ["wind", "风（巽）"],
  ["water", "水（坎）"],
  ["mountain", "山（艮）"],
  ["earth", "地（坤）"]
].map(([t, e]) => ({ value: t, label: e })), Ce = "卦辞与爻辞是《周易》传统取象原文，只用于当前主互变结构和动爻层位的辅助解释，不证明现实吉凶、婚育、疾病、伤亡、诉讼、财物得失、人物意图或固定时间结果", It = "取数算式只证明当前上下卦与动爻索引如何由输入或随机取数得到，不证明卦象预测有效性、现实吉凶或固定应期", wt = "阶段体用事实只描述主卦、互卦或变卦中的体用五行关系与月令旺衰；阶段标签、支持或限制不得直接解释为现实起因、过程、结果、吉凶或成功率", St = "主互变卦象事实只记录当前上下经卦、卦名与卦符；不得由卦名或阶段位置直接推断现实事件、人物、吉凶、成败或应期", bt = "逐爻事实只记录主卦自下而上的阴阳、体用归属与动爻位置；不得按爻位、阴阳数量或体用数量换算吉凶、概率、人物身份或固定日期", Ct = "六爻覆盖状态只说明当前主卦是否完整保存初爻至上爻且仅有一个动爻；缺少、重复、越界或动爻异常时不得补造阴阳、体用归属、互卦或变卦", Ft = "阶段覆盖状态只说明主卦、互卦、变卦体用事实是否齐全；阶段缺失或卦象资料不完整时不得反推互卦过程、变卦结果、卦名或上下经卦", vt = "阶段推进事实只比较相邻已记录阶段的体用关系变化；不得把卦内先后直接写成现实事件必然按同样顺序发生，跨阶段缺口时更不得补造中间过程", kt = "反证事实只表示某一阶段存在泄耗、受克、休囚死或待现实复核等限制；不得把单项反证直接写成现实失败、灾祸、伤病、损失或必然结果", Et = "反证汇总只说明当前阶段核验是否发现明确限制；未见明确反证不代表现实风险为零，也不得按反证数量换算吉凶总分或成功率", ge = "应期事实只提供动爻层位、体用生克、月令旺衰与现实条件的相对触发；不得把爻位、卦数、阶段数量或旺衰换算唯一日期，也不证明事件必然发生", Nt = "应期汇总只说明当前保存了哪些相对触发与期限边界；不得按条件数量、动爻、卦数或旺衰生成固定天数、绝对日期或事件概率", L = "计算步骤只证明起卦取数、主互变卦象、六爻动爻、阶段体用、推进、反证与应期事实如何形成当前证据；不证明现实吉凶、预测有效性、事件概率或固定应期", Yt = "梅花证据汇总只统计起卦、主互变卦象、六爻动爻、阶段体用、推进、传统文本、反证与应期事实的覆盖情况；不得按数量生成吉凶总分、成功率、人物意图或唯一日期";
function me(t) {
  return Array.from(new Set(t.filter(Boolean)));
}
function Zt(t) {
  const e = t.replace(/无咎|无悔|悔亡|无不利/g, ""), r = me([
    /吉|亨|利|无咎|悔亡|无悔|无不利/.test(t) ? "传统有利或通达标签" : "",
    /凶|厉|吝|悔|咎|灾|不利|无攸利/.test(e) ? "传统风险或受限标签" : "",
    /贞|永贞/.test(t) ? "守正与持续条件标签" : "",
    /往|征|涉|行|进|退|出|入/.test(t) ? "行动与进退标签" : ""
  ]);
  return r.length ? r : ["未见明确吉凶或进退标签"];
}
function At(t) {
  const e = me([
    /女|妇|婚|归妹|孕|夫|妻/.test(t) ? "关系与婚育类象" : "",
    /死|疾|病|灾|伤|血|丧|亡/.test(t) ? "健康伤亡与损失类象" : "",
    /讼|狱|刑|伐|师|寇|攻/.test(t) ? "争议、刑罚与攻守类象" : "",
    /财|资|获|得|食|畜|货/.test(t) ? "资源与得失类象" : "",
    /年|月|日|岁|旬|三年|八月/.test(t) ? "传统时间措辞" : "",
    /王|君子|大人|小人|侯/.test(t) ? "身份与角色类象" : ""
  ]);
  return e.length ? e : ["通用处境类象"];
}
function Fe(t, e) {
  var a;
  const r = Zt(t), n = At(t), i = e.kind === "卦辞" ? `${e.stage}${e.hexagram}卦辞` : e.kind === "用辞" ? `${e.stage}${e.hexagram}特殊用辞` : `${e.stage}${e.hexagram}第${(a = e.yaoPosition) != null ? a : "?"}爻爻辞`;
  return {
    promptText: e.kind === "用辞" ? `${i}：仅六爻皆变时使用；当前不满足六爻皆变，不作为本次判断依据` : e.kind === "卦辞" ? `${i}：${t}` : `${i}${e.isMoving ? "（本局动爻）" : "（变卦对应爻位）"}：${t}`,
    traditionalSignals: r,
    topicTags: n
  };
}
function Rt(t) {
  return [
    ["主卦", t.mainHexagram],
    ["互卦", t.interHexagram],
    ["变卦", t.changedHexagram]
  ].flatMap(([r, n]) => {
    var s;
    if (!n) return [];
    const i = Fe(n.description, {
      stage: r,
      hexagram: n.name,
      kind: "卦辞"
    }), o = {
      key: `${r}:${n.name}:卦辞`,
      status: "已映射",
      stage: r,
      hexagram: n.name,
      kind: "卦辞",
      applicability: "当前卦辞辅助",
      originalText: n.description,
      promptText: i.promptText,
      traditionalSignals: i.traditionalSignals,
      topicTags: i.topicTags,
      sources: ["《周易》卦辞", "当前六十四卦原文资料"],
      limitation: Ce
    }, a = ((s = n.yaoCi) != null ? s : []).map((u, l) => {
      const m = l + 1, h = r === "主卦" && m === t.movingYao.position, y = r === "变卦" && m === t.movingYao.position;
      if (!h && !y) return null;
      const d = Fe(u, {
        stage: r,
        hexagram: n.name,
        kind: "爻辞",
        yaoPosition: m,
        isMoving: h
      });
      return {
        key: `${r}:${n.name}:爻辞:${m}`,
        status: "已映射",
        stage: r,
        hexagram: n.name,
        kind: "爻辞",
        yaoPosition: m,
        applicability: h ? "当前动爻辅助" : "未发动背景",
        originalText: u,
        promptText: d.promptText,
        traditionalSignals: d.traditionalSignals,
        topicTags: d.topicTags,
        sources: ["《周易》爻辞", "当前六十四卦逐爻原文资料"],
        limitation: Ce
      };
    }).filter((u) => u !== null);
    return [o, ...a];
  });
}
const ve = new Map(
  Object.values(U).filter(Boolean).map((t) => [t.name, t])
);
function Mt(t, e) {
  return t === e ? "比和" : Z(t, e) ? "用生体" : Z(e, t) ? "体生用" : E(t, e) ? "用克体" : E(e, t) ? "体克用" : "关系未定";
}
function Gt(t) {
  switch (t) {
    case "用生体":
      return { support: ["外部条件生扶体卦"], constraints: [] };
    case "比和":
      return { support: ["体用同五行，关系同气"], constraints: [] };
    case "体克用":
      return { support: ["体卦对用卦具有制约能力"], constraints: ["主动推进可能伴随消耗"] };
    case "体生用":
      return { support: ["体卦向事项一方投入"], constraints: ["体卦存在泄耗"] };
    case "用克体":
      return { support: [], constraints: ["外部事项对体卦形成压力"] };
    default:
      return { support: [], constraints: ["现有资料不足以确定五行关系"] };
  }
}
function ke(t, e) {
  return e === "旺" || e === "相" ? { support: [`${t}卦得月令${e}`], constraints: [] } : e === "休" || e === "囚" || e === "死" ? { support: [], constraints: [`${t}卦月令${e}`] } : { support: [], constraints: [] };
}
function he(t) {
  const e = Mt(t.yong.element, t.ti.element), r = Gt(e), n = oe(t.ti.element, t.monthBranch), i = oe(t.yong.element, t.monthBranch), o = ke("体", n), a = ke("用", i), s = {
    key: `meihua:stage:${t.stage}`,
    status: t.hexagramFactKey ? "已计算" : "卦象资料缺失",
    stage: t.stage,
    label: t.label,
    hexagram: t.hexagram,
    hexagramFactKey: t.hexagramFactKey,
    ti: { ...t.ti, seasonState: n },
    yong: { ...t.yong, seasonState: i },
    relation: e,
    support: [...r.support, ...o.support, ...a.support],
    constraints: [...r.constraints, ...o.constraints, ...a.constraints],
    basis: t.basis,
    promptText: "",
    sources: [
      "动爻所在经卦定体用规则",
      "主卦、互卦、变卦上下经卦五行",
      `月建${t.monthBranch}与五行旺相休囚死关系`
    ],
    limitation: wt
  };
  return s.promptText = `${jt(s)}（体${n}、用${i}${t.stage === "process" ? `；${s.basis.replace(/。$/u, "")}` : ""}）${s.status === "卦象资料缺失" ? "；卦象结构资料未记录" : ""}`, s;
}
function jt(t) {
  return `${t.label}${t.hexagram}：体卦${t.ti.name}${t.ti.element}，用卦${t.yong.name}${t.yong.element}，关系${t.relation}`;
}
function c(t) {
  return typeof t == "number" && Number.isFinite(t);
}
function S(t) {
  return typeof t == "string" && t.trim().length > 0;
}
function f(t, e, r, n, i) {
  if (!Number.isSafeInteger(r) || !Number.isSafeInteger(i))
    return `${t}取数资料不完整`;
  const o = r % n, a = o === 0 ? `（余0按${n}计索引）` : "";
  return `${t}=(${e})除以${n}，余数为${o}${a}，索引为${i}`;
}
function J(...t) {
  if (!t.every(Number.isSafeInteger)) return;
  const e = t.reduce((r, n) => r + n, 0);
  return Number.isSafeInteger(e) ? e : void 0;
}
function Ee(t) {
  return Number.isSafeInteger(t) ? t : void 0;
}
function Q(t, e) {
  t.push(
    `已确定起卦结果：上卦${e.mainHexagram.upper}、下卦${e.mainHexagram.lower}、动爻第${e.movingYao.position}爻`
  );
}
function Re(t) {
  var n, i, o, a;
  const e = t.calculation;
  if (!e) return ["起卦计算过程未附，无法复核上下卦与动爻索引来源"];
  const r = [`起卦方式：${e.method}`];
  if (e.methodKey === "time")
    S(e.yearZhi) && c(e.yearZhiIndex) && c(e.month) && c(e.day) && S(e.timeZhi) && c(e.timeZhiIndex) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) ? r.push(
      `时间取数：农历年支${e.yearZhi}序${e.yearZhiIndex}、月数${e.month}、日数${e.day}、时支${e.timeZhi}序${e.timeZhiIndex}`,
      f(
        "上卦",
        `${e.yearZhiIndex}+${e.month}+${e.day}`,
        J(e.yearZhiIndex, e.month, e.day),
        8,
        e.upperTrigramIndex
      ),
      f(
        "下卦",
        `${e.yearZhiIndex}+${e.month}+${e.day}+${e.timeZhiIndex}`,
        J(
          e.yearZhiIndex,
          e.month,
          e.day,
          e.timeZhiIndex
        ),
        8,
        e.lowerTrigramIndex
      ),
      f(
        "动爻",
        `${e.yearZhiIndex}+${e.month}+${e.day}+${e.timeZhiIndex}`,
        J(
          e.yearZhiIndex,
          e.month,
          e.day,
          e.timeZhiIndex
        ),
        6,
        e.movingYaoIndex
      )
    ) : (r.push("现有资料未附完整时间取数中间参数，仅保留已确定卦象与动爻结果"), Q(r, t));
  else if (e.methodKey === "number")
    c(e.number) && r.push(`输入数字：${e.number}`), c(e.number) && S(e.timeZhi) && c(e.timeZhiIndex) && c(e.totalWithTime) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) ? r.push(
      `数字取数：输入${e.number}，时支${e.timeZhi}序${e.timeZhiIndex}，合计${e.totalWithTime}`,
      f(
        "上卦",
        String(e.number),
        e.number,
        8,
        e.upperTrigramIndex
      ),
      f(
        "下卦",
        String(e.timeZhiIndex),
        e.timeZhiIndex,
        8,
        e.lowerTrigramIndex
      ),
      f(
        "动爻",
        String(e.totalWithTime),
        e.totalWithTime,
        6,
        e.movingYaoIndex
      )
    ) : (r.push("现有资料未附完整数字取数中间参数，仅保留已确定卦象与动爻结果"), Q(r, t));
  else if (e.methodKey === "sound")
    c(e.soundCount) && S(e.timeZhi) && c(e.timeZhiIndex) && c(e.totalWithTime) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) ? r.push(
      `声音取数：所闻声音数${e.soundCount}，时支${e.timeZhi}序${e.timeZhiIndex}，合计${e.totalWithTime}`,
      f(
        "上卦",
        String(e.soundCount),
        e.soundCount,
        8,
        e.upperTrigramIndex
      ),
      f(
        "下卦",
        String(e.totalWithTime),
        e.totalWithTime,
        8,
        e.lowerTrigramIndex
      ),
      f(
        "动爻",
        String(e.totalWithTime),
        e.totalWithTime,
        6,
        e.movingYaoIndex
      )
    ) : (r.push("现有资料未附完整声音取数中间参数，仅保留已确定卦象与动爻结果"), Q(r, t));
  else if (e.methodKey === "character") {
    const s = Array.isArray(e.characterTones) ? `，传统平上去入声数${e.characterTones.join("、")}（不等同于普通话一至四声）` : Array.isArray(e.characterStrokeCounts) ? `，逐字笔画数${e.characterStrokeCounts.join("、")}` : "";
    r.push(
      `字数取数：字符数${e.characterCount}${s}；上卦取数${e.characterUpperNumber}，下卦取数${e.characterLowerNumber}`,
      f(
        "上卦",
        String(e.characterUpperNumber),
        e.characterUpperNumber,
        8,
        e.upperTrigramIndex
      ),
      f(
        "下卦",
        String(e.characterLowerNumber),
        e.characterLowerNumber,
        8,
        e.lowerTrigramIndex
      ),
      f(
        "动爻",
        `${e.characterUpperNumber}+${e.characterLowerNumber}`,
        J(e.characterUpperNumber, e.characterLowerNumber),
        6,
        e.movingYaoIndex
      )
    );
  } else e.methodKey === "direction" ? S(e.direction) && S(e.objectType) && c(e.objectTrigramIndex) && c(e.directionTrigramIndex) && S(e.timeZhi) && c(e.timeZhiIndex) && c(e.totalWithTime) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) ? r.push(
    `方位取象：所见物类${(i = (n = $t.find((u) => u.value === e.objectType)) == null ? void 0 : n.label) != null ? i : t.mainHexagram.upper}取数${e.objectTrigramIndex}，方位${(a = (o = ft.find((u) => u.value === e.direction)) == null ? void 0 : o.label) != null ? a : t.mainHexagram.lower}取数${e.directionTrigramIndex}，时支${e.timeZhi}序${e.timeZhiIndex}`,
    `上卦=${e.objectTrigramIndex}`,
    `下卦=${e.directionTrigramIndex}`,
    `动爻=(${e.objectTrigramIndex}+${e.directionTrigramIndex}+${e.timeZhiIndex})除6取余为${e.movingYaoIndex}`
  ) : (r.push("现有资料未附完整方位取象中间参数，仅保留已确定卦象与动爻结果"), Q(r, t)) : e.methodKey === "random" && (c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) ? r.push(
    `随机取数结果：上卦索引${e.upperTrigramIndex}、下卦索引${e.lowerTrigramIndex}、动爻${e.movingYaoIndex}`
  ) : (r.push("现有资料未附完整随机取数索引，仅保留已确定卦象与动爻结果"), Q(r, t)));
  return r;
}
function Ot(t) {
  var s, u;
  const e = t.calculation, r = (s = e == null ? void 0 : e.methodKey) != null ? s : "未记录", n = {};
  typeof (e == null ? void 0 : e.timezoneOffsetMinutes) == "number" && (n.timezoneOffsetMinutes = e.timezoneOffsetMinutes);
  const i = [];
  if (e && r === "time") {
    if (S(e.yearZhi) && (n.yearZhi = e.yearZhi), c(e.yearZhiIndex) && (n.yearZhiIndex = e.yearZhiIndex), c(e.month) && (n.lunarMonth = e.month), c(e.day) && (n.lunarDay = e.day), S(e.timeZhi) && (n.timeZhi = e.timeZhi), c(e.timeZhiIndex) && (n.timeZhiIndex = e.timeZhiIndex), c(e.yearZhiIndex) && c(e.month) && c(e.day) && c(e.timeZhiIndex) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex)) {
      const l = `${e.yearZhiIndex}+${e.month}+${e.day}`, m = `${l}+${e.timeZhiIndex}`;
      i.push(
        {
          key: "meihua:calculation:upper",
          target: "上卦",
          expression: l,
          modulus: 8,
          remainder: (e.yearZhiIndex + e.month + e.day) % 8,
          result: e.upperTrigramIndex,
          promptText: f(
            "上卦",
            l,
            e.yearZhiIndex + e.month + e.day,
            8,
            e.upperTrigramIndex
          )
        },
        {
          key: "meihua:calculation:lower",
          target: "下卦",
          expression: m,
          modulus: 8,
          remainder: (e.yearZhiIndex + e.month + e.day + e.timeZhiIndex) % 8,
          result: e.lowerTrigramIndex,
          promptText: f(
            "下卦",
            m,
            e.yearZhiIndex + e.month + e.day + e.timeZhiIndex,
            8,
            e.lowerTrigramIndex
          )
        },
        {
          key: "meihua:calculation:moving",
          target: "动爻",
          expression: m,
          modulus: 6,
          remainder: (e.yearZhiIndex + e.month + e.day + e.timeZhiIndex) % 6,
          result: e.movingYaoIndex,
          promptText: f(
            "动爻",
            m,
            e.yearZhiIndex + e.month + e.day + e.timeZhiIndex,
            6,
            e.movingYaoIndex
          )
        }
      );
    }
  } else if (e && r === "number")
    c(e.number) && (n.number = e.number), S(e.timeZhi) && (n.timeZhi = e.timeZhi), c(e.timeZhiIndex) && (n.timeZhiIndex = e.timeZhiIndex), c(e.totalWithTime) && (n.totalWithTime = e.totalWithTime), c(e.number) && c(e.timeZhiIndex) && c(e.totalWithTime) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) && i.push(
      {
        key: "meihua:calculation:upper",
        target: "上卦",
        expression: String(e.number),
        modulus: 8,
        remainder: e.number % 8,
        result: e.upperTrigramIndex,
        promptText: f(
          "上卦",
          String(e.number),
          e.number,
          8,
          e.upperTrigramIndex
        )
      },
      {
        key: "meihua:calculation:lower",
        target: "下卦",
        expression: String(e.timeZhiIndex),
        modulus: 8,
        remainder: e.timeZhiIndex % 8,
        result: e.lowerTrigramIndex,
        promptText: f(
          "下卦",
          String(e.timeZhiIndex),
          e.timeZhiIndex,
          8,
          e.lowerTrigramIndex
        )
      },
      {
        key: "meihua:calculation:moving",
        target: "动爻",
        expression: String(e.totalWithTime),
        modulus: 6,
        remainder: e.totalWithTime % 6,
        result: e.movingYaoIndex,
        promptText: f(
          "动爻",
          String(e.totalWithTime),
          e.totalWithTime,
          6,
          e.movingYaoIndex
        )
      }
    );
  else if (e && r === "sound")
    c(e.soundCount) && (n.soundCount = e.soundCount), S(e.timeZhi) && (n.timeZhi = e.timeZhi), c(e.timeZhiIndex) && (n.timeZhiIndex = e.timeZhiIndex), c(e.totalWithTime) && (n.totalWithTime = e.totalWithTime), c(e.soundCount) && c(e.totalWithTime) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) && i.push(
      {
        key: "meihua:calculation:upper",
        target: "上卦",
        expression: String(e.soundCount),
        modulus: 8,
        remainder: e.soundCount % 8,
        result: e.upperTrigramIndex,
        promptText: f(
          "上卦",
          String(e.soundCount),
          e.soundCount,
          8,
          e.upperTrigramIndex
        )
      },
      {
        key: "meihua:calculation:lower",
        target: "下卦",
        expression: String(e.totalWithTime),
        modulus: 8,
        remainder: e.totalWithTime % 8,
        result: e.lowerTrigramIndex,
        promptText: f(
          "下卦",
          String(e.totalWithTime),
          e.totalWithTime,
          8,
          e.lowerTrigramIndex
        )
      },
      {
        key: "meihua:calculation:moving",
        target: "动爻",
        expression: String(e.totalWithTime),
        modulus: 6,
        remainder: e.totalWithTime % 6,
        result: e.movingYaoIndex,
        promptText: f(
          "动爻",
          String(e.totalWithTime),
          e.totalWithTime,
          6,
          e.movingYaoIndex
        )
      }
    );
  else if (e && r === "character") {
    S(e.characterText) && (n.characterText = e.characterText), c(e.characterCount) && (n.characterCount = e.characterCount), S(e.characterRule) && (n.characterRule = e.characterRule), c(e.characterUpperNumber) && (n.characterUpperNumber = e.characterUpperNumber), c(e.characterLowerNumber) && (n.characterLowerNumber = e.characterLowerNumber), Array.isArray(e.characterTones) && (n.characterTones = e.characterTones.join(",")), Array.isArray(e.characterStrokeCounts) && (n.characterStrokeCounts = e.characterStrokeCounts.join(","));
    {
      const l = Ee(e.characterUpperNumber), m = Ee(e.characterLowerNumber), h = J(l, m);
      l !== void 0 && m !== void 0 && h !== void 0 && i.push(
        {
          key: "meihua:calculation:upper",
          target: "上卦",
          expression: String(l),
          modulus: 8,
          remainder: l % 8,
          result: e.upperTrigramIndex,
          promptText: f(
            "上卦",
            String(l),
            l,
            8,
            e.upperTrigramIndex
          )
        },
        {
          key: "meihua:calculation:lower",
          target: "下卦",
          expression: String(m),
          modulus: 8,
          remainder: m % 8,
          result: e.lowerTrigramIndex,
          promptText: f(
            "下卦",
            String(m),
            m,
            8,
            e.lowerTrigramIndex
          )
        },
        {
          key: "meihua:calculation:moving",
          target: "动爻",
          expression: `${l}+${m}`,
          modulus: 6,
          remainder: h % 6,
          result: e.movingYaoIndex,
          promptText: f(
            "动爻",
            `${l}+${m}`,
            h,
            6,
            e.movingYaoIndex
          )
        }
      );
    }
  } else e && r === "direction" ? (S(e.direction) && (n.direction = e.direction), S(e.objectType) && (n.objectType = e.objectType), c(e.objectTrigramIndex) && (n.objectTrigramIndex = e.objectTrigramIndex), c(e.directionTrigramIndex) && (n.directionTrigramIndex = e.directionTrigramIndex), S(e.timeZhi) && (n.timeZhi = e.timeZhi), c(e.timeZhiIndex) && (n.timeZhiIndex = e.timeZhiIndex), c(e.totalWithTime) && (n.totalWithTime = e.totalWithTime), c(e.objectTrigramIndex) && c(e.directionTrigramIndex) && c(e.timeZhiIndex) && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) && i.push(
    {
      key: "meihua:calculation:upper",
      target: "上卦",
      expression: String(e.objectTrigramIndex),
      result: e.upperTrigramIndex,
      promptText: `所见物类取上卦数${e.objectTrigramIndex}`
    },
    {
      key: "meihua:calculation:lower",
      target: "下卦",
      expression: String(e.directionTrigramIndex),
      result: e.lowerTrigramIndex,
      promptText: `方位取下卦数${e.directionTrigramIndex}`
    },
    {
      key: "meihua:calculation:moving",
      target: "动爻",
      expression: `${e.objectTrigramIndex}+${e.directionTrigramIndex}+${e.timeZhiIndex}`,
      modulus: 6,
      remainder: (e.objectTrigramIndex + e.directionTrigramIndex + e.timeZhiIndex) % 6,
      result: e.movingYaoIndex,
      promptText: f(
        "动爻",
        `${e.objectTrigramIndex}+${e.directionTrigramIndex}+${e.timeZhiIndex}`,
        e.objectTrigramIndex + e.directionTrigramIndex + e.timeZhiIndex,
        6,
        e.movingYaoIndex
      )
    }
  )) : e && r === "random" && c(e.upperTrigramIndex) && c(e.lowerTrigramIndex) && c(e.movingYaoIndex) && i.push(
    {
      key: "meihua:calculation:upper",
      target: "上卦",
      expression: "随机整数1-8",
      result: e.upperTrigramIndex,
      promptText: `随机取上卦索引${e.upperTrigramIndex}`
    },
    {
      key: "meihua:calculation:lower",
      target: "下卦",
      expression: "随机整数1-8",
      result: e.lowerTrigramIndex,
      promptText: `随机取下卦索引${e.lowerTrigramIndex}`
    },
    {
      key: "meihua:calculation:moving",
      target: "动爻",
      expression: "随机整数1-6",
      result: e.movingYaoIndex,
      promptText: `随机取动爻索引${e.movingYaoIndex}`
    }
  );
  if (i.length !== 3) throw new Error("梅花起卦计算步骤不完整。");
  const o = "完整", a = Re(t);
  return {
    key: `calculation:meihua:${r}`,
    status: o,
    methodKey: r,
    methodLabel: (u = e == null ? void 0 : e.method) != null ? u : "未记录起卦方式",
    inputs: n,
    steps: i,
    resolvedResult: {
      upperTrigram: t.mainHexagram.upper,
      lowerTrigram: t.mainHexagram.lower,
      movingYao: t.movingYao.position
    },
    promptText: a.join("；"),
    sources: [
      r === "time" ? "《梅花易数》年月日时取数与八卦、六爻取余规则" : r === "number" ? "输入数字、时支序与八卦、六爻取余规则" : r === "sound" ? "《梅花易数》声音数、时支序与八卦、六爻取余规则" : r === "character" ? "《梅花易数》字占字数、分半、声调与八卦、六爻取余规则" : r === "direction" ? "《梅花易数》所见物类、后天方位与时支取数规则" : r === "random" ? "随机上下卦与动爻索引记录" : "当前主卦与动爻资料",
      "当前主卦上下经卦与动爻结果"
    ],
    limitation: It
  };
}
function Lt(t) {
  const e = t.mainHexagram.upper === t.mainHexagram.lower && (t.mainHexagram.upper === "乾" || t.mainHexagram.upper === "坤");
  return [
    { stage: "origin", label: "主卦", hexagram: t.mainHexagram },
    { stage: "process", label: "互卦", hexagram: t.interHexagram },
    { stage: "result", label: "变卦", hexagram: t.changedHexagram }
  ].flatMap(
    ({ stage: n, label: i, hexagram: o }) => o ? [
      {
        key: `meihua:hexagram:${n}`,
        status: "已记录",
        stage: n,
        label: i,
        hexagram: o.name,
        symbol: o.symbol,
        upperTrigram: o.upper,
        lowerTrigram: o.lower,
        promptText: `${i}${o.name}${o.symbol}，上${o.upper}下${o.lower}`,
        sources: [
          n === "origin" ? "起卦上下经卦索引与六十四卦映射" : n === "process" ? e ? "《梅花易数》载“乾坤无互，互其变卦”；据变卦二三四爻取下互、三四五爻取上互" : "主卦二三四爻为下互、三四五爻为上互" : "主卦动爻阴阳翻转与六十四卦映射"
        ],
        limitation: St
      }
    ] : []
  );
}
function Ht(t) {
  var r;
  const e = /* @__PURE__ */ new Map();
  return ((r = t.yaosDetail) != null ? r : []).map((n) => {
    var o;
    const i = ((o = e.get(n.position)) != null ? o : 0) + 1;
    return e.set(n.position, i), {
      key: i === 1 ? `meihua:yao:${n.position}` : `meihua:yao:${n.position}:occurrence:${i}`,
      status: "已计算",
      position: n.position,
      yaoType: n.yaoType,
      tiYong: n.tiYong,
      isChanging: n.isChanging,
      promptText: `${n.position}爻${n.yaoType}(${n.tiYong}${n.isChanging ? "·动" : ""})`,
      sources: ["主卦六爻自下而上阴阳序列", "动爻所在上下经卦与体用归属"],
      limitation: bt
    };
  });
}
function _t(t, e) {
  const r = [1, 2, 3, 4, 5, 6], n = t.map((h) => h.position), i = [...new Set(n)].sort((h, y) => h - y), o = r.filter(
    (h) => !i.includes(h)
  ), a = i.filter(
    (h) => n.filter((y) => y === h).length > 1
  ), s = i.filter(
    (h) => !Number.isInteger(h) || h < 1 || h > 6
  ), u = t.filter((h) => h.isChanging).map((h) => h.position).sort((h, y) => h - y), l = a.length || s.length ? "爻位异常" : o.length ? "缺少爻位" : u.length !== 1 || u[0] !== e ? "动爻异常" : "完整", m = l === "完整" ? `六爻完整覆盖初爻至上爻，且仅第${e}爻发动，可核验体用、互卦与变卦来源` : l === "缺少爻位" ? `六爻资料缺少第${o.join("、")}爻，不得补造缺失爻、互卦或变卦` : l === "爻位异常" ? `六爻位置异常：重复${a.join("、") || "无"}；越界${s.join("、") || "无"}` : `动爻记录异常：逐爻标记为${u.join("、") || "无"}，排盘动爻为第${e}爻，不得自行改写动爻`;
  return {
    key: "meihua:yao-coverage",
    status: l,
    expectedPositions: r,
    actualPositions: i,
    missingPositions: o,
    duplicatePositions: a,
    invalidPositions: s,
    changingPositions: u,
    yaoFactKeys: t.map((h) => h.key),
    promptText: m,
    sources: ["当前逐爻位置、唯一性与动爻标记完整性核验"],
    limitation: Ct
  };
}
function Kt(t) {
  const e = ["origin", "process", "result"], r = t.map((a) => a.stage), n = e.filter((a) => !r.includes(a)), i = t.filter((a) => a.status === "卦象资料缺失").map((a) => a.stage), o = n.length ? "阶段缺失" : i.length ? "阶段资料不完整" : "完整";
  return {
    key: "meihua:stage-coverage",
    status: o,
    expectedStages: e,
    actualStages: r,
    missingStages: n,
    incompleteStages: i,
    stageFactKeys: t.map((a) => a.key),
    promptText: o === "阶段缺失" ? `主互变阶段资料缺少${n.map((a) => ({ origin: "主卦阶段", process: "互卦阶段", result: "变卦阶段" })[a]).join("、")}，不得反推缺失阶段体用关系` : o === "阶段资料不完整" ? `${i.map((a) => ({ origin: "主卦阶段", process: "互卦阶段", result: "变卦阶段" })[a]).join("、")}缺少对应卦象结构资料，不得补造卦名、卦符或上下经卦` : "主卦、互卦、变卦三阶段体用资料完整，可逐段核验",
    sources: ["主卦、互卦、变卦及其体用资料完整性核验"],
    limitation: Ft
  };
}
function Wt(t) {
  const e = { origin: 0, process: 1, result: 2 };
  return t.slice(1).map((r, n) => {
    const i = t[n], o = e[r.stage] - e[i.stage] === 1 ? "连续" : "跨阶段缺口";
    return {
      key: `meihua:transition:${i.stage}:${r.stage}`,
      status: o,
      fromStageKey: i.key,
      toStageKey: r.key,
      fromStage: i.stage,
      toStage: r.stage,
      fromRelation: i.relation,
      toRelation: r.relation,
      promptText: `${i.label}${i.relation} → ${r.label}${r.relation}${o === "跨阶段缺口" ? "；中间阶段资料缺失，不补造过程" : ""}`,
      sources: ["已记录阶段顺序与各阶段体用五行关系比较"],
      limitation: vt
    };
  });
}
function Ut(t) {
  return t.startsWith("体卦月令") ? "体卦月令限制" : t.startsWith("用卦月令") ? "用卦月令限制" : /现实|仍须|核验/.test(t) ? "现实复核限制" : "体用关系限制";
}
function Bt(t) {
  return t.flatMap((e) => {
    const r = me(e.constraints);
    if (!r.length) return [];
    const n = r.join("、");
    return [
      {
        key: `meihua:counter:${e.stage}`,
        ownerStageKey: e.key,
        stage: e.stage,
        type: Ut(r[0]),
        status: "已触发",
        detail: n,
        promptText: `${e.label}${e.hexagram}：${n}`,
        sources: ["对应阶段体用生克关系与月令旺衰核验"],
        limitation: kt
      }
    ];
  });
}
function Dt(t, e, r, n, i, o) {
  const a = [], s = (m) => {
    a.some((h) => h.promptText === m.promptText) || a.push({ ...m, order: a.length + 1 });
  };
  (n.status === "完整" && Array.isArray(t.analysis.yingQi) ? t.analysis.yingQi : []).forEach(
    (m, h) => s({
      key: `meihua:timing:input:${h + 1}`,
      type: "原应期条件",
      sourceStatus: "原结果提供",
      ownerFactKeys: [n.key, ...e.map((y) => y.key)],
      rawText: m,
      promptText: m,
      sources: ["当前排盘保存的动爻、卦数、体用与旺衰条件"],
      limitation: ge
    })
  );
  const l = e.filter((m) => ["休", "囚", "死"].includes(m.ti.seasonState));
  return l.length && s({
    key: "meihua:timing:body-state",
    type: "体卦状态",
    sourceStatus: "由盘面补齐",
    ownerFactKeys: l.map((m) => m.key),
    promptText: `体卦在${l.map((m) => `${m.label}${m.ti.seasonState}`).join("、")}，须先观察阻力缓解或外部条件改变`,
    sources: [`月建${r}与各阶段体卦月令旺衰状态`],
    limitation: ge
  }), a.length || s({
    key: "meihua:timing:deadline-boundary",
    type: "期限边界",
    sourceStatus: "统一边界",
    ownerFactKeys: [n.key, i.key],
    promptText: "动爻、卦数与旺衰不能据此换算绝对日期；未给目标期限时，不把阶段数量或盘内条件换算唯一日期",
    sources: ["相对触发条件与现实日期分离原则"],
    limitation: ge
  }), a;
}
function Pt(t) {
  const e = Array.from(
    /* @__PURE__ */ new Set([
      t.calculationFact.key,
      ...t.hexagramStructureFacts.map((i) => i.key),
      t.yaoCoverageFact.key,
      ...t.yaoStructureFacts.map((i) => i.key),
      t.stageCoverageFact.key,
      ...t.stages.map((i) => i.key),
      ...t.transitionFacts.map((i) => i.key),
      ...t.traditionalFacts.map((i) => i.key),
      t.counterSummaryFact.key,
      ...t.counterEvidenceFacts.map((i) => i.key),
      t.timingSummaryFact.key,
      ...t.timingFacts.map((i) => i.key)
    ])
  ), r = t.calculationFact.status !== "完整" || t.yaoCoverageFact.status !== "完整" ? "部分资料缺失" : t.stageCoverageFact.status !== "完整" || t.transitionFacts.some((i) => i.status === "跨阶段缺口") ? "阶段链不完整" : "证据链完整", n = t.calculationFact.status === "计算不一致" ? "计算不一致" : void 0;
  return {
    key: "meihua:evidence-summary",
    status: r,
    factKeys: e,
    hexagramFactCount: t.hexagramStructureFacts.length,
    yaoFactCount: t.yaoStructureFacts.length,
    stageFactCount: t.stages.length,
    transitionFactCount: t.transitionFacts.length,
    traditionalFactCount: t.traditionalFacts.length,
    counterEvidenceCount: t.counterEvidenceFacts.length,
    timingFactCount: t.timingFacts.length,
    promptText: `证据状态${r}${n ? "；起卦计算记录不一致" : ""}：主互变卦象${t.hexagramStructureFacts.length}项、逐爻${t.yaoStructureFacts.length}项、体用阶段${t.stages.length}项、阶段推进${t.transitionFacts.length}项、传统卦爻辞${t.traditionalFacts.length}项、反证${t.counterEvidenceFacts.length}项、应期${t.timingFacts.length}项`,
    sources: ["全部起卦、主互变卦象、逐爻、阶段体用、推进、传统文本、反证与应期事实逐项汇总"],
    limitation: Yt
  };
}
function zt(t) {
  return [
    {
      key: "meihua:calculation:generation",
      stage: "起卦取数核验",
      status: t.calculationFact.status === "完整" ? "已计算" : "资料不足",
      inputs: {
        method: t.calculationFact.methodLabel,
        inputKeys: Object.keys(t.calculationFact.inputs)
      },
      result: {
        calculationStatus: t.calculationFact.status,
        upperTrigram: t.calculationFact.resolvedResult.upperTrigram,
        lowerTrigram: t.calculationFact.resolvedResult.lowerTrigram,
        movingYao: t.calculationFact.resolvedResult.movingYao
      },
      dependsOnStepKeys: [],
      promptText: t.calculationFact.promptText,
      sources: t.calculationFact.sources,
      limitation: L
    },
    {
      key: "meihua:calculation:hexagrams",
      stage: "主互变卦象构造",
      status: t.hexagramStructureFacts.length === 3 ? "已计算" : "资料不足",
      inputs: {
        upperTrigram: t.calculationFact.resolvedResult.upperTrigram,
        lowerTrigram: t.calculationFact.resolvedResult.lowerTrigram,
        movingYao: t.calculationFact.resolvedResult.movingYao
      },
      result: {
        hexagramFactCount: t.hexagramStructureFacts.length,
        stages: t.hexagramStructureFacts.map((e) => e.label)
      },
      dependsOnStepKeys: ["meihua:calculation:generation"],
      promptText: `按上下卦、互卦构造与动爻翻转记录${t.hexagramStructureFacts.length}项主互变卦象事实`,
      sources: Array.from(new Set(t.hexagramStructureFacts.flatMap((e) => e.sources))),
      limitation: L
    },
    {
      key: "meihua:calculation:yaos",
      stage: "六爻与动爻核验",
      status: t.yaoCoverageFact.status === "完整" ? "已计算" : "资料不足",
      inputs: {
        expectedPositions: t.yaoCoverageFact.expectedPositions.map(String),
        movingYao: t.calculationFact.resolvedResult.movingYao
      },
      result: {
        coverageStatus: t.yaoCoverageFact.status,
        yaoFactCount: t.yaoStructureFacts.length,
        changingPositions: t.yaoCoverageFact.changingPositions.map(String)
      },
      dependsOnStepKeys: ["meihua:calculation:generation"],
      promptText: `${t.yaoCoverageFact.promptText}；已记录${t.yaoStructureFacts.length}项阴阳、体用归属与动爻事实`,
      sources: ["主卦六爻阴阳序列、动爻位置与体用归属规则"],
      limitation: L
    },
    {
      key: "meihua:calculation:stages",
      stage: "阶段体用计算",
      status: t.stageCoverageFact.status === "完整" ? "已计算" : "资料不足",
      inputs: {
        hexagramFactCount: t.hexagramStructureFacts.length,
        stageKeys: t.stages.map((e) => e.stage)
      },
      result: {
        coverageStatus: t.stageCoverageFact.status,
        stageFactCount: t.stages.length,
        incompleteStages: t.stageCoverageFact.incompleteStages
      },
      dependsOnStepKeys: ["meihua:calculation:hexagrams", "meihua:calculation:yaos"],
      promptText: `${t.stageCoverageFact.promptText}；逐阶段计算体用五行关系与月令旺衰`,
      sources: ["主卦、互卦、变卦上下经卦与原动爻所在经卦的体用规则"],
      limitation: L
    },
    {
      key: "meihua:calculation:transitions",
      stage: "阶段推进核验",
      status: t.transitionFacts.length === 2 && t.transitionFacts.every((e) => e.status === "连续") ? "已计算" : "资料不足",
      inputs: { stageFactCount: t.stages.length },
      result: {
        transitionFactCount: t.transitionFacts.length,
        transitionStatuses: t.transitionFacts.map((e) => e.status)
      },
      dependsOnStepKeys: ["meihua:calculation:stages"],
      promptText: t.transitionFacts.length ? t.transitionFacts.map((e) => e.promptText).join("；") : "当前只有主卦阶段，未形成可核验推进链",
      sources: ["相邻阶段体用关系与阶段完整性逐项比较"],
      limitation: L
    },
    {
      key: "meihua:calculation:counter-timing",
      stage: "反证与应期核验",
      status: "已计算",
      inputs: { stageFactCount: t.stages.length },
      result: {
        counterEvidenceCount: t.counterEvidenceFacts.length,
        timingFactCount: t.timingFacts.length
      },
      dependsOnStepKeys: ["meihua:calculation:stages", "meihua:calculation:transitions"],
      promptText: `逐项核验阶段限制${t.counterEvidenceFacts.length}项，并记录相对触发与期限边界${t.timingFacts.length}项`,
      sources: ["阶段体用限制、月令旺衰、动爻层位与现实触发条件"],
      limitation: L
    },
    {
      key: "meihua:calculation:summary",
      stage: "证据汇总",
      status: t.summaryFact.status === "证据链完整" ? "已计算" : "资料不足",
      inputs: { factCount: t.summaryFact.factKeys.length },
      result: {
        summaryStatus: t.summaryFact.status,
        hexagramFactCount: t.summaryFact.hexagramFactCount,
        stageFactCount: t.summaryFact.stageFactCount,
        transitionFactCount: t.summaryFact.transitionFactCount,
        counterEvidenceCount: t.summaryFact.counterEvidenceCount,
        timingFactCount: t.summaryFact.timingFactCount
      },
      dependsOnStepKeys: [
        "meihua:calculation:generation",
        "meihua:calculation:hexagrams",
        "meihua:calculation:yaos",
        "meihua:calculation:stages",
        "meihua:calculation:transitions",
        "meihua:calculation:counter-timing"
      ],
      promptText: t.summaryFact.promptText,
      sources: t.summaryFact.sources,
      limitation: L
    }
  ];
}
function Me(t) {
  var F, A, O, R, b, M;
  const e = t.ganzhi.month.slice(-1), r = Ot(t), n = Re(t), i = Lt(t);
  i.map((p) => p.promptText);
  const o = Rt(t), a = Ht(t), s = _t(a, t.movingYao.position);
  a.map((p) => p.promptText);
  const u = [
    he({
      stage: "origin",
      label: "主卦",
      hexagram: t.originalName,
      hexagramFactKey: "meihua:hexagram:origin",
      ti: t.tiGua,
      yong: t.yongGua,
      monthBranch: e,
      basis: "主卦以动爻所在经卦为用、另一经卦为体。"
    })
  ], l = (F = t.interHexagram) != null && F.upper ? ve.get(t.interHexagram.upper) : void 0, m = (A = t.interHexagram) != null && A.lower ? ve.get(t.interHexagram.lower) : void 0;
  if (l && m) {
    const p = t.movingYao.position <= 3, C = (O = t.interTiGua) != null ? O : p ? l : m, X = (R = t.interYongGua) != null ? R : p ? m : l;
    u.push(
      he({
        stage: "process",
        label: "互卦",
        hexagram: ((b = t.interHexagram) == null ? void 0 : b.name) || t.interName || "互卦",
        hexagramFactKey: "meihua:hexagram:process",
        ti: C,
        yong: X,
        monthBranch: e,
        basis: p ? "原动爻在下卦、原体在上，依《梅花易数》卷三取上互为体互、下互为用互。" : "原动爻在上卦、原体在下，依《梅花易数》卷三取下互为体互、上互为用互。"
      })
    );
  }
  t.changedTiGua && t.changedYongGua && u.push(
    he({
      stage: "result",
      label: "变卦",
      hexagram: ((M = t.changedHexagram) == null ? void 0 : M.name) || t.changedName || "变卦",
      hexagramFactKey: t.changedHexagram ? "meihua:hexagram:result" : null,
      ti: t.changedTiGua,
      yong: t.changedYongGua,
      monthBranch: e,
      basis: "变卦沿用原动爻所在经卦为用、另一经卦为体，观察变化后的关系。"
    })
  );
  const h = Kt(u), y = Wt(u);
  y.map((p) => p.promptText);
  const d = Dt(
    t,
    u,
    e,
    r,
    s
  );
  d.map((p) => p.promptText);
  const g = {
    key: "meihua:timing-summary",
    status: d.some((p) => p.type !== "期限边界") ? "已提供触发条件" : "仅有期限边界",
    factKeys: d.map((p) => p.key),
    promptText: `应期状态：已记录${d.length}项相对触发与期限边界条件`,
    sources: ["逐项动爻、月令、体用与原应期条件汇总"],
    limitation: Nt
  }, $ = Bt(u);
  me($.map((p) => p.detail));
  const w = {
    key: "meihua:counter-summary",
    status: $.length ? "有明确反证" : "未见明确反证",
    factKeys: $.map((p) => p.key),
    promptText: $.length ? `当前${u.length}个阶段共记录${$.length}项明确限制，须逐项与现实条件复核` : "当前阶段未见明确体用或月令限制，但仍须核实现实风险与外部条件",
    sources: ["各阶段限制条件与体用月令事实逐项汇总"],
    limitation: Et
  }, T = Pt({
    calculationFact: r,
    hexagramStructureFacts: i,
    yaoCoverageFact: s,
    yaoStructureFacts: a,
    stageCoverageFact: h,
    stages: u,
    transitionFacts: y,
    traditionalFacts: o,
    counterEvidenceFacts: $,
    counterSummaryFact: w,
    timingFacts: d,
    timingSummaryFact: g
  }), x = zt({
    calculationFact: r,
    hexagramStructureFacts: i,
    yaoCoverageFact: s,
    yaoStructureFacts: a,
    stageCoverageFact: h,
    stages: u,
    transitionFacts: y,
    counterEvidenceFacts: $,
    timingFacts: d,
    summaryFact: T
  }), I = [
    "起卦输入及卦象记录只描述盘面来源，不证明现实结果。",
    "主互变卦象与逐爻事实只记录卦名、卦符、上下经卦、阴阳、体用归属和动爻位置；资料缺失时不得补造，资料完整也不直接证明现实事件或吉凶",
    "体用生克只描述卦内关系，不直接等于现实吉凶；起因、过程和结果标签只表示主卦、互卦、变卦的分析层级，不证明现实必然按同样阶段发生",
    "阶段推进只比较相邻体用关系变化，阶段缺口时不得补造中间过程；泄耗、受克、休囚死等反证须与支持条件并列，不得直接写成现实失败、灾祸或损失",
    "动爻、卦数、阶段数量、体用生克与月令旺衰只提供相对层位和触发条件；未给目标期限时不得换算唯一日期、固定天数或事件概率",
    "主卦、互卦、变卦按《梅花易数》“用为始、互为中、变为终”的次序记录；卦名与卦爻辞结合问题作辅助取象，不按阶段、旺衰、传统吉凶词或卦数生成总分、成功率，也不直接输出婚育、疾病、伤亡、诉讼、财物得失或人物意图结论"
  ];
  return {
    calculationFact: r,
    calculationFacts: n,
    calculationSteps: x,
    calculationChain: x.map((p) => p.promptText),
    hexagramStructureFacts: i,
    yaoCoverageFact: s,
    yaoStructureFacts: a,
    stageCoverageFact: h,
    stages: u,
    transitionFacts: y,
    timingFacts: d,
    timingSummaryFact: g,
    counterEvidenceFacts: $,
    counterSummaryFact: w,
    traditionalFacts: o,
    limitations: I,
    methodology: [
      "主卦、互卦、变卦依《梅花易数》“用为始、互为中、变为终”的次序记录各阶段体用关系。",
      "起卦输入、取余算式、六爻阴阳、互卦构造和动爻翻转均作为可复核计算事实保留。",
      "每个阶段分别计算体用生克和月建旺衰，不把某一阶段扩大为全局结论。",
      "动爻只标记变化层位与触发顺序，卦数只保留原始计算资料，不机械换算绝对日期。",
      "只输出支持、反证、限制和触发条件，不生成吉凶总分或成功率。"
    ]
  };
}
const Qt = { tiyong: { label: "体用生克法", category: "断法", task: "以体卦为主体、用卦为事项，结合主互变三层体用生克和四时旺衰形成判断。", basis: "通行本《梅花易数》的体用、互变与四时旺衰资料。" }, xiangshu: { label: "象数取象法", category: "断法", task: "结合卦象、五行、方位、时序和动爻位置提取事项的形态、人物与过程线索。", basis: "《周易》八卦象类与通行本《梅花易数》的象数资料。" }, yaoci: { label: "卦爻辞参断法", category: "断法", task: "以本卦、动爻和变卦对应的卦爻辞为义理主线，结合体用和盘面事实回答问题。", basis: "《周易》卦辞、爻辞及传统易象资料。" } }, Jt = [{ id: "meihua-trigger-and-numbering", book: "梅花易数", chapter: "卷一·为人占、自己占、物卦起例", summary: "起卦可取言语、人物、身物、服色、外物、年月日时或书写；后天物卦以物为上卦、方位为下卦，并加时取动爻。", application: "适用于能够明确本次触机资料和起卦取数法的梅花卦；按该资料对应的章法立卦。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E6%A2%85%E8%8A%B1%E6%98%93%E6%95%B8/%E5%8D%B7%E4%B8%80", textType: "summary" }, { id: "meihua-body-use", book: "梅花易数", chapter: "卷二·体用总诀", summary: "体卦为主、用卦为事，结合互卦、变卦及卦气生克察事势。", application: "适用于已定体用、互变关系的梅花卦；围绕所问之事考察体用旺衰和卦间生克。", sourceUrl: "https://zh.wikisource.org/wiki/%E6%A2%85%E8%8A%B1%E6%98%93%E6%95%B8/%E5%8D%B7%E4%BA%8C", textType: "summary" }], Ne = {
  schools: Qt,
  classics: Jt
}, Ye = {
  1: 1,
  2: 5,
  3: 3,
  4: 7,
  5: 2,
  6: 6,
  7: 4,
  8: 8
}, Vt = {
  乾: "乾（金/西北/先天一）：天、君父尊长、官贵、头首骨、圆硬金玉冠镜、马；性刚健果决、主导开创",
  兑: "兑（金/正西/先天二）：泽、少女、口舌言语、饮食喜悦、口齿肺痰、带口破损金属器皿、羊；主讲习交涉、口舌说合",
  离: "离（火/正南/先天三）：火、日、中女、文书科名、目心血脉、外刚内柔中虚发光之物、雉鸟；主文明显达、依附明丽",
  震: "震（木/正东/先天四）：雷、长男、足肝发、动象声响、竹木稼穑车器、龙；主奋发启动、虚惊迅疾",
  巽: "巽（木/东南/先天五）：风、长女、股肱气脉、命令信件商旅、草木绳帛长直之物、鸡；主柔顺渗透、进退不果",
  坎: "坎（水/正北/先天六）：水、月、中男、耳肾血液、险陷隐伏、舟车酒水盐液、豕鱼；主外柔内刚、曲折险阻與智谋",
  艮: "艮（土/东北/先天七）：山、少男、手背指节鼻、门阙路径丘陵土石、犬鼠；主静止笃实、阻隔守成与转折界限",
  坤: "坤（土/西南/先天八）：地、母、腹脾胃肉、民众田产、布帛方柔承载之物、牛；主厚重包容、顺从蓄养与迟缓"
};
function Xt(t) {
  var s, u;
  const e = t.calculation.upperTrigramIndex, r = t.calculation.lowerTrigramIndex, n = e && r ? V(9 - e, 9 - r) : void 0, i = e && r ? V((s = Ye[r]) != null ? s : r, (u = Ye[e]) != null ? u : e) : void 0, o = Array.from(
    /* @__PURE__ */ new Set([
      t.tiGua.name,
      t.yongGua.name,
      t.interHexagram.upper,
      t.interHexagram.lower,
      t.changedHexagram.upper,
      t.changedHexagram.lower
    ])
  );
  return [
    n && i ? `旁通与反观：主卦错卦（旁通卦）为${n.name}（${n.symbol}，表潜藏对立面或外境反转）；主卦综卦（反对卦）为${i.name}（${i.symbol}，表换位反观或事态一体两面）。` : "",
    `阶段总势：${t.analysis.timelineTrend.trend}——${t.analysis.timelineTrend.summary}`,
    `月令体用衡定：${t.analysis.tiYongSeasonEvaluation}`,
    `《梅花易数·万物属类》本局涉卦类象：
${o.map((l) => Vt[l]).filter(Boolean).map((l) => `- ${l}`).join(`
`)}`
  ].filter(Boolean).join(`
`);
}
function ie(t, e) {
  return t === e ? { label: "比和", tone: "support" } : Z(t, e) ? { label: "生体", tone: "support" } : E(e, t) ? { label: "体克", tone: "control" } : E(t, e) ? { label: "克体", tone: "drain" } : { label: "体生泄气", tone: "drain" };
}
function qt(t) {
  const e = t.tiGua.element, r = ie(t.yongGua.element, e), n = ie(t.interTiGua.element, e), i = ie(t.interYongGua.element, e), o = ie(t.changedYongGua.element, t.changedTiGua.element), a = r.tone !== "drain", s = o.tone !== "drain", u = n.tone === "drain" || i.tone === "drain", l = !u;
  let m;
  a && l && s ? m = "全程顺势" : a && !s ? m = "先顺后阻" : !a && s ? m = "先阻后通" : !a && u && !s ? m = "全程受制" : m = "波动拉锯";
  const h = `- 三阶段体用轨迹：本卦${t.tiGua.name}（体/${e}）与${t.yongGua.name}（用/${t.yongGua.element}）为${t.analysis.tiYongRelation} → 互卦体互${t.interTiGua.name}（${t.interTiGua.element}，${t.analysis.inter1Relation}）、用互${t.interYongGua.name}（${t.interYongGua.element}，${t.analysis.inter2Relation}） → 变卦${t.changedTiGua.name}（体/${t.changedTiGua.element}）与${t.changedYongGua.name}（用/${t.changedYongGua.element}）为${t.analysis.changedTiYongRelation}；走势定性：${m}。`, y = [
    { role: "主用", gua: t.yongGua, rel: r },
    { role: "体互", gua: t.interTiGua, rel: n },
    { role: "用互", gua: t.interYongGua, rel: i },
    { role: "变用", gua: t.changedYongGua, rel: o }
  ], d = y.filter((p) => p.rel.tone === "support"), g = y.filter((p) => p.rel.tone === "drain"), $ = y.filter((p) => p.rel.tone === "control"), w = (p) => p.length ? p.map((C) => `${C.role}${C.gua.name}${C.gua.element}(${C.rel.label})`).join("、") : "无", x = `- 体用党众对比：${d.length > g.length ? `体党占优（助体${d.length}位 vs 克泄${g.length}位）` : g.length > d.length ? `克泄党众偏重（克泄${g.length}位 vs 助体${d.length}位）` : `体党与克泄势均（助体${d.length}位 vs 克泄${g.length}位）`}；助体党［${w(d)}］，克泄党［${w(g)}］${$.length ? `，体克耗力［${w($)}］` : ""}。`, I = t.analysis.tiSeasonState, F = t.analysis.yongSeasonState, A = I === "旺" || I === "相", O = F === "旺" || F === "相", R = u || !s;
  let b;
  A && (r.tone === "drain" || R) ? b = `体卦${t.tiGua.name}${e}月令${I}（旺相），虽遇${r.tone === "drain" ? "主卦" : ""}${R ? "互变" : ""}克泄，但体旺足以抗克/承泄${!O && r.tone === "drain" ? "，且用卦月令休囚死，克体之力偏轻" : ""}` : !A && (r.tone === "drain" || R) ? b = `体卦${t.tiGua.name}${e}月令${I}（休囚死），又遇${r.tone === "drain" ? "主卦" : ""}${R ? "互变" : ""}克泄，阻力与消耗明显加剧${O ? "，用卦月令旺相更增压力" : ""}` : A && d.length >= 2 ? b = `体卦${t.tiGua.name}${e}月令${I}（旺相），且互变多见生扶比和，体气充实、推力顺畅` : !A && d.length >= 2 ? b = `体卦${t.tiGua.name}${e}月令${I}（休囚死），但互变多见生扶比和可补体气，须待体卦旺相之期发力` : b = `体卦${t.tiGua.name}${e}月令${I}、用卦${t.yongGua.name}${t.yongGua.element}月令${F}；${t.analysis.tiYongSeasonEvaluation}`;
  const M = `- 月令旺衰与体用制衡：月建${t.analysis.monthBranch}（${t.analysis.monthElement}）；${b}。`;
  return [h, x, M].join(`
`);
}
async function Ge(t, e, r, n, i) {
  const o = Pe("meihua", n), a = ze(n == null ? void 0 : n.schools, Ne.schools, {
    multiNote: "多口径合参：分别依据各口径分析，再比较共同点、分歧及其对应盘面依据。"
  }), s = Qe(Je(t, n == null ? void 0 : n.schools)), u = n != null && n.includeClassics ? Ne.classics.map((g) => `《${g.book}》·${g.chapter}：${g.summary}
适用条件：${g.application}`).join(`
`) : "", l = n != null && n.includeClassics ? (await import("./zhouyi-text-CV-h_YIv.js").then((g) => g.g)).hexagramClassics(t.originalName, t.changedName, [t.movingYao.position]) : "", m = n != null && n.includeClassics ? Xe(
    nt({
      trigrams: [t.tiGua.name, t.yongGua.name, t.changedHexagram.upper, t.changedHexagram.lower],
      relation: t.analysis.tiYongRaw,
      originalHexagram: t.originalName,
      changedHexagram: t.changedName
    }),
    "典籍片段"
  ) : "", h = qe("meihua", { ...t, evidenceAnalysis: e }, r);
  return { text: [
    `【传统依据】
依取数、动爻与体用确定主卦、互卦和变卦；逐阶段考察五行生克及月令旺衰。`,
    h.length ? `【局势要点】
${h.join(`
`)}` : "",
    `【时间】
起卦：${new Date(t.timestamp).toISOString()}；提示词时间：${i}；干支：${Object.values(t.ganzhi).join(" ")}。`,
    ae(t.timestamp) ? `【历法差异】
${ae(t.timestamp)}` : "",
    `【取数与卦象】
${e.calculationFact.promptText}
${e.hexagramStructureFacts.map((g) => g.promptText).join("；")}
逐爻：${e.yaoStructureFacts.map((g) => g.promptText).join("；")}`,
    `【体用与阶段】
${e.stages.map((g) => g.promptText).join(`
`)}
演变：${e.transitionFacts.map((g) => g.promptText).join("；")}
${Xt(t)}`,
    `【体用阶段演变与制衡关系】
${qt(t)}`,
    e.counterEvidenceFacts.length ? `【反证】
${e.counterEvidenceFacts.map((g) => g.promptText).join("；")}` : "",
    e.timingFacts.length ? `【应期条件】
${e.timingFacts.map((g) => g.promptText).join("；")}` : "",
    e.traditionalFacts.length ? `【卦爻辞辅助资料】
${e.traditionalFacts.map((g) => `${g.promptText}${g.originalText && !g.promptText.includes(g.originalText) ? `；原文：${g.originalText}` : ""}`).join("；")}` : "",
    o ? `【解读选择】
${o.section}` : "",
    a,
    s,
    u ? `【经典依据】
${u}` : "",
    l ? `【周易彖象资料】
${l}` : "",
    m,
    `【任务】
围绕问题复核起卦取数、主互变、动爻、体用和月令；分别说明支持、反证、成立条件与边界限制。${o ? `
${o.task}` : ""}`,
    `【问题】
${r}`
  ].filter(Boolean).join(`

`) };
}
function en(t) {
  if (!t || !Number.isSafeInteger(t.timestamp) || !Number.isFinite(new Date(t.timestamp).getTime()) || !t.calculation || t.calculation.timezoneOffsetMinutes !== 480)
    throw new Error("梅花结果缺少有效的北京时间和起卦资料。");
  const e = t.calculation;
  if (!e.methodKey || !["time", "number", "sound", "character", "direction", "random"].includes(e.methodKey))
    throw new Error("梅花结果缺少有效起卦方式。");
  const r = {
    method: e.methodKey,
    ...e.number === void 0 ? {} : { number: e.number },
    ...e.soundCount === void 0 ? {} : { soundCount: e.soundCount },
    ...e.characterText === void 0 ? {} : { characterText: e.characterText },
    ...e.characterCount === void 0 ? {} : { characterCount: e.characterCount },
    ...e.characterTones === void 0 ? {} : { characterTones: e.characterTones },
    ...e.characterStrokeCounts === void 0 ? {} : { characterStrokeCounts: e.characterStrokeCounts },
    ...e.characterLeftStrokes === void 0 ? {} : { characterLeftStrokes: e.characterLeftStrokes },
    ...e.characterRightStrokes === void 0 ? {} : { characterRightStrokes: e.characterRightStrokes },
    ...e.direction === void 0 ? {} : { direction: e.direction },
    ...e.objectType === void 0 ? {} : { objectType: e.objectType }
  }, n = r.method === "random" ? {
    upperTrigramIndex: e.upperTrigramIndex,
    lowerTrigramIndex: e.lowerTrigramIndex,
    movingYaoIndex: e.movingYaoIndex
  } : void 0, i = Ae(new Date(t.timestamp), r, n), { evidenceAnalysis: o, ...a } = t;
  if (!De(a, i)) throw new Error("梅花卦盘与起卦资料不一致。");
  return i;
}
async function pn(t, e) {
  var i;
  const r = Ae(new Date((i = t.divinationTime) != null ? i : e), t.meihua), n = Me(r);
  return {
    data: { ...r, evidenceAnalysis: n },
    summary: { title: "梅花易数起卦结果", tags: [`主卦：${r.originalName}`, `互卦：${r.interName}`, `变卦：${r.changedName}`], lines: [...n.stages.map((o) => o.promptText), ...ae(r.timestamp) ? [ae(r.timestamp)] : []] },
    prompt: await Ge(r, n, t.question, t.prompt, e)
  };
}
function dn(t, e, r, n) {
  const i = en(t && typeof t == "object" ? t : {});
  return Ge(i, Me(i), e, r, n);
}
export {
  qt as buildMeihuaPatternRelations,
  pn as meihua,
  dn as promptForMeihua
};
