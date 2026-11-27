const o = {
  bazi: {
    yearBoundary: "lichun",
    ziHourMode: "23:00",
    nightZiStemMode: "next-day",
    solarTermMode: "exact-instant",
    patternMode: "standard",
    includeExtraPalaces: !0,
    mingGongMethod: "traditional",
    kongWangMode: "day",
    fortuneRule: "exact-3days",
    yangRenMode: "all-stems",
    shenshaBaseMode: "year-and-day",
    xueTangMode: "nayin",
    tianYiMode: "standard",
    tianGuanMode: "standard",
    hongYanMode: "standard",
    tongZiMode: "standard",
    commanderMode: "standard",
    earthRule: "follow-fire"
  },
  ziwei: {
    algorithm: "default",
    leapMonthMode: "split-15",
    mutagenSchool: "default",
    plateType: "heaven",
    tianmaMode: "year",
    yearDivide: "normal",
    horoscopeDivide: "normal",
    ageDivide: "normal",
    dayDivide: "forward"
  },
  xuankong: {
    mode: "下卦"
  },
  qizheng: {
    mingGongMethod: "mao-palace",
    nodeModel: "true"
  },
  liuyao: {
    ziHourMode: "23:00"
  },
  xiaoliuren: {
    ziHourMode: "00:00"
  },
  tarot: {
    reversalMode: "realistic"
  }
}, T = {
  realistic: 0.3,
  balanced: 0.5,
  "upright-only": 0
};
function D(a) {
  var i, n, d, e, t, M, g, h, z, c, y, m, v, b, f, R, p, x;
  return {
    yearBoundary: (i = a == null ? void 0 : a.yearBoundary) != null ? i : o.bazi.yearBoundary,
    ziHourMode: (n = a == null ? void 0 : a.ziHourMode) != null ? n : o.bazi.ziHourMode,
    nightZiStemMode: (d = a == null ? void 0 : a.nightZiStemMode) != null ? d : o.bazi.nightZiStemMode,
    solarTermMode: (e = a == null ? void 0 : a.solarTermMode) != null ? e : o.bazi.solarTermMode,
    patternMode: (t = a == null ? void 0 : a.patternMode) != null ? t : o.bazi.patternMode,
    includeExtraPalaces: (M = a == null ? void 0 : a.includeExtraPalaces) != null ? M : o.bazi.includeExtraPalaces,
    mingGongMethod: (g = a == null ? void 0 : a.mingGongMethod) != null ? g : o.bazi.mingGongMethod,
    kongWangMode: (h = a == null ? void 0 : a.kongWangMode) != null ? h : o.bazi.kongWangMode,
    fortuneRule: (z = a == null ? void 0 : a.fortuneRule) != null ? z : o.bazi.fortuneRule,
    yangRenMode: (c = a == null ? void 0 : a.yangRenMode) != null ? c : o.bazi.yangRenMode,
    shenshaBaseMode: (y = a == null ? void 0 : a.shenshaBaseMode) != null ? y : o.bazi.shenshaBaseMode,
    xueTangMode: (m = a == null ? void 0 : a.xueTangMode) != null ? m : o.bazi.xueTangMode,
    tianYiMode: (v = a == null ? void 0 : a.tianYiMode) != null ? v : o.bazi.tianYiMode,
    tianGuanMode: (b = a == null ? void 0 : a.tianGuanMode) != null ? b : o.bazi.tianGuanMode,
    hongYanMode: (f = a == null ? void 0 : a.hongYanMode) != null ? f : o.bazi.hongYanMode,
    tongZiMode: (R = a == null ? void 0 : a.tongZiMode) != null ? R : o.bazi.tongZiMode,
    commanderMode: (p = a == null ? void 0 : a.commanderMode) != null ? p : o.bazi.commanderMode,
    earthRule: (x = a == null ? void 0 : a.earthRule) != null ? x : o.bazi.earthRule
  };
}
function w(a) {
  var n, d, e, t, M, g, h, z, c;
  const i = (n = a == null ? void 0 : a.leapMonthMode) != null ? n : (a == null ? void 0 : a.fixLeap) === !1 ? "same" : o.ziwei.leapMonthMode;
  return {
    algorithm: (d = a == null ? void 0 : a.algorithm) != null ? d : o.ziwei.algorithm,
    fixLeap: i !== "same",
    leapMonthMode: i,
    mutagenSchool: (e = a == null ? void 0 : a.mutagenSchool) != null ? e : o.ziwei.mutagenSchool,
    plateType: (t = a == null ? void 0 : a.plateType) != null ? t : o.ziwei.plateType,
    tianmaMode: (M = a == null ? void 0 : a.tianmaMode) != null ? M : o.ziwei.tianmaMode,
    yearDivide: (g = a == null ? void 0 : a.yearDivide) != null ? g : o.ziwei.yearDivide,
    horoscopeDivide: (h = a == null ? void 0 : a.horoscopeDivide) != null ? h : o.ziwei.horoscopeDivide,
    ageDivide: (z = a == null ? void 0 : a.ageDivide) != null ? z : o.ziwei.ageDivide,
    dayDivide: (c = a == null ? void 0 : a.dayDivide) != null ? c : o.ziwei.dayDivide
  };
}
function G(a) {
  return a != null ? a : o.xuankong.mode;
}
function S(a) {
  var i, n;
  return {
    mingGongMethod: (i = a == null ? void 0 : a.mingGongMethod) != null ? i : o.qizheng.mingGongMethod,
    nodeModel: (n = a == null ? void 0 : a.nodeModel) != null ? n : o.qizheng.nodeModel
  };
}
function Z(a) {
  return a != null ? a : o.liuyao.ziHourMode;
}
function H(a) {
  return a != null ? a : o.xiaoliuren.ziHourMode;
}
function B(a) {
  return a != null ? a : o.tarot.reversalMode;
}
export {
  T,
  H as a,
  D as b,
  G as c,
  w as d,
  S as e,
  Z as f,
  B as r
};
