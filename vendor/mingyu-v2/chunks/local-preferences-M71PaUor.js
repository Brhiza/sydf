const o = "mingyu.v2.router.userMethodPrefs", l = "mingyu.v2.router.settings", p = ["random-divination", "instant"], h = [
  {
    id: "natal",
    label: "命盘与合盘",
    items: [
      { id: "bazi", label: "八字" },
      { id: "ziwei", label: "紫微斗数" },
      { id: "bazi-ziwei", label: "八字紫微合参" },
      { id: "astrolabe", label: "西洋星盘", linkedIds: ["astrolabe-range"] },
      { id: "qizheng", label: "七政四余", linkedIds: ["qizheng-range"] },
      { id: "minglu", label: "个人命录" },
      { id: "qimen-lifetime", label: "奇门终身局" },
      { id: "bazi-synastry", label: "八字合盘" },
      { id: "ziwei-synastry", label: "紫微合盘" },
      { id: "astrolabe-synastry", label: "星盘合盘" }
    ]
  },
  {
    id: "eastern-divination",
    label: "东方占卜",
    items: [
      { id: "liuyao", label: "六爻" },
      { id: "meihua", label: "梅花易数" },
      { id: "qimen", label: "奇门遁甲" },
      { id: "liuren", label: "大六壬" },
      { id: "jinkoujue", label: "金口诀" },
      { id: "xiaoliuren", label: "小六壬" },
      { id: "taiyi", label: "太乙神数", defaultDisabled: !0 }
    ]
  },
  {
    id: "cards-lots",
    label: "牌阵与灵签",
    items: [
      { id: "tarot", label: "塔罗牌" },
      { id: "lenormand", label: "雷诺曼" },
      { id: "ssgw", label: "三山国王灵签" },
      { id: "zhuge", label: "诸葛神数", defaultDisabled: !0 }
    ]
  },
  {
    id: "fengshui-almanac",
    label: "风水与历法",
    items: [
      { id: "almanac", label: "黄历择吉" },
      { id: "bazhai", label: "八宅" },
      { id: "xuankong", label: "玄空飞星" },
      { id: "residential", label: "阳宅风水" },
      { id: "calendar", label: "干支天文历" }
    ]
  },
  {
    id: "name-tools",
    label: "姓名与文字",
    items: [
      { id: "chinese-name", label: "姓名评测" },
      { id: "chinese-naming", label: "中文起名" },
      { id: "character-query", label: "汉字查询" },
      { id: "number-energy", label: "数字能量" },
      { id: "zhouyi", label: "周易经文" },
      { id: "bazi-reverse", label: "四柱反推" }
    ]
  },
  {
    id: "cycle-fortune",
    label: "运势与宏观周期",
    items: [
      { id: "fortune", label: "日/月/年运势", defaultDisabled: !0 },
      { id: "wuyun-liuqi", label: "五运六气", defaultDisabled: !0 },
      { id: "huangji-jingshi", label: "皇极经世", defaultDisabled: !0 }
    ]
  }
], a = h.flatMap(
  (t) => t.items.filter((e) => e.defaultDisabled).flatMap((e) => {
    var i;
    return [e.id, ...(i = e.linkedIds) != null ? i : []];
  })
), g = {
  preferredChart: null,
  preferredDivination: null,
  disabledMethods: [...a],
  traditionPref: "any",
  preferenceWeight: "mild",
  learnFromHistory: !0
}, m = /* @__PURE__ */ new Set([
  "bazi",
  "ziwei",
  "bazi-ziwei",
  "astrolabe",
  "qizheng",
  "minglu",
  "qimen-lifetime"
]), y = /* @__PURE__ */ new Set([
  "liuyao",
  "meihua",
  "qimen",
  "liuren",
  "jinkoujue",
  "xiaoliuren",
  "tarot",
  "lenormand",
  "ssgw",
  "zhuge",
  "taiyi",
  "huangji-jingshi",
  "wuyun-liuqi"
]);
function d(t) {
  return typeof t == "string" && m.has(t) ? t : null;
}
function s(t) {
  return typeof t == "string" && y.has(t) ? t : null;
}
function S() {
  const t = n();
  return {
    preferredChart: t.preferredChart,
    preferredDivination: t.preferredDivination
  };
}
function D() {
  return n().disabledMethods;
}
function n() {
  try {
    if (typeof window > "u" || !window.localStorage)
      return {
        preferredChart: null,
        preferredDivination: null,
        disabledMethods: [],
        traditionPref: "any",
        preferenceWeight: "mild",
        learnFromHistory: !0
      };
    const t = window.localStorage.getItem(l), e = t ? JSON.parse(t) : null, i = e && Array.isArray(e.disabledMethods) ? e.disabledMethods.filter((b) => typeof b == "string") : [...a], r = (e == null ? void 0 : e.traditionPref) === "eastern" || (e == null ? void 0 : e.traditionPref) === "western_cards" || (e == null ? void 0 : e.traditionPref) === "folk_signs" || (e == null ? void 0 : e.traditionPref) === "any" ? e.traditionPref : "any", c = (e == null ? void 0 : e.preferenceWeight) === "off" || (e == null ? void 0 : e.preferenceWeight) === "mild" || (e == null ? void 0 : e.preferenceWeight) === "strong" ? e.preferenceWeight : "mild", f = typeof (e == null ? void 0 : e.learnFromHistory) == "boolean" ? e.learnFromHistory : !0;
    return {
      preferredChart: d(e == null ? void 0 : e.preferredChart),
      preferredDivination: s(e == null ? void 0 : e.preferredDivination),
      disabledMethods: i,
      traditionPref: r,
      preferenceWeight: c,
      learnFromHistory: f
    };
  } catch {
    return {
      ...g,
      disabledMethods: [...a]
    };
  }
}
function w(t) {
  try {
    if (typeof window > "u" || !window.localStorage) return;
    const e = {
      preferredChart: d(t.preferredChart),
      preferredDivination: s(t.preferredDivination),
      disabledMethods: [...new Set(t.disabledMethods)],
      traditionPref: t.traditionPref,
      preferenceWeight: t.preferenceWeight,
      learnFromHistory: t.learnFromHistory
    };
    window.localStorage.setItem(l, JSON.stringify(e));
  } catch {
  }
}
function R(t) {
  const e = n();
  w({ ...e, disabledMethods: [...t] });
}
function u() {
  try {
    if (typeof window > "u" || !window.localStorage)
      return { counts: {}, updatedAt: "" };
    const t = window.localStorage.getItem(o);
    if (!t) return { counts: {}, updatedAt: "" };
    const e = JSON.parse(t);
    return !e || typeof e != "object" || !e.counts || typeof e.counts != "object" ? { counts: {}, updatedAt: "" } : {
      counts: e.counts,
      updatedAt: typeof e.updatedAt == "string" ? e.updatedAt : ""
    };
  } catch {
    return { counts: {}, updatedAt: "" };
  }
}
function E(t) {
  var e;
  try {
    if (typeof window > "u" || !window.localStorage || !n().learnFromHistory) return;
    const i = u(), r = Number((e = i.counts[t]) != null ? e : 0);
    i.counts[t] = Math.min(50, (Number.isFinite(r) ? r : 0) + 1), i.updatedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(o, JSON.stringify(i));
  } catch {
  }
}
function M() {
  try {
    if (typeof window > "u" || !window.localStorage) return;
    window.localStorage.removeItem(o), window.localStorage.removeItem(l);
  } catch {
  }
}
function A(t) {
  var r;
  const e = u(), i = Number((r = e.counts[t]) != null ? r : 0);
  return !Number.isFinite(i) || i < 2 ? 0 : Math.min(0.18, Math.log1p(i - 1) * 0.06);
}
export {
  a as DEFAULT_BROWSER_DISABLED_ROUTER_METHODS,
  g as DEFAULT_LOCAL_ROUTER_SETTINGS,
  p as EXCLUDED_ROUTER_METHODS,
  h as ROUTER_METHOD_CATALOG,
  A as getLocalRouterMethodBonus,
  S as loadLocalRouterDefaults,
  D as loadLocalRouterDisabledMethods,
  u as loadLocalRouterPreferences,
  n as loadLocalRouterSettings,
  E as recordLocalRouterMethodChoice,
  M as resetLocalRouterPreferences,
  R as saveLocalRouterDisabledMethods,
  w as saveLocalRouterSettings
};
