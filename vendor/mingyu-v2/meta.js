import { a as d, m as _, b as w } from "./chunks/method-meta-DJmry0jd.js";
const n = [
  {
    id: "mingli",
    label: "命理合参",
    labelEn: "BaZi & Natal Destiny",
    methods: ["bazi", "bazi-synastry", "bazi-ziwei", "bazi-reverse", "minglu", "fortune", "instant"]
  },
  {
    id: "ziwei-astro",
    label: "紫微星象",
    labelEn: "Zi Wei Dou Shu & Astrology",
    methods: ["ziwei", "ziwei-synastry", "qizheng", "qizheng-range", "astrolabe", "astrolabe-range", "astrolabe-synastry"]
  },
  {
    id: "qimen-liuren",
    label: "奇门六壬",
    labelEn: "Qi Men, Liu Ren & Three Styles",
    methods: ["qimen", "qimen-lifetime", "liuren", "jinkoujue", "xiaoliuren", "taiyi"]
  },
  {
    id: "divination",
    label: "占卜灵签",
    labelEn: "I Ching, Tarot & Divination",
    methods: ["liuyao", "meihua", "tarot", "lenormand", "random-divination", "ssgw", "zhuge", "number-energy"]
  },
  {
    id: "fengshui",
    label: "风水择日",
    labelEn: "Feng Shui & Date Selection",
    methods: ["bazhai", "xuankong", "residential", "almanac", "calendar"]
  },
  {
    id: "name-classics",
    label: "姓名典籍",
    labelEn: "Chinese Naming & Classics",
    methods: ["chinese-name", "chinese-naming", "zhouyi", "character-query", "wuyun-liuqi", "huangji-jingshi"]
  }
], t = n.map((e) => e.id), s = /* @__PURE__ */ new Set([
  "random-divination",
  "chinese-name",
  "chinese-naming",
  "number-energy",
  "instant",
  "calendar",
  "character-query",
  "bazi-reverse",
  "zhouyi"
]), r = /* @__PURE__ */ new Set([
  "zhouyi",
  "calendar",
  "character-query",
  "bazi-reverse",
  "astrolabe-range",
  "qizheng-range"
]), o = /* @__PURE__ */ new Set(["bazi", "bazi-synastry"]), l = /* @__PURE__ */ new Set(["ziwei", "ziwei-synastry"]), S = /* @__PURE__ */ new Set(["bazi-ziwei", "minglu", "fortune"]), a = /* @__PURE__ */ new Set([
  "astrolabe",
  "astrolabe-synastry",
  "astrolabe-range"
]), i = /* @__PURE__ */ new Set(["qizheng", "qizheng-range"]), h = /* @__PURE__ */ new Set([
  ...a,
  ...i
]), u = /* @__PURE__ */ new Set([
  "bazi-synastry",
  "ziwei-synastry",
  "astrolabe-synastry"
]), c = /* @__PURE__ */ new Set([
  "liuyao",
  "meihua",
  "qimen",
  "liuren",
  "jinkoujue",
  "xiaoliuren",
  "taiyi"
]), b = /* @__PURE__ */ new Set(["tarot", "lenormand", "ssgw", "zhuge"]), E = /* @__PURE__ */ new Set(["bazhai", "xuankong", "residential"]), g = /* @__PURE__ */ new Set(["chinese-name", "chinese-naming"]), m = /* @__PURE__ */ new Set(["calendar", "zhouyi", "character-query"]), y = /* @__PURE__ */ new Set(["astrolabe-range", "qizheng-range", "bazi-reverse"]), z = /* @__PURE__ */ new Set(["wuyun-liuqi", "huangji-jingshi"]);
export {
  h as ASTROLOGY_METHODS,
  r as AUTO_SKIP_FRAMEWORK_METHODS,
  o as BAZI_METHODS,
  b as CARD_SIGN_METHODS,
  E as FENGSHUI_METHODS,
  z as MACRO_LUCK_METHODS,
  n as METHOD_CATEGORY_GROUPS,
  t as METHOD_CATEGORY_IDS,
  S as MULTI_NATAL_METHODS,
  g as NAMING_METHODS,
  s as NON_CLASSICS_METHODS,
  i as QIZHENG_METHODS,
  y as RANGE_COMPARE_METHODS,
  m as REFERENCE_LOOKUP_METHODS,
  u as SYNASTRY_METHODS,
  c as TRADITIONAL_DIVINATION_METHODS,
  a as WESTERN_ASTRO_METHODS,
  l as ZIWEI_METHODS,
  d as methodEnglishLabels,
  _ as methodIds,
  w as methodLabels
};
