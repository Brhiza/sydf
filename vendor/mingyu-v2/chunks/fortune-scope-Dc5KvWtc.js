import { m as An } from "./method-meta-DJmry0jd.js";
const jn = {
  placidus: "普拉西德",
  whole_sign: "整宫",
  equal: "等宫",
  koch: "科赫",
  porphyry: "波菲利",
  regiomontanus: "雷吉奥蒙塔努斯",
  campanus: "坎帕努斯",
  alcabitius: "阿尔卡比特",
  morinus: "莫里努斯",
  meridian: "子午圈",
  polich_page: "波利希-佩奇",
  vehlow: "维洛等宫"
}, Pn = {
  sun: "太阳",
  moon: "月亮",
  mercury: "水星",
  venus: "金星",
  mars: "火星",
  jupiter: "木星",
  saturn: "土星",
  uranus: "天王星",
  neptune: "海王星",
  pluto: "冥王星",
  chiron: "凯龙星",
  true_node: "真北交点",
  mean_node: "平均北交点",
  south_node: "南交点",
  fortune: "福点",
  ceres: "谷神星",
  pallas: "智神星",
  juno: "婚神星",
  vesta: "灶神星",
  asc: "上升点",
  desc: "下降点",
  mc: "天顶",
  ic: "天底"
};
function Dc(e) {
  var t;
  return (t = jn[e.toLowerCase()]) != null ? t : e;
}
function Rc(e) {
  var n;
  if (!Array.isArray(e) || e.length === 0) return [];
  const t = [];
  for (const o of e) {
    if (typeof o == "string") {
      const i = o.trim();
      i && t.push(i);
      continue;
    }
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const i = o;
      if (i.kind === "outside_validated_range") {
        const r = typeof i.body == "string" ? i.body : "", s = (n = Pn[r]) != null ? n : r || "部分星体", a = i.validated && typeof i.validated == "object" ? i.validated : void 0, c = a == null ? void 0 : a.from, u = a == null ? void 0 : a.to;
        typeof c == "number" && typeof u == "number" ? t.push(`「${s}」超出星历校验年代范围（${c}–${u}年），位置仅供参考`) : t.push(`「${s}」超出星历校验年代范围，位置仅供参考`);
        continue;
      }
      if (i.kind === "delta_t_uncertain") {
        const r = typeof i.sigmaSeconds == "number" ? i.sigmaSeconds : "若干", s = typeof i.angleSmearDeg == "number" ? i.angleSmearDeg : "略有", a = typeof i.moonSmearArcmin == "number" ? i.moonSmearArcmin : "略有";
        t.push(
          `该年代地球自转时差（ΔT）存在约 ${r} 秒不确定度，四轴约偏移 ${s}°、月亮约偏移 ${a} 角分`
        );
        continue;
      }
      if (typeof i.text == "string" && i.text.trim()) {
        t.push(i.text.trim());
        continue;
      }
      t.push("星历计算存在精度边界提示");
    }
  }
  return t;
}
const Dn = {
  instant: "指定时刻",
  year: "按年推运",
  month: "按月推运",
  day: "按日推运"
};
function Mc(e) {
  var t;
  return (t = Dn[e]) != null ? t : e;
}
const Rn = {
  "sound-rhythm": "声音律吕图",
  "animal-plant": "动植物数",
  "historical-era": "经辰历史纪年原表"
};
function Cc(e) {
  var t;
  return (t = Rn[e]) != null ? t : e;
}
const Mn = {
  reference: "参考",
  conditional: "条件适用",
  "within-balance": "扶抑兼顾"
};
function Uc(e) {
  var t;
  return (t = Mn[e]) != null ? t : e;
}
var nt;
function h(e, t, n) {
  var a;
  function o(c, u) {
    if (c._zod || Object.defineProperty(c, "_zod", {
      value: {
        def: u,
        constr: s,
        traits: /* @__PURE__ */ new Set()
      },
      enumerable: !1
    }), c._zod.traits.has(e))
      return;
    c._zod.traits.add(e), t(c, u);
    const m = s.prototype, g = Object.keys(m);
    for (let f = 0; f < g.length; f++) {
      const b = g[f];
      b in c || (c[b] = m[b].bind(c));
    }
  }
  const i = (a = n == null ? void 0 : n.Parent) != null ? a : Object;
  class r extends i {
  }
  Object.defineProperty(r, "name", { value: e });
  function s(c) {
    var g;
    var u;
    const m = n != null && n.Parent ? new r() : this;
    o(m, c), (g = (u = m._zod).deferred) != null || (u.deferred = []);
    for (const f of m._zod.deferred)
      f();
    return m;
  }
  return Object.defineProperty(s, "init", { value: o }), Object.defineProperty(s, Symbol.hasInstance, {
    value: (c) => {
      var u, m;
      return n != null && n.Parent && c instanceof n.Parent ? !0 : (m = (u = c == null ? void 0 : c._zod) == null ? void 0 : u.traits) == null ? void 0 : m.has(e);
    }
  }), Object.defineProperty(s, "name", { value: e }), s;
}
class ue extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class Rt extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
}
var Pt;
(Pt = (nt = globalThis).__zod_globalConfig) != null || (nt.__zod_globalConfig = {});
const We = globalThis.__zod_globalConfig;
function Q(e) {
  return We;
}
function Mt(e) {
  const t = Object.values(e).filter((o) => typeof o == "number");
  return Object.entries(e).filter(([o, i]) => t.indexOf(+o) === -1).map(([o, i]) => i);
}
function Fe(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function Pe(e) {
  return {
    get value() {
      {
        const t = e();
        return Object.defineProperty(this, "value", { value: t }), t;
      }
    }
  };
}
function Ge(e) {
  return e == null;
}
function Ke(e) {
  const t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function Cn(e, t) {
  const n = e / t, o = Math.round(n), i = Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - o) < i ? 0 : n - o;
}
const ot = /* @__PURE__ */ Symbol("evaluating");
function O(e, t, n) {
  let o;
  Object.defineProperty(e, t, {
    get() {
      if (o !== ot)
        return o === void 0 && (o = ot, o = n()), o;
    },
    set(i) {
      Object.defineProperty(e, t, {
        value: i
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function ae(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function ne(...e) {
  const t = {};
  for (const n of e) {
    const o = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, o);
  }
  return Object.defineProperties({}, t);
}
function it(e) {
  return JSON.stringify(e);
}
function Un(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const Ct = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function we(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const Yn = /* @__PURE__ */ Pe(() => {
  var e;
  if (We.jitless || typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) != null && e.includes("Cloudflare")))
    return !1;
  try {
    const t = Function;
    return new t(""), !0;
  } catch {
    return !1;
  }
});
function pe(e) {
  if (we(e) === !1)
    return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  const n = t.prototype;
  return !(we(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function Ut(e) {
  return pe(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
const qn = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function me(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function oe(e, t, n) {
  const o = new e._zod.constr(t != null ? t : e._zod.def);
  return (!t || n != null && n.parent) && (o._zod.parent = e), o;
}
function z(e) {
  const t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if ((t == null ? void 0 : t.message) !== void 0) {
    if ((t == null ? void 0 : t.error) !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function Ln(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
const Fn = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function Jn(e, t) {
  const n = e._zod.def, o = n.checks;
  if (o && o.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const r = ne(e._zod.def, {
    get shape() {
      const s = {};
      for (const a in t) {
        if (!(a in n.shape))
          throw new Error(`Unrecognized key: "${a}"`);
        t[a] && (s[a] = n.shape[a]);
      }
      return ae(this, "shape", s), s;
    },
    checks: []
  });
  return oe(e, r);
}
function Bn(e, t) {
  const n = e._zod.def, o = n.checks;
  if (o && o.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const r = ne(e._zod.def, {
    get shape() {
      const s = { ...e._zod.def.shape };
      for (const a in t) {
        if (!(a in n.shape))
          throw new Error(`Unrecognized key: "${a}"`);
        t[a] && delete s[a];
      }
      return ae(this, "shape", s), s;
    },
    checks: []
  });
  return oe(e, r);
}
function Vn(e, t) {
  if (!pe(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const r = e._zod.def.shape;
    for (const s in t)
      if (Object.getOwnPropertyDescriptor(r, s) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const i = ne(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t };
      return ae(this, "shape", r), r;
    }
  });
  return oe(e, i);
}
function Wn(e, t) {
  if (!pe(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = ne(e._zod.def, {
    get shape() {
      const o = { ...e._zod.def.shape, ...t };
      return ae(this, "shape", o), o;
    }
  });
  return oe(e, n);
}
function Gn(e, t) {
  var o, i;
  if ((o = e._zod.def.checks) != null && o.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const n = ne(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t._zod.def.shape };
      return ae(this, "shape", r), r;
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: (i = t._zod.def.checks) != null ? i : []
  });
  return oe(e, n);
}
function Kn(e, t, n) {
  const i = t._zod.def.checks;
  if (i && i.length > 0)
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  const s = ne(t._zod.def, {
    get shape() {
      const a = t._zod.def.shape, c = { ...a };
      if (n)
        for (const u in n) {
          if (!(u in a))
            throw new Error(`Unrecognized key: "${u}"`);
          n[u] && (c[u] = e ? new e({
            type: "optional",
            innerType: a[u]
          }) : a[u]);
        }
      else
        for (const u in a)
          c[u] = e ? new e({
            type: "optional",
            innerType: a[u]
          }) : a[u];
      return ae(this, "shape", c), c;
    },
    checks: []
  });
  return oe(t, s);
}
function Hn(e, t, n) {
  const o = ne(t._zod.def, {
    get shape() {
      const i = t._zod.def.shape, r = { ...i };
      if (n)
        for (const s in n) {
          if (!(s in r))
            throw new Error(`Unrecognized key: "${s}"`);
          n[s] && (r[s] = new e({
            type: "nonoptional",
            innerType: i[s]
          }));
        }
      else
        for (const s in i)
          r[s] = new e({
            type: "nonoptional",
            innerType: i[s]
          });
      return ae(this, "shape", r), r;
    }
  });
  return oe(t, o);
}
function ce(e, t = 0) {
  var n;
  if (e.aborted === !0)
    return !0;
  for (let o = t; o < e.issues.length; o++)
    if (((n = e.issues[o]) == null ? void 0 : n.continue) !== !0)
      return !0;
  return !1;
}
function Xn(e, t = 0) {
  var n;
  if (e.aborted === !0)
    return !0;
  for (let o = t; o < e.issues.length; o++)
    if (((n = e.issues[o]) == null ? void 0 : n.continue) === !1)
      return !0;
  return !1;
}
function te(e, t) {
  return t.map((n) => {
    var i;
    var o;
    return (i = (o = n).path) != null || (o.path = []), n.path.unshift(e), n;
  });
}
function $e(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.message;
}
function ee(e, t, n) {
  var c, u, m, g, f, b, k, y, w, T, N;
  const o = e.message ? e.message : (T = (w = (k = (f = $e((m = (u = (c = e.inst) == null ? void 0 : c._zod.def) == null ? void 0 : u.error) == null ? void 0 : m.call(u, e))) != null ? f : $e((g = t == null ? void 0 : t.error) == null ? void 0 : g.call(t, e))) != null ? k : $e((b = n.customError) == null ? void 0 : b.call(n, e))) != null ? w : $e((y = n.localeError) == null ? void 0 : y.call(n, e))) != null ? T : "Invalid input", { inst: i, continue: r, input: s, ...a } = e;
  return (N = a.path) != null || (a.path = []), a.message = o, t != null && t.reportInput && (a.input = s), a;
}
function He(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function ke(...e) {
  const [t, n, o] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: o
  } : { ...t };
}
const Yt = (e, t) => {
  e.name = "$ZodError", Object.defineProperty(e, "_zod", {
    value: e._zod,
    enumerable: !1
  }), Object.defineProperty(e, "issues", {
    value: t,
    enumerable: !1
  }), e.message = JSON.stringify(t, Fe, 2), Object.defineProperty(e, "toString", {
    value: () => e.message,
    enumerable: !1
  });
}, qt = h("$ZodError", Yt), Lt = h("$ZodError", Yt, { Parent: Error });
function Qn(e, t = (n) => n.message) {
  const n = {}, o = [];
  for (const i of e.issues)
    i.path.length > 0 ? (n[i.path[0]] = n[i.path[0]] || [], n[i.path[0]].push(t(i))) : o.push(t(i));
  return { formErrors: o, fieldErrors: n };
}
function eo(e, t = (n) => n.message) {
  const n = { _errors: [] }, o = (i, r = []) => {
    for (const s of i.issues)
      if (s.code === "invalid_union" && s.errors.length)
        s.errors.map((a) => o({ issues: a }, [...r, ...s.path]));
      else if (s.code === "invalid_key")
        o({ issues: s.issues }, [...r, ...s.path]);
      else if (s.code === "invalid_element")
        o({ issues: s.issues }, [...r, ...s.path]);
      else {
        const a = [...r, ...s.path];
        if (a.length === 0)
          n._errors.push(t(s));
        else {
          let c = n, u = 0;
          for (; u < a.length; ) {
            const m = a[u];
            u === a.length - 1 ? (c[m] = c[m] || { _errors: [] }, c[m]._errors.push(t(s))) : c[m] = c[m] || { _errors: [] }, c = c[m], u++;
          }
        }
      }
  };
  return o(e), n;
}
const Xe = (e) => (t, n, o, i) => {
  var a;
  const r = o ? { ...o, async: !1 } : { async: !1 }, s = t._zod.run({ value: n, issues: [] }, r);
  if (s instanceof Promise)
    throw new ue();
  if (s.issues.length) {
    const c = new ((a = i == null ? void 0 : i.Err) != null ? a : e)(s.issues.map((u) => ee(u, r, Q())));
    throw Ct(c, i == null ? void 0 : i.callee), c;
  }
  return s.value;
}, Qe = (e) => async (t, n, o, i) => {
  var a;
  const r = o ? { ...o, async: !0 } : { async: !0 };
  let s = t._zod.run({ value: n, issues: [] }, r);
  if (s instanceof Promise && (s = await s), s.issues.length) {
    const c = new ((a = i == null ? void 0 : i.Err) != null ? a : e)(s.issues.map((u) => ee(u, r, Q())));
    throw Ct(c, i == null ? void 0 : i.callee), c;
  }
  return s.value;
}, De = (e) => (t, n, o) => {
  const i = o ? { ...o, async: !1 } : { async: !1 }, r = t._zod.run({ value: n, issues: [] }, i);
  if (r instanceof Promise)
    throw new ue();
  return r.issues.length ? {
    success: !1,
    error: new (e != null ? e : qt)(r.issues.map((s) => ee(s, i, Q())))
  } : { success: !0, data: r.value };
}, to = /* @__PURE__ */ De(Lt), Re = (e) => async (t, n, o) => {
  const i = o ? { ...o, async: !0 } : { async: !0 };
  let r = t._zod.run({ value: n, issues: [] }, i);
  return r instanceof Promise && (r = await r), r.issues.length ? {
    success: !1,
    error: new e(r.issues.map((s) => ee(s, i, Q())))
  } : { success: !0, data: r.value };
}, no = /* @__PURE__ */ Re(Lt), oo = (e) => (t, n, o) => {
  const i = o ? { ...o, direction: "backward" } : { direction: "backward" };
  return Xe(e)(t, n, i);
}, io = (e) => (t, n, o) => Xe(e)(t, n, o), ro = (e) => async (t, n, o) => {
  const i = o ? { ...o, direction: "backward" } : { direction: "backward" };
  return Qe(e)(t, n, i);
}, so = (e) => async (t, n, o) => Qe(e)(t, n, o), ao = (e) => (t, n, o) => {
  const i = o ? { ...o, direction: "backward" } : { direction: "backward" };
  return De(e)(t, n, i);
}, co = (e) => (t, n, o) => De(e)(t, n, o), uo = (e) => async (t, n, o) => {
  const i = o ? { ...o, direction: "backward" } : { direction: "backward" };
  return Re(e)(t, n, i);
}, lo = (e) => async (t, n, o) => Re(e)(t, n, o), po = /^[cC][0-9a-z]{6,}$/, mo = /^[0-9a-z]+$/, ho = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, fo = /^[0-9a-vA-V]{20}$/, go = /^[A-Za-z0-9]{27}$/, bo = /^[a-zA-Z0-9_-]{21}$/, yo = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, _o = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, rt = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, vo = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, zo = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function wo() {
  return new RegExp(zo, "u");
}
const ko = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, xo = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Io = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, $o = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, So = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, Ft = /^[A-Za-z0-9_-]*$/, Zo = /^https?$/, To = /^\+[1-9]\d{6,14}$/, Jt = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", Eo = /* @__PURE__ */ new RegExp(`^${Jt}$`);
function Bt(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Oo(e) {
  return new RegExp(`^${Bt(e)}$`);
}
function No(e) {
  const t = Bt({ precision: e.precision }), n = ["Z"];
  e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const o = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${Jt}T(?:${o})$`);
}
const Ao = (e) => {
  var n, o;
  const t = e ? `[\\s\\S]{${(n = e == null ? void 0 : e.minimum) != null ? n : 0},${(o = e == null ? void 0 : e.maximum) != null ? o : ""}}` : "[\\s\\S]*";
  return new RegExp(`^${t}$`);
}, jo = /^-?\d+$/, Vt = /^-?\d+(?:\.\d+)?$/, Po = /^(?:true|false)$/i, Do = /^[^A-Z]*$/, Ro = /^[^a-z]*$/, W = /* @__PURE__ */ h("$ZodCheck", (e, t) => {
  var o, i;
  var n;
  (o = e._zod) != null || (e._zod = {}), e._zod.def = t, (i = (n = e._zod).onattach) != null || (n.onattach = []);
}), Wt = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Gt = /* @__PURE__ */ h("$ZodCheckLessThan", (e, t) => {
  W.init(e, t);
  const n = Wt[typeof t.value];
  e._zod.onattach.push((o) => {
    var s;
    const i = o._zod.bag, r = (s = t.inclusive ? i.maximum : i.exclusiveMaximum) != null ? s : Number.POSITIVE_INFINITY;
    t.value < r && (t.inclusive ? i.maximum = t.value : i.exclusiveMaximum = t.value);
  }), e._zod.check = (o) => {
    (t.inclusive ? o.value <= t.value : o.value < t.value) || o.issues.push({
      origin: n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: o.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Kt = /* @__PURE__ */ h("$ZodCheckGreaterThan", (e, t) => {
  W.init(e, t);
  const n = Wt[typeof t.value];
  e._zod.onattach.push((o) => {
    var s;
    const i = o._zod.bag, r = (s = t.inclusive ? i.minimum : i.exclusiveMinimum) != null ? s : Number.NEGATIVE_INFINITY;
    t.value > r && (t.inclusive ? i.minimum = t.value : i.exclusiveMinimum = t.value);
  }), e._zod.check = (o) => {
    (t.inclusive ? o.value >= t.value : o.value > t.value) || o.issues.push({
      origin: n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: o.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Mo = /* @__PURE__ */ h("$ZodCheckMultipleOf", (e, t) => {
  W.init(e, t), e._zod.onattach.push((n) => {
    var i;
    var o;
    (i = (o = n._zod.bag).multipleOf) != null || (o.multipleOf = t.value);
  }), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : Cn(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Co = /* @__PURE__ */ h("$ZodCheckNumberFormat", (e, t) => {
  var s;
  W.init(e, t), t.format = t.format || "float64";
  const n = (s = t.format) == null ? void 0 : s.includes("int"), o = n ? "int" : "number", [i, r] = Fn[t.format];
  e._zod.onattach.push((a) => {
    const c = a._zod.bag;
    c.format = t.format, c.minimum = i, c.maximum = r, n && (c.pattern = jo);
  }), e._zod.check = (a) => {
    const c = a.value;
    if (n) {
      if (!Number.isInteger(c)) {
        a.issues.push({
          expected: o,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: c,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(c)) {
        c > 0 ? a.issues.push({
          input: c,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: o,
          inclusive: !0,
          continue: !t.abort
        }) : a.issues.push({
          input: c,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: o,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    c < i && a.issues.push({
      origin: "number",
      input: c,
      code: "too_small",
      minimum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), c > r && a.issues.push({
      origin: "number",
      input: c,
      code: "too_big",
      maximum: r,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
}), Uo = /* @__PURE__ */ h("$ZodCheckMaxLength", (e, t) => {
  var o;
  var n;
  W.init(e, t), (o = (n = e._zod.def).when) != null || (n.when = (i) => {
    const r = i.value;
    return !Ge(r) && r.length !== void 0;
  }), e._zod.onattach.push((i) => {
    var s;
    const r = (s = i._zod.bag.maximum) != null ? s : Number.POSITIVE_INFINITY;
    t.maximum < r && (i._zod.bag.maximum = t.maximum);
  }), e._zod.check = (i) => {
    const r = i.value;
    if (r.length <= t.maximum)
      return;
    const a = He(r);
    i.issues.push({
      origin: a,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: r,
      inst: e,
      continue: !t.abort
    });
  };
}), Yo = /* @__PURE__ */ h("$ZodCheckMinLength", (e, t) => {
  var o;
  var n;
  W.init(e, t), (o = (n = e._zod.def).when) != null || (n.when = (i) => {
    const r = i.value;
    return !Ge(r) && r.length !== void 0;
  }), e._zod.onattach.push((i) => {
    var s;
    const r = (s = i._zod.bag.minimum) != null ? s : Number.NEGATIVE_INFINITY;
    t.minimum > r && (i._zod.bag.minimum = t.minimum);
  }), e._zod.check = (i) => {
    const r = i.value;
    if (r.length >= t.minimum)
      return;
    const a = He(r);
    i.issues.push({
      origin: a,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: r,
      inst: e,
      continue: !t.abort
    });
  };
}), qo = /* @__PURE__ */ h("$ZodCheckLengthEquals", (e, t) => {
  var o;
  var n;
  W.init(e, t), (o = (n = e._zod.def).when) != null || (n.when = (i) => {
    const r = i.value;
    return !Ge(r) && r.length !== void 0;
  }), e._zod.onattach.push((i) => {
    const r = i._zod.bag;
    r.minimum = t.length, r.maximum = t.length, r.length = t.length;
  }), e._zod.check = (i) => {
    const r = i.value, s = r.length;
    if (s === t.length)
      return;
    const a = He(r), c = s > t.length;
    i.issues.push({
      origin: a,
      ...c ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: i.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Me = /* @__PURE__ */ h("$ZodCheckStringFormat", (e, t) => {
  var i, r;
  var n, o;
  W.init(e, t), e._zod.onattach.push((s) => {
    var c;
    const a = s._zod.bag;
    a.format = t.format, t.pattern && ((c = a.patterns) != null || (a.patterns = /* @__PURE__ */ new Set()), a.patterns.add(t.pattern));
  }), t.pattern ? (i = (n = e._zod).check) != null || (n.check = (s) => {
    t.pattern.lastIndex = 0, !t.pattern.test(s.value) && s.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: s.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = (o = e._zod).check) != null || (o.check = () => {
  });
}), Lo = /* @__PURE__ */ h("$ZodCheckRegex", (e, t) => {
  Me.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), Fo = /* @__PURE__ */ h("$ZodCheckLowerCase", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = Do), Me.init(e, t);
}), Jo = /* @__PURE__ */ h("$ZodCheckUpperCase", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = Ro), Me.init(e, t);
}), Bo = /* @__PURE__ */ h("$ZodCheckIncludes", (e, t) => {
  W.init(e, t);
  const n = me(t.includes), o = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
  t.pattern = o, e._zod.onattach.push((i) => {
    var s;
    const r = i._zod.bag;
    (s = r.patterns) != null || (r.patterns = /* @__PURE__ */ new Set()), r.patterns.add(o);
  }), e._zod.check = (i) => {
    i.value.includes(t.includes, t.position) || i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: i.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Vo = /* @__PURE__ */ h("$ZodCheckStartsWith", (e, t) => {
  var o;
  W.init(e, t);
  const n = new RegExp(`^${me(t.prefix)}.*`);
  (o = t.pattern) != null || (t.pattern = n), e._zod.onattach.push((i) => {
    var s;
    const r = i._zod.bag;
    (s = r.patterns) != null || (r.patterns = /* @__PURE__ */ new Set()), r.patterns.add(n);
  }), e._zod.check = (i) => {
    i.value.startsWith(t.prefix) || i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: i.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Wo = /* @__PURE__ */ h("$ZodCheckEndsWith", (e, t) => {
  var o;
  W.init(e, t);
  const n = new RegExp(`.*${me(t.suffix)}$`);
  (o = t.pattern) != null || (t.pattern = n), e._zod.onattach.push((i) => {
    var s;
    const r = i._zod.bag;
    (s = r.patterns) != null || (r.patterns = /* @__PURE__ */ new Set()), r.patterns.add(n);
  }), e._zod.check = (i) => {
    i.value.endsWith(t.suffix) || i.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: i.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Go = /* @__PURE__ */ h("$ZodCheckOverwrite", (e, t) => {
  W.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});
class Ko {
  constructor(t = []) {
    this.content = [], this.indent = 0, this && (this.args = t);
  }
  indented(t) {
    this.indent += 1, t(this), this.indent -= 1;
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    const o = t.split(`
`).filter((s) => s), i = Math.min(...o.map((s) => s.length - s.trimStart().length)), r = o.map((s) => s.slice(i)).map((s) => " ".repeat(this.indent * 2) + s);
    for (const s of r)
      this.content.push(s);
  }
  compile() {
    var r;
    const t = Function, n = this == null ? void 0 : this.args, i = [...((r = this == null ? void 0 : this.content) != null ? r : [""]).map((s) => `  ${s}`)];
    return new t(...n, i.join(`
`));
  }
}
const Ho = {
  major: 4,
  minor: 4,
  patch: 3
}, A = /* @__PURE__ */ h("$ZodType", (e, t) => {
  var i, r, s;
  var n;
  e != null || (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Ho;
  const o = [...(i = e._zod.def.checks) != null ? i : []];
  e._zod.traits.has("$ZodCheck") && o.unshift(e);
  for (const a of o)
    for (const c of a._zod.onattach)
      c(e);
  if (o.length === 0)
    (r = (n = e._zod).deferred) != null || (n.deferred = []), (s = e._zod.deferred) == null || s.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    const a = (u, m, g) => {
      let f = ce(u), b;
      for (const k of m) {
        if (k._zod.def.when) {
          if (Xn(u) || !k._zod.def.when(u))
            continue;
        } else if (f)
          continue;
        const y = u.issues.length, w = k._zod.check(u);
        if (w instanceof Promise && (g == null ? void 0 : g.async) === !1)
          throw new ue();
        if (b || w instanceof Promise)
          b = (b != null ? b : Promise.resolve()).then(async () => {
            await w, u.issues.length !== y && (f || (f = ce(u, y)));
          });
        else {
          if (u.issues.length === y)
            continue;
          f || (f = ce(u, y));
        }
      }
      return b ? b.then(() => u) : u;
    }, c = (u, m, g) => {
      if (ce(u))
        return u.aborted = !0, u;
      const f = a(m, o, g);
      if (f instanceof Promise) {
        if (g.async === !1)
          throw new ue();
        return f.then((b) => e._zod.parse(b, g));
      }
      return e._zod.parse(f, g);
    };
    e._zod.run = (u, m) => {
      if (m.skipChecks)
        return e._zod.parse(u, m);
      if (m.direction === "backward") {
        const f = e._zod.parse({ value: u.value, issues: [] }, { ...m, skipChecks: !0 });
        return f instanceof Promise ? f.then((b) => c(b, u, m)) : c(f, u, m);
      }
      const g = e._zod.parse(u, m);
      if (g instanceof Promise) {
        if (m.async === !1)
          throw new ue();
        return g.then((f) => a(f, o, m));
      }
      return a(g, o, m);
    };
  }
  O(e, "~standard", () => ({
    validate: (a) => {
      var c;
      try {
        const u = to(e, a);
        return u.success ? { value: u.data } : { issues: (c = u.error) == null ? void 0 : c.issues };
      } catch {
        return no(e, a).then((m) => {
          var g;
          return m.success ? { value: m.data } : { issues: (g = m.error) == null ? void 0 : g.issues };
        });
      }
    },
    vendor: "zod",
    version: 1
  }));
}), et = /* @__PURE__ */ h("$ZodString", (e, t) => {
  var n, o, i;
  A.init(e, t), e._zod.pattern = (i = [...(o = (n = e == null ? void 0 : e._zod.bag) == null ? void 0 : n.patterns) != null ? o : []].pop()) != null ? i : Ao(e._zod.bag), e._zod.parse = (r, s) => {
    if (t.coerce)
      try {
        r.value = String(r.value);
      } catch {
      }
    return typeof r.value == "string" || r.issues.push({
      expected: "string",
      code: "invalid_type",
      input: r.value,
      inst: e
    }), r;
  };
}), j = /* @__PURE__ */ h("$ZodStringFormat", (e, t) => {
  Me.init(e, t), et.init(e, t);
}), Xo = /* @__PURE__ */ h("$ZodGUID", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = _o), j.init(e, t);
}), Qo = /* @__PURE__ */ h("$ZodUUID", (e, t) => {
  var n, o;
  if (t.version) {
    const r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    (n = t.pattern) != null || (t.pattern = rt(r));
  } else
    (o = t.pattern) != null || (t.pattern = rt());
  j.init(e, t);
}), ei = /* @__PURE__ */ h("$ZodEmail", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = vo), j.init(e, t);
}), ti = /* @__PURE__ */ h("$ZodURL", (e, t) => {
  j.init(e, t), e._zod.check = (n) => {
    var o;
    try {
      const i = n.value.trim();
      if (!t.normalize && ((o = t.protocol) == null ? void 0 : o.source) === Zo.source && !/^https?:\/\//i.test(i)) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      const r = new URL(i);
      t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(r.hostname) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(r.protocol.endsWith(":") ? r.protocol.slice(0, -1) : r.protocol) || n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      })), t.normalize ? n.value = r.href : n.value = i;
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), ni = /* @__PURE__ */ h("$ZodEmoji", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = wo()), j.init(e, t);
}), oi = /* @__PURE__ */ h("$ZodNanoID", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = bo), j.init(e, t);
}), ii = /* @__PURE__ */ h("$ZodCUID", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = po), j.init(e, t);
}), ri = /* @__PURE__ */ h("$ZodCUID2", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = mo), j.init(e, t);
}), si = /* @__PURE__ */ h("$ZodULID", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = ho), j.init(e, t);
}), ai = /* @__PURE__ */ h("$ZodXID", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = fo), j.init(e, t);
}), ci = /* @__PURE__ */ h("$ZodKSUID", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = go), j.init(e, t);
}), ui = /* @__PURE__ */ h("$ZodISODateTime", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = No(t)), j.init(e, t);
}), li = /* @__PURE__ */ h("$ZodISODate", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = Eo), j.init(e, t);
}), di = /* @__PURE__ */ h("$ZodISOTime", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = Oo(t)), j.init(e, t);
}), pi = /* @__PURE__ */ h("$ZodISODuration", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = yo), j.init(e, t);
}), mi = /* @__PURE__ */ h("$ZodIPv4", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = ko), j.init(e, t), e._zod.bag.format = "ipv4";
}), hi = /* @__PURE__ */ h("$ZodIPv6", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = xo), j.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = (o) => {
    try {
      new URL(`http://[${o.value}]`);
    } catch {
      o.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: o.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), fi = /* @__PURE__ */ h("$ZodCIDRv4", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = Io), j.init(e, t);
}), gi = /* @__PURE__ */ h("$ZodCIDRv6", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = $o), j.init(e, t), e._zod.check = (o) => {
    const i = o.value.split("/");
    try {
      if (i.length !== 2)
        throw new Error();
      const [r, s] = i;
      if (!s)
        throw new Error();
      const a = Number(s);
      if (`${a}` !== s)
        throw new Error();
      if (a < 0 || a > 128)
        throw new Error();
      new URL(`http://[${r}]`);
    } catch {
      o.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: o.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
});
function Ht(e) {
  if (e === "")
    return !0;
  if (/\s/.test(e) || e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
const bi = /* @__PURE__ */ h("$ZodBase64", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = So), j.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = (o) => {
    Ht(o.value) || o.issues.push({
      code: "invalid_format",
      format: "base64",
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function yi(e) {
  if (!Ft.test(e))
    return !1;
  const t = e.replace(/[-_]/g, (o) => o === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Ht(n);
}
const _i = /* @__PURE__ */ h("$ZodBase64URL", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = Ft), j.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = (o) => {
    yi(o.value) || o.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), vi = /* @__PURE__ */ h("$ZodE164", (e, t) => {
  var n;
  (n = t.pattern) != null || (t.pattern = To), j.init(e, t);
});
function zi(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3)
      return !1;
    const [o] = n;
    if (!o)
      return !1;
    const i = JSON.parse(atob(o));
    return !("typ" in i && (i == null ? void 0 : i.typ) !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
  } catch {
    return !1;
  }
}
const wi = /* @__PURE__ */ h("$ZodJWT", (e, t) => {
  j.init(e, t), e._zod.check = (n) => {
    zi(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Xt = /* @__PURE__ */ h("$ZodNumber", (e, t) => {
  var n;
  A.init(e, t), e._zod.pattern = (n = e._zod.bag.pattern) != null ? n : Vt, e._zod.parse = (o, i) => {
    if (t.coerce)
      try {
        o.value = Number(o.value);
      } catch {
      }
    const r = o.value;
    if (typeof r == "number" && !Number.isNaN(r) && Number.isFinite(r))
      return o;
    const s = typeof r == "number" ? Number.isNaN(r) ? "NaN" : Number.isFinite(r) ? void 0 : "Infinity" : void 0;
    return o.issues.push({
      expected: "number",
      code: "invalid_type",
      input: r,
      inst: e,
      ...s ? { received: s } : {}
    }), o;
  };
}), ki = /* @__PURE__ */ h("$ZodNumberFormat", (e, t) => {
  Co.init(e, t), Xt.init(e, t);
}), xi = /* @__PURE__ */ h("$ZodBoolean", (e, t) => {
  A.init(e, t), e._zod.pattern = Po, e._zod.parse = (n, o) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    const i = n.value;
    return typeof i == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: i,
      inst: e
    }), n;
  };
}), Ii = /* @__PURE__ */ h("$ZodUnknown", (e, t) => {
  A.init(e, t), e._zod.parse = (n) => n;
}), $i = /* @__PURE__ */ h("$ZodNever", (e, t) => {
  A.init(e, t), e._zod.parse = (n, o) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function st(e, t, n) {
  e.issues.length && t.issues.push(...te(n, e.issues)), t.value[n] = e.value;
}
const Si = /* @__PURE__ */ h("$ZodArray", (e, t) => {
  A.init(e, t), e._zod.parse = (n, o) => {
    const i = n.value;
    if (!Array.isArray(i))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: e
      }), n;
    n.value = Array(i.length);
    const r = [];
    for (let s = 0; s < i.length; s++) {
      const a = i[s], c = t.element._zod.run({
        value: a,
        issues: []
      }, o);
      c instanceof Promise ? r.push(c.then((u) => st(u, n, s))) : st(c, n, s);
    }
    return r.length ? Promise.all(r).then(() => n) : n;
  };
});
function Ne(e, t, n, o, i, r) {
  const s = n in o;
  if (e.issues.length) {
    if (i && r && !s)
      return;
    t.issues.push(...te(n, e.issues));
  }
  if (!s && !i) {
    e.issues.length || t.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: void 0,
      path: [n]
    });
    return;
  }
  e.value === void 0 ? s && (t.value[n] = void 0) : t.value[n] = e.value;
}
function Qt(e) {
  var o, i, r, s;
  const t = Object.keys(e.shape);
  for (const a of t)
    if (!((s = (r = (i = (o = e.shape) == null ? void 0 : o[a]) == null ? void 0 : i._zod) == null ? void 0 : r.traits) != null && s.has("$ZodType")))
      throw new Error(`Invalid element at key "${a}": expected a Zod schema`);
  const n = Ln(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n)
  };
}
function en(e, t, n, o, i, r) {
  const s = [], a = i.keySet, c = i.catchall._zod, u = c.def.type, m = c.optin === "optional", g = c.optout === "optional";
  for (const f in t) {
    if (f === "__proto__" || a.has(f))
      continue;
    if (u === "never") {
      s.push(f);
      continue;
    }
    const b = c.run({ value: t[f], issues: [] }, o);
    b instanceof Promise ? e.push(b.then((k) => Ne(k, n, f, t, m, g))) : Ne(b, n, f, t, m, g);
  }
  return s.length && n.issues.push({
    code: "unrecognized_keys",
    keys: s,
    input: t,
    inst: r
  }), e.length ? Promise.all(e).then(() => n) : n;
}
const Zi = /* @__PURE__ */ h("$ZodObject", (e, t) => {
  A.init(e, t);
  const n = Object.getOwnPropertyDescriptor(t, "shape");
  if (!(n != null && n.get)) {
    const a = t.shape;
    Object.defineProperty(t, "shape", {
      get: () => {
        const c = { ...a };
        return Object.defineProperty(t, "shape", {
          value: c
        }), c;
      }
    });
  }
  const o = Pe(() => Qt(t));
  O(e._zod, "propValues", () => {
    var u;
    const a = t.shape, c = {};
    for (const m in a) {
      const g = a[m]._zod;
      if (g.values) {
        (u = c[m]) != null || (c[m] = /* @__PURE__ */ new Set());
        for (const f of g.values)
          c[m].add(f);
      }
    }
    return c;
  });
  const i = we, r = t.catchall;
  let s;
  e._zod.parse = (a, c) => {
    s != null || (s = o.value);
    const u = a.value;
    if (!i(u))
      return a.issues.push({
        expected: "object",
        code: "invalid_type",
        input: u,
        inst: e
      }), a;
    a.value = {};
    const m = [], g = s.shape;
    for (const f of s.keys) {
      const b = g[f], k = b._zod.optin === "optional", y = b._zod.optout === "optional", w = b._zod.run({ value: u[f], issues: [] }, c);
      w instanceof Promise ? m.push(w.then((T) => Ne(T, a, f, u, k, y))) : Ne(w, a, f, u, k, y);
    }
    return r ? en(m, u, a, c, o.value, e) : m.length ? Promise.all(m).then(() => a) : a;
  };
}), Ti = /* @__PURE__ */ h("$ZodObjectJIT", (e, t) => {
  Zi.init(e, t);
  const n = e._zod.parse, o = Pe(() => Qt(t)), i = (f) => {
    var C, L;
    const b = new Ko(["shape", "payload", "ctx"]), k = o.value, y = (U) => {
      const $ = it(U);
      return `shape[${$}]._zod.run({ value: input[${$}], issues: [] }, ctx)`;
    };
    b.write("const input = payload.value;");
    const w = /* @__PURE__ */ Object.create(null);
    let T = 0;
    for (const U of k.keys)
      w[U] = `key_${T++}`;
    b.write("const newResult = {};");
    for (const U of k.keys) {
      const $ = w[U], E = it(U), re = f[U], J = ((C = re == null ? void 0 : re._zod) == null ? void 0 : C.optin) === "optional", Nn = ((L = re == null ? void 0 : re._zod) == null ? void 0 : L.optout) === "optional";
      b.write(`const ${$} = ${y(U)};`), J && Nn ? b.write(`
        if (${$}.issues.length) {
          if (${E} in input) {
            payload.issues = payload.issues.concat(${$}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${E}, ...iss.path] : [${E}]
            })));
          }
        }
        
        if (${$}.value === undefined) {
          if (${E} in input) {
            newResult[${E}] = undefined;
          }
        } else {
          newResult[${E}] = ${$}.value;
        }
        
      `) : J ? b.write(`
        if (${$}.issues.length) {
          payload.issues = payload.issues.concat(${$}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${E}, ...iss.path] : [${E}]
          })));
        }
        
        if (${$}.value === undefined) {
          if (${E} in input) {
            newResult[${E}] = undefined;
          }
        } else {
          newResult[${E}] = ${$}.value;
        }
        
      `) : b.write(`
        const ${$}_present = ${E} in input;
        if (${$}.issues.length) {
          payload.issues = payload.issues.concat(${$}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${E}, ...iss.path] : [${E}]
          })));
        }
        if (!${$}_present && !${$}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${E}]
          });
        }

        if (${$}_present) {
          if (${$}.value === undefined) {
            newResult[${E}] = undefined;
          } else {
            newResult[${E}] = ${$}.value;
          }
        }

      `);
    }
    b.write("payload.value = newResult;"), b.write("return payload;");
    const N = b.compile();
    return (U, $) => N(f, U, $);
  };
  let r;
  const s = we, a = !We.jitless, u = a && Yn.value, m = t.catchall;
  let g;
  e._zod.parse = (f, b) => {
    g != null || (g = o.value);
    const k = f.value;
    return s(k) ? a && u && (b == null ? void 0 : b.async) === !1 && b.jitless !== !0 ? (r || (r = i(t.shape)), f = r(f, b), m ? en([], k, f, b, g, e) : f) : n(f, b) : (f.issues.push({
      expected: "object",
      code: "invalid_type",
      input: k,
      inst: e
    }), f);
  };
});
function at(e, t, n, o) {
  for (const r of e)
    if (r.issues.length === 0)
      return t.value = r.value, t;
  const i = e.filter((r) => !ce(r));
  return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((r) => r.issues.map((s) => ee(s, o, Q())))
  }), t);
}
const tn = /* @__PURE__ */ h("$ZodUnion", (e, t) => {
  A.init(e, t), O(e._zod, "optin", () => t.options.some((o) => o._zod.optin === "optional") ? "optional" : void 0), O(e._zod, "optout", () => t.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), O(e._zod, "values", () => {
    if (t.options.every((o) => o._zod.values))
      return new Set(t.options.flatMap((o) => Array.from(o._zod.values)));
  }), O(e._zod, "pattern", () => {
    if (t.options.every((o) => o._zod.pattern)) {
      const o = t.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${o.map((i) => Ke(i.source)).join("|")})$`);
    }
  });
  const n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (o, i) => {
    if (n)
      return n(o, i);
    let r = !1;
    const s = [];
    for (const a of t.options) {
      const c = a._zod.run({
        value: o.value,
        issues: []
      }, i);
      if (c instanceof Promise)
        s.push(c), r = !0;
      else {
        if (c.issues.length === 0)
          return c;
        s.push(c);
      }
    }
    return r ? Promise.all(s).then((a) => at(a, o, e, i)) : at(s, o, e, i);
  };
}), Ei = /* @__PURE__ */ h("$ZodDiscriminatedUnion", (e, t) => {
  t.inclusive = !1, tn.init(e, t);
  const n = e._zod.parse;
  O(e._zod, "propValues", () => {
    const i = {};
    for (const r of t.options) {
      const s = r._zod.propValues;
      if (!s || Object.keys(s).length === 0)
        throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
      for (const [a, c] of Object.entries(s)) {
        i[a] || (i[a] = /* @__PURE__ */ new Set());
        for (const u of c)
          i[a].add(u);
      }
    }
    return i;
  });
  const o = Pe(() => {
    var s;
    const i = t.options, r = /* @__PURE__ */ new Map();
    for (const a of i) {
      const c = (s = a._zod.propValues) == null ? void 0 : s[t.discriminator];
      if (!c || c.size === 0)
        throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(a)}"`);
      for (const u of c) {
        if (r.has(u))
          throw new Error(`Duplicate discriminator value "${String(u)}"`);
        r.set(u, a);
      }
    }
    return r;
  });
  e._zod.parse = (i, r) => {
    const s = i.value;
    if (!we(s))
      return i.issues.push({
        code: "invalid_type",
        expected: "object",
        input: s,
        inst: e
      }), i;
    const a = o.value.get(s == null ? void 0 : s[t.discriminator]);
    return a ? a._zod.run(i, r) : t.unionFallback || r.direction === "backward" ? n(i, r) : (i.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: t.discriminator,
      options: Array.from(o.value.keys()),
      input: s,
      path: [t.discriminator],
      inst: e
    }), i);
  };
}), Oi = /* @__PURE__ */ h("$ZodIntersection", (e, t) => {
  A.init(e, t), e._zod.parse = (n, o) => {
    const i = n.value, r = t.left._zod.run({ value: i, issues: [] }, o), s = t.right._zod.run({ value: i, issues: [] }, o);
    return r instanceof Promise || s instanceof Promise ? Promise.all([r, s]).then(([c, u]) => ct(n, c, u)) : ct(n, r, s);
  };
});
function Je(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (pe(e) && pe(t)) {
    const n = Object.keys(t), o = Object.keys(e).filter((r) => n.indexOf(r) !== -1), i = { ...e, ...t };
    for (const r of o) {
      const s = Je(e[r], t[r]);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...s.mergeErrorPath]
        };
      i[r] = s.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let o = 0; o < e.length; o++) {
      const i = e[o], r = t[o], s = Je(i, r);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [o, ...s.mergeErrorPath]
        };
      n.push(s.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function ct(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  let i;
  for (const a of t.issues)
    if (a.code === "unrecognized_keys") {
      i != null || (i = a);
      for (const c of a.keys)
        o.has(c) || o.set(c, {}), o.get(c).l = !0;
    } else
      e.issues.push(a);
  for (const a of n.issues)
    if (a.code === "unrecognized_keys")
      for (const c of a.keys)
        o.has(c) || o.set(c, {}), o.get(c).r = !0;
    else
      e.issues.push(a);
  const r = [...o].filter(([, a]) => a.l && a.r).map(([a]) => a);
  if (r.length && i && e.issues.push({ ...i, keys: r }), ce(e))
    return e;
  const s = Je(t.value, n.value);
  if (!s.valid)
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
  return e.value = s.data, e;
}
const Ni = /* @__PURE__ */ h("$ZodTuple", (e, t) => {
  A.init(e, t);
  const n = t.items;
  e._zod.parse = (o, i) => {
    const r = o.value;
    if (!Array.isArray(r))
      return o.issues.push({
        input: r,
        inst: e,
        expected: "tuple",
        code: "invalid_type"
      }), o;
    o.value = [];
    const s = [], a = ut(n, "optin"), c = ut(n, "optout");
    if (!t.rest) {
      if (r.length < a)
        return o.issues.push({
          code: "too_small",
          minimum: a,
          inclusive: !0,
          input: r,
          inst: e,
          origin: "array"
        }), o;
      r.length > n.length && o.issues.push({
        code: "too_big",
        maximum: n.length,
        inclusive: !0,
        input: r,
        inst: e,
        origin: "array"
      });
    }
    const u = new Array(n.length);
    for (let m = 0; m < n.length; m++) {
      const g = n[m]._zod.run({ value: r[m], issues: [] }, i);
      g instanceof Promise ? s.push(g.then((f) => {
        u[m] = f;
      })) : u[m] = g;
    }
    if (t.rest) {
      let m = n.length - 1;
      const g = r.slice(n.length);
      for (const f of g) {
        m++;
        const b = t.rest._zod.run({ value: f, issues: [] }, i);
        b instanceof Promise ? s.push(b.then((k) => lt(k, o, m))) : lt(b, o, m);
      }
    }
    return s.length ? Promise.all(s).then(() => dt(u, o, n, r, c)) : dt(u, o, n, r, c);
  };
});
function ut(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    if (e[n]._zod[t] !== "optional")
      return n + 1;
  return 0;
}
function lt(e, t, n) {
  e.issues.length && t.issues.push(...te(n, e.issues)), t.value[n] = e.value;
}
function dt(e, t, n, o, i) {
  for (let r = 0; r < n.length; r++) {
    const s = e[r], a = r < o.length;
    if (s.issues.length) {
      if (!a && r >= i) {
        t.value.length = r;
        break;
      }
      t.issues.push(...te(r, s.issues));
    }
    t.value[r] = s.value;
  }
  for (let r = t.value.length - 1; r >= o.length && (n[r]._zod.optout === "optional" && t.value[r] === void 0); r--)
    t.value.length = r;
  return t;
}
const Ai = /* @__PURE__ */ h("$ZodRecord", (e, t) => {
  A.init(e, t), e._zod.parse = (n, o) => {
    const i = n.value;
    if (!pe(i))
      return n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: i,
        inst: e
      }), n;
    const r = [], s = t.keyType._zod.values;
    if (s) {
      n.value = {};
      const a = /* @__PURE__ */ new Set();
      for (const u of s)
        if (typeof u == "string" || typeof u == "number" || typeof u == "symbol") {
          a.add(typeof u == "number" ? u.toString() : u);
          const m = t.keyType._zod.run({ value: u, issues: [] }, o);
          if (m instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (m.issues.length) {
            n.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: m.issues.map((b) => ee(b, o, Q())),
              input: u,
              path: [u],
              inst: e
            });
            continue;
          }
          const g = m.value, f = t.valueType._zod.run({ value: i[u], issues: [] }, o);
          f instanceof Promise ? r.push(f.then((b) => {
            b.issues.length && n.issues.push(...te(u, b.issues)), n.value[g] = b.value;
          })) : (f.issues.length && n.issues.push(...te(u, f.issues)), n.value[g] = f.value);
        }
      let c;
      for (const u in i)
        a.has(u) || (c = c != null ? c : [], c.push(u));
      c && c.length > 0 && n.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: e,
        keys: c
      });
    } else {
      n.value = {};
      for (const a of Reflect.ownKeys(i)) {
        if (a === "__proto__" || !Object.prototype.propertyIsEnumerable.call(i, a))
          continue;
        let c = t.keyType._zod.run({ value: a, issues: [] }, o);
        if (c instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof a == "string" && Vt.test(a) && c.issues.length) {
          const g = t.keyType._zod.run({ value: Number(a), issues: [] }, o);
          if (g instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          g.issues.length === 0 && (c = g);
        }
        if (c.issues.length) {
          t.mode === "loose" ? n.value[a] = i[a] : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: c.issues.map((g) => ee(g, o, Q())),
            input: a,
            path: [a],
            inst: e
          });
          continue;
        }
        const m = t.valueType._zod.run({ value: i[a], issues: [] }, o);
        m instanceof Promise ? r.push(m.then((g) => {
          g.issues.length && n.issues.push(...te(a, g.issues)), n.value[c.value] = g.value;
        })) : (m.issues.length && n.issues.push(...te(a, m.issues)), n.value[c.value] = m.value);
      }
    }
    return r.length ? Promise.all(r).then(() => n) : n;
  };
}), ji = /* @__PURE__ */ h("$ZodEnum", (e, t) => {
  A.init(e, t);
  const n = Mt(t.entries), o = new Set(n);
  e._zod.values = o, e._zod.pattern = new RegExp(`^(${n.filter((i) => qn.has(typeof i)).map((i) => typeof i == "string" ? me(i) : i.toString()).join("|")})$`), e._zod.parse = (i, r) => {
    const s = i.value;
    return o.has(s) || i.issues.push({
      code: "invalid_value",
      values: n,
      input: s,
      inst: e
    }), i;
  };
}), Pi = /* @__PURE__ */ h("$ZodLiteral", (e, t) => {
  if (A.init(e, t), t.values.length === 0)
    throw new Error("Cannot create literal schema with no valid values");
  const n = new Set(t.values);
  e._zod.values = n, e._zod.pattern = new RegExp(`^(${t.values.map((o) => typeof o == "string" ? me(o) : o ? me(o.toString()) : String(o)).join("|")})$`), e._zod.parse = (o, i) => {
    const r = o.value;
    return n.has(r) || o.issues.push({
      code: "invalid_value",
      values: t.values,
      input: r,
      inst: e
    }), o;
  };
}), Di = /* @__PURE__ */ h("$ZodTransform", (e, t) => {
  A.init(e, t), e._zod.optin = "optional", e._zod.parse = (n, o) => {
    if (o.direction === "backward")
      throw new Rt(e.constructor.name);
    const i = t.transform(n.value, n);
    if (o.async)
      return (i instanceof Promise ? i : Promise.resolve(i)).then((s) => (n.value = s, n.fallback = !0, n));
    if (i instanceof Promise)
      throw new ue();
    return n.value = i, n.fallback = !0, n;
  };
});
function pt(e, t) {
  return t === void 0 && (e.issues.length || e.fallback) ? { issues: [], value: void 0 } : e;
}
const nn = /* @__PURE__ */ h("$ZodOptional", (e, t) => {
  A.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", O(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), O(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${Ke(n.source)})?$`) : void 0;
  }), e._zod.parse = (n, o) => {
    if (t.innerType._zod.optin === "optional") {
      const i = n.value, r = t.innerType._zod.run(n, o);
      return r instanceof Promise ? r.then((s) => pt(s, i)) : pt(r, i);
    }
    return n.value === void 0 ? n : t.innerType._zod.run(n, o);
  };
}), Ri = /* @__PURE__ */ h("$ZodExactOptional", (e, t) => {
  nn.init(e, t), O(e._zod, "values", () => t.innerType._zod.values), O(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (n, o) => t.innerType._zod.run(n, o);
}), Mi = /* @__PURE__ */ h("$ZodNullable", (e, t) => {
  A.init(e, t), O(e._zod, "optin", () => t.innerType._zod.optin), O(e._zod, "optout", () => t.innerType._zod.optout), O(e._zod, "pattern", () => {
    const n = t.innerType._zod.pattern;
    return n ? new RegExp(`^(${Ke(n.source)}|null)$`) : void 0;
  }), O(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (n, o) => n.value === null ? n : t.innerType._zod.run(n, o);
}), Ci = /* @__PURE__ */ h("$ZodDefault", (e, t) => {
  A.init(e, t), e._zod.optin = "optional", O(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, o) => {
    if (o.direction === "backward")
      return t.innerType._zod.run(n, o);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    const i = t.innerType._zod.run(n, o);
    return i instanceof Promise ? i.then((r) => mt(r, t)) : mt(i, t);
  };
});
function mt(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
const Ui = /* @__PURE__ */ h("$ZodPrefault", (e, t) => {
  A.init(e, t), e._zod.optin = "optional", O(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, o) => (o.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, o));
}), Yi = /* @__PURE__ */ h("$ZodNonOptional", (e, t) => {
  A.init(e, t), O(e._zod, "values", () => {
    const n = t.innerType._zod.values;
    return n ? new Set([...n].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (n, o) => {
    const i = t.innerType._zod.run(n, o);
    return i instanceof Promise ? i.then((r) => ht(r, e)) : ht(i, e);
  };
});
function ht(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
const qi = /* @__PURE__ */ h("$ZodCatch", (e, t) => {
  A.init(e, t), e._zod.optin = "optional", O(e._zod, "optout", () => t.innerType._zod.optout), O(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, o) => {
    if (o.direction === "backward")
      return t.innerType._zod.run(n, o);
    const i = t.innerType._zod.run(n, o);
    return i instanceof Promise ? i.then((r) => (n.value = r.value, r.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: r.issues.map((s) => ee(s, o, Q()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n)) : (n.value = i.value, i.issues.length && (n.value = t.catchValue({
      ...n,
      error: {
        issues: i.issues.map((r) => ee(r, o, Q()))
      },
      input: n.value
    }), n.issues = [], n.fallback = !0), n);
  };
}), Li = /* @__PURE__ */ h("$ZodPipe", (e, t) => {
  A.init(e, t), O(e._zod, "values", () => t.in._zod.values), O(e._zod, "optin", () => t.in._zod.optin), O(e._zod, "optout", () => t.out._zod.optout), O(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (n, o) => {
    if (o.direction === "backward") {
      const r = t.out._zod.run(n, o);
      return r instanceof Promise ? r.then((s) => Se(s, t.in, o)) : Se(r, t.in, o);
    }
    const i = t.in._zod.run(n, o);
    return i instanceof Promise ? i.then((r) => Se(r, t.out, o)) : Se(i, t.out, o);
  };
});
function Se(e, t, n) {
  return e.issues.length ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
const Fi = /* @__PURE__ */ h("$ZodReadonly", (e, t) => {
  A.init(e, t), O(e._zod, "propValues", () => t.innerType._zod.propValues), O(e._zod, "values", () => t.innerType._zod.values), O(e._zod, "optin", () => {
    var n, o;
    return (o = (n = t.innerType) == null ? void 0 : n._zod) == null ? void 0 : o.optin;
  }), O(e._zod, "optout", () => {
    var n, o;
    return (o = (n = t.innerType) == null ? void 0 : n._zod) == null ? void 0 : o.optout;
  }), e._zod.parse = (n, o) => {
    if (o.direction === "backward")
      return t.innerType._zod.run(n, o);
    const i = t.innerType._zod.run(n, o);
    return i instanceof Promise ? i.then(ft) : ft(i);
  };
});
function ft(e) {
  return e.value = Object.freeze(e.value), e;
}
const Ji = /* @__PURE__ */ h("$ZodCustom", (e, t) => {
  W.init(e, t), A.init(e, t), e._zod.parse = (n, o) => n, e._zod.check = (n) => {
    const o = n.value, i = t.fn(o);
    if (i instanceof Promise)
      return i.then((r) => gt(r, n, o, e));
    gt(i, n, o, e);
  };
});
function gt(e, t, n, o) {
  var i;
  if (!e) {
    const r = {
      code: "custom",
      input: n,
      inst: o,
      // incorporates params.error into issue reporting
      path: [...(i = o._zod.def.path) != null ? i : []],
      // incorporates params.error into issue reporting
      continue: !o._zod.def.abort
      // params: inst._zod.def.params,
    };
    o._zod.def.params && (r.params = o._zod.def.params), t.issues.push(ke(r));
  }
}
var bt;
class Bi {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    const o = n[0];
    return this._map.set(t, o), o && typeof o == "object" && "id" in o && this._idmap.set(o.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    const n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    var o;
    const n = t._zod.parent;
    if (n) {
      const i = { ...(o = this.get(n)) != null ? o : {} };
      delete i.id;
      const r = { ...i, ...this._map.get(t) };
      return Object.keys(r).length ? r : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function Vi() {
  return new Bi();
}
var Dt;
(Dt = (bt = globalThis).__zod_globalRegistry) != null || (bt.__zod_globalRegistry = Vi());
const _e = globalThis.__zod_globalRegistry;
// @__NO_SIDE_EFFECTS__
function Wi(e, t) {
  return new e({
    type: "string",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Gi(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yt(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ki(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hi(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Xi(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Qi(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function er(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function tr(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function nr(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function or(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ir(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function rr(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sr(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ar(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function cr(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ur(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function lr(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function dr(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function pr(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function mr(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function hr(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fr(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function gr(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function br(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function yr(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _r(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function vr(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function zr(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wr(e, t) {
  return new e({
    type: "boolean",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function kr(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function xr(e, t) {
  return new e({
    type: "never",
    ...z(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _t(e, t) {
  return new Gt({
    check: "less_than",
    ...z(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ce(e, t) {
  return new Gt({
    check: "less_than",
    ...z(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function vt(e, t) {
  return new Kt({
    check: "greater_than",
    ...z(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ue(e, t) {
  return new Kt({
    check: "greater_than",
    ...z(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function zt(e, t) {
  return new Mo({
    check: "multiple_of",
    ...z(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function on(e, t) {
  return new Uo({
    check: "max_length",
    ...z(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ae(e, t) {
  return new Yo({
    check: "min_length",
    ...z(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function rn(e, t) {
  return new qo({
    check: "length_equals",
    ...z(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function Ir(e, t) {
  return new Lo({
    check: "string_format",
    format: "regex",
    ...z(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function $r(e) {
  return new Fo({
    check: "string_format",
    format: "lowercase",
    ...z(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Sr(e) {
  return new Jo({
    check: "string_format",
    format: "uppercase",
    ...z(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Zr(e, t) {
  return new Bo({
    check: "string_format",
    format: "includes",
    ...z(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function Tr(e, t) {
  return new Vo({
    check: "string_format",
    format: "starts_with",
    ...z(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function Er(e, t) {
  return new Wo({
    check: "string_format",
    format: "ends_with",
    ...z(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  return new Go({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function Or(e) {
  return /* @__PURE__ */ be((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function Nr() {
  return /* @__PURE__ */ be((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function Ar() {
  return /* @__PURE__ */ be((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function jr() {
  return /* @__PURE__ */ be((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Pr() {
  return /* @__PURE__ */ be((e) => Un(e));
}
// @__NO_SIDE_EFFECTS__
function Dr(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ...z(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Rr(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ...z(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Mr(e, t) {
  const n = /* @__PURE__ */ Cr((o) => (o.addIssue = (i) => {
    var r, s, a, c;
    if (typeof i == "string")
      o.issues.push(ke(i, o.value, n._zod.def));
    else {
      const u = i;
      u.fatal && (u.continue = !1), (r = u.code) != null || (u.code = "custom"), (s = u.input) != null || (u.input = o.value), (a = u.inst) != null || (u.inst = n), (c = u.continue) != null || (u.continue = !n._zod.def.abort), o.issues.push(ke(u));
    }
  }, e(o.value, o)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function Cr(e, t) {
  const n = new W({
    check: "custom",
    ...z(t)
  });
  return n._zod.check = e, n;
}
function sn(e) {
  var n, o, i, r, s, a, c, u, m;
  let t = (n = e == null ? void 0 : e.target) != null ? n : "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: (o = e.processors) != null ? o : {},
    metadataRegistry: (i = e == null ? void 0 : e.metadata) != null ? i : _e,
    target: t,
    unrepresentable: (r = e == null ? void 0 : e.unrepresentable) != null ? r : "throw",
    override: (s = e == null ? void 0 : e.override) != null ? s : (() => {
    }),
    io: (a = e == null ? void 0 : e.io) != null ? a : "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    cycles: (c = e == null ? void 0 : e.cycles) != null ? c : "ref",
    reused: (u = e == null ? void 0 : e.reused) != null ? u : "inline",
    external: (m = e == null ? void 0 : e.external) != null ? m : void 0
  };
}
function M(e, t, n = { path: [], schemaPath: [] }) {
  var m, g, f;
  var o;
  const i = e._zod.def, r = t.seen.get(e);
  if (r)
    return r.count++, n.schemaPath.includes(e) && (r.cycle = n.path), r.schema;
  const s = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, s);
  const a = (g = (m = e._zod).toJSONSchema) == null ? void 0 : g.call(m);
  if (a)
    s.schema = a;
  else {
    const b = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, s.schema, b);
    else {
      const y = s.schema, w = t.processors[i.type];
      if (!w)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
      w(e, t, y, b);
    }
    const k = e._zod.parent;
    k && (s.ref || (s.ref = k), M(k, t, b), t.seen.get(k).isParent = !0);
  }
  const c = t.metadataRegistry.get(e);
  return c && Object.assign(s.schema, c), t.io === "input" && F(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((f = (o = s.schema).default) != null || (o.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function an(e, t) {
  var s, a, c, u;
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const o = /* @__PURE__ */ new Map();
  for (const m of e.seen.entries()) {
    const g = (s = e.metadataRegistry.get(m[0])) == null ? void 0 : s.id;
    if (g) {
      const f = o.get(g);
      if (f && f !== m[0])
        throw new Error(`Duplicate schema id "${g}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      o.set(g, m[0]);
    }
  }
  const i = (m) => {
    var y, w, T, N, C;
    const g = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      const L = (y = e.external.registry.get(m[0])) == null ? void 0 : y.id, U = (w = e.external.uri) != null ? w : ((E) => E);
      if (L)
        return { ref: U(L) };
      const $ = (N = (T = m[1].defId) != null ? T : m[1].schema.id) != null ? N : `schema${e.counter++}`;
      return m[1].defId = $, { defId: $, ref: `${U("__shared")}#/${g}/${$}` };
    }
    if (m[1] === n)
      return { ref: "#" };
    const b = `#/${g}/`, k = (C = m[1].schema.id) != null ? C : `__schema${e.counter++}`;
    return { defId: k, ref: b + k };
  }, r = (m) => {
    if (m[1].schema.$ref)
      return;
    const g = m[1], { ref: f, defId: b } = i(m);
    g.def = { ...g.schema }, b && (g.defId = b);
    const k = g.schema;
    for (const y in k)
      delete k[y];
    k.$ref = f;
  };
  if (e.cycles === "throw")
    for (const m of e.seen.entries()) {
      const g = m[1];
      if (g.cycle)
        throw new Error(`Cycle detected: #/${(a = g.cycle) == null ? void 0 : a.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const m of e.seen.entries()) {
    const g = m[1];
    if (t === m[0]) {
      r(m);
      continue;
    }
    if (e.external) {
      const b = (c = e.external.registry.get(m[0])) == null ? void 0 : c.id;
      if (t !== m[0] && b) {
        r(m);
        continue;
      }
    }
    if ((u = e.metadataRegistry.get(m[0])) == null ? void 0 : u.id) {
      r(m);
      continue;
    }
    if (g.cycle) {
      r(m);
      continue;
    }
    if (g.count > 1 && e.reused === "ref") {
      r(m);
      continue;
    }
  }
}
function cn(e, t) {
  var a, c, u, m, g, f;
  const n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const o = (b) => {
    var C, L, U;
    const k = e.seen.get(b);
    if (k.ref === null)
      return;
    const y = (C = k.def) != null ? C : k.schema, w = { ...y }, T = k.ref;
    if (k.ref = null, T) {
      o(T);
      const $ = e.seen.get(T), E = $.schema;
      if (E.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (y.allOf = (L = y.allOf) != null ? L : [], y.allOf.push(E)) : Object.assign(y, E), Object.assign(y, w), b._zod.parent === T)
        for (const J in y)
          J === "$ref" || J === "allOf" || J in w || delete y[J];
      if (E.$ref && $.def)
        for (const J in y)
          J === "$ref" || J === "allOf" || J in $.def && JSON.stringify(y[J]) === JSON.stringify($.def[J]) && delete y[J];
    }
    const N = b._zod.parent;
    if (N && N !== T) {
      o(N);
      const $ = e.seen.get(N);
      if ($ != null && $.schema.$ref && (y.$ref = $.schema.$ref, $.def))
        for (const E in y)
          E === "$ref" || E === "allOf" || E in $.def && JSON.stringify(y[E]) === JSON.stringify($.def[E]) && delete y[E];
    }
    e.override({
      zodSchema: b,
      jsonSchema: y,
      path: (U = k.path) != null ? U : []
    });
  };
  for (const b of [...e.seen.entries()].reverse())
    o(b[0]);
  const i = {};
  if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, (a = e.external) != null && a.uri) {
    const b = (c = e.external.registry.get(t)) == null ? void 0 : c.id;
    if (!b)
      throw new Error("Schema is missing an `id` property");
    i.$id = e.external.uri(b);
  }
  Object.assign(i, (u = n.def) != null ? u : n.schema);
  const r = (m = e.metadataRegistry.get(t)) == null ? void 0 : m.id;
  r !== void 0 && i.id === r && delete i.id;
  const s = (f = (g = e.external) == null ? void 0 : g.defs) != null ? f : {};
  for (const b of e.seen.entries()) {
    const k = b[1];
    k.def && k.defId && (k.def.id === k.defId && delete k.def.id, s[k.defId] = k.def);
  }
  e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? i.$defs = s : i.definitions = s);
  try {
    const b = JSON.parse(JSON.stringify(i));
    return Object.defineProperty(b, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: je(t, "input", e.processors),
          output: je(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), b;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function F(e, t) {
  const n = t != null ? t : { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  const o = e._zod.def;
  if (o.type === "transform")
    return !0;
  if (o.type === "array")
    return F(o.element, n);
  if (o.type === "set")
    return F(o.valueType, n);
  if (o.type === "lazy")
    return F(o.getter(), n);
  if (o.type === "promise" || o.type === "optional" || o.type === "nonoptional" || o.type === "nullable" || o.type === "readonly" || o.type === "default" || o.type === "prefault")
    return F(o.innerType, n);
  if (o.type === "intersection")
    return F(o.left, n) || F(o.right, n);
  if (o.type === "record" || o.type === "map")
    return F(o.keyType, n) || F(o.valueType, n);
  if (o.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : F(o.in, n) || F(o.out, n);
  if (o.type === "object") {
    for (const i in o.shape)
      if (F(o.shape[i], n))
        return !0;
    return !1;
  }
  if (o.type === "union") {
    for (const i of o.options)
      if (F(i, n))
        return !0;
    return !1;
  }
  if (o.type === "tuple") {
    for (const i of o.items)
      if (F(i, n))
        return !0;
    return !!(o.rest && F(o.rest, n));
  }
  return !1;
}
const Ur = (e, t = {}) => (n) => {
  const o = sn({ ...n, processors: t });
  return M(e, o), an(o, e), cn(o, e);
}, je = (e, t, n = {}) => (o) => {
  const { libraryOptions: i, target: r } = o != null ? o : {}, s = sn({ ...i != null ? i : {}, target: r, io: t, processors: n });
  return M(e, s), an(s, e), cn(s, e);
}, Yr = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, qr = (e, t, n, o) => {
  var m;
  const i = n;
  i.type = "string";
  const { minimum: r, maximum: s, format: a, patterns: c, contentEncoding: u } = e._zod.bag;
  if (typeof r == "number" && (i.minLength = r), typeof s == "number" && (i.maxLength = s), a && (i.format = (m = Yr[a]) != null ? m : a, i.format === "" && delete i.format, a === "time" && delete i.format), u && (i.contentEncoding = u), c && c.size > 0) {
    const g = [...c];
    g.length === 1 ? i.pattern = g[0].source : g.length > 1 && (i.allOf = [
      ...g.map((f) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: f.source
      }))
    ]);
  }
}, Lr = (e, t, n, o) => {
  const i = n, { minimum: r, maximum: s, format: a, multipleOf: c, exclusiveMaximum: u, exclusiveMinimum: m } = e._zod.bag;
  typeof a == "string" && a.includes("int") ? i.type = "integer" : i.type = "number";
  const g = typeof m == "number" && m >= (r != null ? r : Number.NEGATIVE_INFINITY), f = typeof u == "number" && u <= (s != null ? s : Number.POSITIVE_INFINITY), b = t.target === "draft-04" || t.target === "openapi-3.0";
  g ? b ? (i.minimum = m, i.exclusiveMinimum = !0) : i.exclusiveMinimum = m : typeof r == "number" && (i.minimum = r), f ? b ? (i.maximum = u, i.exclusiveMaximum = !0) : i.exclusiveMaximum = u : typeof s == "number" && (i.maximum = s), typeof c == "number" && (i.multipleOf = c);
}, Fr = (e, t, n, o) => {
  n.type = "boolean";
}, Jr = (e, t, n, o) => {
  n.not = {};
}, Br = (e, t, n, o) => {
}, Vr = (e, t, n, o) => {
  const i = e._zod.def, r = Mt(i.entries);
  r.every((s) => typeof s == "number") && (n.type = "number"), r.every((s) => typeof s == "string") && (n.type = "string"), n.enum = r;
}, Wr = (e, t, n, o) => {
  const i = e._zod.def, r = [];
  for (const s of i.values)
    if (s === void 0) {
      if (t.unrepresentable === "throw")
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if (typeof s == "bigint") {
      if (t.unrepresentable === "throw")
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      r.push(Number(s));
    } else
      r.push(s);
  if (r.length !== 0) if (r.length === 1) {
    const s = r[0];
    n.type = s === null ? "null" : typeof s, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [s] : n.const = s;
  } else
    r.every((s) => typeof s == "number") && (n.type = "number"), r.every((s) => typeof s == "string") && (n.type = "string"), r.every((s) => typeof s == "boolean") && (n.type = "boolean"), r.every((s) => s === null) && (n.type = "null"), n.enum = r;
}, Gr = (e, t, n, o) => {
  if (t.unrepresentable === "throw")
    throw new Error("Custom types cannot be represented in JSON Schema");
}, Kr = (e, t, n, o) => {
  if (t.unrepresentable === "throw")
    throw new Error("Transforms cannot be represented in JSON Schema");
}, Hr = (e, t, n, o) => {
  const i = n, r = e._zod.def, { minimum: s, maximum: a } = e._zod.bag;
  typeof s == "number" && (i.minItems = s), typeof a == "number" && (i.maxItems = a), i.type = "array", i.items = M(r.element, t, {
    ...o,
    path: [...o.path, "items"]
  });
}, Xr = (e, t, n, o) => {
  var u;
  const i = n, r = e._zod.def;
  i.type = "object", i.properties = {};
  const s = r.shape;
  for (const m in s)
    i.properties[m] = M(s[m], t, {
      ...o,
      path: [...o.path, "properties", m]
    });
  const a = new Set(Object.keys(s)), c = new Set([...a].filter((m) => {
    const g = r.shape[m]._zod;
    return t.io === "input" ? g.optin === void 0 : g.optout === void 0;
  }));
  c.size > 0 && (i.required = Array.from(c)), ((u = r.catchall) == null ? void 0 : u._zod.def.type) === "never" ? i.additionalProperties = !1 : r.catchall ? r.catchall && (i.additionalProperties = M(r.catchall, t, {
    ...o,
    path: [...o.path, "additionalProperties"]
  })) : t.io === "output" && (i.additionalProperties = !1);
}, Qr = (e, t, n, o) => {
  const i = e._zod.def, r = i.inclusive === !1, s = i.options.map((a, c) => M(a, t, {
    ...o,
    path: [...o.path, r ? "oneOf" : "anyOf", c]
  }));
  r ? n.oneOf = s : n.anyOf = s;
}, es = (e, t, n, o) => {
  const i = e._zod.def, r = M(i.left, t, {
    ...o,
    path: [...o.path, "allOf", 0]
  }), s = M(i.right, t, {
    ...o,
    path: [...o.path, "allOf", 1]
  }), a = (u) => "allOf" in u && Object.keys(u).length === 1, c = [
    ...a(r) ? r.allOf : [r],
    ...a(s) ? s.allOf : [s]
  ];
  n.allOf = c;
}, ts = (e, t, n, o) => {
  const i = n, r = e._zod.def;
  i.type = "array";
  const s = t.target === "draft-2020-12" ? "prefixItems" : "items", a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = r.items.map((f, b) => M(f, t, {
    ...o,
    path: [...o.path, s, b]
  })), u = r.rest ? M(r.rest, t, {
    ...o,
    path: [...o.path, a, ...t.target === "openapi-3.0" ? [r.items.length] : []]
  }) : null;
  t.target === "draft-2020-12" ? (i.prefixItems = c, u && (i.items = u)) : t.target === "openapi-3.0" ? (i.items = {
    anyOf: c
  }, u && i.items.anyOf.push(u), i.minItems = c.length, u || (i.maxItems = c.length)) : (i.items = c, u && (i.additionalItems = u));
  const { minimum: m, maximum: g } = e._zod.bag;
  typeof m == "number" && (i.minItems = m), typeof g == "number" && (i.maxItems = g);
}, ns = (e, t, n, o) => {
  const i = n, r = e._zod.def;
  i.type = "object";
  const s = r.keyType, a = s._zod.bag, c = a == null ? void 0 : a.patterns;
  if (r.mode === "loose" && c && c.size > 0) {
    const m = M(r.valueType, t, {
      ...o,
      path: [...o.path, "patternProperties", "*"]
    });
    i.patternProperties = {};
    for (const g of c)
      i.patternProperties[g.source] = m;
  } else
    (t.target === "draft-07" || t.target === "draft-2020-12") && (i.propertyNames = M(r.keyType, t, {
      ...o,
      path: [...o.path, "propertyNames"]
    })), i.additionalProperties = M(r.valueType, t, {
      ...o,
      path: [...o.path, "additionalProperties"]
    });
  const u = s._zod.values;
  if (u) {
    const m = [...u].filter((g) => typeof g == "string" || typeof g == "number");
    m.length > 0 && (i.required = m);
  }
}, os = (e, t, n, o) => {
  const i = e._zod.def, r = M(i.innerType, t, o), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = i.innerType, n.nullable = !0) : n.anyOf = [r, { type: "null" }];
}, is = (e, t, n, o) => {
  const i = e._zod.def;
  M(i.innerType, t, o);
  const r = t.seen.get(e);
  r.ref = i.innerType;
}, rs = (e, t, n, o) => {
  const i = e._zod.def;
  M(i.innerType, t, o);
  const r = t.seen.get(e);
  r.ref = i.innerType, n.default = JSON.parse(JSON.stringify(i.defaultValue));
}, ss = (e, t, n, o) => {
  const i = e._zod.def;
  M(i.innerType, t, o);
  const r = t.seen.get(e);
  r.ref = i.innerType, t.io === "input" && (n._prefault = JSON.parse(JSON.stringify(i.defaultValue)));
}, as = (e, t, n, o) => {
  const i = e._zod.def;
  M(i.innerType, t, o);
  const r = t.seen.get(e);
  r.ref = i.innerType;
  let s;
  try {
    s = i.catchValue(void 0);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  n.default = s;
}, cs = (e, t, n, o) => {
  const i = e._zod.def, r = i.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? r ? i.out : i.in : i.out;
  M(s, t, o);
  const a = t.seen.get(e);
  a.ref = s;
}, us = (e, t, n, o) => {
  const i = e._zod.def;
  M(i.innerType, t, o);
  const r = t.seen.get(e);
  r.ref = i.innerType, n.readOnly = !0;
}, un = (e, t, n, o) => {
  const i = e._zod.def;
  M(i.innerType, t, o);
  const r = t.seen.get(e);
  r.ref = i.innerType;
}, ls = /* @__PURE__ */ h("ZodISODateTime", (e, t) => {
  ui.init(e, t), R.init(e, t);
});
function ln(e) {
  return /* @__PURE__ */ gr(ls, e);
}
const ds = /* @__PURE__ */ h("ZodISODate", (e, t) => {
  li.init(e, t), R.init(e, t);
});
function le(e) {
  return /* @__PURE__ */ br(ds, e);
}
const ps = /* @__PURE__ */ h("ZodISOTime", (e, t) => {
  di.init(e, t), R.init(e, t);
});
function ms(e) {
  return /* @__PURE__ */ yr(ps, e);
}
const hs = /* @__PURE__ */ h("ZodISODuration", (e, t) => {
  pi.init(e, t), R.init(e, t);
});
function fs(e) {
  return /* @__PURE__ */ _r(hs, e);
}
const gs = (e, t) => {
  qt.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
    format: {
      value: (n) => eo(e, n)
      // enumerable: false,
    },
    flatten: {
      value: (n) => Qn(e, n)
      // enumerable: false,
    },
    addIssue: {
      value: (n) => {
        e.issues.push(n), e.message = JSON.stringify(e.issues, Fe, 2);
      }
      // enumerable: false,
    },
    addIssues: {
      value: (n) => {
        e.issues.push(...n), e.message = JSON.stringify(e.issues, Fe, 2);
      }
      // enumerable: false,
    },
    isEmpty: {
      get() {
        return e.issues.length === 0;
      }
      // enumerable: false,
    }
  });
}, K = /* @__PURE__ */ h("ZodError", gs, {
  Parent: Error
}), bs = /* @__PURE__ */ Xe(K), ys = /* @__PURE__ */ Qe(K), _s = /* @__PURE__ */ De(K), vs = /* @__PURE__ */ Re(K), zs = /* @__PURE__ */ oo(K), ws = /* @__PURE__ */ io(K), ks = /* @__PURE__ */ ro(K), xs = /* @__PURE__ */ so(K), Is = /* @__PURE__ */ ao(K), $s = /* @__PURE__ */ co(K), Ss = /* @__PURE__ */ uo(K), Zs = /* @__PURE__ */ lo(K), wt = /* @__PURE__ */ new WeakMap();
function xe(e, t, n) {
  const o = Object.getPrototypeOf(e);
  let i = wt.get(o);
  if (i || (i = /* @__PURE__ */ new Set(), wt.set(o, i)), !i.has(t)) {
    i.add(t);
    for (const r in n) {
      const s = n[r];
      Object.defineProperty(o, r, {
        configurable: !0,
        enumerable: !1,
        get() {
          const a = s.bind(this);
          return Object.defineProperty(this, r, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: a
          }), a;
        },
        set(a) {
          Object.defineProperty(this, r, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: a
          });
        }
      });
    }
  }
}
const P = /* @__PURE__ */ h("ZodType", (e, t) => (A.init(e, t), Object.assign(e["~standard"], {
  jsonSchema: {
    input: je(e, "input"),
    output: je(e, "output")
  }
}), e.toJSONSchema = Ur(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.parse = (n, o) => bs(e, n, o, { callee: e.parse }), e.safeParse = (n, o) => _s(e, n, o), e.parseAsync = async (n, o) => ys(e, n, o, { callee: e.parseAsync }), e.safeParseAsync = async (n, o) => vs(e, n, o), e.spa = e.safeParseAsync, e.encode = (n, o) => zs(e, n, o), e.decode = (n, o) => ws(e, n, o), e.encodeAsync = async (n, o) => ks(e, n, o), e.decodeAsync = async (n, o) => xs(e, n, o), e.safeEncode = (n, o) => Is(e, n, o), e.safeDecode = (n, o) => $s(e, n, o), e.safeEncodeAsync = async (n, o) => Ss(e, n, o), e.safeDecodeAsync = async (n, o) => Zs(e, n, o), xe(e, "ZodType", {
  check(...n) {
    var i;
    const o = this.def;
    return this.clone(ne(o, {
      checks: [
        ...(i = o.checks) != null ? i : [],
        ...n.map((r) => typeof r == "function" ? { _zod: { check: r, def: { check: "custom" }, onattach: [] } } : r)
      ]
    }), { parent: !0 });
  },
  with(...n) {
    return this.check(...n);
  },
  clone(n, o) {
    return oe(this, n, o);
  },
  brand() {
    return this;
  },
  register(n, o) {
    return n.add(this, o), this;
  },
  refine(n, o) {
    return this.check(wa(n, o));
  },
  superRefine(n, o) {
    return this.check(ka(n, o));
  },
  overwrite(n) {
    return this.check(/* @__PURE__ */ be(n));
  },
  optional() {
    return $t(this);
  },
  exactOptional() {
    return ua(this);
  },
  nullable() {
    return St(this);
  },
  nullish() {
    return $t(St(this));
  },
  nonoptional(n) {
    return fa(this, n);
  },
  array() {
    return I(this);
  },
  or(n) {
    return he([this, n]);
  },
  and(n) {
    return na(this, n);
  },
  transform(n) {
    return Zt(this, aa(n));
  },
  default(n) {
    return pa(this, n);
  },
  prefault(n) {
    return ha(this, n);
  },
  catch(n) {
    return ba(this, n);
  },
  pipe(n) {
    return Zt(this, n);
  },
  readonly() {
    return va(this);
  },
  describe(n) {
    const o = this.clone();
    return _e.add(o, { description: n }), o;
  },
  meta(...n) {
    if (n.length === 0)
      return _e.get(this);
    const o = this.clone();
    return _e.add(o, n[0]), o;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(n) {
    return n(this);
  }
}), Object.defineProperty(e, "description", {
  get() {
    var n;
    return (n = _e.get(e)) == null ? void 0 : n.description;
  },
  configurable: !0
}), e)), dn = /* @__PURE__ */ h("_ZodString", (e, t) => {
  var o, i, r;
  et.init(e, t), P.init(e, t), e._zod.processJSONSchema = (s, a, c) => qr(e, s, a);
  const n = e._zod.bag;
  e.format = (o = n.format) != null ? o : null, e.minLength = (i = n.minimum) != null ? i : null, e.maxLength = (r = n.maximum) != null ? r : null, xe(e, "_ZodString", {
    regex(...s) {
      return this.check(/* @__PURE__ */ Ir(...s));
    },
    includes(...s) {
      return this.check(/* @__PURE__ */ Zr(...s));
    },
    startsWith(...s) {
      return this.check(/* @__PURE__ */ Tr(...s));
    },
    endsWith(...s) {
      return this.check(/* @__PURE__ */ Er(...s));
    },
    min(...s) {
      return this.check(/* @__PURE__ */ Ae(...s));
    },
    max(...s) {
      return this.check(/* @__PURE__ */ on(...s));
    },
    length(...s) {
      return this.check(/* @__PURE__ */ rn(...s));
    },
    nonempty(...s) {
      return this.check(/* @__PURE__ */ Ae(1, ...s));
    },
    lowercase(s) {
      return this.check(/* @__PURE__ */ $r(s));
    },
    uppercase(s) {
      return this.check(/* @__PURE__ */ Sr(s));
    },
    trim() {
      return this.check(/* @__PURE__ */ Nr());
    },
    normalize(...s) {
      return this.check(/* @__PURE__ */ Or(...s));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ Ar());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ jr());
    },
    slugify() {
      return this.check(/* @__PURE__ */ Pr());
    }
  });
}), Ts = /* @__PURE__ */ h("ZodString", (e, t) => {
  et.init(e, t), dn.init(e, t), e.email = (n) => e.check(/* @__PURE__ */ Gi(Es, n)), e.url = (n) => e.check(/* @__PURE__ */ er(Os, n)), e.jwt = (n) => e.check(/* @__PURE__ */ fr(Bs, n)), e.emoji = (n) => e.check(/* @__PURE__ */ tr(Ns, n)), e.guid = (n) => e.check(/* @__PURE__ */ yt(kt, n)), e.uuid = (n) => e.check(/* @__PURE__ */ Ki(Ze, n)), e.uuidv4 = (n) => e.check(/* @__PURE__ */ Hi(Ze, n)), e.uuidv6 = (n) => e.check(/* @__PURE__ */ Xi(Ze, n)), e.uuidv7 = (n) => e.check(/* @__PURE__ */ Qi(Ze, n)), e.nanoid = (n) => e.check(/* @__PURE__ */ nr(As, n)), e.guid = (n) => e.check(/* @__PURE__ */ yt(kt, n)), e.cuid = (n) => e.check(/* @__PURE__ */ or(js, n)), e.cuid2 = (n) => e.check(/* @__PURE__ */ ir(Ps, n)), e.ulid = (n) => e.check(/* @__PURE__ */ rr(Ds, n)), e.base64 = (n) => e.check(/* @__PURE__ */ pr(Ls, n)), e.base64url = (n) => e.check(/* @__PURE__ */ mr(Fs, n)), e.xid = (n) => e.check(/* @__PURE__ */ sr(Rs, n)), e.ksuid = (n) => e.check(/* @__PURE__ */ ar(Ms, n)), e.ipv4 = (n) => e.check(/* @__PURE__ */ cr(Cs, n)), e.ipv6 = (n) => e.check(/* @__PURE__ */ ur(Us, n)), e.cidrv4 = (n) => e.check(/* @__PURE__ */ lr(Ys, n)), e.cidrv6 = (n) => e.check(/* @__PURE__ */ dr(qs, n)), e.e164 = (n) => e.check(/* @__PURE__ */ hr(Js, n)), e.datetime = (n) => e.check(ln(n)), e.date = (n) => e.check(le(n)), e.time = (n) => e.check(ms(n)), e.duration = (n) => e.check(fs(n));
});
function _(e) {
  return /* @__PURE__ */ Wi(Ts, e);
}
const R = /* @__PURE__ */ h("ZodStringFormat", (e, t) => {
  j.init(e, t), dn.init(e, t);
}), Es = /* @__PURE__ */ h("ZodEmail", (e, t) => {
  ei.init(e, t), R.init(e, t);
}), kt = /* @__PURE__ */ h("ZodGUID", (e, t) => {
  Xo.init(e, t), R.init(e, t);
}), Ze = /* @__PURE__ */ h("ZodUUID", (e, t) => {
  Qo.init(e, t), R.init(e, t);
}), Os = /* @__PURE__ */ h("ZodURL", (e, t) => {
  ti.init(e, t), R.init(e, t);
}), Ns = /* @__PURE__ */ h("ZodEmoji", (e, t) => {
  ni.init(e, t), R.init(e, t);
}), As = /* @__PURE__ */ h("ZodNanoID", (e, t) => {
  oi.init(e, t), R.init(e, t);
}), js = /* @__PURE__ */ h("ZodCUID", (e, t) => {
  ii.init(e, t), R.init(e, t);
}), Ps = /* @__PURE__ */ h("ZodCUID2", (e, t) => {
  ri.init(e, t), R.init(e, t);
}), Ds = /* @__PURE__ */ h("ZodULID", (e, t) => {
  si.init(e, t), R.init(e, t);
}), Rs = /* @__PURE__ */ h("ZodXID", (e, t) => {
  ai.init(e, t), R.init(e, t);
}), Ms = /* @__PURE__ */ h("ZodKSUID", (e, t) => {
  ci.init(e, t), R.init(e, t);
}), Cs = /* @__PURE__ */ h("ZodIPv4", (e, t) => {
  mi.init(e, t), R.init(e, t);
}), Us = /* @__PURE__ */ h("ZodIPv6", (e, t) => {
  hi.init(e, t), R.init(e, t);
}), Ys = /* @__PURE__ */ h("ZodCIDRv4", (e, t) => {
  fi.init(e, t), R.init(e, t);
}), qs = /* @__PURE__ */ h("ZodCIDRv6", (e, t) => {
  gi.init(e, t), R.init(e, t);
}), Ls = /* @__PURE__ */ h("ZodBase64", (e, t) => {
  bi.init(e, t), R.init(e, t);
}), Fs = /* @__PURE__ */ h("ZodBase64URL", (e, t) => {
  _i.init(e, t), R.init(e, t);
}), Js = /* @__PURE__ */ h("ZodE164", (e, t) => {
  vi.init(e, t), R.init(e, t);
}), Bs = /* @__PURE__ */ h("ZodJWT", (e, t) => {
  wi.init(e, t), R.init(e, t);
}), pn = /* @__PURE__ */ h("ZodNumber", (e, t) => {
  var o, i, r, s, a, c, u, m, g;
  Xt.init(e, t), P.init(e, t), e._zod.processJSONSchema = (f, b, k) => Lr(e, f, b), xe(e, "ZodNumber", {
    gt(f, b) {
      return this.check(/* @__PURE__ */ vt(f, b));
    },
    gte(f, b) {
      return this.check(/* @__PURE__ */ Ue(f, b));
    },
    min(f, b) {
      return this.check(/* @__PURE__ */ Ue(f, b));
    },
    lt(f, b) {
      return this.check(/* @__PURE__ */ _t(f, b));
    },
    lte(f, b) {
      return this.check(/* @__PURE__ */ Ce(f, b));
    },
    max(f, b) {
      return this.check(/* @__PURE__ */ Ce(f, b));
    },
    int(f) {
      return this.check(xt(f));
    },
    safe(f) {
      return this.check(xt(f));
    },
    positive(f) {
      return this.check(/* @__PURE__ */ vt(0, f));
    },
    nonnegative(f) {
      return this.check(/* @__PURE__ */ Ue(0, f));
    },
    negative(f) {
      return this.check(/* @__PURE__ */ _t(0, f));
    },
    nonpositive(f) {
      return this.check(/* @__PURE__ */ Ce(0, f));
    },
    multipleOf(f, b) {
      return this.check(/* @__PURE__ */ zt(f, b));
    },
    step(f, b) {
      return this.check(/* @__PURE__ */ zt(f, b));
    },
    finite() {
      return this;
    }
  });
  const n = e._zod.bag;
  e.minValue = (r = Math.max((o = n.minimum) != null ? o : Number.NEGATIVE_INFINITY, (i = n.exclusiveMinimum) != null ? i : Number.NEGATIVE_INFINITY)) != null ? r : null, e.maxValue = (c = Math.min((s = n.maximum) != null ? s : Number.POSITIVE_INFINITY, (a = n.exclusiveMaximum) != null ? a : Number.POSITIVE_INFINITY)) != null ? c : null, e.isInt = ((u = n.format) != null ? u : "").includes("int") || Number.isSafeInteger((m = n.multipleOf) != null ? m : 0.5), e.isFinite = !0, e.format = (g = n.format) != null ? g : null;
});
function l(e) {
  return /* @__PURE__ */ vr(pn, e);
}
const Vs = /* @__PURE__ */ h("ZodNumberFormat", (e, t) => {
  ki.init(e, t), pn.init(e, t);
});
function xt(e) {
  return /* @__PURE__ */ zr(Vs, e);
}
const Ws = /* @__PURE__ */ h("ZodBoolean", (e, t) => {
  xi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Fr(e, n, o);
});
function x(e) {
  return /* @__PURE__ */ wr(Ws, e);
}
const Gs = /* @__PURE__ */ h("ZodUnknown", (e, t) => {
  Ii.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Br();
});
function ze() {
  return /* @__PURE__ */ kr(Gs);
}
const Ks = /* @__PURE__ */ h("ZodNever", (e, t) => {
  $i.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Jr(e, n, o);
});
function Hs(e) {
  return /* @__PURE__ */ xr(Ks, e);
}
const Xs = /* @__PURE__ */ h("ZodArray", (e, t) => {
  Si.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Hr(e, n, o, i), e.element = t.element, xe(e, "ZodArray", {
    min(n, o) {
      return this.check(/* @__PURE__ */ Ae(n, o));
    },
    nonempty(n) {
      return this.check(/* @__PURE__ */ Ae(1, n));
    },
    max(n, o) {
      return this.check(/* @__PURE__ */ on(n, o));
    },
    length(n, o) {
      return this.check(/* @__PURE__ */ rn(n, o));
    },
    unwrap() {
      return this.element;
    }
  });
});
function I(e, t) {
  return /* @__PURE__ */ Dr(Xs, e, t);
}
const Qs = /* @__PURE__ */ h("ZodObject", (e, t) => {
  Ti.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Xr(e, n, o, i), O(e, "shape", () => t.shape), xe(e, "ZodObject", {
    keyof() {
      return p(Object.keys(this._zod.def.shape));
    },
    catchall(n) {
      return this.clone({ ...this._zod.def, catchall: n });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: ze() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: ze() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: Hs() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: void 0 });
    },
    extend(n) {
      return Vn(this, n);
    },
    safeExtend(n) {
      return Wn(this, n);
    },
    merge(n) {
      return Gn(this, n);
    },
    pick(n) {
      return Jn(this, n);
    },
    omit(n) {
      return Bn(this, n);
    },
    partial(...n) {
      return Kn(fn, this, n[0]);
    },
    required(...n) {
      return Hn(gn, this, n[0]);
    }
  });
});
function d(e, t) {
  const n = {
    type: "object",
    shape: e != null ? e : {},
    ...z(t)
  };
  return new Qs(n);
}
const mn = /* @__PURE__ */ h("ZodUnion", (e, t) => {
  tn.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Qr(e, n, o, i), e.options = t.options;
});
function he(e, t) {
  return new mn({
    type: "union",
    options: e,
    ...z(t)
  });
}
const ea = /* @__PURE__ */ h("ZodDiscriminatedUnion", (e, t) => {
  mn.init(e, t), Ei.init(e, t);
});
function V(e, t, n) {
  return new ea({
    type: "union",
    options: t,
    discriminator: e,
    ...z(n)
  });
}
const ta = /* @__PURE__ */ h("ZodIntersection", (e, t) => {
  Oi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => es(e, n, o, i);
});
function na(e, t) {
  return new ta({
    type: "intersection",
    left: e,
    right: t
  });
}
const oa = /* @__PURE__ */ h("ZodTuple", (e, t) => {
  Ni.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => ts(e, n, o, i), e.rest = (n) => e.clone({
    ...e._zod.def,
    rest: n
  });
});
function hn(e, t, n) {
  const o = t instanceof A, i = o ? n : t, r = o ? t : null;
  return new oa({
    type: "tuple",
    items: e,
    rest: r,
    ...z(i)
  });
}
const It = /* @__PURE__ */ h("ZodRecord", (e, t) => {
  Ai.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => ns(e, n, o, i), e.keyType = t.keyType, e.valueType = t.valueType;
});
function ia(e, t, n) {
  return !t || !t._zod ? new It({
    type: "record",
    keyType: _(),
    valueType: e,
    ...z(t)
  }) : new It({
    type: "record",
    keyType: e,
    valueType: t,
    ...z(n)
  });
}
const Be = /* @__PURE__ */ h("ZodEnum", (e, t) => {
  ji.init(e, t), P.init(e, t), e._zod.processJSONSchema = (o, i, r) => Vr(e, o, i), e.enum = t.entries, e.options = Object.values(t.entries);
  const n = new Set(Object.keys(t.entries));
  e.extract = (o, i) => {
    const r = {};
    for (const s of o)
      if (n.has(s))
        r[s] = t.entries[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new Be({
      ...t,
      checks: [],
      ...z(i),
      entries: r
    });
  }, e.exclude = (o, i) => {
    const r = { ...t.entries };
    for (const s of o)
      if (n.has(s))
        delete r[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new Be({
      ...t,
      checks: [],
      ...z(i),
      entries: r
    });
  };
});
function p(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((o) => [o, o])) : e;
  return new Be({
    type: "enum",
    entries: n,
    ...z(t)
  });
}
const ra = /* @__PURE__ */ h("ZodLiteral", (e, t) => {
  Pi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Wr(e, n, o), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function v(e, t) {
  return new ra({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...z(t)
  });
}
const sa = /* @__PURE__ */ h("ZodTransform", (e, t) => {
  Di.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Kr(e, n), e._zod.parse = (n, o) => {
    if (o.direction === "backward")
      throw new Rt(e.constructor.name);
    n.addIssue = (r) => {
      var s, a, c;
      if (typeof r == "string")
        n.issues.push(ke(r, n.value, t));
      else {
        const u = r;
        u.fatal && (u.continue = !1), (s = u.code) != null || (u.code = "custom"), (a = u.input) != null || (u.input = n.value), (c = u.inst) != null || (u.inst = e), n.issues.push(ke(u));
      }
    };
    const i = t.transform(n.value, n);
    return i instanceof Promise ? i.then((r) => (n.value = r, n.fallback = !0, n)) : (n.value = i, n.fallback = !0, n);
  };
});
function aa(e) {
  return new sa({
    type: "transform",
    transform: e
  });
}
const fn = /* @__PURE__ */ h("ZodOptional", (e, t) => {
  nn.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => un(e, n, o, i), e.unwrap = () => e._zod.def.innerType;
});
function $t(e) {
  return new fn({
    type: "optional",
    innerType: e
  });
}
const ca = /* @__PURE__ */ h("ZodExactOptional", (e, t) => {
  Ri.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => un(e, n, o, i), e.unwrap = () => e._zod.def.innerType;
});
function ua(e) {
  return new ca({
    type: "optional",
    innerType: e
  });
}
const la = /* @__PURE__ */ h("ZodNullable", (e, t) => {
  Mi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => os(e, n, o, i), e.unwrap = () => e._zod.def.innerType;
});
function St(e) {
  return new la({
    type: "nullable",
    innerType: e
  });
}
const da = /* @__PURE__ */ h("ZodDefault", (e, t) => {
  Ci.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => rs(e, n, o, i), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function pa(e, t) {
  return new da({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Ut(t);
    }
  });
}
const ma = /* @__PURE__ */ h("ZodPrefault", (e, t) => {
  Ui.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => ss(e, n, o, i), e.unwrap = () => e._zod.def.innerType;
});
function ha(e, t) {
  return new ma({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Ut(t);
    }
  });
}
const gn = /* @__PURE__ */ h("ZodNonOptional", (e, t) => {
  Yi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => is(e, n, o, i), e.unwrap = () => e._zod.def.innerType;
});
function fa(e, t) {
  return new gn({
    type: "nonoptional",
    innerType: e,
    ...z(t)
  });
}
const ga = /* @__PURE__ */ h("ZodCatch", (e, t) => {
  qi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => as(e, n, o, i), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function ba(e, t) {
  return new ga({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
const ya = /* @__PURE__ */ h("ZodPipe", (e, t) => {
  Li.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => cs(e, n, o, i), e.in = t.in, e.out = t.out;
});
function Zt(e, t) {
  return new ya({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
const _a = /* @__PURE__ */ h("ZodReadonly", (e, t) => {
  Fi.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => us(e, n, o, i), e.unwrap = () => e._zod.def.innerType;
});
function va(e) {
  return new _a({
    type: "readonly",
    innerType: e
  });
}
const za = /* @__PURE__ */ h("ZodCustom", (e, t) => {
  Ji.init(e, t), P.init(e, t), e._zod.processJSONSchema = (n, o, i) => Gr(e, n);
});
function wa(e, t = {}) {
  return /* @__PURE__ */ Rr(za, e, t);
}
function ka(e, t) {
  return /* @__PURE__ */ Mr(e, t);
}
const D = ln({ offset: !0 }), B = (e) => D.refine((t) => Date.parse(t) % 1e3 === 0, e);
function q(e, t) {
  return e.refine((n) => new Set(n).size === n.length, t);
}
const xa = _().max(2e3).optional(), Z = _().trim().min(1).max(2e3), Ve = _().trim().min(1).max(64).optional().describe('Optional AI reading output language (e.g. "en", "zh-TW", "ja", "ko", "vi", or any language tag/name). Defaults to Simplified Chinese (zh-CN). / 可选 AI 解读输出语言，支持任意语言标签或名称，省略默认简体中文。'), S = { question: xa, currentTime: D.optional(), outputLanguage: Ve }, Te = l().int().min(Number.MIN_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER), Ye = d({
  year: l().int().min(1900).max(2200),
  month: l().int().min(1).max(12),
  day: l().int().min(1).max(31),
  hour: l().int().min(0).max(23),
  minute: l().int().min(0).max(59),
  second: l().int().min(0).max(59).optional(),
  timezone: l().min(-12).max(14).optional(),
  timeZoneId: _().trim().min(1).max(100).optional()
}).strict(), G = {
  topicId: _().optional().describe("主题 ID；需符合该术数的提示词目录。"),
  subtopicId: _().optional().describe("子主题 ID，需属于所选主题。"),
  scope: _().optional().describe("解读范围 ID，需符合该术数的提示词目录。"),
  includeClassics: x().optional()
}, ye = d({
  start: D.describe("含起点，必须携带 UTC 偏移，精度为整秒。"),
  end: D.describe("不含终点，必须携带 UTC 偏移，区间最长两小时。"),
  pillars: d({ year: _().length(2), month: _().length(2), day: _().length(2), hour: _().length(2) }).strict().optional().describe("可选的四柱来源；区间内所有盘面必须一致。")
}).strict().refine(({ start: e, end: t }) => {
  const n = Date.parse(e), o = Date.parse(t);
  return Number.isSafeInteger(n) && Number.isSafeInteger(o) && n % 1e3 === 0 && o % 1e3 === 0 && o > n && o - n <= 72e5;
}, "范围须为整秒、起点在前且不超过两小时的半开区间"), ie = d({
  year: l().int().min(1900).max(2100),
  month: l().int().min(1).max(12),
  day: l().int().min(1).max(31),
  clock: V("kind", [
    d({ kind: v("exact"), hour: l().int().min(0).max(23), minute: l().int().min(0).max(59), second: l().int().min(0).max(59) }).strict(),
    d({ kind: v("shichen"), index: l().int().min(0).max(12) }).strict().describe("当地民用钟表时辰，0 为 00:00–01:00，1 至 11 为 01:00–23:00 的两小时段，12 为 23:00–24:00。"),
    d({ kind: v("unknown") }).strict()
  ]),
  calendar: p(["solar", "lunar"]).optional(),
  leapMonth: x().optional(),
  timezone: l().min(-12).max(14).optional(),
  timeZoneId: _().trim().min(1).max(100).optional(),
  applyChinaDst: x().optional().describe("是否对 1986–1991 年中国历史夏令时期间的东八区钟表时间减 1 小时校正；与 timeZoneId 互斥。"),
  timeStandard: p(["civil", "true-solar"]).optional(),
  longitude: l().min(-180).max(180).optional()
}).strict().refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时须提供经度；民用时间不接受经度"), Ie = d({
  start: D.describe("范围起点，含；需带 UTC 偏移，精度为整秒。"),
  end: D.describe("范围终点，不含；需带 UTC 偏移，最长两小时。"),
  timezone: l().min(-12).max(14).optional(),
  timeZoneId: _().trim().min(1).max(100).optional(),
  timeStandard: p(["civil", "true-solar"]).optional(),
  longitude: l().min(-180).max(180).optional(),
  pillars: d({ year: _().length(2), month: _().length(2), day: _().length(2), hour: _().length(2) }).strict().optional().describe("可选四柱反推来源，仅用于标准北京时间；整个范围须与来源一致。")
}).strict().refine(({ start: e, end: t }) => {
  const n = Date.parse(e), o = Date.parse(t);
  return Number.isSafeInteger(n) && Number.isSafeInteger(o) && n % 1e3 === 0 && o % 1e3 === 0 && o > n && o - n <= 72e5;
}, "出生范围须为整秒、起点在前且不超过两小时的半开区间").refine((e) => e.timeZoneId === void 0 || e.timezone === void 0, "出生范围只能选择固定偏移或 IANA 时区").refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时须提供经度；民用时间不接受经度").refine((e) => !e.pillars || e.timeZoneId === void 0 && (e.timezone === void 0 || e.timezone === 8) && e.timeStandard !== "true-solar", "四柱反推来源仅支持标准北京时间"), Ia = d({
  ...S,
  query: V("kind", [
    d({
      kind: v("hexagram"),
      id: l().int().min(1).max(64).optional(),
      name: _().trim().min(1).max(12).optional(),
      line: l().int().min(1).max(6).optional().describe("仅返回指定爻位，从初爻到上爻依次为 1–6。")
    }).strict().refine((e) => e.id === void 0 != (e.name === void 0), "卦序与卦名须且只能提供一项。"),
    d({ kind: v("search"), text: _().trim().min(1).max(50), offset: l().int().min(0).max(64).optional(), limit: l().int().min(1).max(20).optional() }).strict(),
    d({
      kind: v("wings"),
      wing: _().trim().min(1).max(20).optional().describe("十翼篇名，如：文言传、系辞上传、系辞下传、说卦传、序卦传、杂卦传（亦支持简称如“文言”“说卦”）。"),
      chapter: _().trim().min(1).max(20).optional().describe("章节名，如：乾文言、坤文言、第一章、上经、全篇。"),
      trigram: _().trim().min(1).max(8).optional().describe("八卦名，如：乾、坤、震、巽、坎、离、艮、兑。"),
      text: _().trim().min(1).max(50).optional().describe("按十翼原文关键词检索。"),
      offset: l().int().min(0).max(100).optional(),
      limit: l().int().min(1).max(50).optional()
    }).strict()
  ])
}).strict().describe("查询周易六十四卦的卦辞、彖辞、大象、爻辞、小象与乾坤用辞，按原文检索，或检索《文言》《系辞》《说卦》《序卦》《杂卦》十翼原文。"), $a = d({
  ...S,
  calendar: V("kind", [
    d({ kind: v("solar-term"), year: l().int().min(1900).max(2200), index: l().int().min(0).max(23).optional().describe("单个节气索引；0 是序列起点冬至，通常位于上一公历年。省略时返回公历年份的 24 个节气。") }).strict().refine((e) => e.index !== void 0 || e.year <= 2199, "全年节气仅支持 1900 至 2199 年。"),
    d({ kind: v("moon-phase"), at: B("月相时刻须精确到整秒。") }).strict(),
    d({ kind: v("time-scales"), time: Ye.refine((e) => e.timezone !== void 0 || e.timeZoneId !== void 0, "时间尺度须提供固定时区或 IANA 时区。") }).strict(),
    d({ kind: v("true-solar"), birth: Ye.extend({ calendar: p(["solar", "lunar"]).optional(), leapMonth: x().optional() }).strict(), longitude: l().min(-180).max(180) }).strict(),
    d({ kind: v("solar-illumination"), time: Ye.refine((e) => e.timezone !== void 0 || e.timeZoneId !== void 0, "太阳光照须提供固定时区或 IANA 时区。"), latitude: l().min(-90).max(90), longitude: l().min(-180).max(180) }).strict()
  ])
}).strict().describe("历法与天文资料：节气、月相、时间尺度、真太阳时和太阳光照。"), Sa = d({
  ...S,
  question: Z,
  type: p(["bazi", "ziwei", "bazi-ziwei", "astrolabe", "qizheng"]).describe("按同一即时起盘，结果不代表个人出生盘。"),
  at: B("起盘时刻须精确到整秒。").optional().describe("不填则采用调用当刻的整秒。"),
  timeStandard: p(["beijing", "true-solar"]).optional(),
  observer: d({
    longitude: l().min(-180).max(180),
    latitude: l().min(-90).max(90).optional(),
    timezone: l().min(-12).max(14).optional(),
    timeZoneId: _().trim().min(1).max(100).optional(),
    locationName: _().trim().min(1).max(100).optional()
  }).strict().refine((e) => e.timezone !== void 0 || e.timeZoneId !== void 0, "观测地点须提供固定时区或 IANA 时区。").optional(),
  ziweiAlgorithm: p(["default", "zhongzhou", "beipai"]).optional()
}).strict().refine((e) => e.timeStandard !== "true-solar" || !!e.observer, "真太阳时须提供观测地点。").refine((e) => {
  var t;
  return !["astrolabe", "qizheng"].includes(e.type) || ((t = e.observer) == null ? void 0 : t.latitude) !== void 0;
}, "西洋星盘和七政四余即时盘须提供观测地点的经纬度与时区。").refine((e) => e.ziweiAlgorithm === void 0 || ["ziwei", "bazi-ziwei"].includes(e.type), "排星算法仅适用于紫微即时盘。").describe("即时起盘：按当前或指定时刻计算，不是个人出生盘。"), Za = d({
  ...S,
  question: Z,
  value: _().min(1).max(64).describe("号码或数字字母串；保留未参与运算的标记。"),
  purpose: p(["phone", "plate", "general"]).optional().describe("手机号、车牌或一般编号；默认一般编号。"),
  prompt: d({ topicId: v("general").optional(), subtopicId: v("number-energy").optional(), scope: v("custom").optional() }).strict().optional()
}).strict().describe("数字能量：后天卦数、八宅变卦、夹数和八十数理，作为传统民俗取象。"), Ta = d({
  ...S,
  pillars: d({ year: _().trim().length(2), month: _().trim().length(2), day: _().trim().length(2), hour: _().trim().length(2) }).strict().describe("完整年、月、日、时四柱；须符合五虎遁与五鼠遁。"),
  startYear: l().int().min(1).max(2100).describe("查询的公历起始年，包含。"),
  endYear: l().int().min(1).max(2100).describe("查询的公历结束年，包含。"),
  longitude: l().min(-180).max(180).optional().describe("可选出生地经度（东正西负）；提供时按真太阳时反推对应的北京时间范围。"),
  applyChinaDst: x().optional().describe("可选标注 1986–1991 年中国历史夏令时期间对应的拨快 1 小时民用钟表范围。")
}).strict().refine((e) => e.startYear <= e.endYear, "起始年不能晚于结束年").describe("从四柱反推公历候选时间范围；默认按标准北京时间和 23 点换日，可选按出生地经度真太阳时反推或标注中国历史夏令时。"), Ea = d({
  ...S,
  question: Z,
  query: V("kind", [
    d({ kind: v("text"), text: _().trim().min(1).refine((e) => [...e].length <= 20 && [...e].every((t) => new RegExp("\\p{Script=Han}", "u").test(t)), "请输入 1 至 20 个汉字"), includeReferences: x().optional().describe("是否加载收录的康熙字典原文；默认加载。") }).strict(),
    d({ kind: v("search"), strokes: l().int().min(1).max(64).optional(), strokesMin: l().int().min(1).max(64).optional(), strokesMax: l().int().min(1).max(64).optional(), wuxing: p(["金", "木", "水", "火", "土"]).optional(), radical: _().trim().min(1).max(8).optional(), pinyin: _().trim().min(1).max(20).optional(), commonOnly: x().optional(), offset: l().int().min(0).max(1e4).optional(), limit: l().int().min(1).max(100).optional() }).strict()
  ])
}).strict().describe("查询汉字字形、笔画、释义和收录的字典原文，或按笔画、五行及拼音筛选。"), bn = q(I(p(["金", "木", "水", "火", "土"])).max(5), "五行不能重复"), yn = ie.optional().describe("可选出生资料；缺失时辰须明确标为 unknown，结果保留条件候选。"), Oa = d({
  ...S,
  question: Z,
  fullName: _().trim().min(2).max(8),
  surnameLength: he([v(1), v(2)]).optional(),
  preferredElements: bn.optional(),
  birth: yn,
  birthRange: Ie.optional(),
  prompt: d({ topicId: v("general").optional(), subtopicId: v("name-analysis").optional(), scope: p(["natal", "event", "custom"]).optional() }).strict().optional()
}).strict().refine((e) => !e.birth || !e.birthRange, "出生资料与出生范围不能同时提供").describe("姓名字形、五格三才和数理分析；可结合用户指定五行或出生资料。"), Na = d({
  ...S,
  question: Z,
  surname: _().trim().min(1).max(4),
  gender: p(["male", "female", "general"]).optional(),
  givenNameLength: he([v(1), v(2)]).optional(),
  preferredElements: bn.optional(),
  preferredCharacters: _().trim().max(100).optional(),
  forbiddenCharacters: _().trim().max(100).optional(),
  generationCharacter: _().trim().max(2).optional(),
  generationPosition: p(["first", "second"]).optional(),
  limit: l().int().min(1).max(50).optional(),
  birth: yn,
  birthRange: Ie.optional(),
  prompt: d({ topicId: v("general").optional(), subtopicId: v("naming").optional(), scope: p(["natal", "event", "custom"]).optional() }).strict().optional()
}).strict().refine((e) => !e.birth || !e.birthRange, "出生资料与出生范围不能同时提供").describe("依姓氏、偏好、忌用字和辈分字生成候选，并计算五格与三才。"), Aa = [
  "general",
  "recent",
  "career",
  "job-change",
  "startup-partnership",
  "investment-partnership",
  "wealth",
  "marriage",
  "relationship",
  "relationship-push",
  "relationship-decision",
  "reconciliation-decision",
  "children",
  "family",
  "home-move",
  "settle-relocate",
  "social",
  "emotion",
  "health",
  "parents",
  "study",
  "study-advance",
  "exam-landing",
  "growth",
  "talent"
], ja = {
  general: { label: "综合", focus: "月令、四柱、根气、十神及实际列出的干支关系", task: "先梳理主要依据及相互制约，再回答用户最关心的问题。" },
  recent: { label: "近期", focus: "已提供的实际岁运层级与原局关系", task: "说明资料覆盖的时段，与现实中的计划和期限逐项对应。" },
  career: { label: "事业", focus: "月令、官杀、印星、食伤及柱间关系", task: "结合具体工作职责、资源和发展选择，说明可核对的职业条件。" },
  "job-change": { label: "换工作", focus: "官杀、印星、月柱及已列冲合", task: "比较留任和转换选择的条件、代价和需要确认的信息。" },
  "startup-partnership": { label: "创业合作", focus: "财星、官杀、比劫与已列柱间关系", task: "围绕职责分工、资源、合作边界和现金流分析。" },
  "investment-partnership": { label: "投资合作", focus: "财星、比劫及已列合冲刑害", task: "结合出资、风险承担、退出机制与信息缺口分析。" },
  wealth: { label: "财运", focus: "财星、食伤、比劫及其透藏", task: "将传统财星取象与现实收入、支出、负债和风险承受能力分开。" },
  marriage: { label: "婚恋", focus: "日支及相关十神、已列合冲刑害", task: "结合双方实际相处方式讨论婚恋主题，不推断对方意图。" },
  relationship: { label: "关系", focus: "日支及相关十神、已列合冲刑害", task: "结合已知互动、需求和边界讨论关系问题。" },
  "relationship-push": { label: "关系推进", focus: "日支、相关十神和已列合冲", task: "讨论沟通、节奏、双方意愿与需要核实的条件。" },
  "relationship-decision": { label: "关系去留", focus: "日支与实际列出的关系结构", task: "比较不同选择的现实条件、边界与需补充确认的现实信息。" },
  "reconciliation-decision": { label: "复合判断", focus: "日支及已列合冲刑害", task: "围绕分歧原因、双方意愿与实际改变分析，不预设复合结果。" },
  children: { label: "子女", focus: "时柱、食伤及相关十神", task: "结合亲子关系和已知家庭情况讨论；时柱不确定时分别说明候选差异。" },
  family: { label: "家庭与六亲", focus: "年柱、月柱、时柱、六亲十神及柱间关系", task: "结合家庭成员的实际互动与居住情况分析。" },
  "home-move": { label: "搬家置业", focus: "日支及已列干支关系", task: "将居住需要、成本、期限和现实条件与传统取象分开讨论。" },
  "settle-relocate": { label: "定居换城", focus: "日支和已列干支关系", task: "比较地点选择、工作、家庭和生活成本等条件。" },
  social: { label: "人际", focus: "比劫、食伤及已列柱间关系", task: "联系沟通方式、合作边界及具体人际情境。" },
  emotion: { label: "情绪", focus: "月令、印星、食伤及已列透藏", task: "结合用户描述的压力、作息和支持资源，避免把传统取象当作诊断。" },
  health: { label: "健康", focus: "月令、根气及已列刑冲", task: "只说明传统五行取象，并与症状、检查和作息区分；疾病判断依据医学评估。" },
  parents: { label: "父母", focus: "年柱、月柱、印星及财星", task: "结合已知的家庭互动讨论，避免推断父母的具体状况。" },
  study: { label: "学业", focus: "印星、食伤及官杀的透藏", task: "结合学习目标、时间安排和已有成绩分析。" },
  "study-advance": { label: "考证进修", focus: "印星、食伤及官杀的透藏", task: "结合课程、备考时间、成本和目标资格分析。" },
  "exam-landing": { label: "考试上岸", focus: "印星、食伤及官杀的透藏", task: "结合考试要求、成绩和备考条件分析，不断言录取结果。" },
  growth: { label: "成长", focus: "日主、月令、根气和柱间关系", task: "结合当前目标和实际资源讨论可复盘的成长方向。" },
  talent: { label: "天赋", focus: "日主、食伤、印星及其透藏", task: "将传统能力取象与实际经验、兴趣和训练条件分开讨论。" }
}, _n = ["ziping", "mangpai", "xinpai", "tiaohou", "geju"], Tt = {
  ziping: { label: "子平派", task: "从月令、透干、根气、格局成败与用神权衡入手，结合所列模型结论说明主次依据与岁运切换条件。" },
  mangpai: { label: "盲派", task: "从四柱宾主宫位、体用十神与柱间合冲穿墓库做功路径切入；仅把所列关系视为做功依据，做功效率与反制需结合岁运核实。" },
  xinpai: { label: "新派", task: "从月令、五行紧贴作用、旬空落支与天干虚实（百神论）观察原局与岁运层级，并对照扶抑喜忌给出明确作用方向。" },
  tiaohou: { label: "调候派", task: "以《穷通宝鉴》寒暖燥湿为先，优先核对月令节气气候与调候用神是否透藏得力。" },
  geju: { label: "古法格局派", task: "以《子平真诠》月令立格、司权透干及相神救应为主线，区分顺用逆用与成败制化。" }
};
function Yc(e) {
  var o, i;
  const t = ja[(o = e == null ? void 0 : e.topic) != null ? o : "general"], n = [...new Set((i = e == null ? void 0 : e.schools) != null ? i : [])].map((r) => `${Tt[r].label}：${Tt[r].task}`);
  return [
    `【主题：${t.label}】
核对重点：${t.focus}。${t.task}`,
    n.length ? `【解读口径】
${n.join(`
`)}
不同口径各自说明依据和差异。` : "",
    "只使用本次列出的盘面和时间层级；未列前提或限定的项目明示边界，不虚构结果。"
  ].filter(Boolean).join(`

`);
}
const vn = d({
  topicId: p(["general", "relationship", "career", "wealth", "health", "family", "academic", "timing"]).optional(),
  subtopicId: _().trim().min(1).max(50).optional(),
  scope: p(["natal", "full", "yearly", "monthly", "daily"]).optional(),
  eventDetail: p(["summary", "full"]).optional(),
  schools: q(I(p(["guolao", "qintang"])).max(2), "解读流派不得重复。").optional(),
  includeClassics: x().optional(),
  includeStarMeanings: x().optional().describe("附加项目整理的十一曜传统取象参考；未经古籍原文校核。")
}).strict().optional(), zn = d({
  year: l().int().min(1900).max(2200),
  month: l().int().min(1).max(12),
  day: l().int().min(1).max(31),
  hour: l().int().min(0).max(23),
  minute: l().int().min(0).max(59),
  second: l().int().min(0).max(59).optional(),
  latitude: l().min(-90).max(90),
  longitude: l().min(-180).max(180),
  timezone: l().min(-12).max(14).optional(),
  timeZoneId: _().trim().min(1).max(100).optional(),
  timeStandard: p(["civil", "true-solar"]).optional()
}).strict().refine((e) => e.timezone !== void 0 || e.timeZoneId !== void 0, "需要明确固定时区或 IANA 时区。"), wn = V("kind", [
  d({ kind: v("year"), year: l().int().min(1900).max(2200) }).strict().describe("年度取立春交节瞬时。"),
  d({ kind: v("month"), year: l().int().min(1900).max(2200), month: l().int().min(1).max(12) }).strict().describe("月度取当地 15 日正午。"),
  d({
    kind: v("day"),
    year: l().int().min(1900).max(2200),
    month: l().int().min(1).max(12),
    day: l().int().min(1).max(31),
    clock: d({ hour: l().int().min(0).max(23), minute: l().int().min(0).max(59), second: l().int().min(0).max(59).optional() }).strict().optional(),
    timezone: l().min(-12).max(14).optional().describe("仅 IANA 时区存在回拨歧义时用于选择流曜时刻的偏移。")
  }).strict().describe("日度默认当地正午，可显式指定时分秒。"),
  d({ kind: v("instant"), at: B("流曜时刻须为整秒") }).strict()
]), kn = d({
  mingGongMethod: p(["mao-palace", "ascendant"]).optional().describe("命宫推算口径：默认 mao-palace（传统太阳加生时顺数至卯安命）；ascendant 为按出生地地平真上升点（ASC）定命宫与命度。"),
  nodeModel: p(["true", "mean"]).optional().describe("罗睺/计都交点模型：默认 true（真月交点）；mean 为 Moshier 平均月交点。")
}).strict().optional(), xn = d({
  ...S,
  question: Z,
  birth: zn,
  gender: p(["male", "female"]).optional().describe("与 flow 同时提供时计算小限与年分；缺少时仅计算流曜。"),
  flow: wn.optional(),
  periodEvents: x().optional().describe("选择流曜时可启用周期事件扫描；年度开销较高。"),
  options: kn,
  prompt: vn
}).strict().refine((e) => !e.gender || !!e.flow, "性别用于行限，须同时提供 flow。").refine((e) => !e.periodEvents || !!e.flow, "周期事件需要提供流曜时点。").refine((e) => {
  var t;
  return ((t = e.flow) == null ? void 0 : t.kind) !== "day" || e.flow.timezone === void 0 || !!e.birth.timeZoneId;
}, "流曜 timezone 仅用于选择 IANA 时区回拨时刻。").describe("七政四余预览：本命、指定时点流曜、行限及可选周期事件。"), Pa = d({
  ...S,
  question: Z,
  birth: zn,
  gender: xn.shape.gender,
  flow: wn.optional().describe("可选指定流曜时点；逐秒比较本命候选对应的流曜与行限。"),
  periodEvents: x().optional().describe("逐候选扫描流曜周期事件，计算量较大；启用时每页默认 1 秒，最多 4 秒。"),
  options: kn,
  range: d({
    start: B("起点须为整秒。"),
    end: B("终点须为整秒，不包含终点。"),
    cursor: l().int().min(0).optional().describe("从起点开始的秒数；使用上一页 nextCursor 续取。"),
    pageSize: l().int().min(1).max(30).optional().describe("每页计算的秒数；通常默认 30，启用周期事件时默认 1、最多 4。")
  }).strict(),
  prompt: vn
}).strict().refine((e) => !e.gender || !!e.flow, "性别用于行限，须同时提供 flow。").refine((e) => !e.periodEvents || !!e.flow, "周期事件需要提供流曜时点。").refine((e) => {
  var t;
  return !e.periodEvents || ((t = e.range.pageSize) != null ? t : 1) <= 4;
}, "周期事件扫描每页最多 4 秒。").refine((e) => {
  var t;
  return ((t = e.flow) == null ? void 0 : t.kind) !== "day" || e.flow.timezone === void 0 || !!e.birth.timeZoneId;
}, "流曜 timezone 仅用于选择 IANA 时区回拨时刻。").describe("七政四余出生范围：逐秒分页比较本命和指定时点流曜，终点不含，最多两小时。"), Ee = _().regex(/^\d{4}-\d{2}-\d{2}$/, "日期格式须为 YYYY-MM-DD。"), In = he([
  d({
    startDate: Ee.describe("流日起始日期（YYYY-MM-DD）。"),
    endDate: Ee.describe("流日结束日期（YYYY-MM-DD），单次最多 31 天。")
  }).strict(),
  d({
    preset: v("week"),
    anchorDate: Ee.optional().describe("整周流日起始日（YYYY-MM-DD，省略时默认从今天起算7天）。")
  }).strict(),
  d({
    preset: v("month"),
    year: l().int().min(1900).max(2100).optional().describe("整月流日年份（省略时取 anchorDate 或当前年）。"),
    month: l().int().min(1).max(12).optional().describe("整月流日月份 1–12（省略时取 anchorDate 或当前月）。"),
    anchorDate: Ee.optional().describe("整月流日锚定日期（YYYY-MM-DD）。")
  }).strict()
]).describe("可选手动流日区间：支持自定义 1–31 天（startDate/endDate）、整周 7 天（preset: week）或整月 28–31 天（preset: month）。"), Da = p(["life", "destiny", "relationship", "relationship-push", "relationship-decision", "children", "career-wealth", "job-change", "startup-partnership", "investment-partnership", "recent", "family", "home-move", "settle-relocate", "social", "emotion", "health", "study", "study-advance", "exam-landing", "reconciliation-decision", "growth", "talent", "chat"]), $n = q(I(p(["sanhe", "feixing", "sihua", "zhongzhou"])).max(4), "解读流派不得重复。"), de = d({
  ...S,
  question: Z,
  birth: ie,
  gender: p(["male", "female"]),
  referenceTime: D.optional().describe("运限参考瞬时；按出生地时区转换为当地日期与时辰。"),
  includeTimeline: x().optional().describe("是否附带十二大限时间线；默认 false。"),
  dailyRange: In.optional(),
  rules: d({
    algorithm: p(["default", "zhongzhou", "beipai"]).optional().describe("安星流派：default 为通行全书版，zhongzhou 为中州派，beipai 为北派飞星精简。"),
    mutagenSchool: p(["default", "zhongzhou", "quanshu", "tianfu"]).optional().describe("四化口诀流派：default 为通行/飞星主流，zhongzhou 为中州派（庚阳武同相），quanshu 为《全书》古法，tianfu 为天府化科派。"),
    fixLeap: x().optional(),
    leapMonthMode: p(["split-15", "same", "next"]).optional().describe("闰月折算口径：split-15 为十五日前按本月、后按下月（默认），same 为沿用本月，next 为闰月全按次月处理。"),
    plateType: p(["heaven", "earth", "human"]).optional().describe("天地人三盘：heaven 为天盘（命宫立极，默认），earth 为地盘（身宫立极），human 为人盘（福德宫立极）。"),
    tianmaMode: p(["year", "month"]).optional().describe("天马起法：year 为按生年地支起年马（默认），month 为按生月地支起月马。"),
    yearDivide: p(["normal", "exact"]).optional(),
    horoscopeDivide: p(["normal", "exact"]).optional(),
    ageDivide: p(["normal", "birthday"]).optional().describe("虚岁/小限年龄分界口径：normal 为按农历新年换岁（默认），birthday 为按公历出生日换岁。"),
    dayDivide: p(["current", "forward"]).optional()
  }).strict().optional(),
  prompt: d({
    scope: p(["origin", "full", "decadal", "yearly", "monthly", "daily", "hourly", "age"]).optional(),
    topic: Da.optional(),
    schools: $n.optional(),
    includeClassics: x().optional(),
    candidateIndex: l().int().min(0).max(200).optional().describe("出生时间不确定时选择一个候选，省略时比较全部候选。")
  }).strict().optional()
}).strict().refine((e) => {
  var t;
  return !((t = e.prompt) != null && t.scope) || e.prompt.scope === "origin" || !!e.referenceTime;
}, "选择运限层级必须提供 referenceTime。").refine((e) => {
  var t;
  return e.birth.clock.kind !== "exact" || ((t = e.prompt) == null ? void 0 : t.candidateIndex) === void 0;
}, "精确出生不接受候选索引。").describe("独立紫微预览：精确或不确定出生、本命十二宫、星曜四化和指定瞬时运限。"), Et = d({
  name: _().trim().min(1).max(100).optional(),
  birth: de.shape.birth,
  gender: de.shape.gender,
  rules: de.shape.rules,
  candidateIndex: l().int().min(0).max(200).optional().describe("可选：聚焦出生时段候选；精确出生不接受。")
}).strict().refine((e) => e.birth.clock.kind !== "exact" || e.candidateIndex === void 0, "精确出生不接受候选索引。"), Sn = d({
  startYear: l().int().min(1900).max(2100),
  endYear: l().int().min(1900).max(2100)
}).strict().refine((e) => e.endYear >= e.startYear && e.endYear - e.startYear <= 9, "流年同步范围须在 1 至 10 年之间。"), Ra = d({
  ...S,
  question: Z,
  person1: Et,
  person2: Et,
  relationship: p(["marriage", "career", "friendship", "children", "parents", "siblings"]).optional(),
  referenceTime: D.optional().describe("运限合参参考瞬时；按双方出生地时区转换为当地日期与时辰。"),
  syncYears: Sn.optional().describe("可选双人多年流年与大限同步对比（最多 10 年）；须选定双方出生盘。"),
  compareCandidates: x().optional().describe("比较全部出生候选组合；一方未指定候选时默认启用。"),
  comparisonPage: d({ offset: l().int().min(0).optional(), limit: l().int().min(1).max(200).optional() }).strict().optional().describe("候选变化事实分页；默认从 0 开始，每页 100 条。"),
  prompt: d({ schools: $n.optional(), detailMode: p(["compact", "full"]).optional(), includeClassics: x().optional() }).strict().optional()
}).strict().refine((e) => e.compareCandidates !== !1 || [e.person1, e.person2].every((t) => t.birth.clock.kind === "exact" || t.candidateIndex !== void 0), "不比较全部候选时，每位出生时间不确定的人须指定 candidateIndex。").refine((e) => e.compareCandidates !== !1 || e.comparisonPage === void 0, "关闭候选比较时不能提供比较分页。").describe("独立紫微双盘：双方同支宫位、生年四化跨盘定位与出生候选组合比较。"), Ma = d({
  ...S,
  question: Z,
  birth: ie,
  gender: p(["male", "female"]),
  referenceTime: B("运限参考时刻须为整秒。").optional(),
  ziweiRules: de.shape.rules,
  prompt: d({
    topic: p(["overview", "character", "career", "wealth", "relationships", "family", "wellbeing", "mobility", "inner-world", "timing"]).optional(),
    detailLevel: p(["concise", "standard", "professional"]).optional(),
    baziSchools: q(I(p(["ziping", "mangpai", "xinpai", "tiaohou", "geju"])).max(5), "八字流派不得重复。").optional(),
    ziweiSchools: q(I(p(["sanhe", "feixing", "sihua", "zhongzhou"])).max(4), "紫微流派不得重复。").optional(),
    includeClassics: x().optional(),
    candidateIndex: l().int().min(0).max(200).optional().describe("出生时段不确定时聚焦一个八字、紫微时间交集候选。")
  }).strict().optional()
}).strict().refine((e) => {
  var t;
  return e.birth.clock.kind !== "exact" || ((t = e.prompt) == null ? void 0 : t.candidateIndex) === void 0;
}, "精确出生不接受候选索引。").describe("独立八字紫微合参：共用出生瞬时，未知时辰按两套分段的真实时间交集匹配。"), Ca = d({
  name: _().max(100).optional(),
  gender: p(["male", "female"]).optional(),
  year: l().int(),
  month: l().int().min(1).max(12),
  day: l().int().min(1).max(31),
  hour: l().int().min(0).max(23),
  minute: l().int().min(0).max(59),
  second: l().int().min(0).max(59).optional(),
  latitude: l().min(-90).max(90),
  longitude: l().min(-180).max(180),
  timezone: l().min(-12).max(14).optional(),
  timeZoneId: _().min(1).optional(),
  locationName: _().max(200).optional(),
  useTrueSolarTime: x().optional(),
  coordinateAccuracy: p(["user-provided", "administrative-center", "province-approximation", "mixed"]).optional()
}).strict().refine((e) => e.timezone !== void 0 || e.timeZoneId !== void 0, "需要提供时区偏移或 IANA 时区名"), Zn = I(p(["modern", "traditional", "hellenistic", "timing"])).max(4).optional(), Ua = p(["life", "career", "job-change", "startup-partnership", "investment-partnership", "wealth", "relationship", "relationship-push", "relationship-decision", "reconciliation-decision", "marriage", "children", "family", "home-move", "settle-relocate", "social", "emotion", "growth", "talent", "health", "study", "study-advance", "exam-landing", "recent", "chat"]), Tn = p(["placidus", "whole_sign", "equal", "koch", "porphyry", "regiomontanus", "campanus", "alcabitius", "morinus", "meridian", "polich_page", "vehlow"]), se = d({
  ...S,
  question: Z,
  birth: Ca.refine((e) => e.year >= 1900 && e.year <= 2100, "本命预览支持 1900 至 2100 年。"),
  options: d({ houseSystem: Tn.optional(), includeAsteroids: x().optional() }).strict().optional(),
  flow: d({
    reference: V("kind", [
      d({ kind: v("instant"), at: B("参考时刻须精确到秒。") }).strict(),
      d({ kind: v("year"), year: l().int().min(1900).max(2100) }).strict(),
      d({ kind: v("month"), year: l().int().min(1900).max(2100), month: l().int().min(1).max(12) }).strict(),
      d({ kind: v("day"), year: l().int().min(1900).max(2100), month: l().int().min(1).max(12), day: l().int().min(1).max(31) }).strict()
    ]),
    techniques: q(I(p(["transit", "solar-return", "secondary", "solar-arc"])).min(1).max(4), "推运方法不能重复。").optional(),
    solarReturnLocation: d({ latitude: l().min(-90).max(90), longitude: l().min(-180).max(180) }).strict().optional().describe("返照盘使用的地点经纬度；省略时使用出生地。仅影响返照盘宫位，不改变返照瞬时。"),
    period: d({
      start: B("周期起点须精确到秒。"),
      end: B("周期终点须精确到秒，不含终点。"),
      cursor: B("续取游标须精确到秒。").optional(),
      pageDays: l().int().min(1).max(7).optional().describe("每页最多 7 个 UTC 日；用 nextCursor 续取。"),
      kinds: q(I(p(["transit_aspect", "sky_aspect", "station", "sign_ingress", "house_ingress", "moon_phase", "eclipse"])).min(1).max(7), "事件类型不能重复。").optional(),
      bodies: q(I(p(["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "true_node"])).min(1).max(11), "流运行星不能重复。").optional()
    }).strict().optional().describe("可选周期扫描，半开窗口最多 370 日，每页最多 7 日。")
  }).strict().refine((e) => !e.solarReturnLocation || !e.techniques || e.techniques.includes("solar-return"), "返照地点仅适用于选择太阳返照的推运。").optional(),
  prompt: d({ topic: Ua.optional(), schools: Zn, eventDetail: p(["summary", "full"]).optional(), includeClassics: x().optional() }).strict().optional()
}).strict().describe("独立西洋星盘预览：本命与指定参考时点的行运、返照、次限和太阳弧。"), Ya = d({
  ...S,
  question: Z,
  birth: se.shape.birth,
  options: se.shape.options,
  flow: se.shape.flow,
  prompt: se.shape.prompt,
  range: d({
    start: B("范围起点须精确到秒。"),
    end: B("范围终点须精确到秒，不含终点。"),
    cursor: l().int().min(0).optional().describe("从起点算起的秒数，使用返回的 nextCursor。"),
    pageSize: l().int().min(1).max(20).optional().describe("本命每页最多 20 秒；推运最多 2 秒，周期事件最多 1 秒。")
  }).strict()
}).strict().refine((e) => {
  var t;
  return !e.flow || ((t = e.range.pageSize) != null ? t : 1) <= 2;
}, "出生范围附加推运时每页最多 2 秒。").refine((e) => {
  var t, n;
  return !((t = e.flow) != null && t.period) || ((n = e.range.pageSize) != null ? n : 1) === 1;
}, "出生范围附加周期事件时每页只能计算 1 秒。").refine((e) => {
  var t;
  return !((t = e.flow) != null && t.period) || e.flow.period.pageDays === 1;
}, "出生范围附加周期事件时，period.pageDays 须为 1。").describe("西洋星盘出生范围逐秒分页；连续变化与离散分支分开记录。"), qa = p(["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto", "chiron", "ceres", "pallas", "juno", "vesta", "true_node", "south_node", "true_lilith", "fortune", "spirit", "asc", "mc", "desc", "ic"]), La = d({
  ...S,
  question: Z,
  person1: se.shape.birth,
  person2: se.shape.birth,
  referenceTime: B("推运参考时刻须精确到秒。").optional().describe("可选双人行运参考时刻；提供时计算该时刻流年天象（Transit）并分别比对双方本命计算点。"),
  syncYears: Sn.optional().describe("可选双人多年外行星行运同步对比（最多 10 年）。"),
  options: d({
    houseSystem: Tn.optional(),
    points: q(I(qa).min(1).max(24), "计算点不能重复。").optional(),
    aspectOrbs: d({ conjunction: l().positive().max(15).optional(), sextile: l().positive().max(15).optional(), square: l().positive().max(15).optional(), trine: l().positive().max(15).optional(), opposition: l().positive().max(15).optional() }).strict().optional(),
    includeHouseOverlays: x().optional(),
    includeComposite: x().optional().describe("是否计算双方最短圆弧中点组合盘（Composite Chart）及组合盘内部相位；默认开启。"),
    maxAspects: l().int().min(1).max(200).optional()
  }).strict().optional(),
  prompt: d({ schools: Zn, includeClassics: x().optional() }).strict().optional()
}).strict().describe("独立西洋双盘：五种跨盘相位、双向落宫、传统入庙互溶与接纳、组合中点盘及可选双人行运合参。"), Fa = d({
  ...S,
  question: Z,
  birth: ie.optional(),
  birthRange: Ie.optional().describe("出生时间半开范围，最长两小时；可直接使用四柱反推结果。"),
  gender: p(["male", "female"]).optional().describe("提供精确出生时分秒及性别时计算大运；元辰神煞需提供性别。"),
  referenceTime: D.optional().describe("整秒运限参考时刻；须有性别与精确出生时间。"),
  timelineYear: l().int().min(1900).max(2199).optional().describe("可选按立春年查询一年的流月与大运；须提供性别和精确出生时间。"),
  dailyRange: In.optional(),
  rules: d({
    yearBoundary: p(["lichun", "lunar-new-year", "dongzhi"]).optional().describe("年柱换年口径：默认 lichun（立春换年）；lunar-new-year 为正月初一；dongzhi 为冬至换年。"),
    ziHourMode: p(["23:00", "split-zi"]).optional().describe("早晚子时换日口径：默认 23:00（23点换次日日柱）；split-zi 为分早晚子时（23–24点晚子保留当日日柱，时干按五鼠遁）。"),
    nightZiStemMode: p(["next-day", "current-day"]).optional().describe("晚子时（23–24点）五鼠遁起时干口径：默认 next-day（按次日日干）；current-day 为按当日日干起时干。"),
    solarTermMode: p(["exact-instant", "civil-day"]).optional().describe("节气历法口径：默认 exact-instant（定气交节精确瞬时）；civil-day 为交节当日整日换月。"),
    patternMode: p(["standard", "main-qi-first", "special-first"]).optional().describe("格局取法口径：默认 standard（先特殊格后普通格）；main-qi-first 为月令本气优先；special-first 为外格优先。"),
    includeExtraPalaces: x().optional().describe("是否计算八字命宫、身宫、胎元与胎息（默认开启）。"),
    mingGongMethod: p(["traditional", "solar-position"]).optional().describe("命宫推算口径：默认 traditional（卯宫安命）；solar-position 为按太阳过宫校正。"),
    kongWangMode: p(["day", "day-and-year"]).optional().describe("旬空查法：默认 day（仅以日柱查旬空）；day-and-year 为年日互换兼查年柱旬空。"),
    fortuneRule: p(["exact-3days", "round-day"]).optional().describe("大运起运折算口径：默认 exact-3days（按交节时差精确到分秒折算）；round-day 为按整日取整折算（三日一年，不计余时）。"),
    yangRenMode: p(["all-stems", "yang-only", "all-stems-guandai"]).optional().describe("羊刃查法口径：默认 all-stems（十干皆按阳顺阴逆帝旺位取刃）；yang-only 为子平正统五阳干有刃、五阴干无刃；all-stems-guandai 为五阴干顺取冠带位（辰未戌丑）。"),
    shenshaBaseMode: p(["year-and-day", "day-only", "year-only"]).optional().describe("神煞起例基准柱：默认 year-and-day（年柱与日柱同查贵人及三合神煞）；day-only 为子平重日主（仅以日柱查）；year-only 为古法重年命（仅以年柱查）。"),
    xueTangMode: p(["nayin", "stem-changsheng", "zheng-xuetang", "nayin-and-stem"]).optional().describe("学堂与词馆查法：默认 nayin（按年柱纳音五行查长生/临官地支）；stem-changsheng 为十天干十二长生查法（含丁酉学堂）；zheng-xuetang 为《三命通会》正学堂/正词馆（干支同见、纳音同五行）；nayin-and-stem 为纳音与天干长生双查。"),
    tianYiMode: p(["standard", "classical-geng-yinwu"]).optional().describe("天乙贵人口诀：默认 standard（甲戊庚牛羊、六辛逢马虎）；classical-geng-yinwu 为古诀（甲戊兼牛羊、庚辛逢马虎）。"),
    tianGuanMode: p(["standard", "jingji-variant"]).optional().describe("天官贵人口诀：默认 standard（《三命通会》五虎遁正官位：丁寅戊卯己戌）；jingji-variant 为《五行精纪》别本口诀（丁酉戊丑己戌）。"),
    hongYanMode: p(["standard", "yi-shen", "year-and-day"]).optional().describe("红艳煞查法：默认 standard（甲乙皆午，仅查日干）；yi-shen 为古诀甲午乙申（仅查日干）；year-and-day 为按主流表年干日干同查。"),
    tongZiMode: p(["standard", "hour-only", "strict-both"]).optional().describe("童子煞查法：默认 standard（季节与年柱纳音口诀合并查日支与时支）；hour-only 为古法仅查时支；strict-both 为须季节与纳音口诀同中（真童子）。"),
    commanderMode: p(["standard", "yuanhai"]).optional().describe("月令人元司令分野表：默认 standard（通会/滴天髓折中表）；yuanhai 为《渊海子平·详论节气歌》古法（四孟月 7/5/18）。"),
    earthRule: p(["follow-fire", "follow-water", "independent"]).optional().describe("十二长生土行寄生口径：默认 follow-fire（火土同宫）；follow-water 为水土同宫（戊申己卯）；independent 为土独立顺行。")
  }).strict().optional(),
  prompt: d({
    topic: p(Aa).optional(),
    schools: I(p(_n)).max(5).optional(),
    detailMode: p(["compact", "full"]).optional(),
    includeClassics: x().optional(),
    scope: p(["natal", "full", "dayun", "year", "month", "day", "hour"]).optional().describe("默认 full；选择具体岁运层级需要已保存的 referenceTime。")
  }).strict().optional()
}).strict().refine((e) => !!e.birth != !!e.birthRange, "出生资料与出生范围必须且只能提供一种").refine((e) => {
  var t;
  return !e.referenceTime || e.gender !== void 0 && ((t = e.birth) == null ? void 0 : t.clock.kind) === "exact" && Date.parse(e.referenceTime) % 1e3 === 0;
}, "指定岁运时刻需要性别、精确出生时分秒和整秒参考时刻").refine((e) => {
  var t;
  return e.timelineYear === void 0 || e.gender !== void 0 && ((t = e.birth) == null ? void 0 : t.clock.kind) === "exact";
}, "查询流月时间线需要性别和精确出生时分秒").describe("八字排盘：birth 与 birthRange 必须且只能提供一种；支持四柱、十神、旺衰格局、调候用神裁定、大运流年流月与 71 项本命神煞（出生范围不计算精确起运及岁运）。"), Ot = ie.safeExtend({
  name: _().trim().min(1).max(100).optional(),
  gender: p(["male", "female"]).optional().describe("可选；用于本命神煞中的元辰，不提供时元辰未计算。"),
  candidateIndex: l().int().min(0).optional().describe("可选：从 0 开始选择出生时段候选；不选择时比较全部候选，精确时刻不可提供。")
}).refine((e) => e.clock.kind !== "exact" || e.candidateIndex === void 0, "精确时刻不接受候选索引。"), Ja = d({
  ...S,
  question: Z,
  person1: Ot,
  person2: Ot,
  relationship: p(["marriage", "career", "friendship", "children", "parents", "siblings"]).optional(),
  referenceTime: B("运限参考时刻须为整秒。").optional().describe("可选岁运合参参考时刻；须双方均提供精确出生时分秒与性别。"),
  syncYears: d({
    startYear: l().int().min(1900).max(2100),
    endYear: l().int().min(1900).max(2100)
  }).strict().refine((e) => e.endYear >= e.startYear && e.endYear - e.startYear <= 9, "流年同步范围须在 1 至 10 年之间。").optional().describe("可选双人多年流年同步对比（最多 10 年）；须双方均提供精确出生时分秒与性别。"),
  compareCandidates: x().optional().describe("比较双方全部出生候选组合；一方未选择候选或提供 comparisonPage 时默认启用。"),
  comparisonPage: d({ offset: l().int().min(0).optional(), limit: l().int().min(1).max(200).optional() }).strict().optional().describe("候选变化事实分页；默认从 0 开始，每页 100 条。"),
  prompt: d({ schools: I(p(_n)).max(5).optional(), detailMode: p(["compact", "full"]).optional(), includeClassics: x().optional() }).strict().optional()
}).strict().refine((e) => e.compareCandidates !== !1 || [e.person1, e.person2].every((t) => t.clock.kind === "exact" || t.candidateIndex !== void 0), "关闭全部候选比较时，每位出生时间不确定的人须指定 candidateIndex。").refine((e) => e.compareCandidates !== !1 || e.comparisonPage === void 0, "关闭候选比较时不能提供比较分页。").refine((e) => !e.referenceTime || [e.person1, e.person2].every((t) => t.clock.kind === "exact" && t.gender !== void 0), "指定双人岁运参考时刻需要双方均提供性别与精确出生时分秒。").refine((e) => !e.syncYears || [e.person1, e.person2].every((t) => t.clock.kind === "exact" && t.gender !== void 0), "指定双人流年同步范围需要双方均提供性别与精确出生时分秒。").describe("独立八字双人合盘预览：精确时刻或出生候选组合比较，支持双方用神覆盖与可选岁运合参。"), Ba = d({
  ...S,
  question: Z,
  birth: ie.optional(),
  birthRange: Ie.optional(),
  gender: p(["male", "female"]).optional(),
  referenceTime: D.optional(),
  timelineYear: l().int().min(1900).max(2199).optional(),
  location: d({
    latitude: l().min(-90).max(90),
    longitude: l().min(-180).max(180),
    locationName: _().max(200).optional()
  }).strict().optional().describe("可选出生地经纬度；提供精确公历出生与经纬度时自动聚合西洋星盘。"),
  ziweiRules: de.shape.rules,
  house: V("kind", [
    d({ kind: v("mountain"), sitMountain: _().length(1) }).strict(),
    d({ kind: v("measurement"), reading: p(["sit", "door-to-interior"]), degree: l().min(0).max(360), northReference: p(["unspecified", "true", "magnetic"]).optional(), magneticDeclinationDegrees: l().min(-30).max(30).optional(), uncertaintyDegrees: l().min(0).max(45).optional() }).strict()
  ]).optional(),
  include: d({
    all: x().optional().describe("一键启用全部可算体系（八字、紫微、西洋星盘、七政四余、奇门终身局、八宅命卦）。"),
    ziwei: x().optional(),
    astrolabe: x().optional(),
    qizheng: x().optional(),
    qimenLifetime: x().optional(),
    bazhai: x().optional()
  }).strict().optional(),
  prompt: d({
    topic: p(["overview", "career", "wealth", "relationships", "family", "health", "timing"]).optional(),
    detailMode: p(["compact", "full"]).optional(),
    includeClassics: x().optional()
  }).strict().optional()
}).strict().refine((e) => !!e.birth != !!e.birthRange, "出生资料与出生范围必须且只能提供一种").refine((e) => {
  var t;
  return !e.referenceTime || e.gender !== void 0 && ((t = e.birth) == null ? void 0 : t.clock.kind) === "exact" && Date.parse(e.referenceTime) % 1e3 === 0;
}, "指定岁运时刻需要性别、精确出生时分秒和整秒参考时刻").refine((e) => {
  var t;
  return e.timelineYear === void 0 || e.gender !== void 0 && ((t = e.birth) == null ? void 0 : t.clock.kind) === "exact";
}, "查询流月时间线需要性别和精确出生时分秒").describe("命录综合资料：以八字为基础，按实际资料按需聚合紫微、西洋星盘与八宅命卦，生成分节 Markdown 与提示词。"), Va = d({
  ...S,
  question: Z,
  scope: p(["daily", "monthly", "yearly"]).optional().describe("运势周期：daily 日运（默认）、monthly 月运、yearly 年运。"),
  target: d({
    year: l().int().min(1900).max(2100),
    month: l().int().min(1).max(12).optional(),
    day: l().int().min(1).max(31).optional()
  }).strict().optional().describe("目标公历日期/月份/年份；省略时按当前北京时间定位。"),
  birth: ie.optional().describe("可选个人出生资料；提供时生成结合个人命局喜忌、紫微流运与星盘行运的定制运势。"),
  birthRange: Ie.optional().describe("可选出生时间范围；提供时对各候选时段比较通用共性与差异。"),
  gender: p(["male", "female"]).optional(),
  caseName: _().trim().min(1).max(100).optional().describe("可选案例名称，用于定制化报告与提示词称呼。"),
  location: d({
    latitude: l().min(-90).max(90),
    longitude: l().min(-180).max(180),
    locationName: _().trim().min(1).max(200).optional()
  }).strict().optional().describe("可选出生地经纬度；提供精确公历出生与经纬度时叠加西洋星盘行运。"),
  prompt: d({
    topic: p(["general", "career", "wealth", "relationship", "academic", "health", "decision"]).optional(),
    detailMode: p(["compact", "full"]).optional(),
    includeClassics: x().optional()
  }).strict().optional()
}).strict().refine((e) => !(e.birth && e.birthRange), "出生资料与出生范围不能同时提供").refine((e) => {
  var n;
  if (!e.target) return !0;
  const t = (n = e.scope) != null ? n : "daily";
  return t === "daily" ? e.target.month !== void 0 && e.target.day !== void 0 : t === "monthly" ? e.target.month !== void 0 : !0;
}, "日运目标需提供年/月/日，月运目标需提供年/月").describe("运势推演（日运/月运/年运）：支持通用流时运势与选择个人案例的定制化运势，提供本地算法五维速览、时间轴趋势与定制 AI 报告提示词。"), Nt = ["liuyao", "meihua", "xiaoliuren", "jinkoujue", "qimen", "liuren", "taiyi", "tarot", "ssgw", "lenormand"], qc = {
  liuyao: "六爻",
  meihua: "梅花易数",
  xiaoliuren: "小六壬",
  jinkoujue: "金口诀",
  qimen: "奇门遁甲",
  liuren: "大六壬",
  taiyi: "太乙神数",
  tarot: "塔罗",
  ssgw: "三山国王灵签",
  lenormand: "雷诺曼"
}, Wa = d({
  ...S,
  question: Z,
  methods: q(I(p(Nt)).min(1).max(Nt.length), "候选术数不能重复。").optional().describe("可限定随机选择的术数；须已在当前服务启用。省略时使用已启用的全部可选术数。")
}).strict().describe("明确要求随机选一种占法时使用；先选择已启用的术数，再按其默认方式起盘并返回完整结果。"), Ga = d({
  ...S,
  question: Z,
  divinationTime: D.optional(),
  range: ye.optional().describe("不确定的起卦时间范围；所有分支使用同一次起卦结果。"),
  liuyao: d({
    method: p(["time", "manual", "coins", "yarrow"]).optional().describe("默认 time：按时间戳确定性模拟三钱，并非线下实摇或按年月日时取数；manual 提供六爻值；coins 随机模拟或提交三钱结果；yarrow 随机模拟或提交蓍草分堆。"),
    yaos: I(l().int().min(6).max(9)).length(6).optional(),
    yarrowSplits: I(l().int().positive()).length(18).optional().describe("调用方提供的十八变左堆数；不提供时由程序模拟分堆。"),
    coinThrows: I(d({
      coins: I(he([v(2), v(3)])).length(3),
      total: he([v(6), v(7), v(8), v(9)])
    }).strict()).length(6).optional().describe("调用方提供六次三钱结果；不提供时由程序模拟。"),
    timezoneOffsetMinutes: l().int().min(-720).max(840).optional().describe("民用时区偏移分钟数；默认 480。"),
    ziHourMode: p(["23:00", "00:00"]).optional().describe("早晚子时换日口径：默认 23:00（23点换日柱）；00:00 为0点换日柱。")
  }).strict().optional(),
  prompt: d({
    ...G,
    liuyaoTemplate: p(["general", "ganqing", "shiye", "caifu", "guaishen"]).optional(),
    schools: I(p(["huozhulin", "bushizhengzong", "zengshanbuyi"])).max(3).optional()
  }).strict().optional()
}).strict().refine((e) => !e.range || !e.divinationTime, "范围起卦不能同时提供单一起卦时间").describe("六爻单事占问：支持手工爻值、三钱、蓍草和起卦时间范围；默认时间起卦是时间戳确定性模拟，不代表实摇或传统年月日时取数。"), Ka = d({
  ...S,
  question: Z,
  divinationTime: D.optional().describe("实际起课时刻；省略时使用本次 currentTime。"),
  range: ye.optional(),
  liuren: d({
    timeStandard: p(["beijing", "true-solar"]).optional().describe("默认北京时间；true-solar 以经度校正日时，节气和月将依据实际时刻。"),
    longitude: l().min(-180).max(180).optional().describe("真太阳时必填，经度东正西负。"),
    guiRenTable: p(["jia-wu-geng-chou-wei", "jia-yang-wu-geng-niu"]).optional().describe("贵人起例口诀：默认 jia-wu-geng-chou-wei（甲戊庚牛羊）；jia-yang-wu-geng-niu 为古本甲羊戊庚牛。")
  }).strict().refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时必须提供经度；北京时间不接受经度").optional(),
  prompt: d({
    ...G,
    liurenTemplate: p(["general", "ganqing", "shiye", "caifu"]).optional(),
    schools: I(p(["keti", "bifafu", "leishen"])).max(3).optional()
  }).strict().optional()
}).strict().refine((e) => !e.range || !e.divinationTime, "范围起课不能同时提供单一占时").describe("大六壬单事占问：按指定或当前时刻排四课三传，支持真太阳时及起课时间范围。"), Ha = d({
  ...S,
  question: Z,
  divinationTime: D.optional().describe("实际起课时刻；省略时使用本次 currentTime。"),
  range: ye.optional(),
  jinkoujue: d({
    method: p(["time", "branch", "number", "random"]).optional(),
    branch: p(["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"]).optional(),
    number: l().int().min(1).max(Number.MAX_SAFE_INTEGER).optional(),
    timeStandard: p(["beijing", "true-solar"]).optional().describe("默认北京时间；true-solar 以经度校正日时，节气和月将依据实际时刻。"),
    longitude: l().min(-180).max(180).optional().describe("真太阳时必填，经度东正西负。"),
    guiRenTable: p(["jia-wu-geng-chou-wei", "jia-yang-wu-geng-niu"]).optional().describe("贵人起例口诀：默认 jia-wu-geng-chou-wei（甲戊庚牛羊）；jia-yang-wu-geng-niu 为古本甲羊戊庚牛。")
  }).strict().refine((e) => {
    var n;
    const t = (n = e.method) != null ? n : "time";
    return t === "branch" ? e.branch !== void 0 && e.number === void 0 : t === "number" ? e.number !== void 0 && e.branch === void 0 : e.branch === void 0 && e.number === void 0;
  }, "指定地分或数字起课时须提供对应参数，其他起课方式不接受地分或数字").refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时必须提供经度；北京时间不接受经度").optional(),
  prompt: d({ ...G, schools: I(p(["siwei", "fayong", "wudong"])).max(3).optional() }).strict().optional()
}).strict().refine((e) => !e.range || !e.divinationTime, "范围起课不能同时提供单一占时").describe("金口诀单事占问：按时间、指定地分、数字或随机方式起课，支持真太阳时与起课时间范围。");
function Xa(e, t) {
  return t === void 0 || { year: "yearly", month: "monthly", day: "daily", hour: "hourly" }[e] === t;
}
const Qa = d({
  ...S,
  question: Z,
  range: ye.optional(),
  taiyi: d({
    scope: p(["year", "month", "day", "hour"]).optional(),
    year: l().int().min(1900).max(2200).optional(),
    date: D.optional().describe("月、日、时计的起局时刻；省略时使用本次 currentTime，按北京时间计算。"),
    ganZhi: _().length(2).optional().describe("可选本计干支；须与所选年份或日期一致。"),
    timeStandard: p(["beijing", "true-solar"]).optional().describe("月、日、时计可选择真太阳时；年月节气及阴阳遁仍按实际瞬时。"),
    longitude: l().min(-180).max(180).optional().describe("真太阳时必填，经度东正西负。")
  }).strict().refine((e) => {
    var t;
    return ((t = e.scope) != null ? t : "year") === "year" ? e.year !== void 0 && e.date === void 0 && e.timeStandard === void 0 && e.longitude === void 0 : e.year === void 0;
  }, "年计须提供 year，不接受 date 或时间口径；月、日、时计不接受 year").refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时必须提供经度；北京时间不接受经度"),
  prompt: d({ ...G, schools: I(p(["zhuke", "gongwei", "jisuan"])).max(3).optional() }).strict().optional()
}).strict().refine((e) => {
  var t, n;
  return Xa((t = e.taiyi.scope) != null ? t : "year", (n = e.prompt) == null ? void 0 : n.scope);
}, "提示词时间范围与太乙计式不一致").refine((e) => {
  var t;
  return !e.range || ((t = e.taiyi.scope) != null ? t : "year") !== "year" && !e.taiyi.date;
}, "范围起局仅支持月、日、时计，不能同时提供单一日期").describe("太乙神数：按年、月、日、时计排盘；年计须提供年份，月日时计支持起局时间范围。"), ec = d({
  ...S,
  question: Z,
  wuyun: d({
    year: l().int().min(1).max(9999).optional().describe("公历年；按该年年中对应的年柱计算。"),
    yearGanZhi: _().trim().length(2).optional().describe("年干支；与年份至少提供一项，同时提供时须一致。")
  }).strict().refine((e) => e.year !== void 0 || e.yearGanZhi !== void 0, "必须提供公历年份或年干支"),
  prompt: d({ ...G, schools: I(p(["yunqi", "sitian", "kezhu"])).max(3).optional() }).strict().refine((e) => e.scope === void 0 || e.scope === "yearly", "五运六气只支持年度分析范围").optional()
}).strict().describe("五运六气：按公历年份或年干支计算年度五运、六气与司天在泉。"), tc = d({
  ...S,
  question: Z,
  range: ye.optional(),
  huangji: V("mode", [
    d({ mode: v("year"), year: Te.refine((e) => e !== 0, "通行公元纪年没有公元 0 年") }).strict(),
    d({
      mode: v("datetime"),
      date: D.optional().describe("实际起盘时刻，须包含时区偏移；范围起盘不提供单一时刻。"),
      timeStandard: p(["beijing", "true-solar"]).optional(),
      longitude: l().min(-180).max(180).optional().describe("真太阳时必填，经度东正西负。")
    }).strict().refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时必须提供经度；北京时间不接受经度"),
    d({ mode: v("coordinate"), epochYear: Te, year: Te.optional(), elapsedYears: Te.min(0).optional() }).strict().refine((e) => e.year === void 0 != (e.elapsedYears === void 0), "自定义纪元须且只能提供目标年坐标或已过年数"),
    d({
      mode: v("six-day"),
      dateTime: _().min(1).max(100),
      calendarModel: p(["six-day-seven-part", "six-day-explicit-epoch"]),
      epochDateTime: _().min(1).max(100).optional(),
      timezone: l().min(-12).max(14).optional(),
      timeZoneId: _().min(1).max(100).optional()
    }).strict().refine((e) => e.calendarModel === "six-day-explicit-epoch" ? e.epochDateTime !== void 0 : e.epochDateTime === void 0, "显式历元模型须提供 epochDateTime；现代比例模型不接受该字段"),
    d({
      mode: v("reference"),
      table: p(["sound-rhythm", "animal-plant", "historical-era"]),
      shiIndex: l().int().min(2149).max(2208).optional()
    }).strict().refine((e) => e.table === "historical-era" ? e.shiIndex !== void 0 : e.shiIndex === void 0, "历史纪年表须提供经辰序号，其他资料表不接受经辰序号")
  ]),
  prompt: d({ ...G, schools: I(p(["yuanhui", "guaqi"])).max(2).optional() }).strict().refine((e) => e.scope === void 0 || e.scope === "cycle", "皇极经世仅支持周期分析范围").optional()
}).strict().refine((e) => e.huangji.mode !== "reference" || !e.prompt || Object.keys(e.prompt).length === 0, "资料表查询不接受排盘主题、流派或时间范围选项").refine((e) => e.huangji.mode === "datetime" ? !!e.range != !!e.huangji.date : !e.range, "年月日时模式须且只能提供单一时刻或范围；其他模式不接受范围").describe("皇极经世：计算值年、年月日时、自定义纪元或六日逐爻，也可查询固定资料表。"), nc = d({
  ...S,
  question: Z,
  tarot: d({
    spread: p(["single", "three", "love", "career", "decision", "celtic", "chakra", "year", "mindBodySpirit", "horseshoe", "holyTriangle", "universal", "fourElements", "hexagram", "relationship", "wealth", "problemSolving", "twelveHouses"]).optional(),
    deckScope: p(["all", "major"]).optional().describe("牌组范围：默认 all（78张全牌）；major 为仅使用 22 张大阿卡纳。"),
    reversalMode: p(["realistic", "balanced", "upright-only"]).optional().describe("洗牌正逆位模式：默认 realistic（约 30% 逆位，贴近现实洗牌手感）；balanced（经典对半 50%）；upright-only（仅正位，0% 逆位）。"),
    manualCards: I(d({ id: l().int().min(1).max(78), reversed: x() }).strict()).optional().describe("按牌位顺序提供已选择的牌号 1–78 和正逆位；也可由交互界面逐张选择后提交。"),
    selectionMode: p(["manual", "interactive"]).optional().describe("选择牌面时记录来自手工录入还是界面逐张抽取；不传牌面时省略。")
  }).strict().refine((e) => !e.selectionMode || !!e.manualCards, "指定选牌方式时必须提供牌面").optional(),
  prompt: d({ ...G, schools: I(p(["rws", "yuansu", "narrative", "marseille"])).max(4).optional() }).strict().optional()
}).strict().describe("塔罗占问：选择牌阵，可随机抽牌或按牌位提供已选牌号与正逆位。"), oc = d({
  ...S,
  question: Z,
  lenormand: d({
    spread: p(["single", "three", "five", "relationship", "decision", "nine", "element", "grandTableau"]).optional(),
    manualCardIds: I(l().int().min(1).max(36)).optional().describe("按牌位顺序提供已选择的牌号 1–36，不可重复；也可由交互界面逐张选择后提交。"),
    selectionMode: p(["manual", "interactive"]).optional().describe("选择牌面时记录来自手工录入还是界面逐张抽取；不传牌面时省略。")
  }).strict().refine((e) => !e.selectionMode || !!e.manualCardIds, "指定选牌方式时必须提供牌面").optional(),
  prompt: d({ ...G, schools: I(p(["combination", "eventline", "significator"])).max(3).optional() }).strict().optional()
}).strict().describe("雷诺曼占问：选择牌阵，可随机抽牌或按牌位提供已选牌号。"), ic = d({
  ...S,
  question: Z,
  divinationTime: D.optional(),
  xiaoliuren: d({
    rule: p(["common", "duoneng"]).optional().describe("common 为通行掌诀；duoneng 按《多能鄙事》月宫下一宫起初一。"),
    ziHourMode: p(["00:00", "23:00"]).optional().describe("晚子时（23:00–24:00）换日口径：默认 00:00（民用零点换日）；23:00 为晚子时换入次日农历日期。"),
    leapMonthMode: p(["same", "next", "split-15"]).optional().describe("农历闰月折算口径：默认 same（闰月沿用同名月序）；next 为按下一月算；split-15 为前十五日按本月、十五日后按下月。"),
    numbers: hn([l().int().positive(), l().int().positive(), l().int().positive()]).optional().describe("三数起课法：提供三个正整数直接起月宫、日宫、时宫。")
  }).strict().optional(),
  prompt: d({ ...G, schools: I(p(["shunshu", "gongjue", "daoliu"])).max(3).optional() }).strict().optional()
}).strict().describe("小六壬占问：按指定或当前时刻（或三数活起）起课，支持通行或多能鄙事口径、晚子时换日与闰月折算。"), rc = d({
  ...S,
  question: Z,
  divinationTime: D.optional(),
  ssgw: d({
    method: p(["random", "manual"]).optional(),
    number: l().int().min(1).max(92).optional()
  }).strict().refine((e) => e.method === "manual" ? e.number !== void 0 : e.number === void 0, "指定签号须选择手工求签；随机求签不接受签号").optional(),
  prompt: d({ ...G }).strict().optional()
}).strict().describe("三山国王灵签：随机求签或输入 1 至 92 的指定签号，返回签文和解读提示词。"), sc = d({
  ...S,
  question: Z,
  zhuge: d({
    method: p(["text", "numbers", "coins"]).optional().describe("起卦方式：text（汉字三字取数，默认）、numbers（三组数字取签）、coins（五枚铜钱起卦，对应三十二课）。"),
    text: _().trim().refine((e) => [...e].length === 3, "汉字取签需输入恰好三个汉字").optional().describe("method=text 时提供的三个汉字，须收录在当前康熙笔画资料中。"),
    numbers: hn([l().int().nonnegative(), l().int().nonnegative(), l().int().nonnegative()]).optional().describe("method=numbers 时提供的三个非负整数（各自取个位合算第 1–384 签）。"),
    pattern: _().trim().regex(/^[●○阳阴正反公字10]{5}$/u, "五枚铜钱需按顺序输入五个阴阳结果").optional().describe("method=coins 时五枚铜钱结果，可用 ●○、阳阴、正反、公字或 10；省略则随机投掷。")
  }).strict().superRefine((e, t) => {
    var o;
    const n = (o = e.method) != null ? o : e.pattern !== void 0 ? "coins" : e.numbers !== void 0 ? "numbers" : "text";
    n === "text" && !e.text && t.addIssue({ code: "custom", message: "诸葛神数汉字取签需提供恰好三个汉字 text" }), n === "text" && (e.numbers !== void 0 || e.pattern !== void 0) && t.addIssue({ code: "custom", message: "汉字取签不接受 numbers 或 pattern 参数" }), n === "numbers" && !e.numbers && t.addIssue({ code: "custom", message: "诸葛神数数字取签需提供三个数字 numbers" }), n === "numbers" && (e.text !== void 0 || e.pattern !== void 0) && t.addIssue({ code: "custom", message: "数字取签不接受 text 或 pattern 参数" }), n === "coins" && (e.text !== void 0 || e.numbers !== void 0) && t.addIssue({ code: "custom", message: "五枚铜钱起卦不接受 text 或 numbers 参数" });
  }),
  prompt: d({ ...G }).strict().optional()
}).strict().describe("诸葛神数：统一支持汉字三字、三数字取签（第 1–384 签）与五枚铜钱起卦（三十二课），切换 zhuge.method 即可。"), ac = d({
  ...S,
  question: Z,
  divinationTime: D.optional(),
  meihua: d({
    method: p(["time", "number", "sound", "character", "direction", "random"]).optional().describe("时间、数字、声音、文字、方位物象或随机起卦；默认时间起卦。"),
    number: l().int().positive().optional().describe("数字起卦时提供正整数。"),
    soundCount: l().int().positive().optional().describe("声音起卦时提供声音次数。"),
    characterText: _().min(1).max(200).optional().describe("文字起卦原文；按 Unicode 字符计数。"),
    characterCount: l().int().min(1).max(100).optional().describe("未提供原文时可提供字数；一字提供左右笔画，二至三字提供逐字笔画，四至十字提供传统声数。"),
    characterTones: I(l().int().min(1).max(4)).max(100).optional().describe("传统平、上、去、入声数 1–4，不等同于普通话四声。"),
    characterStrokeCounts: I(l().int().positive()).max(100).optional(),
    characterLeftStrokes: l().int().positive().optional(),
    characterRightStrokes: l().int().positive().optional(),
    direction: p(["northwest", "west", "south", "east", "southeast", "north", "northeast", "southwest"]).optional(),
    objectType: p(["heaven", "lake", "fire", "thunder", "wind", "water", "mountain", "earth"]).optional()
  }).strict().optional(),
  prompt: d({ ...G, schools: I(p(["tiyong", "xiangshu", "yaoci"])).max(3).optional() }).strict().optional()
}).strict().describe("梅花易数占问：按时间、数字、声音、文字、方位物象或随机方式起卦。");
function cc(e, t) {
  const n = { hour: "hourly", day: "daily", month: "monthly", year: "yearly" };
  return !t || !Object.values(n).includes(t) || n[e] === t;
}
const uc = d({
  ...S,
  question: Z,
  divinationTime: D.optional(),
  range: ye.optional(),
  qimen: d({
    method: p(["zhuanpan", "feipan"]).optional(),
    feipanMode: p(["star-only", "all-fly"]).optional().describe("飞盘细分子口径（仅 method=feipan 适用）：默认 star-only（九星飞宫、八门八神环转）；all-fly 为九星、八门、九神皆按洛书九宫飞布。"),
    scope: p(["hour", "day", "month", "year"]).optional().describe("hour、day、month、year 分别是时家、日家、月家、年家。"),
    juMethod: p(["chaibu", "zhirun", "maoshan"]).optional().describe("拆补、置闰或茅山道人法，仅时家和日家可选。"),
    centerPalace: p(["kun2", "yang-gen8-yin-kun2"]).optional().describe("中五宫寄宫口径：默认 kun2（一律寄坤二）；yang-gen8-yin-kun2 为阳遁寄艮八、阴遁寄坤二。"),
    timeStandard: p(["beijing", "civil", "true-solar"]).optional().describe("默认北京时间；civil 使用指定时区；true-solar 使用经度校正日、时干支，节气仍按真实瞬时确定。"),
    longitude: l().min(-180).max(180).optional().describe("真太阳时必填，经度东正西负。"),
    timezone: l().min(-12).max(14).refine((e) => Math.abs(e * 60 - Math.round(e * 60)) < 1e-8, "时区偏移须精确到整分钟。").optional().describe("civil 模式可指定固定 UTC 偏移小时，与 timeZoneId 二选一。"),
    timeZoneId: _().trim().min(1).max(100).optional().describe("civil 模式可指定 IANA 时区，自动处理夏令时，与 timezone 二选一。")
  }).strict().refine((e) => !e.feipanMode || e.method === "feipan", "feipanMode 仅适用于飞盘法（method=feipan）").refine((e) => {
    var t;
    return !e.juMethod || !["month", "year"].includes((t = e.scope) != null ? t : "hour");
  }, "月家和年家不能指定拆补或置闰").refine((e) => e.timeStandard === "true-solar" ? e.longitude !== void 0 : e.longitude === void 0, "真太阳时必须提供经度；其他口径不接受经度").refine((e) => e.timeStandard === "civil" ? e.timezone !== void 0 != (e.timeZoneId !== void 0) : e.timezone === void 0 && e.timeZoneId === void 0, "civil 模式需要且只能提供 timezone 或 timeZoneId；其他口径不接受时区参数").optional(),
  prompt: d({ ...G, schools: I(p(["gongwei", "geju", "zhuke"])).max(3).optional() }).strict().optional()
}).strict().refine((e) => {
  var t, n, o;
  return cc((n = (t = e.qimen) == null ? void 0 : t.scope) != null ? n : "hour", (o = e.prompt) == null ? void 0 : o.scope);
}, "提示词时间范围与奇门盘层级不一致").refine((e) => !e.range || !e.divinationTime, "范围起局不能同时提供单一占时").describe("奇门遁甲时局：按年、月、日、时及转盘或飞盘排局，支持地方时、真太阳时和时间范围。"), lc = ["career", "wealth", "marriage", "health", "academic", "relocation", "family", "children", "partnership"], qe = p(["birthInstant", "solarTermBoundary", "lunarNewYear"]).optional(), Oe = p(["fullYears", "nominalAge"]).optional(), dc = d({
  ...S,
  question: Z,
  name: _().trim().min(1).max(100).optional(),
  birth: d({
    year: l().int().min(1900).max(2200),
    month: l().int().min(1).max(12),
    day: l().int().min(1).max(31),
    hour: l().int().min(0).max(23),
    minute: l().int().min(0).max(59),
    second: l().int().min(0).max(59),
    calendar: p(["solar", "lunar"]).optional(),
    leapMonth: x().optional(),
    timezone: l().min(-12).max(14).optional(),
    timeZoneId: _().trim().min(1).max(100).optional(),
    timeStandard: p(["civil", "true-solar"]).optional(),
    longitude: l().min(-180).max(180).optional()
  }).strict().describe("精确出生钟表时间；默认北京时间。IANA 时区的夏令时回拨需同时指定正确的 timezone。"),
  birthRange: d({
    start: D,
    end: D,
    index: l().int().min(0).optional()
  }).strict().refine(({ start: e, end: t, index: n }) => {
    const o = Date.parse(e), i = Date.parse(t);
    return Number.isSafeInteger(o) && Number.isSafeInteger(i) && o % 1e3 === 0 && i % 1e3 === 0 && i > o && i - o <= 72e5 && (n != null ? n : 0) < (i - o) / 1e3;
  }, "出生范围须为整秒、最长两小时的半开区间，索引须在范围内").optional().describe("可选出生范围；birth 必须对应起点，每次计算 index 指定的候选秒。"),
  gender: p(["male", "female"]).optional().describe("九宫巡行和十年干支大运需要提供。"),
  method: p(["zhuanpan", "feipan"]).optional(),
  juMethod: p(["chaibu", "zhirun"]).optional(),
  topics: I(p(lc)).max(9).optional(),
  periodRange: d({ startDate: le(), endDate: le() }).strict().optional().describe("动态扫描的当地公历日期，两端包含，最多连续 31 个年份。"),
  stagePolicy: V("model", [
    d({ model: v("pillarFourLimits"), anchorRule: qe, ageSystem: Oe }).strict(),
    d({ model: v("palaceWalk"), anchorRule: qe, ageSystem: Oe, yearsPerStage: l().int().min(1).max(100).optional() }).strict(),
    d({ model: v("fushiAlternating"), anchorRule: qe, ageSystem: Oe }).strict(),
    d({ model: v("decadalGanzhi"), ageSystem: Oe }).strict()
  ]).optional(),
  prompt: d({
    scope: p(["full", "natal", "stage"]).optional(),
    stageIndex: l().int().min(0).optional(),
    detailMode: p(["compact", "full"]).optional().describe("动态日支日期：compact 汇总数量，full 列出全部实际命中日期。"),
    schools: I(p(["gongwei", "geju", "zhuke"])).max(3).optional(),
    includeClassics: x().optional()
  }).strict().refine((e) => e.scope === "stage" ? e.stageIndex !== void 0 : e.stageIndex === void 0, "选择单一阶段时必须提供 stageIndex，其他范围不能提供").optional()
}).strict().describe("奇门终身局预览：支持精确出生或出生区间候选秒、本命盘、阶段与可选动态日期扫描。"), En = (e) => d({
  kind: v("degree"),
  reading: p(e),
  degree: l().min(0).max(360),
  northReference: p(["unspecified", "true", "magnetic"]).optional(),
  magneticDeclinationDegrees: l().min(-30).max(30).optional(),
  uncertaintyDegrees: l().min(0).max(45).optional()
}).strict(), pc = d({
  ...S,
  question: Z,
  topic: p(["move", "marriage", "opening", "contract", "travel", "medical", "study", "burial", "renovation", "custom"]),
  customKeyword: _().trim().min(1).max(20).optional().describe("自定义事项在黄历宜忌中的匹配词；仅 topic 为 custom 时提供。"),
  startDate: le(),
  endDate: le(),
  page: d({ offset: l().int().min(0).max(179).optional(), limit: l().int().min(1).max(180).optional() }).strict().optional().describe("按日期分页；offset 从 0 开始，limit 默认 7。省略 page 返回完整范围。"),
  participants: I(d({ name: _().trim().min(1).max(100), birth: ie, gender: p(["male", "female"]).optional() }).strict()).max(30).optional().describe("参与人的出生资料，年支与日支用于候选日及时辰冲突核对。"),
  includeBaziMatch: x().optional().describe("按需结合参与人精确出生八字喜用五行与避忌五行，匹配候选日与时辰干支五行并参与排序。"),
  includeMoonPhase: x().optional().describe("按需计算每日北京时间正午的月相背景；不参与择日初筛。"),
  weekendPreference: p(["any", "prefer", "avoid"]).optional(),
  timePreferences: q(I(p(["work-hours", "morning", "afternoon"])).max(3), "时段偏好不得重复").optional(),
  prompt: d({
    dates: q(I(le()).min(1).max(180), "日期不得重复").optional().describe("仅将选定日期写入提示词；分页时必须属于当前页，不改变计算结果。"),
    detailMode: p(["compact", "full"]).optional().describe("compact 汇总各时辰初筛，full 展开全部依据；默认超过 7 天使用 compact。"),
    schools: q(I(p(["xiejibianfang", "tongshu"])).max(2), "解读流派不得重复。").optional(),
    includeClassics: x().optional()
  }).strict().optional()
}).strict().refine((e) => e.topic === "custom" ? e.customKeyword !== void 0 : e.customKeyword === void 0, "仅自定义事项需要且允许提供 customKeyword").describe("黄历择日：综合宜忌、神煞、建除黄黑道、时段偏好、参与人关系及优选/次选/慎用分级；可按 page 分页，依据 nextOffset 获取全部日期。"), On = d({
  ...S,
  question: Z,
  person: V("kind", [
    d({ kind: v("gua"), mingGua: p(["坎", "艮", "震", "巽", "离", "坤", "兑", "乾"]) }).strict(),
    d({
      kind: v("birth"),
      year: l().int().min(1900).max(2100),
      gender: p(["male", "female"]),
      month: l().int().min(1).max(12).optional(),
      day: l().int().min(1).max(31).optional(),
      clock: d({ hour: l().int().min(0).max(23), minute: l().int().min(0).max(59), second: l().int().min(0).max(59) }).strict().optional(),
      timezone: l().min(-12).max(14).optional(),
      timeZoneId: _().trim().min(1).max(100).optional()
    }).strict()
  ]),
  house: V("kind", [
    d({ kind: v("mountain"), sitMountain: _().length(1) }).strict(),
    d({ kind: v("measurement"), reading: p(["sit", "door-to-interior"]), degree: l().min(0).max(360), northReference: p(["unspecified", "true", "magnetic"]).optional(), magneticDeclinationDegrees: l().min(-30).max(30).optional(), uncertaintyDegrees: l().min(0).max(45).optional() }).strict()
  ]).optional(),
  prompt: d({
    schools: q(I(p(["bazhaimingjing", "yangzhaisanyao"])).max(2), "解读流派不得重复。").optional(),
    includeClassics: x().optional()
  }).strict().optional()
}).strict().describe("八宅预览：命卦、大游年、坐山和测量误差候选；不包含玄空与形峦。"), ve = d({
  ...S,
  question: Z,
  construction: d({ year: l().int().min(1900).max(2100), month: l().int().min(1).max(12).optional(), day: l().int().min(1).max(31).optional() }).strict().describe("建造或起运公历年份；提供月日时以北京时间当地日核对立春。"),
  orientation: V("kind", [
    d({ kind: v("mountain"), sitMountain: _().length(1) }).strict(),
    En(["sit", "facing"])
  ]),
  mode: p(["下卦", "替卦"]).optional(),
  confirmJianXiang: x().optional().describe("替卦需显式确认已核定兼向；角度输入还须确保整个误差范围处于外侧三度。"),
  flow: V("kind", [
    d({ kind: v("year"), year: l().int().min(1900).max(2100) }).strict(),
    d({
      kind: v("date"),
      year: l().int().min(1900).max(2100),
      month: l().int().min(1).max(12),
      day: l().int().min(1).max(31),
      hour: l().int().min(0).max(23).optional().describe("可选流时小时（0-23）；提供时同步排出流时紫白飞星。")
    }).strict()
  ]).optional(),
  prompt: d({
    schools: q(I(p(["shenshi", "wuchang"])).max(2), "解读流派不得重复。").optional(),
    includeClassics: x().optional()
  }).strict().optional()
}).strict().describe("玄空飞星预览：下卦或已核定兼向替卦，支持坐向候选和流年流月；不含形峦或完整住宅合参。"), mc = d({
  ...S,
  question: Z,
  person: On.shape.person.optional(),
  orientation: V("kind", [
    d({ kind: v("mountain"), sitMountain: _().length(1) }).strict(),
    En(["sit", "facing", "door-to-interior"])
  ]).optional(),
  construction: ve.shape.construction.optional(),
  mode: ve.shape.mode,
  confirmJianXiang: ve.shape.confirmJianXiang,
  flow: ve.shape.flow,
  prompt: d({
    schools: q(I(p(["bazhaimingjing", "shenshi", "hecan"])).max(3), "解读流派不得重复。").optional(),
    includeClassics: x().optional()
  }).strict().optional()
}).strict().refine((e) => e.person !== void 0 || e.orientation !== void 0, "须提供居住人资料或住宅坐向。").describe("住宅风水预览：组合八宅与玄空，建造年未知时不排玄空；不计算综合吉凶总分。"), Lc = {
  instant: Sa,
  "random-divination": Wa,
  calendar: $a,
  zhouyi: Ia,
  "number-energy": Za,
  "character-query": Ea,
  "chinese-name": Oa,
  "chinese-naming": Na,
  "bazi-reverse": Ta,
  tarot: nc,
  lenormand: oc,
  xiaoliuren: ic,
  ssgw: rc,
  zhuge: sc,
  "wuyun-liuqi": ec,
  "huangji-jingshi": tc,
  jinkoujue: Ha,
  liuren: Ka,
  meihua: ac,
  liuyao: Ga,
  taiyi: Qa,
  qimen: uc,
  "qimen-lifetime": dc,
  bazi: Fa,
  "bazi-synastry": Ja,
  bazhai: On,
  xuankong: ve,
  residential: mc,
  almanac: pc,
  qizheng: xn,
  "qizheng-range": Pa,
  ziwei: de,
  "ziwei-synastry": Ra,
  "bazi-ziwei": Ma,
  astrolabe: se,
  "astrolabe-synastry": La,
  "astrolabe-range": Ya,
  minglu: Ba,
  fortune: Va
};
function hc(e) {
  return d({
    method: p(e),
    result: d({
      method: p(e),
      currentTime: D,
      data: ia(_(), ze()),
      promptOptions: ze().optional().describe("原结果保存的提示词选项；追问未指定 prompt 时沿用。"),
      outputLanguage: Ve.describe("原结果保存的输出语言；追问未指定 outputLanguage 时沿用。")
    }).passthrough().describe("之前计算接口返回的完整结果；盘面内容由调用方提供。"),
    question: Z,
    currentTime: D.optional().describe("提示词的参考时间；省略时使用本次追问的调用时间，不改变原盘时间。"),
    prompt: ze().optional().describe("与对应术数计算输入相同的提示词选项；省略时沿用原结果中的选项，传空对象可恢复默认。"),
    outputLanguage: Ve
  }).strict();
}
const Fc = hc(An), fc = ["general", "relationship", "career", "wealth", "health", "family", "academic", "timing"], gc = { relationship: [{ id: "partner", label: "对象与匹配" }, { id: "reconciliation", label: "复合与修复" }, { id: "marriage", label: "长期关系" }], career: [{ id: "job-change", label: "工作变动" }, { id: "startup", label: "创业与合作" }, { id: "workplace", label: "职场发展" }], wealth: [{ id: "income", label: "收入与积累" }, { id: "investment", label: "投资与风险" }, { id: "partnership", label: "合伙求财" }], health: [{ id: "body", label: "身体状态" }, { id: "emotion", label: "情绪与压力" }, { id: "routine", label: "作息调护" }], family: [{ id: "parents", label: "父母长辈" }, { id: "children", label: "子女亲缘" }, { id: "home", label: "家宅与居住" }], academic: [{ id: "exam", label: "考试与申请" }, { id: "advanced-study", label: "进修与考证" }, { id: "talent", label: "学习优势" }], timing: [{ id: "recent", label: "近期节奏" }, { id: "yearly", label: "年度节点" }, { id: "decision", label: "决策时机" }] }, Jc = {
  topicIds: fc,
  subtopics: gc
}, fe = 1900, ge = 2100, Le = 6, bc = 8 * 36e5, yc = /(?:整月|全月|整个月).{0,4}(?:流日|每天|每日|运势)|(?:这个月|本月|下个月|下月|\d{1,2}月).{0,3}(?:每天|每日|所有流日|全部流日)/, _c = /(?:这周|本周|下周|未来一周|这一周|下一周|接下来[7七]天|未来[7七]天).{0,4}(?:每天|每日|所有流日|全部流日|流日|安排|运势)?|(?:一周|7天|七天)(?:所有|全部)?流日/, vc = /(这周|本周|下周|下个星期|这个星期|星期|周)(一|二|三|四|五|六|日|天|末)/, zc = /(大前天|前天|昨天|昨日|今天|今日|明天|明日|后天|大后天|这几天|近几天|最近几天|未来几天|过几天|十天半个月|半个月|哪一天|哪天|挑个日子|选个日子|哪日|几号|具体日期)/, wc = /(最近几个月|近几个月|未来几个月|这几个月|接下来几个月|未来[二两三四五六2-6]个月|近[二两三四五六2-6]个月|这[二两三四五六2-6]个月|下个月|下月|这个月|本月|当月|年底前|今年底|过年前|春节前|明年初|明年开春|开春|上半年|下半年|明年上半年|明年下半年|Q[1-4]|第[一二三四1-4]季度|金九银十|流月|哪个月|几月|今年[春夏秋冬]天|明年[春夏秋冬]天)/i, kc = /(这辈子|一辈子|一生|终身|终生|什么时候发财|何时发财|什么时候结婚|何时结婚|什么时候转运|何时转运|哪步大运|哪一步大运|大运最好|人生转折|人生高峰|晚年运|中年运|大运走势|十年大运|整体命运|一生运势)/, xc = /(未来[几二两三四五六七八九十2-9]|未来10年|未来[二两三四五2-5]年|近[几二两三四五2-5]年|这[几二两三四五2-5]年|今后[几三四五3-5]年|往后[几三四五3-5]年|接下来[几三四五3-5]年|两三年|三五年|3[-~到至]5年|五年内|三年内|中长期)/, Ic = /(今年|明年|后年|一两年|近期|最近|眼下|当下|这半年|半年内|跳槽|换工作|辞职|离职|签约|签合同|求职|面试|升职|加薪|考试|考研|考公|上岸|表白|求婚|领证|复合|分手|搬家|买房|买车|开业|投资|理财)/, $c = {
  零: "0",
  "〇": "0",
  一: "1",
  二: "2",
  三: "3",
  四: "4",
  五: "5",
  六: "6",
  七: "7",
  八: "8",
  九: "9"
};
function Sc(e) {
  let t = e.replace(/([一二][零〇一二三四五六七八九]{3})\s*年/g, (n, o) => `${[...o].map((r) => {
    var s;
    return (s = $c[r]) != null ? s : r;
  }).join("")}年`);
  return t = t.replace(/(?<!\d)([23]\d)\s*年(?!龄|纪)/g, (n, o) => `20${o}年`), t;
}
function Y(e) {
  return Math.min(ge, Math.max(fe, e));
}
function Zc(e) {
  const t = typeof e == "number" && Number.isFinite(e) ? e : Date.now(), n = new Date(t + bc);
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function X(e, t) {
  const n = new Date(Date.UTC(e.year, e.month - 1, e.day + t));
  return { year: n.getUTCFullYear(), month: n.getUTCMonth() + 1, day: n.getUTCDate() };
}
function H(e, t, n) {
  const o = e * 12 + (t - 1) + n, i = Math.floor(o / 12), r = (o % 12 + 12) % 12 + 1;
  return { year: Y(i), month: r };
}
function Tc(e, t) {
  const n = new Date(Date.UTC(e, t, 0)).getUTCDate();
  return Array.from({ length: n }, (o, i) => ({ year: e, month: t, day: i + 1 }));
}
function tt(e, t) {
  let n = e;
  return n = n.replace(
    /(?:出生[于在]?|生于|公历|阳历|农历|阴历)\s*(?:19\d{2}|20\d{2})\s*年?(?:\s*\d{1,2}\s*月(?:\s*\d{1,2}\s*[日号])?)?/g,
    " "
  ), n = n.replace(
    /(?:19\d{2}|20\d{2})\s*年?\s*(?:出生|生人|生的|生(?=[，。,\s]|$)|[男女](?=[，。,\s]|$))/g,
    " "
  ), n = n.replace(
    /(19\d{2}|20\d{2})\s*(?:年|[-/.])\s*\d{1,2}\s*(?:月|[-/.])\s*\d{1,2}\s*[日号]?/g,
    (o, i) => Number(i) < t - 12 ? " " : o
  ), n;
}
function Ec(e, t) {
  const n = tt(e, t.year), o = [], i = /* @__PURE__ */ new Set(), r = (c, u, m) => {
    if (c < fe || c > ge || u < 1 || u > 12 || m < 1 || m > 31) return;
    const g = `${c}-${u}-${m}`;
    i.has(g) || (i.add(g), o.push({ year: c, month: u, day: m }));
  }, s = /(19\d{2}|20\d{2})\s*(?:年|[-/.])\s*(\d{1,2})\s*(?:月|[-/.])\s*(\d{1,2})\s*[日号]?/g;
  for (const c of n.matchAll(s))
    r(Number(c[1]), Number(c[2]), Number(c[3]));
  const a = /(明年|后年|今年)?\s*(\d{1,2})\s*月\s*(\d{1,2})\s*[日号]/g;
  for (const c of n.matchAll(a)) {
    const u = c[1] || "", m = Number(c[2]), g = Number(c[3]);
    let f = t.year;
    u === "明年" ? f = t.year + 1 : u === "后年" ? f = t.year + 2 : !u && (m < t.month || m === t.month && g < t.day - 7) && (f = t.year + 1), r(f, m, g);
  }
  return o.slice(0, 5);
}
function At(e, t) {
  const n = tt(e, t.year), o = [], i = /* @__PURE__ */ new Set(), r = (a, c) => {
    if (a < fe || a > ge || c < 1 || c > 12) return;
    const u = `${a}-${c}`;
    i.has(u) || (i.add(u), o.push({ year: a, month: c }));
  }, s = /(?:(19\d{2}|20\d{2})\s*年|(明年|后年|今年))?\s*(\d{1,2})\s*月(?!\s*\d{1,2}\s*[日号])/g;
  for (const a of n.matchAll(s)) {
    const c = Number(a[3]);
    if (c < 1 || c > 12) continue;
    let u = t.year;
    a[1] ? u = Number(a[1]) : a[2] === "明年" ? u = t.year + 1 : a[2] === "后年" ? u = t.year + 2 : !a[1] && !a[2] && c < t.month && (u = t.year + 1), r(u, c);
  }
  return o.slice(0, 6);
}
function Oc(e, t) {
  const n = /明年/.test(e) ? t.year + 1 : t.year;
  return /Q1|第一季度|第1季度/i.test(e) ? [1, 2, 3].map((o) => ({ year: n, month: o })) : /Q2|第二季度|第2季度/i.test(e) ? [4, 5, 6].map((o) => ({ year: n, month: o })) : /Q3|第三季度|第3季度/i.test(e) ? [7, 8, 9].map((o) => ({ year: n, month: o })) : /Q4|第四季度|第4季度/i.test(e) ? [10, 11, 12].map((o) => ({ year: n, month: o })) : /明年上半年/.test(e) ? [1, 2, 3, 4, 5, 6].map((o) => ({ year: t.year + 1, month: o })) : /明年下半年/.test(e) ? [7, 8, 9, 10, 11, 12].map((o) => ({ year: t.year + 1, month: o })) : /上半年/.test(e) ? [1, 2, 3, 4, 5, 6].map((o) => ({ year: n, month: o })) : /下半年/.test(e) ? [7, 8, 9, 10, 11, 12].map((o) => ({ year: n, month: o })) : /明年初|明年开春|开春/.test(e) ? [2, 3, 4].map((o) => ({ year: t.year + 1, month: o })) : /年底前|今年底|过年前|春节前/.test(e) ? [0, 1, 2].map((o) => H(t.year, t.month, o)) : /金九银十/.test(e) ? [{ year: n, month: 9 }, { year: n, month: 10 }] : /春天/.test(e) ? [2, 3, 4].map((o) => ({ year: n, month: o })) : /夏天/.test(e) ? [5, 6, 7].map((o) => ({ year: n, month: o })) : /秋天/.test(e) ? [8, 9, 10].map((o) => ({ year: n, month: o })) : /冬天/.test(e) ? [{ year: n, month: 11 }, { year: n, month: 12 }, { year: n + 1, month: 1 }] : [];
}
function Nc(e, t) {
  const n = e.match(vc);
  if (!n) return [];
  const o = n[1], i = n[2], r = new Date(Date.UTC(t.year, t.month - 1, t.day)).getUTCDay(), s = r === 0 ? 7 : r, a = o.startsWith("下");
  if (i === "末") {
    const f = 6 - s + (a || s > 6 ? 7 : 0);
    return [X(t, f), X(t, f + 1)];
  }
  const u = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 7, 天: 7 }[i];
  if (!u) return [];
  let m = u - s;
  (a || m < 0 && !o.startsWith("这") && !o.startsWith("本")) && (m += 7);
  const g = X(t, m);
  return [X(g, -1), g, X(g, 1)];
}
function Ac(e, t) {
  if (!t || t < 1900 || t > 2050) return [];
  const n = /* @__PURE__ */ new Set(), o = /(\d{1,2})\s*岁?\s*(?:-|~|～|到|至)\s*(\d{1,2})\s*岁/g;
  for (const r of e.matchAll(o)) {
    const s = Number(r[1]), a = Number(r[2]);
    if (s >= 1 && a <= 100 && a >= s && a - s <= 8)
      for (let c = s; c <= a; c++) n.add(Y(t + c));
  }
  const i = /(\d{1,2})\s*岁(?:那年|的时候|左右|前后|运势|怎么样|好不好|适合)?/g;
  for (const r of e.matchAll(i)) {
    const s = Number(r[1]);
    s >= 1 && s <= 100 && n.add(Y(t + s));
  }
  return [...n].sort((r, s) => r - s);
}
function jc(e, t) {
  const n = tt(e, t), o = /* @__PURE__ */ new Set(), i = /(19\d{2}|20\d{2})\s*年?\s*(?:-|~|～|到|至)\s*(19\d{2}|20\d{2})\s*年?/g;
  for (const s of n.matchAll(i)) {
    const a = Number(s[1]), c = Number(s[2]);
    if (a >= fe && c <= ge && c >= a && c - a <= 10)
      for (let u = a; u <= c; u++) o.add(u);
  }
  const r = /(?<!\d)(19\d{2}|20\d{2})(?!\d)/g;
  for (const s of n.matchAll(r)) {
    const a = Number(s[1]);
    a >= fe && a <= ge && o.add(a);
  }
  return [...o].sort((s, a) => s - a);
}
function jt(e) {
  const t = /* @__PURE__ */ new Set();
  for (const i of e)
    t.add(Y(i - 1)), t.add(Y(i)), t.add(Y(i + 1));
  const n = [...t].sort((i, r) => i - r);
  if (n.length <= Le) return n;
  const o = new Set(e.slice(0, Le));
  for (const i of e)
    for (const r of [i - 1, i + 1]) {
      if (o.size >= Le) break;
      o.add(Y(r));
    }
  return [...o].sort((i, r) => i - r);
}
function Bc(e, t, n, o) {
  var k;
  const i = Zc(n), r = typeof t == "number" && Number.isInteger(t) && t >= fe && t <= ge ? t : i.year, s = { year: r, month: i.month, day: i.day }, a = Sc((e || "").trim());
  if (yc.test(a)) {
    const w = (k = At(a, s)[0]) != null ? k : /下个月|下月/.test(a) ? H(s.year, s.month, 1) : { year: s.year, month: s.month }, T = Tc(w.year, w.month), N = [w, H(w.year, w.month, 1)];
    return {
      focus: "full-month-days",
      granularity: "day",
      referenceYear: r,
      years: [...new Set([w.year, w.year + 1].map(Y))],
      explicitYears: [w.year],
      months: N,
      dates: T,
      reason: `整月流日窗（${w.year}年${w.month}月共${T.length}天）`
    };
  }
  if (_c.test(a)) {
    const y = new Date(Date.UTC(s.year, s.month - 1, s.day)).getUTCDay(), w = y === 0 ? 7 : y, T = /下周|下一周/.test(a) ? 8 - w : 0, N = Array.from({ length: 7 }, (L, U) => X(s, T + U)), C = [0, 1].map((L) => H(s.year, s.month, L));
    return {
      focus: "full-week-days",
      granularity: "day",
      referenceYear: r,
      years: [r, r + 1].map(Y),
      explicitYears: [],
      months: C,
      dates: N,
      reason: "整周流日窗（7天）"
    };
  }
  const c = Ec(a, s);
  if (c.length > 0) {
    const y = c[0], w = c.length === 1 ? [X(y, -1), y, X(y, 1)] : c, T = [0, 1, 2].map((C) => H(y.year, y.month, C)), N = [...new Set([y.year, y.year + 1].map(Y))];
    return {
      focus: "explicit-dates",
      granularity: "day",
      referenceYear: r,
      years: N,
      explicitYears: [y.year],
      months: T,
      dates: w,
      reason: `指定日期流日窗（${c.map((C) => `${C.month}月${C.day}日`).join("、")}）`
    };
  }
  const u = Nc(a, s);
  if (u.length > 0) {
    const y = [0, 1].map((w) => H(s.year, s.month, w));
    return {
      focus: "day-term",
      granularity: "day",
      referenceYear: r,
      years: [r, r + 1].map(Y),
      explicitYears: [],
      months: y,
      dates: u,
      reason: `指定星期流日窗（${u.length}天）`
    };
  }
  if (zc.test(a)) {
    let y = 0, w = 5;
    /大前天/.test(a) ? (y = -3, w = 4) : /前天/.test(a) ? (y = -2, w = 4) : /昨天|昨日/.test(a) ? (y = -1, w = 4) : /大后天/.test(a) ? (y = 2, w = 4) : /后天/.test(a) ? (y = 1, w = 4) : /明天|明日/.test(a) ? (y = 1, w = 5) : /十天半个月|半个月/.test(a) && (y = 0, w = 10);
    const T = Array.from({ length: w }, (C, L) => X(s, y + L)), N = [0, 1, 2].map((C) => H(s.year, s.month, C));
    return {
      focus: "day-term",
      granularity: "day",
      referenceYear: r,
      years: [r, r + 1].map(Y),
      explicitYears: [],
      months: N,
      dates: T,
      reason: `近日/择日流日窗（${w}天+3月）`
    };
  }
  const m = At(a, s), g = Oc(a, s);
  if (m.length > 0 || g.length > 0 || wc.test(a)) {
    let y;
    if (m.length >= 2)
      y = m.slice(0, 6);
    else if (m.length === 1) {
      const T = m[0];
      y = [-1, 0, 1, 2].map((N) => H(T.year, T.month, N));
    } else if (g.length > 0)
      y = g.slice(0, 6);
    else {
      const T = /未来[五六56]个月|半年/.test(a) ? 6 : 4, N = /下个月|下月/.test(a) ? 1 : 0;
      y = Array.from({ length: T }, (C, L) => H(s.year, s.month, N + L));
    }
    const w = [...new Set([r, r + 1, ...y.map((T) => T.year)].map(Y))].sort((T, N) => T - N).slice(0, 3);
    return {
      focus: "month-term",
      granularity: "month",
      referenceYear: r,
      years: w,
      explicitYears: [],
      months: y,
      dates: [],
      reason: `近期流月窗（${y.length}个月）`
    };
  }
  const f = Ac(a, o);
  if (f.length > 0) {
    const y = jt(f);
    return {
      focus: "explicit-years",
      granularity: "year",
      referenceYear: r,
      years: y,
      explicitYears: f,
      months: [],
      dates: [],
      reason: `指定年龄换算流年（${f.join("、")}）`
    };
  }
  const b = jc(a, r);
  if (b.length > 0) {
    const y = jt(b);
    return {
      focus: "explicit-years",
      granularity: "year",
      referenceYear: r,
      years: y,
      explicitYears: b,
      months: [],
      dates: [],
      reason: `指定年份（${b.join("、")}）前后扩窗`
    };
  }
  if (kc.test(a))
    return {
      focus: "lifetime",
      granularity: "lifetime",
      referenceYear: r,
      years: [r, r + 1, r + 2].map(Y),
      explicitYears: [],
      months: [],
      dates: [],
      reason: "长期大运走势（附近期3年流年）"
    };
  if (xc.test(a))
    return {
      focus: "medium-term",
      granularity: "year",
      referenceYear: r,
      years: [r, r + 1, r + 2, r + 3, r + 4].map(Y),
      explicitYears: [],
      months: [],
      dates: [],
      reason: "中期多年流年（5年窗）"
    };
  if (Ic.test(a)) {
    const y = [0, 1, 2].map((w) => H(s.year, s.month, w));
    return {
      focus: "short-term",
      granularity: "month",
      referenceYear: r,
      years: [r, r + 1, r + 2].map(Y),
      explicitYears: [],
      months: y,
      dates: [],
      reason: "近期流月与今明流年（3月+3年窗）"
    };
  }
  return {
    focus: "default",
    granularity: "year",
    referenceYear: r,
    years: [r, r + 1, r + 2].map(Y),
    explicitYears: [],
    months: [],
    dates: [],
    reason: "常规默认近期流年（3年窗）"
  };
}
export {
  Pn as A,
  Ka as B,
  Ga as C,
  de as D,
  _n as E,
  Aa as F,
  ja as G,
  hc as H,
  Xa as I,
  Mc as J,
  Dc as a,
  Nt as b,
  Tt as c,
  Cc as d,
  Ya as e,
  Rc as f,
  Yc as g,
  Uc as h,
  Bc as i,
  jn as j,
  Lc as k,
  cc as l,
  Fc as m,
  pc as n,
  On as o,
  mc as p,
  Pa as q,
  qc as r,
  se as s,
  Jc as t,
  xn as u,
  Ma as v,
  dc as w,
  ve as x,
  Ba as y,
  Va as z
};
