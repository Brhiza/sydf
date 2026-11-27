import { s as B } from "./json-value-BssMKh1L.js";
import { b as q } from "./palaces-DRPf0kxr.js";
import { t as D } from "./trigrams-Dv5Zua2I.js";
import { n as A } from "./number-numerology-D4UG99wl.js";
import { b as T } from "./situation-digest-B3lJx-Uw.js";
const E = { 1: "坎", 2: "坤", 3: "震", 4: "巽", 6: "乾", 7: "兑", 8: "艮", 9: "离" }, b = {
  天医: { nature: "助益", star: "巨门", keywords: ["资源", "成果", "正向关系"], meaning: "重视资源积累、成果兑现与稳定关系，也需要把机会落实为长期安排。" },
  生气: { nature: "助益", star: "贪狼", keywords: ["贵人", "机会", "适应"], meaning: "象征开放、乐观与外部助力，适合通过协作和变化打开局面。" },
  延年: { nature: "助益", star: "武曲", keywords: ["专业", "执行", "责任"], meaning: "强调能力、承担与持续推进，容易把注意力放在工作标准和掌控感上。" },
  伏位: { nature: "守成", star: "辅弼", keywords: ["延续", "蓄势", "谨慎"], meaning: "延续前一状态并积蓄力量，适合稳定推进，也要留意迟疑和停滞。" },
  绝命: { nature: "考验", star: "破军", keywords: ["决断", "投入", "起伏"], meaning: "行动直接、敢于投入并追求突破，重要决定更需要衡量承受范围。" },
  五鬼: { nature: "考验", star: "廉贞", keywords: ["灵感", "变化", "敏感"], meaning: "思路活跃、反应快速且不拘常规，变化较多时需要保持节奏和可执行性。" },
  六煞: { nature: "考验", star: "文曲", keywords: ["情绪", "人际", "审美"], meaning: "感受细腻并重视关系氛围，面对牵绊时需要清晰表达边界和需求。" },
  祸害: { nature: "考验", star: "禄存", keywords: ["表达", "争执", "压力"], meaning: "语言和立场容易成为焦点，适合把表达能力用于协商并减少无谓消耗。" }
}, F = {
  title: "《钦定协纪辨方书》卷二·大游年变卦",
  sourceUrl: "https://www.shidianguji.com/book/SK1619/chapter/1l9llp3fvijvs",
  scope: "大游年原为宅卦相配之法；号码解读借用其卦变关系作民俗取象。",
  numberMapping: "后天卦数：1坎、2坤、3震、4巽、6乾、7兑、8艮、9离。",
  conversion: "字母按 A=1 至 Z=26 展开；两端有效卦数之间的 0 取隐藏、5 取增强，头尾的 0、5 单独记录。"
}, M = { phone: "手机号", plate: "车牌号", general: "数字字母编号" }, v = (t) => Number(t % 80n) || 80;
function G(t, r) {
  const u = E[t], o = E[r];
  if (!u || !o) throw new Error("八星卦数须为 1、2、3、4、6、7、8、9。");
  const g = (s, a) => {
    const p = Object.values(D).find((l) => l.name === a);
    return { digit: Number(s), name: a, symbol: p.symbol, element: p.element, lines: [...p.lines] };
  }, m = g(t, u), $ = g(r, o), c = q(u).find((s) => s.gua === o).label, h = b[c];
  if (!h) throw new Error("八宅卦变缺少对应的八星资料。");
  const d = m.lines.flatMap((s, a) => s === $.lines[a] ? [] : [a + 1]), n = d.length ? `${d.map((s) => ["下爻", "中爻", "上爻"][s - 1]).join("、")}变化` : "三爻相同";
  return {
    from: m,
    to: $,
    name: c,
    starName: h.star,
    changedLines: d,
    changedLineText: n,
    explanation: `${t}为${m.name}${m.symbol}，${r}为${$.name}${$.symbol}；${n}，大游年对应${c}、${h.star}。`
  };
}
function Z(t) {
  var R, P;
  const r = (R = t.purpose) != null ? R : "general", u = { value: t.value, purpose: r, ...t.prompt ? { prompt: t.prompt } : {} }, o = t.value.replace(/[！-～]/g, (e) => String.fromCharCode(e.charCodeAt(0) - 65248)).trim().replace(/[a-z]/g, (e) => e.toUpperCase()).replace(/[\s-]/g, "");
  if (!o || o.length > 64) throw new Error("请输入 1 至 64 位号码。");
  const g = [...o], m = g.filter((e) => /[0-9]/.test(e)), $ = g.filter((e) => /[A-Z]/.test(e));
  if (!m.length && !$.length) throw new Error("号码中需包含数字或英文字母。");
  const c = g.filter((e) => /[0-9A-Z]/.test(e)).join(""), h = [...new Set(g.filter((e) => !/[0-9A-Z·.()]/.test(e)))], d = m.reduce((e, i) => e + Number(i), 0), n = d + $.reduce((e, i) => e + i.charCodeAt(0) - 64, 0), s = v(r === "plate" ? BigInt(n) : m.length ? BigInt(m.join("")) : BigInt(n)), a = v(BigInt(n)), p = [], l = [];
  for (const [e, i] of [...c].entries()) {
    const y = /[A-Z]/.test(i) ? String(i.charCodeAt(0) - 64) : i;
    /[A-Z]/.test(i) && p.push({ letter: i, value: Number(y), digits: y });
    for (const C of y) l.push({ digit: Number(C), source: i, sourceIndex: e, energyIndex: l.length });
  }
  const f = [];
  let I;
  for (const e of l)
    if (!(e.digit === 0 || e.digit === 5)) {
      if (I) {
        const i = `${I.digit}${e.digit}`, y = G(String(I.digit), String(e.digit)), C = b[y.name], S = l.slice(I.energyIndex + 1, e.energyIndex).map((w) => ({ digit: w.digit, effect: w.digit === 0 ? "隐藏" : "增强" }));
        f.push({
          pair: i,
          span: l.slice(I.energyIndex, e.energyIndex + 1).map((w) => w.digit).join(""),
          start: I.energyIndex,
          end: e.energyIndex,
          sourceText: c.slice(I.sourceIndex, e.sourceIndex + 1),
          sourceStart: I.sourceIndex,
          sourceEnd: e.sourceIndex,
          name: y.name,
          nature: C.nature,
          keywords: [...C.keywords],
          meaning: C.meaning,
          trigramEvidence: y,
          modifiers: S
        });
      }
      I = e;
    }
  const z = l.filter((e) => e.digit === 0 || e.digit === 5).map((e) => {
    const i = f.find((x) => x.start < e.energyIndex && x.end > e.energyIndex), y = l.some((x) => x.energyIndex < e.energyIndex && x.digit !== 0 && x.digit !== 5), C = l.some((x) => x.energyIndex > e.energyIndex && x.digit !== 0 && x.digit !== 5), S = i ? "组内" : y ? "尾部" : C ? "头部" : "独立", w = e.digit === 0 ? "隐藏" : "增强";
    return {
      digit: e.digit,
      position: e.energyIndex,
      effect: w,
      placement: S,
      relatedPair: i ? { pair: i.pair, span: i.span, name: i.name, start: i.start, end: i.end } : null,
      meaning: i ? `${i.span} 取 ${i.pair}，对应${i.name}；按夹数口径，${e.digit}取${w}象意。` : `${S}位置，两端有效数字不足，保留${e.digit}的位置供整体阅读。`
    };
  }), j = ["天医", "生气", "延年", "伏位", "绝命", "五鬼", "六煞", "祸害"].map((e) => ({ name: e, nature: b[e].nature, count: f.filter((i) => i.name === e).length, keywords: [...b[e].keywords] })).filter((e) => e.count > 0), N = Math.max(0, ...j.map((e) => e.count)), k = [];
  for (const e of f) {
    const i = k.at(-1);
    (i == null ? void 0 : i.name) === e.name ? (i.end = e.end, i.pairCount++, i.span = l.slice(i.start, i.end + 1).map((y) => y.digit).join("")) : k.push({ name: e.name, nature: e.nature, start: e.start, end: e.end, pairCount: 1, span: e.span });
  }
  return {
    input: u,
    normalized: o,
    alphanumeric: c,
    excludedCharacters: h,
    digitCount: m.length,
    letterCount: $.length,
    digitSum: d,
    alphanumericSum: n,
    oddCount: m.filter((e) => Number(e) % 2 === 1).length,
    evenCount: m.filter((e) => Number(e) % 2 === 0).length,
    repeatedGroups: (P = c.match(/(.)\1+/g)) != null ? P : [],
    primaryIndex: s,
    primaryNumerology: structuredClone(A[s - 1]),
    sumIndex: a,
    sumNumerology: structuredClone(A[a - 1]),
    formula: r === "plate" ? "数字按原值、字母按 A=1 至 Z=26 相加，再按 80 循环取数。" : m.length ? "提取全部数字组成整数，再按 80 循环取数；整除时取 80。" : "数字与字母序号相加，再按 80 循环取数；整除时取 80。",
    tradition: { ...F },
    letterConversions: p,
    energySequence: l.map((e) => e.digit).join(""),
    energyPairs: f,
    modifiers: z,
    magneticDistribution: j,
    magneticSegments: k,
    dominantFields: N > 1 ? j.filter((e) => e.count === N).map((e) => e.name) : [],
    magneticSummary: { pairCount: f.length, supportiveCount: f.filter((e) => e.nature === "助益").length, steadyCount: f.filter((e) => e.nature === "守成").length, challengingCount: f.filter((e) => e.nature === "考验").length },
    limitation: "八星与数理为民俗取象；号码频次不证明现实效果、个人经历或事件结果。数理资料和古籍来源仍需独立核验。"
  };
}
function U(t) {
  const r = t.energyPairs, u = t.magneticSummary.pairCount, o = t.magneticSummary.supportiveCount, g = t.magneticSummary.steadyCount, m = t.magneticSummary.challengingCount, $ = (n) => u > 0 ? Math.round(n / u * 1e3) / 10 : 0, c = [];
  for (let n = 0; n < r.length - 1; n++) {
    const s = r[n], a = r[n + 1], p = r[n + 2];
    s.name === "绝命" && a.name === "天医" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "绝命→天医", spans: `${s.span}→${a.span}`, effect: "天医承接绝命，化决断投入为成果资源" }) : s.name === "绝命" && a.name === "生气" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "绝命→生气", spans: `${s.span}→${a.span}`, effect: "生气缓和绝命起伏，转入外部协作机会" }) : s.name === "五鬼" && a.name === "生气" && ((p == null ? void 0 : p.name) === "天医" || (p == null ? void 0 : p.name) === "延年") ? c.push({ startIndex: n + 1, endIndex: n + 3, pattern: `五鬼→生气→${p.name}`, spans: `${s.span}→${a.span}→${p.span}`, effect: `生气通关五鬼变动并落位${p.name}` }) : s.name === "五鬼" && a.name === "生气" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "五鬼→生气", spans: `${s.span}→${a.span}`, effect: "生气疏导五鬼变动，转为灵活机会" }) : s.name === "五鬼" && a.name === "天医" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "五鬼→天医", spans: `${s.span}→${a.span}`, effect: "天医承接五鬼思维变化，转为实际成果" }) : s.name === "五鬼" && a.name === "延年" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "五鬼→延年", spans: `${s.span}→${a.span}`, effect: "延年定力约束五鬼起伏，强化执行落地" }) : s.name === "六煞" && a.name === "延年" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "六煞→延年", spans: `${s.span}→${a.span}`, effect: "延年责任定力收束六煞人际情绪" }) : s.name === "六煞" && a.name === "生气" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "六煞→生气", spans: `${s.span}→${a.span}`, effect: "生气开放气场缓和六煞情绪牵绊" }) : s.name === "祸害" && a.name === "生气" ? c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "祸害→生气", spans: `${s.span}→${a.span}`, effect: "生气缓和祸害口舌压力，转为协商沟通" }) : s.name === "祸害" && a.name === "延年" && c.push({ startIndex: n + 1, endIndex: n + 2, pattern: "祸害→延年", spans: `${s.span}→${a.span}`, effect: "延年专业执行收束祸害表达消耗" });
  }
  const h = [];
  let d = 0;
  for (; d < r.length; ) {
    if (r[d].nature !== "考验") {
      d++;
      continue;
    }
    const n = d;
    for (; d < r.length && r[d].nature === "考验"; ) d++;
    const s = d - 1, a = s - n + 1;
    if (a >= 2) {
      const p = r[s + 1];
      (!p || p.nature !== "助益") && h.push({
        startIndex: n + 1,
        endIndex: s + 1,
        length: a,
        stars: r.slice(n, s + 1).map((l) => l.name),
        spans: r.slice(n, s + 1).map((l) => l.span),
        tailReason: p ? `后接${p.name}（${p.nature}），无助益星直接衔接` : "落于序列末尾，无助益星衔接"
      });
    }
  }
  return {
    totalPairs: u,
    supportiveCount: o,
    steadyCount: g,
    challengingCount: m,
    supportiveRatio: $(o),
    steadyRatio: $(g),
    challengingRatio: $(m),
    remedyLinks: c,
    unrescuedRiskSegments: h
  };
}
function W(t) {
  const r = U(t);
  if (r.totalPairs === 0)
    return "有效卦数不足，未形成磁场衔接与制化关系。";
  const u = [
    `星性占比：共 ${r.totalPairs} 组；助益星（天医/生气/延年）${r.supportiveCount} 组（${r.supportiveRatio}%）、守成星（伏位）${r.steadyCount} 组（${r.steadyRatio}%）、考验星（绝命/五鬼/六煞/祸害）${r.challengingCount} 组（${r.challengingRatio}%）。`
  ];
  return r.remedyLinks.length > 0 ? u.push(
    `制化衔接链：${r.remedyLinks.map((o) => `第${o.startIndex}→${o.endIndex}组（${o.spans}）「${o.pattern}」（${o.effect}）`).join("；")}。`
  ) : u.push("制化衔接链：未检出「绝命→天医/生气」「五鬼→生气/天医/延年」「六煞→延年/生气」「祸害→生气/延年」等传统凶转吉制化衔接。"), r.unrescuedRiskSegments.length > 0 ? u.push(
    `连续考验无吉星衔接风险段：${r.unrescuedRiskSegments.map((o) => `第${o.startIndex}–${o.endIndex}组（${o.spans.join("→")}：${o.stars.join("→")}，连续${o.length}组考验星，${o.tailReason}）`).join("；")}。`
  ) : u.push("连续考验无吉星衔接风险段：未检出连续 2 组及以上考验星且无助益星衔接的风险段。"), u.join(`
`);
}
function J(t) {
  if (!t.energyPairs.length) return "";
  const r = t.energyPairs[0], u = t.energyPairs.at(-1), g = t.energySequence.endsWith("0") ? `尾数以 0 收口（夹数口径视为尾位隐藏/空散），末组八星为${u.name}（${u.nature}）` : `尾组收口落在「${u.span}」${u.name}（${u.nature}，主${u.keywords.join("、")}）`;
  return `起首八星：「${r.span}」${r.name}（${r.nature}）；${g}；整体配比：助益${t.magneticSummary.supportiveCount}组、守成${t.magneticSummary.steadyCount}组、考验${t.magneticSummary.challengingCount}组。`;
}
function L(t, r, u) {
  const o = /* @__PURE__ */ new Set(), g = t.energyPairs.map((n, s) => {
    const a = !o.has(n.name);
    o.add(n.name);
    const p = n.span === n.pair ? n.pair : `${n.span} → ${n.pair}`, l = a ? `${n.keywords.join("、")}：${n.meaning}` : `同取${n.name}之象`;
    return `${s + 1}. ${p}：${n.name}（${n.nature}）；序列第${n.start + 1}至${n.end + 1}位，原字「${n.sourceText}」；${n.trigramEvidence.explanation}${n.modifiers.length ? `夹数${n.modifiers.map((f) => `${f.digit}${f.effect}`).join("、")}；` : ""}${l}`;
  }), m = J(t), $ = W(t), c = t.input.purpose === "phone" ? "结合日常联系与号码辨识讨论。" : t.input.purpose === "plate" ? "结合实际出行、辨识和审美讨论；驾驶安全以交通规则和实际情况为准。" : "结合用户说明的实际用途讨论。", h = T("number-energy", t, r);
  return { text: [
    h.length ? `【局势要点】
${h.join(`
`)}` : "",
    `【号码资料】
类型：${M[t.input.purpose]}；原文：${t.input.value}；归一：${t.normalized}；参与序列：${t.alphanumeric}。
字母换算：${t.letterConversions.map((n) => `${n.letter}=${n.value}`).join("、") || "无"}；展开序列：${t.energySequence}。${t.excludedCharacters.length ? `
未参与计算的标记：${t.excludedCharacters.join("、")}。` : ""}`,
    `【八星配对】
${g.join(`
`) || "有效卦数不足，未形成八星配对。"}
分布：${t.magneticDistribution.map((n) => `${n.name}${n.count}组`).join("、") || "无"}；连续段：${t.magneticSegments.map((n) => `${n.name}${n.span}（${n.pairCount}组）`).join(" → ") || "无"}。${m ? `
${m}` : ""}`,
    `【磁场衔接与制化关系】
${$}`,
    `【0与5】
${t.modifiers.map((n) => `序列第${n.position + 1}位：${n.digit}，${n.meaning}`).join(`
`) || "无"}`,
    `【数理取数】
${t.formula}
主数${t.primaryIndex}：${t.primaryNumerology.poem}（${t.primaryNumerology.level}），${t.primaryNumerology.keywords}；数值和取数${t.sumIndex}：${t.sumNumerology.poem}（${t.sumNumerology.level}），${t.sumNumerology.keywords}。`,
    `【传统依据】
${t.tradition.title}；${t.tradition.sourceUrl}
${t.tradition.scope}
${t.tradition.numberMapping}
${t.tradition.conversion}`,
    u != null && u.subtopicId ? `【解读选择】
号码能量；自定义范围。` : "",
    `【任务与限制】
${c}${t.limitation} 结合实际序列、顺序与夹数解释，不将统计次数当成作用强弱。`,
    `【问题】
${r}`
  ].filter(Boolean).join(`

`) };
}
function Y(t) {
  const r = Z(t);
  return { data: r, summary: { title: "数字能量", lines: [`${M[r.input.purpose]}：${r.energyPairs.length} 组八星配对`, `数理主数：${r.primaryIndex}`] }, prompt: L(r, t.question, t.prompt) };
}
function _(t, r, u, o) {
  const g = Z(r);
  if (!B(t, g)) throw new Error("数字能量结果与输入号码不一致。");
  return L(g, u, o != null ? o : r.prompt);
}
export {
  U as analyzeMagneticChainRelations,
  W as formatMagneticChainRelations,
  Y as numberEnergy,
  G as numberEnergyPair,
  _ as promptForSavedNumberEnergy
};
