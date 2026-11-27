import { s as S } from "./json-value-BssMKh1L.js";
import { f as z } from "./prompt-selection-BmH-jNex.js";
import { f as B, b as C } from "./situation-digest-B3lJx-Uw.js";
import { a as R } from "./ziwei-DHrjizXe.js";
import { f as D, e as v } from "./school-algorithms-DDyF6Sar.js";
import { m as w, a as A, b as P } from "./index-DuPuJ9LM.js";
import { b as Y, g as F, m as H, c as J, s as y, a as O, t as T } from "./foundation-yL9-PWuc.js";
import { b as V } from "./palaces-DRPf0kxr.js";
const q = {
  bazhaimingjing: { label: "八宅明镜", task: "依命卦与宅卦合参大游年八星吉凶，重在人宅东四西四相配与伏位起例。", basis: "《八宅明镜》游年翻卦与星宫生克" },
  yangzhaisanyao: { label: "阳宅三要", task: "重门、主、灶三要方位配合与静宅动变，结合实际门向与炉灶位置核验。", basis: "《阳宅三要》门主灶相生相克与静动宅法" }
};
function M(n) {
  var $, m, h;
  const i = { person: n.person, ...n.house ? { house: n.house } : {} }, r = i.person.kind === "birth" ? Y(i.person) : null, c = i.person.kind === "gua" ? [{ gua: i.person.mingGua, group: F(i.person.mingGua), year: null }] : r.years.map((e) => H(e, i.person.kind === "birth" ? i.person.gender : "male")), s = (($ = i.house) == null ? void 0 : $.kind) === "measurement" ? { reading: i.house.reading, ...w(i.house) } : null, l = ((m = i.house) == null ? void 0 : m.kind) === "mountain" ? (() => {
    const e = i.house.sitMountain, o = A(e), g = P.indexOf(e);
    return [{ sitMountain: e, facingMountain: P[(g + 12) % 24], houseGua: o }];
  })() : (h = s == null ? void 0 : s.candidates) != null ? h : [];
  return {
    input: i,
    birth: r,
    persons: c,
    measurement: s,
    houses: l,
    mingPalaces: c.map((e) => ({ year: e.year, gua: e.gua, palaces: V(e.gua), starPalaces: y(e.gua) })),
    housePalaces: l.map((e) => ({ sitMountain: e.sitMountain, houseGua: e.houseGua, starPalaces: y(e.houseGua) })),
    comparisons: c.flatMap((e) => l.map((o) => ({ year: e.year, ...J(e.gua, o.sitMountain) }))),
    limitation: "八宅仅列传统命卦、宅卦与八方对应，不包含玄空飞星、形峦、建筑安全或现实结果判断。"
  };
}
function I(n) {
  const i = [], r = n.housePalaces.length ? n.housePalaces.map((s) => ({ scope: `${s.sitMountain}山${s.houseGua}宅`, items: s.starPalaces })) : n.mingPalaces.map((s) => ({ scope: `${s.year === null ? "指定" : `${s.year}年`}命卦${s.gua}`, items: s.starPalaces })), c = /* @__PURE__ */ new Set(["生气", "延年", "天医", "伏位"]);
  for (const s of r) {
    const l = s.items.filter((e) => c.has(e.label) && (e.relation === "宫生星" || e.relation === "星与宫比和")).map((e) => `${e.direction}（${e.label}${e.starElement}/${e.gua}宫${e.palaceElement}·${e.relation}）`), $ = s.items.filter((e) => c.has(e.label) && (e.relation === "宫克星" || e.relation === "星克宫")).map((e) => `${e.direction}（${e.label}${e.starElement}/${e.gua}宫${e.palaceElement}·${e.relation}）`), m = s.items.filter((e) => !c.has(e.label) && e.relation === "宫克星").map((e) => `${e.direction}（${e.label}${e.starElement}/${e.gua}宫${e.palaceElement}·宫克星受制）`), h = s.items.filter((e) => !c.has(e.label) && (e.relation === "宫生星" || e.relation === "星与宫比和")).map((e) => `${e.direction}（${e.label}${e.starElement}/${e.gua}宫${e.palaceElement}·${e.relation}增凶）`);
    i.push(
      `${s.scope}星宫制衡：吉星得势（${l.join("、") || "无"}）；吉星受泄克（${$.join("、") || "无"}）；凶星受宫克制（${m.join("、") || "无"}）；凶星得生比增力（${h.join("、") || "无"}）。`
    );
  }
  for (const s of n.comparisons) {
    const l = s.directions.filter((o) => o.mingLuck === "吉" && o.houseLuck === "吉").map((o) => `${o.direction}（命${o.ming}/宅${o.house}）`), $ = s.directions.filter((o) => o.mingLuck === "凶" && o.houseLuck === "凶").map((o) => `${o.direction}（命${o.ming}/宅${o.house}）`), m = s.directions.filter((o) => o.mingLuck === "吉" && o.houseLuck === "凶").map((o) => `${o.direction}（命${o.ming}/宅${o.house}）`), h = s.directions.filter((o) => o.mingLuck === "凶" && o.houseLuck === "吉").map((o) => `${o.direction}（宅${o.house}/命${o.ming}）`), e = `命卦${s.mingGua}（${s.mingGroup}）配${s.sitMountain}山${s.houseGua}宅（${s.houseGroup}·${s.match}）`;
    s.match === "同组" ? i.push(`${e}：人宅同吉方 ${l.join("、")}；人宅同凶压制方 ${$.join("、")}。`) : i.push(
      `${e}：人吉宅凶冲突方 ${m.join("、")}（仅宜个人床头/书桌朝向，忌作全宅大门纳气）；宅吉人凶冲突方 ${h.join("、")}（宜作外局大门/客厅纳气，避作命主主卧）。`
    );
  }
  return i.join(`
`);
}
function L(n, i, r) {
  var b, G, d, j, k;
  const c = n.mingPalaces.map((a) => `${a.year === null ? "指定命卦" : `命卦年份${a.year}`}：${a.gua}；${a.palaces.map((t) => `${t.direction}${t.label}（${t.luck}）`).join("、")}`), s = n.comparisons.map((a) => `命卦${a.mingGua}与${a.sitMountain}山${a.houseGua}宅：${a.match}；${a.directions.map((t) => `${t.direction}命${t.ming}、宅${t.house}`).join("；")}`), l = n.housePalaces.length ? n.housePalaces.map((a) => ({ scope: `${a.sitMountain}山${a.houseGua}宅`, items: a.starPalaces })) : n.mingPalaces.map((a) => ({ scope: `${a.year === null ? "指定" : `${a.year}年`}命卦${a.gua}`, items: a.starPalaces })), $ = {
    true: "真北基准",
    false: "磁北基准",
    magnetic: "磁北基准",
    unspecified: "未指定北向基准"
  }, m = n.measurement ? `读数${n.measurement.input.degree}°（${n.measurement.reading === "sit" ? "坐山" : "大门朝屋内"}）；${(b = $[String(n.measurement.input.northReference)]) != null ? b : `基准${n.measurement.input.northReference}`}；修正后${n.measurement.correctedDegree}°；误差±${n.measurement.input.uncertaintyDegrees}°；${n.measurement.stability}。${n.measurement.warnings.join("；")}` : n.houses.length ? "按用户指定坐山。" : "未提供住宅坐山，无法比较命宅。", h = z(r == null ? void 0 : r.schools, q), e = r != null && r.includeClassics ? B(R([
    ...n.mingPalaces.flatMap((a) => a.palaces.map((t) => t.label)),
    ...n.housePalaces.flatMap((a) => a.starPalaces.map((t) => t.label))
  ])) : "", o = ((d = (G = n.mingPalaces[0]) == null ? void 0 : G.palaces) != null ? d : []).map((a) => {
    const t = O[a.label], p = T[a.gua];
    return `${a.direction}（${a.gua}宫·${p.familyRole}·${p.bodyParts}）临「${a.label}」：${t.rank}，主${t.domain}；${t.layoutAdvice}`;
  }), g = n.comparisons.map((a) => {
    const t = a.directions.filter((u) => u.mingLuck === "吉").map((u) => `${u.direction}（${u.ming}）`).join("、"), p = a.directions.filter((u) => u.houseLuck === "吉").map((u) => `${u.direction}（${u.house}）`).join("、"), E = a.directions.filter((u) => u.houseLuck === "凶").map((u) => `${u.direction}（${u.house}）`).join("、");
    return a.match === "同组" ? `命卦${a.mingGua}与${a.sitMountain}山${a.houseGua}宅同属${a.mingGroup}：门、主（主卧）、灶向皆宜取 ${t} 四吉方；厨卫镇压宜置 ${E} 四凶方。` : `命卦${a.mingGua}（${a.mingGroup}）与${a.sitMountain}山${a.houseGua}宅（${a.houseGroup}）异组：按《八宅明镜》《阳宅三要》分层法，外事（大门/客厅纳气）宜顺宅卦四吉（${p}），内事（个人床位/书桌/灶口朝向）宜顺命卦四吉（${t}）。`;
  }), f = C("bazhai", n, i);
  return { text: [
    `【八宅】
${(k = (j = n.birth) == null ? void 0 : j.rule) != null ? k : "直接使用用户指定命卦。"}
${c.join(`
`)}`,
    f.length ? `【局势要点】
${f.join(`
`)}` : "",
    `【住宅测量】
${m}
${n.houses.map((a) => `${a.sitMountain}山${a.facingMountain}向，${a.houseGua}宅`).join("；") || "未提供住宅方向。"}`,
    `【命宅逐方对照】
${s.join(`
`) || "缺少住宅方向，未计算命宅对照。"}`,
    `【星宫生克】
伏位取左辅木。
${l.map((a) => `${a.scope}：${a.items.map((t) => `${t.direction}${t.gua}宫${t.palaceElement}，${t.label}${t.star}${t.starElement}，${t.relation}`).join("；")}`).join(`
`)}`,
    `【八方六亲归宫与门主灶布局指引】
${o.join(`
`)}${g.length ? `
${g.join(`
`)}` : ""}`,
    `【方位格局与理气制衡关系】
${I(n)}`,
    D(v(n, r == null ? void 0 : r.schools)),
    h,
    e,
    `【限制与任务】
${n.limitation} 对多个命卦或坐山候选分别说明共同点和差异，不能选一个候选冒充已确定；结合实际空间布局和用户问题解释传统口径。`,
    `【问题】
${i}`
  ].filter(Boolean).join(`

`) };
}
function ee(n) {
  const i = M(n);
  return { data: i, summary: { title: "八宅", lines: [`命卦候选：${i.persons.map((r) => r.gua).join("、")}`, `坐山候选：${i.houses.length}`] }, prompt: L(i, n.question, n.prompt) };
}
function ae(n, i, r, c) {
  const s = M(i);
  if (!S(n, s)) throw new Error("八宅结果与输入资料不一致。");
  return L(s, r, c);
}
export {
  ee as bazhai,
  ae as promptForSavedBazhai
};
