import { r as O } from "./random-BgZhAgw2.js";
import { r as P, f as B } from "./prompt-selection-BmH-jNex.js";
import { f as _, b as T } from "./school-algorithms-DDyF6Sar.js";
import { b as v } from "./situation-digest-B3lJx-Uw.js";
const z = "当前工作区冻结的雷诺曼牌面、牌阵、组合与解读口径，作为迁移基线，尚需独立校对", R = [{ id: 1, name: "骑士", keywords: ["消息", "到来", "进展"], meaning: "消息抵达，事情开始移动。" }, { id: 2, name: "三叶草", keywords: ["机会", "短暂好运", "轻松"], meaning: "短期机会出现，宜快不宜拖。" }, { id: 3, name: "船", keywords: ["远方", "变化", "出行"], meaning: "有距离、迁移或方向转换。" }, { id: 4, name: "房子", keywords: ["家庭", "稳定", "根基"], meaning: "关注安全感、住所和基础条件。" }, { id: 5, name: "树", keywords: ["成长", "健康", "长期"], meaning: "事情发展较慢，但有长期根系。" }, { id: 6, name: "云", keywords: ["不明朗", "混乱", "遮蔽"], meaning: "信息不清，需要先辨别真假。" }, { id: 7, name: "蛇", keywords: ["复杂", "诱惑", "迂回"], meaning: "关系或路径有绕行与隐藏动机。" }, { id: 8, name: "棺材", keywords: ["结束", "停滞", "转折"], meaning: "旧阶段需要收尾，不能强行续命。" }, { id: 9, name: "花束", keywords: ["喜悦", "礼物", "好感"], meaning: "有善意、邀请或被认可的机会。" }, { id: 10, name: "镰刀", keywords: ["切断", "突发", "决断"], meaning: "快速分割或突然变化，需要果断。" }, { id: 11, name: "鞭子", keywords: ["争执", "重复", "压力"], meaning: "反复拉扯，容易因沟通产生摩擦。" }, { id: 12, name: "鸟", keywords: ["沟通", "焦虑", "讨论"], meaning: "消息频繁，但情绪也容易放大。" }, { id: 13, name: "孩子", keywords: ["新开始", "单纯", "试探"], meaning: "事情尚早，适合从小步尝试。" }, { id: 14, name: "狐狸", keywords: ["策略", "警惕", "工作"], meaning: "需要看清利益结构，避免被套路。" }, { id: 15, name: "熊", keywords: ["力量", "资源", "保护"], meaning: "资源和权力是关键，也可能有人强势介入。" }, { id: 16, name: "星星", keywords: ["希望", "愿景", "网络"], meaning: "目标感增强，远景或线上资源有帮助。" }, { id: 17, name: "鹳", keywords: ["变化", "迁移", "改善"], meaning: "适合调整环境，局势有改善空间。" }, { id: 18, name: "狗", keywords: ["忠诚", "朋友", "支持"], meaning: "可信任的人或长期关系会提供支持。" }, { id: 19, name: "塔", keywords: ["机构", "隔离", "规则"], meaning: "制度、边界或距离感是重点。" }, { id: 20, name: "花园", keywords: ["社交", "公开", "圈层"], meaning: "事情会进入公开场域或社交圈。" }, { id: 21, name: "山", keywords: ["阻碍", "延迟", "困难"], meaning: "推进受阻，需要绕路或等待。" }, { id: 22, name: "路", keywords: ["选择", "分岔", "决定"], meaning: "关键在选择路径，不能两头都要。" }, { id: 23, name: "老鼠", keywords: ["消耗", "损失", "焦虑"], meaning: "小问题会持续消耗，需要止损。" }, { id: 24, name: "心", keywords: ["感情", "喜欢", "热情"], meaning: "情感动机强，适合看真实心意。" }, { id: 25, name: "戒指", keywords: ["承诺", "契约", "循环"], meaning: "关系、合同或重复模式成为主轴。" }, { id: 26, name: "书", keywords: ["秘密", "知识", "未知"], meaning: "仍有未公开信息，需继续了解。" }, { id: 27, name: "信", keywords: ["文本", "通知", "文件"], meaning: "书面消息、通知或证据很重要。" }, { id: 28, name: "男士", keywords: ["男性", "主动方", "本人"], meaning: "男性角色或主动方成为焦点。" }, { id: 29, name: "女士", keywords: ["女性", "接收方", "本人"], meaning: "女性角色或接收方成为焦点。" }, { id: 30, name: "百合", keywords: ["成熟", "平和", "伦理"], meaning: "需要成熟处理，重视体面与长期安稳。" }, { id: 31, name: "太阳", keywords: ["成功", "清晰", "能量"], meaning: "局势转明，推进条件增强。" }, { id: 32, name: "月亮", keywords: ["情绪", "名声", "直觉"], meaning: "情绪和外界评价会影响判断。" }, { id: 33, name: "钥匙", keywords: ["答案", "突破", "关键"], meaning: "关键条件出现，问题有解。" }, { id: 34, name: "鱼", keywords: ["金钱", "流动", "资源"], meaning: "钱、资源和流动性是重点。" }, { id: 35, name: "锚", keywords: ["稳定", "工作", "坚持"], meaning: "稳定和长期承诺能带来结果。" }, { id: 36, name: "十字架", keywords: ["压力", "宿命感", "责任"], meaning: "责任较重，需要承担代价或接受现实。" }], G = { single: { name: "单牌线索", positions: ["核心线索"] }, three: { name: "三牌事件线", positions: ["起因", "现状", "走向"] }, five: { name: "五牌十字阵", positions: ["过去背景", "当前处境", "隐藏因素", "外在助力", "最终走向"] }, relationship: { name: "关系牌阵", positions: ["你的状态", "对方状态", "关系纽带", "隐藏因素", "后续走向"] }, decision: { name: "选择牌阵", positions: ["当前处境", "选择A", "选择A走向", "选择B", "选择B走向", "关键建议"] }, nine: { name: "九宫牌阵", positions: ["左上", "上方", "右上", "左侧", "核心", "右侧", "左下", "下方", "右下"] }, element: { name: "元素牌阵", positions: ["火（行动/能量）", "水（情感/直觉）", "风（思维/沟通）", "土（物质/根基）"] }, grandTableau: { name: "大桌牌阵", positions: ["第1宫（骑士宫）", "第2宫（三叶草宫）", "第3宫（船宫）", "第4宫（房子宫）", "第5宫（树宫）", "第6宫（云宫）", "第7宫（蛇宫）", "第8宫（棺材宫）", "第9宫（花束宫）", "第10宫（镰刀宫）", "第11宫（鞭子宫）", "第12宫（鸟宫）", "第13宫（孩子宫）", "第14宫（狐狸宫）", "第15宫（熊宫）", "第16宫（星星宫）", "第17宫（鹳宫）", "第18宫（狗宫）", "第19宫（塔宫）", "第20宫（花园宫）", "第21宫（山宫）", "第22宫（路宫）", "第23宫（老鼠宫）", "第24宫（心宫）", "第25宫（戒指宫）", "第26宫（书宫）", "第27宫（信宫）", "第28宫（男士宫）", "第29宫（女士宫）", "第30宫（百合宫）", "第31宫（太阳宫）", "第32宫（月亮宫）", "第33宫（钥匙宫）", "第34宫（鱼宫）", "第35宫（锚宫）", "第36宫（十字架宫）"] } }, F = { "骑士+心": { raw: "消息带来感情进展", conditioned: "消息与情感互动可能同时出现进展线索" }, "心+戒指": { raw: "感情的承诺或婚约", conditioned: "关系承诺、契约或婚约议题" }, "心+花束": { raw: "被人喜欢或表白", conditioned: "好感、邀请或表白线索" }, "心+百合": { raw: "成熟的感情关系", conditioned: "关系成熟度与长期条件" }, "戒指+花束": { raw: "订婚或喜讯", conditioned: "订婚或喜讯线索" }, "戒指+房子": { raw: "家庭契约/购房", conditioned: "家庭契约、居住或购房条件" }, "花束+花园": { raw: "社交上受到欢迎", conditioned: "社交反馈与公开认可线索" }, "房子+锚": { raw: "稳定安家", conditioned: "居住稳定与安家条件" }, "锚+星星": { raw: "目标明确并趋于稳定", conditioned: "目标清晰度与稳定进展线索" }, "星星+月亮": { raw: "直觉准确的时期", conditioned: "直觉判断与现实信息可能较一致的阶段" }, "月亮+太阳": { raw: "从迷茫走向清晰", conditioned: "信息由模糊转向清晰的线索" }, "蛇+狐狸": { raw: "欺骗与策略", conditioned: "信息可信度与策略风险" }, "云+蛇": { raw: "隐藏在迷雾中的欺骗", conditioned: "信息不透明情况下的可信度风险" }, "棺材+十字架": { raw: "沉重的结束与考验", conditioned: "收尾压力与责任考验" }, "镰刀+棺材": { raw: "突然的结束/切割", conditioned: "突然收尾或切割风险" }, "老鼠+十字架": { raw: "消耗性的压力", conditioned: "持续消耗与压力风险" }, "鱼+星星": { raw: "通过网络/远程获利", conditioned: "网络或远程渠道中的收益机会" }, "鱼+船": { raw: "跨国或远距离财运", conditioned: "跨国或远距离场景中的财务与资源流动议题" }, "船+鹳": { raw: "改善环境的搬迁", conditioned: "搬迁与环境改善条件" }, "书+信": { raw: "秘密文件或消息", conditioned: "未公开文件、消息与信息核验议题" }, "钥匙+心": { raw: "关键的情感答案", conditioned: "需要核实的关键情感线索" }, "狗+花束": { raw: "朋友的善意", conditioned: "朋友支持或善意线索" }, "孩子+房子": { raw: "家庭添丁", conditioned: "家庭成员变化或生育议题" }, "塔+山": { raw: "制度性阻碍", conditioned: "制度、规则或机构层面的限制" }, "路+十字架": { raw: "两难选择", conditioned: "取舍冲突与决策压力" }, "鸟+蛇": { raw: "流言蜚语", conditioned: "未经核实的传播与沟通风险" }, "鞭子+鸟": { raw: "争吵与焦虑", conditioned: "冲突沟通与焦虑风险" }, "熊+鱼": { raw: "资源或资金充裕", conditioned: "资源与资金可用性线索" }, "树+心": { raw: "深厚的感情基础", conditioned: "关系基础与长期稳定线索" } }, H = { combination: { label: "邻牌组合法", category: "断法", task: "以相邻牌的名词、动词和修饰关系组成事件短句，再结合牌序回答现实问题。", basis: "Petit Lenormand 传统牌义与邻牌组合资料。" }, eventline: { label: "事件线法", category: "断法", task: "按牌阵位置与牌序追踪事件的起点、变化、阻力和结果，突出可观察的现实发展。", basis: "Petit Lenormand 牌序与线性牌阵的通行读法。" }, significator: { label: "主题牌法", category: "断法", task: "以问题对应的主题牌为中心，结合其邻牌、方向和所在位置归纳核心人物与事件。", basis: "Petit Lenormand 主题牌与邻牌关系的通行读法。" } }, y = {
  source: z,
  cards: R,
  spreads: G,
  fixed: F,
  schools: H
}, J = /* @__PURE__ */ new Set([2, 4, 9, 16, 17, 18, 24, 25, 30, 31, 33, 34]), V = /* @__PURE__ */ new Set([6, 7, 8, 10, 11, 14, 21, 23, 36]);
function c(t) {
  return J.has(t) ? "顺畅" : V.has(t) ? "阻滞" : "中性";
}
function E(t, n) {
  return t === "顺畅" && n === "顺畅" ? "同向增益" : t === "阻滞" && n === "阻滞" ? "阻力叠加" : t === "顺畅" && n === "阻滞" ? "先顺后阻（顺逆对冲）" : t === "阻滞" && n === "顺畅" ? "先阻后顺（逆转趋畅）" : t === "顺畅" || n === "顺畅" ? "媒介引动增益" : t === "阻滞" || n === "阻滞" ? "媒介引动警示" : "中性并置";
}
function L(t, n, r) {
  var f;
  const l = n.filter((d) => c(d.id) === "顺畅").length, e = n.filter((d) => c(d.id) === "阻滞").length, a = n.length - l - e, o = l > e ? "顺畅占优" : e > l ? "阻滞偏重" : l === 0 && e === 0 ? "全为中性媒介" : "顺逆均衡", m = new Map(n.map((d) => [d.name, d]));
  let $;
  if (t === "single")
    $ = `核心指示牌：「${n[0].position}」${n[0].name}（${c(n[0].id)}）`;
  else if (t === "three")
    $ = `核心指示牌：中心「${n[1].position}」${n[1].name}（${c(n[1].id)}），左承「${n[0].position}」${n[0].name}（${c(n[0].id)}）、右启「${n[2].position}」${n[2].name}（${c(n[2].id)}）`;
  else if (t === "five" || t === "relationship")
    $ = `核心指示牌：中心「${n[2].position}」${n[2].name}（${c(n[2].id)}）`;
  else if (t === "nine")
    $ = `核心指示牌：九宫中心「${n[4].position}」${n[4].name}（${c(n[4].id)}）`;
  else if (t === "decision") {
    const d = E(c(n[1].id), c(n[2].id)), s = E(c(n[3].id), c(n[4].id));
    $ = `核心指示牌：起手「${n[0].position}」${n[0].name}（${c(n[0].id)}）、终局「${n[5].position}」${n[5].name}（${c(n[5].id)}）；分支A（${n[1].name}→${n[2].name}：${d}） vs 分支B（${n[3].name}→${n[4].name}：${s}）`;
  } else if (t === "grandTableau") {
    const d = n.map((i, g) => ({ card: i, houseIndex: g + 1 })).filter(({ card: i }) => i.name === "男士" || i.name === "女士").map(({ card: i, houseIndex: g }) => {
      const b = n.filter(
        (S) => S.id !== i.id && Math.abs(S.row - i.row) <= 1 && Math.abs(S.column - i.column) <= 1
      ), M = b.filter((S) => c(S.id) === "顺畅").length, I = b.filter((S) => c(S.id) === "阻滞").length;
      return `${i.name}落第${g}宫（${i.house}宫），近身 ${b.length} 牌（顺畅 ${M}、阻滞 ${I}）`;
    }), s = n.filter((i) => i.name === i.house).length;
    $ = `核心人物指示牌：${d.join("；")}；归宫牌 ${s} 张`;
  } else
    $ = `四元素牌位：${n.map((d) => `${d.position}·${d.name}（${c(d.id)}）`).join("、")}`;
  const w = /* @__PURE__ */ new Map(), h = [];
  for (const d of r) {
    const s = m.get(d.card1), i = m.get(d.card2);
    if (!s || !i) continue;
    const g = E(c(s.id), c(i.id));
    w.set(g, ((f = w.get(g)) != null ? f : 0) + 1), h.length < 6 && h.push(`${d.card1}+${d.card2}（${d.source}·${g}）`);
  }
  const u = r.filter((d) => d.source === "固定组合").length, j = [...w.entries()].map(([d, s]) => `${d} ${s} 组`).join("、"), p = [];
  t === "three" ? p.push(`首尾镜像：${n[0].name}↔${n[2].name}（${E(c(n[0].id), c(n[2].id))}）`) : (t === "five" || t === "relationship") && p.push(
    `外层镜像：${n[0].name}↔${n[4].name}（${E(c(n[0].id), c(n[4].id))}）`,
    `内层镜像：${n[1].name}↔${n[3].name}（${E(c(n[1].id), c(n[3].id))}）`
  );
  const k = [
    `顺逆极性分布：顺畅 ${l} 张、中性 ${a} 张、阻滞 ${e} 张（${o}）。`,
    `${$}。`,
    r.length ? `相邻牌组顺逆呼应：共 ${r.length} 组（固定组合 ${u} 组），分布：${j}；代表组合：${h.join("；")}。` : "相邻牌组顺逆呼应：单牌阵无相邻组合。",
    ...p.length ? [`镜像呼应：${p.join("；")}。`] : []
  ];
  return {
    positiveCount: l,
    neutralCount: a,
    challengingCount: e,
    valenceTilt: o,
    fixedCount: u,
    mirrorEchoes: p,
    text: k.join(`
`)
  };
}
const Y = /* @__PURE__ */ new Set(["骑士+心", "月亮+太阳", "星星+月亮", "锚+星星", "船+鹳"]), N = y.fixed;
function x(t, n) {
  const r = y.spreads[t];
  if (n.length !== r.positions.length) throw new Error(`${r.name}需要按牌位提供 ${r.positions.length} 张牌。`);
  if (new Set(n).size !== n.length) throw new Error("同一牌阵不能重复提供同一张牌。");
  return n.map((l, e) => {
    const a = y.cards.find((m) => m.id === l);
    if (!a) throw new Error(`第 ${e + 1} 张雷诺曼牌无效。`);
    const o = t === "grandTableau" ? 9 : t === "nine" ? 3 : 0;
    return {
      ...a,
      keywords: [...a.keywords],
      position: r.positions[e],
      ...t === "grandTableau" ? { house: y.cards[e].name } : {},
      ...o ? { row: Math.floor(e / o) + 1, column: e % o + 1 } : {}
    };
  });
}
function A(t, n) {
  const r = [], l = t === "nine" || t === "grandTableau";
  for (let e = 0; e < n.length; e++) for (let a = e + 1; a < n.length; a++) {
    const o = n[e], m = n[a];
    if (!l) {
      if (a !== e + 1 || t === "decision" && o.position === "选择A走向" && m.position === "选择B") continue;
      r.push({ first: o, second: m, relation: "牌序相邻", rowDistance: 0, columnDistance: 0 });
      continue;
    }
    const $ = Math.abs(o.row - m.row), w = Math.abs(o.column - m.column);
    $ > 1 || w > 1 || $ + w === 0 || r.push({ first: o, second: m, rowDistance: $, columnDistance: w, relation: $ === 0 ? "横向相邻" : w === 0 ? "纵向相邻" : "对角相邻" });
  }
  return r.flatMap(({ first: e, second: a, relation: o, rowDistance: m, columnDistance: $ }) => {
    var f, d;
    const w = `${e.name}+${a.name}`, h = `${a.name}+${e.name}`, u = (f = N[w]) != null ? f : Y.has(h) ? void 0 : N[h], j = ["男士", "女士"].includes(e.name) || ["男士", "女士"].includes(a.name);
    if (t === "grandTableau" && !u && !j) return [];
    const p = e.meaning.replace(/[。！？]$/u, ""), k = (d = u == null ? void 0 : u.raw) != null ? d : o === "牌序相邻" ? t === "three" ? `${e.position}${e.name}的“${e.keywords.slice(0, 2).join("、")}”与${a.position}${a.name}的“${a.keywords.slice(0, 2).join("、")}”前后相接，先按${p}，再看${a.meaning}` : `${e.position}${e.name}（${e.keywords.slice(0, 2).join("、")}）与${a.position}${a.name}（${a.keywords.slice(0, 2).join("、")}）是牌序相邻的两组线索，可按各自牌位并读` : `${e.position}${e.name}与${a.position}${a.name}为${o}，互参“${e.keywords.slice(0, 2).join("、")}”与“${a.keywords.slice(0, 2).join("、")}”两组线索`;
    return [{ card1: e.name, card2: a.name, position1: e.position, position2: a.position, relation: o, rowDistance: m, columnDistance: $, meaning: k, source: u ? "固定组合" : "相邻牌义合读", ...u ? { conditioned: u.conditioned } : {} }];
  });
}
function q(t, n) {
  if (t === "nine") {
    const e = [
      ["上排", [0, 1, 2]],
      ["中排", [3, 4, 5]],
      ["下排", [6, 7, 8]],
      ["左列", [0, 3, 6]],
      ["中列", [1, 4, 7]],
      ["右列", [2, 5, 8]],
      ["左上至右下对角线", [0, 4, 8]],
      ["右上至左下对角线", [2, 4, 6]]
    ];
    return [{ kind: "九宫中心", positions: [n[4].position], cards: [n[4].name], detail: `中心位置为${n[4].name}` }, ...e.map(([a, o]) => ({ kind: a, positions: o.map((m) => n[m].position), cards: o.map((m) => n[m].name), detail: `${a}：${o.map((m) => n[m].name).join("→")}` }))];
  }
  if (t !== "grandTableau") return [];
  const r = n.filter((e) => e.name === "男士" || e.name === "女士").map((e) => {
    const a = n.filter((o) => o.id !== e.id && Math.abs(o.row - e.row) <= 1 && Math.abs(o.column - e.column) <= 1);
    return { kind: "人物牌近身", positions: [e.position, ...a.map((o) => o.position)], cards: [e.name, ...a.map((o) => o.name)], detail: `${e.name}落${e.position}，第${e.row}排第${e.column}列；近身牌：${a.map((o) => o.name).join("、") || "无"}` };
  }), l = n.filter((e) => e.name === e.house);
  return [...r, ...l.length ? [{ kind: "归宫牌", positions: l.map((e) => e.position), cards: l.map((e) => e.name), detail: `归宫牌：${l.map((e) => `${e.name}回到本宫`).join("、")}` }] : []];
}
function C(t, n, r) {
  const l = q(t, n);
  return {
    cards: n.map(({ id: e, name: a, position: o, keywords: m, house: $, row: w, column: h }) => ({ id: e, name: a, position: o, keywords: m, ...$ ? { house: $ } : {}, ...w ? { row: w, column: h } : {} })),
    placements: t === "grandTableau" ? n.map(({ id: e, name: a, position: o, house: m, row: $, column: w }) => ({ id: e, name: a, position: o, house: m, row: $, column: w })) : [],
    fixedCombinations: r.filter((e) => e.source === "固定组合"),
    adjacentReadings: r.filter((e) => e.source === "相邻牌义合读"),
    layout: l,
    calculationSteps: [
      { stage: "牌阵", detail: `${y.spreads[t].name}：${n.length} 张，按牌位顺序排列。` },
      { stage: "组合", detail: `计算 ${r.length} 组实际相邻关系，其中固定组合 ${r.filter((e) => e.source === "固定组合").length} 组。` },
      { stage: "布局", detail: l.length ? `记录 ${l.length} 条九宫或大桌布局关系。` : "当前牌阵按实际牌位和牌序读取。" }
    ],
    sources: ["Petit Lenormand 牌面、牌阵位置与固定组合资料", "当前牌面顺序和网格布局"],
    limitations: [
      "单牌与组合是传统象征主题，不直接证明现实事件、人物意图或确定结果。",
      "固定组合与普通相邻联读分别取义；有先后含义的固定组合不能倒序套用。",
      "九宫路径、大桌宫位、人物牌近身和归宫只描述布局关系，不直接推导吉凶或日期。",
      "选择牌阵的 A、B 两条路径不能当作连续牌序；时间判断须有实际牌位和现实资料。"
    ]
  };
}
function K(t, n, r) {
  var p, k, f, d;
  const l = (k = (p = t.lenormand) == null ? void 0 : p.spread) != null ? k : "single", e = y.spreads[l], a = (f = t.lenormand) == null ? void 0 : f.manualCardIds;
  let o;
  if (a) o = [...a];
  else {
    const s = y.cards.map((g) => g.id), i = O(r);
    for (let g = s.length - 1; g > 0; g--) {
      const b = i.integer(g + 1);
      [s[g], s[b]] = [s[b], s[g]];
    }
    o = s.slice(0, e.positions.length);
  }
  const m = x(l, o), $ = A(l, m), w = C(l, m, $), h = {
    deckSize: y.cards.length,
    method: a ? ((d = t.lenormand) == null ? void 0 : d.selectionMode) === "interactive" ? "用户逐张抽取牌面" : "用户按牌位手工录入" : "Fisher-Yates 洗牌后依牌位顺序取顶牌",
    order: m.map((s, i) => ({ index: i + 1, position: s.position, cardId: s.id, cardName: s.name, ...s.house ? { house: s.house } : {}, ...s.row ? { row: s.row, column: s.column } : {} }))
  }, u = { spreadType: l, spreadName: e.name, cards: m, combinations: $, layoutEvidence: w.layout.map((s) => s.detail), timestamp: new Date(n).getTime(), draw: h, evidenceAnalysis: w }, j = {
    title: "雷诺曼抽牌结果",
    tags: [`牌阵：${e.name}`, `张数：${m.length}张`],
    lines: [
      ...m.map((s) => `${s.position}：${s.name}；关键词：${s.keywords.join("、")}`),
      ...$.filter((s) => s.source === "固定组合").slice(0, 5).map((s) => `固定组合 ${s.card1}+${s.card2}：关注${s.conditioned}`)
    ]
  };
  return { data: u, summary: j, prompt: D(u, t.question, t.prompt, n) };
}
function D(t, n, r, l) {
  const e = t && typeof t == "object" ? t : void 0;
  if (!e || !Object.hasOwn(y.spreads, e.spreadType) || !Array.isArray(e.cards)) throw new Error("雷诺曼牌阵资料不完整。");
  const a = y.spreads[e.spreadType];
  if (e.spreadName !== a.name) throw new Error("牌阵名称与牌阵类型不一致。");
  if (e.cards.some((i) => !i || typeof i != "object" || !Number.isInteger(i.id))) throw new Error("雷诺曼牌面资料格式无效。");
  const o = x(e.spreadType, e.cards.map((i) => i.id));
  for (let i = 0; i < o.length; i++) {
    const g = e.cards[i], b = o[i];
    for (const M of ["id", "name", "position", "meaning", "house", "row", "column"])
      if (g[M] !== b[M]) throw new Error(`第 ${i + 1} 张牌的 ${M} 与标准牌面不一致。`);
    if (JSON.stringify(g.keywords) !== JSON.stringify(b.keywords)) throw new Error(`第 ${i + 1} 张牌的关键词与标准牌面不一致。`);
  }
  const m = A(e.spreadType, o), $ = C(e.spreadType, o, m), w = P("lenormand", r), h = B(r == null ? void 0 : r.schools, y.schools, {
    multiNote: "多口径合参：分别依据各口径判断，再比较共同点、分歧与对应牌面依据。"
  }), u = o.map((i, g) => `${i.position}：${i.name}（#${i.id}）；关键词：${i.keywords.join("、")}；核心牌义：${i.meaning}${i.house ? `；落第${g + 1}宫（${i.house}宫）` : ""}${i.row ? `；第${i.row}排第${i.column}列` : ""}`).join(`
`), j = e.spreadType === "three" ? `中心焦点牌：${o[1].position}${o[1].name}；首尾镜像对读：${o[0].position}${o[0].name} ↔ ${o[2].position}${o[2].name}。` : e.spreadType === "five" || e.spreadType === "relationship" ? `中心焦点牌：${o[2].position}${o[2].name}；外层镜像：${o[0].position}${o[0].name} ↔ ${o[4].position}${o[4].name}；内层镜像：${o[1].position}${o[1].name} ↔ ${o[3].position}${o[3].name}。` : "", p = new Map(o.map((i) => [i.name, i])), k = m.map((i) => i.source === "固定组合" ? `${i.position1}${i.card1} + ${i.position2}${i.card2}（${i.relation}）：传统固定组合，关注${i.conditioned}。` : `${i.position1}${i.card1} + ${i.position2}${i.card2}（${i.relation}）：联读${p.get(i.card1).keywords.slice(0, 2).join("、")}与${p.get(i.card2).keywords.slice(0, 2).join("、")}，不视为固定组合。`).join(`
`), f = v("lenormand", { cards: o, combinations: m }, n);
  return { text: [
    `【传统依据】
雷诺曼以牌序、邻牌关系、固定组合、中心焦点与镜像布局为主要资料；象征取义须与现实资料区分。`,
    f.length ? `【局势要点】
${f.join(`
`)}` : "",
    `【提示词参考时间】
${l}`,
    `【占卜资料】
占法：雷诺曼；牌阵：${a.name}；共 ${o.length} 张。
${u}${j ? `
${j}` : ""}`,
    `【牌阵结构与牌间呼应关系】
${L(e.spreadType, o, m).text}`,
    $.layout.length ? `【布局关系】
${$.layout.map((i) => i.detail).join(`
`)}` : "",
    k ? `【牌面组合】
${k}` : "",
    w ? `【解读选择】
${w.section}` : "",
    _(T({ spreadType: e.spreadType, cards: o }, m.length, r == null ? void 0 : r.schools)),
    h,
    r != null && r.includeClassics ? `【传统资料】
采用 Petit Lenormand 的牌面、牌位和组合资料；不同牌组的图像与解释可能有差异。` : "",
    `【任务】
围绕问题按实际牌位、顺序、相邻关系和布局解读；区分固定组合与一般联读。${w ? `
${w.task}` : ""}
结合现实条件说明成立依据、相反线索与前提边界；不要把象征直接当作已发生的事件或人物意图。`,
    `【问题】
${n}`
  ].filter(Boolean).join(`

`) };
}
const Z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  analyzeLenormandRelations: L,
  calculateLenormand: K,
  promptForLenormand: D
}, Symbol.toStringTag, { value: "Module" }));
export {
  L as a,
  Z as b,
  y as l
};
