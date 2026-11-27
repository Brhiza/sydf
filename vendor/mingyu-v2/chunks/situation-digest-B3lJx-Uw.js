import { z as pi, T as gi, K as fi, A as $i, r as Ne, s as Se, q as bi, p as yi, t as vi, m as Si, d as ji, w as Pi, H as Gs, E as xs } from "./calendar-B2sdi6Qs.js";
const Ai = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "hourly", "daily", "monthly", "yearly", "custom"], defaultScope: "event", schools: { huozhulin: { label: "火珠林法", category: "断法" }, bushizhengzong: { label: "《卜筮正宗》法", category: "断法" }, zengshanbuyi: { label: "《增删卜易》法", category: "断法" } } }, ki = { topicIds: ["general", "relationship", "career", "wealth", "health", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], health: [{ id: "body", label: "身体状态" }, { id: "emotion", label: "情绪与压力" }, { id: "routine", label: "作息调护" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "custom"], defaultScope: "event", schools: { rws: { label: "RWS 图像法", category: "流派" }, yuansu: { label: "元素与数序法", category: "断法" }, narrative: { label: "牌阵叙事法", category: "断法" }, marseille: { label: "马赛传统", category: "流派" } } }, Ei = { topicIds: ["general", "relationship", "career", "wealth", "health", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], health: [{ id: "body", label: "身体状态" }, { id: "emotion", label: "情绪与压力" }, { id: "routine", label: "作息调护" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "custom"], defaultScope: "event", schools: { combination: { label: "邻牌组合法", category: "断法" }, eventline: { label: "事件线法", category: "断法" }, significator: { label: "主题牌法", category: "断法" } } }, wi = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "hourly", "daily", "monthly", "yearly", "custom"], defaultScope: "event", schools: { shunshu: { label: "六宫顺数法", category: "断法" }, gongjue: { label: "六宫歌诀法", category: "断法" }, daoliu: { label: "道家小六壬", category: "流派" } } }, Ni = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "hourly", "daily", "monthly", "yearly", "custom"], defaultScope: "hourly", schools: { gongwei: { label: "宫位用神法", category: "断法" }, geju: { label: "格局取象法", category: "断法" }, zhuke: { label: "主客方略法", category: "断法" } } }, Mi = { topicIds: ["general", "relationship", "career", "wealth", "health", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], health: [{ id: "body", label: "身体状态" }, { id: "emotion", label: "情绪与压力" }, { id: "routine", label: "作息调护" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "custom"], defaultScope: "event", schools: [] }, Ii = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "hourly", "daily", "monthly", "yearly", "custom"], defaultScope: "event", schools: { tiyong: { label: "体用生克法", category: "断法" }, xiangshu: { label: "象数取象法", category: "断法" }, yaoci: { label: "卦爻辞参断法", category: "断法" } } }, Ri = { topicIds: ["general", "relationship", "career", "wealth", "health", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], health: [{ id: "body", label: "身体状态" }, { id: "emotion", label: "情绪与压力" }, { id: "routine", label: "作息调护" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "custom"], defaultScope: "event" }, Bi = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "hourly", "daily", "monthly", "yearly", "custom"], defaultScope: "event", schools: { keti: { label: "课体法", category: "断法" }, bifafu: { label: "《毕法赋》法", category: "断法" }, leishen: { label: "类神神将法", category: "断法" } } }, Ti = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["event", "hourly", "daily", "monthly", "yearly", "custom"], defaultScope: "event", schools: { siwei: { label: "四位生克法", category: "断法" }, fayong: { label: "阴阳发用法", category: "断法" }, wudong: { label: "五动三动法", category: "断法" } } }, Oi = { topicIds: ["general", "relationship", "career", "wealth", "family", "academic", "timing"], subtopics: { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["yearly", "monthly", "daily", "hourly"], defaultScope: "yearly", schools: { zhuke: { label: "主客定算法", category: "断法" }, gongwei: { label: "宫位神将法", category: "断法" }, jisuan: { label: "积算十六神", category: "断法" } } }, Yo = {
  liuyao: Ai,
  tarot: ki,
  lenormand: Ei,
  xiaoliuren: wi,
  qimen: Ni,
  ssgw: Mi,
  meihua: Ii,
  zhuge: Ri,
  liuren: Bi,
  jinkoujue: Ti,
  taiyi: Oi,
  "wuyun-liuqi": { topicIds: ["general", "health", "timing"], subtopics: { health: [{ id: "body", label: "身体状态" }, { id: "emotion", label: "情绪与压力" }, { id: "routine", label: "作息调护" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["yearly"], defaultScope: "yearly", schools: { yunqi: { label: "五运六气法", category: "断法" }, sitian: { label: "司天在泉法", category: "断法" }, kezhu: { label: "客主加临法", category: "断法" } } },
  "huangji-jingshi": { topicIds: ["general", "timing"], subtopics: { timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, scopeIds: ["cycle"], defaultScope: "cycle", schools: { yuanhui: { label: "元会运世法", category: "断法" }, guaqi: { label: "值年卦气法", category: "断法" } } }
}, Je = [
  {
    value: "marriage",
    label: "恋爱合婚",
    tagLabel: "恋爱合婚·夫妻伴侣",
    stageOptions: [
      { value: "", label: "不限" },
      { value: "热恋交往中", label: "热恋交往中" },
      { value: "谈婚论嫁/筹备合婚", label: "谈婚论嫁" },
      { value: "已婚夫妻磨合", label: "已婚磨合" },
      { value: "异地/冷战中", label: "异地/冷战" },
      { value: "分手考虑复合", label: "考虑复合" }
    ]
  },
  {
    value: "career",
    label: "事业合伙",
    tagLabel: "事业合伙·职场共事",
    stageOptions: [
      { value: "", label: "不限" },
      { value: "筹备合伙创业", label: "筹备合伙" },
      { value: "合作分工磨合", label: "分工磨合" },
      { value: "权责与利益谈判", label: "权责利益" },
      { value: "上下级/同事协作", label: "上下级共事" },
      { value: "遇瓶颈考虑拆伙", label: "遇瓶颈调整" }
    ]
  },
  {
    value: "friendship",
    label: "友人搭档",
    tagLabel: "友人搭档·社交相处",
    stageOptions: [
      { value: "", label: "不限" },
      { value: "初识加深了解", label: "初识了解" },
      { value: "挚友长期相处", label: "挚友深交" },
      { value: "产生误会分歧", label: "产生分歧" },
      { value: "共同共事/合住", label: "合住共事" }
    ]
  },
  {
    value: "children",
    label: "亲子育儿",
    tagLabel: "亲子育儿·子女教养",
    stageOptions: [
      { value: "", label: "不限" },
      { value: "幼童习惯培养", label: "幼童习惯" },
      { value: "升学与兴趣引导", label: "升学引导" },
      { value: "青春期沟通冲突", label: "青春期磨合" },
      { value: "成年子女相处", label: "成年相处" }
    ]
  },
  {
    value: "parents",
    label: "父母长辈",
    tagLabel: "父母长辈·孝养沟通",
    stageOptions: [
      { value: "", label: "不限" },
      { value: "同住照护沟通", label: "同住照护" },
      { value: "重大决定观念分歧", label: "观念分歧" },
      { value: "远距互动联系", label: "远距关怀" }
    ]
  },
  {
    value: "siblings",
    label: "同胞手足",
    tagLabel: "同胞手足·家事分工",
    stageOptions: [
      { value: "", label: "不限" },
      { value: "日常家事与孝养分工", label: "家事分工" },
      { value: "财产或决策协商", label: "决策协商" },
      { value: "共同创业/互助", label: "共同互助" }
    ]
  }
];
function Qo(e) {
  return Je.some((n) => n.value === e);
}
function Ye(e) {
  var n;
  return (n = Je.find((t) => t.value === e)) != null ? n : Je[0];
}
const qi = [
  {
    label: "合婚配对",
    relationship: "marriage",
    prompt: "请按传统合婚思路，重点分析双方命盘的先天契合度、婚姻宫位互动与长久相处底色。"
  },
  {
    label: "相处与磨合",
    relationship: "marriage",
    prompt: "请分析双方性格脾气差异、日常沟通雷区、彼此最容易卡住的摩擦点与化解建议。"
  },
  {
    label: "前任复合",
    relationship: "marriage",
    prompt: "目前双方存在隔阂或分开，请重点研判彼此余情羁绊、未来半年复合契机与关键卡点。"
  },
  {
    label: "合伙创业",
    relationship: "career",
    prompt: "我们计划合伙共事或共同投资，请重点评估能力互补性、角色分工、利益边界与合作隐忧。"
  },
  {
    label: "职场协作",
    relationship: "career",
    prompt: "作为上下级或同事搭档，请分析彼此工作节奏、信任建立与最省力的协作方式。"
  },
  {
    label: "亲子家庭",
    relationship: "children",
    prompt: "请分析两代人或家人之间的性格互动模式、沟通卡点以及日常陪伴支持建议。"
  }
], _i = [
  {
    label: "综合详批",
    prompt: "请综合分析此盘的核心格局、优势短板、关键用忌方向与阶段运势重点。"
  },
  {
    label: "事业升迁",
    prompt: "请重点分析此盘适合的行业定位、岗位晋升节奏、贵人助力与职场潜在阻力。"
  },
  {
    label: "正偏财库",
    prompt: "请重点研判正财与偏财结构、守财破财节点、投资风控与求财时机把握。"
  },
  {
    label: "婚恋正缘",
    prompt: "请重点分析命主的感情观、配偶特征与宫位引动，研判正缘契机与婚姻稳定性。"
  },
  {
    label: "近期流年",
    prompt: "请结合当前与未来一年流年岁运变化，提示事业、财务与人际感情的进退节奏。"
  },
  {
    label: "调候开运",
    prompt: "请从寒暖燥湿调候与核心用神出发，给出接地气的工作生活环境与行为调理建议。"
  }
], Ci = [
  {
    label: "综合详批",
    prompt: "请综合分析本命盘的核心行星格局、上升与太阳月亮配置及整体生命课题。"
  },
  {
    label: "事业财务",
    prompt: "请重点解读中天与十宫、二宫、八宫及相关行星相位，分析事业方向与财富潜力。"
  },
  {
    label: "感情关系",
    prompt: "请重点解读金星、火星、月亮与七宫五宫互动，分析亲密关系偏好与磨合重点。"
  },
  {
    label: "近期行运",
    prompt: "请结合当前行运与推进相位对本命盘的触发，提示近半年的关键变化窗口。"
  },
  {
    label: "情绪成长",
    prompt: "请分析月亮、土星与内行星挑战相位，给出心理疏导、减压与习惯改善建议。"
  }
], zi = [
  {
    label: "综合断事",
    prompt: "请结合主客用神旺衰、生克制化与动静走势，全面判断这件事目前的利弊与结果趋势。"
  },
  {
    label: "求职创业",
    prompt: "这件事关乎换工作、求职或事业创业，请研判当下机会成色、阻力所在与应对之策。"
  },
  {
    label: "求财合作",
    prompt: "这件事涉及求财、投资或商业合作，请重点分析资金流向、合作方诚意与风险卡点。"
  },
  {
    label: "感情复合",
    prompt: "我想了解这段感情目前的状态、对方真实态度与心态变化，以及后续推进或复合机会。"
  },
  {
    label: "居家出行",
    prompt: "这件事涉及家宅居住、搬迁出行或身体平安，请重点查看相关征兆、避忌与妥善安排。"
  },
  {
    label: "应期与行动",
    prompt: "请重点推演这件事关键节点可能出现的时间窗口，并给出眼下最稳妥的行动次序。"
  }
], Gi = [
  {
    label: "整体启示",
    prompt: "请结合当前抽出的牌面或签文意象，点明这件事最核心的现状启示与关键提醒。"
  },
  {
    label: "对方心意",
    prompt: "请重点解读对方当前真实想法、内在顾虑、以及短期内对这段关系可能的行动倾向。"
  },
  {
    label: "选择与转机",
    prompt: "我现在面临抉择或卡顿，请分析不同选择的后续走向，以及破局转机在哪里。"
  },
  {
    label: "工作财运",
    prompt: "请聚焦工作进展、合作机会与财务收益，提醒需要把握或谨慎留心的细节。"
  },
  {
    label: "近期建议",
    prompt: "请给出未来 1–3 个月内最实用、可直接落地的心态调整与行动建议。"
  }
], xi = [
  {
    label: "每日宜忌",
    prompt: "请结合本日干支、值日神煞与宜忌事项，整理日常办事顺遂点与需要注意的冲煞避忌。"
  },
  {
    label: "嫁娶合婚",
    prompt: "请评估所选日期是否适宜订婚、领证、嫁娶纳采，并对照参与人生肖提示合日注意事项。"
  },
  {
    label: "开业签约",
    prompt: "请重点分析这段时间开市营业、合同签署或新项目启动的吉日筛选与避开破日建议。"
  },
  {
    label: "搬家入宅",
    prompt: "请评估搬家入宅、安床修造与远行起程的日期宜忌及避煞方位。"
  }
], Fi = [
  {
    label: "纳气总评",
    prompt: "请结合坐向宅卦与星盘飞布，先总结这套住宅整体纳气特点与吉凶分区。"
  },
  {
    label: "财位与办公",
    prompt: "请重点定位适合书房、工位或居家招财纳气的吉方，以及应当避开压制的方位。"
  },
  {
    label: "卧房与感情",
    prompt: "请重点评估主卧、次卧安床方位的吉凶气息，以及对睡眠健康、家人情绪与感情和谐的影响。"
  },
  {
    label: "搬迁修造",
    prompt: "如计划装修动土或近期入住，请指出今年各流年方位禁忌与稳妥稳气调整方案。"
  }
], Vi = [
  {
    label: "整体气质",
    prompt: "请从音形义、数理配置与核心能量结构，全面分析展现出的性格底色与外在气场。"
  },
  {
    label: "事业财运",
    prompt: "请重点分析这套组合在职场发展、人脉拓展与财务稳健度上的助力与短板。"
  },
  {
    label: "人际感情",
    prompt: "请重点研判其对沟通风格、合作信赖与感情互动氛围的潜在影响及平衡建议。"
  }
], Di = /* @__PURE__ */ new Set([
  "tarot",
  "lenormand",
  "ssgw",
  "zhuge",
  "random-divination"
]), Li = /* @__PURE__ */ new Set(["astrolabe", "qizheng", "astrolabe-range", "qizheng-range"]), Wi = /* @__PURE__ */ new Set(["bazhai", "xuankong", "residential"]), Hi = /* @__PURE__ */ new Set(["chinese-name", "chinese-naming", "number-energy"]);
function Uo(e, n) {
  return e === "compatibility" || n === "bazi-synastry" || n === "ziwei-synastry" || n === "astrolabe-synastry" ? qi : n === "almanac" ? xi : Wi.has(n) ? Fi : Hi.has(n) ? Vi : Di.has(n) ? Gi : Li.has(n) ? Ci : e === "divination" ? zi : _i;
}
const Yi = {
  寅: "孟春寒木尚余",
  卯: "仲春木气渐盛",
  辰: "季春阳气渐温",
  巳: "孟夏火气方炽",
  午: "仲夏炎燥至极",
  未: "季夏燥土乘旺",
  申: "孟秋肃杀金旺",
  酉: "仲秋金气专旺",
  戌: "季秋燥土埋金",
  亥: "孟冬水寒气冽",
  子: "仲冬严寒冻极",
  丑: "季冬寒湿交加"
}, Qi = {
  甲: {
    寅: ["丙癸", "初春余寒犹存，借丙火解冻、癸水润根，忌水泛无土或无火之阴寒。", "优先观丙火透干解寒，兼看癸水与戊土制衡，木旺方能向荣。"],
    卯: ["庚丙丁癸", "仲春甲木极旺，宜庚金修剪、丁火泄秀或戊土制水，不可再助木泛滥。", "春木过旺宜以金克或火泄为贵，无庚则用丙丁配戊土。"],
    辰: ["庚丁壬", "季春木渐老而辰中蓄水，先看庚金辟木、丁火铸庚，若土燥则配壬水。", "木盛需庚金引丁火，兼看辰土湿润调剂。"],
    巳: ["癸庚丁", "夏初木气泄于火，首重癸水润木生机，次看丁火伤官配庚金或印星救济。", "先用癸水急济其枯，有庚丁并见可作木火通明或制克平衡。"],
    午: ["癸丁庚", "仲夏烈日耗木，非癸水滋阴不可；若成木火伤官，亦需见水制燥。", "滴水如金，原局及岁运最重癸壬润泽；无水则防火旺焚木。"],
    未: ["癸庚丁", "季夏燥土藏火，上半月急需癸水救木，下半月进退秋金兼看庚丁。", "调候不离壬癸水，兼查未中乙木根气与财星承载。"],
    申: ["庚丁壬", "孟秋庚金司令伐木，急用丁火制庚护甲、壬水泄金养木。", "金旺需丁火煅炼方成器，配壬水通关尤佳。"],
    酉: ["庚丁丙", "仲秋木凋而官旺，重在丁火制煞护木，无丁则丙火亦可，再看水土辅佐。", "官杀强旺须看丁火食伤能否制克与壬癸印化路线。"],
    戌: ["庚甲丁壬", "季秋戌土火库偏燥，先用庚金疏甲、丁火泄木，燥甚再补壬癸。", "土燥木脆，须兼查水润与木火金相济。"],
    亥: ["庚丁丙戊", "冬初水旺泛木，重用庚金劈甲引丁，兼以戊土止水、丙火暖局。", "寒水冻木先求丙丁暖局，再看戊土制水护根。"],
    子: ["丁庚丙", "仲冬寒水冰木，非丙丁温暖不能发荣，见水过多须戊土制防浮木。", "以丙丁太阳暖木为第一要义，木有温气方能承水生机。"],
    丑: ["丁庚丙", "严冬冻土寒木，必借丙火融冰除寒，配庚金劈引丁火乃呈生意。", "寒湿极重，火土暖局与水润平衡同等重要。"]
  },
  乙: {
    寅: ["丙癸", "初春冻凝之乙木，先用丙火回春，再配癸水雨露滋养枝叶。", "乙木藤萝春初怕寒，丙癸齐透最显清贵。"],
    卯: ["丙癸", "春深乙木渐秀，以丙火向阳敷荣、癸水润花滋根，最怕酉卯冲破根脉。", "花木喜阳露相济，无丙则清寒，无癸则焦枯。"],
    辰: ["癸丙戊", "暮春湿土养木，喜癸水润叶、丙火舒晖，若财多宜见比劫护根。", "先顾丙癸调候，再核辰土培木与财官配合。"],
    巳: ["癸", "孟夏火旺泄乙，唯取癸水滋润枝叶，见辛金生水则源远流长。", "夏乙以癸水为命脉，最怕火重干枯无水救。"],
    午: ["癸丙", "仲夏酷暑炙花，先用癸水救枯，若木微水足亦可兼见丙火耀秀。", "无水则木焦，全靠壬癸润局，并防燥土克水。"],
    未: ["癸丙", "三伏炎未，先看癸水润根降燥，有水方能论丙辛配合及木土成格。", "水缺则偏枯，岁运见水木可解炎燥之困。"],
    申: ["丙癸己", "初秋乙木凋零，喜丙火制金解肃杀，配癸水湿润与己土培根。", "藤萝不怕秋煞，只要藤系甲木或见丙癸通关。"],
    酉: ["癸丙丁", "酉月绝地煞重，宜癸水化杀养木，或用丙丁制金，忌重金无救。", "绝处逢生全赖水引木气、火制官煞。"],
    戌: ["癸辛", "暮秋燥土逼木，急用癸水润燥，再看甲木藤萝与辛金发水。", "土燥则根竭，先看水润，再看比劫分土护身。"],
    亥: ["丙", "冬初亥月冻枝，以丙火暖局为主，无丙则木水俱寒，有戊止水更稳。", "冬乙全凭丙火照暖，防寒水泛滥成飘萍。"],
    子: ["丙", "大雪冻蕊，非丙火不可解寒；逢壬癸太旺更须戊己护暖防湿。", "先暖后润，有丙火透出方有生机可言。"],
    丑: ["丙", "季冬寒丑阴凝，急用丙火照暖解冻，无火则一生清冷辛劳。", "冬末花木最喜阳和之气，丙火贴身方为得用。"]
  },
  丙: {
    寅: ["壬庚", "孟春初阳气微，需壬水映照成“太阳照江湖”之象，兼庚金发水、防木塞火。", "木旺易塞火，见壬庚并透格局最清，次看甲木助焰。"],
    卯: ["壬己", "仲春太阳升腾，喜壬水照耀显光辉，忌木重印多堵塞光线，可看己土庚金。", "木强怕塞，得水土调停反成明照格局。"],
    辰: ["壬甲", "暮春辰土晦火，需用甲木疏土引火，再借壬水既济成格。", "晦火需木疏、映光需壬显，忌土太厚而埋日光。"],
    巳: ["壬庚癸", "立夏火旺当权，最喜壬水照暖既济，配庚金发源则显威仪。", "水为既济之要，无水则炎燥太甚，见水方成伟器。"],
    午: ["壬庚癸", "夏至烈日焦灼，重用壬癸水济火，兼庚辛发水，忌燥土混水。", "急用大水济燥，若纯见木火燥土须防过亢。"],
    未: ["壬庚", "伏夏土旺火烈，以壬水润燥降暑为主，庚金发水佐之，最嫌燥土制水。", "先水后金，水足则炎土生财而不晦光。"],
    申: ["壬戊", "立秋日落西山渐衰，先用壬水照耀，再用甲木辅火、戊土制水过度。", "秋阳怕衰，壬水仍喜见之，但须木火根气承载。"],
    酉: ["壬", "仲秋日薄崦嵫，以壬水反映光彩，最重身有印比扶助，免致财官太重损日。", "弱日遇财地，须木火帮身与壬水相映方美。"],
    戌: ["甲壬", "暮秋戌库土燥晦光，最重甲木疏土发荣，再借壬水济润。", "见戌土多则太阳失辉，非木疏土不可。"],
    亥: ["甲戊庚壬", "初冬寒气逼人，日失温和，重在甲木生火、戊土制杀，身强方可再参壬水。", "水旺杀重，必以木印通关、戊土固防为要。"],
    子: ["壬戊己甲", "仲冬寒夜，先取甲木助阳、戊己土制旺水，身健有暖方喜见壬。", "阳极寒时怕官杀无制，印比护阳乃第一务。"],
    丑: ["壬甲", "季冬寒湿晦日，最需甲木生火解冻，无木火则土水俱寒，难显光明。", "先木辅日，次参壬水映光与火土暖局。"]
  },
  丁: {
    寅: ["甲庚", "春初寒木湿重，取庚金劈甲引丁，薪火相传方显灯烛清光。", "“庚劈甲引丁”为丁火第一要诀，有根方能长明。"],
    卯: ["庚甲", "仲春木盛压火，重用庚金伐木、甲木生火，使木疏火明。", "忌湿木堵塞丁光，得庚劈甲则通明透亮。"],
    辰: ["甲庚", "季春阴土晦光，先甲木疏土，再得庚金劈引。", "辰湿易熄微火，见木生扶最要紧。"],
    巳: ["甲庚", "孟夏丁火当旺，亦看甲庚配壬癸防熄过燥，金火两相辉映为奇。", "夏丁旺相，有水不嫌多，有金则能锻炼成器。"],
    午: ["壬庚癸", "仲夏丁火炎燥，急取壬癸水既济，配庚金生水则富贵有准。", "火旺遇水反成精神，忌纯土火自焚。"],
    未: ["甲壬庚", "季夏土燥藏火，先用壬癸滋润，兼甲庚导火不滞。", "夏末最忌火土相聚不散，水润方觉清爽。"],
    申: ["甲庚丙", "孟秋金旺克木火衰，专取甲木护丁、庚金劈引，丙火助暖更佳。", "甲庚不可缺一，金木火循环通畅方成格局。"],
    酉: ["甲庚丙", "仲秋酉金得令，急须甲木生火、庚金留甲，并用丙火照暖。", "秋丁衰微，木印为性命根本。"],
    戌: ["甲庚", "季秋燥库藏火，依然先用甲木疏戌引焰、庚金辅甲。", "火入墓地需木透出方能发光。"],
    亥: ["甲庚", "孟冬水寒灭火，非甲木引生、庚金劈甲不可，木火通明则寒夜生辉。", "冬灯全赖甲木添薪，怕癸水逼近熄火。"],
    子: ["甲庚", "严冬寒水至极，全赖甲木生丁、庚金劈甲、戊土护堤。", "见甲透有根即转危为安。"],
    丑: ["甲庚", "季冬冻土，照旧先取甲庚劈引助燃，再防丑土湿泥晦火。", "木引火生，暖局为先。"]
  },
  戊: {
    寅: ["丙甲癸", "初春冻土待融，先取丙火温阳，再配甲木疏松、癸水滋润万物。", "春土寒凝，有火则暖、有木则疏、有水则灵。"],
    卯: ["丙甲癸", "仲春木克土衰，急需丙火化杀暖土，配癸水润物、甲木成官格。", "印化木煞最真切，忌再见重木无火救。"],
    辰: ["甲丙癸", "季春土渐旺，重用甲木疏旺土，配丙火照暖、癸水润泽。", "厚土无木则顽塞，甲木透干方现气象。"],
    巳: ["甲丙癸", "立夏火土转燥，先看癸水润局救燥，次配甲木疏土。", "火旺生土易焦裂，点滴壬癸最宝贵。"],
    午: ["壬甲丙", "仲夏烈火炙土，急用壬癸水滋润，再配甲木疏土使不板结。", "大热干土非水不活，无水则局燥偏枯。"],
    未: ["癸丙甲", "三伏炎土尤甚，专取癸壬降火润土，兼甲木开垦成良田。", "先水润后木疏，最忌火炎土焦。"],
    申: ["丙癸甲", "孟秋土泄气于金，先用丙火暖身制金，再配癸水、甲木发荣。", "秋土喜火印扶助，再见水润乃能生育。"],
    酉: ["丙癸", "仲秋伤官旺泄土气，重用丙火暖局佩印，配癸水润泽不枯。", "泄气过多则土虚，全仗丙丁帮身化气。"],
    戌: ["甲丙癸", "季秋戌土刚燥，急取甲木疏土、癸水润燥，再察丙火配合。", "燥土喜润喜疏，忌重土重叠塞局。"],
    亥: ["甲丙", "孟冬水寒土冻，全仗丙火温暖融冻，次用甲木疏水木土成势。", "冬土无丙不生，暖局远胜其他。"],
    子: ["丙甲", "大寒水浸冻土，非丙火不可暖土固基，兼甲木疏导不令泥泞。", "极寒重水，首重丙戊护暖制泛。"],
    丑: ["丙甲", "季冬湿冷顽土，唯丙火照暖、甲木疏通，方有春日发芽之象。", "寒湿极重，火印如冬日救命。"]
  },
  己: {
    寅: ["丙癸甲", "孟春田园冷湿，急须丙火解冻暖泥，复得癸水润苗、甲木相合有情。", "冬春湿土得丙火光照，草木自能发荣。"],
    卯: ["丙癸甲", "仲春阴木旺克阴土，急用丙火化木暖土，配癸水润禾苗。", "田园得春阳化煞，最嫌寒水重木克碎。"],
    辰: ["丙癸甲", "暮春辰蓄水泽，先用丙火照干湿气，再看甲木官星、癸水润根。", "湿重需火、土旺需木，二者配合有序。"],
    巳: ["癸丙", "初夏土渐干，专取癸水滋润田苗，火炎再见壬癸方不焦裂。", "夏土不愁火生，最怕旱魃无雨。"],
    午: ["癸丙", "仲夏烈日当空，唯癸水甘霖救旱，若丙火再助必须大水为援。", "田园焦土全凭壬癸甘霖滋养。"],
    未: ["癸丙", "大暑燥土，重在癸水调候降火，辅以甲木疏通土气。", "先水后木，无水则焦躁难发。"],
    申: ["丙癸", "孟秋金旺耗土，喜丙火制金暖土，癸水润土养秀。", "秋土泄气喜暖印，最怕寒湿混局。"],
    酉: ["丙癸", "仲秋食伤泄秀，喜丙火助身制寒、癸水护润，忌水火相冲无解。", "若金白水清亦须微火暖局。"],
    戌: ["甲丙癸", "暮秋戌土高燥，需先取癸水润土，再配甲木疏松与丙火照曜。", "旱田需雨露，先润再疏为正法。"],
    亥: ["丙甲戊", "孟冬寒水湿田，全赖丙火烘暖，兼戊土助堤、甲木疏引。", "冬田无阳光则水冷草枯，火印极贵。"],
    子: ["丙甲戊", "仲冬寒夜冻泥，急取丙火照暖、戊土助身，再看壬癸是否过度。", "寒土极冻，以丙丁火救冻为唯一第一义。"],
    丑: ["丙甲", "季冬丑湿冰封，非丙火透出不可解冰，见丁甲亦助生机。", "寒泥冻地全靠阳光解寒。"]
  },
  庚: {
    寅: ["戊甲壬丙丁", "春初金嫩木旺，宜戊土生金护弱，更用丙丁煅金成器，若木繁用金亦需土护。", "先察日主弱旺：身轻用土护，身健得火炼。"],
    卯: ["丁甲庚丙", "仲春财旺身衰，急需比劫助身、印土生金；若身旺亦可看丁火炼金。", "木多金缺最忌克泄过度，必看印比承载。"],
    辰: ["甲丁壬癸", "暮春辰土培金有力，转用甲木劈土，配丁火煅炼或壬水泄秀。", "辰土厚重怕埋金，用甲木疏土、丁火成器。"],
    巳: ["壬戊丙丁", "初夏火炎煅金太过，重用壬水济火护金，配戊己印生，亦看金水流通。", "炎火销金急用壬水救驾。"],
    午: ["壬癸", "仲夏极炎销金，非壬癸水救润不可，兼戊己湿土生护。", "水多火熄反成大吉，最忌火土相聚脆金。"],
    未: ["丁壬甲", "三伏炎未土燥脆金，急需壬水涤燥降暑，兼甲木疏土、丁火锻炼。", "燥金不喜旱土埋，见壬水始显清贵。"],
    申: ["丁甲", "孟秋金旺刚强，最重“丁火煅金，甲木引火”，成钟鼎大器之象。", "“庚金得火方成器”，见甲引丁最正宗。"],
    酉: ["丁甲丙", "仲秋羊刃极旺，重用丁火官星锻炼、甲木财星引燃，不可缺火。", "秋金太锐无火则顽钝，火木齐见则贵。"],
    戌: ["甲壬", "暮秋戌土燥厚防埋金，需甲木疏土、壬水淘洗发亮。", "燥土埋金靠木疏水淘，格局立清。"],
    亥: ["丁丙", "初冬金水极寒，最重丁火煅器、丙火暖局，忌寒水过泄金气。", "金水虽清而太寒，见丙丁方发荣光。"],
    子: ["丁甲丙", "仲冬金寒水冷，必取丙丁暖金防冻，兼甲木生火与戊土防泄太过。", "金水伤官极喜见官，丙丁太阳缺一不可。"],
    丑: ["丙丁甲", "季冬冰寒湿土冻金，借丙火解寒、丁甲锻炼，乃得温暖生威。", "先用火融冰，再取水木配合流通。"]
  },
  辛: {
    寅: ["己壬庚", "春初辛金微弱，取己土护金、壬水淘洗，切忌烈火直接熔脆珠玉。", "辛为珠玉，春柔不胜强克，喜土护水淘。"],
    卯: ["壬己", "仲春绝地财旺，急用壬水护淘、己土生金；身太弱再见比劫助。", "绝地逢土水，珠玉不伤而显润泽。"],
    辰: ["壬甲", "暮春辰湿藏水，须防范厚土埋金，首重壬水淘洗、甲木疏土。", "厚土易掩珠玉，必得水洗木疏方亮。"],
    巳: ["壬甲癸", "初夏火炎易熔，非壬水洗救不可，再借癸水凉润与甲木助水火通调。", "水既救熔又显清光，夏辛无水极难发越。"],
    午: ["壬己癸", "仲夏烈日焦灼，珠玉遇烈火急求壬癸水降火救金，湿己土佐之。", "火旺见水立成清贵，忌燥土混入。"],
    未: ["壬庚甲", "三伏未土极燥，先用壬水洗涤燥气，次用庚金帮扶、甲木疏旺土。", "燥土不生金而脆金，全靠大水清洗降燥。"],
    申: ["壬甲戊", "孟秋辛金得根，专取壬水淘洗成“金白水清”，微辅甲木配用。", "秋珠最喜壬水相映，光华夺目。"],
    酉: ["壬", "仲秋禄地专旺，首重壬水伤官淘洗泄秀，忌厚土埋没光芒。", "金水通清最宜见壬，若带丁火须看金水承载。"],
    戌: ["壬甲", "季秋戌燥埋金，急需壬水淘洗，兼甲木疏开顽土使金显露。", "“土重埋金”，非壬与甲不显。"],
    亥: ["壬丙", "孟冬水旺金沉，必用丙火暖水助晖，壬水相印而忌水重泛沉。", "冬辛如冰水藏珠，非丙太阳一照不可。"],
    子: ["丙壬戊", "严冬子月水冷金寒，独取丙火温暖解寒，壬水淘洗忌过冷，酌用戊土。", "冬月珠玉见丙火则温暖显光，有官星调候双美。"],
    丑: ["丙壬甲", "季冬湿冰寒丑，最需丙火去冰，再看壬水与甲木疏土相生。", "火暖则冰解水活，珍珠自显光泽。"]
  },
  壬: {
    寅: ["庚丙戊", "孟春初水势弱，先用庚金发水源，配丙火暖春、戊土筑堤。", "发源兼暖堤，春水不滞不泛。"],
    卯: ["戊辛庚", "仲春水气泄于卯木，先用戊土筑岸、辛庚金发源，兼防木过泄水。", "木盛泄水，借印发源、官筑堤最稳。"],
    辰: ["甲庚", "暮春水归库地，先用甲木疏土免淤塞，再用庚金发水源流通。", "堤土过厚需木疏，流水不腐方见气象。"],
    巳: ["壬庚辛癸", "立夏火土燥热，日主受耗，必取庚辛发源与比劫助流，制火济燥。", "夏水乾涸，非金水并透难解焦渴。"],
    午: ["癸庚辛", "仲夏烈日蒸水，急用庚辛发源生水、癸水助润，忌燥土重压。", "金生水助最紧要，火旺土燥宜避。"],
    未: ["辛甲", "季夏燥土克水，重取辛金清源发水，配甲木制顽土使水流不止。", "“辛甲相配”乃夏末救水妙法。"],
    申: ["戊丁", "孟秋长生水源足，水势渐盛，重取戊土筑堤成江河，丁火合壬或暖局。", "金水清盛反用火土制衡成才。"],
    酉: ["甲庚", "仲秋水旺印重，如用戊土制水防混，或取甲木泄秀、兼金水澄澈。", "金白水清局看火土制衡或木泄秀成格。"],
    戌: ["甲丙", "暮秋戌土克水，重取甲木疏戌免塞流，丙火暖秋防土燥，次配庚金。", "防水淤塞，先疏再流。"],
    亥: ["戊丙庚", "孟冬水旺成江海泛滥，急须戊土筑堤、丙火暖局，不令寒冰成患。", "重在制泛暖寒，“冬水见火土”成大格局。"],
    子: ["戊丙", "仲冬帝旺冻极，全赖丙火解冰、戊土砥柱中流。", "阳和堤固，汪洋之水方成用。"],
    丑: ["丙丁甲", "季冬寒丑冻水，先用丙火暖局融冻，兼甲木疏土，忌寒湿淤滞。", "冬水寒极，丙火当头为第一贵。"]
  },
  癸: {
    寅: ["辛丙", "孟春寒露初化，先取辛金发水源，再借丙火解寒，兼顾木水相映。", "春雨初生，喜温暖发光与金源不断。"],
    卯: ["庚辛", "仲春癸水遭泄，全赖庚辛发水长流，不令春木吸干。", "木多泄水，有印生助则泽被不息。"],
    辰: ["丙辛甲", "暮春雨露临湿库，先看丙火阳光照耀，复配辛金发源、甲木疏土。", "阳光照水方现霞光，土厚用木疏。"],
    巳: ["辛", "立夏火炎蒸干微水，急需辛金源源发水，无金水则极易涸竭。", "微雨逢夏，金印作水源乃性命关。"],
    午: ["庚辛壬癸", "仲夏炎极，急用庚辛生水、壬癸比助，切忌火土克尽滴水。", "金水同行救炎旱，源头不断方能持久。"],
    未: ["庚辛壬癸", "大暑火土围水，唯取庚辛通源、比劫帮身，以抗炎燥。", "身弱遇杀重，全靠印比护持。"],
    申: ["丁", "孟秋水母金旺，癸水清润，宜微见丁火暖金水，忌重土混浊。", "秋水清澄，见火温之更见文秀。"],
    酉: ["辛丙", "仲秋金白水清，借丙火照暖润水，配辛金相随，忌厚土掩清流。", "金水通明极重丙火温煦。"],
    戌: ["辛甲壬癸", "暮秋燥土逼弱水，重用辛金发源、甲木疏戌，防燥土吸干滴露。", "先疏土后补源。"],
    亥: ["庚辛戊丁", "初冬寒冰微露，取丙丁火暖局、戊土制水防泛、并察木疏。", "寒水得温方能滋养万物。"],
    子: ["丙壬戊", "大寒滴水成冰，唯丙火太阳融冻最为紧急，若水多需戊土护堤。", "极寒需大太阳，有丙则冰融成泉。"],
    丑: ["丙", "季冬冻土，照旧非丙火解寒不可，壬癸过多亦借火土温和。", "冬末微水最喜春阳早临。"]
  }
};
function ii(e, n) {
  var s, f;
  const t = e == null ? void 0 : e.trim(), a = n == null ? void 0 : n.trim();
  if (!t || !a) return;
  const r = (s = Qi[t]) == null ? void 0 : s[a];
  if (r)
    return {
      stem: t,
      monthBranch: a,
      season: (f = Yi[a]) != null ? f : `${a}月`,
      preferredGods: r[0],
      verse: r[1],
      advice: r[2]
    };
}
function Zo(e, n) {
  const t = ii(e, n);
  if (t)
    return {
      book: "穷通宝鉴",
      chapter: `${t.stem}日${t.monthBranch}月`,
      title: `${t.stem}日生于${t.monthBranch}月（调候参用 ${t.preferredGods}）`,
      quote: t.verse,
      explanation: `${t.season}：${t.advice}`,
      condition: `${t.stem}日主 · ${t.monthBranch}月令`
    };
}
function Ui(e) {
  var a;
  const n = /* @__PURE__ */ new Set(), t = [];
  for (const r of e) {
    const s = `${r.book}::${(a = r.chapter) != null ? a : ""}::${r.title}`;
    n.has(s) || (n.add(s), t.push(r));
  }
  return t;
}
function Ko(e, n) {
  if (e.length === 0)
    return "";
  const t = n != null ? n : "典籍片段", a = e.map((r) => {
    const f = [`- ${r.chapter ? `《${r.book}·${r.chapter}》` : `《${r.book}》`}${r.title}：「${r.quote}」`];
    return r.explanation && f.push(`释义：${r.explanation}`), r.condition && f.push(`适用：${r.condition}`), f.join(" ");
  });
  return `【${t}】
${a.join(`
`)}`;
}
const Qe = {
  "戊+戊": {
    name: "青龙伏吟",
    auspice: "平",
    classicVerse: "戊加戊为青龙伏吟：凡事闭塞阻滞，静守自安，妄动招灾。",
    modernMeaning: "当前局势处于停滞与盘整期，不宜开展新的投资或变动，宜维持现状、稳扎稳打。",
    category: "十干克应"
  },
  "戊+乙": {
    name: "青龙合会",
    auspice: "吉",
    classicVerse: "戊加乙为青龙合会：门吉事吉，门凶事凶，求谋有贵人相助。",
    modernMeaning: "利于合作协商、结识贵人；若配合吉门（开、休、生），事半功倍。",
    category: "三奇得使"
  },
  "戊+丙": {
    name: "青龙反首",
    auspice: "大吉",
    classicVerse: "戊加丙为青龙反首：动作大利，求名求利百事顺遂，若逢墓迫吉事成空。",
    modernMeaning: "奇门第一大吉格！主动出击、开展项目、求职签约均有极大胜算，乘胜追击之时。",
    category: "三奇贵格"
  },
  "戊+丁": {
    name: "青龙耀明",
    auspice: "吉",
    classicVerse: "戊加丁为青龙耀明：宜见上官，求名显达，词讼得理。",
    modernMeaning: "文书、合同、面试、评奖极为有利，利于展现才华与沟通上级。",
    category: "三奇贵格"
  },
  "戊+己": {
    name: "贵人入狱",
    auspice: "凶",
    classicVerse: "戊加己为贵人入狱：公私不利，阻碍重重，防小人暗中算计。",
    modernMeaning: "自身优势受限，易陷入制度或人情泥潭，务必防范口舌是非与暗箱操作。",
    category: "凶格刑悖"
  },
  "戊+庚": {
    name: "值符飞宫",
    auspice: "凶",
    classicVerse: "戊加庚为值符飞宫：吉事化虚，主易位换人，吉事不显，凶事更凶。",
    modernMeaning: "职位变动、居所迁移或管理权旁落，不宜坚守原位，宜主动寻求灵活转型。",
    category: "凶格刑悖"
  },
  "戊+辛": {
    name: "青龙折足",
    auspice: "凶",
    classicVerse: "戊加辛为青龙折足：若逢吉门尚可救助，门凶必招折伤、破财与官非。",
    modernMeaning: "行动力受挫、资金链吃紧或下属得咎，需谨防合同漏洞和财务垫资风险。",
    category: "凶格刑悖"
  },
  "戊+壬": {
    name: "青龙入天牢",
    auspice: "凶",
    classicVerse: "戊加壬为青龙入天牢：凡占皆阻，阴阳交错，进退维谷。",
    modernMeaning: "事务被动，受到外部不可抗力牵制，切忌强行推进，需耐心等待时机。",
    category: "凶格刑悖"
  },
  "戊+癸": {
    name: "青龙华盖",
    auspice: "吉",
    classicVerse: "戊加癸为青龙华盖：门吉招福，门凶多乖，利于隐匿、修养与研学。",
    modernMeaning: "戊癸相合，利于内部整合、技术攻关与低调筹备，不宜过分张扬。",
    category: "十干克应"
  },
  "乙+戊": {
    name: "阴害阳门",
    auspice: "平",
    classicVerse: "乙加戊为阴害阳门：利于阴人谋事，利阴害阳，逢吉门尚可，门凶有破。",
    modernMeaning: "利于私下沟通、女性主导或隐蔽渠道推进，公开发力易受体制掣肘。",
    category: "十干克应"
  },
  "乙+乙": {
    name: "日奇伏吟",
    auspice: "平",
    classicVerse: "乙加乙为日奇伏吟：不宜见贵求名，只宜安分守己，卧薪尝胆。",
    modernMeaning: "运势平滞，行动迟缓，宜复盘和积蓄实力，不宜贸然扩张。",
    category: "十干克应"
  },
  "乙+丙": {
    name: "奇仪顺遂",
    auspice: "大吉",
    classicVerse: "乙加丙为奇仪顺遂：吉星高照，迁官晋职，夫妻和顺，百事可成。",
    modernMeaning: "大吉之兆！团队协作顺畅，贵人提携，极其利于晋升、拓展与合作。",
    category: "三奇贵格"
  },
  "乙+丁": {
    name: "奇全相佐",
    auspice: "大吉",
    classicVerse: "乙加丁为奇全相佐：百事亨通，文书即至，词讼有理，升迁有期。",
    modernMeaning: "文书合同、考核晋级、品牌宣传极为顺遂，万事具备东风。",
    category: "三奇贵格"
  },
  "乙+己": {
    name: "日奇入墓",
    auspice: "凶",
    classicVerse: "乙加己为日奇入墓：门吉尚可，门凶事必乖张，文书暗昧，防小人潜藏。",
    modernMeaning: "自身才华受到压抑，信息不对称严重，需注意合同细节，防止被他人隐瞒真相。",
    category: "门迫入墓"
  },
  "乙+庚": {
    name: "日奇被刑",
    auspice: "凶",
    classicVerse: "乙加庚为日奇被刑：争讼难解，夫妻各怀异心，事多阻隔。",
    modernMeaning: "乙庚虽合但暗藏克制，警惕合作方背信弃义或利益分配不均引发纠纷。",
    category: "凶格刑悖"
  },
  "乙+辛": {
    name: "青龙逃走",
    auspice: "大凶",
    classicVerse: "乙加辛为青龙逃走：奴仆拐带，六畜皆伤，测婚主女逃男，谋财必失。",
    modernMeaning: "奇门著名凶格！主人员流失、资产缩水、合作解体或主动放弃，宜止损避险。",
    category: "凶格刑悖"
  },
  "乙+壬": {
    name: "日奇入地网",
    auspice: "凶",
    classicVerse: "乙加壬为日奇入地网：防奸人谗言，尊卑不睦，身陷是非网罗。",
    modernMeaning: "人际关系错综复杂，谨防卷入多方纷争，切勿轻信口头承诺。",
    category: "凶格刑悖"
  },
  "乙+癸": {
    name: "日奇华盖",
    auspice: "平",
    classicVerse: "乙加癸为日奇华盖：只宜退守隐避，求仙访道，不宜主动求名求利。",
    modernMeaning: "宜养精蓄锐、钻研技术与内部整顿，对外拓展收效甚微。",
    category: "十干克应"
  },
  "丙+戊": {
    name: "飞鸟跌穴",
    auspice: "大吉",
    classicVerse: "丙加戊为飞鸟跌穴：百事吉利，谋事不求自得，贵人主动相迎。",
    modernMeaning: "奇门顶级吉格！天时地利人和俱备，意想不到的机会主动降临，宜果断抓住。",
    category: "三奇贵格"
  },
  "丙+乙": {
    name: "日月并行",
    auspice: "大吉",
    classicVerse: "丙加乙为日月并行：公私皆利，升迁显达，家宅吉庆。",
    modernMeaning: "光明正大之象，利于公开竞争、演讲汇报、项目落地与团队凝聚。",
    category: "三奇贵格"
  },
  "丙+丙": {
    name: "月奇悖师",
    auspice: "凶",
    classicVerse: "丙加丙为月奇悖师：文书遗失，火燥生灾，主客相争，乱中出错。",
    modernMeaning: "情绪急躁容易坏事，注意文书遗漏、设备故障或团队争吵，务必冷静从容。",
    category: "凶格刑悖"
  },
  "丙+丁": {
    name: "月奇朱雀",
    auspice: "吉",
    classicVerse: "丙加丁为月奇朱雀：贵人提携，文书吉利，常人有喜，功名顺遂。",
    modernMeaning: "利于文教、艺术、传媒、专利申请与对外合作，消息通达。",
    category: "三奇贵格"
  },
  "丙+己": {
    name: "火入刑悖",
    auspice: "凶",
    classicVerse: "丙加己为火入刑悖：囚人得释，公事逢阻，吉门尚可，凶门招非。",
    modernMeaning: "容易被旧账或琐事纠缠，合规与流程上需格外谨慎。",
    category: "凶格刑悖"
  },
  "丙+庚": {
    name: "荧入太白",
    auspice: "大凶",
    classicVerse: "丙加庚为荧入太白：门户破败，盗贼侵夺，凡事逆境，防破大财。",
    modernMeaning: "主客易位，主动进攻反而受挫，严防竞争对手截胡、盗用成果或恶意竞争。",
    category: "凶格刑悖"
  },
  "丙+辛": {
    name: "日月相会",
    auspice: "吉",
    classicVerse: "丙加辛为日月相会：谋事成就，和睦融洽，利于合作谈判。",
    modernMeaning: "丙辛化水，利于达成和解、签订合作意向与破冰沟通。",
    category: "三奇得使"
  },
  "丙+壬": {
    name: "火入天罗",
    auspice: "凶",
    classicVerse: "丙加壬为火入天罗：水火不相容，为客不利，是非相侵，波折四起。",
    modernMeaning: "意见严重分歧，外力施压巨大，防范突发变故与情绪化决策。",
    category: "凶格刑悖"
  },
  "丙+癸": {
    name: "华盖悖师",
    auspice: "凶",
    classicVerse: "丙加癸为华盖悖师：阴阳不调，阴谋私欲，逢吉门尚免灾，逢凶门必殃。",
    modernMeaning: "防暗箱操作受损，遇到模糊不清的条款务必白纸黑字厘清。",
    category: "凶格刑悖"
  },
  "丁+戊": {
    name: "青龙得光",
    auspice: "大吉",
    classicVerse: "丁加戊为青龙得光：官职升迁，常人发财，逢吉门百事皆吉。",
    modernMeaning: "才华得到贵人赏识与资本赋能，极其利于融资、立项与升职。",
    category: "三奇贵格"
  },
  "丁+乙": {
    name: "玉女伏底",
    auspice: "吉",
    classicVerse: "丁加乙为玉女伏底：人情和美，谋求得遂，利于私下交接与谋策。",
    modernMeaning: "人缘极佳，沟通顺畅，适合私下拜访贵人或深入谈判核心条款。",
    category: "三奇得使"
  },
  "丁+丙": {
    name: "星随月转",
    auspice: "吉",
    classicVerse: "丁加丙为星随月转：贵人升迁，常人有喜，不宜急躁，从善如流。",
    modernMeaning: "顺势而为即可获利，多听取团队与行业前辈的建议，切忌独断专行。",
    category: "三奇贵格"
  },
  "丁+丁": {
    name: "奇入太阴",
    auspice: "吉",
    classicVerse: "丁加丁为奇入太阴：文书即至，喜事遂心，所求必得。",
    modernMeaning: "消息灵通、文书顺达，适合考试、评审、发榜与喜庆之事。",
    category: "三奇贵格"
  },
  "丁+己": {
    name: "火入勾陈",
    auspice: "凶",
    classicVerse: "丁加己为火入勾陈：奸私暗害，防阴人中伤，事多变卦。",
    modernMeaning: "提防暗地流言蜚语，注意保护知识产权与商业机密。",
    category: "凶格刑悖"
  },
  "丁+庚": {
    name: "太白受制",
    auspice: "平",
    classicVerse: "丁加庚为太白受制：文书阻隔，先凶后吉，事多周折方成。",
    modernMeaning: "过程波折，推进阻力大，但若能坚持原则终有转机。",
    category: "十干克应"
  },
  "丁+辛": {
    name: "朱雀入狱",
    auspice: "凶",
    classicVerse: "丁加辛为朱雀入狱：罪人释免，官人失位，文书迟误。",
    modernMeaning: "合同纠纷、考核不及格或言语失误，注意规避公关风险。",
    category: "凶格刑悖"
  },
  "丁+壬": {
    name: "星奇得使",
    auspice: "吉",
    classicVerse: "丁加壬为五阴化禽：贵人提携，财帛丰盈，事谋皆顺。",
    modernMeaning: "丁壬化木，利于婚姻结盟、项目签约、商业并购。",
    category: "三奇得使"
  },
  "丁+癸": {
    name: "朱雀投江",
    auspice: "大凶",
    classicVerse: "丁加癸为朱雀投江：文书俱失，音信杳无，官非口舌，所谋皆空。",
    modernMeaning: "奇门大凶格！信息中断、合作翻脸、文书失效，重大决策立即暂停。",
    category: "凶格刑悖"
  },
  "庚+戊": {
    name: "天乙伏宫",
    auspice: "大凶",
    classicVerse: "庚加戊为天乙伏宫：百事不顺，谋为破败，换主易位，不可轻动。",
    modernMeaning: "不可盲目投资或更换赛道，容易遭遇资金断流或核心资产受损。",
    category: "凶格刑悖"
  },
  "庚+乙": {
    name: "太白逢星",
    auspice: "平",
    classicVerse: "庚加乙为太白逢星：退吉进凶，私谋尚可，公干不顺。",
    modernMeaning: "外部拓展受阻，宜退居幕后整顿内部关系与供应链。",
    category: "十干克应"
  },
  "庚+丙": {
    name: "太白入荧",
    auspice: "凶",
    classicVerse: "庚加丙为太白入荧：贼人必来，防盗防损，为主吉，为客凶。",
    modernMeaning: "竞争对手主动挑衅，防守反击可占上风，不可主动挑起争端。",
    category: "凶格刑悖"
  },
  "庚+庚": {
    name: "太白同宫",
    auspice: "大凶",
    classicVerse: "庚加庚为战格伏吟：官灾横祸，兄弟相残，阻力重重。",
    modernMeaning: "内部矛盾白热化，阻力达到顶点，宜以退为进，化解内耗。",
    category: "凶格刑悖"
  },
  "庚+辛": {
    name: "白虎干格",
    auspice: "大凶",
    classicVerse: "庚加辛为白虎干格：远行车折，求财大亏，诸事不顺。",
    modernMeaning: "出行防意外，商务防毁约，重大财务支出务必止步。",
    category: "凶格刑悖"
  },
  "庚+癸": {
    name: "大格反覆",
    auspice: "凶",
    classicVerse: "庚加癸为大格冲破：百事阻滞，财散人离，音信不通。",
    modernMeaning: "原有合作框架被打破，人事震荡，需做好危机公关准备。",
    category: "凶格刑悖"
  },
  "辛+乙": {
    name: "白虎猖狂",
    auspice: "大凶",
    classicVerse: "辛加乙为白虎猖狂：家败人亡，远行多殃，官司临头，大忌动用。",
    modernMeaning: "奇门大凶格！防突发事故、严厉惩处或重大破耗，宜静不宜动。",
    category: "凶格刑悖"
  },
  "辛+丁": {
    name: "狱神得奇",
    auspice: "吉",
    classicVerse: "辛加丁为狱神得奇：经商务本，困境获救，逢凶化吉。",
    modernMeaning: "绝处逢生之象，在最困难时有外部力量出手相助。",
    category: "三奇贵格"
  },
  "壬+戊": {
    name: "小蛇化龙",
    auspice: "吉",
    classicVerse: "壬加戊为小蛇化龙：男人显达，女人产厄，谋事得助。",
    modernMeaning: "平台升维、跃迁突破的好时机，把握住可实现阶层或业绩跃迁。",
    category: "三奇贵格"
  },
  "癸+丁": {
    name: "螣蛇夭矫",
    auspice: "大凶",
    classicVerse: "癸加丁为螣蛇夭矫：文书官非，火烛惊扰，疾病绵缠，所谋大破。",
    modernMeaning: "奇门大凶格！文书生祸、突发官司或严重阻挠，必须严防死守。",
    category: "凶格刑悖"
  },
  "癸+戊": {
    name: "天乙会合",
    auspice: "吉",
    classicVerse: "癸加戊为天乙会合：财喜双美，谋为皆遂，吉门大吉。",
    modernMeaning: "资本与资源完美结合，利于投融资、签约与共赢合作。",
    category: "三奇得使"
  }
}, Fs = {
  天蓬星: {
    star: "天蓬星",
    verse: "天蓬水星号大凶，行兵远遁喜重重。谋求隐晦宜安分，争斗求财两处空。",
    nature: "大盗水神，聪明胆大、敢于冒险，亦主破财、暗昧与动荡。",
    modernAdvice: "利于暗中布局、防守隐匿、远行考察；不利公开争斗与大额投资，谨防资金漏洞与口舌暗箭。"
  },
  天任星: {
    star: "天任星",
    verse: "天任吉宿主生财，祭祀求官百福来。商贾经营多获利，门庭喜庆自天排。",
    nature: "厚重之土，慈祥宽厚、勤勉务实，主百事安定、财富积累。",
    modernAdvice: "大吉星。利于农业、地产、求职、储蓄、修造及长期合作，脚踏实地必有厚报。"
  },
  天冲星: {
    star: "天冲星",
    verse: "天冲勇猛出征行，求利谋私总不成。唯有开疆辟土利，风雷震荡号威名。",
    nature: "威武雷神，性急果敢、执行力极强，主快速出击与震动。",
    modernAdvice: "利于开拓新市场、紧急公关、打硬仗、诉讼出征；不宜慢工细活、求和或保守蓄势。"
  },
  天辅星: {
    star: "天辅星",
    verse: "天辅文星号大吉，求官应试夺头名。设帐授徒名利遂，商贾婚娶乐和平。",
    nature: "文曲之星，文雅博学、善于沟通、人缘极好，主教育、文化与贵人。",
    modernAdvice: "奇门文昌第一吉星！利于升学考试、发表学术、文创传媒、签约合作与拜师学艺。"
  },
  天禽星: {
    star: "天禽星",
    verse: "天禽中土尊无上，百事逢之尽吉祥。君子升迁小人利，调和万化福无疆。",
    nature: "中宫贵星，元帅之尊，端庄忠厚、至中至正，百恶不侵。",
    modernAdvice: "至尊吉星。统摄全局，万事皆吉。利于重大决策、政府事务、调解纠纷与权威树立。"
  },
  天心星: {
    star: "天心星",
    verse: "天心金宿号功曹，求仙炼药遇英豪。经商迁官谋利遂，百事从心乐滔滔。",
    nature: "乾元智星，领导魄力、医道通神、计谋深远，主高层决策与治愈。",
    modernAdvice: "大吉星。利于战略规划、就医看病、求见长辈领导、金融投资与管理体系建立。"
  },
  天柱星: {
    star: "天柱星",
    verse: "天柱肃杀号破败，喜隐守静莫贪求。经商求谋多阻隔，远行防盗起非仇。",
    nature: "兑金肃杀之神，能言善辩、批判挑剔，主口舌是非、破财与质疑。",
    modernAdvice: "利于辩论演说、法律诉讼、纪检审计与纠错；不宜经商交易、签订长期合同与大规模投资。"
  },
  天芮星: {
    star: "天芮星",
    verse: "天芮授道传玄理，医星疾病最堪防。求官遇此多淹滞，嫁娶遭逢起祸殃。",
    nature: "坤土病星，主问题漏洞、疾病、学生学习、土地与沉滞。",
    modernAdvice: "主病灶与缺陷。在占病时代表病情，在测事时代表存在隐藏漏洞；利于求道拜师与农业土地，不宜急进。"
  },
  天英星: {
    star: "天英星",
    verse: "天英烈火照离明，喜庆交加酒席频。若问功名荣华显，经商借贷莫轻听。",
    nature: "离火之英，热情华丽、名声在外，急性暴烈，主虚荣、文书与名气。",
    modernAdvice: "利于品牌宣传、社交聚会、展会发布与文娱活动；不宜借贷求财、防情绪过激与合同虚假。"
  }
}, Vs = {
  开门: {
    door: "开门",
    verse: "开门大吉利求谋，创业求官第一筹。经商嫁娶多顺遂，出行赴任自无忧。",
    modernAdvice: "奇门首吉之门。利于开业启动、求职晋升、拓展新业务、公开合作与诉讼申诉。"
  },
  休门: {
    door: "休门",
    verse: "休门吉庆乐和平，拜见贵人百事成。求财婚姻皆如意，养生修性享安宁。",
    modernAdvice: "养生与贵人之门。利于休养调理、见贵人、家庭和睦、婚姻嫁娶与寻求资助。"
  },
  生门: {
    door: "生门",
    verse: "生门生生不息方，求财置业最相当。商贾经营获大利，万事如意福绵长。",
    modernAdvice: "求财第一吉门。利于投资、经商、买卖房产、项目启动与求医治病。"
  },
  伤门: {
    door: "伤门",
    verse: "伤门争斗起风波，捕盗索债利事多。经商行船防损伤，婚姻嫁娶起蹉跎。",
    modernAdvice: "利于讨债索赔、捕盗追凶、竞技体育与车辆维修；不宜出行业务、签约合作与医疗手术。"
  },
  杜门: {
    door: "杜门",
    verse: "杜门闭塞隐深处，避难藏形最可依。求官求财皆闭塞，修道参玄泄天机。",
    modernAdvice: "闭塞隐秘之门。利于保密研发、隐蔽防守、闭关修炼与规避风险；不利通商洽谈与公开扩张。"
  },
  景门: {
    door: "景门",
    verse: "景门绚烂主虚华，文书宴乐锦上花。献策求名虽显达，防非防盗起惊嗟。",
    modernAdvice: "火热文采之门。利于宣传造势、考试选拔、文书合同与广告公关；防口舌虚夸与情绪内耗。"
  },
  死门: {
    door: "死门",
    verse: "死门阴煞百事愁，唯有吊丧安葬投。求谋百事难成就，静守安分度春秋。",
    modernAdvice: "终结与寂灭之门。利于丧葬纪念、破产清算、斩断孽缘与处理陈旧遗留；大忌开业与求医。"
  },
  惊门: {
    door: "惊门",
    verse: "惊门震恐起是非，词讼官司惹祸危。捕贼求名当自守，婚姻商贾两相违。",
    modernAdvice: "恐慌与辩论之门。利于法律辩护、侦破质疑与危机演练；不利合同签署、和平洽谈与求财。"
  }
}, Ds = {
  值符: {
    deity: "值符",
    verse: "值符九星之领袖，万恶潜消百福臻。所向之处皆大吉，贵人相助庆无垠。",
    modernAdvice: "八神之首，至尊庇佑。万事遇之均有大贵人提携，格局端正，谋事必成。"
  },
  螣蛇: {
    deity: "螣蛇",
    verse: "螣蛇虚诈并惊疑，怪异梦魂常作祟。口舌缠绵心不定，守正防奸莫自迷。",
    modernAdvice: "主虚惊怪异、反复无常、口舌是非。需防合同诈骗与心理焦虑，以静制动。"
  },
  太阴: {
    deity: "太阴",
    verse: "太阴潜藏护身宁，密谋策划最称情。阴庇贵人多得力，行藏无碍自通亨。",
    modernAdvice: "主隐蔽、阴庇、细致周密。利于幕后策划、保密研发、求助女性贵人与静养。"
  },
  六合: {
    deity: "六合",
    verse: "六合和合百事欢，婚姻合伙共谋安。买卖交涉皆获利，中介调停化险艰。",
    modernAdvice: "主和合、中介、团队、婚姻。利于商业谈判、居间斡旋、签约联姻与资源撮合。"
  },
  白虎: {
    deity: "白虎",
    verse: "白虎威严杀气凝，伤残刑狱祸相仍。行兵捕盗虽得力，百事逢之受折摧。",
    modernAdvice: "主血光伤灾、道路阻碍、凶煞威猛。利于执纪执法与竞技攻坚，余事大忌。"
  },
  玄武: {
    deity: "玄武",
    verse: "玄武盗贼并奸谗，暗中损耗计谋繁。小人暗害须防范，破财遗失莫贪残。",
    modernAdvice: "主暗昧、盗贼、遗失、小人与虚假。需严防信息泄露、欺诈骗局与财务破耗。"
  },
  九地: {
    deity: "九地",
    verse: "九地坤元厚德存，养生蓄锐静如林。利于伏匿安宁事，妄动招尤损福深。",
    modernAdvice: "主稳固、迟缓、蓄势、长久。利于防守、长期投资、买房置地，忌急躁冒进。"
  },
  九天: {
    deity: "九天",
    verse: "九天刚健好扬威，高瞻远瞩展雄飞。乘势直上青云路，广纳名声百事宜。",
    modernAdvice: "主高远、远行、开拓、名气。利于主动出击、长途旅行、跨界扩张与舆论造势。"
  }
};
function Zi(e) {
  const n = e.replace(/星$/, ""), t = [e, `${n}星`].find((a) => Object.hasOwn(Fs, a));
  return t ? Fs[t] : void 0;
}
function Ki(e) {
  const n = e.replace(/门$/, ""), t = [e, `${n}门`].find((a) => Object.hasOwn(Vs, a));
  return t ? Vs[t] : void 0;
}
function Xi({
  zhiFu: e,
  zhiShi: n,
  deities: t,
  stemPairs: a
} = {}) {
  const r = [];
  if (e) {
    const s = Zi(e.trim());
    s && r.push({
      book: "奇门遁甲秘笈大全",
      chapter: "九星篇",
      title: s.star,
      quote: s.verse,
      explanation: `${s.nature} ${s.modernAdvice}`,
      condition: s.star
    });
  }
  if (n) {
    const s = Ki(n.trim());
    s && r.push({
      book: "奇门遁甲秘笈大全",
      chapter: "八门篇",
      title: s.door,
      quote: s.verse,
      explanation: s.modernAdvice,
      condition: s.door
    });
  }
  if (t != null && t.length)
    for (const s of t) {
      const f = s == null ? void 0 : s.trim();
      if (!f || !Object.hasOwn(Ds, f)) continue;
      const j = Ds[f];
      r.push({
        book: "奇门遁甲秘笈大全",
        chapter: "八神篇",
        title: j.deity,
        quote: j.verse,
        explanation: j.modernAdvice,
        condition: j.deity
      });
    }
  if (a != null && a.length)
    for (const s of a) {
      const f = s == null ? void 0 : s.trim();
      if (!f) continue;
      const j = !f.includes("+") && f.length === 2 ? `${f[0]}+${f[1]}` : f, m = Object.hasOwn(Qe, f) ? f : Object.hasOwn(Qe, j) ? j : void 0;
      if (!m) continue;
      const P = Qe[m];
      r.push({
        book: "奇门遁甲",
        chapter: P.category,
        title: `${m}（${P.name}）`,
        quote: P.classicVerse,
        explanation: P.modernMeaning,
        condition: `${m} · ${P.auspice}`
      });
    }
  return Ui(r);
}
function Ee(e, n) {
  var r;
  const a = new RegExp(`${n}[：:]\\s*([^｜|\\n]+)`, "u").exec(e);
  return ((r = a == null ? void 0 : a[1]) == null ? void 0 : r.trim()) || void 0;
}
function nn(e = "") {
  var v;
  const n = e.trim(), t = n.replace(/\n*【(?:求测背景|求测人|现状与已知前提|期望目标与现实限制|补充背景|当前情况|当前状态|已知事实|期望结果|现实限制)】[\s\S]*$/u, "").trim(), a = Ee(n, "性别");
  let r = a === "男" || a === "女" ? a : void 0;
  r || (/(?:我是男|男占|男生|男士|丈夫问)/.test(t) ? r = "男" : /(?:我是女|女占|女生|女士|妻子问)/.test(t) && (r = "女"));
  const s = Ee(n, "出生年");
  let f;
  if (s) {
    const $ = /(\d{4})/.exec(s);
    if ($) {
      const w = Number.parseInt($[1], 10);
      w >= 1900 && w <= 2100 && (f = w);
    }
  } else {
    const $ = /(?:出生于?|生于)\s*((?:19|20)\d{2})\s*年/.exec(t);
    $ && (f = Number.parseInt($[1], 10));
  }
  const j = Ee(n, "所问对象"), m = Ee(n, "当前处境"), P = Ee(n, "关注周期"), b = `${t} ${j != null ? j : ""} ${m != null ? m : ""}`;
  let A = "general", S, k;
  /(失物|丢了|找回|遗失|寻人|走失)/.test(b) ? (A = "lost", S = "lost") : /(官司|词讼|诉讼|纠纷|官非|维权|法院|仲裁)/.test(b) ? (A = "litigation", S = "litigation") : /(出行|旅游|出差|签证|出国|远行|航班|开车|平安回来)/.test(b) ? (A = "travel", S = "travel", k = "travel") : /(家宅|搬家|乔迁|装修|买房|阳宅|居住|房子)/.test(b) ? (A = "house", S = "house") : /(健康|生病|疾病|看病|身体|手术|体检|医|康复)/.test(b) ? (A = "guaishen", S = "health", k = "health") : /(考试|升学|考研|考公|学历|成绩|录取|进修|证书)/.test(b) ? (A = "academic", S = "career", k = "academic") : j === "伴侣对象" || /(感情|婚姻|婚恋|复合|正缘|分手|恋爱|伴侣|对象|暧昧|单身|已婚|桃花|离婚)/.test(b) ? (A = "ganqing", S = "marriage", k = "relationship") : /(财|钱|投资|赚钱|生意|股票|基金|借款|欠款|买卖|收入|收益|发财)/.test(b) ? (A = "caifu", S = "wealth", k = "wealth") : (j === "职场合作方" || /(工作|事业|职场|跳槽|升职|求职|面试|创业|合作|合伙|老板|同事|调岗|换工|在职)/.test(b)) && (A = "shiye", S = "career", k = "career");
  let N, o;
  j === "伴侣对象" || S === "marriage" ? r === "男" ? (N = "妻财", o = "男占婚恋伴侣，依传统取妻财爻为主用神") : r === "女" && (N = "官鬼", o = "女占婚恋伴侣，依传统取官鬼爻为主用神") : j === "家人长辈" ? (N = "父母", o = "所问对象为家人长辈，取父母爻为主用神") : j === "子女晚辈" ? (N = "子孙", o = "所问对象为子女晚辈，取子孙爻为主用神") : j === "职场合作方" ? /(合作|合伙|同事|朋友|竞争|平辈)/.test(t) ? (N = "兄弟", o = "问平级合作或同事竞争，先察兄弟爻与应爻") : (N = "官鬼", o = "问职场管理、上级或官方事务，取官鬼爻为主用神") : A === "academic" ? (N = "父母", o = "问学业考试文书，取父母爻（印星文书）为主用神，兼看官鬼") : S === "health" ? (N = "官鬼", o = "问病症以官鬼为病机、子孙为医药，世爻为本人") : S === "house" ? (N = "父母", o = "问家宅以父母爻主屋宅安稳、子孙主兴旺") : S === "wealth" ? (N = "妻财", o = "求财投资以妻财为主用神、子孙为财源") : S === "career" && (N = "官鬼", o = "求职升迁与官业以官鬼为主用神、父母为文书印信");
  const h = (v = Ee(n, "合盘场景")) != null ? v : Ee(n, "关系定位"), d = h != null ? h : n;
  let q;
  return /(合伙|创业|商业合作|职场|共事|同事|上下级|投资|股东)/.test(d) ? q = "career" : /(亲子|育儿|子女|孩子|教育|养育)/.test(d) ? q = "children" : /(父母|长辈|孝养|照护)/.test(d) ? q = "parents" : /(同胞|手足|兄弟姐妹)/.test(d) ? q = "siblings" : /(友人|朋友|闺蜜|知己|同学|合住)/.test(d) ? q = "friendship" : /(合婚|恋爱|婚恋|夫妻|婚姻|伴侣|前任|复合|对象|磨合)/.test(d) && (q = "marriage"), {
    rawQuestion: n,
    cleanQuestion: t,
    ...r ? { gender: r } : {},
    ...f ? { birthYear: f } : {},
    ...j ? { subjectRole: j } : {},
    ...m ? { lifeStageContext: m } : {},
    ...P ? { timeHorizon: P } : {},
    inferredTopic: A,
    ...S ? { liuyaoCategory: S } : {},
    ...N ? { liuyaoRelative: N, liuyaoRelativeReason: o } : {},
    ...k ? { qimenMatterIntent: k } : {},
    ...q ? { synastryRelationship: q } : {}
  };
}
const he = ["year", "month", "day", "hour"], oi = pi, je = (e) => new Set(e.flatMap(([n, t]) => [n + t, t + n])), Ve = {
  六合: je(["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"]),
  六冲: je(["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"]),
  六害: je(["子未", "丑午", "寅巳", "卯辰", "申亥", "酉戌"]),
  相破: je(["子酉", "丑辰", "寅亥", "卯午", "巳申", "未戌"])
}, Ji = { 天干五合: je(["甲己", "乙庚", "丙辛", "丁壬", "戊癸"]), 天干相冲: je(["甲庚", "乙辛", "丙壬", "丁癸"]) }, eo = [
  { name: "三合局", element: "水", members: "申子辰" },
  { name: "三合局", element: "木", members: "亥卯未" },
  { name: "三合局", element: "火", members: "寅午戌" },
  { name: "三合局", element: "金", members: "巳酉丑" },
  { name: "三会局", element: "木", members: "寅卯辰" },
  { name: "三会局", element: "火", members: "巳午未" },
  { name: "三会局", element: "金", members: "申酉戌" },
  { name: "三会局", element: "水", members: "亥子丑" }
], no = [
  { name: "生地半合", element: "木", members: "卯亥" },
  { name: "墓地半合", element: "木", members: "卯未" },
  { name: "生地半合", element: "火", members: "寅午" },
  { name: "墓地半合", element: "火", members: "午戌" },
  { name: "生地半合", element: "金", members: "巳酉" },
  { name: "墓地半合", element: "金", members: "丑酉" },
  { name: "生地半合", element: "水", members: "子申" },
  { name: "墓地半合", element: "水", members: "子辰" }
], ao = no.map((e) => ({ ...e, pairs: je([e.members]) })), to = ["比肩", "劫财", "正印", "偏印", "食神", "伤官", "正财", "偏财", "正官", "七杀"], so = { 比劫: ["比肩", "劫财"], 印绶: ["正印", "偏印"], 食伤: ["食神", "伤官"], 财才: ["正财", "偏财"], 官杀: ["正官", "七杀"] }, ri = {
  木: { 木: "旺", 火: "相", 土: "死", 金: "囚", 水: "休" },
  火: { 火: "旺", 土: "相", 金: "死", 水: "囚", 木: "休" },
  土: { 土: "旺", 金: "相", 水: "死", 木: "囚", 火: "休" },
  金: { 金: "旺", 水: "相", 木: "死", 火: "囚", 土: "休" },
  水: { 水: "旺", 木: "相", 火: "死", 土: "囚", 金: "休" }
};
function Xo(e) {
  const n = oi[e];
  if (!n) throw new Error(`未知天干：${e}`);
  return n;
}
function Jo(e, n) {
  var a;
  const t = (a = ri[e]) == null ? void 0 : a[n];
  if (!t) throw new Error(`无法确定月令五行状态：${e}/${n}`);
  return t;
}
function io(e, n) {
  return Ve.六冲.has(e + n);
}
const oo = je(["木土", "土水", "水火", "火金", "金木"]);
function ro(e, n) {
  if (e === "子" && n === "卯" || e === "卯" && n === "子") return "无礼之刑";
  if (e !== n && "寅巳申".includes(e) && "寅巳申".includes(n)) return "无恩之刑";
  if (e !== n && "丑戌未".includes(e) && "丑戌未".includes(n)) return "恃势之刑";
  if (e === n && "辰午酉亥".includes(e)) return "自刑";
}
function co(e, n) {
  const t = e.gan + n.gan, a = e.zhi + n.zhi, r = [];
  e.ganZhi === n.ganZhi ? r.push({ name: "同柱伏吟", values: [e.ganZhi, n.ganZhi] }) : (e.gan === n.gan && r.push({ name: "天干同干", values: [...t] }), e.zhi === n.zhi && r.push({ name: "地支同支", values: [...a] })), oo.has(e.stemElement + n.stemElement) && Ve.六冲.has(a) && r.push({ name: "天克地冲", values: [e.ganZhi, n.ganZhi] });
  for (const [f, j] of Object.entries(Ji)) j.has(t) && r.push({ name: f, values: [...t] });
  for (const [f, j] of Object.entries(Ve)) j.has(a) && r.push({ name: f, values: [...a] });
  const s = ro(e.zhi, n.zhi);
  return s && r.push({ name: "相刑", values: [...a], subtype: s }), r;
}
function er(e, n) {
  const t = [];
  for (let m = 0; m < he.length; m++) for (let P = m + 1; P < he.length; P++) {
    const b = he[m], A = he[P], S = e[b].zhi + e[A].zhi;
    for (const k of co(e[b], e[A])) t.push({ ...k, positions: [b, A] });
    for (const k of ao) k.pairs.has(S) && t.push({ name: k.name, element: k.element, positions: [b, A], values: [...S] });
    for (let k = P + 1; k < he.length; k++) {
      const N = he[k], o = [e[b].zhi, e[A].zhi, e[N].zhi], h = new Set(o);
      for (const d of eo) h.size === 3 && [...d.members].every((q) => h.has(q)) && t.push({ name: d.name, element: d.element, positions: [b, A, N], values: o });
    }
  }
  const a = he.map((m) => {
    const { gan: P, stemElement: b, tenGod: A } = e[m], S = he.flatMap((k) => {
      const N = e[k], o = he.filter((h) => h !== k && Ve.六冲.has(N.zhi + e[h].zhi)).map((h) => ({ position: h, branch: e[h].zhi }));
      return N.hiddenStems.flatMap((h, d) => oi[h.stem] === b ? [{
        position: k,
        branch: N.zhi,
        stem: h.stem,
        hiddenIndex: d,
        hiddenRole: ["本气", "中气", "余气"][d],
        kind: h.stem === P ? "本根" : "同气根",
        clashSources: o
      }] : []);
    });
    return {
      position: m,
      stem: P,
      tenGod: m === "day" ? gi(P, P) : A,
      status: S.some((k) => k.kind === "本根") ? "有本根" : S.length ? "有同气根" : "无根",
      sources: S
    };
  }), r = to.map((m) => ({
    tenGod: m,
    visible: he.filter((P) => P !== "day" && e[P].tenGod === m),
    hidden: he.flatMap((P) => e[P].hiddenStems.flatMap((b, A) => b.tenGod === m ? [{ position: P, stem: b.stem, hiddenIndex: A }] : []))
  })), s = Object.entries(so).map(([m, P]) => ({
    family: m,
    members: r.filter((b) => P.includes(b.tenGod)).map((b) => b.tenGod),
    visibleCount: r.filter((b) => P.includes(b.tenGod)).reduce((b, A) => b + A.visible.length, 0),
    hiddenCount: r.filter((b) => P.includes(b.tenGod)).reduce((b, A) => b + A.hidden.length, 0)
  })), f = e.month, j = he.map((m) => ({
    position: m,
    stem: e[m].gan,
    matchesCommander: n === void 0 ? null : e[m].gan === n,
    monthHiddenIndex: f.hiddenStems.findIndex((P) => P.stem === e[m].gan),
    sameElementAsMonthBranch: e[m].stemElement === f.branchElement,
    seasonStatus: ri[f.branchElement][e[m].stemElement],
    rootStatus: a.find((P) => P.position === m).status
  }));
  return {
    relations: t,
    roots: a,
    tenGodDistribution: r,
    tenGodFamilies: s,
    exposedStems: j,
    limitation: "配对和透藏只反映原局结构；是否合化、冲根、作用成立或身强身弱，须另行分析。"
  };
}
const Te = ["year", "month", "day", "hour"], lo = {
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
}, Ls = {
  木火: "木火通明（相生两神）",
  火土: "火土炎燥/相生两神",
  土金: "土金毓秀（相生两神）",
  金水: "金水相涵（相生两神）",
  水木: "水木清华（相生两神）",
  木土: "木土相制（相克两神）",
  土水: "土水相激（相克两神）",
  水火: "水火既济（相克两神）",
  火金: "火金相炼（相克两神）",
  金木: "金木交战（相克两神）"
}, Ws = /* @__PURE__ */ new Set(["庚辰", "庚戌", "壬辰", "戊戌"]), uo = /* @__PURE__ */ new Set(["乙丑", "己巳", "癸酉"]), ho = /* @__PURE__ */ new Set(["甲寅", "丙辰", "戊辰", "庚辰", "壬戌"]), mo = /* @__PURE__ */ new Set(["丁酉", "丁亥", "癸卯", "癸巳"]), po = [
  { day: "癸亥", hour: "癸丑", arched: "子" },
  { day: "癸丑", hour: "癸亥", arched: "子" },
  { day: "丁巳", hour: "丁未", arched: "午" },
  { day: "己未", hour: "己巳", arched: "午" },
  { day: "戊辰", hour: "戊午", arched: "巳" }
], go = [
  { day: "甲申", hour: "甲戌", arched: "酉" },
  { day: "乙未", hour: "乙酉", arched: "申" },
  { day: "甲寅", hour: "甲子", arched: "丑" },
  { day: "戊申", hour: "戊午", arched: "未" },
  { day: "辛丑", hour: "辛卯", arched: "寅" }
];
function fo(e, n) {
  var t, a;
  return (a = (t = Ls[`${e}${n}`]) != null ? t : Ls[`${n}${e}`]) != null ? a : `${e}${n}两神成象`;
}
function $o(e, n) {
  var k, N;
  const t = [], a = Te.map((o) => e[o].zhi), r = Te.map((o) => e[o].gan), s = ["year", "month", "hour"].map((o) => e[o].tenGod), f = e.day.gan, j = e.day.zhi, m = e.day.ganZhi, P = e.hour.ganZhi, b = e.month.zhi, A = (o, h) => Te.some((d) => d !== h && io(e[d].zhi, o));
  {
    const o = /* @__PURE__ */ new Map();
    for (const d of Te)
      o.set(e[d].stemElement, ((k = o.get(e[d].stemElement)) != null ? k : 0) + 1), o.set(e[d].branchElement, ((N = o.get(e[d].branchElement)) != null ? N : 0) + 1);
    const h = [...o.entries()].sort((d, q) => q[1] - d[1]);
    if (h.length === 2 && h[0][1] >= 2 && h[1][1] >= 2) {
      const [d, q] = h[0], [v, $] = h[1], w = $i, I = fi, V = w[d] === v || w[v] === d, X = I[d] === v || I[v] === d, Y = Math.abs(q - $) <= 2, re = fo(d, v), te = [];
      Y || te.push(`两行明字比例偏斜（${d}${q} vs ${v}${$}），须防偏枯`), X && !Y && te.push("相克两神失衡，岁运须防一方受克过甚"), t.push({
        id: "liang-shen-cheng-xiang",
        name: `两神成象格（${re}）`,
        category: "象法格",
        status: Y ? "条件成立" : "候补参考",
        basis: `四柱八字明字纯由${d}（${q}字）与${v}（${$}字）两行构成（${V ? "相生流畅" : "相克制衡"}），无杂气混局`,
        breakingFactors: te,
        guidance: V ? "相生两神宜顺其秀气流通，岁运忌见克泄截断之五行" : "相克两神宜通关调和或维持双方均势，忌一边倒破衡"
      });
    }
  }
  if (Ws.has(m)) {
    const o = Te.filter((v) => Ws.has(e[v].ganZhi)).length, h = [], d = s.some((v) => v === "正官" || v === "七杀"), q = s.some((v) => v === "正财" || v === "偏财");
    m.startsWith("庚") && d && h.push("庚日魁罡透官杀，易损制断锋芒"), m === "壬辰" && q && h.push("壬辰魁罡透财星，须防财破印比气势"), A(j, "day") && h.push(`日支${j}见原局六冲，根基动摇`), t.push({
      id: "kui-gang",
      name: o >= 2 ? `叠见魁罡格（共${o}柱）` : "魁罡格",
      category: "日时外格",
      status: h.length === 0 ? "条件成立" : "成中有破",
      basis: `日柱${m}坐魁罡${o >= 2 ? `，且全盘共见${o}柱魁罡` : ""}；主决断刚毅、掌权立威之象`,
      breakingFactors: h,
      guidance: "魁罡喜身旺成势，忌刑冲破害与岁运再逢冲日支之年"
    });
  }
  if ((f === "甲" || f === "己") && uo.has(P)) {
    const o = r.some((q) => q === "丙" || q === "丁") || a.some((q) => q === "巳" || q === "午"), h = b === "巳" || b === "午", d = [];
    o || d.push("原局不见丙丁巳午火乡制化，金神未得真火锻炼"), a.filter((q) => q === "亥" || q === "子").length >= 2 && d.push("原局水旺克火，须防岁运水乡损制火之力"), t.push({
      id: "jin-shen",
      name: "金神格",
      category: "日时外格",
      status: o ? d.length === 0 ? "条件成立" : "成中有破" : "候补参考",
      basis: `${f}日生于${P}时入古法金神；${h ? "月令见火乡最得真气" : o ? "原局见火制化" : "原局暂缺火制，须待火运引动"}`,
      breakingFactors: d,
      guidance: "《三命通会》云“金神入火乡，富贵天下响”，最喜丙丁巳午火运制化，忌水乡熄火"
    });
  }
  if (ho.has(m)) {
    const o = [];
    A(j, "day") && o.push(`日支${j}受六冲，削弱日德厚重之气`), s.includes("七杀") && o.push("天干透七杀相攻，须有印星或食神转化"), t.push({
      id: "ri-de",
      name: "日德格",
      category: "日时外格",
      status: o.length === 0 ? "条件成立" : "成中有破",
      basis: `日柱${m}为五日德之一，主气度醇厚、逢凶化吉之象`,
      breakingFactors: o,
      guidance: "日德喜身旺印比帮扶，忌刑冲破害与官杀无制"
    });
  }
  if (mo.has(m)) {
    const o = [];
    A(j, "day") && o.push(`日支贵人位（${j}）遭六冲，贵气受损`), s.includes("正官") && s.includes("七杀") && o.push("官杀混杂透干，须取清方显日贵清纯"), t.push({
      id: "ri-gui",
      name: "日贵格",
      category: "日时外格",
      status: o.length === 0 ? "条件成立" : "成中有破",
      basis: `日柱${m}自坐天乙贵人，主为人得体、易得贵人提携`,
      breakingFactors: o,
      guidance: "日贵贵在纯静无冲，喜财官印清透护贵"
    });
  }
  const S = lo[f];
  if (S && e.hour.zhi === S) {
    const o = [];
    s.some((d) => d === "正官" || d === "七杀") && o.push("天干明透官杀，违背“青云得路，不喜官星”之归禄清格条件"), A(S, "hour") && o.push(`时支禄位${S}遭六冲，归禄根基受扰`), a.filter((d) => d === S).length >= 3 && o.push(`地支叠见多${S}禄，禄多反杂需食伤财星泄秀`), t.push({
      id: "ri-lu-gui-shi",
      name: "日禄归时格",
      category: "日时外格",
      status: o.length === 0 ? "条件成立" : "成中有破",
      basis: `${f}日主临官禄位（${S}）落于时支，主晚运归宿得力、自食其力成事`,
      breakingFactors: o,
      guidance: "归禄清格最喜食伤生财、印星护禄，忌官星冲克与时支逢冲"
    });
  }
  for (const o of po)
    if (m === o.day && P === o.hour) {
      const h = [];
      a.includes(o.arched) && h.push(`原局已见${o.arched}字填实，不作暗拱论`), A(o.arched) && h.push(`原局见冲${o.arched}之支，暗拱禄位受冲破`), s.some((d) => d === "正官" || d === "七杀") && h.push("天干透官杀，破暗拱清气"), t.push({
        id: "gong-lu",
        name: `拱禄格（暗拱${o.arched}禄）`,
        category: "暗拱暗冲格",
        status: h.length === 0 ? "条件成立" : "成中有破",
        basis: `日柱${m}配时柱${P}，日时同干夹拱日主禄位${o.arched}`,
        breakingFactors: h,
        guidance: "拱禄最喜虚拱清纯，忌填实、忌冲破拱位、忌官星混杂"
      });
    }
  for (const o of go)
    if (m === o.day && P === o.hour) {
      const h = [];
      a.includes(o.arched) && h.push(`原局已见${o.arched}字填实，不作暗拱论`), A(o.arched) && h.push(`原局见冲${o.arched}之支，暗拱贵位受冲破`), t.push({
        id: "gong-gui",
        name: `拱贵格（暗拱${o.arched}贵）`,
        category: "暗拱暗冲格",
        status: h.length === 0 ? "条件成立" : "成中有破",
        basis: `日柱${m}配时柱${P}，日时夹拱天乙贵人${o.arched}位`,
        breakingFactors: h,
        guidance: "拱贵喜清纯无伤，岁运忌填实冲破与空亡落空"
      });
    }
  if (f === "辛" && P === "戊子") {
    const o = [];
    r.some((h) => h === "丙" || h === "丁") && o.push("天干透丙丁官杀，破暗动朝阳之象"), a.includes("午") && o.push("地支见午冲子，破子水暗合动气"), t.push({
      id: "liu-yin-zhao-yang",
      name: "六阴朝阳格",
      category: "暗拱暗冲格",
      status: o.length === 0 ? "条件成立" : "成中有破",
      basis: "辛金日主配戊子时，以子中癸水暗动合巳中丙火官星",
      breakingFactors: o,
      guidance: "六阴朝阳喜西北金水运助势，忌丙丁午火填实冲子"
    });
  }
  if (f === "庚" && a.includes("申") && a.includes("子") && a.includes("辰")) {
    const o = [];
    (r.some((h) => h === "丙" || h === "丁") || a.some((h) => h === "巳" || h === "午")) && o.push("原局明见丙丁巳午火官杀，破井栏暗冲清局"), t.push({
      id: "jing-lan-cha",
      name: "井栏叉格",
      category: "暗拱暗冲格",
      status: o.length === 0 ? "条件成立" : "成中有破",
      basis: "庚金日主地支全见申子辰三合水局，暗冲寅午戌财官印库",
      breakingFactors: o,
      guidance: "井栏叉喜北方水运与东方木运，忌原局及岁运丙丁巳午填实官杀"
    });
  }
  if (m === "壬辰") {
    const o = a.filter((d) => d === "辰").length, h = a.filter((d) => d === "寅").length;
    if (o >= 2 || o >= 1 && h >= 2) {
      const d = [];
      a.includes("戌") && d.push("地支见戌填实冲辰，破暗冲财官库之象"), r.some((q) => q === "丙" || q === "丁" || q === "戊" || q === "己") && d.push("天干明透财官，须兼论正格取用"), t.push({
        id: "ren-qi-long-bei",
        name: "壬骑龙背格",
        category: "暗拱暗冲格",
        status: d.length === 0 ? "条件成立" : "成中有破",
        basis: `壬辰日且原局地支见${o}辰${h ? `、${h}寅` : ""}，取辰暗冲戌中丁财戊杀之象`,
        breakingFactors: d,
        guidance: "壬骑龙背重地支辰寅相济，忌戌字填实与官杀混杂"
      });
    }
  }
  return t;
}
const bo = ["year", "month", "day", "hour"], _e = { year: "年", month: "月", day: "日", hour: "时" }, Hs = {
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
function yo(e) {
  const n = [];
  for (const t of bo) {
    const a = e[t];
    t !== "day" && n.push({ pos: t, stem: a.gan, tenGod: a.tenGod, visible: !0 });
    for (const r of a.hiddenStems)
      n.push({ pos: t, stem: r.stem, tenGod: r.tenGod, visible: !1 });
  }
  return n;
}
function W(e, n = 3) {
  return e.slice(0, n).map((t) => `${_e[t.pos]}${t.visible ? "干" : "支藏"}${t.stem}(${t.tenGod})`).join("、");
}
function vo(e) {
  var le, ce, ie, T, R, ae;
  const { pillars: n, strength: t, patternOverview: a, ordinaryPattern: r, usefulGod: s } = e, f = yo(n), j = f.filter((G) => G.visible), m = (G, Z = !1) => (Z ? j : f).filter((Q) => G.includes(Q.tenGod)), P = a.pattern, b = r.candidate, A = a.source !== "普通月令取格候选", S = ["身强", "偏强", "极强"].includes(t.status), k = [], N = [], o = m(["正印", "偏印"], !0), h = m(["正印", "偏印"]), d = m(["正财", "偏财"], !0), q = m(["正财", "偏财"]), v = m(["正官"], !0), $ = m(["七杀"], !0), w = m(["食神"], !0), I = m(["伤官"], !0), V = m(["食神", "伤官"], !0), X = m(["比肩", "劫财"], !0);
  if (/曲直格|炎上格|稼穑格|从革格|润下格|专旺格/.test(P) && V.length > 0 && k.push({
    name: `${P}·食伤顺势泄秀`,
    relation: "成格协同",
    evidence: `${W(V)}明透吐秀，承接专旺旺气`,
    condition: "食伤为专旺顺势化神，忌官杀犯旺或重印回克伤尽化神"
  }), (b.includes("伤官") || I.length > 0) && h.length > 0) {
    const G = n.day.hiddenStems[0] && ["正印", "偏印"].includes(n.day.hiddenStems[0].tenGod);
    if (o.length > 0 || G) {
      const Z = o.length > 0 ? W(o) : `日支${n.day.zhi}藏${n.day.hiddenStems[0].stem}(${n.day.hiddenStems[0].tenGod})`;
      k.push({
        name: "伤官佩印",
        relation: b.includes("伤官") ? "成格协同" : "兼格互济",
        evidence: `${I.length ? W(I) : "月令伤官"}配${Z}制伤护身`,
        condition: d.length > 0 ? `原局另透${W(d)}，须防财星坏印而破佩印之功` : "原局无明透财星破印，佩印清纯"
      });
    }
  }
  if ((b.includes("伤官") || b.includes("食神") || V.length > 0) && d.length > 0 && k.push({
    name: I.length > 0 || b.includes("伤官") ? "伤官生财" : "食神生财",
    relation: "兼格互济",
    evidence: `${V.length ? W(V) : b}转生${W(d)}`,
    condition: S ? "身强食伤生财顺畅，忌重印夺食或比劫争财" : "身弱食伤生财易泄耗过度，须见印比助身担财"
  }), (b.includes("七杀") || $.length > 0) && h.length > 0 && (o.length > 0 || ["正印", "偏印"].includes((ce = (le = n.day.hiddenStems[0]) == null ? void 0 : le.tenGod) != null ? ce : ""))) {
    const G = o.length > 0 ? W(o) : `日支${n.day.zhi}藏${n.day.hiddenStems[0].stem}(${n.day.hiddenStems[0].tenGod})`;
    k.push({
      name: "杀印相生",
      relation: b.includes("七杀") ? "成格协同" : "兼格互济",
      evidence: `${$.length ? W($) : "月令七杀"}生${G}，化杀为权`,
      condition: d.length > 0 ? `见${W(d)}，须防贪财坏印而失化杀通路` : "无明财破印，化杀流通"
    });
  }
  if ((b.includes("七杀") || $.length > 0) && (b.includes("食神") || w.length > 0)) {
    const G = m(["偏印"], !0).length > 0;
    k.push({
      name: "食神制杀",
      relation: "成格协同",
      evidence: `${w.length ? W(w) : "月令食神"}制伏${$.length ? W($) : "月令七杀"}`,
      condition: G ? "原局明透偏印，须防枭神夺食而失制杀之功" : "食杀相对无枭夺，制化有力"
    });
  }
  if ((b.includes("财") || d.length > 0) && (b.includes("正官") || v.length > 0) && k.push({
    name: "财旺生官",
    relation: "成格协同",
    evidence: `${d.length ? W(d) : b}生助${v.length ? W(v) : "月令正官"}`,
    condition: I.length > 0 ? "原局见伤官，须防伤官见官破格" : S ? "身足任财官，忌伤官克官" : "身偏弱须印比助身任财官"
  }), (b.includes("正官") || v.length > 0) && o.length > 0 && k.push({
    name: "官印相生",
    relation: "成格协同",
    evidence: `${v.length ? W(v) : "月令正官"}生${W(o)}护身`,
    condition: d.length > 0 ? "官星居中可一定程度通关财印，仍忌重财直破印根" : "官印清纯相生"
  }), (v.length > 0 || b.includes("正官")) && ($.length > 0 || b.includes("七杀"))) {
    let G = "";
    for (const Z of $) {
      const Q = j.find((oe) => oe.pos !== Z.pos && Hs[oe.stem] === Z.stem && ["劫财", "伤官"].includes(oe.tenGod));
      if (Q) {
        G = `${_e[Q.pos]}干${Q.stem}(${Q.tenGod})合${_e[Z.pos]}干${Z.stem}(七杀)，构成「合杀留官」取清`;
        break;
      }
    }
    if (!G)
      for (const Z of v) {
        const Q = j.find((oe) => oe.pos !== Z.pos && Hs[oe.stem] === Z.stem && ["食神", "比肩", "劫财", "伤官"].includes(oe.tenGod));
        if (Q) {
          G = `${_e[Q.pos]}干${Q.stem}(${Q.tenGod})合${_e[Z.pos]}干${Z.stem}(正官)，构成「合官留杀」取清`;
          break;
        }
      }
    G ? k.push({
      name: G.includes("合杀留官") ? "合杀留官取清" : "合官留杀取清",
      relation: "取清救应",
      evidence: G,
      condition: "官杀混杂得合去其一，格局由浊转清"
    }) : N.push({
      conflict: "官杀混杂",
      target: `${W([...v, ...$]) || "正官与七杀并见"}`,
      remedyNeeded: "取合杀留官、食神制杀或印星化杀统一气机",
      rescueStatus: o.length > 0 || w.length > 0 ? "原局明透已救" : h.length > 0 ? "地支暗藏待引" : "原局无救（破格待运补药）",
      evidence: o.length > 0 ? `明透${W(o)}化官杀` : w.length > 0 ? `明透${W(w)}制杀` : "原局未见明透合清或化杀之字"
    });
  }
  const Y = m(["偏印"], !0), re = ((ie = n.month.hiddenStems[0]) == null ? void 0 : ie.tenGod) === "偏印";
  if ((Y.length > 0 || re) && (w.length > 0 || b.includes("食神"))) {
    const G = d.length > 0 ? "原局明透已救" : q.length > 0 ? "地支暗藏待引" : "原局无救（破格待运补药）";
    N.push({
      conflict: "枭神夺食",
      target: `${Y.length ? W(Y) : "月令偏印"}克制${w.length ? W(w) : "月令食神"}`,
      remedyNeeded: "财星（尤喜明透偏财）制枭护食",
      rescueStatus: G,
      evidence: d.length > 0 ? `明透${W(d)}制枭护食` : q.length > 0 ? `仅${W(q, 2)}暗藏未透，救应力弱` : "全盘无财星制枭"
    });
  }
  if ((I.length > 0 || b.includes("伤官")) && (v.length > 0 || b.includes("正官"))) {
    const G = d.length > 0 || o.length > 0;
    N.push({
      conflict: "伤官见官",
      target: `${I.length ? W(I) : "月令伤官"}直克${v.length ? W(v) : "月令正官"}`,
      remedyNeeded: "财星通关（伤官生财、财生官）或印星制伤护官",
      rescueStatus: G ? "原局明透已救" : q.length > 0 || h.length > 0 ? "地支暗藏待引" : "原局无救（破格待运补药）",
      evidence: d.length > 0 ? `明透${W(d)}通关` : o.length > 0 ? `明透${W(o)}制伤护官` : "原局缺明透财印解救"
    });
  }
  const te = ["正印", "偏印"].includes((R = (T = n.month.hiddenStems[0]) == null ? void 0 : T.tenGod) != null ? R : "");
  if (!A && S && o.length >= 2 && te && N.push({
    conflict: "印重成病（母慈灭子/土重埋金类）",
    target: `${W(o)}叠透兼月令印星当权，印重反晦日主`,
    remedyNeeded: "财星破印疏通、食伤泄秀，严忌官杀再生印助病",
    rescueStatus: d.length > 0 || V.length > 0 ? "原局明透已救" : q.length > 0 || m(["食神", "伤官"]).length > 0 ? "地支暗藏待引" : "原局无救（破格待运补药）",
    evidence: d.length > 0 ? `明透${W(d)}疏印` : V.length > 0 ? `明透${W(V)}泄秀` : `仅支藏${W([...q, ...m(["食神", "伤官"])], 2) || "极微"}待岁运引透`
  }), !A && !S && d.length >= 1 && h.length >= 1 && (o.length >= 1 || b.includes("印"))) {
    const G = X.length > 0 || v.length > 0 || $.length > 0;
    N.push({
      conflict: "贪财坏印",
      target: `${W(d)}克损${o.length ? W(o) : "印根"}`,
      remedyNeeded: "比劫制财护印或官杀通关（财生官、官生印）",
      rescueStatus: G ? "原局明透已救" : m(["比肩", "劫财", "正官", "七杀"]).length > 0 ? "地支暗藏待引" : "原局无救（破格待运补药）",
      evidence: X.length > 0 ? `明透${W(X)}护印` : v.length > 0 ? `明透${W(v)}通关` : "原局缺明透比劫或官星护印"
    });
  }
  let ne = "";
  A ? ne = `特殊格「${P}」顺势逻辑优先于常规扶抑；普通月令候选项「${b}」仅作参照，喜忌以顺势护格（${s.favorableWuxing.join("、")}）为纲。` : (((ae = s.tradeoffAnalysis) == null ? void 0 : ae.synthesis) || "").includes("冬夏急候先顾调候") ? ne = `冬夏极候下调候与扶抑存在张力：先顾调候生态底盘，同时配合主格「${b}」与扶抑喜用（${s.favorableWuxing.join("、")}）协调取舍。` : N.some((Z) => Z.rescueStatus !== "原局明透已救") ? ne = `普通格「${b}」存在未全救之破格病灶：取用优先以「病药救应」为第一顺位（喜${s.favorableWuxing.join("、")}），常规扶抑次之。` : ne = `主格「${b}」、旺衰（${t.status}）与调候方向协调一致，以喜用[${s.favorableWuxing.join("、")}]护格流通为主轴。`;
  const me = $o(n);
  return {
    primaryPattern: P,
    primarySource: a.source,
    synergies: k,
    conflictChains: N,
    specialPatterns: me,
    layerPriority: ne
  };
}
function nr(e, n) {
  const t = [
    `主格定位：${e.primaryPattern}（来源：${e.primarySource}）`,
    `层级优先级：${e.layerPriority}`
  ];
  if (e.synergies.length > 0 ? t.push(
    "格局协同与兼带关系：" + e.synergies.map((a) => `「${a.name}」[${a.relation}]（${a.evidence}；成立/维持条件：${a.condition}）`).join("；")
  ) : t.push("格局协同与兼带关系：以单一主格清纯运作，未见显著兼格叠加。"), e.specialPatterns.length > 0) {
    const a = e.specialPatterns.map((r) => {
      const s = r.breakingFactors.length ? `，破格：${r.breakingFactors.join("、")}` : "";
      return n != null && n.compact ? `${r.name}（${r.status}${s}）` : `${r.name}（${r.status}；${r.basis}${s}；要点：${r.guidance}）`;
    });
    t.push(`兼带外象与特格核验：${a.join("；")}。`);
  }
  return e.conflictChains.length > 0 ? t.push(
    "破格因子与救应链：" + e.conflictChains.map((a) => `「${a.conflict}」→ 病灶：${a.target}｜需药：${a.remedyNeeded}｜状态：${a.rescueStatus}（${a.evidence}）`).join("；")
  ) : t.push("破格因子与救应链：原局未见显著破格交战链条，格局气机相对清顺。"), t.join(`
`);
}
const De = 12, So = /* @__PURE__ */ new Set(["庙", "旺"]), ci = ["擎羊", "陀罗", "火星", "铃星"], Fe = ["空亡", "旬空", "天空", "截空", "截路", "截路空亡"], Ue = ["地空", "地劫"], H = "《紫微斗数全书》卷一", ee = "《紫微斗数全书》卷三", Me = (e) => e.endsWith("宫") ? e.slice(0, -1) : e, Ce = (e) => [
  ...e.majorStars,
  ...e.minorStars,
  ...e.adjectiveStars
], z = (e, n) => Ce(e).some((t) => t.name === n), ue = (e, n) => n.every((t) => z(e, t)), we = (e, n) => Ce(e).find((t) => t.name === n), de = (e, n) => n.filter((t) => z(e, t)), Be = (e, n) => Ce(e).filter((t) => !!t.mutagen && n.includes(t.mutagen)), ye = (e) => !!(e != null && e.brightness) && So.has(e.brightness), Ys = (e) => de(e, Fe).length > 0, Qs = (e) => e.some((n) => de(n, ci).length > 0), pe = (e) => [
  ...new Map(e.map((n) => [n.index, n])).values()
], Oe = (e) => pe([
  e.soulPalace,
  ...e.palaces.filter((n) => n.isBodyPalace)
]), ze = (e, n, t) => e.palaceByIndex.get((n.index + t + De) % De), jo = (e, n) => [ze(e, n, -1), ze(e, n, 1)].filter(
  (t) => !!t
), Po = (e, n) => ze(e, n, 6), ve = (e, n) => [0, 4, 8, 6].map((t) => ze(e, n, t)).filter((t) => !!t), Ao = (e, n) => [4, 8].map((t) => ze(e, n, t)).filter((t) => !!t), se = (e, n) => e.find((t) => z(t, n)), Ze = (e, n, t) => se(ve(e, n), t), fe = (e, n, t, a) => {
  const r = jo(e, n);
  return r.length !== 2 ? null : z(r[0], t) && z(r[1], a) || z(r[0], a) && z(r[1], t) ? r : null;
}, ge = (e, n) => {
  const t = Me(n);
  return e.palaces.find((a) => Me(a.name) === t);
}, ko = (e, n) => {
  var t;
  return e.majorStars.length === 1 && ((t = e.majorStars[0]) == null ? void 0 : t.name) === n;
}, Eo = [
  {
    id: "ziwei-tianfu-tonggong",
    name: "紫府同宫",
    kind: "auspicious",
    description: "紫微与天府同坐命宫。",
    source: `${H}·太微赋`,
    quote: "紫府同宫终身福厚。",
    detect: ({ soulPalace: e }) => ue(e, ["紫微", "天府"]) ? { palaces: [e], stars: ["紫微", "天府"], conditions: ["紫微与天府同坐命宫"] } : null
  },
  {
    id: "fu-bi-gong-zhu",
    name: "辅弼拱主",
    kind: "auspicious",
    description: "紫微守命，左辅、右弼从三方四正拱照或前后夹命。",
    source: `${H}·定富贵局`,
    quote: "辅弼拱主，紫微守命二星来拱是也，夹之亦然。",
    detect(e) {
      const { soulPalace: n } = e;
      if (!z(n, "紫微")) return null;
      const t = fe(e, n, "左辅", "右弼");
      if (t)
        return {
          palaces: [n, ...t],
          stars: ["紫微", "左辅", "右弼"],
          conditions: ["紫微守命", "左辅与右弼前后夹命"]
        };
      const a = ve(e, n).filter(
        (f) => f.index !== n.index
      ), r = se(a, "左辅"), s = se(a, "右弼");
      return r && s ? {
        palaces: pe([n, r, s]),
        stars: ["紫微", "左辅", "右弼"],
        conditions: ["紫微守命", "左辅与右弼从命宫三方四正拱照"]
      } : null;
    }
  },
  {
    id: "jun-chen-qing-hui",
    name: "君臣庆会",
    kind: "auspicious",
    description: "紫微、左辅、右弼同守命宫。",
    source: `${H}·定富贵局`,
    quote: "君臣庆会，紫微左右同守命是也，更会相武阴妙上。",
    detect: ({ soulPalace: e }) => ue(e, ["紫微", "左辅", "右弼"]) ? {
      palaces: [e],
      stars: ["紫微", "左辅", "右弼"],
      conditions: ["紫微、左辅、右弼同守命宫"]
    } : null
  },
  {
    id: "zuo-you-jia-ming",
    name: "左右夹命",
    kind: "auspicious",
    description: "左辅、右弼分居命宫相邻两宫。",
    source: `${ee}·左辅右弼`,
    quote: "左右夹命为贵格，如安命在丑宫，左辅在子宫，右弼在寅宫。",
    detect(e) {
      const n = fe(e, e.soulPalace, "左辅", "右弼");
      return n ? {
        palaces: [e.soulPalace, ...n],
        stars: ["左辅", "右弼"],
        conditions: ["左辅、右弼分居命宫相邻两宫"]
      } : null;
    }
  },
  {
    id: "zuo-gui-xiang-gui",
    name: "坐贵向贵",
    kind: "auspicious",
    description: "天魁、天钺一曜坐命，另一曜在对宫。",
    source: `${H}·定富贵局`,
    quote: "坐贵向贵，谓魁钺在命迭相坐拱是也。",
    detect(e) {
      const n = Po(e, e.soulPalace);
      return n && (z(e.soulPalace, "天魁") && z(n, "天钺") || z(e.soulPalace, "天钺") && z(n, "天魁")) ? {
        palaces: [e.soulPalace, n],
        stars: ["天魁", "天钺"],
        conditions: ["天魁、天钺一曜坐命，另一曜在对宫"]
      } : null;
    }
  },
  {
    id: "jian-wen-wu",
    name: "兼文武",
    kind: "auspicious",
    description: "文曲、武曲同坐命宫或身宫。",
    source: `${H}·论兼文武格`,
    quote: "论兼文武格，文曲武曲在身命是也。",
    detect(e) {
      const n = Oe(e).find(
        (t) => ue(t, ["文曲", "武曲"])
      );
      return n ? {
        palaces: [n],
        stars: ["文曲", "武曲"],
        conditions: [
          `文曲、武曲同坐${n.index === e.soulPalace.index ? "命宫" : "身宫"}`
        ]
      } : null;
    }
  },
  {
    id: "liang-chong-hua-gai",
    name: "两重华盖",
    kind: "inauspicious",
    description: "禄存与生年化禄同坐命宫，并见地空或地劫。",
    source: `${H}·定贫贱局`,
    quote: "两重华盖，谓禄存化禄坐命遇空劫是也。",
    detect({ soulPalace: e }) {
      const n = Be(e, ["禄"])[0], t = de(e, Ue);
      return z(e, "禄存") && n && t.length > 0 ? {
        palaces: [e],
        stars: ["禄存", `${n.name}化禄`, ...t],
        conditions: ["禄存与生年化禄同坐命宫", `命宫见${t.join("、")}`]
      } : null;
    }
  },
  {
    id: "yue-lang-tian-men",
    name: "月朗天门",
    kind: "auspicious",
    description: "太阴在亥宫守命。",
    source: `${H}·定富贵局`,
    quote: "月落亥宫，月在亥守命是也，又名月朗天门。",
    detect: ({ soulPalace: e }) => e.earthlyBranch === "亥" && z(e, "太阴") ? { palaces: [e], stars: ["太阴"], conditions: ["太阴在亥宫守命"] } : null
  },
  {
    id: "yue-sheng-cang-hai",
    name: "月生沧海",
    kind: "auspicious",
    description: "太阴在子宫守田宅宫。",
    source: `${H}·定富贵局`,
    quote: "月生沧海，月在子宫守田宅是也。",
    detect(e) {
      const n = ge(e, "田宅");
      return (n == null ? void 0 : n.earthlyBranch) === "子" && z(n, "太阴") ? { palaces: [n], stars: ["太阴"], conditions: ["太阴在子宫守田宅宫"] } : null;
    }
  },
  {
    id: "jin-can-guang-hui",
    name: "金灿光辉",
    kind: "auspicious",
    description: "太阳单守午宫命宫。",
    source: `${H}·定富贵局`,
    quote: "金灿光辉，太阳单守，命在午宫是也。",
    detect: ({ soulPalace: e }) => e.earthlyBranch === "午" && ko(e, "太阳") ? { palaces: [e], stars: ["太阳"], conditions: ["太阳单守午宫命宫"] } : null
  },
  {
    id: "ri-chu-fu-sang",
    name: "日出扶桑",
    kind: "auspicious",
    description: "太阳在卯宫守命宫或官禄宫。",
    source: `${H}·定富贵局`,
    quote: "日出扶桑，日在卯守命是也，守官禄宫亦然。",
    detect(e) {
      const n = [e.soulPalace, ge(e, "官禄")].filter(
        (t) => !!t && t.earthlyBranch === "卯" && z(t, "太阳")
      );
      return n.length ? {
        palaces: n,
        stars: ["太阳"],
        conditions: n.map((t) => `太阳在卯宫守${t.name}`)
      } : null;
    }
  },
  {
    id: "huang-dian-chao-ban",
    name: "皇殿朝班",
    kind: "auspicious",
    description: "太阳与文昌同守官禄宫。",
    source: `${H}·定富贵局`,
    quote: "太陽會文昌於官祿，皇殿朝班，富貴全美。",
    detect(e) {
      const n = ge(e, "官禄");
      return n && ue(n, ["太阳", "文昌"]) ? { palaces: [n], stars: ["太阳", "文昌"], conditions: ["太阳与文昌同守官禄宫"] } : null;
    }
  },
  {
    id: "lu-ma-jiao-chi",
    name: "禄马交驰",
    kind: "auspicious",
    description: "禄存与天马同坐命宫或身宫。",
    source: `${H}·问天马星所主若何`,
    quote: "如身命临之谓之驿马……如与禄存同宫，谓之禄马交驰。",
    detect(e) {
      const n = Oe(e).filter(
        (t) => ue(t, ["禄存", "天马"])
      );
      return n.length ? {
        palaces: n,
        stars: ["禄存", "天马"],
        conditions: n.map(
          (t) => `禄存与天马同坐${t.index === e.soulPalace.index ? "命宫" : "身宫"}`
        )
      } : null;
    }
  },
  {
    id: "cai-lu-jia-ma",
    name: "财禄夹马",
    kind: "auspicious",
    description: "天马守命，武曲与禄存分居命宫相邻两宫。",
    source: `${H}·定富贵局`,
    quote: "财禄夹马，马守命武禄来夹是也，逢生旺尤妙。",
    detect(e) {
      if (!z(e.soulPalace, "天马")) return null;
      const n = fe(e, e.soulPalace, "武曲", "禄存");
      return n ? {
        palaces: [e.soulPalace, ...n],
        stars: ["天马", "武曲", "禄存"],
        conditions: ["天马守命", "武曲与禄存分居命宫相邻两宫"]
      } : null;
    }
  },
  {
    id: "ri-yue-zhao-bi",
    name: "日月照璧",
    kind: "auspicious",
    description: "太阳与太阴同守田宅宫。",
    source: `${H}·定富贵局`,
    quote: "日月照璧，日月临田宅宫是也，喜居墓库。",
    detect(e) {
      const n = ge(e, "田宅");
      return n && ue(n, ["太阳", "太阴"]) ? {
        palaces: [n],
        stars: ["太阳", "太阴"],
        conditions: [
          "太阳与太阴同守田宅宫",
          ...["辰", "戌", "丑", "未"].includes(n.earthlyBranch) ? [`田宅宫在${n.earthlyBranch}，属于古籍所喜墓库`] : []
        ]
      } : null;
    }
  },
  {
    id: "shi-zhong-yin-yu",
    name: "石中隐玉",
    kind: "auspicious",
    description: "巨门在子宫或午宫守命。",
    source: `${H}·论石中隐玉格`,
    quote: "论石中隐玉格，命在子午逢巨门是也。",
    detect: ({ soulPalace: e }) => ["子", "午"].includes(e.earthlyBranch) && z(e, "巨门") ? {
      palaces: [e],
      stars: ["巨门"],
      conditions: [`巨门在${e.earthlyBranch}宫守命`]
    } : null
  },
  {
    id: "zi-fu-jia-ming",
    name: "紫府夹命",
    kind: "auspicious",
    description: "紫微与天府分居命宫相邻两宫。",
    source: `${ee}·紫微`,
    quote: "紫府夹命为贵格。",
    detect(e) {
      const n = fe(e, e.soulPalace, "紫微", "天府");
      return n ? {
        palaces: [e.soulPalace, ...n],
        stars: ["紫微", "天府"],
        conditions: ["紫微与天府分居命宫相邻两宫"]
      } : null;
    }
  },
  {
    id: "ji-yue-tong-liang",
    name: "机月同梁",
    kind: "neutral",
    description: "命在寅或申，命宫三方四正齐见天机、太阴、天同、天梁。",
    source: `${ee}·天机`,
    quote: "机月同梁作吏人，命在寅申方论，加吉不论，无吉无杀亦是平常人，凶杀空劫化忌为下格。",
    detect(e) {
      if (!["寅", "申"].includes(e.soulPalace.earthlyBranch)) return null;
      const n = ["天机", "太阴", "天同", "天梁"], t = n.map(
        (a) => Ze(e, e.soulPalace, a)
      );
      return t.every((a) => !!a) ? {
        palaces: pe([e.soulPalace, ...t]),
        stars: n,
        conditions: [
          `命宫在${e.soulPalace.earthlyBranch}宫`,
          "命宫三方四正齐见天机、太阴、天同、天梁"
        ]
      } : null;
    }
  },
  {
    id: "fu-xiang-chao-yuan",
    name: "府相朝垣",
    kind: "auspicious",
    description: "命在寅或申，财帛与官禄宫分别见天府、天相。",
    source: `${ee}·天府`,
    quote: "府相朝垣千锺食禄，命寅申，府相在财帛宫，禄官朝者，上格别宫次之。",
    detect(e) {
      if (!["寅", "申"].includes(e.soulPalace.earthlyBranch)) return null;
      const n = ge(e, "财帛"), t = ge(e, "官禄");
      return !n || !t ? null : z(n, "天府") && z(t, "天相") || z(n, "天相") && z(t, "天府") ? {
        palaces: [e.soulPalace, n, t],
        stars: ["天府", "天相"],
        conditions: [
          `命宫在${e.soulPalace.earthlyBranch}宫`,
          "天府、天相分别坐财帛宫与官禄宫"
        ]
      } : null;
    }
  },
  {
    id: "kui-yue-jia-ming",
    name: "魁钺夹命",
    kind: "auspicious",
    description: "天魁、天钺分居命宫相邻两宫。",
    source: `${ee}·魁钺`,
    quote: "魁钺夹命为奇格，如命安在辰宫，魁在卯，钺在巳宫是也。",
    detect(e) {
      const n = fe(e, e.soulPalace, "天魁", "天钺");
      return n ? {
        palaces: [e.soulPalace, ...n],
        stars: ["天魁", "天钺"],
        conditions: ["天魁、天钺分居命宫相邻两宫"]
      } : null;
    }
  },
  {
    id: "yu-xiu-tian-xiang",
    name: "玉袖天香",
    kind: "auspicious",
    description: "文昌与文曲同守福德宫。",
    source: `${ee}·文昌文曲`,
    quote: "昌曲吉星居福德谓之玉袖天香，更得紫微，居午宫妙。",
    detect(e) {
      const n = ge(e, "福德");
      return n && ue(n, ["文昌", "文曲"]) ? {
        palaces: [n],
        stars: ["文昌", "文曲", ...de(n, ["紫微"])],
        conditions: [
          "文昌与文曲同守福德宫",
          ...z(n, "紫微") ? ["福德宫同时见紫微加强条件"] : []
        ]
      } : null;
    }
  },
  {
    id: "chan-gong-zhe-gui",
    name: "蟾宫折桂",
    kind: "auspicious",
    description: "太阴与文昌或文曲同守夫妻宫。",
    source: `${ee}·太阴`,
    quote: "太阴同文曲于妻宫蟾宫折桂，文昌同亦然。",
    detect(e) {
      const n = ge(e, "夫妻"), t = n ? de(n, ["文昌", "文曲"]) : [];
      return n && z(n, "太阴") && t.length > 0 ? {
        palaces: [n],
        stars: ["太阴", ...t],
        conditions: [`太阴与${t.join("、")}同守夫妻宫`]
      } : null;
    }
  },
  {
    id: "ri-yue-bing-ming",
    name: "日月并明",
    kind: "auspicious",
    description: "太阳、太阴在命宫三方四正会照且均为庙或旺。",
    source: `${ee}·太阳太阴拱照`,
    quote: "日月守命不如照合并明。",
    detect(e) {
      const n = ve(e, e.soulPalace), t = se(n, "太阳"), a = se(n, "太阴");
      return t && a && ye(we(t, "太阳")) && ye(we(a, "太阴")) ? {
        palaces: pe([e.soulPalace, t, a]),
        stars: ["太阳", "太阴"],
        conditions: ["太阳、太阴在命宫三方四正会照", "太阳与太阴亮度均为庙或旺"]
      } : null;
    }
  },
  {
    id: "zuo-you-chao-yuan",
    name: "左右朝垣",
    kind: "auspicious",
    description: "左辅、右弼分别从命宫三方来会。",
    source: `${H}·论左右朝垣格`,
    quote: "论左右朝垣格：天星左右最高明，若在三方禄位兴。",
    detect(e) {
      const n = ve(e, e.soulPalace).filter(
        (r) => r.index !== e.soulPalace.index
      ), t = se(n, "左辅"), a = se(n, "右弼");
      return t && a ? {
        palaces: pe([e.soulPalace, t, a]),
        stars: ["左辅", "右弼"],
        conditions: ["左辅、右弼分别从命宫三方会照"]
      } : null;
    }
  },
  {
    id: "wen-xing-chao-ming",
    name: "文星朝命",
    kind: "auspicious",
    description: "文昌与文曲同守命宫。",
    source: `${H}·论文星朝命格`,
    quote: "文昌文曲最荣华，值此须生富贵家，更得三方祥曜拱，却如锦上又添花。",
    detect: ({ soulPalace: e }) => ue(e, ["文昌", "文曲"]) ? { palaces: [e], stars: ["文昌", "文曲"], conditions: ["文昌与文曲同守命宫"] } : null
  },
  {
    id: "dui-mian-chao-dou",
    name: "对面朝斗",
    kind: "auspicious",
    description: "迁移宫位于子或午宫并见禄存。",
    source: `${H}·论对面朝斗格`,
    quote: "论对面朝斗格，子午宫逢禄存是也；禄有对面在迁移。",
    detect(e) {
      const n = ge(e, "迁移");
      return n && ["子", "午"].includes(n.earthlyBranch) && z(n, "禄存") ? {
        palaces: [e.soulPalace, n],
        stars: ["禄存"],
        conditions: [`禄存在${n.earthlyBranch}宫守迁移，对照命宫`]
      } : null;
    }
  },
  {
    id: "ri-yue-jia-cai",
    name: "日月夹财",
    kind: "auspicious",
    description: "武曲守命宫或财帛宫，太阳、太阴分居该宫相邻两宫。",
    source: `${H}·定富局`,
    quote: "日月夹财，武守命日月来夹是也，财帛宫亦然。",
    detect(e) {
      for (const n of ["命", "财帛"]) {
        const t = ge(e, n);
        if (!t || !z(t, "武曲")) continue;
        const a = fe(e, t, "太阳", "太阴");
        if (a)
          return {
            palaces: [t, ...a],
            stars: ["武曲", "太阳", "太阴"],
            conditions: [`武曲守${t.name}`, "太阳、太阴分居该宫相邻两宫"]
          };
      }
      return null;
    }
  },
  {
    id: "qi-sha-chao-dou",
    name: "七杀朝斗",
    kind: "auspicious",
    description: "七杀在寅、申、子或午宫守命。",
    source: `${ee}·七杀`,
    quote: "七杀寅申子午一生爵禄荣昌，为七杀朝斗格。",
    detect: ({ soulPalace: e }) => ["寅", "申", "子", "午"].includes(e.earthlyBranch) && z(e, "七杀") ? {
      palaces: [e],
      stars: ["七杀"],
      conditions: [`七杀在${e.earthlyBranch}宫守命`]
    } : null
  },
  {
    id: "tan-huo-xiang-feng",
    name: "贪火相逢",
    kind: "auspicious",
    description: "贪狼与火星同守命宫，且两曜均为庙或旺。",
    source: `${H}·定贵局`,
    quote: "贪火相逢，谓二星守命同居庙旺是也。",
    detect: ({ soulPalace: e }) => ye(we(e, "贪狼")) && ye(we(e, "火星")) ? {
      palaces: [e],
      stars: ["贪狼", "火星"],
      conditions: ["贪狼与火星同守命宫", "贪狼、火星亮度均为庙或旺"]
    } : null
  },
  {
    id: "wu-qu-shou-yuan",
    name: "武曲守垣",
    kind: "auspicious",
    description: "武曲在卯宫守命。",
    source: `${H}·定贵局`,
    quote: "武曲守垣，武守命卯宫是也，余不是。",
    detect: ({ soulPalace: e }) => e.earthlyBranch === "卯" && z(e, "武曲") ? { palaces: [e], stars: ["武曲"], conditions: ["武曲在卯宫守命"] } : null
  },
  {
    id: "quan-lu-sheng-feng",
    name: "权禄生逢",
    kind: "auspicious",
    description: "生年化权、生年化禄同守命宫，且两颗化曜均为庙或旺。",
    source: `${H}·定贵局`,
    quote: "权禄生逢，二星守命庙旺是也，陷不是。",
    detect({ soulPalace: e }) {
      const n = Be(e, ["权"]).find(ye), t = Be(e, ["禄"]).find(ye);
      return n && t ? {
        palaces: [e],
        stars: [`${n.name}化权`, `${t.name}化禄`],
        conditions: ["生年化权、生年化禄同守命宫", "两颗化曜亮度均为庙或旺"]
      } : null;
    }
  },
  {
    id: "xing-qiu-jia-yin",
    name: "刑囚夹印",
    kind: "neutral",
    description: "天刑、廉贞同临命宫或身宫。",
    source: `${H}·定贵局`,
    quote: "刑囚夹印，天刑廉贞同临身命主武勇之人。",
    detect(e) {
      const n = Oe(e).find(
        (t) => ue(t, ["天刑", "廉贞"])
      );
      return n ? {
        palaces: [n],
        stars: ["天刑", "廉贞"],
        conditions: [
          `天刑、廉贞同临${n.index === e.soulPalace.index ? "命宫" : "身宫"}`
        ]
      } : null;
    }
  },
  {
    id: "xiong-su-chao-yuan",
    name: "雄宿朝元",
    kind: "auspicious",
    description: "廉贞在申或未宫守命，命宫不见羊陀火铃。",
    source: `${ee}·廉贞`,
    quote: "廉贞申未宫无杀富贵声扬播远名，雄宿朝元格，加杀平常。",
    detect: ({ soulPalace: e }) => ["申", "未"].includes(e.earthlyBranch) && z(e, "廉贞") && !Qs([e]) ? {
      palaces: [e],
      stars: ["廉贞"],
      conditions: [`廉贞在${e.earthlyBranch}宫守命`, "命宫不见羊陀火铃"]
    } : null
  },
  {
    id: "po-jun-zi-wu",
    name: "破军子午",
    kind: "auspicious",
    description: "破军在子或午宫守命，命宫不见羊陀火铃。",
    source: `${ee}·破军`,
    quote: "破军子午宫无杀官资清显至三公。",
    detect: ({ soulPalace: e }) => ["子", "午"].includes(e.earthlyBranch) && z(e, "破军") && !Qs([e]) ? {
      palaces: [e],
      stars: ["破军"],
      conditions: [`破军在${e.earthlyBranch}宫守命`, "命宫不见羊陀火铃"]
    } : null
  },
  {
    id: "sheng-bu-feng-shi",
    name: "生不逢时",
    kind: "inauspicious",
    description: "廉贞守命，命宫同时坐空亡类星曜。",
    source: `${H}·定贫贱局`,
    quote: "生不逢时，命坐空亡逢廉贞是也。",
    detect({ soulPalace: e }) {
      const n = de(e, Fe);
      return z(e, "廉贞") && n.length > 0 ? {
        palaces: [e],
        stars: ["廉贞", ...n],
        conditions: [`廉贞守命并同见${n.join("、")}`]
      } : null;
    }
  },
  {
    id: "lu-feng-liang-sha",
    name: "禄逢两杀",
    kind: "inauspicious",
    description: "命宫三方四正内，禄存与空亡及地空或地劫同宫。",
    source: `${H}·定贫贱局`,
    quote: "禄逢两杀，禄坐空亡又逢空劫杀星是也。",
    detect(e) {
      const n = ve(e, e.soulPalace).find(
        (r) => z(r, "禄存") && Ys(r) && de(r, Ue).length > 0
      );
      if (!n) return null;
      const t = de(n, Fe), a = de(n, Ue);
      return {
        palaces: [n],
        stars: ["禄存", ...t, ...a],
        conditions: [`禄存与${t.join("、")}及${a.join("、")}同宫`]
      };
    }
  },
  {
    id: "ma-luo-kong-wang",
    name: "马落空亡",
    kind: "inauspicious",
    description: "命宫三方四正内，天马与空亡类星曜同宫。",
    source: `${H}·定贫贱局`,
    quote: "马落空亡，马既落亡虽禄冲会无用主奔波。",
    detect(e) {
      const n = ve(e, e.soulPalace).find(
        (a) => z(a, "天马") && Ys(a)
      );
      if (!n) return null;
      const t = de(n, Fe);
      return {
        palaces: [n],
        stars: ["天马", ...t],
        conditions: [`天马与${t.join("、")}同宫`]
      };
    }
  },
  {
    id: "ri-yue-cang-hui",
    name: "日月藏辉",
    kind: "inauspicious",
    description: "太阳在戌、太阴在辰形成反背，并在命宫三方四正再见巨门。",
    source: `${H}·定贫贱局`,
    quote: "日月藏辉，日月反背又逢巨暗是也。",
    detect(e) {
      const n = ve(e, e.soulPalace), t = n.find(
        (s) => s.earthlyBranch === "戌" && z(s, "太阳")
      ), a = n.find(
        (s) => s.earthlyBranch === "辰" && z(s, "太阴")
      ), r = se(n, "巨门");
      return t && a && r ? {
        palaces: pe([e.soulPalace, t, a, r]),
        stars: ["太阳", "太阴", "巨门"],
        conditions: ["太阳在戌、太阴在辰形成反背", "命宫三方四正再见巨门"]
      } : null;
    }
  },
  {
    id: "cai-yu-qiu-chou",
    name: "财与囚仇",
    kind: "inauspicious",
    description: "武曲、廉贞分守命宫与身宫。",
    source: `${H}·定贫贱局`,
    quote: "财与囚仇，武贞同守身命是也。",
    detect(e) {
      const n = e.palaces.find((a) => a.isBodyPalace);
      return !n || n.index === e.soulPalace.index ? null : z(e.soulPalace, "武曲") && z(n, "廉贞") || z(e.soulPalace, "廉贞") && z(n, "武曲") ? {
        palaces: [e.soulPalace, n],
        stars: ["武曲", "廉贞"],
        conditions: ["武曲、廉贞分守命宫与身宫"]
      } : null;
    }
  },
  {
    id: "yi-sheng-gu-pin",
    name: "一生孤贫",
    kind: "inauspicious",
    description: "破军以“陷”亮度守命。",
    source: `${H}·定贫贱局`,
    quote: "一生孤贫，谓破守命星陷地是也。",
    detect: ({ soulPalace: e }) => {
      var n;
      return ((n = we(e, "破军")) == null ? void 0 : n.brightness) === "陷" ? { palaces: [e], stars: ["破军"], conditions: ["破军以“陷”亮度守命"] } : null;
    }
  },
  {
    id: "jun-zi-zai-ye",
    name: "君子在野",
    kind: "inauspicious",
    description: "命宫或身宫有羊陀火铃之一以“陷”亮度坐守。",
    source: `${H}·定贫贱局`,
    quote: "君子在野，谓四杀守身命而言临陷地是也。",
    detect(e) {
      const n = (r) => ci.includes(r.name) && r.brightness === "陷", t = Oe(e).find(
        (r) => Ce(r).some(n)
      );
      if (!t) return null;
      const a = Ce(t).filter(n).map((r) => r.name);
      return {
        palaces: [t],
        stars: a,
        conditions: [`${a.join("、")}以“陷”亮度守${t.name}`]
      };
    }
  },
  {
    id: "yang-tuo-jia-ji",
    name: "羊陀夹忌",
    kind: "inauspicious",
    description: "生年化忌坐命，擎羊、陀罗分居命宫相邻两宫。",
    source: `${ee}·擎羊`,
    quote: "羊陀夹忌为败局，假如安命在申宫，又逢忌星，羊在酉陀在未夹之。",
    detect(e) {
      const n = Be(e.soulPalace, ["忌"]);
      if (n.length === 0) return null;
      const t = fe(e, e.soulPalace, "擎羊", "陀罗");
      return t ? {
        palaces: [e.soulPalace, ...t],
        stars: [...n.map((a) => `${a.name}化忌`), "擎羊", "陀罗"],
        conditions: [
          `${n.map((a) => `${a.name}生年化忌`).join("、")}坐命宫`,
          "擎羊、陀罗分居命宫相邻两宫"
        ]
      } : null;
    }
  },
  {
    id: "huo-ling-jia-ming",
    name: "火铃夹命",
    kind: "inauspicious",
    description: "火星、铃星分居命宫相邻两宫。",
    source: `${ee}·火星铃星`,
    quote: "火铃夹命为败局，如命安寅申，火星在丑，铃星在卯。吉多尚可。",
    detect(e) {
      const n = fe(e, e.soulPalace, "火星", "铃星");
      return n ? {
        palaces: [e.soulPalace, ...n],
        stars: ["火星", "铃星"],
        conditions: ["火星、铃星分居命宫相邻两宫"]
      } : null;
    }
  },
  {
    id: "kong-jie-jia-ming",
    name: "空劫夹命",
    kind: "inauspicious",
    description: "地空、地劫分居命宫相邻两宫。",
    source: `${ee}·劫空`,
    quote: "劫空夹命为败局。",
    detect(e) {
      const n = fe(e, e.soulPalace, "地空", "地劫");
      return n ? {
        palaces: [e.soulPalace, ...n],
        stars: ["地空", "地劫"],
        conditions: ["地空、地劫分居命宫相邻两宫"]
      } : null;
    }
  },
  {
    id: "fan-shui-tao-hua",
    name: "泛水桃花",
    kind: "neutral",
    description: "贪狼在亥或子宫守命，并同见擎羊或陀罗。",
    source: `${ee}·贪狼`,
    quote: "贪遇羊陀居亥子名为泛水桃花，有吉曜则吉。",
    detect({ soulPalace: e }) {
      const n = de(e, ["擎羊", "陀罗"]);
      return ["亥", "子"].includes(e.earthlyBranch) && z(e, "贪狼") && n.length > 0 ? {
        palaces: [e],
        stars: ["贪狼", ...n],
        conditions: [
          `贪狼在${e.earthlyBranch}宫守命`,
          `命宫同见${n.join("、")}`
        ]
      } : null;
    }
  },
  {
    id: "shui-cheng-gui-e",
    name: "水澄桂萼",
    kind: "auspicious",
    description: "太阴在子宫守命。",
    source: `${H}·太微赋`,
    quote: "太阴居子，号曰水澄桂萼。",
    detect: ({ soulPalace: e }) => e.earthlyBranch === "子" && z(e, "太阴") ? { palaces: [e], stars: ["太阴"], conditions: ["太阴在子宫守命"] } : null
  },
  {
    id: "tian-liang-ju-wu",
    name: "天梁居午",
    kind: "auspicious",
    description: "天梁在午宫守命。",
    source: `${ee}·天梁`,
    quote: "天梁居午位官资清显朝堂。",
    detect: ({ soulPalace: e }) => e.earthlyBranch === "午" && z(e, "天梁") ? { palaces: [e], stars: ["天梁"], conditions: ["天梁在午宫守命"] } : null
  },
  {
    id: "liang-chang-miao-wang",
    name: "梁昌庙旺",
    kind: "auspicious",
    description: "天梁、文昌同守命宫且均为庙或旺。",
    source: `${ee}·天梁`,
    quote: "天梁文昌居庙旺位至台纲。",
    detect: ({ soulPalace: e }) => ye(we(e, "天梁")) && ye(we(e, "文昌")) ? {
      palaces: [e],
      stars: ["天梁", "文昌"],
      conditions: ["天梁、文昌同守命宫", "天梁、文昌亮度均为庙或旺"]
    } : null
  },
  {
    id: "yang-liang-chang-lu",
    name: "阳梁昌禄",
    kind: "auspicious",
    description: "命宫三方四正齐见太阳、天梁、文昌、禄存。",
    source: `${ee}·天梁`,
    quote: "天梁太阳昌禄会胪传第一名。",
    detect(e) {
      const n = ["太阳", "天梁", "文昌", "禄存"], t = n.map(
        (a) => Ze(e, e.soulPalace, a)
      );
      return t.every((a) => !!a) ? {
        palaces: pe([e.soulPalace, ...t]),
        stars: n,
        conditions: ["命宫三方四正齐见太阳、天梁、文昌、禄存"]
      } : null;
    }
  },
  {
    id: "ju-ri-tong-gong",
    name: "巨日同宫",
    kind: "auspicious",
    description: "巨门、太阳同守命宫。",
    source: `${H}·斗数骨髓赋`,
    quote: "巨日同宫官封三代。",
    detect: ({ soulPalace: e }) => ue(e, ["巨门", "太阳"]) ? { palaces: [e], stars: ["巨门", "太阳"], conditions: ["巨门、太阳同守命宫"] } : null
  },
  {
    id: "ju-huo-qing-yang",
    name: "巨火擎羊",
    kind: "inauspicious",
    description: "巨门守命，命宫三方四正齐见火星、擎羊、陀罗。",
    source: `${ee}·巨门`,
    quote: "巨火擎羊陀逢恶曜防缢死投河。",
    detect(e) {
      if (!z(e.soulPalace, "巨门")) return null;
      const n = ["火星", "擎羊", "陀罗"], t = n.map(
        (a) => Ze(e, e.soulPalace, a)
      );
      return t.every((a) => !!a) ? {
        palaces: pe([e.soulPalace, ...t]),
        stars: ["巨门", ...n],
        conditions: ["巨门守命", "命宫三方四正齐见火星、擎羊、陀罗"]
      } : null;
    }
  },
  {
    id: "wu-tan-tong-xing",
    name: "武贪同行",
    kind: "neutral",
    description: "武曲、贪狼同守命宫。",
    source: `${H}·斗数骨髓赋`,
    quote: "贪武同行威镇边夷。",
    detect: ({ soulPalace: e }) => ue(e, ["武曲", "贪狼"]) ? { palaces: [e], stars: ["武曲", "贪狼"], conditions: ["武曲、贪狼同守命宫"] } : null
  },
  {
    id: "huo-gui",
    name: "火贵格",
    kind: "auspicious",
    description: "贪狼、火星从命宫或身宫同一组三方会照，且该组三方不见羊陀铃。",
    source: `${H}·论火贵格`,
    quote: "论贪狼遇火名为火贵格，三合照身命是也；三方倘若无凶杀。",
    detect(e) {
      for (const n of Oe(e)) {
        const t = Ao(e, n), a = se(t, "贪狼"), r = se(t, "火星"), s = [n, ...t].flatMap(
          (f) => de(f, ["擎羊", "陀罗", "铃星"])
        );
        if (a && r && s.length === 0) {
          const f = n.index === e.soulPalace.index ? "命宫" : `身宫（${n.name}）`;
          return {
            palaces: pe([n, a, r]),
            stars: ["贪狼", "火星"],
            conditions: [
              `贪狼、火星从${f}同一组三方会照`,
              `${f}三个会照宫位不见擎羊、陀罗、铃星`
            ]
          };
        }
      }
      return null;
    }
  },
  {
    id: "feng-liu-cai-zhang",
    name: "风流彩杖",
    kind: "inauspicious",
    description: "贪狼、陀罗同守寅宫命宫。",
    source: `${ee}·贪狼`,
    quote: "贪狼陀罗在寅宫号曰风流彩杖。",
    detect: ({ soulPalace: e }) => e.earthlyBranch === "寅" && ue(e, ["贪狼", "陀罗"]) ? { palaces: [e], stars: ["贪狼", "陀罗"], conditions: ["贪狼、陀罗同守寅宫命宫"] } : null
  },
  {
    id: "ju-ji-ju-mao",
    name: "巨机居卯",
    kind: "auspicious",
    description: "巨门、天机同守卯宫命宫，生年天干为乙、辛、己或丙。",
    source: `${ee}·巨门`,
    quote: "巨机居卯乙辛己丙至公卿，甲人平常。",
    canEvaluate: (e) => !!e.birthYearHeavenlyStem,
    detect: (e) => e.soulPalace.earthlyBranch === "卯" && ue(e.soulPalace, ["巨门", "天机"]) && e.birthYearHeavenlyStem && ["乙", "辛", "己", "丙"].includes(e.birthYearHeavenlyStem) ? {
      palaces: [e.soulPalace],
      stars: ["巨门", "天机"],
      conditions: ["巨门、天机同守卯宫命宫", `生年天干为${e.birthYearHeavenlyStem}`]
    } : null
  }
];
function li(e) {
  if (!Array.isArray(e) || e.length !== De)
    throw new Error("紫微格局检测需要完整 12 宫数据。");
  const n = /* @__PURE__ */ new Set();
  let t = 0;
  for (const a of e) {
    if (!Number.isInteger(a == null ? void 0 : a.index) || a.index < 0 || a.index >= De || n.has(a.index))
      throw new Error("紫微格局检测宫位索引无效或重复。");
    n.add(a.index), Me(a.name) === "命" && (t += 1);
  }
  if (t !== 1)
    throw new Error("紫微格局检测必须且只能包含一个命宫。");
}
function ar(e, n) {
  li(e);
  const t = e.find((r) => Me(r.name) === "命"), a = {
    palaces: e,
    palaceByIndex: new Map(e.map((r) => [r.index, r])),
    soulPalace: t,
    birthYearHeavenlyStem: n
  };
  return Eo.flatMap((r) => {
    if (r.canEvaluate && !r.canEvaluate(a)) return [];
    const s = r.detect(a);
    return s ? [
      {
        id: r.id,
        name: r.name,
        kind: r.kind,
        description: r.description,
        palaces: pe(s.palaces).map((f) => f.name),
        stars: [...new Set(s.stars)],
        conditions: s.conditions,
        source: r.source,
        quote: r.quote
      }
    ] : [];
  });
}
const wo = {
  auspicious: "吉格",
  inauspicious: "凶格",
  neutral: "中性"
};
function tr(e) {
  return e.length === 0 ? "未命中已登记本命格局（仅评估已校勘可复算规则，未命中不代表无其他传统格局）。" : e.map(
    (n) => `${n.name}（${wo[n.kind]}）：${n.conditions.join("；")}［${n.palaces.join("、")}］`
  ).join(`
`);
}
const Us = /* @__PURE__ */ new Set(["tan-huo-xiang-feng", "huo-gui"]), No = ["地空", "地劫", "擎羊", "陀罗", "火星", "铃星"], Mo = ["禄存", "左辅", "右弼", "天魁", "天钺"];
function Ke(e, n) {
  return Be(e, n).map(
    (t) => `${e.name}${t.name}化${t.mutagen}`
  );
}
function qe(e, n) {
  const t = [];
  for (const a of e)
    for (const r of n)
      z(a, r) && t.push(`${a.name}${r}`);
  return t;
}
function ui(e, n) {
  li(e);
  const t = e.find((T) => Me(T.name) === "命"), a = {
    palaceByIndex: new Map(e.map((T) => [T.index, T]))
  }, r = new Map(
    e.map((T) => [Me(T.name), T])
  ), s = ve(a, t), f = n.filter((T) => T.kind === "auspicious"), j = n.filter((T) => T.kind === "inauspicious"), m = [];
  f.length >= 2 && m.push(`多吉格并见：${f.map((T) => T.name).join(" + ")}`);
  const P = qe(s, ["禄存"]), b = s.flatMap((T) => Ke(T, ["禄"])), A = s.flatMap((T) => Ke(T, ["权"])), S = s.flatMap((T) => Ke(T, ["科"])), k = qe(s, ["左辅", "右弼"]), N = qe(s, ["文昌", "文曲"]), o = qe(s, ["天魁", "天钺"]), h = [];
  P.length > 0 && b.length > 0 && h.push(`双禄会照（${[...P, ...b].join("、")}）`), se(s, "左辅") && se(s, "右弼") && h.push(`辅弼齐会（${k.join("、")}）`), se(s, "文昌") && se(s, "文曲") && h.push(`昌曲齐会（${N.join("、")}）`), se(s, "天魁") && se(s, "天钺") && h.push(`魁钺齐会（${o.join("、")}）`);
  const d = [...b, ...A, ...S], q = [b.length > 0, A.length > 0, S.length > 0].filter(Boolean).length;
  q === 3 ? h.push(`三奇加会（${d.join("、")}）`) : q === 2 && h.push(`双吉化会照（${d.join("、")}）`);
  const v = !!se(s, "七杀") && !!se(s, "破军") && !!se(s, "贪狼"), $ = n.filter((T) => Us.has(T.id)), w = [...P, ...b, ...A, ...k];
  $.length > 0 && w.length > 0 && m.push(
    `${$.map((T) => T.name).join("、")}叠见${w.join("、")}，爆发力与承接力协同增强`
  ), v && w.length > 0 && m.push(
    `命宫三方四正成杀破狼架构并叠见${w.join("、")}，动局得禄权辅弼增力`
  ), f.length > 0 && h.length > 0 && m.push(`命宫三方四正协同增力：${h.join("；")}`);
  const I = [], V = [
    { stars: ["地空", "地劫"], label: "空劫夹命" },
    { stars: ["擎羊", "陀罗"], label: "羊陀夹命" },
    { stars: ["火星", "铃星"], label: "火铃夹命" }
  ], X = [];
  for (const T of V) {
    const R = fe(a, t, T.stars[0], T.stars[1]);
    R && X.push(
      `邻宫${T.label}（${R.map((ae) => ae.name).join("、")}）`
    );
  }
  for (const T of f) {
    const R = pe(
      T.palaces.map((Q) => r.get(Me(Q))).filter((Q) => !!Q)
    ), ae = Us.has(T.id), G = [];
    for (const Q of R) {
      const oe = de(Q, No).filter(
        (Ie) => !(ae && Ie === "火星")
      ), Pe = Be(Q, ["忌"]).map((Ie) => `${Ie.name}化忌`), Ae = [...oe, ...Pe];
      Ae.length > 0 && G.push(`${Q.name}同宫见${Ae.join("、")}`);
    }
    R.some((Q) => Q.index === t.index) && X.length > 0 && G.push(...X), G.length > 0 && I.push({
      patternId: T.id,
      patternName: T.name,
      status: "成中有破",
      breakers: [...new Set(G)]
    });
  }
  const Y = [
    ...b,
    ...A,
    ...S,
    ...qe(s, Mo)
  ], re = b.length > 0 || A.length > 0 || S.length > 0, te = Y.length === 0 ? "原局无明救" : Y.length >= 2 && (re || k.length >= 2 || P.length > 0) || Y.length >= 2 ? "有救可转" : "略有缓解（救应偏弱）", ne = [];
  for (const T of j)
    ne.push({
      targetName: T.name,
      sourceKind: "凶格",
      status: te,
      rescues: Y
    });
  const me = j.some((T) => T.id === "ri-yue-cang-hui"), le = s.find((T) => T.earthlyBranch === "戌" && z(T, "太阳")), ce = s.find((T) => T.earthlyBranch === "辰" && z(T, "太阴"));
  !me && le && ce && ne.push({
    targetName: "日月反背（太阳在戌、太阴在辰）",
    sourceKind: "落陷格",
    status: te,
    rescues: Y
  });
  const ie = t.majorStars.filter((T) => T.brightness === "陷").map((T) => T.name);
  return ie.length > 0 && ne.push({
    targetName: `命宫主星落陷（${ie.join("、")}）`,
    sourceKind: "落陷格",
    status: te,
    rescues: Y
  }), {
    synergies: m,
    damagedAuspicious: I,
    inauspiciousRescues: ne
  };
}
function sr(e, n) {
  const t = ui(e, n), a = [];
  if (t.synergies.length > 0 ? a.push(`吉格叠加协同：${t.synergies.join("；")}。`) : a.push("吉格叠加协同：原局未见多吉格并见或三方四正双禄/辅弼/三奇叠合增力。"), t.damagedAuspicious.length > 0) {
    const r = t.damagedAuspicious.map(
      (s) => `${s.patternName}［${s.status}：${s.breakers.join("，")}］`
    );
    a.push(`吉格受破警示：${r.join("；")}。`);
  } else n.some((r) => r.kind === "auspicious") && a.push("吉格受破警示：已命中吉格未见同宫煞忌空劫或命宫煞夹破格。");
  if (t.inauspiciousRescues.length > 0) {
    const r = t.inauspiciousRescues.map(
      (s) => s.rescues.length > 0 ? `${s.targetName}（${s.sourceKind}）→ ${s.status}［三方四正见${s.rescues.join("、")}］` : `${s.targetName}（${s.sourceKind}）→ ${s.status}［三方四正未见化禄/权/科、禄存及辅弼魁钺］`
    );
    a.push(`凶格/落陷格救应链：${r.join("；")}。`);
  } else
    a.push("凶格/落陷格救应链：未命中凶格，且命宫主星无落陷。");
  return a.join(`
`);
}
const Xe = ["天蓬", "天芮", "天冲", "天辅", "天禽", "天心", "天柱", "天任", "天英"], Io = { 休门: 1, 生门: 8, 伤门: 3, 杜门: 4, 景门: 9, 死门: 2, 惊门: 7, 开门: 6 }, Zs = { 休门: "水", 生门: "土", 伤门: "木", 杜门: "木", 景门: "火", 死门: "土", 惊门: "金", 开门: "金" }, ir = { 子: 1, 丑: 8, 寅: 8, 卯: 3, 辰: 4, 巳: 4, 午: 9, 未: 2, 申: 2, 酉: 7, 戌: 6, 亥: 6 }, Ro = {
  乙: { branch: "未", palace: 2 },
  丙: { branch: "戌", palace: 6 },
  丁: { branch: "丑", palace: 8 },
  戊: { branch: "戌", palace: 6 },
  己: { branch: "丑", palace: 8 },
  庚: { branch: "丑", palace: 8 },
  辛: { branch: "丑", palace: 8 },
  壬: { branch: "辰", palace: 4 },
  癸: { branch: "未", palace: 2 }
};
function Le(e, n) {
  return e.tianPan.star === n || e.tianPan.companionStar === n;
}
function Bo(e, n) {
  return e.tianPan.stem === n || e.tianPan.companionStem === n;
}
function To(e, n) {
  return e.tianPan.star === n ? e.tianPan.stem : e.tianPan.companionStar === n ? e.tianPan.companionStem : void 0;
}
function en(e) {
  return [e.tianPan.stem, e.tianPan.companionStem].filter((n) => !!n);
}
function or(e) {
  return [e.tianPan.star, e.tianPan.companionStar].filter((n) => !!n);
}
function Ks(e) {
  return e === 5 || e < 1 || e > 9 ? null : 10 - e;
}
function di(e) {
  if (!Zs[e]) throw new Error(`八门 "${e}" 无法识别。`);
  return Zs[e];
}
function rr(e) {
  return [e.tianPan.star, e.tianPan.companionStar].filter(Boolean).join("、");
}
function cr(e) {
  return [e.tianPan.stem, e.tianPan.companionStem].filter(Boolean).join("、");
}
const Re = { 乙: "乙奇（日奇）", 丙: "丙奇（月奇）", 丁: "丁奇（星奇）" }, Oo = {
  乙: { stems: "己辛", heads: "甲戌/甲午" },
  丙: { stems: "戊庚", heads: "甲子/甲申" },
  丁: { stems: "壬癸", heads: "甲辰/甲寅" }
}, qo = {
  乙: { 己: ["甲戌", "甲午", "辛"], 辛: ["甲午", "甲戌", "己"] },
  丙: { 戊: ["甲子", "甲申", "庚"], 庚: ["甲申", "甲子", "戊"] },
  丁: { 壬: ["甲辰", "甲寅", "癸"], 癸: ["甲寅", "甲辰", "壬"] }
}, _o = { 戊: 3, 己: 2, 庚: 8, 辛: 9, 壬: 4, 癸: 4 }, We = /* @__PURE__ */ new Set(["开门", "休门", "生门"]), Co = /* @__PURE__ */ new Set(["伤门", "死门", "惊门"]), zo = /* @__PURE__ */ new Set(["值符", "六合", "九天", "太阴"]), Go = /* @__PURE__ */ new Set(["白虎", "玄武", "螣蛇"]);
function lr({ zhiFu: e, zhiShi: n, zhiShiLandingPalace: t, jiuGongGe: a, activeGanForFind: r, activeGanLabel: s, horsePalace: f, horsePalaceName: j }) {
  var k, N;
  const m = [];
  if (!Xe.includes(e)) throw new Error(`值符星 "${e}" 无法识别。`);
  const P = Xe.map((o, h) => {
    const d = a.find((v) => Le(v, o)), q = o === "天禽" && (d == null ? void 0 : d.tianPan.companionStar) === o ? Xe.indexOf(d.tianPan.star) + 1 : 0;
    return { home: q > 0 ? q : h + 1, landing: d == null ? void 0 : d.gong };
  });
  P.every((o) => o.landing === o.home) ? m.push("星伏吟") : P.every((o) => {
    var h;
    return o.landing === ((h = Ks(o.home)) != null ? h : o.home);
  }) && m.push("星反吟");
  const b = Io[n];
  if (!b) throw new Error(`值使门 "${n}" 无法识别。`);
  t === b ? m.push("门伏吟") : t === Ks(b) && m.push("门反吟");
  for (const o of a) o.renPan.door && Ne(di(o.renPan.door), o.element) && m.push(`门迫（${o.name}${o.renPan.door}）`);
  for (const o of a.filter((h) => Bo(h, r)))
    _o[r] === o.gong && m.push(`击刑（${s}${r}落${o.name}）`), ((k = Ro[r]) == null ? void 0 : k.palace) === o.gong && m.push(`入墓（${s}${r}落${o.name}）`);
  for (const o of a.filter((h) => We.has(h.renPan.door)))
    for (const h of en(o).filter((d) => Re[d])) m.push(`三奇得吉门（${Re[h]}合${o.renPan.door}于${o.name}）`);
  if (We.has(n)) {
    const o = a.find((h) => h.renPan.door === n && Re[h.diPan.stem]);
    o && m.push(`宝鉴三奇得使（值使${n}加地盘${Re[o.diPan.stem]}于${o.name}）`);
  }
  const A = a.find((o) => Le(o, e)), S = a.find((o) => o.renPan.door === n);
  A && S && A.gong === S.gong && m.push(`符使同宫（值符${e}与值使${n}同落${A.name}）`);
  for (const o of a) for (const h of en(o)) {
    const d = Oo[h];
    d && d.stems.includes(o.diPan.stem) && m.push(`三奇得使（${Re[h]}加${d.heads}所遁${o.diPan.stem}于${o.name}）`);
  }
  if (A) {
    const o = A.diPan.stem, h = To(A, e) || "", d = (N = qo[o]) == null ? void 0 : N[h];
    d && m.push(`三奇游六仪（${d[0]}${h}值符加${Re[o] || `${o}奇`}于${A.name}，游${d[1]}${d[2]}）`);
  }
  if (f !== void 0) {
    const o = a.find((h) => h.gong === f);
    o && m.push(`马星（驿马落${j || o.name}）`);
  }
  return m;
}
function ur(e) {
  const n = { 星伏吟: "九星回原位，事情多原地盘旋、推进偏慢。", 星反吟: "九星临对冲宫，局势波动较大，易反复。", 门伏吟: "八门回原位，事项推进迟滞，宜耐心等待。", 门反吟: "八门落反吟位，节奏多突变，计划易临时调整。" };
  return e.map((t) => {
    var s, f, j;
    const a = (f = (s = t.match(/^[击刑入墓]+（(年干|月干|日干|时干)/u)) == null ? void 0 : s[1]) != null ? f : "主动干", r = (j = n[t]) != null ? j : t.startsWith("门迫") ? "门克宫，该宫事项易受压制，行动阻力偏大。" : t.startsWith("击刑") ? `${a}落击刑位，主压力、掣肘或规章束缚，宜谨慎行事。` : t.startsWith("入墓") ? `${a}入墓宫，主能量被困、事情停滞或难以施展，宜等待时机或寻求突破。` : t.startsWith("三奇得吉门（") || t.startsWith("三奇得（") ? "三奇与开休生吉门同宫，主该宫方位得奇门会合之助，可借助该方位推进事项。" : t.startsWith("符使同宫") ? "值符与值使同宫，力量高度集中，专注之事易出成果，但也需注意过于偏执。" : t.startsWith("宝鉴三奇得使") ? "值使吉门加临三奇，关键入口与关键资源重合，谋事更有利。" : t.startsWith("三奇得使") ? "三奇加特定六甲旬首所遁六仪，得使相助，所谋之事有贵人暗助，宜主动把握。" : t.startsWith("三奇游六仪") ? "当旬值符所带六仪加到地盘三奇，主资源转换成助力，适合请托、协商和争取机会。" : t.startsWith("马星") ? "驿马所在宫提示移动、变动或远行线索，是否加速需结合值符、值使和用事宫位。" : "需结合全局继续参看。";
    return { tag: t, summary: r };
  });
}
function dr({ jiuGongGe: e, zhiFu: n, zhiShi: t, patternTags: a }) {
  const r = a.filter((f) => ["门迫", "击刑", "入墓"].some((j) => f.startsWith(j))), s = [];
  for (const f of e) {
    const { gong: j, name: m, renPan: P, shenPan: b } = f, A = r.filter((N) => N.includes(`（${m}`) || N.includes(`落${m}`));
    A.length && s.push({ gong: j, name: m, level: "风险", summary: `该宫带有${A.join("、")}，行事阻滞和牵制较明显。` });
    const S = [Co.has(P.door) ? P.door : "", Go.has(b.god) ? b.god : ""].filter(Boolean);
    S.length && s.push({ gong: j, name: m, level: "风险", summary: `${S.join("、")}同宫，宜防阻力、口舌或反复。` }), Le(f, n) && s.push({ gong: j, name: m, level: "关注", summary: `值符落${m}，是当前局的核心观察位。` }), P.door === t && s.push({ gong: j, name: m, level: "关注", summary: `值使（${t}）在${m}，是本局主事门，需结合宫内条件判断。` });
    const k = [We.has(P.door) ? P.door : "", zo.has(b.god) ? b.god : ""].filter(Boolean);
    k.length && s.push({ gong: j, name: m, level: "有利", summary: `${k.join("、")}同宫，可作为推进、求助或争取资源的优先方位。` });
  }
  return s;
}
const Xs = /* @__PURE__ */ new Set(["死门", "惊门", "伤门", "杜门"]), xo = /* @__PURE__ */ new Set(["青龙返首", "飞鸟跌穴"]), Fo = /* @__PURE__ */ new Set(["宫生门", "门生宫"]), Vo = /* @__PURE__ */ new Set(["乙", "丙", "丁"]);
function xe(e) {
  return [...new Set(e.filter(Boolean))];
}
function hi(e) {
  var P, b, A, S, k, N;
  const n = new Set(((P = e.voidPalaces) != null ? P : []).map((o) => o.palace)), t = (b = e.classicPatterns) != null ? b : [], a = (A = e.patternTags) != null ? A : [], r = [], s = [];
  for (const o of e.jiuGongGe) {
    if (o.gong === 5) continue;
    const { gong: h, name: d, renPan: q, shenPan: v } = o, $ = q.door, w = $ ? di($) : "", I = t.filter((R) => R.palaces.includes(h)), V = [];
    for (const R of I)
      R.type === "good" && !Fo.has(R.name) && V.push(R.name);
    for (const R of a)
      if ((R.startsWith("三奇得吉门（") || R.startsWith("三奇得（") || R.startsWith("三奇得使（") || R.startsWith("宝鉴三奇得使（") || R.startsWith("三奇游六仪（")) && R.includes(`于${d}`)) {
        const ae = R.split("（")[0];
        V.some((G) => G.includes(ae) || ae.includes(G)) || V.push(ae);
      }
    const X = xe(V), Y = [], re = I.filter((R) => R.type === "bad" && R.name.endsWith("击刑"));
    for (const R of re) Y.push(R.name);
    for (const R of a)
      R.startsWith("击刑（") && R.includes(`落${d}`) && re.length === 0 && Y.push("击刑");
    const te = !!($ && w && Ne(w, o.element));
    te && Y.push(`门迫（${$}克${d}）`);
    const ne = I.filter((R) => R.type === "bad" && R.name.endsWith("入墓"));
    for (const R of ne) Y.push(R.name);
    for (const R of a)
      R.startsWith("入墓（") && R.includes(`落${d}`) && ne.length === 0 && Y.push("入墓");
    const me = n.has(h);
    me && Y.push("空亡（待冲空/填实）"), $ && Xs.has($) && Y.push(`凶门${$}`);
    const le = I.filter(
      (R) => R.type === "bad" && R.name !== "门迫" && !R.name.endsWith("击刑") && !R.name.endsWith("入墓")
    );
    for (const R of le) Y.push(R.name);
    const ce = xe(Y);
    if (X.length > 0 && ce.length > 0) {
      const R = ce.length === 1 && me, ae = re.length > 0 || te || ne.length > 0 || $ && Xs.has($) || le.length > 0, G = X.some((Q) => xo.has(Q)), Z = R ? "吉格逢空（待填实/冲空）" : G && ae ? "吉格折损/反凶" : "吉格折损";
      r.push({
        gong: h,
        palaceName: d,
        goodPatterns: X,
        negativeFactors: ce,
        verdict: Z
      });
    }
    const ie = [];
    for (const R of I)
      R.type === "bad" && ie.push(R.name);
    te && !ie.includes("门迫") && ie.push("门迫");
    const T = xe(ie);
    if (T.length > 0) {
      const R = [];
      $ && We.has($) && R.push(`吉门${$}`);
      const ae = en(o).filter((Z) => Vo.has(Z));
      for (const Z of ae) R.push(`天盘${Z}奇`);
      $ && w && Se(o.element, w) && R.push(`宫生门（${d}生${$}）`), (v.god === "值符" || Le(o, e.zhiFu)) && R.push(v.god === "值符" ? "值符神护持" : `值符星${e.zhiFu}护持`);
      const G = xe(R);
      s.push({
        gong: h,
        palaceName: d,
        badPatterns: T,
        rescueFactors: G,
        hasRescue: G.length > 0
      });
    }
  }
  const f = [];
  (S = e.specialConditions) != null && S.isWuBuYuShi && f.push("五不遇时：时干克日干，全盘吉格均受全局压制，谋事易阻滞反复");
  const j = a.filter((o) => o === "星伏吟" || o === "门伏吟");
  j.length > 0 && f.push(`${j.join("、")}：全盘吉格发动迟缓、停滞难进，利守不利急攻`);
  const m = a.filter((o) => o === "星反吟" || o === "门反吟");
  return m.length > 0 && f.push(`${m.join("、")}：全盘吉格易成败反复、多变难稳`), (k = e.specialConditions) != null && k.isShiGanRuMu && f.push("时干入墓：时局整体气机收敛受困，全盘吉格力量打折"), (N = e.specialConditions) != null && N.isRiGanRuMu && f.push("日干入墓：日局整体气机受困，全盘吉格力量打折"), {
    damagedGoodPalaces: r,
    badRescuePalaces: s,
    globalConstraints: f
  };
}
function hr(e) {
  const n = hi(e), t = [];
  if (n.damagedGoodPalaces.length > 0) {
    const a = n.damagedGoodPalaces.map(
      (r) => `${r.palaceName}［${r.verdict}：吉格(${r.goodPatterns.join("、")})同宫遇(${r.negativeFactors.join("、")})］`
    );
    t.push(`吉格折损/反凶检查：${a.join("；")}。`);
  } else
    t.push("吉格折损/反凶检查：当前各宫吉格未检出同宫击刑、门迫、入墓、空亡或凶门冲突。");
  if (n.badRescuePalaces.length > 0) {
    const a = n.badRescuePalaces.filter((s) => s.hasRescue).map(
      (s) => `${s.palaceName}［凶象(${s.badPatterns.join("、")})得(${s.rescueFactors.join("、")})救应/通关］`
    ), r = n.badRescuePalaces.filter((s) => !s.hasRescue).map(
      (s) => `${s.palaceName}［凶象(${s.badPatterns.join("、")})无吉门/三奇/宫生门/值符明救］`
    );
    t.push(`凶格救应/通关检查：${[...a, ...r].join("；")}。`);
  } else
    t.push("凶格救应/通关检查：当前九宫未检出同宫凶格或门迫。");
  return n.globalConstraints.length > 0 ? t.push(`全局约束：${n.globalConstraints.join("；")}。`) : t.push("全局约束：未命中五不遇时、伏吟、反吟或干支入墓全局制约。"), t.join(`
`);
}
function Do(e) {
  const n = typeof e == "number" && Number.isFinite(e) ? e : Date.now();
  return new Date(n + 8 * 36e5).getUTCFullYear();
}
function Js(e, n) {
  const t = xs.indexOf(e);
  return t < 0 ? e : xs[((t + n) % 12 + 12) % 12];
}
function ei(e, n) {
  const t = Gs.indexOf(e);
  return t < 0 ? e : Gs[((t + n) % 10 + 10) % 10];
}
function mr(e, n, t, a = []) {
  const r = nn(e);
  if (!r.birthYear) return "";
  const s = Pi(r.birthYear), f = s.slice(1, 2), j = Do(n), m = Math.max(1, j - r.birthYear + 1), P = () => {
    const k = ei("丙", m - 1), N = Js("寅", m - 1);
    return `${k}${N}`;
  }, b = () => {
    const k = ei("壬", -(m - 1)), N = Js("申", -(m - 1));
    return `${k}${N}`;
  }, A = (k, N) => {
    var q, v, $, w;
    const o = t.find(
      (I) => {
        var V;
        return ((V = I.groundBranch) != null ? V : I.branch) === N;
      }
    ), h = t.find(
      (I) => {
        var V;
        return ((V = I.heavenBranch) != null ? V : I.branch) === N;
      }
    ), d = [];
    if (o) {
      const I = (v = (q = o.god) != null ? q : o.general) != null ? v : "", V = o.heavenBranch ? `天盘${o.heavenBranch}` : "";
      d.push(`地盘${N}上见${V}${I ? `乘${I}` : ""}`);
    }
    if (h) {
      const I = (w = ($ = h.god) != null ? $ : h.general) != null ? w : "", V = h.groundBranch ? `临${h.groundBranch}` : "";
      d.push(`天盘${N}${I ? `乘${I}` : ""}${V}`);
    }
    return a.includes(N) && d.push("落旬空"), `${k}（${N}）：${d.join("；") || "待结合四课三传参看"}`;
  }, S = [
    `本命年柱：${s}（虚岁${m}岁）`,
    A("本命落位", f)
  ];
  if (r.gender === "男") {
    const k = P();
    S.push(`男命行年（1岁丙寅顺行）：${k}`), S.push(A("行年落位", k.slice(1, 2)));
  } else if (r.gender === "女") {
    const k = b();
    S.push(`女命行年（1岁壬申逆行）：${k}`), S.push(A("行年落位", k.slice(1, 2)));
  } else {
    const k = P(), N = b();
    S.push(`行年参考：男命在${k}（${k.slice(1, 2)}），女命在${N}（${N.slice(1, 2)}）（补选性别可精准锁定）`);
  }
  return `【本命与行年】
${S.join(`
`)}`;
}
const ni = {
  1: "水",
  2: "土",
  3: "木",
  4: "木",
  5: "土",
  6: "金",
  7: "金",
  8: "土",
  9: "火"
}, Lo = {
  1: 9,
  9: 1,
  2: 8,
  8: 2,
  3: 7,
  7: 3,
  4: 6,
  6: 4
};
function ai(e, n, t, a) {
  var b, A, S, k, N, o, h, d;
  const r = (A = (b = n.gong) != null ? b : n.palaceNumber) != null ? A : 0, s = (k = (S = a.gong) != null ? S : a.palaceNumber) != null ? k : 0;
  if (!r || !s) return "";
  if (r === s) return `${e}与${t}同落${r}宫（紧贴联动）`;
  const f = (o = (N = n.element) != null ? N : ni[r]) != null ? o : "", j = (d = (h = a.element) != null ? h : ni[s]) != null ? d : "", m = Lo[r] === s ? "兼对宫相冲" : "";
  return `${f === j ? `${e}(${f})与${t}(${j})比和` : Se(f, j) ? `${e}(${f})生${t}(${j})（主主动付出或事顺）` : Se(j, f) ? `${t}(${j})生${e}(${f})（事来就我、得助）` : Ne(f, j) ? `${e}(${f})克${t}(${j})（主可掌控但须费力）` : `${t}(${j})克${e}(${f})（外境/事体施压受阻）`}${m}`;
}
function pr(e, n, t = [], a, r) {
  var d, q;
  const f = nn(e).qimenMatterIntent, j = (v) => {
    if (!v) return;
    const $ = v === "甲" ? a : v;
    return n.find(
      (w) => {
        var I, V, X, Y;
        return ((I = w.gong) != null ? I : w.palaceNumber) !== 5 && (((V = w.tianPan) == null ? void 0 : V.stem) === $ || ((X = w.tianPan) == null ? void 0 : X.companionStem) === $ || v === "甲" && ((Y = w.jiuXing) == null ? void 0 : Y.star) === a);
      }
    );
  }, m = (d = r == null ? void 0 : r.day) == null ? void 0 : d[0], P = (q = r == null ? void 0 : r.hour) == null ? void 0 : q[0], b = j(m), A = j(P), S = [];
  f === "wealth" ? (S.push({ label: "求财门神（生门）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.renPan) == null ? void 0 : $.door) == null ? void 0 : w.includes("生")) != null ? I : !1;
  } }), S.push({ label: "资本本金（甲子戊）", test: (v) => {
    var $, w;
    return (($ = v.tianPan) == null ? void 0 : $.stem) === "戊" || ((w = v.tianPan) == null ? void 0 : w.companionStem) === "戊";
  } })) : f === "career" ? (S.push({ label: "官禄就业（开门）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.renPan) == null ? void 0 : $.door) == null ? void 0 : w.includes("开")) != null ? I : !1;
  } }), a && S.push({ label: `上级主事（${a}）`, test: (v) => {
    var $;
    return (($ = v.jiuXing) == null ? void 0 : $.star) === a;
  } })) : f === "relationship" ? (S.push({ label: "姻缘媒合（六合）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.shenPan) == null ? void 0 : $.god) == null ? void 0 : w.includes("六合")) != null ? I : !1;
  } }), S.push({ label: "女方/阴方用神（乙奇）", test: (v) => {
    var $, w;
    return (($ = v.tianPan) == null ? void 0 : $.stem) === "乙" || ((w = v.tianPan) == null ? void 0 : w.companionStem) === "乙";
  } }), S.push({ label: "男方/夫星用神（庚金）", test: (v) => {
    var $, w;
    return (($ = v.tianPan) == null ? void 0 : $.stem) === "庚" || ((w = v.tianPan) == null ? void 0 : w.companionStem) === "庚";
  } })) : f === "health" ? (S.push({ label: "病神所在（天芮星）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.jiuXing) == null ? void 0 : $.star) == null ? void 0 : w.includes("芮")) != null ? I : !1;
  } }), S.push({ label: "良医医药（乙奇）", test: (v) => {
    var $, w;
    return (($ = v.tianPan) == null ? void 0 : $.stem) === "乙" || ((w = v.tianPan) == null ? void 0 : w.companionStem) === "乙";
  } })) : f === "academic" ? (S.push({ label: "考试主星（天辅星）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.jiuXing) == null ? void 0 : $.star) == null ? void 0 : w.includes("辅")) != null ? I : !1;
  } }), S.push({ label: "文书考卷（景门）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.renPan) == null ? void 0 : $.door) == null ? void 0 : w.includes("景")) != null ? I : !1;
  } })) : f === "travel" && S.push({ label: "出行主门（开门）", test: (v) => {
    var $, w, I;
    return (I = (w = ($ = v.renPan) == null ? void 0 : $.door) == null ? void 0 : w.includes("开")) != null ? I : !1;
  } });
  const k = (v, $) => {
    var le, ce, ie, T, R, ae, G, Z, Q, oe, Pe;
    const w = (ce = (le = $.tianPan) == null ? void 0 : le.stem) != null ? ce : "", I = (T = (ie = $.diPan) == null ? void 0 : ie.stem) != null ? T : "", V = w && I ? `${w}+${I}` : "", X = V ? Xi({ stemPairs: [V] })[0] : void 0, Y = $.isVoid || $.isEmpty || ((ae = (R = $.diZhi) == null ? void 0 : R.some((Ae) => t.includes(Ae))) != null ? ae : !1), re = [
      (G = $.shenPan) == null ? void 0 : G.god,
      (Z = $.jiuXing) == null ? void 0 : Z.star,
      (Q = $.renPan) == null ? void 0 : Q.door,
      V,
      X ? `【${X.title.replace(/^[^（]+（|）$/gu, "")}】` : "",
      Y ? "逢空亡" : "",
      $.horse ? "带驿马" : ""
    ].filter(Boolean).join(" · "), te = (oe = $.gong) != null ? oe : $.palaceNumber, ne = (Pe = $.name) != null ? Pe : $.palaceName, me = ne ? `落${ne}` : te ? `落${te}宫` : "落宫";
    return `- ${v}${me}：${re}`;
  }, N = [];
  b && m && N.push(k(`求测人/日干（${m}）`, b)), A && P && N.push(k(`事体/时干（${P}）`, A));
  const o = [];
  for (const v of S) {
    const $ = n.find(v.test);
    $ && (o.push({ label: v.label, gong: $ }), N.push(k(v.label, $)));
  }
  const h = [];
  if (b && A) {
    const v = ai("日干宫", b, "时干宫", A);
    v && h.push(v);
  }
  if (b && o[0]) {
    const v = ai("日干宫", b, o[0].label.split("（")[0], o[0].gong);
    v && h.push(v);
  }
  return h.length && N.push(`- 主客与用神生克链：${h.join("；")}。`), N.length ? `【事项用神落宫】
${N.join(`
`)}` : "";
}
function ti(e) {
  const n = e.endsWith("宫") ? e.slice(0, -1) : e;
  return n === "仆役" ? "交友" : n;
}
function si(e) {
  if (!e) return [];
  const n = e.palaces, t = e.patterns;
  if (!Array.isArray(n) || n.length !== 12 || !Array.isArray(t)) return [];
  if (!n.every((s) => typeof (s == null ? void 0 : s.earthlyBranch) == "string" && typeof (s == null ? void 0 : s.name) == "string")) return [];
  const a = ui(n, t), r = [];
  return a.damagedAuspicious.length && r.push(
    `吉格受破：${a.damagedAuspicious.slice(0, 2).map((s) => `${s.patternName}（${s.breakers.slice(0, 2).join("、")}）`).join("；")}`
  ), a.inauspiciousRescues.length && r.push(
    `凶格/落陷救应：${a.inauspiciousRescues.slice(0, 2).map((s) => `${s.targetName}→${s.status}`).join("；")}`
  ), !r.length && a.synergies.length && r.push(`格局协同：${a.synergies[0]}`), r;
}
function Wo(e) {
  var m, P, b, A;
  if (!e) return null;
  const n = e.pillars, t = e.strength, a = e.patternOverview, r = e.ordinaryPattern, s = e.usefulGod;
  if (!((m = n == null ? void 0 : n.year) != null && m.gan) || !((P = n == null ? void 0 : n.month) != null && P.gan) || !((b = n == null ? void 0 : n.day) != null && b.gan) || !((A = n == null ? void 0 : n.hour) != null && A.gan) || !(t != null && t.status) || !(t != null && t.tendencies) || !(a != null && a.pattern) || !(a != null && a.source) || !(r != null && r.candidate) || !s)
    return null;
  const f = vo({
    pillars: n,
    strength: t,
    patternOverview: { pattern: a.pattern, source: a.source },
    ordinaryPattern: { candidate: r.candidate },
    usefulGod: s
  }), j = [];
  return f.synergies.length && j.push(`格局协同：${f.synergies.slice(0, 2).map((S) => S.name).join("、")}`), f.specialPatterns.length && j.push(
    `兼带外象：${f.specialPatterns.slice(0, 2).map((S) => `${S.name}[${S.status}]`).join("、")}`
  ), f.conflictChains.length && j.push(
    `病药制衡：${f.conflictChains.slice(0, 2).map((S) => `${S.conflict}（${S.rescueStatus}）`).join("；")}`
  ), j.length ? `核心制衡：${j.join("｜")}。` : null;
}
function gr(e, n, t = "") {
  var f, j, m, P, b, A, S, k, N, o, h, d, q, v, $, w, I, V, X, Y, re, te, ne, me, le, ce, ie, T, R, ae, G, Z, Q, oe, Pe, Ae, Ie, an, tn, sn, on, rn, cn, ln, un, dn, hn, mn, pn, gn, fn, $n, bn, yn, vn, Sn, jn, Pn, An, kn, En, wn, Nn, Mn, In, Rn, Bn, Tn, On, qn, _n, Cn, zn, Gn, xn, Fn, Vn, Dn, Ln, Wn, Hn, Yn, Qn, Un, Zn, Kn, Xn, Jn, ea, na, aa, ta, sa, ia, oa, ra, ca, la, ua, da, ha, ma, pa, ga, fa, $a, ba, ya, va, Sa, ja, Pa, Aa, ka, Ea, wa, Na, Ma, Ia, Ra, Ba, Ta, Oa, qa, _a, Ca, za, Ga, xa, Fa, Va, Da, La, Wa, Ha, Ya, Qa, Ua, Za, Ka, Xa, Ja, et, nt, at, tt, st, it, ot, rt, ct, lt, ut, dt, ht, mt, pt, gt, ft, $t, bt, yt, vt, St, jt, Pt, At, kt, Et, wt, Nt, Mt, It, Rt, Bt, Tt, Ot, qt, _t, Ct, zt, Gt, xt, Ft, Vt, Dt, Lt, Wt, Ht, Yt, Qt, Ut, Zt, Kt, Xt, Jt, es, ns, as, ts, ss, is, os, rs, cs, ls, us, ds, hs, ms, ps, gs, fs, $s, bs, ys, vs, Ss, js, Ps, As, ks, Es, ws, Ns, Ms, Is, Rs, Bs, Ts, Os, qs, _s, Cs, zs;
  if (!n || typeof n != "object") return [];
  const a = n, r = nn(t), s = [];
  if (e === "bazi" || e === "bazi-ziwei") {
    const i = a.charts, c = (j = (f = i == null ? void 0 : i.bazi) != null ? f : a.bazi) != null ? j : a;
    let l = (m = c.chart) != null ? m : c.pillars ? c : void 0, y;
    if (e === "bazi-ziwei") {
      const E = i == null ? void 0 : i.ziwei, _ = a.alignment, C = typeof a.selectedCandidateIndex == "number" ? a.selectedCandidateIndex : (b = (P = a.input) == null ? void 0 : P.prompt) == null ? void 0 : b.candidateIndex;
      if (!l && (_ == null ? void 0 : _.kind) === "candidates" && typeof C == "number") {
        const F = (A = _.candidates) == null ? void 0 : A[C], O = (S = c.unknown) == null ? void 0 : S.segments;
        F && (O != null && O[F.baziIndex]) && (l = O[F.baziIndex]);
        const x = (k = E == null ? void 0 : E.unknown) == null ? void 0 : k.candidates;
        F && ((o = (N = x == null ? void 0 : x[F.ziweiIndex]) == null ? void 0 : N.chart) != null && o.natal) && (y = (h = x[F.ziweiIndex].chart) == null ? void 0 : h.natal);
      } else E && !("unknown" in E) && (y = E.natal);
    }
    const p = l == null ? void 0 : l.pillars, u = l == null ? void 0 : l.strength, g = l == null ? void 0 : l.patternOverview, B = (q = (d = p == null ? void 0 : p.day) == null ? void 0 : d.gan) != null ? q : "", M = ($ = (v = p == null ? void 0 : p.month) == null ? void 0 : v.zhi) != null ? $ : "", D = B && M ? ii(B, M) : void 0;
    (u != null && u.status || g != null && g.pattern) && s.push(
      `命局骨架：${B ? `${B}日主` : ""}${M ? `生于${M}月` : ""}，${(w = u == null ? void 0 : u.status) != null ? w : ""}，主格取向「${(I = g == null ? void 0 : g.pattern) != null ? I : "正格常规论断"}」。`
    );
    const U = Wo(l);
    U && s.push(U);
    const K = l == null ? void 0 : l.usefulGod;
    if ((V = K == null ? void 0 : K.favorableWuxing) != null && V.length || (X = K == null ? void 0 : K.unfavorableWuxing) != null && X.length) {
      const E = ((Y = K.favorableWuxing) == null ? void 0 : Y.join("、")) || "待结合岁运", _ = ((re = K.unfavorableWuxing) == null ? void 0 : re.join("、")) || "无", C = c.located, F = (te = C == null ? void 0 : C.cycle) != null && te.ganZhi || (ne = C == null ? void 0 : C.year) != null && ne.ganZhi ? `；当前岁运：${[(me = C.cycle) != null && me.ganZhi ? `大运${C.cycle.ganZhi}` : "", (le = C.year) != null && le.ganZhi ? `流年${C.year.ganZhi}` : ""].filter(Boolean).join(" / ")}` : "";
      s.push(`用神喜忌：喜用[${E}]、忌避[${_}]${F}。`);
    }
    if (D && s.push(
      `调候参用：《穷通宝鉴》提示${D.season}，优先参看 ${D.preferredGods}（${D.advice}）。`
    ), e === "bazi-ziwei") {
      const E = si(y);
      E.length && s.push(`紫微制衡：${E.join("｜")}。`);
      const _ = a.corroboration, C = ((ie = (ce = _ == null ? void 0 : _.crossSystemBalance) == null ? void 0 : ce.resonances) != null ? ie : []).map((O) => O.topic).filter(Boolean), F = ((R = (T = _ == null ? void 0 : _.crossSystemBalance) == null ? void 0 : T.tensions) != null ? R : []).map((O) => O.topic).filter(Boolean);
      if (C.length || F.length) {
        const O = [
          C.length ? `同向共振（${C.slice(0, 2).join("、")}）` : "",
          F.length ? `分歧制衡（${F.slice(0, 2).join("、")}）` : ""
        ].filter(Boolean);
        s.push(`双盘合参：${O.join("；")}。`);
      }
    }
    return s;
  }
  if (e === "ziwei") {
    const i = a.natal;
    if (!i) return s;
    const c = ((ae = i.patterns) != null ? ae : []).slice(0, 3).map((g) => g.name), l = (G = i.palaces) == null ? void 0 : G.find((g) => g.name === "命宫"), y = (Z = l == null ? void 0 : l.majorStars) != null && Z.length ? l.majorStars.map((g) => `${g.name}${g.mutagen ? `化${g.mutagen}` : ""}`).join("、") : l ? `空宫借对宫${((Pe = (oe = (Q = i.palaces) == null ? void 0 : Q[(l.index + 6) % 12]) == null ? void 0 : oe.majorStars) == null ? void 0 : Pe.map((g) => g.name).join("、")) || "无"}` : "";
    s.push(
      `命盘骨架：命宫${(Ae = i.soulBranch) != null ? Ae : ""}${y ? `（${y}）` : ""}、身宫${(Ie = i.bodyBranch) != null ? Ie : ""}（${(an = i.fiveElementsClass) != null ? an : ""}）${c.length ? `；命中格局：${c.join("、")}` : ""}。`
    );
    const p = si(i);
    p.length && s.push(`格局制衡：${p.join("｜")}。`);
    const u = (tn = a.reference) == null ? void 0 : tn.layers;
    if (u != null && u.decadal || u != null && u.yearly) {
      const g = [
        u.decadal ? `大限${(sn = u.decadal.heavenlyStem) != null ? sn : ""}${(on = u.decadal.earthlyBranch) != null ? on : ""}` : "",
        u.yearly ? `流年${(rn = u.yearly.heavenlyStem) != null ? rn : ""}${(cn = u.yearly.earthlyBranch) != null ? cn : ""}${u.yearly.nominalAge ? `(${u.yearly.nominalAge}虚岁)` : ""}` : ""
      ].filter(Boolean);
      g.length && s.push(`当前运限：${g.join(" / ")}。`);
    }
    return s;
  }
  if (e === "liuyao") {
    const i = a.evidenceAnalysis, c = typeof a.originalName == "string" ? a.originalName : "", l = typeof a.changedName == "string" ? a.changedName : "", y = Array.isArray(a.changingYaos) ? a.changingYaos.filter((E) => E == null ? void 0 : E.isChanging).length : 0, p = ((ln = i == null ? void 0 : i.structureFacts) != null ? ln : []).map((E) => E.promptText).filter((E) => !!E);
    s.push(
      `卦势主线：${c}${l && l !== c ? ` 变 ${l}` : ""}（${y > 0 ? `共 ${y} 爻发动` : "六爻皆静"}）${p.length ? `；${p.join("、")}` : ""}。`
    ), r.liuyaoRelative ? s.push(
      `用神定位：${(un = r.liuyaoRelativeReason) != null ? un : `本次关注${r.liuyaoRelative}爻`}${r.timeHorizon ? `，参考周期「${r.timeHorizon}」` : ""}。`
    ) : (dn = i == null ? void 0 : i.selectionFact) != null && dn.promptText && s.push(i.selectionFact.promptText);
    const u = Array.isArray(a.yaosDetail) ? a.yaosDetail : [], g = [], B = u.find((E) => E.isWorld), M = u.find((E) => E.isResponse);
    if (B != null && B.wuxing && (M != null && M.wuxing)) {
      const E = B.wuxing === M.wuxing ? "世应比和" : Se(B.wuxing, M.wuxing) ? "世生应" : Se(M.wuxing, B.wuxing) ? "应生世" : Ne(B.wuxing, M.wuxing) ? "世克应" : "应克世", _ = [
        B.najiaDizhi && M.najiaDizhi && bi(B.najiaDizhi, M.najiaDizhi) ? "六合" : "",
        B.najiaDizhi && M.najiaDizhi && yi(B.najiaDizhi, M.najiaDizhi) ? "六冲" : "",
        B.najiaDizhi && M.najiaDizhi && vi(B.najiaDizhi, M.najiaDizhi) ? "相刑" : ""
      ].filter(Boolean);
      g.push(`${E}${_.length ? `兼${_.join("、")}` : ""}`);
    }
    const D = a.hexagramRelations;
    D != null && D.transition && g.push(D.transition);
    const U = a.fanfuRelations;
    (hn = U == null ? void 0 : U.labels) != null && hn.length && g.push(U.labels.join("、"));
    const K = u.filter((E) => {
      var _, C;
      return E.isChanging && (E.changeDirection === "化进神" || E.changeDirection === "化退神" || ((_ = E.changeRelations) == null ? void 0 : _.includes("回头克")) || ((C = E.changeRelations) == null ? void 0 : C.includes("回头生")));
    }).slice(0, 2).map((E) => {
      var C, F, O, x;
      const _ = (C = E.changeRelations) != null && C.includes("回头克") ? "化回头克" : (F = E.changeRelations) != null && F.includes("回头生") ? "化回头生" : (O = E.changeDirection) != null ? O : "";
      return `第${E.position}爻${(x = E.sixRelative) != null ? x : ""}${_}`;
    });
    return g.push(...K), g.length && s.push(`制衡要点：${g.join("；")}。`), (mn = i == null ? void 0 : i.counterEvidenceFacts) != null && mn.length && s.push(
      `关键留意：${i.counterEvidenceFacts.slice(0, 2).map((E) => {
        var _;
        return `${(_ = E.candidateLabel) != null ? _ : ""}${E.detail ? `（${E.detail}）` : ""}`;
      }).join("；")}。`
    ), s;
  }
  if (e === "meihua") {
    const i = a.analysis, c = typeof a.originalName == "string" ? a.originalName : "", l = typeof a.changedName == "string" ? a.changedName : "", y = a.evidenceAnalysis;
    c && s.push(
      `体用脉络：${c}${l ? ` 变 ${l}` : ""}${i != null && i.tiYongRaw ? `，${i.tiYongRaw}` : ""}。`
    );
    const p = a.tiGua, u = a.yongGua, g = a.interTiGua, B = a.interYongGua, M = a.changedTiGua, D = a.changedYongGua;
    if (p != null && p.element && (u != null && u.element) && (g != null && g.element) && (B != null && B.element) && (M != null && M.element) && (D != null && D.element)) {
      const U = (ke, He) => ke === He || Se(ke, He) ? "support" : Ne(He, ke) ? "control" : "drain", K = U(u.element, p.element), E = U(g.element, p.element), _ = U(B.element, p.element), C = U(D.element, M.element), F = K !== "drain", O = C !== "drain", x = E === "drain" || _ === "drain", L = F && !x && O ? "全程顺势" : F && !O ? "先顺后阻" : !F && O ? "先阻后通" : !F && x && !O ? "全程受制" : "波动拉锯", J = [K, E, _, C], $e = J.filter((ke) => ke === "support").length, be = J.filter((ke) => ke === "drain").length, Ge = $e > be ? `体党占优(${$e}:${be})` : be > $e ? `克泄偏重(${be}:${$e})` : `势均(${$e}:${be})`, mi = i != null && i.tiSeasonState ? `；体卦月令${i.tiSeasonState}${i.tiSeasonState === "旺" || i.tiSeasonState === "相" ? "（抗克有力）" : "（体衰忌克泄）"}` : "";
      s.push(`阶段制衡：三阶段呈「${L}」，${Ge}${mi}。`);
    }
    return (pn = y == null ? void 0 : y.counterEvidenceFacts) != null && pn.length ? s.push(`阻力提示：${(fn = (gn = y.counterEvidenceFacts[0]) == null ? void 0 : gn.promptText) != null ? fn : ""}`) : ($n = y == null ? void 0 : y.timingSummaryFact) != null && $n.promptText && s.push(y.timingSummaryFact.promptText), s;
  }
  if (e === "qimen") {
    const i = a.isYangDun ? `阳遁${(bn = a.juShu) != null ? bn : ""}局` : `阴遁${(yn = a.juShu) != null ? yn : ""}局`, c = Array.isArray(a.patternTags) ? a.patternTags : [], l = (g) => g.replace(/^三奇得（/, "三奇得吉门（").replace(/（[^（）]*（[^）]*）[^）]*）/gu, "").replace(/^([^（]+)（([^）]+)）$/u, "$1·$2").trim(), y = [...new Set(c.map(l).filter(Boolean))], p = a.evidenceAnalysis;
    if (s.push(
      `局势总览：${i}，值符 ${String((vn = a.zhiFu) != null ? vn : "")}、值使 ${String((Sn = a.zhiShi) != null ? Sn : "")}${y.length ? `；要点：${y.slice(0, 3).join("、")}` : ""}。`
    ), Array.isArray(a.jiuGongGe)) {
      const g = hi(a), B = [];
      if (g.globalConstraints.length && B.push(`全局约束：${g.globalConstraints.slice(0, 2).join("；")}`), g.damagedGoodPalaces.length)
        B.push(
          `吉格折损：${g.damagedGoodPalaces.slice(0, 2).map((M) => `${M.palaceName}${M.verdict}（${M.goodPatterns.join("、")}遇${M.negativeFactors.slice(0, 2).join("、")}）`).join("；")}`
        );
      else if (g.badRescuePalaces.length) {
        const M = g.badRescuePalaces[0];
        B.push(
          M.hasRescue ? `凶格救应：${M.palaceName}${M.badPatterns.join("、")}得${M.rescueFactors.slice(0, 2).join("、")}通关` : `凶象无明救：${M.palaceName}${M.badPatterns.join("、")}`
        );
      }
      B.length && s.push(`格局制衡：${B.join("｜")}。`);
    }
    const u = (Pn = (jn = p == null ? void 0 : p.timingFacts) == null ? void 0 : jn.find((g) => g.promptText)) == null ? void 0 : Pn.promptText;
    return u && s.push(u), s;
  }
  if (e === "liuren") {
    const i = typeof a.transmissionRule == "string" ? a.transmissionRule : "", c = typeof a.transmissionPattern == "string" ? a.transmissionPattern : "", l = a.evidenceAnalysis;
    s.push(
      `课传主线：${i || "大六壬四课三传"}${c ? `（传态${c}）` : ""}，干支及天将顺逆并看。`
    );
    const y = Array.isArray(a.threeTransmissions) ? a.threeTransmissions : [];
    if (y.length === 3) {
      const [p, u, g] = y, B = (L) => L.wuxing || (L.branch ? ji(L.branch) : ""), M = B(p), D = B(u), U = B(g), K = (En = (kn = (An = a.ganzhi) == null ? void 0 : An.day) == null ? void 0 : kn[0]) != null ? En : "", E = K ? Si(K) : "", _ = (L) => (L.seasonState === "旺" || L.seasonState === "相") && !L.isVoid, C = M && D && U && (Se(M, D) || M === D) && (Se(D, U) || D === U), F = !!(U && E && Ne(U, E)), O = !!(M && E && Ne(M, E));
      let x;
      p.isVoid || u.isVoid || g.isVoid ? x = `空亡待填（${y.filter((J) => J.isVoid).map((J) => J.stage).join("、")}落空）` : C && _(p) && _(g) && !F ? x = "顺生递进" : (!_(p) || O) && _(g) ? x = "先阻后通" : _(p) && (!_(g) || F) ? x = "先顺后折" : c === "伏吟" || c === "反吟" ? x = `${c}滞缓/反复` : x = "递传互制", s.push(`三传制衡：${y.map((L) => {
        var J;
        return `${(J = L.branch) != null ? J : ""}${L.isVoid ? "(空)" : ""}`;
      }).join("→")}呈「${x}」。`);
    }
    return (wn = l == null ? void 0 : l.counterEvidenceFacts) != null && wn.length && s.push(`反证提醒：${(Mn = (Nn = l.counterEvidenceFacts[0]) == null ? void 0 : Nn.promptText) != null ? Mn : ""}`), s;
  }
  if (e === "bazi-synastry") {
    const i = a.input, c = (Rn = (In = i == null ? void 0 : i.relationship) != null ? In : r.synastryRelationship) != null ? Rn : "marriage", l = Ye(c).tagLabel, y = ((Tn = (Bn = i == null ? void 0 : i.person1) == null ? void 0 : Bn.name) == null ? void 0 : Tn.trim()) || "第一人", p = ((qn = (On = i == null ? void 0 : i.person2) == null ? void 0 : On.name) == null ? void 0 : qn.trim()) || "第二人", u = a.compatibility;
    if (!u)
      return s.push(`合盘场景：${l}；当前处于多时辰候选比较阶段，选定双方时辰后可展开逐项细论。`), s;
    const g = u.dayMasterRelation;
    if (g != null && g.person1Stem && (g != null && g.person2Stem) && s.push(
      `合盘场景（${l}）｜日主互动：${y}（${g.person1Stem}）与 ${p}（${g.person2Stem}）${(_n = g.person1ToPerson2) != null ? _n : ""}，互为${(Cn = g.person2AsPerson1TenGod) != null ? Cn : "—"} / ${(zn = g.person1AsPerson2TenGod) != null ? zn : "—"}。`
    ), (Gn = u.usefulGodComplementarity) != null && Gn.level) {
      const M = ((D) => D.replace(/第一人/g, y).replace(/第二人/g, p))((xn = u.usefulGodComplementarity.judgment) != null ? xn : "").replace(/。$/u, "");
      s.push(
        `喜用互补：${u.usefulGodComplementarity.level}${M ? `（${M}）` : ""}。`
      );
    }
    if (c === "marriage" && ((Fn = u.spousePalaceDeep) != null && Fn.judgment)) {
      const B = u.spousePalaceDeep.isTianDeHe ? "天地德合 · " : u.spousePalaceDeep.isTianKeDiChong ? "天克地冲 · " : "";
      s.push(`夫妻宫合参：${B}${u.spousePalaceDeep.judgment}`);
    }
    if (u.synastryBalance) {
      const B = u.synastryBalance, M = (U) => U.replace(/第一人/g, y).replace(/第二人/g, p), D = (Wn = (Ln = (Vn = B.crossPillarModulations) == null ? void 0 : Vn[0]) != null ? Ln : (Dn = B.usefulTensions) == null ? void 0 : Dn[0]) != null ? Wn : "";
      s.push(
        `干支制衡：日柱「${(Hn = B.dayPillarPattern) != null ? Hn : ""}」、全盘「${(Yn = B.overallBalanceTag) != null ? Yn : ""}」${D ? `；${M(D)}` : ""}。`
      );
    }
    return s;
  }
  if (e === "ziwei-synastry") {
    const i = a.input, c = (Un = (Qn = i == null ? void 0 : i.relationship) != null ? Qn : r.synastryRelationship) != null ? Un : "marriage", l = Ye(c).tagLabel, y = ((Kn = (Zn = i == null ? void 0 : i.person1) == null ? void 0 : Zn.name) == null ? void 0 : Kn.trim()) || "第一人", p = ((Jn = (Xn = i == null ? void 0 : i.person2) == null ? void 0 : Xn.name) == null ? void 0 : Jn.trim()) || "第二人", u = a.selected;
    if (!(u != null && u.evidence))
      return s.push(`合盘场景：${l}；当前为紫微出生时段对比阶段，请先确认双方时辰候选。`), s;
    const g = {
      marriage: ["命", "夫妻", "福德"],
      career: ["命", "官禄", "财帛", "交友"],
      friendship: ["命", "交友", "福德"],
      children: ["命", "子女", "田宅"],
      parents: ["命", "父母", "田宅"],
      siblings: ["命", "兄弟", "田宅"]
    }, B = new Set((ea = g[c]) != null ? ea : ["命", "夫妻"]), M = ((na = u.evidence.overlays) != null ? na : []).filter(
      (_) => {
        var C, F;
        return _.sourcePerson === "person1" && (B.has(ti((C = _.sourcePalace) != null ? C : "")) || B.has(ti((F = _.targetPalace) != null ? F : "")));
      }
    ), D = (aa = u.natal) == null ? void 0 : aa.person1, U = (ta = u.natal) == null ? void 0 : ta.person2;
    D && U && s.push(
      `合盘场景（${l}）｜命盘底色：${y} 命宫${(sa = D.soulBranch) != null ? sa : ""}（${(ia = D.fiveElementsClass) != null ? ia : ""}），${p} 命宫${(oa = U.soulBranch) != null ? oa : ""}（${(ra = U.fiveElementsClass) != null ? ra : ""}）。`
    ), M.length && s.push(
      `重点宫位叠合：${M.slice(0, 3).map((_) => `${y}${_.sourcePalace}叠${p}${_.targetPalace}（${_.earthlyBranch}宫）`).join("；")}。`
    );
    const K = (la = (ca = u.evidence.crossMutagens) == null ? void 0 : ca.length) != null ? la : 0, E = u.evidence.flyingBalance;
    if (E != null && E.luPattern) {
      const _ = (L) => L.replace(/第一人/g, y).replace(/第二人/g, p), C = (ua = E.jiModulations) != null ? ua : [], F = C.filter((L) => L.status === "有缓解").length, O = C.filter((L) => L.status === "无明解").length, x = C.length ? `；关键宫飞忌 ${C.length} 处（${F} 处有缓解、${O} 处无明解）` : "；未见核心宫飞忌直冲";
      s.push(`双向飞化制衡：${_(E.luPattern)}${x}（生年跨盘四化 ${K} 处）。`);
    } else
      s.push(`跨盘生年四化牵引：共检出 ${K} 处同名星跨盘落宫对照，可结合飞星互参强弱。`);
    return s;
  }
  if (e === "astrolabe-synastry") {
    const i = a.input, c = (da = r.synastryRelationship) != null ? da : "marriage", l = Ye(c).tagLabel, y = ((ma = (ha = i == null ? void 0 : i.person1) == null ? void 0 : ha.name) == null ? void 0 : ma.trim()) || "第一人", p = ((ga = (pa = i == null ? void 0 : i.person2) == null ? void 0 : pa.name) == null ? void 0 : ga.trim()) || "第二人", u = Array.isArray(a.aspects) ? a.aspects : [], g = Array.isArray(a.receptions) ? a.receptions : [], B = /* @__PURE__ */ new Set(["太阳", "月亮", "水星", "金星", "火星", "木星", "土星", "上升", "中天", "下降", "天底"]), M = (E) => !!(E && B.has(E)), D = [...u].filter((E) => M(E.person1Name) || M(E.person2Name)).sort((E, _) => {
      var C, F;
      return ((C = E.deviation) != null ? C : 99) - ((F = _.deviation) != null ? F : 99);
    }), K = (D.length >= 3 ? D : [...u].sort((E, _) => {
      var C, F;
      return ((C = E.deviation) != null ? C : 99) - ((F = _.deviation) != null ? F : 99);
    })).slice(0, 3).map((E) => {
      var _, C, F;
      return `${y}${(_ = E.person1Name) != null ? _ : ""}与${p}${(C = E.person2Name) != null ? C : ""}${(F = E.label) != null ? F : ""}${typeof E.deviation == "number" ? `(${E.deviation.toFixed(1)}°)` : ""}`;
    }).join("；");
    return s.push(
      `合盘场景（${l}）｜星盘互动：共命中 ${u.length} 条主要跨盘相位${K ? `（紧密个人相位：${K}）` : ""}。`
    ), s.push(
      g.length ? `接纳与互溶：检出 ${g.length} 组古典守护互溶或接纳，关系张力较有缓冲余地。` : "接纳与互溶：当前计算点未见守护互溶，重在对照落宫与相位实际互动。"
    ), s;
  }
  if (e === "qimen-lifetime") {
    const i = a.baseChart, c = Array.isArray(a.personalMarkers) ? a.personalMarkers : [];
    return i && s.push(
      `终身盘骨架：${i.isYangDun ? `阳遁${(fa = i.juShu) != null ? fa : ""}局` : `阴遁${($a = i.juShu) != null ? $a : ""}局`}，值符 ${(ba = i.zhiFu) != null ? ba : ""}、值使 ${(ya = i.zhiShi) != null ? ya : ""}。`
    ), c.length && s.push(
      `个人核心落宫：${c.slice(0, 2).map((l) => {
        var y, p;
        return `${(y = l.palaceName) != null ? y : ""}（${(p = l.traditionalSignificance) != null ? p : ""}）`;
      }).join("；")}。`
    ), s;
  }
  if (e === "residential") {
    const i = Array.isArray(a.agreements) ? a.agreements : [], c = Array.isArray(a.advice) ? a.advice : [];
    return i.length && s.push(
      `风水分层重点：${i.slice(0, 2).map((l) => {
        var y, p;
        return `[${(y = l.level) != null ? y : ""}] ${(p = l.title) != null ? p : ""}`;
      }).join("；")}。`
    ), c.length && s.push(`首要调整建议：${c[0]}`), s;
  }
  if (e === "fortune") {
    const i = a.overview, c = typeof a.scope == "string" ? a.scope : "", l = typeof (i == null ? void 0 : i.overallScore) == "number" ? i.overallScore : i == null ? void 0 : i.totalScore;
    return (i != null && i.headline || i != null && i.summary) && s.push(
      `${c === "yearly" ? "年运" : c === "monthly" ? "月运" : "日运"}总览${typeof l == "number" ? `（${i.overallTier ? `${i.overallTier} · ` : ""}综合分 ${l}）` : ""}：${(Sa = (va = i.headline) != null ? va : i.summary) != null ? Sa : ""}`
    ), i != null && i.summary && i.summary !== i.headline && s.push(i.summary), s;
  }
  if (e === "tarot") {
    const i = Array.isArray(a.cards) ? a.cards : [];
    if (i.length) {
      const c = i.filter((u) => typeof u.id == "number" && u.id <= 22).length, l = i.filter((u) => u.reversed || u.orientation === "reversed").length, y = /* @__PURE__ */ new Map();
      for (const u of i)
        if (u.element) {
          const g = u.element.replace(/（[^）]*）/gu, "").trim() || u.element;
          y.set(g, ((ja = y.get(g)) != null ? ja : 0) + 1);
        }
      const p = [...y.entries()].sort((u, g) => g[1] - u[1]).map(([u, g]) => `${u}${g}`).join("/");
      s.push(
        `牌阵落象：${i.slice(0, 4).map((u) => {
          var g, B, M;
          return `${((g = u.position) != null ? g : u.positionName) ? `${(B = u.position) != null ? B : u.positionName}·` : ""}${(M = u.name) != null ? M : ""}${u.reversed || u.orientation === "reversed" ? "(逆)" : ""}`;
        }).join("，")}。`
      ), s.push(
        `能量结构：大阿卡纳 ${c}/${i.length}、逆位 ${l}/${i.length}${p ? `；元素分布 ${p}` : ""}。`
      );
    }
    return s;
  }
  if (e === "lenormand") {
    const i = Array.isArray(a.cards) ? a.cards : [], c = Array.isArray(a.combinations) ? a.combinations : [];
    if (i.length) {
      const l = i.length >= 3 ? i[Math.floor(i.length / 2)] : i[0];
      s.push(
        `牌序主线：${i.slice(0, 5).map((p) => {
          var u;
          return `${(u = p.name) != null ? u : ""}`;
        }).join(" → ")}${l != null && l.name ? `（中心焦点：${l.name}）` : ""}。`
      );
      const y = c.filter((p) => p.source === "固定组合").slice(0, 2);
      y.length && s.push(
        `固定组合：${y.map((p) => {
          var u;
          return `${p.card1}+${p.card2}（${(u = p.conditioned) != null ? u : ""}）`;
        }).join("；")}。`
      );
    }
    return s;
  }
  if (e === "astrolabe") {
    const i = a.basis, c = Array.isArray(a.angles) ? a.angles : [], l = Array.isArray(a.points) ? a.points : [], y = Array.isArray(a.aspects) ? a.aspects : [], p = c.find((O) => {
      var x;
      return O.id === "asc" || ((x = O.name) == null ? void 0 : x.includes("上升"));
    }), u = l.find((O) => O.id === "sun"), g = l.find((O) => O.id === "moon"), B = Object.fromEntries(l.map((O) => {
      var x, L;
      return [(x = O.id) != null ? x : "", (L = O.name) != null ? L : ""];
    }));
    s.push(
      `本命骨架：${i != null && i.dayChart ? "昼盘" : "夜盘"}，${p ? `上升${p.sign}` : ""}${u ? `、太阳${u.sign}${u.house}宫` : ""}${g ? `、月亮${g.sign}${g.house}宫` : ""}。`
    );
    const M = /* @__PURE__ */ new Set([
      "sun",
      "moon",
      "mercury",
      "venus",
      "mars",
      "jupiter",
      "saturn",
      "uranus",
      "neptune",
      "pluto",
      "asc",
      "mc"
    ]), D = /* @__PURE__ */ new Set(["合相", "冲相", "刑相", "拱相", "六合"]), U = [...y].filter((O) => typeof O.deviation == "number").sort((O, x) => {
      var L, J;
      return ((L = O.deviation) != null ? L : 99) - ((J = x.deviation) != null ? J : 99);
    }), K = U.filter(
      (O) => {
        var x, L, J;
        return D.has((x = O.name) != null ? x : "") && M.has((L = O.first) != null ? L : "") && M.has((J = O.second) != null ? J : "");
      }
    ), E = U.filter((O) => {
      var x;
      return D.has((x = O.name) != null ? x : "");
    }), _ = (K.length >= 2 ? [...K, ...E.filter((O) => !K.includes(O))] : E.length > 0 ? E : U).slice(0, 4);
    _.length && s.push(
      `最紧核心相位：${_.map((O) => {
        var x, L, J, $e, be, Ge;
        return `${(L = B[(x = O.first) != null ? x : ""]) != null ? L : O.first}${(J = O.name) != null ? J : ""}${(be = B[($e = O.second) != null ? $e : ""]) != null ? be : O.second}(${((Ge = O.deviation) != null ? Ge : 0).toFixed(1)}°)`;
      }).join("；")}。`
    );
    const C = a.flow, F = [...(Aa = (Pa = C == null ? void 0 : C.transit) == null ? void 0 : Pa.aspects) != null ? Aa : []].sort((O, x) => {
      var L, J;
      return ((L = O.deviation) != null ? L : 99) - ((J = x.deviation) != null ? J : 99);
    }).slice(0, 2);
    return F.length && s.push(
      `当前行运触发：${F.map((O) => {
        var x;
        return `行运${O.movingName}${O.label}本命${O.natalName}(${((x = O.deviation) != null ? x : 0).toFixed(1)}°)`;
      }).join("；")}。`
    ), s;
  }
  if (e === "qizheng") {
    const i = a.mingDu, c = a.enNan, l = Array.isArray(a.aspects) ? a.aspects : [];
    s.push(
      `命度骨架：命主${String((Ea = (ka = a.mingZhu) != null ? ka : c == null ? void 0 : c.mingZhu) != null ? Ea : "")}、命度${(wa = i == null ? void 0 : i.xiu) != null ? wa : ""}宿（度主${(Na = i == null ? void 0 : i.duZhu) != null ? Na : ""}）${c ? `；恩星[${((Ma = c.enStars) != null ? Ma : []).join("、")}]、难星[${((Ia = c.nanStars) != null ? Ia : []).join("、")}]` : ""}。`
    ), (Ra = c == null ? void 0 : c.interactions) != null && Ra.length && s.push(
      `恩难交会：${c.interactions.slice(0, 3).map((u) => `${u.role}${u.star}${u.aspect}命主`).join("；")}。`
    );
    const y = (u, g) => !u || !g ? !1 : u.startsWith("罗睺") && g.startsWith("计都") || u.startsWith("计都") && g.startsWith("罗睺"), p = [...l].filter((u) => typeof u.orb == "number" && !y(u.star1, u.star2)).sort((u, g) => {
      var B, M;
      return ((B = u.orb) != null ? B : 99) - ((M = g.orb) != null ? M : 99);
    }).slice(0, 3);
    return p.length && s.push(
      `最紧本命吊照：${p.map((u) => {
        var g;
        return `${u.star1}${u.type}${u.star2}(${((g = u.orb) != null ? g : 0).toFixed(1)}°)`;
      }).join("；")}。`
    ), s;
  }
  if (e === "xiaoliuren") {
    const i = a.sequence, c = a.primary, l = a.evidenceAnalysis;
    return c != null && c.name && s.push(
      `三宫落点：${(Ta = (Ba = i == null ? void 0 : i.month) == null ? void 0 : Ba.name) != null ? Ta : ""} → ${(qa = (Oa = i == null ? void 0 : i.day) == null ? void 0 : Oa.name) != null ? qa : ""} → 主占「${c.name}」。`
    ), (_a = l == null ? void 0 : l.sanGongAnalysis) != null && _a.tiYongRelation && s.push(`体用定性：${l.sanGongAnalysis.tiYongRelation}。`), s;
  }
  if (e === "jinkoujue") {
    const i = a.positions, c = a.yinYangUse, l = a.evidenceAnalysis, y = Array.isArray(a.movements) ? a.movements.map((p) => p.name).filter(Boolean) : [];
    return i != null && i.renYuan && (i != null && i.guiShen) && (i != null && i.jiangShen) && (i != null && i.diFen) && s.push(
      `四位与发用：人元${(Ca = i.renYuan.stem) != null ? Ca : ""} / 贵神${(za = i.guiShen.god) != null ? za : ""}(${(Ga = i.guiShen.branch) != null ? Ga : ""}) / 将神${(xa = i.jiangShen.god) != null ? xa : ""}(${(Fa = i.jiangShen.branch) != null ? Fa : ""}) / 地分${(Va = i.diFen.branch) != null ? Va : ""}${c != null && c.usePosition ? `；以${c.usePosition}发用` : ""}。`
    ), y.length && s.push(`触发动象：${y.join("、")}。`), (La = (Da = l == null ? void 0 : l.counterEvidenceFacts) == null ? void 0 : Da[0]) != null && La.promptText && s.push(`反证提醒：${l.counterEvidenceFacts[0].promptText.replace("，力量条件偏弱", "")}`), s;
  }
  if (e === "taiyi") {
    const i = typeof a.yinYang == "string" ? a.yinYang : "", c = (Ha = (Wa = a.bureau) != null ? Wa : a.juNumber) != null ? Ha : a.ju, l = typeof a.taiyiPosition == "string" ? a.taiyiPosition : "", y = (Qa = (Ya = a.lordCount) != null ? Ya : a.hostCount) != null ? Qa : a.zhuSuan, p = (Ua = a.guestCount) != null ? Ua : a.keSuan, u = (Ka = (Za = a.setCount) != null ? Za : a.fixedCount) != null ? Ka : a.dingSuan, g = [
      c !== void 0 ? `${i}${c}局${l ? `（太乙落${l}）` : ""}` : "",
      y !== void 0 ? `主算${y}` : "",
      p !== void 0 ? `客算${p}` : "",
      u !== void 0 ? `定算${u}` : ""
    ].filter(Boolean);
    if (g.length) {
      const B = typeof y == "number" && typeof p == "number" ? y > p ? "（主算大于客算，偏利主方守成）" : p > y ? "（客算大于主算，偏利客方主动）" : "（主客算平，势均力敌）" : "";
      s.push(`主客定局：${g.join("、")}${B}。`);
    }
    return s;
  }
  if (e === "bazhai") {
    const i = Array.isArray(a.comparisons) ? a.comparisons : [], c = Array.isArray(a.mingPalaces) ? a.mingPalaces : [];
    if (i[0]) {
      const l = i[0], y = ((Xa = l.directions) != null ? Xa : []).filter((p) => p.mingLuck === "吉").map((p) => `${p.direction}(${p.ming})`).join("、");
      s.push(`命宅主线：命卦${l.mingGua}配${l.sitMountain}山${l.houseGua}宅（${l.match}）${y ? `；命卦四吉方：${y}` : ""}。`);
    } else if (c[0]) {
      const l = c[0], y = ((Ja = l.palaces) != null ? Ja : []).filter((p) => p.luck === "吉").map((p) => `${p.direction}(${p.label})`).join("、");
      s.push(`命卦主线：${l.gua}命${y ? `；四吉方：${y}` : ""}。`);
    }
    return s;
  }
  if (e === "xuankong") {
    const i = Array.isArray(a.charts) ? a.charts : [];
    if (i[0]) {
      const c = i[0], l = ((et = c.combinations) != null ? et : []).slice(0, 3).map((y) => y.name).filter(Boolean);
      s.push(
        `飞星主线：${(at = (nt = c.period) == null ? void 0 : nt.yuan) != null ? at : ""}${(st = (tt = c.period) == null ? void 0 : tt.yun) != null ? st : ""}运 ${(it = c.sitMountain) != null ? it : ""}山${(ot = c.facingMountain) != null ? ot : ""}向（${(rt = c.formation) != null ? rt : ""}）${l.length ? `；关键组合：${l.join("、")}` : ""}。`
      );
    }
    return s;
  }
  if (e === "almanac") {
    const i = a.recommendations;
    if (i) {
      const c = (ct = i.preferredDays) != null ? ct : [], l = c.slice(0, 3).map((y) => {
        var p, u;
        return `${y.date}(${y.dayOfficer}日${(u = (p = y.bestHours) == null ? void 0 : p[0]) != null && u.name ? `·${y.bestHours[0].name}` : ""})`;
      }).join("；");
      s.push(
        `择吉筛选：优选 ${c.length} 天、次选 ${((lt = i.secondaryDays) != null ? lt : []).length} 天、慎用 ${((ut = i.cautionDays) != null ? ut : []).length} 天${l ? `；首选：${l}` : ""}。`
      );
    }
    return s;
  }
  if (e === "chinese-name") {
    const i = a.analysis, c = a.relations;
    return i && (s.push(
      `姓名骨架：「${(dt = i.surname) != null ? dt : ""}${(ht = i.given) != null ? ht : ""}」三才${(pt = (mt = i.sancaiEvidence) == null ? void 0 : mt.combo) != null ? pt : ""}${c != null && c.sancaiFlow ? `（${c.sancaiFlow}）` : ""}${c != null && c.toneSummary ? `；平仄：${c.toneSummary}` : ""}。`
    ), c && s.push(
      `核查要点：谐音${(gt = c.homophones) != null && gt.length ? `见${c.homophones.join("、")}` : "无冲突"}${(ft = c.charFavorableHits) != null && ft.length ? `；补喜用：${c.charFavorableHits.join("、")}` : ""}${($t = c.charAvoidHits) != null && $t.length ? `；涉忌神：${c.charAvoidHits.join("、")}` : ""}。`
    )), s;
  }
  if (e === "chinese-naming") {
    const i = Array.isArray(a.candidates) ? a.candidates : [], c = a.relations;
    return i.length && s.push(
      `起名速览：共生成 ${i.length} 组候选（三才顺生 ${(bt = c == null ? void 0 : c.smoothSancaiCount) != null ? bt : 0} 组），前列推荐：${i.slice(0, 4).map((l) => l.fullName).join("、")}。`
    ), s;
  }
  if (e === "number-energy") {
    const i = a.magneticSummary, c = Array.isArray(a.energyPairs) ? a.energyPairs : [], l = a.primaryNumerology;
    if (c.length) {
      const y = c[0], p = c.at(-1);
      s.push(
        `磁场主线：起首「${(yt = y == null ? void 0 : y.span) != null ? yt : ""}」${(vt = y == null ? void 0 : y.name) != null ? vt : ""} → 收口「${(St = p == null ? void 0 : p.span) != null ? St : ""}」${(jt = p == null ? void 0 : p.name) != null ? jt : ""}（助益${(Pt = i == null ? void 0 : i.supportiveCount) != null ? Pt : 0}/守成${(At = i == null ? void 0 : i.steadyCount) != null ? At : 0}/考验${(kt = i == null ? void 0 : i.challengingCount) != null ? kt : 0}；主数${String((Et = a.primaryIndex) != null ? Et : "")}${l != null && l.level ? `·${l.level}` : ""}）。`
      );
    }
    return s;
  }
  if (e === "wuyun-liuqi") {
    const i = a.annualMovement, c = a.sitian, l = a.zaiquan;
    return (i != null && i.name || c != null && c.name) && s.push(
      `年度运气骨架：岁运${(wt = i == null ? void 0 : i.name) != null ? wt : ""}（${(Nt = i == null ? void 0 : i.element) != null ? Nt : ""}${(Mt = i == null ? void 0 : i.excess) != null ? Mt : ""}），上半年${(It = c == null ? void 0 : c.name) != null ? It : ""}司天，下半年${(Rt = l == null ? void 0 : l.name) != null ? Rt : ""}在泉。`
    ), s;
  }
  if (e === "huangji-jingshi") {
    const i = a.forecast, c = a.position, l = i == null ? void 0 : i.hexagrams;
    return (Bt = l == null ? void 0 : l.annual) != null && Bt.name ? s.push(
      `周期主线：值年卦「${l.annual.name}${l.annual.ganzhi ? `·${l.annual.ganzhi}` : ""}」${(Ot = (Tt = l.decade) == null ? void 0 : Tt.hexagram) != null && Ot.name ? `、十年卦「${l.decade.hexagram.name}」` : ""}${(_t = (qt = l.sixtyYear) == null ? void 0 : qt.hexagram) != null && _t.name ? `、六十年统卦「${l.sixtyYear.hexagram.name}」` : ""}${(zt = (Ct = l.yun) == null ? void 0 : Ct.hexagram) != null && zt.name ? `、运卦「${l.yun.hexagram.name}」` : ""}。`
    ) : (c != null && c.hui || c != null && c.yun || c != null && c.shi) && s.push(
      `周期坐标：第${(xt = (Gt = c.hui) == null ? void 0 : Gt.indexInYuan) != null ? xt : "?"}会、第${(Vt = (Ft = c.yun) == null ? void 0 : Ft.indexInYuan) != null ? Vt : "?"}运、第${(Lt = (Dt = c.shi) == null ? void 0 : Dt.indexInYuan) != null ? Lt : "?"}世。`
    ), s;
  }
  if (e === "minglu") {
    const i = a.bazi, c = a.ziwei, l = a.astrolabe, y = a.crossResonance, p = i == null ? void 0 : i.chart;
    if ((Ht = (Wt = p == null ? void 0 : p.pillars) == null ? void 0 : Wt.day) != null && Ht.gan && ((Yt = p.pillars.month) != null && Yt.zhi)) {
      const u = ((Ut = (Qt = p.usefulGod) == null ? void 0 : Qt.favorableWuxing) == null ? void 0 : Ut.join("、")) || "";
      s.push(
        `八字骨架：${p.pillars.day.gan}日主生于${p.pillars.month.zhi}月（${(Kt = (Zt = p.strength) == null ? void 0 : Zt.status) != null ? Kt : ""}），主格「${(Jt = (Xt = p.patternOverview) == null ? void 0 : Xt.pattern) != null ? Jt : ""}」${u ? `，喜用[${u}]` : ""}。`
      );
    }
    if ((es = c == null ? void 0 : c.natal) != null && es.soulBranch) {
      const u = ((ts = (as = (ns = c.natal.palaces) == null ? void 0 : ns.find((g) => g.name === "命宫")) == null ? void 0 : as.majorStars) == null ? void 0 : ts.map((g) => g.name).join("、")) || "借对宫";
      s.push(
        `紫微与星盘：紫微命宫${c.natal.soulBranch}（${u}·${(ss = c.natal.fiveElementsClass) != null ? ss : ""}）${l != null && l.points ? `；星盘上升${(rs = (os = (is = l.angles) == null ? void 0 : is.find((g) => g.id === "asc")) == null ? void 0 : os.sign) != null ? rs : ""}、太阳${(ls = (cs = l.points.find((g) => g.id === "sun")) == null ? void 0 : cs.sign) != null ? ls : ""}、月亮${(ds = (us = l.points.find((g) => g.id === "moon")) == null ? void 0 : us.sign) != null ? ds : ""}` : ""}。`
      );
    }
    return y && (((ms = (hs = y.resonances) == null ? void 0 : hs.length) != null ? ms : 0) > 0 || ((gs = (ps = y.divergences) == null ? void 0 : ps.length) != null ? gs : 0) > 0) && s.push(
      `跨盘核验：检出 ${($s = (fs = y.resonances) == null ? void 0 : fs.length) != null ? $s : 0} 项强共振信号、${(ys = (bs = y.divergences) == null ? void 0 : bs.length) != null ? ys : 0} 项跨盘张力。`
    ), s;
  }
  if (e === "bazi-reverse") {
    const i = a.input, c = Array.isArray(a.candidates) ? a.candidates : [], l = i != null && i.pillars ? [i.pillars.year, i.pillars.month, i.pillars.day, i.pillars.hour].filter(Boolean).join(" ") : "";
    return s.push(
      `反推主线：四柱「${l}」在 ${(vs = i == null ? void 0 : i.startYear) != null ? vs : ""}–${(Ss = i == null ? void 0 : i.endYear) != null ? Ss : ""} 年间共命中 ${c.length} 个候选时段。`
    ), c.length && s.push(
      `时间窗口：首段起于 ${(js = c[0].start) != null ? js : ""}；末段止于 ${(As = (Ps = c.at(-1)) == null ? void 0 : Ps.end) != null ? As : ""}。`
    ), s;
  }
  if (e === "instant") {
    const i = a.basis, c = a.bazi, l = a.ziwei, y = a.astrolabe, p = a.qizheng, u = [];
    return c != null && c.pillars && u.push(`即时四柱 ${["year", "month", "day", "hour"].map((g) => {
      var B, M, D;
      return (D = (M = (B = c.pillars) == null ? void 0 : B[g]) == null ? void 0 : M.ganZhi) != null ? D : "";
    }).join(" ")}（${(Es = (ks = c.patternOverview) == null ? void 0 : ks.pattern) != null ? Es : ""}）`), l != null && l.soulBranch && u.push(`即时紫微命宫${l.soulBranch}（${(ws = l.fiveElementsClass) != null ? ws : ""}）`), y != null && y.points && u.push(`即时星盘太阳${(Ms = (Ns = y.points.find((g) => g.id === "sun")) == null ? void 0 : Ns.sign) != null ? Ms : ""}、月亮${(Rs = (Is = y.points.find((g) => g.id === "moon")) == null ? void 0 : Is.sign) != null ? Rs : ""}`), p != null && p.mingGong && u.push(`即时七政命宫${p.mingGong}（命主${(Bs = p.mingZhu) != null ? Bs : ""}）`), (u.length || i != null && i.localDateTime) && s.push(`即时盘骨架：${(Ts = i == null ? void 0 : i.localDateTime) != null ? Ts : ""}｜${u.join("；") || "已按所选时刻起盘"}。`), s;
  }
  if (e === "qizheng-range" || e === "astrolabe-range") {
    const i = a.range, c = Array.isArray(a.branches) ? a.branches : [], l = (Os = i == null ? void 0 : i.totalSeconds) != null ? Os : 0, y = c.length <= 1 ? "全区间盘面骨架稳定无跳宫切换" : `共分化为 ${c.length} 个阶段分支`;
    return s.push(`出生范围概览：覆盖 ${l} 秒（本页第 ${(qs = i == null ? void 0 : i.startIndex) != null ? qs : 0}–${Math.max(0, ((_s = i == null ? void 0 : i.endIndex) != null ? _s : 1) - 1)} 秒），${y}。`), c.length >= 2 && s.push("核对要点：严禁私自选盘，须对照各分支命宫/宫位切换与共同稳定特征。"), s;
  }
  if (e === "ssgw") {
    const i = typeof a.title == "string" ? a.title : (Cs = a.lot) == null ? void 0 : Cs.title, c = typeof a.number == "number" ? a.number : void 0, l = (zs = a.details) == null ? void 0 : zs.此签核心;
    if (i) {
      const y = i.trim(), p = c && !/^第.+签/u.test(y) ? `第${c}签 ` : "";
      s.push(`灵签主线：${p}${y}${l ? `（${l}）` : ""}。`);
    }
    return s;
  }
  if (e === "zhuge") {
    const i = a.sign, c = typeof a.number == "number" ? a.number : void 0, l = typeof a.sourceSummary == "string" ? a.sourceSummary : "";
    return (i != null && i.poem || l) && s.push(`神数主线：${c ? `第${c}签` : "诸葛神数"}${l ? `（${l}）` : ""}。`), s;
  }
  return s;
}
export {
  en as A,
  To as B,
  Ro as C,
  or as D,
  cr as E,
  rr as F,
  lr as G,
  ur as H,
  dr as I,
  ui as J,
  Ye as K,
  Qo as L,
  Uo as M,
  Je as S,
  er as a,
  gr as b,
  Yo as c,
  Ui as d,
  nr as e,
  Ko as f,
  vo as g,
  Xi as h,
  hr as i,
  pr as j,
  io as k,
  co as l,
  eo as m,
  Jo as n,
  mr as o,
  nn as p,
  ar as q,
  tr as r,
  Xo as s,
  sr as t,
  ir as u,
  Le as v,
  Bo as w,
  Zs as x,
  Zo as y,
  Xe as z
};
