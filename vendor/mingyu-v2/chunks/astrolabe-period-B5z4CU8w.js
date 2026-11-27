import { l as mt, h as dt, e as pt } from "./astrolabe-CzHhfy9_.js";
import { c as ft, f as gt, g as ht } from "./civil-time-2-bieQ7Z.js";
import { j as ct, m as Y, A as Mt, E as vt } from "./chart-BMdd0bCA.js";
const Z = 1495978707e-1, B = 6378.14, tt = 696e3, F = 1737.4, st = 8.794 * Mt, _t = (1 + 1 / 85) * 0.99834;
function V(e, l) {
  const u = ct(l), [g, m, s] = e.ecliptic("sun", u), [N, w, d] = e.ecliptic("moon", u), h = Y(g + Math.PI, 2 * Math.PI), M = -m, _ = Math.sin(M) * Math.sin(w) + Math.cos(M) * Math.cos(w) * Math.cos(h - N), S = Math.acos(Math.max(-1, Math.min(1, _))), a = d * Z, b = _t * Math.asin(B / a), D = Math.asin(F / a), T = Math.asin(tt / (s * Z));
  return [S, b - T + st, b + T + st, D];
}
function W(e, l) {
  const u = ct(l), [g, m, s] = e.ecliptic("sun", u), [N, w, d] = e.ecliptic("moon", u), h = (P, O, A) => [
    A * Math.cos(O) * Math.cos(P),
    A * Math.cos(O) * Math.sin(P),
    A * Math.sin(O)
  ], M = h(g, m, s * Z), _ = h(N, w, d * Z), S = [_[0] - M[0], _[1] - M[1], _[2] - M[2]], a = Math.sqrt(S[0] ** 2 + S[1] ** 2 + S[2] ** 2), b = S.map((P) => P / a), D = -(_[0] * b[0] + _[1] * b[1] + _[2] * b[2]), T = [_[0] + D * b[0], _[1] + D * b[1], _[2] + D * b[2]], U = Math.sqrt(T[0] ** 2 + T[1] ** 2 + T[2] ** 2), R = Math.asin((tt + F) / a), x = Math.asin((tt - F) / a), I = (F / Math.tan(R) + D) * Math.tan(R), E = (F / Math.tan(x) - D) * Math.tan(x);
  return [U, I, E, D, x];
}
function rt(e, l, u) {
  for (let g = 0; g < 60; g++) {
    const m = l + (u - l) / 3, s = u - (u - l) / 3;
    e(m) < e(s) ? u = s : l = m;
  }
  return (l + u) / 2;
}
function G(e, l, u) {
  let g = e(l);
  for (let m = 0; m < 50; m++) {
    const s = (l + u) / 2;
    g * e(s) <= 0 ? u = s : (l = s, g = e(l));
  }
  return (l + u) / 2;
}
function ut(e, l, u, g) {
  const m = (d) => {
    const h = Y(e.longitude("moon", d) - e.longitude("sun", d), 360);
    return Y(h - g + 180, 360) - 180;
  }, s = [];
  let w = m(l);
  for (let d = l + 5; d <= u + 5; d += 5) {
    const h = m(d);
    w * h < 0 && Math.abs(h - w) < 180 && s.push(G(m, d - 5, d)), w = h;
  }
  return s;
}
function bt(e, l, u) {
  const g = [];
  for (const m of ut(e, l - 1, u + 1, 180)) {
    const s = rt((I) => V(e, I)[0], m - 0.3, m + 0.3), [N, w, d, h] = V(e, s), M = (w + h - N) / (2 * h), _ = (d + h - N) / (2 * h);
    if (_ <= 0 || s < l || s > u)
      continue;
    const S = M >= 1 ? "total" : M > 0 ? "partial" : "penumbral", a = (I, E) => {
      const P = (O) => {
        const A = V(e, O);
        return A[0] - (A[I] + E * A[3]);
      };
      return [G(P, s - 0.35, s), G(P, s, s + 0.35)];
    }, [b, D] = a(2, 1), [T, U] = M > 0 ? a(1, 1) : [null, null], [R, x] = M >= 1 ? a(1, -1) : [null, null];
    g.push({
      tMax: s,
      type: S,
      magUmbral: Math.max(M, 0),
      magPenumbral: _,
      penumbralBegin: b,
      penumbralEnd: D,
      partialBegin: T,
      partialEnd: U,
      totalBegin: R,
      totalEnd: x
    });
  }
  return g;
}
function kt(e, l, u) {
  const g = [];
  for (const m of ut(e, l - 1, u + 1, 0)) {
    const s = rt((a) => W(e, a)[0], m - 0.4, m + 0.4), [N, w, d, , h] = W(e, s);
    if (N > B + w || s < l || s > u)
      continue;
    const M = N / B;
    let _;
    if (N < B) {
      const a = Math.sqrt(Math.max(B ** 2 - N ** 2, 0)), b = d + a * Math.tan(h);
      _ = d > 0 ? "total" : b > 0 ? "hybrid" : "annular";
    } else
      _ = "partial";
    const S = (a) => {
      const b = W(e, a);
      return b[0] - (B + b[1]);
    };
    g.push({
      tMax: s,
      type: _,
      gamma: M,
      begin: G(S, s - 0.35, s),
      end: G(S, s, s + 0.35)
    });
  }
  return g;
}
const L = 864e5, lt = 24405875e-1, z = new vt(pt), ot = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "true_node"], q = { sun: "太阳", moon: "月亮", mercury: "水星", venus: "金星", mars: "火星", jupiter: "木星", saturn: "土星", uranus: "天王星", neptune: "海王星", pluto: "冥王星", true_node: "北交点" }, Nt = ["白羊", "金牛", "双子", "巨蟹", "狮子", "处女", "天秤", "天蝎", "射手", "摩羯", "水瓶", "双鱼"], wt = ["transit_aspect", "sky_aspect", "station", "sign_ingress", "house_ingress", "moon_phase", "eclipse"], at = [{ id: "conjunction", name: "合相", angle: 0 }, { id: "sextile", name: "六合", angle: 60 }, { id: "square", name: "刑相", angle: 90 }, { id: "trine", name: "拱相", angle: 120 }, { id: "opposition", name: "冲相", angle: 180 }], K = (e) => (e % 360 + 360) % 360, J = (e) => K(e + 180) - 180, it = (e) => e === 0 || e === 180 ? [e] : [e, -e], $ = (e) => e / L + lt, X = (e) => (e - lt) * L;
function xt(e, l, u) {
  var O, A, et, nt;
  const g = Date.parse(e.start), m = Date.parse(e.end), s = e.cursor ? Date.parse(e.cursor) : g, N = (O = e.pageDays) != null ? O : 7, w = N * L;
  if (m <= g || m - g > 370 * L) throw new Error("周期终点须晚于起点，且整个周期不得超过 370 日。");
  if (g < Date.UTC(1900, 0, 1) || m > Date.UTC(2101, 0, 1)) throw new Error("周期窗口须位于 UTC 1900-01-01 至 2101-01-01 之间。");
  if (s < g || s >= m || (s - g) % w !== 0) throw new Error("周期游标须在范围内且按当前 pageDays 对齐；建议使用返回的 nextCursor。");
  const d = Math.min(m, s + w), h = (A = e.bodies) != null ? A : ot, M = (et = e.kinds) != null ? et : wt, _ = [...u.points.filter((t) => [...ot].includes(t.id)), ...u.derived.filter((t) => t.id === "south_node"), ...u.angles.filter((t) => t.id === "asc" || t.id === "mc")], S = /* @__PURE__ */ new Map(), a = (t, o) => {
    const n = `${t}:${o}`;
    let c = S.get(n);
    if (!c) {
      const p = z.position(t, $(o));
      c = { longitude: p.lon, speed: p.speed }, S.set(n, c);
    }
    return c;
  }, b = (t, o, n) => {
    let c = t, p = o, k = n(c), f = n(p);
    if (Math.abs(k) < 1e-10) return c;
    if (Math.abs(f) < 1e-10) return p;
    for (let v = 0; v < 45 && p - c > 10; v++) {
      const i = (c + p) / 2, r = n(i);
      Math.sign(k) === Math.sign(r) ? (c = i, k = r) : (p = i, f = r);
    }
    return (c + p) / 2;
  }, D = (t, o) => (Math.abs(t) < 1e-10 || Math.abs(o) < 1e-10 || Math.sign(t) !== Math.sign(o)) && Math.abs(t - o) < 180 && !(Math.abs(t) < 1e-10 && Math.abs(o) < 1e-10), T = l.timeZoneId ? ft(l.timeZoneId) : () => l.timezone, U = [], R = /* @__PURE__ */ new Set(), x = (t, o) => {
    const n = Math.round(t / 1e3) * 1e3;
    if (n < s || n >= d) return;
    const c = T(n), p = [o.kind, o.moving, o.target, o.aspect, o.direction, o.sign, o.house, o.phase, o.eclipse, n].join(":");
    R.has(p) || (R.add(p), U.push({ ...o, utcTimestamp: n, utcDateTime: new Date(n).toISOString(), localDateTime: gt(ht(new Date(n), c)), timezone: c }));
  }, I = 6 * 36e5, E = [s - 6e4, s];
  for (let t = s + I; t < d; t += I) E.push(t);
  E.push(d, d + 6e4);
  const P = /* @__PURE__ */ new Map();
  if (M.some((t) => ["transit_aspect", "sky_aspect", "station", "sign_ingress", "house_ingress"].includes(t)))
    for (const t of h) {
      const o = [];
      for (let n = 1; n < E.length; n++) {
        const c = E[n - 1], p = E[n], k = a(t, c).speed, f = a(t, p).speed;
        if (!D(k, f)) continue;
        const v = b(c, p, (i) => a(t, i).speed);
        if (o.some((i) => Math.abs(i - v) < 1e3) || o.push(v), M.includes("station") && !["sun", "moon", "true_node"].includes(t)) {
          const i = a(t, v - 6e4).speed, r = a(t, v + 6e4).speed;
          i * r < 0 && x(v, { kind: "station", moving: t, movingName: q[t], direction: r < 0 ? "retrograde" : "direct" });
        }
      }
      P.set(t, o);
    }
  for (const t of h) {
    if (!M.some((n) => ["transit_aspect", "sign_ingress", "house_ingress"].includes(n))) break;
    const o = [.../* @__PURE__ */ new Set([...E, ...(nt = P.get(t)) != null ? nt : []])].sort((n, c) => n - c);
    for (let n = 1; n < o.length; n++) {
      const c = o[n - 1], p = o[n], k = a(t, c).longitude, f = a(t, p).longitude, v = (i) => {
        const r = J(k - i), y = J(f - i);
        return D(r, y) ? b(c, p, (C) => J(a(t, C).longitude - i)) : null;
      };
      if (M.includes("transit_aspect")) for (const i of _) for (const r of at) for (const y of it(r.angle)) {
        const C = v(K(i.longitude + y));
        C !== null && x(C, { kind: "transit_aspect", moving: t, movingName: q[t], target: i.id, targetName: i.name, aspect: r.id, aspectName: r.name, direction: y < 0 ? "negative" : "positive" });
      }
      if (M.includes("sign_ingress")) for (let i = 0; i < 12; i++) {
        const r = v(i * 30);
        if (r === null) continue;
        const y = Math.floor(K(a(t, r - 6e4).longitude) / 30), C = Math.floor(K(a(t, r + 6e4).longitude) / 30);
        y !== C && x(r, { kind: "sign_ingress", moving: t, movingName: q[t], sign: Nt[C], direction: a(t, r).speed < 0 ? "retrograde" : "direct" });
      }
      if (M.includes("house_ingress")) for (let i = 0; i < 12; i++) {
        const r = v(u.houses[i].longitude);
        if (r === null) continue;
        const y = (Q) => dt(Q, u.houses.map((H) => H.longitude)), C = y(a(t, r - 6e4).longitude), j = y(a(t, r + 6e4).longitude);
        C && j && C !== j && x(r, { kind: "house_ingress", moving: t, movingName: q[t], house: j, direction: a(t, r).speed < 0 ? "retrograde" : "direct" });
      }
    }
  }
  if (M.includes("sky_aspect")) for (let t = 0; t < h.length; t++) for (let o = t + 1; o < h.length; o++) {
    const n = h[t], c = h[o];
    if (n === "sun" && c === "moon" || n === "moon" && c === "sun") continue;
    const p = [];
    for (let f = 1; f < E.length; f++) {
      const v = E[f - 1], i = E[f], r = (y) => a(n, y).speed - a(c, y).speed;
      D(r(v), r(i)) && p.push(b(v, i, r));
    }
    const k = [.../* @__PURE__ */ new Set([...E, ...p])].sort((f, v) => f - v);
    for (let f = 1; f < k.length; f++) {
      const v = k[f - 1], i = k[f];
      for (const r of at) for (const y of it(r.angle)) {
        const C = (H) => J(a(n, H).longitude - a(c, H).longitude - y), j = C(v), Q = C(i);
        D(j, Q) && x(b(v, i, C), { kind: "sky_aspect", moving: n, movingName: q[n], target: c, targetName: q[c], aspect: r.id, aspectName: r.name, direction: y < 0 ? "negative" : "positive" });
      }
    }
  }
  if (M.includes("moon_phase")) {
    const t = { new: "朔", first_quarter: "上弦", full: "望", last_quarter: "下弦" };
    for (const [o, n] of mt(z, $(s) - 0.5, $(d) + 0.5)) {
      const c = X(o), p = z.position("moon", o).lon, k = _.filter((f) => ["sun", "moon", "asc", "mc", "true_node", "south_node"].includes(f.id)).flatMap((f) => {
        const v = Math.abs(J(p - f.longitude));
        return [{ name: "合相", angle: 0 }, { name: "刑相", angle: 90 }, { name: "冲相", angle: 180 }].flatMap((i) => Math.abs(v - i.angle) <= 3 ? [{ point: f.id, pointName: f.name, aspect: i.name, deviation: Math.abs(v - i.angle) }] : []);
      }).sort((f, v) => f.deviation - v.deviation);
      x(c, { kind: "moon_phase", moving: "moon", movingName: "月亮", target: "sun", targetName: "太阳", phase: t[n], touches: k });
    }
  }
  if (M.includes("eclipse")) {
    const t = $(s) - 0.75, o = $(d) + 0.75;
    for (const n of kt(z, t, o)) x(X(n.tMax), { kind: "eclipse", moving: "sun", movingName: "太阳", target: "moon", targetName: "月亮", eclipse: `solar_${n.type}` });
    for (const n of bt(z, t, o)) x(X(n.tMax), { kind: "eclipse", moving: "moon", movingName: "月亮", target: "sun", targetName: "太阳", eclipse: `lunar_${n.type}` });
  }
  return U.sort((t, o) => {
    var n, c, p, k;
    return t.utcTimestamp - o.utcTimestamp || t.kind.localeCompare(o.kind) || ((n = t.moving) != null ? n : "").localeCompare((c = o.moving) != null ? c : "") || ((p = t.target) != null ? p : "").localeCompare((k = o.target) != null ? k : "");
  }), {
    scope: { start: new Date(g).toISOString(), end: new Date(m).toISOString(), endExclusive: !0 },
    page: { start: new Date(s).toISOString(), end: new Date(d).toISOString(), endExclusive: !0, pageDays: N, nextCursor: d < m ? new Date(d).toISOString() : null },
    bodies: [...h],
    kinds: [...M],
    sampleHours: 6,
    events: U,
    limitations: ["逐 6 小时取样并在速度转向处补点与求根；结果按秒归属半开窗口，接近停滞的极端情况仍需独立核验。", "朔望和交食分别列出；交食为全球事件，不代表出生地可见。", "事件列表不等于现实事件或固定应期；须按 nextCursor 读取全部页面。"]
  };
}
export {
  xt as scanAstrolabePeriod
};
