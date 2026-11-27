import { m as pe, d as Ne, S as Pe, F as Ue, p as ue, c as Ce, b as Je, e as Ke, T as le, q as Le, k as Xe, R as Ge, D as qe, t as Ve } from "./calendar-B2sdi6Qs.js";
import { s as fe } from "./json-value-BssMKh1L.js";
import { g as Ae, a as Re, c as Qe } from "./gods-hJmD3jCT.js";
import { d as ea, m as Oe, l as He, b as aa, h as ta, j as na, f as ia, e as sa } from "./rules-C8wSpAYV.js";
import { g as la } from "./astrolabe-CzHhfy9_.js";
import { baziIndependent as oa } from "./bazi-CiMKEX4c.js";
import { f as ra, d as ca, b as ha } from "./situation-digest-B3lJx-Uw.js";
import { f as ma, c as ya, d as da, e as ua } from "./ziwei-DHrjizXe.js";
import { a as Fe, b as Te } from "./luck-BjviQpFh.js";
import { c as $a, f as ga } from "./index-oPJ288Sd.js";
import { z as fa, d as pa } from "./ziwei-lbqiw7_2.js";
const wa = {
  木: ["翠绿", "青色", "墨绿"],
  火: ["朱红", "暖橙", "绛紫"],
  土: ["米黄", "焦糖", "暖咖"],
  金: ["银白", "浅金", "珍珠灰"],
  水: ["海蓝", "玄黑", "烟青"]
}, ba = {
  木: ["正东", "东南"],
  火: ["正南"],
  土: ["西南", "东北"],
  金: ["正西", "西北"],
  水: ["正北"]
}, Sa = {
  木: [3, 8],
  火: [2, 7],
  土: [5, 0],
  金: [4, 9],
  水: [1, 6]
}, va = /* @__PURE__ */ new Set(["建", "除", "满", "定", "成", "开"]), Da = /* @__PURE__ */ new Set(["破", "危", "闭"]), Ga = /* @__PURE__ */ new Set(["青龙", "明堂", "金匮", "天德", "玉堂", "司命"]), Ta = /* @__PURE__ */ new Set(["天刑", "朱雀", "白虎", "天牢", "玄武", "勾陈"]), Ma = {
  比肩: { career: 4, wealth: -1, relationship: 2, health: 3, decision: 3, tag: "自主协力", desc: "自我行动力增强，适合独立推进或与同辈并肩协作" },
  劫财: { career: 2, wealth: -6, relationship: -2, health: 1, decision: -3, tag: "竞争防破财", desc: "社交活跃但易有竞争与意外开销，合作需明晰账目边界" },
  食神: { career: 4, wealth: 6, relationship: 5, health: 5, decision: 4, tag: "才华吐秀", desc: "思路从容舒展，利于创意产出、沟通洽谈与温和聚财" },
  伤官: { career: 3, wealth: 4, relationship: -3, health: -2, decision: -1, tag: "锋芒破局", desc: "灵感敏锐、行动力快，但言辞易偏锐利，注意情绪与人际分寸" },
  偏财: { career: 4, wealth: 9, relationship: 4, health: 0, decision: 3, tag: "机会流动", desc: "偏财与资源流动加快，适合拓展客户、副业或把握弹性商机" },
  正财: { career: 6, wealth: 8, relationship: 4, health: 2, decision: 5, tag: "务实收获", desc: "踏实稳健、正财入袋之象，适合按计划收尾与兑现回报" },
  七杀: { career: 5, wealth: 1, relationship: -3, health: -5, decision: 2, tag: "承压攻坚", desc: "责任与压力并重，适合啃硬骨头但需防操劳过度或急躁冲突" },
  正官: { career: 8, wealth: 3, relationship: 4, health: 2, decision: 6, tag: "秩序得助", desc: "利于按规则办事、向上沟通汇报、树立口碑与契约推进" },
  偏印: { career: 3, wealth: -1, relationship: -2, health: 0, decision: 2, tag: "深思洞察", desc: "专注力与直觉较强，适合研究复盘、独立规划，宜防思虑过重" },
  正印: { career: 7, wealth: 2, relationship: 5, health: 5, decision: 6, tag: "贵人涵养", desc: "易得长辈、前辈或平台支持，适合学习考证与休养生息" }
}, Na = {
  官禄: "career",
  财帛: "wealth",
  夫妻: "relationship",
  交友: "relationship",
  迁移: "decision",
  疾厄: "health",
  福德: "health",
  命宫: "decision"
};
function oe(e) {
  return Math.max(32, Math.min(96, Math.round(e)));
}
function de(e) {
  return e >= 76 ? "旺" : e >= 60 ? "平" : "谨";
}
function Pa(e) {
  return e >= 86 ? "大吉" : e >= 75 ? "顺遂" : e >= 62 ? "平稳" : e >= 50 ? "谨慎" : "波动";
}
function Ee(e, t, s) {
  var g, h;
  const l = pe((g = e[0]) != null ? g : "甲"), u = Ne((h = e[1]) != null ? h : "子"), o = t.includes(l) ? "fav" : s.includes(l) ? "unfav" : "neutral", a = t.includes(u) ? "fav" : s.includes(u) ? "unfav" : "neutral";
  return { stemMatch: o, branchMatch: a, delta: (o === "fav" ? 5 : o === "unfav" ? -4 : 0) + (a === "fav" ? 6 : a === "unfav" ? -5 : 0) };
}
function ja(e) {
  var ee, ae, te;
  const { scope: t, calendar: s, bazi: l, ziwei: u, astrolabe: o, wuyunSummary: a, wuyunRelation: n, hours: $, monthlyDays: g, yearlyMonths: h } = e, c = [], r = { career: 68, wealth: 68, relationship: 68, health: 68, decision: 68 }, w = /* @__PURE__ */ new Set();
  let m = 68;
  if (t === "daily") {
    const f = s.dayOfficer.replace(/[日值神]/g, "").slice(0, 1);
    va.has(f) ? (m += 5, r.decision += 5, r.career += 3, c.push({
      label: `建除「${s.dayOfficer}」值日`,
      category: "almanac",
      impact: 5,
      sentiment: "positive",
      detail: "黄历建除属偏吉之日，利于开展常规事务与推进计划。"
    })) : Da.has(f) && (m -= 5, r.decision -= 5, c.push({
      label: `建除「${s.dayOfficer}」提醒`,
      category: "almanac",
      impact: -5,
      sentiment: "caution",
      detail: "传统建除提示今日宜守成复盘、避免冒进折腾。"
    })), Ga.has(s.twelveStar) ? (m += 4, r.career += 2, r.relationship += 2, c.push({
      label: `十二值神「${s.twelveStar}」黄道`,
      category: "almanac",
      impact: 4,
      sentiment: "positive",
      detail: "黄道值日气场通达，沟通接洽与出门办事更易顺手。"
    })) : Ta.has(s.twelveStar) && (m -= 3, r.health -= 2, c.push({
      label: `十二值神「${s.twelveStar}」黑道`,
      category: "almanac",
      impact: -3,
      sentiment: "caution",
      detail: "黑道值日主琐事偏多，重在留足缓冲、减少情绪摩擦。"
    }));
    const p = s.gods.filter(
      (y) => y.luck === "凶" && ["十恶大败", "杨公忌", "三娘煞", "四离", "四绝", "岁破", "月破"].includes(y.name)
    );
    if (p.length > 0) {
      const y = -Math.min(8, p.length * 4);
      m += y, r.decision += y, c.push({
        label: `民俗神煞提示（${p.map((k) => k.name).join("、")}）`,
        category: "almanac",
        impact: y,
        sentiment: "caution",
        detail: "传统择日避忌临日，重大签约、大额支出或搬迁事宜建议谨慎或延后。"
      });
    }
  } else if (t === "monthly" && (g != null && g.length)) {
    const f = g.filter((y) => y.rating === "优选").length, p = g.filter((y) => y.rating === "慎用").length;
    f >= 10 ? (m += 4, r.decision += 4, r.career += 2, c.push({
      label: `本月优选日充足（${f} 天）`,
      category: "almanac",
      impact: 4,
      sentiment: "positive",
      detail: `全月共 ${g.length} 天中占 ${f} 个优选日，关键事务可挑优选日集中落地。`
    })) : p >= 9 ? (m -= 3, r.decision -= 3, c.push({
      label: `本月慎用留意日偏多（${p} 天）`,
      category: "almanac",
      impact: -3,
      sentiment: "caution",
      detail: `全月共有 ${p} 天存在冲克或避忌信号，重要安排建议对照下方月历错峰。`
    })) : c.push({
      label: `本月吉凶分布均衡（优选 ${f} 天 · 慎用 ${p} 天）`,
      category: "almanac",
      impact: 0,
      sentiment: "neutral",
      detail: `全月共 ${g.length} 天，吉日与留意日错落分布，按常规节奏推进并挑优选日办大事即可。`
    });
  } else if (t === "yearly" && (h != null && h.length)) {
    const f = h.filter((y) => y.trend === "旺").length, p = h.filter((y) => y.trend === "谨").length;
    f >= 5 ? (m += 4, r.career += 4, r.wealth += 3, c.push({
      label: `全年旺月较多（${f} 个月）`,
      category: "bazi",
      impact: 4,
      sentiment: "positive",
      detail: `十二流月中共有 ${f} 个月趋势偏旺，推进主线计划的窗口期较为充裕。`
    })) : p >= 5 ? (m -= 3, r.decision -= 3, c.push({
      label: `全年波动转折月较多（${p} 个月）`,
      category: "bazi",
      impact: -3,
      sentiment: "caution",
      detail: `十二流月中共有 ${p} 个月提示谨慎，全年宜分阶段稳步推进、预留缓冲。`
    })) : c.push({
      label: `全年流月分布均衡（旺 ${f} 月 · 谨 ${p} 月）`,
      category: "bazi",
      impact: 0,
      sentiment: "neutral",
      detail: "十二流月强弱交替平和，顺势在旺月发力、谨月蓄力调整即可。"
    });
  }
  if (l) {
    const f = t === "daily" ? l.flowDayGanZhi : t === "monthly" ? l.flowMonthGanZhi : l.flowYearGanZhi, p = t === "daily" ? l.flowTenGods.day : t === "monthly" ? l.flowTenGods.month : l.flowTenGods.year, y = t === "daily" ? "流日" : t === "monthly" ? "流月" : "流年", k = Ee(f, l.favorableWuxing, l.unfavorableWuxing);
    if (k.delta !== 0) {
      m += k.delta;
      const T = k.delta > 0, H = pe((ee = f[0]) != null ? ee : "甲"), X = Ne((ae = f[1]) != null ? ae : "子");
      T ? (r.career += 5, r.wealth += 4, r.health += 4, r.decision += 5, w.add("喜用助力")) : (r.health -= 4, r.decision -= 4, w.add("逆势蓄力")), c.push({
        label: `${y}「${f}」五行${T ? "契合喜用" : "触及忌神"}`,
        category: "bazi",
        impact: k.delta,
        sentiment: T ? "positive" : "caution",
        detail: `${y}天干属${H}、地支属${X}，对照日主「${l.dayMaster}${l.dayMasterElement}」（喜${l.favorableWuxing.join("、") || "调候平衡"}），${T ? "能量顺畅加分" : "宜稳扎稳打、避免强求"}。`
      });
    }
    if (t !== "yearly") {
      const T = Ee(l.flowYearGanZhi, l.favorableWuxing, l.unfavorableWuxing);
      if (T.delta !== 0) {
        const H = Math.round(T.delta * 0.4);
        m += H, c.push({
          label: `流年「${l.flowYearGanZhi}」底盘气场`,
          category: "bazi",
          impact: H,
          sentiment: H > 0 ? "positive" : "caution",
          detail: `当前流年十神「${l.flowTenGods.year}」为阶段底色，${H > 0 ? "托底有力" : "需留意大环境消耗"}。`
        });
      }
    }
    const Z = Ma[p];
    Z && (r.career += Z.career, r.wealth += Z.wealth, r.relationship += Z.relationship, r.health += Z.health, r.decision += Z.decision, w.add(`${p} · ${Z.tag}`), c.push({
      label: `${y}十神「${p}」主事`,
      category: "bazi",
      impact: Math.round((Z.career + Z.wealth + Z.decision) / 3),
      sentiment: Z.career + Z.decision >= 6 ? "positive" : "neutral",
      detail: Z.desc
    }));
    const B = l.interactions.filter((T) => /冲|刑|害/.test(T)), J = l.interactions.filter((T) => /合|会/.test(T) && !/冲/.test(T));
    if (J.length > 0) {
      const T = Math.min(7, J.length * 3);
      m += T, r.relationship += 5, r.decision += 3, w.add("干支相合"), c.push({
        label: `命局触发相合（${J.length}处）`,
        category: "bazi",
        impact: T,
        sentiment: "positive",
        detail: `${J.slice(0, 2).join("；")}，主合作沟通与人际协调相对顺畅。`
      });
    }
    if (B.length > 0) {
      const T = -Math.min(9, B.length * 4);
      m += T, B.some((X) => X.includes("日柱") || X.includes("夫妻")) && (r.relationship -= 6), r.health -= 3, r.decision -= 3, w.add("防变动冲克"), c.push({
        label: `命局触发刑冲（${B.length}处）`,
        category: "bazi",
        impact: T,
        sentiment: "caution",
        detail: `${B.slice(0, 2).join("；")}，变动感增强，重要决定建议多核对一遍。`
      });
    }
    const K = l.shenshaHits.filter((T) => /天乙贵人|文昌|禄神|天德|月德|将星|太极/.test(T));
    if (K.length > 0) {
      const T = Math.min(6, K.length * 3);
      m += T, r.career += 4, r.decision += 3, w.add(K[0]), c.push({
        label: `岁运逢吉神（${K.slice(0, 2).join("、")}）`,
        category: "bazi",
        impact: T,
        sentiment: "positive",
        detail: "遇事较易得贵人提醒、前辈助力或临门转机。"
      });
    }
  }
  if (u) {
    const f = t === "daily" ? u.dailyMutagens : t === "monthly" ? u.monthlyMutagens : u.yearlyMutagens, p = t === "daily" ? "流日" : t === "monthly" ? "流月" : "流年";
    for (const y of f) {
      const k = Na[y.targetPalace];
      y.mutagen === "禄" ? (m += 4, r.wealth += 5, k && (r[k] += 5), w.add(`${p}化禄入${y.targetPalace}`), c.push({
        label: `紫微${p}${y.star}化禄入「${y.targetPalace}宫」`,
        category: "ziwei",
        impact: 4,
        sentiment: "positive",
        detail: `资源与顺遂感落入本命${y.targetPalace}宫，相关事务机会较多。`
      })) : y.mutagen === "权" ? (m += 3, r.career += 5, k && (r[k] += 4), c.push({
        label: `紫微${p}${y.star}化权入「${y.targetPalace}宫」`,
        category: "ziwei",
        impact: 3,
        sentiment: "positive",
        detail: `掌控感与推动力集中于本命${y.targetPalace}宫，适合主动担当。`
      })) : y.mutagen === "科" ? (m += 2, r.decision += 4, k && (r[k] += 3), c.push({
        label: `紫微${p}${y.star}化科入「${y.targetPalace}宫」`,
        category: "ziwei",
        impact: 2,
        sentiment: "positive",
        detail: `利于名声口碑、文书梳理与贵人点拨（本命${y.targetPalace}宫）。`
      })) : y.mutagen === "忌" && (m -= 4, k ? r[k] -= 6 : r.decision -= 3, w.add(`留意${y.targetPalace}宫`), c.push({
        label: `紫微${p}${y.star}化忌入「${y.targetPalace}宫」`,
        category: "ziwei",
        impact: -4,
        sentiment: "caution",
        detail: `本命${y.targetPalace}宫易有牵绊、反复或过度执着，宜提前留白化解。`
      }));
    }
  }
  if (o && o.topAspects.length > 0) {
    const f = o.topAspects.filter((y) => y.aspectLabel === "拱相" || y.aspectLabel === "六合"), p = o.topAspects.filter((y) => y.aspectLabel === "刑相" || y.aspectLabel === "冲相");
    if (f.length > 0) {
      const y = f[0];
      m += 3, r.relationship += 3, r.decision += 3, c.push({
        label: `行运${y.movingName}${y.aspectLabel}本命${y.natalName}`,
        category: "astrolabe",
        impact: 3,
        sentiment: "positive",
        detail: `星盘流动呈和谐相位（匹配度 ${Math.round(y.strength)}%），心境与节奏更易顺畅对齐。`
      });
    }
    if (p.length > 0) {
      const y = p[0];
      m -= 3, r.health -= 2, r.relationship -= 2, c.push({
        label: `行运${y.movingName}${y.aspectLabel}本命${y.natalName}`,
        category: "astrolabe",
        impact: -3,
        sentiment: "caution",
        detail: `存在张力相位（匹配度 ${Math.round(y.strength)}%），提示该议题需更多耐心与弹性处理。`
      });
    }
  }
  if (t === "yearly" && a) {
    let f = 0, p = "neutral";
    n === "顺化" || n === "同气" ? (f = 3, p = "positive", m += f, r.health += 3) : (n === "天刑" || n === "不和") && (f = -3, p = "caution", m += f, r.health -= 3), c.push({
      label: `年度五运六气${n ? `（${n}）` : "节律"}`,
      category: "wuyun",
      impact: f,
      sentiment: p,
      detail: a
    });
  }
  if (w.size === 0)
    if (t === "yearly")
      w.add(`${s.ganzhi.year}年`), n && w.add(`运气${n}`), w.add(`${s.nayin.year}`);
    else if (t === "monthly") {
      if (w.add(`${s.ganzhi.month}月`), w.add(s.solarTerm), g != null && g.length) {
        const f = g.filter((p) => p.rating === "优选").length;
        w.add(`优选${f}天`);
      }
    } else
      w.add(s.dayOfficer), w.add(s.twelveStar), w.add(`${s.ganzhi.day}日`);
  const v = oe(m), b = Pa(v), S = oe(r.career), D = oe(r.wealth), P = oe(r.relationship), N = oe(r.health), C = oe(r.decision), G = l ? t === "daily" ? l.flowTenGods.day : t === "monthly" ? l.flowTenGods.month : l.flowTenGods.year : null, x = t === "daily" ? "今日" : t === "monthly" ? "本月" : "本年", A = t === "daily" ? s.ganzhi.day : t === "monthly" ? s.ganzhi.month : s.ganzhi.year, L = t === "daily" ? `${s.dayOfficer} / ${s.twelveStar}` : t === "monthly" ? `${s.solarTerm}月令` : `${s.nayin.year}${n ? ` · 运气${n}` : ""}`, Y = [
    {
      id: "career",
      label: "事业学业",
      score: S,
      trend: de(S),
      summary: l ? `十神「${G}」主导${x}工作节奏，${S >= 75 ? "推进顺畅、表现力与条理性佳" : S >= 60 ? "稳步推进即可，宜做好手头交付" : "事务较杂或压力偏高，建议先抓重点"}。` : `${t === "daily" ? `${s.dayOfficer}值令，` : `${A}气场下，`}${S >= 72 ? "适合处理日常推进、协作沟通与按计划落地" : "建议保持节奏稳定，避免同时铺开太多战线"}。`
    },
    {
      id: "wealth",
      label: "财富资源",
      score: D,
      trend: de(D),
      summary: l ? `${D >= 75 ? "财气与资源周转较顺，利于洽谈回报、梳理账目与稳健进账" : D >= 60 ? "正财平稳，大额消费与冲动投资宜按预算把控" : "易有计划外开销或竞争分流，守住现金流与合约细节"}。` : `${t === "daily" ? `财神方位在${s.dailyDirections.wealth}；` : ""}${D >= 70 ? "常规收支与资源周转较为顺遂" : "重要花销建议货比三家、避免盲目跟风"}。`
    },
    {
      id: "relationship",
      label: "感情人际",
      score: P,
      trend: de(P),
      summary: l ? `${P >= 75 ? "人缘亲和力上升，适合约见沟通、增进默契或修复误会" : P >= 60 ? "相处以平常心和真诚倾听为主，少在细节上较真" : "存在支冲或情绪张力，沟通前先稳住语气，避免翻旧账"}。` : `${t === "daily" ? `喜神在${s.dailyDirections.joy}、阳贵在${s.dailyDirections.yangGui}；` : ""}${P >= 70 ? "人际往来相对融洽" : "多换位思考，减少无谓争执"}。`
    },
    {
      id: "health",
      label: "身心节律",
      score: N,
      trend: de(N),
      summary: `${N >= 75 ? "精气神整体在线，适合规律运动与温和作息" : N >= 60 ? "能量中等平稳，注意劳逸结合与按时休息" : "消耗感偏明显，务必减少熬夜与高负荷连轴转"}。`
    },
    {
      id: "decision",
      label: "决策行动",
      score: C,
      trend: de(C),
      summary: `${C >= 75 ? "判断力与外部助力配合较好，适合拍板关键节点与推进正事" : C >= 60 ? "可按常规推进，重要事项做好二次复核更稳妥" : "变数信号偏多，重大签约或跨步决策宜暂缓观察"}。`
    }
  ], q = (te = A[0]) != null ? te : "甲", R = l != null && l.favorableWuxing.length ? l.favorableWuxing.slice(0, 2) : [pe(q)], _ = [...new Set(R.flatMap((f) => {
    var p;
    return (p = wa[f]) != null ? p : [];
  }))].slice(0, 3), O = [
    .../* @__PURE__ */ new Set([
      ...R.flatMap((f) => {
        var p;
        return (p = ba[f]) != null ? p : [];
      }),
      ...t === "daily" ? [s.dailyDirections.wealth, s.dailyDirections.joy] : []
    ])
  ].slice(0, 3), ne = [...new Set(R.flatMap((f) => {
    var p;
    return (p = Sa[f]) != null ? p : [];
  }))].slice(0, 4), U = $ ? $.filter((f) => f.rating === "吉").slice(0, 3).map((f) => `${f.name}(${f.range})`) : void 0, V = l ? [
    ...v >= 72 ? ["主动推进核心计划", "约见重要人物或合作洽谈"] : ["梳理手头待办与复盘优化", "稳妥完成既定任务"],
    ...G && /印|食/.test(G) ? ["学习研究、文案梳理、调养身心"] : [],
    ...G && /财|官/.test(G) ? ["客户跟进、财务对账、落实契约"] : [],
    ...t === "daily" ? s.recommends.filter((f) => f !== "诸事不宜").slice(0, 2) : []
  ].slice(0, 4) : t === "daily" ? s.recommends.slice(0, 4) : t === "monthly" ? ["对照本月优选吉日推进关键事项", "顺应节气交替调整作息节奏", "做好月度资源盘点与沟通协调"] : ["顺应年度主旋律分阶段推进目标", "在旺月发力布局、在波动月守稳沉淀", "重视长期信用与身心续航"], Q = l ? [
    ...v < 65 ? ["避免情绪化拍板或临时大额支出"] : ["保持节奏，不因顺遂而忽略核对细节"],
    ...l.interactions.some((f) => /冲/.test(f)) ? ["留意人际沟通语气与出行安全缓冲"] : [],
    ...t === "daily" ? s.avoids.filter((f) => f !== "余事勿取").slice(0, 2) : []
  ].slice(0, 4) : t === "daily" ? s.avoids.slice(0, 4) : t === "monthly" ? ["避开慎用日敲定重大合同或大额开支", "注意节气前后作息与情绪波动"] : ["忌盲目透支体力或高杠杆冒进", "留意转折流月做好预案留白"], ie = l ? `「${A}${t === "daily" ? "日" : t === "monthly" ? "月" : "年"} · ${G}主事」${x}综合评级${b}（${v}分）— ${v >= 75 ? "契合个人喜用或吉神助力，适合把握节奏主动作为" : v >= 60 ? "走势整体平稳可控，稳扎稳打更容易出成果" : "存在冲克或忌神牵绊，重在守稳边界、留出余地"}` : `「${A}${t === "daily" ? "日" : t === "monthly" ? "月" : "年"} · ${L}」${x}通用趋势${b}（${v}分）— 建议参考以下五维趋势与行动指引安排节奏`;
  return {
    overallScore: v,
    overallTier: b,
    headline: ie,
    keywords: [...w].slice(0, 5),
    scoreFactors: c,
    dimensions: Y,
    actionGuide: {
      suitable: V.length ? V : ["按部就班推进日常事项"],
      caution: Q.length ? Q : ["忌急躁冒进、忌熬夜透支"],
      luckyElements: {
        wuxing: R,
        colors: _,
        directions: O,
        numbers: ne,
        ...U != null && U.length ? { hours: U } : {},
        focusTip: l ? `个人喜用偏向「${R.join("、")}」，穿戴或办公环境可适度点缀${_.join("/")}，优先面向${O.join("/")}展开专注工作。` : `当日财位在${s.dailyDirections.wealth}、喜神在${s.dailyDirections.joy}，宜结合自身实际节奏灵活安排。`
      }
    }
  };
}
const ka = [
  "00:00-01:00",
  "01:00-03:00",
  "03:00-05:00",
  "05:00-07:00",
  "07:00-09:00",
  "09:00-11:00",
  "11:00-13:00",
  "13:00-15:00",
  "15:00-17:00",
  "17:00-19:00",
  "19:00-21:00",
  "21:00-23:00",
  "23:00-24:00"
], za = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"], Me = /* @__PURE__ */ new Set(["青龙", "明堂", "金匮", "天德", "玉堂", "司命"]), xa = /* @__PURE__ */ new Set(["建", "除", "满", "定", "成", "开"]), Za = /* @__PURE__ */ new Set(["破", "危", "闭"]);
function we(e) {
  return String(e).padStart(2, "0");
}
function be(e, t, s) {
  return `${e}-${we(t)}-${we(s)}`;
}
function Ea(e, t) {
  const s = e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0);
  return t === 2 ? s ? 29 : 28 : [4, 6, 9, 11].includes(t) ? 30 : 31;
}
function je(e, t) {
  var c, r, w, m, v, b;
  if (!t)
    return { scoreDelta: 0, clashNotes: [], harmonyNotes: [], favHit: !1 };
  const s = (c = e[0]) != null ? c : "甲", l = (r = e[1]) != null ? r : "子", u = le(t.dayMaster, s), o = pe(s), a = Ne(l);
  let n = 0, $ = !1;
  t.favorableWuxing.includes(o) ? (n += 5, $ = !0) : t.unfavorableWuxing.includes(o) && (n -= 4), t.favorableWuxing.includes(a) ? (n += 6, $ = !0) : t.unfavorableWuxing.includes(a) && (n -= 5);
  const g = [], h = [];
  return ue(l, (w = t.natalPillars.day[1]) != null ? w : "") ? (n -= 8, g.push("冲日支")) : Le(l, (m = t.natalPillars.day[1]) != null ? m : "") && (n += 4, h.push("合日支")), ue(l, (v = t.natalPillars.year[1]) != null ? v : "") && (n -= 4, g.push("冲年支")), ue(l, (b = t.natalPillars.month[1]) != null ? b : "") && (n -= 4, g.push("冲月支")), { scoreDelta: n, tenGod: u, clashNotes: g, harmonyNotes: h, favHit: $ };
}
function Ia(e, t, s, l) {
  const u = Pe.fromYmd(e, t, s).getLunarDay(), o = u.getSixtyCycle().getName();
  return u.getHours().map((n, $) => {
    var D, P, N;
    const g = n.getSixtyCycle().getName(), h = (D = g[1]) != null ? D : "子", c = $ === 12 ? Ue(o, 1)[1] : o[1], r = ea(c, h), w = Me.has(r), m = je(g, l);
    let v = 65 + (w ? 8 : -3) + m.scoreDelta;
    l && ue(h, (P = l.flowDayGanZhi[1]) != null ? P : "") && (v -= 4);
    const b = v >= 74 ? "吉" : v >= 58 ? "平" : "慎", S = [];
    return S.push(w ? `${r}黄道` : r), m.tenGod && S.push(m.tenGod), m.clashNotes.length ? S.push(m.clashNotes.join("、")) : m.harmonyNotes.length ? S.push(m.harmonyNotes.join("、")) : m.favHit && S.push("喜用助力"), {
      name: $ === 0 ? "早子时" : $ === 12 ? "晚子时" : `${h}时`,
      range: (N = ka[$]) != null ? N : "",
      ganzhi: g,
      twelveStar: r,
      ...m.tenGod ? { tenGod: m.tenGod } : {},
      rating: b,
      note: S.join(" · ")
    };
  });
}
function Wa(e, t, s) {
  const l = Ea(e, t), u = [], o = /* @__PURE__ */ new Set(), a = Array.from({ length: l }, (n, $) => {
    const g = $ + 1, h = Pe.fromYmd(e, t, g), c = h.getLunarDay(), r = Ce.fromYmdHms(e, t, g, 12, 0, 0), w = r.getSixtyCycleHour().getSixtyCycleDay(), m = w.getMonth().getEarthBranch().getName(), v = w.getSixtyCycle().getName(), b = v[1], S = Oe(m, b), D = He(m, b), P = h.getTerm(), N = P.getJulianDay().getSolarTime();
    N.getYear() === e && N.getMonth() === t && N.getDay() === g && !o.has(P.getName()) && (o.add(P.getName()), u.push({
      name: P.getName(),
      date: be(e, t, g),
      time: `${we(N.getHour())}:${we(N.getMinute())}`
    }));
    const C = S.replace(/[日值神]/g, "").slice(0, 1);
    let G = 68;
    xa.has(C) ? G += 6 : Za.has(C) && (G -= 6), Me.has(D) ? G += 5 : G -= 3;
    const x = je(v, s);
    G += x.scoreDelta;
    const L = [
      ...Ae(h, r),
      ...Re(c.getMonth(), c.getDay(), v)
    ].filter((O) => O.luck === "凶" && ["十恶大败", "杨公忌", "三娘煞", "四离", "四绝", "岁破", "月破"].includes(O.name)).map((O) => O.name);
    L.length > 0 && (G -= Math.min(8, L.length * 4));
    const Y = Math.max(35, Math.min(95, Math.round(G))), q = Y >= 75 ? "优选" : Y >= 60 ? "平稳" : "慎用", R = x.clashNotes.length ? x.clashNotes[0] : L.length ? L[0] : x.harmonyNotes.length ? x.harmonyNotes[0] : x.favHit ? "喜用日" : Me.has(D) ? D : `${S}日`, _ = new Date(Date.UTC(e, t - 1, g)).getUTCDay();
    return {
      date: be(e, t, g),
      day: g,
      weekday: za[_],
      weekdayIndex: _,
      lunarDate: c.toString(),
      dayGanZhi: v,
      dayOfficer: S,
      twelveStar: D,
      ...x.tenGod ? { tenGod: x.tenGod } : {},
      score: Y,
      rating: q,
      tag: R
    };
  });
  return { solarTerms: u, days: a };
}
function Ca(e, t, s) {
  const l = Je.fromIndex(e, 3), u = Array.from({ length: 13 }, (o, a) => {
    const n = l.next(a * 2), $ = n.getJulianDay().getSolarTime(), g = Fe({
      year: $.getYear(),
      month: $.getMonth(),
      day: $.getDay(),
      hour: $.getHour(),
      minute: $.getMinute(),
      second: $.getSecond()
    });
    return { name: n.getName(), timestamp: g };
  });
  return Array.from({ length: 12 }, (o, a) => {
    var C;
    const n = u[a].timestamp, $ = u[a + 1].timestamp, g = Math.floor((n + $) / 2), h = Te(n), c = Te($), w = Ke(new Date(g)).ganzhi.month, m = je(w, t);
    let v = 68 + m.scoreDelta;
    const b = s == null ? void 0 : s[a], S = (C = b == null ? void 0 : b.mutagenPlacements) == null ? void 0 : C.map(
      (G) => {
        var x, A, L;
        return `${G.star}化${G.mutagen}→${(L = (A = (x = G.natalPalace) != null ? x : G.targetPalace) != null ? A : G.targetName) != null ? L : ""}`;
      }
    );
    if (b != null && b.mutagenPlacements)
      for (const G of b.mutagenPlacements)
        (G.mutagen === "禄" || G.mutagen === "权") && (v += 3), G.mutagen === "忌" && (v -= 4);
    const D = Math.max(35, Math.min(95, Math.round(v))), P = D >= 75 ? "旺" : D >= 60 ? "平" : "谨", N = [];
    return m.tenGod && N.push(`${m.tenGod}月`), m.favHit && N.push("喜用临月"), m.clashNotes.length ? N.push(m.clashNotes.join("、")) : m.harmonyNotes.length && N.push(m.harmonyNotes.join("、")), b != null && b.natalPalaceName && N.push(`流月叠${b.natalPalaceName}`), N.length || N.push(`${u[a].name}节令，流月${w}`), {
      monthIndex: a + 1,
      jieName: u[a].name,
      startDate: be(h.year, h.month, h.day),
      endDate: be(c.year, c.month, c.day),
      monthGanZhi: w,
      ...m.tenGod ? { tenGod: m.tenGod } : {},
      ...b != null && b.natalPalaceName ? { ziweiPalace: b.natalPalaceName } : {},
      ...S != null && S.length ? { ziweiMutagens: S } : {},
      score: D,
      trend: P,
      note: N.join(" · ")
    };
  });
}
const La = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"], Aa = {
  daily: "日运",
  monthly: "月运",
  yearly: "年运"
}, Ie = {
  general: "综合运势",
  career: "事业工作",
  wealth: "财富资源",
  relationship: "感情人际",
  academic: "学业考证",
  health: "身心健康",
  decision: "决策出行"
}, We = {
  dayun: "大运",
  year: "流年",
  month: "流月",
  day: "流日",
  hour: "流时",
  "natal-year": "年柱",
  "natal-month": "月柱",
  "natal-day": "日柱",
  "natal-hour": "时柱"
};
function Se(e) {
  return String(e).padStart(2, "0");
}
function Ra(e, t) {
  const s = e % 4 === 0 && (e % 100 !== 0 || e % 400 === 0);
  return t === 2 ? s ? 29 : 28 : [4, 6, 9, 11].includes(t) ? 30 : 31;
}
function Oa(e, t, s) {
  var w, m, v, b;
  const l = Date.parse(s), u = Number.isFinite(l) ? l : Date.now(), o = Te(u), a = (w = t == null ? void 0 : t.year) != null ? w : o.year, n = e === "yearly" ? (m = t == null ? void 0 : t.month) != null ? m : 6 : (v = t == null ? void 0 : t.month) != null ? v : o.month, $ = e === "daily" ? (b = t == null ? void 0 : t.day) != null ? b : o.day : 15, g = Ra(a, n);
  if ($ < 1 || $ > g)
    throw new Error(`${a}年${n}月没有第 ${$} 日，请检查目标日期。`);
  const h = $, c = `${a}-${Se(n)}-${Se(h)}T12:00:00+08:00`, r = e === "daily" ? `${a}年${n}月${h}日` : e === "monthly" ? `${a}年${n}月` : `${a}年`;
  return { year: a, month: n, day: h, anchorIso: c, targetLabel: r };
}
function Ha(e, t, s) {
  const l = Pe.fromYmd(e, t, s), u = l.getLunarDay(), o = Ce.fromYmdHms(e, t, s, 12, 0, 0), a = Xe(e, t, s, 12, 0, 0), n = new Date(Date.UTC(e, t - 1, s)).getUTCDay(), $ = a.year, g = a.month, h = a.day, c = g[1], r = h[0], w = h[1], { recommends: m, avoids: v } = aa(c, h), b = ta(w);
  return {
    targetDate: `${e}-${Se(t)}-${Se(s)}`,
    year: e,
    month: t,
    day: s,
    weekday: La[n],
    lunarDate: u.toString(),
    solarTerm: l.getTerm().getName(),
    ganzhi: { year: $, month: g, day: h },
    nayin: { year: Ge($), month: Ge(g), day: Ge(h) },
    dayOfficer: Oe(c, w),
    twelveStar: He(c, w),
    twentyEightStar: sa(n, w).name,
    nineStar: ia(l).fullName,
    clash: `冲${b.oppositeBranch}，煞${b.ominous}`,
    recommends: m,
    avoids: v,
    dailyDirections: na(r),
    gods: [
      ...Ae(l, o),
      ...Re(u.getMonth(), u.getDay(), h)
    ].map((S) => {
      var D;
      return {
        name: S.name,
        luck: S.luck,
        source: (D = S.source) != null ? D : Qe(S.name)
      };
    })
  };
}
function se(e, t, s, l) {
  var n, $;
  const u = (n = t[1]) != null ? n : "", o = ($ = l[1]) != null ? $ : "", a = [];
  return ue(u, o) && a.push(`${e}${t}与${s}${l}六冲`), Le(u, o) && a.push(`${e}${t}与${s}${l}六合`), qe(u, o) && a.push(`${e}${t}与${s}${l}相害`), u !== o && Ve(u, o) && a.push(`${e}${t}与${s}${l}相刑`), a;
}
async function Ye(e, t, s, l) {
  var C, G, x, A, L, Y, q, R, _, O, ne, U, V, Q, ie, ee, ae, te, f, p, y, k, Z, B, J, K, T, H, X, re, ce, he, me, i, $e, I, ke, ze, xe;
  const u = (C = e.scope) != null ? C : "daily", o = Oa(u, e.target, s), a = Ha(o.year, o.month, o.day), n = u === "yearly" ? $a({ year: o.year }) : null, $ = n ? `${n.input.yearGanZhi}年岁运「${n.annualMovement.element}${n.annualMovement.strength}」，司天「${n.sitian.name}」，在泉「${n.zaiquan.name}」` : null, g = !!(e.birth || e.birthRange), h = [];
  let c = null, r = null, w = null, m, v = [], b = null;
  if (g) {
    const Be = Date.parse(o.anchorIso), Ze = ((G = e.birth) == null ? void 0 : G.clock.kind) === "exact" && e.gender !== void 0;
    let ge = Ze;
    if (Ze && e.birth) {
      const d = Fe({
        year: e.birth.year,
        month: e.birth.month,
        day: e.birth.day,
        hour: e.birth.clock.kind === "exact" ? e.birth.clock.hour : 12,
        minute: e.birth.clock.kind === "exact" ? e.birth.clock.minute : 0,
        second: 0
      });
      Be < d && (ge = !1, h.push({ system: "流运大运对比", reason: "所选运势时期早于出生时间，已跳过岁运交接对照，仅保留本命结构参考。" }));
    }
    if (c = (await oa({
      question: t,
      ...e.birth ? { birth: e.birth } : {},
      ...e.birthRange ? { birthRange: e.birthRange } : {},
      ...e.gender ? { gender: e.gender } : {},
      ...ge ? { referenceTime: o.anchorIso } : {},
      ...ge && u === "yearly" && o.year >= 1900 && o.year <= 2199 ? { timelineYear: o.year } : {}
    })).data, c.chart && c.located) {
      const d = c.chart, M = c.located, z = [];
      for (const j of M.evidence.comparisons) {
        if (!j.relations.length) continue;
        const F = `${(x = We[j.source]) != null ? x : j.source}${j.sourceGanZhi}`, ye = `${(A = We[j.target]) != null ? A : j.target}${j.targetGanZhi}`;
        z.push(`${F}与${ye}：${j.relations.map((E) => E.name).join("、")}`);
      }
      for (const j of M.evidence.formations)
        z.push(`构成${j.branches.join("")}${j.name}${j.element}`);
      const W = [
        ...new Set(
          M.shensha.layers.flatMap(
            (j) => j.entries.map((F) => F.name)
          )
        )
      ];
      r = {
        dayMaster: d.pillars.day.gan,
        dayMasterElement: d.pillars.day.stemElement,
        strengthStatus: d.strength.status,
        pattern: d.patternOverview.pattern,
        useful: d.usefulGod.useful,
        favorableWuxing: [...d.usefulGod.favorableWuxing],
        unfavorableWuxing: [...d.usefulGod.unfavorableWuxing],
        natalPillars: {
          year: d.pillars.year.ganZhi,
          month: d.pillars.month.ganZhi,
          day: d.pillars.day.ganZhi,
          hour: d.pillars.hour.ganZhi
        },
        dayunGanZhi: (Y = (L = M.cycle) == null ? void 0 : L.ganZhi) != null ? Y : null,
        flowYearGanZhi: M.year.ganZhi,
        flowMonthGanZhi: M.month.ganZhi,
        flowDayGanZhi: M.day.ganZhi,
        flowTenGods: {
          ...M.cycle ? { dayun: M.cycle.pillar.tenGod } : {},
          year: M.year.tenGod,
          month: M.month.tenGod,
          day: M.day.tenGod
        },
        interactions: z,
        shenshaHits: W
      };
    } else if (c.chart) {
      const d = c.chart, M = [
        ...se("流年", a.ganzhi.year, "日柱", d.pillars.day.ganZhi),
        ...se("流月", a.ganzhi.month, "日柱", d.pillars.day.ganZhi),
        ...se("流日", a.ganzhi.day, "日柱", d.pillars.day.ganZhi)
      ];
      r = {
        dayMaster: d.pillars.day.gan,
        dayMasterElement: d.pillars.day.stemElement,
        strengthStatus: d.strength.status,
        pattern: d.patternOverview.pattern,
        useful: d.usefulGod.useful,
        favorableWuxing: [...d.usefulGod.favorableWuxing],
        unfavorableWuxing: [...d.usefulGod.unfavorableWuxing],
        natalPillars: {
          year: d.pillars.year.ganZhi,
          month: d.pillars.month.ganZhi,
          day: d.pillars.day.ganZhi,
          hour: d.pillars.hour.ganZhi
        },
        dayunGanZhi: null,
        flowYearGanZhi: a.ganzhi.year,
        flowMonthGanZhi: a.ganzhi.month,
        flowDayGanZhi: a.ganzhi.day,
        flowTenGods: {
          year: le(d.pillars.day.gan, (q = a.ganzhi.year[0]) != null ? q : "甲"),
          month: le(d.pillars.day.gan, (R = a.ganzhi.month[0]) != null ? R : "甲"),
          day: le(d.pillars.day.gan, (_ = a.ganzhi.day[0]) != null ? _ : "甲")
        },
        interactions: M,
        shenshaHits: [],
        precisionNote: "未提供性别或参考时刻早于出生，未计算精确大运与岁运神煞。"
      };
    } else if (c.unknown) {
      const d = c.unknown.segments[0], M = (ne = (O = c.unknown.common.year) != null ? O : d == null ? void 0 : d.pillars.year.ganZhi) != null ? ne : "", z = (V = (U = c.unknown.common.month) != null ? U : d == null ? void 0 : d.pillars.month.ganZhi) != null ? V : "", W = (ie = (Q = c.unknown.common.day) != null ? Q : d == null ? void 0 : d.pillars.day.ganZhi) != null ? ie : "", j = (ae = (ee = W[0]) != null ? ee : d == null ? void 0 : d.pillars.day.gan) != null ? ae : "甲", F = c.unknown.segments.length ? d.usefulGod.favorableWuxing.filter(
        (ve) => c.unknown.segments.every((De) => De.usefulGod.favorableWuxing.includes(ve))
      ) : [], ye = c.unknown.segments.length ? d.usefulGod.unfavorableWuxing.filter(
        (ve) => c.unknown.segments.every((De) => De.usefulGod.unfavorableWuxing.includes(ve))
      ) : [], E = [
        ...W ? se("流日", a.ganzhi.day, "日柱", W) : [],
        ...M ? se("流日", a.ganzhi.day, "年柱", M) : [],
        ...W ? se("流月", a.ganzhi.month, "日柱", W) : [],
        ...W ? se("流年", a.ganzhi.year, "日柱", W) : []
      ];
      r = {
        dayMaster: j,
        dayMasterElement: (te = d == null ? void 0 : d.pillars.day.stemElement) != null ? te : "",
        strengthStatus: (f = c.unknown.commonStrength) != null ? f : "时辰未定（按多候选参考）",
        pattern: (p = c.unknown.commonOrdinaryPattern) != null ? p : "时辰未定",
        useful: F.length ? `各候选共同喜${F.join("、")}` : "因出生时辰未定，喜用随候选时段变化",
        favorableWuxing: F,
        unfavorableWuxing: ye,
        natalPillars: {
          year: M || "多候选交界",
          month: z || "多候选交界",
          day: W || "多候选交界",
          hour: (y = c.unknown.common.hour) != null ? y : "未知时辰"
        },
        dayunGanZhi: null,
        flowYearGanZhi: a.ganzhi.year,
        flowMonthGanZhi: a.ganzhi.month,
        flowDayGanZhi: a.ganzhi.day,
        flowTenGods: {
          year: le(j, (k = a.ganzhi.year[0]) != null ? k : "甲"),
          month: le(j, (Z = a.ganzhi.month[0]) != null ? Z : "甲"),
          day: le(j, (B = a.ganzhi.day[0]) != null ? B : "甲")
        },
        interactions: E,
        shenshaHits: [],
        precisionNote: `当前档案共有 ${c.unknown.segments.length} 个可能时辰分段，已提取年/月/日柱稳定事实与共同喜用推演；补充精确时辰可解锁大运与紫微星盘精准定位。`
      };
    }
    if (!e.birth)
      h.push({ system: "紫微流运", reason: "仅提供出生范围时未组装紫微流运盘。" });
    else if (!e.gender)
      h.push({ system: "紫微流运", reason: "未提供性别，无法排定紫微大限与流运。" });
    else if (!ge && e.birth.clock.kind === "exact")
      h.push({ system: "紫微流运", reason: "目标运势日期早于出生日期。" });
    else
      try {
        const M = (await fa({
          question: t,
          birth: e.birth,
          gender: e.gender,
          ...e.birth.clock.kind === "exact" ? { referenceTime: o.anchorIso, includeTimeline: u === "yearly" } : {}
        })).data;
        if (!("unknown" in M) && M.reference) {
          v = pa(M.natal.palaces);
          const z = M.reference.layers, W = (j) => j.map((F) => ({ mutagen: F.mutagen, star: F.star, targetPalace: F.natalPalace }));
          w = {
            natalMingPalace: M.natal.soulBranch,
            yearlyPalace: (J = M.natal.palaces[z.yearly.index]) == null ? void 0 : J.name,
            yearlyMutagens: W(z.yearly.mutagenPlacements),
            monthlyPalace: (K = M.natal.palaces[z.monthly.index]) == null ? void 0 : K.name,
            monthlyMutagens: W(z.monthly.mutagenPlacements),
            dailyPalace: (T = M.natal.palaces[z.daily.index]) == null ? void 0 : T.name,
            dailyMutagens: W(z.daily.mutagenPlacements)
          }, m = M.reference.monthlyTimeline;
        } else
          h.push({ system: "紫微流运", reason: "出生时辰未精确到时分秒，紫微流年/流月/流日宫位需先定盘时辰。" });
      } catch (d) {
        h.push({ system: "紫微流运", reason: d instanceof Error ? d.message : "紫微流运暂不可用。" });
      }
    if (!e.birth || e.birth.clock.kind !== "exact")
      h.push({ system: "西洋星盘行运", reason: "需要精确出生时分秒才可计算流年/流日行运相位。" });
    else if (e.birth.calendar === "lunar")
      h.push({ system: "西洋星盘行运", reason: "当前仅支持公历出生直接计算西洋星盘行运。" });
    else if (!e.location)
      h.push({ system: "西洋星盘行运", reason: "未提供出生地经纬度，无法定位行运落宫与四轴相位。" });
    else if (e.birth.timezone === void 0 && !e.birth.timeZoneId)
      h.push({ system: "西洋星盘行运", reason: "缺少时区配置，无法定位西洋星盘行运。" });
    else
      try {
        const d = u === "daily" ? { kind: "day", year: o.year, month: o.month, day: o.day } : u === "monthly" ? { kind: "month", year: o.year, month: o.month } : { kind: "year", year: o.year }, z = (await la(
          {
            question: t,
            birth: {
              year: e.birth.year,
              month: e.birth.month,
              day: e.birth.day,
              hour: e.birth.clock.hour,
              minute: e.birth.clock.minute,
              second: e.birth.clock.second,
              latitude: e.location.latitude,
              longitude: e.location.longitude,
              ...e.birth.timezone !== void 0 ? { timezone: e.birth.timezone } : {},
              ...e.birth.timeZoneId ? { timeZoneId: e.birth.timeZoneId } : {},
              ...e.location.locationName ? { locationName: e.location.locationName } : {},
              ...e.birth.timeStandard === "true-solar" ? { useTrueSolarTime: !0 } : {}
            },
            flow: {
              reference: d,
              techniques: u === "yearly" ? ["transit", "solar-return"] : ["transit"]
            }
          },
          l
        )).data, W = (X = (H = z.points.find((E) => E.id === "sun")) == null ? void 0 : H.sign) != null ? X : "", j = (ce = (re = z.points.find((E) => E.id === "moon")) == null ? void 0 : re.sign) != null ? ce : "", F = (me = (he = z.angles.find((E) => E.id === "asc")) == null ? void 0 : he.sign) != null ? me : "", ye = (I = ($e = (i = z.flow) == null ? void 0 : i.transit) == null ? void 0 : $e.aspects) != null ? I : [];
        b = {
          sunSign: W,
          moonSign: j,
          ascSign: F,
          topAspects: ye.slice(0, 6).map((E) => ({
            movingName: E.movingName,
            aspectLabel: E.label,
            natalName: E.natalName,
            strength: Math.round(E.strength),
            phase: E.phase
          })),
          ...(ke = z.flow) != null && ke.solarReturn && z.flow.solarReturn.status === "calculated" && z.flow.solarReturn.charts[0] ? {
            solarReturnHighlights: z.flow.solarReturn.charts[0].natalAspects.slice(0, 4).map((E) => `返照${E.movingName}${E.label}本命${E.natalName}`)
          } : {}
        };
      } catch (d) {
        h.push({ system: "西洋星盘行运", reason: d instanceof Error ? d.message : "西洋行运暂不可用。" });
      }
  }
  let S, D, P;
  u === "daily" ? S = Ia(o.year, o.month, o.day, r) : u === "monthly" ? D = Wa(o.year, o.month, r) : P = Ca(o.year, r, m);
  const N = ja({
    scope: u,
    calendar: a,
    bazi: r,
    ziwei: w,
    astrolabe: b,
    wuyunSummary: $,
    wuyunRelation: (ze = n == null ? void 0 : n.annualRelation.kind) != null ? ze : null,
    hours: S,
    monthlyDays: D == null ? void 0 : D.days,
    yearlyMonths: P
  });
  return {
    input: {
      ...e,
      scope: u,
      target: { year: o.year, month: o.month, day: o.day }
    },
    scope: u,
    scopeLabel: Aa[u],
    targetLabel: o.targetLabel,
    mode: g ? "personalized" : "general",
    caseName: (xe = e.caseName) != null ? xe : null,
    calendar: a,
    wuyunSummary: $,
    wuyunFacts: n ? ga(n) : null,
    baziSummary: r,
    ziweiSummary: w,
    ziweiMajorStars: v,
    astrolabeSummary: b,
    omitted: h,
    overview: N,
    timeline: {
      ...S ? { hours: S } : {},
      ...D ? { solarTerms: D.solarTerms, days: D.days } : {},
      ...P ? { months: P } : {}
    }
  };
}
function _e(e, t, s) {
  var A, L, Y, q, R, _, O, ne, U, V, Q, ie, ee, ae, te, f, p, y, k, Z, B, J, K, T, H, X, re, ce, he, me;
  const l = (A = s == null ? void 0 : s.topic) != null ? A : "general", u = (L = s == null ? void 0 : s.detailMode) != null ? L : "compact", { overview: o, calendar: a, baziSummary: n, ziweiSummary: $, astrolabeSummary: g } = e, h = `${e.targetLabel}${e.scopeLabel}`, c = e.mode === "personalized" ? `定制案例「${e.caseName || "当前命主"}」` : "通用大众流时运势", r = e.scope === "daily" ? `${a.targetDate}（${a.lunarDate} · ${a.weekday} · ${a.solarTerm}）｜干支 ${a.ganzhi.year}年 ${a.ganzhi.month}月 ${a.ganzhi.day}日` : e.scope === "monthly" ? `${e.targetLabel}（${a.ganzhi.year}年 · 节气月参考 ${a.ganzhi.month}月）${(Y = e.timeline.solarTerms) != null && Y.length ? `｜交节：${e.timeline.solarTerms.map((i) => `${i.name} ${i.date}`).join("、")}` : ""}` : `${e.targetLabel}（流年干支 ${a.ganzhi.year} · 纳音 ${a.nayin.year}）${e.wuyunSummary ? `｜${e.wuyunSummary}` : ""}`, w = [
    `**${o.headline}**`,
    "",
    `- 综合趋势：**${o.overallTier}（${o.overallScore} / 100）**`,
    `- 关键词：${o.keywords.join(" · ")}`,
    `- 历法基准：${r}`,
    "",
    "### 五维本地评估",
    ...o.dimensions.map((i) => `- **${i.label}**（${i.trend} · ${i.score}分）：${i.summary}`)
  ].join(`
`), m = o.scoreFactors.length ? o.scoreFactors.map((i) => `- **${i.label}**（${i.impact > 0 ? `+${i.impact}` : i.impact}）：${i.detail}`).join(`
`) : "- 当前以历法与五行节律基础评估为主。", v = [
    ...n != null && n.dayunGanZhi ? [`大运 ${n.dayunGanZhi}（${n.flowTenGods.dayun}）`] : [],
    ...n ? [`流年 ${n.flowYearGanZhi}（${n.flowTenGods.year}）`] : [],
    ...n && e.scope !== "yearly" ? [`流月 ${n.flowMonthGanZhi}（${n.flowTenGods.month}）`] : [],
    ...n && e.scope === "daily" ? [`流日 ${n.flowDayGanZhi}（${n.flowTenGods.day}）`] : []
  ], b = $ ? [
    ...$.yearlyPalace ? [`流年入${$.yearlyPalace}（${$.yearlyMutagens.map((i) => `${i.star}化${i.mutagen}→${i.targetPalace}`).join("、")}）`] : [],
    ...e.scope !== "yearly" && $.monthlyPalace ? [`流月入${$.monthlyPalace}（${$.monthlyMutagens.map((i) => `${i.star}化${i.mutagen}→${i.targetPalace}`).join("、")}）`] : [],
    ...e.scope === "daily" && $.dailyPalace ? [`流日入${$.dailyPalace}（${$.dailyMutagens.map((i) => `${i.star}化${i.mutagen}→${i.targetPalace}`).join("、")}）`] : []
  ] : [], S = n ? [
    `- **八字主干**：四柱 ${n.natalPillars.year} / ${n.natalPillars.month} / ${n.natalPillars.day} / ${n.natalPillars.hour}；日主 ${n.dayMaster}${n.dayMasterElement}（${n.strengthStatus}，${n.pattern}）`,
    `- **喜忌方向**：${n.useful}；喜用五行 ${n.favorableWuxing.join("、") || "中和随运调衡"}；忌神五行 ${n.unfavorableWuxing.join("、") || "随岁运偏颇防忌"}`,
    `- **流运层**：${v.join(" · ")}`,
    ...n.interactions.length ? [`- **干支互动**：${n.interactions.slice(0, u === "full" ? 12 : 5).join("；")}`] : [],
    ...n.shenshaHits.length ? [`- **岁运神煞**：${n.shenshaHits.join("、")}`] : [],
    ...b.length ? [`- **紫微流运**：${b.join("；")}`] : [],
    ...g ? [
      `- **西洋行运**：本命太阳${g.sunSign} / 月亮${g.moonSign} / 上升${g.ascSign}；核心行运相位：${g.topAspects.map((i) => `${i.movingName}${i.aspectLabel}${i.natalName}(${i.strength}%)`).join("、") || "无明显紧相位"}`
    ] : [],
    ...n.precisionNote ? [`- **精度提示**：${n.precisionNote}`] : []
  ].join(`
`) : e.scope === "daily" ? [
    `- **建除与值神**：${a.dayOfficer}日 · ${a.twelveStar} · ${a.twentyEightStar}宿 · ${a.nineStar}`,
    `- **吉神方位**：喜神${a.dailyDirections.joy} · 财神${a.dailyDirections.wealth} · 福神${a.dailyDirections.mascot} · ${a.clash}`,
    `- **黄历宜忌**：宜「${a.recommends.slice(0, 6).join("、") || "常规事务"}」｜忌「${a.avoids.slice(0, 6).join("、") || "过度折腾"}」`,
    ...e.wuyunSummary ? [`- **五运六气**：${e.wuyunSummary}`] : []
  ].join(`
`) : e.scope === "monthly" ? [
    `- **流月基准**：${a.ganzhi.year}年 · ${a.ganzhi.month}月（纳音 ${a.nayin.month}） · ${a.nineStar}`,
    `- **月度节气**：${((q = e.timeline.solarTerms) == null ? void 0 : q.map((i) => `${i.name}（${i.date} ${i.time}）`).join("、")) || a.solarTerm}`,
    `- **全月节奏**：优选 ${(_ = (R = e.timeline.days) == null ? void 0 : R.filter((i) => i.rating === "优选").length) != null ? _ : 0} 天、平稳 ${(ne = (O = e.timeline.days) == null ? void 0 : O.filter((i) => i.rating === "平稳").length) != null ? ne : 0} 天、慎用 ${(V = (U = e.timeline.days) == null ? void 0 : U.filter((i) => i.rating === "慎用").length) != null ? V : 0} 天`,
    ...e.wuyunSummary ? [`- **岁运底色**：${e.wuyunSummary}`] : []
  ].join(`
`) : [
    `- **流年基准**：${a.ganzhi.year}年（纳音 ${a.nayin.year}） · ${a.nineStar}`,
    ...e.wuyunSummary ? [`- **五运六气**：${e.wuyunSummary}`] : [],
    `- **全年流月**：旺月 ${(ie = (Q = e.timeline.months) == null ? void 0 : Q.filter((i) => i.trend === "旺").length) != null ? ie : 0} 个、平稳 ${(ae = (ee = e.timeline.months) == null ? void 0 : ee.filter((i) => i.trend === "平").length) != null ? ae : 0} 个、谨慎 ${(f = (te = e.timeline.months) == null ? void 0 : te.filter((i) => i.trend === "谨").length) != null ? f : 0} 个`
  ].join(`
`);
  let D = "";
  if (e.timeline.hours)
    D = e.timeline.hours.map((i) => `- **${i.name}（${i.range} · ${i.ganzhi}）**：【${i.rating}】${i.note}`).join(`
`);
  else if (e.timeline.days) {
    const i = e.timeline.days.filter((I) => I.rating === "优选").slice(0, 8), $e = e.timeline.days.filter((I) => I.rating === "慎用").slice(0, 6);
    D = [
      ...(p = e.timeline.solarTerms) != null && p.length ? [`- **本月节气**：${e.timeline.solarTerms.map((I) => `${I.name}（${I.date} ${I.time}）`).join("、")}`] : [],
      `- **优选日参考**：${i.map((I) => `${I.day}日(${I.dayGanZhi}/${I.tag})`).join("、") || "整体均衡"}`,
      `- **慎用留意日**：${$e.map((I) => `${I.day}日(${I.dayGanZhi}/${I.tag})`).join("、") || "无显著高危日"}`
    ].join(`
`);
  } else e.timeline.months && (D = e.timeline.months.map((i) => `- **第${i.monthIndex}流月 ${i.monthGanZhi}（${i.jieName} ${i.startDate}~${i.endDate}）**：【${i.trend} · ${i.score}分】${i.note}`).join(`
`));
  const P = [
    { id: "overview", title: `一、${h}总览（${c}）`, markdown: w },
    { id: "basis", title: e.mode === "personalized" ? "二、个人命局与流运触发依据" : "二、流时干支与历法气场", markdown: S },
    { id: "factors", title: "三、本地算法关键因子明细", markdown: m },
    { id: "timeline", title: e.scope === "daily" ? "四、当日时辰节律" : e.scope === "monthly" ? "四、本月优选与留意日期" : "四、全年十二流月走势", markdown: D }
  ], N = s != null && s.includeClassics ? (() => {
    const i = [
      ...e.scope === "daily" ? ma([a.dayOfficer]) : [],
      ...n ? ya(n.dayMaster, n.pattern) : [],
      ...e.ziweiMajorStars.length ? da(e.ziweiMajorStars) : [],
      ...e.scope === "yearly" && e.wuyunSummary ? ua([]) : []
    ];
    return i.length ? ra(ca(i), "典籍依据参考") : "";
  })() : "", C = e.scope === "daily" ? `【基准时间与历法数据】
目标日期：${e.targetLabel}（日运）
公历/农历：${a.targetDate}（${a.lunarDate}，${a.weekday}，节气：${a.solarTerm}）
流时干支：年柱 ${a.ganzhi.year}（${a.nayin.year}）、月柱 ${a.ganzhi.month}（${a.nayin.month}）、日柱 ${a.ganzhi.day}（${a.nayin.day}）
黄历值神：${a.dayOfficer}日｜${a.twelveStar}｜${a.twentyEightStar}宿｜${a.nineStar}｜${a.clash}` : e.scope === "monthly" ? `【基准月份与节气历法】
目标月份：${e.targetLabel}（月运）
流年/流月：${a.ganzhi.year}年 · ${a.ganzhi.month}月（${a.nayin.month}）
本月节气：${((y = e.timeline.solarTerms) == null ? void 0 : y.map((i) => `${i.name}（${i.date} ${i.time}）`).join("、")) || a.solarTerm}
全月统计：优选 ${(Z = (k = e.timeline.days) == null ? void 0 : k.filter((i) => i.rating === "优选").length) != null ? Z : 0} 天 · 平稳 ${(J = (B = e.timeline.days) == null ? void 0 : B.filter((i) => i.rating === "平稳").length) != null ? J : 0} 天 · 慎用 ${(T = (K = e.timeline.days) == null ? void 0 : K.filter((i) => i.rating === "慎用").length) != null ? T : 0} 天` : `【基准年份与岁运历法】
目标年份：${e.targetLabel}（年运）
流年干支：${a.ganzhi.year}年（${a.nayin.year}）${e.wuyunSummary ? `
五运六气：${e.wuyunSummary}` : ""}
全年流月分布：旺月 ${(X = (H = e.timeline.months) == null ? void 0 : H.filter((i) => i.trend === "旺").length) != null ? X : 0} 个 · 平稳 ${(ce = (re = e.timeline.months) == null ? void 0 : re.filter((i) => i.trend === "平").length) != null ? ce : 0} 个 · 谨慎 ${(me = (he = e.timeline.months) == null ? void 0 : he.filter((i) => i.trend === "谨").length) != null ? me : 0} 个`, G = ha("fortune", e, t), x = [
    `【运势定制任务 · ${h}】
分析主体：${c}
关注主题：${Ie[l]}
详略要求：${u === "full" ? "深度详尽版" : "精炼实用版"}`,
    G.length ? `【局势要点】
${G.join(`
`)}` : "",
    C,
    e.mode === "personalized" ? `【个人定制盘面事实】
${S}` : `【通用气场与宜忌】
${S}`,
    e.wuyunFacts && u === "full" ? `【五运六气背景】
${e.wuyunFacts}` : "",
    `【多维综合评分与关键因子】
${o.headline}
五维趋势：${o.dimensions.map((i) => `${i.label}${i.score}分(${i.trend})`).join("；")}
关键命中因子：
${m}`,
    `【时间轴切片】
${D}`,
    `【开运与避坑参考】
宜：${o.actionGuide.suitable.join("、")}
忌：${o.actionGuide.caution.join("、")}
参考元素：五行${o.actionGuide.luckyElements.wuxing.join("、")}｜色系${o.actionGuide.luckyElements.colors.join("、")}｜方位${o.actionGuide.luckyElements.directions.join("、")}`,
    e.omitted.length ? `【资料边界提醒】
${e.omitted.map((i) => `- ${i.system}：${i.reason}`).join(`
`)}` : "",
    N,
    `【AI 报告输出规范】
按以下 4 节输出「${h}定制运势报告」：
1. 核心定调：一句话点明${e.scope === "daily" ? "今日" : e.scope === "monthly" ? "本月" : "全年"}主旋律。
2. ${Ie[l]}重点拆解（兼顾事业、财运、感情、身心）：结合喜用/十神/四化/相位/建除说明依据。
3. 关键时间节点：点出${e.scope === "daily" ? "优选吉时与避开时段" : e.scope === "monthly" ? "节气转折、优选日与慎用日" : "旺月与转折月"}。
4. 行动清单：3 条落地建议 + 2 条避坑提醒 + 日常开运提示。`,
    `【用户具体问题】
${t}`
  ];
  return {
    data: {
      ...e,
      sections: P,
      markdown: P.map((i) => `## ${i.title}

${i.markdown}`).join(`

`)
    },
    prompt: { text: x.filter(Boolean).join(`

`) }
  };
}
async function at(e, t) {
  const { question: s, currentTime: l, prompt: u, ...o } = e, a = l != null ? l : (/* @__PURE__ */ new Date()).toISOString(), n = await Ye(o, s, a, t), $ = _e(n, s, u), g = [
    n.scopeLabel,
    n.mode === "personalized" ? `案例：${n.caseName || "已选档案"}` : "通用运势",
    `${n.overview.overallTier} ${n.overview.overallScore}分`
  ];
  return {
    data: $.data,
    summary: {
      title: `${n.targetLabel}${n.scopeLabel}`,
      tags: g,
      lines: [
        n.overview.headline,
        ...n.overview.dimensions.map((h) => `${h.label}：${h.trend}（${h.score}分）— ${h.summary}`)
      ]
    },
    prompt: $.prompt
  };
}
async function tt(e, t, s, l, u, o) {
  if (!e || typeof e != "object" || Array.isArray(e))
    throw new Error("运势结果格式无效。");
  const a = e, n = a.input && typeof a.input == "object" ? a.input : t, $ = u != null ? u : (/* @__PURE__ */ new Date()).toISOString(), g = await Ye(n, s, $, o), h = _e(g, s, l);
  if (!fe(a.scope, h.data.scope) || !fe(a.targetLabel, h.data.targetLabel) || !fe(a.calendar, h.data.calendar) || !fe(a.overview, h.data.overview))
    throw new Error("运势结果与保存的输入资料不一致。");
  return h.prompt;
}
export {
  at as fortune,
  tt as promptForSavedFortune
};
