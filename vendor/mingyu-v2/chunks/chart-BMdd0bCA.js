const p = Math.PI / 180, R = p / 3600, E = 2451545, ft = 0.0057755183, k = 2 * Math.PI, Vt = 299792.458 * 86400;
function u(s, n) {
  const t = s % n;
  return t !== 0 && t < 0 != n < 0 ? t + n : t;
}
function Jt(s, n, t, o = 0, c = 0, a = 0) {
  const e = (o + c / 60 + a / 3600) / 24;
  n <= 2 && (s -= 1, n += 12);
  const r = Math.floor(s / 100), i = 2 - r + Math.floor(r / 4);
  return Math.floor(365.25 * (s + 4716)) + Math.floor(30.6001 * (n + 1)) + t + i - 1524.5 + e;
}
const st = [
  [1955, 31.1],
  [1960, 33.2],
  [1965, 35.7],
  [1970, 40.2],
  [1975, 45.5],
  [1980, 50.5],
  [1985, 54.3],
  [1990, 56.9],
  [1995, 60.8],
  [2e3, 63.8],
  [2005, 64.7],
  [2010, 66.1],
  [2015, 67.6],
  [2020, 69.4],
  [2025, 69.2]
];
function Gt(s) {
  const n = 2e3 + (s - E) / 365.25;
  if (n >= 1955 && n <= 2025)
    for (let c = 0; c < st.length - 1; c++) {
      const [a, e] = st[c], [r, i] = st[c + 1];
      if (n >= a && n <= r)
        return e + (i - e) * (n - a) / (r - a);
    }
  if (n > 2025) {
    const c = n - 2025;
    return 69.2 - 0.04 * c + 32 * (c / 100) ** 2;
  }
  let t;
  if (n >= 1941 && n < 1955)
    return t = n - 1950, 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547;
  if (n >= 1920 && n < 1941)
    return t = n - 1920, 21.2 + 0.84493 * t - 0.0761 * t * t + 20936e-7 * t ** 3;
  if (n >= 1900 && n < 1920)
    return t = n - 1900, -2.79 + 1.494119 * t - 0.0598939 * t * t + 61966e-7 * t ** 3 - 197e-6 * t ** 4;
  if (n >= 1860 && n < 1900)
    return t = n - 1860, 7.62 + 0.5737 * t - 0.251754 * t * t + 0.01680668 * t ** 3 - 4473624e-10 * t ** 4 + t ** 5 / 233174;
  if (n >= 1800 && n < 1860)
    return t = n - 1800, 13.72 - 0.332447 * t + 68612e-7 * t * t + 41116e-7 * t ** 3 - 37436e-8 * t ** 4 + 121272e-10 * t ** 5 - 1699e-10 * t ** 6 + 875e-12 * t ** 7;
  const o = (n - 1820) / 100;
  return -20 + 32 * o * o;
}
function N(s) {
  return s + Gt(s) / 86400;
}
function Z(s, n) {
  const t = s.earthPack;
  if (!t)
    return pt(s.vsop.earth, n);
  const [o, c, a] = new X(t).xyz(n);
  let e = u(Math.atan2(c, o), k), r = Math.atan2(a, Math.hypot(o, c));
  const i = Math.sqrt(o * o + c * c + a * a);
  return [e, r] = D(e, r, E, n), [u(e, k), r, i];
}
function pt(s, n) {
  const t = (n - E) / 365250, o = [];
  for (const c of [s.L, s.B, s.R]) {
    let a = 0, e = 1;
    for (const r of c) {
      let i = 0;
      for (const [h, l, m] of r)
        i += h * Math.cos(l + m * t);
      a += i * e, e *= t;
    }
    o.push(a);
  }
  return [u(o[0], k), o[1], o[2]];
}
function q(s, n) {
  const t = (n - E) / 36525, o = (297.85036 + 445267.11148 * t - 19142e-7 * t * t + t ** 3 / 189474) * p, c = (357.52772 + 35999.05034 * t - 1603e-7 * t * t - t ** 3 / 3e5) * p, a = (134.96298 + 477198.867398 * t + 86972e-7 * t * t + t ** 3 / 5620) * p, e = (93.27191 + 483202.017538 * t - 36825e-7 * t * t + t ** 3 / 327270) * p, r = (125.04452 - 1934.136261 * t + 20708e-7 * t * t + t ** 3 / 45e4) * p;
  let i = 0, h = 0;
  const l = s.nutation;
  for (let m = l.length - 1; m >= 0; m--) {
    const [f, M, d, P, g, y, S, x, A] = l[m], _ = f * o + M * c + d * a + P * e + g * r;
    i += Math.sin(_) * (y + S * t), h += Math.cos(_) * (x + A * t);
  }
  return [i * 1e-4 * R, h * 1e-4 * R];
}
function Wt(s) {
  const n = (s - E) / 36525;
  return (84381.448 - 46.815 * n - 59e-5 * n * n + 1813e-6 * n ** 3) * R;
}
function V(s, n) {
  return Wt(n) + q(s, n)[1];
}
function qt(s, n, t) {
  const o = (t - E) / 36525, c = s - (1.397 + 31e-5 * o) * o * p, a = -0.09033 * R + 0.03916 * R * (Math.cos(c) + Math.sin(c)) * Math.tan(n), e = 0.03916 * R * (Math.cos(c) - Math.sin(c));
  return [s + a, n + e];
}
const dt = [
  [5851.607687, -0.1189, -28913e-8, 101e-9],
  [-1600.8863, 1.1689818, -2e-7, -437e-9]
], Yt = [
  [708.15, -5486.751211, -684.66156, 667.66673, -5523.863691],
  [2309, -17.127623, 2446.28388, -2354.886252, -549.74745],
  [1620, -617.517403, 399.671049, -428.152441, -310.998056],
  [492.2, 413.44294, -356.652376, 376.202861, 421.535876],
  [1183, 78.614193, -186.387003, 184.778874, -36.776172],
  [622, -180.732815, -316.80007, 335.321713, -145.278396],
  [882, -87.676083, 198.296701, -185.138669, -34.74445],
  [547, 46.140315, 101.135679, -120.97283, 22.885731]
], Pt = [
  [5453.282155, 0.4252841, -37173e-8, -152e-9],
  [-73750.93035, -0.7675452, -18725e-8, 231e-9]
], Kt = [
  [256.75, -819.940624, 75004.344875, 81491.287984, 1558.515853],
  [708.15, -8444.676815, 624.033993, 787.163481, 7774.939698],
  [274.2, 2600.009459, 1251.136893, 1251.296102, -2219.534038],
  [241.45, 2755.17563, -1102.212834, -1257.950837, -2523.969396],
  [2309, -167.659835, -2660.66498, -2966.79973, 247.850422],
  [492.2, 871.855056, 699.291817, 639.744522, -846.485643],
  [396.1, 44.769698, 153.16722, 131.600209, -1393.124055],
  [288.9, -512.313065, -950.865637, -445.040117, 368.526116],
  [231.1, -819.415595, 499.754645, 584.522874, 749.045012],
  [1610, -538.071099, -145.18821, -89.756563, 444.704518],
  [620, -189.793622, 558.116553, 524.42963, 235.934465],
  [157.87, -402.922932, -23.923029, -13.549067, 374.049623],
  [220.3, 179.516345, -165.405086, -210.157124, -171.33018],
  [1200, -9.814756, 9.344131, -44.919798, -22.899655]
], yt = 84381.406 * R, _t = 84381.448 * R;
function Xt(s) {
  const n = (s - E) / 36525;
  let t = 0, o = 0;
  const c = 2 * Math.PI * n;
  for (const [h, l, m, f, M] of Yt) {
    const d = c / h, P = Math.cos(d), g = Math.sin(d);
    t += P * l + g * f, o += P * m + g * M;
  }
  let a = 1;
  for (let h = 0; h < 4; h++)
    t += dt[0][h] * a, o += dt[1][h] * a, a *= n;
  t *= R, o *= R;
  const e = Math.sqrt(Math.max(1 - t * t - o * o, 0)), r = Math.sin(yt), i = Math.cos(yt);
  return [t, -o * i - e * r, -o * r + e * i];
}
function Qt(s) {
  const n = (s - E) / 36525;
  let t = 0, o = 0;
  const c = 2 * Math.PI * n;
  for (const [e, r, i, h, l] of Kt) {
    const m = c / e, f = Math.cos(m), M = Math.sin(m);
    t += f * r + M * h, o += f * i + M * l;
  }
  let a = 1;
  for (let e = 0; e < 4; e++)
    t += Pt[0][e] * a, o += Pt[1][e] * a, a *= n;
  return t *= R, o *= R, [t, o, Math.sqrt(Math.max(1 - t * t - o * o, 0))];
}
function it(s) {
  const n = Qt(s), t = Xt(s), o = [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ], c = Math.sqrt(o[0] ** 2 + o[1] ** 2 + o[2] ** 2), a = [o[0] / c, o[1] / c, o[2] / c], e = [
    t[1] * a[2] - t[2] * a[1],
    t[2] * a[0] - t[0] * a[2],
    t[0] * a[1] - t[1] * a[0]
  ];
  return [a, e, t];
}
function D(s, n, t, o) {
  const c = Math.cos(n), a = [c * Math.cos(s), c * Math.sin(s), Math.sin(n)], [e, r, i] = it(t), h = [0, 1, 2].map((d) => e[d] * a[0] + r[d] * a[1] + i[d] * a[2]), [l, m, f] = it(o), M = [
    l[0] * h[0] + l[1] * h[1] + l[2] * h[2],
    m[0] * h[0] + m[1] * h[1] + m[2] * h[2],
    f[0] * h[0] + f[1] * h[1] + f[2] * h[2]
  ];
  return [
    u(Math.atan2(M[1], M[0]), k),
    Math.asin(Math.max(-1, Math.min(1, M[2])))
  ];
}
function Lt(s, n) {
  const [t, o, c] = s, a = Math.sin(_t), e = Math.cos(_t), r = [t, o * e - c * a, o * a + c * e], [i, h, l] = it(n);
  return [
    i[0] * r[0] + i[1] * r[1] + i[2] * r[2],
    h[0] * r[0] + h[1] * r[1] + h[2] * r[2],
    l[0] * r[0] + l[1] * r[1] + l[2] * r[2]
  ];
}
function xt(s, n, t) {
  const [o, c, a] = Z(s, t), [e, r, i] = pt(s.vsop[n], t);
  return [
    i * Math.cos(r) * Math.cos(e) - a * Math.cos(c) * Math.cos(o),
    i * Math.cos(r) * Math.sin(e) - a * Math.cos(c) * Math.sin(o),
    i * Math.sin(r) - a * Math.sin(c)
  ];
}
function Zt(s, n, t) {
  let [o, c, a] = xt(s, n, t), e = Math.sqrt(o * o + c * c + a * a);
  for (let h = 0; h < 2; h++) {
    const l = ft * e;
    [o, c, a] = xt(s, n, t - l), e = Math.sqrt(o * o + c * c + a * a);
  }
  let r = u(Math.atan2(c, o), k), i = Math.atan2(a, Math.sqrt(o * o + c * c));
  return [r, i] = qt(r, i, t), r = u(r + q(s, t)[0], k), [r, i, e];
}
function Ut(s, n) {
  const [t, o, c] = Z(s, n);
  let a = u(t + Math.PI, k), e = -o;
  return [a, e] = qt(a, e, n), a -= 20.4898 * R / c, a = u(a + q(s, n)[0], k), [a, e, c];
}
function Dt(s) {
  const n = (218.3164477 + 481267.88123421 * s - 15786e-7 * s * s + s ** 3 / 538841 - s ** 4 / 65194e3) * p, t = (297.8501921 + 445267.1114034 * s - 18819e-7 * s * s + s ** 3 / 545868 - s ** 4 / 113065e3) * p, o = (357.5291092 + 35999.0502909 * s - 1535e-7 * s * s + s ** 3 / 2449e4) * p, c = (134.9633964 + 477198.8675055 * s + 87414e-7 * s * s + s ** 3 / 69699 - s ** 4 / 14712e3) * p, a = (93.272095 + 483202.0175233 * s - 36539e-7 * s * s - s ** 3 / 3526e3 + s ** 4 / 86331e4) * p;
  return [n, t, o, c, a];
}
function mt(s, n) {
  const t = (n - E) / 36525, [o, c, a, e, r] = Dt(t), i = (119.75 + 131.849 * t) * p, h = (53.09 + 479264.29 * t) * p, l = (313.45 + 481266.484 * t) * p, m = 1 - 2516e-6 * t - 74e-7 * t * t, f = m * m;
  let M = 3958 * Math.sin(i) + 1962 * Math.sin(o - r) + 318 * Math.sin(h), d = 0, P = -2235 * Math.sin(o) + 382 * Math.sin(l) + 175 * Math.sin(i - r) + 175 * Math.sin(i + r) + 127 * Math.sin(o - e) - 115 * Math.sin(o + e);
  for (const [g, y, S, x, A, _] of s.moonMeeus.ta) {
    const I = g * c + y * a + S * e + x * r, b = Math.abs(y) === 1 ? m : Math.abs(y) === 2 ? f : 1;
    M += A * Math.sin(I) * b, d += _ * Math.cos(I) * b;
  }
  for (const [g, y, S, x, A] of s.moonMeeus.tb) {
    const _ = g * c + y * a + S * e + x * r, I = Math.abs(y) === 1 ? m : Math.abs(y) === 2 ? f : 1;
    P += A * Math.sin(_) * I;
  }
  return [
    u(o + M * 1e-6 * p, k),
    P * 1e-6 * p,
    385000.56 + d * 1e-3
  ];
}
function jt(s, n) {
  const [t, o, c] = mt(s, n);
  return [u(t + q(s, n)[0], k), o, c];
}
function Q(s, n) {
  let t = 0, o = 0;
  for (let c = s.length - 1; c >= 1; c--)
    [t, o] = [2 * n * t - o + s[c], t];
  return n * t - o + s[0];
}
function tn(s, n, t) {
  const o = s.length, c = new Array(o).fill(0);
  for (let a = o - 1; a >= 1; a--)
    c[a - 1] = (a + 1 < o ? c[a + 1] : 0) + 2 * a * s[a];
  return c[0] *= 0.5, [Q(s, n), Q(c.slice(0, Math.max(o - 1, 1)), n) / t];
}
class X {
  jd0;
  seg;
  segments;
  jd1;
  scale;
  constructor(n) {
    var t;
    this.jd0 = n.jd0, this.seg = n.seg_days, this.segments = n.segments, this.jd1 = this.jd0 + this.seg * this.segments.length, this.scale = (t = n.scale) != null ? t : 1;
  }
  locate(n) {
    if (n < this.jd0 || n > this.jd1)
      throw new RangeError(`jd ${n} outside fitted range ${this.jd0}-${this.jd1}`);
    const t = Math.min(Math.floor((n - this.jd0) / this.seg), this.segments.length - 1), o = 2 * (n - (this.jd0 + t * this.seg)) / this.seg - 1;
    return [t, o];
  }
  xyz(n) {
    const [t, o] = this.locate(n), c = this.segments[t];
    return [
      Q(c[0], o) * this.scale,
      Q(c[1], o) * this.scale,
      Q(c[2], o) * this.scale
    ];
  }
  xyzVel(n) {
    const [t, o] = this.locate(n), c = this.segments[t], a = this.seg / 2, e = [], r = [];
    for (const i of c) {
      const [h, l] = tn(i, o, a);
      e.push(h * this.scale), r.push(l * this.scale);
    }
    return [e, r];
  }
}
function nn(s, n, t) {
  let [o, c, a] = n.xyz(t);
  const e = Math.sqrt(o * o + c * c + a * a), r = e / Vt;
  [o, c, a] = n.xyz(t - r);
  let i = u(Math.atan2(c, o), k), h = Math.atan2(a, Math.sqrt(o * o + c * c));
  return [i, h] = D(i, h, E, t), i = u(i + q(s, t)[0], k), [i, h, e];
}
function sn(s, n, t) {
  const [[o, c, a], [e, r, i]] = n.xyzVel(t), h = [
    c * i - a * r,
    a * e - o * i,
    o * r - c * e
  ], [l, m] = Lt(h, t), f = u(Math.atan2(l, -m), k);
  return u(f + q(s, t)[0], k);
}
function on(s, n) {
  const t = (n - E) / 36525, o = (125.0445479 - 1934.1362891 * t + 20754e-7 * t * t + t ** 3 / 467441 - t ** 4 / 60616e3) * p;
  return u(o + q(s, n)[0], k);
}
function an(s, n) {
  const o = (x) => {
    const [A, _, I] = mt(s, x);
    return [
      I * Math.cos(_) * Math.cos(A),
      I * Math.cos(_) * Math.sin(A),
      I * Math.sin(_)
    ];
  }, [c, a, e] = o(n - 0.01), [r, i, h] = o(n + 0.01), [l, m, f] = o(n), M = (r - c) / (2 * 0.01), d = (i - a) / (2 * 0.01), P = (h - e) / (2 * 0.01), g = m * P - f * d, y = f * M - l * P, S = u(Math.atan2(g, -y), k);
  return u(S + q(s, n)[0], k);
}
function ht(s, n, t) {
  const o = u(Math.atan2(Math.sin(s) * Math.cos(t) - Math.tan(n) * Math.sin(t), Math.cos(s)), k), c = Math.asin(Math.sin(n) * Math.cos(t) + Math.cos(n) * Math.sin(t) * Math.sin(s));
  return [o, c];
}
const $t = {
  lahiri: 23.857092325,
  fagan_bradley: 24.740299966,
  krishnamurti: 23.760240012,
  raman: 22.410791012,
  yukteshwar: 22.478803
};
function cn(s, n) {
  const t = $t[n];
  if (t === void 0)
    throw new Error(`unknown ayanamsa ${n}`);
  const [o] = D(t * p, 0, E, s);
  return o / p;
}
function en(s, n) {
  const t = (n - E) / 36525, [o, , , c] = Dt(t), a = o - c + Math.PI, e = (125.0445479 - 1934.1362891 * t + 20754e-7 * t * t + t ** 3 / 467441 - t ** 4 / 60616e3) * p, r = 5.145396374 * p, i = a - e, h = Math.asin(Math.sin(r) * Math.sin(i));
  let l = e + Math.atan2(Math.cos(r) * Math.sin(i), Math.cos(i));
  return l = u(l + q(s, n)[0], k), [l, h];
}
const rn = 403503.2356 * 86400 ** 2;
function Bt(s, n, t, o, c, a, e, r, i) {
  const h = rn, l = Math.sqrt(n * n + t * t + o * o), m = c * c + a * a + e * e, f = n * c + t * a + o * e, M = (m * n - f * c) / h - n / l, d = (m * t - f * a) / h - t / l, P = (m * o - f * e) / h - o / l, g = Math.sqrt(M * M + d * d + P * P), S = 1 / (2 / l - m / h) * (1 + g) / g;
  let x = -M * S, A = -d * S, _ = -P * S;
  i && ([x, A, _] = Lt([x, A, _], r));
  const I = u(Math.atan2(A, x) + q(s, r)[0], k), b = Math.atan2(_, Math.hypot(x, A));
  return [I, b, Math.sqrt(x * x + A * A + _ * _)];
}
function hn(s, n, t) {
  const [[o, c, a], [e, r, i]] = n.xyzVel(t);
  return Bt(s, o, c, a, e, r, i, t, !0);
}
function un(s, n) {
  const o = (M) => {
    const [d, P, g] = mt(s, M);
    return [
      g * Math.cos(P) * Math.cos(d),
      g * Math.cos(P) * Math.sin(d),
      g * Math.sin(P)
    ];
  }, [c, a, e] = o(n - 0.01), [r, i, h] = o(n + 0.01), [l, m, f] = o(n);
  return Bt(s, l, m, f, (r - c) / (2 * 0.01), (i - a) / (2 * 0.01), (h - e) / (2 * 0.01), n, !1);
}
class ln {
  els;
  epoch;
  constructor(n, t) {
    this.els = n, this.epoch = t;
  }
  xyz(n) {
    const { a: t, e: o, i: c, node: a, peri: e, M0: r, n: i } = this.els, h = r + i * (n - this.epoch);
    let l = h;
    for (let _ = 0; _ < 30; _++)
      l = l - (l - o * Math.sin(l) - h) / (1 - o * Math.cos(l));
    const m = t * (Math.cos(l) - o), f = t * Math.sqrt(1 - o * o) * Math.sin(l), M = Math.cos(e), d = Math.sin(e), P = Math.cos(a), g = Math.sin(a), y = Math.cos(c), S = Math.sin(c), x = m * M - f * d, A = m * d + f * M;
    return [x * P - A * g * y, x * g + A * P * y, A * S];
  }
}
const ot = 6378.14 / 1495978707e-1, At = 0.99664719;
function wt(s, n, t, o, c, a, e) {
  const r = Math.atan(At * Math.tan(c)), i = At * Math.sin(r) + a / 6378140 * Math.sin(c), h = Math.cos(r) + a / 6378140 * Math.cos(c), l = ot * h * Math.cos(o), m = ot * h * Math.sin(o), f = ot * i, [M, d] = ht(s, n, e), P = t * Math.cos(d) * Math.cos(M), g = t * Math.cos(d) * Math.sin(M), y = t * Math.sin(d), S = P - l, x = g - m, A = y - f, _ = Math.atan2(x, S), I = Math.atan2(A, Math.hypot(S, x)), b = u(Math.atan2(Math.sin(_) * Math.cos(e) + Math.tan(I) * Math.sin(e), Math.cos(_)), k), O = Math.asin(Math.sin(I) * Math.cos(e) - Math.cos(I) * Math.sin(e) * Math.sin(_));
  return [b, O, Math.sqrt(S * S + x * x + A * A)];
}
function Tt(s, n) {
  const t = (n - E) / 36525, o = (34.35 + 3034.9057 * t) * p, c = (50.08 + 1222.1138 * t) * p, a = (238.96 + 144.96 * t) * p;
  let e = 0, r = 0, i = 0;
  for (const [h, l, m, f, M, d, P, g, y] of s.pluto) {
    const S = h * o + l * c + m * a, x = Math.sin(S), A = Math.cos(S);
    e += f * x + M * A, r += d * x + P * A, i += g * x + y * A;
  }
  return [
    (e + 238.958116 + 144.96 * t) * p,
    (r - 3.908239) * p,
    i + 40.7241346
  ];
}
function Mn(s, n) {
  const t = (b) => Tt(s, b), [o, c, a] = Z(s, n), [e, r] = D(o, c, n, E), i = a * Math.cos(r) * Math.cos(e), h = a * Math.cos(r) * Math.sin(e), l = a * Math.sin(r), m = (b) => {
    const [O, C, z] = t(b);
    return [
      z * Math.cos(C) * Math.cos(O) - i,
      z * Math.cos(C) * Math.sin(O) - h,
      z * Math.sin(C) - l
    ];
  };
  let [f, M, d] = m(n), P = Math.sqrt(f * f + M * M + d * d);
  for (let b = 0; b < 2; b++)
    [f, M, d] = m(n - ft * P), P = Math.sqrt(f * f + M * M + d * d);
  let g = u(Math.atan2(M, f), k), y = Math.atan2(d, Math.sqrt(f * f + M * M));
  [g, y] = D(g, y, E, n);
  const S = (n - E) / 36525, x = u(o + Math.PI, k), A = 20.4898 * R, _ = 0.016708634 - 42037e-9 * S, I = (102.93735 + 1.71946 * S) * p;
  return g += (-A * Math.cos(x - g) + _ * A * Math.cos(I - g)) / Math.cos(y), y += -A * Math.sin(y) * (Math.sin(x - g) - _ * Math.sin(I - g)), g = u(g + q(s, n)[0], k), [g, y, P];
}
function St(s, n, t) {
  const [o, c, a] = Z(s, t), [e, r] = D(o, c, t, E), i = a * Math.cos(r) * Math.cos(e), h = a * Math.cos(r) * Math.sin(e), l = a * Math.sin(r), m = (b) => {
    const [O, C, z] = n.xyz(b);
    return [O - i, C - h, z - l];
  };
  let [f, M, d] = m(t), P = Math.sqrt(f * f + M * M + d * d);
  for (let b = 0; b < 2; b++)
    [f, M, d] = m(t - ft * P), P = Math.sqrt(f * f + M * M + d * d);
  let g = u(Math.atan2(M, f), k), y = Math.atan2(d, Math.sqrt(f * f + M * M));
  [g, y] = D(g, y, E, t);
  const S = (t - E) / 36525, x = u(o + Math.PI, k), A = 20.4898 * R, _ = 0.016708634 - 42037e-9 * S, I = (102.93735 + 1.71946 * S) * p;
  return g += (-A * Math.cos(x - g) + _ * A * Math.cos(I - g)) / Math.cos(y), y += -A * Math.sin(y) * (Math.sin(x - g) - _ * Math.sin(I - g)), g = u(g + q(s, t)[0], k), [g, y, P];
}
const w = 2 * Math.PI;
function fn(s) {
  const n = (s - E) / 36525, t = 280.46061837 + 360.98564736629 * (s - E) + 387933e-9 * n * n - n ** 3 / 3871e4;
  return u(t, 360) * p;
}
function ut(s, n) {
  const t = N(n), [o] = q(s, t), c = V(s, t);
  return u(fn(n) + o * Math.cos(c), w);
}
function G(s, n, t) {
  return u(Math.atan2(Math.sin(s), Math.cos(s) * Math.cos(t) - Math.sin(t) * Math.tan(n)), w);
}
function gt(s, n) {
  return u(Math.atan2(Math.sin(s), Math.cos(s) * Math.cos(n)), w);
}
function J(s, n, t) {
  let o = G(s + Math.PI / 2, n, t);
  return u(o - gt(s, t), w) >= Math.PI && (o = u(o + Math.PI, w)), o;
}
function pn(s, n, t, o) {
  const c = N(n), a = V(s, c), e = u(ut(s, n) + o * p, w), r = t * p, i = gt(e, a);
  return [J(e, r, a), i, e, a];
}
function mn(s, n, t) {
  const o = n >= 0 ? Math.PI / 2 - n : -Math.PI / 2 - n;
  let c = G(s + 3 * Math.PI / 2, o, t);
  const a = Math.cos(c), e = Math.sin(c) * Math.cos(t);
  a * -Math.sin(s) + e * Math.cos(s) > 0 && (c = u(c + Math.PI, w));
  const r = G(s + Math.PI / 2, 0, t);
  return [c, r];
}
function It(s) {
  const n = Math.floor(s / (30 * p)) * 30 * p;
  return Array.from({ length: 12 }, (t, o) => u(n + o * 30 * p, w));
}
function gn(s) {
  return Array.from({ length: 12 }, (n, t) => u(s + t * 30 * p, w));
}
function dn(s, n) {
  const t = u(n + Math.PI, w), o = u(s + Math.PI, w), c = (r, i) => u(i - r, w), a = new Array(12).fill(0);
  a[0] = s, a[9] = n;
  let e = c(n, s) / 3;
  return a[10] = u(n + e, w), a[11] = u(n + 2 * e, w), e = c(s, t) / 3, a[1] = u(s + e, w), a[2] = u(s + 2 * e, w), a[3] = t, a[6] = o, a[4] = u(a[10] + Math.PI, w), a[5] = u(a[11] + Math.PI, w), a[7] = u(a[1] + Math.PI, w), a[8] = u(a[2] + Math.PI, w), a;
}
function T(s) {
  return u(s + Math.PI, w) - Math.PI;
}
function U(s) {
  for (const n of [3, 4, 5])
    s[n] = u(s[n + 6] + Math.PI, w);
  for (const n of [6, 7, 8])
    s[n] = u(s[n - 6] + Math.PI, w);
  return s;
}
function j(s, n, t, o) {
  const c = new Array(12).fill(0);
  let a = gt(s, t), e = G(s + Math.PI / 2, n, t);
  return u(e - a, w) >= Math.PI && (e = u(e + Math.PI, w), o && (a = u(a + Math.PI, w))), c[0] = e, c[9] = a, c;
}
function Nt(s, n, t) {
  const o = Math.atan2(Math.sin(s) * Math.cos(t), Math.cos(s));
  return Math.sin(n - o) > 0 ? u(s + Math.PI, w) : s;
}
function bt(s, n, t) {
  const o = T(s - n);
  return (t >= 0 ? o >= 0 && o <= t : o >= t && o <= 0) ? s : u(s + Math.PI, w);
}
function Pn(s, n, t) {
  if (Math.abs(n) >= Math.PI / 2 - t)
    throw new RangeError("koch undefined at polar latitudes");
  const o = j(s, n, t, !1), c = Math.asin(Math.sin(t) * Math.sin(o[9])), a = Math.tan(n) * Math.tan(c);
  if (Math.abs(a) > 1)
    throw new RangeError("koch undefined: MC degree circumpolar");
  const e = Math.PI / 2 + Math.asin(a);
  return o[10] = J(s - 2 * e / 3, n, t), o[11] = J(s - e / 3, n, t), o[1] = J(s + e / 3, n, t), o[2] = J(s + 2 * e / 3, n, t), U(o);
}
function yn(s, n, t) {
  const o = j(s, n, t, !0);
  for (const [c, a] of [[10, 30], [11, 60], [1, 120], [2, 150]]) {
    const e = Math.atan(Math.tan(n) * Math.sin(a * p));
    o[c] = Nt(G(s + a * p, e, t), s, t);
  }
  return U(o);
}
function _n(s, n, t) {
  const o = j(s, n, t, !0), c = [
    -Math.sin(n) * Math.cos(s),
    -Math.sin(n) * Math.sin(s),
    Math.cos(n)
  ], a = [
    Math.cos(n) * Math.cos(s),
    Math.cos(n) * Math.sin(s),
    Math.sin(n)
  ], e = [-Math.sin(s), Math.cos(s), 0], r = [0, -Math.sin(t), Math.cos(t)], i = (M) => {
    const d = M * p, P = [
      e[0] * Math.cos(d) + a[0] * Math.sin(d),
      e[1] * Math.cos(d) + a[1] * Math.sin(d),
      e[2] * Math.cos(d) + a[2] * Math.sin(d)
    ], g = [
      c[1] * P[2] - c[2] * P[1],
      c[2] * P[0] - c[0] * P[2],
      c[0] * P[1] - c[1] * P[0]
    ], y = [
      g[1] * r[2] - g[2] * r[1],
      g[2] * r[0] - g[0] * r[2],
      g[0] * r[1] - g[1] * r[0]
    ];
    return u(Math.atan2(y[1] * Math.cos(t) + y[2] * Math.sin(t), y[0]), w);
  };
  for (const [M, d] of [[10, 30], [11, 60], [1, 120], [2, 150]])
    o[M] = i(d);
  const h = o[9], l = o[0], m = T(l - h), f = T(u(h + Math.PI, w) - l);
  for (const M of [10, 11])
    o[M] = bt(o[M], h, m);
  for (const M of [1, 2])
    o[M] = bt(o[M], l, f);
  return Math.abs(T(o[10] - h)) > Math.abs(T(o[11] - h)) && ([o[10], o[11]] = [o[11], o[10]]), Math.abs(T(o[1] - l)) > Math.abs(T(o[2] - l)) && ([o[1], o[2]] = [o[2], o[1]]), U(o);
}
function xn(s, n, t) {
  const o = j(s, n, t, !1), c = Math.asin(Math.sin(t) * Math.sin(o[0])), a = Math.max(-1, Math.min(1, Math.tan(n) * Math.tan(c))), e = Math.asin(a), r = Math.PI / 2 + e, i = Math.PI / 2 - e, h = [
    [10, s + r / 3],
    [11, s + 2 * r / 3],
    [1, s + Math.PI - 2 * i / 3],
    [2, s + Math.PI - i / 3]
  ];
  for (const [l, m] of h)
    o[l] = u(Math.atan2(Math.sin(m), Math.cos(m) * Math.cos(t)), w);
  return U(o);
}
function An(s, n, t) {
  return Array.from({ length: 12 }, (o, c) => u(Math.atan2(Math.sin(s + (c + 3) * 30 * p) * Math.cos(t), Math.cos(s + (c + 3) * 30 * p)), w));
}
function wn(s, n, t) {
  return Array.from({ length: 12 }, (o, c) => u(Math.atan2(Math.sin(s + (c + 3) * 30 * p), Math.cos(s + (c + 3) * 30 * p) * Math.cos(t)), w));
}
function Sn(s, n, t) {
  const o = j(s, n, t, !0), c = [
    [10, 30, 1],
    [11, 60, 2],
    [1, 120, 2],
    [2, 150, 1]
  ];
  for (const [a, e, r] of c) {
    const i = Math.atan(Math.tan(n) * r / 3);
    o[a] = Nt(G(s + e * p, i, t), s, t);
  }
  return U(o);
}
function In(s, n, t) {
  const o = J(s, n, t);
  return Array.from({ length: 12 }, (c, a) => u(o - 15 * p + a * 30 * p, w));
}
function bn(s, n, t) {
  const o = (r, i) => {
    let h = u(s + r * p, w);
    for (let l = 0; l < 50; l++) {
      const m = Math.asin(Math.sin(t) * Math.sin(h));
      let f = Math.tan(n) * Math.tan(m);
      f = Math.max(-1, Math.min(1, f));
      const M = Math.asin(f), d = u(s + r * p + i * M, w), P = u(Math.atan2(Math.sin(d), Math.cos(d) * Math.cos(t)), w);
      if (Math.abs(u(P - h + Math.PI, w) - Math.PI) < 1e-10) {
        h = P;
        break;
      }
      h = P;
    }
    return h;
  }, c = u(Math.atan2(Math.sin(s), Math.cos(s) * Math.cos(t)), w), a = u(Math.atan2(Math.cos(s), -(Math.sin(s) * Math.cos(t) + Math.tan(n) * Math.sin(t))), w), e = new Array(12).fill(0);
  return e[0] = a, e[9] = c, e[10] = o(30, 1 / 3), e[11] = o(60, 2 / 3), e[1] = o(120, 2 / 3), e[2] = o(150, 1 / 3), e[3] = u(c + Math.PI, w), e[6] = u(a + Math.PI, w), e[4] = u(e[10] + Math.PI, w), e[5] = u(e[11] + Math.PI, w), e[7] = u(e[1] + Math.PI, w), e[8] = u(e[2] + Math.PI, w), e;
}
const at = 2 * Math.PI, En = 1495978707e-1, Et = 206264.806;
function kt(s, n, t) {
  const o = (t - E) / 365.25, c = n.ra * p, a = n.dec * p, e = n.plx > 0 ? Et / (n.plx * 1e-3) : 1e9 * Et, r = Math.cos(a), i = Math.sin(a), h = Math.cos(c), l = Math.sin(c), m = [r * h, r * l, i], f = [-l, h, 0], M = [-i * h, -i * l, r], d = n.pmra * 1e-3 * R, P = n.pmdec * 1e-3 * R, g = n.rv * 86400 * 365.25 / En, y = [0, 1, 2].map((L) => m[L] * e + (f[L] * d * e + M[L] * P * e + m[L] * g) * o), S = Math.sqrt(y[0] ** 2 + y[1] ** 2 + y[2] ** 2), x = y[0] / S, A = y[1] / S, _ = y[2] / S, I = Math.atan2(A, x), b = Math.asin(_), O = 84381.448 * R;
  let C = Math.asin(Math.sin(b) * Math.cos(O) - Math.cos(b) * Math.sin(O) * Math.sin(I)), z = u(Math.atan2(Math.sin(I) * Math.cos(O) + Math.tan(b) * Math.sin(O), Math.cos(I)), at);
  [z, C] = D(z, C, E, t);
  const [B] = Z(s, t), $ = u(B + Math.PI, at), W = (t - E) / 36525, H = 20.4898 * R, Y = 0.016708634 - 42037e-9 * W, v = (102.93735 + 1.71946 * W) * p;
  return z += (-H * Math.cos($ - z) + Y * H * Math.cos(v - z)) / Math.cos(C), C += -H * Math.sin(C) * (Math.sin($ - z) - Y * Math.sin(v - z)), z = u(z + q(s, t)[0], at), [z, C];
}
function zt(s, n) {
  const t = s * p, o = n * p, c = Math.cos(o);
  return [c * Math.cos(t), c * Math.sin(t), Math.sin(o)];
}
function Ot(s, n, t, o) {
  const [c, a, e] = zt(s, n), [r, i, h] = zt(t, o), l = Math.max(-1, Math.min(1, c * r + a * i + e * h));
  return Math.acos(l) / p;
}
const vt = { from: 1e3, to: 3e3 }, ct = {
  pluto_pack: { from: 1e3, to: 3e3 },
  pluto_meeus: { from: 1885, to: 2099 },
  uranian: { from: 1800, to: 2149 }
}, kn = /* @__PURE__ */ new Set([
  "sun",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune"
]);
function zn(s) {
  return 2e3 + (s - 2451545) / 365.25;
}
function On(s, n) {
  var t, o, c, a;
  return kn.has(s) || s === "moon" ? vt : s === "pluto" ? (t = n.chebPacks) != null && t.pluto ? ct.pluto_pack : ct.pluto_meeus : s === "chiron" || s in ((o = n.chebPacks) != null ? o : {}) ? vt : s in ((a = (c = n.keplerPack) == null ? void 0 : c.bodies) != null ? a : {}) ? ct.uranian : null;
}
function vn(s) {
  const n = [
    [-1e3, 640],
    [-500, 430],
    [0, 260],
    [500, 160],
    [1e3, 55],
    [1200, 30],
    [1400, 20],
    [1600, 20],
    [1700, 5],
    [1750, 2],
    [1800, 1],
    [1850, 0.5],
    [1900, 0.1],
    [2025, 0.05]
  ];
  if (s <= n[0][0])
    return n[0][1];
  const t = n[n.length - 1];
  if (s > t[0]) {
    const o = (s - t[0]) / 50;
    return t[1] + 2 * o * o;
  }
  for (let o = 1; o < n.length; o++) {
    const [c, a] = n[o];
    if (s <= c) {
      const [e, r] = n[o - 1];
      return r + (a - r) * ((s - e) / (c - e));
    }
  }
  return t[1];
}
const Rn = [
  "fortune",
  "spirit",
  "eros",
  "necessity",
  "courage",
  "victory",
  "nemesis"
];
function F(s, n, t, o) {
  return u(s + (o ? n - t : t - n), 360);
}
function Cn(s, n, t, o) {
  return F(s, t, n, o);
}
function qn(s, n, t, o) {
  return F(s, n, t, o);
}
function Ln(s, n, t, o, c, a, e, r, i) {
  const h = Cn(s, t, o, n), l = qn(s, t, o, n);
  return {
    fortune: h,
    spirit: l,
    eros: F(s, a, l, n),
    necessity: F(s, h, c, n),
    courage: F(s, h, e, n),
    victory: F(s, r, l, n),
    nemesis: F(s, h, i, n)
  };
}
const K = 2 * Math.PI, et = [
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
  "chiron",
  "mean_node",
  "true_node"
], Dn = ["mean_lilith", "true_lilith"], $n = /* @__PURE__ */ new Set([
  "mean_node",
  "true_node",
  "mean_lilith",
  "true_lilith",
  "intp_apog"
]), nt = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
], Bn = {
  conjunction: 0,
  sextile: 60,
  square: 90,
  trine: 120,
  opposition: 180
}, lt = {
  conjunction: 8,
  sextile: 4,
  square: 7,
  trine: 7,
  opposition: 8
}, Mt = [
  "placidus",
  "porphyry",
  "equal",
  "whole_sign",
  "koch",
  "regiomontanus",
  "campanus",
  "alcabitius",
  "morinus",
  "meridian",
  "polich_page",
  "vehlow"
], Tn = {
  whole: "whole_sign",
  signs: "whole_sign",
  wholesign: "whole_sign",
  equal_house: "equal",
  porphyrius: "porphyry",
  placidean: "placidus"
};
function Nn(s) {
  const n = s.trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (Mt.includes(n))
    return n;
  const t = Tn[n];
  if (t)
    return t;
  throw new Error(`unknown house system '${s}' (valid: ${Mt.join(", ")})`);
}
function Fn(s) {
  return typeof s == "number" ? u(Math.floor(s), 12) : nt.indexOf(s);
}
const Hn = {
  sun: [4],
  moon: [3],
  mercury: [2, 5],
  venus: [1, 6],
  mars: [0, 7],
  jupiter: [8, 11],
  saturn: [9, 10]
}, rt = {
  sun: 0,
  moon: 1,
  mercury: 5,
  venus: 11,
  mars: 9,
  jupiter: 3,
  saturn: 6
};
function Vn(s, n) {
  var a;
  const t = Fn(n), o = (a = Hn[s]) != null ? a : [], c = [];
  return o.includes(t) && c.push("domicile"), rt[s] === t && c.push("exaltation"), o.map((e) => u(e + 6, 12)).includes(t) && c.push("detriment"), s in rt && u(rt[s] + 6, 12) === t && c.push("fall"), c;
}
const Rt = 1495978707e-1, Jn = -2e6, Gn = 9e6;
function tt(s) {
  if (s === "tropical")
    return null;
  if (s.startsWith("sidereal:")) {
    const n = s.slice(9);
    if ($t[n] !== void 0 || Ft[n])
      return n;
  }
  throw new Error(`unknown zodiac ${JSON.stringify(s)}`);
}
const Ft = {
  galcent_0sag: ["Galactic Center", 240],
  true_citra: ["Spica", 180]
}, Wn = /* @__PURE__ */ new Set([
  "mercury",
  "venus",
  "earth",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune"
]);
class Xn {
  data;
  moonCheb;
  chironCheb;
  intpApog;
  packs = /* @__PURE__ */ new Map();
  runtimeSources = /* @__PURE__ */ new Map();
  renderAttrs = /* @__PURE__ */ new Map();
  constructor(n) {
    this.data = n, this.moonCheb = n.moonCheb ? new X(n.moonCheb) : null, this.chironCheb = n.chiron ? new X(n.chiron) : null, this.intpApog = n.intpApog ? new X(n.intpApog) : null;
  }
  /**
   * Register a runtime {@link XyzSource} under a body id, so it resolves through
   * {@link Engine.position}, {@link Engine.longitude}, {@link Engine.chartAt},
   * and everything built on them (transits, returns, retrograde, SkyView) with
   * no special-casing — exactly like a baked-in Chebyshev or Kepler pack. The
   * source yields heliocentric ecliptic-J2000 xyz in AU at a **TT** Julian Day,
   * the same contract Chiron and the Uranian bodies satisfy; the engine applies
   * light-time, aberration, precession and nutation to it like any real body.
   *
   * This is the seam the `synthetic` module plugs imaginary bodies into (see
   * {@link registerSyntheticSystem}). A registered id shadows a baked-in pack of
   * the same name and persists for the engine's lifetime.
   *
   * @param id The body id to register (any string).
   * @param source A heliocentric xyz source; see {@link XyzSource}.
   * @returns This engine, for chaining.
   */
  registerSource(n, t) {
    return this.runtimeSources.set(n, t), this.packs.set(n, t), this;
  }
  /** Author how a runtime body should look in SkyView (size, magnitude, colour).
   *  Position still comes from {@link registerSource}; this owns appearance only. */
  registerRender(n, t) {
    return this.renderAttrs.set(n, t), this;
  }
  /** SkyView appearance for a registered body, if any. */
  renderFor(n) {
    return this.renderAttrs.get(n);
  }
  /** Whether `body` resolves through the generic packed-source path: a baked-in
   *  Chebyshev/Kepler pack or a runtime source from {@link registerSource}. */
  hasPack(n) {
    var t, o;
    return !!((t = this.data.chebPacks) != null && t[n] || (o = this.data.keplerPack) != null && o.bodies[n]) || this.runtimeSources.has(n);
  }
  pack(n) {
    var o;
    let t = this.packs.get(n);
    if (!t) {
      const c = (o = this.data.chebPacks) == null ? void 0 : o[n], a = this.data.keplerPack;
      if (c)
        t = new X(c);
      else if (a != null && a.bodies[n])
        t = new ln(a.bodies[n], a.epoch);
      else
        throw new Error(`no data loaded for body '${n}'`);
      this.packs.set(n, t);
    }
    return t;
  }
  moonInRange(n) {
    return !!this.moonCheb && this.moonCheb.jd0 <= n - 0.1 && n + 0.1 <= this.moonCheb.jd1;
  }
  /**
   * The body ids this engine can compute, given the data pack it was
   * constructed with. The core set is always present; extra asteroids and
   * hypotheticals appear only when their Chebyshev or Kepler packs are loaded.
   *
   * @returns Body ids accepted by {@link Engine.position},
   *   {@link Engine.longitude}, and {@link Engine.chart}.
   * @example
   * ```ts
   * engine.bodies().includes("ceres"); // true only if the Ceres pack is loaded
   * ```
   */
  bodies() {
    var n, t, o;
    return [.../* @__PURE__ */ new Set([
      ...[...et, ...Dn].filter((c) => c !== "chiron" || this.chironCheb),
      ...this.intpApog ? ["intp_apog"] : [],
      ...Object.keys((n = this.data.chebPacks) != null ? n : {}),
      ...Object.keys((o = (t = this.data.keplerPack) == null ? void 0 : t.bodies) != null ? o : {}),
      ...this.runtimeSources.keys()
    ])];
  }
  /**
   * Low-level apparent geocentric ecliptic coordinates at a **TT** Julian Day,
   * in **radians**. This is the engine's internal building block for the events
   * module; it takes TT (not UT) and does no zodiac shift. Most callers want
   * {@link Engine.position} (full Position in degrees) or
   * {@link Engine.longitude} (longitude in degrees) instead.
   *
   * @param body A body id from {@link Engine.bodies}.
   * @param jde Julian Day in **TT** (Terrestrial Time), e.g. `jdTT(jdUt)`.
   * @returns `[lon, lat, dist]` — longitude and latitude in **radians** (true
   *   equinox of date), distance in AU, or `null` distance for nodes and
   *   Lilith points.
   * @throws Error if no data is loaded for `body`.
   */
  ecliptic(n, t) {
    var o;
    if (n === "sun")
      return Ut(this.data, t);
    if (n === "moon") {
      const [c, a, e] = this.moonInRange(t) ? nn(this.data, this.moonCheb, t) : jt(this.data, t);
      return [c, a, e / Rt];
    }
    if (n === "pluto" && !((o = this.data.chebPacks) != null && o.pluto))
      return Mn(this.data, t);
    if (n === "chiron") {
      if (!this.chironCheb)
        throw new Error("chiron data not loaded");
      return St(this.data, this.chironCheb, t);
    }
    if (n === "mean_node")
      return [on(this.data, t), 0, null];
    if (n === "true_node")
      return [
        this.moonInRange(t) ? sn(this.data, this.moonCheb, t) : an(this.data, t),
        0,
        null
      ];
    if (n === "mean_lilith") {
      const [c, a] = en(this.data, t);
      return [c, a, null];
    }
    if (n === "true_lilith") {
      const [c, a, e] = this.moonInRange(t) ? hn(this.data, this.moonCheb, t) : un(this.data, t);
      return [c, a, e / Rt];
    }
    if (n === "intp_apog") {
      if (!this.intpApog)
        throw new Error("intp_apog data not loaded");
      const [c, a, e] = this.intpApog.xyz(t), r = Math.sqrt(c * c + a * a + e * e);
      return [u(Math.atan2(a, c), K), Math.asin(e / r), null];
    }
    if (this.hasPack(n))
      return St(this.data, this.pack(n), t);
    if (this.data.vsop[n])
      return Zt(this.data, n, t);
    throw new Error(`no data loaded for body '${n}'`);
  }
  /** Degrees to subtract from a true-equinox tropical longitude. */
  ayanShift(n, t) {
    var c;
    const o = Ft[t];
    if (o) {
      const a = (c = this.data.fixedStars) == null ? void 0 : c.stars[o[0]];
      if (!a)
        throw new Error(`zodiac 'sidereal:${t}' needs the fixed-star catalog loaded`);
      const [e] = kt(this.data, a, n);
      return u(e / p - o[1], 360);
    }
    return u(q(this.data, n)[0] / p + cn(n, t), 360);
  }
  /**
   * Apparent place of a catalog fixed star at a Julian Day (UT). Requires the
   * fixed-star catalog to be present in the data pack; see
   * {@link Engine.starNames} for the available names.
   *
   * @param name Catalog star name, e.g. `"Regulus"` (see
   *   {@link Engine.starNames}).
   * @param jdUt Julian Day in UT.
   * @param opts Calculation options; only `zodiac` is meaningful here (tropical
   *   by default, or a sidereal ayanamsa).
   * @returns Ecliptic `lon`/`lat`, equatorial `ra`/`dec` (all degrees), the
   *   zodiac `sign` and `signDeg`, and the star's visual magnitude `mag`.
   * @throws Error if `name` is not in the loaded catalog.
   * @example
   * ```ts
   * const regulus = engine.fixedStar("Regulus", julianDay(2025, 1, 1));
   * regulus.sign;  // e.g. "Leo"
   * regulus.mag;   // apparent magnitude
   * ```
   */
  fixedStar(n, t, o = {}) {
    var f, M;
    const c = (f = this.data.fixedStars) == null ? void 0 : f.stars[n];
    if (!c)
      throw new Error(`no fixed-star catalog entry for '${n}'`);
    const a = tt((M = o.zodiac) != null ? M : "tropical"), e = N(t), [r, i] = kt(this.data, c, e), [h, l] = ht(r, i, V(this.data, e));
    let m = r / p;
    return a !== null && (m = u(m - this.ayanShift(e, a), 360)), {
      lon: m,
      lat: i / p,
      ra: h / p,
      dec: l / p,
      mag: c.mag,
      sign: nt[Math.floor(m / 30)],
      signDeg: u(m, 30)
    };
  }
  /**
   * The names in the loaded fixed-star catalog, sorted. Empty if no catalog is
   * present in the data pack. Pass any of these to {@link Engine.fixedStar}.
   *
   * @returns Sorted catalog star names.
   */
  starNames() {
    var n, t;
    return Object.keys((t = (n = this.data.fixedStars) == null ? void 0 : n.stars) != null ? t : {}).sort();
  }
  /**
   * Fixed-star conjunctions in a chart: each body within `orb` of a catalog
   * star, in the chart's own zodiac. Feed the result to
   * {@link interpretationContext} as `stars` to project `star` fact atoms (the
   * Chart itself carries no star catalog).
   *
   * @param chart A chart from {@link Engine.chart} / {@link Engine.chartAt}.
   * @param opts `orb` (default 1°); `stars` to restrict to named stars (then no
   *   magnitude filter); else `maxMag` keeps only stars brighter than it
   *   (default 2.5) so obscure catalog entries do not flood the result.
   * @returns Conjunctions sorted by increasing orb.
   */
  starConjunctions(n, t = {}) {
    var h, l, m, f;
    const o = (h = this.data.fixedStars) == null ? void 0 : h.stars;
    if (!o)
      return [];
    const c = (l = t.orb) != null ? l : 1, a = (m = t.stars) != null ? m : Object.keys(o), e = t.stars === void 0, r = (f = t.maxMag) != null ? f : 2.5, i = [];
    for (const M of a) {
      const d = o[M];
      if (!d || e && d.mag > r)
        continue;
      const P = this.fixedStar(M, n.jdUt, { zodiac: n.zodiac }).lon;
      for (const [g, y] of Object.entries(n.bodies)) {
        if (!y)
          continue;
        const S = Math.abs(u(y.lon - P + 180, 360) - 180);
        S <= c && i.push({ body: g, star: M, orb: S });
      }
    }
    return i.sort((M, d) => M.orb - d.orb), i;
  }
  /**
   * The seven Hermetic lots of a chart, each placed by sign and house. Sect is
   * read from the Sun (above the horizon -> a day chart). Feed the result to
   * {@link interpretationContext} as `lots` to project `lot` fact atoms.
   *
   * @param chart A chart from {@link Engine.chart} / {@link Engine.chartAt}; it
   *   must carry the seven classical planets.
   * @returns One entry per lot with its longitude, sign, `signDeg`, and house,
   *   or an empty array if a required planet is absent.
   */
  lots(n) {
    const t = n.bodies;
    if (["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"].some((e) => !t[e]))
      return [];
    const c = t.sun.house >= 7, a = Ln(n.angles.asc, c, t.sun.lon, t.moon.lon, t.mercury.lon, t.venus.lon, t.mars.lon, t.jupiter.lon, t.saturn.lon);
    return Rn.map((e) => {
      const r = u(a[e], 360);
      return {
        lot: e,
        lon: r,
        sign: nt[Math.floor(r / 30)],
        signDeg: u(r, 30),
        house: Ct(r, n.cusps)
      };
    });
  }
  lonLatOnly(n, t, o, c) {
    var l;
    const a = N(t);
    let [e, r, i] = this.ecliptic(n, a);
    if (c !== null && i !== null) {
      const m = u(ut(this.data, t) + c.lonEast * p, K);
      [e, r, i] = wt(e, r, i, m, c.lat * p, (l = c.altM) != null ? l : 0, V(this.data, a));
    }
    let h = e / p;
    return o !== null && (h = u(h - this.ayanShift(a, o), 360)), [h, r / p];
  }
  lonOnly(n, t, o, c) {
    return this.lonLatOnly(n, t, o, c)[0];
  }
  /**
   * Apparent geocentric ecliptic longitude of a body, in degrees `[0, 360)`,
   * at a Julian Day (UT). The fast path when you need only a longitude — a
   * transit position, an aspect angle, a sign — without the full
   * {@link Position}. In the tropical zodiac this is referred to the true
   * equinox of date; sidereal subtracts the ayanamsa.
   *
   * @param body A body id from {@link Engine.bodies}.
   * @param jdUt Julian Day in UT.
   * @param opts Calculation options: `zodiac` (tropical or a sidereal
   *   ayanamsa), and `topocentric` with an `observer` for a parallax-corrected
   *   place.
   * @returns Ecliptic longitude in degrees, `[0, 360)`.
   * @example
   * ```ts
   * engine.longitude("mars", julianDay(2025, 6, 1));               // tropical
   * engine.longitude("mars", julianDay(2025, 6, 1), { zodiac: "sidereal:lahiri" });
   * ```
   * @see {@link Engine.position} for speed, retrograde, latitude, and distance.
   */
  longitude(n, t, o = {}) {
    var e, r;
    const c = tt((e = o.zodiac) != null ? e : "tropical"), a = o.topocentric && (r = o.observer) != null ? r : null;
    return this.lonOnly(n, t, c, a);
  }
  /**
   * Geometric heliocentric ecliptic position (Sun-centred) at a Julian Day
   * (UT), referred to the ecliptic of date. Unlike {@link Engine.position},
   * this is a geometric place — no light-time, aberration, or nutation — and is
   * undefined for the Sun, the Moon, and the lunar nodes.
   *
   * @param body A Sun-orbiting body (planet or asteroid) from
   *   {@link Engine.bodies}.
   * @param jdUt Julian Day in UT.
   * @returns Heliocentric `lon`/`lat` in degrees and `dist` in AU.
   * @throws Error if `body` has no heliocentric solution (e.g. the Moon).
   */
  heliocentric(n, t) {
    var r;
    const o = N(t);
    let c, a, e;
    if (n === "pluto" && !((r = this.data.chebPacks) != null && r.pluto))
      [c, a, e] = Tt(this.data, o), [c, a] = D(c, a, E, o);
    else if (n === "chiron") {
      if (!this.chironCheb)
        throw new Error("chiron data not loaded");
      const [i, h, l] = this.chironCheb.xyz(o);
      e = Math.sqrt(i * i + h * h + l * l), c = u(Math.atan2(h, i), K), a = Math.atan2(l, Math.hypot(i, h)), [c, a] = D(c, a, E, o);
    } else if (this.hasPack(n)) {
      const [i, h, l] = this.pack(n).xyz(o);
      e = Math.sqrt(i * i + h * h + l * l), c = u(Math.atan2(h, i), K), a = Math.atan2(l, Math.hypot(i, h)), [c, a] = D(c, a, E, o);
    } else if (Wn.has(n) && this.data.vsop[n])
      [c, a, e] = pt(this.data.vsop[n], o);
    else
      throw new Error(`no heliocentric position for '${n}'`);
    return { lon: c / p, lat: a / p, dist: e };
  }
  /**
   * Full apparent position of a body at a Julian Day (UT): ecliptic longitude
   * and daily speed (with a retrograde flag), the zodiac sign, ecliptic
   * latitude, geocentric distance, and equatorial right ascension and
   * declination. The general-purpose single-body call; use
   * {@link Engine.longitude} when you need only the longitude.
   *
   * @param body A body id from {@link Engine.bodies}.
   * @param jdUt Julian Day in UT.
   * @param opts Calculation options: `zodiac` (tropical or a sidereal
   *   ayanamsa), and `topocentric` with an `observer` for a parallax-corrected
   *   place.
   * @returns A {@link Position}: `lon`, `speed`, `retrograde`, `sign`,
   *   `signDeg`, `lat`, `dist` (AU; `null` for nodes and Lilith), `ra`, `dec`.
   * @example
   * ```ts
   * const mars = engine.position("mars", julianDay(2025, 6, 1));
   * mars.retrograde; // boolean
   * mars.speed;      // degrees/day (negative when retrograde)
   * ```
   */
  position(n, t, o = {}) {
    var A, _, I;
    const c = tt((A = o.zodiac) != null ? A : "tropical"), a = o.topocentric && (_ = o.observer) != null ? _ : null, e = N(t);
    let [r, i, h] = this.ecliptic(n, e);
    if (a !== null && h !== null) {
      const b = u(ut(this.data, t) + a.lonEast * p, K);
      [r, i, h] = wt(r, i, h, b, a.lat * p, (I = a.altM) != null ? I : 0, V(this.data, e));
    }
    const [l, m] = ht(r, i, V(this.data, e));
    let f = r / p;
    c !== null && (f = u(f - this.ayanShift(e, c), 360));
    const M = 0.25, [d, P] = this.lonLatOnly(n, t - M, c, a), [g, y] = this.lonLatOnly(n, t + M, c, a), S = (u(g - d + 540, 360) - 180) / (2 * M), x = (y - P) / (2 * M);
    return {
      lon: f,
      speed: S,
      retrograde: S < 0,
      sign: nt[Math.floor(f / 30)],
      signDeg: u(f, 30),
      lat: i / p,
      latSpeed: x,
      dist: h,
      ra: l / p,
      dec: m / p
    };
  }
  /**
   * Full natal chart: body positions, house cusps, angles, and aspects for one
   * instant and place.
   *
   * The first six arguments are calendar fields in **UT** — not local civil
   * time, and not a Julian Day. Passing a JD in `y` builds an absurd instant and
   * throws `RangeError`; use {@link Engine.chartAt} for a chart from a JD. For a
   * birth time given in a local time zone, resolve it to UT first (see the
   * `caelus-birth` package).
   *
   * @param y Year in UT, e.g. `1990` — a calendar year, not a Julian Day.
   * @param mo Month, `1`–`12`.
   * @param d Day of month, `1`–`31`.
   * @param h Hour in UT, `0`–`23`.
   * @param mi Minute, `0`–`59`.
   * @param s Second, `0`–`59`.
   * @param lat Geographic latitude in degrees, north positive.
   * @param lonEast Geographic longitude in degrees, **east positive** (so
   *   82.46° W is `-82.46`).
   * @param opts A house-system name (e.g. `"placidus"`) or a
   *   {@link ChartOptions} bag for zodiac, topocentric mode, extra bodies, and
   *   custom orbs. Defaults to Placidus houses in the tropical zodiac.
   * @returns A {@link Chart}: `bodies`, `cusps`, `angles`, and `aspects`, plus
   *   `jdUt` and the house system actually used (Placidus and Koch fall back to
   *   whole-sign above the polar circles). A body outside its fitted range
   *   (e.g. Chiron before ~1850) is omitted from `bodies` and listed in
   *   `unavailable` rather than failing the whole chart.
   * @throws RangeError only if the instant itself is absurd — far outside any
   *   supported epoch — which almost always means a Julian Day was passed where
   *   calendar fields belong.
   * @example
   * ```ts
   * // 1990-06-10 14:30 UT at Tampa, FL (27.95° N, 82.46° W), Placidus houses
   * const chart = engine.chart(1990, 6, 10, 14, 30, 0, 27.95, -82.46, "placidus");
   * chart.bodies.sun.lon; // Sun's ecliptic longitude, degrees
   * chart.angles.asc;     // Ascendant, degrees
   * ```
   * @see {@link Engine.chartAt} to build the same chart from a Julian Day.
   */
  chart(n, t, o, c, a, e, r, i, h = "placidus") {
    return this.chartAt(Jt(n, t, o, c, a, e), r, i, h);
  }
  /**
   * Full natal chart from a Julian Day (UT) — identical output to
   * {@link Engine.chart}, without the calendar round-trip. Reach for this when
   * you already hold a JD: transit and event scans, `rankMoments` winners, or
   * `position`/`longitude` workflows.
   *
   * @param jdUt Julian Day in UT, e.g. from {@link julianDay} or a scan.
   * @param lat Geographic latitude in degrees, north positive.
   * @param lonEast Geographic longitude in degrees, east positive.
   * @param opts A house-system name or a {@link ChartOptions} bag. Defaults to
   *   Placidus houses in the tropical zodiac.
   * @returns The same {@link Chart} shape returned by {@link Engine.chart}.
   * @example
   * ```ts
   * const jd = julianDay(1990, 6, 10, 14, 30, 0);
   * const chart = engine.chartAt(jd, 27.95, -82.46, "placidus");
   * ```
   * @see {@link Engine.chart} for the calendar-field entry point.
   */
  chartAt(n, t, o, c = "placidus") {
    var B, $, W, H, Y;
    if (!Number.isFinite(n) || n < Jn || n > Gn)
      throw new RangeError(`chart instant (jd ${n}) is far outside the supported range; if you meant a calendar date, pass year/month/day to chart() rather than a Julian Day.`);
    const a = typeof c == "string" ? { houseSystem: c } : c, e = Nn((B = a.houseSystem) != null ? B : "placidus"), r = ($ = a.zodiac) != null ? $ : "tropical", i = tt(r), h = {
      zodiac: r,
      topocentric: a.topocentric,
      observer: a.topocentric ? (W = a.observer) != null ? W : { lat: t, lonEast: o, altM: 0 } : void 0
    }, l = [
      ...et,
      ...((H = a.bodies) != null ? H : []).filter((v) => !et.includes(v))
    ], m = {}, f = [];
    for (const v of l)
      try {
        m[v] = this.position(v, n, h);
      } catch (L) {
        if (L instanceof RangeError)
          f.push(v);
        else
          throw L;
      }
    const [M, d, P, g] = pn(this.data, n, t, o), [y, S] = mn(P, t * p, g), x = t * p;
    let A = e, _;
    try {
      if (e === "placidus") {
        if (Math.abs(t) >= 66)
          throw new RangeError("placidus undefined above polar circles");
        _ = bn(P, x, g);
      } else if (e === "porphyry")
        _ = dn(M, d);
      else if (e === "equal")
        _ = gn(M);
      else if (e === "whole_sign")
        _ = It(M);
      else if (e === "koch")
        _ = Pn(P, x, g);
      else if (e === "regiomontanus")
        _ = yn(P, x, g);
      else if (e === "campanus")
        _ = _n(P, x, g);
      else if (e === "alcabitius")
        _ = xn(P, x, g);
      else if (e === "morinus")
        _ = An(P, x, g);
      else if (e === "meridian")
        _ = wn(P, x, g);
      else if (e === "polich_page")
        _ = Sn(P, x, g);
      else if (e === "vehlow")
        _ = In(P, x, g);
      else
        throw new Error(`unknown house system '${e}' (valid: ${Mt.join(", ")})`);
    } catch (v) {
      if (!(v instanceof RangeError))
        throw v;
      A = "whole_sign", _ = It(M);
    }
    const I = N(n);
    let b = 0;
    i !== null && (b = this.ayanShift(I, i));
    const O = (v) => u(v / p - b, 360);
    let C;
    if (i !== null && A === "whole_sign") {
      const v = Math.floor(O(M) / 30) * 30;
      C = Array.from({ length: 12 }, (L, Ht) => u(v + Ht * 30, 360));
    } else
      C = _.map(O);
    const z = {};
    for (const v of l) {
      const L = m[v];
      L && (z[v] = {
        ...L,
        house: Ct(L.lon, C),
        dignities: Vn(v, Math.floor(u(L.lon, 360) / 30))
      });
    }
    return {
      jdUt: n,
      zodiac: r,
      houseSystem: A,
      houseSystemRequested: e,
      bodies: z,
      unavailable: f,
      warnings: Yn(n, Object.keys(z), this.data),
      angles: {
        asc: O(M),
        mc: O(d),
        vertex: O(y),
        eastPoint: O(S)
      },
      cusps: C,
      aspects: Kn(z, (Y = a.orbs) != null ? Y : lt, {
        separation: a.separation,
        aspects: a.aspects
      })
    };
  }
}
function Yn(s, n, t) {
  const o = zn(s), c = [];
  for (const e of n) {
    const r = On(e, t);
    r && (o < r.from || o > r.to) && c.push({
      kind: "outside_validated_range",
      body: e,
      validated: r,
      text: `${e} is outside its validated range (${r.from}-${r.to}) at this instant: the position is computed but not validated here`
    });
  }
  const a = vn(o);
  if (a >= 10) {
    const e = Math.round(a / 60 * 0.25 * 100) / 100, r = Math.round(a * 0.55 / 60 * 100) / 100;
    c.push({
      kind: "delta_t_uncertain",
      sigmaSeconds: Math.round(a),
      angleSmearDeg: e,
      moonSmearArcmin: r,
      text: `delta-T is uncertain by ~${Math.round(a)} s at this epoch (Morrison & Stephenson 2004): the Ascendant/MC smear ~${e} deg and the Moon ~${r} arcmin, while the slow bodies are unaffected`
    });
  }
  return c;
}
function Ct(s, n) {
  for (let t = 0; t < 12; t++)
    if (u(s - n[t], 360) < u(n[(t + 1) % 12] - n[t], 360))
      return t + 1;
  return 12;
}
function Kn(s, n = lt, t = {}) {
  var h;
  const o = (h = t.aspects) != null ? h : Bn, c = t.aspects ? n : { ...lt, ...n }, a = t.separation === "spatial", e = [], r = Object.keys(s).filter((l) => !$n.has(l)), i = 0.25;
  for (let l = 0; l < r.length; l++)
    for (let m = l + 1; m < r.length; m++) {
      const f = r[l], M = r[m], d = u(s[f].lon - s[M].lon + 180, 360) - 180, P = a ? Ot(s[f].lon, s[f].lat, s[M].lon, s[M].lat) : Math.abs(d);
      for (const [g, y] of Object.entries(o)) {
        const S = c[g];
        if (S === void 0)
          continue;
        const x = Math.abs(P - y);
        if (x <= S) {
          const A = Math.round(x * 100) / 100, _ = P - y;
          let I;
          if (Math.abs(_) < 1e-9)
            I = "exact";
          else if (a) {
            const b = (z) => {
              var B, $;
              return Ot(s[f].lon + s[f].speed * z, s[f].lat + ((B = s[f].latSpeed) != null ? B : 0) * z, s[M].lon + s[M].speed * z, s[M].lat + (($ = s[M].latSpeed) != null ? $ : 0) * z);
            }, O = (b(i) - b(-i)) / (2 * i);
            I = (_ >= 0 ? 1 : -1) * O < 0 ? "applying" : "separating";
          } else
            I = (_ >= 0 ? 1 : -1) * (d >= 0 ? 1 : -1) * (s[f].speed - s[M].speed) < 0 ? "applying" : "separating";
          e.push({
            a: f,
            b: M,
            aspect: g,
            orb: A,
            phase: I,
            strength: Math.max(0, 1 - A / S)
          });
        }
      }
    }
  return e;
}
export {
  R as A,
  p as D,
  Xn as E,
  $n as N,
  nt as S,
  qn as a,
  ht as e,
  ut as g,
  N as j,
  Cn as l,
  u as m,
  V as t
};
