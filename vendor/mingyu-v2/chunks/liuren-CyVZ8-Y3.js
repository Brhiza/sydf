import { E as Mn, g as fe, s as P, r as K, H as an, o as cn, m as Ge, d as Q, e as qe, f as jn, h as On, i as Un, q as un, p as Ee, t as ln } from "./calendar-B2sdi6Qs.js";
import { s as dn } from "./json-value-BssMKh1L.js";
import { r as Kn, f as Pn } from "./prompt-selection-BmH-jNex.js";
import { f as Gn, o as Hn } from "./school-algorithms-DDyF6Sar.js";
import { d as Dn, f as Yn, o as zn, b as Vn, p as qn } from "./situation-digest-B3lJx-Uw.js";
import "./ziwei-DHrjizXe.js";
import { p as Wn, a as Qn, b as Xn } from "./divination-range-D0FMS2YL.js";
const Zn = {
  重审: {
    rule: "重审",
    category: "贼克法（下贼上）",
    summary: "四课只有一处下贼上，以下贼上之上神为初传发用。",
    verse: "取课先从下贼呼，如无下贼上克初。初传之上名中次，中上加临是末居。",
    modernAdvice: "下克上为顺理成章、由内而外的革新与爆发。自身动机纯正，虽有震荡终能顺遂。"
  },
  元首: {
    rule: "元首",
    category: "贼克法（上克下）",
    summary: "四课无下贼上，只有一处上克下，以上克下之上神为初传发用。",
    verse: "取课先从下贼呼，如无下贼上克初。初传之上名中次，中上加临是末居。",
    modernAdvice: "上级、制度或主管力量发号施令，利于管理、晋升、正道求谋，宜尊崇规则。"
  },
  "知一/比用": {
    rule: "知一/比用",
    category: "知一法（比用）",
    summary: "四课见多处相克，取与日干阴阳同类的上神发用。",
    verse: "常将天日比神用，阳日用阳阴用阴。若或俱比俱不比，立法别有涉害陈。",
    modernAdvice: "多项选择或竞争中，选择与自身性格、定位最契合的路径，志同道合者助益最大。"
  },
  涉害: {
    rule: "涉害",
    category: "涉害法",
    summary: "多处贼克且比用仍多，比较上神归本家途中涉克深浅取发用。",
    verse: "涉害行来本家止，路逢多克为用取。孟深仲浅季当休，复等柔辰刚日宜。",
    modernAdvice: "事态复杂，需经历多重考验与磨砺。唯有坚持不懈、踏实攻坚，方能最终破局。"
  },
  遥克: {
    rule: "遥克",
    category: "遥克法（蒿矢/弹射）",
    summary: "四课无上下克，取上神与日干遥克者发用；神克干为蒿矢，干克神为弹射。",
    verse: "先取神遥克其日，如无方取日来遥。择与日干比者用，阳日用阳阴用阴。",
    modernAdvice: "外部远距离因素影响大局，应提高警惕，注意防范外部突发信息或远程收益。"
  },
  昴星: {
    rule: "昴星",
    category: "昴星法（虎视/掩目）",
    summary: "四课全备且无上下克、无遥克；阳日初传取地盘酉上神，中传支上、末传干上；阴日初传取天盘酉下神，中传干上、末传支上。",
    verse: "无遥无克昴星穷，阳仰阴俯酉位中。刚日先辰而后日，柔日先日而后辰。",
    modernAdvice: "局势混沌不明，切忌轻举妄动。宜暗中观察蓄力，待机而动。"
  },
  别责: {
    rule: "别责",
    category: "别责法",
    summary: "四课不全而三课备，无上下克、无遥克；阳日取合干寄宫上神，阴日取日支前三合支本身为初传，中末均取干上神。",
    verse: "四课不全三课备，无遥无克别责例。刚日干合上头神，柔日支前三合取。",
    modernAdvice: "常规手段难以破局，宜另辟蹊径，借助外部跨界资源或贵人借力化解。"
  },
  八专: {
    rule: "八专",
    category: "八专法",
    summary: "甲寅、庚申、丁未、己未、癸丑日干支同位；有上下克先取克，无克按八专取传：阳日从干上神顺数三位，阴日从第四课上神逆数三位，连本位数，中末均取干上神。",
    verse: "两课无克号八专，阳日日阳顺行三。阴日辰阴逆三位，中末总向日上眠。",
    modernAdvice: "环境狭窄或资源集中，容易因个人独断而产生盲点，宜博采众长、谨慎决策。"
  },
  伏吟: {
    rule: "伏吟",
    category: "伏吟法",
    summary: "天地盘逐位重合不移，不动之象；有克取克，无克刚日取干上、柔日取支上。",
    verse: "伏吟有克还为用，无克刚干柔取辰。若也自刑为发用，次传颠倒日辰并。",
    modernAdvice: "大局停滞固化，不宜主动开拓。宜整理内务、修养身心、巩固现有盘子。"
  },
  返吟: {
    rule: "返吟",
    category: "返吟法",
    summary: "天盘十二位与地盘逐位相冲，极动之象；有克取克，无克按井栏射起传。",
    verse: "返吟有克亦为用，无克别有井栏名。若知六日该无克，丑未同干丁己辛。",
    modernAdvice: "变动剧烈、反复无常，计划常需快速调整。宜顺应变化、灵活机动、防范突发反复。"
  }
}, Jn = [
  [/伏吟/, "伏吟"],
  [/返吟|反吟/, "返吟"],
  [/遥克/, "遥克"],
  [/八专/, "八专"],
  [/别责/, "别责"],
  [/昴星/, "昴星"],
  [/涉害/, "涉害"],
  [/知一|比用/, "知一/比用"],
  [/重审/, "重审"],
  [/元首/, "元首"]
], et = {
  斩关: {
    pattern: "斩关课",
    verse: "斩关破塞任奔驰，远行出入最为宜；冲破网罗无阻碍，马到成功莫迟疑。",
    modernAdvice: "突破瓶颈、冲开束缚之象。非常适合出行远游、开拓新市场、打破旧体制。"
  },
  闭口: {
    pattern: "闭口课",
    verse: "闭口旬空隐晦深，口舌休张莫乱吟；静默安分能避祸，多言必见祸殃临。",
    modernAdvice: "守口如瓶、韬光养晦。不宜多嘴或公开争执，暗中推进更为安全。"
  },
  玄胎: {
    pattern: "玄胎课",
    verse: "玄胎发育成新局，旧事消除万物生；暗有生机逐步显，谋为始见渐光明。",
    modernAdvice: "新生事物正在孕育，虽尚未全面爆发，但潜力巨大，值得长期投资与培育。"
  },
  铸印: {
    pattern: "铸印课",
    verse: "铸印成形执政威，求官显赫佩金绯；文书权柄皆如意，仕宦逢之大有为。",
    modernAdvice: "官运与权威极盛，利于考公、升职、签约、获得资质认证与掌握实权。"
  },
  斫轮: {
    pattern: "斫轮课",
    verse: "斫轮成器费功夫，利斧雕琢良木粗；虽历艰辛方显贵，晚成大器莫畏途。",
    modernAdvice: "历经严格锤炼与磨砺，方能打造出精品成果。适合技术攻关与艰苦创业。"
  }
}, nt = {
  贵人: {
    general: "贵人",
    wuxing: "土",
    polarity: "阳",
    auspice: "吉",
    verse: "贵人尊贵至高明，百恶潜消福自增。求官拜见多逢合，万事呈祥得利名。",
    modernAdvice: "六壬第一吉将！逢之必得权威尊长、官方贵人大力提携扶持，凡事顺遂。"
  },
  螣蛇: {
    general: "螣蛇",
    wuxing: "火",
    polarity: "阴",
    auspice: "凶",
    verse: "螣蛇怪异并惊疑，火烛虚惊梦寐迷。口舌缠绵心不定，守正防奸莫妄为。",
    modernAdvice: "主惊恐、虚假、怪梦、心理焦虑。防文书虚夸与突发变故，宜稳重冷静。"
  },
  朱雀: {
    general: "朱雀",
    wuxing: "火",
    polarity: "阳",
    auspice: "凶",
    verse: "朱雀文书口舌喧，争端词讼起多端。求官得理文昌喜，音信飞传喜报繁。",
    modernAdvice: "注文书、信息、口舌是非。利于求职竞聘、发表文章、传播名声；防争辩纠纷。"
  },
  六合: {
    general: "六合",
    wuxing: "木",
    polarity: "阴",
    auspice: "吉",
    verse: "六合和美吉庆多，婚姻求财笑呵呵。买卖交涉皆获利，中介调停化干戈。",
    modernAdvice: "主和合、团队合作、婚姻、中介。极利商业谈判、合伙签约与感情缔结。"
  },
  勾陈: {
    general: "勾陈",
    wuxing: "土",
    polarity: "阳",
    auspice: "凶",
    verse: "勾陈留连争斗频，词讼迟延祸相仍。捕贼得手防内乱，修造争执事难伸。",
    modernAdvice: "主迟滞、争讼、牵连阻碍、田土纠纷。遇事容易拖延反复，需防官司与阻碍。"
  },
  青龙: {
    general: "青龙",
    wuxing: "木",
    polarity: "阳",
    auspice: "吉",
    verse: "青龙财帛喜重重，求名求利显神通。经商嫁娶多顺畅，富贵吉祥乐亨通。",
    modernAdvice: "主财帛、喜庆、升迁、大吉之神。求财大利、官运亨通、婚嫁大吉。"
  },
  天空: {
    general: "天空",
    wuxing: "土",
    polarity: "阴",
    auspice: "中性",
    verse: "天空虚无主不全，脱空诈伪事缠绵。修真参道超尘劫，世俗求谋多落空。",
    modernAdvice: "主虚无、空想、诈伪与精神追求。世俗名利多落空，利于学术研究、玄学与禅修。"
  },
  白虎: {
    general: "白虎",
    wuxing: "金",
    polarity: "阳",
    auspice: "凶",
    verse: "白虎威严杀气深，伤残疾病并忧侵。行兵捕盗虽得力，百事逢之受苦辛。",
    modernAdvice: "主血光、伤病、死丧、道路凶险。需防健康意外与暴力冲突，利执法惩戒。"
  },
  太常: {
    general: "太常",
    wuxing: "土",
    polarity: "阴",
    auspice: "吉",
    verse: "太常酒食衣帛昌，喜庆宴饮乐满堂。求官受职佩金印，福禄双全寿运长。",
    modernAdvice: "主酒食宴会、衣服财帛、职务受封。利于社交聚会、受领荣誉与生活享受。"
  },
  玄武: {
    general: "玄武",
    wuxing: "水",
    polarity: "阴",
    auspice: "凶",
    verse: "玄武阴贼并欺瞒，小人盗窃事相牵。失物难寻防破耗，清心守己度安闲。",
    modernAdvice: "主暗昧、盗贼、隐私小人、被骗。需严防财务漏洞与私下陷阱，防患未然。"
  },
  太阴: {
    general: "太阴",
    wuxing: "金",
    polarity: "阴",
    auspice: "吉",
    verse: "太阴密谋深致祥，阴庇护佑免灾殃。暗中相助多得力，行藏无阻保安康。",
    modernAdvice: "主阴庇、策划、幕后隐秘助力。利于暗中运筹、寻求女性贵人帮助与稳秘推进。"
  },
  天后: {
    general: "天后",
    wuxing: "水",
    polarity: "阴",
    auspice: "吉",
    verse: "天后慈祥后土尊，婚姻妇女事皆成。恩泽普施消烦恼，和顺温良享泰宁。",
    modernAdvice: "主慈祥、女性长辈、婚姻感情。利于调和矛盾、婚恋求偶、家庭温情与善后。"
  }
};
function tt({
  transmissionRule: e,
  generals: n,
  lessonPatterns: t
} = {}) {
  var i;
  const s = [];
  if (e) {
    const r = (i = Jn.find(([a]) => a.test(e))) == null ? void 0 : i[1];
    if (r) {
      const a = Zn[r];
      s.push({
        book: "大六壬大全",
        chapter: "九宗门",
        title: `${a.rule}（${a.category}）`,
        quote: a.verse,
        explanation: `${a.summary} ${a.modernAdvice}`,
        condition: a.rule
      });
    }
  }
  if (t != null && t.length) {
    for (const r of t)
      if (r)
        for (const [a, u] of Object.entries(et))
          r.includes(a) && s.push({
            book: "六壬指南",
            chapter: "课体心印",
            title: u.pattern,
            quote: u.verse,
            explanation: u.modernAdvice,
            condition: a
          });
  }
  if (n != null && n.length) {
    for (const r of n)
      if (r)
        for (const [a, u] of Object.entries(nt))
          r.includes(a) && s.push({
            book: "大六壬大全",
            chapter: "天将篇",
            title: u.general,
            quote: u.verse,
            explanation: u.modernAdvice,
            condition: `五行${u.wuxing} · ${u.polarity} · ${u.auspice}`
          });
  }
  return Dn(s);
}
const st = { 子: "水", 丑: "土", 寅: "木", 卯: "木", 辰: "土", 巳: "火", 午: "火", 未: "土", 申: "金", 酉: "金", 戌: "土", 亥: "水" }, it = { 子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅", 卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳" }, rt = { 子: "卯", 卯: "子", 寅: "巳", 巳: "申", 申: "寅", 丑: "戌", 戌: "未", 未: "丑", 辰: "辰", 午: "午", 酉: "酉", 亥: "亥" }, ot = { 甲: { partner: "己", wuxing: "土" }, 乙: { partner: "庚", wuxing: "金" }, 丙: { partner: "辛", wuxing: "水" }, 丁: { partner: "壬", wuxing: "木" }, 戊: { partner: "癸", wuxing: "火" }, 己: { partner: "甲", wuxing: "土" }, 庚: { partner: "乙", wuxing: "金" }, 辛: { partner: "丙", wuxing: "水" }, 壬: { partner: "丁", wuxing: "木" }, 癸: { partner: "戊", wuxing: "火" } }, at = ["木", "木", "火", "火", "土", "土", "金", "金", "水", "水"], pn = {
  BRANCH_WUXING: st,
  LIUCHONG_MAP: it,
  SANXING_MAP: rt,
  TIAN_GAN_HE: ot,
  STEM_WUXING: at
}, de = pn, hn = { BASIC_MAPPINGS: { STEM_WUXING: pn.STEM_WUXING } }, ct = "子丑寅卯辰巳午未申酉戌亥", ut = "甲乙丙丁戊己庚辛壬癸";
function Me(e) {
  if ("申子辰".includes(e)) return "寅";
  if ("亥卯未".includes(e)) return "巳";
  if ("寅午戌".includes(e)) return "申";
  if ("巳酉丑".includes(e)) return "亥";
  throw new Error(`地支无效：${e}`);
}
function lt(e) {
  const n = Array.from({ length: 60 }, (t, s) => ut[s % 10] + ct[s % 12]).indexOf(e);
  if (n < 0) throw new Error(`干支无效：${e}`);
  return ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"][Math.floor(n / 10)];
}
const j = Mn, He = an, mn = /* @__PURE__ */ new Set(["卯", "辰", "巳", "午", "未", "申"]), Ie = /* @__PURE__ */ new Set(["木", "火", "土", "金", "水"]), Le = [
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
], dt = {
  贵人: {
    wuxing: "土",
    yinYang: "阴",
    category: "贵人/官长",
    description: "神将之主，传统类神为贵人、官长"
  },
  螣蛇: {
    wuxing: "火",
    yinYang: "阴",
    category: "惊恐/怪异",
    description: "传统类象为惊恐、怪异"
  },
  朱雀: {
    wuxing: "火",
    yinYang: "阳",
    category: "文书/口舌",
    description: "传统类象为文书、信息、口舌"
  },
  六合: {
    wuxing: "木",
    yinYang: "阴",
    category: "和合/婚姻",
    description: "传统类象为婚姻、喜庆、交易、媒妁"
  },
  勾陈: {
    wuxing: "土",
    yinYang: "阳",
    category: "斗讼/勾留",
    description: "传统类象为斗讼、勾连、迟滞"
  },
  青龙: {
    wuxing: "木",
    yinYang: "阳",
    category: "财帛/喜庆",
    description: "传统类象为财帛、文字、官府、升迁、喜庆"
  },
  天空: {
    wuxing: "土",
    yinYang: "阳",
    category: "虚空/欺诈",
    description: "传统类象为虚空、欺诈"
  },
  白虎: {
    wuxing: "金",
    yinYang: "阳",
    category: "疾病/道路",
    description: "传统类象为疾病、孝服、道路、刑伤"
  },
  太常: {
    wuxing: "土",
    yinYang: "阴",
    category: "宴乐/印绶",
    description: "传统类象为文章、印绶、衣服、酒食、宴乐"
  },
  玄武: {
    wuxing: "水",
    yinYang: "阴",
    category: "盗贼/遗亡",
    description: "传统类象为盗贼、遗亡、隐秘"
  },
  太阴: {
    wuxing: "金",
    yinYang: "阴",
    category: "阴私/暗助",
    description: "传统类象为阴私、暗中相助"
  },
  天后: {
    wuxing: "水",
    yinYang: "阳",
    category: "妇人/恩泽",
    description: "传统类象为宫廷、妇人、婚姻、恩泽"
  }
}, gn = {
  甲: { day: "丑", night: "未" },
  戊: { day: "丑", night: "未" },
  庚: { day: "丑", night: "未" },
  乙: { day: "子", night: "申" },
  己: { day: "子", night: "申" },
  丙: { day: "亥", night: "酉" },
  丁: { day: "亥", night: "酉" },
  壬: { day: "巳", night: "卯" },
  癸: { day: "巳", night: "卯" },
  辛: { day: "午", night: "寅" }
}, pt = {
  ...gn,
  甲: { day: "未", night: "丑" }
}, ht = /* @__PURE__ */ new Set(["巳", "午", "未", "申", "酉", "戌"]), yn = {
  甲: "寅",
  乙: "辰",
  丙: "巳",
  丁: "未",
  戊: "巳",
  己: "未",
  庚: "申",
  辛: "戌",
  壬: "亥",
  癸: "丑"
};
function Te(e, n) {
  if (!j.includes(e))
    throw new Error(`${n}必须是有效地支。`);
}
function $n(e, n) {
  if (!He.includes(e))
    throw new Error(`${n}必须是有效天干。`);
}
function fn(e) {
  if (e !== "昼占" && e !== "夜占")
    throw new Error("昼夜占必须是“昼占”或“夜占”。");
}
function Be(e, n) {
  const t = X(e), s = X(n);
  return t === s ? "比和" : P(t, s) ? `${t}生${s}` : P(s, t) ? `${s}生${t}` : K(t, s) ? `${t}克${s}` : K(s, t) ? `${s}克${t}` : `${t}与${s}杂见`;
}
function X(e) {
  const n = He.indexOf(e);
  if (n >= 0) {
    const s = hn.BASIC_MAPPINGS.STEM_WUXING[n];
    if (!Ie.has(s))
      throw new Error(`天干 ${e} 的五行数据缺失。`);
    return s;
  }
  const t = de.BRANCH_WUXING[e];
  if (!Ie.has(t))
    throw new Error(`无法识别干支 "${e}" 的五行属性。`);
  return t;
}
function le(e, n) {
  const t = X(e), s = X(n);
  return K(t, s);
}
function We(e, n) {
  if (!Ie.has(e) || !Ie.has(n))
    throw new Error(
      `大六壬五行比较参数无效：${e || "空"} -> ${n || "空"}。`
    );
  return K(e, n);
}
function Tn(e, n, t = "jia-wu-geng-chou-wei") {
  if ($n(e, "日干"), fn(n), t !== "jia-wu-geng-chou-wei" && t !== "jia-yang-wu-geng-niu")
    throw new Error(`未知的贵人起例口诀：${String(t)}`);
  const i = (t === "jia-yang-wu-geng-niu" ? pt : gn)[e];
  return n === "昼占" ? i.day : i.night;
}
function q(e, n) {
  Te(n, "地盘地支");
  const t = e.find((s) => s.under === n);
  if (!t)
    throw new Error(`天盘中找不到地盘地支 "${n}"。`);
  return t.branch;
}
function ee(e, n) {
  Te(n, "天盘地支");
  const t = e.find((s) => s.branch === n);
  if (!t)
    throw new Error(`天盘中找不到上神地支 "${n}"。`);
  return t.under;
}
function mt(e) {
  Te(e.monthLeader, "月将"), Te(e.divinationBranch, "占时地支"), Te(e.noblemanBranch, "贵人地支"), fn(e.dayNight);
  const n = fe(e.monthLeader), s = (fe(e.divinationBranch) - n + j.length) % j.length, i = j.map((c, d) => ({
    branch: j[(d - s + j.length) % j.length],
    under: c,
    god: ""
  })), r = /* @__PURE__ */ new Map(), a = ee(i, e.noblemanBranch), u = ht.has(a), o = fe(e.noblemanBranch);
  for (let c = 0; c < j.length; c += 1) {
    const d = (o + c + j.length) % j.length, A = u ? (j.length - c) % j.length : c;
    r.set(j[d], Le[A]);
  }
  return i.map((c) => {
    const d = r.get(c.branch);
    if (!d || !Le.includes(d))
      throw new Error(`上神 ${c.branch} 的十二天将映射缺失。`);
    return { ...c, god: d };
  });
}
function je(e, n) {
  Te(n, "天盘地支");
  const t = e.find((s) => s.branch === n);
  if (!t)
    throw new Error(`天盘中找不到上神地支 "${n}"。`);
  return t;
}
function Sn(e) {
  $n(e, "日干");
  const n = yn[e];
  if (!n)
    throw new Error(`日干寄宫数据缺失：${e}`);
  return n;
}
const gt = {
  directKe: "四课直接克",
  directBiYong: "直接克比用",
  directSheHai: "直接克涉害",
  remoteKe: "遥克",
  remoteBiYong: "遥克比用",
  remoteSheHai: "遥克涉害"
}, yt = {
  selected: "已取定",
  matched: "已命中，继续取舍",
  notMatched: "未命中",
  notApplicable: "无需进入",
  suppressedByPrior: "被前置宗门压制"
}, $t = {
  selected: "采用",
  eligible: "候选",
  excluded: "排除",
  suppressedByPrior: "被前置宗门压制"
};
function ft(e) {
  return gt[e.id];
}
function Tt(e) {
  return yt[e.status];
}
function St(e) {
  return $t[e.status];
}
function Oe(e) {
  return `${ft(e)}：${Tt(e)}；${e.reason}`;
}
const oe = "传统规则或类象只用于限定解释方向，不证明现实事件、身份、疾病、死亡、犯罪、婚姻、法律责任或财务结果", bt = "起盘参数只记录占时四柱、月将加时、昼夜贵人、日干寄宫与旬空的计算输入和结果，不单独证明现实事件、吉凶或应期", wt = "天地盘逐位字段只证明月将加时与十二天将排布后的对应关系，不单独证明现实吉凶、人物身份、事件或方位结果", At = "天地盘覆盖状态只说明当前结果能否完整核验十二位对应；缺少逐位资料时不得反推或补造天盘支、地盘支与天将", ce = "课传关系事实只说明上下神、月令、旬空、日支或相邻传之间的盘内关系；支持或限制不得直接解释为现实吉凶、成功率或必然结果", Ft = "四课事实只记录上下神、乘将、关系、课注及其是否参与初传来源；不单独证明现实事件、人物、吉凶或结果", vt = "三传事实只记录初中末传的地支、天将、月令、旬空、日支关系与相邻推进；阶段顺序不证明现实事件必然按同样方式发生", Ct = "相邻传推进事实只描述三传先后与地支关系，不证明现实事件必然推进、停滞、成功或失败", Et = "取传规则事实只说明当前四课如何形成初传及三传模式；缺少规则名时不得按结果反推九宗门名称，也不单独证明现实吉凶或应期", Qe = "反证事实只表示盘内存在空亡、休囚、冲克或其他限制条件；不得把单项反证直接写成现实失败、灾祸或必然结果", It = "反证汇总只说明当前结构化核验是否发现盘内限制，不代表现实风险为零，也不表示证据数量可换算为吉凶总分", Xe = "应期事实只提供先后、快慢、空亡填实、冲合与旺衰等触发条件；未给期限时不得换算唯一日期，也不证明事件必然发生", Lt = "类神焦点事实只记录当前结果已选出的关注对象、角色、依据与限制；未选定具体问题类神时不得把日支、天将或神煞固定当作用神", Bt = "焦点覆盖状态只说明当前结果是否保存关注对象；缺少焦点时不得自行把日支、天将或神煞固定当作用神，仍须按具体问题选择类神", ae = "计算步骤只证明占时参数、天地盘、四课、取传、三传、反证、类神与应期条件如何形成当前证据；不证明现实吉凶、事件概率、人物身份或固定应期", kt = "大六壬证据汇总只统计起盘、天地盘、四课取传、三传推进、反证、类神、应期与传统资料的覆盖情况；不得按数量生成吉凶总分、成功率、人物身份、事件保证或唯一日期", xt = "限制事实用于约束大六壬占时、天地盘、四课取传、三传、类神、课体、天将、神煞与应期资料能够支持的解释范围，不得被反向当作现实吉凶、人物身份、疾病灾祸、事件概率或固定应期的证据";
function Rt(e, n) {
  const t = Ge(e), s = Q(n), i = s === t ? "乘神日干比和" : P(s, t) ? "乘神生日" : K(s, t) ? "乘神克日" : P(t, s) ? "日生乘神" : "日克乘神";
  return { branch: n, element: s, dayStem: e, dayElement: t, relation: i };
}
function Nt(e, n) {
  var d, A, p, y, $;
  const t = ((d = e.classicalRules) != null ? d : []).map((l, T) => ({
    key: `classical:${T}:${l.rule}`,
    kind: "经典取传规则",
    name: l.rule,
    originalText: l.summary,
    promptText: l.summary,
    sources: [l.source],
    limitation: oe
  })), s = new Set(((A = e.guaTiFacts) != null ? A : []).map((l) => l.name)), i = ((p = e.guaTiFacts) != null ? p : []).map((l) => ({
    key: l.stableKey,
    kind: "课体",
    name: l.name,
    originalText: l.sourceQuote,
    promptText: `盘面命中“${l.name}”：${l.matchedConditions.join("；")}。`,
    sources: [`${l.sourceTitle}：“${l.sourceQuote}”`, l.sourceUrl],
    branches: [...l.branches],
    limitation: oe
  })), r = n.filter((l) => !s.has(l)).map((l, T) => ({
    key: `pattern:${T}:${l}`,
    kind: "课体",
    name: l,
    originalText: l,
    promptText: `盘面命中“${l}”结构标签。`,
    sources: ["发用、三传结构、空亡与课体规则逐项命中"],
    limitation: oe
  })), a = Array.from(
    e.threeTransmissions.reduce((l, T) => {
      var w, F, h;
      const E = (w = e.tianJiangProps) == null ? void 0 : w[T.god];
      if (!E) return l;
      const m = l.get(T.god), b = E.description || `${E.category}类`;
      return l.set(T.god, {
        key: `tianjiang:${T.god}`,
        kind: "天将属性",
        name: T.god,
        originalText: b,
        promptText: `${E.wuxing}${E.yinYang}，传统分类为${E.category}；${b}`,
        sources: ["《六壬大全》卷二《天将总论》《十二将释》"],
        stages: [...(F = m == null ? void 0 : m.stages) != null ? F : [], T.stage],
        branches: [...(h = m == null ? void 0 : m.branches) != null ? h : [], T.branch],
        limitation: oe
      }), l;
    }, /* @__PURE__ */ new Map()).values()
  ), u = e.ganzhi.day.charAt(0), o = e.threeTransmissions.map((l) => {
    var m;
    const T = (m = e.xunKong) == null ? void 0 : m.includes(l.branch), E = Rt(u, l.branch);
    return {
      key: `riding:${l.stage}:${l.god}:${l.branch}`,
      kind: "天将乘神",
      name: `${l.god}乘${l.branch}`,
      originalText: "而用者专取天盘乘神决之",
      promptText: `${l.stage}${l.god}乘天盘${l.branch}${E.element}，与日干${u}${E.dayElement}为${E.relation}${l.seasonState ? `，月令${l.seasonState}` : ""}${typeof T == "boolean" ? `，${T ? "旬空" : "不逢旬空"}` : ""}`,
      sources: [
        "《六壬大全》卷二·天将总论",
        "https://www.shidianguji.com/zh/book/SK1599/chapter/1k1lqkhebd2cy"
      ],
      stages: [l.stage],
      branches: [l.branch],
      riding: E,
      limitation: oe
    };
  }), c = (y = e.shenShaFacts) != null && y.length ? e.shenShaFacts.map((l, T) => {
    const E = `${l.name}在${l.target}`;
    return {
      key: `shensha:${T}:${l.name}:${l.target}`,
      kind: "神煞",
      name: l.name,
      originalText: E,
      promptText: `${l.basis}${l.input}，按“${l.rule}”定位${l.name}在${l.target}`,
      sources: [...l.sources],
      branches: l.targetType === "地支" ? [l.target] : void 0,
      limitation: oe
    };
  }) : ($ = e.shenShaSummary) != null && $.length ? e.shenShaSummary.map((l, T) => {
    var w, F;
    const E = /^(.+)在(.+)$/.exec(l), m = (w = E == null ? void 0 : E[1]) != null ? w : `神煞${T + 1}`, b = (F = E == null ? void 0 : E[2]) != null ? F : "盘面";
    return {
      key: `shensha:legacy:${T}:${m}`,
      kind: "神煞",
      name: m,
      originalText: `${m}在${b}`,
      promptText: `${m}在${b}；未保存起法输入，不能据此复算`,
      sources: ["旧结果未保存逐项起法与来源"],
      branches: void 0,
      limitation: oe
    };
  }) : [];
  return [
    ...t,
    ...i,
    ...r,
    ...a,
    ...o,
    ...c
  ];
}
function _t(e, n) {
  return [
    n.includes(e.upper) ? `上神${e.upper}空亡` : "",
    n.includes(e.lower) ? `下位${e.lower}空亡` : "",
    e.relation.includes("克") ? `${e.relation}形成牵制` : ""
  ].filter(Boolean);
}
function Mt(e) {
  var n;
  return [
    e.seasonState === "旺" || e.seasonState === "相" ? `月令${e.seasonState}` : "",
    e.dayRelation === "比和" || (n = e.dayRelation) != null && n.includes("生") ? `与日支${e.dayRelation}` : "",
    e.relation === "比和" || e.relation.includes("生") ? e.relation : ""
  ].filter(Boolean);
}
function jt(e) {
  var n, t;
  return [
    e.isVoid ? `${e.stage}${e.branch}空亡` : "",
    e.seasonState === "休" || e.seasonState === "囚" || e.seasonState === "死" ? `月令${e.seasonState}` : "",
    (n = e.dayRelation) != null && n.includes("克") || (t = e.dayRelation) != null && t.includes("冲") ? `与日支${e.dayRelation}` : "",
    e.relation.includes("克") || e.relation.includes("冲") ? e.relation : ""
  ].filter(Boolean);
}
function we(e) {
  return /克|冲|刑|害|破|空亡|休|囚|死/.test(e) ? "限制" : /生|比和|合|旺|相|不空/.test(e) ? "支持" : "中性";
}
function Ot(e, n, t, s) {
  const i = `liuren:lesson:${n + 1}:${e.name}`, r = [
    {
      key: `${i}:relation`,
      scope: "四课",
      ownerKey: i,
      basis: "上下神关系",
      status: we(e.relation),
      value: e.relation,
      promptText: `${e.name}${e.upper}临${e.lower}，上下神关系${e.relation}`,
      sources: ["日干寄宫、日支与天地盘逐课推导", "五行生克与地支关系"],
      limitation: ce
    },
    ...s.includes(e.upper) ? [
      {
        key: `${i}:void:upper`,
        scope: "四课",
        ownerKey: i,
        basis: "旬空",
        status: "限制",
        value: `上神${e.upper}空亡`,
        promptText: `${e.name}上神${e.upper}落日柱旬空`,
        sources: ["日柱旬空与四课上神核验"],
        limitation: ce
      }
    ] : [],
    ...s.includes(e.lower) ? [
      {
        key: `${i}:void:lower`,
        scope: "四课",
        ownerKey: i,
        basis: "旬空",
        status: "限制",
        value: `下位${e.lower}空亡`,
        promptText: `${e.name}下位${e.lower}落日柱旬空`,
        sources: ["日柱旬空与四课下位核验"],
        limitation: ce
      }
    ] : []
  ], a = _t(e, s);
  return {
    ...e,
    key: i,
    index: n + 1,
    isInitialSource: t,
    constraints: a,
    relationFacts: r,
    promptText: `${e.name}${e.upper}临${e.lower}，乘${e.god}，关系${e.relation}${s.includes(e.upper) ? "（上神空亡）" : ""}${s.includes(e.lower) ? "（下位空亡）" : ""}`,
    sources: ["日干寄宫、日支与天地盘逐课推导", "日柱旬空与上下神关系核验"],
    limitation: Ft
  };
}
function Ut(e) {
  var s, i;
  const n = e.ordinaryTransmissionAdjudication;
  if ((n == null ? void 0 : n.status) === "selected" && n.selectedCandidateKey) {
    const r = n.candidates.find(
      (a) => a.key === n.selectedCandidateKey
    );
    return new Set((s = r == null ? void 0 : r.sourceLessons.map((a) => a.position)) != null ? s : []);
  }
  const t = (i = e.transmissionRule) != null ? i : "";
  if (t === "伏吟法")
    return /* @__PURE__ */ new Set([["甲", "丙", "戊", "庚", "壬"].includes(e.ganzhi.day.charAt(0)) ? 1 : 3]);
  if (t.startsWith("伏吟") || t.startsWith("返吟")) {
    const r = t.includes("重审"), a = t.includes("元首");
    if (r || a)
      return new Set(
        e.fourLessons.flatMap((u, o) => {
          const c = r ? K(X(u.lower), X(u.upper)) : K(X(u.upper), X(u.lower));
          return u.upper === e.threeTransmissions[0].branch && c ? [o + 1] : [];
        })
      );
  }
  return /* @__PURE__ */ new Set();
}
function Kt(e, n, t) {
  var o, c, d, A, p, y;
  const s = ["起点", "过程", "落点"], i = { ...e, isVoid: t.includes(e.branch) }, r = `liuren:transmission:${e.stage}:${e.branch}`, a = `${i.stage}${i.branch}乘${i.god}（${i.wuxing || "五行未列"}、月令${i.seasonState || "未定"}${i.isVoid ? "、空亡" : ""}）`, u = [
    {
      key: `${r}:adjacent-relation`,
      scope: "三传",
      ownerKey: r,
      basis: "相邻传关系",
      status: we(e.relation),
      value: e.relation,
      promptText: `${e.stage}${e.branch}与前位关系${e.relation}`,
      sources: ["三传先后次序与相邻地支关系"],
      limitation: ce
    },
    {
      key: `${r}:season-state`,
      scope: "三传",
      ownerKey: r,
      basis: "月令旺衰",
      status: we((o = e.seasonState) != null ? o : "未定"),
      value: (c = e.seasonState) != null ? c : "未定",
      promptText: `${e.stage}${e.branch}月令状态${(d = e.seasonState) != null ? d : "未定"}`,
      sources: ["月支五行与三传地支五行旺相休囚死关系"],
      limitation: ce
    },
    {
      key: `${r}:day-relation`,
      scope: "三传",
      ownerKey: r,
      basis: "日支关系",
      status: we((A = e.dayRelation) != null ? A : "未列"),
      value: (p = e.dayRelation) != null ? p : "未列",
      promptText: `${e.stage}${e.branch}与日支关系${(y = e.dayRelation) != null ? y : "未列"}`,
      sources: ["三传地支与日支生克冲合关系"],
      limitation: ce
    },
    {
      key: `${r}:void`,
      scope: "三传",
      ownerKey: r,
      basis: "旬空",
      status: i.isVoid ? "限制" : "支持",
      value: i.isVoid ? "空亡" : "不空",
      promptText: `${e.stage}${e.branch}${i.isVoid ? "落日柱旬空" : "不在日柱旬空内"}`,
      sources: ["日柱旬空与三传地支逐项核验"],
      limitation: ce
    }
  ];
  return {
    ...i,
    key: r,
    index: n + 1,
    label: s[n],
    support: Mt(i),
    constraints: jt(i),
    relationFacts: u,
    promptText: `${a}；与前位关系${e.relation}；与日支关系${e.dayRelation || "未列"}`,
    sources: ["三传、天将、月令旺衰、旬空与日支关系核验"],
    limitation: vt
  };
}
function Pt(e) {
  return e.slice(1).map((n, t) => {
    const s = e[t];
    return {
      key: `liuren:transition:${s.stage}:${n.stage}`,
      fromTransmissionKey: s.key,
      toTransmissionKey: n.key,
      fromStage: s.stage,
      toStage: n.stage,
      fromBranch: s.branch,
      toBranch: n.branch,
      relation: n.relation,
      status: we(n.relation),
      promptText: `${s.stage}${s.branch} → ${n.stage}${n.branch}：${n.relation}`,
      sources: ["三传先后次序与相邻地支关系"],
      limitation: Ct
    };
  });
}
function Gt(e, n) {
  var o;
  const t = n[0], s = n.map(
    (c) => {
      var d;
      return `${c.stage}${c.branch}（月令${(d = c.seasonState) != null ? d : "未定"}${c.isVoid ? "、空" : ""}）`;
    }
  ).join("→"), i = Array.from(new Set((o = e.timingEvidence) != null ? o : [])).filter((c) => c.startsWith("一级发用：") ? c.includes(`初传${t.branch}${t.isVoid ? "空亡" : "不空"}`) : c.startsWith("二级三传：") ? c === `二级三传：${s}` : c.includes(`初传${t.branch}`) ? t.isVoid ? !c.includes("不空") : !c.includes("空亡") : !0), r = [
    {
      type: "初传状态",
      matcher: (c) => c.startsWith("一级发用："),
      computed: t.isVoid ? `一级发用：初传${t.branch}空亡，以出空、填实、冲实或条件落实为应期触发` : `一级发用：先看初传${t.branch}不空，按月令旺衰、日支关系和事项类神核对发端条件`,
      sources: ["初传地支与日柱旬空核验"]
    },
    {
      type: "三传顺序",
      matcher: (c) => c.startsWith("二级三传："),
      computed: `二级三传：${s}`,
      sources: ["初中末传顺序、月令旺衰与旬空状态"]
    },
    {
      type: "月日触发",
      matcher: (c) => c.startsWith("三级日月："),
      computed: `三级日月：以日支${e.ganzhi.day.slice(-1)}、月支${e.ganzhi.month.slice(-1)}对初传和类神的同支、冲合与旺衰作为触发条件`,
      sources: ["月支、日支与初传及类神的同支冲合旺衰核验"]
    },
    {
      type: "期限边界",
      matcher: (c) => c.startsWith("以问题期限、三传先后和现实触发条件核对应期") || /未给出目标期限|未给期限/.test(c),
      computed: "以问题期限、三传先后和现实触发条件核对应期",
      sources: ["当前问题是否给出目标期限、盘面先后快慢与触发条件"]
    }
  ], a = /* @__PURE__ */ new Set(), u = r.map((c, d) => {
    const A = i.find((p) => !a.has(p) && c.matcher(p));
    return A && a.add(A), {
      key: `liuren:timing:${d + 1}:${c.type}`,
      order: d + 1,
      type: c.type,
      sourceStatus: A ? "原结果提供" : "由盘面补齐",
      ...A ? { rawText: A } : {},
      promptText: c.type === "期限边界" || c.type === "初传状态" && !t.isVoid ? c.computed : A != null ? A : c.computed,
      sources: A ? ["当前大六壬结果已保存的应期条件", ...c.sources] : c.sources,
      limitation: Xe
    };
  });
  return i.filter((c) => !a.has(c)).forEach((c, d) => {
    u.push({
      key: `liuren:timing:supplement:${d + 1}`,
      order: u.length + 1,
      type: "补充条件",
      sourceStatus: "原结果提供",
      rawText: c,
      promptText: c,
      sources: ["当前大六壬结果已保存的补充应期条件"],
      limitation: Xe
    });
  }), { timingFacts: u, normalizedInput: i };
}
function Ht(e) {
  var n;
  return ((n = e.focusEvidence) != null ? n : []).map((t, s) => ({
    key: `liuren:focus:${s + 1}:${t.target}:${t.role}`,
    target: t.target,
    role: t.role,
    level: t.level,
    evidence: [...t.evidence],
    limitations: [...t.limitations],
    sourceStatus: "原结果提供",
    promptText: `${t.target}${t.role}：依据${t.evidence.join("、") || "未列独立证据"}；限制${t.limitations.join("、") || "仍须结合实际问题选择类神"}`,
    sources: ["当前结果已保存的盘面焦点对象、类神角色与课传依据"],
    limitation: Lt
  }));
}
function Dt(e, n, t) {
  const s = e.ganzhi.day.charAt(0), r = e.ganzhi.hour.charAt(1) === e.divinationBranch ? mn.has(e.divinationBranch) ? "昼占" : "夜占" : void 0, a = r && e.dayNight === r ? r : "未列", u = a !== "未列" ? Tn(s, a) : void 0, o = u && e.noblemanBranch === u ? u : void 0, c = Sn(s), d = e.dayStemResidence === c ? c : void 0, A = t ? e.noblemanGroundBranch : void 0;
  return {
    key: `liuren:calculation:${e.timestamp}`,
    ganzhi: { ...e.ganzhi },
    monthLeader: e.monthLeader,
    divinationBranch: e.divinationBranch,
    dayNight: a,
    noblemanBranch: o,
    noblemanGroundBranch: A,
    dayStem: s,
    dayStemResidence: d,
    xunKong: [...n],
    promptText: `四柱干支为年${e.ganzhi.year}、月${e.ganzhi.month}、日${e.ganzhi.day}、时${e.ganzhi.hour}；月将${e.monthLeader}加占时${e.divinationBranch}；${a}，日干贵人${o != null ? o : "未列"}${A ? `临地盘${A}` : ""}；日干${s}寄${d != null ? d : "未列"}；日柱旬空${n.join("、") || "未列"}`,
    sources: [
      "占时四柱与月将中气切换计算",
      "月将加时天地盘规则",
      "昼夜贵人、日干寄宫与日柱旬空规则"
    ],
    limitation: bt
  };
}
function Yt(e) {
  return e.heavenlyPlate.map((n, t) => ({
    key: `liuren:plate:${n.under}:${n.branch}:${n.god}`,
    index: t + 1,
    earthBranch: n.under,
    heavenBranch: n.branch,
    god: n.god,
    isNobleman: n.branch === e.noblemanBranch,
    isNoblemanGround: n.under === e.noblemanGroundBranch,
    promptText: `第${t + 1}位地盘${n.under}上见天盘${n.branch}乘${n.god}${n.branch === e.noblemanBranch ? "，此天盘支为日干贵人" : ""}${n.under === e.noblemanGroundBranch ? "，贵人临此地盘" : ""}`,
    sources: ["月将加占时生成天地盘十二支对应", "贵人临地盘定天将顺逆并布十二天将"],
    limitation: wt
  }));
}
function zt(e) {
  return {
    key: "liuren:plate:coverage",
    status: "完整",
    expectedCount: 12,
    actualCount: e.length,
    positionKeys: e.map((n) => n.key),
    promptText: "天地盘十二位与十二天将资料完整，可逐位核验月将加时和贵人顺逆排布。",
    sources: ["当前大六壬结果的天地盘逐位记录", "十二地支与十二天将完整性检查"],
    limitation: At
  };
}
function Vt(e) {
  const n = Array.from(
    /* @__PURE__ */ new Set([
      e.calculationFact.key,
      e.plateFact.key,
      ...e.platePositionFacts.map((s) => s.key),
      e.transmissionRuleFact.key,
      e.ordinaryTransmissionAdjudicationFact.key,
      ...e.ordinaryTransmissionAdjudicationFact.candidateFacts.map((s) => s.key),
      ...e.lessons.flatMap((s) => [
        s.key,
        ...s.relationFacts.map((i) => i.key)
      ]),
      ...e.transmissions.flatMap((s) => [
        s.key,
        ...s.relationFacts.map((i) => i.key)
      ]),
      ...e.transitionFacts.map((s) => s.key),
      e.counterSummaryFact.key,
      ...e.counterEvidenceFacts.map((s) => s.key),
      ...e.timingFacts.map((s) => s.key),
      e.focusSummaryFact.key,
      ...e.focusFacts.map((s) => s.key),
      ...e.traditionalFacts.map((s) => s.key)
    ])
  ), t = e.plateFact.status === "完整" && e.lessons.length === 4 && e.transmissions.length === 3 && e.transitionFacts.length === 2 && e.transmissionRuleFact.status === "已确定" && e.ordinaryTransmissionAdjudicationFact.status !== "缺少轨迹" ? "证据链完整" : "证据链有缺口";
  return {
    key: "liuren:evidence-summary",
    status: t,
    factKeys: n,
    platePositionFactCount: e.platePositionFacts.length,
    lessonFactCount: e.lessons.length,
    transmissionFactCount: e.transmissions.length,
    transitionFactCount: e.transitionFacts.length,
    counterEvidenceCount: e.counterEvidenceFacts.length,
    timingFactCount: e.timingFacts.length,
    focusFactCount: e.focusFacts.length,
    traditionalFactCount: e.traditionalFacts.length,
    promptText: `证据链状态：${t}；天地盘${e.platePositionFacts.length}/12位、四课${e.lessons.length}项、普通宗门裁决${e.ordinaryTransmissionAdjudicationFact.status}、三传${e.transmissions.length}项、推进${e.transitionFacts.length}项、反证${e.counterEvidenceFacts.length}项、应期${e.timingFacts.length}项、类神焦点${e.focusFacts.length}项、传统资料${e.traditionalFacts.length}项`,
    sources: ["全部起盘、天地盘、四课取传、三传、反证、类神、应期与传统事实逐项汇总"],
    limitation: kt
  };
}
function qt(e) {
  var n, t, s, i, r, a, u, o;
  return [
    {
      key: "liuren:calculation:chart-input",
      stage: "起盘参数核验",
      status: "已计算",
      inputs: {
        ganzhi: [
          e.calculationFact.ganzhi.year,
          e.calculationFact.ganzhi.month,
          e.calculationFact.ganzhi.day,
          e.calculationFact.ganzhi.hour
        ],
        monthLeader: e.calculationFact.monthLeader,
        divinationBranch: e.calculationFact.divinationBranch
      },
      result: {
        dayNight: (n = e.calculationFact.dayNight) != null ? n : "未列",
        noblemanBranch: (t = e.calculationFact.noblemanBranch) != null ? t : "未列",
        noblemanGroundBranch: (s = e.calculationFact.noblemanGroundBranch) != null ? s : "未列",
        dayStemResidence: (i = e.calculationFact.dayStemResidence) != null ? i : "未列",
        xunKong: e.calculationFact.xunKong
      },
      dependsOnStepKeys: [],
      promptText: e.calculationFact.promptText,
      sources: e.calculationFact.sources,
      limitation: ae
    },
    {
      key: "liuren:calculation:plate",
      stage: "天地盘覆盖核验",
      status: e.plateFact.status === "完整" ? "已计算" : "资料不足",
      inputs: {
        monthLeader: e.calculationFact.monthLeader,
        divinationBranch: e.calculationFact.divinationBranch,
        noblemanGroundBranch: (r = e.calculationFact.noblemanGroundBranch) != null ? r : "未列"
      },
      result: {
        coverageStatus: e.plateFact.status,
        expectedCount: e.plateFact.expectedCount,
        actualCount: e.platePositionFacts.length
      },
      dependsOnStepKeys: ["liuren:calculation:chart-input"],
      promptText: e.plateFact.promptText,
      sources: Array.from(
        /* @__PURE__ */ new Set([
          ...e.plateFact.sources,
          ...e.platePositionFacts.flatMap((c) => c.sources)
        ])
      ),
      limitation: ae
    },
    {
      key: "liuren:calculation:lessons",
      stage: "四课结构核验",
      status: e.lessons.length === 4 ? "已计算" : "资料不足",
      inputs: { platePositionCount: e.platePositionFacts.length },
      result: {
        lessonCount: e.lessons.length,
        initialSourceLessons: e.lessons.filter((c) => c.isInitialSource).map((c) => c.name)
      },
      dependsOnStepKeys: ["liuren:calculation:plate"],
      promptText: `四课共${e.lessons.length}项，逐课记录上下神、乘将、关系、旬空与初传来源状态`,
      sources: Array.from(new Set(e.lessons.flatMap((c) => c.sources))),
      limitation: ae
    },
    {
      key: "liuren:calculation:transmission-rule",
      stage: "取传规则核验",
      status: e.transmissionRuleFact.status === "已确定" && e.ordinaryTransmissionAdjudicationFact.status !== "缺少轨迹" ? "已计算" : "资料不足",
      inputs: {
        lessonCount: e.lessons.length,
        initialSourceLessonKeys: e.transmissionRuleFact.initialSourceLessonKeys,
        ordinaryCandidateKeys: e.ordinaryTransmissionAdjudicationFact.candidateFacts.map(
          (c) => c.key
        )
      },
      result: {
        ruleStatus: e.transmissionRuleFact.status,
        rule: (a = e.transmissionRuleFact.rule) != null ? a : "未记录",
        pattern: (u = e.transmissionRuleFact.pattern) != null ? u : "未记录",
        initialBranch: e.transmissionRuleFact.initialBranch,
        initialGod: e.transmissionRuleFact.initialGod,
        ordinaryAdjudicationStatus: e.ordinaryTransmissionAdjudicationFact.status,
        selectedCandidateKey: (o = e.ordinaryTransmissionAdjudicationFact.selectedCandidateKey) != null ? o : "未记录"
      },
      dependsOnStepKeys: ["liuren:calculation:lessons"],
      promptText: `${e.transmissionRuleFact.promptText}；${e.ordinaryTransmissionAdjudicationFact.promptText}`,
      sources: Array.from(
        /* @__PURE__ */ new Set([
          ...e.transmissionRuleFact.sources,
          ...e.ordinaryTransmissionAdjudicationFact.sources
        ])
      ),
      limitation: ae
    },
    {
      key: "liuren:calculation:transmissions",
      stage: "三传推进核验",
      status: e.transmissions.length === 3 && e.transitionFacts.length === 2 ? "已计算" : "资料不足",
      inputs: { initialBranch: e.transmissionRuleFact.initialBranch },
      result: {
        transmissionCount: e.transmissions.length,
        transitionCount: e.transitionFacts.length,
        stages: e.transmissions.map((c) => `${c.stage}${c.branch}`)
      },
      dependsOnStepKeys: ["liuren:calculation:transmission-rule"],
      promptText: `三传为${e.transmissions.map((c) => `${c.stage}${c.branch}乘${c.god}`).join("、")}；相邻推进${e.transitionFacts.map((c) => c.promptText).join("；")}`,
      sources: Array.from(
        /* @__PURE__ */ new Set([
          ...e.transmissions.flatMap((c) => c.sources),
          ...e.transitionFacts.flatMap((c) => c.sources)
        ])
      ),
      limitation: ae
    },
    {
      key: "liuren:calculation:counter-focus-timing",
      stage: "反证类神应期核验",
      status: e.timingFacts.length ? "已计算" : "资料不足",
      inputs: { transmissionCount: e.transmissions.length },
      result: {
        counterStatus: e.counterSummaryFact.status,
        counterEvidenceCount: e.counterEvidenceFacts.length,
        focusStatus: e.focusSummaryFact.status,
        focusFactCount: e.focusFacts.length,
        timingFactCount: e.timingFacts.length
      },
      dependsOnStepKeys: ["liuren:calculation:transmissions"],
      promptText: `${e.counterSummaryFact.promptText}；${e.focusSummaryFact.promptText}；已记录${e.timingFacts.length}项应期触发与期限事实`,
      sources: Array.from(
        /* @__PURE__ */ new Set([
          ...e.counterSummaryFact.sources,
          ...e.focusSummaryFact.sources,
          ...e.timingFacts.flatMap((c) => c.sources)
        ])
      ),
      limitation: ae
    },
    {
      key: "liuren:calculation:summary",
      stage: "证据汇总",
      status: e.summaryFact.status === "证据链完整" ? "已计算" : "资料不足",
      inputs: { factCount: e.summaryFact.factKeys.length },
      result: {
        summaryStatus: e.summaryFact.status,
        platePositionFactCount: e.summaryFact.platePositionFactCount,
        lessonFactCount: e.summaryFact.lessonFactCount,
        transmissionFactCount: e.summaryFact.transmissionFactCount,
        counterEvidenceCount: e.summaryFact.counterEvidenceCount,
        timingFactCount: e.summaryFact.timingFactCount
      },
      dependsOnStepKeys: [
        "liuren:calculation:chart-input",
        "liuren:calculation:plate",
        "liuren:calculation:lessons",
        "liuren:calculation:transmission-rule",
        "liuren:calculation:transmissions",
        "liuren:calculation:counter-focus-timing"
      ],
      promptText: e.summaryFact.promptText,
      sources: e.summaryFact.sources,
      limitation: ae
    }
  ];
}
function Wt(e) {
  return [
    {
      key: "liuren:limitation:chart-plate",
      type: "起盘天地盘边界",
      ownerFactKeys: [
        e.calculationFact.key,
        e.plateFact.key,
        ...e.platePositionFacts.map((t) => t.key)
      ],
      promptText: "占时四柱、月将加时、昼夜贵人、日干寄宫、旬空和天地盘逐位资料只证明起盘计算与排布结果；不得由单一位置、天将或方位直接推出人物、事件与现实吉凶",
      sources: ["起盘参数、天地盘覆盖与十二位逐项事实"]
    },
    {
      key: "liuren:limitation:lessons-rule",
      type: "四课取传边界",
      ownerFactKeys: [
        ...e.lessons.flatMap((t) => [
          t.key,
          ...t.relationFacts.map((s) => s.key)
        ]),
        e.transmissionRuleFact.key,
        e.ordinaryTransmissionAdjudicationFact.key,
        ...e.ordinaryTransmissionAdjudicationFact.candidateFacts.map((t) => t.key)
      ],
      promptText: "四课记录上下神、乘将、生克、旬空和初传来源，普通宗门裁决记录候选、优先级与排除理由；缺少裁决轨迹时不得从最终规则名反推候选全集，已有规则也不单独证明现实成败",
      sources: ["四课关系事实、普通宗门裁决、初传来源与九宗门取传结果"]
    },
    {
      key: "liuren:limitation:transmissions",
      type: "三传推进边界",
      ownerFactKeys: [
        ...e.transmissions.flatMap((t) => [
          t.key,
          ...t.relationFacts.map((s) => s.key)
        ]),
        ...e.transitionFacts.map((t) => t.key)
      ],
      promptText: "初传、中传、末传及相邻关系只描述盘内发用、过程与落点结构；三传顺序、旺衰、旬空与生克不得直接写成现实事件必然按同样顺序推进、停滞、成功或失败",
      sources: ["三传阶段、逐传关系与相邻推进事实"]
    },
    {
      key: "liuren:limitation:counter-focus-timing",
      type: "反证类神应期边界",
      ownerFactKeys: [
        e.counterSummaryFact.key,
        ...e.counterEvidenceFacts.map((t) => t.key),
        e.focusSummaryFact.key,
        ...e.focusFacts.map((t) => t.key),
        ...e.timingFacts.map((t) => t.key)
      ],
      promptText: "空亡、休囚、冲克等反证必须与主证并列；未按具体问题选定类神时，不得把日支或任一神煞固定当作用神，天将也只能结合课传与问题使用；应期只保留先后、快慢、填实、冲合、旺衰与现实触发条件，不换算唯一日期或事件概率",
      sources: ["课传反证、类神焦点覆盖与应期触发事实"]
    },
    {
      key: "liuren:limitation:tradition",
      type: "传统规则类象边界",
      ownerFactKeys: e.traditionalFacts.map((t) => t.key),
      promptText: "经典取传规则、课体、天将属性和神煞属于传统规则与类象资料，只能辅助限定解释方向；不得直接证明人物身份、疾病死亡、犯罪官非、婚姻、法律责任、财务或安全结果",
      sources: ["经典规则、课体、天将属性与神煞条件化事实"]
    },
    {
      key: "liuren:limitation:high-risk",
      type: "高风险输出边界",
      ownerFactKeys: [e.summaryFact.key],
      promptText: "不得按课传关系、支持、反证、旺衰、天将、神煞或传统标签生成吉凶总分与成功率；不得输出医疗、法律、财务、安全保证、人物定性、必然事件或唯一日期",
      sources: ["大六壬证据汇总与高风险解释约束"]
    }
  ].map((t) => ({
    ...t,
    status: "适用",
    limitation: xt
  }));
}
function Qt(e, n) {
  const t = e.ordinaryTransmissionAdjudication;
  if (!t)
    return {
      key: "liuren:ordinary-transmission-adjudication",
      status: "缺少轨迹",
      selectedRule: null,
      selectedInitial: null,
      selectedCandidateKey: null,
      candidateFacts: [],
      stageFacts: [],
      promptText: "当前结果只保存最终取传规则，缺少普通宗门候选、优先级与排除理由，不得声称取传竞争可重建。",
      sources: ["当前大六壬结果的普通宗门裁决轨迹完整性检查"],
      limitation: "普通宗门裁决只证明四课直接克、比用、涉害与遥克如何竞争形成初传；缺少轨迹时不得从最终规则名反推候选全集，也不单独证明现实吉凶或应期。"
    };
  const s = t.candidates.map(
    (a) => {
      const u = a.sourceLessons.map((c) => {
        var d;
        return (d = n[c.position - 1]) == null ? void 0 : d.key;
      }).filter((c) => !!c), o = a.harmAssessment ? `；涉害行程${a.harmAssessment.walkedBranches.join("、") || "无中间支"}，深度${a.harmAssessment.depth}` : "";
      return {
        ...a,
        sourceLessonKeys: u,
        promptText: `${a.kind}候选${a.upper}，来源${a.sourceLessons.map((c) => c.name).join("、") || "未记录"}，状态${St(a)}；${a.reasons.join("；")}${o}`
      };
    }
  ), i = t.stages.map((a) => ({
    ...a,
    promptText: Oe(a)
  })), r = t.status === "selected" ? "已裁决" : "转特殊课";
  return {
    key: t.key,
    status: r,
    selectedRule: t.selectedRule,
    selectedInitial: t.selectedInitial,
    selectedCandidateKey: t.selectedCandidateKey,
    candidateFacts: s,
    stageFacts: i,
    promptText: r === "已裁决" ? `普通宗门按${i.map(Oe).join("、")}完成取舍，最终${t.selectedRule}取${t.selectedInitial}发用。` : t.summary,
    sources: t.sources,
    limitation: t.limitation
  };
}
function Xt(e) {
  var W, ne, pe, he, D, J, me, te, se, ge;
  const n = (W = e.xunKong) != null ? W : cn(e.ganzhi.day), t = e.threeTransmissions[0], s = Yt(e), i = zt(s), r = Dt(e, n, !0), a = [
    `四柱干支：年${r.ganzhi.year}、月${r.ganzhi.month}、日${r.ganzhi.day}、时${r.ganzhi.hour}`,
    `月将加时：月将${r.monthLeader}加占时${r.divinationBranch}`,
    `贵人定位：${r.dayNight}，日干贵人${(ne = r.noblemanBranch) != null ? ne : "未列"}${r.noblemanGroundBranch ? `临地盘${r.noblemanGroundBranch}` : ""}`,
    `日干寄宫：${r.dayStem}寄${(pe = r.dayStemResidence) != null ? pe : "未列"}`,
    `日柱旬空：${r.xunKong.join("、") || "未列"}`
  ], u = s.map(
    (S) => `地盘${S.earthBranch}上见天盘${S.heavenBranch}乘${S.god}`
  ), o = Array.from(
    new Set([...(he = e.patternTags) != null ? he : [], ...(D = e.guaTi) != null ? D : []].filter(Boolean))
  ), c = Array.from(
    new Set(
      ((J = e.shenShaSummary) != null && J.length ? e.shenShaSummary : ((me = e.shenShaFacts) != null ? me : []).map((S) => `${S.name}在${S.target}`)).filter(Boolean)
    )
  ), d = Nt(e, o), A = Ut(e), p = e.fourLessons.map(
    (S, R) => Ot(S, R, A.has(R + 1), n)
  ), y = p.filter((S) => S.isInitialSource).map((S) => S.name), $ = Qt(
    e,
    p
  ), l = e.threeTransmissions.map(
    (S, R) => Kt(S, R, n)
  ), T = Pt(l), E = T.map((S) => S.promptText), m = Array.from(
    /* @__PURE__ */ new Set([
      ...p.flatMap((S) => S.constraints),
      ...l.flatMap((S) => S.constraints)
    ])
  ), b = [
    ...p.flatMap(
      (S) => S.relationFacts.filter((R) => R.status === "限制").map((R) => ({
        key: `liuren:counter:${R.key}`,
        ownerKey: S.key,
        scope: "四课",
        basis: R.basis,
        detail: R.value,
        status: "已触发",
        promptText: R.promptText,
        sources: [...R.sources],
        limitation: Qe
      }))
    ),
    ...l.flatMap(
      (S) => S.relationFacts.filter((R) => R.status === "限制").map((R) => ({
        key: `liuren:counter:${R.key}`,
        ownerKey: S.key,
        scope: "三传",
        basis: R.basis,
        detail: R.value,
        status: "已触发",
        promptText: R.promptText,
        sources: [...R.sources],
        limitation: Qe
      }))
    )
  ], w = {
    key: "liuren:counter-summary",
    status: b.length ? "有明确反证" : "未见明确反证",
    factKeys: b.map((S) => S.key),
    promptText: b.length ? `共核验到${b.length}项盘内限制，须与主证并列使用` : "当前结构化核验未见明确空亡、休囚或冲克限制；不代表现实风险为零",
    sources: ["四课与三传关系事实逐项筛选"],
    limitation: It
  }, F = (te = e.focusEvidence) != null ? te : [], h = Ht(e), I = {
    key: "liuren:focus-summary",
    status: h.length ? "已提供焦点" : "缺少焦点",
    factKeys: h.map((S) => S.key),
    promptText: h.length ? `当前结果保存${h.length}个盘面焦点对象，须按主证、辅证和各自限制使用` : "当前结果未保存盘面焦点对象，不得自行把日支、天将或神煞固定当作用神",
    sources: ["当前大六壬结果的焦点对象完整性检查"],
    limitation: Bt
  }, { timingFacts: f, normalizedInput: g } = Gt(e, l), B = f.map((S) => S.promptText), x = d.filter((S) => S.kind === "经典取传规则").map((S) => S.key), O = {
    key: "liuren:transmission-rule",
    status: e.transmissionRule ? "已确定" : "缺少规则名",
    rule: e.transmissionRule || null,
    pattern: (se = e.transmissionPattern) != null ? se : null,
    initialBranch: t.branch,
    initialGod: t.god,
    initialSourceLessonKeys: p.filter((S) => S.isInitialSource).map((S) => S.key),
    detail: ((ge = e.transmissionDetail) == null ? void 0 : ge.trim()) || null,
    classicalRuleKeys: x,
    promptText: e.transmissionRule ? `按${e.transmissionRule}取初传${t.branch}乘${t.god}${e.transmissionPattern ? `，三传模式${e.transmissionPattern}` : ""}${y.length ? `，初传上神见于${y.join("、")}` : "，特殊取传未直接对应单一课上神"}` : `当前结果未保存取传规则名，仅保留初传${t.branch}乘${t.god}；不得按三传结果反推九宗门名称`,
    sources: [
      "当前结果保存的四课、初传与三传结构",
      ...e.transmissionRule ? ["已确定的九宗门取传结果"] : [],
      ...d.filter((S) => S.kind === "经典取传规则").flatMap((S) => S.sources)
    ],
    limitation: Et
  }, L = Vt({
    calculationFact: r,
    plateFact: i,
    platePositionFacts: s,
    transmissionRuleFact: O,
    ordinaryTransmissionAdjudicationFact: $,
    lessons: p,
    transmissions: l,
    transitionFacts: T,
    counterSummaryFact: w,
    counterEvidenceFacts: b,
    timingFacts: f,
    focusSummaryFact: I,
    focusFacts: h,
    traditionalFacts: d
  }), _ = qt({
    calculationFact: r,
    plateFact: i,
    platePositionFacts: s,
    lessons: p,
    transmissionRuleFact: O,
    ordinaryTransmissionAdjudicationFact: $,
    transmissions: l,
    transitionFacts: T,
    counterEvidenceFacts: b,
    counterSummaryFact: w,
    focusFacts: h,
    focusSummaryFact: I,
    timingFacts: f,
    summaryFact: L
  });
  L.factKeys = Array.from(
    /* @__PURE__ */ new Set([..._.map((S) => S.key), ...L.factKeys])
  );
  const Z = _.map((S) => S.promptText), U = Wt({
    calculationFact: r,
    plateFact: i,
    platePositionFacts: s,
    lessons: p,
    transmissionRuleFact: O,
    ordinaryTransmissionAdjudicationFact: $,
    transmissions: l,
    transitionFacts: T,
    counterSummaryFact: w,
    counterEvidenceFacts: b,
    timingFacts: f,
    focusSummaryFact: I,
    focusFacts: h,
    traditionalFacts: d,
    summaryFact: L
  }), Se = U.map((S) => S.promptText);
  return {
    key: "liuren:evidence",
    status: "已计算",
    calculationFact: r,
    calculationFacts: a,
    calculationSteps: _,
    calculationChain: Z,
    plateFact: i,
    platePositionFacts: s,
    plateFacts: u,
    patternEvidence: o,
    shenShaEvidence: c,
    rule: e.transmissionRule || "",
    initialBranch: t.branch,
    initialSourceLessons: y,
    transmissionRuleFact: O,
    ordinaryTransmissionAdjudicationFact: $,
    lessons: p,
    transmissions: l,
    transitionFacts: T,
    transitions: E,
    counterEvidenceFacts: b,
    counterSummaryFact: w,
    counterEvidence: m,
    timingFacts: f,
    timingConditions: B,
    focusFacts: h,
    focusSummaryFact: I,
    focusEvidence: F,
    timingEvidence: g,
    traditionalFacts: d,
    limitations: Se,
    limitationFacts: U,
    summaryFact: L,
    methodology: [
      "先核验四课直接上下克；有直接克时在候选内依比用、涉害取舍，无直接克时才进入遥克，保留全部候选和排除理由。",
      "初传、中传、末传分别作为起点、过程、落点，逐传保留天将、旺衰、旬空和日支关系。",
      "月将加时、昼夜贵人、天地盘、日干寄宫、课体、神煞与天将属性均保留为结构化辅证。",
      "课体与神煞只作辅助标签，不覆盖发用和三传主线。",
      "未按问题选择类神时保留限制，不生成吉凶总分、成功率或绝对日期。"
    ]
  };
}
const ue = /* @__PURE__ */ new Set(["甲", "丙", "戊", "庚", "壬"]), Zt = /* @__PURE__ */ new Set(["子", "寅", "辰", "午", "申", "戌"]), De = /* @__PURE__ */ new Set(["甲寅", "庚申", "丁未", "己未", "癸丑"]), bn = yn, wn = /* @__PURE__ */ new Set(["寅", "巳", "申", "亥"]), An = /* @__PURE__ */ new Set(["子", "卯", "午", "酉"]), Fn = /* @__PURE__ */ new Set(["辰", "戌", "丑", "未"]), vn = /* @__PURE__ */ new Set(["木", "火", "土", "金", "水"]), Jt = Object.entries(bn).reduce((e, [n, t]) => (e[t] = [...e[t] || [], n], e), {});
function Cn(e) {
  return He.includes(e);
}
function En(e) {
  return j.includes(e);
}
function Ze(e, n) {
  if (!e || !Cn(e))
    throw new Error(`${n}必须是有效天干。`);
}
function $e(e, n) {
  if (!e || !En(e))
    throw new Error(`${n}必须是有效地支。`);
}
function es(e, n) {
  if (!e || !Cn(e) && !En(e))
    throw new Error(`${n}必须是有效天干或地支。`);
}
function ns(e) {
  if (!Array.isArray(e) || e.length !== 12)
    throw new Error("天盘必须包含完整 12 个地支。");
  const n = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
  if (e.forEach((s, i) => {
    if (!s || typeof s != "object")
      throw new Error(`天盘第 ${i + 1} 项必须是对象。`);
    if ($e(s.branch, `天盘第 ${i + 1} 项上神`), $e(s.under, `天盘第 ${i + 1} 项地盘`), !Le.includes(s.god))
      throw new Error(`天盘第 ${i + 1} 项天将必须是有效十二天将。`);
    n.add(s.branch), t.add(s.under);
  }), n.size !== 12 || t.size !== 12)
    throw new Error("天盘上下地支必须各自完整且不重复。");
}
function ts(e, n) {
  if (!Array.isArray(e) || e.length !== 4)
    throw new Error("resolveInitialTransmission 调用时必须传入完整四课。");
  if (!n || typeof n != "object")
    throw new Error("resolveInitialTransmission 调用时缺少上下文。");
  Ze(n.dayStem, "日干"), $e(n.dayBranch, "日支"), $e(n.dayStemResidence, "日干寄宫"), n.hourStem !== void 0 && Ze(n.hourStem, "时干"), n.hourBranch !== void 0 && $e(n.hourBranch, "时支"), ns(n.heavenlyPlate), e.forEach((t, s) => {
    if (!t || typeof t != "object")
      throw new Error(`第 ${s + 1} 课必须是对象。`);
    if ($e(t.upper, `第 ${s + 1} 课上神`), es(t.lower, `第 ${s + 1} 课下位`), !Le.includes(t.god))
      throw new Error(`第 ${s + 1} 课天将必须是有效十二天将。`);
    if (typeof t.relation != "string" || !t.relation.trim())
      throw new Error(`第 ${s + 1} 课关系不能为空。`);
  });
}
function ss(e, n, t, s) {
  const i = [
    n.includes(t) ? `上神${t}落日柱旬空` : "",
    n.includes(s) ? `下位${s}落日柱旬空` : ""
  ].filter(Boolean);
  return [`上神${t}与下位${s}的五行关系为${e}`, ...i].join("；") + "。";
}
function is(e) {
  const n = q(e.heavenlyPlate, e.dayStemResidence), t = q(e.heavenlyPlate, n), s = q(e.heavenlyPlate, e.dayBranch), i = q(e.heavenlyPlate, s), r = ["一课", "二课", "三课", "四课"];
  return [
    { upper: n, lower: e.dayStem },
    { upper: t, lower: n },
    { upper: s, lower: e.dayBranch },
    { upper: i, lower: s }
  ].map((u, o) => {
    const c = Be(u.upper, u.lower), d = je(e.heavenlyPlate, u.upper).god;
    return {
      name: r[o],
      upper: u.upper,
      lower: u.lower,
      god: d,
      relation: c,
      note: ss(c, e.xunKong, u.upper, u.lower)
    };
  });
}
function In(e, n) {
  return Zt.has(e) === ue.has(n);
}
function Ln(e) {
  const n = an.indexOf(e);
  if (n < 0)
    throw new Error(`无法识别天干 "${e}" 的五行属性。`);
  const t = hn.BASIC_MAPPINGS.STEM_WUXING[n];
  if (!vn.has(t))
    throw new Error(`天干 ${e} 的五行数据缺失。`);
  return t;
}
function Ae(e) {
  const n = /* @__PURE__ */ new Set();
  return e.filter((t) => n.has(t.lesson.upper) ? !1 : (n.add(t.lesson.upper), !0));
}
function Bn(e) {
  const n = Object.keys(de.BRANCH_WUXING);
  return n[(e % n.length + n.length) % n.length];
}
function xe(e, n) {
  const t = fe(e);
  if (t < 0)
    throw new Error(`无法移动非法地支 "${e}"。`);
  return Bn(t + n);
}
function rs(e, n) {
  const t = fe(e), s = fe(n);
  if (t < 0 || s < 0)
    throw new Error(`涉害深度计算收到非法地支：${e} -> ${n}。`);
  const i = [];
  for (let r = 1; r <= 12; r += 1) {
    const a = Bn(t + r);
    if (a === n)
      break;
    i.push(a);
  }
  return i;
}
function Ue(e, n) {
  const t = X(e.lesson.upper), s = ee(n.heavenlyPlate, e.lesson.upper), i = rs(s, e.lesson.upper), r = i.reduce((a, u) => {
    const o = de.BRANCH_WUXING[u];
    if (!vn.has(o))
      throw new Error(`地支 ${u} 的五行数据缺失。`);
    const c = (Jt[u] || []).map(Ln).filter(Boolean);
    if (e.type === "下贼上") {
      const p = K(o, t) ? 1 : 0, y = c.filter(($) => K($, t)).length;
      return a + p + y;
    }
    const d = K(t, o) ? 1 : 0, A = c.filter((p) => K(t, p)).length;
    return a + d + A;
  }, 0);
  return { walkedBranches: i, depth: r };
}
function os(e, n) {
  const t = e.map((o, c) => ({
    candidate: o,
    index: c,
    depth: Ue(o, n).depth
  }));
  if (t.length === 0)
    throw new Error("涉害法没有可供比较的候选课。");
  const s = Math.max(...t.map((o) => o.depth));
  let i = t.filter((o) => o.depth === s);
  for (const o of [wn, An, Fn]) {
    const c = i.filter(
      (d) => o.has(ee(n.heavenlyPlate, d.candidate.lesson.upper))
    );
    if (c.length > 0) {
      i = c;
      break;
    }
  }
  const r = ue.has(n.dayStem) ? q(n.heavenlyPlate, n.dayStemResidence) : q(n.heavenlyPlate, n.dayBranch), a = i.find((o) => o.candidate.lesson.upper === r);
  if (a)
    return a.candidate;
  const u = i.sort((o, c) => o.index - c.index)[0];
  if (!u)
    throw new Error("涉害法没有可供比较的候选课。");
  return u.candidate;
}
function Je(e, n, t = "", s) {
  return Ke(
    Fe(e, n),
    n,
    t,
    s
  );
}
function Ke(e, n, t = "", s) {
  const { uniqueCandidates: i, biYongCandidates: r } = e;
  return r.length === 1 ? {
    initial: r[0].lesson.upper,
    rule: t ? `${t}比用法` : "比用法",
    tag: s != null ? s : t ? `${t}比用` : "比用"
  } : {
    initial: os(
      r.length > 1 ? r : i,
      n
    ).lesson.upper,
    rule: t ? `${t}涉害法` : "涉害法",
    tag: s != null ? s : t ? `${t}涉害` : "涉害"
  };
}
function Fe(e, n) {
  const t = Ae(e), s = t.filter(
    (i) => In(i.lesson.upper, n.dayStem)
  );
  return {
    uniqueCandidates: t,
    biYongCandidates: s,
    sheHaiCandidates: s.length > 1 ? s : t,
    method: s.length === 1 ? "biYong" : "sheHai"
  };
}
function Ye(e, n, t, s = "") {
  const i = Ae(e), r = Ae(n);
  return i.length === 1 ? {
    initial: i[0].lesson.upper,
    rule: s ? `${s}重审法` : "重审法",
    tag: s ? `${s}重审` : "重审"
  } : i.length > 1 ? Je(i, t, s) : r.length === 1 ? {
    initial: r[0].lesson.upper,
    rule: s ? `${s}元首法` : "元首法",
    tag: s ? `${s}元首` : "元首"
  } : r.length > 1 ? Je(r, t, s) : null;
}
function as(e, n) {
  const t = Ln(n.dayStem), s = e.slice(1).map((a, u) => ({ lesson: a, index: u + 1 })), i = s.filter(({ lesson: a }) => We(X(a.upper), t)).map(({ lesson: a, index: u }) => ({ lesson: a, type: "上克下", index: u })), r = s.filter(({ lesson: a }) => We(t, X(a.upper))).map(({ lesson: a, index: u }) => ({ lesson: a, type: "下贼上", index: u }));
  return { upperKeDay: i, dayKeUpper: r };
}
function cs(e, n) {
  if (De.has(`${n.dayStem}${n.dayBranch}`))
    return null;
  const { upperKeDay: t, dayKeUpper: s } = e, i = Fe(t, n), r = Fe(s, n);
  return i.uniqueCandidates.length === 1 ? {
    result: {
      initial: i.uniqueCandidates[0].lesson.upper,
      rule: "遥克法",
      tag: "蒿矢"
    },
    selectionPlan: i
  } : i.uniqueCandidates.length > 1 ? {
    result: Ke(i, n, "遥克", "蒿矢"),
    selectionPlan: i
  } : r.uniqueCandidates.length === 1 ? {
    result: {
      initial: r.uniqueCandidates[0].lesson.upper,
      rule: "遥克法",
      tag: "弹射"
    },
    selectionPlan: r
  } : r.uniqueCandidates.length > 1 ? {
    result: Ke(r, n, "遥克", "弹射"),
    selectionPlan: r
  } : null;
}
const M = "《大六壬大全》九宗门取传法", H = "《六壬指南》涉害取法及《六壬大全》涉害课", kn = "普通宗门裁决只证明四课直接克、比用、涉害与遥克如何竞争形成初传；不包含特殊课内部裁决，也不单独证明现实吉凶或应期。";
function us(e) {
  return {
    下贼上: "xia-zei-shang",
    上克下: "shang-ke-xia",
    蒿矢: "hao-shi",
    弹射: "tan-she"
  }[e];
}
function ve(e, n, t, s) {
  var r;
  const i = /* @__PURE__ */ new Map();
  for (const a of e) {
    const u = (r = i.get(a.lesson.upper)) != null ? r : [];
    u.push(a), i.set(a.lesson.upper, u);
  }
  return [...i.entries()].map(([a, u]) => ({
    key: `liuren:ordinary-transmission-candidate:${n}:${us(t)}:${a}`,
    family: n,
    kind: t,
    upper: a,
    sourceLessons: u.map((o) => {
      var c;
      return {
        position: ((c = o.index) != null ? c : 0) + 1,
        name: o.lesson.name,
        lower: o.lesson.lower
      };
    }),
    sameYinYangAsDayStem: In(a, s.dayStem),
    status: "eligible",
    reasons: ["符合本宗门候选生成条件"]
  }));
}
function k(e, n, t, s, i, r, a, u) {
  return {
    id: e,
    order: n,
    status: t,
    conditions: s,
    candidateKeys: i,
    ...u ? { selectedCandidateKey: u } : {},
    reason: r,
    sources: a
  };
}
function en(e, n) {
  const t = [
    k("directKe", 1, "notApplicable", [], [], n, [M]),
    k("directBiYong", 2, "notApplicable", [], [], n, [
      M
    ]),
    k("directSheHai", 3, "notApplicable", [], [], n, [
      H
    ]),
    k("remoteKe", 4, "notApplicable", [], [], n, [M]),
    k("remoteBiYong", 5, "notApplicable", [], [], n, [
      M
    ]),
    k("remoteSheHai", 6, "notApplicable", [], [], n, [
      H
    ])
  ];
  return {
    key: "liuren:ordinary-transmission-adjudication",
    status: "deferredToSpecial",
    selectedRule: null,
    selectedInitial: null,
    selectedCandidateKey: null,
    candidates: [],
    stages: t,
    summary: `${n}；实际按${e}取传。`,
    sources: [M, H],
    limitation: kn
  };
}
function Re(e) {
  var l, T, E;
  const n = ve(
    e.lowerKeUpper,
    "directKe",
    "下贼上",
    e.context
  ), t = ve(
    e.upperKeLower,
    "directKe",
    "上克下",
    e.context
  ), s = ve(
    e.remoteCandidates.upperKeDay,
    "remoteKe",
    "蒿矢",
    e.context
  ), i = ve(
    e.remoteCandidates.dayKeUpper,
    "remoteKe",
    "弹射",
    e.context
  ), r = [...n, ...t, ...s, ...i], a = [], u = De.has(`${e.context.dayStem}${e.context.dayBranch}`), o = (m, b) => {
    for (const w of m)
      w.status = "suppressedByPrior", w.reasons.push(b);
  }, c = (m, b) => {
    for (const w of m)
      w.upper === e.result.initial ? (w.status = "selected", w.reasons.push(b)) : (w.status = "excluded", w.reasons.push(`未通过最终${b}`));
  }, d = (m, b) => {
    for (const w of Ae(m)) {
      const F = b.find((h) => h.upper === w.lesson.upper);
      F && (F.harmAssessment = Ue(w, e.context));
    }
  }, A = (m, b) => {
    var O;
    const w = Ae(m).map((L) => ({
      candidate: L,
      assessment: Ue(L, e.context)
    })), F = Math.max(...w.map((L) => L.assessment.depth)), h = w.filter((L) => L.assessment.depth === F), I = (O = [wn, An, Fn].find(
      (L) => h.some(
        (_) => L.has(ee(e.context.heavenlyPlate, _.candidate.lesson.upper))
      )
    )) != null ? O : null, f = I ? h.filter(
      (L) => I.has(
        ee(e.context.heavenlyPlate, L.candidate.lesson.upper)
      )
    ) : h, g = ue.has(e.context.dayStem) ? q(e.context.heavenlyPlate, e.context.dayStemResidence) : q(e.context.heavenlyPlate, e.context.dayBranch), B = f.find((L) => L.candidate.lesson.upper === g), x = I ? f.length : 0;
    for (const L of w) {
      const _ = b.find((U) => U.upper === L.candidate.lesson.upper);
      if (!_) continue;
      const Z = L.assessment.depth;
      Z < F ? _.reasons.push(`涉害深度${Z}低于最大深度${F}`) : h.length === 1 ? _.reasons.push(`涉害深度${Z}为唯一最大值，取为初传`) : I && !I.has(ee(e.context.heavenlyPlate, _.upper)) ? _.reasons.push(`涉害深度同为${F}，所临地盘孟仲季次序未取`) : f.length === 1 ? _.reasons.push(`涉害深度同为${F}，按所临地盘孟仲季次序取定`) : B ? _.reasons.push(
        _.upper === g ? `涉害深度及所临孟仲季复等，先取${ue.has(e.context.dayStem) ? "干上神" : "支上神"}` : `涉害深度及所临孟仲季复等，未先见${ue.has(e.context.dayStem) ? "干上神" : "支上神"}`
      ) : _.upper === e.result.initial ? _.reasons.push(
        x > 1 ? `涉害深度同为${F}，按所临地盘孟仲季后再依原课序取定` : `涉害深度同为${F}，按所临地盘孟仲季次序取定`
      ) : _.reasons.push("涉害深度与所临地盘孟仲季类别相同，按原课序未取");
    }
  }, p = (m, b) => {
    if (m.method !== "sheHai" || m.biYongCandidates.length <= 1) return;
    const w = new Set(
      m.biYongCandidates.map((F) => F.lesson.upper)
    );
    for (const F of b)
      F.status !== "selected" && !w.has(F.upper) && (F.reasons[F.reasons.length - 1] = "与日干阴阳不同，未进入后续涉害比较");
  };
  let y = null;
  if (e.selectedFamily === "directKe") {
    const m = n.length > 0, b = m ? n : t, w = m ? t : [], F = m ? e.lowerKeUpper : e.upperKeLower, h = Fe(F, e.context), I = b.find((f) => f.upper === e.result.initial);
    y = (l = I == null ? void 0 : I.key) != null ? l : null, c(
      b,
      h.uniqueCandidates.length === 1 ? m ? "唯一的下贼上候选" : "无下贼上后唯一的上克下候选" : h.method === "biYong" ? "阴阳比用取舍" : "涉害深浅与复等取舍"
    ), p(h, b), w.length && o(w, "下贼上候选前置成立，上克下候选不再参与取舍"), o([...s, ...i], "四课直接上下克前置成立，取传采用直接克候选"), a.push(
      k(
        "directKe",
        1,
        h.uniqueCandidates.length === 1 ? "selected" : "matched",
        ["先查下贼上；没有下贼上时再查上克下"],
        [...n, ...t].map((f) => f.key),
        m ? `发现${n.length}个不同上神的下贼上候选` : `无下贼上，发现${t.length}个不同上神的上克下候选`,
        [M],
        h.uniqueCandidates.length === 1 && y != null ? y : void 0
      )
    ), h.uniqueCandidates.length === 1 ? a.push(
      k(
        "directBiYong",
        2,
        "notApplicable",
        [],
        [],
        "直接克只有一个不同上神，无须比用",
        [M]
      ),
      k(
        "directSheHai",
        3,
        "notApplicable",
        [],
        [],
        "直接克只有一个不同上神，无须涉害",
        [H]
      )
    ) : h.method === "biYong" ? a.push(
      k(
        "directBiYong",
        2,
        "selected",
        ["直接克存在多个不同上神", "取与日干阴阳同类且唯一的上神"],
        h.uniqueCandidates.map(
          (f) => {
            var g;
            return (g = b.find((B) => B.upper === f.lesson.upper)) == null ? void 0 : g.key;
          }
        ).filter((f) => !!f),
        "阴阳同类候选唯一，按比用取初传",
        [M],
        y != null ? y : void 0
      ),
      k(
        "directSheHai",
        3,
        "notApplicable",
        [],
        [],
        "比用已唯一取定，无须涉害",
        [H]
      )
    ) : (d(h.sheHaiCandidates, b), A(h.sheHaiCandidates, b), a.push(
      k(
        "directBiYong",
        2,
        h.biYongCandidates.length > 1 ? "matched" : "notMatched",
        ["直接克存在多个不同上神", "先取与日干阴阳同类的上神"],
        h.uniqueCandidates.map(
          (f) => {
            var g;
            return (g = b.find((B) => B.upper === f.lesson.upper)) == null ? void 0 : g.key;
          }
        ).filter((f) => !!f),
        h.biYongCandidates.length > 1 ? "阴阳同类候选仍不唯一，继续涉害" : "没有唯一的阴阳同类候选，全部直接克候选继续涉害",
        [M]
      ),
      k(
        "directSheHai",
        3,
        "selected",
        ["比较归本家途中涉害深浅", "深浅复等时按干支上神与孟仲季次序取舍"],
        h.sheHaiCandidates.map(
          (f) => {
            var g;
            return (g = b.find((B) => B.upper === f.lesson.upper)) == null ? void 0 : g.key;
          }
        ).filter((f) => !!f),
        "按涉害深浅及复等次序取定初传",
        [H],
        y != null ? y : void 0
      )
    )), a.push(
      k(
        "remoteKe",
        4,
        "suppressedByPrior",
        ["四课无直接上下克时才可进入遥克"],
        [...s, ...i].map((f) => f.key),
        "四课直接上下克已成立，遥克不参与最终取舍",
        [M]
      ),
      k("remoteBiYong", 5, "notApplicable", [], [], "遥克已被前置宗门压制", [
        M
      ]),
      k("remoteSheHai", 6, "notApplicable", [], [], "遥克已被前置宗门压制", [
        H
      ])
    );
  } else if (e.selectedFamily === "remoteKe") {
    const m = s.length > 0, b = m ? s : i, w = m ? i : [], F = m ? e.remoteCandidates.upperKeDay : e.remoteCandidates.dayKeUpper, h = (T = e.selectedPlan) != null ? T : Fe(F, e.context), I = b.find((f) => f.upper === e.result.initial);
    y = (E = I == null ? void 0 : I.key) != null ? E : null, c(
      b,
      h.uniqueCandidates.length === 1 ? m ? "唯一的神克日干蒿矢候选" : "无神克日干后唯一的日干克神弹射候选" : h.method === "biYong" ? "遥克候选阴阳比用取舍" : "遥克候选涉害深浅与复等取舍"
    ), p(h, b), w.length && o(w, "神克日干的蒿矢候选前置成立，弹射候选不再参与取舍"), a.push(
      k(
        "directKe",
        1,
        "notMatched",
        ["先查下贼上；没有下贼上时再查上克下"],
        [],
        "四课没有直接上下克，进入遥克",
        [M]
      ),
      k("directBiYong", 2, "notApplicable", [], [], "没有直接克候选", [
        M
      ]),
      k("directSheHai", 3, "notApplicable", [], [], "没有直接克候选", [
        H
      ]),
      k(
        "remoteKe",
        4,
        h.uniqueCandidates.length === 1 ? "selected" : "matched",
        ["四课无直接上下克", "先取二三四课上神克日干；没有时再取日干克上神"],
        [...s, ...i].map((f) => f.key),
        m ? `发现${s.length}个不同上神的蒿矢候选` : `无蒿矢，发现${i.length}个不同上神的弹射候选`,
        [M],
        h.uniqueCandidates.length === 1 && y != null ? y : void 0
      )
    ), h.uniqueCandidates.length === 1 ? a.push(
      k(
        "remoteBiYong",
        5,
        "notApplicable",
        [],
        [],
        "遥克只有一个不同上神，无须比用",
        [M]
      ),
      k(
        "remoteSheHai",
        6,
        "notApplicable",
        [],
        [],
        "遥克只有一个不同上神，无须涉害",
        [H]
      )
    ) : h.method === "biYong" ? a.push(
      k(
        "remoteBiYong",
        5,
        "selected",
        ["遥克存在多个不同上神", "取与日干阴阳同类且唯一的上神"],
        h.uniqueCandidates.map(
          (f) => {
            var g;
            return (g = b.find((B) => B.upper === f.lesson.upper)) == null ? void 0 : g.key;
          }
        ).filter((f) => !!f),
        "遥克阴阳同类候选唯一，按比用取初传",
        [M],
        y != null ? y : void 0
      ),
      k(
        "remoteSheHai",
        6,
        "notApplicable",
        [],
        [],
        "比用已唯一取定，无须涉害",
        [H]
      )
    ) : (d(h.sheHaiCandidates, b), A(h.sheHaiCandidates, b), a.push(
      k(
        "remoteBiYong",
        5,
        h.biYongCandidates.length > 1 ? "matched" : "notMatched",
        ["遥克存在多个不同上神", "先取与日干阴阳同类的上神"],
        h.uniqueCandidates.map(
          (f) => {
            var g;
            return (g = b.find((B) => B.upper === f.lesson.upper)) == null ? void 0 : g.key;
          }
        ).filter((f) => !!f),
        h.biYongCandidates.length > 1 ? "遥克阴阳同类候选仍不唯一，继续涉害" : "没有唯一的遥克阴阳同类候选，全部遥克候选继续涉害",
        [M]
      ),
      k(
        "remoteSheHai",
        6,
        "selected",
        ["比较遥克候选归本家途中涉害深浅", "深浅复等时按干支上神与孟仲季次序取舍"],
        h.sheHaiCandidates.map(
          (f) => {
            var g;
            return (g = b.find((B) => B.upper === f.lesson.upper)) == null ? void 0 : g.key;
          }
        ).filter((f) => !!f),
        "按遥克候选涉害深浅及复等次序取定初传",
        [H],
        y != null ? y : void 0
      )
    ));
  } else
    u && o([...s, ...i], "八专日普通遥克不适用，转入八专取传"), a.push(
      k(
        "directKe",
        1,
        "notMatched",
        ["先查四课直接上下克"],
        [],
        "四课没有直接上下克",
        [M]
      ),
      k("directBiYong", 2, "notApplicable", [], [], "没有直接克候选", [
        M
      ]),
      k("directSheHai", 3, "notApplicable", [], [], "没有直接克候选", [
        H
      ]),
      k(
        "remoteKe",
        4,
        u ? "notApplicable" : "notMatched",
        ["四课无直接上下克时再查遥克"],
        [...s, ...i].map((m) => m.key),
        u ? "八专日不进入普通遥克，转入特殊课" : "二三四课没有遥克候选，转入特殊课",
        [M]
      ),
      k("remoteBiYong", 5, "notApplicable", [], [], "没有可参与取舍的遥克候选", [
        M
      ]),
      k("remoteSheHai", 6, "notApplicable", [], [], "没有可参与取舍的遥克候选", [
        H
      ])
    );
  const $ = e.selectedFamily ? "selected" : "deferredToSpecial";
  return {
    key: "liuren:ordinary-transmission-adjudication",
    status: $,
    selectedRule: e.selectedFamily ? e.result.rule : null,
    selectedInitial: e.selectedFamily ? e.result.initial : null,
    selectedCandidateKey: y,
    candidates: r,
    stages: a,
    summary: $ === "selected" ? `${a.map(Oe).join(" → ")}；最终按${e.result.rule}取${e.result.initial}发用。` : `普通宗门未取定，转入${e.result.rule}。`,
    sources: [M, H],
    limitation: kn
  };
}
function ls(e) {
  return e.length === 12 && e.every((n) => n.branch === n.under);
}
function ds(e) {
  return e.length === 12 && e.every((n) => de.LIUCHONG_MAP[n.under] === n.branch);
}
function Ne(e) {
  return `${e.upper}/${e.lower}`;
}
function ps(e, n) {
  const t = `${e[0].upper}/${n}`, s = Ne(e[1]), i = Ne(e[2]), r = Ne(e[3]);
  return t === r || s === i;
}
function nn(e) {
  const n = de.SANXING_MAP[e];
  if (!n)
    throw new Error(`地支 ${e} 的三刑映射缺失。`);
  return n;
}
function tn(e, n, t) {
  let s = nn(e);
  s === e && (s = e === n ? t : n);
  let i = nn(s);
  if (i === s || i === e) {
    const r = de.LIUCHONG_MAP[s];
    if (!r)
      throw new Error(`地支 ${s} 的六冲映射缺失。`);
    i = r;
  }
  return [e, s, i];
}
function hs(e, n) {
  const t = e[0].upper, s = e[2].upper, i = ue.has(n.dayStem), r = e.filter((d) => le(d.lower, d.upper)).map(
    (d) => ({ lesson: d, type: "下贼上", index: e.indexOf(d) })
  ), a = e.filter((d) => le(d.upper, d.lower)).map(
    (d) => ({ lesson: d, type: "上克下", index: e.indexOf(d) })
  ), u = Ye(r, a, n, "伏吟");
  if (u)
    return {
      ...u,
      branches: tn(u.initial, t, s)
    };
  const c = i ? t : s;
  return {
    initial: c,
    branches: tn(c, t, s),
    rule: "伏吟法",
    tag: i ? "自任" : "自信"
  };
}
function ms(e, n) {
  const t = e.filter((o) => le(o.lower, o.upper)).map(
    (o) => ({ lesson: o, type: "下贼上", index: e.indexOf(o) })
  ), s = e.filter((o) => le(o.upper, o.lower)).map(
    (o) => ({ lesson: o, type: "上克下", index: e.indexOf(o) })
  ), i = Ye(t, s, n, "返吟");
  if (i)
    return i;
  const r = e[0].upper, a = e[2].upper, u = Me(n.dayBranch);
  if (!u)
    throw new Error(`日支 ${n.dayBranch} 的驿马映射缺失。`);
  return {
    initial: u,
    branches: [u, a, r],
    rule: "返吟法",
    tag: "无依"
  };
}
function gs(e, n) {
  var o;
  const t = e[0].upper, s = e[2].upper, i = e[3].upper, r = ue.has(n.dayStem);
  if (De.has(`${n.dayStem}${n.dayBranch}`)) {
    const c = r ? xe(t, 2) : xe(i, -2);
    return {
      initial: c,
      branches: [c, t, t],
      rule: "八专法",
      tag: "八专"
    };
  }
  const u = ps(e, n.dayStemResidence);
  if (!u) {
    const c = r ? q(n.heavenlyPlate, "酉") : ee(n.heavenlyPlate, "酉");
    return {
      initial: c,
      branches: r ? [c, s, t] : [c, t, s],
      rule: "昴星法",
      tag: r ? "虎视" : "冬蛇掩目"
    };
  }
  if (u) {
    if (r) {
      const d = (o = de.TIAN_GAN_HE[n.dayStem]) == null ? void 0 : o.partner;
      if (!d)
        throw new Error(`日干 ${n.dayStem} 的天干五合映射缺失。`);
      const A = bn[d];
      if (!A)
        throw new Error(`合干 ${d} 的寄宫映射缺失。`);
      const p = q(n.heavenlyPlate, A);
      return {
        initial: p,
        branches: [p, t, t],
        rule: "别责法",
        tag: "别责"
      };
    }
    const c = xe(n.dayBranch, 4);
    return {
      initial: c,
      branches: [c, t, t],
      rule: "别责法",
      tag: "别责"
    };
  }
  return {
    initial: t,
    rule: "别责法",
    tag: "别责"
  };
}
function ys(e, n) {
  if (ts(e, n), ls(n.heavenlyPlate)) {
    const o = hs(e, n);
    return {
      ...o,
      ordinaryAdjudication: en(
        o.rule,
        "天地盘为伏吟，先按伏吟特殊课取传"
      )
    };
  }
  if (ds(n.heavenlyPlate)) {
    const o = ms(e, n);
    return {
      ...o,
      ordinaryAdjudication: en(
        o.rule,
        "天地盘为返吟，先按返吟特殊课取传"
      )
    };
  }
  const t = e.filter((o) => le(o.lower, o.upper)).map(
    (o) => ({ lesson: o, type: "下贼上", index: e.indexOf(o) })
  ), s = e.filter((o) => le(o.upper, o.lower)).map(
    (o) => ({ lesson: o, type: "上克下", index: e.indexOf(o) })
  ), i = as(e, n), r = Ye(t, s, n);
  if (r)
    return {
      ...r,
      ordinaryAdjudication: Re({
        context: n,
        result: r,
        lowerKeUpper: t,
        upperKeLower: s,
        remoteCandidates: i,
        selectedFamily: "directKe"
      })
    };
  const a = cs(i, n);
  if (a) {
    const o = a.result;
    return {
      ...o,
      ordinaryAdjudication: Re({
        context: n,
        result: o,
        lowerKeUpper: t,
        upperKeLower: s,
        remoteCandidates: i,
        selectedFamily: "remoteKe",
        selectedPlan: a.selectionPlan
      })
    };
  }
  const u = gs(e, n);
  return {
    ...u,
    ordinaryAdjudication: Re({
      context: n,
      result: u,
      lowerKeUpper: t,
      upperKeLower: s,
      remoteCandidates: i,
      selectedFamily: null
    })
  };
}
const z = "《大六壬大全》九宗门取传法", $s = "《六壬指南》涉害取法及《六壬大全》涉害课", fs = [
  {
    match: /返吟.*重审/,
    source: z,
    rule: "返吟重审",
    category: "返吟课兼四课下贼上",
    summary: "天盘与地盘相冲；四课见下贼上，按重审取发用。"
  },
  {
    match: /^返吟法$/,
    source: z,
    rule: "返吟",
    category: "返吟课",
    summary: "天盘十二位与地盘逐位相冲；四课无克，以日支驿马发用，支上与干上为中末传。"
  },
  {
    match: /^返吟(?:元首|比用|涉害)法$/,
    source: z,
    rule: "返吟",
    category: "返吟课",
    summary: "天盘十二位与地盘逐位相冲；四课有克，依本课选定的克法取发用。"
  },
  {
    match: /^伏吟法$/,
    source: z,
    rule: "伏吟",
    category: "伏吟课",
    summary: "天盘十二位与地盘同位；四课无克，刚日从干上、柔日从支上发用，再按三刑推进中末传。"
  },
  {
    match: /^伏吟(?:重审|元首|比用|涉害)法$/,
    source: z,
    rule: "伏吟",
    category: "伏吟课",
    summary: "天盘十二位与地盘同位；四课有克，依本课选定的克法发用，再按三刑推进中末传。"
  },
  {
    match: /遥克/,
    source: z,
    rule: "遥克",
    category: "遥克法",
    summary: "四课无直接上下克时，取二三四课上神与日干遥相克者；上神克日干为蒿矢，日干克上神为弹射，多候选再依比用、涉害次序取发用。"
  },
  {
    match: /重审/,
    source: z,
    rule: "重审",
    category: "贼克法",
    summary: "四课下贼上候选只有一个不同上神，以该上神为初传发用。"
  },
  {
    match: /元首/,
    source: z,
    rule: "元首",
    category: "贼克法",
    summary: "四课上克下候选只有一个不同上神，以该上神为初传发用。"
  },
  {
    match: /贼克/,
    source: z,
    rule: "贼克",
    category: "贼克法",
    summary: "四课先察上下相克；下克上为重审，上克下为元首，多处再转比用、涉害。"
  },
  {
    match: /比用/,
    source: z,
    rule: "知一/比用",
    category: "知一法",
    summary: "贼克或遥克候选不止一处时，取与日干阴阳同类的上神发用。"
  },
  {
    match: /涉害/,
    source: $s,
    rule: "涉害",
    category: "涉害法",
    summary: "多个相克候选经阴阳比用后仍未唯一时，先比较各上神归本家途中所受克的深浅；深浅相同按所临地盘的四孟、四仲、四季取舍，复等再按阳日干上、阴日支上取先见神。"
  },
  {
    match: /昴星/,
    source: z,
    rule: "昴星",
    category: "昴星法",
    summary: "四课全备且无上下克、无遥克；阳日初传取地盘酉上神，中传支上、末传干上；阴日初传取天盘酉下神，中传干上、末传支上。"
  },
  {
    match: /别责/,
    source: z,
    rule: "别责",
    category: "别责法",
    summary: "四课不全而三课备，无上下克、无遥克；阳日取合干寄宫上神，阴日取日支前三合支本身为初传，中末均取干上神。"
  },
  {
    match: /八专/,
    source: z,
    rule: "八专",
    category: "八专法",
    summary: "甲寅、庚申、丁未、己未、癸丑日干支同位；有上下克先取克，无克按八专取传：阳日从干上神顺数三位，阴日从第四课上神逆数三位，连本位数，中末均取干上神。"
  }
];
function Ts(e) {
  return e ? fs.filter((n) => n.match.test(e)).map(({ match: n, ...t }) => t) : [];
}
function Ss(e, n) {
  return `${e}与${{
    初传: "一课下位",
    中传: "初传",
    末传: "中传"
  }[e]}的五行关系为${n}。`;
}
function bs(e, n, t, s = "") {
  return s.includes("伏吟") ? "伏吟" : s.includes("返吟") ? "反吟" : e === t ? "回环" : "递传";
}
function ws(e) {
  return e === "伏吟" ? "伏吟" : e === "反吟" ? "反吟" : e === "回环" ? "回环" : "递传";
}
const V = "https://zh.wikisource.org/w/index.php?title=六壬指南/1&oldid=854504", As = "https://zh.wikisource.org/w/index.php?title=六壬大全/7&oldid=854575";
function Fs(e, n) {
  return e.length === n.length && n.every((t) => e.includes(t));
}
function _e(e, n, t) {
  const s = Array.from(new Set(e.transmissionBranches));
  return s.length === 3 && s.every((i) => n.includes(i)) ? { branches: s, matchedConditions: [t] } : null;
}
function Ce(e, n, t) {
  const s = Array.from(new Set(e.transmissionBranches));
  return Fs(s, n) ? { branches: [...e.transmissionBranches], matchedConditions: [t] } : null;
}
const vs = [
  {
    id: "san-jiao",
    name: "三交卦",
    category: "三传支类",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "子午卯酉仲神全见于三传曰三交。",
    detect: (e) => _e(e, ["子", "午", "卯", "酉"], "三传各为子午卯酉四仲之一")
  },
  {
    id: "xuan-tai",
    name: "玄胎卦",
    category: "三传支类",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "寅申巳亥全在三传曰玄胎卦。",
    detect: (e) => _e(e, ["寅", "申", "巳", "亥"], "三传各为寅申巳亥四孟之一")
  },
  {
    id: "jia-se",
    name: "稼穑卦",
    category: "三传支类",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "辰戌丑未全在三传曰稼穑卦。",
    detect: (e) => _e(e, ["辰", "戌", "丑", "未"], "三传各为辰戌丑未四季之一")
  },
  {
    id: "qu-zhi",
    name: "曲直卦",
    category: "三合成局",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "三传亥卯未曰曲直卦。",
    detect: (e) => Ce(e, ["亥", "卯", "未"], "三传亥卯未全")
  },
  {
    id: "cong-ge",
    name: "从革卦",
    category: "三合成局",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "三传巳酉丑全者曰从革卦。",
    detect: (e) => Ce(e, ["巳", "酉", "丑"], "三传巳酉丑全")
  },
  {
    id: "yan-shang",
    name: "炎上卦",
    category: "三合成局",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "三传寅午戌全者曰炎上卦。",
    detect: (e) => Ce(e, ["寅", "午", "戌"], "三传寅午戌全")
  },
  {
    id: "run-xia",
    name: "润下卦",
    category: "三合成局",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "三传申子辰全者曰润下卦。",
    detect: (e) => Ce(e, ["申", "子", "辰"], "三传申子辰全")
  },
  {
    id: "long-de",
    name: "龙德课",
    category: "岁将贵人",
    sourceTitle: "《六壬大全》卷七·课经集一·龙德课",
    sourceUrl: As,
    sourceQuote: `凡太岁月将乘贵人发用，为龙德课。
如太岁乘贵人发用，传中见月将亦是。`,
    detect(e) {
      const n = e.transmissionBranches[0], t = !!n && n === e.yearBranch && n === e.noblemanBranch, s = !!e.monthLeader && e.transmissionBranches.includes(e.monthLeader);
      return t && (n === e.monthLeader || s) ? {
        branches: [n, e.monthLeader],
        matchedConditions: [
          n === e.monthLeader ? `初传${n}同时为太岁、月将并乘贵人` : `太岁${n}乘贵人发用，月将${e.monthLeader}另见于三传`
        ]
      } : null;
    }
  },
  {
    id: "zhuo-lun",
    name: "斫轮卦",
    category: "发用临地",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "卯加申发用曰斫轮卦。",
    detect: (e) => e.transmissionBranches[0] === "卯" && e.initialGroundBranch === "申" ? { branches: ["卯", "申"], matchedConditions: ["初传卯加临地盘申发用"] } : null
  },
  {
    id: "zhu-yin",
    name: "铸印卦",
    category: "发用临地",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "戌加巳发用曰铸印卦。",
    detect: (e) => e.transmissionBranches[0] === "戌" && e.initialGroundBranch === "巳" ? { branches: ["戌", "巳"], matchedConditions: ["初传戌加临地盘巳发用"] } : null
  },
  {
    id: "gao-gai-cheng-xuan",
    name: "高盖乘轩卦",
    category: "三传支类",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "午卯子三传曰高盖乘轩卦。",
    detect: (e) => e.transmissionBranches.join("") === "午卯子" ? { branches: ["午", "卯", "子"], matchedConditions: ["三传依次为午、卯、子"] } : null
  },
  {
    id: "wu-lu",
    name: "无禄卦",
    category: "四课关系",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "凡四上克下曰无禄卦。",
    detect(e) {
      var n;
      return ((n = e.fourLessons) == null ? void 0 : n.length) === 4 && e.fourLessons.every((t) => le(t.upper, t.lower)) ? {
        branches: e.fourLessons.flatMap((t) => [t.upper, t.lower]),
        matchedConditions: ["四课均为上神克下位"]
      } : null;
    }
  },
  {
    id: "li-de",
    name: "励德卦",
    category: "贵人临地",
    sourceTitle: "《六壬指南》卷一·三传课体",
    sourceUrl: V,
    sourceQuote: "贵人当卯酉之上曰励德卦。",
    detect: (e) => e.noblemanGroundBranch && ["卯", "酉"].includes(e.noblemanGroundBranch) ? {
      branches: [e.noblemanGroundBranch],
      matchedConditions: [`贵人临地盘${e.noblemanGroundBranch}`]
    } : null
  },
  {
    id: "bi-kou",
    name: "闭口课",
    category: "闭口发用",
    sourceTitle: "《六壬大全》·闭口课",
    sourceUrl: "https://www.shidianguji.com/book/SK1599/chapter/1k1lqkvtq89hm",
    sourceQuote: "凡旬尾加旬首，或旬首乘玄武，或旬首位上神乘玄武，发用者，为闭口课。",
    detect(e) {
      if (!e.dayStem || !e.dayBranch) return null;
      const n = e.transmissionBranches[0];
      if (!n) return null;
      const t = `${e.dayStem}${e.dayBranch}`;
      let s;
      try {
        s = lt(t);
      } catch {
        return null;
      }
      const r = {
        甲子: "酉",
        甲戌: "未",
        甲申: "巳",
        甲午: "卯",
        甲辰: "丑",
        甲寅: "亥"
      }[s], a = s.charAt(1);
      return n === r && e.initialGroundBranch === a ? {
        branches: [n, a],
        matchedConditions: [`初传${n}为${s}旬尾，临地盘旬首${a}发用`]
      } : e.initialGod === "玄武" && n === a ? {
        branches: [n],
        matchedConditions: [`初传${n}为${s}旬首，乘玄武发用`]
      } : e.initialGod === "玄武" && e.initialGroundBranch === a ? {
        branches: [n, a],
        matchedConditions: [`初传${n}为地盘旬首${a}上神，乘玄武发用`]
      } : null;
    }
  }
];
function Cs(e) {
  return vs.flatMap((n) => {
    const t = n.detect(e);
    return t ? [
      {
        id: n.id,
        stableKey: `liuren:verified-guati:${n.id}`,
        name: n.name,
        category: n.category,
        branches: [...new Set(t.branches)],
        matchedConditions: t.matchedConditions,
        sourceTitle: n.sourceTitle,
        sourceUrl: n.sourceUrl,
        sourceQuote: n.sourceQuote
      }
    ] : [];
  });
}
function Es(e, n, t, s = []) {
  const i = t[0];
  if (!i)
    throw new Error("buildTransmissionDetail 需要至少包含初传信息。");
  const r = s.length ? `；古籍依据依次为：${s.map((a) => `${a.source}之${a.rule}（${a.summary}）`).join("；")}` : "";
  return `取传采用${e}，以${i.stage}${i.branch}为初传发用${r}。`;
}
function Is(e) {
  var t;
  const n = e.transmissions[0];
  return [
    {
      target: `初传${n.branch}乘${n.god}`,
      role: "发用主轴",
      level: "主证",
      evidence: [
        `${e.rule}取为初传`,
        `月令${n.seasonState}`,
        (t = n.dayRelation) != null ? t : Be(n.branch, e.dayBranch)
      ],
      limitations: n.isVoid ? ["初传空亡，主证需待填实"] : []
    },
    {
      target: `日干${e.dayStem}寄${e.dayStemResidence}`,
      role: "我方与求测者",
      level: "辅证",
      evidence: [
        "日干寄宫为我方定位",
        `一课${e.fourLessons[0].upper}临${e.fourLessons[0].lower}`
      ],
      limitations: []
    },
    {
      target: `日支${e.dayBranch}`,
      role: "所占之事与对方环境",
      level: "辅证",
      evidence: [
        `三课${e.fourLessons[2].upper}临${e.fourLessons[2].lower}`,
        "需与发用和三传同看"
      ],
      limitations: ["具体类神仍须按问题主题从明列盘面中选取"]
    }
  ];
}
function Ls(e) {
  const n = e.transmissions[0];
  return [
    `一级发用：先看初传${n.branch}${n.isVoid ? "空亡，待出空或冲实" : "不空，按月令旺衰、日支关系和事项类神核对发端条件"}`,
    `二级三传：${e.transmissions.map((t) => `${t.stage}${t.branch}（月令${t.seasonState}${t.isVoid ? "、空" : ""}）`).join("→")}`,
    `三级日月：以日支${e.dayBranch}、月支${e.monthBranch}对初传和类神的同支、冲合与旺衰作为触发条件`,
    "以问题期限、三传先后和现实触发条件核对应期"
  ];
}
function Bs(e, n, t) {
  const s = [], i = [
    "只定位神煞所在干支",
    "须核对是否入课、入传或临干支",
    "不得单项定吉凶"
  ], r = (x) => {
    const { source: O, ...L } = x;
    s.push({ ...L, sources: [O], limitations: [...i] });
  }, a = Me(n);
  a && r({
    name: "支马",
    target: a,
    targetType: "地支",
    category: "十二地支神煞",
    basis: "日支",
    input: n,
    rule: "日支所属三合局取支马：申子辰寅、亥卯未巳、寅午戌申、巳酉丑亥",
    source: "《六壬大全》卷一“十二地支神煞”支马表"
  });
  const u = Me(e);
  u && r({
    name: "驿马",
    target: u,
    targetType: "地支",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "按逐月神煞表取驿马：寅午戌月申、亥卯未月巳、申子辰月寅、巳酉丑月亥",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const c = {
    子: "巳",
    申: "巳",
    辰: "巳",
    亥: "申",
    卯: "申",
    未: "申",
    寅: "亥",
    午: "亥",
    戌: "亥",
    巳: "寅",
    酉: "寅",
    丑: "寅"
  }[e];
  c && r({
    name: "劫煞",
    target: c,
    targetType: "地支",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "按逐月神煞表取劫煞：寅午戌月亥、亥卯未月申、申子辰月巳、巳酉丑月寅",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const A = {
    子: "亥",
    申: "亥",
    辰: "亥",
    亥: "寅",
    卯: "寅",
    未: "寅",
    寅: "巳",
    午: "巳",
    戌: "巳",
    巳: "申",
    酉: "申",
    丑: "申"
  }[e];
  A && r({
    name: "亡神",
    target: A,
    targetType: "地支",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "按逐月神煞表取亡神：寅午戌月巳、亥卯未月寅、申子辰月亥、巳酉丑月申",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const y = {
    寅: "卯",
    午: "卯",
    戌: "卯",
    亥: "子",
    卯: "子",
    未: "子",
    申: "酉",
    子: "酉",
    辰: "酉",
    巳: "午",
    酉: "午",
    丑: "午"
  }[e];
  y && r({
    name: "咸池",
    target: y,
    targetType: "地支",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "按逐月神煞表取咸池：寅午戌月卯、亥卯未月子、申子辰月酉、巳酉丑月午",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const l = {
    寅: "酉",
    申: "酉",
    巳: "酉",
    亥: "酉",
    子: "巳",
    卯: "巳",
    午: "巳",
    酉: "巳",
    辰: "丑",
    戌: "丑",
    丑: "丑",
    未: "丑"
  }[e];
  l && r({
    name: "破碎",
    target: l,
    targetType: "地支",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "月建四孟在酉、四仲在巳、四季在丑",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const T = j.findIndex((x) => x === n);
  if (T >= 0) {
    const x = j[(T + 1) % j.length], O = j[(T + 7) % j.length];
    r({
      name: "天罗",
      target: x,
      targetType: "地支",
      category: "罗网神煞",
      basis: "日支",
      input: n,
      rule: "日前一支为天罗",
      source: "《六壬大全》卷七“天罗地网卦”"
    }), r({
      name: "地网",
      target: O,
      targetType: "地支",
      category: "罗网神煞",
      basis: "日支",
      input: n,
      rule: "天罗对冲之支为地网",
      source: "《六壬大全》卷七“天罗地网卦”"
    });
  }
  const m = {
    寅: "丁",
    卯: "申",
    辰: "壬",
    巳: "辛",
    午: "亥",
    未: "甲",
    申: "癸",
    酉: "寅",
    戌: "丙",
    亥: "乙",
    子: "巳",
    丑: "庚"
  }[e];
  m && r({
    name: "天德",
    target: m,
    targetType: j.includes(m) ? "地支" : "天干",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "按十二月天德表定位",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const w = {
    寅: "丙",
    午: "丙",
    戌: "丙",
    申: "壬",
    子: "壬",
    辰: "壬",
    亥: "甲",
    卯: "甲",
    未: "甲",
    巳: "庚",
    酉: "庚",
    丑: "庚"
  }[e];
  w && r({
    name: "月德",
    target: w,
    targetType: "天干",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "寅午戌月丙、申子辰月壬、亥卯未月甲、巳酉丑月庚",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const h = {
    寅: "午",
    卯: "申",
    辰: "戌",
    巳: "子",
    午: "寅",
    未: "辰",
    申: "午",
    酉: "申",
    戌: "戌",
    亥: "子",
    子: "寅",
    丑: "辰"
  }[e];
  h && r({
    name: "天马",
    target: h,
    targetType: "地支",
    category: "逐月神煞",
    basis: "月建",
    input: e,
    rule: "正月午起，逐月顺行两支",
    source: "《六壬大全》卷一“逐月神煞”表"
  });
  const f = {
    甲: "寅",
    己: "寅",
    乙: "申",
    庚: "申",
    丙: "巳",
    辛: "巳",
    丁: "亥",
    壬: "亥",
    戊: "巳",
    癸: "巳"
  }[t];
  f && r({
    name: "日德",
    target: f,
    targetType: "地支",
    category: "十天干神煞",
    basis: "日干",
    input: t,
    rule: "甲己寅、乙庚申、丙辛巳、丁壬亥、戊癸巳",
    source: "《六壬大全》卷一“十天干神煞”日德表"
  });
  const B = {
    甲: "寅",
    乙: "卯",
    丙: "巳",
    丁: "午",
    戊: "巳",
    己: "午",
    庚: "申",
    辛: "酉",
    壬: "亥",
    癸: "子"
  }[t];
  return B && r({
    name: "日禄",
    target: B,
    targetType: "地支",
    category: "十天干神煞",
    basis: "日干",
    input: t,
    rule: "甲寅、乙卯、丙戊巳、丁己午、庚申、辛酉、壬亥、癸子",
    source: "《六壬大全》卷一“十天干神煞”日禄表"
  }), s;
}
function ks(e, n, t) {
  var S, R;
  const s = (S = t == null ? void 0 : t.guiRenTable) != null ? S : "jia-wu-geng-chou-wei", i = qe(e), r = n ? qe(n) : i, { timestamp: a, timezoneOffsetMinutes: u } = i, o = { ...i.ganzhi, year: r.ganzhi.year, month: r.ganzhi.month }, c = o.day.charAt(0), d = o.day.charAt(1), A = o.hour.charAt(0), p = o.hour.charAt(1), y = mn.has(p) ? "昼占" : "夜占", $ = (R = n == null ? void 0 : n.getTime()) != null ? R : a, l = jn($), T = Tn(c, y, s), E = cn(o.day), m = mt({
    monthLeader: l,
    divinationBranch: p,
    noblemanBranch: T,
    dayNight: y
  }), b = ee(m, T), w = Sn(c), F = is({
    heavenlyPlate: m,
    dayStem: c,
    dayBranch: d,
    dayStemResidence: w,
    xunKong: E
  }), h = ys(F, {
    dayStem: c,
    dayBranch: d,
    dayStemResidence: w,
    hourStem: A,
    hourBranch: p,
    heavenlyPlate: m
  }), I = h.initial;
  let f, g;
  if (h.branches) {
    if (h.branches.length !== 3 || h.branches[0] !== I)
      throw new Error(`${h.rule}返回的三传结构不完整或与初传不一致。`);
    [, f, g] = h.branches;
  } else
    f = q(m, I), g = q(m, f);
  const B = bs(I, f, g, h.rule), x = [I, f, g], O = ["初传", "中传", "末传"], L = x.map((N, v) => {
    const C = je(m, N), G = v === 0 ? F[0].lower : x[v - 1], ie = Be(N, G), ye = Q(N);
    return {
      stage: O[v],
      branch: N,
      god: C.god,
      relation: ie,
      note: Ss(O[v], ie),
      wuxing: ye,
      seasonState: On(ye, o.month.charAt(1)),
      isVoid: E.includes(N),
      dayRelation: Be(N, d)
    };
  }), _ = Ts(h.rule), Z = Es(
    h.rule,
    B,
    L,
    _
  ), U = [
    `${L[0].god}发用`,
    h.tag,
    L.some((N) => E.includes(N.branch)) ? "空亡入传" : "传不逢空",
    ws(B)
  ], Se = je(m, I).under, W = Cs({
    transmissionBranches: x,
    initialGroundBranch: Se,
    initialGod: L[0].god,
    yearBranch: o.year.charAt(1),
    monthBranch: o.month.charAt(1),
    monthLeader: l,
    noblemanBranch: T,
    noblemanGroundBranch: b,
    fourLessons: F,
    dayStem: c,
    dayBranch: d
  }), ne = W.map((N) => N.name);
  U.push(...ne);
  const pe = `四课源于日干寄宫${w}与日支${d}，关系呈${F.map((N) => N.relation).join("、")}，重点先看${h.tag}落点。`, he = `三传${B}，主线依次为${L.map((N) => `${N.stage}${N.branch}`).join(" → ")}。`, D = Bs(
    o.month.charAt(1),
    o.day.charAt(1),
    o.day.charAt(0)
  ), J = D.map((N) => `${N.name}在${N.target}`), me = Is({
    rule: h.rule,
    transmissions: L,
    dayStem: c,
    dayStemResidence: w,
    dayBranch: d,
    fourLessons: F
  }), te = Ls({
    transmissions: L,
    dayBranch: d,
    monthBranch: o.month.charAt(1)
  }), se = L.reduce((N, v) => {
    const C = dt[v.god];
    return C && (N[v.god] = {
      wuxing: C.wuxing,
      yinYang: C.yinYang,
      category: C.category,
      description: C.description
    }), N;
  }, {});
  return {
    ganzhi: o,
    timestamp: a,
    timezoneOffsetMinutes: u,
    ...n ? { termReferenceTimestamp: $ } : {},
    ...s === "jia-yang-wu-geng-niu" ? { guiRenTable: s } : {},
    dayNight: y,
    monthLeader: l,
    divinationBranch: p,
    noblemanBranch: T,
    noblemanGroundBranch: b,
    xunKong: E,
    transmissionRule: h.rule,
    ordinaryTransmissionAdjudication: h.ordinaryAdjudication,
    transmissionPattern: B,
    transmissionDetail: Z,
    earthlyPlate: [...j],
    dayStemResidence: w,
    heavenlyPlate: m,
    fourLessons: F,
    threeTransmissions: L,
    patternTags: U,
    classicalRules: _,
    lessonSummary: `${pe} 当前节气为${Un($)}。`,
    transmissionSummary: he,
    guaTi: ne,
    guaTiFacts: W,
    shenShaSummary: J,
    shenShaFacts: D,
    tianJiangProps: se,
    focusEvidence: me,
    timingEvidence: te
  };
}
const xs = {
  general: ["贵人", "青龙", "白虎", "朱雀", "六合", "玄武"],
  ganqing: ["天后", "六合", "青龙"],
  shiye: ["贵人", "朱雀", "青龙"],
  caifu: ["青龙", "太常", "天空"]
};
function Rs(e, n) {
  const t = e.heavenlyPlate.filter((o) => o.god === n), s = e.fourLessons.filter((o) => o.god === n), i = e.threeTransmissions.filter((o) => o.god === n), r = t.length ? t.map((o) => `天盘${o.branch}下临地盘${o.under}`).join("、") : "未见", a = s.length ? s.map(
    (o) => `${o.name}${o.upper}临${o.lower}${o.relation ? `（${o.relation}）` : ""}`
  ).join("、") : "未见", u = i.length ? i.map((o) => {
    const c = [
      o.seasonState ? `月令${o.seasonState}` : "",
      typeof o.isVoid == "boolean" ? o.isVoid ? "旬空" : "不逢旬空" : "",
      o.dayRelation || ""
    ].filter(Boolean);
    return `${o.stage}${o.branch}${c.length ? `（${c.join("、")}）` : ""}`;
  }).join("、") : "未见";
  return `${n}：天地盘${r}；四课命中${a}；三传命中${u}`;
}
function Ns(e, n) {
  const t = {
    general: "通用",
    ganqing: "感情关系",
    shiye: "事业工作",
    caifu: "财富财运"
  }, s = {
    general: "类神：日干为我、日支为事；三传看发端、转折和归结",
    ganqing: "类神：感情看天后、六合、青龙；日干为我、日支为关系",
    shiye: "类神：事业看贵人、朱雀、青龙；日干为我、日支为事务",
    caifu: "类神：财运看青龙、太常、天空；日干为我、日支为财源或交易"
  }, i = {
    general: "候选角色核对：先以日干（干阳一课、干阴二课）观求测者自身，以日支（支阳三课、支阴四课）观所谋事项或环境，再参核常用核心天将在天地盘、四课、三传中的落位",
    ganqing: "候选角色核对：先以日干与日支分别参照我方和关系事项，再逐项核对天后、六合、青龙在天地盘、四课、三传中的实际位置及乘支旺衰、空亡",
    shiye: "候选角色核对：先按问题确认求测者、岗位或事务对象，再逐项核对贵人、朱雀、青龙在天地盘、四课、三传中的实际位置及乘支旺衰、空亡",
    caifu: "候选角色核对：先按问题确认收益、财源或交易对象，再逐项核对青龙、太常、天空在天地盘、四课、三传中的实际位置及乘支旺衰、空亡"
  }, r = Object.hasOwn(t, e) ? e : "general", a = xs[r].map((u) => Rs(n, u)).join("；");
  return `${t[r]}；${s[r]}；${i[r]}；事项类神盘面定位：${a}；初传保持发用结构，事项类神按上述盘面定位与三传条件合看`;
}
const _s = { keti: { label: "课体法", category: "断法", task: "以四课、发用、取传规则、三传结构和课体为主线，说明事情的发端、转折与归结。", basis: "《大六壬大全》《御定六壬直指》的四课三传与课体资料。" }, bifafu: { label: "《毕法赋》法", category: "断法", task: "依据盘面实际成立的课传关系，对照《毕法赋》法则提炼主要矛盾、助力和阻力。", basis: "《毕法赋》及《六壬指南》的课传判断资料。" }, leishen: { label: "类神神将法", category: "断法", task: "围绕问题选取类神，结合类神在四课三传中的旺衰、空亡、天将和前后传递形成判断。", basis: "《大六壬大全》《六壬指南》的类神、天将与旺衰资料。" } }, Ms = [{ id: "liuren-generals-and-relations", book: "六壬大全", chapter: "天将总论", summary: "篇中说明壬课以天地盘布贵神，天将随盘运转；断吉凶须合看天盘乘神与日干、所加地盘神之间的生克旺衰。", application: "适用于已给出天地盘、日辰、四课三传与天将的大六壬盘；围绕所问事项合看乘神与日干、所加地盘神的关系。", sourceUrl: "https://www.shidianguji.com/book/SK1599/chapter/1k1lqkhebd2cy", textType: "summary" }, { id: "liuren-nine-methods-transmissions", book: "六壬大全", chapter: "卷一·起例·九宗门取传法", summary: "四课有下贼上先取之，无下贼时取上克下；多处相克时依日干阴阳比用与涉害确定发用，其他课式依各法取传。", application: "适用于已定月将加时、天地盘与四课的壬课；依本次取传条件核对初、中、末传，再合参天将与日辰。", sourceUrl: "https://zh.wikisource.org/zh-hans/%E5%85%AD%E5%A3%AC%E5%A4%A7%E5%85%A8/1", textType: "summary" }], sn = {
  schools: _s,
  classics: Ms
}, xn = {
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
}, Rn = {
  甲: "寅",
  乙: "申",
  丙: "巳",
  戊: "巳",
  丁: "亥",
  己: "寅",
  庚: "申",
  辛: "巳",
  壬: "亥",
  癸: "巳"
}, Pe = {
  申: "寅",
  子: "寅",
  辰: "寅",
  寅: "申",
  午: "申",
  戌: "申",
  巳: "亥",
  酉: "亥",
  丑: "亥",
  亥: "巳",
  卯: "巳",
  未: "巳"
};
function js(e) {
  var A, p;
  const n = (A = e.ganzhi.day[0]) != null ? A : "", t = (p = e.ganzhi.day[1]) != null ? p : "", s = Ge(n), i = Q(t), r = s === i ? "干支比和（人宅同气、主客相应）" : P(s, i) ? "干生支（我生事/人生宅，主我方主动投入或耗力就事）" : P(i, s) ? "支生干（事生我/宅生人，主得环境或事项生扶助益）" : K(s, i) ? "干克支（我克事/人克宅，主我方主动进取掌控）" : "支克干（事克我/宅克人，主受客观境遇或对方牵制）", a = e.fourLessons[0], u = e.fourLessons[2];
  let o = "";
  if (a && u) {
    const y = Q(a.upper), $ = Q(u.upper), T = [y === $ ? "干上支上比和" : P(y, $) ? "干上生支上" : P($, y) ? "支上生干上" : K(y, $) ? "干上克支上" : "支上克干上"];
    un(a.upper, u.upper) && T.push("干支上神六合"), Ee(a.upper, u.upper) && T.push("干支上神六冲"), ln(a.upper, u.upper) && T.push("干支上神相刑"), o = `干支四课交涉：${r}；干上${a.upper}（乘${a.god}）与支上${u.upper}（乘${u.god}）为${T.join("、")}。`;
  }
  const c = (y, $) => {
    var w, F, h;
    if (!$) return "";
    const l = e.heavenlyPlate.find((I) => I.branch === $), T = e.fourLessons.filter((I) => I.upper === $).map((I) => I.name), E = e.threeTransmissions.filter((I) => I.branch === $).map((I) => I.stage), m = (w = e.xunKong) != null && w.includes($) ? "，旬空" : "", b = [...T, ...E];
    return `${y}${$}（天盘临地盘${(F = l == null ? void 0 : l.under) != null ? F : "?"}乘${(h = l == null ? void 0 : l.god) != null ? h : "?"}${b.length ? `，入${b.join("/")}` : ""}${m}）`;
  }, d = [
    c("日禄", xn[n]),
    c("日德", Rn[n]),
    c("驿马", Pe[t])
  ].filter(Boolean);
  return [
    o,
    d.length ? `禄德马落位：${d.join("；")}。` : ""
  ].filter(Boolean).join(`
`);
}
function rn(e, n) {
  return e === n ? "比和" : P(e, n) ? "生" : P(n, e) ? "被生" : K(e, n) ? "克" : "被克";
}
function be(e) {
  return e === "旺" || e === "相";
}
function Os(e) {
  var te, se, ge, S, R, N;
  const n = (te = e.ganzhi.day[0]) != null ? te : "", t = (se = e.ganzhi.day[1]) != null ? se : "", s = (ge = e.ganzhi.month[1]) != null ? ge : "", i = Ge(n), r = Q(t), a = i === r ? "干支比和" : P(i, r) ? "干生支" : P(r, i) ? "支生干" : K(i, r) ? "干克支" : "支克干", u = e.fourLessons[0], o = e.fourLessons[2];
  let c = "";
  if (u && o) {
    const v = Q(u.upper), C = Q(o.upper), G = v === C ? "干上支上比和" : P(v, C) ? "干上生支上" : P(C, v) ? "支上生干上" : K(v, C) ? "干上克支上" : "支上克干上", ie = [
      un(u.upper, o.upper) ? "六合" : "",
      Ee(u.upper, o.upper) ? "六冲" : "",
      ln(u.upper, o.upper) ? "相刑" : ""
    ].filter(Boolean);
    c = `；干上${u.upper}与支上${o.upper}呈${G}${ie.length ? `兼${ie.join("、")}` : ""}`;
  }
  const d = (S = e.guaTi) != null && S.length ? `，兼见课体：${e.guaTi.join("、")}` : "", A = `- 课体与干支体用格局：${e.transmissionRule}（传式：${e.transmissionPattern}）${d}；日干支呈${a}${c}。`, [p, y, $] = e.threeTransmissions, l = (v) => {
    var C;
    return v ? (C = v.wuxing) != null ? C : Q(v.branch) : "";
  }, T = l(p), E = l(y), m = l($), b = e.threeTransmissions.map(
    (v) => {
      var C;
      return `${v.stage}${v.branch}${l(v)}（月令${(C = v.seasonState) != null ? C : "未知"}${v.isVoid ? "、旬空" : ""}，乘${v.god}）`;
    }
  ), w = T && E ? rn(T, E) : "比和", F = E && m ? rn(E, m) : "比和", h = (v, C, G) => G === "生" ? `${v}生${C}` : G === "被生" ? `${C}生${v}` : G === "克" ? `${v}克${C}` : G === "被克" ? `${C}克${v}` : `${v}${C}比和`, I = p && y && $ ? `${h("初传", "中传", w)}、${h("中传", "末传", F)}` : "", f = be(p == null ? void 0 : p.seasonState) && !(p != null && p.isVoid), g = be(y == null ? void 0 : y.seasonState) && !(y != null && y.isVoid), B = be($ == null ? void 0 : $.seasonState) && !($ != null && $.isVoid), x = T ? P(T, i) || T === i : !1, O = T ? K(T, i) : !1, L = m ? P(m, i) || m === i : !1, _ = m ? K(m, i) : !1, Z = (w === "生" || w === "比和") && (F === "生" || F === "比和");
  let U;
  p != null && p.isVoid && ($ != null && $.isVoid) ? U = "空亡待填（初末俱空，发端与归宿均待出空填实）" : p != null && p.isVoid && (g || B) ? U = "空亡待填兼先阻后通（初传落空，中末传旺相不空接续）" : $ != null && $.isVoid && f ? U = "先顺后折兼空亡待填（初传旺实而末传落空，尾段虚浮待填）" : p != null && p.isVoid || y != null && y.isVoid || $ != null && $.isVoid ? U = `空亡待填（${e.threeTransmissions.filter((C) => C.isVoid).map((C) => C.stage).join("、")}逢旬空，须待出空或冲实）` : Z && f && B && !_ ? U = "顺生递进（三传生比相续且月令旺相不空）" : (!f || O) && (B || L || F === "生") ? U = "先阻后通（初段受制或休囚，中末段转旺或得生扶归结）" : (f || x) && (!B || _ || F === "被克") ? U = "先顺后折（初段起势有力，末段转休囚、受克或克干）" : e.transmissionPattern === "伏吟" ? U = "伏吟滞缓（天地盘同位，三传以刑冲推进，节奏迟滞）" : e.transmissionPattern === "反吟" ? U = "反吟往复（天地盘对冲，进退反复）" : U = "递传互制（三传旺衰与生克交错，须按阶段分段核验）";
  const Se = `- 三传阶段演变与生克链：${b.join(" → ")}；生克走向：${I}；阶段定性：${U}。`, W = [];
  if (p && (p.isVoid || !be(p.seasonState))) {
    const v = [y, $].filter((C) => !!C).filter((C) => {
      const G = l(C);
      return !C.isVoid && be(C.seasonState) && (P(G, T) || P(G, i) || G === i);
    });
    v.length ? W.push(
      `初传${p.branch}${p.isVoid ? "落空" : `月令${p.seasonState}`}，但${v.map((C) => `${C.stage}${C.branch}（月令${C.seasonState}）`).join("、")}旺相不空形成救应`
    ) : B || W.push(
      `初传${p.branch}${p.isVoid ? "落空" : `月令${p.seasonState}`}且末传${(R = $ == null ? void 0 : $.branch) != null ? R : ""}亦无旺相实气救应，推进阻力偏重`
    );
  }
  const ne = [
    { label: "日禄", branch: xn[n] },
    { label: "日德", branch: Rn[n] },
    { label: "驿马", branch: Pe[t] }
  ];
  for (const v of ne) {
    if (!v.branch) continue;
    const C = e.heavenlyPlate.find((Y) => Y.branch === v.branch), G = e.fourLessons.filter((Y) => Y.upper === v.branch).map((Y) => Y.name), ie = e.threeTransmissions.filter((Y) => Y.branch === v.branch).map((Y) => Y.stage), ye = [...G, ...ie], re = [];
    if ((N = e.xunKong) != null && N.includes(v.branch) && re.push("落旬空"), s && Ee(v.branch, s) && re.push("逢月破"), t && Ee(v.branch, t) && re.push("受日冲"), C) {
      const Y = Q(C.branch), ke = Q(C.under);
      K(ke, Y) && re.push(`临地盘${C.under}受下贼克`);
    }
    if (ye.length || re.length) {
      const Y = ye.length ? `入${ye.join("/")}` : "未入课传", ke = re.length ? `见${re.join("、")}` : "不空不破且无下贼";
      W.push(`${v.label}${v.branch}（${Y}，${ke}）`);
    }
  }
  const pe = `- 关键制衡因子：${W.length ? W.join("；") : "三传无空亡破损，禄德马未见明显冲克空亡"}。`, he = {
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
  }, D = [];
  p != null && p.isVoid ? D.push(`初传${p.branch}空亡→待${p.branch}（填实）或${he[p.branch]}（冲空）`) : p && D.push(`发端看初传${p.branch}值/合之期`), $ != null && $.isVoid ? D.push(`末传${$.branch}空亡→归宿待${$.branch}出空填实`) : $ && $.branch !== (p == null ? void 0 : p.branch) && D.push(`收尾归宿看末传${$.branch}`);
  const J = Pe[t];
  J && e.threeTransmissions.some((v) => v.branch === J) && D.push(`驿马${J}入传，应期偏快`);
  const me = D.length ? `- 应期地支候选窗：${D.join("；")}。` : "";
  return [A, Se, pe, me].filter(Boolean).join(`
`);
}
async function ze(e, n, t) {
  const s = n === void 0 ? void 0 : (await import("./true-solar-B98BZutj.js")).trueSolarTime(e, n), i = ks(s ? new Date(s.effectiveTimestamp) : e, s ? e : void 0, { guiRenTable: t });
  return s && (i.timeContext = { standard: "true-solar", longitude: s.longitude, referenceTimestamp: e.getTime(), longitudeCorrectionMinutes: s.longitudeCorrectionMinutes, equationOfTimeMinutes: s.equationOfTimeMinutes, totalCorrectionMinutes: s.totalCorrectionMinutes }), { ...i, evidenceAnalysis: Xt(i) };
}
const Us = {
  caifu: { label: "求财投资", generals: ["青龙", "太常"], tip: "重看妻财爻、青龙所乘及日干支生财旺衰" },
  shiye: { label: "事业职场", generals: ["青龙", "太常", "贵人"], tip: "重看官鬼爻、太常/贵人与驿马动向" },
  ganqing: { label: "感情婚恋", generals: ["六合", "天后"], tip: "重看干支生合刑冲、六合（媒介）与天后（女方）" },
  guaishen: { label: "健康疾厄", generals: ["白虎", "腾蛇"], tip: "重看白虎鬼爻、天医及子孙救神是否入传" },
  lost: { label: "失物寻人", generals: ["玄武", "六合"], tip: "重看玄武落宫方向与妻财爻是否空亡/被克" },
  travel: { label: "出行迁移", generals: ["青龙", "白虎"], tip: "重看干上神、驿马与初末传顺逆阻滞" },
  litigation: { label: "官非纠纷", generals: ["朱雀", "勾陈", "贵人"], tip: "重看朱雀文书、勾陈争执与贵人偏向（生干/生支）" },
  house: { label: "家宅安居", generals: ["太常", "六合"], tip: "重看支上神（宅）与干上神（人）的生克关系" },
  academic: { label: "考试学业", generals: ["朱雀", "贵人", "青龙"], tip: "重看父母印绶、朱雀文书与贵人扶持" }
};
function Ks(e, n) {
  var r;
  const t = qn(e), s = Us[t.inferredTopic];
  if (!s) return "";
  const i = [];
  for (const a of s.generals) {
    const u = n.threeTransmissions.find((c) => c.god === a);
    if (u) {
      i.push(`${a}乘${u.branch}入${u.stage}${u.isVoid ? "（旬空）" : ""}`);
      continue;
    }
    const o = n.heavenlyPlate.find((c) => c.god === a);
    o && i.push(`${a}乘${o.branch}临地盘${o.under}${(r = n.xunKong) != null && r.includes(o.branch) ? "（旬空）" : ""}`);
  }
  return i.length ? `- 问事类神自动定位（${s.label}）：${i.join("；")}（${s.tip}）。` : "";
}
function Ve(e, n, t, s) {
  var w, F, h, I, f;
  const i = e.evidenceAnalysis, r = Kn("liuren", t), a = Pn(t == null ? void 0 : t.schools, sn.schools), u = Gn(Hn(e, t == null ? void 0 : t.schools)), o = t != null && t.includeClassics ? sn.classics.map((g) => `《${g.book}》·${g.chapter}：${g.summary}
适用条件：${g.application}`).join(`
`) : "", c = t != null && t.includeClassics ? Yn(
    tt({
      transmissionRule: e.transmissionRule,
      generals: [
        ...e.threeTransmissions.map((g) => g.god),
        ...e.fourLessons.map((g) => g.god)
      ],
      lessonPatterns: [
        ...(w = e.guaTi) != null ? w : [],
        ...(F = e.patternTags) != null ? F : [],
        ...e.transmissionPattern ? [e.transmissionPattern] : []
      ]
    }),
    "典籍片段"
  ) : "", d = i.traditionalFacts.filter((g) => g.kind !== "神煞"), A = i.traditionalFacts.filter((g) => g.kind === "神煞"), p = (g) => `${g.promptText}${g.originalText && !g.promptText.includes(g.originalText) ? `；参考资料：${g.originalText}` : ""}`, y = () => {
    if (!d.length) return "";
    const g = [], B = [];
    for (const x of d) {
      if (!(t != null && t.includeClassics) && x.kind === "天将乘神") continue;
      const O = /^盘面命中“([^”]+)”结构标签。$/u.exec(x.promptText);
      O ? g.push(O[1]) : x.kind === "天将属性" && x.name && !x.promptText.startsWith(x.name) ? B.push(`${x.name}：${x.promptText}`) : B.push(t != null && t.includeClassics ? p(x) : x.promptText);
    }
    return [
      g.length ? `结构标签：${g.join("、")}。` : "",
      ...B
    ].filter(Boolean).join(`
`);
  }, $ = !!(t != null && t.includeClassics) || !/^(?:元首|重审)/u.test((h = e.transmissionRule) != null ? h : ""), l = [
    i.plateFacts.slice(0, 6).join("；"),
    i.plateFacts.slice(6, 12).join("；")
  ].filter(Boolean).join(`
`), T = i.timingFacts.filter((g) => g.type !== "期限边界").map((g) => g.promptText), E = zn(
    n,
    e.timestamp,
    e.heavenlyPlate,
    (I = e.xunKong) != null ? I : []
  ), m = Vn("liuren", e, n);
  return { text: [
    `【传统依据】
按月将加时排天地盘，以四课定取传规则、三传和类神；课体、天将、神煞与应期只结合实际课盘使用。`,
    m.length ? `【局势要点】
${m.join(`
`)}` : "",
    E,
    e.timeContext ? `【时间】
实际起课：${new Date(e.timeContext.referenceTimestamp).toISOString()}；真太阳时钟表：${new Date(e.timestamp + 8 * 36e5).toISOString().slice(0, 19)}（北京时间钟表口径）；经度 ${e.timeContext.longitude}°，经度修正 ${e.timeContext.longitudeCorrectionMinutes.toFixed(3)} 分钟，均时差 ${e.timeContext.equationOfTimeMinutes.toFixed(3)} 分钟。节气、年月及月将依据实际起课时刻，日时依据真太阳时；提示词时间：${s}。` : `【时间】
起课：${new Date(e.timestamp).toISOString()}；历法时区 UTC+08:00；提示词时间：${s}。`,
    `【起课】
${i.calculationFacts.join("；")}`,
    `【天地盘】
${l}`,
    `【四课取传】
${i.lessons.map((g) => g.promptText).join("；")}
${js(e)}
${i.transmissionRuleFact.promptText}${$ ? `
${i.ordinaryTransmissionAdjudicationFact.promptText}` : ""}`,
    `【三传与推进】
${i.transmissions.map((g) => g.promptText).join(`
`)}`,
    `【课传组合与干支制衡关系】
${[Os(e), Ks(n, e)].filter(Boolean).join(`
`)}`,
    i.counterEvidenceFacts.length ? `【反证】
${i.counterEvidenceFacts.map((g) => g.promptText).join("；")}` : "",
    T.length ? `【应期条件】
${T.join("；")}` : "",
    i.focusFacts.length ? `【类神焦点】
${i.focusFacts.map((g) => g.promptText).join(`
`)}` : "",
    A.length ? `【神煞】
${t != null && t.includeClassics ? A.map(p).join(`
`) : A.map((g) => g.originalText || g.promptText).join("、")}` : "",
    d.length ? `【课体及传统规则】
${y()}` : "",
    `【断课模板】
${Ns((f = t == null ? void 0 : t.liurenTemplate) != null ? f : "general", e)}`,
    r ? `【解读选择】
${r.section}` : "",
    a,
    u,
    o ? `【经典依据】
${o}` : "",
    c,
    `【任务】
围绕问题核对天地盘、四课发用和三传推进，依据选定模板定位事项类神；列出支持、反证、成立条件与边界限制。${r ? `
${r.task}` : ""}
应期、课体及神煞只作条件性传统取象，不换算唯一日期或事件保证。`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
function Ps(e) {
  const { timestamp: n, termReferenceTimestamp: t, timeContext: s, evidenceAnalysis: i, ...r } = e;
  return JSON.stringify(r);
}
async function Nn(e, n = {}) {
  const { start: t, end: s } = Wn(e, "大六壬"), i = n.timeStandard === "true-solar" ? n.longitude : void 0, r = n.guiRenTable, u = (await Qn({ start: t, end: s }, n, {
    label: "大六壬",
    calculate: (o) => ze(new Date(o), i, r),
    fingerprint: Ps,
    check: (o) => Xn(e.pillars, o.ganzhi, "大六壬")
  })).map(({ startTimestamp: o, endTimestamp: c, endExclusive: d, first: A }) => ({ startTimestamp: o, endTimestamp: c, endExclusive: d, data: A }));
  return { kind: "range", input: { range: e, liuren: n }, source: { startTimestamp: t, endTimestamp: s, endExclusive: !0, timezone: "UTC+08:00" }, status: u.length === 1 ? "stable" : "conditional", branches: u };
}
function _n(e, n, t, s) {
  const i = (o) => `${new Date(o + 288e5).toISOString().slice(0, 19).replace("T", " ")}（北京时间）`, r = e.branches.map((o, c) => `【分支 ${c + 1}】
${i(o.startTimestamp)} 至 ${i(o.endTimestamp)}（起点含、终点不含）；以下课盘时间为该分支起点的代表时刻。
${Ve(o.data, n, t, s).text}`), a = e.input.liuren.timeStandard === "true-solar" ? `真太阳时（经度 ${e.input.liuren.longitude}°）` : "北京时间";
  return { text: [
    `【时间范围】
${i(e.source.startTimestamp)} 至 ${i(e.source.endTimestamp)}（起点含、终点不含）；按${a}计算日时，按实际起课时刻计算节气与月将。`,
    ...r,
    `【范围任务】
分别比较各分支的共同点和差异，结论须标明适用时间段；不能把某一分支起点当作确定起课时刻。`
  ].join(`

`) };
}
function on(e) {
  return { ...e, branches: e.branches.map((n) => {
    const { evidenceAnalysis: t, ...s } = n.data;
    return { ...n, data: s };
  }) };
}
async function Ws(e, n, t) {
  if (!e || typeof e != "object" || !n.range) throw new Error("大六壬范围结果缺少有效区间。");
  const s = e;
  if (s.kind !== "range" || !s.input || !Array.isArray(s.branches)) throw new Error("大六壬范围结果缺少原始输入或分支。");
  const i = await Nn(n.range, n.liuren);
  if (!dn(on(s), on(i))) throw new Error("大六壬范围结果与原始输入不一致。");
  return _n(i, n.question, n.prompt, t);
}
async function Qs(e, n) {
  var i, r, a;
  if (e.range) {
    const u = await Nn(e.range, e.liuren);
    return {
      data: u,
      summary: { title: "大六壬范围起课", tags: [u.status === "stable" ? "课盘稳定" : "条件分支", `${u.branches.length} 段`], lines: u.branches.map((o, c) => `分支 ${c + 1}：${new Date(o.startTimestamp).toISOString()} 至 ${new Date(o.endTimestamp).toISOString()}（终点不含）；月将${o.data.monthLeader}，发用${o.data.transmissionRule}`) },
      prompt: _n(u, e.question, e.prompt, n)
    };
  }
  const t = await ze(new Date((i = e.divinationTime) != null ? i : n), ((r = e.liuren) == null ? void 0 : r.timeStandard) === "true-solar" ? e.liuren.longitude : void 0, (a = e.liuren) == null ? void 0 : a.guiRenTable), s = t.evidenceAnalysis;
  return {
    data: t,
    summary: { title: "大六壬排盘", tags: [`月将：${t.monthLeader}`, `发用：${t.transmissionRule}`, `三传：${t.threeTransmissions.map((u) => u.branch).join("→")}`], lines: s.calculationFacts },
    prompt: Ve(t, e.question, e.prompt, n)
  };
}
async function Xs(e, n, t, s) {
  var A;
  const i = e && typeof e == "object" ? e : void 0, r = i == null ? void 0 : i.timeContext;
  if (!i || !Number.isSafeInteger(i.timestamp) || !Number.isFinite(new Date(i.timestamp).getTime()) || i.timezoneOffsetMinutes !== 480 || (r ? r.standard !== "true-solar" || !Number.isSafeInteger(r.referenceTimestamp) || !Number.isFinite(new Date(r.referenceTimestamp).getTime()) || !Number.isFinite(r.longitude) || r.longitude < -180 || r.longitude > 180 || i.termReferenceTimestamp !== r.referenceTimestamp : i.termReferenceTimestamp !== void 0))
    throw new Error("大六壬结果缺少有效的起课时间或经度。");
  if (i.guiRenTable !== void 0 && i.guiRenTable !== "jia-wu-geng-chou-wei" && i.guiRenTable !== "jia-yang-wu-geng-niu")
    throw new Error("大六壬结果的贵人起例口诀无效。");
  const a = await ze(new Date((A = r == null ? void 0 : r.referenceTimestamp) != null ? A : i.timestamp), r == null ? void 0 : r.longitude, i.guiRenTable), { evidenceAnalysis: u, ...o } = i, { evidenceAnalysis: c, ...d } = a;
  if (!dn(o, d)) throw new Error("大六壬课盘与起课时间不一致。");
  return Ve(a, n, t, s);
}
export {
  Os as buildLiurenPatternRelations,
  Nn as generateLiurenRange,
  Qs as liuren,
  Xs as promptForLiuren,
  Ws as promptForLiurenRange
};
