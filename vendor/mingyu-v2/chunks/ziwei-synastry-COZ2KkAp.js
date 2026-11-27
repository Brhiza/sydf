import { s as W } from "./json-value-BssMKh1L.js";
import { c as z, a as _, d as D, e as U } from "./ziwei-lbqiw7_2.js";
import { i as G } from "./birth-time-B877_aEw.js";
import { b as V, f as q, d as Q } from "./situation-digest-B3lJx-Uw.js";
import { d as X } from "./ziwei-DHrjizXe.js";
function R(e, r, t, s) {
  var d, w;
  const n = /* @__PURE__ */ new Map();
  for (const f of s.palaces) for (const S of [...f.majorStars, ...f.minorStars]) {
    const o = (d = n.get(S.name)) != null ? d : [];
    o.some((u) => u.index === f.index) || o.push(f), n.set(S.name, o);
  }
  const c = [], i = [];
  for (const f of t.palaces) for (const S of f.flyingTransformations) {
    const o = (w = n.get(S.star)) != null ? w : [], u = {
      sourcePerson: e,
      targetPerson: r,
      sourcePalace: f.name,
      sourceBranch: f.earthlyBranch,
      sourceStem: f.heavenlyStem,
      mutagen: S.mutagen,
      star: S.star
    };
    if (o.length === 1) {
      const p = o[0];
      c.push({ ...u, targetPalace: p.name, targetBranch: p.earthlyBranch, targetBody: p.isBodyPalace });
    } else
      i.push({
        ...u,
        reason: o.length ? "目标盘同名星曜落宫不唯一" : "目标盘缺少同名星曜",
        candidatePalaces: o.map((p) => `${p.name}（${p.earthlyBranch}）`)
      });
  }
  return { paths: c, gaps: i };
}
function N(e, r) {
  const t = R("person1", "person2", e, r), s = R("person2", "person1", r, e);
  return { paths: [...t.paths, ...s.paths], gaps: [...t.gaps, ...s.gaps] };
}
function ee(e, r) {
  var s;
  const t = /* @__PURE__ */ new Map();
  for (const n of [...e.paths, ...e.gaps]) {
    const c = `${n.sourcePerson}/${n.sourceBranch}`, i = (s = t.get(c)) != null ? s : { prefix: `${r[n.sourcePerson]}${n.sourcePalace}（${n.sourceStem}${n.sourceBranch}）→${r[n.targetPerson]}`, paths: [] };
    i.paths.push("targetPalace" in n ? `化${n.mutagen}${n.star}→${n.targetPalace}（${n.targetBranch}${n.targetBody ? "，身宫" : ""}）` : `化${n.mutagen}${n.star}→${n.reason}${n.candidatePalaces.length ? `（${n.candidatePalaces.join("、")}）` : ""}`), t.set(c, i);
  }
  return [...t.values()].map((n) => `${n.prefix}：${n.paths.join("；")}`).join(`
`);
}
const ae = {
  marriage: {
    label: "婚恋",
    task: "优先对照双方命宫、夫妻宫与福德宫的同支叠合与跨盘生年/飞星四化（禄权科忌流向），结合真实意愿、沟通和边界讨论合婚契合度与磨合重点，不预设必然结果。"
  },
  career: {
    label: "合作",
    task: "优先对照双方官禄宫、财帛宫、交友宫（奴仆宫）与迁移宫的跨盘叠合与化禄/化忌流向，结合职责分工、资源互补、决策权与退出机制讨论合伙共事，不保证商业收益。"
  },
  friendship: {
    label: "友情",
    task: "优先对照双方交友宫、福德宫与命宫叠合四化，结合相处方式、情绪支持与心理边界讨论友情搭档。"
  },
  children: {
    label: "亲子",
    task: "优先对照双方子女宫、田宅宫与命宫叠合四化，先确认双方亲子角色与成长阶段，再结合真实相处情况讨论沟通教养方式。"
  },
  parents: {
    label: "父母",
    task: "优先对照双方父母宫、疾厄宫与田宅宫叠合四化，先确认代际角色，再结合照护分担与家庭现实互动讨论。"
  },
  siblings: {
    label: "兄弟姐妹",
    task: "优先对照双方兄弟宫、田宅宫与财帛宫叠合四化，结合日常分工、责任界线与家庭背景分析。"
  }
}, ne = { sanhe: "三合：结合两盘同支宫位及各自三方四正核对。", feixing: "飞星：分别核对两人本命宫干四化，并按来源宫干将化星定位到对方本命盘；跨盘定位不等于本盘自化。", sihua: "四化：区分来源方的生年四化与对方同名星曜的实际落宫。", zhongzhou: "中州：兼看双方对宫借星、夹宫与双星组合的跨盘呼应。" }, A = (e) => [...e.majorStars, ...e.minorStars, ...e.adjectiveStars], re = /* @__PURE__ */ new Set(["禄存", "左辅", "右弼", "天魁", "天钺", "文昌", "文曲"]), se = /* @__PURE__ */ new Set(["命", "夫妻", "财帛", "官禄", "福德", "田宅"]), oe = {
  marriage: ["命", "夫妻", "福德"],
  career: ["命", "官禄", "财帛", "交友"],
  friendship: ["命", "交友", "福德"],
  children: ["命", "子女", "田宅"],
  parents: ["命", "父母", "田宅"],
  siblings: ["命", "兄弟", "田宅"]
};
function Y(e) {
  const r = e.endsWith("宫") ? e.slice(0, -1) : e;
  return r === "仆役" ? "交友" : r;
}
function te(e, r, t, s, n) {
  var O;
  const c = s != null ? s : N(e, r), i = n != null ? n : Z(e, r).crossMutagens, d = new Set((O = oe[t]) != null ? O : ["命", "夫妻"]), w = /* @__PURE__ */ new Set([...se, ...d]), f = { person1: e, person2: r }, S = (a, h) => {
    const B = Y(a);
    if (d.has(B)) return !0;
    const j = f[h].palaces.find((T) => Y(T.name) === B);
    return !!(j != null && j.isBodyPalace);
  }, o = (a, h) => h || w.has(Y(a)), u = [], p = [];
  for (const a of c.paths) {
    if (a.mutagen !== "禄" || !S(a.sourcePalace, a.sourcePerson) || !o(a.targetPalace, a.targetBody)) continue;
    const h = `${a.sourcePalace}飞禄(${a.star})→${a.targetPalace}${a.targetBody ? "(身)" : ""}`;
    a.sourcePerson === "person1" ? u.push(h) : p.push(h);
  }
  for (const a of i) {
    if (a.mutagen !== "禄" || !o(a.targetPalace, a.targetBody)) continue;
    const h = `生年化禄(${a.star})入${a.targetPalace}${a.targetBody ? "(身)" : ""}`;
    a.sourcePerson === "person1" ? u.push(h) : p.push(h);
  }
  const y = u.length > 0 && p.length > 0 ? "双向互禄" : u.length > 0 ? "单向付出（第一人→第二人）" : p.length > 0 ? "单向付出（第二人→第一人）" : "未见核心宫位互禄", g = (a, h, B) => {
    const j = [], T = Y(h);
    for (const $ of c.paths)
      $.targetPerson === a && ($.mutagen === "禄" || $.mutagen === "科") && $.targetBranch === B && S($.sourcePalace, $.sourcePerson) && j.push(`对方${$.sourcePalace}飞${$.mutagen}(${$.star})同宫缓解`);
    for (const $ of i)
      $.targetPerson === a && ($.mutagen === "禄" || $.mutagen === "科") && $.targetEarthlyBranch === B && j.push(`对方生年化${$.mutagen}(${$.star})同宫缓解`);
    const k = f[a].palaces.find(
      ($) => $.earthlyBranch === B || Y($.name) === T
    );
    if (k) {
      const $ = A(k), M = $.filter((x) => x.mutagen === "禄" || x.mutagen === "权" || x.mutagen === "科").map((x) => `本命${x.name}化${x.mutagen}`), E = $.filter((x) => re.has(x.name)).map((x) => `本命${x.name}`);
      j.push(...M, ...E);
    }
    return [...new Set(j)];
  }, P = [], v = /* @__PURE__ */ new Set();
  for (const a of c.paths) {
    if (a.mutagen !== "忌" || !S(a.sourcePalace, a.sourcePerson) || !o(a.targetPalace, a.targetBody)) continue;
    const h = `fly:${a.sourcePerson}:${a.sourcePalace}:${a.star}:${a.targetBranch}`;
    if (v.has(h)) continue;
    v.add(h);
    const B = g(a.targetPerson, a.targetPalace, a.targetBranch);
    P.push({
      direction: a.sourcePerson === "person1" ? "person1->person2" : "person2->person1",
      sourceType: "宫干飞忌",
      sourcePalace: a.sourcePalace,
      star: a.star,
      targetPalace: a.targetPalace,
      targetBranch: a.targetBranch,
      targetBody: a.targetBody,
      status: B.length > 0 ? "有缓解" : "无明解",
      reliefFactors: B
    });
  }
  for (const a of i) {
    if (a.mutagen !== "忌" || !o(a.targetPalace, a.targetBody)) continue;
    const h = `birth:${a.sourcePerson}:${a.star}:${a.targetEarthlyBranch}`;
    if (v.has(h)) continue;
    v.add(h);
    const B = g(a.targetPerson, a.targetPalace, a.targetEarthlyBranch);
    P.push({
      direction: a.sourcePerson === "person1" ? "person1->person2" : "person2->person1",
      sourceType: "生年化忌",
      sourcePalace: a.sourcePalace,
      star: a.star,
      targetPalace: a.targetPalace,
      targetBranch: a.targetEarthlyBranch,
      targetBody: a.targetBody,
      status: B.length > 0 ? "有缓解" : "无明解",
      reliefFactors: B
    });
  }
  const b = new Map(r.palaces.map((a) => [a.earthlyBranch, a])), C = [];
  for (const a of e.palaces) {
    const h = b.get(a.earthlyBranch);
    if (!h) continue;
    const B = d.has(Y(a.name)) || a.isBodyPalace, j = d.has(Y(h.name)) || h.isBodyPalace;
    if (!B && !j) continue;
    const T = a.majorStars.map(($) => $.name).join("、") || "空宫", k = h.majorStars.map(($) => $.name).join("、") || "空宫";
    C.push(
      `第一人${a.name}${a.isBodyPalace ? "(身)" : ""}（${T}）叠第二人${h.name}${h.isBodyPalace ? "(身)" : ""}（${k}）于${a.earthlyBranch}宫`
    );
  }
  return {
    relationship: t,
    luPattern: y,
    p1ToP2Lu: u,
    p2ToP1Lu: p,
    jiModulations: P,
    coreOverlays: C
  };
}
function ce(e, r) {
  const t = (i) => i.replace(/第一人/g, r.person1).replace(/第二人/g, r.person2), s = `- 互禄与付出方向：${t(e.luPattern)}；${r.person1}→${r.person2}：${e.p1ToP2Lu.slice(0, 4).join("、") || "无核心宫位飞禄"}；${r.person2}→${r.person1}：${e.p2ToP1Lu.slice(0, 4).join("、") || "无核心宫位飞禄"}。`, n = e.jiModulations.length ? e.jiModulations.slice(0, 8).map((i) => {
    const d = i.direction === "person1->person2" ? r.person1 : r.person2, w = i.direction === "person1->person2" ? r.person2 : r.person1, f = i.reliefFactors.length ? `［${i.status}：${i.reliefFactors.slice(0, 4).join("、")}］` : `［${i.status}：未见同宫飞禄/飞科或本命吉星吉化缓冲］`;
    return `${d}${i.sourcePalace}${i.sourceType}(${i.star})→${w}${i.targetPalace}${i.targetBody ? "(身)" : ""}(${i.targetBranch})${f}`;
  }) : ["未检出核心宫位飞忌或生年化忌直入对方关键宫位"], c = `- 核心宫位叠合：${e.coreOverlays.slice(0, 6).map(t).join("；") || "无"}。`;
  return [s, `- 飞忌冲击与缓解制衡：${n.join("；")}。`, c].join(`
`);
}
function H(e, r, t, s) {
  var f, S;
  const n = new Map(s.palaces.map((o) => [o.earthlyBranch, o]));
  if (t.palaces.length !== 12 || n.size !== 12 || new Set(t.palaces.map((o) => o.earthlyBranch)).size !== 12) throw new Error("紫微双盘须各有十二个不同地支宫位。");
  const c = t.palaces.map((o) => {
    const u = n.get(o.earthlyBranch);
    if (!u) throw new Error("紫微双盘缺少相同地支宫位。");
    return {
      kind: "palace-overlay",
      sourcePerson: e,
      targetPerson: r,
      sourcePalace: o.name,
      sourceBody: o.isBodyPalace,
      earthlyBranch: o.earthlyBranch,
      targetPalace: u.name,
      targetBody: u.isBodyPalace,
      sourceMajorStars: o.majorStars.map((p) => p.name),
      targetMajorStars: u.majorStars.map((p) => p.name)
    };
  }), i = /* @__PURE__ */ new Map();
  for (const o of s.palaces) for (const u of A(o)) {
    const p = (f = i.get(u.name)) != null ? f : [];
    p.some((y) => y.index === o.index) || p.push(o), i.set(u.name, p);
  }
  const d = [], w = [];
  for (const o of t.palaces) for (const u of A(o)) {
    if (!u.mutagen) continue;
    const p = (S = i.get(u.name)) != null ? S : [], y = { sourcePerson: e, targetPerson: r, star: u.name, mutagen: u.mutagen, sourcePalace: o.name, sourceBody: o.isBodyPalace };
    if (p.length === 1) {
      const g = p[0];
      d.push({ kind: "cross-mutagen", ...y, targetPalace: g.name, targetBody: g.isBodyPalace, targetEarthlyBranch: g.earthlyBranch });
    } else w.push({ kind: "cross-mutagen-gap", ...y, reason: p.length ? "目标盘同名星曜落宫不唯一" : "目标盘缺少同名星曜", candidatePalaces: p.map((g) => `${g.name}（${g.earthlyBranch}）`) });
  }
  return { overlays: c, placements: d, gaps: w };
}
function Z(e, r) {
  const t = H("person1", "person2", e, r), s = H("person2", "person1", r, e);
  return {
    overlays: [...t.overlays, ...s.overlays],
    crossMutagens: [...t.placements, ...s.placements],
    gaps: [...t.gaps, ...s.gaps],
    limitation: "同支叠宫仅表示宫位对应；跨盘四化只表示同名星曜定位，不证明关系吉凶、意愿、事件结果或应期。"
  };
}
function le(e, r, t) {
  var f, S;
  const s = e.length * r.length;
  if (s > 1024) throw new Error("出生候选组合超过 1024 组，请缩小出生时段。");
  const n = /* @__PURE__ */ new Map();
  for (const o of e) for (const u of r) {
    const p = Z(o.chart.natal, u.chart.natal), y = /* @__PURE__ */ new Set();
    for (const g of [...p.overlays, ...p.crossMutagens, ...p.gaps]) {
      const P = JSON.stringify(g);
      if (y.has(P)) continue;
      y.add(P);
      const v = n.get(P);
      v ? v.count++ : n.set(P, { fact: g, count: 1, example: { person1Index: o.index, person2Index: u.index } });
    }
  }
  const c = [...n.values()], i = c.filter((o) => o.count < s), d = (f = t == null ? void 0 : t.offset) != null ? f : 0, w = (S = t == null ? void 0 : t.limit) != null ? S : 100;
  if (d > 0 && d >= i.length) throw new Error("候选变化事实分页偏移超出范围。");
  return {
    person1Candidates: e.length,
    person2Candidates: r.length,
    total: s,
    common: c.filter((o) => o.count === s),
    variable: i.slice(d, d + w),
    variableTotal: i.length,
    page: { offset: d, limit: w, nextOffset: d + w < i.length ? d + w : null },
    limitation: "组合仅列可能性；候选时长可能不同，组合出现次数不代表概率或现实关系结论。"
  };
}
function F(e) {
  const r = e.reference;
  if (!r) throw new Error("紫微双盘缺少参考时刻运限数据。");
  const t = (s) => {
    var c, i;
    const n = r.layers[s];
    return {
      index: n.index,
      heavenlyStem: n.heavenlyStem,
      earthlyBranch: n.earthlyBranch,
      natalPalace: (i = (c = e.natal.palaces[n.index]) == null ? void 0 : c.name) != null ? i : "",
      palaceNames: n.palaceNames,
      mutagen: n.mutagen,
      mutagenPlacements: n.mutagenPlacements
    };
  };
  return {
    localDateTime: r.localDateTime,
    timezone: r.timezone,
    decadal: t("decadal"),
    yearly: t("yearly")
  };
}
async function J(e) {
  var u, p;
  const r = {
    person1: e.person1,
    person2: e.person2,
    relationship: (u = e.relationship) != null ? u : "marriage",
    ...e.referenceTime ? { referenceTime: e.referenceTime } : {},
    ...e.syncYears ? { syncYears: e.syncYears } : {},
    ...e.compareCandidates !== void 0 ? { compareCandidates: e.compareCandidates } : {},
    ...e.comparisonPage ? { comparisonPage: e.comparisonPage } : {},
    ...e.prompt ? { prompt: e.prompt } : {}
  }, t = async (y) => {
    const g = await z({ birth: y.birth, gender: y.gender, rules: y.rules, referenceTime: e.referenceTime }), P = "unknown" in g ? g.unknown.candidates.map((b, C) => ({ index: C, chart: b.chart })) : [{ index: null, chart: g }];
    if (y.candidateIndex !== void 0 && !P[y.candidateIndex]) throw new Error(`紫微出生候选索引超出范围：共有 ${P.length} 项。`);
    const v = "unknown" in g ? y.candidateIndex === void 0 ? null : P[y.candidateIndex] : P[0];
    return { data: g, variants: P, chosen: v };
  }, s = await t(r.person1), n = await t(r.person2), c = (p = e.compareCandidates) != null ? p : !!e.comparisonPage || !s.chosen || !n.chosen;
  if (!c && (!s.chosen || !n.chosen)) throw new Error("不比较全部候选时，须为出生时间不确定者指定候选。");
  const i = s.chosen && n.chosen ? (() => {
    var v, b;
    const y = Z(s.chosen.chart.natal, n.chosen.chart.natal), g = N(s.chosen.chart.natal, n.chosen.chart.natal), P = te(
      s.chosen.chart.natal,
      n.chosen.chart.natal,
      r.relationship,
      g,
      y.crossMutagens
    );
    return {
      person1Index: s.chosen.index,
      person2Index: n.chosen.index,
      natal: { person1: s.chosen.chart.natal, person2: n.chosen.chart.natal },
      evidence: {
        ...y,
        flyingBalance: P,
        ...(b = (v = e.prompt) == null ? void 0 : v.schools) != null && b.includes("feixing") ? { crossFlying: g } : {}
      }
    };
  })() : null, d = i && e.referenceTime ? {
    referenceTime: e.referenceTime,
    person1: F(s.chosen.chart),
    person2: F(n.chosen.chart),
    limitation: "运限合参仅列双方大限与流年宫位及四化定位，不代表事件应期或关系结果。"
  } : null, w = i && e.syncYears ? await (async () => {
    const y = (P, v) => "unknown" in P ? P.unknown.candidates[v].chart : P, g = await Promise.all(
      Array.from({ length: e.syncYears.endYear - e.syncYears.startYear + 1 }, async (P, v) => {
        var k, $, M, E;
        const b = e.syncYears.startYear + v, C = new Date(Date.UTC(b, 5, 15, 4, 0, 0)).toISOString(), [O, a] = await Promise.all([
          z({ birth: r.person1.birth, gender: r.person1.gender, rules: r.person1.rules, referenceTime: C }),
          z({ birth: r.person2.birth, gender: r.person2.gender, rules: r.person2.rules, referenceTime: C })
        ]), h = F(y(O, i.person1Index)), B = F(y(a, i.person2Index)), j = ($ = (k = i.natal.person2.palaces.find((x) => x.earthlyBranch === h.yearly.earthlyBranch)) == null ? void 0 : k.name) != null ? $ : "", T = (E = (M = i.natal.person1.palaces.find((x) => x.earthlyBranch === B.yearly.earthlyBranch)) == null ? void 0 : M.name) != null ? E : "";
        return {
          year: b,
          person1: { decadal: `${h.decadal.heavenlyStem}${h.decadal.earthlyBranch}(${h.decadal.natalPalace})`, yearly: `${h.yearly.heavenlyStem}${h.yearly.earthlyBranch}(${h.yearly.natalPalace})`, yearlyMutagen: h.yearly.mutagen },
          person2: { decadal: `${B.decadal.heavenlyStem}${B.decadal.earthlyBranch}(${B.decadal.natalPalace})`, yearly: `${B.yearly.heavenlyStem}${B.yearly.earthlyBranch}(${B.yearly.natalPalace})`, yearlyMutagen: B.yearly.mutagen },
          yearlyOverlap: {
            sameBranch: h.yearly.earthlyBranch === B.yearly.earthlyBranch,
            person1YearlyOnPerson2Palace: j,
            person2YearlyOnPerson1Palace: T
          }
        };
      })
    );
    return {
      startYear: e.syncYears.startYear,
      endYear: e.syncYears.endYear,
      years: g,
      limitation: "多年流年同步按公历年中定位双方大限与流年宫位及四化，不代表固定日期或必然结果。"
    };
  })() : void 0, f = (y) => "unknown" in y ? { input: y.input, unknown: {
    source: y.unknown.source,
    possible: y.unknown.possible,
    limitation: y.unknown.limitation,
    candidates: y.unknown.candidates.map(({ chart: g, ...P }) => ({ ...P, soulBranch: g.natal.soulBranch, bodyBranch: g.natal.bodyBranch, fiveElementsClass: g.natal.fiveElementsClass }))
  } } : y, S = d ? "运限合参仅含大限与流年，完整专业证据尚未迁移。" : "运限合参与完整专业证据尚未迁移。", o = [...new Set([...s.variants, ...n.variants].flatMap((y) => y.chart.limitations).filter(G))];
  return {
    input: r,
    charts: { person1: f(s.data), person2: f(n.data) },
    selected: i,
    ...d ? { horoscopeComparison: d } : {},
    ...w ? { annualSync: w } : {},
    comparison: c ? le(s.variants, n.variants, e.comparisonPage) : null,
    limitation: `独立紫微双盘提供双方各自本命宫干四化、宫位叠合、生年四化及选定双盘的宫干化星跨盘定位；全部候选比较不汇总宫干飞化。不确定出生仅返回候选摘要，完整候选盘可通过独立紫微单盘获取。${S}${o.length ? `
${o.join(`
`)}` : ""}`
  };
}
function K(e, r, t) {
  var j, T, k, $, M, E, x;
  const s = { person1: (j = e.input.person1.name) != null ? j : "第一人", person2: (T = e.input.person2.name) != null ? T : "第二人" }, n = (l) => {
    const m = s[l.sourcePerson], L = s[l.targetPerson], I = l.sourceBody ? "（身宫同宫）" : "";
    return l.kind === "palace-overlay" ? `${m}${l.sourcePalace}${I}与${L}${l.targetPalace}${l.targetBody ? "（身宫同宫）" : ""}同处${l.earthlyBranch}支；双方主星分别为${l.sourceMajorStars.join("、") || "无"} / ${l.targetMajorStars.join("、") || "无"}` : l.kind === "cross-mutagen" ? `${m}${l.sourcePalace}${I}的${l.star}生年化${l.mutagen}；同名星在${L}${l.targetPalace}${l.targetBody ? "（身宫同宫）" : ""}（${l.targetEarthlyBranch}）` : `${m}${l.sourcePalace}${I}的${l.star}化${l.mutagen}：${l.reason}${l.candidatePalaces.length ? `（${l.candidatePalaces.join("、")}）` : ""}`;
  }, c = e.selected, i = c ? `${s.person1}：命宫${c.natal.person1.soulBranch}、身宫${c.natal.person1.bodyBranch}、命主${c.natal.person1.soul}、身主${c.natal.person1.body}、${c.natal.person1.fiveElementsClass}；${s.person2}：命宫${c.natal.person2.soulBranch}、身宫${c.natal.person2.bodyBranch}、命主${c.natal.person2.soul}、身主${c.natal.person2.body}、${c.natal.person2.fiveElementsClass}。` : "", d = c ? `【所选双盘】
候选索引 ${(k = c.person1Index) != null ? k : "精确"} / ${($ = c.person2Index) != null ? $ : "精确"}；若为时段候选，仅代表各自所选时段。
${i}
【同支宫位】
${c.evidence.overlays.filter((l) => l.sourcePerson === "person1").map(n).join(`
`)}
【跨盘生年四化】
${c.evidence.crossMutagens.map(n).join(`
`) || "未形成可定位的跨盘四化。"}
【双方各自本命宫干四化】
${s.person1}：
${_(c.natal.person1.palaces)}
${s.person2}：
${_(c.natal.person2.palaces)}
【定位缺口】
${c.evidence.gaps.map(n).join(`
`) || "未见缺口。"}` : "", w = (M = t == null ? void 0 : t.schools) != null && M.includes("feixing") ? c ? `【宫干化星跨盘定位】
按来源宫干四化表，在对方本命盘查找同名星曜；不判断跨盘自化，也不计算运限。
${ee((E = c.evidence.crossFlying) != null ? E : N(c.natal.person1, c.natal.person2), s)}` : `【宫干化星跨盘定位】
尚未选定双方出生候选；全部候选比较不汇总此项，选定双方候选后可查看。` : "", f = (l, m) => `${l}（当地 ${m.localDateTime}，UTC${m.timezone >= 0 ? "+" : ""}${m.timezone}）：
  大限：${m.decadal.heavenlyStem}${m.decadal.earthlyBranch}（本命${m.decadal.natalPalace}），四化禄权科忌依序为${m.decadal.mutagen.join("、")}；${U(m.decadal.mutagenPlacements)}
  流年：${m.yearly.heavenlyStem}${m.yearly.earthlyBranch}（本命${m.yearly.natalPalace}），四化禄权科忌依序为${m.yearly.mutagen.join("、")}；${U(m.yearly.mutagenPlacements)}`, S = e.horoscopeComparison ? `【运限合参】
参考时刻 ${e.horoscopeComparison.referenceTime}
${f(s.person1, e.horoscopeComparison.person1)}
${f(s.person2, e.horoscopeComparison.person2)}
${e.horoscopeComparison.limitation}` : e.input.referenceTime ? `【运限合参】
尚未选定双方出生候选；全部候选比较不汇总运限合参，选定双方候选后可查看。` : "", o = e.comparison, u = (l) => {
    var m, L;
    return `${n(l.fact)}（${l.count}/${o.total} 组；示例候选 ${(m = l.example.person1Index) != null ? m : "精确"} / ${(L = l.example.person2Index) != null ? L : "精确"}）`;
  }, p = o && (t == null ? void 0 : t.detailMode) !== "full" ? o.variable.slice(0, 30) : o == null ? void 0 : o.variable, y = o ? `【全部出生候选比较】
${s.person1} ${o.person1Candidates} 段、${s.person2} ${o.person2Candidates} 段，共 ${o.total} 组。
每组共同事实：
${o.common.map(u).join(`
`) || "无"}
部分组合事实（当前页 ${o.variable.length} / 全部 ${o.variableTotal} 项，偏移 ${o.page.offset}）：
${p.map(u).join(`
`) || "无"}${o.variable.length > p.length ? `
本页另有 ${o.variable.length - p.length} 项见结构化结果，可用 detailMode=full 列出本页。` : ""}${o.page.nextOffset === null ? "" : `
下一页 comparisonPage.offset=${o.page.nextOffset}。`}
${o.limitation}` : "", g = ae[e.input.relationship], P = V("ziwei-synastry", e, r), v = (x = t == null ? void 0 : t.schools) == null ? void 0 : x.map((l) => ne[l]).join(`
`), b = t != null && t.includeClassics ? (() => {
    const l = c ? [D(c.natal.person1.palaces), D(c.natal.person2.palaces)] : [
      ...["person1", "person2"].map((m) => "natal" in e.charts[m] ? D(e.charts[m].natal.palaces) : []),
      ...e.comparison ? [...e.comparison.common, ...e.comparison.variable].map((m) => m.fact).filter((m) => m.kind === "palace-overlay").map((m) => [
        ...m.sourcePalace === "命宫" || m.sourceBody ? m.sourceMajorStars : [],
        ...m.targetPalace === "命宫" || m.targetBody ? m.targetMajorStars : []
      ]) : []
    ];
    return q(Q(l.flatMap((m) => X(m))), "典籍片段");
  })() : "", C = e.annualSync ? [
    `【多年大限与流年同步（${e.annualSync.startYear}–${e.annualSync.endYear}）】`,
    ...e.annualSync.years.map(
      (l) => `${l.year}年：${s.person1}[大限${l.person1.decadal}，流年${l.person1.yearly}，四化${l.person1.yearlyMutagen.join("、")}]；${s.person2}[大限${l.person2.decadal}，流年${l.person2.yearly}，四化${l.person2.yearlyMutagen.join("、")}]；互落宫：${s.person1}流年入${s.person2}本命${l.yearlyOverlap.person1YearlyOnPerson2Palace}，${s.person2}流年入${s.person1}本命${l.yearlyOverlap.person2YearlyOnPerson1Palace}${l.yearlyOverlap.sameBranch ? "（流年同支叠合）" : ""}。`
    ),
    e.annualSync.limitation
  ].join(`
`) : e.input.syncYears ? `【多年大限与流年同步】
尚未选定双方出生候选；选定双方候选后可查看。` : "", O = c ? `【双向飞化与宫位制衡关系】
${ce(c.evidence.flyingBalance, s)}` : "", a = e.input.person1.gender === "male" ? "（男）" : e.input.person1.gender === "female" ? "（女）" : "", h = e.input.person2.gender === "male" ? "（男）" : e.input.person2.gender === "female" ? "（女）" : "";
  return { text: [
    `【紫微双人合盘】
${s.person1}${a}与${s.person2}${h}；双方候选区间及摘要见结构化结果，选定双盘时包含各自本命盘。`,
    P.length ? `【局势要点】
${P.join(`
`)}` : "",
    d,
    O,
    w,
    S,
    C,
    y,
    v ? `【解读口径】
${v}` : "",
    b,
    `【${g.label}任务】
${g.task} 区分盘面定位、传统取象和现实资料；资料缺项时按已列双盘事实作条件说明。`,
    `【限制】
${e.limitation}
同支宫位与跨盘四化不代表关系结果；未命中也不代表有利或不利。`,
    `【问题】
${r}`
  ].filter(Boolean).join(`

`) };
}
async function ue(e) {
  const r = await J(e);
  return { data: r, summary: { title: "紫微双人合盘", lines: [r.selected ? `已选择双盘：${r.selected.evidence.overlays.length} 条宫位叠合` : "出生候选尚未确定", ...r.comparison ? [`候选组合：${r.comparison.total}`] : []] }, prompt: K(r, e.question, e.prompt) };
}
async function $e(e, r, t, s) {
  const n = await J(r);
  if (!W(e, n)) throw new Error("紫微双盘与双方出生资料不一致。");
  return K(n, t, s != null ? s : r.prompt);
}
export {
  te as buildZiweiSynastryFlyingBalance,
  $e as promptForSavedZiweiSynastryIndependent,
  ue as ziweiSynastryIndependent
};
