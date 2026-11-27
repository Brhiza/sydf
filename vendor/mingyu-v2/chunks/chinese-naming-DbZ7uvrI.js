import { s as ie } from "./json-value-BssMKh1L.js";
import { c as M, a as ce } from "./characters-COunUcyG.js";
import { g as le, b as ue, a as fe, h as O, n as he, c as me, e as ge, i as de, d as pe, f as Se } from "./naming-foundation-C5z35Lou.js";
import { b as $e } from "./situation-digest-B3lJx-Uw.js";
const Ce = le, J = {
  male: "宇宸泽轩睿浩博彦辰昊铭骏承远航嘉瑞景安宁朗修文哲谦毅恒翊晨旭恺峻川源柏森楷钧锦熙煜昭曜清和弘允卓凡",
  female: "宁悦欣妍涵瑶琪琳玥璇诗雅舒婉晴萱芷若依然语桐清欢知夏念安嘉怡可馨慧敏灵韵昭月星澜雪柔梦竹云舒锦书沐瑾",
  general: "安宁嘉瑞清和知远明轩景行言希思齐书言亦辰予墨乐川星野云舟望舒怀瑾若水之恒以沫允和卓然修远闻溪"
}, X = (e) => [...new Set([...e != null ? e : ""].filter((r) => new RegExp("\\p{Script=Han}", "u").test(r)))], N = (e) => {
  var r, o;
  return (o = (r = M(e)) == null ? void 0 : r.simplified) != null ? o : e;
}, we = /* @__PURE__ */ new Set([
  ..."一二三四五六七八九十零百千万亿了么吗呢啊吧哦呀哇哪嘛啥死亡病杀凶鬼尸丧哭泪苦痛穷贫贱丑恶毒癌瘤粪尿屎屁猪狗贼盗砍刀刁狱囚灾祸刑罪",
  ..."肮脏臭肥胖瘦肺肝肠胃肾脾胆胰脑骨肉皮筋肪股肩臀腿脚趾甲疮脓痰血唾涕洞坑坟墓穴笆笼牢",
  ..."傻蠢笨呆痴癫狂聋哑瞎跛秃癞妖魔怪蛇虫鼠蚁蛆蝇蚊蝎毒煞孽",
  ..."恐惧恨怒愁悲哀忧怨妒忌荒废残破败亏陷困厄窘霉烂朽腐枯萎僵葬棺骗诈奸邪暴虐狠刺割斩剁拷罚贬斥骂侮辱耻羞卑劣庸俗陋浊污垢渣昏暗盲瘸瘫痪瘟疫疟痢腥臊"
]), be = /* @__PURE__ */ new Set(["左右", "上下", "独体", "左上包围", "左下包围"]), ne = /* @__PURE__ */ new Set(["全包围", "穿插"]), xe = /* @__PURE__ */ new Set(["山", "日", "水", "氵", "木", "金", "钅", "玉", "王", "石", "火", "心", "言", "广", "宀", "马", "龙"]), ve = /* @__PURE__ */ new Set(["女", "艹", "王", "玉", "月", "日", "木", "氵", "心", "言", "竹", "丝", "纟", "雨"]), ke = /* @__PURE__ */ new Set(["木", "水", "氵", "日", "月", "玉", "王", "心", "言", "山", "竹", "艹"]);
function ee(e) {
  var o;
  return e ? ((o = e.split(/[,，、/\s]+/)[0]) != null ? o : "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";
}
function te(e, r) {
  var m, g;
  const o = (m = e == null ? void 0 : e.split(/[,，、/\s]+/)[0]) != null ? m : "", l = (g = r == null ? void 0 : r.split(/[,，、/\s]+/)[0]) != null ? g : "";
  if (o && l && o === l) return -50;
  const u = ee(o), c = ee(l);
  return u && c && u === c ? -30 : 0;
}
function B(e, r, o) {
  return te(o != null ? o : e.pinyin, r.pinyin);
}
function Ee(e, r, o, l, u, c, m, g) {
  var p;
  let t = 0;
  (c.has(e.char) || c.has(e.simplified)) && (t += 200), m.has(e.simplified) ? t += 40 : g.has(e.simplified) && (t += 20), e.wuxing && l.includes(e.wuxing) ? t += 45 : e.wuxing && u.includes(e.wuxing) && (t += 22);
  const d = (p = e.radical) != null ? p : "";
  return o === "male" ? (xe.has(d) && (t += 10), d === "女" && (t -= 25)) : o === "female" ? ve.has(d) && (t += 10) : ke.has(d) && (t += 6), e.structure && be.has(e.structure) ? t += 6 : e.structure && ne.has(e.structure) && (t -= 12), e.kangxiStrokes >= 4 && e.kangxiStrokes <= 16 ? t += 6 : e.kangxiStrokes >= 3 && e.kangxiStrokes <= 18 && (t += 2), t += O(r, [e.kangxiStrokes]), t;
}
async function re(e, r) {
  var q, K, Q, W, Y, Z;
  const o = e.surname.trim(), l = [...o], u = (q = e.givenNameLength) != null ? q : 2, c = (K = e.gender) != null ? K : "general", m = (Q = e.limit) != null ? Q : 20;
  if (l.length < 1 || l.length > 2 || l.some((n) => !new RegExp("\\p{Script=Han}", "u").test(n))) throw new Error("姓氏需为一至二个汉字。");
  const g = l.filter((n) => !M(n));
  if (g.length) throw new Error(`姓氏用字暂未收录在字典中：${[...new Set(g)].join("、")}。`);
  const t = ((W = e.generationCharacter) == null ? void 0 : W.trim()) || void 0;
  if (t && ([...t].length !== 1 || !new RegExp("\\p{Script=Han}", "u").test(t))) throw new Error("辈分字只能填写一个汉字。");
  if (!t && e.generationPosition) throw new Error("指定辈分字位置时须提供辈分字。");
  if (t && u === 1 && e.generationPosition === "second") throw new Error("单字名不能指定辈分字为第二字。");
  if (t && !M(t)) throw new Error("辈分字暂未收录在字典中。");
  const d = new Set(X(e.forbiddenCharacters).map(N));
  if (t && d.has(N(t))) throw new Error("辈分字不能同时设为忌用字。");
  const p = X(e.preferredCharacters).filter((n) => !d.has(N(n))), C = new Set(p), S = p.filter((n) => !M(n)), h = l.map((n) => M(n)), R = h.map((n) => n.kangxiStrokes), j = h.at(-1), b = h.length === 1 ? Ce[j.simplified] : void 0, x = await ue(e.birth, e.birthRange), $ = fe(e.preferredElements, x), H = /* @__PURE__ */ new Set([...J[c]]), P = /* @__PURE__ */ new Set([...J.general]), D = /* @__PURE__ */ new Set([...H, ...P]), v = /* @__PURE__ */ new Map();
  let _ = 0;
  const y = (n, a) => {
    var z;
    const i = M(n);
    if (!i) return;
    const f = N(n);
    if (d.has(f)) return;
    const w = C.has(n) ? n : f;
    if (v.has(w) || a && !C.has(n) && !D.has(f) && (!i.common || !i.wuxing || !i.pinyin || we.has(f) || ne.has((z = i.structure) != null ? z : "") || i.kangxiStrokes < 2 || i.kangxiStrokes > 22))
      return;
    const V = Ee(i, R, c, $.stable, $.conditional, C, H, P);
    v.set(w, { char: w, meta: i, score: V, order: _++ });
  };
  for (const n of p) y(n, !1);
  for (const n of [...J[c], ...J.general]) y(n, !1);
  for (const n of ce()) y(n.char, !0);
  const U = [...v.values()].sort((n, a) => a.score - n.score || n.order - a.order).slice(0, u === 2 ? 48 : 80), k = U.map((n) => n.char);
  if (!k.length) throw new Error("当前用字条件没有可用候选字。");
  const A = new Map(U.map((n) => [n.char, n])), L = t ? M(t) : null, s = [];
  let E = 0;
  if (u === 1)
    for (const n of t ? [t] : k) {
      const a = t ? L : A.get(n).meta, i = t ? 0 : A.get(n).score, f = O(R, [a.kangxiStrokes]) * 2 + i + B(j, a, b);
      s.push({ given: n, score: f, order: E++ });
    }
  else if (t) {
    const n = e.generationPosition === "second";
    for (const a of k) {
      const i = A.get(a), f = n ? i.meta : L, w = n ? L : i.meta, V = f.structure && w.structure && f.structure !== w.structure ? 6 : 0, z = O(R, [f.kangxiStrokes, w.kangxiStrokes]) * 2 + i.score + V + B(f, w) + B(j, f, b);
      s.push({ given: n ? `${a}${t}` : `${t}${a}`, score: z, order: E++ });
    }
  } else
    for (const n of U)
      for (const a of U) {
        if (N(n.char) === N(a.char)) continue;
        const i = n.meta.structure && a.meta.structure && n.meta.structure !== a.meta.structure ? 6 : 0, f = O(R, [n.meta.kangxiStrokes, a.meta.kangxiStrokes]) * 2 + n.score + a.score + i + B(n.meta, a.meta) + B(j, n.meta, b);
        s.push({ given: n.char + a.char, score: f, order: E++ });
      }
  s.sort((n, a) => a.score - n.score || n.order - a.order);
  const T = [], I = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Map();
  for (const n of s) {
    const a = [...n.given], i = a.map(N), f = a[0];
    if (!(i.some((w) => d.has(w)) || u === 2 && i[0] === i[1] || I.has(n.given) || !t && ((Y = F.get(f)) != null ? Y : 0) >= 2) && (T.push(n.given), I.add(n.given), F.set(f, ((Z = F.get(f)) != null ? Z : 0) + 1), T.length >= m))
      break;
  }
  const oe = await he([.../* @__PURE__ */ new Set([...o, ...T.join("")])], r), ae = T.map((n) => {
    var i;
    const a = me(o, n, oe, $.stable, $.conditional);
    return { fullName: o + n, givenName: n, analysis: a, selectionEvidence: {
      preferredCharacters: [...n].filter((f) => C.has(f)),
      generationCharacter: t != null ? t : null,
      generationPosition: t ? (i = e.generationPosition) != null ? i : "first" : null,
      favorableElementCharacters: [...a.elementMatches],
      conditionalFavorableElementCharacters: [...a.conditionalElementMatches]
    } };
  });
  return { input: e, birthContext: x, preference: $, unavailablePreferredCharacters: S, selectedCharacters: k, candidates: ae };
}
function Me(e) {
  var o;
  if (!e) return "待考";
  const r = (o = e.split(/[,，、/\s]+/)[0]) != null ? o : "";
  return /[āēīōūǖáéíóúǘ]/u.test(r) ? "平" : /[ǎěǐǒǔǚàèìòùǜ]/u.test(r) ? "仄" : "待考";
}
function Re(e) {
  var R, j;
  const r = e.candidates.length;
  if (!r)
    return {
      smoothSancaiCount: 0,
      homophoneConflictCount: 0,
      favorableHitCount: 0,
      avoidConflictCount: 0,
      text: "当前约束下未生成候选，暂无三才喜忌制衡统计。"
    };
  const o = e.birthContext ? e.birthContext.segments[0].unfavorable.filter(
    (b) => e.birthContext.segments.every((x) => x.unfavorable.includes(b))
  ) : [], l = e.birthContext ? e.birthContext.segments[0].usefulGod.unfavorable.filter(
    (b) => e.birthContext.segments.every((x) => x.usefulGod.unfavorable.includes(b))
  ) : [], u = [.../* @__PURE__ */ new Set([...o, ...l])], c = [.../* @__PURE__ */ new Set([...e.preference.stable, ...(j = (R = e.birthContext) == null ? void 0 : R.stableUsefulGod) != null ? j : []])];
  let m = 0, g = 0, t = 0, d = 0, p = 0, C = 0;
  const S = [];
  for (const [b, x] of e.candidates.entries()) {
    const { analysis: $ } = x, [H, P] = $.sancaiEvidence.relations, D = H.relation !== "克" && H.relation !== "被克" && P.relation !== "克" && P.relation !== "被克";
    D && (m += 1);
    const v = $.chars.map(
      (s) => {
        var E;
        return "surnameReading" in s && typeof s.surnameReading == "string" ? s.surnameReading : (E = s.pinyin) != null ? E : "";
      }
    ), _ = v.map(Me), y = _.includes("平") && _.includes("仄");
    y && (g += 1);
    let G = !1;
    for (let s = 1; s < v.length; s += 1)
      if (te(v[s - 1], v[s]) < 0) {
        G = !0;
        break;
      }
    G && (t += 1), new Set($.chars.map((s) => s.structure).filter(Boolean)).size > 1 && (d += 1);
    const k = $.chars.filter((s) => !s.isSurname), A = k.filter((s) => s.wuxing && c.includes(s.wuxing)).map((s) => `${s.char}(${s.wuxing})`), L = k.filter((s) => s.wuxing && u.includes(s.wuxing)).map((s) => `${s.char}(${s.wuxing})`);
    if (A.length && (p += 1), L.length && (C += 1), b < 3) {
      const s = D ? `${$.sancaiEvidence.combo}顺通` : `${$.sancaiEvidence.combo}含克`, E = `${y ? "平仄错落" : "平仄单一"}/${G ? "含近同音" : "无谐音冲突"}`, T = c.length || u.length ? `补喜:${A.join("、") || "无"}｜涉忌:${L.join("、") || "无"}` : `名五行:${k.map((I) => {
        var F;
        return (F = I.wuxing) != null ? F : "待考";
      }).join("/")}`;
      S.push(`${x.fullName}：${s}｜${E}｜${T}`);
    }
  }
  const h = [
    `三才流通统计：共 ${r} 个候选，三才顺生/比和无克 ${m}/${r} 个，含相克 ${r - m}/${r} 个。`,
    `音形义与谐音检查：平仄错落 ${g}/${r} 个；字形结构错落 ${d}/${r} 个；相邻同音/近音冲突 ${t}/${r} 个${t === 0 ? "（均无相邻同音/近音冲突）" : ""}。`,
    c.length || u.length ? `喜忌五行制衡：命中喜用（${c.join("、") || "无"}）候选 ${p}/${r} 个；涉共同忌神（${u.join("、") || "无"}）候选 ${C}/${r} 个。` : "喜忌五行制衡：未指定喜用或出生资料，按三才五格与音形义排序。",
    `前列候选制衡速览：${S.join("；")}。`
  ];
  return {
    smoothSancaiCount: m,
    homophoneConflictCount: t,
    favorableHitCount: p,
    avoidConflictCount: C,
    text: h.join(`
`)
  };
}
function se(e, r, o) {
  var p, C;
  const l = [...new Set(X(e.input.forbiddenCharacters).flatMap((S) => {
    const h = M(S);
    return h ? [h.simplified, h.traditional] : [S];
  }))], u = { general: "通用", male: "男", female: "女" }[(p = e.input.gender) != null ? p : "general"], c = e.input.generationPosition === "second" ? "名字末字" : "名字首字", m = /* @__PURE__ */ new Map();
  for (const S of e.candidates) for (const h of S.analysis.chars) m.set(`${h.isSurname}:${h.char}`, h);
  const g = Re(e), t = $e("chinese-naming", { ...e, relations: g }, r);
  return { text: [
    t.length ? `【局势要点】
${t.join(`
`)}` : "",
    `【起名条件】
姓氏${e.input.surname}；字数${(C = e.input.givenNameLength) != null ? C : 2}；取向${u}；偏好字${e.input.preferredCharacters || "未指定"}；忌用字${e.input.forbiddenCharacters || "未指定"}；辈分字${e.input.generationCharacter || "未指定"}${e.input.generationCharacter ? `（${c}）` : ""}。
候选字池：${e.selectedCharacters.join("、")}。`,
    e.unavailablePreferredCharacters.length ? `【未收录偏好字】
${e.unavailablePreferredCharacters.join("、")}未收录，未参与候选生成。` : "",
    l.length ? `【避讳字形】
对应简繁字形均回避：${l.join("、")}。` : "",
    `【出生与五行参考】
五行方向来源：${e.preference.source}。
${ge(e.birthContext)}`,
    `【音形义与三才喜忌制衡关系】
${g.text}`,
    `【候选用字】
${[...m.values()].map(de).join(`
`) || "当前没有候选用字。"}`,
    `【候选姓名】
${e.candidates.map((S, h) => `${h + 1}. ${S.fullName}
${pe(S.analysis, !1)}`).join(`

`) || "当前约束下没有形成候选。"}`,
    `【传统语境】
《左传·桓公六年》记载命名五法；五格三才是后世姓名学数理取象。字库、数理和文献资料仍需独立校勘。`,
    Se(o, "naming"),
    `【任务】
比较候选的字义、音律、字形、谐音、日常辨识和所列三才五格；严格遵守忌用字与辈分字。出生条件模型仅供参考，不当作最终喜用或现实必然结果；若提出新组合须标明并说明选字依据。`,
    `【问题】
${r}`
  ].filter(Boolean).join(`

`) };
}
async function Le(e, r) {
  const { question: o, currentTime: l, ...u } = e, c = await re(u, r);
  return { data: c, summary: { title: "中文起名", lines: [`姓氏：${u.surname}`, `${c.candidates.length} 个候选`] }, prompt: se(c, o, e.prompt) };
}
async function Te(e, r, o, l, u) {
  const c = await re(r, u);
  if (!ie(e, c)) throw new Error("起名结果与输入不一致。");
  return se(c, o, l != null ? l : r.prompt);
}
export {
  Re as analyzeChineseNamingRelations,
  Le as chineseNaming,
  te as evaluateNamingHomophonePenalty,
  Te as promptForSavedChineseNaming
};
