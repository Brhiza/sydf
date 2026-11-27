import { c as R, l as ee } from "./calendar-B2sdi6Qs.js";
import { r as ne, f as oe } from "./prompt-selection-BmH-jNex.js";
import { f as te, c as re } from "./school-algorithms-DDyF6Sar.js";
import { f as ie, b as ce } from "./situation-digest-B3lJx-Uw.js";
import "./ziwei-DHrjizXe.js";
import { b as U } from "./birth-time-B877_aEw.js";
import { a as ue } from "./defaults-Cl9WzkM4.js";
import { s as ae } from "./json-value-BssMKh1L.js";
const _ = {
  大安: {
    name: "大安",
    wuxing: "木",
    auspice: "大吉",
    book: "《大杂字万事不求人》六壬时课（1946年本）",
    poem: "大安事事昌，求财在坤方，失物去不远，宅舍保安康，行人身未动，病者主无妨，将军回田野，仔细与推详。",
    modernAdvice: "歌诀以安定、守成为主题。联系所问事项，核对已有安排及可持续推进的条件。"
  },
  留连: {
    name: "留连",
    wuxing: "水",
    auspice: "平",
    book: "《大杂字万事不求人》六壬时课（1946年本）",
    poem: "留连事难成，求谋日未明，官事只宜缓，去者未回程，失物南方见，急讨方称心，更须防口舌，人口且平平。",
    modernAdvice: "歌诀以延迟、等待及沟通为主题。联系实际进度，核对尚未明确的信息与约定。"
  },
  速喜: {
    name: "速喜",
    wuxing: "火",
    auspice: "吉",
    book: "《大杂字万事不求人》六壬时课（1946年本）",
    poem: "速喜喜来临，求财向南行，失物申未午，逢人路上寻，官事有福德，病者无祸侵，田家六畜吉，行人有信音。",
    modernAdvice: "歌诀以消息、进展与往来为主题。联系实际收到的通知、回复或安排理解相应句义。"
  },
  赤口: {
    name: "赤口",
    wuxing: "金",
    auspice: "凶",
    book: "《大杂字万事不求人》六壬时课（1946年本）",
    poem: "赤口主口舌，官非切要防，失物急去寻，行人有惊慌，鸡犬多作怪，病者出西方，更须防咒咀，恐怕染瘟癀。",
    modernAdvice: "歌诀以口舌、争议为主题。联系已有分歧，核对沟通内容、约定和事实。"
  },
  小吉: {
    name: "小吉",
    wuxing: "木",
    auspice: "小吉",
    book: "《大杂字万事不求人》六壬时课（1946年本）",
    poem: "小吉最吉昌，路上好商量，阴人来报喜，失物在坤方，行人立便至，交关甚是强，凡事皆和合，病者祷上苍。",
    modernAdvice: "歌诀以商量、往来与和合为主题。联系已有合作基础和双方意愿理解相应句义。"
  },
  空亡: {
    name: "空亡",
    wuxing: "土",
    auspice: "凶",
    book: "《大杂字万事不求人》六壬时课（1946年本）",
    poem: "空亡事不长，阴人小乖张，求财无利益，行人有灾殃，失物寻不见，官事有刑伤，病人逢暗鬼，禳解保安康。",
    modernAdvice: "歌诀以落空、难觅为主题。联系所问事项，核对实际进展、信息可靠程度与完成条件。"
  }
};
function le(e) {
  if (typeof e != "string") return [];
  const o = e.trim();
  if (!Object.hasOwn(_, o)) return [];
  const n = _[o];
  return [
    {
      book: n.book,
      chapter: "六宫歌诀",
      title: n.name,
      quote: n.poem,
      explanation: n.modernAdvice,
      condition: `五行${n.wuxing} · ${n.auspice}`
    }
  ];
}
const I = ["大安", "留连", "速喜", "赤口", "小吉", "空亡"], A = {
  大安: { deity: "青龙", element: "木", direction: "正东", yinYang: "阳", numbers: [1, 5], nature: "吉 · 稳安静止" },
  留连: { deity: "玄武", element: "土", direction: "西南/东北", yinYang: "阴", numbers: [2, 8], nature: "平迟 · 阻滞拖延" },
  速喜: { deity: "朱雀", element: "火", direction: "正南", yinYang: "阳", numbers: [3, 6], nature: "吉 · 迅速喜临" },
  赤口: { deity: "白虎", element: "金", direction: "正西", yinYang: "阴", numbers: [4, 7], nature: "凶 · 口舌争执" },
  小吉: { deity: "六合", element: "水", direction: "正北/西南", yinYang: "阳", numbers: [1, 6], nature: "吉 · 和合转畅" },
  空亡: { deity: "勾陈", element: "土", direction: "中央", yinYang: "阴", numbers: [5, 10], nature: "凶 · 落空无着" }
}, J = {
  子: "水",
  丑: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巳: "火",
  午: "火",
  未: "土",
  申: "金",
  酉: "金",
  戌: "土",
  亥: "水"
}, f = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" }, T = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
function P(e, o, n, r) {
  return e === o ? `${n}（${e}）与${r}（${o}）五行比和` : f[e] === o ? `${n}（${e}）生${r}（${o}）` : f[o] === e ? `${r}（${o}）生助${n}（${e}）` : T[e] === o ? `${n}（${e}）克${r}（${o}）` : T[o] === e ? `${r}（${o}）克制${n}（${e}）` : `${n}（${e}）与${r}（${o}）相参`;
}
function F(e) {
  return e === "大安" || e === "速喜" || e === "小吉" ? "吉" : e === "留连" ? "迟滞" : "凶阻";
}
function W(e, o) {
  return e === o ? "比和" : f[e] === o ? "生" : f[o] === e ? "被生" : T[e] === o ? "克" : "被克";
}
function se(e) {
  var L;
  const o = A[e.month], n = A[e.day], r = A[e.hour], t = (L = J[e.hourBranch]) != null ? L : "水", c = F(e.month), i = F(e.day), u = F(e.hour);
  let m;
  c === "吉" && i === "吉" && u === "吉" ? m = "全程顺畅" : c === "吉" && i !== "吉" && u === "吉" ? m = "中段波折、末宫复通" : c !== "吉" && u === "吉" ? m = "先阻后通" : c === "吉" && u !== "吉" ? m = "先顺后阻" : c !== "吉" && i === "吉" && u !== "吉" ? m = "中段暂缓、末宫再阻" : m = "全程偏阻";
  const $ = [];
  e.month === e.day && e.day === e.hour ? $.push(`三宫同落${e.month}（同象叠重）`) : (e.month === e.day && $.push(`初/中同落${e.month}`), e.day === e.hour && $.push(`中/末同落${e.day}`), e.month === e.hour && $.push(`初/末同落${e.month}`));
  const d = [o, n, r].filter((s) => s.yinYang === "阳").length, g = d === 3 ? "三宫纯阳" : d === 0 ? "三宫纯阴" : d === 2 ? "两阳一阴" : "两阴一阳", a = W(o.element, n.element), l = W(n.element, r.element), j = P(o.element, n.element, `初宫${e.month}`, `中宫${e.day}`), w = P(n.element, r.element, `中宫${e.day}`, `末宫${e.hour}`), C = P(o.element, r.element, `初宫${e.month}`, `末宫${e.hour}`);
  let h;
  a === "生" && l === "生" ? h = "连环递生（初生中、中生末，气势贯通）" : a === "被生" && l === "被生" ? h = "逆向递生（末生中、中生初，反哺回流）" : a === "比和" && l === "比和" ? h = "三宫五行同气比和" : (a === "克" || a === "被克") && (l === "克" || l === "被克") ? h = "连环克战（初、中、末两段皆见相克）" : (a === "克" || a === "被克") && (l === "生" || l === "被生" || l === "比和") ? h = "前克后和（中宫转化后趋于生扶/比和）" : (a === "生" || a === "被生" || a === "比和") && (l === "克" || l === "被克") ? h = "前和后克（末段转入相克制衡）" : h = "生比交替（无直接相克）";
  const p = r.element === t ? "体用比和" : f[t] === r.element ? "用生体" : f[r.element] === t ? "体生用" : T[r.element] === t ? "体克用" : "用克体", Y = K(r.element, t, e.hour, e.hourBranch), x = [], b = [];
  for (const [s, y] of [
    [`初宫${e.month}`, o.element],
    [`中宫${e.day}`, n.element]
  ])
    y === r.element || f[y] === r.element ? x.push(`${s}（${y}${y === r.element ? "比和" : "生"}）`) : T[y] === r.element && b.push(`${s}（${y}克）`);
  const H = [
    `三宫递进走势：初宫${e.month}（${c}）→中宫${e.day}（${i}）→末宫${e.hour}（${u}），走势定性：${m}；阴阳配比：${g}${$.length ? `；重宫：${$.join("、")}` : ""}。`,
    `三宫五行传递：${h}；初→中：${j}；中→末：${w}；初↔末照应：${C}。`,
    `体用制衡：${p}（${Y}）；初/中宫对末宫（体）生扶：${x.join("、") || "无"}；克制：${b.join("、") || "无"}。`
  ];
  return {
    trend: m,
    yinYangBalance: g,
    repeats: $,
    chainFlow: h,
    monthToHour: C,
    tiYongCode: p,
    innerSupporters: x,
    innerRestrainers: b,
    text: H.join(`
`)
  };
}
function K(e, o, n, r) {
  const t = `时支${r}（${o}）`;
  return e === o ? `时宫${n}（${e}）与${t}比和，气势相扶` : f[o] === e ? `${t}生时宫${n}（${e}），外部时势相生为用` : f[e] === o ? `时宫${n}（${e}）泄秀于${t}，主耗费心力而动` : T[e] === o ? `时宫${n}（${e}）克${t}，可成而需费力掌控` : T[o] === e ? `${t}克时宫${n}（${e}），受时势牵制须审慎` : `时宫${n}（${e}）与${t}互见`;
}
const me = ["早子时", "丑时", "寅时", "卯时", "辰时", "巳时", "午时", "未时", "申时", "酉时", "戌时", "亥时", "晚子时"], he = {
  common: [
    "大安事事昌，求财在坤方，失物去不远，宅舍保安康，行人身未动，病者主无妨，将军回田野，仔细更推详。",
    "留连事难成，求谋日未明，官事凡宜缓，去者未回程，失物南方见，急讨方心称，更须防口舌，人口且平平。",
    "速喜喜来临，求财向南行，失物申午未，逢人路上寻，官事有福德，病者无祸侵，田宅六畜吉，行人有信音。",
    "赤口主口舌，官非切宜防，失物急去寻，行人有惊慌，六畜多作怪，病者出西方，更须防咀咒，恐怕染瘟皇。",
    "小吉最吉昌，路上好商量，阴人来报喜，失物在坤方，行人立便至，交关甚是强，凡事皆和合，病者叩穷苍。",
    "空亡事不祥，阴人多乖张，求财无利益，行人有灾殃，失物寻不见，官事有刑伤，病人逢暗鬼，祈解保安康。"
  ],
  duoneng: [
    "大安时青龙主事，百事吉，失物在，行人未动。",
    "留连时玄武主事，凡事难成，求谋日未明，官事只可缓，去者未回程，失物巽上见，急讨方称情，更须防口舌，人口且平平。",
    "速喜时朱雀用事，有喜即至，行人来，公事了，失物离上可觅见。",
    "赤口时白虎用事，有口舌官灾，行人有惊，病者重，有咒咀，失物有争。",
    "小吉时六合主事，去行人至，失物坤方寻得，交关宜利。",
    "空亡时勾陈主事，求财无利，行人有灾，失物难觅，百事无成。"
  ]
};
function S(e, o) {
  return { index: e, name: I[e], verse: he[o][e] };
}
function Z(e, o, n) {
  var y;
  if (!Number.isFinite(e.getTime())) throw new Error("起课时间无效。");
  const r = ue(n == null ? void 0 : n.ziHourMode), t = (y = n == null ? void 0 : n.leapMonthMode) != null ? y : "same", c = n == null ? void 0 : n.numbers, i = new Date(e.getTime() + 480 * 60 * 1e3), u = i.getUTCHours(), m = r === "23:00" && u === 23 ? new Date(e.getTime() + 540 * 60 * 1e3) : i;
  R.fromYmdHms(i.getUTCFullYear(), i.getUTCMonth() + 1, i.getUTCDate(), u, i.getUTCMinutes(), 0);
  const $ = R.fromYmdHms(m.getUTCFullYear(), m.getUTCMonth() + 1, m.getUTCDate(), r === "23:00" && u === 23 ? 0 : u, i.getUTCMinutes(), 0);
  R.fromYmdHms(i.getUTCFullYear(), i.getUTCMonth() + 1, i.getUTCDate(), u, i.getUTCMinutes(), i.getUTCSeconds());
  const d = $.getLunarHour().getLunarDay(), g = ee(
    {
      year: i.getUTCFullYear(),
      month: i.getUTCMonth() + 1,
      day: i.getUTCDate(),
      hour: u,
      minute: i.getUTCMinutes(),
      second: i.getUTCSeconds()
    },
    {
      year: i.getUTCFullYear(),
      month: i.getUTCMonth() + 1,
      day: i.getUTCDate(),
      hour: u
    }
  ), a = Math.abs(d.getMonth()), l = d.getDay(), j = d.getMonth() < 0, w = j && (t === "next" || t === "split-15" && l > 15) ? a + 1 : a, C = u === 23 ? 12 : u === 0 ? 0 : Math.floor((u + 1) / 2), h = C % 12 + 1, p = o === "duoneng" ? 1 : 0, Y = c ? c[0] : w, x = c ? c[0] + c[1] - 1 + p : w + l - 1 + p, b = c ? c[0] + c[1] + c[2] - 2 + p : w + l + h - 2 + p, H = r === "23:00" ? "东八区晚子时（23:00）换日" : "东八区民用日零点换日", L = t === "next" ? "闰月按下一月序顺推" : t === "split-15" ? "闰月前十五日按本月、十五日后按下月" : "闰月沿用同名月序", s = {
    lunarMonth: a,
    lunarDay: l,
    hourNumber: h,
    monthCount: Y,
    dayCount: x,
    hourCount: b,
    monthPalaceIndex: (Y - 1) % 6,
    dayPalaceIndex: (x - 1) % 6,
    hourPalaceIndex: (b - 1) % 6,
    dayBoundary: H,
    leapMonthRule: L
  };
  return {
    rule: o,
    ruleLabel: o === "duoneng" ? "《多能鄙事》" : "通行掌诀",
    method: c ? "numbers" : "time",
    methodLabel: c ? "三数起课" : "时间起课",
    timestamp: e.getTime(),
    ...r !== "00:00" ? { ziHourMode: r } : {},
    ...t !== "same" ? { leapMonthMode: t } : {},
    ...c ? { numbers: c } : {},
    lunarMonth: a,
    lunarDay: l,
    isLeapMonth: j,
    hourIndex: C,
    hourLabel: me[C],
    ganzhi: g,
    calculation: s,
    sequence: {
      month: S(s.monthPalaceIndex, o),
      day: S(s.dayPalaceIndex, o),
      hour: S(s.hourPalaceIndex, o)
    },
    primary: S(s.hourPalaceIndex, o),
    palaceOrder: I.map((D, M) => S(M, o)),
    evidenceAnalysis: (() => {
      var V;
      const D = I[s.monthPalaceIndex], M = I[s.dayPalaceIndex], v = I[s.hourPalaceIndex], z = A[D], B = A[M], k = A[v], O = g.hour.slice(-1), q = (V = J[O]) != null ? V : "水", X = P(z.element, B.element, `月宫${D}`, `日宫${M}`), G = P(B.element, k.element, `日宫${M}`, `时宫${v}`), N = K(k.element, q, v, O), E = `三宫递推（月宫起因${D}［${z.nature}］→日宫过程${M}［${B.nature}］→时宫落点${v}［${k.nature}］）；${X}，${G}。`;
      return {
        source: o === "duoneng" ? "《多能鄙事》卷八·小六壬课时" : "通行俗传小六壬掌诀",
        steps: [
          { stage: "月宫", count: Y, index: s.monthPalaceIndex, palace: D, role: "日数起点" },
          { stage: "日宫", count: x, index: s.dayPalaceIndex, palace: M, role: "时辰起点" },
          { stage: "时宫", count: b, index: s.hourPalaceIndex, palace: v, role: "本次占得宫" }
        ],
        palaceDetails: {
          month: { name: D, ...z },
          day: { name: M, ...B },
          hour: { name: v, ...k }
        },
        sanGongAnalysis: {
          monthToDay: X,
          dayToHour: G,
          hourBranchElement: q,
          tiYongRelation: N,
          combinationSummary: E
        },
        limitations: [
          "月宫（初/起因）和日宫（中/过程）反映顺数轨迹，时宫（末/结果）是本次主占得宫。",
          `${H}，${L}；此为本次采用的规则。`,
          "通行掌诀与《多能鄙事》起日口径不同，不能混用。",
          "歌诀与三宫体用生克为传统分类模型，应结合问题选取句义，不能直接当作现实必然事件。",
          ...U(e.getTime()) ? [U(e.getTime())] : []
        ],
        interpretationOrder: ["确认问题和起课口径", "复核月日时三宫顺数与体用生克", "以时宫六神、方位、成数及歌诀对应问题", "列出条件与限制"]
      };
    })()
  };
}
function Te(e, o) {
  var t, c, i;
  const n = Z(new Date((t = e.divinationTime) != null ? t : o), (i = (c = e.xiaoliuren) == null ? void 0 : c.rule) != null ? i : "common", e.xiaoliuren), r = {
    title: "小六壬起课结果",
    tags: [`起课口径：${n.ruleLabel}`, `占得宫：${n.primary.name}`, `时辰：${n.hourLabel}`],
    lines: [`顺数轨迹：月宫${n.sequence.month.name}；日宫${n.sequence.day.name}；时宫${n.primary.name}`, `${n.calculation.dayBoundary}；${n.calculation.leapMonthRule}`, ...U(n.timestamp) ? [U(n.timestamp)] : []]
  };
  return { data: n, summary: r, prompt: Q(n, e.question, e.prompt, o) };
}
const $e = {
  shunshu: "六宫顺数法：按本次口径复核农历月、日、时逐宫顺数，以所得时宫回答问题。依据：本次起课所列的六宫顺数规则。",
  gongjue: "六宫歌诀法：按所问事项选取占得时宫歌诀的对应句义，形成判断。依据：本次起课所列的时宫歌诀。",
  daoliu: "道家小六壬法：兼重三宫五行生克链与起课时柱地支引动。依据：本次起课所列五行体用与时干支。"
};
function Ce(e, o, n, r) {
  const t = e && typeof e == "object" ? e : void 0;
  if (!t || !["common", "duoneng"].includes(t.rule) || typeof t.timestamp != "number" || !Number.isFinite(t.timestamp)) throw new Error("小六壬盘面缺少起课时间或口径。");
  const c = Z(new Date(t.timestamp), t.rule, {
    ...t.ziHourMode ? { ziHourMode: t.ziHourMode } : {},
    ...t.leapMonthMode ? { leapMonthMode: t.leapMonthMode } : {},
    ...t.numbers ? { numbers: t.numbers } : {}
  }), i = ["ruleLabel", "method", "methodLabel", "lunarMonth", "lunarDay", "isLeapMonth", "hourIndex", "hourLabel", "ganzhi", "calculation", "sequence", "primary", "palaceOrder"];
  for (const u of i) if (!ae(t[u], c[u])) throw new Error(`小六壬盘面 ${u} 与起课时间或口径不一致。`);
  return Q(c, o, n, r);
}
function Q(e, o, n, r) {
  const t = ne("xiaoliuren", n), c = oe(n == null ? void 0 : n.schools, $e, {
    heading: "断法",
    multiNote: "多口径合参：分别依据各口径判断，再比较共同点、分歧与对应盘面依据。"
  }), i = n != null && n.includeClassics ? ie(le(e.primary.name), "典籍片段") : "", u = e.evidenceAnalysis.palaceDetails.hour, m = e.evidenceAnalysis.sanGongAnalysis, $ = se({
    month: e.evidenceAnalysis.palaceDetails.month.name,
    day: e.evidenceAnalysis.palaceDetails.day.name,
    hour: e.evidenceAnalysis.palaceDetails.hour.name,
    hourBranch: e.ganzhi.hour.slice(-1)
  }), d = e.numbers ? `起课方式：三数起课（${e.numbers.join("、")}）；` : "", g = ce("xiaoliuren", e, o);
  return { text: [
    `【传统依据】
按${e.ruleLabel}的月、日、时逐宫顺数；时宫是本次主占得宫，兼看月日时三宫（起因→过程→落点）生克与时支体用关系。`,
    g.length ? `【局势要点】
${g.join(`
`)}` : "",
    `【时间】
起课：${new Date(e.timestamp).toISOString()}；提示词时间：${r}；历法时区 UTC+08:00。`,
    `【占卜资料】
${d}农历${e.isLeapMonth ? "闰" : ""}${e.lunarMonth}月${e.lunarDay}日，${e.hourLabel}；干支：${Object.values(e.ganzhi).join(" ")}。
月宫（初/起因）：${e.sequence.month.name}（${e.evidenceAnalysis.palaceDetails.month.deity}、${e.evidenceAnalysis.palaceDetails.month.element}）；日宫（中/过程）：${e.sequence.day.name}（${e.evidenceAnalysis.palaceDetails.day.deity}、${e.evidenceAnalysis.palaceDetails.day.element}）；时宫（末/主占）：${e.primary.name}（${u.deity}、${u.direction}、${u.yinYang}${u.element}、成数 ${u.numbers.join("/")}）。
占得宫歌诀：${e.primary.verse}
历法口径：${e.calculation.dayBoundary}；${e.calculation.leapMonthRule}。`,
    `【三宫与体用生克】
${m.combinationSummary}
体用关系：${m.tiYongRelation}。`,
    `【三宫递进与体用制衡关系】
${$.text}`,
    U(e.timestamp) ? `【历法差异】
${U(e.timestamp)}` : "",
    t ? `【解读选择】
${t.section}` : "",
    te(re(e, n == null ? void 0 : n.schools)),
    c,
    n != null && n.includeClassics ? `【经典依据】
《多能鄙事》卷八·小六壬课时记载了月下起日、日上起时的六宫递推；应结合本次选择的口径。` : "",
    i,
    `【任务】
围绕问题，以时宫及其歌诀为主，结合顺数过程解释传统取象；区分现实事实、成立条件与适用边界，不把歌诀直接当作确定事件。${t ? `
${t.task}` : ""}`,
    `【问题】
${o}`
  ].filter(Boolean).join(`

`) };
}
export {
  se as analyzeXiaoliurenRelations,
  Te as calculateXiaoliuren,
  Ce as promptForXiaoliuren
};
