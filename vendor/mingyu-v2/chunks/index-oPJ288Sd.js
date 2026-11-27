import { b as D } from "./calendar-B2sdi6Qs.js";
const U = {
  甲: { element: "土", yinYang: "阳", strength: "太过" },
  乙: { element: "金", yinYang: "阴", strength: "不及" },
  丙: { element: "水", yinYang: "阳", strength: "太过" },
  丁: { element: "木", yinYang: "阴", strength: "不及" },
  戊: { element: "火", yinYang: "阳", strength: "太过" },
  己: { element: "土", yinYang: "阴", strength: "不及" },
  庚: { element: "金", yinYang: "阳", strength: "太过" },
  辛: { element: "水", yinYang: "阴", strength: "不及" },
  壬: { element: "木", yinYang: "阳", strength: "太过" },
  癸: { element: "火", yinYang: "阴", strength: "不及" }
}, B = {
  厥阴风木: { name: "厥阴风木", phase: "厥阴", qi: "风", element: "木" },
  少阴君火: { name: "少阴君火", phase: "少阴", qi: "君火", element: "火" },
  少阳相火: { name: "少阳相火", phase: "少阳", qi: "相火", element: "火" },
  太阴湿土: { name: "太阴湿土", phase: "太阴", qi: "湿", element: "土" },
  阳明燥金: { name: "阳明燥金", phase: "阳明", qi: "燥", element: "金" },
  太阳寒水: { name: "太阳寒水", phase: "太阳", qi: "寒", element: "水" }
}, k = {
  子: ["少阴君火", "阳明燥金"],
  午: ["少阴君火", "阳明燥金"],
  丑: ["太阴湿土", "太阳寒水"],
  未: ["太阴湿土", "太阳寒水"],
  寅: ["少阳相火", "厥阴风木"],
  申: ["少阳相火", "厥阴风木"],
  卯: ["阳明燥金", "少阴君火"],
  酉: ["阳明燥金", "少阴君火"],
  辰: ["太阳寒水", "太阴湿土"],
  戌: ["太阳寒水", "太阴湿土"],
  巳: ["厥阴风木", "少阳相火"],
  亥: ["厥阴风木", "少阳相火"]
}, q = {
  卯: "木",
  午: "火",
  辰: "土",
  戌: "土",
  丑: "土",
  未: "土",
  酉: "金",
  子: "水"
};
function E(n) {
  const e = U[n];
  return e && { ...e };
}
function j(n) {
  return { ...B[n] };
}
function z(n) {
  const e = k[n];
  return e && [...e];
}
function P(n) {
  return q[n];
}
const H = "甲乙丙丁戊己庚辛壬癸", x = "子丑寅卯辰巳午未申酉戌亥", G = Array.from({ length: 60 }, (n, e) => H[e % 10] + x[e % 12]);
function V(n, e = "干支") {
  if (typeof n != "string" || !G.includes(n)) throw new Error(`${e}组合无效：${String(n)}`);
}
const h = "木火土金水";
function d(n, e) {
  return h.includes(n) && h.includes(e) && h[(h.indexOf(n) + 1) % 5] === e;
}
function f(n, e) {
  return h.includes(n) && h.includes(e) && h[(h.indexOf(n) + 2) % 5] === e;
}
const F = {
  木: ["发生", "委和", "敷和"],
  火: ["赫曦", "伏明", "升明"],
  土: ["敦阜", "卑监", "备化"],
  金: ["坚成", "从革", "审平"],
  水: ["流衍", "涸流", "静顺"]
}, W = {
  厥阴风木: {
    condition: "厥阴司天，风淫所胜",
    zangfu: "病本于脾",
    pathology: "胃脘当心而痛，上支两胁；饮食不下；食则呕，冷泄腹胀",
    guideline: "平以辛凉，佐以苦甘，以甘缓之，以酸写之"
  },
  少阴君火: {
    condition: "少阴司天，热淫所胜",
    zangfu: "病本于肺",
    pathology: "胸中烦热，嗌乾，右胠满，皮肤痛，寒热欬喘",
    guideline: "平以咸寒，佐以苦甘，以酸收之"
  },
  太阴湿土: {
    condition: "太阴司天，湿淫所胜",
    zangfu: "病本于肾",
    pathology: "胕肿，骨痛，阴痹；腰脊头项痛；饥不欲食",
    guideline: "平以苦热，佐以酸辛，以苦燥之，以淡泄之"
  },
  少阳相火: {
    condition: "少阳司天，火淫所胜",
    zangfu: "病本于肺",
    pathology: "头痛发热，恶寒而疟；腹满仰息；烦心，胸中热",
    guideline: "平以酸冷，佐以苦甘，以酸收之，以苦发之，以酸复之"
  },
  阳明燥金: {
    condition: "阳明司天，燥淫所胜",
    zangfu: "病本于肝",
    pathology: "左胠胁痛，寒清于中；欬腹中鸣；腰痛",
    guideline: "平以苦湿，佐以酸辛，以苦下之"
  },
  太阳寒水: {
    condition: "太阳司天，寒淫所胜",
    zangfu: "病本于心",
    pathology: "胸腹满，手热，肘挛；胸胁胃脘不安；面赤目黄",
    guideline: "平以辛热，佐以甘苦，以咸写之"
  }
};
function K(n) {
  const { annualMovement: e, sitian: t, yearGanZhi: i, annualConformities: s } = n, o = [];
  e.strength === "太过" && f(t.element, e.element) && o.push(`${t.name}司天制约${e.element}运太过`), e.strength === "不及" && (t.element === e.element ? o.push(`${t.name}司天与${e.element}运同气，资助岁运不及`) : d(t.element, e.element) && o.push(`${t.name}司天生${e.element}运，资助岁运不及`), s.suihui && o.push("岁运不及而逢岁会"), s.tongSuihui && o.push("岁运不及而逢同岁会"), i === "辛亥" && o.push("辛水运不及，亥水同气相佐"), i === "癸巳" && o.push("癸火运不及，巳火同气相佐"));
  const r = F[e.element], c = `${r[e.strength === "太过" ? 0 : 1]}之纪`, $ = o.length ? "具平气条件" : "平气待定", g = `${i}${e.element}运${e.strength}，按年干推得${c}为基准${o.length ? `；${o.join("；")}` : ""}。平气成立时称${r[2]}之纪，仍须结合交气日时干德符及气候应期核定。`, u = W[t.name], a = `岁运纪：${c}（按年干太过不及推得的基准）${o.length ? `；平气参考条件：${o.join("；")}` : ""}；平气核定：${$}，待结合交气日时与气候应期核定；平气成立时称${r[2]}之纪`;
  return {
    isPingQi: null,
    pingQiType: $,
    pingQiConditions: o,
    movementRegime: c,
    pingQiBasis: g,
    affectedZangFu: `${u.condition}时，原文称“${u.zangfu}”。`,
    climaticPathology: `${u.condition}的病候摘录：“${u.pathology}”。`,
    treatmentGuideline: `${u.condition}的传统治则摘录：“${u.guideline}”。`,
    classicalReference: {
      source: "《素问·至真要大论》司天所胜段",
      url: "https://www.shidianguji.com/book/SBCK072/chapter/1j7xq448ka915_98",
      condition: u.condition,
      conditionEstablished: null
    },
    summary: a
  };
}
const X = [
  {
    title: "《素问·天元纪大论》",
    scope: "天干化五运、地支配司天以及运气年度纲领。"
  },
  {
    title: "《素问·五运行大论》",
    scope: "五运与五行、气候属性的传统关系。"
  },
  {
    title: "《素问·六微旨大论》",
    scope: "六气司天、在泉与主客气位置关系。"
  },
  {
    title: "吴谦《运气要诀》",
    scope: "五步主客运、五音太少、交司日期、六步节令、气运相临、司天正对化、南北政以及天符、岁会、太乙天符、同天符、同岁会。"
  },
  {
    title: "《古今医统大全》卷五·论纪运（平气）",
    scope: "司天制运、岁会及同岁会、辛亥癸巳同气相佐；平气还须核交气日时与气候应期。"
  }
], M = ["木", "火", "土", "金", "水"], C = {
  木: "角",
  火: "徵",
  土: "宫",
  金: "商",
  水: "羽"
}, J = {
  木: "风",
  火: "热",
  土: "湿",
  金: "燥",
  水: "寒"
}, nn = ["初运", "二运", "三运", "四运", "五运"], en = [
  {
    solarTerm: "大寒",
    offsetDays: 0,
    description: "大寒日起",
    periodRule: "大寒日起，至春分后第12日"
  },
  {
    solarTerm: "春分",
    offsetDays: 13,
    description: "春分后第13日起",
    periodRule: "春分后第13日起，至芒种后第9日"
  },
  {
    solarTerm: "芒种",
    offsetDays: 10,
    description: "芒种后第10日起",
    periodRule: "芒种后第10日起，至处暑后第6日"
  },
  {
    solarTerm: "处暑",
    offsetDays: 7,
    description: "处暑后第7日起",
    periodRule: "处暑后第7日起，至立冬后第3日"
  },
  {
    solarTerm: "立冬",
    offsetDays: 4,
    description: "立冬后第4日起",
    periodRule: "立冬后第4日起，至小寒末日"
  }
], tn = [
  "厥阴风木",
  "少阴君火",
  "少阳相火",
  "太阴湿土",
  "阳明燥金",
  "太阳寒水"
], I = [
  "厥阴风木",
  "少阴君火",
  "太阴湿土",
  "少阳相火",
  "阳明燥金",
  "太阳寒水"
], on = [
  "初之气",
  "二之气",
  "三之气",
  "四之气",
  "五之气",
  "终之气"
], an = {
  冬至: 0,
  小寒: 1,
  大寒: 2,
  立春: 3,
  雨水: 4,
  惊蛰: 5,
  春分: 6,
  清明: 7,
  谷雨: 8,
  立夏: 9,
  小满: 10,
  芒种: 11,
  夏至: 12,
  小暑: 13,
  大暑: 14,
  立秋: 15,
  处暑: 16,
  白露: 17,
  秋分: 18,
  寒露: 19,
  霜降: 20,
  立冬: 21,
  小雪: 22,
  大雪: 23
};
function S(n) {
  return String(n).padStart(2, "0");
}
function A(n, e) {
  const t = an[e];
  if (t === void 0) throw new Error(`五运六气缺少节气序号：${e}`);
  const i = D.fromIndex(n, t).getJulianDay().getSolarTime(), s = Date.UTC(i.getYear(), i.getMonth() - 1, i.getDay(), i.getHour(), i.getMinute(), i.getSecond()) - 8 * 36e5, o = new Date(s + 8 * 36e5), r = {
    year: o.getUTCFullYear(),
    month: o.getUTCMonth() + 1,
    day: o.getUTCDate()
  };
  return {
    date: r,
    timestamp: s,
    beijing: `${p(r)} ${S(o.getUTCHours())}:${S(o.getUTCMinutes())}:${S(o.getUTCSeconds())}`
  };
}
function Y(n, e) {
  return A(n, e).date;
}
function _(n, e) {
  const t = Date.UTC(n.year, n.month - 1, n.day) + e * 864e5, i = new Date(t);
  return {
    year: i.getUTCFullYear(),
    month: i.getUTCMonth() + 1,
    day: i.getUTCDate()
  };
}
function p(n) {
  return `${n.year}-${S(n.month)}-${S(n.day)}`;
}
function rn(n) {
  const e = new Date(n + 288e5);
  return {
    year: e.getUTCFullYear(),
    month: e.getUTCMonth() + 1,
    day: e.getUTCDate()
  };
}
const sn = [
  ["大寒", "立春", "雨水", "惊蛰"],
  ["春分", "清明", "谷雨", "立夏"],
  ["小满", "芒种", "夏至", "小暑"],
  ["大暑", "立秋", "处暑", "白露"],
  ["秋分", "寒露", "霜降", "立冬"],
  ["小雪", "大雪", "冬至", "小寒"]
], L = Object.freeze({
  distinctYearsByListedRules: 26,
  sourceSummaryYears: 28,
  handling: "吴谦《运气要诀》逐项名单按六十甲子去重为26年，与原文“二十八年”汇总不一致；计算采用逐项定义和逐年名单，不用汇总数反改规则。"
});
function b(n, e) {
  return (n % e + e) % e;
}
function Q(n) {
  if (!Number.isSafeInteger(n) || n < 1 || n > 9999)
    throw new Error("公历年必须是 1-9999 之间的整数。");
  return n;
}
function w(n) {
  const e = Q(n), t = G[b(e - 1984, 60)];
  if (!t) throw new Error(`无法换算公历年干支：${e}`);
  return t;
}
function cn(n) {
  const { year: e, yearGanZhi: t } = n, i = e !== void 0;
  if (!i && !(t !== void 0))
    throw new Error("必须提供 year 或 yearGanZhi。");
  const o = i ? Q(e) : void 0;
  if (t !== void 0) {
    const c = t.trim();
    if (V(c, "年干支"), o !== void 0) {
      const $ = w(o);
      if ($ !== c)
        throw new Error(`year 与 yearGanZhi 不一致：${o} 年年中为 ${$}。`);
    }
    return { year: o, yearGanZhi: c, yearGanZhiSource: "明确年干支" };
  }
  const r = w(o);
  return { year: o, yearGanZhi: r, yearGanZhiSource: "公历年年中换算" };
}
function N(n) {
  return j(n);
}
function un(n, e) {
  let t, i;
  if (n === e)
    t = "同气", i = `司天${e}与中运${n}同气。`;
  else if (d(e, n))
    t = "顺化", i = `司天${e}生中运${n}，为顺化。`;
  else if (f(e, n))
    t = "天刑", i = `司天${e}克中运${n}，为天刑。`;
  else if (d(n, e))
    t = "小逆", i = `中运${n}生司天${e}，为小逆。`;
  else if (f(n, e))
    t = "不和", i = `中运${n}克司天${e}，为不和。`;
  else
    throw new Error(`无法判定中运${n}与司天${e}的生克关系。`);
  return { kind: t, movementElement: n, sitianElement: e, basis: i };
}
function $n(n, e) {
  const t = n.element, i = e.element;
  if (t === i)
    return n.qi === "相火" && e.qi === "君火" ? {
      kind: "同气",
      fireOrder: "君位臣则顺",
      basis: "客气君火加临主气相火，二火同属火；君位臣则顺。"
    } : n.qi === "君火" && e.qi === "相火" ? {
      kind: "同气",
      fireOrder: "臣位君则逆",
      basis: "客气相火加临主气君火，二火同属火；臣位君则逆。"
    } : { kind: "同气", basis: `客气${i}与主气${t}同气。` };
  if (d(i, t))
    return { kind: "客生主", basis: `客气${i}生主气${t}。` };
  if (d(t, i))
    return { kind: "主生客", basis: `主气${t}生客气${i}。` };
  if (f(i, t))
    return { kind: "客克主", basis: `客气${i}克主气${t}。` };
  if (f(t, i))
    return { kind: "主克客", basis: `主气${t}克客气${i}。` };
  throw new Error(`无法判定主气${t}与客气${i}的生克关系。`);
}
function ln(n, e) {
  if (n === e)
    return { kind: "同气", basis: `客运${e}与主运${n}同气。` };
  if (d(e, n))
    return { kind: "客生主", basis: `客运${e}生主运${n}。` };
  if (d(n, e))
    return { kind: "主生客", basis: `主运${n}生客运${e}。` };
  if (f(e, n))
    return { kind: "客克主", basis: `客运${e}克主运${n}。` };
  if (f(n, e))
    return { kind: "主克客", basis: `主运${n}克客运${e}。` };
  throw new Error(`无法判定主运${n}与客运${e}的生克关系。`);
}
function O(n) {
  return n === "太过" ? "太" : "少";
}
function gn(n) {
  return n === "太" ? "太过" : "不及";
}
function v(n, e) {
  const t = C[n];
  return {
    element: n,
    tone: t,
    toneStrength: e,
    toneName: `${e}${t}`,
    strength: gn(e),
    climateQi: J[n]
  };
}
function mn(n, e) {
  var $;
  const t = M.indexOf(n.element);
  if (t < 0) throw new Error(`中运五行数据缺失：${n.element}`);
  const i = n.toneStrength, s = i === "太" ? "少" : "太", o = M.map(
    (g, u) => v(
      g,
      b(u - t, 2) === 0 ? i : s
    )
  ), r = nn.map((g, u) => {
    const a = en[u], m = M[b(t + u, 5)], l = o[u];
    if (!a || !l || !m)
      throw new Error(`五步主客运数据缺失：第${u + 1}步`);
    const y = u % 2 === 0 ? i : s, R = v(m, y);
    return {
      order: u + 1,
      label: g,
      startBoundary: {
        solarTerm: a.solarTerm,
        offsetDays: a.offsetDays,
        description: a.description,
        precision: "传统日期序号"
      },
      periodRule: a.periodRule,
      hostMovement: l,
      guestMovement: R,
      hostGuestRelation: ln(
        l.element,
        R.element
      ),
      guestRole: u === 0 ? "中运起点" : void 0
    };
  });
  if (e !== void 0) {
    const g = r.map(
      (a) => _(
        Y(e, a.startBoundary.solarTerm),
        a.startBoundary.offsetDays
      )
    ), u = _(Y(e + 1, "大寒"), 0);
    for (let a = 0; a < r.length; a += 1) {
      const m = g[a], l = _(a + 1 < g.length ? g[a + 1] : u, -1);
      r[a].gregorianStart = p(m), r[a].gregorianEnd = p(l);
    }
  }
  const c = ($ = r[0]) == null ? void 0 : $.guestMovement;
  if ((c == null ? void 0 : c.element) !== n.element || c.toneStrength !== n.toneStrength)
    throw new Error(`客运初运与中运不一致：${n.toneName}`);
  return r;
}
function dn(n, e, t, i) {
  const s = n[1], o = P(s), r = e.element === t.element, c = o === e.element, $ = r && c, g = e.element === i.element, u = e.yinYang === "阳" && g, a = e.yinYang === "阴" && g, m = [
    {
      name: "天符",
      matched: r,
      rule: "中运五行与司天五行相同。",
      basis: `中运为${e.element}，司天为${t.element}，${r ? "两者同气" : "两者不同气"}。`
    },
    {
      name: "岁会",
      matched: c,
      rule: "本运临本支之位：木卯、火午、土辰戌丑未、金酉、水子。",
      basis: `${s}支${o ? `本位五行为${o}` : "不属于岁会所列本位"}，中运为${e.element}，${c ? "相合" : "不相合"}。`
    },
    {
      name: "太乙天符",
      matched: $,
      rule: "同一年同时构成天符与岁会。",
      basis: `天符${r ? "成立" : "不成立"}，岁会${c ? "成立" : "不成立"}。`
    },
    {
      name: "同天符",
      matched: u,
      rule: "阳干年中运五行与在泉五行相同。",
      basis: `${e.yinYang}干年，中运为${e.element}，在泉为${i.element}，${u ? "符合" : "不符合"}同天符。`
    },
    {
      name: "同岁会",
      matched: a,
      rule: "阴干年中运五行与在泉五行相同。",
      basis: `${e.yinYang}干年，中运为${e.element}，在泉为${i.element}，${a ? "符合" : "不符合"}同岁会。`
    }
  ];
  return {
    names: m.filter((l) => l.matched).map((l) => l.name),
    tianfu: r,
    suihui: c,
    taiyiTianfu: $,
    tongTianfu: u,
    tongSuihui: a,
    facts: m,
    sourceReconciliation: { ...L }
  };
}
function hn(n, e) {
  const t = I.indexOf(n);
  if (t < 0) throw new Error(`司天气序数据缺失：${n}`);
  const i = on.map((s, o) => {
    const r = I[b(t + o - 2, 6)], c = N(tn[o]), $ = N(r);
    return {
      order: o + 1,
      label: s,
      solarTerms: [...sn[o]],
      hostQi: c,
      guestQi: $,
      hostGuestRelation: $n(c, $),
      guestRole: o === 2 ? "司天" : o === 5 ? "在泉" : void 0
    };
  });
  if (e !== void 0) {
    const s = i.map((r) => A(e, r.solarTerms[0])), o = A(e + 1, "大寒");
    for (let r = 0; r < i.length; r += 1) {
      const c = s[r], $ = r + 1 < s.length ? s[r + 1] : o;
      i[r].gregorianStart = p(c.date), i[r].gregorianEnd = p(rn($.timestamp - 1)), i[r].boundaryTime = {
        startTimestamp: c.timestamp,
        endTimestampExclusive: $.timestamp,
        startBeijing: c.beijing,
        endBeijingExclusive: $.beijing
      };
    }
  }
  return i;
}
function T(n, e, t, i) {
  const s = `${n}（${e}）`, o = `${t}（${i}）`;
  return e === i ? `${s}与${o}同气` : d(e, i) ? `${s}生${o}，${o}泄${s}` : d(i, e) ? `${o}生${s}，${s}泄${o}` : f(e, i) ? `${s}克${o}` : `${o}克${s}`;
}
function fn(n) {
  const e = n[0], t = E(e);
  return {
    stem: e,
    element: t.element,
    name: `${t.element}运`,
    tone: C[t.element],
    toneStrength: O(t.strength),
    toneName: `${O(t.strength)}${C[t.element]}`,
    yinYang: t.yinYang,
    strength: t.strength,
    basis: `${e}干化${t.element}运；${t.yinYang}干为${t.strength}，五音为${O(t.strength)}${C[t.element]}。`
  };
}
function yn(n) {
  return {
    sitianTransformation: "寅午未酉戌亥".includes(n[1]) ? "正化" : "对化",
    governance: n[0] === "甲" || n[0] === "己" ? "南政" : "北政",
    basis: [
      "司天正对化按年支区分：寅午未酉戌亥为正化，子丑卯辰巳申为对化。",
      "南北政按年干所化中运区分：甲己土运为南政，其余四运为北政。"
    ]
  };
}
function Sn(n) {
  var $, g, u;
  const e = n.input.year, t = e !== void 0 && e >= 1900 && e <= 2199 ? e : void 0, i = t === void 0 ? void 0 : n.movementSteps, s = t === void 0 ? void 0 : n.qiSteps, o = (($ = n.qiSteps[0]) == null ? void 0 : $.boundaryTime) && (s == null ? void 0 : s[0].boundaryTime), r = ((g = n.qiSteps.at(-1)) == null ? void 0 : g.boundaryTime) && ((u = s == null ? void 0 : s.at(-1)) == null ? void 0 : u.boundaryTime), c = o && r ? `${o.startBeijing}大寒节令起，至${r.endBeijingExclusive}次年大寒节令前（北京时间，按现代节气交节时刻标示）` : "大寒节令起，至次年大寒节令前";
  return [
    `年干支：${n.input.yearGanZhi}${n.input.year === void 0 ? "" : `（公历 ${n.input.year} 年对应的运气年度）`}`,
    `运气年度：${c}`,
    `岁运：${n.annualMovement.name}（${n.annualMovement.toneName}），${n.annualMovement.strength}（${n.annualMovement.yinYang}干）`,
    `司天：${n.sitian.name}`,
    `在泉：${n.zaiquan.name}`,
    `司天化令：${n.annualClassification.sitianTransformation}；南北政：${n.annualClassification.governance}`,
    `年度五行作用：${T("中运", n.annualMovement.element, `司天${n.sitian.name}`, n.sitian.element)}${n.annualRelation.kind === "同气" ? "" : `（${n.annualRelation.kind}）`}；${T("中运", n.annualMovement.element, `在泉${n.zaiquan.name}`, n.zaiquan.element)}；${T(`司天${n.sitian.name}`, n.sitian.element, `在泉${n.zaiquan.name}`, n.zaiquan.element)}`,
    ...n.annualConformities.names.length ? [`年度符会：${n.annualConformities.names.join("、")}`] : [],
    n.pathomechanism.summary,
    "五步主客运：",
    ...n.movementSteps.map((a, m) => {
      const l = i == null ? void 0 : i[m], y = a.gregorianStart && a.gregorianEnd && l ? `；公历${l.gregorianStart}至${l.gregorianEnd}` : "";
      return `${a.order}. ${a.label}（${a.periodRule}${y}）：主运${a.hostMovement.toneName}（${a.hostMovement.element}）；客运${a.guestMovement.toneName}（${a.guestMovement.element}）${a.guestRole ? `（${a.guestRole}）` : ""}；主客关系${a.hostGuestRelation.kind}${a.hostGuestRelation.kind === "同气" ? "" : `（${T(`主运${a.hostMovement.toneName}`, a.hostMovement.element, `客运${a.guestMovement.toneName}`, a.guestMovement.element)}）`}`;
    }),
    "六步主客气：",
    ...n.qiSteps.map((a, m) => {
      const l = a.boundaryTime && (s == null ? void 0 : s[m].boundaryTime), y = l ? `；现代节气交节参考（北京时间）${l.startBeijing}至${l.endBeijingExclusive}前` : "";
      return `${a.order}. ${a.label}（${a.solarTerms.join("、")}${y}）：主气${a.hostQi.name}；客气${a.guestQi.name}${a.guestRole ? `（${a.guestRole}）` : ""}；主客关系${a.hostGuestRelation.kind}${a.hostGuestRelation.kind === "同气" ? "" : `（${T(`主气${a.hostQi.name}`, a.hostQi.element, `客气${a.guestQi.name}`, a.guestQi.element)}）`}${a.hostGuestRelation.fireOrder ? `；二火加临：${a.hostGuestRelation.fireOrder}` : ""}`;
    })
  ].join(`
`);
}
function pn(n) {
  if (!n || typeof n != "object") throw new Error("五运六气输入不能为空。");
  const e = cn(n), t = e.yearGanZhi[0], i = e.yearGanZhi[1], s = z(i), o = fn(e.yearGanZhi), r = N(s[0]), c = N(s[1]), $ = e.year !== void 0 && e.year >= 1900 && e.year <= 2199 ? e.year : void 0, g = mn(o, $), u = hn(s[0], $);
  if (u[2].guestQi.name !== r.name || u[5].guestQi.name !== c.name)
    throw new Error(`客气轮转与司天在泉不一致：${e.yearGanZhi}`);
  const a = un(o.element, r.element), m = yn(e.yearGanZhi), l = dn(
    e.yearGanZhi,
    o,
    r,
    c
  ), y = K({
    annualMovement: o,
    sitian: r,
    yearGanZhi: e.yearGanZhi,
    annualConformities: l
  });
  return {
    input: e,
    calendarDateStatus: $ === void 0 ? "节令边界" : "公历日期已换算",
    annualMovement: o,
    sitian: r,
    zaiquan: c,
    annualRelation: a,
    annualClassification: m,
    annualConformities: l,
    movementSteps: g,
    qiSteps: u,
    pathomechanism: y,
    calculationChain: [
      `${e.yearGanZhi}取年干${t}、年支${i}`,
      o.basis,
      `${i}支对应${r.name}司天、${c.name}在泉`,
      a.basis,
      `年度符会逐项核验：${l.names.length ? l.names.join("、") : "五项均未形成"}`,
      `主运按木火土金水五步固定顺行，以中运${o.toneName}推定各音太少`,
      `客运以中运${o.toneName}为初运，按五行相生顺推，并依太少相生逐步交替`,
      "五步交司依次为大寒、春分后第13日、芒种后第10日、处暑后第7日、立冬后第4日",
      `客气以${r.name}落三之气，依客气次序前后轮转，${c.name}落终之气`,
      "二十四节气自大寒起按每四气一组分为六步，并逐步核验主客气五行关系"
    ],
    sources: X.map((Z) => ({ ...Z })),
    limitations: [
      "公历交司日期支持1900—2199年；其他年份按节气和传统序日表达五步、六步边界。",
      "五步交司按《运气要诀》所列传统日期序号表达，不把“节气后第几日”换算成现代精确到时分秒的交运时刻。",
      "六步主客气依《运气要诀》按节令分段；北京时间秒级数值为现代节气交节参考，并非传统六气交司时刻。",
      "结果为年度传统节律结构，不含逐日气候计算。",
      "传统运气模型不能替代地域气象资料、个人健康资料或医疗诊断。",
      "符会与气运关系按吴谦《运气要诀》通行口径核验，不延伸为疾病轻重或现实事件预测。",
      L.handling
    ]
  };
}
export {
  pn as c,
  Sn as f
};
