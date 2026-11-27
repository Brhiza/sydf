import { s as ae } from "./json-value-BssMKh1L.js";
import { c as z, f as ce, h as te } from "./astrolabe-CzHhfy9_.js";
import { p as le, b as pe } from "./situation-digest-B3lJx-Uw.js";
import { f as K, a as X } from "./fortune-scope-Dc5KvWtc.js";
const ue = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "chiron", "juno", "true_node", "south_node", "asc", "mc", "desc", "ic"], me = ["白羊", "金牛", "双子", "巨蟹", "狮子", "处女", "天秤", "天蝎", "射手", "摩羯", "水瓶", "双鱼"], J = [
  { id: "conjunction", label: "合相", angle: 0, orb: 8 },
  { id: "sextile", label: "六合", angle: 60, orb: 4 },
  { id: "square", label: "刑相", angle: 90, orb: 6 },
  { id: "trine", label: "拱相", angle: 120, orb: 6 },
  { id: "opposition", label: "冲相", angle: 180, orb: 8 }
], L = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"], Z = ["sun", "moon", null, "jupiter", null, "mercury", "saturn", null, null, "mars", null, "venus"], ee = /* @__PURE__ */ new Set(["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"]), de = /* @__PURE__ */ new Set(["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "true_node"]), $e = /* @__PURE__ */ new Set(["jupiter", "saturn", "uranus", "neptune", "pluto", "true_node"]);
function q(e, a, n) {
  return e.flatMap((i) => a.flatMap((l) => {
    const p = Math.abs(i.longitude - l.longitude), u = Math.min(p, 360 - p);
    for (const b of J) {
      const d = Math.abs(u - b.angle);
      if (d <= n)
        return [{ transitBody: i.id, transitName: i.name, natalPoint: l.id, natalName: l.name, type: b.id, label: b.label, angle: b.angle, actualAngle: u, deviation: d, allowedOrb: n }];
    }
    return [];
  })).sort((i, l) => i.deviation - l.deviation);
}
const R = (e) => (e % 360 + 360) % 360;
function ne(e, a) {
  const n = R(e), i = R(a), l = (i - n + 540) % 360 - 180;
  return Math.abs(l + 180) < 1e-9 ? R(Math.min(n, i) + 90) : R(n + l / 2);
}
function V(e) {
  const a = R(e), n = Math.floor(a / 30);
  return { longitude: a, sign: me[n], signIndex: n, degreeInSign: a - n * 30 };
}
function W(e, a) {
  return [...e.points, ...e.derived, ...e.angles].filter((i) => a.includes(i.id));
}
function se(e, a, n) {
  return n.map((i) => {
    const l = te(i.longitude, e.houses.map((p) => p.longitude)) - 1;
    return {
      owner: a,
      visitor: a === "person1" ? "person2" : "person1",
      point: i.id,
      pointName: i.name,
      longitude: i.longitude,
      house: l + 1,
      houseStart: e.houses[l].longitude,
      houseEnd: e.houses[(l + 1) % 12].longitude
    };
  });
}
function ge(e, a, n, i, l, p) {
  const u = e.angles.find((m) => m.id === "asc").longitude, b = a.angles.find((m) => m.id === "asc").longitude, d = ne(u, b), P = Array.from({ length: 12 }, (m, t) => R(d + t * 30)), w = P.map((m, t) => ({ house: t + 1, ...V(m) })), v = n.map((m, t) => {
    const r = i[t], $ = ne(m.longitude, r.longitude), g = te($, P);
    return { id: m.id, name: m.name, ...V($), house: g };
  }), A = /* @__PURE__ */ new Set(["desc", "ic", "south_node"]), C = /* @__PURE__ */ new Set(["asc", "mc", "true_node"]), x = v.flatMap((m, t) => v.slice(t + 1).flatMap((r) => {
    var M;
    if (A.has(m.id) || A.has(r.id)) return [];
    if (C.has(m.id) && C.has(r.id)) return [];
    const $ = Math.abs(m.longitude - r.longitude), g = Math.min($, 360 - $);
    for (const N of J) {
      const S = (M = l[N.id]) != null ? M : N.orb, T = Math.abs(g - N.angle);
      if (T <= S) return [{
        point1: m.id,
        point2: r.id,
        point1Name: m.name,
        point2Name: r.name,
        type: N.id,
        label: N.label,
        angle: N.angle,
        actualAngle: g,
        deviation: T,
        allowedOrb: S,
        orbRatio: T / S
      }];
    }
    return [];
  })).sort((m, t) => m.orbRatio - t.orbRatio || m.deviation - t.deviation);
  return {
    model: "最短圆弧中点组合盘（等宫制宫位）",
    ascendant: V(d),
    houses: w,
    points: v,
    aspects: x.slice(0, p),
    totalAspects: x.length
  };
}
async function oe(e, a) {
  var T, B, Q, U, D, _, H, s, f, G;
  const n = { person1: e.person1, person2: e.person2, ...e.referenceTime ? { referenceTime: e.referenceTime } : {}, ...e.syncYears ? { syncYears: e.syncYears } : {}, ...e.options ? { options: e.options } : {}, ...e.prompt ? { prompt: e.prompt } : {} }, i = (B = (T = n.options) == null ? void 0 : T.points) != null ? B : ue, l = i.some((o) => ["ceres", "pallas", "juno", "vesta"].includes(o)), p = { includeAsteroids: l, ...(Q = n.options) != null && Q.houseSystem ? { houseSystem: n.options.houseSystem } : {} }, [u, b] = await Promise.all([
    z({ birth: n.person1, options: p }, a),
    z({ birth: n.person2, options: p }, a)
  ]), d = W(u, i), P = W(b, i);
  if (d.length !== i.length || P.length !== i.length) throw new Error("合盘计算点不完整。");
  const w = d.flatMap((o) => P.flatMap((c) => {
    var Y, I, y;
    const h = Math.abs(o.longitude - c.longitude), j = Math.min(h, 360 - h);
    for (const O of J) {
      const F = (y = (I = (Y = n.options) == null ? void 0 : Y.aspectOrbs) == null ? void 0 : I[O.id]) != null ? y : O.orb, k = Math.abs(j - O.angle);
      if (k <= F) return [{
        person1Point: o.id,
        person2Point: c.id,
        person1Name: o.name,
        person2Name: c.name,
        type: O.id,
        label: O.label,
        angle: O.angle,
        actualAngle: j,
        deviation: k,
        allowedOrb: F,
        orbRatio: k / F
      }];
    }
    return [];
  })).sort((o, c) => o.orbRatio - c.orbRatio || o.deviation - c.deviation), v = (D = (U = n.options) == null ? void 0 : U.maxAspects) != null ? D : 40, A = w.slice(0, v), C = ((_ = n.options) == null ? void 0 : _.includeHouseOverlays) === !1 ? [] : [...se(u, "person1", P), ...se(b, "person2", d)], x = d.filter((o) => ee.has(o.id)), m = P.filter((o) => ee.has(o.id)), t = /* @__PURE__ */ new Set(), r = [];
  for (const o of x) for (const c of m)
    o.id !== c.id && L[o.signIndex] === c.id && L[c.signIndex] === o.id && (t.add(`${o.id}:${c.id}`), r.push({ type: "mutual", person1Point: o.id, person2Point: c.id, person1Name: o.name, person2Name: c.name, sign1: o.sign, sign2: c.sign }));
  for (const o of w) {
    const c = x.find((y) => y.id === o.person1Point), h = m.find((y) => y.id === o.person2Point);
    if (!c || !h || t.has(`${c.id}:${h.id}`)) continue;
    const j = [L[h.signIndex] === c.id ? "入庙" : "", Z[h.signIndex] === c.id ? "曜升" : ""].filter(Boolean), Y = [L[c.signIndex] === h.id ? "入庙" : "", Z[c.signIndex] === h.id ? "曜升" : ""].filter(Boolean), I = { type: "reception", person1Point: c.id, person2Point: h.id, person1Name: c.name, person2Name: h.name, sign1: c.sign, sign2: h.sign, aspect: o.label };
    Y.length && r.push({ ...I, receiver: "person2", dignity: Y }), j.length && r.push({ ...I, receiver: "person1", dignity: j });
  }
  const $ = Object.fromEntries(J.map((o) => {
    var c, h, j;
    return [o.id, (j = (h = (c = n.options) == null ? void 0 : c.aspectOrbs) == null ? void 0 : h[o.id]) != null ? j : o.orb];
  })), g = ((H = n.options) == null ? void 0 : H.includeComposite) !== !1, M = g ? ge(u, b, d, P, $, v) : null, N = n.referenceTime ? await (async () => {
    const o = new Date(Date.parse(n.referenceTime));
    if (o.getUTCFullYear() < 1900 || o.getUTCFullYear() > 2100) throw new Error("推运参考时刻年份须在 1900 至 2100 年之间。");
    const h = (await z({
      birth: {
        year: o.getUTCFullYear(),
        month: o.getUTCMonth() + 1,
        day: o.getUTCDate(),
        hour: o.getUTCHours(),
        minute: o.getUTCMinutes(),
        second: o.getUTCSeconds(),
        latitude: n.person1.latitude,
        longitude: n.person1.longitude,
        timezone: 0
      },
      options: { includeAsteroids: !1 }
    }, a)).points.filter((y) => de.has(y.id)), j = 3, Y = q(h, d, j), I = q(h, P, j);
    return {
      referenceTime: n.referenceTime,
      transitOrb: j,
      skyPoints: h.map((y) => ({ id: y.id, name: y.name, longitude: y.longitude, sign: y.sign, degreeInSign: y.degreeInSign, retrograde: y.retrograde })),
      toPerson1: Y.slice(0, 20),
      toPerson2: I.slice(0, 20)
    };
  })() : void 0, S = n.syncYears ? await (async () => {
    const c = await Promise.all(
      Array.from({ length: n.syncYears.endYear - n.syncYears.startYear + 1 }, async (h, j) => {
        const Y = n.syncYears.startYear + j, y = (await z({
          birth: {
            year: Y,
            month: 6,
            day: 15,
            hour: 4,
            minute: 0,
            second: 0,
            latitude: n.person1.latitude,
            longitude: n.person1.longitude,
            timezone: 0
          },
          options: { includeAsteroids: !1 }
        }, a)).points.filter((E) => $e.has(E.id)), O = q(y, d, 3).slice(0, 8), F = q(y, P, 3).slice(0, 8), k = [...new Set(O.map((E) => E.transitName).filter((E) => F.some((re) => re.transitName === E)))];
        return { year: Y, sharedBodies: k, toPerson1: O, toPerson2: F };
      })
    );
    return {
      startYear: n.syncYears.startYear,
      endYear: n.syncYears.endYear,
      transitOrb: 3,
      years: c,
      limitation: "多年行运同步按每年公历6月15日外行星（木土天海冥及北交）对双方本命点的几何相位（容许度 3°）采样，不代表具体日度事件。"
    };
  })() : void 0;
  return {
    input: n,
    charts: { person1: u, person2: b },
    settings: {
      points: i,
      houseSystem: (f = (s = n.options) == null ? void 0 : s.houseSystem) != null ? f : "placidus",
      includeAsteroids: l,
      aspectOrbs: $,
      maxAspects: v,
      includeHouseOverlays: ((G = n.options) == null ? void 0 : G.includeHouseOverlays) !== !1,
      includeComposite: g
    },
    aspects: A,
    overlays: C,
    receptions: r,
    ...M ? { composite: M } : {},
    ...N ? { transits: N } : {},
    ...S ? { annualSync: S } : {},
    counts: {
      selectedPoints1: d.length,
      selectedPoints2: P.length,
      evaluatedPairs: d.length * P.length,
      matchedAspects: w.length,
      returnedAspects: A.length,
      omittedAspects: w.length - A.length,
      overlays: C.length
    },
    limitations: [
      N ? "双人行运仅比较参考时刻流年星体对双方本命点的几何相位（容许度 3°），不直接断言事件结果。" : "未提供参考时刻时仅比较静态本命与组合中点盘，不计算动态行运。",
      "跨盘相位使用黄经最小夹角；落宫使用宫主十二宫头区间；组合中点盘采用最短圆弧黄经中点与中点上升等宫制。",
      "守护互溶只判定不同古典七政交换入庙；单向接纳须伴随已命中相位，按入庙或曜升判断，基于全部命中相位而非截断列表。",
      ...w.length > v ? [`跨盘相位共 ${w.length} 条，仅返回前 ${v} 条（当前相位上限为 ${v}，最高可设 200）。`] : [],
      .../* @__PURE__ */ new Set([...u.limitations.filter((o) => o.includes("坐标") || o.includes("改用")), ...b.limitations.filter((o) => o.includes("坐标") || o.includes("改用"))])
    ]
  };
}
function he(e, a, n) {
  const i = /* @__PURE__ */ new Set(["sun", "moon", "mercury", "venus", "mars", "asc", "desc", "mc", "ic"]), l = /* @__PURE__ */ new Set(["saturn", "mars", "pluto", "uranus", "neptune"]), p = e.aspects.filter((t) => t.type === "conjunction"), u = e.aspects.filter((t) => t.type === "trine" || t.type === "sextile"), b = e.aspects.filter((t) => t.type === "square" || t.type === "opposition"), d = [];
  d.push(
    `跨盘相位总览：当前返回 ${e.aspects.length} 条相位中，合相（能量聚焦）${p.length} 条、和谐相位（拱/六合吸引力）${u.length} 条、困难相位（刑/冲磨合点）${b.length} 条。`
  );
  const P = [...p, ...u].filter((t) => i.has(t.person1Point) || i.has(t.person2Point)).sort((t, r) => {
    const $ = i.has(t.person1Point) && i.has(t.person2Point) ? 1 : 0;
    return (i.has(r.person1Point) && i.has(r.person2Point) ? 1 : 0) - $ || t.orbRatio - r.orbRatio;
  }).slice(0, 6);
  d.push(
    `和谐相位吸引力与共振轴：${P.map((t) => `${a}${t.person1Name}${t.label}${n}${t.person2Name}（偏差${t.deviation.toFixed(2)}°）`).join("；") || "所选点位中未见核心星体/四轴的和谐或合相共振"}。`
  );
  const w = /* @__PURE__ */ new Set();
  for (const t of e.receptions)
    w.add(`${t.person1Point}:${t.person2Point}`);
  const v = b.filter((t) => i.has(t.person1Point) || i.has(t.person2Point)).sort((t, r) => {
    const $ = l.has(t.person1Point) || l.has(t.person2Point) ? 1 : 0;
    return (l.has(r.person1Point) || l.has(r.person2Point) ? 1 : 0) - $ || t.orbRatio - r.orbRatio;
  }).slice(0, 6);
  if (v.length) {
    const t = v.map((r) => {
      const $ = w.has(`${r.person1Point}:${r.person2Point}`), g = u.find((S) => S.person1Point === r.person1Point && S.person2Point !== r.person2Point), M = u.find((S) => S.person2Point === r.person2Point && S.person1Point !== r.person1Point), N = [
        $ ? "有传统接纳/互溶缓和" : "",
        g ? `${a}${r.person1Name}另与${n}${g.person2Name}成${g.label}出口` : "",
        M ? `${n}${r.person2Name}另与${a}${M.person1Name}成${M.label}出口` : ""
      ].filter(Boolean);
      return `${a}${r.person1Name}${r.label}${n}${r.person2Name}（偏差${r.deviation.toFixed(2)}°${N.length ? `；缓冲：${N.join("，")}` : "；无直接跨盘和谐出口或接纳缓冲"}）`;
    });
    d.push(`困难相位磨合点与缓冲：${t.join("；")}。`);
  } else
    d.push("困难相位磨合点与缓冲：当前返回相位中未见核心星体/四轴的刑相或冲相。");
  const A = e.charts.person1.distributions.elements, C = e.charts.person2.distributions.elements, x = [], m = [];
  for (let t = 0; t < A.length; t++) {
    const r = A[t].members.length, $ = C[t].members.length, g = A[t].label;
    r >= 3 && $ >= 3 ? m.push(`${g}象同频（${a} ${r}星 / ${n} ${$}星）`) : r <= 1 && $ >= 3 ? x.push(`${a}${g}象薄弱（${r}星）由${n}${g}象（${$}星）互补`) : $ <= 1 && r >= 3 && x.push(`${n}${g}象薄弱（${$}星）由${a}${g}象（${r}星）互补`);
  }
  return d.push(
    `双方元素制衡：${[...m, ...x].join("；") || "双方四元素分布均较平缓，无极端同频或单边互补"}。`
  ), d.join(`
`);
}
function ie(e, a, n) {
  var U, D, _, H;
  const i = ((U = e.input.person1.name) == null ? void 0 : U.trim()) || "第一人", l = ((D = e.input.person2.name) == null ? void 0 : D.trim()) || "第二人", p = i === l ? `第一人${i}` : i, u = i === l ? `第二人${l}` : l, b = e.aspects.map((s) => `${p}${s.person1Name}与${u}${s.person2Name}${s.label}（偏差${s.deviation.toFixed(2)}°）`).join("；"), d = e.overlays.filter((s) => s.visitor === "person1").map((s) => `${s.pointName}落第${s.house}宫`).join("、"), P = e.overlays.filter((s) => s.visitor === "person2").map((s) => `${s.pointName}落第${s.house}宫`).join("、"), w = [
    d ? `${p}落${u}宫位：${d}` : "",
    P ? `${u}落${p}宫位：${P}` : ""
  ].filter(Boolean).join(`
`), v = e.receptions.map((s) => {
    var f;
    return s.type === "mutual" ? `${p}${s.person1Name}落${s.sign1}，${u}${s.person2Name}落${s.sign2}：守护互溶` : `${s.receiver === "person1" ? p + s.person1Name : u + s.person2Name}以${(f = s.dignity) == null ? void 0 : f.join("、")}接纳${s.receiver === "person1" ? u + s.person2Name : p + s.person1Name}，伴随${s.aspect}`;
  }).join(`
`), A = e.composite ? `【组合中点盘】
中点上升：${e.composite.ascendant.sign}${e.composite.ascendant.degreeInSign.toFixed(2)}°（${e.composite.model}）
中点星位：${e.composite.points.map((s) => `${s.name}${s.sign}${s.degreeInSign.toFixed(2)}°（第${s.house}宫）`).join("；")}
组合盘内部相位（前 ${e.composite.aspects.length}/${e.composite.totalAspects} 条）：
${e.composite.aspects.map((s) => `${s.point1Name}与${s.point2Name}${s.label}（偏差${s.deviation.toFixed(3)}°）`).join("；") || "无命中相位"}` : "", C = e.transits ? `【双人行运合参（Transit）】
参考时刻：${e.transits.referenceTime}（容许度 ${e.transits.transitOrb}°）
流年对${p}本命：${e.transits.toPerson1.map((s) => `流年${s.transitName}${s.label}本命${s.natalName}（偏差${s.deviation.toFixed(2)}°）`).join("；") || "无紧密相位"}
流年对${u}本命：${e.transits.toPerson2.map((s) => `流年${s.transitName}${s.label}本命${s.natalName}（偏差${s.deviation.toFixed(2)}°）`).join("；") || "无紧密相位"}` : "", x = (_ = n == null ? void 0 : n.schools) == null ? void 0 : _.map((s) => ({ modern: "现代占星：结合双方本命位置、组合中点盘和跨盘相位讨论互动。", traditional: "传统占星：核对已列守护互溶及伴随相位的接纳。", hellenistic: "希腊古典：兼顾双方昼夜盘阵营与本命定位星互溶互动。", timing: e.transits ? "时机：结合已列双人流年行运相位讨论阶段议题。" : "时机：本次未提供参考时刻计算动态运限，不推断具体应期。" })[s]).join(`
`), m = (s) => W(s, e.settings.points).map((f) => `${f.name}${f.sign}${f.degreeInSign.toFixed(2)}°，第${f.house}宫`).join("；"), t = {
    marriage: {
      label: "恋爱合婚",
      focus: "优先考察双方金星、火星、月亮、太阳与第七宫/第五宫的互溶落点与合拱刑冲，评估情感吸引力、情绪共振与长久磨合点。"
    },
    career: {
      label: "事业合伙",
      focus: "优先考察双方水星、木星、土星、中天（MC）与第十宫/第二宫/第十一宫的相位与落宫，分析沟通协作、信用稳固度与资源分工边界。"
    },
    friendship: {
      label: "友人搭档",
      focus: "优先考察水星、金星、木星与第十一宫/第三宫互动，评估三观交流频率与互相支持感。"
    },
    children: {
      label: "亲子育儿",
      focus: "优先考察月亮、太阳、水星与第五宫/第四宫互动及土星课题，理解情绪安全感表达与教养沟通节奏。"
    },
    parents: {
      label: "父母长辈",
      focus: "优先考察月亮、土星与第四宫/第十宫落点，区分代际习惯、界限尊重与照顾沟通方式。"
    },
    siblings: {
      label: "同胞手足",
      focus: "优先考察水星、月亮与第三宫/第四宫互动，评估日常沟通风格与协作默契。"
    }
  }, r = (H = le(a).synastryRelationship) != null ? H : "marriage", $ = t[r], g = e.annualSync ? [
    `【多年外行星行运同步（${e.annualSync.startYear}–${e.annualSync.endYear}）】`,
    ...e.annualSync.years.map(
      (s) => `${s.year}年（同引动：${s.sharedBodies.join("、") || "无"}）：对${p}[${s.toPerson1.slice(0, 4).map((f) => `${f.transitName}${f.label}${f.natalName}`).join("、") || "无紧密相位"}]；对${u}[${s.toPerson2.slice(0, 4).map((f) => `${f.transitName}${f.label}${f.natalName}`).join("、") || "无紧密相位"}]。`
    ),
    e.annualSync.limitation
  ].join(`
`) : "", M = pe("astrolabe-synastry", e, a), N = e.input.person1.gender === "male" ? "（男）" : e.input.person1.gender === "female" ? "（女）" : "", S = e.input.person2.gender === "male" ? "（男）" : e.input.person2.gender === "female" ? "（女）" : "", T = K(e.charts.person1.warnings), B = K(e.charts.person2.warnings);
  return { text: [
    `【西洋星盘双人合盘】
${p}${N} UTC ${e.charts.person1.basis.utcDateTime}，${X(e.charts.person1.basis.houseSystem)}宫位；${u}${S} UTC ${e.charts.person2.basis.utcDateTime}，${X(e.charts.person2.basis.houseSystem)}宫位。`,
    M.length ? `【局势要点】
${M.join(`
`)}` : "",
    `【双方本命计算点】
${p}：${m(e.charts.person1)}
${u}：${m(e.charts.person2)}`,
    `【跨盘相位】
${b || "未命中所选主要相位。"}
共命中 ${e.counts.matchedAspects} 条，返回 ${e.counts.returnedAspects} 条。`,
    `【双向落宫】
${e.settings.includeHouseOverlays ? w || "没有可用落宫。" : "未启用。"}`,
    `【传统接纳与互溶】
${v || "所选计算点未见守护互溶或伴随相位的入庙、曜升接纳。"}`,
    `【相位格局与能量制衡关系】
${he(e, p, u)}`,
    A,
    C,
    g,
    x ? `【流派】
${x}` : "",
    ce(n == null ? void 0 : n.includeClassics),
    `【${$.label}任务】
${$.focus} 结合双方位置、跨盘相位和落宫回答问题；区分几何事实与占星解释，不按数量打匹配分，也不推断对方意图。`,
    `【限制】
${e.limitations.join(`
`)}${T.length || B.length ? `
${p}星历提醒：${T.length ? T.join("；") : "无"}；${u}星历提醒：${B.length ? B.join("；") : "无"}` : ""}`,
    `【问题】
${a}`
  ].filter(Boolean).join(`

`) };
}
async function ve(e, a) {
  const n = await oe(e, a);
  return { data: n, summary: { title: "西洋星盘双人合盘", lines: [`跨盘相位 ${n.counts.returnedAspects}/${n.counts.matchedAspects}`, `双向落宫 ${n.counts.overlays} 条`, `传统接纳与互溶 ${n.receptions.length} 条`] }, prompt: ie(n, e.question, e.prompt) };
}
async function Ne(e, a, n, i, l) {
  const p = await oe(a, l);
  if (!ae(e, p, 1e-9)) throw new Error("西洋双盘与保存的出生资料不一致。");
  return ie(p, n, i != null ? i : a.prompt);
}
export {
  ve as astrolabeSynastryIndependent,
  Ne as promptForSavedAstrolabeSynastryIndependent
};
