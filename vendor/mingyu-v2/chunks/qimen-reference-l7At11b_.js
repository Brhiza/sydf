import { H as En, E as C, r as tn, s as U, c as Qn, m as ba, S as Sa, d as oa, h as Pa, A as Ta, K as Ga, e as ke, i as Ba, o as ka } from "./calendar-B2sdi6Qs.js";
import { z as Mn, w as j, A as W, v as pn, B as he, x as Xn, C as Vn, u as le, D as ue, E as va, F as ja, G as Da, H as Ma, I as Ea } from "./situation-digest-B3lJx-Uw.js";
import { a as ta, h as Ca } from "./civil-time-2-bieQ7Z.js";
import { findCivilSolarTermEvidence as wa } from "./solar-term-evidence-D2EQoP0Z.js";
import { calculateCivilMoonPhaseEvidence as Fa } from "./moon-phase-evidence-Cjt6Pmyw.js";
import { l as ve } from "./birth-time-B877_aEw.js";
function de(n, e = "kun2") {
  if (e !== "kun2" && e !== "yang-gen8-yin-kun2")
    throw new Error(`未知的中五宫寄宫口径: ${String(e)}`);
  return e === "yang-gen8-yin-kun2" && n ? 8 : 2;
}
const Na = Array.from({ length: 60 }, (n, e) => En[e % 10] + C[e % 12]), ra = [..."戊己庚辛壬癸丁丙乙"], $n = [1, 8, 3, 4, 9, 2, 7, 6], je = ["天蓬", "天任", "天冲", "天辅", "天英", "天芮", "天柱", "天心"], Rn = ["休门", "生门", "伤门", "杜门", "景门", "死门", "惊门", "开门"], Ia = ["值符", "九天", "九地", "玄武", "白虎", "六合", "太阴", "螣蛇"], za = [
  ["坎一宫", "正北", "水"],
  ["坤二宫", "西南", "土"],
  ["震三宫", "正东", "木"],
  ["巽四宫", "东南", "木"],
  ["中五宫", "中央", "土"],
  ["乾六宫", "西北", "金"],
  ["兑七宫", "正西", "金"],
  ["艮八宫", "东北", "土"],
  ["离九宫", "正南", "火"]
], Bn = (n, e) => (n % e + e) % e;
function sa(n, e) {
  if (typeof n != "boolean") throw new Error(`阴阳遁标记必须是布尔值，收到 ${String(n)}。`);
  if (e !== "zhuanpan" && e !== "feipan") throw new Error(`未知的奇门排盘方法: ${String(e)}`);
}
function ne(n) {
  const e = Na.indexOf(n);
  if (e < 0) throw new Error(`无法识别干支 "${n}"。`);
  return e;
}
function yn(n) {
  const e = ne(n);
  return e % 10 === 0 ? ra[Math.floor(e / 10)] : n[0];
}
function ee(n, e, a = "kun2") {
  const o = Math.floor(ne(n) / 10);
  if (typeof e.isYangDun != "boolean" || !Number.isInteger(e.juShu) || e.juShu < 1 || e.juShu > 9) throw new Error("奇门局数或阴阳遁无效。");
  const t = Bn(e.juShu - 1 + (e.isYangDun ? o : -o), 9) + 1, r = Mn[t - 1], s = de(e.isYangDun, a), u = t === 5 ? Rn[$n.indexOf(s)] : Rn[$n.indexOf(t)];
  return { zhiFu: r, zhiShi: u, xunShouPalace: t };
}
function Aa(n, e) {
  const a = ne(n), o = n[0], t = e[0], r = {
    乙未: [2, "三奇日时干入墓"],
    丙戌: [6, "三奇日时干入墓"],
    丁丑: [8, "三奇日时干入墓"],
    戊戌: [6, "时干入墓"],
    壬辰: [4, "时干入墓"],
    己丑: [8, "时干入墓"],
    癸未: [2, "时干入墓"],
    辛丑: [8, "时干入墓"]
  }, s = a % 10 === 0, u = a % 10 === 9, i = r[n], l = !!i, d = En.indexOf(o) === (En.indexOf(t) + 6) % 10;
  let m = "";
  return s && (m += "六甲时辰（甲时），甲遁于六仪之下；"), u && (m += "六癸时辰，癸为阴干之末；"), i && (m += `${i[1]}（${n}，${o}入${i[0]}宫/${n[1]}支），事情停滞，不宜举事；`), d && (m += `五不遇时（日干${t}遇时干${o}克日干），事多不顺，不宜举事；`), { isLiuJiaHour: s, isLiuGuiHour: u, isShiGanRuMu: l, isWuBuYuShi: d, description: m };
}
function ia(n, e, a, o, t = "zhuanpan", r = "kun2") {
  sa(n, t);
  const s = de(n, r), u = Rn.indexOf(e);
  if (u < 0) throw new Error(`找不到值使门 "${e}"。`);
  const i = o != null ? o : $n[u];
  if (!Number.isInteger(i) || i < 1 || i > 9) throw new Error(`无效九宫编号 "${i}"。`);
  const l = ne(a) % 10, d = Bn(i - 1 + (n ? l : -l), 9) + 1;
  return d === 5 ? s : d;
}
const De = ["休门", "死门", "伤门", "杜门", "", "开门", "惊门", "生门", "景门"], Oa = ["值符", "螣蛇", "太阴", "六合", "白虎", "太常", "玄武", "九地", "九天"];
function Qa(n, e, a, o, t, r = "zhuanpan", s = "kun2", u = "star-only") {
  sa(n, r);
  const i = de(n, s);
  if (!Number.isInteger(e) || e < 1 || e > 9) throw new Error(`奇门局数必须是 1-9 的整数，收到 ${String(e)}。`);
  if (!t || typeof t.hour != "string") throw new Error("奇门排盘必须提供时辰干支。");
  const l = yn(t.hour), d = Mn.indexOf(a) + 1;
  if (!d) throw new Error(`找不到值符星 "${a}"。`);
  const m = za.map(([f, h, T], g) => ({
    gong: g + 1,
    name: f,
    direction: h,
    element: T,
    tianPan: { star: "", stem: "" },
    diPan: { stem: "" },
    renPan: { door: "" },
    shenPan: { god: "" }
  }));
  for (let f = 0; f < 9; f++) m[Bn(e - 1 + (n ? f : -f), 9)].diPan.stem = ra[f];
  let p = m.findIndex((f) => f.diPan.stem === l) + 1;
  if (!p) throw new Error(`找不到遁干 "${l}" 的落宫。`);
  r === "zhuanpan" && p === 5 && (p = i);
  const $ = ia(n, o, t.hour, d, r, s);
  if (r === "zhuanpan") {
    const f = Mn[i - 1], h = je.indexOf(a === "天禽" ? f : a), T = $n.indexOf(p);
    for (let g = 0; g < 8; g++) {
      const y = m[$n[(T + g) % 8] - 1], S = je[(h + g) % 8];
      y.tianPan.star = S, y.tianPan.stem = m[Mn.indexOf(S)].diPan.stem, S === f && (y.tianPan.companionStar = "天禽", y.tianPan.companionStem = m[4].diPan.stem);
    }
  } else
    for (let f = 0; f < 9; f++) {
      const h = Mn[(d - 1 + f) % 9], T = m[Bn(p - 1 + (n ? f : -f), 9)];
      T.tianPan.star = h, T.tianPan.stem = m[Mn.indexOf(h)].diPan.stem;
    }
  if (r === "feipan" && u === "all-fly") {
    const f = De.indexOf(o);
    for (let h = 0; h < 9; h++)
      m[Bn($ - 1 + (n ? h : -h), 9)].renPan.door = De[(f + h) % 9], m[Bn(p - 1 + (n ? h : -h), 9)].shenPan.god = Oa[h];
    return m;
  }
  const b = Rn.indexOf(o), B = $n.indexOf($), k = $n.indexOf(p === 5 ? i : p);
  for (let f = 0; f < 8; f++)
    m[$n[(B + f) % 8] - 1].renPan.door = Rn[(b + f) % 8], m[$n[Bn(k + (n ? -f : f), 8)] - 1].shenPan.god = Ia[f];
  return m;
}
const Ra = {
  乙乙: { name: "日奇伏刑", type: "bad", summary: "乙为日奇，乙乙重逢为日奇伏刑格，主才名受困、求名不利。" },
  乙丙: { name: "奇仪得顺", type: "neutral", summary: "乙加地盘丙为奇仪得顺格，逢吉星有迁官之兆，但问夫妻事主离别之忧。" },
  乙丁: { name: "朱雀入江", type: "bad", summary: "乙加地盘丁为朱雀入江格，主文书迟滞、消息受阻，得吉星可减轻。" },
  乙戊: { name: "阴中返阳", type: "bad", summary: "乙加地盘甲为阴中返阳；排盘时以甲子戊代甲，故乙加地盘戊按此格论。" },
  乙己: { name: "日奇入雾", type: "bad", summary: "乙为日奇（太阳），己为地户土雾，日入雾中，主被遮蔽、才能难伸。" },
  乙庚: { name: "日奇受刑", type: "bad", summary: "乙加地盘庚为日奇受刑，主争财成讼，财事、合约和权益争夺易起纠纷。" },
  乙辛: { name: "青龙逃走", type: "bad", summary: "乙为青龙日奇，辛为白虎，金克木，青龙受制而逃，主破败损失。" },
  乙壬: { name: "万事皆屯", type: "bad", summary: "乙加地盘壬为万事皆屯，主事务停滞不前，阳人失财，阴人有病。" },
  乙癸: { name: "日入天网", type: "bad", summary: "乙加地盘癸为日入天网，主官事破财，万事破伤。" },
  丙乙: { name: "月奇浮云", type: "good", summary: "丙加地盘乙为月奇浮云，主印信可陈，公私利亨，百事称心。" },
  丙丙: { name: "月奇勃格", type: "bad", summary: "丙加地盘丙为月奇勃格，主两重文书皆遭障格，门逆财亡，门顺虚迫。" },
  丙丁: { name: "奇入朱雀", type: "neutral", summary: "丙加地盘丁为奇入朱雀，主文书亨通，贵占权握，常人衣禄退剥。" },
  丙戊: { name: "飞鸟跌穴", type: "good", summary: "丙为朱雀飞鸟，戊为土穴金窟，飞鸟归巢，百事顺遂。" },
  丙己: { name: "火孛入刑", type: "bad", summary: "丙加地盘己为火孛入刑，主文书不来，刑名官非受阻。" },
  丙庚: { name: "荧入太白", type: "bad", summary: "丙为荧惑（火星），庚为太白（金星），火克金，荧入太白，主贼盗破财。" },
  丙辛: { name: "月精合佑", type: "good", summary: "丙加地盘辛为月精合佑，主久病得救，文状入官亦能成就。" },
  丙壬: { name: "孛乱来临", type: "bad", summary: "丙加地盘壬为孛乱来临，主文讼公庭，庶人流离，贵人失名。" },
  丙癸: { name: "华盖孛师", type: "bad", summary: "丙加地盘癸为华盖孛师，主词讼灾祸相随，后势仍有转圜。" },
  丁乙: { name: "为人遁", type: "good", summary: "丁加地盘乙为为人遁，主喜庆非常，荐论改禄受权。" },
  丁丙: { name: "加中复奇", type: "neutral", summary: "丁加地盘丙为加中复奇，主口舌跷蹊，贵招官禄，常人防刑。" },
  丁丁: { name: "奇入太阴", type: "good", summary: "丁加地盘丁为奇入太阴，主文书可至，两重文意，凡百遂心。" },
  丁戊: { name: "青龙得光", type: "good", summary: "丁加地盘戊为青龙得光，主贵人迁职，常人得良，喜美非常。" },
  丁己: { name: "火入勾神", type: "bad", summary: "丁加地盘己为火入勾神，主文状词凶，私中有私，往则刑名。" },
  丁庚: { name: "织女寻牛", type: "bad", summary: "丁加地盘庚为织女寻牛，主私情冤仇，阴人无理，刑禁官囚。" },
  丁辛: { name: "朱雀入狱", type: "bad", summary: "丁加地盘辛为朱雀入狱，主官人刑囚剥落，常人枷锁受制。" },
  丁壬: { name: "丁壬化木", type: "good", summary: "丁加地盘壬为丁壬化木，主财利得多，贵人赐禄，文状平和。" },
  丁癸: { name: "朱雀投江", type: "bad", summary: "丁为朱雀星奇，癸为江河之水，水克火，朱雀入水而灭，主文书消息断绝。" },
  戊乙: { name: "青龙入云", type: "good", summary: "六甲加乙为青龙入云，三奇门交则名誉、文书、后继之喜可成。" },
  戊丙: { name: "青龙返首", type: "good", summary: "戊为青龙天乙，丙为月奇朱雀，丙火生戊土，龙回之首，百事吉昌。" },
  戊丁: { name: "青龙耀明", type: "good", summary: "六甲加丁为青龙耀明，三门合吉，宜谒贵人、改官迁职，主名声显达。" },
  戊戊: { name: "青龙出地", type: "good", summary: "六甲加甲为青龙出地；排盘时以甲子戊代甲，故戊加地盘戊按此格论，主喜信财至。" },
  戊己: { name: "青龙合灵", type: "good", summary: "六甲加己为青龙合灵，吉星主财，吉门事成，星门不合则徒费精神。" },
  戊庚: { name: "青龙符格", type: "bad", summary: "六甲加庚为青龙符格，起咎成凶，即使星吉门顺亦宜静默。" },
  戊辛: { name: "青龙失惊", type: "neutral", summary: "六甲加辛为青龙失惊，门中一合可顺心，凶星上立则财利亡倾。" },
  戊壬: { name: "青龙网罗", type: "bad", summary: "六甲加壬为青龙网罗，阴私事多灾祸，阳动求事也主诡谲不和。" },
  戊癸: { name: "青龙华盖", type: "neutral", summary: "六甲加癸为青龙华盖，门合吉星则无灾，逢伤死门则阴私牵连。" },
  己乙: { name: "墓入不明", type: "bad", summary: "己加地盘乙为墓入不明，星门合吉尚可平稳，不合则事难成。" },
  己丙: { name: "孛师", type: "neutral", summary: "己加地盘丙为孛师，阳人可得宣赐爵禄，阴人则忌奸乱乘违。" },
  己丁: { name: "奇入墓", type: "bad", summary: "己加地盘丁为奇入墓，主文书诉讼先有理、后受惩。" },
  己戊: { name: "伏格青龙", type: "neutral", summary: "己加地盘甲（甲遁戊）为伏格青龙，门合吉星则财利隆，门逆凶星则所干成空。" },
  己己: { name: "地户逢鬼", type: "bad", summary: "己加地盘己为地户逢鬼，主阴信难明，远近消息真假难委。" },
  己庚: { name: "刑格", type: "bad", summary: "己加地盘庚为刑格，主阴私发用、阳人宜静，刑禁官囚之象。" },
  己辛: { name: "魂神入墓", type: "bad", summary: "己加地盘辛为魂神入墓，主家中阴事、惊忧入户，小口灾遇。" },
  己壬: { name: "刑网高张", type: "bad", summary: "己加地盘壬为刑网高张，主阴人奸恶、阳人遭伤，门迫星凶则两伤。" },
  己癸: { name: "地刑玄武", type: "bad", summary: "己加地盘癸为地刑玄武，主灾病沉吟，星门虽扶亦多疾苦。" },
  庚乙: { name: "日合六格", type: "neutral", summary: "庚加地盘乙为日合六格，主百事安然，但须缄默谨慎，门星乘凶则官事刑迫。" },
  庚丙: { name: "太白入荧", type: "bad", summary: "庚为太白（金星），丙为荧惑（火星），火克金，太白受制于荧惑，主客来欺主。" },
  庚丁: { name: "亭亭", type: "bad", summary: "庚加地盘丁名为亭亭，主文状争论、私匿之情，门符逆背则词讼难成。" },
  庚戊: { name: "刑青龙格", type: "neutral", summary: "庚加地盘甲为刑青龙格；排盘时以甲子戊代甲，故庚加地盘戊按此格论。" },
  庚己: { name: "刑格", type: "bad", summary: "庚为太白刑杀之神，己为地户阴私，金土相遇，主刑罚官非、身体伤害。" },
  庚庚: { name: "太白", type: "bad", summary: "庚加地盘庚为太白，主官事并发、狱禁牵连，凶期百日而后或有舒情。" },
  庚辛: { name: "干格白虎", type: "bad", summary: "庚加地盘辛为干格白虎，主道路伤亡、失伴难休，客主之势多有争执。" },
  庚壬: { name: "小格", type: "bad", summary: "庚为太白阻隔之神，壬为玄武水势，庚临壬为小格，主阻隔迁延。" },
  庚癸: { name: "大格", type: "bad", summary: "庚为太白阻隔之神，癸为螣蛇天网，金入水乡，主大凶、出行阻隔。" },
  辛乙: { name: "白虎猖狂", type: "bad", summary: "辛为白虎，乙为青龙，金克木，白虎势盛而猖狂，主争斗破坏。" },
  辛丙: { name: "干合荧惑", type: "bad", summary: "辛加地盘丙为干合荧惑，主文状虚词、竞争财物，门星不合则暗昧屈厄。" },
  辛丁: { name: "狱神入奇", type: "neutral", summary: "辛加地盘丁为狱神入奇，主远行经商利倍得迟，门星不吉则夫妇分离。" },
  辛戊: { name: "龙困遭伤", type: "bad", summary: "辛加地盘甲为龙困遭伤；排盘时以甲子戊代甲，故辛加地盘戊按此格论。" },
  辛己: { name: "刑狱之格", type: "bad", summary: "辛加地盘己为刑狱之格，主奴婢欺主、先自刑克，门吉星强方可虚成。" },
  辛庚: { name: "白虎伤格", type: "bad", summary: "辛加地盘庚为白虎伤格，主争夺、酒色是非，星合门凶则丑声难塞。" },
  辛辛: { name: "狱入自刑", type: "bad", summary: "辛加地盘辛为狱入自刑，主自我牵制，阴人求财可喜，阳主动用多有灾害。" },
  辛壬: { name: "蛇入狱刑", type: "bad", summary: "辛加地盘壬为蛇入狱刑，主两男争女、讼逼难停，门符合吉亦有刑责余波。" },
  辛癸: { name: "直格华盖", type: "good", summary: "辛加地盘癸为直格华盖，阴人用之无灾无害，吉门吉星则阳人得财有喜。" },
  壬乙: { name: "小蛇", type: "neutral", summary: "壬加地盘乙格名小蛇，阴人伏灾，阳人伤嗟，孕生贵子，禄马光华。" },
  壬丙: { name: "蛇入冶炉", type: "bad", summary: "壬加地盘丙为蛇入冶炉，主词讼争端、空事无图，遇刑禁则出而招徒。" },
  壬丁: { name: "干合蛇刑", type: "neutral", summary: "壬加地盘丁为干合蛇刑，主文书财喜，宜阴人，贵人官禄，常人平平。" },
  壬戊: { name: "蛇化为龙", type: "good", summary: "壬加地盘甲为蛇化为龙；排盘时以甲子戊代甲，故壬加地盘戊按此格论。" },
  壬己: { name: "蛇凶入狱", type: "bad", summary: "壬加地盘己为蛇凶入狱，主大祸将成、夫妻不睦，若有刑象则罪责牵连。" },
  壬庚: { name: "太白骑蛇", type: "bad", summary: "壬加地盘庚为太白骑蛇，刑狱公明，好分正邪，如逢伤死则刑戮无差。" },
  壬辛: { name: "螣蛇格干", type: "bad", summary: "壬加地盘辛为螣蛇格干，符门虽吉亦不可安，谋事内生欺瞒。" },
  壬壬: { name: "地网四张", type: "bad", summary: "壬为地网，双壬重逢如地网四张，主沉沦停滞、陷入僵局。" },
  壬癸: { name: "螣蛇飞空", type: "bad", summary: "壬加地盘癸为螣蛇飞空，主家不和睦、私情牵连，星门俱吉则信息可通。" },
  癸乙: { name: "华盖逢星", type: "neutral", summary: "癸加地盘乙为华盖逢星，贵人主宠禄权位，常人主怪异口舌。" },
  癸丙: { name: "盖遇孛师", type: "neutral", summary: "癸加地盘丙为盖遇孛师，贵人受官，小人得依，占文状可得门眉。" },
  癸丁: { name: "螣蛇夭矫", type: "bad", summary: "癸为螣蛇阴水，丁为星奇之火，水克火，蛇遇火而夭矫不安，主虚惊怪异。" },
  癸戊: { name: "罗网青龙", type: "neutral", summary: "癸加地盘甲为罗网青龙；排盘时以甲子戊代甲，故癸加地盘戊按此格论。" },
  癸己: { name: "华盖地户", type: "neutral", summary: "癸加地盘己为华盖地户，主阴人问夫、求至居住，门顺入室，门逆夫殆。" },
  癸庚: { name: "大格飞名", type: "neutral", summary: "癸加地盘庚为大格飞名，只宜上官握柄，公事得迟，钱财则有争。" },
  癸辛: { name: "狱入天牢", type: "bad", summary: "癸加地盘辛为狱入天牢，主军吏遭系、罪恐难逃，门吉星吉则虚禁无劳。" },
  癸壬: { name: "复见螣蛇", type: "bad", summary: "癸加地盘壬为复见螣蛇，主家不和、离散与私情牵连，星门俱吉则信息可通。" },
  癸癸: { name: "天网四张", type: "bad", summary: "癸为天网，双癸重逢如天网四张，主困厄至极、大凶。" }
}, Ja = Ra;
function ua(n, e) {
  return Ja[n + e];
}
const Ln = ["开门", "休门", "生门"], La = ["乙", "丙", "丁"], Me = ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"], Hn = La, Ha = (n) => {
  var e;
  return (e = Vn[n]) == null ? void 0 : e.branch;
}, Za = (n) => {
  var e;
  return (e = Vn[n]) == null ? void 0 : e.palace;
}, xa = {
  乙: { branch: "未", palace: 2 },
  丙: { branch: "戌", palace: 6 },
  丁: { branch: "丑", palace: 8 }
}, Ya = {
  乙: {
    key: "yiRuMu",
    name: "日奇入墓",
    result: "主协商不力"
  },
  丙: {
    key: "bingRuMu",
    name: "月奇入墓",
    result: "主展示不显"
  },
  丁: {
    key: "dingRuMu",
    name: "星奇入墓",
    result: "主智不展"
  }
}, qa = {
  乙: {
    key: "yiShouZhi",
    name: "日奇受制",
    gongs: [6, 7],
    reason: "木入金乡",
    result: "主协商文书受制"
  },
  丙: {
    key: "bingShouZhi",
    name: "月奇受制",
    gongs: [1],
    reason: "火入水乡",
    result: "主展示表达受制"
  },
  丁: {
    key: "dingShouZhi",
    name: "星奇受制",
    gongs: [1],
    reason: "火入水乡",
    result: "主暗助文书受制"
  }
}, Ua = {
  乙: {
    key: "riQiDeShi",
    name: "日奇得使",
    earthStems: ["己", "辛"],
    xunShouText: "甲戌/甲午"
  },
  丙: {
    key: "yueQiDeShi",
    name: "月奇得使",
    earthStems: ["戊", "庚"],
    xunShouText: "甲子/甲申"
  },
  丁: {
    key: "xingQiDeShi",
    name: "星奇得使",
    earthStems: ["壬", "癸"],
    xunShouText: "甲辰/甲寅"
  }
}, _a = {
  乙: {
    己: { xunShou: "甲戌", targetStem: "辛", targetXunShou: "甲午" },
    辛: { xunShou: "甲午", targetStem: "己", targetXunShou: "甲戌" }
  },
  丙: {
    戊: { xunShou: "甲子", targetStem: "庚", targetXunShou: "甲申" },
    庚: { xunShou: "甲申", targetStem: "戊", targetXunShou: "甲子" }
  },
  丁: {
    壬: { xunShou: "甲辰", targetStem: "癸", targetXunShou: "甲寅" },
    癸: { xunShou: "甲寅", targetStem: "壬", targetXunShou: "甲辰" }
  }
}, Ka = {
  太阴: {
    key: "zhenZha",
    name: "真诈",
    summary: "三奇、吉门、太阴同宫，乃真诈之格，主隐蔽得助、柔性成事。"
  },
  九地: {
    key: "zhongZha",
    name: "重诈",
    summary: "三奇、吉门、九地同宫，乃重诈之格，主伏藏蓄势、稳中取利。"
  },
  六合: {
    key: "xiuZha",
    name: "休诈",
    summary: "三奇、吉门、六合同宫，乃休诈之格，主和合调停、协作成事。"
  }
}, Ee = ["丁", "己", "癸"], Wa = ["乙", "丁", "己"], Xa = {
  甲: [3],
  戊: [3],
  己: [2],
  庚: [8],
  辛: [9],
  壬: [4],
  癸: [4]
}, Va = {
  乙: [3, 4],
  丙: [9],
  丁: [7]
};
function no(n, e, a = "tianPan") {
  return n.find((o) => a === "tianPan" ? j(o, e) : o.diPan.stem === e);
}
function $e(n, e) {
  return n.find((a) => a.renPan.door === e);
}
function eo(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.renPan.door, t = a.diPan.stem, r = a.shenPan.god, s = a.gong, u = a.name;
    o === "生门" && j(a, "丙") && (t === "丁" || t === "戊") && e.push({
      key: `pattern:tianDun:${s}`,
      name: "天遁",
      tone: "good",
      summary: `生门、丙奇、地盘${t}同宫，乃天遁之格，主上升机会与天助。`,
      palace: s
    }), o === "开门" && j(a, "乙") && t === "己" && e.push({
      key: `pattern:diDun:${s}`,
      name: "地遁",
      tone: "good",
      summary: "开门、乙奇、地盘己同宫，乃地遁之格，主稳健长远、地利相助。",
      palace: s
    }), o === "休门" && r === "太阴" && j(a, "丁") && e.push({
      key: `pattern:renDun:${s}`,
      name: "人遁",
      tone: "good",
      summary: "休门、太阴、丁奇同宫，乃人遁之格，主低调得人和、暗中得助。",
      palace: s
    }), o === "生门" && j(a, "丙") && r === "九天" && e.push({
      key: `pattern:shenDun:${s}`,
      name: "神遁",
      tone: "good",
      summary: "生门、丙奇、九天同宫，乃神遁之格，主神助、机缘自显、谋为成功。",
      palace: s
    });
    const i = r === "九地" && (o === "休门" && j(a, "丁") || (o === "杜门" || o === "开门") && j(a, "乙")) ? o === "休门" ? "丁" : "乙" : "";
    i && e.push({
      key: `pattern:guiDun:${s}`,
      name: "鬼遁",
      tone: "good",
      summary: `${i}奇、九地与${o}同宫，乃鬼遁之格，主暗中操作、私下成事。`,
      palace: s
    }), (j(a, "乙") && t === "癸" || j(a, "癸") && t === "乙") && (o === "休门" || o === "开门") ? e.push({
      key: `pattern:longDun:${s}`,
      name: "龙遁",
      tone: "good",
      summary: `乙癸同宫见${o}于${u}，乃龙遁之格，主深藏蓄势、暗助得力。`,
      palace: s
    }) : o === "休门" && j(a, "乙") && s === 1 && e.push({
      key: `pattern:longDun:${s}`,
      name: "龙遁",
      tone: "good",
      summary: "休门、乙奇落坎一宫，乃龙遁之格，主深藏蓄势、暗助得力。",
      palace: s
    }), (j(a, "辛") || t === "辛") && (o === "生门" || o === "休门") && s === 8 ? e.push({
      key: `pattern:huDun:${s}`,
      name: "虎遁",
      tone: "good",
      summary: `辛见${o}落艮八宫，乃虎遁之格，主威严稳固、资源回归。`,
      palace: s
    }) : o === "生门" && j(a, "乙") && s === 8 && e.push({
      key: `pattern:huDun:${s}`,
      name: "虎遁",
      tone: "good",
      summary: "生门、乙奇落艮八宫，乃虎遁之格，主威严稳固、资源回归。",
      palace: s
    }), j(a, "乙") && o === "杜门" && s === 4 ? e.push({
      key: `pattern:fengDun:${s}`,
      name: "风遁",
      tone: "good",
      summary: "乙奇、杜门落巽四宫，乃风遁之格，主消息流通、文书传递。",
      palace: s
    }) : o === "开门" && j(a, "乙") && s === 4 && e.push({
      key: `pattern:fengDun:${s}`,
      name: "风遁",
      tone: "good",
      summary: "开门、乙奇落巽四宫，乃风遁之格，主消息流通、文书传递。",
      palace: s
    }), o === "开门" && j(a, "乙") && t === "辛" ? e.push({
      key: `pattern:yunDun:${s}`,
      name: "云遁",
      tone: "good",
      summary: "开门、天盘乙奇加地盘辛，乃云遁之格，主升迁、求职、上行通达。",
      palace: s
    }) : o === "开门" && j(a, "乙") && s === 1 && e.push({
      key: `pattern:yunDun:${s}`,
      name: "云遁",
      tone: "good",
      summary: "开门、乙奇落坎一宫，乃云遁之格，主升迁、求职、上行通达。",
      palace: s
    });
  }), e;
}
function ao(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.diPan.stem;
    for (const t of W(a)) {
      const r = Ua[t];
      if (!(!r || !r.earthStems.includes(o)) && (e.push({
        key: `pattern:${r.key}:${a.gong}`,
        name: r.name,
        tone: "good",
        summary: `${t}奇加地盘${o}（${r.xunShouText}所遁）于${a.name}，乃${r.name}之格。`,
        palace: a.gong
      }), Ln.includes(a.renPan.door))) {
        const s = { 乙: "日奇", 丙: "月奇", 丁: "星奇" };
        e.push({
          key: `pattern:deShiPlusGoodDoor:${a.gong}:${t}`,
          name: `${s[t]}得使临吉门`,
          tone: "good",
          summary: `${s[t]}得使又临吉门${a.renPan.door}，得门得使，双重吉利。`,
          palace: a.gong
        });
      }
    }
  }), e;
}
function oo(n, e) {
  if (!e || !Ln.includes(e))
    return [];
  const a = $e(n, e), o = a == null ? void 0 : a.diPan.stem;
  return !a || !o || !Hn.includes(o) ? [] : [
    {
      key: `pattern:baoJianSanQiDeShi:${a.gong}`,
      name: "宝鉴三奇得使",
      tone: "good",
      summary: `值使${e}为三吉门，加临地盘${o}奇于${a.name}，合《奇门宝鉴御定》“得三吉门、直使加奇”为三奇得使，谋为尤利。`,
      palace: a.gong
    }
  ];
}
function to(n, e) {
  var i;
  if (!e)
    return [];
  const a = n.find((l) => pn(l, e));
  if (!a)
    return [];
  const o = a.diPan.stem, t = he(a, e) || "", r = (i = _a[o]) == null ? void 0 : i[t];
  if (!r)
    return [];
  const s = { 乙: "日奇", 丙: "月奇", 丁: "星奇" }, u = Ln.includes(a.renPan.door) ? `同宫又得${a.renPan.door}，更利。` : "";
  return [
    {
      key: `pattern:sanQiYouLiuYi:${o}:${a.gong}`,
      name: "三奇游六仪",
      tone: "good",
      summary: `${r.xunShou}${t}值符加地盘${o}奇于${a.name}，${s[o] || o}游于${r.targetXunShou}${r.targetStem}，合“三奇游六仪”之格；古法主百事可为。${u}`,
      palace: a.gong
    }
  ];
}
function ro(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.renPan.door, t = a.shenPan.god, r = W(a).find((u) => Hn.includes(u));
    if (!r || !Ln.includes(o))
      return;
    const s = Ka[t];
    s && e.push({
      key: `pattern:${s.key}:${a.gong}`,
      name: s.name,
      tone: "good",
      summary: `${r}奇、${o}、${t}同宫于${a.name}，${s.summary}`,
      palace: a.gong
    });
  }), e;
}
function so(n) {
  const e = [], a = (o, t, r, s) => {
    e.push({
      key: `pattern:${t}:${o.gong}`,
      name: r,
      tone: "good",
      summary: s,
      palace: o.gong
    });
  };
  return n.forEach((o) => {
    const t = W(o), r = o.diPan.stem, s = o.renPan.door, u = o.shenPan.god, i = o.gong;
    if (!t.length || !s || !u)
      return;
    const l = t.find((b) => Hn.includes(b));
    s === "景门" && l && (u === "九天" || u === "九地") && a(o, "tianJia", "天假", `景门、${l}奇、${u}同宫于${o.name}，合天假（一作天诈）之格，主进谒干贵、消息通达。`);
    const d = s === "杜门" && j(o, "丁") && r === "己" && u === "太阴", m = t.find((b) => Ee.includes(b) && !(d && b === "丁"));
    s === "杜门" && m && ["九地", "太阴", "六合"].includes(u) && !d && a(o, "diJia", "地假", `杜门、${m}、${u}同宫于${o.name}，合地假之格，主伏藏逃避、潜伏蓄势。`), s === "惊门" && j(o, "壬") && (i === 2 || u === "九天") && a(o, "renJia", "人假", `壬、惊门${i === 2 ? "临坤二宫" : `合${u}`}于${o.name}，合人假之格，主掩捕追寻。`);
    const p = t.find((b) => Wa.includes(b));
    if (d || s === "伤门" && u === "六合" && p) {
      const b = d ? `丁奇、太阴、杜门下临地盘己于${o.name}` : `${p}、伤门、六合同宫于${o.name}`;
      a(o, "wuJia", "物假", `${b}，合物假之格，主阴私谋密、暗中筹划。`);
    }
    const $ = t.find((b) => Ee.includes(b));
    s === "死门" && $ && u === "九地" && a(o, "guiJia", "鬼假", `死门、${$}、九地同宫于${o.name}，合鬼假之格，主安葬荐度、处理沉滞旧事。`), s === "伤门" && j(o, "庚") && i === 4 && a(o, "shenJia", "神假", `六庚、伤门到巽四宫于${o.name}，合神假之格，主私行得便、间谋可用。`);
  }), e;
}
function io(n) {
  const e = [];
  return Hn.forEach((a) => {
    const o = Va[a];
    if (!o)
      return;
    const t = n.find((i) => j(i, a) && o.includes(i.gong));
    if (!t)
      return;
    const s = {
      乙: "日奇·柔顺协商",
      丙: "月奇·光明显达",
      丁: "星奇·精细暗助"
    }[a] || a, u = {
      乙: "乙奇升殿",
      丙: "丙奇升殿",
      丁: "丁奇升殿"
    };
    e.push({
      key: `pattern:${a}ShengDian:${t.gong}`,
      name: u[a],
      tone: "good",
      summary: `${s}入${t.name}，${a === "丁" ? "火临兑金，" : "得本气之地，"}升殿得位。`,
      palace: t.gong
    });
  }), e;
}
function uo(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.gong;
    for (const t of W(a)) {
      const r = Ya[t], s = xa[t];
      !r || !s || s.palace !== o || e.push({
        key: `pattern:${r.key}:${o}`,
        name: r.name,
        tone: "bad",
        summary: `${t}奇入${a.name}（三奇墓在${s.branch}），${r.name}，${r.result}。`,
        palace: o
      });
    }
  }), e;
}
function co(n) {
  const e = [];
  return n.forEach((a) => {
    for (const o of W(a)) {
      const t = qa[o];
      !t || !t.gongs.includes(a.gong) || e.push({
        key: `pattern:${t.key}:${a.gong}`,
        name: t.name,
        tone: "bad",
        summary: `${o}奇临${a.name}，${t.reason}，为三奇受制，${t.result}。`,
        palace: a.gong
      });
    }
  }), e;
}
function mo(n, e, a) {
  const o = [];
  if (!e || !a)
    return o;
  const t = n.find((s) => pn(s, e)), r = $e(n, a);
  return t && r && t.gong === r.gong && o.push({
    key: `pattern:fuShiTongGong:${t.gong}`,
    name: "符使同宫",
    tone: "good",
    summary: `值符${e}与值使${a}同落${t.name}，乃符使同宫之格，事情有极强的集中力量。`,
    palace: t.gong
  }), o;
}
function go(n, e) {
  const a = [];
  if (e) {
    const o = n.find((t) => pn(t, e));
    o && (o.diPan.stem === "丙" || o.diPan.stem === "丁") && a.push({
      key: `pattern:xiangZuo:${o.gong}`,
      name: "相佐",
      tone: "good",
      summary: `值符${e}加地盘${o.diPan.stem}于${o.name}，合“符加丙丁为相佐”，主助力相辅。`,
      palace: o.gong
    });
  }
  return a;
}
function ho(n, e) {
  const a = [];
  if (!e)
    return a;
  const o = n.find((s) => pn(s, e)), t = o ? he(o, e) : void 0;
  if (!t || t === "庚")
    return a;
  o && o.diPan.stem === "庚" && a.push({
    key: `pattern:tianYiFeiGongGe:${o.gong}`,
    name: "天乙飞宫格",
    tone: "bad",
    summary: `值符${e}所携${t}加地盘庚于${o.name}，名天乙飞宫格，亦名天乙行符与太白格，主值符力量被冲。`,
    palace: o.gong
  });
  const r = no(n, "庚", "tianPan");
  return r && r.diPan.stem === t && a.push({
    key: `pattern:tianYiFuGongGe:${r.gong}`,
    name: "天乙伏宫格",
    tone: "bad",
    summary: `天盘庚加地盘值符${e}所携${t}于${r.name}，名天乙伏宫格，亦名天乙留符格，主贵人受困。`,
    palace: r.gong
  }), a;
}
function lo(n, e) {
  const a = [];
  if (!e)
    return a;
  const o = n.find((r) => pn(r, e));
  if (!o || he(o, e) !== "庚")
    return a;
  const t = n.find((r) => j(r, "丙") && r.diPan.stem === "庚");
  return t && a.push({
    key: `pattern:gengZhiFuBoGe:${t.gong}`,
    name: "勃格",
    tone: "bad",
    summary: `天盘丙加地盘直符庚于${t.name}，值符${e}携六庚，名勃格，主纲纪紊乱、勃逆难成。`,
    palace: t.gong
  }), o.diPan.stem === "丙" && a.push({
    key: `pattern:gengZhiFuGeBo:${o.gong}`,
    name: "格勃",
    tone: "bad",
    summary: `值符${e}携六庚加地盘丙于${o.name}，名飞勃，亦为格勃；古法忌把六庚值符临丙误作吉格。`,
    palace: o.gong
  }), a;
}
function $o(n, e) {
  return e ? yn(e) : n && n !== "甲" ? n : "";
}
function fe(n) {
  return n ? yn(n) : "";
}
function ye(n, e, a) {
  const o = e.charAt(0);
  return e.startsWith("甲") ? `${n}${o}（${e}遁${a}）` : `${n}${o}`;
}
function fo(n, e, a) {
  const o = [], t = $o(e, a);
  if (!t)
    return o;
  const r = n.find((u) => j(u, "庚") && u.diPan.stem === t);
  r && o.push({
    key: `pattern:dayFuGan:${r.gong}`,
    name: "伏干格",
    tone: "bad",
    summary: `天盘庚加日干${e || t}${a != null && a.startsWith("甲") ? `（${a}遁${t}）` : ""}于${r.name}，合“六庚加日干为伏干格”，主日事受太白阻隔。`,
    palace: r.gong
  });
  const s = n.find((u) => j(u, t) && u.diPan.stem === "庚");
  return s && s.gong !== (r == null ? void 0 : r.gong) && o.push({
    key: `pattern:dayFeiGan:${s.gong}`,
    name: "飞干格",
    tone: "bad",
    summary: `日干${e || t}${a != null && a.startsWith("甲") ? `（${a}遁${t}）` : ""}加地盘庚于${s.name}，合“日干加六庚为飞干格”，主日事反临太白，主客两伤。`,
    palace: s.gong
  }), o;
}
function yo(n, e) {
  const a = [
    {
      keyPrefix: "suiGe",
      name: "岁格",
      label: "岁干",
      ganZhi: e.yearGanZhi
    },
    {
      keyPrefix: "yueGe",
      name: "月格",
      label: "月干",
      ganZhi: e.monthGanZhi
    },
    {
      keyPrefix: "shiGe",
      name: "时格",
      label: "时干",
      ganZhi: e.hourGanZhi
    }
  ], o = [];
  for (const t of a) {
    if (!t.ganZhi)
      continue;
    const r = fe(t.ganZhi);
    if (!r)
      continue;
    const s = n.find((i) => j(i, "庚") && i.diPan.stem === r);
    if (!s)
      continue;
    const u = ye(t.label, t.ganZhi, r);
    o.push({
      key: `pattern:${t.keyPrefix}:${s.gong}`,
      name: t.name,
      tone: "bad",
      summary: `天盘庚加${u}于${s.name}，合“六庚加${t.label}为${t.name}”，主事有阻格。`,
      palace: s.gong
    });
  }
  return o;
}
function po(n, e) {
  const a = [
    {
      keyPrefix: "suiGanBoGe",
      name: "岁干勃格",
      label: "岁干",
      ganZhi: e.yearGanZhi
    },
    {
      keyPrefix: "yueGanBoGe",
      name: "月干勃格",
      label: "月干",
      ganZhi: e.monthGanZhi
    },
    {
      keyPrefix: "riGanBoGe",
      name: "日干勃格",
      label: "日干",
      ganZhi: e.dayGanZhi
    },
    {
      keyPrefix: "shiGanBoGe",
      name: "时干勃格",
      label: "时干",
      ganZhi: e.hourGanZhi
    }
  ], o = [];
  for (const t of a) {
    if (!t.ganZhi)
      continue;
    const r = fe(t.ganZhi);
    if (!r)
      continue;
    const s = n.find((i) => j(i, "丙") && i.diPan.stem === r);
    if (!s)
      continue;
    const u = ye(t.label, t.ganZhi, r);
    o.push({
      key: `pattern:${t.keyPrefix}:${s.gong}`,
      name: t.name,
      tone: "bad",
      summary: `天盘丙加${u}于${s.name}，合“丙奇临${t.label}名为勃格”，主纲纪紊乱、行动逆乱。`,
      palace: s.gong
    });
  }
  return o;
}
function bo(n, e) {
  if (!e)
    return [];
  const a = fe(e);
  if (!a)
    return [];
  const o = n.find((r) => j(r, "壬") && r.diPan.stem === a);
  if (!o)
    return [];
  const t = ye("时干", e, a);
  return [
    {
      key: `pattern:diLuoZheBi:${o.gong}`,
      name: "地罗遮蔽",
      tone: "bad",
      summary: `天盘壬加${t}于${o.name}，合“六壬临时干”为地罗遮蔽，亦称地网，主前路遮障、行动受困。`,
      palace: o.gong
    }
  ];
}
function So(n, e) {
  const a = [], o = {
    甲: "己",
    己: "甲",
    乙: "庚",
    庚: "乙",
    丙: "辛",
    辛: "丙",
    丁: "壬",
    壬: "丁",
    戊: "癸",
    癸: "戊"
  };
  Me.includes(e) && a.push({
    key: "pattern:tianFuShi",
    name: "天辅时",
    tone: "good",
    summary: `${e}时，合《奇门宝鉴御定》六甲天辅时，主解厄助成、诸事可谋。`
  });
  const r = {
    甲: "己巳",
    己: "己巳",
    乙: "甲申",
    庚: "甲申",
    丙: "甲午",
    辛: "甲午",
    丁: "甲辰",
    壬: "甲辰",
    戊: "甲寅",
    癸: "甲寅"
  }[n];
  r && e === r && !Me.includes(e) && a.push({
    key: "pattern:tianFuShiVariant",
    name: "天辅时（别传）",
    tone: "good",
    summary: `${n}日${e}时，合《遁甲演义》别传天辅时，主解厄助成，但与《宝鉴》六甲天辅时分列。`
  });
  const s = e.charAt(0);
  return o[n] === s && a.push({
    key: `pattern:wuHeShi:${n}:${e}`,
    name: "五合时",
    tone: "good",
    summary: `${n}日${e}时，日干与时干五合，合《奇门宝鉴御定》五合时；其吉与天辅时同，但宜谋和合、隐秘诸事，不宜专作雪冤解释。`
  }), a;
}
function Po(n, e) {
  const a = [];
  if (!e)
    return a;
  const o = $e(n, e);
  if (o && o.diPan.stem === "丁") {
    const r = Ln.includes(o.renPan.door) ? `又得${o.renPan.door}三吉门，谋秘密、阴私、宴会和合之事更利。` : `${o.renPan.door}非三吉门，偏利秘密、阴私、和合之事，仍需合看门星吉凶。`;
    a.push({
      key: `pattern:yunvShoumen:${o.gong}`,
      name: "玉女守门",
      tone: "good",
      summary: `值使${e}加地盘丁奇于${o.name}，合《奇门宝鉴御定》“地盘六丁守直使之门”为玉女守门，亦称守户；${r}`,
      palace: o.gong
    });
  }
  return a;
}
function To(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.renPan.door;
    if (!o)
      return;
    const t = Xn[o], r = a.element;
    t && r && tn(t, r) && e.push({
      key: `pattern:menPo:${a.gong}`,
      name: "门迫",
      tone: "bad",
      summary: `${o}（${t}）克${a.name}（${r}），乃门迫之格，主此宫事务受阻。`,
      palace: a.gong
    });
  }), e;
}
function Go(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.renPan.door;
    if (!o)
      return;
    const t = Xn[o], r = a.element;
    !t || !r || (U(r, t) && e.push({
      key: `pattern:gongShengMen:${a.gong}`,
      name: "宫生门",
      tone: "good",
      summary: `${a.name}（${r}）生${o}（${t}），此地利助事之象。`,
      palace: a.gong
    }), U(t, r) && e.push({
      key: `pattern:menShengGong:${a.gong}`,
      name: "门生宫",
      tone: "good",
      summary: `${o}（${t}）生${a.name}（${r}），此事有利该宫方位。`,
      palace: a.gong
    }));
  }), e;
}
function Bo(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.gong;
    for (const t of W(a)) {
      const r = Xa[t];
      r && r.includes(o) && e.push({
        key: `pattern:jiXing:${t}:${a.gong}`,
        name: `${t}击刑`,
        tone: "bad",
        summary: `${t}在${a.name}击刑（${t}在此宫落于相刑之位），主规则、口舌、文书方面要小心。`,
        palace: o
      });
    }
  }), e;
}
function ko(n, e = "tianPan") {
  const a = [];
  return n.forEach((o) => {
    const t = e === "tianPan" ? W(o) : [o.diPan.stem];
    for (const r of t) {
      if (!r || e === "tianPan" && Hn.includes(r))
        continue;
      const s = Za(r);
      if (s && s === o.gong) {
        const u = Ha(r);
        a.push({
          key: `pattern:ruMu:${r}:${o.gong}:${e === "diPan" ? "di" : "tian"}`,
          name: `${r}入墓`,
          tone: "bad",
          summary: `${r}在${o.name}入墓${u ? `（墓在${u}）` : ""}，主能量收敛、事情停滞或难以施展。`,
          palace: o.gong
        });
      }
    }
  }), a;
}
function vo(n) {
  const e = [];
  return n.forEach((a) => {
    const o = a.diPan.stem;
    if (o)
      for (const t of W(a)) {
        const r = ua(t, o);
        r && e.push({
          key: `pattern:stemPair:${t}_${o}:${a.gong}`,
          name: r.name,
          tone: r.type,
          summary: `天盘${t}加地盘${o}于${a.name}，${r.summary}`,
          palace: a.gong
        });
      }
  }), e;
}
function jo(n) {
  const { jiuGongGe: e, zhiFu: a, zhiShi: o, yearGanZhi: t, monthGanZhi: r, dayStem: s, dayGanZhi: u, hourGanZhi: i } = n;
  return [
    // 1. 九大遁格
    ...eo(e),
    // 2. 三奇格局
    ...ao(e),
    ...oo(e, o),
    ...to(e, a),
    ...ro(e),
    ...so(e),
    ...io(e),
    ...uo(e),
    ...co(e),
    // 3. 值符值使关系
    ...mo(e, a, o),
    ...go(e, a),
    ...ho(e, a),
    ...lo(e, a),
    ...fo(e, s, u),
    ...yo(e, { yearGanZhi: t, monthGanZhi: r, hourGanZhi: i }),
    ...po(e, { yearGanZhi: t, monthGanZhi: r, dayGanZhi: u, hourGanZhi: i }),
    ...bo(e, i),
    ...s && i ? So(s, i) : [],
    // 4. 玉女守门
    ...Po(e, o),
    // 5. 八门格局
    ...To(e),
    ...Go(e),
    // 6. 击刑（天盘干）
    ...Bo(e),
    // 7. 入墓（天盘干）
    ...ko(e, "tianPan"),
    // 8. 天地盘干命名格局
    ...vo(e)
  ];
}
const Ce = {
  冬至: [1, 7, 4],
  小寒: [2, 8, 5],
  大寒: [3, 9, 6],
  立春: [8, 5, 2],
  雨水: [9, 6, 3],
  惊蛰: [1, 7, 4],
  春分: [3, 9, 6],
  清明: [4, 1, 7],
  谷雨: [5, 2, 8],
  立夏: [4, 1, 7],
  小满: [5, 2, 8],
  芒种: [6, 3, 9]
}, we = {
  夏至: [9, 3, 6],
  小暑: [8, 2, 5],
  大暑: [7, 1, 4],
  立秋: [2, 5, 8],
  处暑: [1, 4, 7],
  白露: [9, 3, 6],
  秋分: [7, 1, 4],
  寒露: [6, 9, 3],
  霜降: [5, 8, 2],
  立冬: [6, 9, 3],
  小雪: [5, 8, 2],
  大雪: [4, 7, 1]
};
function ae(n) {
  if (Ce[n]) return { isYangDun: !0, ju: Ce[n] };
  if (we[n]) return { isYangDun: !1, ju: we[n] };
  throw new Error(`找不到节气 "${n}" 对应的局数规则。`);
}
const Fe = Array.from({ length: 60 }, (n, e) => En[e % 10] + C[e % 12]), Do = /* @__PURE__ */ new Set(["甲子", "己卯", "甲午", "己酉"]), dn = ["上元", "中元", "下元"], oe = (n) => n.getLunarDay().getSixtyCycle().getName(), An = (n, e) => Math.round(Number(e.getJulianDay()) - Number(n.getJulianDay())), Un = (n, e = 480, a) => {
  const o = n.getJulianDay().getSolarTime();
  if (e === 480 && !a) return o.getHour() >= 23 ? o.getSolarDay().next(1) : o.getSolarDay();
  const t = ta(o.getYear(), o.getMonth() - 1, o.getDay(), o.getHour() - 8, o.getMinute(), o.getSecond()), r = a ? Ca(new Date(t), a) * 60 : e, s = new Date(t + r * 6e4), u = Qn.fromYmdHms(s.getUTCFullYear(), s.getUTCMonth() + 1, s.getUTCDate(), s.getUTCHours(), s.getUTCMinutes(), s.getUTCSeconds());
  return u.getHour() >= 23 ? u.getSolarDay().next(1) : u.getSolarDay();
}, Ne = (n) => `${n.getYear()}-${String(n.getMonth()).padStart(2, "0")}-${String(n.getDay()).padStart(2, "0")}`;
function Mo(n, e, a, o = 480, t) {
  if (e !== "chaibu" && e !== "zhirun" && e !== "maoshan") throw new Error(`未知的奇门定局方法：${String(e)}。`);
  const r = Qn.fromYmdHms(n.year, n.month, n.day, n.hour, n.minute, n.second), s = n.hour >= 23 ? r.getSolarDay().next(1) : r.getSolarDay(), u = a ? Qn.fromYmdHms(a.year, a.month, a.day, a.hour, a.minute, a.second) : o === 480 && !t ? r : (() => {
    const S = ta(n.year, n.month - 1, n.day, n.hour, n.minute, n.second) - o * 6e4, P = new Date(S + 8 * 36e5);
    return Qn.fromYmdHms(P.getUTCFullYear(), P.getUTCMonth() + 1, P.getUTCDate(), P.getUTCHours(), P.getUTCMinutes(), P.getUTCSeconds());
  })(), i = u.getTerm(), l = i.getName();
  if (e === "maoshan") {
    const S = u.getJulianDay().getDay() - i.getJulianDay().getDay(), P = Math.min(2, Math.max(0, Math.floor(S / 5))), D = ae(l);
    return {
      isYangDun: D.isYangDun,
      juShu: D.ju[P],
      yuan: dn[P],
      jieQi: l,
      actualJieQi: l,
      juMethod: e,
      isZhiRun: !1,
      juMethodNote: `茅山道人法定局：按${l}交节瞬时起算，每五日一换元定${dn[P]}，不寻符头、不置闰`
    };
  }
  if (e === "chaibu") {
    const S = Fe.indexOf(oe(s));
    if (S < 0) throw new Error("无法识别定局日干支。");
    const P = Math.floor(S / 5) % 3, D = Fe[S - S % 5], I = s.next(-(S % 5)), X = An(I, Un(i, o, t)), J = ae(l);
    return {
      isYangDun: J.isYangDun,
      juShu: J.ju[P],
      yuan: dn[P],
      jieQi: l,
      actualJieQi: l,
      juMethod: e,
      fuTou: D,
      fuTouDate: Ne(I),
      chaoShenOrJieQi: X === 0 ? "正授" : X > 0 ? "超神" : "接气",
      isZhiRun: !1,
      juMethodNote: `拆补法定局：${D}为甲己符头，按日干支五日一元定${dn[P]}，不置闰`
    };
  }
  let d = i, m;
  for (let S = 0; S < 240; S++, d = d.next(-1)) {
    const P = Un(d, o, t);
    if (!P.isAfter(s) && Do.has(oe(P))) {
      m = P;
      break;
    }
  }
  if (!m) throw new Error("置闰法无法在前十年内定位天然正授符头。");
  const p = Math.floor(An(m, s) / 15);
  let $ = d, b = !1;
  for (let S = 0; S < p; S++) {
    const P = m.next(15), D = $.next(1), I = !b && ["芒种", "大雪"].includes($.getName()) && An(P, Un(D, o, t)) >= 9;
    m = P, I || ($ = D), b = I;
  }
  const B = Math.floor(An(m, s) / 5), k = m.next(B * 5), f = $.getName(), h = An(m, Un($, o, t)), T = ae(f), g = b ? "超神" : h === 0 ? "正授" : h > 0 ? "超神" : "接气", y = b ? `置闰法定局：${f}累计超神达到置闰门槛，重复本节三元；当前为闰奇${dn[B]}` : g === "正授" ? `置闰法定局：${f}交节日恰逢上元符头，为正授${dn[B]}` : g === "超神" ? `置闰法定局：上元符头先于${f}交节${h}个整日，为超神${dn[B]}` : `置闰法定局：${f}交节先于上元符头${Math.abs(h)}个整日，为接气${dn[B]}`;
  return {
    isYangDun: T.isYangDun,
    juShu: T.ju[B],
    yuan: dn[B],
    jieQi: f,
    actualJieQi: l,
    juMethod: e,
    fuTou: oe(k),
    fuTouDate: Ne(k),
    chaoShenOrJieQi: g,
    isZhiRun: b,
    juMethodNote: y
  };
}
const Eo = Array.from({ length: 60 }, (n, e) => En[e % 10] + C[e % 12]), te = 1864, Ie = (n, e) => (n % e + e) % e;
function ce(n, e) {
  const a = Eo.indexOf(n);
  if (a < 0) throw new Error(`${e}无效：${n}`);
  return a;
}
function ca(n) {
  return { isYangDun: !1, juShu: [1, 4, 7][n], yuan: ["上元", "中元", "下元"][n] };
}
function Co(n, e) {
  return ce(n, "月干支"), ca(Math.floor(ce(e, "年干支") / 5) % 3);
}
function wo(n, e) {
  const a = ce(n, "年干支");
  if (e !== void 0 && !Number.isInteger(e)) throw new Error(`无法识别公历年份：${e}`);
  const o = e === void 0 ? te + a : [e, e - 1, e + 1].find((t) => Ie(t - te, 60) === a);
  if (o === void 0) throw new Error(`公历年与年干支不匹配：${e}、${n}`);
  return ca(Math.floor(Ie(o - te, 180) / 60));
}
const Fo = { 戊: 3, 己: 2, 庚: 8, 辛: 9, 壬: 4, 癸: 4 };
function No(n) {
  const e = [];
  for (const a of n) for (const o of W(a)) {
    const t = a.diPan.stem, r = ua(o, t);
    if (!r) throw new Error(`无法识别奇门天地盘干组合：${o}${t}。`);
    const s = (i, l) => e.push({ gong: a.gong, heavenStem: o, earthStem: t, relation: i, pattern: l });
    s("命名格局", `${r.name}：${r.summary}`);
    const u = Vn[o];
    (u == null ? void 0 : u.palace) === a.gong && s("入墓", `${o}入${a.name}墓库（墓在${u.branch}），能量收敛，事情容易停在原地`), Fo[o] === a.gong && s("击刑", `${o}在${a.name}击刑，规则、口舌、文书方面要小心`);
  }
  return e;
}
const Io = ["开门", "休门", "生门"], zo = ["伤门", "死门", "惊门"], Ao = ["值符", "太阴", "六合", "九天", "九地"], ze = ["螣蛇", "白虎", "玄武"], Oo = { 开门: "求官/事业/求职", 生门: "求财/合作/投资", 休门: "休养/安宁/关系" };
function Qo(n, e = [], a = [], o) {
  const t = new Set(e.map((i) => le[i]).filter(Boolean)), r = (i, l) => a.filter((d) => {
    var m;
    return d.tone === l && ((m = d.palaces) != null ? m : d.palace ? [d.palace] : []).includes(i);
  }).map((d) => d.name), s = [], u = [];
  for (const i of n) {
    if (i.gong === 5) continue;
    const { gong: l, name: d, direction: m, tianPan: p, renPan: $, shenPan: b } = i, B = r(l, "good"), k = r(l, "bad");
    if (!(o != null && o.isWuBuYuShi) && Io.includes($.door) && !t.has(l) && !ze.includes(b.god) && !k.length) {
      const h = [$.door];
      Ao.includes(b.god) && h.push(`值${b.god}`);
      const T = [p.stem, p.companionStem].find((y) => y && "乙丙丁".includes(y));
      T && h.push(`${T}奇合${$.door}`), h.push(...B.map((y) => `吉格:${y}`));
      const g = Oo[$.door] + (b.god === "值符" ? "/急难见贵" : "");
      s.push({ gong: l, name: d, direction: m, use: g, reasons: [...new Set(h)] });
    }
    const f = [];
    zo.includes($.door) && f.push($.door), ze.includes(b.god) && f.push(b.god), t.has(l) && f.push("空亡"), f.push(...k.map((h) => `凶格:${h}`)), f.length && u.push({ gong: l, name: d, direction: m, use: "宜避之方", reasons: [...new Set(f)] });
  }
  return { goodDirections: s, avoidDirections: u };
}
const Ro = /* @__PURE__ */ new Set([1, 8, 3, 4]), Ae = (n, e) => n === 5 ? "中宫" : Ro.has(n) === e ? "内宫" : "外宫";
function Jo(n) {
  const { isYangDun: e, zhiFuLandingPalace: a, zhiShiLandingPalace: o, isFuyin: t, isFanyin: r, hasHorse: s, hasVoid: u } = n;
  if ([a, o].some((T) => !Number.isInteger(T) || T < 1 || T > 9)) throw new Error("奇门应期宫位必须是 1-9 的整数。");
  const i = Ae(a, e), l = Ae(o, e), d = e ? "阳遁" : "阴遁";
  let m = i === "内宫" ? 1 : 0, p = i === "外宫" ? 1 : 0;
  const $ = [i === "中宫" ? `值符通用参考落${a}宫（中宫），盘内远近取象居中` : `值符通用参考落${a}宫（${d}${i}${i === "内宫" ? "速" : "迟"}应取象），盘内远近取象偏${i === "内宫" ? "近" : "远"}`];
  if (l === "内宫" && (m++, $.push(`值使落${o}宫（${d}内宫），应期略快`)), l === "外宫" && (p++, $.push(`值使落${o}宫（${d}外宫），应期略迟`)), t && (p += 2, $.push("伏吟局，事势迟滞，需等待重复推动或外部条件改变")), r && (m++, $.push("反吟局，事势反复，应期虽快但不稳定，需防变数")), s && (m++, $.push("驿马发动，出现行动、迁移、消息流转时更容易触发进展")), u && (p += 2, $.push("空亡入局，需填实或冲实之月日方应，应期偏迟"), n.voidBranches.length)) {
    const T = n.voidBranches.map((g) => {
      const y = C.indexOf(g);
      return y < 0 ? g : `${g}（逢${C[(y + 6) % 12]}冲实）`;
    }).join("、");
    $.push(`空亡在${T}，待填实/冲实之月日应`);
  }
  n.classicPatterns.length && $.push("未选定事项用神，经典格局保留为全盘资料，不进入值符通用参考的应期节奏");
  const b = p >= m + 2 ? "慢" : m >= p + 2 ? "快" : "中", B = $.filter((T) => /逢|填实|冲实|行动|迁移|消息流转|条件具备|处理阻滞/.test(T)), k = B.length ? B : ["结合问题期限，观察值符通用参考宫所代表的人事是否出现可核验的实际进展"], f = ["快、中、慢只表示盘内相对节奏，不对应固定日数、月数或公历日期", "空亡、马星等只给候选触发条件，必须结合问题期限和现实事件核验", "未按具体问题选定用神时，本结果只能作为值符落宫的通用参考"], h = [`盘内应期节奏为${b}，不机械换算固定天数。`];
  return s && h.push("马星冲动，应期较快，宜主动把握时机。"), u && h.push("空亡填实/冲实后方应，需耐心等待相应月日。"), t && h.push("伏吟局主迟滞，需反复推动或等待外因触发。"), r && h.push("反吟局主反复，虽快但易生变数，多做预案。"), i === "内宫" && !u && !t && h.push("值符通用参考落内宫，盘内节奏偏近。"), i === "外宫" && !s && !r && h.push("值符通用参考落外宫，盘内节奏偏远。"), { rhythm: b, sources: $, triggerConditions: k, limitations: f, description: h.join("") };
}
const jn = { year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }, Zn = (n) => Object.fromEntries(n.flatMap(([e, a]) => [[e, a], [a, e]])), Lo = Zn(["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"]), Ho = Zn(["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"]), Zo = Zn(["子未", "丑午", "寅巳", "卯辰", "申亥", "酉戌"]), xo = Zn(["甲己", "乙庚", "丙辛", "丁壬", "戊癸"]), Yo = Zn(["甲庚", "乙辛", "丙壬", "丁癸"]), qo = { 甲: "土", 己: "土", 乙: "金", 庚: "金", 丙: "水", 辛: "水", 丁: "木", 壬: "木", 戊: "火", 癸: "火" }, Oe = { 水局: ["申", "子", "辰"], 木局: ["亥", "卯", "未"], 火局: ["寅", "午", "戌"], 金局: ["巳", "酉", "丑"] };
function Uo(n, e) {
  return "子卯".includes(n) && "子卯".includes(e) && n !== e ? "无礼之刑" : "寅巳申".includes(n) && "寅巳申".includes(e) && n !== e ? "无恩之刑" : "丑戌未".includes(n) && "丑戌未".includes(e) && n !== e ? "恃势之刑" : "辰午酉亥".includes(n) && n === e ? "自刑" : "";
}
function _o(n) {
  const e = Object.entries(n).filter(([, i]) => i && i.length >= 2).map(([i, l]) => ({ key: i, gan: l[0], zhi: l[1] })), a = [];
  for (let i = 0; i < e.length; i++) for (let l = i + 1; l < e.length; l++) {
    const d = e[i], m = e[l], p = `${jn[d.key]}${d.zhi}与${jn[m.key]}${m.zhi}`, $ = (B, k, f) => a.push({ type: B, pillars: [d.key, m.key], values: k, description: f });
    Lo[d.zhi] === m.zhi && $("六合", [d.zhi, m.zhi], `${p}六合，主和合顺利。`), Ho[d.zhi] === m.zhi && $("六冲", [d.zhi, m.zhi], `${p}六冲，主冲突变动。`), Zo[d.zhi] === m.zhi && $("相害", [d.zhi, m.zhi], `${p}相害，主暗伤不利。`);
    const b = Uo(d.zhi, m.zhi);
    b && $("相刑", [d.zhi, m.zhi], `${p}${b}，主是非官非。`), xo[d.gan] === m.gan && $("天干五合", [d.gan, m.gan], `${jn[d.key]}${d.gan}与${jn[m.key]}${m.gan}天干五合（化${qo[d.gan]}），主合作契机。`), Yo[d.gan] === m.gan && $("天干相冲", [d.gan, m.gan], `${jn[d.key]}${d.gan}与${jn[m.key]}${m.gan}天干相冲，主对立矛盾。`);
  }
  const o = e.map((i) => i.zhi), t = Object.fromEntries(e.map((i) => [i.zhi, i.key])), r = Object.entries(Oe).map(([i, l]) => ({ group: i, members: l.filter((d) => o.includes(d)) })).filter((i) => i.members.length === 3), s = new Set(r.flatMap((i) => i.members)), u = Object.entries(Oe).map(([i, l]) => ({ group: i, members: l.filter((d) => o.includes(d) && !s.has(d)) })).filter((i) => i.members.length === 2);
  for (const i of r) a.push({ type: "三合", pillars: i.members.map((l) => t[l]).filter(Boolean), values: i.members, description: `${i.members.join("、")}合${i.group}，主气运凝聚。` });
  for (const i of u) a.push({ type: "半合", pillars: i.members.map((l) => t[l]).filter(Boolean), values: i.members, description: `${i.members.join("、")}半合${i.group}，合而不全，有合作之意但力未足。` });
  return a;
}
const Ko = Object.fromEntries([
  ["立春,雨水,惊蛰,春分", "木"],
  ["清明,谷雨,小暑,大暑,寒露,霜降,小寒,大寒", "土"],
  ["立夏,小满,芒种,夏至", "火"],
  ["立秋,处暑,白露,秋分", "金"],
  ["立冬,小雪,大雪,冬至", "水"]
].flatMap(([n, e]) => n.split(",").map((a) => [a, e]))), Wo = {
  建: { fortune: "凶", meaning: "建为岁君，宜不宜动土、开仓，出行上任尚可" },
  除: { fortune: "吉", meaning: "除为扫舍，宜解除、治病、扫舍，忌出行嫁娶" },
  满: { fortune: "凶", meaning: "满为福德，宜祭祀、祈福、进人口，忌栽种下葬" },
  平: { fortune: "凶", meaning: "平为六合，宜修造、动土，忌嫁娶出行" },
  定: { fortune: "吉", meaning: "定为官符，宜冠带、嫁娶、订盟，忌词讼出行" },
  执: { fortune: "吉", meaning: "执为小耗，宜祭祀、捕捉、修造，忌移徙出行" },
  破: { fortune: "凶", meaning: "破为大耗，诸事不宜，宜破屋坏垣" },
  危: { fortune: "吉", meaning: "危为极富，宜安床、祭祀，忌登高出行" },
  成: { fortune: "吉", meaning: "成为天府，宜开市、嫁娶、签约，忌词讼出行" },
  收: { fortune: "凶", meaning: "收为天仓，宜收债、纳财，忌开市出行" },
  开: { fortune: "吉", meaning: "开为文昌，宜开市、嫁娶，忌安葬出行" },
  闭: { fortune: "凶", meaning: "闭为天狱，宜安葬、收藏，忌开市出行" }
};
function Xo(n, e, a = e, o = 480) {
  const t = new Date(e.getTime() + o * 6e4), r = t.getUTCFullYear(), s = t.getUTCMonth() + 1, u = t.getUTCDate(), i = new Date(a.getTime() + 8 * 36e5), l = Qn.fromYmdHms(i.getUTCFullYear(), i.getUTCMonth() + 1, i.getUTCDate(), i.getUTCHours(), i.getUTCMinutes(), i.getUTCSeconds()), d = l.getTerm(), m = d.getName(), p = d.getJulianDay().getSolarTime(), $ = Math.floor(l.getJulianDay().getDay() - p.getJulianDay().getDay()), b = Math.min(2, Math.floor($ / 5)), B = ["上元", "中元", "下元"][b], k = m === "冬至" && p.getMonth() === 12 ? p.getYear() + 1 : p.getYear(), f = { jieQi: m, phase: B, phaseIndex: b, solarTermEvidence: wa(m, k) }, h = Ko[m];
  if (!h) throw new Error(`无法识别节气 "${m}" 的五行属性。`);
  const T = n.day[0], g = ba(T);
  let y, S;
  if (g === h ? (y = "得时", S = `${T}属${g}，与节令${h}比和，当令而旺。`) : U(h, g) ? (y = "受生", S = `节令${h}生${T}之${g}，得令相助。`) : U(g, h) ? (y = "被耗", S = `${T}之${g}生节令${h}，泄气被耗。`) : tn(h, g) ? (y = "受克", S = `节令${h}克${T}之${g}，受制不吉。`) : (y = "持平", S = `${T}之${g}克节令${h}，虽能克令但亦耗力，持平。`), i.getUTCFullYear() < 1900 || i.getUTCFullYear() > 2200) throw new Error("奇门月相证据当前支持 1900-2200 年的当地钟表。");
  const P = Sa.fromYmd(r, s, u).getLunarDay(), D = P.getPhase(), I = D.getName(), X = ["新月", "上弦", "上弦", "满月", "满月", "下弦", "下弦", "下弦"][D.getIndex()], J = Fa(a.getTime()), M = P.getDuty().getName(), v = Wo[M];
  if (!v) throw new Error(`无法识别建除十二神 "${M}"。`);
  return {
    currentJieQi: m,
    seasonalElement: h,
    jieQiPhase: f,
    dayStem: T,
    dayElement: g,
    seasonRelation: y,
    seasonRelationDescription: S,
    lunarPhase: X,
    lunarPhaseDetail: I,
    moonPhaseEvidence: J,
    lunarPhaseConsistency: I === J.eightPhaseName,
    ...ve({ year: r, month: s, day: u }) ? { lunarDateWarning: ve({ year: r, month: s, day: u }) } : {},
    dayOfficer: M,
    dayOfficerFortuneLabel: v.fortune,
    dayOfficerAdvice: v.meaning,
    ganzhiInteractions: _o(n)
  };
}
const Vo = ["开门", "休门", "生门"], Qe = ["伤门", "死门", "惊门"], ma = ["值符", "太阴", "六合", "九天", "九地"], me = ["螣蛇", "白虎", "玄武"], nt = { 天蓬: "水", 天芮: "土", 天冲: "木", 天辅: "木", 天禽: "土", 天心: "金", 天柱: "金", 天任: "土", 天英: "火" }, et = Object.fromEntries(C.map((n) => [n, oa(n)])), Re = Array.from({ length: 60 }, (n, e) => En[e % 10] + C[e % 12]), Je = (n) => {
  const e = C.indexOf(n);
  return e < 0 ? void 0 : C[(e + 6) % 12];
}, at = {
  甲: { stemElement: "木", palaceElement: "金", palaces: [6, 7], issue: "木被金克" },
  乙: { stemElement: "木", palaceElement: "金", palaces: [6, 7], issue: "木被金克" },
  丙: { stemElement: "火", palaceElement: "水", palaces: [1], issue: "火被水克" },
  丁: { stemElement: "火", palaceElement: "水", palaces: [1], issue: "火被水克" },
  戊: { stemElement: "土", palaceElement: "木", palaces: [3, 4], issue: "土被木克" },
  己: { stemElement: "土", palaceElement: "木", palaces: [3, 4], issue: "土被木克" },
  庚: { stemElement: "金", palaceElement: "火", palaces: [9], issue: "金被火克" },
  辛: { stemElement: "金", palaceElement: "火", palaces: [9], issue: "金被火克" },
  壬: { stemElement: "水", palaceElement: "土", palaces: [2, 8], issue: "水被土克" },
  癸: { stemElement: "水", palaceElement: "土", palaces: [2, 8], issue: "水被土克" }
}, Le = {
  甲: "主木性直瘦、青蓝，兼丝麻布帛花果",
  乙: "主木性直瘦、青蓝，兼丝麻布帛花果",
  丙: "主火性尖斜华彩、赤紫，兼文书羽毛",
  丁: "主火性尖斜华彩、赤紫，兼文书羽毛",
  戊: "主土性方厚盘旋，兼沙土陶瓷",
  己: "主土性方厚盘旋，兼沙土陶瓷",
  庚: "主金性圆坚洁白，兼铁石有声",
  辛: "主金性圆坚洁白，兼铁石有声",
  壬: "主水族纹曲、苍黑，兼鳞甲珍珠",
  癸: "主水族纹曲、苍黑，兼鳞甲珍珠"
}, He = {
  天蓬: "主白色水象",
  天芮: "主黑色土象",
  天冲: "主碧色木象",
  天辅: "主绿色木象",
  天禽: "主黄色土象",
  天心: "主白色金象",
  天柱: "主赤色金象",
  天任: "主白黄土象",
  天英: "主紫赤火象"
}, Ze = {
  值符: "主贵物财帛、首领之物",
  螣蛇: "主怪异虚花、歪斜之物",
  太阴: "主雕琢文书、羽毛飞物",
  六合: "主布帛果实、两体交连",
  白虎: "主伤损金石、锋芒破危",
  玄武: "主水族胎形、字迹纹曲、秽污之物",
  九地: "主深藏旧物、神祇暗昧",
  九天: "主利器盘旋、有声有足、光亮之物"
}, xe = {
  休门: "主坑坎包裹、休息聚藏",
  生门: "主初成高大、发生隆起",
  伤门: "主转动有声、震动捕获",
  杜门: "主闭塞难通、未成隐藏",
  景门: "主华彩光芒、投书发扬",
  死门: "主废缺不活、吊死行刑",
  惊门: "主损伤缺口、歪斜惊惶",
  开门: "主通利刚健、圆转能动"
};
function an(n, e) {
  return n.some((a) => a.name === e);
}
function _n(n, e) {
  return n.some((a) => a === e || a.includes(e));
}
function ge(n, e) {
  var a;
  return ((a = n.find((o) => o.gong === e)) == null ? void 0 : a.name) || `${e}宫`;
}
function K(n, e) {
  if (e)
    return n.find((a) => a.gong === e);
}
function ot(n, e) {
  if (e)
    return n.find((a) => pn(a, e));
}
function Ye(n, e) {
  if (e)
    return n.find((a) => a.renPan.door === e);
}
function Kn(n, e) {
  return n.find((a) => a.shenPan.god === e);
}
function on(n, e) {
  if (e)
    return n.find((a) => j(a, e));
}
function tt(n, e) {
  if (!(!n || !e)) {
    if (n === e) return "旺";
    if (U(n, e)) return "相";
    if (tn(n, e)) return "休";
    if (tn(e, n)) return "囚";
    if (U(e, n)) return "废";
  }
}
const rt = {
  1: 9,
  2: 8,
  3: 7,
  4: 6,
  6: 4,
  7: 3,
  8: 2,
  9: 1
}, qe = /* @__PURE__ */ new Set(["甲", "乙", "丙", "丁", "戊"]), st = /* @__PURE__ */ new Set(["己", "庚", "辛", "壬", "癸"]), it = /* @__PURE__ */ new Set(["寅", "巳", "申", "亥"]), ut = /* @__PURE__ */ new Set(["子", "卯", "午", "酉"]), ct = /* @__PURE__ */ new Set(["丑", "辰", "未", "戌"]), mt = /* @__PURE__ */ new Set([...ma, ...me]), gt = /* @__PURE__ */ new Set(["天蓬", "天任", "天冲", "天辅", "天禽"]), ht = /* @__PURE__ */ new Set(["天英", "天芮", "天柱", "天心"]), lt = /* @__PURE__ */ new Set([1, 8, 3, 4]), dt = /* @__PURE__ */ new Set([9, 2, 7, 6]), $t = {
  冬至: { baseTerm: "冬至", deBranch: "卯", xingBranch: "酉" },
  小寒: { baseTerm: "冬至", deBranch: "卯", xingBranch: "酉" },
  大寒: { baseTerm: "冬至", deBranch: "卯", xingBranch: "酉" },
  立春: { baseTerm: "立春", deBranch: "辰", xingBranch: "戌" },
  雨水: { baseTerm: "立春", deBranch: "辰", xingBranch: "戌" },
  惊蛰: { baseTerm: "立春", deBranch: "辰", xingBranch: "戌" },
  春分: { baseTerm: "春分", deBranch: "午", xingBranch: "子" },
  清明: { baseTerm: "春分", deBranch: "午", xingBranch: "子" },
  谷雨: { baseTerm: "春分", deBranch: "午", xingBranch: "子" },
  立夏: { baseTerm: "立夏", deBranch: "未", xingBranch: "丑" },
  小满: { baseTerm: "立夏", deBranch: "未", xingBranch: "丑" },
  芒种: { baseTerm: "立夏", deBranch: "未", xingBranch: "丑" },
  夏至: { baseTerm: "夏至", deBranch: "酉", xingBranch: "卯" },
  小暑: { baseTerm: "夏至", deBranch: "酉", xingBranch: "卯" },
  大暑: { baseTerm: "夏至", deBranch: "酉", xingBranch: "卯" },
  立秋: { baseTerm: "立秋", deBranch: "戌", xingBranch: "辰" },
  处暑: { baseTerm: "立秋", deBranch: "戌", xingBranch: "辰" },
  白露: { baseTerm: "立秋", deBranch: "戌", xingBranch: "辰" },
  秋分: { baseTerm: "秋分", deBranch: "子", xingBranch: "午" },
  寒露: { baseTerm: "秋分", deBranch: "子", xingBranch: "午" },
  霜降: { baseTerm: "秋分", deBranch: "子", xingBranch: "午" },
  立冬: { baseTerm: "立冬", deBranch: "丑", xingBranch: "未" },
  小雪: { baseTerm: "立冬", deBranch: "丑", xingBranch: "未" },
  大雪: { baseTerm: "立冬", deBranch: "丑", xingBranch: "未" }
}, ft = {
  甲寅: "孟甲",
  甲申: "孟甲",
  甲子: "仲甲",
  甲午: "仲甲",
  甲辰: "季甲",
  甲戌: "季甲"
}, yt = {
  甲: "丑",
  己: "丑",
  乙: "子",
  庚: "子",
  丙: "寅",
  辛: "寅",
  丁: "巳",
  壬: "巳",
  戊: "申",
  癸: "申"
}, pt = {
  甲: { direction: "正西", palaces: [7] },
  乙: { direction: "正西", palaces: [7] },
  丙: { direction: "正北", palaces: [1] },
  丁: { direction: "正北", palaces: [1] },
  戊: { direction: "正东", palaces: [3] },
  己: { direction: "正东", palaces: [3] },
  庚: { direction: "正南", palaces: [9] },
  辛: { direction: "正南", palaces: [9] },
  壬: { direction: "四维", palaces: [8, 4, 2, 6] },
  癸: { direction: "四维", palaces: [8, 4, 2, 6] }
}, bt = {
  寅: "寅",
  卯: "寅",
  辰: "寅",
  巳: "巳",
  午: "巳",
  未: "巳",
  申: "申",
  酉: "申",
  戌: "申",
  亥: "亥",
  子: "亥",
  丑: "亥"
}, St = {
  寅: { direction: "东方", palace: 3 },
  午: { direction: "东方", palace: 3 },
  戌: { direction: "东方", palace: 3 },
  亥: { direction: "南方", palace: 9 },
  卯: { direction: "南方", palace: 9 },
  未: { direction: "南方", palace: 9 },
  申: { direction: "西方", palace: 7 },
  子: { direction: "西方", palace: 7 },
  辰: { direction: "西方", palace: 7 },
  巳: { direction: "北方", palace: 1 },
  酉: { direction: "北方", palace: 1 },
  丑: { direction: "北方", palace: 1 }
}, Pt = {
  寅: "巳",
  卯: "巳",
  辰: "巳",
  巳: "卯",
  午: "卯",
  未: "卯",
  申: "午",
  酉: "午",
  戌: "午",
  亥: "酉",
  子: "酉",
  丑: "酉"
}, Tt = {
  申: "卯",
  子: "卯",
  辰: "卯",
  巳: "子",
  酉: "子",
  丑: "子",
  亥: "午",
  卯: "午",
  未: "午",
  寅: "酉",
  午: "酉",
  戌: "酉"
}, Gt = {
  甲子: { tianMu: { ganZhi: "庚午", branch: "午" }, diEr: { ganZhi: "戊辰", branch: "辰" } },
  甲戌: { tianMu: { ganZhi: "庚辰", branch: "辰" }, diEr: { ganZhi: "戊寅", branch: "寅" } },
  甲申: { tianMu: { ganZhi: "庚寅", branch: "寅" }, diEr: { ganZhi: "戊子", branch: "子" } },
  甲午: { tianMu: { ganZhi: "庚子", branch: "子" }, diEr: { ganZhi: "戊戌", branch: "戌" } },
  甲辰: { tianMu: { ganZhi: "庚戌", branch: "戌" }, diEr: { ganZhi: "戊申", branch: "申" } },
  甲寅: { tianMu: { ganZhi: "庚申", branch: "申" }, diEr: { ganZhi: "戊午", branch: "午" } }
}, Bt = {
  甲子: "戊",
  甲戌: "己",
  甲申: "庚",
  甲午: "辛",
  甲辰: "壬",
  甲寅: "癸"
}, kt = {
  甲子: { gu: ["戌", "亥"], xu: ["辰", "巳"] },
  甲戌: { gu: ["申", "酉"], xu: ["寅", "卯"] },
  甲申: { gu: ["午", "未"], xu: ["子", "丑"] },
  甲午: { gu: ["辰", "巳"], xu: ["戌", "亥"] },
  甲辰: { gu: ["寅", "卯"], xu: ["申", "酉"] },
  甲寅: { gu: ["子", "丑"], xu: ["午", "未"] }
}, vt = {
  大寒: "子",
  立春: "子",
  雨水: "亥",
  惊蛰: "亥",
  春分: "戌",
  清明: "戌",
  谷雨: "酉",
  立夏: "酉",
  小满: "申",
  芒种: "申",
  夏至: "未",
  小暑: "未",
  大暑: "午",
  立秋: "午",
  处暑: "巳",
  白露: "巳",
  秋分: "辰",
  寒露: "辰",
  霜降: "卯",
  立冬: "卯",
  小雪: "寅",
  大雪: "寅",
  冬至: "丑",
  小寒: "丑"
}, jt = [
  { name: "太冲", branch: "卯" },
  { name: "小吉", branch: "未" },
  { name: "从魁", branch: "酉" }
], Dt = [{ name: "太冲天马", branch: "卯" }], Mt = [{ name: "斗星天罡", branch: "辰" }], Ue = {
  tingTing: [{ name: "亭亭（神后）", branch: "子" }],
  baiJian: [
    { name: "白奸功曹", branch: "寅" },
    { name: "白奸胜光", branch: "午" },
    { name: "白奸天罡", branch: "辰" }
  ]
}, Et = [
  "贵人",
  "螣蛇",
  "朱雀",
  "六合",
  "勾陈",
  "青龙",
  "天空",
  "白虎",
  "太常",
  "玄武",
  "太阴",
  "天后"
], _e = /* @__PURE__ */ new Set(["六合", "太常", "太阴"]), Ct = /* @__PURE__ */ new Set(["子", "丑", "寅", "卯", "辰", "巳"]), wt = /* @__PURE__ */ new Set(["亥", "子", "丑", "寅", "卯", "辰"]), Ft = {
  甲: "未",
  乙: "申",
  丙: "酉",
  丁: "亥",
  戊: "丑",
  己: "子",
  庚: "丑",
  辛: "寅",
  壬: "卯",
  癸: "巳"
}, Nt = {
  甲: "丑",
  乙: "子",
  丙: "亥",
  丁: "酉",
  戊: "未",
  己: "申",
  庚: "未",
  辛: "午",
  壬: "巳",
  癸: "卯"
}, It = [
  { name: "除", offset: 1 },
  { name: "定", offset: 4 },
  { name: "危", offset: 7 },
  { name: "开", offset: 10 }
], zt = {
  丙寅: { xun: "甲子旬", branch: "寅" },
  丙子: { xun: "甲戌旬", branch: "子" },
  丙戌: { xun: "甲申旬", branch: "戌" },
  丙申: { xun: "甲午旬", branch: "申" },
  丙午: { xun: "甲辰旬", branch: "午" },
  丙辰: { xun: "甲寅旬", branch: "辰" }
};
function z(n, e) {
  return K(n, le[e]);
}
function Ke(n, e) {
  const a = e.map((o) => {
    const t = z(n, o);
    return t ? `${o}支${t.name}` : void 0;
  });
  if (!a.some((o) => !o))
    return a;
}
function ga(n, e) {
  const a = e.map((o) => {
    const t = z(n, o.branch);
    return t ? `${o.name}在${o.branch}支${t.name}` : void 0;
  });
  if (!a.some((o) => !o))
    return a;
}
function ha(n) {
  const e = n ? Re.indexOf(n) : -1;
  return e < 0 ? void 0 : Re[Math.floor(e / 10) * 10];
}
function At(n) {
  if (n) {
    if (gt.has(n)) return "阳星";
    if (ht.has(n)) return "阴星";
  }
}
function Ot(n, e, a) {
  const o = a === "阳星";
  return n === e.deBranch ? {
    gateState: "德在门",
    openClose: o ? "尽开" : "半开",
    advice: "宜动宜战"
  } : n === e.xingBranch ? {
    gateState: "刑在门",
    openClose: o ? "半阖" : "尽阖",
    advice: "宜静宜守"
  } : {
    gateState: "不当刑德",
    openClose: o ? "开" : "阖",
    advice: o ? "偏客动、宜主动取势" : "偏主守、宜静守审势"
  };
}
function Qt(n, e, a) {
  if (!n || !e || !a) return;
  const o = C.indexOf(n), t = C.indexOf(e), r = C.indexOf(a);
  if (!(!n || o === -1 || t === -1 || r === -1))
    return {
      monthGeneral: n,
      branch: C[(t + r - o + 12) % 12]
    };
}
function Jn(n, e, a, o) {
  if (!a || !o) return;
  const t = C.indexOf(a), r = C.indexOf(o);
  if (!a || t === -1 || r === -1) return;
  const s = e.map((i) => {
    const l = C.indexOf(i.branch);
    return {
      name: i.name,
      branch: C[(r + l - t + 12) % 12]
    };
  }), u = ga(n, s);
  return u ? { monthGeneral: a, labels: u, targetBranches: s.map((i) => i.branch) } : void 0;
}
function Rt(n, e, a, o, t) {
  if (!e || !a || !o || !t || !C.includes(a)) return;
  const r = Ct.has(a) ? "阳贵" : "阴贵", s = r === "阳贵" ? Ft[e] : Nt[e], u = Qt(o, t, s), i = u ? C.indexOf(u.branch) : -1, l = u ? z(n, u.branch) : void 0;
  if (!s || !u || i === -1 || !l)
    return;
  const d = wt.has(u.branch), m = Et.map((p, $) => {
    if (!_e.has(p)) return;
    const b = d ? (i + $) % 12 : (i - $ + 12) % 12, B = C[b], k = z(n, B);
    return k ? `${p}在${B}支${k.name}` : void 0;
  }).filter(Boolean);
  if (m.length === _e.size)
    return {
      monthGeneral: u.monthGeneral,
      nobleType: r,
      nobleBranch: s,
      nobleGroundBranch: u.branch,
      nobleGroundPalace: l,
      direction: d ? "顺行" : "逆行",
      labels: m
    };
}
function Jt(n, e, a) {
  return Jn(n, jt, e, a);
}
function Lt(n, e, a) {
  return Jn(n, Dt, e, a);
}
function Ht(n, e, a) {
  return Jn(n, Mt, e, a);
}
function Zt(n) {
  if (it.has(n)) return { position: "孟", route: "左路通" };
  if (ut.has(n)) return { position: "仲", route: "中道通" };
  if (ct.has(n)) return { position: "季", route: "右路通" };
}
function xt(n, e) {
  if (!e) return;
  const a = C.indexOf(e);
  if (a !== -1)
    return ga(
      n,
      It.map((o) => ({
        name: o.name,
        branch: C[(a + o.offset) % 12]
      }))
    );
}
function Yt(n, e, a) {
  const o = Jn(
    n,
    Ue.tingTing,
    e,
    a
  ), t = Jn(
    n,
    Ue.baiJian,
    e,
    a
  );
  if (!(!o || !t || o.monthGeneral !== t.monthGeneral))
    return {
      monthGeneral: o.monthGeneral,
      tingTing: o.labels,
      baiJian: t.labels
    };
}
function re(n, e, a) {
  return n ? e.includes(n.renPan.door) && a.includes(n.shenPan.god) : !1;
}
function se(n) {
  return `${n.renPan.door}、${n.shenPan.god}`;
}
function qt(n, e) {
  return n.startsWith("门迫") && n.includes(`（${e.name}`);
}
function Ut(n, e) {
  const a = n.classicPatterns || [], o = new Set((n.voidPalaces || []).map((r) => r.palace)), t = /* @__PURE__ */ new Map();
  for (const r of a)
    r.palace && t.set(r.palace, [...t.get(r.palace) || [], r]);
  for (const [r, s] of t.entries()) {
    const u = ge(n.jiuGongGe, r), i = s.filter(
      (m) => m.tone === "good" && !(m.key.startsWith("pattern:deShiPlusGoodDoor:") && s.some((p) => p.name === m.name.replace("临吉门", "")))
    ), l = s.filter((m) => m.tone === "bad"), d = o.has(r);
    d && i.length > 0 && l.length === 0 && e.push({
      key: `combo:goodVoid:${r}`,
      name: `${u}吉格逢空`,
      tone: "mixed",
      summary: `${u}虽见吉格，但宫位逢空亡，吉象有落空之忧。`,
      palace: r,
      sources: i.map((m) => m.name)
    }), !(s.length < 2) && (i.length >= 3 && l.length === 0 && !d && e.push({
      key: `combo:triGood:${r}`,
      name: `${u}三吉聚气`,
      tone: "super-good",
      summary: `${u}聚集${i.length}个吉格，吉象叠加。`,
      palace: r,
      sources: i.map((m) => m.name)
    }), l.length >= 3 && i.length === 0 && e.push({
      key: `combo:triBad:${r}`,
      name: `${u}三凶集结`,
      tone: "super-bad",
      summary: `${u}聚集${l.length}个凶格，凶象叠加。`,
      palace: r,
      sources: l.map((m) => m.name)
    }), i.length > 0 && l.length > 0 && e.push({
      key: `combo:mixed:${r}`,
      name: `${u}吉凶混杂`,
      tone: "mixed",
      summary: `${u}同时见吉格与凶格，气机不纯，需分清主次。`,
      palace: r,
      sources: [...i, ...l].map((m) => m.name)
    }));
  }
}
function _t(n, e) {
  const a = n.classicPatterns || [], o = n.patternTags || [];
  an(a, "乙奇升殿") && an(a, "丙奇升殿") && an(a, "丁奇升殿") && e.push({
    key: "combo:sanQiAllGood",
    name: "三奇齐升",
    tone: "super-good",
    summary: "乙、丙、丁三奇同时升殿得位，三奇之气齐显。",
    sources: ["乙奇升殿", "丙奇升殿", "丁奇升殿"]
  });
  const t = an(a, "日奇入墓"), r = an(a, "月奇入墓"), s = an(a, "星奇入墓");
  t && r && s && e.push({
    key: "combo:sanQiAllBad",
    name: "三奇齐困",
    tone: "super-bad",
    summary: "乙、丙、丁三奇同时受困，三奇之力闭塞。",
    sources: a.filter((g) => g.name.includes("奇") && g.tone === "bad").map((g) => g.name)
  }), a.some(
    (g) => g.name.endsWith("遁") && g.tone === "good"
  ) && (an(a, "青龙返首") || an(a, "飞鸟跌穴")) && e.push({
    key: "combo:dunPlusReturning",
    name: "遁格返首叠加",
    tone: "super-good",
    summary: "遁格与青龙返首或飞鸟跌穴同盘，吉格叠加。",
    sources: a.filter(
      (g) => g.name.endsWith("遁") || ["青龙返首", "飞鸟跌穴"].includes(g.name)
    ).map((g) => g.name)
  });
  const i = a.find((g) => g.name !== "白虎猖狂" ? !1 : re(K(n.jiuGongGe, g.palace), Qe, me));
  if (i) {
    const g = K(n.jiuGongGe, i.palace);
    e.push({
      key: "combo:baihuPlusKill",
      name: "白虎助凶",
      tone: "super-bad",
      summary: `${(g == null ? void 0 : g.name) || ""}白虎猖狂叠加凶门凶神，凶象加重。`,
      palace: i.palace,
      sources: ["白虎猖狂", g ? se(g) : "凶门凶神"]
    });
  }
  const l = a.filter((g) => g.name === "白虎猖狂" && g.palace);
  for (const g of l) {
    const y = K(n.jiuGongGe, g.palace), S = y == null ? void 0 : y.renPan.door;
    if (!(!y || !S)) {
      if (S === "开门" || S === "惊门") {
        e.push({
          key: `combo:baihuKaiJing:${y.gong}`,
          name: "白虎会开惊",
          tone: "mixed",
          summary: `${y.name}白虎猖狂同宫${S}，合“会开惊动神位”，辛金得门气助，客势更锐；偏兵事强攻参考，不替代通用吉凶评分。`,
          palace: y.gong,
          sources: ["白虎猖狂", `${y.name}${S}`]
        });
        continue;
      }
      S === "休门" && e.push({
        key: `combo:baihuXiuMen:${y.gong}`,
        name: "白虎逢休门",
        tone: "mixed",
        summary: `${y.name}白虎猖狂同宫休门，乙奇得水助而辛金泄气，主客交锋胜败趋平；偏兵事缓和参考，不替代通用吉凶评分。`,
        palace: y.gong,
        sources: ["白虎猖狂", `${y.name}休门`]
      });
    }
  }
  an(a, "太白入荧") && an(a, "荧入太白") && e.push({
    key: "combo:bingGengDual",
    name: "主客互攻",
    tone: "super-bad",
    summary: "太白入荧与荧入太白同盘，主客互克互攻。",
    sources: ["太白入荧", "荧入太白"]
  });
  const d = a.filter(
    (g) => g.name === "丁壬化木" && g.palace
  );
  for (const g of d) {
    const y = K(n.jiuGongGe, g.palace), S = y == null ? void 0 : y.renPan.door;
    if (!(!y || !S)) {
      if (S === "伤门" || S === "杜门") {
        e.push({
          key: `combo:dingRenBlocked:${y.gong}`,
          name: "丁壬逢伤杜",
          tone: "mixed",
          summary: `${y.name}丁壬化木同宫${S}，虽曰相生，但${S === "伤门" ? "防伤害牵连" : "防闭塞难通"}，不宜强用；偏逃亡、隐遁和兵事用门参考，不作通用吉凶评分。`,
          palace: y.gong,
          sources: ["丁壬化木", `${y.name}${S}`]
        });
        continue;
      }
      S === "生门" && e.push({
        key: `combo:dingRenShengMen:${y.gong}`,
        name: "丁壬生门利遁",
        tone: "mixed",
        summary: `${y.name}丁壬化木同宫生门，合“逃亡绝迹者逢之最利，生门吉助足成功”；偏逃亡、隐遁和避难参考，不作通用吉凶评分。`,
        palace: y.gong,
        sources: ["丁壬化木", `${y.name}生门`]
      });
    }
  }
  an(a, "玉女守门") && a.some((g) => ["人遁", "地遁"].includes(g.name)) && e.push({
    key: "combo:yunvPlusYinDe",
    name: "阴德相扶",
    tone: "super-good",
    summary: "玉女守门遇人遁或地遁，柔顺与暗助之象叠加。",
    sources: a.filter((g) => ["玉女守门", "人遁", "地遁"].includes(g.name)).map((g) => g.name)
  });
  const m = a.filter((g) => g.tone === "bad");
  _n(o, "伏吟") && m.length > 0 && e.push({
    key: "combo:fuyinPlusBad",
    name: "伏吟带凶",
    tone: "super-bad",
    summary: "伏吟主迟滞，又见明确凶格，阻滞与凶象并见。",
    sources: ["伏吟", ...m.map((g) => g.name)]
  }), _n(o, "反吟") && m.length > 0 && e.push({
    key: "combo:fanyinPlusBad",
    name: "反吟翻覆",
    tone: "super-bad",
    summary: "反吟主反复变动，又见明确凶格，翻覆与凶象并见。",
    sources: ["反吟", ...m.map((g) => g.name)]
  });
  const p = n.jiuGongGe.find(
    (g) => o.some((y) => qt(y, g)) && re(g, Qe, me)
  );
  p && e.push({
    key: "combo:menpoPlusBad",
    name: "迫上加凶",
    tone: "super-bad",
    summary: `${p.name}门迫叠加凶门凶神，行动受压且环境不利。`,
    palace: p.gong,
    sources: ["门迫", se(p)]
  });
  const $ = a.find((g) => g.name.endsWith("奇得使") ? re(
    K(n.jiuGongGe, g.palace),
    Vo,
    ma
  ) : !1);
  if ($) {
    const g = K(n.jiuGongGe, $.palace);
    e.push({
      key: "combo:luckPlusQi",
      name: "吉门三奇",
      tone: "super-good",
      summary: `${(g == null ? void 0 : g.name) || ""}吉门吉神叠三奇得使，助力与关键资源同时出现。`,
      palace: $.palace,
      sources: [g ? se(g) : "吉门吉神", $.name]
    });
  }
  _n(o, "伏吟") && n.horseStar && e.push({
    key: "combo:fuyinPlusHorse",
    name: "静中藏动",
    tone: "mixed",
    summary: "伏吟主静，驿马主动，表面停滞而内有变化。",
    sources: ["伏吟", "驿马"]
  }), _n(o, "反吟") && n.horseStar && e.push({
    key: "combo:fanyinPlusHorse",
    name: "动荡翻滚",
    tone: "super-bad",
    summary: "反吟叠驿马，变动与反复之象并见。",
    sources: ["反吟", "驿马"]
  });
  const b = a.filter(
    (g) => g.name === "青龙返首" && g.palace
  );
  for (const g of b) {
    const y = K(n.jiuGongGe, g.palace);
    y && e.push({
      key: `combo:qinglongReturningHost:${y.gong}`,
      name: "青龙返首利主",
      tone: "mixed",
      summary: `${y.name}青龙返首，合“甲加丙利为主”，宜后应、伏藏、暗渡；偏兵事主客参考，不替代通用吉格评分。`,
      palace: y.gong,
      sources: ["青龙返首", `${y.name}`]
    });
  }
  const B = a.filter(
    (g) => g.name === "飞鸟跌穴" && g.palace
  );
  for (const g of B) {
    const y = K(n.jiuGongGe, g.palace);
    y && (e.push({
      key: `combo:flyingBirdGuest:${y.gong}`,
      name: "飞鸟跌穴利客",
      tone: "mixed",
      summary: `${y.name}飞鸟跌穴，合“丙加甲利为客”，宜主动前征、扬势而进；偏兵事主客参考，不替代通用吉格评分。`,
      palace: y.gong,
      sources: ["飞鸟跌穴", `${y.name}`]
    }), y.renPan.door === "生门" && e.push({
      key: `combo:flyingBirdShengMen:${y.gong}`,
      name: "飞鸟会生门",
      tone: "mixed",
      summary: `${y.name}飞鸟跌穴同宫生门，合“会合生门相助，则坐生击死，一战百胜”；偏兵事助胜参考，不重复加算通用吉格评分。`,
      palace: y.gong,
      sources: ["飞鸟跌穴", `${y.name}生门`]
    }));
  }
  const k = a.filter(
    (g) => g.name === "朱雀投江" && g.palace
  );
  for (const g of k) {
    const y = K(n.jiuGongGe, g.palace);
    y && e.push({
      key: `combo:zhuqueToujiangHost:${y.gong}`,
      name: "朱雀投江利主",
      tone: "mixed",
      summary: `${y.name}朱雀投江，合“遇交战，主胜客败”；若先发攻人而转为客，则防强行取败、将士刑伤。偏兵事主客参考，不替代通用凶格评分。`,
      palace: y.gong,
      sources: ["朱雀投江", `${y.name}`]
    });
  }
  const f = a.filter(
    (g) => g.name === "螣蛇夭矫" && g.palace
  ), h = on(n.jiuGongGe, "戊"), T = on(n.jiuGongGe, "己");
  for (const g of f) {
    const y = K(n.jiuGongGe, g.palace);
    y && (e.push({
      key: `combo:tengsheYaoyaoHold:${y.gong}`,
      name: "螣蛇夭矫宜守",
      tone: "mixed",
      summary: `${y.name}螣蛇夭矫，合“主军宜固守”；遇敌勿轻战，亦合“蛇矫为客者不害”的活诀，偏兵事主客与守避参考，不替代通用凶格评分。`,
      palace: y.gong,
      sources: ["螣蛇夭矫", `${y.name}`]
    }), h && T && e.push({
      key: `combo:tengsheMoveWuJi:${y.gong}:${h.gong}:${T.gong}`,
      name: "螣蛇迁戊己",
      tone: "mixed",
      summary: `${y.name}螣蛇夭矫，古法急迁甲子戊、甲戌己两土宫；本盘取天盘戊所在${h.name}、天盘己所在${T.name}，以土制癸水，偏避兵迁营参考，不作通用吉凶评分。`,
      palace: y.gong,
      sources: ["螣蛇夭矫", `甲子戊：天盘戊${h.name}`, `甲戌己：天盘己${T.name}`]
    }));
  }
}
function Kt(n, e) {
  const a = n.solarTerm ? $t[n.solarTerm] : void 0, o = At(n.zhiFu);
  if (!n.solarTerm || !n.hourBranch || !n.zhiFu || !a || !o) return;
  const t = z(n.jiuGongGe, a.deBranch), r = z(n.jiuGongGe, a.xingBranch);
  if (!t || !r) return;
  const s = n.hourGanZhi || (n.hourStem && n.hourBranch ? `${n.hourStem}${n.hourBranch}` : ""), u = ha(s), i = u ? ft[u] : void 0, l = s ? `${s}时` : `${n.hourBranch}时`, d = Ot(n.hourBranch, a, o), m = s && u && i ? `${s}属${u}旬（${i}），` : "";
  e.push({
    key: `combo:xingDeKaiHe:${n.solarTerm}:${n.hourBranch}:${n.zhiFu}`,
    name: "刑德开阖",
    tone: "mixed",
    summary: `${n.solarTerm}属${a.baseTerm}三气，德在${a.deBranch}、刑在${a.xingBranch}；${m}${l}支${n.hourBranch}为${d.gateState}，值符${n.zhiFu}为${o}，判为${d.openClose}，${d.advice}。坐阳德取${a.deBranch}支${t.name}，击阴刑取${a.xingBranch}支${r.name}；偏三甲兵事、主客与动静参考，不作通用吉凶评分。`,
    sources: [
      `${n.solarTerm}属${a.baseTerm}三气：德在${a.deBranch}、刑在${a.xingBranch}`,
      `${l}：${d.gateState}，${d.openClose}`,
      `值符${n.zhiFu}为${o}`,
      `坐阳德：${a.deBranch}支${t.name}`,
      `击阴刑：${a.xingBranch}支${r.name}`,
      ...s && u && i ? [`${s}属${u}旬：${i}`] : []
    ]
  });
}
function la(n) {
  const e = [];
  for (const a of n)
    for (const o of ue(a)) {
      const t = nt[o], r = a.element;
      if (!(!t || !r)) {
        if (t === r) {
          e.push({
            gong: a.gong,
            palaceName: a.name,
            palaceElement: r,
            star: o,
            starElement: t,
            relation: "星宫比和",
            advice: "势均"
          });
          continue;
        }
        if (U(r, t)) {
          e.push({
            gong: a.gong,
            palaceName: a.name,
            palaceElement: r,
            star: o,
            starElement: t,
            relation: "宫生星",
            advice: "利客"
          });
          continue;
        }
        if (U(t, r)) {
          e.push({
            gong: a.gong,
            palaceName: a.name,
            palaceElement: r,
            star: o,
            starElement: t,
            relation: "星生宫",
            advice: "利主"
          });
          continue;
        }
        if (tn(t, r)) {
          e.push({
            gong: a.gong,
            palaceName: a.name,
            palaceElement: r,
            star: o,
            starElement: t,
            relation: "星克宫",
            advice: "利客"
          });
          continue;
        }
        tn(r, t) && e.push({
          gong: a.gong,
          palaceName: a.name,
          palaceElement: r,
          star: o,
          starElement: t,
          relation: "宫克星",
          advice: "利主"
        });
      }
    }
  return e;
}
function Wt(n, e) {
  const a = la(n.jiuGongGe);
  if (!a.length) return;
  const o = a.map(
    (t) => `${t.star}${t.starElement}落${t.palaceName}（${t.palaceElement}），${t.relation}，${t.advice}`
  );
  e.push({
    key: `combo:starPalaceHostGuest:${a.map((t) => `${t.gong}${t.relation}`).join(":")}`,
    name: "星宫主客",
    tone: "mixed",
    summary: `九星与落宫形成主客取向：${o.join("；")}。宫为主，星为客；此为兵事主客强弱参考，不作通用吉凶评分。`,
    palace: a.length === 1 ? a[0].gong : void 0,
    sources: o
  });
}
function da(n) {
  const e = [];
  for (const a of n) {
    const o = a.renPan.door, t = Xn[o], r = a.element;
    if (!(!o || !t || !r)) {
      if (t === r) {
        e.push({
          gong: a.gong,
          palaceName: a.name,
          palaceElement: r,
          door: o,
          doorElement: t,
          relation: "门宫比和",
          advice: "势均"
        });
        continue;
      }
      if (U(r, t)) {
        e.push({
          gong: a.gong,
          palaceName: a.name,
          palaceElement: r,
          door: o,
          doorElement: t,
          relation: "宫生门",
          advice: "利客"
        });
        continue;
      }
      if (U(t, r)) {
        e.push({
          gong: a.gong,
          palaceName: a.name,
          palaceElement: r,
          door: o,
          doorElement: t,
          relation: "门生宫",
          advice: "利主"
        });
        continue;
      }
      if (tn(t, r)) {
        e.push({
          gong: a.gong,
          palaceName: a.name,
          palaceElement: r,
          door: o,
          doorElement: t,
          relation: "门克宫",
          advice: "利客"
        });
        continue;
      }
      tn(r, t) && e.push({
        gong: a.gong,
        palaceName: a.name,
        palaceElement: r,
        door: o,
        doorElement: t,
        relation: "宫克门",
        advice: "利主"
      });
    }
  }
  return e;
}
function Xt(n, e) {
  const a = da(n.jiuGongGe);
  if (!a.length) return;
  const o = a.map(
    (t) => `${t.door}${t.doorElement}落${t.palaceName}（${t.palaceElement}），${t.relation}，${t.advice}`
  );
  e.push({
    key: `combo:doorPalaceHostGuest:${a.map((t) => `${t.gong}${t.relation}`).join(":")}`,
    name: "门宫主客",
    tone: "mixed",
    summary: `八门与落宫形成主客取向：${o.join("；")}。宫为主，门为客；此为兵事主客强弱参考，不作通用吉凶评分。`,
    palace: a.length === 1 ? a[0].gong : void 0,
    sources: o
  });
}
function We(n) {
  return n.includes("克");
}
function Xe(n) {
  return n.includes("生");
}
function Vt(n, e) {
  const a = la(n.jiuGongGe), o = new Map(
    da(n.jiuGongGe).map((s) => [s.gong, s])
  ), t = a.flatMap((s) => {
    const u = o.get(s.gong);
    if (!u) return [];
    const i = We(s.relation), l = We(u.relation), d = Xe(s.relation), m = Xe(u.relation);
    return i && m || d && l ? [
      {
        gong: s.gong,
        palaceName: s.palaceName,
        starText: `${s.star}${s.starElement}${s.relation}${s.advice}`,
        doorText: `${u.door}${u.doorElement}${u.relation}${u.advice}`
      }
    ] : [];
  });
  if (!t.length) return;
  const r = t.map(
    (s) => `${s.palaceName}：${s.starText}，${s.doorText}`
  );
  e.push({
    key: `combo:starDoorHostGuestInjury:${t.map((s) => s.gong).join(":")}`,
    name: "星门主客互伤",
    tone: "mixed",
    summary: `同宫星门与宫形成一克一生：${r.join("；")}。宫为主，星门为客；合“一克一生，主客互伤”，偏兵事主客冲突参考，不作通用吉凶评分。`,
    palace: t.length === 1 ? t[0].gong : void 0,
    sources: r
  });
}
function nr(n, e) {
  const a = n.monthBranch ? et[n.monthBranch] : void 0;
  if (!n.monthBranch || !a) return;
  const o = n.jiuGongGe.map((t) => {
    const r = t.renPan.door, s = Xn[r], u = s ? tt(s, a) : void 0;
    if (!(!r || !s || !u))
      return {
        gong: t.gong,
        text: `${t.name}${r}属${s}为${u}`
      };
  }).filter((t) => !!t);
  o.length && e.push({
    key: `combo:doorSeasonQi:${n.monthBranch}:${o.map((t) => t.gong).join(":")}`,
    name: "八门余气",
    tone: "mixed",
    summary: `${n.monthBranch}月属${a}，八门余气为：${o.map((t) => t.text).join(
      "；"
    )}。合“当时者为旺，我生者为相，我克者为休，克我者为囚，生我者为废”；偏用门旺衰和兵事进退参考，不作通用吉凶评分。`,
    sources: [`${n.monthBranch}月属${a}`, ...o.map((t) => t.text)]
  });
}
function er(n, e) {
  const a = n.jiuGongGe.map((o) => {
    const t = [], r = o.shenPan.god, s = o.renPan.door;
    for (const u of W(o))
      Le[u] && t.push(`天盘${u}${Le[u]}`);
    for (const u of ue(o))
      He[u] && t.push(`${u}${He[u]}`);
    if (Ze[r] && t.push(`${r}${Ze[r]}`), xe[s] && t.push(`${s}${xe[s]}`), !!t.length)
      return {
        gong: o.gong,
        key: `${o.gong}${W(o).join("")}${ue(o).join("")}${r || ""}${s || ""}`,
        text: `${o.name}：${t.join("；")}`
      };
  }).filter((o) => !!o);
  a.length && e.push({
    key: `combo:objectClues:${a.map((o) => o.key).join(":")}`,
    name: "射覆物象克应",
    tone: "mixed",
    summary: `按天盘干、九星、八神、八门取射覆物象：${a.map((o) => o.text).join("；")}。偏物形、颜色、材质、状态线索参考，不作通用吉凶评分。`,
    palace: a.length === 1 ? a[0].gong : void 0,
    sources: a.map((o) => o.text)
  });
}
function ar(n, e) {
  const a = n.jiuGongGe.flatMap(
    (o) => W(o).map((t) => {
      const r = at[t];
      if (!(!r || !r.palaces.includes(o.gong)))
        return {
          gong: o.gong,
          text: `${o.name}天盘${t}属${r.stemElement}临${r.palaceElement}宫，${r.issue}`
        };
    })
  ).filter((o) => !!o);
  a.length && e.push({
    key: `combo:stemPressure:${a.map((o) => o.gong).join(":")}`,
    name: "十干迫制",
    tone: "mixed",
    summary: `奇仪临受克之宫：${a.map((o) => o.text).join(
      "；"
    )}。合“甲乙金宫、丙丁坎内、戊己惧杜伤、庚辛离上、壬癸生死方”的十干迫制口径；需再合旺衰强弱判断，只作命宫、奇仪受制证据参考，不作通用吉凶评分。`,
    palace: a.length === 1 ? a[0].gong : void 0,
    sources: a.map((o) => o.text)
  });
}
function or(n, e) {
  var Pn, Tn;
  const a = n.actualSolarTerm ? vt[n.actualSolarTerm] : void 0, o = ot(n.jiuGongGe, n.zhiFu), t = Kn(n.jiuGongGe, "九天"), r = Ye(n.jiuGongGe, "生门");
  if (o) {
    const E = lt.has(o.gong) ? {
      name: "开通",
      advice: "逢开利以有为，宜主动推进"
    } : dt.has(o.gong) ? {
      name: "闭塞",
      advice: "值闭尤宜静默，宜守势等待"
    } : void 0;
    E && e.push({
      key: `combo:zhiFuOpenClose:${o.gong}`,
      name: "值符开通闭塞",
      tone: E.name === "开通" ? "super-good" : "super-bad",
      summary: `值符星${n.zhiFu}落${o.name}，符临${o.gong}宫为${E.name}；${E.advice}。此为《奇门宝鉴御定》开合时机参考，不作通用吉凶评分。`,
      palace: o.gong,
      sources: [
        `值符星${n.zhiFu}落${o.name}`,
        `${o.gong}宫：${E.name}`
      ]
    });
  }
  o && t && r && e.push({
    key: "combo:sanShengDi",
    name: "三胜地",
    tone: "super-good",
    summary: `值符星落${o.name}、九天在${t.name}、生门在${r.name}，为三胜所取之地，可作为争取主动与择方参考。`,
    sources: [
      `值符星${n.zhiFu}落${o.name}`,
      `九天在${t.name}`,
      `生门在${r.name}`
    ]
  });
  const s = o ? K(n.jiuGongGe, rt[o.gong]) : void 0;
  o && s && e.push({
    key: "combo:tianYiJiChong",
    name: "天乙击冲",
    tone: "mixed",
    summary: `值符星${n.zhiFu}落${o.name}为天乙宫，兵事宜居其方、击其对冲${s.name}；此为坐击取向参考，不作通用吉凶评分。`,
    palace: o.gong,
    sources: [`天乙宫：${o.name}`, `对冲：${s.name}`]
  });
  const u = Kn(n.jiuGongGe, "九地"), i = Ye(n.jiuGongGe, n.zhiShi);
  o && t && r && u && i && e.push({
    key: "combo:wuBuJi",
    name: "五不击",
    tone: "mixed",
    summary: "值符星、九天、生门、九地和值使所在宫为五不击，偏兵事攻守禁忌；宜据守借势，不宜把这些方位作为攻击对象。",
    sources: [
      `天乙宫：${o.name}`,
      `九天：${t.name}`,
      `生门：${r.name}`,
      `九地：${u.name}`,
      `值使${n.zhiShi}：${i.name}`
    ]
  }), (i == null ? void 0 : i.gong) === 3 && e.push({
    key: "combo:quSan",
    name: "趋三",
    tone: "super-good",
    summary: `值使${n.zhiShi}到${i.name}，合“值使到震宜向之”之法，可作为取向与出行择方参考。`,
    palace: i.gong,
    sources: [`值使${n.zhiShi}落${i.name}`]
  }), (i == null ? void 0 : i.gong) === 4 && e.push({
    key: "combo:biWu",
    name: "避五",
    tone: "mixed",
    summary: `值使${n.zhiShi}到${i.name}，合“值使到巽宫宜去之”之法，偏择方避让参考，不作通用凶方扣分。`,
    palace: i.gong,
    sources: [`值使${n.zhiShi}落${i.name}`]
  }), n.zhiShi && (i != null && i.shenPan.god) && mt.has(i.shenPan.god) && e.push({
    key: `combo:baJiangHuiMen:${i.gong}`,
    name: "八将会门",
    tone: "mixed",
    summary: `值使${n.zhiShi}落${i.name}，上临${i.shenPan.god}，为${i.shenPan.god}会${n.zhiShi}；古法收用天盘不用地盘，偏天时、行兵、捕捉等场景参考，不作通用吉凶评分。`,
    palace: i.gong,
    sources: [
      `值使${n.zhiShi}：${i.name}`,
      `${i.shenPan.god}会${n.zhiShi}`
    ]
  });
  const l = n.dayStem ? yt[n.dayStem] : void 0, d = l ? Je(l) : void 0, m = l ? z(n.jiuGongGe, l) : void 0, p = d ? z(n.jiuGongGe, d) : void 0;
  l && d && m && p && e.push({
    key: "combo:youDuLuDu",
    name: "游都鲁都",
    tone: "mixed",
    summary: `${n.dayStem}日游都在${l}支${m.name}，对冲鲁都在${d}支${p.name}，偏兵事背击与择方参考，不作通用吉凶评分。`,
    sources: [
      `${n.dayStem}日游都：${l}支${m.name}`,
      `鲁都：${d}支${p.name}`
    ]
  });
  const $ = ha(n.activeGanZhi), b = $ ? Gt[$] : void 0, B = b ? z(n.jiuGongGe, b.tianMu.branch) : void 0, k = b ? z(n.jiuGongGe, b.diEr.branch) : void 0;
  n.activeGanZhi && $ && b && B && k && e.push({
    key: "combo:tianMuDiEr",
    name: "天目地耳",
    tone: "mixed",
    summary: `${n.activeGanZhi}属${$}旬，天目为${b.tianMu.ganZhi}（${B.name}），地耳为${b.diEr.ganZhi}（${k.name}），偏兵事“背天目击地耳”参考，不作通用吉凶评分。`,
    sources: [
      `${$}旬天目：${b.tianMu.ganZhi}${B.name}`,
      `${$}旬地耳：${b.diEr.ganZhi}${k.name}`
    ]
  });
  const f = $ ? kt[$] : void 0, h = f ? Ke(n.jiuGongGe, f.gu) : void 0, T = f ? Ke(n.jiuGongGe, f.xu) : void 0;
  n.activeGanZhi && $ && f && h && T && e.push({
    key: "combo:xunGuXu",
    name: "孤虚",
    tone: "mixed",
    summary: `${n.activeGanZhi}属${$}旬，孤在${h.join("、")}，虚在${T.join("、")}；偏兵事“背孤击虚”、博弈坐向与远行避忌参考，不作通用吉凶评分。`,
    sources: [
      `${$}旬孤：${h.join("、")}`,
      `${$}旬虚：${T.join("、")}`
    ]
  });
  const g = Lt(n.jiuGongGe, a, n.hourBranch);
  n.monthBranch && n.hourBranch && g && e.push({
    key: "combo:tianMaDirection",
    name: "天马方",
    tone: "mixed",
    summary: `${n.monthBranch}月${n.hourBranch}时以月将${g.monthGeneral}加时支，顺数至卯为太冲天马方：${g.labels.join("、")}；偏急难逃避与出行择方参考，不作通用吉凶评分。`,
    sources: [`天马方：${g.labels.join("、")}`]
  });
  const y = Ht(n.jiuGongGe, a, n.hourBranch);
  n.monthBranch && n.hourBranch && y && e.push({
    key: "combo:tianGangTime",
    name: "天罡时",
    tone: "mixed",
    summary: `${n.monthBranch}月${n.hourBranch}时以月将${y.monthGeneral}加时支，上盘天罡所临为斗星方：${y.labels.join("、")}；偏行兵破阵与择方参考，不作通用吉凶评分。`,
    sources: [`斗星方：${y.labels.join("、")}`]
  });
  const S = y == null ? void 0 : y.targetBranches[0], P = S ? z(n.jiuGongGe, S) : void 0, D = S ? Zt(S) : void 0;
  n.monthBranch && n.hourBranch && y && S && P && D && e.push({
    key: "combo:lostRoute",
    name: "迷路法",
    tone: "mixed",
    summary: `${n.monthBranch}月${n.hourBranch}时以月将${y.monthGeneral}加时支，天罡临${S}支${P.name}，属${D.position}位，${D.route}；偏行军迷路、择道参考，不作通用吉凶评分。`,
    palace: P.gong,
    sources: [
      `天罡：${S}支${P.name}`,
      `天罡加${D.position}：${D.route}`
    ]
  });
  const I = Jt(n.jiuGongGe, a, n.hourBranch), X = n.monthBranch && n.hourBranch ? xt(n.jiuGongGe, n.hourBranch) : void 0;
  n.monthBranch && n.hourBranch && I && X && e.push({
    key: "combo:tianSanMenDiSiHu",
    name: "天三门地四户",
    tone: "mixed",
    summary: `${n.monthBranch}月${n.hourBranch}时以月将${I.monthGeneral}加时支，天三门为${I.labels.join("、")}；以月建加时支，地四户为${X.join("、")}；偏出行、避难与择方参考，遇三奇吉门更佳，不作通用吉凶评分。`,
    sources: [`天三门：${I.labels.join("、")}`, `地四户：${X.join("、")}`]
  });
  const J = n.dayStem || ((Pn = n.dayGanZhi) == null ? void 0 : Pn.charAt(0)), M = n.dayBranch || ((Tn = n.dayGanZhi) == null ? void 0 : Tn.charAt(1)), v = Rt(
    n.jiuGongGe,
    J,
    M,
    a,
    n.hourBranch
  );
  J && M && n.monthBranch && n.hourBranch && v && e.push({
    key: "combo:earthPrivateDoor",
    name: "地私门",
    tone: "mixed",
    summary: `${J}${M}日取${v.nobleType}${v.nobleBranch}，${n.monthBranch}月${n.hourBranch}时以月将${v.monthGeneral}加时支，贵人落${v.nobleGroundBranch}支${v.nobleGroundPalace.name}，${v.direction}排十二天将，地私门为${v.labels.join("、")}；偏出行、隐避与败军出走参考，遇奇门相照更佳，不作通用吉凶评分。`,
    sources: [
      `${J}${M}日${v.nobleType}${v.nobleBranch}`,
      `贵人落${v.nobleGroundBranch}支${v.nobleGroundPalace.name}${v.direction}`,
      `地私门：${v.labels.join("、")}`
    ]
  });
  const rn = Yt(n.jiuGongGe, a, n.hourBranch);
  n.monthBranch && n.hourBranch && rn && e.push({
    key: "combo:tingTingBaiJian",
    name: "亭亭白奸",
    tone: "mixed",
    summary: `${n.monthBranch}月${n.hourBranch}时以月将${rn.monthGeneral}加时支，神后所临为亭亭方：${rn.tingTing.join("、")}；功曹、胜光、天罡所临为白奸方：${rn.baiJian.join("、")}；合于巳亥宜战，格于寅申宜守，其余偏“背亭亭击白奸”参考，不作通用吉凶评分。`,
    sources: [
      `亭亭方：${rn.tingTing.join("、")}`,
      `白奸方：${rn.baiJian.join("、")}`
    ]
  });
  const L = $ ? Bt[$] : void 0, F = on(n.jiuGongGe, "戊"), Z = on(n.jiuGongGe, "己"), x = on(n.jiuGongGe, "丁"), sn = on(n.jiuGongGe, L);
  n.activeGanZhi && $ && L && F && Z && x && sn && e.push({
    key: "combo:tianMenDiHuTaiYinQingLong",
    name: "天门地户太阴青龙",
    tone: "mixed",
    summary: `${n.activeGanZhi}属${$}旬，出天门取天盘戊所在${F.name}，入地户取天盘己所在${Z.name}，过太阴取天盘丁所在${x.name}，居青龙取本旬六甲遁${L}所在${sn.name}；偏出行避难与兵事用方参考，不作通用吉凶评分。`,
    sources: [
      `天门：天盘戊${F.name}`,
      `地户：天盘己${Z.name}`,
      `太阴：天盘丁${x.name}`,
      `青龙：${$}旬六甲遁${L}${sn.name}`
    ]
  });
  const gn = L ? [
    { role: "大将", label: `本旬六甲遁${L}`, palace: sn },
    { role: "旗鼓", label: "天盘乙", palace: on(n.jiuGongGe, "乙") },
    { role: "士卒", label: "天盘丙", palace: on(n.jiuGongGe, "丙") },
    { role: "伏兵", label: "天盘丁", palace: x },
    { role: "判断", label: "天盘辛", palace: on(n.jiuGongGe, "辛") },
    { role: "囚系粮储", label: "天盘壬", palace: on(n.jiuGongGe, "壬") },
    { role: "所藏", label: "天盘癸", palace: on(n.jiuGongGe, "癸") }
  ] : [];
  if (n.activeGanZhi && $ && L && gn.length > 0 && gn.every((E) => E.palace)) {
    const E = gn.map(
      (mn) => {
        var Gn;
        return `${mn.role}取${mn.label}所在${(Gn = mn.palace) == null ? void 0 : Gn.name}`;
      }
    );
    e.push({
      key: "combo:campLayout",
      name: "下营法",
      tone: "mixed",
      summary: `${n.activeGanZhi}属${$}旬，${E.join("，")}；偏行军下营分工参考，不作通用吉凶评分。`,
      sources: E
    });
  }
  if (n.hourStem && (qe.has(n.hourStem) || st.has(n.hourStem))) {
    const E = qe.has(n.hourStem);
    e.push({
      key: "combo:yangYinHourHostGuest",
      name: "五阳五阴主客",
      tone: "mixed",
      summary: E ? `${n.hourStem}时属五阳时，兵事利客、宜先举；用局重看天盘奇仪星门是否强盛，不作通用吉凶评分。` : `${n.hourStem}时属五阴时，兵事利主、宜后应；用局重看地盘奇仪星门是否强盛，不作通用吉凶评分。`,
      sources: [
        E ? `${n.hourStem}时为五阳时：利客先举` : `${n.hourStem}时为五阴时：利主后应`
      ]
    });
  }
  const Y = n.dayGanZhi || (n.dayStem && n.dayBranch ? `${n.dayStem}${n.dayBranch}` : void 0), w = Y ? zt[Y] : void 0;
  Y && w && e.push({
    key: "combo:xunZhongDiBingDay",
    name: "旬中地丙日",
    tone: "mixed",
    summary: `${Y}为${w.xun}${w.branch}日，合“旬中地丙日”，偏兵事用日避忌；将兵者不宜用，不作通用吉凶评分。`,
    sources: [`${w.xun}${w.branch}日：旬中地丙日`]
  });
  const N = n.yearBranch ? Pt[n.yearBranch] : void 0, Q = N ? z(n.jiuGongGe, N) : void 0;
  n.yearBranch && N && Q && e.push({
    key: "combo:daJiangJunDirection",
    name: "大将军方",
    tone: "mixed",
    summary: `${n.yearBranch}年大将军在${N}支${Q.name}，偏兵事背击与避犯参考，不作通用吉凶评分。`,
    palace: Q.gong,
    sources: [`${n.yearBranch}年大将军：${N}支${Q.name}`]
  });
  const H = n.yearBranch ? z(n.jiuGongGe, n.yearBranch) : void 0;
  n.yearBranch && H && e.push({
    key: "combo:taiSuiDirection",
    name: "太岁方",
    tone: "mixed",
    summary: `${n.yearBranch}年太岁在地盘${n.yearBranch}支${H.name}，偏兵事背击与避犯参考，不作通用吉凶评分。`,
    palace: H.gong,
    sources: [`太岁：地盘${n.yearBranch}支${H.name}`]
  });
  const bn = n.monthBranch ? z(n.jiuGongGe, n.monthBranch) : void 0;
  n.monthBranch && bn && e.push({
    key: "combo:yueJianDirection",
    name: "月建方",
    tone: "mixed",
    summary: `${n.monthBranch}月月建在地盘${n.monthBranch}支${bn.name}，偏兵事背击与避犯参考，不作通用吉凶评分。`,
    palace: bn.gong,
    sources: [`月建：地盘${n.monthBranch}支${bn.name}`]
  });
  const q = Kn(n.jiuGongGe, "太阴");
  q && e.push({
    key: "combo:taiYinDirection",
    name: "太阴方",
    tone: "mixed",
    summary: `八神太阴在${q.name}，偏兵事背击、伏藏与避犯参考，不作通用吉凶评分。`,
    palace: q.gong,
    sources: [`太阴：八神太阴宫${q.name}`]
  });
  const un = Kn(n.jiuGongGe, "六合");
  t && u && q && un && e.push({
    key: "combo:fourGodDirections",
    name: "四神用方",
    tone: "mixed",
    summary: `九天在${t.name}宜扬兵，九地在${u.name}宜潜藏立营，太阴在${q.name}宜伏兵，六合在${un.name}宜逃形谋议；偏兵事与隐遁取向参考，不作通用吉凶评分。`,
    sources: [
      `九天：${t.name}扬兵`,
      `九地：${u.name}潜藏立营`,
      `太阴：${q.name}伏兵`,
      `六合：${un.name}逃形谋议`
    ]
  });
  const V = z(n.jiuGongGe, "戌");
  V && e.push({
    key: "combo:heKuiDirection",
    name: "河魁方",
    tone: "mixed",
    summary: `河魁为戌支，落地盘戌支${V.name}，偏兵事背击与避犯参考，不作通用吉凶评分。`,
    palace: V.gong,
    sources: [`河魁：戌支${V.name}`]
  });
  const _ = n.dayBranch ? St[n.dayBranch] : void 0;
  if (n.dayBranch && _) {
    const E = ge(n.jiuGongGe, _.palace);
    e.push({
      key: "combo:wuJiangDirection",
      name: "五将方",
      tone: "mixed",
      summary: `${n.dayBranch}日五将方在${_.direction}（${E}），偏兵事遇敌避犯与择利反击参考，不作通用吉凶评分。`,
      palace: _.palace,
      sources: [`${n.dayBranch}日五将方：${_.direction}${E}`]
    });
  }
  const hn = n.dayBranch ? Tt[n.dayBranch] : void 0;
  n.dayBranch && n.hourBranch && hn === n.hourBranch && e.push({
    key: "combo:shiZhongJiangXing",
    name: "时中将星",
    tone: "mixed",
    summary: `${n.dayBranch}日逢${n.hourBranch}时，为时中将星，偏兵事择时参考，不作通用吉凶评分。`,
    sources: [`${n.dayBranch}日${n.hourBranch}时：时中将星`]
  });
  const nn = n.monthBranch ? bt[n.monthBranch] : void 0, cn = nn ? Je(nn) : void 0, en = nn ? z(n.jiuGongGe, nn) : void 0, Sn = cn ? z(n.jiuGongGe, cn) : void 0;
  n.monthBranch && nn && cn && en && Sn && e.push({
    key: "combo:xiongCiDirection",
    name: "雄雌方",
    tone: "mixed",
    summary: `${n.monthBranch}月以${nn}支${en.name}为雄，对冲${cn}支${Sn.name}为雌，偏兵事“背雄击雌”参考，不作通用吉凶评分。`,
    sources: [
      `${n.monthBranch}月雄方：${nn}支${en.name}`,
      `雌方：${cn}支${Sn.name}`
    ]
  });
  const ln = n.dayStem ? pt[n.dayStem] : void 0;
  if (ln) {
    const E = ln.palaces.map(
      (mn) => ge(n.jiuGongGe, mn)
    );
    e.push({
      key: "combo:dayStemAttackAvoidance",
      name: "日干攻方避忌",
      tone: "mixed",
      summary: `${n.dayStem}日不宜攻${ln.direction}（${E.join("、")}），偏兵事攻方避忌；只作攻守参考，不作通用吉凶评分。`,
      sources: [
        `${n.dayStem}日不宜攻${ln.direction}`,
        `避攻宫位：${E.join("、")}`
      ]
    });
  }
}
function tr(n) {
  const e = [];
  Ut(n, e), _t(n, e), Kt(n, e), Wt(n, e), Xt(n, e), Vt(n, e), nr(n, e), er(n, e), ar(n, e), or(n, e);
  const a = /* @__PURE__ */ new Set();
  return e.filter((o) => a.has(o.key) ? !1 : (a.add(o.key), !0));
}
const rr = {
  天蓬: "水",
  天任: "土",
  天冲: "木",
  天辅: "木",
  天英: "火",
  天芮: "土",
  天禽: "土",
  天柱: "金",
  天心: "金"
}, sr = {
  休门: "水",
  生门: "土",
  伤门: "木",
  杜门: "木",
  景门: "火",
  死门: "土",
  惊门: "金",
  开门: "金"
};
function qr(n) {
  const e = n.ganzhi.month.slice(-1), a = oa(e);
  if (!a) return "";
  const o = (s) => U(s, a) ? "旺" : s === a ? "相" : tn(s, a) ? "休" : tn(a, s) ? "囚" : "废", t = (s, u) => s === u ? "比和" : U(s, u) ? "门生宫(和)" : U(u, s) ? "宫生门(义)" : tn(s, u) ? "门克宫(迫)" : "宫克门(制)", r = n.jiuGongGe.filter((s) => s.gong !== 5).map((s) => {
    var $, b;
    const u = s.tianPan.star, i = ($ = rr[u]) != null ? $ : "", l = s.renPan.door, d = (b = sr[l]) != null ? b : "", m = u && i ? `${u}(${o(i)})` : "", p = l && d ? `${l}(月${Pa(d, e)}·${t(d, s.element)})` : "";
    return `${s.name}［${[m, p].filter(Boolean).join("/")}］`;
  });
  return `九星旺相休囚废与八门迫制和义（按${e}月${a}令）：${r.join("、")}`;
}
function Ur(n) {
  const e = n.specialConditions;
  if (!e || !(e.isLiuJiaHour || e.isLiuGuiHour || e.isShiGanRuMu || e.isRiGanRuMu || e.isWuBuYuShi))
    return "";
  const a = e.description.trim();
  if (!e.isRiGanRuMu || n.scope !== "day") return a;
  const o = yn(n.ganzhi.day), t = n.ganzhi.day.charAt(0), r = t === o ? `日干${t}` : `日干${t}（${n.ganzhi.day}遁${o}）`, s = n.jiuGongGe.find(
    (i) => {
      var l;
      return j(i, o) && ((l = n.patternTags) == null ? void 0 : l.includes(`入墓（日干${o}落${i.name}）`));
    }
  );
  if (!s) return a;
  const u = a.split("；").map((i) => i.trim()).filter((i) => i && !i.startsWith(`${r}落${s.name}入墓`));
  return u.length ? `${u.join("；")}；` : "";
}
const ir = "逐宫字段是奇门九宫门、星、神、天地盘干、空亡、马星与规则命中的计算事实，只限定候选宫取证条件，不单独证明现实吉凶、事件结果、人物意图、方位安全或固定应期", On = "定局与定位字段只证明排盘范围、主动干支、节气三元、阴阳遁局数和值符值使如何形成当前盘面，不证明现实吉凶、事件结果、人物意图、方位安全或固定应期", Wn = "规则来源只标明当前结构化字段采用的传统模型与计算路径，不等于现代实证验证、现实因果关系、吉凶保证或结果概率", ur = "宫间关系只按候选宫五行陈述比和、生、克或未归类状态；不证明现实中的支持、阻碍、人物关系、方位吉凶、事件结果或成功概率", cr = "反证事实只表示候选宫命中空亡、特殊条件、风险洞察或格局限制；不得把单项限制直接写成现实失败、灾祸、人物恶意或必然结果", mr = "反证汇总只说明当前候选宫核验是否发现明确限制；未见明确反证不代表现实风险为零，也不得按反证数量换算吉凶分或成功率", Dn = "应期事实只提供盘内相对节奏、空亡填实、马星发动、伏吟反吟与现实触发条件；未给期限时不得换算唯一日期，也不证明事件必然发生", gr = "应期汇总只说明当前盘面保存了哪些相对节奏与触发条件；不得把条件数量、宫数或局数换算固定天数、绝对日期或事件概率", ie = "方位事实只记录原结果提供的建议、避用方位或候选宫方向；采用前必须核实现实路线、安全、权限、天气与事项用神，不证明方位必然吉利、危险或成功", hr = "方位汇总只说明当前结果是否提供建议、避用或候选宫方向；未列方位不代表其他方向安全，列出方位也不得脱离现实路线与安全条件使用", lr = "宫位洞察只记录当前规则对该宫门、星、神、干与格局组合的分类提示；不证明现实吉凶、人物意图、事件结果或成功概率", dr = "天地盘干关系只记录当前宫天盘干与地盘干的生克、合、墓、刑或命名格局；不单独证明现实吉凶、人物关系、事件结果或固定应期", $r = "九宫覆盖状态只说明当前结果能否完整核验一至九宫；缺少、重复或越界宫位时不得反推门、星、神、天地盘干、空亡、马星或格局";
function fr(n) {
  return ["星伏吟", "星反吟", "门伏吟", "门反吟", "门迫", "击刑", "入墓"].some(
    (e) => n.startsWith(e)
  ) ? "风险" : ["三奇得吉门（", "三奇得（", "宝鉴三奇得使", "符使同宫", "三奇得使", "三奇游六仪"].some(
    (e) => n.startsWith(e)
  ) ? "有利" : "中性";
}
function yr(n, e) {
  let a = e.replaceAll(`，乃${n}之格`, "").replaceAll(`；乃${n}之格`, "").replace(/（([乙丙丁戊己庚辛壬癸])在此宫落于相刑之位）/gu, "");
  const o = n === "真诈" ? "太阴" : n === "重诈" ? "九地" : n === "休诈" ? "六合" : "";
  o && new RegExp(`[乙丙丁]奇、(?:开|休|生)门、${o}同宫`, "u").test(a) && (a = a.replace(`，三奇、吉门、${o}同宫`, ""));
  const t = a.match(
    /^天盘([乙丙丁戊己庚辛壬癸])加地盘([乙丙丁戊己庚辛壬癸])于[^，]+，\1加地盘\2为([^，；。]+)/u
  );
  return (t == null ? void 0 : t[3]) === n && (a = a.replace(`，${t[1]}加地盘${t[2]}为${n}`, "")), n.endsWith("升殿") && (a = a.replace("，升殿得位", "")), n === "罗网青龙" && (a = a.replace("，故癸加地盘戊按此格论", "")), fn(
    a.split(/[；。]/u).map((r) => r.trim()).filter(Boolean)
  ).join("；");
}
function $a(n) {
  var s;
  if (n.kind === "基础格局" && /^三奇得(?:吉门)?（/u.test(n.name)) return n.name;
  const e = yr(n.name, n.promptText).split(/[，；。]/u).map((u) => u.trim()).filter(Boolean), a = (u) => /主(?!客)|宜|不宜|百事|可成|成功|失败|灾|病|损失|受阻|阻滞|停滞|有利|利于|利客|利主|利事|吉利|可借助|上升机会|天助|和合调停|协作成事|助力相辅/u.test(
    u
  ), o = (s = e[0]) == null ? void 0 : s.replace(/（([乙丙丁戊己庚辛壬癸])在此宫落于相刑之位）/gu, ""), t = o && !a(o) ? [o] : [], r = n.kind === "经典格局" ? e.slice(1).filter((u) => /甲|旬|遁|星奇游/u.test(u) && !a(u)) : [];
  return fn([...t, ...r]).join("；") || n.name;
}
function pr(n, e) {
  return n.jiuGongGe.filter((a) => e.includes(a.name)).map((a) => a.gong).sort((a, o) => a - o);
}
function br(n) {
  if (n.startsWith("门迫")) return ["门迫"];
  if (n.startsWith("符使同宫")) return ["符使同宫"];
  if (n.startsWith("宝鉴三奇得使")) return ["宝鉴三奇得使"];
  if (n.startsWith("三奇游六仪")) return ["三奇游六仪"];
  const e = n.match(/^三奇得使（([乙丙丁])奇/u);
  if (e)
    return [`${{ 乙: "日奇", 丙: "月奇", 丁: "星奇" }[e[1]]}得使`];
  const a = n.match(/^击刑（(?:年干|月干|日干|时干)([戊己庚辛壬癸])/u);
  if (a) return [`${a[1]}击刑`];
  const o = n.match(/^入墓（(?:年干|月干|日干|时干)([乙丙丁戊己庚辛壬癸])/u);
  if (o) {
    const t = { 乙: "日奇入墓", 丙: "月奇入墓", 丁: "星奇入墓" }[o[1]];
    return t ? [t] : [`${o[1]}入墓`];
  }
  return [];
}
function Sr(n, e, a) {
  const o = br(n);
  return !o.length || !e.length ? !1 : e.every(
    (t) => a.some(
      (r) => o.includes(r.name) && r.palaces.includes(t)
    )
  );
}
function Pr(n) {
  var r, s, u;
  const e = "传统格局命中只证明盘面满足当前列明规则，不是现实结果、吉凶分或事件概率", a = ((r = n.classicPatterns) != null ? r : []).map((i, l) => ({
    key: `classic:${l}:${i.name}:${i.palaces.join("-")}`,
    status: "已命中",
    name: i.name,
    kind: "经典格局",
    traditionalTone: i.type === "good" ? "有利" : i.type === "bad" ? "风险" : "中性",
    originalText: i.summary,
    promptText: i.summary,
    palaces: i.palaces,
    sources: ["奇门经典格局规则与当前盘面命中记录"],
    limitation: e
  })), o = ((s = n.patternCombos) != null ? s : []).map((i) => ({
    key: i.key,
    status: "已命中",
    name: i.name,
    kind: "复合格局",
    traditionalTone: i.tone === "super-good" ? "有利" : i.tone === "super-bad" ? "风险" : "混合",
    originalText: i.summary,
    promptText: i.summary,
    palaces: i.palace ? [i.palace] : [],
    sources: i.sources,
    limitation: e
  }));
  return [...((u = n.patternDetails) != null ? u : []).map((i, l) => ({
    key: `basic:${l}:${i.tag}`,
    status: "已命中",
    name: i.tag,
    kind: "基础格局",
    traditionalTone: fr(i.tag),
    originalText: i.summary,
    promptText: i.summary,
    palaces: pr(n, i.tag),
    sources: ["奇门基础格局标签与当前盘面规则命中记录"],
    limitation: e
  })), ...a, ...o].map((i) => ({
    ...i,
    promptText: $a(i)
  }));
}
const Ve = Ta, na = Ga;
function Tr(n, e) {
  return n.element === e.element ? {
    relation: "比和",
    status: "已归类",
    meaning: `${n.name}与${e.name}同属${n.element}，可作同类并行证据`
  } : Ve[n.element] === e.element ? {
    relation: "前宫生后宫",
    status: "已归类",
    meaning: `${n.name}${n.element}生${e.name}${e.element}`
  } : Ve[e.element] === n.element ? {
    relation: "后宫生前宫",
    status: "已归类",
    meaning: `${e.name}${e.element}生${n.name}${n.element}`
  } : na[n.element] === e.element ? {
    relation: "前宫克后宫",
    status: "已归类",
    meaning: `${n.name}${n.element}克${e.name}${e.element}`
  } : na[e.element] === n.element ? {
    relation: "后宫克前宫",
    status: "已归类",
    meaning: `${e.name}${e.element}克${n.name}${n.element}`
  } : {
    relation: "五行平势",
    status: "未归类",
    meaning: `${n.name}与${e.name}未形成显性生克，按各自宫内星门神仪直断`
  };
}
function fn(n) {
  return Array.from(new Set(n.filter(Boolean)));
}
const ea = {
  hour: "时家奇门",
  day: "日家奇门",
  month: "月家奇门",
  year: "年家奇门"
}, Gr = {
  year: "年干落宫",
  month: "月干落宫",
  day: "日干落宫",
  hour: "时干落宫"
};
function fa(n) {
  var e;
  return Gr[(e = n.scope) != null ? e : "hour"];
}
function ya(n) {
  switch (n.scope) {
    case "year":
      return n.ganzhi.year;
    case "month":
      return n.ganzhi.month;
    case "day":
      return n.ganzhi.day;
    default:
      return n.ganzhi.hour;
  }
}
function Br(n) {
  var l, d, m;
  const e = /* @__PURE__ */ new Map(), a = (p, $) => {
    var b;
    p !== void 0 && e.set(p, fn([...(b = e.get(p)) != null ? b : [], $]));
  }, o = ya(n), t = yn(o), r = fa(n), s = (l = n.scope) != null ? l : "hour", u = s === "day" || s === "hour" ? yn(n.ganzhi.day) : void 0, i = s === "hour" ? yn(n.ganzhi.hour) : void 0;
  return n.jiuGongGe.forEach((p) => {
    pn(p, n.zhiFu) && a(p.gong, "值符落宫"), p.renPan.door === n.zhiShi && a(p.gong, "值使落宫"), u && (j(p, u) || p.diPan.stem === u) && a(p.gong, "日干落宫"), i && (j(p, i) || p.diPan.stem === i) && a(p.gong, "时干落宫"), (j(p, t) || p.diPan.stem === t) && a(p.gong, r);
  }), (d = n.palaceInsights) == null || d.forEach((p) => a(p.gong, "盘面洞察")), (m = n.classicPatterns) == null || m.forEach((p) => p.palaces.forEach(($) => a($, "经典格局"))), e;
}
function pa(n, e, a, o) {
  var b, B, k, f;
  const t = !!((b = n.voidPalaces) != null && b.some((h) => h.palace === e.gong)), r = ((B = n.horseStar) == null ? void 0 : B.palace) === e.gong, s = o.filter((h) => h.palaces.includes(e.gong)), u = (h) => {
    const T = $a(h);
    return T === h.name ? h.name : `${h.name}：${T}`;
  }, i = fn(
    s.filter((h) => h.kind !== "复合格局").map((h) => h.name)
  ), l = fn(
    ((k = n.stemRelations) != null ? k : []).filter((h) => h.gong === e.gong).map(
      (h) => h.relation === "命名格局" && h.pattern ? `${h.heavenStem}+${h.earthStem}（${h.pattern.replace(/。$/u, "")}）` : `${h.heavenStem}+${h.earthStem}（${h.relation}）`
    )
  ), m = ((f = n.palaceInsights) != null ? f : []).filter((h) => h.gong === e.gong).filter(
    (h) => !(h.level === "风险" && (h.summary.includes("门迫") || h.summary.startsWith("该宫带有")) && s.some((T) => T.traditionalTone === "风险"))
  ), p = fn([
    ...m.filter((h) => h.level === "有利").map((h) => h.summary),
    ...s.filter((h) => h.traditionalTone === "有利").map(u)
  ]), $ = fn([
    t ? "宫位逢空（待填实或冲实）" : "",
    ...m.filter((h) => h.level === "风险").map((h) => h.summary),
    ...s.filter((h) => h.traditionalTone === "风险").map((h) => h.name)
  ]);
  return {
    gong: e.gong,
    palaceFactKey: `九宫:${e.gong}:${e.name}`,
    name: e.name,
    direction: e.direction,
    element: e.element,
    sources: a,
    palace: e,
    patterns: i,
    stemRelations: l,
    support: p,
    constraints: $,
    isVoid: t,
    hasHorse: r
  };
}
function kr(n, e, a, o) {
  var p, $, b, B, k;
  const t = pa(n, e, a, o), r = `九宫:${e.gong}:${e.name}`, s = fn(
    ((p = n.voidPalaces) != null ? p : []).filter((f) => f.palace === e.gong).map((f) => f.branch)
  ), u = (($ = n.palaceInsights) != null ? $ : []).filter((f) => f.gong === e.gong).map((f, h) => ({
    key: `qimen:palace-insight:${e.gong}:${h + 1}`,
    ownerPalaceFactKey: r,
    level: f.level,
    status: "已命中",
    originalText: f.summary,
    promptText: f.summary,
    sources: ["当前宫位门、星、神、干与格局组合", "宫位洞察规则命中记录"],
    limitation: lr
  })), i = ((b = n.stemRelations) != null ? b : []).filter((f) => f.gong === e.gong).map((f, h) => {
    var T;
    return {
      key: `qimen:stem-relation:${e.gong}:${h + 1}`,
      ownerPalaceFactKey: r,
      gong: e.gong,
      heavenStem: f.heavenStem,
      earthStem: f.earthStem,
      relation: f.relation,
      pattern: (T = f.pattern) != null ? T : null,
      status: "已计算",
      promptText: `${f.heavenStem}临${f.earthStem}为${f.relation}${f.pattern ? `，见${f.pattern}` : ""}`,
      sources: ["当前宫天盘干与地盘干", "天干生克、合、墓、刑与命名格局规则"],
      limitation: dr
    };
  }), l = o.filter((f) => f.palaces.includes(e.gong)).map((f) => f.key), d = a.filter(
    (f) => f !== "盘面洞察" && f !== "经典格局"
  ), m = [
    `${e.name}（${e.direction}，五行${e.element}）：天盘干${va(e) || "无干"}，九星${ja(e) || "无星"}，地盘${e.diPan.stem || "无干"}，人盘${e.renPan.door || "无门"}，神盘${e.shenPan.god || "无神"}`,
    t.stemRelations.length ? `干克应：${t.stemRelations.join("；")}` : "",
    t.patterns.length ? `格局：${t.patterns.join("、")}` : "",
    t.isVoid ? `空亡${s.join("、") || "命中"}` : "",
    t.hasHorse ? `马星（支${((B = n.horseStar) == null ? void 0 : B.sourceBranch) || "未列"}）` : "",
    d.length ? `焦点：${d.join("、")}` : ""
  ].filter(Boolean).join("；");
  return {
    key: r,
    status: "已计算",
    gong: e.gong,
    name: e.name,
    direction: e.direction,
    element: e.element,
    tianPan: e.tianPan,
    diPan: e.diPan,
    renPan: e.renPan,
    shenPan: e.shenPan,
    candidateSources: a,
    isVoid: t.isVoid,
    voidBranches: s,
    hasHorse: t.hasHorse,
    horseSourceBranch: t.hasHorse ? (k = n.horseStar) == null ? void 0 : k.sourceBranch : void 0,
    patterns: t.patterns,
    patternFactKeys: l,
    stemRelations: t.stemRelations,
    stemRelationFacts: i,
    insights: u,
    support: t.support,
    constraints: t.constraints,
    promptText: m,
    sources: [
      "奇门遁局九宫门、星、神与天地盘干排布",
      "当前旬空落宫、驿马落宫与天地盘干关系计算",
      "基础格局、经典格局、复合格局与宫位洞察规则命中"
    ],
    limitation: ir
  };
}
const vr = [
  "排盘事实与规则来源只证明当前时刻、定局、值符值使及九宫排布所采用的计算路径，不等于现代实证验证、现实因果、吉凶保证或结果概率",
  "九宫事实只记录门、星、神、天地盘干、空亡、马星和规则命中；宫位缺失、重复或越界时不得补造内容，资料完整也不直接证明现实吉凶",
  "以上宫位均为盘面候选，不等于已经按具体问题选定用神；值符、值使、当前排盘范围主动干（年干、月干、日干或时干）、日时背景、洞察和格局只能提出候选范围，不得把候选顺序或宫间五行关系写成现实主次、支持阻碍或人物意图",
  "传统格局、空亡、特殊条件和风险洞察只证明当前规则命中或存在盘内限制；不得把单项命中写成现实成功、失败、灾祸、人物恶意或必然结果",
  "应期只保留盘内相对节奏、填实、马星、伏吟反吟和现实触发条件；未给目标期限时不得换算唯一日期、固定天数或事件概率",
  "方位仅供路线和行动条件复核，使用前必须核实现实安全、权限、天气与事项用神；不得输出吉凶总分、成功率、医疗法律财务定论或保证有效建议"
];
function jr(n) {
  var cn, en, Sn, ln, Pn, Tn, E, mn, Gn, Cn, xn, wn, Yn, qn, Fn, kn, Nn, In, zn, A, pe, be, Se, Pe, Te, Ge, Be;
  const e = n.scope === void 0 ? "hour" : n.scope;
  if (typeof e != "string" || !Object.hasOwn(ea, e))
    throw new Error(`未知的奇门排盘级别: ${String(e)}`);
  if (!n.jiuGongGe.length)
    throw new Error("奇门证据分析至少需要一个宫位数据。");
  const a = Br(n), o = Pr(n), t = o.filter((c) => c.kind === "经典格局"), r = o.filter(
    (c) => c.kind !== "复合格局" && !(c.kind === "基础格局" && Sr(c.name, c.palaces, t))
  ), s = o.filter(
    (c) => c.kind === "复合格局" || r.includes(c)
  ), u = [...n.jiuGongGe].sort((c, G) => c.gong - G.gong).map(
    (c) => {
      var G;
      return kr(n, c, (G = a.get(c.gong)) != null ? G : [], s);
    }
  ), i = Array.from({ length: 9 }, (c, G) => G + 1), l = n.jiuGongGe.map((c) => c.gong), d = [...new Set(l)].sort((c, G) => c - G), m = i.filter((c) => !d.includes(c)), p = d.filter(
    (c) => l.filter((G) => G === c).length > 1
  ), $ = d.filter(
    (c) => !Number.isInteger(c) || c < 1 || c > 9
  ), b = {
    key: "qimen:palace-coverage",
    status: p.length || $.length ? "宫位异常" : m.length ? "缺少宫位" : "完整",
    expectedGongs: i,
    actualGongs: d,
    missingGongs: m,
    duplicateGongs: p,
    invalidGongs: $,
    palaceFactKeys: u.map((c) => c.key),
    promptText: p.length || $.length ? `九宫覆盖异常：重复宫位${p.join("、") || "无"}；越界宫位${$.join("、") || "无"}` : m.length ? `九宫资料缺少${m.join("、")}宫，不得补造缺失宫位内容` : "九宫资料完整覆盖一至九宫，可逐宫核验",
    sources: ["当前九宫数组的宫号、数量与唯一性核验"],
    limitation: $r
  }, B = ea[e], k = (cn = n.method) != null ? cn : "zhuanpan", f = k === "feipan" ? "飞盘法" : "转盘法", h = (ln = (Sn = n.juMethod) != null ? Sn : (en = n.timeInfo) == null ? void 0 : en.juMethod) != null ? ln : "chaibu", T = h === "zhirun" ? "置闰法" : h === "maoshan" ? "茅山道人法" : "拆补法", g = e === "year" || e === "month", y = g ? "三元阴遁定局" : T, S = fa(n), P = n.timeInfo.juTerm || n.timeInfo.solarTerm, D = ya(n), I = e === "year" ? "干支年所属的一百八十年三元确定阴遁一、四、七局" : e === "month" ? "干支年所属的五年三元确定阴遁一、四、七局" : "节气、三元与主动干支共同确定阴阳遁和局数", X = g ? [`《奇门遁甲统宗》附${e === "year" ? "年" : "月"}奇门起例`] : e === "hour" ? ["《烟波钓叟歌》阴阳二遁与一气三元口径"] : ["日家奇门按节气三元定局口径"], J = g ? `${B}定局：干支年${n.ganzhi.year}属${n.timeInfo.epoch}，取阴遁${n.juShu}局` : `${B}定局规则：采用${T}，节气、三元与主动干支共同确定阴阳遁和局数${(Pn = n.timeInfo) != null && Pn.juMethodNote ? `；${n.timeInfo.juMethodNote}` : ""}`, M = n.jiuGongGe.find((c) => pn(c, n.zhiFu)), v = n.jiuGongGe.find((c) => c.renPan.door === n.zhiShi), rn = [
    {
      key: "rule:qimen:setup",
      status: "已声明",
      category: "定局规则",
      rule: I,
      appliesTo: ["排盘范围", "定局"],
      sources: X,
      promptText: J,
      limitation: Wn
    },
    {
      key: "rule:qimen:leaders",
      status: "已声明",
      category: "值符值使规则",
      rule: "由主动干支、遁局和旬首体系定位值符星与值使门",
      appliesTo: ["值符定位", "值使定位"],
      sources: g ? [`《奇门遁甲统宗》附${e === "year" ? "年" : "月"}奇门起例`] : e === "hour" ? ["《烟波钓叟歌》直符直使与时干时支口径", "旬首、值符与值使定位计算"] : ["日干支旬首、值符与值使定位计算"],
      promptText: "旬首值符值使规则：由主动干支、遁局和旬首体系定位值符星与值使门",
      limitation: Wn
    },
    {
      key: "rule:qimen:layout",
      status: "已声明",
      category: "九宫排布规则",
      rule: `${f}排列门、星、神及天地盘干后逐宫核验`,
      appliesTo: ["九宫事实", "空亡与马星", "格局命中"],
      sources: k === "feipan" ? ["洛书九宫飞布路径与飞盘争议口径", "飞盘九星、八门、八神与天地盘干排布计算"] : g ? [`《奇门遁甲统宗》附${e === "year" ? "年" : "月"}奇门起例`] : e === "hour" ? ["《烟波钓叟歌》星随符转、门随地转口径", "转盘九宫门星神干排布计算"] : ["日家九宫门星神干排布计算"],
      promptText: `${f}九宫规则：门、星、神及天地盘干按当前方法排列后逐宫核验`,
      limitation: Wn
    },
    {
      key: "rule:qimen:relations",
      status: "已声明",
      category: "五行关系规则",
      rule: "候选宫之间只按宫五行陈述比和、生、克关系",
      appliesTo: ["候选宫关系"],
      sources: ["五行生克公共关系", "当前候选宫五行字段"],
      promptText: "五行生克规则：候选宫之间只按宫五行陈述比和、生、克关系",
      limitation: Wn
    }
  ], L = [
    {
      key: "qimen:calculation:scope",
      stage: "排盘范围",
      status: "已确定",
      inputs: { scope: e, activeGanZhi: D, layoutMethod: k },
      result: { scopeLabel: B, activeGanZhi: D, layoutMethodLabel: f },
      promptText: `排盘范围：${B}，采用${f}与${y}，以${D}作为本盘主动干支`,
      sourceKeys: ["rule:qimen:setup"],
      limitation: On
    },
    {
      key: "qimen:calculation:setup",
      stage: "定局",
      status: "已确定",
      inputs: g ? { yearGanZhi: n.ganzhi.year, epoch: n.timeInfo.epoch, activeGanZhi: D } : {
        solarTerm: n.timeInfo.solarTerm,
        juTerm: P,
        epoch: n.timeInfo.epoch,
        activeGanZhi: D
      },
      result: { isYangDun: n.isYangDun, juShu: n.juShu },
      promptText: g ? `定局结果：干支年${n.ganzhi.year}${n.timeInfo.epoch}，阴遁${n.juShu}局` : `定局结果：${P}${n.timeInfo.epoch}，${n.isYangDun ? "阳遁" : "阴遁"}${n.juShu}局${P !== n.timeInfo.solarTerm ? `；排盘时实际节气为${n.timeInfo.solarTerm}` : ""}`,
      sourceKeys: ["rule:qimen:setup"],
      limitation: On
    },
    {
      key: "qimen:calculation:zhifu",
      stage: "值符定位",
      status: M ? "已确定" : "落宫缺失",
      inputs: { activeGanZhi: D, zhiFu: n.zhiFu },
      result: {
        zhiFu: n.zhiFu,
        ...M ? { palace: M.gong, palaceName: M.name } : { palaceName: "落宫未检出" }
      },
      promptText: `值符定位：${n.zhiFu}${M ? `落${M.name}` : "落宫未检出"}`,
      sourceKeys: ["rule:qimen:leaders", "rule:qimen:layout"],
      limitation: On
    },
    {
      key: "qimen:calculation:zhishi",
      stage: "值使定位",
      status: v ? "已确定" : "落宫缺失",
      inputs: { activeGanZhi: D, zhiShi: n.zhiShi },
      result: {
        zhiShi: n.zhiShi,
        ...v ? { palace: v.gong, palaceName: v.name } : { palaceName: "落宫未检出" }
      },
      promptText: `值使定位：${n.zhiShi}${v ? `落${v.name}` : "落宫未检出"}`,
      sourceKeys: ["rule:qimen:leaders", "rule:qimen:layout"],
      limitation: On
    },
    {
      key: "qimen:calculation:ganzhi",
      stage: "四柱背景",
      status: "已确定",
      inputs: {},
      result: {
        year: n.ganzhi.year,
        month: n.ganzhi.month,
        day: n.ganzhi.day,
        hour: n.ganzhi.hour
      },
      promptText: `四柱干支：年${n.ganzhi.year}、月${n.ganzhi.month}、日${n.ganzhi.day}、时${n.ganzhi.hour}`,
      sourceKeys: ["rule:qimen:setup"],
      limitation: On
    }
  ], F = [
    "值符落宫",
    "值使落宫",
    S,
    ...e === "hour" ? ["日干落宫"] : [],
    "盘面洞察",
    "经典格局"
  ], Z = Array.from(a.entries()).map(([c, G]) => {
    const O = n.jiuGongGe.find((R) => R.gong === c);
    return O ? pa(n, O, G, s) : null;
  }).filter((c) => !!c).sort((c, G) => {
    const O = Math.min(...c.sources.map((vn) => F.indexOf(vn))), R = Math.min(...G.sources.map((vn) => F.indexOf(vn)));
    return O - R || c.gong - G.gong;
  }), x = Z[0], sn = Z.slice(1).filter((c) => c.sources.some((G) => G !== "盘面洞察" && G !== "经典格局")), gn = x ? sn.map((c) => {
    const G = Tr(x.palace, c.palace), O = c.sources.filter((R) => R !== "盘面洞察" && R !== "经典格局");
    return {
      key: `qimen:relation:${x.gong}:${c.gong}`,
      fromPalaceFactKey: x.palaceFactKey,
      toPalaceFactKey: c.palaceFactKey,
      fromGong: x.gong,
      toGong: c.gong,
      from: x.name,
      to: c.name,
      ...G,
      promptText: `${G.meaning}${O.length ? `（${O.join("、")}）` : ""}`,
      sources: ["候选宫五行字段", "五行比和、生、克公共关系"],
      limitation: ur
    };
  }) : [], Y = Z.filter((c) => c.constraints.length > 0).map((c) => {
    const G = c.constraints.join("、");
    return {
      key: `qimen:counter:${c.gong}`,
      ownerPalaceFactKey: c.palaceFactKey,
      gong: c.gong,
      palaceName: c.name,
      status: "已触发",
      detail: G,
      promptText: `${c.name}限制：${G}`,
      sources: ["对应九宫逐宫事实", "空亡、特殊条件、风险洞察与格局限制核验"],
      limitation: cr
    };
  }), w = {
    key: "qimen:counter-summary",
    status: Y.length ? "有明确反证" : "未见明确反证",
    factKeys: Y.map((c) => c.key),
    promptText: Y.length ? `当前${Y.length}项候选宫限制已逐项记录，须与支持证据同时核验` : "当前候选宫未见空亡或明确风险限制，但仍须核实现实风险",
    sources: ["候选宫 constraints 字段逐项汇总"],
    limitation: mr
  }, N = [], Q = (c) => {
    N.some((G) => G.promptText === c.promptText) || N.push(c);
  };
  ((E = (Tn = n.yingQi) == null ? void 0 : Tn.triggerConditions) != null ? E : []).filter((c) => !c.startsWith("结合问题期限，观察值符")).forEach(
    (c, G) => {
      var O, R, vn;
      return Q({
        key: `qimen:timing:input:${G + 1}`,
        type: "原应期条件",
        sourceStatus: "原结果提供",
        rhythm: (R = (O = n.yingQi) == null ? void 0 : O.rhythm) != null ? R : null,
        rawText: c,
        promptText: c,
        sources: (vn = n.yingQi) != null && vn.sources.length ? [...n.yingQi.sources] : ["当前应期触发条件字段"],
        limitation: Dn
      });
    }
  ), (mn = n.voidPalaces) != null && mn.length && Q({
    key: "qimen:timing:void",
    type: "空亡填实",
    sourceStatus: "由盘面补齐",
    rhythm: (Cn = (Gn = n.yingQi) == null ? void 0 : Gn.rhythm) != null ? Cn : null,
    promptText: `逢空宫位${fn(n.voidPalaces.map((c) => c.name)).join("、")}待填实或冲实`,
    sources: ["当前旬空地支与空亡落宫", "空亡填实触发口径"],
    limitation: Dn
  }), n.horseStar && Q({
    key: "qimen:timing:horse",
    type: "马星触发",
    sourceStatus: "由盘面补齐",
    rhythm: (wn = (xn = n.yingQi) == null ? void 0 : xn.rhythm) != null ? wn : null,
    promptText: `马星落${n.horseStar.name}（主移动或外部变动触发）`,
    sources: ["驿马来源支与落宫", "实际移动、变动或外部推动触发口径"],
    limitation: Dn
  }), (Yn = n.patternTags) != null && Yn.some((c) => c.includes("伏吟")) && Q({
    key: "qimen:timing:fuyin",
    type: "伏吟节奏",
    sourceStatus: "由盘面补齐",
    rhythm: (Fn = (qn = n.yingQi) == null ? void 0 : qn.rhythm) != null ? Fn : null,
    promptText: "伏吟提示节奏偏静或重复",
    sources: ["当前伏吟格局标签", "伏吟相对节奏口径"],
    limitation: Dn
  }), (kn = n.patternTags) != null && kn.some((c) => c.includes("反吟")) && Q({
    key: "qimen:timing:fanyin",
    type: "反吟节奏",
    sourceStatus: "由盘面补齐",
    rhythm: (In = (Nn = n.yingQi) == null ? void 0 : Nn.rhythm) != null ? In : null,
    promptText: "反吟提示变化偏快或反复",
    sources: ["当前反吟格局标签", "反吟相对节奏口径"],
    limitation: Dn
  }), N.length || Q({
    key: "qimen:timing:deadline-boundary",
    type: "期限边界",
    sourceStatus: "统一边界",
    rhythm: (A = (zn = n.yingQi) == null ? void 0 : zn.rhythm) != null ? A : null,
    promptText: "未给目标期限时不把宫数、局数或盘内快慢换算成唯一日期",
    sources: ["相对节奏与现实日期分离原则"],
    limitation: Dn
  });
  const H = N.some(
    (c) => c.type !== "期限边界" && c.type !== "应期限制"
  ), bn = {
    key: "qimen:timing-summary",
    status: H ? "已提供触发条件" : "仅有期限边界",
    rhythm: (be = (pe = n.yingQi) == null ? void 0 : pe.rhythm) != null ? be : null,
    factKeys: N.map((c) => c.key),
    promptText: `应期状态：${(Se = n.yingQi) != null && Se.rhythm ? `相对节奏${n.yingQi.rhythm}；` : ""}${H ? `已记录${N.length}项触发与限制条件` : "未提供具体触发条件，仅保留期限边界"}`,
    sources: ["逐项应期事实汇总"],
    limitation: gr
  }, q = new Map(Z.map((c) => [c.gong, c])), un = [
    ...((Te = (Pe = n.directions) == null ? void 0 : Pe.goodDirections) != null ? Te : []).map((c) => {
      var O, R;
      const G = q.get(c.gong);
      return {
        key: `qimen:direction:recommended:${c.gong}`,
        kind: "建议方位",
        sourceStatus: "原结果提供",
        gong: c.gong,
        palaceName: c.name,
        palaceFactKey: (O = G == null ? void 0 : G.palaceFactKey) != null ? O : `九宫:${c.gong}:${c.name}`,
        direction: c.direction,
        use: c.use,
        candidateSources: (R = G == null ? void 0 : G.sources) != null ? R : [],
        reasons: [...c.reasons],
        promptText: `宜方${c.direction}${c.name}（${c.use}，依据：${c.reasons.join("、") || "未列"}）`,
        sources: ["原方位建议结果", "对应九宫门星神干、空亡、格局与方位理由"],
        limitation: ie
      };
    }),
    ...((Be = (Ge = n.directions) == null ? void 0 : Ge.avoidDirections) != null ? Be : []).map((c) => {
      var O, R;
      const G = q.get(c.gong);
      return {
        key: `qimen:direction:avoid:${c.gong}`,
        kind: "避用方位",
        sourceStatus: "原结果提供",
        gong: c.gong,
        palaceName: c.name,
        palaceFactKey: (O = G == null ? void 0 : G.palaceFactKey) != null ? O : `九宫:${c.gong}:${c.name}`,
        direction: c.direction,
        use: c.use,
        candidateSources: (R = G == null ? void 0 : G.sources) != null ? R : [],
        reasons: [...c.reasons],
        promptText: `避方${c.direction}${c.name}（依据：${c.reasons.join("、").replaceAll("凶格:", "") || "未列"}）`,
        sources: ["原避用方位结果", "对应九宫难门、难神、空亡与格局限制"],
        limitation: ie
      };
    }),
    ...Z.slice(0, 4).map((c) => ({
      key: `qimen:direction:candidate:${c.gong}`,
      kind: "候选宫方位",
      sourceStatus: "由候选宫补齐",
      gong: c.gong,
      palaceName: c.name,
      palaceFactKey: c.palaceFactKey,
      direction: c.direction,
      use: null,
      candidateSources: [...c.sources],
      reasons: c.sources.map((G) => `候选来源：${G}`),
      promptText: `${c.direction}${c.name}（${c.sources.join("、")}）`,
      sources: ["候选宫方向字段", "值符、值使、当前排盘范围主动干、盘面洞察与经典格局候选来源"],
      limitation: ie
    }))
  ], V = un.filter((c) => c.kind === "建议方位"), _ = un.filter((c) => c.kind === "避用方位"), hn = un.filter((c) => c.kind === "候选宫方位"), nn = {
    key: "qimen:direction-summary",
    status: V.length || _.length ? "有明确建议" : hn.length ? "仅候选映射" : "未定位",
    recommendedFactKeys: V.map((c) => c.key),
    avoidFactKeys: _.map((c) => c.key),
    candidateFactKeys: hn.map((c) => c.key),
    promptText: V.length || _.length ? `方位状态：建议${V.length}项、避用${_.length}项，并保留${hn.length}项候选宫方向` : hn.length ? `方位状态：未形成明确建议，仅保留${hn.length}项候选宫方向` : "方位状态：未定位候选方向，须完全依据现实路线与安全条件判断",
    sources: ["逐项方位事实汇总"],
    limitation: hr
  };
  return structuredClone({
    key: "qimen:evidence",
    status: "已计算",
    calculationEvidenceFacts: L,
    ruleSourceFacts: rn,
    palaceCoverageFact: b,
    palaceFacts: u,
    candidates: Z,
    relations: gn,
    patternFacts: o,
    counterEvidenceFacts: Y,
    counterSummaryFact: w,
    timingFacts: N,
    timingSummaryFact: bn,
    directionFacts: un,
    directionSummaryFact: nn,
    limitations: vr,
    methodology: [
      "先定位值符、值使与当前排盘范围的主动干落宫（年干、月干、日干或时干；甲干按六甲遁干），再补充日干、时干背景、盘面洞察与经典格局候选。",
      "逐宫保留门、星、神、天地盘干、空亡、马星、格局、支持与限制。",
      "定局、值符值使、复合格局来源、宫间作用、应期和方位条件全部进入统一证据条目。",
      "传统格局原文保留在结构化结果中，提示词只读取条件化副本并注明传统分类与现代实证边界。",
      "候选宫之间只陈述可复核的五行生克关系，不用数字分数代替判断。",
      "未按问题选定用神时明确保留候选性质，不输出吉凶总分、成功率或绝对日期。"
    ]
  });
}
function Dr(n, e) {
  var a;
  return ((a = n.find((o) => o.gong === e)) == null ? void 0 : a.name) || `${e}宫`;
}
function aa(n, e) {
  const a = le[n];
  return a ? { branch: n, palace: a, name: Dr(e, a) } : null;
}
function Mr(n) {
  return ["申", "子", "辰"].includes(n) ? "寅" : ["寅", "午", "戌"].includes(n) ? "申" : ["亥", "卯", "未"].includes(n) ? "巳" : ["巳", "酉", "丑"].includes(n) ? "亥" : "";
}
function Er(n, e) {
  return n !== void 0 && e.some((a) => a === n);
}
function Cr(n) {
  if (!["hour", "day", "month", "year"].includes(n))
    throw new Error(`未知的奇门排盘级别: ${String(n)}`);
}
function wr(n) {
  return n.map((e) => ({
    name: e.name,
    type: e.tone,
    summary: e.summary,
    palaces: e.palace ? [e.palace] : []
  }));
}
function _r(n, e = "zhuanpan", a = "hour", o = "chaibu", t, r = 480, s, u) {
  var Nn, In, zn;
  if ((u == null ? void 0 : u.seasonality) === !1 && u.evidence !== !1) throw new Error("跳过节令背景时不能生成完整证据。");
  Cr(a);
  const i = (Nn = u == null ? void 0 : u.centerPalace) != null ? Nn : "kun2", l = (In = u == null ? void 0 : u.feipanMode) != null ? In : "star-only", d = ke(n, r), m = ke(t != null ? t : n), p = d.timestamp, $ = { ...d.ganzhi, year: m.ganzhi.year, month: m.ganzhi.month }, b = new Date(p + r * 6e4), B = { year: b.getUTCFullYear(), month: b.getUTCMonth() + 1, day: b.getUTCDate(), hour: b.getUTCHours(), minute: b.getUTCMinutes(), second: b.getUTCSeconds() }, k = new Date(m.timestamp + 8 * 36e5), f = { year: k.getUTCFullYear(), month: k.getUTCMonth() + 1, day: k.getUTCDate(), hour: k.getUTCHours(), minute: k.getUTCMinutes(), second: k.getUTCSeconds() }, h = Ba(m.timestamp), T = { solar: B, jieQi: h }, g = r, y = B.second, S = Fr($, a), P = Ir(
    a,
    $,
    {
      ...T,
      solar: { ...T.solar, second: y }
    },
    o,
    f,
    r,
    s
  ), { isYangDun: D, juShu: I, yuan: X } = P, J = zr(a, S, $, P, i), { zhiFu: M, zhiShi: v, zhiFuPalace: rn, specialConditions: L } = J, F = Qa(
    D,
    I,
    M,
    v,
    { hour: S },
    e,
    i,
    l
  );
  a === "day" && Ar($.day, F, L), Or(L, F);
  const Z = S.charAt(1), x = yn(S), sn = ka(S) || [], gn = sn.map((A) => aa(A, F)).filter((A) => !!A), Y = Mr(Z), w = Y ? aa(Y, F) : null, N = (zn = F.find((A) => pn(A, M))) == null ? void 0 : zn.gong;
  if (N === void 0)
    throw new Error(`找不到值符星 "${M}" 落宫。`);
  const Q = ia(
    D,
    v,
    S,
    rn,
    e,
    i
  ), H = Da({
    zhiFu: M,
    zhiShi: v,
    zhiShiLandingPalace: Q,
    jiuGongGe: F,
    activeGanForFind: x,
    activeGanLabel: Nr(a),
    horsePalace: w == null ? void 0 : w.palace,
    horsePalaceName: w == null ? void 0 : w.name
  }), bn = Ma(H), q = $.day.charAt(0), un = $.year.charAt(1), V = $.day.charAt(1), _ = $.month.charAt(1), hn = $.hour.charAt(0), nn = $.hour.charAt(1), cn = {
    jiuGongGe: F,
    zhiFu: M,
    zhiShi: v,
    yearGanZhi: $.year,
    ...a !== "year" ? { monthGanZhi: $.month } : {},
    ...a === "day" || a === "hour" ? { dayStem: q, dayGanZhi: $.day } : {},
    ...a === "hour" ? { hourGanZhi: $.hour } : {}
  }, en = jo(cn), Sn = wr(en), ln = No(F), Pn = (u == null ? void 0 : u.seasonality) === !1 ? void 0 : Xo($, new Date(p), t, r), Tn = Ea({
    jiuGongGe: F,
    zhiFu: M,
    zhiShi: v,
    patternTags: H
  }), E = Qo(
    F,
    sn,
    en,
    L
  ), mn = H.some((A) => A.includes("伏吟")), Gn = H.some((A) => A.includes("反吟")), Cn = gn.filter((A) => A.palace === N).map((A) => A.branch), xn = Cn.length > 0, wn = Er(w == null ? void 0 : w.palace, [N, Q]), Yn = Jo({
    isFuyin: mn,
    isFanyin: Gn,
    hasHorse: wn,
    hasVoid: xn,
    isYangDun: D,
    zhiFuLandingPalace: N,
    zhiShiLandingPalace: Q,
    classicPatterns: en,
    voidBranches: Cn
  }), qn = tr({
    classicPatterns: en,
    patternTags: H,
    voidPalaces: gn,
    horseStar: wn && w || void 0,
    activeGanZhi: S,
    zhiFu: M,
    zhiShi: v,
    yearBranch: un,
    ...a === "day" || a === "hour" ? { dayGanZhi: $.day, dayStem: q, dayBranch: V } : {},
    ...a !== "year" ? { monthBranch: _ } : {},
    solarTerm: P.jieQi || h,
    actualSolarTerm: P.actualJieQi || h,
    ...a === "hour" ? { hourGanZhi: $.hour, hourStem: hn, hourBranch: nn } : {},
    jiuGongGe: F
  }), Fn = a === "year" || a === "month", kn = {
    timezoneOffsetMinutes: g,
    ...t ? { termReferenceTimestamp: m.timestamp } : {},
    method: e,
    ...e === "feipan" && l === "all-fly" ? { feipanMode: l } : {},
    scope: a,
    ...Fn ? {} : { juMethod: P.juMethod },
    ...i === "yang-gen8-yin-kun2" ? { centerPalace: i } : {},
    timeInfo: {
      solarTerm: P.actualJieQi || h,
      epoch: P.yuan,
      ...Fn ? {} : {
        juTerm: P.jieQi || h,
        juMethod: P.juMethod,
        ...P.fuTou ? { fuTou: P.fuTou } : {},
        ...P.fuTouDate ? { fuTouDate: P.fuTouDate } : {},
        ...P.chaoShenOrJieQi ? { chaoShenOrJieQi: P.chaoShenOrJieQi } : {},
        ...P.isZhiRun !== void 0 ? { isZhiRun: String(P.isZhiRun) } : {}
      },
      ...P.juMethodNote ? { juMethodNote: P.juMethodNote } : {}
    },
    ganzhi: $,
    isYangDun: P.isYangDun,
    juShu: P.juShu,
    zhiFu: M,
    zhiShi: v,
    patternTags: H,
    patternDetails: bn,
    palaceInsights: Tn,
    voidBranches: sn,
    voidPalaces: gn,
    horseStar: w ? { ...w, sourceBranch: Z } : void 0,
    specialConditions: L,
    seasonality: Pn,
    jiuGongGe: F,
    classicPatterns: Sn,
    stemRelations: ln,
    patternCombos: qn,
    directions: E,
    yingQi: Yn,
    timestamp: p
  };
  return (u == null ? void 0 : u.evidence) !== !1 && (kn.evidenceAnalysis = jr(kn)), kn;
}
function Fr(n, e) {
  switch (e) {
    case "year":
      return n.year;
    case "month":
      return n.month;
    case "day":
      return n.day;
    default:
      return n.hour;
  }
}
function Nr(n) {
  switch (n) {
    case "year":
      return "年干";
    case "month":
      return "月干";
    case "day":
      return "日干";
    default:
      return "时干";
  }
}
function Ir(n, e, a, o = "chaibu", t, r = 480, s) {
  var u, i, l;
  switch (n) {
    case "year":
      return {
        ...wo(e.year, a.solar.year),
        jieQi: a.jieQi,
        juMethod: o,
        isZhiRun: !1,
        juMethodNote: "《奇门遁甲统宗》年家三元阴遁定局"
      };
    case "month":
      return {
        ...Co(e.month, e.year),
        jieQi: a.jieQi,
        juMethod: o,
        isZhiRun: !1,
        juMethodNote: "《奇门遁甲统宗》月家五年三元阴遁定局"
      };
    default:
      return Mo({ ...a.solar, hour: (u = a.solar.hour) != null ? u : 12, minute: (i = a.solar.minute) != null ? i : 0, second: (l = a.solar.second) != null ? l : 0 }, o, t, r, s);
  }
}
function zr(n, e, a, o, t = "kun2") {
  const r = {
    isLiuJiaHour: !1,
    isLiuGuiHour: !1,
    isShiGanRuMu: !1,
    isWuBuYuShi: !1,
    description: ""
  };
  switch (n) {
    case "hour": {
      const s = ee(e, o, t);
      return {
        zhiFu: s.zhiFu,
        zhiShi: s.zhiShi,
        zhiFuPalace: s.xunShouPalace,
        specialConditions: Aa(e, a.day)
      };
    }
    case "day": {
      const s = ee(e, o, t);
      return {
        zhiFu: s.zhiFu,
        zhiShi: s.zhiShi,
        zhiFuPalace: s.xunShouPalace,
        specialConditions: { ...r }
      };
    }
    default: {
      const s = ee(e, o, t);
      return {
        zhiFu: s.zhiFu,
        zhiShi: s.zhiShi,
        zhiFuPalace: s.xunShouPalace,
        specialConditions: r
      };
    }
  }
}
function Ar(n, e, a) {
  const o = n.charAt(0), t = yn(n), r = Vn[t];
  if (!r) return;
  const s = e.find(
    (i) => i.gong === r.palace && j(i, t)
  );
  if (!s) return;
  a.isRiGanRuMu = !0;
  const u = o === t ? `日干${o}` : `日干${o}（${n}遁${t}）`;
  a.description += `${u}落${s.name}入墓（墓支${r.branch}），大势迟滞，宜静不宜动；`;
}
function Or(n, e) {
  if (!(n != null && n.isLiuGuiHour)) return;
  const a = e.find((o) => j(o, "癸"));
  if (a)
    switch (a.gong) {
      case 1:
      case 2:
      case 3:
        n.description += `天盘癸落${a.name}，天网临一至三宫为低，可取天上六癸方隐避，不宜主动举事；`;
        return;
      case 4:
        n.description += `天盘癸落${a.name}，天网临巽四宫为入墓，不宜出避，宜静守；`;
        return;
      case 5:
        n.description += `天盘癸落${a.name}，中五宫沿简分归低网，仍宜静守，不宜主动举事；`;
        return;
      case 6:
        n.description += `天盘癸落${a.name}，天网临乾六宫为触冠，不宜出避，主动举事多阻；`;
        return;
      default:
        n.description += `天盘癸落${a.name}，天网临七至九宫为高，古称天网四张，主动举事多阻；`;
    }
}
const Qr = { gongwei: { label: "宫位用神法", category: "断法", task: "先确定事项用神及其落宫，结合宫内门、星、神、天地盘干和宫位生克形成判断。", basis: "《烟波钓叟歌》《御定奇门宝鉴》的九宫、三奇六仪、九星八门八神资料。" }, geju: { label: "格局取象法", category: "断法", task: "以值符值使、三奇格局、九遁、伏吟反吟、门迫击刑、入墓空亡等实际命中格局形成判断。", basis: "《烟波钓叟歌》《御定奇门宝鉴》《奇门遁甲秘籍大全》的格局资料。" }, zhuke: { label: "主客方略法", category: "断法", task: "结合本次主动干、值符值使和事项用神区分主客、动静、先后与方位时机，形成策略判断。", basis: "奇门主客、动静、方位与时机的通行资料。" } }, Rr = [{ id: "qimen-yin-yang-dun-and-palaces", book: "遁甲演义", chapter: "卷一·烟波钓叟赋", summary: "依节气与阴阳遁定局，在九宫布列三奇六仪，并结合九星、八门等盘层取象。", application: "适用于起局时间、阴阳遁与九宫盘层已明确的奇门盘；按该盘式的星、门、神、仪关系解读。", sourceUrl: "https://www.shidianguji.com/book/SK1616/chapter/1l9lop9pxu33o", textType: "summary" }, { id: "qimen-door-palace-control", book: "遁甲演义", chapter: "卷二·门迫宫迫", summary: "门克所临宫为门迫，宫克门另论；判断合看门的吉凶属性与门宫五行关系。", application: "适用于已给出八门落宫和门宫五行的奇门盘；围绕所问宫位核对门宫生克，并合看星、神与旺衰。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E9%81%81%E7%94%B2%E6%BC%94%E7%BE%A9", textType: "summary" }], Kr = {
  schools: Qr,
  classics: Rr
};
export {
  jr as a,
  Ur as b,
  qr as c,
  yn as d,
  _r as g,
  Kr as r
};
