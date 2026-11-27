import { s as Ie } from "./json-value-BssMKh1L.js";
import { r as he, a as Q, h as V, g as W, f as pe, e as Ee, c as je, d as ve } from "./civil-time-2-bieQ7Z.js";
import { r as Ce, c as Ge } from "./birth-time-B877_aEw.js";
import { d as X, g as $e, c as ze, r as H } from "./qimen-reference-l7At11b_.js";
import { z as xe, $ as Me, b as Se, S as ke, w as Fe, r as Ne } from "./calendar-B2sdi6Qs.js";
import { u as B, v as ye, i as Re, f as Ze, h as Ye, b as Le, w as ie, x as se } from "./situation-digest-B3lJx-Uw.js";
import { c as Ae, b as Ue, a as Oe, s as Be } from "./luck-BjviQpFh.js";
import "./ziwei-DHrjizXe.js";
import { i as We } from "./fortune-scope-Dc5KvWtc.js";
const Qe = ["career", "wealth", "marriage", "health", "academic", "relocation", "family", "children", "partnership"];
function _e(e) {
  var T, p;
  const n = [], t = {
    year: ["表外在社会名位、长辈福荫、名声根基与时代大势", "表先天祖业沉淀、内在家族根基与深层心理安全感"],
    day: ["求测者本人显性行藏、心智精力与中年主要作为", "本人内心隐秘居所、精神寄托与底层支撑"],
    hour: ["晚景运势、具体事业产出、下属晚辈及事态最终归宿", "晚运蓄势储备与底层执行承载"]
  }, a = { year: "年", day: "日", hour: "时" }, r = (s) => {
    const S = e.ganzhi[s], m = S[0], o = m === "甲" ? X(S) : m, l = m === "甲" ? `甲(遁${o})` : m, P = m === "甲" ? `甲木遁${o}` : m;
    for (const E of e.jiuGongGe) for (const y of ["tianPan", "diPan"])
      (y === "tianPan" ? E.tianPan.stem === o || E.tianPan.companionStem === o : E.diPan.stem === o) && n.push({
        markerType: `${s}Stem`,
        value: l,
        palace: E.gong,
        palaceName: E.name,
        layer: y,
        traditionalSignificance: `${a[s]}干${y === "tianPan" ? "天" : "地"}盘落宫（${P}）：${t[s][y === "tianPan" ? 0 : 1]}`
      });
  };
  r("year");
  const f = e.ganzhi.year[1], c = B[f];
  if (c) {
    const s = (p = (T = e.jiuGongGe.find((S) => S.gong === c)) == null ? void 0 : T.name) != null ? p : `${c}宫`;
    n.push({ markerType: "yearBranch", value: f, palace: c, palaceName: s, layer: "baseGong", traditionalSignificance: `年支本宫（${f}在${s}）：身体元气与先天命基之寄托本原` });
  }
  r("day"), r("hour");
  const d = e.jiuGongGe.find((s) => ye(s, e.zhiFu));
  d && n.push({ markerType: "zhiFuStar", value: e.zhiFu, palace: d.gong, palaceName: d.name, layer: "tianPan", traditionalSignificance: `值符星落宫（${e.zhiFu}）：一身大纲领，时代机遇与贵人庇佑之枢纽` });
  const w = e.jiuGongGe.find((s) => s.renPan.door === e.zhiShi);
  w && n.push({ markerType: "zhiShiDoor", value: e.zhiShi, palace: w.gong, palaceName: w.name, layer: "renPan", traditionalSignificance: `值使门落宫（${e.zhiShi}）：人事具体权柄、行动落地与办事主宰` });
  const $ = e.jiuGongGe.find((s) => s.tianPan.companionStem);
  return $ != null && $.tianPan.companionStem && n.push({ markerType: "companionStem", value: $.tianPan.companionStem, palace: $.gong, palaceName: $.name, layer: "tianPan", traditionalSignificance: `天禽寄宫携干（${$.tianPan.companionStem}）：中五厚土兼化之隐性能量` }), n;
}
const oe = xe, re = ["木", "火", "土", "金", "水"];
function He(e, n) {
  var r, f;
  const t = re.indexOf((r = oe[e]) != null ? r : "土"), a = re.indexOf((f = oe[n]) != null ? f : "土");
  return ["兄弟", "子息", "妻财", "官鬼", "父母"][(a - t + 5) % 5];
}
function Je(e, n) {
  var a, r, f;
  const t = [];
  e.renPan.door && t.push(`人盘${e.renPan.door}`), e.shenPan.god && t.push(`神盘${e.shenPan.god}`), e.tianPan.star && t.push(`天盘${e.tianPan.star}`), t.push(`干组合: ${e.tianPan.stem}+${e.diPan.stem}`), (a = n.voidPalaces) != null && a.some((c) => c.palace === e.gong) && t.push("临旬空"), ((r = n.horseStar) == null ? void 0 : r.palace) === e.gong && t.push("临驿马");
  for (const c of (f = n.classicPatterns) != null ? f : []) c.palaces.includes(e.gong) && t.push(`格局:${c.name}(${c.type === "good" ? "吉" : c.type === "bad" ? "凶" : "平"})`);
  return t;
}
function qe(e, n, t) {
  var m;
  const a = (o) => {
    var l;
    return (l = e.jiuGongGe.find((P) => P.renPan.door === o)) == null ? void 0 : l.gong;
  }, r = (o) => e.jiuGongGe.filter((l) => l.shenPan.god === o).map((l) => l.gong), f = (o) => {
    var l;
    return (l = e.jiuGongGe.find((P) => P.tianPan.star === o)) == null ? void 0 : l.gong;
  }, c = (o) => e.jiuGongGe.filter((l) => l.tianPan.stem === o || l.tianPan.companionStem === o).map((l) => l.gong), d = { 父母: [], 子息: [], 兄弟: [], 官鬼: [], 妻财: [] }, w = e.ganzhi.year[0];
  for (const o of e.jiuGongGe) for (const l of [o.tianPan.stem, o.tianPan.companionStem]) if (l) {
    const P = d[He(w, l)];
    P.includes(o.gong) || P.push(o.gong);
  }
  const $ = (o, l, P, E, y) => {
    const u = [...new Set(P.filter((D) => D !== void 0))], g = [...new Set(E.filter((D) => D !== void 0 && !u.includes(D)))], h = u.flatMap((D) => {
      const b = e.jiuGongGe.find((I) => I.gong === D);
      return b ? [`${b.name}: ${Je(b, e).join("，")}`] : [];
    });
    return { topic: o, topicName: l, primaryPalaces: u, secondaryPalaces: g, basis: y, patternSummary: h };
  }, T = n === "male" ? [...d.妻财, ...c("乙")] : n === "female" ? [...d.官鬼, ...c("庚")] : [...d.妻财, ...d.官鬼, ...c("乙"), ...c("庚")], p = "《统宗》六合专司媒约婚姻，男取我克之妻财、女取克我之官鬼，乙庚为阴阳夫妇正配，休门司家庭" + (n ? "" : "；未指定性别，保留两种取法供分别核验"), s = $("marriage", "婚恋配偶", [...r("六合"), ...T], [a("休门"), ...n === "female" ? c("乙") : n === "male" ? c("庚") : []], p);
  n || (s.alternatives = ["male", "female"].map((o) => {
    const l = $("marriage", "婚恋配偶", [...r("六合"), ...o === "male" ? d.妻财 : d.官鬼, ...c(o === "male" ? "乙" : "庚")], [a("休门"), ...c(o === "male" ? "庚" : "乙")], p);
    return { rule: o, primaryPalaces: l.primaryPalaces, secondaryPalaces: l.secondaryPalaces };
  }));
  const S = [
    $("career", "事业官禄", [a("开门"), ...r("值符"), ...d.官鬼], [a("景门"), ...r("九天")], "《统宗》开门专司官爵仕途，值符为百官尊长，克我者官鬼司名权威柄，景门司文书名望"),
    $("wealth", "资产财帛", [a("生门"), ...c("戊"), ...d.妻财], [...r("九地"), ...r("玄武")], "《统宗》生门专司财帛产业，甲子戊为青龙钱财资本，我克者妻财司日常资产，九地主储蓄"),
    s,
    $("health", "身体疾厄", [f("天芮"), a("死门"), ...d.官鬼], [a("伤门")], "《统宗》天芮星为疾病根源病灶，死门主气机滞塞，克我者官鬼疾厄司病患侵袭，伤门司外伤手术"),
    $("academic", "学业进修", [...d.父母, f("天辅"), a("景门"), ...c("丁")], r("九天"), "《统宗》生我者父母司学业文凭庇荫，天辅为文曲导师，景门司试卷考选，丁奇为文书玉印"),
    $("relocation", "居所差旅", [(m = e.horseStar) == null ? void 0 : m.palace, ...r("九天"), a("开门")], [a("伤门"), a("杜门")], "《烟波钓叟歌》天马为动应之神，九天主升迁远行迁徙，开门司通达，伤门司车马动迁"),
    $("family", "原生家庭", [...d.父母, a("休门")], e.jiuGongGe.filter((o) => o.tianPan.stem === w).map((o) => o.gong), "《统宗》生我者为父母长辈，年干为宗族根基，休门为宅舍庇护之宫"),
    $("children", "晚辈后嗣", [...d.子息, ...e.jiuGongGe.filter((o) => o.tianPan.stem === e.ganzhi.hour[0]).map((o) => o.gong)], [a("生门")], "《统宗》我生者子息司晚辈团队，时干司晚运终局与具体事态产出"),
    $("partnership", "合伙合作", [...d.兄弟, ...r("六合")], [a("开门")], "《统宗》比肩者兄弟司同侪伙伴与合伙人，六合主契约协议合作共事")
  ];
  return t != null && t.length ? S.filter((o) => t.includes(o.topic)) : S;
}
const ce = (e) => String(e).padStart(2, "0"), be = (e, n, t) => `${String(e).padStart(4, "0")}-${ce(n)}-${ce(t)}`;
function le(e, n) {
  const t = e.year + n;
  if (t < 1 || t > 9999) throw new RangeError("阶段日期超出支持的公历年份。");
  const a = t % 4 === 0 && (t % 100 !== 0 || t % 400 === 0), r = e.month === 2 ? a ? 29 : 28 : [4, 6, 9, 11].includes(e.month) ? 30 : 31;
  return be(t, e.month, Math.min(e.day, r));
}
function Ke(e) {
  const [n, t, a] = e.split("-").map(Number), r = new Date(Q(n, t - 1, a) - 864e5);
  return be(r.getUTCFullYear(), r.getUTCMonth() + 1, r.getUTCDate());
}
function Ve(e) {
  var t, a;
  const n = e.birthCivilDate;
  if (he({ ...n, timeZoneId: e.clockStandard === "true-solar" ? void 0 : e.timeZoneId, timezone: (t = e.timezone) != null ? t : e.timeZoneId && e.clockStandard !== "true-solar" ? void 0 : 8 }), e.policy.anchorRule === "lunarNewYear") {
    const r = Me.fromYear(n.year).getFirstMonth().getFirstDay().getSolarDay();
    return { ...n, year: r.getYear(), month: r.getMonth(), day: r.getDay() };
  }
  if (e.policy.anchorRule === "solarTermBoundary") {
    const r = Se.fromName(n.year, "立春").getJulianDay().getSolarTime(), f = new Date(Q(r.getYear(), r.getMonth() - 1, r.getDay(), r.getHour() - 8, r.getMinute(), r.getSecond())), c = e.timeZoneId ? V(f, e.timeZoneId) : (a = e.timezone) != null ? a : 8, d = W(f, c);
    return { ...n, year: d.year, month: d.month, day: d.day };
  }
  return n;
}
function Xe(e, n) {
  var $, T, p;
  const t = e.jiuGongGe.find((s) => s.gong === n);
  if (!t) throw new Error(`终身局缺少${n}宫。`);
  const a = [], r = [], f = { 开门: "对外事务与开通", 休门: "休养与交流", 生门: "生发与经营" }, c = { 死门: "收束与停滞", 伤门: "冲突与损耗", 惊门: "突发变化与言语争议" }, d = t.renPan.door, w = t.shenPan.god;
  f[d] ? a.push(`临${d}，传统门象对应${f[d]}`) : c[d] ? r.push(`临${d}，传统门象涉及${c[d]}`) : d === "杜门" ? r.push("临杜门，传统门象涉及闭藏与专注") : d === "景门" && a.push("临景门，传统门象涉及文书、呈现与声誉议题"), ["值符", "太阴", "六合", "九天", "九地"].includes(w) ? a.push(`临${w}，传统神象对应助力与协同线索`) : ["白虎", "螣蛇", "玄武"].includes(w) && r.push(`临${w}，传统神象涉及阻力或变动议题`), ($ = e.voidPalaces) != null && $.some((s) => s.palace === n) && r.push("宫逢旬空，该宫议题须待出空、填实或冲实之期方能兑现"), ((T = e.horseStar) == null ? void 0 : T.palace) === n && a.push("临驿马星，传统取象涉及移动与变化");
  for (const s of (p = e.classicPatterns) != null ? p : []) s.palaces.includes(n) && (s.type === "good" && a.push(`成吉格「${s.name}」：${s.summary}`), s.type === "bad" && r.push(`逢凶格「${s.name}」：${s.summary}`));
  return { support: a, constraints: r };
}
function et(e, n) {
  var w, $, T, p;
  const { policy: t } = n;
  if (!["pillarFourLimits", "palaceWalk", "fushiAlternating"].includes(t.model)) throw new Error("未知终身局分运模型。");
  if (t.anchorRule && !["birthInstant", "solarTermBoundary", "lunarNewYear"].includes(t.anchorRule)) throw new Error("未知阶段日期锚点。");
  if (t.ageSystem && !["fullYears", "nominalAge"].includes(t.ageSystem)) throw new Error("未知年龄口径。");
  if (t.yearsPerStage !== void 0 && t.model !== "palaceWalk") throw new Error("仅九宫巡行支持设置每阶段年数。");
  if (t.model === "palaceWalk" && !n.gender) throw new Error("九宫巡行顺逆须指定性别取法。");
  const a = (w = t.yearsPerStage) != null ? w : 10;
  if (t.model === "palaceWalk" && (!Number.isInteger(a) || a < 1 || a > 100)) throw new Error("九宫巡行每阶段年数须为 1 至 100 的整数。");
  const r = Ve(n), f = t.ageSystem === "nominalAge" ? 1 : 0, c = (s) => {
    var S, m;
    return (m = (S = e.jiuGongGe.find((o) => o.gong === s)) == null ? void 0 : S.name) != null ? m : `${s}宫`;
  }, d = [];
  if (t.model === "pillarFourLimits") {
    const s = [e.ganzhi.year, e.ganzhi.month, e.ganzhi.day, e.ganzhi.hour], S = s.map((y) => {
      const u = y[0] === "甲" ? X(y) : y[0];
      return e.jiuGongGe.filter((g) => g.tianPan.stem === u || g.tianPan.companionStem === u || g.diPan.stem === u).map((g) => g.gong);
    }), m = (y, u) => {
      u && !S[y].includes(u) && S[y].push(u);
    };
    m(0, B[s[0][1]]), m(1, B[s[1][1]]), m(3, ($ = e.jiuGongGe.find((y) => y.renPan.door === e.zhiShi)) == null ? void 0 : $.gong);
    const o = ["初限·早年阶段", "中前限·青年阶段", "中后限·中年阶段", "末限·晚年阶段"], l = ["年柱主限：以年干、年支落宫观察早年家庭与学习议题。", "月柱主限：以月干、月支落宫观察青年阶段的交往与事务发展。", "日柱主限：以日干落宫观察中年阶段的个人事务。", "时柱主限：以时干及值使门落宫观察晚年阶段议题。"], P = [[`年干${s[0][0]}`, `年支${s[0][1]}`], [`月干${s[1][0]}`, `月支${s[1][1]}`], [`日干${s[2][0]}`], [`时干${s[3][0]}`, `值使${e.zhiShi}`]], E = [0, 17, 33, 49, 81];
    for (let y = 0; y < 4; y++) d.push({ title: o[y], start: E[y], end: E[y + 1] - 1, palaces: S[y], markers: P[y], theme: l[y], limitation: "四柱分限只反映人生不同年龄主干阶段的能量倾向与宏观节奏，不代表具体某一年的必然事件。" });
  } else if (t.model === "palaceWalk") {
    const s = ["甲", "丙", "戊", "庚", "壬"].includes(e.ganzhi.year[0]), m = (n.gender === "female" ? !s : s) ? [1, 8, 3, 4, 9, 2, 7, 6] : [1, 6, 7, 2, 9, 4, 3, 8], o = m.indexOf(B[e.ganzhi.year[1]]);
    if (o < 0) throw new Error("无法定位年支的九宫巡行起点。");
    for (let l = 0; l < 9; l++) {
      const P = m[(o + l) % m.length];
      d.push({ title: `行限第${l + 1}步（${c(P)}）`, start: l * a, end: (l + 1) * a - 1, palaces: [P], markers: [`行限临${c(P)}`], theme: `九宫巡行运限：当值${c(P)}，能量由该宫门星神干及奇仪克应主导。`, limitation: "九宫巡行阶段卡依据洛书运限流布生成；外圈八宫循环，九个阶段中首宫会再次出现，需结合流年动态合参。" });
    }
  } else {
    const s = (T = e.jiuGongGe.find((m) => ye(m, e.zhiFu))) == null ? void 0 : T.gong, S = (p = e.jiuGongGe.find((m) => m.renPan.door === e.zhiShi)) == null ? void 0 : p.gong;
    if (!s || !S) throw new Error("终身局无法定位值符星或值使门。");
    for (let m = 0; m < 8; m++) {
      const o = m % 2 === 0 ? s : S, l = m % 2 === 0 ? "值符星" : "值使门";
      d.push({ title: `符使交替第${m + 1}段`, start: m * 10, end: (m + 1) * 10 - 1, palaces: [o], markers: [`${l}${m % 2 === 0 ? e.zhiFu : e.zhiShi}`], theme: `符使交替十年分段：第${m + 1}段由${c(o)}的${l}气机作为阶段观察入口。`, limitation: "本模型是值符宫与值使宫交替的十年分段；不等同于《奇门遁甲统宗》的六爻运限，也不表示真实卦爻推演。" });
    }
  }
  return d.map((s, S) => {
    const m = s.palaces.map((o) => Xe(e, o));
    return {
      stageIndex: S,
      title: s.title,
      ageStart: s.start + f,
      ageEnd: s.end + f,
      calendarStart: le(r, s.start),
      calendarEnd: Ke(le(r, s.end + 1)),
      dominantPalaces: s.palaces.map((o) => ({ palace: o, name: c(o) })),
      associatedMarkers: s.markers,
      stageTheme: s.theme,
      supportFacts: [...new Set(m.flatMap((o) => o.support))],
      constraintFacts: [...new Set(m.flatMap((o) => o.constraints))],
      limitations: [s.limitation]
    };
  });
}
function tt(e, n) {
  var s, S;
  if (!Number.isSafeInteger(n.birthTimestamp) || n.birthTimestamp % 1e3 !== 0 || !Number.isFinite(new Date(n.birthTimestamp).getTime())) throw new Error("十年大运须提供整秒的有效出生瞬时。");
  if (n.gender !== "male" && n.gender !== "female") throw new Error("十年干支大运需要提供性别，以确定顺逆行。");
  if (n.ageSystem && !["fullYears", "nominalAge"].includes(n.ageSystem)) throw new Error("未知年龄口径。");
  if (e.scope !== "hour" || ((S = (s = e.timeContext) == null ? void 0 : s.referenceTimestamp) != null ? S : e.timestamp) !== n.birthTimestamp) throw new Error("本命时局与出生瞬时不一致。");
  const t = Ae(n.birthTimestamp, n.gender), { birth: a, firstTimestamp: r } = t;
  if (n.timeZoneId && n.timezone !== void 0 && Math.abs(V(new Date(n.birthTimestamp), n.timeZoneId) - n.timezone) > 1e-6) throw new Error("出生时固定偏移与 IANA 时区不一致。");
  const f = (m) => {
    var o;
    return n.timeZoneId ? V(new Date(m), n.timeZoneId) : (o = n.timezone) != null ? o : 8;
  }, c = (m) => {
    const o = f(m);
    return pe(W(new Date(m), o)) + Ee(o);
  }, d = {
    direction: t.direction,
    startDateTime: c(r),
    startAge: t.startAge,
    rule: "八字交节起运配合奇门本命宫定位：以真实出生瞬间按东八区历法计算，真太阳时修正用于本命盘日时坐标；阳男阴女顺行、阴男阳女逆行，顺取后一节、逆取前一节，三日折一年；从月柱顺逆排干支，每运十年，交运区间含起点而不含终点。",
    mapping: "大运天干分别查本命天盘干（含寄干）与地盘干，甲按本运旬首遁仪定位；地支按后天八卦地支宫定位。各层分别列证，结合问题取用。"
  }, w = n.ageSystem === "nominalAge" ? 1 : 0, $ = (m) => {
    const o = Ue(m).year, l = o - a.year;
    return l - (m < Oe(Be(a, l)) ? 1 : 0) + w;
  }, T = [], p = (m, o, l, P) => {
    var u, g;
    if (m >= o) return;
    const E = [], y = /* @__PURE__ */ new Set();
    if (l) {
      const h = l[0] === "甲" ? X(l) : l[0], D = `运干${l[0]}${l[0] === "甲" ? `遁${h}` : ""}`;
      for (const I of e.jiuGongGe)
        (I.tianPan.stem === h || I.tianPan.companionStem === h) && (E.push(`${D}：天盘${I.name}${I.tianPan.companionStem === h ? "（寄干）" : ""}`), y.add(I.gong)), I.diPan.stem === h && (E.push(`${D}：地盘${I.name}`), y.add(I.gong));
      const b = B[l[1]];
      if (!b) throw new Error(`无法定位运支${l[1]}。`);
      y.add(b), E.push(`运支${l[1]}：后天卦宫${(g = (u = e.jiuGongGe.find((I) => I.gong === b)) == null ? void 0 : u.name) != null ? g : `${b}宫`}`);
    }
    T.push({
      stageIndex: T.length,
      title: l ? `第${P}步·${l}大运` : "童限·起运前",
      ageStart: $(m),
      ageEnd: $(o - 1),
      calendarStart: c(m).slice(0, 10),
      calendarEnd: c(o - 1).slice(0, 10),
      startDateTime: c(m),
      endDateTimeExclusive: c(o),
      ...l ? { ganzhi: l } : {},
      dominantPalaces: [...y].map((h) => {
        var D, b;
        return { palace: h, name: (b = (D = e.jiuGongGe.find((I) => I.gong === h)) == null ? void 0 : D.name) != null ? b : `${h}宫` };
      }),
      associatedMarkers: E,
      stageTheme: l ? `以${l}运干支的分层定位，结合本命门、星、神、格局及流年判断本运。` : "以本命局与对应流年观察早年成长。",
      supportFacts: [],
      constraintFacts: [],
      limitations: []
    });
  };
  p(n.birthTimestamp, r);
  for (const m of t.cycles) p(m.startTimestamp, m.endTimestamp, m.ganZhi, m.index + 1);
  return { stages: T, basis: d };
}
const q = 36e5, we = 24 * q, te = { 子: "午", 丑: "未", 寅: "申", 卯: "酉", 辰: "戌", 巳: "亥", 午: "子", 未: "丑", 申: "寅", 酉: "卯", 戌: "辰", 亥: "巳" }, nt = { 寅: 3, 卯: 5, 辰: 7, 巳: 9, 午: 11, 未: 13, 申: 15, 酉: 17, 戌: 19, 亥: 21, 子: 23, 丑: 1 }, me = (e) => String(e).padStart(2, "0"), Te = (e, n, t) => `${String(e).padStart(4, "0")}-${me(n)}-${me(t)}`;
function de(e) {
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e);
  if (!n) throw new Error("动态日期须为 YYYY-MM-DD。");
  const t = Number(n[1]), a = Number(n[2]), r = Number(n[3]), f = Q(t, a - 1, r), c = new Date(f);
  if (t < 1900 || t > 2200 || c.getUTCFullYear() !== t || c.getUTCMonth() + 1 !== a || c.getUTCDate() !== r) throw new Error("动态日期须为 1900 至 2200 年的有效公历日。");
  return { year: t, month: a, day: r, stamp: f };
}
function ge(e, n) {
  const t = Se.fromIndex(e, n).getJulianDay().getSolarTime();
  return Q(t.getYear(), t.getMonth() - 1, t.getDay(), t.getHour() - 8, t.getMinute(), t.getSecond());
}
const ue = /* @__PURE__ */ new WeakMap();
function K(e, n) {
  let t = n.timezone;
  if (n.timeZoneId) {
    let a = ue.get(n);
    a || (a = je(n.timeZoneId), ue.set(n, a)), t = a(e);
  }
  if (!Number.isInteger(t * 60) || t < -12 || t > 14) throw new Error("动态扫描仅支持整分钟 UTC 偏移。");
  return t;
}
function ne(e, n) {
  return W(new Date(e), K(e, n));
}
function ae(e, n) {
  const t = ne(e, n);
  return Te(t.year, t.month, t.day);
}
function J(e, n) {
  return ve({ ...e, timezone: n.timeZoneId ? void 0 : n.timezone, timeZoneId: n.timeZoneId }).utcTimestamp;
}
function at(e, n) {
  const t = new Date(e + n * we);
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() };
}
function it(e, n, t) {
  return e.filter((a) => "startDateTime" in a && a.startDateTime && "endDateTimeExclusive" in a && a.endDateTimeExclusive ? Date.parse(a.startDateTime) <= n && n < Date.parse(a.endDateTimeExclusive) : a.calendarStart <= t && t <= a.calendarEnd).map((a) => a.stageIndex);
}
function st(e, n) {
  return e.filter((t) => t.calendarStart <= n && n <= t.calendarEnd).map((t) => t.stageIndex);
}
function ot(e, n, t, a) {
  const r = ae(n, a), f = ae(t - 1, a);
  return e.filter((c) => "startDateTime" in c && c.startDateTime && "endDateTimeExclusive" in c && c.endDateTimeExclusive ? Date.parse(c.startDateTime) < t && Date.parse(c.endDateTimeExclusive) > n : c.calendarStart <= f && c.calendarEnd >= r).map((c) => c.stageIndex);
}
function rt(e, n, t, a) {
  var S, m, o, l, P, E, y;
  const r = de(t.startDate), f = de(t.endDate);
  if (r.stamp > f.stamp) throw new Error("动态结束日期不能早于起始日期。");
  if (f.year > r.year + 30) throw new Error("动态范围最多支持连续 31 个年份。");
  if (a.timeZoneId) K(r.stamp, a);
  else if (!Number.isFinite(a.timezone) || a.timezone < -12 || a.timezone > 14) throw new Error("动态扫描时区无效。");
  const c = [];
  let d, w;
  const $ = J(r, a), T = J(at(f.stamp, 1), a), p = (u) => {
    var g, h;
    return (h = (g = e.jiuGongGe.find((D) => D.gong === u)) == null ? void 0 : g.name) != null ? h : `${u}宫`;
  };
  for (let u = r.year; u <= f.year; u++) {
    const g = J({ year: u, month: 1, day: 1 }, a), h = J({ year: u + 1, month: 1, day: 1 }, a), D = ge(u, 3);
    for (const [b, I, v, N] of [[u - 1, "立春前", g, D], [u, "立春后", D, h]]) {
      const Y = Math.max(v, $), C = Math.min(N, T);
      if (Y >= C) continue;
      if (b < 1900 || b > 2200) throw new Error(`动态流年 ${b} 超出年盘支持范围。`);
      if (d !== b || !w) {
        const Z = Q(b, 5, 15, 12), ee = K(Z, a);
        w = $e(new Date(Z), e.method, "year", "chaibu", void 0, ee * 60, a.timeZoneId, { evidence: !1, seasonality: !1 }), d = b;
      }
      const R = w, G = R.ganzhi.year, j = G[1], k = B[j], U = e.jiuGongGe.find((Z) => Z.gong === k);
      if (!U) throw new Error("流年太岁宫在本命盘中不存在。");
      const _ = [`${G}太岁落${p(k)}；本命宫门${U.renPan.door || "无"}、星${U.tianPan.star || "无"}、神${U.shenPan.god || "无"}。`], A = [], i = [], F = {
        生门: { topics: ["wealth"], fact: "太岁临本命生门，传统门象关联生发与经营。" },
        开门: { topics: ["career"], fact: "太岁临本命开门，传统门象关联对外事务与启动。" },
        休门: { topics: ["family", "marriage"], fact: "太岁临本命休门，传统门象关联休养、交流与家庭议题。" },
        死门: { topics: ["health"], fact: "太岁临本命死门，传统门象涉及收束与停滞。", constraint: !0 },
        伤门: { topics: ["relocation"], fact: "太岁临本命伤门，传统门象涉及冲突、损耗与迁动议题。", constraint: !0 },
        景门: { topics: ["academic", "career"], fact: "太岁临本命景门，传统门象涉及文书、呈现与声誉议题。" },
        杜门: { topics: ["career"], fact: "太岁临本命杜门，传统门象涉及闭藏与专注。", constraint: !0 },
        惊门: { topics: ["career"], fact: "太岁临本命惊门，传统门象涉及突发变化与言语争议。", constraint: !0 }
      }[U.renPan.door], z = new Set((S = F == null ? void 0 : F.topics) != null ? S : ["career"]);
      F && (F.constraint ? i : A).push(F.fact), U.shenPan.god === "六合" && (z.add("marriage"), z.add("partnership"), A.push("太岁宫同见六合，传统神象关联合作与协调。")), (m = e.voidBranches) != null && m.includes(j) && A.push(`流年支${j}同本命旬空，形成填实条件。`), ((o = e.horseStar) == null ? void 0 : o.branch) === j && (z.add("relocation"), A.push(`流年支${j}同本命驿马，传统取象涉及迁动。`)), e.horseStar && te[e.horseStar.branch] === j && (z.add("relocation"), A.push(`流年支${j}冲本命驿马${e.horseStar.branch}，传统取象涉及迁动。`));
      for (const Z of (l = R.classicPatterns) != null ? l : []) Z.palaces.includes(k) && (Z.type === "good" && A.push(`年盘吉格「${Z.name}」命中太岁宫。`), Z.type === "bad" && i.push(`年盘凶格「${Z.name}」命中太岁宫。`));
      c.push({ kind: "annual", label: `${u}年${I}（${G}）`, stageIndices: ot(n, Y, C, a), interval: { startTimestamp: Y, endTimestamp: C, endExclusive: !0 }, flowYear: G, branch: j, palace: k, details: _, supports: A, constraints: i, topics: [...z] });
      const M = te[j], L = nt[M], O = ge(M === "丑" ? b + 1 : b, L);
      if (O >= Y && O < C) {
        const Z = ae(O, a), ee = pe(ne(O, a));
        c.push({ kind: "month-clash", label: `${M}月建交节与${G}年支相冲`, timestamp: O, dateTime: ee, stageIndices: it(n, O, Z), flowYear: G, branch: M, palace: B[M], details: [`${M}月建与${j}年支相冲，落${p(B[M])}；交节以实际瞬时定位。`], supports: [], constraints: [] });
      }
    }
  }
  const s = /* @__PURE__ */ new Map();
  for (let u = r.stamp; u <= f.stamp; u += we) {
    const g = new Date(u), h = g.getUTCFullYear(), D = g.getUTCMonth() + 1, b = g.getUTCDate(), I = Te(h, D, b);
    if (a.timeZoneId) {
      const C = u + 12 * q;
      if ([...new Set([-36, 0, 36].map((j) => K(C + j * q, a)))].filter((j) => {
        const k = ne(C - j * q, a);
        return k.year === h && k.month === D && k.day === b && k.hour === 12 && k.minute === 0 && k.second === 0;
      }).length !== 1) throw new Error(`${a.timeZoneId} 的 ${I} 当地正午不存在或存在歧义。`);
    }
    const v = ke.fromYmd(h, D, b).getLunarDay().getSixtyCycle().getName(), N = v[1], Y = [(P = e.voidBranches) != null && P.includes(N) ? "本命空亡填实" : "", ((E = e.horseStar) == null ? void 0 : E.branch) === N ? "日支同本命驿马" : "", e.horseStar && te[e.horseStar.branch] === N ? "日支冲本命驿马" : ""].filter(Boolean);
    for (const C of Y) {
      const R = `${h}:${C}`, G = (y = s.get(R)) != null ? y : [];
      G.push({ date: I, ganzhi: v, relation: C, stageIndices: st(n, I) }), s.set(R, G);
    }
  }
  for (const [u, g] of s) c.push({ kind: "daily", label: u.replace(":", "年"), stageIndices: [...new Set(g.flatMap((h) => h.stageIndices))], dates: g, details: ["仅计算当地日支与本命盘的空亡或驿马关系；日期级事实不指定具体时辰。"], supports: [], constraints: [] });
  return c;
}
async function De(e) {
  var o, l, P, E, y;
  let n = e.birth;
  if (e.method && !["zhuanpan", "feipan"].includes(e.method)) throw new Error("未知奇门排盘方式。");
  if (e.juMethod && !["chaibu", "zhirun"].includes(e.juMethod)) throw new Error("未知奇门定局方式。");
  if (e.gender && !["male", "female"].includes(e.gender)) throw new Error("未知性别取法。");
  if ((o = e.topics) != null && o.some((u) => !Qe.includes(u))) throw new Error("未知终身局人生主题。");
  let t = Ce(n), a;
  if (e.birthRange) {
    const u = Date.parse(e.birthRange.start), g = Date.parse(e.birthRange.end), h = (l = e.birthRange.index) != null ? l : 0;
    if (!Number.isSafeInteger(u) || !Number.isSafeInteger(g) || u % 1e3 || g % 1e3 || g <= u || g - u > 72e5) throw new Error("出生范围须为整秒、起点在前且最长两小时的半开区间。");
    if (t.utcTimestamp !== u) throw new Error("出生资料必须对应出生范围的起点。");
    const D = (g - u) / 1e3;
    if (!Number.isSafeInteger(h) || h < 0 || h >= D) throw new Error("出生范围索引超出可用整秒范围。");
    const b = u + h * 1e3, I = n.timeZoneId ? V(new Date(b), n.timeZoneId) : t.timezone;
    if (!Number.isInteger(I * 60)) throw new Error("当前奇门排盘仅支持整分钟 UTC 偏移。");
    const v = W(new Date(b), I);
    if (n = { ...n, ...v, calendar: "solar", leapMonth: void 0, timezone: I }, t = he({ ...v, timezone: I, timeZoneId: n.timeZoneId }), t.utcTimestamp !== b) throw new Error("出生范围候选时刻与当地时区不一致。");
    a = { startTimestamp: u, endTimestamp: g, endExclusive: !0, index: h, timestamp: b, totalSamples: D, nextIndex: h + 1 < D ? h + 1 : null };
  }
  const r = t.timezone * 60;
  if (!Number.isInteger(r)) throw new Error("当前奇门排盘仅支持整分钟 UTC 偏移。");
  const f = new Date(t.utcTimestamp), { timestamp: c, correction: d } = await Ge(n, t), w = $e(new Date(c), e.method, "hour", e.juMethod, d ? f : void 0, r, n.timeZoneId);
  d && (w.timeContext = { standard: "true-solar", ...d, referenceTimestamp: t.utcTimestamp });
  const $ = _e(w), T = qe(w, e.gender, e.topics), p = (P = e.stagePolicy) != null ? P : { model: "pillarFourLimits" };
  let s, S;
  if (p.model === "decadalGanzhi") {
    if ("anchorRule" in p || "yearsPerStage" in p) throw new Error("十年干支大运不接受其他阶段锚点或年数。");
    const u = tt(w, { birthTimestamp: t.utcTimestamp, gender: e.gender, timezone: t.timezone, timeZoneId: n.timeZoneId, ageSystem: p.ageSystem });
    s = u.stages, S = u.basis;
  } else {
    const u = W(new Date(c), t.timezone);
    s = et(w, { birthCivilDate: u, clockStandard: d ? "true-solar" : "civil", timezone: t.timezone, timeZoneId: n.timeZoneId, gender: e.gender, policy: p });
  }
  const m = e.periodRange ? rt(w, s, e.periodRange, { timezone: t.timezone, timeZoneId: n.timeZoneId }) : void 0;
  return { input: e, ...a ? { birthRange: a } : {}, basis: { birthTimestamp: t.utcTimestamp, localDateTime: t.localDateTime, timezone: t.timezone, ...n.timeZoneId ? { timeZoneId: n.timeZoneId } : {}, calendar: (E = e.birth.calendar) != null ? E : "solar", timeStandard: (y = n.timeStandard) != null ? y : "civil", ...d ? { longitude: d.longitude, totalCorrectionMinutes: d.totalCorrectionMinutes } : {}, stagePolicy: p, ...S ? { decadalLuck: S } : {} }, baseChart: w, personalMarkers: $, topicCandidates: T, stages: s, ...m ? { dynamicFacts: m } : {} };
}
const ct = 8 * 36e5, lt = { 戊: 3, 己: 2, 庚: 8, 辛: 9, 壬: 4, 癸: 4 };
function mt(e, n, t, a) {
  var u;
  if (!n.length || !e.baseChart.jiuGongGe.length) return "";
  const r = Date.parse(a), f = Number.isFinite(r) ? r : Date.now(), c = new Date(f + ct), d = c.getUTCFullYear(), w = c.toISOString().slice(0, 10), $ = Number(e.basis.localDateTime.slice(0, 4)), T = Number.isFinite($) ? d - $ + 1 : NaN;
  let p = -1;
  const s = n.filter(
    (g) => Number.isFinite(T) && T >= g.ageStart && T <= g.ageEnd
  );
  if (s.length === 1)
    p = s[0].stageIndex;
  else if (s.length > 1) {
    const g = s.find((h) => w >= h.calendarStart && w <= h.calendarEnd);
    p = (g != null ? g : s[s.length - 1]).stageIndex;
  } else {
    const g = n.find((h) => w >= h.calendarStart && w <= h.calendarEnd);
    g && (p = g.stageIndex);
  }
  const S = 8, o = (n.length <= S ? n : (() => {
    const g = n.findIndex((D) => D.stageIndex === p);
    if (g < 0 || g < S) return n.slice(0, S);
    const h = Math.min(n.length - S, Math.max(0, g - S + 2));
    return n.slice(h, h + S);
  })()).map((g) => {
    const h = g.title.replace(/大运$/, ""), D = g.stageIndex === p;
    return `${h}(${g.ageStart}-${g.ageEnd}${D ? "·当前" : ""})`;
  }).join("｜"), l = We(t, d, f, Number.isFinite($) ? $ : void 0), P = new Set(((u = e.baseChart.voidPalaces) != null ? u : []).map((g) => g.palace)), E = e.baseChart.jiuGongGe, y = l.years.map((g) => {
    var G;
    const h = Fe(g), D = h[0], b = D === "甲" ? X(h) : D, I = D === "甲" ? `天盘甲遁${b}` : `天盘${b}`, v = (G = E.find((j) => j.gong !== 5 && ie(j, b))) != null ? G : E.find((j) => ie(j, b));
    if (!v) return `${g}${h}(${I}未落宫)`;
    const N = v.renPan.door || "", Y = v.tianPan.companionStem === b && v.tianPan.companionStar ? v.tianPan.companionStar : v.tianPan.star || "", C = [];
    P.has(v.gong) && C.push("空亡"), N && se[N] && Ne(se[N], v.element) && C.push("门迫"), lt[b] === v.gong && C.push("击刑");
    const R = [`${N}${Y}`, ...C.length ? [C.join("/")] : []].filter(Boolean).join("·");
    return `${g}${h}(${I}落${v.name}${R ? `·${R}` : ""})`;
  }).join("｜");
  return `【阶段运限与流年落宫（压平精要）】
阶段：${o}
流年：${y}`;
}
function fe(e) {
  return e.replace(/^((?:成吉格|逢凶格)「[^」]+」)：.+$/u, "$1").replace(/，传统(?:门|神|取)象(?:对应|涉及).+$/u, "");
}
function Pe(e, n, t, a) {
  var N, Y, C, R, G, j, k, U, _, A;
  const r = e.baseChart.evidenceAnalysis;
  if (!r) throw new Error("终身局缺少本命盘证据。");
  const f = (N = t == null ? void 0 : t.scope) != null ? N : "full", c = f === "stage" ? e.stages[t.stageIndex] : void 0;
  if (f === "stage" && !c) throw new Error("所选阶段索引超出已有阶段范围。");
  const d = f === "natal" ? [] : c ? [c] : e.stages, $ = (f === "natal" ? [] : ((Y = e.dynamicFacts) != null ? Y : []).filter((i) => !c || i.stageIndices.includes(c.stageIndex))).map((i) => {
    var M;
    const x = c ? (M = i.dates) == null ? void 0 : M.filter((L) => L.stageIndices.includes(c.stageIndex)) : i.dates, F = i.interval ? `${new Date(i.interval.startTimestamp).toISOString()} 至 ${new Date(i.interval.endTimestamp).toISOString()}（起点含、终点不含）` : i.dateTime ? `当地交节：${i.dateTime}；实际瞬时 ${new Date(i.timestamp).toISOString()}` : "", z = x != null && x.length ? (t == null ? void 0 : t.detailMode) === "full" ? `命中日期（当地公历日）：${x.map((L) => `${L.date} ${L.ganzhi}［阶段${L.stageIndices.join("、") || "无"}］`).join("；")}` : `命中 ${x.length} 个当地公历日，首日 ${x[0].date}，末日 ${x[x.length - 1].date}；完整日期见结构化结果，可使用 full 输出。` : "";
    return [
      `${i.label}｜涉及阶段 ${i.stageIndices.join("、") || "未落入已列阶段"}${F ? `｜${F}` : ""}`,
      ...i.details,
      i.supports.length ? `支持：${i.supports.join("；")}` : "",
      i.constraints.length ? `制约：${i.constraints.join("；")}` : "",
      z
    ].filter(Boolean).join(`
`);
  }), T = (t == null ? void 0 : t.detailMode) === "full", p = {
    decadalGanzhi: "十年大运干支",
    pillarFourLimits: "四柱四限",
    palaceWalk: "九宫游年",
    fushiAlternating: "符使交替"
  }, s = [...new Set(d.flatMap((i) => i.limitations))], S = d.map((i) => {
    const x = "startDateTime" in i && typeof i.startDateTime == "string" && "endDateTimeExclusive" in i && typeof i.endDateTimeExclusive == "string" ? T ? `精确区间：${i.startDateTime} 至 ${i.endDateTimeExclusive}（起点含、终点不含）` : `${i.startDateTime.slice(0, 4)}–${i.endDateTimeExclusive.slice(0, 4)}年` : `日期：${i.calendarStart} 至 ${i.calendarEnd}（含两端）`, F = e.basis.stagePolicy.model === "decadalGanzhi", z = T ? i.supportFacts : [...new Set(i.supportFacts.map(fe))], M = T ? i.constraintFacts : [...new Set(i.constraintFacts.map(fe))];
    if (!T) {
      const L = i.associatedMarkers.join("、") || `主导宫：${i.dominantPalaces.map((O) => O.name).join("、") || "无"}`;
      return [
        `${i.stageIndex}｜${i.title}（${i.ageStart}–${i.ageEnd}岁，${x}）：${L}`,
        !F && i.stageTheme ? i.stageTheme : "",
        z.length ? `支持：${z.join("、")}` : "",
        M.length ? `制约：${M.join("、")}` : ""
      ].filter(Boolean).join("；");
    }
    return [
      `${i.stageIndex}｜${i.title}｜${i.ageStart}–${i.ageEnd}岁｜${x}`,
      `主导宫：${i.dominantPalaces.map((L) => L.name).join("、") || "无"}；关联：${i.associatedMarkers.join("、") || "无"}`,
      i.stageTheme,
      z.length ? `支持：${z.join("；")}` : "",
      M.length ? `制约：${M.join("；")}` : ""
    ].filter(Boolean).join(`
`);
  }), m = e.topicCandidates.map((i) => {
    var x, F;
    return [
      `${i.topicName}：主宫 ${i.primaryPalaces.join("、") || "无"}；辅宫 ${i.secondaryPalaces.join("、") || "无"}。${i.basis}`,
      ...T ? i.patternSummary : [],
      ...(F = (x = i.alternatives) == null ? void 0 : x.map((z) => `${z.rule === "male" ? "男取法" : "女取法"}：主宫 ${z.primaryPalaces.join("、") || "无"}；辅宫 ${z.secondaryPalaces.join("、") || "无"}`)) != null ? F : []
    ].join(`
`);
  }), o = ze(e.baseChart), l = T ? [...new Set(r.patternFacts.filter((i) => i.kind !== "复合格局").map((i) => i.promptText))] : (C = e.baseChart.patternTags) != null && C.length ? [`全局格局标签：${e.baseChart.patternTags.join("、")}`] : [], P = Re(e.baseChart), E = r.counterEvidenceFacts.map((i) => i.promptText).filter((i) => T || !/同宫，宜防阻力、口舌或反复。$/u.test(i)), y = (G = (R = r.ruleSourceFacts[0]) == null ? void 0 : R.promptText) != null ? G : "", u = [...new Set((j = t == null ? void 0 : t.schools) != null ? j : [])].map((i) => `${H.schools[i].label}：${H.schools[i].task}
依据：${H.schools[i].basis}`), g = t != null && t.includeClassics ? H.classics.map((i) => `《${i.book}》·${i.chapter}：${i.summary}；适用条件：${i.application}`) : [], h = t != null && t.includeClassics ? Ze(
    Ye({
      zhiFu: e.baseChart.zhiFu,
      zhiShi: e.baseChart.zhiShi,
      deities: e.baseChart.jiuGongGe.map((i) => i.shenPan.god).filter(Boolean),
      stemPairs: e.baseChart.jiuGongGe.flatMap((i) => [
        `${i.tianPan.stem}${i.diPan.stem}`,
        ...i.tianPan.companionStem ? [`${i.tianPan.companionStem}${i.diPan.stem}`] : []
      ])
    }),
    "典籍片段"
  ) : "", D = new Date(e.baseChart.timestamp + e.basis.timezone * 36e5).toISOString().slice(0, 19), b = Le("qimen-lifetime", e, n);
  return { text: [
    e.birthRange ? `【出生时间范围】
完整范围：${new Date(e.birthRange.startTimestamp).toISOString()} 至 ${new Date(e.birthRange.endTimestamp).toISOString()}（起点含、终点不含）。本次仅计算第 ${e.birthRange.index + 1} 个候选秒，共 ${e.birthRange.totalSamples} 个；候选实际时刻：${new Date(e.birthRange.timestamp).toISOString()}。${e.birthRange.nextIndex === null ? "已到最后一个候选秒。" : `下一候选索引：${e.birthRange.nextIndex}。`} 每个候选秒可能产生不同盘面和交运时刻，不把本次结果当作整个出生区间的确定结论。` : "",
    `【奇门终身局基础盘】
${e.input.name ? `称谓：${e.input.name}；` : ""}${e.input.gender === "male" ? "性别：男；" : e.input.gender === "female" ? "性别：女；" : ""}出生当地公历钟表：${e.basis.localDateTime}；时区：${(k = e.basis.timeZoneId) != null ? k : `UTC${e.basis.timezone >= 0 ? "+" : ""}${e.basis.timezone}`}；真实出生瞬时：${new Date(e.basis.birthTimestamp).toISOString()}。${e.basis.timeStandard === "true-solar" ? `真太阳时钟表：${D}；经度：${e.basis.longitude}°；相对当地民用时间修正：${(U = e.basis.totalCorrectionMinutes) == null ? void 0 : U.toFixed(3)} 分钟。` : "日时按当地民用时间。"} 年月与交节按真实瞬时；提示词时间：${a}。`,
    b.length ? `【局势要点】
${b.join(`
`)}` : "",
    (_ = e.baseChart.seasonality) != null && _.lunarDateWarning ? `【历法差异】
${e.baseChart.seasonality.lunarDateWarning}` : "",
    `【起局与规则】
${r.calculationEvidenceFacts.map((i) => i.promptText).join("；")}${y ? `
${y}` : ""}`,
    `【九宫】
${r.palaceFacts.map((i) => i.promptText).join(`
`)}${o ? `
${o}` : ""}`,
    l.length ? `【盘面格局】
${l.join(`
`)}` : "",
    `【格局叠加与吉凶制衡关系】
${P}`,
    r.relations.length ? `【候选宫间关系】
${r.relations.map((i) => i.promptText).join("；")}` : "",
    E.length ? `【反证】
${E.join("；")}` : "",
    `【个人标记】
${e.personalMarkers.map((i) => `${i.palaceName}：${i.traditionalSignificance}`).join(`
`)}`,
    m.length ? `【人生主题候选宫】
${m.join(`
`)}` : "",
    d.length ? `【阶段运限】
模型：${(A = p[e.basis.stagePolicy.model]) != null ? A : e.basis.stagePolicy.model}${T ? `；${e.basis.decadalLuck ? `${e.basis.decadalLuck.rule}
${e.basis.decadalLuck.mapping}` : "阶段为所选模型的时间划分。"}
${S.join(`

`)}${s.length ? `
${s.join(`
`)}` : ""}` : `${e.basis.decadalLuck ? "（八字交节起运）" : ""}
${S.join(`
`)}`}` : "",
    mt(e, d, n, a),
    e.input.periodRange && f !== "natal" ? `【动态时间事实】
扫描当地公历日 ${e.input.periodRange.startDate} 至 ${e.input.periodRange.endDate}（含两端）；流年按立春准确分界，月建按交节瞬时定位，日支仅为日期级关系。${c ? "仅列与所选阶段相交的事实。" : ""}
${$.length ? $.join(`

`) : "所选范围内没有匹配的动态事实。"}` : "",
    u.length ? `【解读口径】
${u.join(`
`)}` : "",
    g.length ? `【经典资料摘要】
${g.join(`
`)}` : "",
    h,
    `【任务】
围绕问题，先说明本命盘、标记和候选宫的实际依据；${d.length ? "结合给出的阶段区间分别分析支持、制约与触发兑现条件，" : ""}区分盘面事实、传统取象和条件性推论。阶段分界不保证具体事件；${$.length ? "动态事实仅限所列立春分界、相冲月建和本命空马日支，不得虚构其他流月流日盘。" : "尚未提供适用的动态流年、流月或流日扫描，不得虚构其结果。"}`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
const dt = {
  decadalGanzhi: "十年大运干支",
  pillarFourLimits: "四柱四限",
  palaceWalk: "九宫游年",
  fushiAlternating: "符使交替"
};
async function wt(e, n) {
  var o, l;
  const { birth: t, birthRange: a, name: r, gender: f, method: c, juMethod: d, topics: w, stagePolicy: $, periodRange: T } = e, p = await De({ birth: t, birthRange: a, name: r, gender: f, method: c, juMethod: d, topics: w, stagePolicy: $, periodRange: T }), s = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(p.basis.localDateTime) ? p.basis.localDateTime.replace("T", " ").slice(0, 16) : p.basis.localDateTime, S = (o = dt[p.basis.stagePolicy.model]) != null ? o : p.basis.stagePolicy.model, m = { title: "奇门终身局", tags: [`${p.baseChart.isYangDun ? "阳遁" : "阴遁"}${p.baseChart.juShu}局`, `${p.stages.length} 个阶段`], lines: [`出生时刻：${s}`, ...p.birthRange ? [`出生范围候选：第 ${p.birthRange.index + 1}/${p.birthRange.totalSamples} 个整秒`] : [], `阶段模型：${S}`, T ? `动态范围：${T.startDate} 至 ${T.endDate}` : "可选指定动态扫描日期范围。", ...(l = p.baseChart.seasonality) != null && l.lunarDateWarning ? [p.baseChart.seasonality.lunarDateWarning] : []] };
  return { data: p, summary: m, prompt: Pe(p, e.question, e.prompt, n) };
}
async function Tt(e, n, t, a, r) {
  const f = await De(n);
  if (!Ie(e, f)) throw new Error("奇门终身局结果与出生资料和计算规则不一致。");
  return Pe(f, t, a, r);
}
export {
  Tt as promptForQimenLifetime,
  wt as qimenLifetime
};
