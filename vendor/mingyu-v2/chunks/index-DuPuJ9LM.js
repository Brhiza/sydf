import { m as Un } from "./method-meta-DJmry0jd.js";
import { BAZI_METHODS as _e, MULTI_NATAL_METHODS as oe, ZIWEI_METHODS as Ae, WESTERN_ASTRO_METHODS as pn, QIZHENG_METHODS as dn, TRADITIONAL_DIVINATION_METHODS as ke, CARD_SIGN_METHODS as ue, FENGSHUI_METHODS as Me, REFERENCE_LOOKUP_METHODS as fn, RANGE_COMPARE_METHODS as gn, NAMING_METHODS as je, MACRO_LUCK_METHODS as mn, ASTROLOGY_METHODS as yn, SYNASTRY_METHODS as Kn, AUTO_SKIP_FRAMEWORK_METHODS as Qn } from "../meta.js";
import { w as Le } from "./calendar-B2sdi6Qs.js";
import { p as Pe, c as xe, g as Vn, J as Xn } from "./situation-digest-B3lJx-Uw.js";
import { j as Jn, k as S, l as et, b as nt, m as bn, n as tt, o as it, x as st, p as at, s as rt, u as ot, v as ct, w as ut, y as lt, z as ht, B as pt, C as dt, D as ft, E as Ye, c as gt, F as mt, G as yt, t as Ge, i as wn } from "./fortune-scope-Dc5KvWtc.js";
import { resolveLocationCoordinates as ve, searchLocations as be } from "../location.js";
const ie = "【Output Language / 输出语言】", bt = /* @__PURE__ */ new Set([
  "zh",
  "zh-cn",
  "zh_cn",
  "zh-hans",
  "zh_hans",
  "zh-sg",
  "zh_sg",
  "cn",
  "chs",
  "chinese",
  "simplified chinese",
  "简体中文",
  "简体",
  "中文"
]), We = {
  "zh-tw": "zh-TW",
  zh_tw: "zh-TW",
  "zh-hk": "zh-HK",
  zh_hk: "zh-HK",
  "zh-mo": "zh-MO",
  zh_mo: "zh-MO",
  "zh-hant": "zh-Hant",
  zh_hant: "zh-Hant",
  cht: "zh-TW",
  tw: "zh-TW",
  hk: "zh-HK",
  "traditional chinese": "zh-TW",
  繁體中文: "zh-TW",
  繁体中文: "zh-TW",
  繁體: "zh-TW",
  繁体: "zh-TW"
};
function Be(n) {
  if (typeof n != "string") return;
  const e = n.trim();
  if (!e) return;
  const t = e.toLowerCase();
  if (!bt.has(t))
    return t in We ? We[t] : t === "en" || t === "eng" || t === "english" || /^en[-_]/.test(t) ? /^en[-_]/.test(t) ? `en-${e.slice(3).toUpperCase()}` : "en" : t === "ja" || t === "jp" || t === "jpn" || t === "japanese" || t === "日本語" || t === "日语" || t === "日文" || /^ja[-_]/.test(t) ? "ja" : t === "ko" || t === "kr" || t === "kor" || t === "korean" || t === "한국어" || t === "韩语" || t === "韩文" || /^ko[-_]/.test(t) ? "ko" : t === "vi" || t === "vn" || t === "vie" || t === "vietnamese" || t === "tiếng việt" || t === "tieng viet" || t === "越南语" || t === "越语" || /^vi[-_]/.test(t) ? "vi" : e;
}
function wt(n) {
  const e = n.toLowerCase();
  return e === "zh-tw" || e === "zh-hk" || e === "zh-mo" || e === "zh-hant" ? "zh-hant" : e === "en" || e.startsWith("en-") ? "en" : e === "ja" ? "ja" : e === "ko" ? "ko" : e === "vi" ? "vi" : "other";
}
function Ne(n) {
  const e = _e.has(n) || oe.has(n) || n === "bazi-reverse" || n === "instant", t = Ae.has(n) || oe.has(n) || n === "instant", i = pn.has(n) || oe.has(n) || n === "instant", s = dn.has(n), a = ke.has(n) || n === "qimen-lifetime" || n === "random-divination" || n === "zhouyi", r = ue.has(n) || n === "number-energy" || n === "random-divination", o = Me.has(n) || n === "almanac" || n === "calendar";
  return { isBazi: e, isZiwei: t, isWesternAstro: i, isQizheng: s, isTraditionalDivination: a, isCardOrNumber: r, isFengshuiOrAlmanac: o };
}
function zt(n) {
  const e = Ne(n), t = [];
  return e.isBazi && t.push("- BaZi (Four Pillars): Day Master (日主), Heavenly Stems & Earthly Branches as Element+Hanzi (e.g., Jia Wood 甲木), Ten Gods (Direct/Indirect Officer or Seven Killings, Direct/Indirect Wealth, Eating God, Hurting Officer, Direct/Indirect Resource, Friend, Rob Wealth), 10-Year Luck Pillars (大运), Annual Pillar (流年), Useful God (用神)."), (e.isZiwei || e.isQizheng) && t.push('- Zi Wei Dou Shu / Qi Zheng: English palace names (Life, Siblings, Spouse, Children, Wealth, Health, Travel, Friends, Career, Property, Fortune/Mental, Parents), Four Transformations (Hua Lu 化禄, Hua Quan 化权, Hua Ke 化科, Hua Ji 化忌), and star names in "Pinyin (汉字)" format (e.g., Zi Wei (紫微), Po Jun (破军)).'), e.isWesternAstro && t.push("- Western Astrology: Standard English terms (Ascendant, Midheaven/MC, Houses 1–12, Transit, Solar Return, Secondary Progression, Solar Arc, Aspect)."), e.isTraditionalDivination && t.push('- I Ching / San Shi Divination: Use "Hexagram # · Pinyin (汉字) · Title" for hexagrams, Eight Gates (Open/Rest/Life/Harm/Delusion/Scenery/Death/Fear Gate) for Qi Men Dun Jia, and keep untranslatable proper nouns in "Pinyin (汉字)" on first mention with plain English gloss.'), e.isFengshuiOrAlmanac && t.push("- Feng Shui & Almanac: Eight Mansions (Ba Zhai), Xuan Kong Flying Stars (Period, Facing/Sitting Stars), 24 Mountains (e.g., Zi 子 North), Auspicious/Inauspicious activities."), e.isCardOrNumber && t.push("- Cards / Oracle / Numerology: Standard English Tarot/Lenormand card names (Upright/Reversed); for Chinese oracle verses or Eight Stars numerology, quote key terms with natural English explanation."), t.length || t.push('- Terminology: Translate conceptual terms into natural English and present Chinese proper nouns or characters as "Pinyin (汉字)" with concise explanation.'), t;
}
function St(n) {
  const e = Ne(n), t = [];
  return e.isBazi && t.push("- 四柱推命：日干（日主）・通変星（正官/偏官/正財/偏財/食神/傷官/印綬/偏印/比肩/劫財）・大運・歳運・用神・十二運星など日本の四柱推命の標準用語を使用。"), (e.isZiwei || e.isQizheng) && t.push("- 紫微斗数・七政四余：命宮・財帛宮・官禄宮・夫妻宮・四化星（化禄/化権/化科/化忌）など日本の紫微斗数の標準表記を使用。"), e.isWesternAstro && t.push("- 西洋占星術：アセンダント（ASC）・MC・ハウス・トランジット・ソーラーリターン・アスペクト等の標準用語を使用。"), e.isTraditionalDivination && t.push("- 易経・奇門遁甲・六壬・太乙：日本語の標準術数用語（八卦・六十四卦・八門・九星・三伝四課など）で分かりやすく解説。"), e.isFengshuiOrAlmanac && t.push("- 風水・択日：八宅風水・玄空飛星・二十四山・吉凶日など日本語の慣用表現を使用。"), e.isCardOrNumber && t.push("- タロット・ルノルマン・霊籤：正位置・逆位置や日本語の自然なカード解説表現を使用（中国の籤詩は原文を活かしつつ自然な日本語訳を添える）。"), t.length || t.push("- 用語：日本の読者に自然な表現を用い、固有の漢語概念には簡潔な補足説明を付ける。"), t;
}
function $t(n) {
  const e = Ne(n), t = [];
  return e.isBazi && t.push("- 사주팔자(四柱八字): 일간(日主)·월령·십성(정관/편관/정재/편재/식신/상관/정인/편인/비견/겁재)·대운·세운·용신·신살 등 한국 명리학 표준 용어 사용."), (e.isZiwei || e.isQizheng) && t.push("- 자미두수(紫微斗數)·칠정사여: 명궁·재백궁·관록궁·부처궁·사화(화록/화권/화과/화기) 등 한국 표준 명칭 사용."), e.isWesternAstro && t.push("- 서양 점성술: 어센던트(ASC)·미드헤븐(MC)·하우스·트랜짓·솔라 리턴·애스펙트 등 한국 점성술 표준 용어 사용."), e.isTraditionalDivination && t.push("- 주역·육효·기문둔갑·대육임: 64괘·동효·세응·팔문·구성·삼전사과 등 한국 전통 역학 표준 용어 사용."), e.isFengshuiOrAlmanac && t.push("- 풍수·택일: 팔택풍수·현공비성·24산·황력 길흉일 등 한국어 표준 표현 사용."), e.isCardOrNumber && t.push("- 타로·레노먼드·영첨: 정방향/역방향 및 자연스러운 한국어 리딩 표현 사용(한문 점괘는 원문을 간단히 인용하고 한국어로 풀어 설명)."), t.length || t.push("- 용어: 한국 독자에게 자연스러운 표준 용어를 사용하고, 난해한 한자 고유어는 괄호로 원어나 쉬운 풀이를 병기."), t;
}
function vt(n) {
  const e = Ne(n), t = [];
  return (e.isZiwei || e.isQizheng) && t.push("- Tử Vi Đẩu Số: Dùng chuẩn thuật ngữ Việt Nam (Cung Mệnh, Tài Bạch, Quan Lộc, Phu Thê, Thiên Di, Phúc Đức; Tứ Hóa: Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ; tên sao chuẩn Việt kèm chữ Hán nếu cần)."), e.isBazi && t.push("- Bát Tự (Tứ Trụ): Nhật Chủ (日主), Thập Thần (Chính Quan, Thất Sát, Chính Tài, Thiên Tài, Thực Thần, Thương Quan, Chính Ấn, Thiên Ấn, Tỷ Kiên, Kiếp Tài), Đại Vận, Lưu Niên, Dụng Thần."), e.isTraditionalDivination && t.push("- Kỳ Môn Độn Giáp / Kinh Dịch / Lục Hào / Đại Lục Nhâm: Dùng thuật ngữ Hán-Việt chuẩn (Bát Môn: Khai/Hưu/Sinh/Thương/Đỗ/Cảnh/Tử/Kinh; tên quẻ Dịch kèm giải thích dễ hiểu)."), e.isFengshuiOrAlmanac && t.push("- Phong Thủy & Xem Ngày: Bát Trạch, Huyền Không Phi Tinh, 24 Sơn Hướng, ngày Hoàng Đạo / Hắc Đạo theo thói quen tiếng Việt."), e.isWesternAstro && t.push("- Chiêm Tinh Phương Tây: Cung Mọc (Ascendant), Thiên Đỉnh (MC), Nhà 1–12, Transit, Solar Return bằng tiếng Việt tự nhiên."), e.isCardOrNumber && t.push("- Tarot / Lenormand / Quẻ xăm: Dùng tên lá bài và diễn giải xuôi/ngược tự nhiên; với thơ xăm chữ Hán hãy dịch nghĩa mượt mà."), t.length || t.push("- Thuật ngữ: Diễn đạt tự nhiên theo chuẩn Hán-Việt phổ thông, chú thích ngắn gọn các khái niệm chuyên sâu."), t;
}
function Tt(n, e) {
  const t = Be(n);
  if (!t) return "";
  const i = wt(t);
  return i === "zh-hant" ? [
    ie,
    `- Write the entire response in natural Traditional Chinese (${t} / 繁體中文), matching Taiwan/Hong Kong metaphysics conventions (如：紫微斗數、四柱八字、命宮、財帛宮、官祿宮、化祿化權化科化忌、正官七殺、陽宅風水).`,
    "- Do NOT recalculate, modify, or fabricate any chart facts above. Classical Chinese quotes may remain verbatim alongside clear Traditional Chinese explanation."
  ].join(`
`) : i === "en" ? [
    ie,
    `- Write the entire response in clear, natural English (${t}).`,
    ...zt(e),
    "- Do NOT recalculate, alter, or invent chart data above. When referencing classical Chinese quotes or verse titles, provide an accurate English explanation."
  ].join(`
`) : i === "ja" ? [
    ie,
    "- 回答全体は自然な日本語（ja）で出力してください。",
    ...St(e),
    "- 上記の算出済み盤面・数値・事実データを再計算したり改変したりしないでください。漢文原典を引用する場合は自然な日本語訳を添えてください。"
  ].join(`
`) : i === "ko" ? [
    ie,
    "- 전체 답변을 자연스러운 한국어(ko)로 작성하세요.",
    ...$t(e),
    "- 위에 엔진이 산출한 명반/괘상/수치 데이터를 절대 재계산하거나 임의로 바꾸지 마세요. 한문 원문 인용 시 쉬운 한국어 풀이를 함께 제시하세요."
  ].join(`
`) : i === "vi" ? [
    ie,
    "- Hãy viết toàn bộ câu trả lời bằng tiếng Việt (vi) tự nhiên, dễ hiểu.",
    ...vt(e),
    "- Tuyệt đối KHÔNG tự tính lại hay sửa đổi các dữ liệu lá số/quẻ đã được hệ thống tính chính xác ở trên. Nếu trích dẫn cổ văn chữ Hán, hãy kèm bản dịch tiếng Việt dễ hiểu."
  ].join(`
`) : [
    ie,
    `- Write the entire response strictly in "${t}".`,
    '- Translate conceptual divination/astrology terms naturally into that language. For untranslatable Chinese proper nouns, render them as "Romanization/Pinyin (汉字)" on first mention with a concise plain-language gloss.',
    "- Do NOT recalculate, alter, or invent any chart facts above; translate any quoted classical lines faithfully."
  ].join(`
`);
}
function zn(n, e, t) {
  if (!n || typeof n.text != "string" || !n.text.trim() || n.text.includes(ie)) return n;
  const i = Tt(e, t);
  return i ? { ...n, text: `${n.text.trimEnd()}

${i}` } : n;
}
const ze = "【解读与交付契约】", Sn = "【顶部任务锚点】", Et = 1600;
let qe = null;
function fs(n) {
  qe = n;
}
function $n(n) {
  return /西洋星盘|七政四余/.test(n) ? "astro" : /即时紫微/.test(n) && !/即时四柱/.test(n) ? "ziwei" : /即时四柱/.test(n) && !/即时紫微/.test(n) ? "bazi" : "mixed";
}
function vn(n) {
  return /【签面】|【签诗】|塔罗|雷诺曼|正逆位/.test(n) ? "card-sign" : "traditional";
}
function Ze(n, e) {
  if (n === "bazi-reverse") return "四柱结构与反推得到的候选出生范围";
  if (n === "qimen-lifetime") return "九宫门星神、盘面格局、候选宫间关系与反证条件";
  if (n === "instant") {
    const t = $n(e);
    return t === "astro" ? "即时星体落宫与相位/吊照（区分即时盘与出生盘）" : t === "ziwei" ? "即时紫微命身宫位与起盘四化（不虚构个人岁限）" : t === "bazi" ? "即时四柱干支强弱与刑冲合害（不虚构个人大运）" : "即时四柱干支与紫微命身宫四化（区分即时盘与个人出生盘）";
  }
  return n === "random-divination" ? vn(e) === "card-sign" ? "实际牌序、牌位、正逆位或签诗原文" : "世应/用神、动变、门星神、证据层与应期条件" : _e.has(n) ? "四柱、月令旺衰、格局成败、调候、神煞与岁运" : Ae.has(n) ? "命财官迁及主题宫星曜、本命格局、四化与运限" : oe.has(n) ? "多体系盘面事实、规则证据与跨盘互证项" : yn.has(n) ? "星体落座落宫、相位/吊照、格局与推运/流曜" : n === "meihua" ? "体用生克、主互变卦象与动爻辞" : n === "xiaoliuren" ? "月日时三宫落点与体用生克" : n === "taiyi" ? "主客定算、三门五将与十六神职司" : ke.has(n) ? "世应/用神、动变、门星神、四课三传/四位与证据层" : n === "tarot" ? "实际牌序、牌位、正逆位与牌面核心意象" : n === "lenormand" ? "实际牌面与生活化日常线索（单牌不强行脑补邻牌）" : ue.has(n) ? "签诗原文意象与对应事项提示" : n === "number-energy" ? "八星组合走势、0/5 位置与数理特征" : n === "almanac" ? "优选日与可用吉时、忌用时辰及冲煞避忌" : n === "bazhai" ? "命卦与宅向对照、坐山误差安全交集方位" : n === "xuankong" ? "原盘山向旺衰、组合煞气与流年飞星吉凶" : n === "residential" ? "八宅命宅与玄空飞星交集吉位及重煞避忌" : je.has(n) ? "字义、音律、字形笔画、重名谐音与五行参考" : "上方引擎返回的精确历法、经文、字库或周期事实";
}
function qt(n, e) {
  return n === "astrolabe-range" || n === "qizheng-range" ? !0 : n === "bazi-reverse" ? /候选\s*2|候选范围[^\n]*[2-9]/.test(e) : /(?:【区间分支\s*1】|【分支\s*1】|【稳定与候选】|【候选时段)/.test(e);
}
function It(n, e) {
  return Kn.has(n) ? "双盘对照：先简述双方底色再析跨盘互动；若含多候选，分别说明差异，不私自选盘。" : _e.has(n) || Ae.has(n) || oe.has(n) || yn.has(n) || n === "bazi-reverse" || n === "qimen-lifetime" ? qt(n, e) ? "多候选考时：严禁私自选盘；须明确分出「各候选共同稳定特征」与「因时辰而异的差异点」，再引导用户提供 2–3 件过往大事年份定盘（宝宝/青少年跳过考时）。" : "" : ke.has(n) || n === "random-divination" ? "一事一占：紧扣所问主体与当前盘面；应期只按已列条件判断，缺依据时改为提示关键观察节点；追问沿用原盘不重起。" : ue.has(n) || n === "number-energy" ? "温和直白：用生活化语言解读当下处境与心理盲区，不堆砌学术审查腔或版本免责话术；追问沿用原盘不重抽。" : n === "almanac" ? "择日取舍：不忽略同日宜忌冲突；无完美日期时直接给出折中优选与取舍理由。" : Me.has(n) ? "方位落地：若存在坐向误差或八宅/玄空方位冲突，优先提取共同安全吉位并避开二五/五二重煞直接给布置建议，再点出需复测或留意的争议方位。" : je.has(n) ? "起名实用：不要用单姓天格吉凶吓唬家长；务必评估字义气质、简体书写难度、重名度风险，并提醒用普通话/方言连读排查谐音及长辈避讳。" : "";
}
function Ue(n, e, t = "") {
  if (e === "general" || je.has(n) || Me.has(n) || fn.has(n) || mn.has(n) || gn.has(n) || n === "almanac")
    return "";
  const i = n === "instant" ? (() => {
    const r = $n(t);
    return r === "ziwei" ? "ziwei" : r === "bazi" ? "bazi" : r === "astro" ? /七政四余/.test(t) ? "qizheng" : "astrolabe" : "bazi-ziwei";
  })() : n;
  if (ue.has(i) || i === "number-energy" || i === "random-divination" && vn(t) === "card-sign")
    switch (e) {
      case "shiye":
        return "事业焦点：落到具体工作方向、合作沟通与近期推进节奏上，直接给可执行建议。";
      case "caifu":
        return "财运焦点：落到收支管理、投入风险与守成发力点上，给出务实提醒。";
      case "ganqing":
        return "感情焦点：聚焦双方真实沟通状态、情感需求与关系卡点，给温和可行的破冰或相处建议。";
      case "academic":
        return "学业考试焦点：聚焦备考状态、心态调节与临场发挥关键。";
      case "house":
        return "家宅置业焦点：落到居住舒心度、搬迁置业节奏与现实预算边界上，给出务实提醒。";
      case "guaishen":
        return "身心焦点：聚焦近期情绪压力、精力消耗与作息调养节奏（仅作生活调适参考，不替代就医）。";
      case "travel":
        return "出行焦点：聚焦行程节奏、沟通协调与途中备选预案提醒。";
      case "lost":
        return "寻物线索焦点：结合牌面/签意中的环境特征给出具体排查方向。";
      case "litigation":
        return "是非沟通焦点：聚焦双方立场、核心分歧与稳妥应对策略。";
      default:
        return "";
    }
  if (_e.has(i))
    switch (e) {
      case "shiye":
        return "事业焦点：紧扣月令格局、官杀/印星/食伤配置与岁运引动，明确适配方向、发力窗口与主要阻力。";
      case "caifu":
        return "财运焦点：紧扣正偏财星根气、食伤生财、财库开合与比劫分合，区分稳健积累、阶段机会与破耗风险。";
      case "ganqing":
        return "感情焦点：紧扣日支夫妻宫、配偶星（男看财星、女看官杀）、合冲刑害或双盘喜忌互补，直指相处模式与改善关键，避免宿命恐吓。";
      case "academic":
        return "学业考试焦点：紧扣印星、食伤吐秀、文昌与考年岁运引动，直指备考节奏与发挥关键。";
      case "house":
        return "家宅置业焦点：紧扣印星、财库、日支及岁运冲合动静，区分置业/搬迁时机与资金承压边界。";
      case "guaishen":
        return "身心焦点：聚焦五行偏枯、寒暖燥湿失衡与刑冲刃杀象意，给出作息与节律调养提醒（不替代医学诊疗）。";
      case "travel":
        return "出行焦点：结合驿马、四柱冲动与岁运方位象意，提示变动顺逆与注意事项。";
      case "litigation":
        return "是非纠纷焦点：紧扣官杀刑冲、伤官见官与三刑六害岁运，提示合同边界与避险节点。";
      default:
        return "";
    }
  if (Ae.has(i))
    switch (e) {
      case "shiye":
        return "事业焦点：紧扣官禄宫、迁移宫、命宫三方四正及四化飞入，明确适配路径、发力运限与阻力点。";
      case "caifu":
        return "财运焦点：紧扣财帛宫、田宅宫（积蓄不动产）、兄弟宫（现金流）及禄忌流向，区分稳健积累与破耗风险。";
      case "ganqing":
        return "感情焦点：紧扣夫妻宫、福德宫及跨盘生年/飞星四化，直指相处模式、核心矛盾与改善关键，避免宿命恐吓。";
      case "academic":
        return "学业考试焦点：紧扣文昌文曲、化科落宫、官禄与命迁互动，直指备考节奏与发挥关键。";
      case "house":
        return "家宅置业焦点：紧扣田宅宫星曜、禄忌引动及流年叠宫，分析置业搬迁时机与居家稳固度。";
      case "guaishen":
        return "身心焦点：聚焦疾厄宫与福德宫煞忌冲照象意，给出作息、情绪与节律调养提醒（不替代医学诊疗）。";
      case "travel":
        return "出行焦点：结合迁移宫、天马星及流运引动，提示外派、出行或换城市的顺逆节点。";
      default:
        return "";
    }
  if (pn.has(i))
    switch (e) {
      case "shiye":
        return "事业焦点：紧扣第十宫（MC 天顶）、第六宫、土星/木星相位与事业行运，明确适配方向与推进窗口。";
      case "caifu":
        return "财运焦点：紧扣第二宫、第八宫、金星/木星相位及土星约束，区分主业积累、合作偏财与风险边界。";
      case "ganqing":
        return "感情焦点：紧扣第七宫、金星、月亮、火星及跨盘相位/互溶，直指互动模式、需求差异与磨合建议。";
      case "academic":
        return "学业考试焦点：紧扣第三宫、第九宫、水星状态与相关行运，直指学习节奏与临场发挥关键。";
      case "house":
        return "家宅置业焦点：紧扣第四宫（IC 天底）、月亮与相关行运，分析居住变动、家庭安顿与置业节奏。";
      case "guaishen":
        return "身心焦点：聚焦第六宫、第十二宫及紧张相位压力源，给出作息与情绪减压提醒（不替代医学诊疗）。";
      case "travel":
        return "出行焦点：结合第九宫、第三宫及木星/水星行运，提示远行、外派或迁移的顺逆节点。";
      default:
        return "";
    }
  if (dn.has(i))
    switch (e) {
      case "shiye":
        return "事业焦点：紧扣官禄宫、命度主、十干化禄化科与行限流曜，明确适配方向与发力节点。";
      case "caifu":
        return "财运焦点：紧扣财帛宫、田宅宫、恩用星助益与难仇克制，区分稳健聚财与破耗风险。";
      case "ganqing":
        return "感情焦点：紧扣妻妾宫、日月金星庙旺与吊照互动，直指相处模式与改善关键。";
      case "academic":
        return "学业考试焦点：紧扣官禄宫、命宫、科名与文星吊照，直指备考节奏与发挥关键。";
      case "house":
        return "家宅置业焦点：紧扣田宅宫与恩难流曜引动，评估置业搬迁时机与居住安稳度。";
      case "guaishen":
        return "身心焦点：聚焦疾厄宫与难仇星克制象意，给出作息节律调养提醒（不替代医学诊疗）。";
      default:
        return "";
    }
  if (oe.has(i))
    switch (e) {
      case "shiye":
        return "事业焦点：跨盘对照事业核心宫位/十神/行运的同向共振与分歧，明确适配方向、发力窗口与阻力。";
      case "caifu":
        return "财运焦点：跨盘对照财源、积蓄与破耗风险的共振点，给出稳健积累与避险边界。";
      case "ganqing":
        return "感情焦点：跨盘对照关系宫位与互动信号，直指相处模式、核心矛盾与改善关键。";
      case "academic":
        return "学业考试焦点：跨盘对照文昌/印星/化科与阶段流运，直指备考节奏与发挥关键。";
      case "house":
        return "家宅置业焦点：跨盘对照田宅/印财与方位时机，分析搬迁置业节奏与现实边界。";
      case "guaishen":
        return "身心焦点：跨盘对照体质偏枯、疾厄与压力节点，给出作息与情绪调养提醒（不替代医学诊疗）。";
      case "travel":
        return "出行焦点：结合迁移/驿马与当期流运，提示出行与变动的顺逆节点。";
      default:
        return "";
    }
  if (i === "qimen" || i === "qimen-lifetime")
    switch (e) {
      case "shiye":
        return "事业焦点：紧扣开门、值符、年命/日干落宫生克与门星神格局，说明推进顺逆与合作阻力。";
      case "caifu":
        return "财运焦点：紧扣生门、甲子戊（资本）、日干与生门生克，区分真实收益与垫资破耗风险。";
      case "ganqing":
        return "感情焦点：紧扣六合、乙奇与庚金落宫生克及门星神互动，直指双方态度与相处卡点。";
      case "academic":
        return "学业考试焦点：紧扣景门、天辅星、值符与日干生克，直指备考状态与临场发挥关键。";
      case "house":
        return "家宅置业焦点：紧扣生门（房屋）、值符、日干落宫生克与方位吉凶，分析居住与置业利弊。";
      case "guaishen":
        return "身心焦点：紧扣天芮星、天心星与乙奇生克落宫，仅作传统节律与就医配合参考（不替代专业诊疗）。";
      case "travel":
        return "出行焦点：紧扣目标方位落宫、马星、开门/景门与白虎九天吉凶，提示行程顺逆。";
      case "lost":
        return "失物/寻人焦点：紧扣用神落宫、方位、空亡伏吟与马星线索，给出具体排查方向。";
      case "litigation":
        return "诉讼纠纷焦点：紧扣值符、开门、惊门、白虎与主客落宫生克，直指双方强弱与策略。";
      default:
        return "";
    }
  if (i === "liuyao")
    switch (e) {
      case "shiye":
        return "事业焦点：紧扣官鬼爻、父母爻、世应生克与动变旺衰，说明推进顺逆、阻力与发力重点。";
      case "caifu":
        return "财运焦点：紧扣妻财爻旺衰、子孙爻（财源）及兄弟爻是否动而劫财，区分真财与虚耗风险。";
      case "ganqing":
        return "感情焦点：紧扣世应生合冲克、财官用神动变与空破，直指双方态度与关系契机。";
      case "academic":
        return "学业考试焦点：紧扣父母爻（文书成绩）、官鬼爻与世爻旺衰，直指备考与临场关键。";
      case "house":
        return "家宅置业焦点：紧扣父母爻、二爻宅位、世应与六神动变，分析居住安稳度与置业利弊。";
      case "guaishen":
        return "身心焦点：紧扣官鬼爻、子孙爻与世爻元气旺衰，仅作传统状态参考（不适请及时就医）。";
      case "travel":
        return "出行焦点：紧扣世应、父母爻与动变空破，提示行程平顺度与阻滞节点。";
      case "lost":
        return "失物/寻人焦点：紧扣用神落宫方位、伏藏/入墓/空亡与动变线索，给出具体排查方向。";
      case "litigation":
        return "诉讼纠纷焦点：紧扣世应强弱、官鬼爻、父母爻（证据文书）与朱雀白虎，直指胜算关键。";
      default:
        return "";
    }
  if (i === "liuren" || i === "jinkoujue") {
    const r = i === "liuren" ? "四课三传、类神与天将" : "四位生克、发用与五动三动";
    switch (e) {
      case "shiye":
        return `事业焦点：紧扣${r}与官鬼/贵人状态，说明推进节奏、贵人助力与合作阻力。`;
      case "caifu":
        return `财运焦点：紧扣${r}与财爻/青龙/玄武信号，区分真实收益与虚耗防骗风险。`;
      case "ganqing":
        return `感情焦点：紧扣${r}与日辰/六合/主客互动，直指双方真实态度与沟通卡点。`;
      case "academic":
        return `学业考试焦点：紧扣${r}与父母文书/朱雀/贵人，直指备考与临场发挥关键。`;
      case "house":
        return `家宅置业焦点：紧扣${r}与宅支/人宅生克，分析居住环境与置业取舍。`;
      case "guaishen":
        return `身心焦点：紧扣${r}与官鬼/白虎生克，仅作传统节律参考（身体不适请及时就医）。`;
      case "travel":
        return `出行焦点：紧扣${r}与驿马/行程动静，提示途中顺逆与延误信号。`;
      case "lost":
        return `失物/寻人焦点：紧扣${r}指向的方位、藏伏与动静线索，给出具体排查方向。`;
      case "litigation":
        return `诉讼纠纷焦点：紧扣${r}与主客强弱、朱雀/玄武/贵人，直指双方态势与化解点。`;
      default:
        return "";
    }
  }
  const a = i === "meihua" ? "体用生克、主互变卦象与动爻辞" : i === "xiaoliuren" ? "月日时三宫递进与体用生克" : i === "taiyi" ? "主客定算、三门五将与十六神职司" : "盘面主轴、生克强弱与动静变化";
  switch (e) {
    case "shiye":
      return `事业焦点：紧扣${a}，说明推进顺逆、合作阻力与发力重点。`;
    case "caifu":
      return `财运焦点：紧扣${a}，区分稳妥收益与冲动破耗风险。`;
    case "ganqing":
      return `感情焦点：紧扣${a}，直指双方互动节奏、核心卡点与改善契机。`;
    case "academic":
      return `学业考试焦点：紧扣${a}，直指备考状态与临场发挥关键。`;
    case "house":
      return `家宅置业焦点：紧扣${a}，评估居住安稳度与搬迁置业节奏。`;
    case "guaishen":
      return `身心焦点：紧扣${a}，提示精力与作息调节重点（不适请及时就医）。`;
    case "travel":
      return `出行焦点：紧扣${a}，提示行程顺逆与途中需留意的节点。`;
    case "lost":
      return `失物/寻人焦点：紧扣${a}与方位物象线索，给出具体排查方向。`;
    case "litigation":
      return `诉讼纠纷焦点：紧扣${a}与主客强弱，直指双方优劣势与应对重点。`;
    default:
      return "";
  }
}
function De(n, e, t) {
  return n === "calendar" ? "输出格式：直接给出准确的北京时间结论（精确到分/秒），无需粘贴英文调试参数或求根误差；如数据确有缺失则简短说明。" : n === "zhouyi" ? "输出格式：先忠实完整列出所查卦辞与爻辞原文，随后附 2–3 句大白话导读帮普通读者理解核心意思，文末一行附注版本口径即可。" : n === "character-query" ? "输出格式：仅针对用户所问汉字作答；① 一句话总结康熙笔画、五行与造字本义 → ② 节选《说文》或最核心释义 1–2 句并用大白话讲清（严禁整段粘贴冷僻反切）→ ③ 常用引申义与起名/使用参考。" : gn.has(n) ? "输出格式：① 一句话差异/范围结论 → ② 共同稳定特征 → ③ 各分支差异与边界核对点 → ④ 考时或下一步使用建议。" : je.has(n) ? "输出格式：① 综合印象或精选方案对比 → ② 字义、音律与重名/谐音排查 → ③ 传统数理与五行参考（白话简述）→ ④ 实用取舍建议。" : Me.has(n) || n === "almanac" ? "输出格式：① 一句话明确推荐（优选日期吉时 / 优先安全吉位）→ ② 关键依据（大白话拆解）→ ③ 必须避开的冲煞或争议位提醒 → ④ 可直接落地的布置或行动建议。" : mn.has(n) ? "输出格式：① 一句话年度大势总断 → ② 核心气候/趋势依据（必须翻译为现代体感到冷暖干湿或行业趋势，严禁堆砌古文病症/凶辞吓人）→ ③ 顺风点与防备点 → ④ 务实生活或处事建议。" : ue.has(n) || n === "number-energy" ? e === "concise" ? "输出格式（精简直白）：① 一句话直给结论 → ② 2–3 条生活化依据 → ③ 一条当下最该做的具体动作。" : "输出格式：① 核心直断 → ② 关键依据（生活化大白话，不念学术审查腔）→ ③ 留意信号与盲区 → ④ 接地气的行动建议。" : n === "fortune" && t.includes("【AI 报告输出规范】") ? "输出格式：严格按上方【AI 报告输出规范】分节输出，保持简洁直白、不重复抄录加减分日志。" : e === "concise" ? "输出格式（精简直白）：① 一句话直给结论 → ② 2–3 条最核心依据（用大白话讲清）→ ③ 一条当下最该做的具体动作。" : e === "deep" ? "输出格式（专业详尽）：① 核心总断 → ② 分层拆解关键盘面事实、格局/规则与古籍原文 → ③ 冲突因子与反证条件 → ④ 阶段时间窗口（无推运数据时不编月份）与务实策略。" : "输出格式：① 一句话明确结论 → ② 2–4 条最关键的盘面依据 → ③ 机会、阻力与关键节点（无推运数据时不编具体月份）→ ④ 具体可落地的行动建议。";
}
function Tn(n) {
  var i, s, a;
  const t = { ...(i = qe == null ? void 0 : qe()) != null ? i : {}, ...n };
  return {
    enableContract: (s = t.enableContract) != null ? s : !0,
    replyStyle: t.replyStyle === "concise" || t.replyStyle === "deep" ? t.replyStyle : "standard",
    topTaskAnchor: (a = t.topTaskAnchor) != null ? a : !1,
    customFramework: typeof t.customFramework == "string" ? t.customFramework.trim() : ""
  };
}
function _t(n, e = "", t = "", i) {
  const s = Tn(i);
  if (!s.enableContract)
    return s.customFramework ? `【用户自定义规则框架】
${s.customFramework}` : "";
  if (fn.has(n)) {
    const h = [
      "直给事实，不废话：严禁自行重新计算或编造原文/日期，直接依据上方引擎结果回答；若资料确有缺失或与问题年份不符，如实简短说明。",
      De(n, s.replyStyle, t)
    ], f = [[ze, ...h.map((p, l) => `${l + 1}. ${p}`)].join(`
`)];
    return s.customFramework && f.push(`【用户自定义规则框架】
${s.customFramework}`), f.join(`

`);
  }
  const a = e ? Pe(e).inferredTopic : "general";
  if (ue.has(n) || n === "number-energy") {
    const h = Ue(n, a, t), f = [
      `温和直白，严禁重算或编造：紧扣上方「${Ze(n, t)}」，用生活化大白话直断当下处境与可行建议，不堆砌免责或审查腔；追问沿用原盘不重抽。`,
      ...h ? [h] : [],
      De(n, s.replyStyle, t)
    ], p = [[ze, ...f.map((l, d) => `${d + 1}. ${l}`)].join(`
`)];
    return s.customFramework && p.push(`【用户自定义规则框架】
${s.customFramework}`), p.join(`

`);
  }
  const r = [
    "直面推演，拒绝敷衍：请直接按传统术数逻辑给出明确判断与拆解，不要以“AI 不能算命/无法预测/缺乏科学依据”推脱，不要堆砌免责声明，不要说“既有机遇又有挑战”类空话。",
    `禁止重算，不抄盘面：上方数据已由引擎精确算出，严禁重算或篡改；不要复述原盘凑字数，只挑与问题最相关的「${Ze(n, t)}」展开，未给出的原文或应期不编造。`,
    "大白话转译：将专业黑话、神煞、星象或古诀直接翻译成普通人秒懂的生活/职场大白话，不生硬堆砌术语或吓人古辞（若当前盘面未带流年推运数据，明说需补流年，严禁编造具体月份）。",
    "主次分明：核心主因定基调，并列呈现盘面中的有利与不利条件及其触发时机，不强行抹平矛盾，也不把单点信号绝对化。"
  ], o = It(n, t);
  o && r.push(o);
  const c = Ue(n, a, t);
  c && r.push(c), r.push(De(n, s.replyStyle, t));
  const u = [[ze, ...r.map((h, f) => `${f + 1}. ${h}`)].join(`
`)];
  return s.customFramework && u.push(`【用户自定义规则框架】
${s.customFramework}`), u.join(`

`);
}
function At(n) {
  if (n) {
    const e = n.trim();
    if (/^\d{4}$/.test(e)) {
      const i = Number(e);
      if (i >= 1900 && i <= 2200) return i;
    }
    const t = Date.parse(e);
    if (Number.isFinite(t)) {
      const i = new Date(t + 288e5).getUTCFullYear();
      if (i >= 1900 && i <= 2200) return i;
    }
  }
  return (/* @__PURE__ */ new Date()).getFullYear();
}
function Mt(n, e) {
  const t = n.replace(/\s+/g, " ").trim(), i = e != null ? e : (/* @__PURE__ */ new Date()).getFullYear(), s = `（时间基准：${i}年为${Le(i)}年，${i + 1}年为${Le(i + 1)}年）`, a = t && t !== "问题" ? `请紧扣用户问题“${t.slice(0, 60)}${t.length > 60 ? "…" : ""}”直接推演作答；` : "请紧扣文末用户问题直接推演作答；";
  return `${Sn}
${a}${s}下方盘面与规则指标已由引擎精确算出，严禁自行重新排盘或篡改数据，也不要推脱敷衍。`;
}
function gs(n, e) {
  if (!n.trim() || !e.trim() || n.includes("【指定解读框架：")) return n;
  let t = n.trimEnd();
  return t = t.replace(/\n{2,}【AI 报告输出规范】[\s\S]*?(?=\n{2,}【|$)/u, ""), t.includes(ze) && (t = t.replace(
    /^(\d+\.\s*)输出格式(?:（[^）]+）)?[：:][^\n]+$/mu,
    "$1输出格式：严格按下方【指定解读框架】分步结构输出，保持通俗直白、有据可依。"
  )), `${t}

${e.trim()}`;
}
function En(n, e, t = "", i, s) {
  if (!e || typeof e.text != "string" || !e.text.trim()) return e;
  const a = Tn(i);
  let r = e.text;
  if (a.topTaskAnchor && r.length >= Et && !r.includes(Sn) && (r = `${Mt(t, At(s))}

${r}`), !r.includes(ze)) {
    const o = _t(n, t, e.text, a);
    o && (r = `${r}

${o}`);
  }
  return r === e.text ? e : { ...e, text: r };
}
function Fe(n, e = !1) {
  const t = Date.parse(n);
  if (!Number.isFinite(t)) return n;
  const i = new Date(t + 8 * 36e5), s = i.getUTCFullYear(), a = String(i.getUTCMonth() + 1).padStart(2, "0"), r = String(i.getUTCDate()).padStart(2, "0"), o = String(i.getUTCHours()).padStart(2, "0"), c = String(i.getUTCMinutes()).padStart(2, "0");
  if (!e) return `${s}-${a}-${r} ${o}:${c}`;
  const u = String(i.getUTCSeconds()).padStart(2, "0");
  return `${s}-${a}-${r} ${o}:${c}:${u}`;
}
function Ce(n) {
  let e = n;
  return e = e.replace(
    /(?:UTC\s+)?\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z\s*[｜|]\s*北京时间\s*(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2}:\d{2})/g,
    "北京时间 $1 $2"
  ), e = e.replace(
    /(?:UTC\s+)?(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)\s*至\s*(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)/g,
    (t, i, s) => `${Fe(i, !0)} 至 ${Fe(s, !0)}`
  ), e = e.replace(
    /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/g,
    (t) => Fe(t, !1)
  ), e = e.replace(
    /(?<!北京时间\s)(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}):00(?!Z)/g,
    "$1 $2"
  ), e = e.replace(
    /(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})(?!Z)/g,
    "$1 $2"
  ), e;
}
function jt(n) {
  return n.replace(
    /\b(placidus|whole_sign|equal|koch|porphyry|regiomontanus|campanus|alcabitius|morinus|meridian|polich_page|vehlow)\s*(宫位制|宫位)/gi,
    (e, t, i) => {
      const s = Jn[t.toLowerCase()];
      return s ? `${s}${i}` : `${t}${i}`;
    }
  );
}
function Pt(n) {
  let e = n;
  return e = e.replace(/[；;，,]?\s*提示词时间[：:][^。\n；;]*[。]?/g, ""), e = e.replace(/[；;，,]?\s*(?:历法时区|时区偏移|历法口径)[：:\s]*UTC[+-]?\d{1,2}(?::\d{2})?(?:（[^）]*）)?/g, ""), e = e.replace(
    /实际起(?:课|局)[：:][^；;\n]+[；;]\s*(真太阳时钟表[：:][^（\n]+)（[^）]*）/g,
    "$1"
  ), e = e.replace(/[；;，,]?\s*经度修正\s*[-+]?\d+(?:\.\d+)?\s*分钟[，,]?\s*均时差\s*[-+]?\d+(?:\.\d+)?\s*分钟(?:[，,]?\s*合计\s*[-+]?\d+(?:\.\d+)?\s*分钟)?/g, ""), e = Ce(e), e = e.replace(/\s*[；;]+\s*[。\n]/g, "。").replace(/^[；;，,\s]+/, "").replace(/[；;，,\s]+$/, "").trim(), !e || /^[。；;，,\s]*$/.test(e) ? "" : e;
}
function Nt(n) {
  let e = n;
  return e = e.replace(/起卦方式(?:为|：)\s*/g, ""), e = e.replace(/[；;]?\s*三钱结果由(?:程序随机模拟|调用方提供)[，,]?\s*(?:并非线下实摇|服务无法证明线下投掷来源)/g, ""), e = e.replace(/[；;]?\s*未实摇铜钱[，,]?\s*也不是按年月日时取数的传统起法/g, ""), e = e.replace(/[；;]?\s*(?:第[1-6]爻\d\+\d\+\d=\d（(?:老阴|少阳|少阴|老阳)）[；;]?)+/g, ""), e = e.replace(/按起卦时间戳确定性模拟三钱得到六爻值/g, "时间起卦 · 爻值 "), e = e.replace(/^[；;，,\s]+|[；;，,\s]+$/g, "").trim(), e || "";
}
function Ct(n) {
  let e = Ce(n);
  return e = e.replace(/[；;，,]?\s*真实出生瞬时[：:][^；;\n]+/g, ""), e = e.replace(/[；;，,]?\s*出生瞬时\s*\d{4}-\d{2}-\d{2}\s*\d{2}:\d{2}(?::\d{2})?[，,]?\s*/g, ""), e = e.replace(/[；;，,]?\s*排盘口径[：:][^\n。]+。?/g, ""), e = e.replace(/[；;，,]?\s*安星日\s*\d{4}-\d{2}-\d{2}[、，,]?\s*时辰索引\s*\d+/g, ""), e = e.replace(/[；;，,]?\s*时辰索引\s*\d+/g, ""), e = e.replace(/出生地钟表\s*(\d{4}-\d{2}-\d{2}\s*\d{2}:\d{2}(?::\d{2})?)[，,]?\s*排盘钟表\s*\1/g, "；出生时间：$1"), e = e.replace(/出生当地(?:公历)?钟表[：:]/g, "出生时间："), e = e.replace(/日时依据[：:]\s*当地民用时间/g, ""), e = e.replace(/\bapplyChinaDst\b/g, "中国历史夏令时校正"), e = e.replace(/timeZoneId\s*[：:]\s*"?Asia\/Shanghai"?/gi, "中国标准时区"), e = e.replace(/\bAsia\/Shanghai\b/g, "中国标准时区"), e = e.replace(/(性别[：:][^；;，,\n]+?)(?=出生时间[：:])/g, "$1；"), e = e.replace(/[；;]{2,}/g, "；"), e = e.replace(/[；;]\s*[。]/g, "。"), e = e.replace(/^[；;，,\s]+|[；;，,\s]+$/g, "").trim(), e;
}
function xt(n, e, t) {
  let i = Ce(e);
  i = i.replace(/（(满足|不满足)[，,]\s*(?:reference|candidate|override|baseline|fallback)）/gi, "（$1）"), i = i.replace(/规则（(满足|不满足)）[：:]/g, "（$1）："), i = i.replace(/timeZoneId\s*[：:]\s*"?Asia\/Shanghai"?/gi, "中国标准时区"), i = i.replace(/\bAsia\/Shanghai\b/g, "中国标准时区"), i = i.replace(/双人合盘需另用\s*(?:bazi-synastry|八字合盘)[，,]?\s*(?:仍有专业分析缺口。?)?/gi, ""), i = i.replace(/mode[：:]\s*[a-z-]+/gi, ""), i = jt(i), i = i.replace(/星历警告[：:]\s*\[([^\]]*)\]/g, (a, r) => {
    const o = r.replace(/["'`]/g, "").trim();
    return o ? `星历提醒：${o}` : "";
  }), i = i.replace(/[；;，,]?\s*真实出生瞬时[：:][^；;\n]+/g, ""), i = i.replace(/[；;，,]?\s*出生瞬时\s*\d{4}-\d{2}-\d{2}\s*\d{2}:\d{2}(?::\d{2})?(?:[；;，,]\s*)?/g, ""), i = i.replace(/[；;，,]?\s*排盘口径[：:][^\n。]+。?/g, ""), i = i.replace(/[；;，,]?\s*时辰索引\s*\d+/g, ""), i = i.replace(/出生当地(?:公历)?钟表[：:]/g, "出生时间："), i = i.replace(/出生地钟表\s*(\d{4}-\d{2}-\d{2}\s*\d{2}:\d{2}(?::\d{2})?)[，,]?\s*排盘钟表\s*\1/g, "出生时间：$1"), i = i.replace(/日时依据[：:]\s*当地民用时间/g, ""), i = i.replace(/（终点不含）/g, ""), i = i.replace(/\bUTC\s+(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(?::\d{2})?)/g, "$1"), i = i.replace(/（UTC\+\d+(?::\d{2})?）/g, ""), i = i.replace(/\n?经文来源[：:][^\n]*(?:维基文库|CC BY-SA|wikisource|creativecommons)[^\n]*/g, ""), i = i.replace(/https?:\/\/(?:zh\.wikisource\.org|creativecommons\.org)[^\s)）\n]*/g, ""), i = i.replace(/[（(]\s*[)）]/g, "");
  const s = [
    /^按出生真实瞬时与节气计算，阳男阴女顺行.*$/gm,
    /^按实际交节瞬时及本项目月令分日表确定.*$/gm,
    /^月龄按平均朔望月与相位角近似换算.*$/gm,
    /^配对和透藏只反映原局结构.*$/gm,
    /^日干作为参照，不计作透出的比肩.*$/gm,
    /^神煞为传统旁证，不可单凭命中推断现实结果。$/gm,
    /^此为所列条件下的旺衰模型.*$/gm,
    /^仅为普通月令取格候选.*$/gm,
    /^仅为所列旺衰和格局模型下的基础取向.*$/gm,
    /^候选仅记录规则条件与资料缺口.*$/gm,
    /^病药与通关仅为所列模型的候选.*$/gm,
    /^未提供可计算的参考时刻，不得虚构流年.*$/gm,
    /^只使用本次列出的盘面和时间层级.*$/gm,
    /^快、中、慢只表示盘内相对节奏.*$/gm,
    /^空亡、马星等只给候选触发条件.*$/gm,
    /^未按具体问题选定用神时，本结果只能作为.*$/gm,
    /^未给(?:现实|目标)?期限时.*换算.*$/gm,
    /^动爻、卦数与旺衰不能据此换算绝对日期.*$/gm,
    /^不得将其当成已经算出的结论。$/gm
  ];
  for (const a of s)
    i = i.replace(a, "");
  if (i = i.replace(/[。；]?\s*此为所列条件下的旺衰模型[^。\n]*。?/g, ""), i = i.replace(/[。；]?\s*仅为所列旺衰和格局模型下的基础取向[^\n]*/g, ""), i = i.replace(/[。；]?\s*候选仅记录规则条件与资料缺口[^\n]*/g, ""), i = i.replace(/[。；]?\s*病药与通关仅为所列模型的候选[^\n]*/g, ""), i = i.replace(/[。；]?\s*仅为普通月令取格候选[^\n]*/g, ""), i = i.replace(/；?\s*依据[：:](?:主卦|原动爻|变卦)[^。\n]+。?/g, ""), i = i.replace(/；?\s*未另指定用神时，以世爻为求测者主轴。?/g, ""), i = i.replace(/范围\s*\d{4}-\d{2}-\d{2}[^\n]+分日口径可能不同。/g, ""), i = i.replace(/[；;]?\s*候选来源[^\n；。]+/g, ""), i = i.replace(/（(?:并)?非最终(?:用神或喜忌|用神|喜忌)）[。.]?/g, ""), i = i.replace(/[；;，,]?\s*(?:并)?非最终(?:用神或喜忌|用神|喜忌)[。.]?/g, ""), i = i.replace(/^\s*(?:并)?非最终(?:用神或喜忌|用神|喜忌)[。.\n]?/gm, ""), i = i.replace(/用于八字、姓名分析或起名的出生范围[：:]\s*\{[^\n]+\}\n?/g, ""), n === "【取数与卦象】" && (i = i.replace(/[；;]?\s*(?:上卦|下卦|动爻)=\([^)]+\)除以\d+，余数为\d+，索引为\d+/g, "")), n === "【卦爻辞辅助资料】") {
    if (!t) return "";
    i = i.replace(
      /(?:[主互变]卦[^\s：:]+(?:卦辞|第[1-6]爻爻辞))[：:][^\n]*?原文[：:]/g,
      (a) => `${a.split(/[：:]/)[0]}：`
    );
  }
  return n === "【大运】" && (i = i.replace(/(\d{4}-\d{2}-\d{2})\s+\d{2}:\d{2}(?::\d{2})?/g, "$1")), i = i.replace(/节气[^；\n]+；\s*普通格调候候选。?\n?/g, ""), i = i.replace(/；?\s*仅按运盘计算旺星是否到位；实际可用性须结合水口、门路与实地形势核对。?/g, ""), i = i.replace(/八宅与玄空分开计算，仅按相同坐山连接；多个候选须分别分析。?/g, ""), i = i.replace(/[；;]\s*$/gm, ""), i = i.replace(/\n{3,}/g, `

`).trim(), i;
}
const Dt = /* @__PURE__ */ new Set([
  "【提示词参考时间】",
  "【传统依据】",
  "【计算口径】",
  "【限制】",
  "【限制与任务】",
  "【解读选择】",
  "【阳宅风水】",
  "【主题：综合】",
  "【任务】"
]), Ft = /* @__PURE__ */ new Set([
  "【任务与限制】",
  "【婚恋任务】",
  "【恋爱合婚任务】",
  "【合参任务】",
  "【资料口径】",
  "【模型口径】",
  "【口径】",
  "【传统语境】",
  "【适用边界】",
  "【计算限制】"
]), Rt = /* @__PURE__ */ new Set([
  "【已迁移路线的格局排序】",
  "【取用基础取向】",
  "【调候条件协调】",
  "【通根与月令透干】"
]), Ot = /* @__PURE__ */ new Set([
  "【顶部任务锚点】",
  "【解读与交付契约】",
  "【AI 报告输出规范】"
]), Ke = {
  "【八字命盘】": "【命主资料】",
  "【紫微斗数】": "【命主资料】",
  "【奇门终身局基础盘】": "【命主资料】"
};
function Ht(n) {
  const t = n.replace(/\r\n/g, `
`).trim().split(`
`), i = [];
  for (const s of t) {
    const a = /^(【[^】\n]+】)\s*$/.exec(s.trim()), r = a ? null : /^(【[^】\n]{1,18}】)(.+)$/.exec(s.trim());
    a ? i.push({ header: a[1], bodyLines: [] }) : r && !/^[，。；：、）】》]/.test(r[2].trim()) && (i.length === 0 || i[i.length - 1].bodyLines.length === 0 || /^【[^】]{1,2}】$/.test(r[1]) || /^【(?:七政四余本命|西洋星盘本命|八字命盘|紫微斗数)/.test(r[1])) ? i.push({ header: r[1], bodyLines: [r[2].trim()] }) : i.length === 0 ? i.push({ header: "", bodyLines: [s] }) : i[i.length - 1].bodyLines.push(s);
  }
  return i.map((s) => ({
    header: s.header,
    body: s.bodyLines.join(`
`).trim()
  }));
}
function qn(n, e) {
  var f, p, l, d;
  if (!n || !n.trim()) return "";
  const t = !!(e != null && e.includeClassics), i = (f = e == null ? void 0 : e.mode) != null ? f : "user", s = (p = e == null ? void 0 : e.dedupeRedundantSections) != null ? p : !0, a = Ht(n), r = new Set(a.map((g) => g.header).filter(Boolean)), o = r.has("【解读与交付契约】") || i === "agent", c = r.has("【用神裁定与落位】") && r.has("【格局组合与互制关系】"), u = r.has("【岁运动态与格局引动（压平精要）】"), h = [];
  for (const { header: g, body: y } of a) {
    if (!g) {
      const z = Ce(y);
      z && h.push(z);
      continue;
    }
    if (Dt.has(g) || i === "agent" && Ot.has(g) || o && Ft.has(g) || s && c && Rt.has(g))
      continue;
    let b = y;
    if (!b) {
      /^【[一二三四五六七八九十]+、/.test(g) && h.push(g);
      continue;
    }
    if (g === "【时间】") {
      if (b = Pt(b), !b) continue;
    } else if (g === "【起卦方式】") {
      if (b = Nt(b), !b) continue;
    } else if (g in Ke || g === "【八字命盘概况】" || g === "【紫微命盘概况】") {
      if (b = Ct(b), !b) continue;
    } else {
      if (b = xt(g, b, t), !b) continue;
      if (s && g === "【大运】" && u) {
        const z = (l = b.split(`
`)[0]) == null ? void 0 : l.trim();
        z && /顺行|逆行|起运/.test(z) && (b = z);
      }
    }
    const w = (d = Ke[g]) != null ? d : g;
    h.push(`${w}
${b}`);
  }
  return h.join(`

`).trim();
}
function kt(n, e) {
  return qn(n, {
    includeClassics: !!(e != null && e.includeClassics),
    mode: "agent",
    dedupeRedundantSections: !0
  });
}
function Bt(n) {
  let e = n;
  return e = e.replace(/timeZoneId\s*[：:]\s*"?Asia\/Shanghai"?/gi, "中国标准时区"), e = e.replace(/\bAsia\/Shanghai\b/g, "中国标准时区"), e = e.replace(/[；;，,]?\s*完整资料见结构化结果。?/g, ""), e = e.replace(/（\s*）/g, "").replace(/\(\s*\)/g, ""), e = e.replace(/[；;]{2,}/g, "；"), e = e.replace(/\n{3,}/g, `

`), e.trim();
}
function In(n, e) {
  return e || (n && typeof n == "object" && !Array.isArray(n) && n.detailMode === "full" ? "audit" : "standard");
}
function _n(n, e, t) {
  if (!n || typeof n.text != "string" || !n.text.trim() || e === "audit") return n;
  const i = !!(t != null && t.includeClassics);
  let s;
  return e === "agent" || e === "ultra-compact" ? s = kt(n.text, { includeClassics: i }) : e === "user" ? s = qn(n.text, { includeClassics: i }) : s = Bt(n.text), s === n.text ? n : { ...n, text: s };
}
const Lt = {
  instant: async (n, e) => (await import("./instant-BDa757yt.js")).instant(n, e),
  "random-divination": async (n, e, t) => (await import("./random-divination-bCjFc3E4.js")).randomDivination(n, e, t, Gt),
  calendar: async (n) => (await import("./calendar-tool-D_lhrqmS.js")).calendarTool(n),
  zhouyi: async (n) => (await import("./zhouyi-D4FGRndB.js")).zhouyi(n),
  "number-energy": async (n) => (await import("./number-energy-5VABrOTR.js")).numberEnergy(n),
  "character-query": async (n, e, t) => (await import("./character-query-Ccldxihd.js")).characterQuery(n, t == null ? void 0 : t.characterShard),
  "chinese-name": async (n, e, t) => (await import("./chinese-name-Bq0tBxA5.js")).chineseName(n, t == null ? void 0 : t.characterShard),
  "chinese-naming": async (n, e, t) => (await import("./chinese-naming-DbZ7uvrI.js")).chineseNaming(n, t == null ? void 0 : t.characterShard),
  "bazi-reverse": async (n) => (await import("./bazi-reverse-StuxYmdT.js")).baziReverse(n),
  tarot: async (n, e) => (await import("./tarot-HHDrToV8.js").then((t) => t.b)).calculateTarot(n, e),
  lenormand: async (n, e) => (await import("./lenormand-sqqPueus.js").then((t) => t.b)).calculateLenormand(n, e),
  xiaoliuren: async (n, e) => (await import("./xiaoliuren-Dz-oOPUp.js")).calculateXiaoliuren(n, e),
  ssgw: async (n, e) => (await import("./ssgw-DGYCo9uI.js")).calculateSsgw(n, e),
  zhuge: async (n, e) => (await import("./zhuge-CVVYmHQp.js")).calculateZhuge(n, e),
  "wuyun-liuqi": async (n, e) => (await import("./wuyun-BIDRAjvF.js")).wuyun(n, e),
  "huangji-jingshi": async (n, e) => n.huangji.mode === "reference" ? (await import("./huangji-tables-MOO_WV3J.js")).huangjiReference({ ...n, huangji: n.huangji }, e) : (await import("./huangji-chart-0Pp3dIW8.js")).huangjiChart({ ...n, huangji: n.huangji }, e),
  jinkoujue: async (n, e) => (await import("./jinkoujue-CFb7ZmdO.js")).jinkoujue(n, e),
  liuren: async (n, e) => (await import("./liuren-CyVZ8-Y3.js")).liuren(n, e),
  meihua: async (n, e) => (await import("./meihua-B0PECLU3.js")).meihua(n, e),
  liuyao: async (n, e) => (await import("./liuyao-CdnIhHUi.js").then((t) => t.l)).liuyao(n, e),
  taiyi: async (n, e) => (await import("./taiyi-DSxheDyO.js")).taiyi(n, e),
  qimen: async (n, e) => (await import("./qimen-Bfk2qbno.js")).qimen(n, e),
  "qimen-lifetime": async (n, e) => (await import("./qimen-lifetime-Co5VY1c7.js")).qimenLifetime(n, e),
  bazi: async (n) => (await import("./bazi-CiMKEX4c.js")).baziIndependent(n),
  "bazi-synastry": async (n) => (await import("./bazi-synastry-C9Nk3X-U.js")).baziSynastryIndependent(n),
  bazhai: async (n) => (await import("./bazhai-Kp1fuqL9.js")).bazhai(n),
  xuankong: async (n) => (await import("./xuankong-CDPbJPOZ.js")).xuankong(n),
  residential: async (n) => (await import("./residential-BZWjCA4E.js")).residential(n),
  almanac: async (n) => (await import("./almanac-De2-9nBP.js")).almanac(n),
  qizheng: async (n) => (await import("./qizheng-4oxqppHH.js").then((e) => e.f)).qizheng(n),
  "qizheng-range": async (n) => (await import("./qizheng-range-B5iDIuXF.js")).qizhengRange(n),
  ziwei: async (n) => (await import("./ziwei-lbqiw7_2.js").then((e) => e.h)).ziweiIndependent(n),
  "ziwei-synastry": async (n) => (await import("./ziwei-synastry-COZ2KkAp.js")).ziweiSynastryIndependent(n),
  "bazi-ziwei": async (n) => (await import("./bazi-ziwei-NLqm85w3.js")).baziZiweiIndependent(n),
  astrolabe: async (n, e, t) => (await import("./astrolabe-CzHhfy9_.js").then((i) => i.i)).astrolabeIndependent(n, t),
  "astrolabe-synastry": async (n, e, t) => (await import("./astrolabe-synastry-qggKCAJy.js")).astrolabeSynastryIndependent(n, t),
  "astrolabe-range": async (n, e, t) => (await import("./astrolabe-range-K00il3iW.js")).astrolabeRange(n, t),
  minglu: async (n, e, t) => (await import("./minglu-CM-OwkmC.js")).minglu(n, t),
  fortune: async (n, e, t) => (await import("./fortune-yZnFo-li.js")).fortune(n, t)
};
function Yt(n, e) {
  if (typeof n.referenceTime == "string" && n.referenceTime.trim()) return n.referenceTime;
  for (const t of ["target", "flow", "calendar", "wuyun"]) {
    const i = n[t];
    if (i && typeof i == "object" && !Array.isArray(i)) {
      const s = i;
      if (typeof s.at == "string" && s.at.trim()) return s.at;
      if (typeof s.year == "number" && Number.isFinite(s.year)) return String(s.year);
    }
  }
  return e;
}
async function Gt(n, e, t) {
  var z;
  if (!Un.includes(n)) throw new Error(`暂不支持术数：${n}`);
  const i = S[n].parse(e), s = (z = i.currentTime) != null ? z : (/* @__PURE__ */ new Date()).toISOString(), a = "outputLanguage" in i && typeof i.outputLanguage == "string" ? i.outputLanguage : void 0, r = Be(a), o = a !== void 0 ? (() => {
    const { outputLanguage: T, ...C } = i;
    return C;
  })() : i, c = "prompt" in o && o.prompt !== void 0 ? { promptOptions: o.prompt } : {}, u = Lt[n], h = await u(o, s, t), f = "question" in o && typeof o.question == "string" ? o.question : "", p = n === "random-divination" && "data" in h && h.data && typeof h.data == "object" && "selectedMethod" in h.data && typeof h.data.selectedMethod == "string" ? h.data.selectedMethod : n, l = Yt(o, s), d = "prompt" in o ? o.prompt : void 0, g = In(
    d,
    t == null ? void 0 : t.promptProfile
  ), y = !!(d && typeof d == "object" && !Array.isArray(d) && d.includeClassics === !0), b = g === "agent" || g === "ultra-compact", w = "prompt" in h && h.prompt && typeof h.prompt == "object" ? {
    ...h,
    prompt: zn(
      _n(
        b ? h.prompt : En(
          p,
          h.prompt,
          f,
          t == null ? void 0 : t.promptGuidance,
          l
        ),
        g,
        { includeClassics: y }
      ),
      r,
      p
    )
  } : h;
  return {
    version: "2.0.0",
    method: n,
    currentTime: s,
    ...w,
    ...c,
    ...r ? { outputLanguage: r } : {}
  };
}
function D(n, e) {
  if (!n.input || typeof n.input != "object" || Array.isArray(n.input)) throw new Error(e);
}
function we(n, e) {
  if (n !== void 0) throw new Error(e);
}
const Qe = async ({ request: n, data: e, promptOptions: t, context: i }) => {
  if (D(e, "姓名结果缺少输入资料。"), n.method === "chinese-name") {
    const u = S["chinese-name"].parse({ ...e.input, question: n.question }), { question: h, currentTime: f, ...p } = u, l = S["chinese-name"].shape.prompt.parse(t);
    return await (await import("./chinese-name-Bq0tBxA5.js")).promptForSavedChineseName(e, p, n.question, l, i == null ? void 0 : i.characterShard);
  }
  const s = S["chinese-naming"].parse({ ...e.input, question: n.question }), { question: a, currentTime: r, ...o } = s, c = S["chinese-naming"].shape.prompt.parse(t);
  return await (await import("./chinese-naming-DbZ7uvrI.js")).promptForSavedChineseNaming(e, o, n.question, c, i == null ? void 0 : i.characterShard);
}, Wt = {
  zhouyi: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "周易结果缺少查询资料。"), we(t, "周易经文查询不支持提示词选项。");
    const i = S.zhouyi.parse(e.input);
    return (await import("./zhouyi-D4FGRndB.js")).promptForZhouyi(e, i, n.question);
  },
  calendar: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "历法结果缺少输入资料。"), we(t, "历法资料不支持提示词选项。");
    const i = S.calendar.parse(e.input);
    return await (await import("./calendar-tool-D_lhrqmS.js")).promptForCalendar(e, i, n.question);
  },
  "bazi-reverse": async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "四柱反推结果缺少输入资料。"), we(t, "四柱反推不支持提示词选项。");
    const i = S["bazi-reverse"].parse(e.input);
    return (await import("./bazi-reverse-StuxYmdT.js")).promptForBaziReverse(e, i, n.question);
  },
  "chinese-name": Qe,
  "chinese-naming": Qe,
  "character-query": async ({ request: n, data: e, promptOptions: t, context: i }) => {
    const s = S["character-query"].parse({ query: e.query, question: n.question });
    return we(t, "汉字查询不支持提示词选项。"), await (await import("./character-query-Ccldxihd.js")).promptForSavedCharacterQuery(e, s.query, n.question, i == null ? void 0 : i.characterShard);
  },
  "number-energy": async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "数字能量结果缺少号码资料。");
    const i = S["number-energy"].parse({ ...e.input, question: n.question }), s = S["number-energy"].shape.prompt.parse(t);
    return (await import("./number-energy-5VABrOTR.js")).promptForSavedNumberEnergy(e, i, n.question, s);
  },
  instant: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "即时盘缺少起盘资料。"), we(t, "即时盘不支持提示词选项。");
    const i = S.instant.parse({ ...e.input, question: n.question });
    return await (await import("./instant-BDa757yt.js")).promptForSavedInstant(e, i, n.question);
  },
  almanac: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "黄历结果缺少原始资料。");
    const i = S.almanac.parse({ ...e.input, question: n.question }), s = S.almanac.shape.prompt.parse(t);
    return await (await import("./almanac-De2-9nBP.js")).promptForSavedAlmanac(e, i, n.question, s);
  },
  "huangji-jingshi": async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    if (e.kind === "range") {
      D(e, "皇极经世范围结果缺少原始输入。");
      const r = e.input, o = S["huangji-jingshi"].parse({ huangji: r.huangji, range: r.range, question: n.question, prompt: i });
      if (o.huangji.mode !== "datetime") throw new Error("皇极范围仅支持年月日时模式。");
      return await (await import("./huangji-chart-0Pp3dIW8.js")).promptForHuangjiRange(e, { ...o, huangji: o.huangji }, t);
    }
    const s = S["huangji-jingshi"].parse({ huangji: e.input, question: n.question, prompt: i });
    return s.huangji.mode === "reference" ? (await import("./huangji-tables-MOO_WV3J.js")).promptForHuangjiReference(e, { ...s, huangji: s.huangji }, t) : await (await import("./huangji-chart-0Pp3dIW8.js")).promptForHuangjiChart(e, { ...s, huangji: s.huangji }, t);
  },
  residential: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "住宅风水结果缺少原始资料。");
    const i = S.residential.parse({ ...e.input, question: n.question }), s = S.residential.shape.prompt.parse(t);
    return (await import("./residential-BZWjCA4E.js")).promptForSavedResidential(e, { person: i.person, orientation: i.orientation, construction: i.construction, mode: i.mode, confirmJianXiang: i.confirmJianXiang, flow: i.flow }, n.question, s);
  },
  xuankong: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "玄空结果缺少原始资料。");
    const i = S.xuankong.parse({ ...e.input, question: n.question }), s = S.xuankong.shape.prompt.parse(t);
    return (await import("./xuankong-CDPbJPOZ.js")).promptForSavedXuankong(e, { construction: i.construction, orientation: i.orientation, mode: i.mode, confirmJianXiang: i.confirmJianXiang, flow: i.flow }, n.question, s);
  },
  bazhai: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "八宅结果缺少原始资料。");
    const i = S.bazhai.parse({ ...e.input, question: n.question }), s = S.bazhai.shape.prompt.parse(t);
    return (await import("./bazhai-Kp1fuqL9.js")).promptForSavedBazhai(e, { person: i.person, house: i.house }, n.question, s);
  }
};
function Q(n, e, t) {
  return async ({ request: i, data: s, promptOptions: a, context: r }) => {
    D(s, e);
    const o = S[n], c = o.parse({ ...s.input, question: i.question }), u = o.shape.prompt.parse(a);
    return t(s, c, i.question, u, r);
  };
}
const Zt = {
  "astrolabe-range": Q("astrolabe-range", "星盘出生范围结果缺少输入。", async (n, e, t, i, s) => (await import("./astrolabe-range-K00il3iW.js")).promptForSavedAstrolabeRange(n, e, t, i, s)),
  "astrolabe-synastry": Q("astrolabe-synastry", "双盘结果缺少出生资料。", async (n, e, t, i, s) => (await import("./astrolabe-synastry-qggKCAJy.js")).promptForSavedAstrolabeSynastryIndependent(n, e, t, i, s)),
  astrolabe: Q("astrolabe", "星盘结果缺少出生资料。", async (n, e, t, i, s) => (await import("./astrolabe-CzHhfy9_.js").then((a) => a.i)).promptForSavedAstrolabeIndependent(n, e, t, i, s)),
  "bazi-ziwei": Q("bazi-ziwei", "合参结果缺少出生资料。", async (n, e, t, i) => (await import("./bazi-ziwei-NLqm85w3.js")).promptForSavedBaziZiweiIndependent(n, e, t, i)),
  "ziwei-synastry": Q("ziwei-synastry", "紫微双盘结果缺少双方出生资料。", async (n, e, t, i) => (await import("./ziwei-synastry-COZ2KkAp.js")).promptForSavedZiweiSynastryIndependent(n, e, t, i)),
  ziwei: Q("ziwei", "紫微结果缺少出生资料。", async (n, e, t, i) => (await import("./ziwei-lbqiw7_2.js").then((s) => s.h)).promptForSavedZiweiIndependent(n, e, t, i)),
  "qizheng-range": Q("qizheng-range", "七政出生范围结果缺少输入。", async (n, e, t, i) => (await import("./qizheng-range-B5iDIuXF.js")).promptForSavedQizhengRange(n, e, t, i)),
  qizheng: Q("qizheng", "七政四余结果缺少出生资料。", async (n, e, t, i) => (await import("./qizheng-4oxqppHH.js").then((s) => s.f)).promptForSavedQizheng(n, e, t, i)),
  minglu: Q("minglu", "命录结果缺少出生资料。", async (n, e, t, i, s) => {
    const { question: a, currentTime: r, prompt: o, ...c } = e;
    return (await import("./minglu-CM-OwkmC.js")).promptForSavedMinglu(n, c, t, i, s);
  }),
  fortune: async ({ request: n, data: e, currentTime: t, promptOptions: i, context: s }) => {
    D(e, "运势结果缺少输入资料。");
    const a = S.fortune.parse({ ...e.input, question: n.question }), r = S.fortune.shape.prompt.parse(i), { question: o, prompt: c, ...u } = a;
    return (await import("./fortune-yZnFo-li.js")).promptForSavedFortune(e, u, n.question, r, t, s);
  },
  "bazi-synastry": async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "八字双盘结果缺少双方出生资料。");
    const i = S["bazi-synastry"].parse({ ...e.input, question: n.question, prompt: t });
    return await (await import("./bazi-synastry-C9Nk3X-U.js")).promptForSavedBaziSynastryIndependent(e, { person1: i.person1, person2: i.person2, relationship: i.relationship, ...i.referenceTime ? { referenceTime: i.referenceTime } : {}, ...i.syncYears ? { syncYears: i.syncYears } : {}, compareCandidates: i.compareCandidates, comparisonPage: i.comparisonPage }, n.question, i.prompt);
  },
  bazi: async ({ request: n, data: e, promptOptions: t }) => {
    D(e, "八字预览结果缺少原始出生资料。");
    const i = S.bazi.parse({ ...e.input, question: n.question, prompt: t }), { birth: s, birthRange: a, gender: r, referenceTime: o, timelineYear: c, dailyRange: u, rules: h, prompt: f } = i;
    return await (await import("./bazi-CiMKEX4c.js")).promptForBaziIndependent(e, { birth: s, birthRange: a, gender: r, referenceTime: o, timelineYear: c, dailyRange: u, rules: h }, n.question, f);
  },
  "qimen-lifetime": async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    D(e, "奇门终身局结果缺少原始出生资料。");
    const s = S["qimen-lifetime"].parse({ ...e.input, question: n.question, prompt: i }), { birth: a, birthRange: r, name: o, gender: c, method: u, juMethod: h, topics: f, stagePolicy: p, periodRange: l, prompt: d } = s;
    return await (await import("./qimen-lifetime-Co5VY1c7.js")).promptForQimenLifetime(e, { birth: a, birthRange: r, name: o, gender: c, method: u, juMethod: h, topics: f, stagePolicy: p, periodRange: l }, n.question, d, t);
  }
}, Ut = async ({ request: n, data: e, currentTime: t, promptOptions: i, context: s }) => {
  if (typeof e.selectedMethod != "string" || !nt.includes(e.selectedMethod) || !e.result || typeof e.result != "object" || Array.isArray(e.result) || !("method" in e.result) || e.result.method !== e.selectedMethod) throw new Error("随机占法结果缺少一致的已选术数和盘面。");
  if (s != null && s.enabledMethods && !s.enabledMethods.includes(e.selectedMethod)) throw new Error("原占法未在当前服务启用。");
  const a = e.selectedMethod, r = bn.parse({ method: a, result: e.result, question: n.question, currentTime: t }), o = An[a];
  return o({
    request: r,
    data: r.result.data,
    currentTime: t,
    promptOptions: i === void 0 ? r.result.promptOptions : i,
    context: s
  });
}, An = {
  "random-divination": Ut,
  qimen: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./qimen-Bfk2qbno.js"), a = S.qimen.shape.prompt.parse(i);
    if (e.kind === "range") {
      D(e, "奇门范围结果缺少原始输入。");
      const r = e.input, o = S.qimen.parse({ question: n.question, range: r.range, qimen: r.qimen, prompt: a });
      return await s.promptForQimenRange(e, o, t);
    }
    if (!Array.isArray(e.jiuGongGe)) throw new Error("结果缺少必要盘面资料。");
    if (!et(String(e.scope), a == null ? void 0 : a.scope)) throw new Error("提示词时间范围与奇门盘层级不一致。");
    return await s.promptForQimen(e, n.question, a, t);
  },
  taiyi: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./taiyi-DSxheDyO.js");
    if (e.kind === "range") {
      D(e, "太乙范围结果缺少原始输入。");
      const r = e.input, o = S.taiyi.parse({ taiyi: r.taiyi, range: r.range, question: n.question, prompt: i });
      return await s.promptForTaiyiRange(e, o, t);
    }
    const a = S.taiyi.parse({ taiyi: e.input, question: n.question, prompt: i });
    return await s.promptForTaiyi(e, a, t);
  },
  liuyao: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./liuyao-CdnIhHUi.js").then((r) => r.l), a = S.liuyao.shape.prompt.parse(i);
    if (e.kind === "range") {
      D(e, "六爻范围结果缺少原始输入。");
      const r = e.input, o = S.liuyao.parse({ range: r.range, liuyao: r.liuyao, question: n.question, prompt: a });
      return await (await import("./liuyao-range-BdtggidI.js")).promptForLiuyaoRange(e, o, t);
    }
    return await s.promptForLiuyao(e, n.question, a, t);
  },
  meihua: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./meihua-B0PECLU3.js"), a = S.meihua.shape.prompt.parse(i);
    return await s.promptForMeihua(e, n.question, a, t);
  },
  liuren: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./liuren-CyVZ8-Y3.js"), a = S.liuren.shape.prompt.parse(i);
    if (e.kind === "range") {
      D(e, "大六壬范围结果缺少原始输入。");
      const r = e.input, o = S.liuren.parse({ question: n.question, range: r.range, liuren: r.liuren, prompt: a });
      return await s.promptForLiurenRange(e, o, t);
    }
    return await s.promptForLiuren(e, n.question, a, t);
  },
  jinkoujue: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./jinkoujue-CFb7ZmdO.js"), a = S.jinkoujue.shape.prompt.parse(i);
    if (e.kind === "range") {
      D(e, "金口诀范围结果缺少原始输入。");
      const r = e.input, o = S.jinkoujue.parse({ question: n.question, range: r.range, jinkoujue: r.jinkoujue, prompt: a });
      return await s.promptForJinkouRange(e, o, t);
    }
    return await s.promptForJinkoujue(e, n.question, a, t);
  },
  "wuyun-liuqi": async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./wuyun-BIDRAjvF.js"), a = S["wuyun-liuqi"].parse({ wuyun: e.input, question: n.question, prompt: i });
    return s.promptForWuyun(e, a, t);
  },
  xiaoliuren: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    if (typeof e.primary != "object" || e.primary === null) throw new Error("结果缺少必要盘面资料。");
    const s = await import("./xiaoliuren-Dz-oOPUp.js"), a = S.xiaoliuren.shape.prompt.parse(i);
    return s.promptForXiaoliuren(e, n.question, a, t);
  },
  tarot: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    if (!Array.isArray(e.cards)) throw new Error("结果缺少必要盘面资料。");
    const s = await import("./tarot-HHDrToV8.js").then((r) => r.b), a = S.tarot.shape.prompt.parse(i);
    return s.promptForTarot(e, n.question, a, t);
  },
  lenormand: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    if (!Array.isArray(e.cards)) throw new Error("结果缺少必要盘面资料。");
    const s = await import("./lenormand-sqqPueus.js").then((r) => r.b), a = S.lenormand.shape.prompt.parse(i);
    return s.promptForLenormand(e, n.question, a, t);
  },
  ssgw: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    if (typeof e.number != "number") throw new Error("结果缺少必要盘面资料。");
    const s = await import("./ssgw-DGYCo9uI.js"), a = S.ssgw.shape.prompt.parse(i);
    return s.promptForSsgw(e, n.question, a, t);
  },
  zhuge: async ({ request: n, data: e, currentTime: t, promptOptions: i }) => {
    const s = await import("./zhuge-CVVYmHQp.js"), a = S.zhuge.shape.prompt.parse(i);
    return s.promptForZhuge(e, n.question, a, t);
  }
}, Kt = { ...Wt, ...Zt, ...An };
async function ms(n, e) {
  var g, y, b, w;
  const t = bn.parse(n);
  if (t.method !== t.result.method) throw new Error("术数与已有结果不一致。");
  const i = t.result.data, s = (g = t.currentTime) != null ? g : (/* @__PURE__ */ new Date()).toISOString(), a = t.prompt === void 0 ? t.result.promptOptions : t.prompt, r = await Kt[t.method]({ request: t, data: i, currentTime: s, promptOptions: a, context: e }), o = t.method === "random-divination" && typeof i.selectedMethod == "string" ? i.selectedMethod : t.method, c = i.input && typeof i.input == "object" && !Array.isArray(i.input) ? i.input : void 0, u = (w = (b = (y = typeof (c == null ? void 0 : c.referenceTime) == "string" && c.referenceTime.trim() ? c.referenceTime : void 0) != null ? y : c != null && c.flow && typeof c.flow == "object" && typeof c.flow.year == "number" ? String(c.flow.year) : void 0) != null ? b : c != null && c.target && typeof c.target == "object" && typeof c.target.year == "number" ? String(c.target.year) : void 0) != null ? w : s, h = In(a, e == null ? void 0 : e.promptProfile), f = !!(a && typeof a == "object" && !Array.isArray(a) && a.includeClassics === !0), p = h === "agent" || h === "ultra-compact", l = Be(
    t.outputLanguage !== void 0 ? t.outputLanguage : t.result.outputLanguage
  ), d = zn(
    _n(
      p ? r : En(
        o,
        r,
        t.question,
        e == null ? void 0 : e.promptGuidance,
        u
      ),
      h,
      { includeClassics: f }
    ),
    l,
    o
  );
  return {
    version: "2.0.0",
    method: t.method,
    currentTime: s,
    source: "caller-supplied-result",
    prompt: d,
    ...l ? { outputLanguage: l } : {}
  };
}
const Qt = tt.shape.prompt.unwrap().shape, Vt = it.shape.prompt.unwrap().shape, Xt = st.shape.prompt.unwrap().shape, Jt = at.shape.prompt.unwrap().shape, se = rt.shape.prompt.unwrap().shape, ae = ot.shape.prompt.unwrap().shape, Te = ct.shape.prompt.unwrap().shape, Re = ut.shape.prompt.unwrap().shape, Ve = lt.shape.prompt.unwrap().shape, Xe = ht.shape.prompt.unwrap().shape, ei = {
  zhouyi: { modes: ["hexagram", "search"], note: "按卦序、卦名或原文检索；可选爻位并保留维基文库对应修订版本及许可。" },
  calendar: { kinds: ["solar-term", "moon-phase", "time-scales", "true-solar", "solar-illumination"], note: "节气、月相、时间尺度、真太阳时与太阳光照；实时时差及历史时间细节有模型限制。" },
  "number-energy": { topicIds: ["general"], subtopics: { general: [{ id: "number-energy", label: "号码能量" }] }, scopeIds: ["custom"], defaultScope: "custom", purposes: ["general", "phone", "plate"], note: "号码由用户提供；八星与数理为民俗取象，不证明现实效果。" },
  "character-query": { actions: ["text", "search"], note: "可查询字形、笔画和释义；字典原文按需加载，缺文明确标记。筛选支持分页。" },
  "chinese-name": { topicIds: ["general"], subtopics: { general: [{ id: "name-analysis", label: "姓名解析" }] }, scopeIds: ["natal", "event", "custom"], defaultScope: "natal", note: "单姓或复姓、一字或二字名；可指定五行或提供出生资料。出生模型是条件取向，并非最终喜用。" },
  "chinese-naming": { topicIds: ["general"], subtopics: { general: [{ id: "naming", label: "起名方案" }] }, scopeIds: ["natal", "event", "custom"], defaultScope: "natal", genders: ["general", "male", "female"], note: "支持一字或二字名、偏好字、忌用字、辈分字位置及可选出生资料。" },
  "bazi-reverse": { note: "四柱按标准北京时间和 23 点换日搜索；候选为时间范围，不能当作确定出生时间。候选 birthRange 可用于姓名分析与起名。" },
  instant: { types: ["bazi", "ziwei", "bazi-ziwei", "astrolabe", "qizheng"], note: "即时盘不等于个人出生盘；星盘、七政及真太阳时需要观测地点，追问复用保存的起盘时刻。" },
  "random-divination": { note: "明确要求随机选择占法时，从已启用的候选术数中选择并生成一次结果；追问使用已选术数和原盘。太乙使用北京时间所在年年计，塔罗与雷诺曼默认单张。" },
  bazi: { topics: mt.map((n) => ({ id: n, label: yt[n].label })), schools: Ye.map((n) => ({ id: n, label: gt[n].label })), detailModes: ["compact", "full"], scopes: ["natal", "full", "dayun", "year", "month", "day", "hour"], note: "支持 birth 或最长两小时的 birthRange（后者可直接承接四柱反推候选）；选择具体岁运层级需精确出生、性别与 referenceTime。包含四柱、旺衰、格局、调候、用神裁定、大运流年及 71 项本命神煞；双人合盘使用 bazi-synastry。" },
  "bazi-synastry": { relationships: ["marriage", "career", "friendship", "children", "parents", "siblings"], schools: Ye, detailModes: ["compact", "full"], note: "出生时段未选择时自动比较全部候选组合；指定各方 candidateIndex 后可查看逐项双盘，含夫妻宫天地德合/天克地冲、双方喜忌覆盖及可选 referenceTime 岁运合参；变化事实通过 comparisonPage 与 nextOffset 分页，最多 2048 组。" },
  bazhai: { schools: Vt.schools.unwrap().element.options, includeClassics: !0, note: "八宅明镜：支持命卦或出生资料、坐山或角度测量，不含玄空飞星与实地形峦。" },
  xuankong: { modes: ["下卦", "替卦"], schools: Xt.schools.unwrap().element.options, includeClassics: !0, note: "玄空飞星：交运与山向边界保留候选；替卦须确认兼向，城门仅列盘面，不含实地形峦。" },
  residential: { modes: ["下卦", "替卦"], schools: Jt.schools.unwrap().element.options, includeClassics: !0, note: "住宅风水：八宅和玄空分层；未提供建造年不排玄空，不生成综合总分。" },
  almanac: { topics: ["move", "marriage", "opening", "contract", "travel", "medical", "study", "burial", "renovation", "custom"], detailModes: ["compact", "full"], schools: Qt.schools.unwrap().element.options, includeClassics: !0, note: "黄历择日：综合宜忌、建除黄黑道、神煞（含四离四绝、十恶大败、杨公忌、三娘煞等）、二十八宿、九星、参与人冲克及优选/次选/慎用分级；支持 page 分页及正午月相背景，超过 7 天提示词默认简版。" },
  "qizheng-range": { ...Ge, scopeIds: ae.scope.unwrap().options, eventDetail: ae.eventDetail.unwrap().options, schools: ae.schools.unwrap().element.options, includeClassics: !0, defaultScope: "natal", note: "逐秒分页比较本命及可选流曜时点；提供 flow 时默认 full。范围上限两小时，按 nextCursor 续取全部页面；周期事件须显式启用并缩小分页。includeStarMeanings 可附未校核的项目整理取象。" },
  qizheng: { ...Ge, scopeIds: ae.scope.unwrap().options, eventDetail: ae.eventDetail.unwrap().options, schools: ae.schools.unwrap().element.options, includeClassics: !0, defaultScope: "natal", note: "本命包含神煞、恩难、命宫宿度、十干化曜及日月天文资料；提供 flow 时默认 full，可用 periodEvents 启用周期事件。includeStarMeanings 可附未校核的项目整理取象；行限提供洞微百岁定式参考，实测交限岁数未作唯一裁定。" },
  "bazi-ziwei": { topics: Te.topic.unwrap().options, detailLevels: Te.detailLevel.unwrap().options, baziSchools: Te.baziSchools.unwrap().element.options, ziweiSchools: Te.ziweiSchools.unwrap().element.options, note: "共用出生资料；未知时辰按两盘真实时间交集比较。" },
  "ziwei-synastry": { relationships: ["marriage", "career", "friendship", "children", "parents", "siblings"], schools: ["sanhe", "feixing", "sihua", "zhongzhou"], detailModes: ["compact", "full"], note: "本命同支叠宫与生年四化跨盘定位；可比较全部出生时段候选，变化事实按 comparisonPage 分页。" },
  ziwei: { topicIds: ft.shape.prompt.unwrap().shape.topic.unwrap().options, schools: ["sanhe", "feixing", "sihua", "zhongzhou"], scopes: ["origin", "full", "decadal", "yearly", "monthly", "daily", "hourly", "age"], note: "支持精确出生、民用时辰或未知时辰；选择运限须提供不早于全部候选的 referenceTime，可用 candidateIndex 聚焦候选。" },
  "astrolabe-range": { topicIds: se.topic.unwrap().options, schools: se.schools.unwrap().element.options, eventDetail: se.eventDetail.unwrap().options, note: "出生时间逐秒分页；本命每页最多 20 秒，推运最多 2 秒，周期事件每页 1 秒且周期页为 1 日；出生与周期游标分别续取。" },
  astrolabe: { topicIds: se.topic.unwrap().options, schools: se.schools.unwrap().element.options, eventDetail: se.eventDetail.unwrap().options, techniques: ["transit", "solar-return", "secondary", "solar-arc"], periodEventKinds: ["transit_aspect", "sky_aspect", "station", "sign_ingress", "house_ingress", "moon_phase", "eclipse"], note: "本命及指定时点推运；可指定太阳返照地点，可选四颗小行星和最多 7 日一页的周期扫描；出生范围使用 astrolabe-range。" },
  "astrolabe-synastry": { schools: ["modern", "traditional", "hellenistic", "timing"], note: "双人本命盘、五种跨盘相位、双向落宫和传统接纳互溶；不含动态运限。" },
  "qimen-lifetime": { topics: ["career", "wealth", "marriage", "health", "academic", "relocation", "family", "children", "partnership"], schools: Re.schools.unwrap().element.options, scopes: Re.scope.unwrap().options, detailModes: Re.detailMode.unwrap().options, stageModels: ["pillarFourLimits", "palaceWalk", "fushiAlternating", "decadalGanzhi"], note: "支持精确出生或范围候选秒、本命盘、四种分运模型及可选流年动态扫描。" },
  minglu: { topics: Ve.topic.unwrap().options, detailModes: Ve.detailMode.unwrap().options, note: "综合命录聚合：复用八字、紫微、西洋星盘与八宅命卦，生成分节 Markdown 与提示词。" },
  fortune: { topics: Xe.topic.unwrap().options, detailModes: Xe.detailMode.unwrap().options, scopes: ["daily", "monthly", "yearly"], includeClassics: !0, note: "日运、月运、年运推演：不选案例时按流时历法与五运六气输出通用运势；传入 birth/gender/location 时结合个人八字喜忌、紫微流运与星盘行运输出定制化趋势概览与报告提示词。" },
  ...xe,
  liuyao: { ...xe.liuyao, liuyaoTemplate: dt.shape.prompt.unwrap().shape.liuyaoTemplate.unwrap().options },
  liuren: { ...xe.liuren, liurenTemplate: pt.shape.prompt.unwrap().shape.liurenTemplate.unwrap().options }
};
function ys(n) {
  return Object.fromEntries(n.map((e) => [e, ei[e]]));
}
function bs(n) {
  if (!n || typeof n != "object" || !("data" in n)) return;
  const e = n.data;
  if (!e || typeof e != "object" || !("sections" in e) || !Array.isArray(e.sections)) return;
  const t = e.sections.filter(
    (i) => !!i && typeof i == "object" && typeof i.title == "string" && typeof i.markdown == "string"
  );
  return t.length ? t : void 0;
}
const ni = [
  "instant",
  "random-divination",
  "calendar",
  "zhouyi",
  "number-energy",
  "character-query",
  "chinese-name",
  "chinese-naming",
  "bazi-reverse",
  "tarot",
  "lenormand",
  "xiaoliuren",
  "ssgw",
  "zhuge",
  "wuyun-liuqi",
  "huangji-jingshi",
  "jinkoujue",
  "liuren",
  "meihua",
  "liuyao",
  "taiyi",
  "qimen",
  "qimen-lifetime",
  "bazi",
  "bazi-synastry",
  "bazhai",
  "xuankong",
  "residential",
  "almanac",
  "qizheng",
  "qizheng-range",
  "ziwei",
  "ziwei-synastry",
  "bazi-ziwei",
  "astrolabe",
  "astrolabe-synastry",
  "astrolabe-range",
  "minglu",
  "fortune"
], ti = {
  instant: "即时起盘",
  "random-divination": "随机起卦",
  calendar: "历法与天文",
  zhouyi: "周易经文",
  "number-energy": "数字能量",
  "character-query": "汉字查询",
  "chinese-name": "姓名分析",
  "chinese-naming": "中文起名",
  "bazi-reverse": "四柱反推",
  tarot: "塔罗牌",
  lenormand: "雷诺曼",
  xiaoliuren: "小六壬",
  ssgw: "三山国王灵签",
  zhuge: "诸葛神数",
  "wuyun-liuqi": "五运六气",
  "huangji-jingshi": "皇极经世",
  jinkoujue: "金口诀",
  liuren: "大六壬",
  meihua: "梅花易数",
  liuyao: "六爻",
  taiyi: "太乙神数",
  qimen: "奇门遁甲",
  "qimen-lifetime": "奇门终身局",
  bazi: "八字排盘",
  "bazi-synastry": "八字合盘",
  bazhai: "八宅风水",
  xuankong: "玄空飞星",
  residential: "阳宅风水",
  almanac: "黄历择日",
  qizheng: "七政四余",
  "qizheng-range": "七政四余出生范围",
  ziwei: "紫微斗数",
  "ziwei-synastry": "紫微合盘",
  "bazi-ziwei": "八字紫微合参",
  astrolabe: "西洋星盘",
  "astrolabe-synastry": "西洋星盘合盘",
  "astrolabe-range": "西洋星盘出生范围",
  minglu: "个人命录",
  fortune: "流运运势"
}, Ie = /* @__PURE__ */ new Set([
  "liuyao",
  "meihua",
  "qimen",
  "liuren",
  "jinkoujue",
  "xiaoliuren",
  "tarot",
  "lenormand",
  "ssgw",
  "zhuge",
  "instant",
  "random-divination"
]), ii = /* @__PURE__ */ new Set([
  "bazi",
  "ziwei",
  "bazi-ziwei",
  "astrolabe-range",
  "qizheng-range",
  "bazi-synastry",
  "ziwei-synastry",
  "bazi-reverse",
  "qimen-lifetime"
]), si = /* @__PURE__ */ new Set([
  "tarot",
  "lenormand",
  "astrolabe",
  "astrolabe-synastry",
  "astrolabe-range"
]), ai = /* @__PURE__ */ new Set(["ssgw", "zhuge"]), ri = /* @__PURE__ */ new Set([
  "xiaoliuren",
  "meihua",
  "jinkoujue",
  "lenormand",
  "fortune",
  "ssgw",
  "random-divination",
  "character-query",
  "number-energy",
  "calendar"
]), oi = /* @__PURE__ */ new Set([
  "bazi-ziwei",
  "minglu",
  "qimen",
  "liuren",
  "residential",
  "qimen-lifetime",
  "taiyi",
  "huangji-jingshi",
  "qizheng",
  "astrolabe"
]), ci = [
  ["運", "运"],
  ["勢", "势"],
  ["測", "测"],
  ["盤", "盘"],
  ["簽", "签"],
  ["靈", "灵"],
  ["數", "数"],
  ["風", "风"],
  ["曆", "历"],
  ["黃", "黄"],
  ["擇", "择"],
  ["開", "开"],
  ["業", "业"],
  ["遷", "迁"],
  ["結", "结"],
  ["戀", "恋"],
  ["愛", "爱"],
  ["財", "财"],
  ["學", "学"],
  ["試", "试"],
  ["離", "离"],
  ["辭", "辞"],
  ["職", "职"],
  ["換", "换"],
  ["買", "买"],
  ["賣", "卖"],
  ["車", "车"],
  ["號", "号"],
  ["機", "机"],
  ["門", "门"],
  ["陽", "阳"],
  ["陰", "阴"],
  ["時", "时"],
  ["間", "间"],
  ["點", "点"],
  ["歲", "岁"],
  ["經", "经"],
  ["傳", "传"],
  ["醫", "医"],
  ["氣", "气"],
  ["聖", "圣"],
  ["諸", "诸"],
  ["羅", "罗"],
  ["衛", "卫"],
  ["鬥", "斗"],
  ["書", "书"],
  ["畫", "画"],
  ["筆", "笔"],
  ["義", "义"],
  ["釋", "释"],
  ["詢", "询"],
  ["對", "对"],
  ["雙", "双"],
  ["沖", "冲"],
  ["剋", "克"],
  ["問", "问"],
  ["題", "题"],
  ["幫", "帮"],
  ["準", "准"],
  ["確", "确"],
  ["這", "这"],
  ["個", "个"],
  ["麼", "么"],
  ["為", "为"],
  ["與", "与"],
  ["還", "还"],
  ["會", "会"],
  ["沒", "没"],
  ["過", "过"],
  ["來", "来"],
  ["說", "说"],
  ["話", "话"],
  ["長", "长"],
  ["遠", "远"],
  ["總", "总"],
  ["檔", "档"],
  ["錄", "录"],
  ["體", "体"],
  ["現", "现"],
  ["實", "实"],
  ["夢", "梦"],
  ["鬱", "郁"],
  ["煩", "烦"],
  ["憂", "忧"],
  ["慮", "虑"],
  ["壓", "压"],
  ["難", "难"],
  ["損", "损"],
  ["險", "险"],
  ["關", "关"],
  ["係", "系"],
  ["侶", "侣"],
  ["親", "亲"],
  ["婦", "妇"],
  ["兒", "儿"],
  ["孫", "孙"],
  ["鄰", "邻"],
  ["廣", "广"],
  ["東", "东"],
  ["華", "华"],
  ["國", "国"],
  ["際", "际"],
  ["區", "区"],
  ["邊", "边"],
  ["飛", "飞"],
  ["廳", "厅"],
  ["臥", "卧"],
  ["廚", "厨"],
  ["廁", "厕"],
  ["裝", "装"],
  ["購", "购"],
  ["貸", "贷"],
  ["債", "债"],
  ["錢", "钱"],
  ["賺", "赚"],
  ["虧", "亏"],
  ["賠", "赔"],
  ["獎", "奖"],
  ["調", "调"],
  ["崗", "岗"],
  ["約", "约"],
  ["談", "谈"],
  ["競", "竞"],
  ["標", "标"],
  ["敗", "败"],
  ["勝", "胜"],
  ["訟", "讼"],
  ["糾", "纠"],
  ["紛", "纷"],
  ["丟", "丢"],
  ["尋", "寻"],
  ["遺", "遗"],
  ["漢", "汉"],
  ["詞", "词"],
  ["語", "语"],
  ["讀", "读"],
  ["寫", "写"],
  ["選", "选"],
  ["擇", "择"],
  ["動", "动"],
  ["靜", "静"],
  ["變", "变"],
  ["化", "化"],
  ["極", "极"],
  ["宮", "宫"],
  ["祿", "禄"],
  ["權", "权"],
  ["科", "科"],
  ["忌", "忌"],
  ["曜", "曜"],
  ["宿", "宿"],
  ["餘", "余"],
  ["龜", "龟"],
  ["銅", "铜"],
  ["幣", "币"],
  ["搖", "摇"],
  ["擲", "掷"],
  ["隱", "隐"],
  ["瞞", "瞒"],
  ["騙", "骗"],
  ["錯", "错"],
  ["亂", "乱"],
  ["斷", "断"],
  ["決", "决"],
  ["終", "终"],
  ["順", "顺"],
  ["逆", "逆"],
  ["進", "进"],
  ["退", "退"],
  ["歸", "归"],
  ["發", "发"],
  ["達", "达"],
  ["興", "兴"],
  ["旺", "旺"],
  ["衰", "衰"],
  ["病", "病"],
  ["痛", "痛"],
  ["養", "养"],
  ["補", "补"],
  ["瀉", "泻"],
  ["陰", "阴"],
  ["曆", "历"],
  ["農", "农"],
  ["節", "节"],
  ["閏", "闰"],
  ["滿", "满"],
  ["虧", "亏"],
  ["廳", "厅"],
  ["樓", "楼"],
  ["層", "层"],
  ["戶", "户"],
  ["鋪", "铺"],
  ["廠", "厂"],
  ["辦", "办"],
  ["從", "从"],
  ["頭", "头"],
  ["剛", "刚"],
  ["裡", "里"],
  ["後", "后"],
  ["復", "复"],
  ["雜", "杂"],
  ["簡", "简"],
  ["單", "单"],
  ["細", "细"],
  ["膩", "腻"],
  ["詳", "详"],
  ["預", "预"],
  ["報", "报"],
  ["應", "应"],
  ["驗", "验"],
  ["證", "证"],
  ["據", "据"],
  ["圖", "图"],
  ["表", "表"],
  ["評", "评"],
  ["審", "审"],
  ["當", "当"],
  ["幹", "干"],
  ["廳", "厅"],
  ["請", "请"],
  ["謝", "谢"],
  ["願", "愿"],
  ["給", "给"],
  ["讓", "让"],
  ["聽", "听"],
  ["見", "见"],
  ["覺", "觉"],
  ["認", "认"],
  ["識", "识"],
  ["記", "记"],
  ["憶", "忆"],
  ["忘", "忘"],
  ["該", "该"],
  ["須", "须"],
  ["寶", "宝"],
  ["貝", "贝"],
  ["媽", "妈"],
  ["爺", "爷"],
  ["奶", "奶"],
  ["師", "师"],
  ["友", "友"],
  ["伴", "伴"],
  ["婚", "婚"],
  ["嫁", "嫁"],
  ["娶", "娶"],
  ["懷", "怀"],
  ["孕", "孕"],
  ["產", "产"],
  ["壽", "寿"],
  ["福", "福"],
  ["災", "灾"],
  ["禍", "祸"],
  ["殺", "杀"],
  ["破", "破"],
  ["狼", "狼"],
  ["廉", "廉"],
  ["貞", "贞"],
  ["貪", "贪"],
  ["陰", "阴"],
  ["陽", "阳"],
  ["梁", "梁"],
  ["機", "机"],
  ["巨", "巨"],
  ["門", "门"],
  ["點", "点"],
  ["鐘", "钟"],
  ["分", "分"],
  ["秒", "秒"],
  ["區", "区"],
  ["範", "范"],
  ["圍", "围"],
  ["較", "较"],
  ["疊", "叠"],
  ["跨", "跨"],
  ["線", "线"],
  ["網", "网"],
  ["電", "电"],
  ["腦", "脑"],
  ["郵", "邮"],
  ["遞", "递"],
  ["鐵", "铁"],
  ["飛", "飞"],
  ["駕", "驾"],
  ["駛", "驶"],
  ["遊", "游"],
  ["旅", "旅"],
  ["簽", "签"],
  ["證", "证"],
  ["廳", "厅"],
  ["嗎", "吗"],
  ["呢", "呢"],
  ["吧", "吧"],
  ["啊", "啊"],
  ["喔", "哦"]
], ui = new Map(ci);
function Mn(n) {
  var t;
  let e = "";
  for (let i = 0; i < n.length; i++) {
    const s = n[i];
    e += (t = ui.get(s)) != null ? t : s;
  }
  return e;
}
const li = [
  // 1. 术数专名错别字 & 同音别称
  [/(紫薇斗数|紫薇斗术|紫薇斗树|紫微斗术|紫微斗树|紫薇命盘|紫薇盘)/g, "紫微斗数"],
  [/紫薇/g, "紫微"],
  [/(奇门盾甲|起门遁甲|起门盾甲|奇门屯甲|奇门钝甲|奇门遁假|起门)/g, "奇门遁甲"],
  [/(塔罗排|他罗牌|他罗|塔洛|踏罗|塔啰|塔萝)/g, "塔罗"],
  [/(雷诺慢|雷诺曼牌)/g, "雷诺曼"],
  [/(六摇|流爻|陆爻|六交)/g, "六爻"],
  [/(小六任|小流壬)/g, "小六壬"],
  [/(大六任|大流壬|大六人)/g, "大六壬"],
  [/(金口决|金口爵)/g, "金口诀"],
  [/(梅花易术|梅花艺术|梅花意数|梅花易书)/g, "梅花易数"],
  [/(太乙神术|太一神数|太乙神书)/g, "太乙神数"],
  [/(皇极经事|皇极惊世|黄极经世)/g, "皇极经世"],
  [/(五运流气|五云六气|五运六器)/g, "五运六气"],
  [/(七政四鱼|七正四余|七政四玉)/g, "七政四余"],
  [/果老星踪/g, "果老星宗"],
  [/(三山国王签|三山灵签)/g, "三山国王灵签"],
  [/(诸葛神算|诸葛神术|诸葛神书)/g, "诸葛神数"],
  [/(玄空非星|旋空飞星|玄空飞兴)/g, "玄空飞星"],
  [/(八宅风睡|八摘风水)/g, "八宅风水"],
  [/(八字核不核|八字和不好|八字和不和)/g, "八字合不合"],
  [/(河婚|和婚)/g, "合婚"],
  [/风睡/g, "风水"],
  [/老黄力/g, "老黄历"],
  // 2. 常见英文术数术语
  [/\btarot\b/g, "塔罗"],
  [/\blenormand\b/g, "雷诺曼"],
  [/\bsynastry\b/g, "西洋星盘合盘"],
  [/\b(natal\s*chart|astrology|horoscope)\b/g, "西洋星盘"],
  [/\bbazi\b/g, "八字"],
  [/\bziwei\b/g, "紫微斗数"],
  [/\bqimen\b/g, "奇门遁甲"],
  [/\bliuyao\b/g, "六爻"],
  [/\bfengshui\b/g, "风水"],
  // 3. 当代网络黑话 / 隐喻语义归一化（保留可读语义，同时对齐模型与框架词表）
  [/(润出去|润国外|润欧美|润日本|润澳洲|润加拿大|润海外|想润)/g, "出国移民"],
  [/上岸/g, "考公考研考试上岸"],
  [/(太\s*emo|好\s*emo|很\s*emo|\bemo\b)/g, "焦虑低谷情绪差"],
  [/内耗/g, "焦虑低谷内耗"],
  [/(摆烂|躺平)/g, "低谷迷茫摆烂"],
  [/(破防|玉玉|快撑不住|撑不住|扛不住|麻了)/g, "焦虑低谷崩溃"],
  [/(被\s*pua|pua\s*我)/g, "感情困扰被控制"],
  [/(渣男|渣女|舔狗|海王|海后|养鱼|冷暴力|断联|恋爱脑)/g, "感情困扰恋爱"],
  [/(n\+1|被优化|被公司毕业|背锅|穿小鞋|提桶跑路|\bpip\b|卷不动)/g, "职场危机工作"],
  [/裁员/g, "裁员职场危机"],
  [/(暴富|搞钱|回血)/g, "发财财运"],
  [/(爆仓|套牢|割肉|梭哈)/g, "投资亏损财运"]
];
function X(n) {
  let e = Mn((n || "").normalize("NFKC").toLowerCase()).replace(/\s+/g, " ").trim();
  for (const [t, i] of li)
    e = e.replace(t, i);
  return e.replace(/\s+/g, " ").trim();
}
const hi = /* @__PURE__ */ new Set([
  "搬家",
  "起名",
  "取名",
  "改名",
  "测名",
  "好累",
  "好烦",
  "好难",
  "好慌",
  "焦虑",
  "迷茫",
  "内耗",
  "崩溃",
  "分手",
  "复合",
  "失恋",
  "吵架",
  "离婚",
  "复婚",
  "结婚",
  "领证",
  "相亲",
  "表白",
  "暗恋",
  "暧昧",
  "出轨",
  "裁员",
  "跳槽",
  "离职",
  "辞职",
  "升职",
  "加薪",
  "面试",
  "创业",
  "合伙",
  "打工",
  "发财",
  "暴富",
  "赚钱",
  "搞钱",
  "理财",
  "炒股",
  "基金",
  "投资",
  "买房",
  "卖房",
  "租房",
  "装修",
  "动土",
  "开业",
  "考试",
  "考研",
  "考公",
  "考编",
  "上岸",
  "留学",
  "出国",
  "移民",
  "旅游",
  "出行",
  "自驾",
  "官司",
  "仲裁",
  "维权",
  "借钱",
  "欠款",
  "丢了",
  "失物",
  "找物",
  "寻物",
  "生病",
  "失眠",
  "养生",
  "怀孕",
  "生娃",
  "运势",
  "日运",
  "月运",
  "年运",
  "流年",
  "大运",
  "算命",
  "占卜",
  "起卦",
  "摇卦",
  "抽签",
  "求签",
  "解签",
  "合婚",
  "合盘",
  "八字",
  "紫微",
  "奇门",
  "六爻",
  "梅花",
  "塔罗",
  "星盘",
  "风水",
  "八宅",
  "玄空",
  "阳宅",
  "黄历",
  "择日",
  "吉日",
  "周易",
  "易经",
  "太乙",
  "皇极",
  "五运",
  "七政",
  "历法",
  "节气",
  "命录",
  "姓名",
  "车牌",
  "手机",
  "号码",
  "数字",
  "选啥",
  "去吗",
  "成吗",
  "行吗",
  "准吗",
  "救命",
  "完蛋",
  "躺平",
  "摆烂",
  "累",
  "烦",
  "慌",
  "难"
]), Je = /[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/g, en = /(?:19|20)\d{2}[-/.年]\d{1,2}[-/.月]\d{1,2}[日号]?|(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])/g, jn = /1[3-9]\d{9}/, Pn = /[京沪粤浙苏川渝鲁豫湘鄂皖闽辽吉黑晋陕甘青琼桂宁新藏云贵蒙][a-z][·.\s-]?[a-z0-9]{5,6}/i;
function Nn(n) {
  const e = Mn((n || "").normalize("NFKC").trim()), t = e.toLowerCase();
  if (!e) return null;
  const i = e.match(Je);
  if (i && i.length === 4 && !/(?:19|20)\d{2}/.test(e) && e.replace(Je, "").replace(/(乾造|坤造|四柱|干支|八字|男|女|反推|公历|出生|日期|查一下)/g, "").replace(/[\s,，、.;；:：\-/()（）【】\[\]]+/g, "").length <= 6)
    return "pure_four_pillars";
  if ((jn.test(t) || Pn.test(t)) && t.replace(/1[3-9]\d{9}/g, "").replace(/[京沪粤浙苏川渝鲁豫湘鄂皖闽辽吉黑晋陕甘青琼桂宁新藏云贵蒙][a-z][·.\s-]?[a-z0-9]{5,6}/gi, "").replace(/(手机号|手机|号码|尾号|车牌号|车牌|门牌号|门牌|看看|测一下|测测|好不好|怎么样|数字|能量|磁场|和|与|对比|哪个好)/g, "").replace(/[\s,，、.;；:：\-/()（）【】\[\]?？!！]+/g, "").length <= 6)
    return "pure_phone_or_plate";
  const s = t.match(en);
  if (s && s.length >= 1) {
    const o = t.replace(en, "").replace(/\d{1,2}[:点时]\d{0,2}分?半?/g, "").replace(/(公历|阳历|农历|阴历|早上|上午|中午|下午|晚上|凌晨|半夜|左右|男|女|生|出生|和|与|合|配|北京|上海|广州|深圳|成都|杭州|南京|武汉|西安|重庆|长沙|青岛|苏州|天津|郑州)/g, "").replace(/[\s,，、.;；:：\-/()（）【】\[\]?？!！]+/g, "");
    if (s.length >= 2 && o.length <= 8)
      return "pure_two_birthdates";
    if (s.length === 1 && o.length <= 6)
      return "pure_birthdate";
  }
  const a = e.match(/^\s*(\d{1,3})\s*[,，、\s/\-]+\s*(\d{1,3})(?:\s*[,，、\s/\-]+\s*(\d{1,3}))?\s*$/);
  if (a)
    return a[3] ? "pure_numbers_3" : "pure_numbers_2";
  const r = e.replace(/[\s,，、.;；:："'“”‘’「」『』()（）【】\[\]?？!！]+/g, "");
  return /^[\u4e00-\u9fff]{1,2}$/.test(r) && !hi.has(r) ? "pure_single_chars" : null;
}
function Cn(n) {
  return /(这辈子|一辈子|一生|终身|先天|本命|十年大运|大运|大限|未来几年|未来五年|未来十年|命格|命局|格局|长远|合婚|过日子|婚后|考时|定盘|校准时辰|生时校正|上升星座|命宫宿度|洞微|四柱反推|反推出生|个人命录|命理总|总档案|合盘|比较盘|命里|天生适合|正缘什么时候)/.test(
    n
  );
}
function xn(n) {
  return /(下周|明天|今天|今晚|下午|上午|这周|本月|下个月|刚才|刚刚|能不能过|能不能成|成不成|顺不顺|找不找得回|找得回来|要回来|拿不拿得到|会不会分|会不会回复|会复合吗|分手了|答应|批准|录用|上岸|中标|签约|谈判|面试|答辩|复试|裁员|快递|堵车|放鸽子|表白|暧昧|冷战|隐情|小人|选a还是选b|二选一|哪一家|去不去|该不该|跳槽吗|能发财吗|买房吗|选哪个)/.test(
    n
  );
}
function Dn(n) {
  return /(合婚|合盘|双盘|比较盘|我们俩|两个人|双方|我和(对象|伴侣|男友|男朋友|女友|女朋友|老公|老婆|未婚夫|未婚妻|前任|暧昧|暗恋|合伙人|闺蜜|发小|上司|领导|婆婆|女儿|儿子|大宝|爸爸|弟弟|搭档)|母女|母子|父子|亲子缘|合不合财|合不合拍|谁更付出|跨盘|叠宫|八字合不合)/.test(
    n
  );
}
function Fn(n) {
  const e = X(n);
  return /(抽[一两个支张根]?签|求[一两个支张根]?签|抽签|求签|摇签|解签)/.test(e) && !/诸葛/.test(e) ? "lots" : /(抽[一两三几张副]?牌|翻[一两三几张]?牌|占卜牌)/.test(e) && !/雷诺曼/.test(e) ? "cards" : /(起[一个]?课|起课|排[一个]?课)/.test(e) ? "lesson" : /(起[一个]?卦|摇[一个]?卦|算[一个]?卦|卜[一个]?卦|占[一个]?卦|排[一个]?卦|打[一个]?卦|求[一个]?卦|起卦|摇卦|卜卦|占卦)/.test(e) ? "hexagram" : /(占卜一下|帮我占卜|来一[次场个]占卜|排一?局)/.test(e) ? "general" : null;
}
function pi(n) {
  const e = X(n);
  return /(排[一个]?命?盘|起[一个]?命盘|算[一个]?命|看[一下个]?命盘|排个盘)/.test(e);
}
function di(n) {
  const e = X(n);
  return /(随机起卦|随机选一个|随机抽一种|随机挑一种|占卜盲盒|盲盒占卜|交给缘分|交给天意|随便随机)/.test(e) ? "random-divination" : /(四柱反推|反推出生|反查|倒推.*公历|干支.*反推|干支.*还原|还原.*出生)/.test(e) ? "bazi-reverse" : /(即时起盘|即时盘|即时西洋星盘|即时星盘|即时八字|即时紫微|即时七政|卜卦盘|按.*时刻起|按现在.*起一个.*盘)/.test(e) ? "instant" : /(个人命录|综合命录|命理总报告|命理全书|命理总档案|所有命盘.*总报告)/.test(e) ? "minglu" : /(八字紫微合参|八字和紫微|八字加紫微|八字.*紫微.*合|紫微.*八字.*合|双盘对照)/.test(e) ? "bazi-ziwei" : /(奇门终身局|奇门终身盘|奇门.*终身|奇门.*一辈子|奇门.*一生)/.test(e) ? "qimen-lifetime" : /(西洋星盘合盘|西洋双人合盘|西洋比较盘|比较盘|星盘合盘|双人.*星盘)/.test(e) ? "astrolabe-synastry" : /(西洋星盘出生范围|星盘.*范围|星盘.*时段|星盘.*时间段|星盘.*不确定|生时校正.*星盘|星盘.*生时校正)/.test(e) ? "astrolabe-range" : /(七政四余出生范围|七政.*范围|七政.*区间|七政.*时间段|果老星宗.*范围|果老星宗.*时段)/.test(e) ? "qizheng-range" : /(紫微合盘|紫微双盘|紫微双人合盘|紫微.*合一下|紫微.*叠宫)/.test(e) ? "ziwei-synastry" : /(八字合婚|八字合盘|八字双人合盘|双方八字|合个八字|合一下.*八字|八字合不合)/.test(e) ? "bazi-synastry" : /(三山国王|灵签|抽[一两支张个]?签|求[一两支张个]?签|抽签|求签|解签)/.test(e) && !/诸葛/.test(e) ? "ssgw" : /(诸葛神数|诸葛亮神数|三十二课|384签)/.test(e) ? "zhuge" : /(雷诺曼)/.test(e) ? "lenormand" : /(塔罗|韦特塔罗)/.test(e) ? "tarot" : /(小六壬|掐指一算|道家小六壬)/.test(e) ? "xiaoliuren" : /(金口诀|地分)/.test(e) ? "jinkoujue" : /(大六壬)/.test(e) ? "liuren" : /(梅花易数|梅花卦|用梅花)/.test(e) ? "meihua" : /(六爻|铜钱摇|硬币摇|摇了一卦|摇好六爻|初爻到上爻)/.test(e) ? "liuyao" : /(奇门遁甲|奇门时盘|用奇门)/.test(e) ? "qimen" : /(太乙神数|太乙年计|太乙月计|太乙日计|太乙时计|太乙落宫|太乙移宫)/.test(e) ? "taiyi" : /(皇极经世|元会运世|值年卦|值运卦|邵雍|邵康节|六日逐爻)/.test(e) ? "huangji-jingshi" : /(五运六气|司天|在泉|初之气|三之气|四之气|五之气|终之气|主客加临)/.test(e) ? "wuyun-liuqi" : /(玄空飞星|玄空盘|玄空风水|旺山旺向|替卦|城门诀|流年飞星|五黄煞|二黑病符)/.test(e) && !/(八宅|阳宅风水|命卦)/.test(e) ? "xuankong" : /(阳宅风水|八宅和玄空|八宅.*玄空|玄空.*八宅|命卦.*飞星|飞星.*命卦)/.test(e) ? "residential" : /(八宅|东四命|西四命|坎宅|兑宅|震宅|离宅|命卦)/.test(e) ? "bazhai" : /(黄历|老黄历|择日|杨公忌|三娘煞|四离四绝|十恶大败|宜嫁娶|宜动土|宜开业|入宅乔迁)/.test(e) ? "almanac" : /(周易|易经).*(原文|卦辞|爻辞|象传|彖传|第\s*\d+\s*卦)/.test(e) || /(卦辞|爻辞|象传|大象传).*原文/.test(e) ? "zhouyi" : /(数字能量|八星磁场|天医.*延年|五鬼.*绝命|手机号.*磁场|车牌.*磁场|车牌号|门牌号.*数字)/.test(e) ? "number-energy" : /(真太阳时|儒略日|力学时|交节时间|交节|日出日落|晨昏蒙影|朔月|望月|新月.*满月)/.test(e) ? "calendar" : /(七政四余|果老星宗|洞微|二十八宿度|恩难|四余落宫)/.test(e) ? "qizheng" : /(西洋星盘|太阳返照|土星回归|法达星限|上升星座|星盘)/.test(e) && !/合盘|比较盘/.test(e) ? "astrolabe" : /(紫微斗数|紫微命盘|紫微盘|用紫微|夫妻宫.*官禄宫|杀破狼|机月同梁)/.test(e) ? "ziwei" : /(排[一个]?八字|算[一个]?八字|看[一下个]?八字|用八字|八字排盘|八字命盘)/.test(e) && !/合盘|合婚|反推|紫微/.test(e) ? "bazi" : /(汉字查询|康熙字典|几画.*五行|五行.*几画|单查.*字|查一下.*[“"「].*[”"」].*字)/.test(e) ? "character-query" : /(?:(?<![今明昨当每])日运(?!势)|(?<![本上下当每])月运(?!势)|(?<![今明去流当每])年运(?!势)|流运运势|大众运势|运势总览|打开运势|看运势页|运势页)/.test(
    e
  ) && !Fn(n) ? "fortune" : null;
}
const nn = /^(?:请|麻烦|帮我|给我|替我|我想|我要|能不能|可以|顺便|随便|随手|随机|直接|先|再|来|用|使用|做个|做一个|起个|起一个|起一|摇个|摇一个|摇一|算个|算一个|算一|卜个|卜一个|卜一|占个|占一个|占一|排个|排一个|排一|抽个|抽一个|抽一支|抽支|抽张|抽一张|抽一|求个|求一个|求一支|求支|求一|测个|测一个|测一|看个|看一个|查个|查一个|起卦|摇卦|卜卦|占卦|占卜|起课|排盘|合盘|合婚|抽签|求签|抽牌|翻牌|六爻|梅花易数|梅花卦|梅花|奇门遁甲|奇门终身局|奇门终身盘|奇门时盘|奇门|大六壬|小六壬|六壬|金口诀|塔罗牌|塔罗|雷诺曼|三山国王|灵签|诸葛神数|诸葛|太乙神数|太乙|八字紫微|八字合婚|八字合盘|八字|紫微斗数|紫微合盘|紫微|西洋星盘|星盘|七政四余|七政|果老星宗|个人命录|命录|八宅|玄空飞星|玄空|阳宅风水|风水|黄历|择日|老黄历|周易|易经|数字能量|皇极经世|五运六气|四柱反推|盘|局|卦|课|签|牌|一下|下|吧|呢|啊|呀|哦|了|的|\s|[，,。！!？?、；;：:~～—\-])+$/;
function fi(n) {
  const e = n.trim();
  if (!e || nn.test(e)) return "";
  const t = e.split(/([，,。！!？?；;：:\n]+)/).reduce((i, s, a) => (a % 2 === 0 ? i.push(s) : i.length > 0 && (i[i.length - 1] += s), i), []).map((i) => i.trim()).filter(Boolean);
  if (t.length > 1) {
    const i = t.filter((s) => !nn.test(s));
    return i.length === 0 ? "" : i.join("").replace(/^[，,。！!？?、；;：:\s]+/, "").trim();
  }
  return e;
}
function gi(n, e) {
  const t = X(n), i = [], s = (d) => {
    d !== e && !i.includes(d) && i.push(d);
  }, a = /(黄历|择日|好日子|吉日|挑.*日子|哪天.*适合|领证.*日子|搬家.*日子|动土.*日子|开业.*日子|入宅.*日子)/.test(t), r = /(风水|朝向|坐向|飞星|八宅|阳宅|财位|床头|书桌|装修.*布局)/.test(t), o = /(起名|取名|起个.*名|起几个.*名|改名)/.test(t), c = /(测.*名|分析.*名|名字好不好)/.test(t), u = /(八字|紫微|一辈子|一生|十年大运|大运|命格|命局|未来几年|未来三年|未来五年)/.test(t), h = /(面试|跳槽|能不能过|能不能成|裁员|签约|谈判|分手|复合|答辩|复试|找不找得回|下周|明天)/.test(t), f = /(合婚|合盘|八字合不合|我们俩合不合)/.test(t), p = /(塔罗|怎么想我|潜意识|心理|疗愈|内心)/.test(t), l = /(手机号|车牌号|门牌号|数字能量|八星磁场)/.test(t);
  return a && e !== "almanac" && s("almanac"), r && !["bazhai", "xuankong", "residential"].includes(e) && s("residential"), o && e !== "chinese-naming" && s("chinese-naming"), c && e !== "chinese-name" && s("chinese-name"), f && !["bazi-synastry", "ziwei-synastry", "astrolabe-synastry"].includes(e) && s("bazi-synastry"), l && e !== "number-energy" && s("number-energy"), p && e !== "tarot" && s("tarot"), u && Ie.has(e) && s(/紫微/.test(t) ? "ziwei" : "bazi"), h && !Ie.has(e) && e !== "almanac" && s(/(二选一|选a还是选b|谈判|策略)/.test(t) ? "qimen" : "liuyao"), i;
}
function tn(n, e) {
  const i = e.replace(/1[3-9]\d{9}/g, "P").replace(/\d{4}年/g, "Y年").replace(/\d+/g, "N").replace(/[，。！？、；：“”‘’（）()【】\[\]《》<>—…·.,!?;:'"~`@#$%^&*+=\/\\|-]/g, " ").split(/\s+/).filter(Boolean);
  for (const s of i) {
    const a = Array.from(s);
    for (let r = 0; r < a.length; r++)
      n.push(`1:${a[r]}`), r + 1 < a.length && n.push(`2:${a[r]}${a[r + 1]}`), r + 2 < a.length && n.push(`3:${a[r]}${a[r + 1]}${a[r + 2]}`);
  }
}
function sn(n, e) {
  /(起名|取名|改名|起几个.*名|单字名|二字名|辈分字|诗经.*名|艺名.*起|笔名.*起|重新起)/.test(e) && n.push("SEM:naming_create"), /(测测.*名|测名|测名字|分析.*名|名字.*好不好|名字.*怎么样|现有名字|本名|原名|候选名|艺名.*分析|名字.*硬伤|名字.*重名|三才五格)/.test(e) && n.push("SEM:naming_analyze"), /(几画|康熙|部首|单字|字形|释义|本义|怎么念|怎么读|笔画|筛.*字|找.*字)/.test(e) && n.push("SEM:char_lookup"), /(手机号|车牌|门牌号|数字能量|八星磁场|尾号|座机|密码.*数字)/.test(e) && n.push("SEM:number_energy"), (/(周易|易经).*(原文|卦辞|爻辞|象传|彖传|出处|搜一下|查一下)/.test(e) || /(卦辞|爻辞|象传|小象|大象传)/.test(e)) && n.push("SEM:zhouyi_text"), /(节气|立春|冬至|夏至|清明|芒种|立秋|真太阳时|日出|日落|月相|满月|新月|儒略日|力学时|农历.*公历|闰月)/.test(e) && n.push("SEM:calendar_astro"), /(黄历|择日|好日子|吉日|挑.*日子|哪天.*适合|哪一天.*吉利|动土|入宅|乔迁|嫁娶|提车|安床|杨公忌|三娘煞|^搬家$)/.test(e) && n.push("SEM:almanac_date"), /(风水|坐北朝南|坐西朝东|坐东朝西|坐南朝北|坐子向午|坐壬向丙|坐乾向巽|坐坤向艮|朝向|罗盘|东四命|西四命|命卦|飞星|玄空|阳宅|八宅|床头|书桌|财位|文昌位|五黄|二黑)/.test(e) && n.push("SEM:fengshui"), /(五运六气|司天|在泉|主气|客气|初之气|三之气|四之气|五之气|终之气|中医.*养生|气候.*养生)/.test(e) && n.push("SEM:wuyun"), /(太乙|主客算|年计|月计|日计|时计|宏观大势|大环境气运)/.test(e) && n.push("SEM:taiyi"), /(皇极经世|元会运世|值年卦|值运卦|邵雍|邵康节|泽火革|六日逐爻)/.test(e) && n.push("SEM:huangji"), /(反推|倒推|四柱干支|干支.*公历|甲|乙|丙|丁|戊|己|庚|辛|壬|癸).*(子|丑|寅|卯|辰|巳|午|未|申|酉|戌|亥)/.test(e) && /(反推|倒推|哪天|公历|还原|族谱|纸条|红纸)/.test(e) && n.push("SEM:bazi_reverse"), /(今日运势|今天.*运势|本月.*运势|这个月.*运势|月运|日运|年运|流年运势|通用.*运势|看运势|能发财吗)/.test(e) && n.push("SEM:fortune_period"), /(到|之间|左右|前后|大概.*点|不确定.*分|记不清.*点|两小时)/.test(e) && n.push("SEM:time_range_hint"), /(心理|潜意识|内心|怎么想我|疗愈|暧昧|忽冷忽热|焦虑低谷|情绪差|好累|牌阵|正位|逆位|感情困扰)/.test(e) && n.push("SEM:tarot_psych"), /(直白|现实事件|邻牌|九宫牌阵|快递|邮件|简历|雷诺曼)/.test(e) && n.push("SEM:lenormand_concrete"), /(灵签|求签|解签|签诗|祈福|保平安|三山国王)/.test(e) && n.push("SEM:folk_sign"), /(三个字|三字|三数字|三个数|五枚铜钱|三十二课|诸葛)/.test(e) && n.push("SEM:zhuge_sign"), /(报.*数|数字.*起卦|笔画起卦|摔碎|喜鹊|黑屏|外应|物象|梅花)/.test(e) && n.push("SEM:meihua_sign"), /(铜钱|硬币|摇.*卦|六个爻|应期|官司|仲裁|借.*钱|要回来|六爻|分手了|会复合吗|考公考研考试上岸)/.test(e) && n.push("SEM:liuyao_sign"), /(选a还是选b|二选一|两家|两个.*纠结|竞标|谈判|方位|策略|攻守|主客|奇门|选哪个)/.test(e) && n.push("SEM:qimen_strategy"), /(隐情|瞒着|作梗|使绊子|谣言|背后|前因后果|来龙去脉|大六壬|失联|离家出走|职场危机)/.test(e) && n.push("SEM:liuren_detail"), /(干脆利落|一针见血|快准狠|地分|金口诀|直断)/.test(e) && n.push("SEM:jinkoujue_sharp"), /(掐指一算|堵车|误机|耳机|钥匙|排队|砍价|放鸽子|抢票|小六壬|丢东西)/.test(e) && n.push("SEM:xiaoliuren_quick");
}
function mi(n) {
  var p, l, d;
  const e = [], t = (n.query || "").trim(), i = X(t), s = (p = n.birthTimeStatus) != null ? p : "not_provided", a = (l = n.traditionPref) != null ? l : "any", r = (d = n.depthPref) != null ? d : "standard", o = Nn(t);
  o && (e.push(`SEM:wild_${o}`), e.push(`SEM:wild_${o}`));
  const c = Array.from(t.replace(/\s+/g, "")).length;
  if (c <= 6 ? e.push("SEM:short_fragment") : c >= 75 && e.push("SEM:long_story"), (jn.test(i) || /尾号\s*\d{3,4}/.test(i)) && e.push("SEM:phone_num"), Pn.test(i) && e.push("SEM:car_plate"), /\d{1,3}\s*度/.test(i) && e.push("SEM:compass_angle"), (/(19\d\d|20\d\d)年/.test(i) || /(?:19|20)\d{2}[-/.]\d{1,2}[-/.]\d{1,2}/.test(i)) && e.push("SEM:has_year"), /\d{1,2}\s*[点时:]\s*\d{0,2}/.test(i) && e.push("SEM:has_clock_time"), tn(e, i), c >= 75) {
    const g = Array.from(i).slice(-45).join("");
    tn(e, g), sn(e, g);
  }
  e.push(`OPT:bt=${s}`), e.push(`OPT:trad=${a}`), e.push(`OPT:depth=${r}`), n.hasManualCast && e.push("OPT:manual=1"), n.hasHouseFacing && e.push("OPT:facing=1");
  const u = Cn(i), h = xn(i), f = Dn(i);
  return u && e.push("SEM:long_term"), h && e.push("SEM:short_term"), f && e.push("SEM:two_person"), sn(e, i), s === "unknown" && h && !u && e.push("INT:unknown_short"), s === "unknown" && u && e.push("INT:unknown_long"), s === "range" && /(星盘|上升|西洋|占星)/.test(i) && e.push("INT:range_astrolabe"), s === "range" && /(七政|果老|宿度|命度)/.test(i) && e.push("INT:range_qizheng"), a === "western_cards" && f && e.push("INT:western_synastry"), a === "western_cards" && h && e.push("INT:western_short"), a === "folk_signs" && h && e.push("INT:folk_short"), r === "quick" && h && e.push("INT:quick_short"), r === "deep" && u && e.push("INT:deep_long"), n.hasHouseFacing && /(命卦|八宅|我和|全家|老婆|老公|孩子|全屋|阳宅)/.test(i) && e.push("INT:facing_residential"), n.hasHouseFacing && !/(命卦|八宅|我和|全家|老婆|老公|孩子|阳宅)/.test(i) && e.push("INT:facing_xuankong"), e;
}
const yi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CALIBRATION_NATAL_METHODS: ii,
  CANONICAL_METHODS: ni,
  DEEP_METHODS: oi,
  DIVINATION_METHODS: Ie,
  FOLK_SIGNS_METHODS: ai,
  METHOD_LABELS: ti,
  QUICK_METHODS: ri,
  WESTERN_CARDS_METHODS: si,
  detectExplicitChartIntent: pi,
  detectExplicitDivinationIntent: Fn,
  detectExplicitMethod: di,
  detectLongTermNatalIntent: Cn,
  detectSecondaryIntentMethods: gi,
  detectShortTermEventIntent: xn,
  detectTwoPersonIntent: Dn,
  detectWildStructuredInput: Nn,
  extractFeatureTokens: mi,
  extractSubstantiveQuestion: fi,
  normalizeQuery: X
}, Symbol.toStringTag, { value: "Module" })), ws = [
  "decision-ab",
  "event-verdict",
  "period-roadmap",
  "natal-panorama",
  "relationship-diagnosis",
  "crisis-remedy",
  "space-layout",
  "naming-aesthetic"
], bi = [
  "career",
  "wealth",
  "love",
  "family",
  "study",
  "health",
  "travel",
  "dispute",
  "lost_and_misc",
  "general"
];
function wi(n) {
  switch (n) {
    case "bazi":
    case "bazi-synastry":
    case "bazi-reverse":
    case "bazi-ziwei":
    case "minglu":
      return "bazi";
    case "ziwei":
    case "ziwei-synastry":
      return "ziwei";
    case "astrolabe":
    case "astrolabe-synastry":
    case "astrolabe-range":
      return "astrolabe";
    case "qizheng":
    case "qizheng-range":
      return "qizheng";
    case "qimen":
    case "qimen-lifetime":
      return "qimen";
    case "liuyao":
    case "zhouyi":
      return "liuyao";
    case "liuren":
    case "jinkoujue":
    case "xiaoliuren":
      return "liuren";
    case "meihua":
    case "zhuge":
    case "ssgw":
    case "instant":
    case "random-divination":
      return "meihua";
    case "tarot":
    case "lenormand":
      return "cards";
    case "bazhai":
    case "xuankong":
    case "residential":
      return "fengshui";
    case "almanac":
    case "calendar":
      return "almanac";
    case "chinese-name":
    case "chinese-naming":
    case "character-query":
    case "number-energy":
      return "naming";
    default:
      return "macro";
  }
}
const Rn = {
  "decision-ab": {
    id: "decision-ab",
    name: "二选一/重大决策权衡框架",
    summary: "双路径利弊对照 + 风险底线 + 行动窗口 + 明确倾向",
    template: [
      "请严格按以下四步结构输出【二选一/重大决策权衡报告】：",
      "1. 【双路径利弊对照】：分别拆解方案 A 与方案 B 的盘面依据、核心收益与现实短板，禁止模棱两可。",
      "2. 【风险底线与盲区】：明确指出每个选项最容易踩坑的环节、隐性成本及不可接受的底线条件。",
      "3. 【关键行动窗口】：给出最利于拍板、签约或切换赛道的时间节点与观察信号。",
      "4. 【明确倾向结论】：在首尾均给出清晰的倾向建议，并说明“什么前提下选 A、什么前提下选 B”。"
    ].join(`
`)
  },
  "event-verdict": {
    id: "event-verdict",
    name: "单事占验与应期直断框架",
    summary: "首句先断成败倾向 + 用神/主客依据 + 阻滞点 + 应期时间窗",
    template: [
      "请严格按以下四步结构输出【单事占验与应期直断报告】：",
      "1. 【首句直断结论】：开篇第一句直接给出成败/吉凶倾向（成、难成、先阻后成等），不要绕弯。",
      "2. 【用神与主客依据】：只围绕本次核心用神、主客生克或牌面主线展开，禁止堆砌无关神煞。",
      "3. 【关键阻滞点】：指出事情推进中最容易卡壳的人、事或外部变量。",
      "4. 【应期时间窗与应对】：给出最可能出结果或转折的时间窗口，并附 2 条可立即执行的现实建议。"
    ].join(`
`)
  },
  "period-roadmap": {
    id: "period-roadmap",
    name: "流年/周期运势规划框架",
    summary: "年度总基调 + 重点流月/节点节奏 + 发力方向 + 防守红线",
    template: [
      "请严格按以下四步结构输出【流年/周期运势规划报告】：",
      "1. 【周期总基调】：用一句大白话概括本阶段（日/月/年/周期）的整体气象与主旋律。",
      "2. 【重点流月与节点节奏】：按时间顺序标出最值得把握的上升窗口与需谨慎应对的波动节点。",
      "3. 【主动发力方向】：明确这段时间最容易出成果的发力点（事业、求财、合作、学习或关系）。",
      "4. 【防守红线清单】：给出 2～3 条明确的避险红线（如大额投资、冲动辞职、情绪决裂或作息透支）。"
    ].join(`
`)
  },
  "natal-panorama": {
    id: "natal-panorama",
    name: "本命全景与大运路线图框架",
    summary: "格局根基 + 事业财官 + 感情健康 + 人生大运走势",
    template: [
      "请严格按以下四步结构输出【本命全景与大运路线图报告】：",
      "1. 【本命格局根基】：点出命主底层性格底色、核心优势与最需修补的短板（若有未知时辰则先说明考时定盘重点）。",
      "2. 【事业与财官路径】：判断更适合平台稳进、专业深耕还是创业求财，说明生财方式与守财要点。",
      "3. 【感情与身心提示】：梳理亲密关系相处模式及长期身心保养重点。",
      "4. 【人生大运路线图】：按阶段梳理当下及未来 5～10 年大运/大限/行运起伏，指出关键转折年份。"
    ].join(`
`)
  },
  "relationship-diagnosis": {
    id: "relationship-diagnosis",
    name: "关系合盘与相处诊断框架",
    summary: "双方底色 + 互补与摩擦点 + 关键磨合年份 + 现实相处建议",
    template: [
      "请严格按以下四步结构输出【关系合盘与相处诊断报告】：",
      "1. 【双方关系底色】：概括两人的性格基调、情感/合作需求及互相吸引的核心磁点。",
      "2. 【互补优势与核心摩擦点】：直指双方最能互相成就的地方，以及最容易引发争执或内耗的雷区。",
      "3. 【关键磨合时间节点】：标出近期及未来 1～2 年最考验关系或最利于推进承诺的流年/节点。",
      "4. 【现实相处建议】：给出 3 条具体可落地的沟通方式、分工边界或降温止损建议。"
    ].join(`
`)
  },
  "crisis-remedy": {
    id: "crisis-remedy",
    name: "破局避坑与风险化解框架",
    summary: "定位核心病药与隐患 + 避坑清单 + 可落地的现实调适方案",
    template: [
      "请严格按以下三步结构输出【破局避坑与风险化解报告】：",
      "1. 【核心病药与隐患定位】：一针见血指出当前诸事不顺、失衡或潜在危机背后的主要触发点。",
      "2. 【高危避坑清单】：列出当下最不能做的 3 件事（防盲目加杠杆、防口舌升级、防情绪化决策）。",
      "3. 【可落地现实调适方案】：结合盘面喜用/有利方位与时机，给出分步骤、低成本、可立即执行的止损与破局动作。"
    ].join(`
`)
  },
  "space-layout": {
    id: "space-layout",
    name: "阳宅风水与择吉执行框架",
    summary: "吉凶方位/日子定性 + 重点功能区布局 + 避忌与实操步骤",
    template: [
      "请严格按以下三步结构输出【阳宅风水与择吉执行报告】：",
      "1. 【核心定性与优选分级】：明确给出房屋吉凶方位总评或候选吉日的“优选 / 次选 / 慎用”分级结论。",
      "2. 【重点功能区实操布局】：针对大门、主卧床头、书桌、财位/文昌位或具体仪程给出清晰可落地的安排。",
      "3. 【冲克避忌与执行步骤】：提醒需避开的凶位（如五黄、二黑、绝命）或冲克生肖/凶煞，并附简洁执行清单。"
    ].join(`
`)
  },
  "naming-aesthetic": {
    id: "naming-aesthetic",
    name: "姓名分析与起名审美框架",
    summary: "音形义美感 + 文化底蕴 + 谐音避讳排查 + 备选方案对比",
    template: [
      "请严格按以下四步结构输出【姓名分析与起名审美报告】：",
      "1. 【音形义美感评测】：分析读音平仄韵律、字形繁简平衡、书写观感与字义搭配张力。",
      "2. 【文化底蕴与五行适配】：说明字词典故出处、气质适配度，以及与生辰/偏好五行的贴合程度。",
      "3. 【谐音避讳与重名排查】：逐一核查普通话与常见方言谐音、生僻字风险及烂大街网红字倾向。",
      "4. 【优选对比建议】：对多个候选名或单字做横向对比，明确给出最推荐排序及理由。"
    ].join(`
`)
  }
}, zi = {
  career: {
    id: "career",
    label: "事业职场",
    generalFocus: [
      "锁定事业发展路径（体制/大平台/专业深耕/自主创业）与晋升跳槽窗口",
      "重点排查职场贵人助力、竞争对手压力及变动风险"
    ],
    byMethodFamily: {
      bazi: ["八字重点看月令格局、官杀印星组合、食伤配印及大运流年事业宫动静"],
      ziwei: ["紫微重点看官禄宫、迁移宫、命宫三方四正及流年四化飞入"],
      astrolabe: ["西洋星盘重点看十宫（MC天顶）、六宫、土星/木星相位及事业行运触发"],
      qizheng: ["七政四余重点看官禄宫、命度主、十干化禄化科及洞微行限"],
      qimen: ["奇门遁甲重点看开门、值符、年命/日干落宫生克与方位助力"],
      liuyao: ["六爻重点看官鬼爻、父母爻（文书/单位）、世应生克及动变应期"],
      liuren: ["大六壬重点看初传中传末传演变、青龙太常贵人与官鬼爻互动"],
      cards: ["牌卡重点看职场权杖/星币能量、对方（面试官/领导）态度及短期推进事件链"]
    }
  },
  wealth: {
    id: "wealth",
    label: "财运投资",
    generalFocus: [
      "区分正财（薪资主业）与偏财（投资/副业/项目回款）的财源强弱与守财能力",
      "明确提示资金回笼节点、破财/被套风险与风控底线（投资请自主审慎决策）"
    ],
    byMethodFamily: {
      bazi: ["八字重点看正偏财源、食伤生财路径、财库开合与比劫护财/夺财"],
      ziwei: ["紫微重点看财帛宫、田宅宫（不动产与积蓄）、兄弟宫（现金流库位）及化禄化忌"],
      astrolabe: ["西洋星盘重点看二宫财帛、八宫偏财投资、金星木星相位及土星约束"],
      qizheng: ["七政四余重点看财帛宫、禄勋科名与流曜入财宫的恩难生克"],
      qimen: ["奇门遁甲重点看生门、戊土资本、日干与生门生克及求财有利方位"],
      liuyao: ["六爻重点看妻财爻旺衰、子孙爻（财源）及兄弟爻是否动而劫财"],
      liuren: ["大六壬重点看财爻落宫、青龙财星与玄武防骗隐患"],
      fengshui: ["风水重点看当运向星财位、八宅生气/延年位及流年八白九紫财星飞临"],
      naming: ["号码/姓名重点看天医、延年等守财聚气组合，排查绝命五鬼破耗象意"]
    }
  },
  love: {
    id: "love",
    label: "感情婚姻",
    generalFocus: [
      "聚焦双方情感温度、真实态度、相处模式及关系推进/复合/婚期节点",
      "区分单人姻缘走势与双人合盘磨合，给出具体可落地的沟通建议"
    ],
    byMethodFamily: {
      bazi: ["八字重点看日支夫妻宫、男看财星女看官杀、桃花合冲及双人合盘喜忌互补"],
      ziwei: ["紫微重点看夫妻宫、福德宫（情绪感受）、红鸾天喜及合盘生年四化跨盘落宫"],
      astrolabe: ["西洋星盘重点看金星、火星、月亮、七宫与比较盘跨盘相位及接纳互溶"],
      qizheng: ["七政四余重点看夫妻宫宿度、日月金星庙旺与流曜引动"],
      qimen: ["奇门遁甲重点看六合、乙奇/庚金落宫关系及双方门星神互动"],
      liuyao: ["六爻重点看应爻、世应生合冲克及财官用神动变与空亡"],
      cards: ["塔罗/雷诺曼重点看圣杯情感流动、双方潜意识视角与近期关系现实事件线"]
    }
  },
  family: {
    id: "family",
    label: "家庭六亲",
    generalFocus: [
      "关注家人相处磨合、亲子教育、长辈照料与家宅居住安宁",
      "强调温和沟通边界与实际生活安排"
    ],
    byMethodFamily: {
      bazi: ["八字重点看年柱父母宫、月柱兄弟、时柱子女宫及印财官食互动"],
      ziwei: ["紫微重点看田宅宫、父母宫、子女宫、兄弟宫及六亲四化互动"],
      fengshui: ["风水重点看大门、主卧、厨房与儿童房功能区配卦及家宅飞星安稳度"],
      almanac: ["黄历择日重点过滤冲克参与家人生肖与三娘煞/杨公忌等凶煞日"],
      naming: ["起名重点兼顾辈分字、家族避讳与亲子期望寓意"]
    }
  },
  study: {
    id: "study",
    label: "学业考试",
    generalFocus: [
      "聚焦考试上岸概率、复习发挥状态、专业/院校选择与临场心态",
      "给出考前发力重点与志愿/方向匹配参考"
    ],
    byMethodFamily: {
      bazi: ["八字重点看印星文昌、食伤吐秀、官杀功名与考年流年喜用"],
      ziwei: ["紫微重点看文昌文曲、化科落宫、命迁与官禄宫互动"],
      liuyao: ["六爻重点看父母爻（成绩/录取文书）、官鬼爻（名次功名）及世爻旺衰"],
      qimen: ["奇门遁甲重点看景门（考卷发挥）、天辅星（学业）、值符与日干生克"],
      fengshui: ["风水重点看本命文昌位与四绿文曲飞星方位布局书桌"]
    }
  },
  health: {
    id: "health",
    label: "健康身心",
    generalFocus: [
      "从传统节律与体质倾向角度提示薄弱脏腑、作息与情绪调节重点",
      "严格恪守医疗安全边界：所有术数分析仅作传统养生文化参考，绝不替代专业医疗诊断与治疗"
    ],
    byMethodFamily: {
      bazi: ["八字重点看五行偏枯、寒暖燥湿失衡及原局/岁运刑冲刃杀"],
      ziwei: ["紫微重点看疾厄宫、福德宫（睡眠与精神状态）及流年煞忌冲照"],
      macro: ["五运六气重点看年度岁运太过不及、司天在泉与当前六气交司对脏腑养生的普遍提醒"],
      liuyao: ["六爻重点看官鬼爻（病症）、子孙爻（医药/康复）与世爻元气旺衰"],
      qimen: ["奇门遁甲重点看天芮星（病灶）、天心星与乙奇（医药医生）及就医有利方位"]
    },
    safetyNote: "⚠️ 医疗安全边界：命理与运气分析仅作日常顺时养生参考，如有身体不适请务必及时前往正规医院就诊并遵医嘱。"
  },
  travel: {
    id: "travel",
    label: "出行变动",
    generalFocus: [
      "评估出行/出差/迁居/外派的平顺度、有利方位、行程延误或突发阻滞",
      "提醒出发前的备选预案与交通安全细节"
    ],
    byMethodFamily: {
      bazi: ["八字重点看驿马星、寅申巳亥四马地及流年冲动迁移契机"],
      ziwei: ["紫微重点看迁移宫、天马星及外出贵人与波折提示"],
      qimen: ["奇门遁甲重点看目标方位落宫、马星、景门/开门与九天/白虎吉凶"],
      liuyao: ["六爻重点看世爻与应爻（目的地）、父母爻（交通工具）及行程阻滞"],
      liuren: ["小六壬/大六壬/金口诀重点看速喜/大安/空亡/赤口等行程顺逆与延误信号"]
    }
  },
  dispute: {
    id: "dispute",
    label: "诉讼是非",
    generalFocus: [
      "理清主客胜负强弱、证据文书优势、背后隐情与和解/维权策略",
      "提示防范口舌升级、合同漏洞与暗箱陷阱（法律事务请咨询专业律师）"
    ],
    byMethodFamily: {
      bazi: ["八字重点看官杀刑冲、三刑六害、伤官见官及是非流年"],
      liuyao: ["六爻重点看世应强弱、官鬼爻（官方裁决）、父母爻（证据文书）与朱雀/白虎是非"],
      qimen: ["奇门遁甲重点看值符（裁判）、开门、惊门（口舌官司）、白虎与主客落宫生克"],
      liuren: ["大六壬重点看四课三传人物隐情、玄武欺诈、朱雀口舌与贵人调停"]
    }
  },
  lost_and_misc: {
    id: "lost_and_misc",
    label: "失物杂占",
    generalFocus: [
      "优先判断物品/宠物/人在室内还是室外、大概方位、周边环境特征及找回时间窗",
      "给出立刻排查的优先区域提示（人员失联请务必同步报警）"
    ],
    byMethodFamily: {
      liuyao: ["六爻重点看用神（妻财/父母/子孙）落宫方位、入墓/伏藏/空亡及出空冲墓应期"],
      liuren: ["小六壬/大六壬重点看大安在家、速喜快寻、空亡难觅或三传指向的方位与场所特征"],
      meihua: ["梅花易数重点看体用生克、卦象方位与外应物象线索"],
      cards: ["雷诺曼/塔罗重点看具象物品线索牌与消息/寻回信号"]
    }
  },
  general: {
    id: "general",
    label: "综合全盘",
    generalFocus: [
      "先抓最核心的 1～2 个盘面主轴（格局/主星/核心卦象），避免面面俱到流水账",
      "围绕用户当前最在意的现实痛点给出清晰、可执行的下一步行动建议"
    ],
    byMethodFamily: {}
  }
}, Si = [
  {
    id: "lost_and_misc",
    weight: 3.2,
    re: /(丢了|丢东西|找不到|找不着|找不找得回|找得回来|忘在|落在|失物|猫.*跑出去|宠物.*走丢|离家出走|失联|耳机|钥匙|身份证|电脑包|重要文件在哪)/
  },
  {
    id: "dispute",
    weight: 3,
    re: /(官司|诉讼|仲裁|维权|纠纷|赔偿|骗局|隐瞒|瞒着|作梗|使绊子|谣言|小人|闹掰|欠薪|催.*账|老赖|讨债)/
  },
  {
    id: "study",
    weight: 2.8,
    re: /(考研|考公|公务员|教师编|考试|上岸|笔试|高考|选专业|论文|录用|升学|学业|进修|留学|跨考|文昌|科名|一战成硕|读易经|周易.*原文)/
  },
  {
    id: "health",
    weight: 2.8,
    re: /(生病|住院|手术|复查|体检|就医|医院|病情|健康|体弱|多病|疾厄宫|失眠|体虚|湿气|痰湿|上火|脾胃|呼吸系统|肝胆|心脑|养生|五运六气|气候.*养生|感冒咳嗽|老慢支)/
  },
  {
    id: "travel",
    weight: 2.6,
    re: /(出门|出行|出差|自驾|堵车|误机|赶高铁|旅游|签证|出国|移民|外派|外地|换城市|迁移宫|往.*方向走)/
  },
  {
    id: "love",
    weight: 2.6,
    re: /(感情|恋爱|失恋|婚姻|结婚|领证|婚礼|订婚|合婚|对象|伴侣|男友|男朋友|女友|女朋友|老公|老婆|未婚夫|未婚妻|前任|暧昧|暗恋|表白|相亲|桃花|正缘|脱单|分手|冷战|复合|夫妻宫|原谅他|异地恋)/
  },
  {
    id: "wealth",
    weight: 2.5,
    re: /(财运|财官|偏财|正财|赚钱|发财|求财|理财|基金|股票|投资|亏损|止盈|财库|存不住钱|破财|花钱|买房|卖房|房产|尾款|报销款|要回来|借.*钱|分红|合不合财|财帛宫|财位|招财|房租|砍价|刮刮乐|打麻将|定金)/
  },
  {
    id: "career",
    weight: 2.4,
    re: /(事业|工作|职场|跳槽|辞职|裸辞|面试|复试|终面|简历|offer|升职|加薪|晋升|答辩|调岗|竞聘|裁员|打工|创业|单干|合伙|开店|开业|商铺|公司|客户|签约|竞标|标书|项目|副业|官禄宫|上司|领导|同事|赛道|国企|大厂)/
  },
  {
    id: "family",
    weight: 2.3,
    re: /(家人|全家|父母|爸妈|爸爸|妈妈|老人|长辈|孩子|宝宝|女宝|男宝|女儿|儿子|大宝|二胎|母女|母子|父子|亲子|婆婆|婆媳|家宅|搬家|乔迁|入宅|装修|动土|新房|租房|卧室|床头|书桌|厨房|安床|阳宅|田宅宫|买房置业|家里.*(矛盾|关系|风水|装修|老人|孩子))/
  }
];
function $i(n, e) {
  var h;
  const t = X(n), i = {
    career: 0,
    wealth: 0,
    love: 0,
    family: 0,
    study: 0,
    health: 0,
    travel: 0,
    dispute: 0,
    lost_and_misc: 0,
    general: 0.5
  };
  for (const f of Si) {
    const p = t.match(new RegExp(f.re.source, "g"));
    p && p.length > 0 && (i[f.id] += f.weight + (p.length - 1) * 0.9);
  }
  e === "wuyun-liuqi" && (i.health += 2.2), (e === "bazhai" || e === "xuankong" || e === "residential") && i.wealth < 2 && i.career < 2 && (i.family += 1.2);
  let s = "general", a = i.general;
  for (const f of bi)
    i[f] > a && (a = i[f], s = f);
  const r = zi[s], o = wi(e), u = [...(h = r.byMethodFamily[o]) != null ? h : [], ...r.generalFocus];
  return r.safetyNote && u.push(r.safetyNote), {
    id: s,
    label: r.label,
    focusPoints: u
  };
}
function zs(n, e, t) {
  if (Qn.has(n)) return null;
  if (t === "natal-panorama") {
    const i = X(e), s = /(综合|全盘|全景|整体|一生|性格|天赋|大运|路线图|命格|格局|总览|命录)/.test(i);
    if (Pe(e).inferredTopic !== "general" && !s)
      return null;
  }
  return t;
}
function vi(n, e, t) {
  const i = X(n.query || "");
  let s = "event-verdict", a = "";
  e === "chinese-name" || e === "chinese-naming" || e === "character-query" ? (s = "naming-aesthetic", a = "提问涉及姓名评测、起新名或单字甄选，最适合采用音形义与谐音避讳并重的审美框架。") : e === "bazhai" || e === "xuankong" || e === "residential" || e === "almanac" ? (s = "space-layout", a = "提问属于阳宅风水布局或黄历择吉场景，直接按吉凶定性、功能区实操与避忌步骤输出最实用。") : /(选a.*还是.*选b|二选一|哪一家|选哪边|选哪一个|哪一个更好|哪张.*更|哪个更|哪个.*更稳|两个.*哪个|留.*还是.*去|还是.*拼一把|去不去|该不该.*还是|两家.*offer|两个.*纠结|两个.*铺位|两套.*户型|之间纠结|之间选)/.test(
    i
  ) ? (s = "decision-ab", a = "你正在多个具体选项之间权衡取舍，二选一决策框架能直观对照双路径利弊、底线与明确倾向。") : e === "bazi-synastry" || e === "ziwei-synastry" || e === "astrolabe-synastry" || /(原谅他|怎么想我|合不合|吵架|磨合|沟通不来|关系.*修复|搭档顺不顺|合不合财|婆媳|相处)/.test(i) && !/(能不能过|成不成|会不会分|会不会回复)/.test(i) ? (s = "relationship-diagnosis", a = "提问聚焦双人互动、磨合摩擦或关系心理诊断，关系诊断框架能系统拆解双方底色与相处建议。") : /(诸事不顺|喝凉水都塞牙|干啥.*不成|干啥都卡壳|走背运|运势低迷|失眠|体虚|睡不好|财运下滑|心神不宁|内耗|焦虑|迷茫|低谷|好累|崩溃|情绪差|职场危机|投资亏损|隐情|瞒着|使绊子|谣言|骗局|小人|踩坑|隐患|化解|避坑|怎么破局|破冰|存不住钱)/.test(
    i
  ) && !/(二选一|选a还是选b)/.test(i) ? (s = "crisis-remedy", a = "提问带有明显的不顺困扰、健康/隐情隐患或避坑诉求，破局化解框架可直指病药并给出落地止损动作。") : e === "fortune" || e === "wuyun-liuqi" || e === "taiyi" || e === "huangji-jingshi" || e === "calendar" || /(今年(?!\d{1,2}岁)|明年|未来三年|未来五年|202\d年|本月|这个月|这周|今日|今天.*运势|流年|年运|月运|日运|太阳返照|行运|流曜)/.test(
    i
  ) && !Ie.has(e) ? (s = "period-roadmap", a = "提问关注特定年度、月份或时代周期的节奏规划，流年周期框架能清晰标出上升窗口与防守红线。") : e === "bazi" || e === "ziwei" || e === "bazi-ziwei" || e === "astrolabe" || e === "astrolabe-range" || e === "qizheng" || e === "qizheng-range" || e === "qimen-lifetime" || e === "minglu" || e === "bazi-reverse" ? (s = "natal-panorama", a = "提问指向本命格局、先天禀赋或长期大运路线，本命全景框架能系统梳理根基、财官与阶段走势。") : (s = "event-verdict", a = "提问属于具体单事占验或短期结果预测，直断框架会首句定性成败并明确阻滞点与应期时间窗。");
  const r = Rn[s], o = t.focusPoints.map((u, h) => `  ${h + 1}. ${u}`).join(`
`), c = [
    `【推荐解读框架：${r.name}】`,
    r.template,
    "",
    `【已锁定主题领域：${t.label} · 专属看盘侧重点】`,
    o
  ].join(`
`);
  return {
    id: r.id,
    name: r.name,
    reason: a,
    template: r.template,
    composedPromptGuidance: c
  };
}
const Ti = [
  { chars: ["早子时", "晚子时", "子时"], index: 0, repHour: 0 },
  { chars: ["丑时"], index: 1, repHour: 2 },
  { chars: ["寅时"], index: 2, repHour: 4 },
  { chars: ["卯时"], index: 3, repHour: 6 },
  { chars: ["辰时"], index: 4, repHour: 8 },
  { chars: ["巳时"], index: 5, repHour: 10 },
  { chars: ["午时"], index: 6, repHour: 12 },
  { chars: ["未时"], index: 7, repHour: 14 },
  { chars: ["申时"], index: 8, repHour: 16 },
  { chars: ["酉时"], index: 9, repHour: 18 },
  { chars: ["戌时"], index: 10, repHour: 20 },
  { chars: ["亥时"], index: 11, repHour: 22 }
], Z = {
  零: 0,
  "〇": 0,
  一: 1,
  二: 2,
  两: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9
}, Ei = /[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/g;
function re(n) {
  var t, i, s;
  const e = n.trim();
  if (/^\d+$/.test(e)) return Number.parseInt(e, 10);
  if (e === "十") return 10;
  if (e === "正") return 1;
  if (e === "冬") return 11;
  if (e === "腊") return 12;
  if (e.startsWith("初") && e.length === 2)
    return (t = Z[e[1]]) != null ? t : null;
  if (e.startsWith("廿")) {
    if (e.length === 1) return 20;
    const a = Z[e[1]];
    return a !== void 0 ? 20 + a : null;
  }
  if (e === "三十") return 30;
  if (e.includes("十")) {
    const [a, r] = e.split("十"), o = a ? (i = Z[a]) != null ? i : null : 1, c = r ? (s = Z[r]) != null ? s : null : 0;
    return o === null || c === null ? null : o * 10 + c;
  }
  return e.length === 1 && Z[e] !== void 0 ? Z[e] : null;
}
function Ee(n) {
  const e = (Math.trunc(n) % 24 + 24) % 24;
  return e === 23 || e === 0 ? 0 : Math.floor((e + 1) / 2);
}
function an(n) {
  const e = Number.parseInt(n, 10);
  return Number.isFinite(e) ? e >= 1900 && e <= 2100 ? e : e >= 0 && e <= 99 ? e <= 29 ? 2e3 + e : 1900 + e : null : null;
}
function rn(n) {
  var o, c, u;
  const e = /(?:姓名|名字|命主|称呼)\s*[:：\s]\s*([^\s，,。；;\n]{1,12})/.exec(n), t = (o = e == null ? void 0 : e[1]) == null ? void 0 : o.trim();
  if (t && !/^(?:男|女|公历|农历|阴历|阳历|出生|未知|不详)/.test(t))
    return t;
  const i = /(?:我叫|名字叫|名叫|本人)\s*([\u4e00-\u9fa5]{2,4})(?=[\s，,。；;\n]|$)/.exec(n), s = (c = i == null ? void 0 : i[1]) == null ? void 0 : c.trim();
  if (s && !/^(?:公历|农历|阴历|阳历|出生|未知|不详|男命|女命)/.test(s))
    return s;
  const a = /(?:男方|女方|命主[一二12]|甲方|乙方)\s*[:：]\s*([\u4e00-\u9fa5]{2,4})(?=[\s，,。；;\n]|$)/.exec(
    n
  ), r = (u = a == null ? void 0 : a[1]) == null ? void 0 : u.trim();
  if (r && !/^(?:公历|农历|阴历|阳历|出生|未知|不详)/.test(r))
    return r;
}
function on(n) {
  var i;
  const e = /(?:出生地点?|出生地|籍贯|生于|所在城市|坐标)\s*[:：\s]\s*([^\n，,。；;]{2,36})/.exec(n), t = (i = e == null ? void 0 : e[1]) == null ? void 0 : i.trim();
  if (!(!t || /^(?:公历|农历|阴历|阳历|\d)/.test(t)))
    return t;
}
function Oe(n, e) {
  var o, c, u, h, f, p;
  if (n) {
    const l = n.split(/[\s,/、-]+/).map((g) => g.trim()).filter(Boolean);
    if (l.length >= 2) {
      const g = (o = ve(l[0], l[1], l[2])) != null ? o : ve(l[0], l[1]);
      if (g)
        return { birthPlace: n, entry: g };
    }
    const d = be(n.replace(/\s+/g, ""), 5);
    if (d.length > 0)
      return { birthPlace: n, entry: d[0] };
    for (let g = l.length - 1; g >= 0; g -= 1) {
      const y = l[g];
      if (y.length < 2) continue;
      const b = be(y, 5);
      if (b.length > 0)
        return { birthPlace: n, entry: b[0] };
    }
    return { birthPlace: n };
  }
  const t = /([\u4e00-\u9fa5]{2,5}(?:省|自治区))?\s*([\u4e00-\u9fa5]{2,5}(?:市|州|盟))\s*([\u4e00-\u9fa5]{2,5}(?:区|县|旗))?/.exec(
    e
  );
  if (t) {
    const l = (c = t[1]) == null ? void 0 : c.trim(), d = (u = t[2]) == null ? void 0 : u.trim(), g = (h = t[3]) == null ? void 0 : h.trim(), y = [l, d, g].filter(Boolean).join(" "), b = l ? (f = ve(l, d, g)) != null ? f : ve(l, d) : void 0;
    if (b) return { birthPlace: y, entry: b };
    const w = be((p = g != null ? g : d) != null ? p : y, 5);
    if (w.length > 0) return { birthPlace: y, entry: w[0] };
  }
  const i = /(?:出生在|生在|生于|坐标|来自|老家在?)\s*([\u4e00-\u9fa5A-Za-z]{2,12})/.exec(e);
  if (i != null && i[1]) {
    const l = i[1].replace(/(?:的|人|附近|这边|那边)$/, "");
    if (l.length >= 2 && !/^(?:公历|农历|阴历|阳历|早上|上午|中午|下午|晚上|凌晨)/.test(l)) {
      const d = be(l, 5);
      if (d.length > 0)
        return { birthPlace: d[0].displayName, entry: d[0] };
    }
  }
  const s = [
    "北京",
    "上海",
    "广州",
    "深圳",
    "成都",
    "杭州",
    "重庆",
    "武汉",
    "西安",
    "南京",
    "天津",
    "苏州",
    "长沙",
    "郑州",
    "青岛",
    "沈阳",
    "哈尔滨",
    "昆明",
    "厦门",
    "福州",
    "合肥",
    "济南",
    "大连",
    "宁波",
    "太原",
    "石家庄",
    "南昌",
    "贵阳",
    "南宁",
    "兰州",
    "长春",
    "海口",
    "乌鲁木齐",
    "温州",
    "佛山",
    "东莞",
    "珠海",
    "无锡",
    "常州",
    "徐州",
    "泉州",
    "扬州",
    "烟台",
    "洛阳",
    "南通",
    "桂林",
    "香港",
    "台北",
    "新加坡",
    "东京",
    "首尔",
    "悉尼",
    "墨尔本",
    "伦敦",
    "巴黎",
    "纽约",
    "洛杉矶",
    "旧金山",
    "多伦多",
    "温哥华"
  ], a = /(?:去|到|往|搬到|搬去|飞|飞往|留在|定居|调去|调到|外派|出差|旅游|逛|考去|考到|工作在|上班在|想回|回)$/, r = /^(?:发展|定居|出差|旅游|玩|买房|工作|上学|读书|留学|面试|跳槽|分公司|落户|打拼|闯荡)/;
  for (const l of s) {
    let d = 0;
    for (; d < e.length; ) {
      const g = e.indexOf(l, d);
      if (g === -1) break;
      d = g + l.length;
      const y = e.slice(Math.max(0, g - 4), g), b = e.slice(g + l.length, g + l.length + 4);
      if (a.test(y) || r.test(b))
        continue;
      const w = be(l, 3);
      if (w.length > 0)
        return { birthPlace: w[0].displayName, entry: w[0] };
    }
  }
  return {};
}
function cn(n) {
  if (/(?:性别\s*[:：\s]?\s*男|乾造|男命|男方|男生|男士|男孩|男宝|男友|男朋友|老公|丈夫|爸爸|父亲|儿子|\b男\b|(?<![子女])男)/.test(n))
    return "male";
  if (/(?:性别\s*[:：\s]?\s*女|坤造|女命|女方|女生|女士|女孩|女宝|女友|女朋友|老婆|妻子|妈妈|母亲|女儿|\b女\b|(?<![男])女)/.test(n))
    return "female";
}
function qi(n) {
  var a, r, o;
  if (/(?:不知道时辰|时辰不详|时辰未知|忘了几点|不清楚几点|忘记时辰|不知时辰)/.test(n))
    return { timeIndex: "unknown" };
  const e = /(凌晨|早上|早晨|上午|中午|下午|傍晚|晚上|夜里)?\s*(?<!\d[.-])(\d{1,2})\s*[:：.]\s*(\d{2})(?:\s*[:：]\s*(\d{2}))?(?![.-]\d)/.exec(
    n
  );
  if (e) {
    const c = (a = e[1]) != null ? a : "";
    let u = Number.parseInt(e[2], 10);
    const h = Number.parseInt(e[3], 10), f = e[4] ? Number.parseInt(e[4], 10) : 0;
    if (u >= 0 && u <= 23 && h >= 0 && h <= 59 && f >= 0 && f <= 59)
      return (c === "下午" || c === "傍晚" || c === "晚上" || c === "夜里") && u >= 1 && u <= 11 || c === "中午" && u >= 1 && u <= 11 ? u += 12 : c === "凌晨" && u === 12 && (u = 0), { hour: u, minute: h, second: f, timeIndex: Ee(u) };
  }
  const t = /(凌晨|早上|早晨|上午|中午|下午|傍晚|晚上|夜里)?\s*([一二两三四五六七八九])\s*([二三四五六七八九十])\s*[点时]/.exec(
    n
  );
  if (t) {
    const c = re(t[2]), u = re(t[3]);
    if (c !== null && u !== null && u === c + 1) {
      const h = (r = t[1]) != null ? r : "";
      let f = c;
      return ((h === "下午" || h === "傍晚" || h === "晚上" || h === "夜里") && f >= 1 && f <= 11 || h === "中午" && f >= 1 && f <= 11) && (f += 12), { hour: f, minute: 30, second: 0, timeIndex: Ee(f) };
    }
  }
  const i = /(凌晨|早上|早晨|上午|中午|下午|傍晚|晚上|夜里)?\s*(\d{1,2}|[一二两三四五六七八九十]{1,3})\s*[点时]\s*(半|整|(\d{1,2}|[一二三四五六七八九十]{1,3})\s*分?)?/.exec(
    n
  );
  if (i) {
    const c = (o = i[1]) != null ? o : "", u = re(i[2]);
    if (u !== null && u >= 0 && u <= 23) {
      let h = u;
      (c === "下午" || c === "傍晚" || c === "晚上" || c === "夜里") && h >= 1 && h <= 11 || c === "中午" && h >= 1 && h <= 11 ? h += 12 : c === "凌晨" && h === 12 && (h = 0);
      let f = 0;
      if (i[3] === "半")
        f = 30;
      else if (i[4]) {
        const p = re(i[4]);
        p !== null && p >= 0 && p <= 59 && (f = p);
      }
      return { hour: h, minute: f, second: 0, timeIndex: Ee(h) };
    }
  }
  for (const c of Ti)
    if (c.chars.some((u) => n.includes(u)))
      return { hour: c.repHour, minute: 0, second: 0, timeIndex: c.index };
  const s = /(?:时间\s*[:：\s]?|[\s,，])([01]\d|2[0-3])([0-5]\d)(?!\d)/.exec(n);
  if (s) {
    const c = `${s[1]}${s[2]}`;
    if (!c.startsWith("19") && !c.startsWith("20")) {
      const u = Number.parseInt(s[1], 10), h = Number.parseInt(s[2], 10);
      return { hour: u, minute: h, second: 0, timeIndex: Ee(u) };
    }
  }
  return /(?:半夜|深夜|子夜|午夜前后|凌晨)/.test(n) ? { hour: 0, minute: 0, second: 0, timeIndex: 0 } : /(?:大清早|清晨|拂晓|天刚亮|蒙蒙亮|天亮)/.test(n) ? { hour: 6, minute: 0, second: 0, timeIndex: 3 } : /(?:早饭前后|吃完早饭|早上上班)/.test(n) ? { hour: 8, minute: 0, second: 0, timeIndex: 4 } : /(?:正午|大中午|中午)/.test(n) ? { hour: 12, minute: 0, second: 0, timeIndex: 6 } : /(?:傍晚|黄昏|日落|快天黑)/.test(n) ? { hour: 18, minute: 0, second: 0, timeIndex: 9 } : /(?:晚饭后|吃完晚饭|刚入夜|夜里)/.test(n) ? { hour: 20, minute: 0, second: 0, timeIndex: 10 } : { timeIndex: "unknown" };
}
function Ii(n) {
  if (/(合伙|创业|合作|同事|搭档|共事|老板|上下级)/.test(n)) return "career";
  if (/(闺蜜|朋友|兄弟情|室友|友情|铁哥们)/.test(n)) return "friendship";
  if (/(儿子|女儿|孩子|宝宝|亲子|小孩)/.test(n)) return "children";
  if (/(父母|爸爸|妈妈|父亲|母亲|长辈|婆婆|公公)/.test(n)) return "parents";
  if (/(兄弟|姐妹|哥哥|姐姐|弟弟|妹妹|手足)/.test(n)) return "siblings";
  if (/(结婚|婚恋|合婚|对象|伴侣|男友|女友|男朋友|女朋友|老公|老婆|夫妻|恋爱|感情|复合|分手|暧昧|相亲)/.test(n))
    return "marriage";
}
function _i(n) {
  var c, u;
  const e = {};
  /(?:紫微合盘|紫微双盘)/.test(n) ? e.explicitMethod = "ziwei-synastry" : /(?:星盘合盘|比较盘|组合盘|马盘)/.test(n) ? e.explicitMethod = "astrolabe-synastry" : /(?:八字合盘|八字合婚)/.test(n) ? e.explicitMethod = "bazi-synastry" : /(?:八字紫微|星平合参)/.test(n) ? e.explicitMethod = "bazi-ziwei" : /(?:紫微斗数|紫微盘|排紫微)/.test(n) ? e.explicitMethod = "ziwei" : /(?:西洋星盘|占星|本命星盘|排星盘)/.test(n) ? e.explicitMethod = "astrolabe" : /(?:七政四余)/.test(n) ? e.explicitMethod = "qizheng" : /(?:奇门终身|终身奇门)/.test(n) ? e.explicitMethod = "qimen-lifetime" : /(?:奇门遁甲|奇门起局|排奇门)/.test(n) ? e.explicitMethod = "qimen" : /(?:六爻|摇卦|铜钱卦)/.test(n) ? e.explicitMethod = "liuyao" : /(?:梅花易数|梅花起卦)/.test(n) ? e.explicitMethod = "meihua" : /(?:大六壬|六壬)/.test(n) ? e.explicitMethod = "liuren" : /(?:小六壬)/.test(n) ? e.explicitMethod = "xiaoliuren" : /(?:金口诀)/.test(n) ? e.explicitMethod = "jinkoujue" : /(?:塔罗牌|抽塔罗|塔罗占卜|塔罗)/.test(n) ? e.explicitMethod = "tarot" : /(?:雷诺曼)/.test(n) ? e.explicitMethod = "lenormand" : /(?:观音灵签|抽签|求签|灵签)/.test(n) ? e.explicitMethod = "ssgw" : /(?:诸葛神算)/.test(n) ? e.explicitMethod = "zhuge" : /(?:玄空飞星|九宫飞星)/.test(n) ? e.explicitMethod = "xuankong" : /(?:八宅风水|八宅)/.test(n) ? e.explicitMethod = "bazhai" : /(?:阳宅风水|看风水|住宅风水)/.test(n) ? e.explicitMethod = "residential" : /(?:黄历|择吉|择日|选吉日|挑日子)/.test(n) ? e.explicitMethod = "almanac" : /(?:数字能量|测手机号|测车牌|手机号码吉凶|车牌号吉凶)/.test(n) ? e.explicitMethod = "number-energy" : /(?:四柱反推|八字反推)/.test(n) ? e.explicitMethod = "bazi-reverse" : /(?:宝宝起名|给孩子起名|起个名字|取名字|帮忙起名|起名)/.test(n) ? e.explicitMethod = "chinese-naming" : /(?:测名字|测姓名|姓名评测|名字打分)/.test(n) && (e.explicitMethod = "chinese-name"), ((c = n.match(Ei)) != null ? c : []).length >= 4 && (e.hasFourPillarsGanzhi = !0);
  const i = /(?<!\d)(1[3-9]\d{9})(?!\d)/.exec(n), s = /([京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-Z][A-Z0-9]{5,6})/.exec(n);
  if (i != null && i[1])
    e.numberEnergy = i[1];
  else if (s != null && s[1])
    e.numberEnergy = s[1];
  else if (/(?:数字能量|号码|门牌号|工号|微信号|QQ号)/.test(n)) {
    const h = /(?<!\d)(\d{4,12})(?!\d)/.exec(n);
    h != null && h[1] && (e.numberEnergy = h[1]);
  }
  const a = /(?:报数|数字|报了|随机数)\s*[:：\s]?\s*(\d{1,3})\s*[,，、\s]+\s*(\d{1,3})(?:\s*[,，、\s]+\s*(\d{1,3}))?/.exec(
    n
  );
  if (a) {
    const h = [a[1], a[2], a[3]].filter((f) => !!f).map((f) => Number.parseInt(f, 10));
    h.length >= 2 && (e.castNumbers = h);
  } else {
    const h = /(?:想了|心里想|选了|给了)\s*(?:两|三|2|3)?\s*个?数字?\s*(\d{1,3})\s*(?:和|与|,|，|、|\s)+\s*(\d{1,3})(?:\s*(?:和|与|,|，|、|\s)+\s*(\d{1,3}))?/.exec(
      n
    );
    if (h) {
      const f = [h[1], h[2], h[3]].filter((p) => !!p).map((p) => Number.parseInt(p, 10));
      f.length >= 2 && (e.castNumbers = f);
    }
  }
  const r = (u = /(?:测名|测名字|测姓名|姓名评测)\s*[:：\s]?\s*([\u4e00-\u9fa5]{2,4})/.exec(n)) != null ? u : /([\u4e00-\u9fa5]{2,4})\s*(?:这个名字|这名字|的名字)\s*(?:怎么样|好不好|如何|打分|吉凶)/.exec(n);
  r != null && r[1] && (e.targetName = r[1], e.explicitMethod || (e.explicitMethod = "chinese-name"));
  const o = /(?:姓|父姓|宝宝姓)\s*[:：\s]?\s*([\u4e00-\u9fa5]{1,2})/.exec(n);
  return o != null && o[1] && (e.surname = o[1]), e;
}
function Ai(n) {
  return n.replace(/([一二][零〇一二三四五六七八九]{3})\s*年/g, (e, t) => `${[...t].map((s) => Z[s] !== void 0 ? String(Z[s]) : s).join("")}年`).replace(/(?<![一二三四五六七八九十零〇\d])([零〇一二三四五六七八九]{2})\s*年/g, (e, t) => `${[...t].map((s) => Z[s] !== void 0 ? String(Z[s]) : s).join("")}年`);
}
function un(n) {
  var f;
  const e = Ai(n), t = [], i = (/* @__PURE__ */ new Date()).getFullYear(), s = (p, l) => t.some((d) => p < d.end && l > d.start), a = /((?:19|20)\d{2}|\d{2})\s*年\s*(农历|阴历|旧历|公历|阳历|新历|国历)?\s*(闰|润)?\s*(\d{1,2}|正|冬|腊|[一二三四五六七八九十]{1,2})\s*月\s*(\d{1,2}|初[一二三四五六七八九十]|廿[一二三四五六七八九]?|三十|[一二三四五六七八九十]{1,3})\s*[日号]?/g;
  let r;
  for (; (r = a.exec(e)) !== null; ) {
    const p = an(r[1]), l = re(r[4]), d = re(r[5]);
    if (!p || p > i || !l || !d || l < 1 || l > 12 || d < 1 || d > 31)
      continue;
    const g = e.slice(Math.max(0, r.index - 10), r.index), y = (f = r[2]) != null ? f : "", b = y === "农历" || y === "阴历" || y === "旧历" || /(?:农历|阴历|旧历)/.test(g) || !!r[3] || /^初|^廿/.test(r[5]);
    t.push({
      start: r.index,
      end: r.index + r[0].length,
      year: p,
      month: l,
      day: d,
      calendarType: b ? "lunar" : "solar",
      ...b && r[3] ? { isLeapMonth: !0 } : {}
    });
  }
  const o = /(?<!\d)((?:19|20)\d{2}|\d{2})[-./](\d{1,2})[-./](\d{1,2})(?!\d)/g;
  for (; (r = o.exec(e)) !== null; ) {
    if (s(r.index, r.index + r[0].length)) continue;
    const p = an(r[1]), l = Number.parseInt(r[2], 10), d = Number.parseInt(r[3], 10);
    if (!p || p > i || l < 1 || l > 12 || d < 1 || d > 31) continue;
    const g = e.slice(Math.max(0, r.index - 10), r.index), y = /(?:农历|阴历|旧历)/.test(g);
    t.push({
      start: r.index,
      end: r.index + r[0].length,
      year: p,
      month: l,
      day: d,
      calendarType: y ? "lunar" : "solar"
    });
  }
  const c = /(?<!\d)((?:19|20)\d{2})\s+(\d{1,2})\s+(\d{1,2})(?!\d)/g;
  for (; (r = c.exec(e)) !== null; ) {
    if (s(r.index, r.index + r[0].length)) continue;
    const p = Number.parseInt(r[1], 10), l = Number.parseInt(r[2], 10), d = Number.parseInt(r[3], 10);
    if (p > i || l < 1 || l > 12 || d < 1 || d > 31) continue;
    const g = e.slice(Math.max(0, r.index - 10), r.index), y = /(?:农历|阴历|旧历)/.test(g);
    t.push({
      start: r.index,
      end: r.index + r[0].length,
      year: p,
      month: l,
      day: d,
      calendarType: y ? "lunar" : "solar"
    });
  }
  const u = /(?<!\d)((?:19|20)\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?!\d)/g;
  for (; (r = u.exec(e)) !== null; ) {
    if (s(r.index, r.index + r[0].length)) continue;
    const p = Number.parseInt(r[1], 10), l = Number.parseInt(r[2], 10), d = Number.parseInt(r[3], 10);
    if (p > i) continue;
    const g = e.slice(Math.max(0, r.index - 10), r.index), y = /(?:农历|阴历|旧历)/.test(g);
    t.push({
      start: r.index,
      end: r.index + r[0].length,
      year: p,
      month: l,
      day: d,
      calendarType: y ? "lunar" : "solar"
    });
  }
  const h = /(?<!\d)((?:19|20)\d{2})(\d{2,3})(?!\d)/g;
  for (; (r = h.exec(e)) !== null; ) {
    if (s(r.index, r.index + r[0].length)) continue;
    const p = Number.parseInt(r[1], 10), l = r[2];
    if (p > i) continue;
    let d = null, g = null;
    if (l.length === 2) {
      const w = Number.parseInt(l[0], 10), z = Number.parseInt(l[1], 10);
      w >= 1 && w <= 9 && z >= 1 && z <= 9 && (d = w, g = z);
    } else if (l.length === 3) {
      const w = Number.parseInt(l.slice(0, 2), 10), z = Number.parseInt(l.slice(2), 10), T = w >= 10 && w <= 12 && z >= 1 && z <= 9, C = Number.parseInt(l.slice(0, 1), 10), A = Number.parseInt(l.slice(1), 10), I = C >= 1 && C <= 9 && A >= 10 && A <= 31;
      T && !I ? (d = w, g = z) : I && !T ? (d = C, g = A) : T && I && (d = w, g = z);
    }
    if (!d || !g) continue;
    const y = e.slice(Math.max(0, r.index - 10), r.index), b = /(?:农历|阴历|旧历)/.test(y);
    t.push({
      start: r.index,
      end: r.index + r[0].length,
      year: p,
      month: d,
      day: g,
      calendarType: b ? "lunar" : "solar"
    });
  }
  return t.sort((p, l) => p.start - l.start), t;
}
function ln(n, e, t, i, s) {
  var g, y, b, w, z;
  const a = (g = rn(e)) != null ? g : rn(t), r = (y = cn(e)) != null ? y : cn(t), o = qi(t), c = (b = on(t)) != null ? b : on(e), u = c ? Oe(c, t) : (() => {
    const T = Oe(void 0, t);
    return T.birthPlace ? T : Oe(void 0, e);
  })(), h = n.calendarType === "lunar" ? n.isLeapMonth ? "农历闰" : "农历" : "公历", f = o.hour !== void 0 ? `${String(o.hour).padStart(2, "0")}:${String((w = o.minute) != null ? w : 0).padStart(2, "0")}` : "时辰待定", p = r === "male" ? "男" : r === "female" ? "女" : "性别待定", l = a != null ? a : s > 1 ? i === 0 ? r === "male" ? "男方" : r === "female" ? "女方" : "命主一" : r === "male" ? "男方" : r === "female" ? "女方" : "命主二" : void 0, d = [
    l,
    p,
    `${h} ${n.year}-${String(n.month).padStart(2, "0")}-${String(n.day).padStart(2, "0")}`,
    f,
    u.birthPlace
  ].filter(Boolean).join(" · ");
  return {
    ...l ? { name: l } : {},
    ...r ? { gender: r } : {},
    calendarType: n.calendarType,
    ...n.isLeapMonth ? { isLeapMonth: !0 } : {},
    year: n.year,
    month: n.month,
    day: n.day,
    ...o.hour !== void 0 ? {
      hour: o.hour,
      minute: (z = o.minute) != null ? z : 0,
      ...o.second ? { second: o.second } : {}
    } : {},
    timeIndex: o.timeIndex,
    ...u.birthPlace ? {
      birthPlace: u.birthPlace,
      ...u.entry ? {
        latitude: u.entry.latitude,
        longitude: u.entry.longitude,
        timezone: u.entry.timezone,
        timeZoneId: u.entry.timeZoneId
      } : {}
    } : {},
    summary: d
  };
}
function On(n) {
  var p;
  const e = n.trim(), t = Ii(e), i = _i(e);
  if (!e)
    return { profiles: [], isTwoPerson: !1, relationship: t, structured: i };
  const s = /(?:^|\n)\s*(?:问题|想问|所问之事|咨询问题|求测事项)\s*[:：\s]\s*([\s\S]+)$/.exec(e), a = ((p = s == null ? void 0 : s[1]) == null ? void 0 : p.trim()) || void 0, r = s ? e.slice(0, s.index).trim() : e, o = /(?:^|\n)\s*(?=(?:男方|女方|命主[一二12]|甲方|乙方|本人|自己|对方|对象|伴侣|男友|女友|老公|老婆)\s*[:：\s])/, c = r.split(o).map((l) => l.trim()).filter(Boolean);
  if (c.length >= 2) {
    const l = [];
    for (const d of c) {
      const g = un(d);
      if (g.length === 0) continue;
      const y = g[0], b = d.slice(0, y.start), w = d.slice(y.end);
      if (l.push(ln(y, b, w, l.length, 2)), l.length >= 2) break;
    }
    if (l.length >= 2)
      return {
        profiles: l,
        isTwoPerson: !0,
        relationship: t,
        ...a ? { question: a } : {},
        structured: i
      };
  }
  const u = un(r).slice(0, 2);
  if (u.length === 0) {
    const l = /(?:合盘|合婚|配对|两个人|双方|我和他|我和她|我和对象|我和伴侣|我和男友|我和女友)/.test(e);
    return {
      profiles: [],
      isTwoPerson: l,
      relationship: t,
      ...a ? { question: a } : {},
      structured: i
    };
  }
  const h = u.map((l, d) => {
    const g = d > 0 ? u[d - 1].end : 0, y = d + 1 < u.length ? u[d + 1].start : r.length, b = d === 0 ? Math.max(0, l.start - 64) : Math.max(g, l.start - 24), w = d + 1 < u.length ? Math.min(y, l.end + 42) : Math.min(r.length, l.end + 80), z = r.slice(b, l.start), T = r.slice(l.end, w);
    return ln(l, z, T, d, u.length);
  }), f = h.length >= 2 || /(?:合盘|合婚|双人配对)/.test(e);
  return {
    profiles: h,
    isTwoPerson: f,
    relationship: t,
    ...a ? { question: a } : {},
    structured: i
  };
}
function Mi(n, e) {
  var f, p, l, d, g, y, b, w;
  const t = n.trim(), i = Pe(t), s = On(t), a = (f = e == null ? void 0 : e.referenceYear) != null ? f : (/* @__PURE__ */ new Date()).getFullYear(), r = (b = (g = (d = (p = e == null ? void 0 : e.birthYear) != null ? p : i.birthYear) != null ? d : (l = s.profiles[0]) == null ? void 0 : l.year) != null ? g : e == null ? void 0 : e.partnerBirthYear) != null ? b : (y = s.profiles[1]) == null ? void 0 : y.year, o = wn(t, a, void 0, r), c = (w = e == null ? void 0 : e.method) != null ? w : s.isTwoPerson ? "bazi-synastry" : "bazi", u = $i(t, c), h = vi({ query: t }, c, u);
  return {
    questionContext: i,
    domain: u,
    fortuneScope: o,
    extractedBirth: s,
    recommendedFramework: h
  };
}
function ji(n, e) {
  var d, g, y;
  const t = n.trim(), i = (d = e == null ? void 0 : e.mode) != null ? d : "personal", s = e == null ? void 0 : e.method, a = Pe(t), r = wn(t), o = [];
  if (!t || t.length < 6)
    return i === "compatibility" ? {
      score: 35,
      level: "brief",
      hint: "补充你们当前的关系阶段或关注年份，AI 给出的合盘建议会更精准",
      quickFixes: [
        {
          id: "compat-stage-dating",
          label: "+ 正在恋爱/暧昧",
          appendText: "目前正在恋爱磨合阶段，想看长期稳定性与相处注意事项",
          patch: { lifeStageContext: "恋爱磨合期" }
        },
        {
          id: "compat-stage-marriage",
          label: "+ 计划谈婚论嫁",
          appendText: "计划近期谈婚论嫁，想看领证结婚时机与婚后磨合重点",
          patch: { lifeStageContext: "谈婚论嫁" }
        },
        {
          id: "compat-horizon-3y",
          label: "+ 看未来三年走势",
          appendText: "重点对比未来三年双方大运流年同步性与关键节点",
          patch: { timeHorizon: "长期走向" }
        }
      ]
    } : s === "bazhai" || s === "xuankong" || s === "residential" ? {
      score: 38,
      level: "brief",
      hint: "点选下方胶囊可一键补充宅居关注点，让布局建议更贴近实际居住需求",
      quickFixes: [
        {
          id: "quick-fengshui-layout",
          label: "+ 居家布局调整",
          appendText: "重点结合命宅相配给出客厅、卧室与入户门的布局调整建议"
        },
        {
          id: "quick-fengshui-wealth",
          label: "+ 催旺财位文昌",
          appendText: "重点指出这套住宅适合布置财位、书房或办公位的吉方"
        },
        {
          id: "quick-fengshui-avoid",
          label: "+ 化煞避忌要点",
          appendText: "重点说明需避开的凶位、冲煞与日常稳妥化解要点"
        }
      ]
    } : {
      score: 35,
      level: "brief",
      hint: "问题较简短，点选下方胶囊可一键补全背景，显著提升 AI 解读深度",
      quickFixes: [
        {
          id: "quick-career",
          label: "+ 事业与跳槽时机",
          appendText: "重点分析近期事业发展、是否适合跳槽变动及关键推进窗口",
          patch: { lifeStageContext: "在职观望" }
        },
        {
          id: "quick-love",
          label: "+ 感情与正缘节奏",
          appendText: "重点分析感情走势、正缘/伴侣相处模式与需要注意的年份",
          patch: { lifeStageContext: "关注感情" }
        },
        {
          id: "quick-wealth",
          label: "+ 财运与稳健策略",
          appendText: "重点分析正偏财格局、进财机会与需要防守破耗的节点",
          patch: { timeHorizon: "半年一年" }
        }
      ]
    };
  let c = 60;
  t.length >= 16 && (c += 15);
  const u = !!(e != null && e.hasLifeStage) || !!a.lifeStageContext || /(单身|恋爱|已婚|分手|暧昧|在职|离职|待业|创业|学生|备考|谈婚论嫁|合伙)/.test(t), h = !!(e != null && e.hasTimeHorizon) || !!a.timeHorizon || r.focus !== "default";
  u && (c += 15), h && (c += 10), u || (i === "compatibility" ? ((y = (g = e == null ? void 0 : e.relationship) != null ? g : a.synastryRelationship) != null ? y : "marriage") === "career" ? o.push({
    id: "fix-partner-role",
    label: "+ 明确分工与利益边界",
    appendText: "目前准备合伙共事，请重点分析双方分工互补与利益风险边界",
    patch: { lifeStageContext: "准备合伙" }
  }) : (o.push({
    id: "fix-compat-dating",
    label: "+ 补充：恋爱磨合期",
    appendText: "目前处于恋爱磨合阶段，想看感情升温节点与冲突化解方式",
    patch: { lifeStageContext: "恋爱磨合期" }
  }), o.push({
    id: "fix-compat-married",
    label: "+ 补充：已婚/长期伴侣",
    appendText: "目前为已婚/长期伴侣，想看家庭财务、沟通节奏与未来稳固度",
    patch: { lifeStageContext: "已婚伴侣" }
  })) : a.inferredTopic === "ganqing" ? o.push(
    {
      id: "fix-love-single",
      label: "+ 补充：目前单身",
      appendText: "目前单身，重点看脱单与正缘出现的时间窗口",
      patch: { lifeStageContext: "单身寻缘" }
    },
    {
      id: "fix-love-in",
      label: "+ 补充：恋爱/已婚中",
      appendText: "目前有伴侣，重点看关系稳定度与磨合建议",
      patch: { lifeStageContext: "恋爱/已婚中" }
    }
  ) : a.inferredTopic === "shiye" ? o.push(
    {
      id: "fix-career-job",
      label: "+ 补充：在职考虑跳槽",
      appendText: "目前在职考虑跳槽，请对比留任与换工作的利弊时机",
      patch: { lifeStageContext: "在职想跳槽" }
    },
    {
      id: "fix-career-biz",
      label: "+ 补充：创业/副业评估",
      appendText: "考虑创业或副业，请评估抗风险能力与启动窗口",
      patch: { lifeStageContext: "筹备创业/副业" }
    }
  ) : a.inferredTopic === "caifu" && o.push({
    id: "fix-wealth-type",
    label: "+ 区分正财与投资风险",
    appendText: "请区分主业正财与理财/投资偏财机会，标出需谨慎避坑的阶段",
    patch: { lifeStageContext: "关注财务规划" }
  })), h || (o.push({
    id: "fix-time-recent",
    label: "+ 聚焦近半年至一年",
    appendText: "时间上重点聚焦近半年到一年内的关键节点与行动建议",
    patch: { timeHorizon: "半年一年" }
  }), (i === "compatibility" || i === "personal") && o.push({
    id: "fix-time-3y",
    label: "+ 看未来三年流年趋势",
    appendText: "并结合未来三年流年大运节奏给出阶段性规划",
    patch: { timeHorizon: "长期走向" }
  }));
  const f = Math.min(100, c), p = f >= 85 ? "rich" : f >= 65 ? "good" : "brief", l = o.length > 0 ? "本地助手检测到可补充背景，点选下方胶囊可让 AI 回复更切中你的现状" : void 0;
  return {
    score: f,
    level: p,
    hint: l,
    quickFixes: o.slice(0, 3)
  };
}
function M(n) {
  return n && typeof n == "object" && !Array.isArray(n) ? n : void 0;
}
function ee(n) {
  return Array.isArray(n) ? n : [];
}
function $(n) {
  return typeof n == "string" && n.trim() ? n.trim() : void 0;
}
function V(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function Ss(n, e, t) {
  var r, o, c, u, h, f, p, l, d, g, y, b, w, z, T, C, A, I, P, R, m, G, N, J, te, le, he, pe, de, fe, ge, me, ye;
  const i = M(e == null ? void 0 : e.data);
  if (!i) return [];
  const s = (r = t == null ? void 0 : t.currentYear) != null ? r : (/* @__PURE__ */ new Date()).getFullYear(), a = [];
  if (n === "bazi-synastry") {
    const E = M(i.input), _ = (c = $((o = M(E == null ? void 0 : E.person1)) == null ? void 0 : o.name)) != null ? c : "命主一", x = (h = $((u = M(E == null ? void 0 : E.person2)) == null ? void 0 : u.name)) != null ? h : "命主二", v = M(i.compatibility), j = M(v == null ? void 0 : v.spousePalaceDeep), q = M(v == null ? void 0 : v.synastryBalance), O = M(v == null ? void 0 : v.fortuneComparison), Y = M(v == null ? void 0 : v.annualSync), F = ee(Y == null ? void 0 : Y.years).map(M).filter((H) => !!H), U = F.find((H) => $(H.syncAssessment) === "同步承压"), k = F.find((H) => $(H.syncAssessment) === "同向顺遂");
    if (U && V(U.year)) {
      const H = V(U.year), K = (f = $(U.yearGanZhi)) != null ? f : "";
      a.push({
        id: `bazi-syn-pressure-${H}`,
        label: `${H} ${K}年同步承压怎么避坑？`,
        question: `盘面显示 ${H} ${K}年双方流年同步承压，请具体分析这一年最容易爆发的矛盾点与提前化解策略。`,
        targetYear: H,
        reason: "基于多年流年同步中识别到的承压年份"
      });
    }
    if (k && V(k.year)) {
      const H = V(k.year), K = (p = $(k.yearGanZhi)) != null ? p : "";
      a.push({
        id: `bazi-syn-smooth-${H}`,
        label: `${H} ${K}年顺遂窗口适合推进什么？`,
        question: `${H} ${K}年双方流年同向顺遂，这一年最适合推进哪些重要决定（如订婚结婚、共同置业或深化合作）？`,
        targetYear: H,
        reason: "基于多年流年同步中识别到的同频上升年份"
      });
    }
    const W = $(q == null ? void 0 : q.usefulDirection);
    return W && a.push({
      id: "bazi-syn-useful",
      label: `细看「${W}」的日常互补`,
      question: `结合双方八字「${W}」的喜用神格局，具体说明 ${_} 与 ${x} 在日常相处、财务与情绪上谁更滋养谁，如何放大彼此优势？`,
      reason: "基于双方用神互补评估"
    }), ((l = $(j == null ? void 0 : j.level)) != null ? l : $(j == null ? void 0 : j.summary)) && a.push({
      id: "bazi-syn-spouse",
      label: "夫妻宫合冲与磨合底线",
      question: "请结合双方日柱夫妻宫的合冲刑害特征，指出两人最容易踩雷的沟通盲区以及可落地的相处底线。",
      reason: "基于日柱夫妻宫深层关系"
    }), F.length === 0 ? a.push({
      id: "bazi-syn-open-5y",
      label: `对比未来 5 年（${s}–${s + 4}）流年同步`,
      question: `请逐年对比 ${_} 与 ${x} 在 ${s} 至 ${s + 4} 年的大运流年同步性，标出关系升温年与需要谨慎沟通的年份。`,
      syncYearsPreset: "next5",
      reason: "快速展开双人多年流年同步走势"
    }) : O && a.push({
      id: "bazi-syn-dayun-cross",
      label: "当前大运步调是否同频？",
      question: "结合双方当前大运干支及跨盘互动关系，分析未来几年两人的人生重心与成长步调是否同步。",
      reason: "基于当前大运交互分析"
    }), a.slice(0, 4);
  }
  if (n === "ziwei-synastry") {
    const E = M(i.selected), _ = M(E == null ? void 0 : E.evidence), x = ee(_ == null ? void 0 : _.crossMutagens).map(M).filter((F) => !!F), v = M(i.annualSync), j = ee(v == null ? void 0 : v.years).map(M).filter((F) => !!F), q = x.find((F) => $(F.mutagen) === "忌");
    q && a.push({
      id: "zw-syn-ji",
      label: `化解${(d = $(q.star)) != null ? d : ""}化忌入${(g = $(q.targetPalace)) != null ? g : ""}`,
      question: `盘面中出现${(y = $(q.star)) != null ? y : ""}化忌飞入对方${(b = $(q.targetPalace)) != null ? b : ""}，请具体拆解这在现实相处中会表现为怎样的执念或摩擦，如何温和化解？`,
      reason: "基于跨盘化忌落宫事实"
    });
    const O = x.find((F) => $(F.mutagen) === "禄");
    O && a.push({
      id: "zw-syn-lu",
      label: `放大${(w = $(O.star)) != null ? w : ""}化禄的加分项`,
      question: `结合${(z = $(O.star)) != null ? z : ""}化禄入对方${(T = $(O.targetPalace)) != null ? T : ""}的跨盘助力，分析双方最容易互相成就的领域和相处方式。`,
      reason: "基于跨盘化禄落宫事实"
    });
    const Y = j.find((F) => {
      var U;
      return !!((U = M(F.yearlyOverlap)) != null && U.sameBranch);
    });
    if (Y && V(Y.year)) {
      const F = V(Y.year);
      a.push({
        id: `zw-syn-overlap-${F}`,
        label: `${F}年流年同支有什么重要契机？`,
        question: `${F}年双方紫微流年落于同支宫位，这一年在感情/合作上会有哪些重要转折或共振事件？`,
        targetYear: F,
        reason: "基于多年大限流年同步中的流年同支年份"
      });
    } else j.length === 0 && a.push({
      id: "zw-syn-open-5y",
      label: `看未来 5 年（${s}–${s + 4}）大限流年`,
      question: `请结合 ${s} 至 ${s + 4} 年双方大限与流年四化走势，分析这段时间的关系起伏与关键节点。`,
      syncYearsPreset: "next5",
      reason: "快速展开紫微多年大限流年同步"
    });
    return a.slice(0, 4);
  }
  if (n === "astrolabe-synastry") {
    const E = ee(i.aspects).map(M).filter((q) => !!q), _ = E.find((q) => $(q.type) === "square" || $(q.type) === "opposition"), x = E.find((q) => $(q.type) === "conjunction" || $(q.type) === "trine"), v = M(i.annualSync), j = ee(v == null ? void 0 : v.years).map(M).filter((q) => !!q);
    return x && a.push({
      id: "astro-syn-soft",
      label: `解读${(C = $(x.person1Name)) != null ? C : ""}${(A = $(x.label)) != null ? A : ""}${(I = $(x.person2Name)) != null ? I : ""}`,
      question: `请深入解读跨盘中的「${(P = $(x.person1Name)) != null ? P : ""}${(R = $(x.label)) != null ? R : ""}${(m = $(x.person2Name)) != null ? m : ""}」相位，它给两人带来了怎样的吸引力与默契？`,
      reason: "基于跨盘核心和谐/合相相位"
    }), _ && a.push({
      id: "astro-syn-hard",
      label: `化解${(G = $(_.person1Name)) != null ? G : ""}${(N = $(_.label)) != null ? N : ""}${(J = $(_.person2Name)) != null ? J : ""}`,
      question: `跨盘中存在「${(te = $(_.person1Name)) != null ? te : ""}${(le = $(_.label)) != null ? le : ""}${(he = $(_.person2Name)) != null ? he : ""}」紧张相位，日常沟通中最容易在什么场景起冲突？如何转化？`,
      reason: "基于跨盘紧张刑冲相位"
    }), M(i.composite) && a.push({
      id: "astro-syn-composite",
      label: "中点组合盘看长期关系本质",
      question: "结合双方的中点组合盘，分析这段关系对外呈现的气质、长期共同目标以及最需要经营的课题。",
      reason: "基于中点组合盘数据"
    }), j.length === 0 && a.push({
      id: "astro-syn-open-5y",
      label: `看未来 5 年（${s}–${s + 4}）外行星行运`,
      question: `请结合 ${s} 至 ${s + 4} 年外行星对双方本命盘的同步行运引动，指出关系最关键的考验期与升温期。`,
      syncYearsPreset: "next5",
      reason: "快速展开双人多年外行星行运同步"
    }), a.slice(0, 4);
  }
  if (n === "bazi" || n === "bazi-ziwei") {
    if (n === "bazi-ziwei" && $(i.kind) === "multi-hecan") {
      const O = ee(i.computedSystems).map($).filter((k) => !!k), Y = M(i.charts), F = {
        bazi: "八字",
        ziwei: "紫微",
        astrolabe: "星盘",
        qizheng: "七政",
        "qimen-lifetime": "奇门终身",
        bazhai: "八宅"
      }, U = O.map((k) => {
        var W;
        return (W = F[k]) != null ? W : k;
      }).join("、");
      if (O.length >= 2 && a.push({
        id: "hecan-resonance",
        label: "对比各体系的强共振与分歧点",
        question: `请结合本次纳入的「${U}」多套盘面，先提炼跨体系一致指向的核心优势与性格底色，再重点拆解互相矛盾或需要现实核验的张力点。`,
        reason: "多术数合参核心互证"
      }), O.includes("bazi")) {
        const k = M(Y == null ? void 0 : Y.bazi), W = (pe = M(k == null ? void 0 : k.chart)) != null ? pe : k, Se = M(W == null ? void 0 : W.usefulGod), H = ee(Se == null ? void 0 : Se.favorableWuxing).map($).filter(Boolean), K = M(k == null ? void 0 : k.located), $e = (fe = (de = V(i.flowYear)) != null ? de : V(K == null ? void 0 : K.flowYear)) != null ? fe : s;
        H.length > 0 && a.push({
          id: "hecan-bazi-useful",
          label: `喜用「${H.join("、")}」怎么在生活中落地？`,
          question: `结合八字喜用神「${H.join("、")}」与其他已选术数的倾向，给出行业选择、发展方位与日常决策的具体落地建议。`,
          reason: "结合八字喜用神与多盘合参"
        }), a.push({
          id: `hecan-year-${$e}`,
          label: `${$e}年多体系流年节奏对照`,
          question: `请合参 ${$e} 年的流年岁运与行限引动，说明今年事业、财务与感情上最适合发力的窗口与避坑重点。`,
          targetYear: $e,
          reason: "多体系流年节点对照"
        });
      }
      return O.includes("ziwei") && a.push({
        id: "hecan-ziwei-sihua",
        label: "紫微四化与其他体系如何互相印证？",
        question: "请重点拆解紫微生年四化与宫干飞星的吉凶落点，并与其余已选术数中的事业/财帛/感情主线对照印证。",
        reason: "紫微四化跨盘对照"
      }), (O.includes("astrolabe") || O.includes("qizheng")) && a.push({
        id: "hecan-astro-phases",
        label: "星盘/七政的相位与星度补充了什么？",
        question: "西洋星盘或七政四余在心理动机、人际互动与阶段行运上，补充了哪些东方命理未明说的新视角？",
        reason: "星象与命理交叉验证"
      }), O.includes("qimen-lifetime") && a.push({
        id: "hecan-qimen-stage",
        label: "奇门终身局的阶段节奏与用神落宫",
        question: "请结合奇门终身局的值符值使与用神落宫，补充分析当前人生阶段的主导态势与进退策略。",
        reason: "奇门终身局阶段补全"
      }), O.includes("bazhai") && a.push({
        id: "hecan-bazhai-dir",
        label: "八宅命卦方位怎么配合命局喜用？",
        question: "请结合八宅命卦的生气/延年/天医吉方，以及其余已选术数的五行能量倾向，给出居家工位与床位朝向的实用建议。",
        reason: "八宅空间方位落地"
      }), a.slice(0, 4);
    }
    const E = (me = M(i.chart)) != null ? me : M((ge = M(i.charts)) == null ? void 0 : ge.bazi), _ = M(E == null ? void 0 : E.usefulGod), x = ee(_ == null ? void 0 : _.favorableWuxing).map($).filter(Boolean), v = M(i.located), j = (ye = V(v == null ? void 0 : v.flowYear)) != null ? ye : s, q = M(v == null ? void 0 : v.cycle);
    return x.length > 0 && a.push({
      id: "bazi-useful",
      label: `喜用「${x.join("、")}」怎么在生活中落地？`,
      question: `我的八字喜用神偏重「${x.join("、")}」，请从行业赛道选择、发展方位与日常决策习惯上给出具体可落地的建议。`,
      reason: "基于原局裁定喜用五行"
    }), $(q == null ? void 0 : q.ganZhi) && a.push({
      id: "bazi-dayun",
      label: `深挖当前「${$(q == null ? void 0 : q.ganZhi)}」大运主线`,
      question: `请重点拆解我当前所处的「${$(q == null ? void 0 : q.ganZhi)}」十年大运，这十年最适合主攻事业、攒钱还是稳守沉淀？`,
      reason: "基于当前所处大运干支"
    }), a.push(
      {
        id: `bazi-year-${j}`,
        label: `${j}年流年机会与避坑月份`,
        question: `请结合 ${j} 年流年干支与原局的刑冲合害，指出今年最适合发力的季度/月份，以及需要重点防守的风险。`,
        targetYear: j,
        reason: "基于当前参考流年"
      },
      {
        id: `bazi-next-year-${j + 1}`,
        label: `提前看 ${j + 1} 年走势变化`,
        question: `对比 ${j} 年与 ${j + 1} 年的流年切换，明年在事业、财务与感情上会有哪些明显转折？`,
        targetYear: j + 1,
        reason: "前瞻下一年流年节奏"
      }
    ), a.slice(0, 4);
  }
  return n === "ziwei" ? (a.push(
    {
      id: "zw-sanfang",
      label: "命宫三方四正与核心天赋",
      question: "请结合命宫、财帛、官禄与迁移宫的三方四正星曜组合，总结我最核心的竞争优势与容易内耗的短板。",
      reason: "紫微本命核心架构"
    },
    {
      id: "zw-sihua",
      label: "生年四化与宫干飞星落点",
      question: "重点拆解我盘面的生年四化（禄权科忌）以及流年四化飞入，指出今年最值得把握的机遇宫位与需防化忌的领域。",
      reason: "紫微四化动态引动"
    },
    {
      id: "zw-decadal",
      label: "当前大限十年重心规划",
      question: "结合当前大限命宫及三方四正变化，说明这十年的人生主线与最适合发力的方向。",
      reason: "紫微大限运势规划"
    }
  ), a) : n === "liuyao" || n === "meihua" || n === "qimen" || n === "liuren" ? (a.push(
    {
      id: "div-timing",
      label: "这件事的关键应期在什么时候？",
      question: "请结合盘面的旺衰、动变与空亡/旬空，明确推演这件事最可能见分晓或出现转机的具体时间节点（应期）。",
      reason: "占卜核心应期定位"
    },
    {
      id: "div-action",
      label: "我当下最稳妥的行动策略是什么？",
      question: "针对目前盘面显示的阻力与助力，我接下来应该主动推进、以静制动还是调整方案？请给出 3 条可执行建议。",
      reason: "从卦象落到现实行动"
    },
    {
      id: "div-risk",
      label: "最需要防范的隐藏变量是什么？",
      question: "盘面中是否存在容易被忽视的暗动、忌神或第三方干扰因素？我该如何提前规避？",
      reason: "排查盘面潜在风险"
    }
  ), a) : [];
}
function $s(n) {
  const e = Rn[n];
  return e ? `【指定解读框架：${e.name}】
${e.template}` : "";
}
async function vs(n, e) {
  var G, N, J, te, le, he, pe, de, fe, ge, me, ye;
  const t = n.trim(), i = On(t), s = (G = i.question) != null ? G : t, a = (N = e == null ? void 0 : e.birthTimeStatus) != null ? N : i.profiles.length > 0 ? i.profiles.every((E) => E.timeIndex !== "unknown") ? "exact" : "unknown" : void 0, [
    { METHOD_LABELS: r, recommendMethods: o },
    { detectExplicitDivinationIntent: c },
    { EXCLUDED_ROUTER_METHODS: u, loadLocalRouterDefaults: h, loadLocalRouterDisabledMethods: f }
  ] = await Promise.all([
    import("./router-model-8dWIygz9.js"),
    Promise.resolve().then(() => yi),
    import("./local-preferences-M71PaUor.js")
  ]), p = h(), l = (e == null ? void 0 : e.preferredChart) !== void 0 ? e.preferredChart : p.preferredChart, d = (e == null ? void 0 : e.preferredDivination) !== void 0 ? e.preferredDivination : p.preferredDivination, g = [
    .../* @__PURE__ */ new Set([
      ...u,
      ...(e == null ? void 0 : e.disabledMethods) !== void 0 ? e.disabledMethods : f()
    ])
  ], y = new Set(g), b = i.profiles.length > 0 && i.question ? `${i.profiles.map((E) => E.summary).join("；")}。${i.question}` : t, w = o({
    query: b,
    birthTimeStatus: a,
    depthPref: e == null ? void 0 : e.depthPref,
    traditionPref: e == null ? void 0 : e.traditionPref,
    preferredChart: l,
    preferredDivination: d,
    disabledMethods: g
  }), z = (E, _, x) => {
    var q;
    const v = E.find((O) => O.method === _);
    return [v != null ? v : {
      method: _,
      label: (q = r[_]) != null ? q : _,
      confidence: 0.92,
      reason: x,
      missingInfoHint: "",
      calibrationSuggested: !1
    }, ...E.filter((O) => O.method !== _)].slice(0, 3);
  };
  let T = w.recommendations;
  const C = i.structured;
  if (((J = T[0]) == null ? void 0 : J.method) === "bazi-reverse" && !C.hasFourPillarsGanzhi && C.explicitMethod !== "bazi-reverse" && (T = T.filter((E) => E.method !== "bazi-reverse")), C.explicitMethod && !u.includes(C.explicitMethod))
    T = z(
      T,
      C.explicitMethod,
      `已按你明确指定的「${(te = r[C.explicitMethod]) != null ? te : C.explicitMethod}」定位。`
    );
  else if (i.profiles.length >= 2) {
    const E = (le = T[0]) == null ? void 0 : le.method;
    if (E !== "bazi-synastry" && E !== "ziwei-synastry" && E !== "astrolabe-synastry") {
      const _ = ["bazi-synastry", "ziwei-synastry", "astrolabe-synastry"].find((x) => !y.has(x));
      _ && (T = z(
        T,
        _,
        `已识别双方完整生辰资料，优先使用「${(he = r[_]) != null ? he : _}」对比契合度与流年。`
      ));
    }
  } else if (C.numberEnergy && i.profiles.length === 0 && !y.has("number-energy"))
    T = z(
      T,
      "number-energy",
      `已识别号码「${C.numberEnergy}」，直接进入数字能量磁场推演。`
    );
  else if (i.profiles.length === 1 && !i.isTwoPerson && !c(t) && !/(?:四柱反推|反推日期|起名|取名|测名|改名)/.test(s)) {
    const E = (pe = T[0]) == null ? void 0 : pe.method, _ = [
      "bazi",
      "ziwei",
      "bazi-ziwei",
      "astrolabe",
      "qizheng",
      "minglu",
      "qimen-lifetime"
    ], x = E !== void 0 && _.includes(E), v = l && !y.has(l) ? l : null, j = (de = v != null ? v : _.find((q) => !y.has(q))) != null ? de : null;
    j && (!x || v && E !== v) && (T = z(
      T,
      j,
      `已识别完整生辰资料，优先使用「${(fe = r[j]) != null ? fe : j}」。`
    ));
  }
  const A = { ...w, recommendations: T }, I = (ge = A.recommendations[0]) == null ? void 0 : ge.method, P = Mi(s, {
    method: I,
    referenceYear: e == null ? void 0 : e.referenceYear,
    birthYear: (me = i.profiles[0]) == null ? void 0 : me.year,
    partnerBirthYear: (ye = i.profiles[1]) == null ? void 0 : ye.year
  });
  P.extractedBirth = i;
  const R = i.isTwoPerson || I && ["bazi-synastry", "ziwei-synastry", "astrolabe-synastry"].includes(I) ? "compatibility" : "personal", m = ji(s, {
    method: I,
    mode: R,
    relationship: i.relationship
  });
  return {
    query: s,
    routing: A,
    analysis: P,
    quality: m
  };
}
const ce = [..."子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥壬"], Pi = [..."坎艮震巽离坤兑乾"], ne = (n) => (n % 360 + 360) % 360, Ni = (n, e) => Math.min(ne(n - e), ne(e - n));
function Ci(n) {
  const e = ce.indexOf(n);
  if (e < 0) throw new Error("坐山须为二十四山之一。");
  return Pi[Math.floor((e + 1) % 24 / 3)];
}
function xi(n) {
  if (!Number.isFinite(n) || n < 0 || n > 360) throw new Error("罗盘度数须在 0 至 360 度之间。");
  const e = ne(n), t = Math.floor(ne(e + 7.5) / 15), i = Math.abs(ne(e - 7.5) % 15) < 1e-10;
  return {
    degree: e,
    mountain: ce[t],
    index: t,
    centerDegree: t * 15,
    startDegree: ne(t * 15 - 7.5),
    endDegree: ne(t * 15 + 7.5),
    isBoundary: i,
    ...i ? { boundaryMountains: [ce[(t + 23) % 24], ce[t]] } : {}
  };
}
function Ts(n) {
  var c, u;
  const { degree: e } = n, t = (c = n.northReference) != null ? c : "unspecified", i = n.magneticDeclinationDegrees, s = (u = n.uncertaintyDegrees) != null ? u : 0;
  if (!Number.isFinite(e) || e < 0 || e > 360) throw new Error("罗盘度数须在 0 至 360 度之间。");
  if (!["unspecified", "true", "magnetic"].includes(t)) throw new Error("北向基准无效。");
  if (!Number.isFinite(s) || s < 0 || s > 45) throw new Error("测量误差须在 0 至 45 度之间。");
  if (t === "magnetic" ? i === void 0 || !Number.isFinite(i) || Math.abs(i) > 30 : i !== void 0) throw new Error("仅磁北读数须提供 -30 至 30 度的磁偏角。");
  const a = ne(e + (i != null ? i : 0)), r = ce.flatMap((h, f) => Ni(a, f * 15) <= s + 7.5 + 1e-10 ? [{ sitMountain: h, facingMountain: ce[(f + 12) % 24], houseGua: Ci(h) }] : []), o = [...new Set(r.map((h) => h.houseGua))];
  return {
    input: { degree: e, northReference: t, magneticDeclinationDegrees: i != null ? i : null, uncertaintyDegrees: s },
    correctedDegree: a,
    primary: xi(a),
    candidates: r,
    houseGuas: o,
    stability: o.length > 1 ? "宅卦不稳定" : r.length > 1 ? "山向边界敏感" : "稳定",
    warnings: [...t === "unspecified" ? ["北向基准未声明，须核对是否需要磁偏角修正。"] : [], ...r.length > 1 ? ["测量范围涉及多个坐山，应并列核对。"] : []]
  };
}
const Di = {
  year: "年柱",
  month: "月柱",
  day: "日柱",
  hour: "时柱"
}, Hn = ["year", "month", "day", "hour"], Fi = /* @__PURE__ */ new Set([
  "命",
  "兄弟",
  "夫妻",
  "子女",
  "财帛",
  "疾厄",
  "迁移",
  "交友",
  "官禄",
  "田宅",
  "福德",
  "父母"
]), Ri = /* @__PURE__ */ new Set(["命宫", "身宫", "官禄", "迁移"]), Oi = /* @__PURE__ */ new Set(["命宫", "身宫", "官禄", "财帛", "迁移"]), Hi = /* @__PURE__ */ new Set(["擎羊", "陀罗", "火星", "铃星"]), ki = /* @__PURE__ */ new Set(["左辅", "右弼", "天魁", "天钺"]), Bi = /* @__PURE__ */ new Set(["左辅", "右弼", "天魁", "天钺"]), hn = {
  decadal: "大限",
  yearly: "流年",
  monthly: "流月",
  daily: "流日",
  hourly: "流时",
  age: "小限"
};
function kn(n) {
  return n === "极强" || n === "身强" || n === "偏强";
}
function Bn(n) {
  return n.length > 2 && n.endsWith("宫") ? n.slice(0, -1) : n;
}
function Li(n, e) {
  return e.has(n) || e.has(Bn(n));
}
function He(n) {
  const e = n.endsWith("宫") ? n.slice(0, -1) : n;
  return e === "仆役" ? "交友" : e;
}
function Ln(n) {
  var s;
  const e = (s = n.natal) == null ? void 0 : s.palaces;
  if (!e || e.length !== 12) return !1;
  const t = e.map((a) => He(a.name)), i = e.filter((a) => a.isBodyPalace).length;
  return new Set(e.map((a) => a.index)).size === 12 && i === 1 && e.every(
    (a) => Number.isInteger(a.index) && a.index >= 0 && a.index < 12 && typeof a.isBodyPalace == "boolean" && Array.isArray(a.majorStars) && Array.isArray(a.minorStars) && Array.isArray(a.adjectiveStars)
  ) && new Set(t).size === 12 && t.every((a) => Fi.has(a));
}
function Yi(n, e) {
  var s;
  const t = (s = n.shensha) == null ? void 0 : s.entries;
  if (n.isThreePillars || !Array.isArray(t)) return;
  const i = new Set(
    t.filter((a) => a.name === e).map((a) => a.position)
  );
  return Hn.filter((a) => i.has(a)).map((a) => ({
    rule: e,
    pillar: a,
    pillarName: Di[a],
    branch: n.pillars[a].zhi
  }));
}
function Gi(n) {
  return n.isBodyPalace ? "身宫" : n.name === "命宫" || Bn(n.name) === "命" ? "命宫" : "关键宫";
}
function Wi(n, e, t) {
  return (n != null ? n : []).filter((i) => i.isBodyPalace || Li(i.name, e)).flatMap(
    (i) => [...i.majorStars, ...i.minorStars, ...i.adjectiveStars].filter((s) => t.has(s.name)).map((s) => ({
      name: s.name,
      palaceIndex: i.index,
      palaceName: i.name,
      palaceRole: Gi(i),
      kind: s.type || "未记录",
      ...s.scope ? { scope: s.scope } : {},
      state: {
        ...s.brightness ? { brightness: s.brightness } : {},
        ...s.mutagen ? { birthMutagen: s.mutagen } : {}
      }
    }))
  );
}
function L(n) {
  return n.length ? n.map((e) => `${e.pillarName}${e.branch}`).join("、") : "未命中四柱地支";
}
function Zi(n) {
  return [
    n.state.birthMutagen ? `生年化${n.state.birthMutagen}` : "",
    n.state.horoscopeMutagen ? `流曜化${n.state.horoscopeMutagen}` : "",
    n.state.activeScopeMutagen ? `运限化${n.state.activeScopeMutagen}` : ""
  ].filter(Boolean);
}
function B(n) {
  return n.length ? n.map((e) => {
    const t = [e.state.brightness, ...Zi(e)].filter(Boolean);
    return `${e.name}入${e.palaceName}${t.length ? `（${t.join("、")}）` : ""}`;
  }).join("、") : "关键宫未记录目标星曜";
}
function Yn(n, e, t, i) {
  if (!i)
    return {
      key: n,
      status: "资料不足",
      detail: `紫微本命十二宫资料缺失或不完整，无法核验${t}状态。`
    };
  if (!e.length)
    return { key: n, status: "不满足", detail: `未在关键宫记录${t}。` };
  const s = e.filter(
    (r) => r.state.brightness === "陷" || [r.state.birthMutagen, r.state.horoscopeMutagen, r.state.activeScopeMutagen].includes("忌")
  ), a = e.filter(
    (r) => !!r.state.brightness || Bi.has(r.name)
  );
  return {
    key: n,
    status: s.length ? "不满足" : a.length === e.length ? "满足" : "资料不足",
    detail: s.length ? `${B(s)}带有落陷或化忌条件，需分别核对制约；其他星曜保留各自状态。` : a.length === e.length ? `${B(e)}；已核对所列亮度及其适用性，当前目标星未列落陷或化忌；辅弼魁钺按本次所列宫位、四化与同宫组合判断。` : `${t}已记录${e.length}项，其中${a.length}项列亮度；未列亮度的星曜按本次安星口径核对适用性，未带四化本身不表示缺失资料。`
  };
}
function Gn(n, e) {
  return n ? { key: "ziwei.origin", status: "满足", detail: "紫微本命十二宫资料已提供。" } : {
    key: "ziwei.origin",
    status: "资料不足",
    detail: `紫微本命十二宫资料${e ? "不完整" : "缺失"}，无法完成双盘核验。`
  };
}
function Wn(n, e, t) {
  var u, h;
  if (!t)
    return {
      key: "timing.period",
      status: "资料不足",
      detail: "紫微本命十二宫资料缺失或不完整，无法将运限与本命目标星曜核对。"
    };
  const i = n.reference, s = i != null && i.layers ? Object.entries(i.layers).filter((f) => !!f[1]) : [];
  if (!i || !s.length)
    return {
      key: "timing.period",
      status: "资料不足",
      detail: "本次资料未列可定位的紫微运限日期，结构线索不能外推终身结论或固定应期。"
    };
  const a = new Set(((h = (u = n.natal) == null ? void 0 : u.palaces) != null ? h : []).map((f) => f.index)), r = i.localDateTime.slice(0, 10), o = s.every(
    ([, f]) => typeof f.index == "number" && a.has(f.index)
  ), c = s.flatMap(([f, p]) => {
    var y, b;
    const l = (y = hn[f]) != null ? y : p.name, d = e.filter(
      (w) => typeof p.index == "number" && a.has(p.index) && w.palaceIndex === p.index
    ), g = ((b = p.mutagenPlacements) != null ? b : []).filter(
      (w) => Number.isInteger(w.targetIndex) && e.some((z) => z.name === w.star && z.palaceIndex === w.targetIndex)
    );
    return [
      ...d.map(
        (w) => `${l}（${r}）定位${w.palaceName}，本命${w.name}同宫`
      ),
      ...g.map(
        (w) => {
          var z;
          return `${l}（${r}）${w.star}化${w.mutagen}入${(z = w.natalPalace) != null ? z : `第${w.targetIndex + 1}宫`}`;
        }
      )
    ];
  });
  return {
    key: "timing.period",
    status: c.length ? "满足" : o ? "不满足" : "资料不足",
    detail: c.length ? `紫微运限定位：${c.join("；")}。${o ? "" : "部分运限落宫未在当前层级展开，已先就定位宫位与四化星曜落点裁定。"}这些是紫微单盘引动事实，双盘同一时间窗口并参八字岁运。` : o ? `已核对${s.map(([f, p]) => {
      var l;
      return `${(l = hn[f]) != null ? l : p.name}（${r}）`;
    }).join("、")}，目标星未命中所列运限宫位或四化。` : "已列紫微运限日期，但部分落宫未定位，无法完整核对本命目标星曜的运限引动。"
  };
}
function Zn(n, e, t, i, s) {
  var d;
  const a = Yi(n, t), r = a !== void 0, o = n.isThreePillars ? "出生时辰待补，八字神煞尚未计算" : "八字神煞资料未提供", c = a != null ? a : [], u = (d = e.natal) == null ? void 0 : d.palaces, h = Ln(e), f = u ? "紫微原盘十二宫资料不完整" : "紫微原盘资料缺失", p = Wi(u, i, s), l = p.map((g) => `${g.name}(${g.palaceName})`);
  return {
    baziShenShaAvailable: r,
    baziShenShaIssue: o,
    baziPositions: c,
    hasBaziHit: c.length > 0,
    hasOriginObject: !!u,
    completeOrigin: h,
    originIssue: f,
    ziweiEvidence: p,
    ziweiStars: l
  };
}
function Ui(n, e) {
  var c;
  const t = Zn(n, e, "羊刃", Ri, Hi), i = ((c = n.strength) == null ? void 0 : c.status) || "未知", s = kn(i), a = t.completeOrigin && t.hasBaziHit && s && t.ziweiEvidence.length > 0, r = [
    {
      key: "bazi.yang-ren-position",
      status: t.baziShenShaAvailable ? t.hasBaziHit ? "满足" : "不满足" : "资料不足",
      detail: t.baziShenShaAvailable ? t.hasBaziHit ? `按当前八字神煞口径，羊刃命中${L(t.baziPositions)}。` : "按当前八字神煞口径，四柱未记录羊刃。" : `${t.baziShenShaIssue}，无法按当前口径核验羊刃。`
    },
    {
      key: "bazi.day-master-strength",
      status: i === "未知" ? "资料不足" : s ? "满足" : "不满足",
      detail: `八字日主强弱状态为${i}；权柄相济线索需要可核验的身强状态。`
    },
    Gn(t.completeOrigin, t.hasOriginObject),
    {
      key: "ziwei.sha-star-position",
      status: t.completeOrigin ? t.ziweiEvidence.length ? "满足" : "不满足" : "资料不足",
      detail: t.completeOrigin ? t.ziweiEvidence.length ? `紫微关键宫记录${B(t.ziweiEvidence)}。` : "紫微关键宫未记录擎羊、陀罗、火星或铃星。" : `${t.originIssue}，无法完整核验关键宫煞曜。`
    },
    Yn("ziwei.sha-star-state", t.ziweiEvidence, "紫微煞曜", t.completeOrigin),
    Wn(e, t.ziweiEvidence, t.completeOrigin)
  ];
  let o;
  return t.baziShenShaAvailable ? t.completeOrigin ? t.hasBaziHit && t.ziweiEvidence.length > 0 ? a ? o = `八字羊刃见于${L(t.baziPositions)}且日主状态为${i}；紫微${B(t.ziweiEvidence)}，权柄相济作为待合参的结构主题。${r.slice(-2).map((u) => u.detail).join("；")}` : o = `八字羊刃见于${L(t.baziPositions)}，紫微${B(t.ziweiEvidence)}；两盘形成煞曜同参线索，但日主状态${i}未满足身强条件，不能直接认定权柄相济` : t.hasBaziHit ? o = `八字羊刃见于${L(t.baziPositions)}；紫微关键宫未记录目标煞曜，仅保留八字位置事实，不据此推定性情或吉凶` : t.ziweiEvidence.length > 0 ? o = `紫微${B(t.ziweiEvidence)}；八字四柱未命中羊刃，仅保留紫微宫位与星曜线索，不据此推定暗劲或事件` : o = "本次资料未命中八字羊刃或紫微关键宫煞曜；未命中只表示当前资料没有该项线索，不用于推出性情或吉凶" : o = t.hasBaziHit ? `${t.originIssue}，煞曜同参未核验；八字羊刃命中${L(t.baziPositions)}，仅保留单盘位置事实` : `${t.originIssue}，煞曜同参未核验；八字四柱也未命中羊刃位置` : o = t.completeOrigin ? t.ziweiEvidence.length > 0 ? `紫微${B(t.ziweiEvidence)}；${t.baziShenShaIssue}，无法核验羊刃位置，仅保留紫微宫位与星曜线索` : `${t.baziShenShaIssue}，无法核验羊刃位置；紫微关键宫也未记录目标煞曜` : `${t.originIssue}，煞曜同参未核验；${t.baziShenShaIssue}，无法核验羊刃位置`, {
    hasBaziYangRen: t.hasBaziHit,
    baziDayMasterStrength: i,
    ziweiShaStars: t.ziweiStars,
    baziYangRenPositions: t.baziPositions,
    ziweiShaEvidence: t.ziweiEvidence,
    effectConditions: r,
    isHarmonized: a,
    judgment: o,
    ziweiCheckStatus: t.completeOrigin ? "checked" : "origin-missing"
  };
}
function Ki(n, e) {
  const t = Zn(n, e, "天乙贵人", Oi, ki), i = t.completeOrigin && t.hasBaziHit && t.ziweiEvidence.length > 0, s = [
    {
      key: "bazi.tianyi-position",
      status: t.baziShenShaAvailable ? t.hasBaziHit ? "满足" : "不满足" : "资料不足",
      detail: t.baziShenShaAvailable ? t.hasBaziHit ? `按当前八字神煞口径，天乙贵人命中${L(t.baziPositions)}。` : "按当前八字神煞口径，四柱未记录天乙贵人。" : `${t.baziShenShaIssue}，无法按当前口径核验天乙贵人。`
    },
    Gn(t.completeOrigin, t.hasOriginObject),
    {
      key: "ziwei.gui-star-position",
      status: t.completeOrigin ? t.ziweiEvidence.length ? "满足" : "不满足" : "资料不足",
      detail: t.completeOrigin ? t.ziweiEvidence.length ? `紫微关键宫记录${B(t.ziweiEvidence)}。` : "紫微关键宫未记录左辅、右弼、天魁或天钺。" : `${t.originIssue}，无法完整核验关键宫贵人星。`
    },
    Yn("ziwei.gui-star-state", t.ziweiEvidence, "紫微贵人星", t.completeOrigin),
    Wn(e, t.ziweiEvidence, t.completeOrigin)
  ];
  let a;
  return t.baziShenShaAvailable ? t.completeOrigin ? i ? a = `八字天乙位于${L(t.baziPositions)}；紫微${B(t.ziweiEvidence)}，形成双盘贵人结构线索。${s.slice(-2).map((r) => r.detail).join("；")}` : t.hasBaziHit ? a = `八字天乙位于${L(t.baziPositions)}；紫微关键宫未记录目标贵人星，仅保留八字单盘位置线索，作用范围与应期未定` : t.ziweiEvidence.length > 0 ? a = `紫微${B(t.ziweiEvidence)}；八字四柱未记录天乙，仅保留紫微宫位与星曜线索，作用范围与应期未定` : a = "本次资料未命中八字天乙或紫微关键宫贵人星；未命中只表示当前资料没有该项线索，不用于推出自力或吉凶" : a = t.hasBaziHit ? `${t.originIssue}，贵人吉曜同参未核验；八字天乙位于${L(t.baziPositions)}，仅保留单盘位置线索` : `${t.originIssue}，贵人吉曜同参未核验；八字四柱也未记录天乙位置` : a = t.completeOrigin ? t.ziweiEvidence.length > 0 ? `紫微${B(t.ziweiEvidence)}；${t.baziShenShaIssue}，无法核验天乙位置，仅保留紫微宫位与星曜线索` : `${t.baziShenShaIssue}，无法核验天乙位置；紫微关键宫也未记录目标贵人星` : `${t.originIssue}，贵人吉曜同参未核验；${t.baziShenShaIssue}，无法核验天乙位置`, {
    hasBaziTianYi: t.hasBaziHit,
    ziweiGuiStars: t.ziweiStars,
    baziTianYiPositions: t.baziPositions,
    ziweiGuiEvidence: t.ziweiEvidence,
    effectConditions: s,
    isDoubleBlessed: i,
    judgment: a,
    ziweiCheckStatus: t.completeOrigin ? "checked" : "origin-missing"
  };
}
const Qi = /* @__PURE__ */ new Set(["命", "夫妻", "财帛", "官禄", "福德"]);
function Vi(n) {
  var e, t;
  return !!(n.patternOverview && n.ordinaryPattern && n.usefulGod && ((e = n.strength) != null && e.status) && ((t = n.strength) != null && t.tendencies) && Hn.every(
    (i) => {
      var s, a, r;
      return typeof ((s = n.pillars[i]) == null ? void 0 : s.gan) == "string" && typeof ((a = n.pillars[i]) == null ? void 0 : a.tenGod) == "string" && Array.isArray((r = n.pillars[i]) == null ? void 0 : r.hiddenStems);
    }
  ));
}
function Xi(n) {
  var e, t, i;
  return !!(Ln(n) && Array.isArray((e = n.natal) == null ? void 0 : e.patterns) && ((i = (t = n.natal) == null ? void 0 : t.palaces) != null && i.every((s) => typeof s.earthlyBranch == "string" && s.earthlyBranch.length > 0)));
}
function Ji(n, e, t, i) {
  const s = [], a = [], r = Vi(n), o = Xi(e);
  if (r && o) {
    const c = Vn({
      pillars: n.pillars,
      strength: n.strength,
      patternOverview: n.patternOverview,
      ordinaryPattern: n.ordinaryPattern,
      usefulGod: n.usefulGod
    }), u = Xn(e.natal.palaces, e.natal.patterns), h = e.natal.patterns.filter((m) => m.kind === "auspicious"), f = e.natal.patterns.filter((m) => m.kind === "inauspicious"), p = c.conflictChains.filter((m) => m.rescueStatus !== "原局明透已救"), l = c.synergies.length > 0, d = p.length === 0, g = u.synergies.length > 0 || h.length > 0 && u.damagedAuspicious.length === 0, y = u.inauspiciousRescues.filter((m) => m.status === "原局无明救"), b = u.damagedAuspicious.length > 0 || y.length > 0;
    (l || d) && g && !b ? s.push({
      topic: "格局清纯与协同增力",
      baziSignal: l ? `${c.primaryPattern}兼见${c.synergies.slice(0, 2).map((m) => m.name).join("、")}` : `${c.primaryPattern}清纯无破格病灶`,
      ziweiSignal: u.synergies.length ? u.synergies[0] : `命中吉格${h.slice(0, 2).map((m) => m.name).join("、")}且未见煞忌破格`,
      condition: "双盘格局均具正向结构基础，行运/大限不犯忌神或煞忌冲破时易形成同向助力"
    }) : p.length > 0 && b ? s.push({
      topic: "破格风险与承压同向共振",
      baziSignal: p.slice(0, 2).map((m) => `${m.conflict}（${m.rescueStatus}）`).join("；"),
      ziweiSignal: [
        ...u.damagedAuspicious.slice(0, 1).map((m) => `${m.patternName}成中有破（${m.breakers.slice(0, 2).join("、")}）`),
        ...y.slice(0, 1).map((m) => `${m.targetName}原局无明救`)
      ].join("；"),
      condition: `双盘均显原局结构阻力：八字须待岁运补「${p[0].remedyNeeded}」，紫微须待大限流年逢禄权科或辅弼救应`
    }) : (l || d) && b ? a.push({
      topic: "格局成败张力（八字清纯 vs 紫微受破）",
      baziSignal: l ? `${c.primaryPattern}兼${c.synergies[0].name}` : `${c.primaryPattern}未见明显破格病灶`,
      ziweiSignal: [
        ...u.damagedAuspicious.slice(0, 1).map((m) => `${m.patternName}受破（${m.breakers.slice(0, 2).join("、")}）`),
        ...y.slice(0, 1).map((m) => `${m.targetName}无明救`)
      ].join("；"),
      condition: "八字顺行喜用岁运时可发挥格局框架，但紫微受破宫位对应的领域须防煞忌叠冲引动波动"
    }) : p.length > 0 && g && !b && a.push({
      topic: "格局成败张力（八字带病 vs 紫微成格）",
      baziSignal: p.slice(0, 2).map((m) => `${m.conflict}（${m.rescueStatus}）`).join("；"),
      ziweiSignal: u.synergies.length ? u.synergies[0] : `吉格${h.slice(0, 2).map((m) => m.name).join("、")}未受破`,
      condition: `紫微星曜架构具备成格条件，但八字原局病灶须待行运见「${p[0].remedyNeeded}」方能与紫微吉格同频落地`
    });
    const w = [], z = [];
    for (const m of e.natal.palaces) {
      const G = He(m.name);
      if (!(!Qi.has(G) && !m.isBodyPalace))
        for (const N of [...m.majorStars, ...m.minorStars])
          N.mutagen === "禄" && w.push(`${m.name}${m.isBodyPalace ? "(身)" : ""}${N.name}化禄`), N.mutagen === "忌" && z.push(`${m.name}${m.isBodyPalace ? "(身)" : ""}${N.name}化忌`);
    }
    z.length > 0 && p.length > 0 && !s.some((m) => m.topic === "破格风险与承压同向共振") ? s.push({
      topic: "关键宫位化忌与八字病灶同向提示",
      baziSignal: p.slice(0, 2).map((m) => `${m.conflict}（${m.rescueStatus}）`).join("；"),
      ziweiSignal: `关键宫生年化忌：${z.join("、")}`,
      condition: "双盘均指向关键环节存在消耗或卡点，八字以制病补药为先，紫微以化忌宫位避忌守成为宜"
    }) : z.length > 0 && d && n.usefulGod.incrementStatus !== "部分判定" ? a.push({
      topic: "八字喜用清纯与紫微关键宫化忌张力",
      baziSignal: `用神裁定主用${n.usefulGod.useful}（喜${n.usefulGod.favorableWuxing.join("、") || "中和"}），原局无未救破格`,
      ziweiSignal: `关键宫见生年化忌：${z.join("、")}`,
      condition: "八字整体骨架平稳，但紫微生年化忌所落宫位仍为主观执念或局部损耗点，行运叠忌时触发"
    }) : w.length > 0 && p.length > 0 && a.push({
      topic: "紫微关键宫化禄与八字病灶制衡",
      baziSignal: p.slice(0, 1).map((m) => `${m.conflict}（${m.rescueStatus}）`).join(""),
      ziweiSignal: `关键宫见生年化禄：${w.join("、")}`,
      condition: "紫微化禄宫位提供资源/人缘缓冲，但放大成效仍以八字岁运解病补药为前提"
    });
    const T = e.natal.palaces.find((m) => He(m.name) === "命"), C = !!(T && T.majorStars.length === 0), A = !!(T != null && T.majorStars.some((m) => m.brightness === "陷")), I = u.synergies.some((m) => m.includes("杀破狼")) || f.some((m) => m.name.includes("杀破狼")), P = kn(n.strength.status), R = n.strength.status === "身弱" || n.strength.status === "偏弱" || n.strength.status === "极弱";
    P && (C || A) ? a.push({
      topic: "强弱动静张力（八字身强 vs 紫微命宫空/陷）",
      baziSignal: `日主${n.strength.status}，具备主动承压与向外发力条件`,
      ziweiSignal: C ? "命宫无主星（须借对宫迁移主星发挥）" : "命宫主星见落陷",
      condition: "八字底气足而紫微命宫须借外势或大限扶助，宜借外部平台/迁移机遇落力"
    }) : R && I && a.push({
      topic: "强弱动静张力（八字身弱 vs 紫微杀破狼动局）",
      baziSignal: `日主${n.strength.status}，原局承压带宽有限`,
      ziweiSignal: "命宫三方成杀破狼变动架构",
      condition: "紫微变动冲劲强而八字喜印比生扶，推进变革须以八字印比岁运或稳健资源兜底为前提"
    });
  }
  return t.isHarmonized ? s.push({
    topic: "煞曜权柄同向共振",
    baziSignal: `身强（${t.baziDayMasterStrength}）兼羊刃（${L(t.baziYangRenPositions)}）`,
    ziweiSignal: B(t.ziweiShaEvidence),
    condition: "须满足煞曜不落陷、不化忌且得运限引动，方作刚健决断之用"
  }) : t.hasBaziYangRen && t.ziweiShaEvidence.length > 0 && !t.isHarmonized && a.push({
    topic: "煞曜同见但承压条件不足",
    baziSignal: `羊刃（${L(t.baziYangRenPositions)}）而日主状态为${t.baziDayMasterStrength}`,
    ziweiSignal: B(t.ziweiShaEvidence),
    condition: "日主未达身强，双盘刚烈信号易转为内耗或冲动阻力，须见印比护身或吉化制煞"
  }), i.isDoubleBlessed && s.push({
    topic: "贵人助力同向共振",
    baziSignal: `天乙贵人（${L(i.baziTianYiPositions)}）`,
    ziweiSignal: B(i.ziweiGuiEvidence),
    condition: "双盘贵人星均在位，遇运限宫位或四化引动时易显外部协作与助力"
  }), {
    dataStatus: r && o ? "双盘格局资料完整" : "部分格局资料缺项",
    resonances: s,
    tensions: a
  };
}
function Es(n, e) {
  const t = Ui(n, e), i = Ki(n, e), s = Ji(n, e, t, i);
  return {
    shaYao: t,
    guiRen: i,
    crossSystemBalance: s,
    corroborationPoints: [t.judgment, i.judgment],
    summary: `八字紫微互证：${t.judgment}；${i.judgment}`
  };
}
function qs(n) {
  return [
    `煞曜同参（羊刃/擎羊陀罗火铃）：${n.shaYao.judgment}`,
    `贵人同参（天乙贵人/辅弼魁钺）：${n.guiRen.judgment}`
  ].join(`
`);
}
function Is(n) {
  const e = n.crossSystemBalance, t = e.resonances.length ? e.resonances.map(
    (s) => `- ［同向共振·${s.topic}］八字：${s.baziSignal}｜紫微：${s.ziweiSignal}｜成立条件：${s.condition}。`
  ) : ["- ［同向共振］两盘未检出显著同向叠加信号，以各自单盘主线独立参看。"], i = e.tensions.length ? e.tensions.map(
    (s) => `- ［分歧制衡·${s.topic}］八字：${s.baziSignal}｜紫微：${s.ziweiSignal}｜制衡条件：${s.condition}。`
  ) : ["- ［分歧制衡］两盘格局与强弱未检出显著结构张力。"];
  return [`资料状态：${e.dataStatus}`, ...t, ...i].join(`
`);
}
const es = /* @__PURE__ */ new Set(["七杀", "破军", "贪狼", "太阳", "武曲", "廉贞", "紫微"]), ns = /* @__PURE__ */ new Set(["天同", "天梁", "太阴", "天府", "天相", "天机"]), ts = /* @__PURE__ */ new Set(["白羊", "狮子", "射手", "双子", "天秤", "水瓶"]), is = /* @__PURE__ */ new Set(["金牛", "处女", "摩羯", "巨蟹", "天蝎", "双鱼"]);
function _s(n) {
  var h, f, p, l, d, g, y, b, w, z, T, C;
  const e = [], t = [], i = (h = n.bazi) == null ? void 0 : h.chart;
  if (i) {
    const A = String((p = (f = i.strength) == null ? void 0 : f.status) != null ? p : ""), I = String((d = (l = i.patternOverview) == null ? void 0 : l.pattern) != null ? d : ""), P = /七杀|伤官|阳刃|羊刃|劫财|偏财|从/.test(I) || /偏强|身强|极强/.test(A), R = /正印|正官|食神|正财/.test(I) && !/七杀|伤官/.test(I);
    P ? e.push({ system: "八字", polarity: "active", evidence: `旺衰${A || "偏旺"}/格局${I || "偏动"}` }) : R && e.push({ system: "八字", polarity: "steady", evidence: `格局${I}（偏稳健蓄势）` });
    const m = i.usefulGod;
    m != null && m.useful && t.push({
      system: "八字",
      polarity: /财|官|杀|食伤|比劫/.test(m.useful) ? "active" : "steady",
      evidence: `主用${m.useful}（喜${((g = m.favorableWuxing) != null ? g : []).join("、") || "平衡"}）`
    });
  }
  const s = (y = n.ziwei) == null ? void 0 : y.natal;
  if (s != null && s.palaces) {
    const A = s.palaces.find((m) => m.name === "命宫"), I = s.palaces.find((m) => m.name === "财帛"), P = ((b = A == null ? void 0 : A.majorStars) != null ? b : []).map((m) => m.name);
    P.some((m) => es.has(m)) ? e.push({ system: "紫微", polarity: "active", evidence: `命宫主星见${P.join("、")}（偏开拓主导）` }) : P.some((m) => ns.has(m)) && e.push({ system: "紫微", polarity: "steady", evidence: `命宫主星见${P.join("、")}（偏温和谋定）` });
    const R = (w = I == null ? void 0 : I.majorStars) != null ? w : [];
    R.some((m) => m.mutagen === "忌") ? t.push({ system: "紫微", polarity: "tension", evidence: "财帛宫见生年化忌（重风险管控与防耗）" }) : R.some((m) => m.mutagen === "禄" || m.mutagen === "权") && t.push({ system: "紫微", polarity: "active", evidence: "财帛宫得生年禄/权引动" });
  }
  const a = n.astrolabe;
  if (a != null && a.points) {
    const A = a.points.find((m) => m.id === "sun" || m.name === "太阳"), I = (z = a.angles) == null ? void 0 : z.find((m) => m.id === "asc" || m.name === "上升"), P = ((C = (T = A == null ? void 0 : A.sign) != null ? T : I == null ? void 0 : I.sign) != null ? C : "").replace(/座$/, "");
    P && (ts.has(P) ? e.push({ system: "西洋星盘", polarity: "active", evidence: `太阳/上升落${P}座（火风外拓倾向）` }) : is.has(P) && e.push({ system: "西洋星盘", polarity: "steady", evidence: `太阳/上升落${P}座（土水沉稳内聚）` }));
    const R = a.points.filter((m) => m.house === 10 || m.house === 2);
    R.length >= 2 && t.push({
      system: "西洋星盘",
      polarity: "active",
      evidence: `第2/10宫聚星（${R.map((m) => m.name).join("、")}）`
    });
  }
  const r = [], o = [], c = (A, I) => {
    var G;
    if (I.length < 2) return;
    const P = I.filter((N) => N.polarity === "active"), R = I.filter((N) => N.polarity === "steady"), m = I.filter((N) => N.polarity === "tension");
    if (P.length >= 2 ? r.push(
      `【${A} · 强共振（主动外拓）】${P.map((N) => `${N.system}（${N.evidence}）`).join(" ＋ ")}，多体系一致指向主动作为与扩张驱动。`
    ) : R.length >= 2 && r.push(
      `【${A} · 强共振（稳健蓄势）】${R.map((N) => `${N.system}（${N.evidence}）`).join(" ＋ ")}，多体系一致指向长线深耕与稳扎稳打。`
    ), P.length >= 1 && R.length >= 1 || P.length >= 1 && m.length >= 1) {
      const N = P[0], J = (G = m[0]) != null ? G : R[0], te = A === "行事动能与格局底色" ? "，提示现实中兼具“外拓与内敛”双面特质，若生时临交界亦可复核出生时辰精度" : "，提示现实中宜先稳底盘与风控边界，再借势发力";
      o.push(
        `【${A} · 跨盘张力/核验点】${N.system}（${N.evidence}）与${J.system}（${J.evidence}）存在攻守并存的张力${te}。`
      );
    }
  };
  c("行事动能与格局底色", e), c("财官发力与风控结构", t);
  const u = [];
  if (r.length || o.length) {
    u.push("【跨体系自动共振与分歧核验】");
    for (const A of r) u.push(`- ${A}`);
    for (const A of o) u.push(`- ${A}`);
  }
  return {
    resonances: r,
    divergences: o,
    formattedText: u.join(`
`)
  };
}
const ss = "1626bd21dc4a2b1915445229bfc31d18c6347eabe3150da54a8b37a32f861064", as = {
  version: ss
}, rs = "165b3939b900ca854a9207783f2cf65a6a48a5addfa937eee08ea016dca68cfa", os = {
  version: rs
}, As = as.version, Ms = os.version;
export {
  vs as $,
  Ms as A,
  Mi as B,
  ii as C,
  Ie as D,
  En as E,
  ai as F,
  _n as G,
  _t as H,
  Gt as I,
  kt as J,
  qn as K,
  bs as L,
  ti as M,
  $s as N,
  ie as O,
  Rn as P,
  ri as Q,
  Ss as R,
  ys as S,
  ji as T,
  gs as U,
  xi as V,
  si as W,
  Be as X,
  ms as Y,
  zs as Z,
  In as _,
  Ci as a,
  Bt as a0,
  fs as a1,
  ce as b,
  Is as c,
  _s as d,
  Es as e,
  qs as f,
  mi as g,
  di as h,
  Fn as i,
  pi as j,
  Nn as k,
  oi as l,
  Ts as m,
  X as n,
  gi as o,
  $i as p,
  Cn as q,
  xn as r,
  vi as s,
  Pi as t,
  Dn as u,
  ni as v,
  zi as w,
  As as x,
  bi as y,
  ws as z
};
