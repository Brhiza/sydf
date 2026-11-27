import { q as e, D as t, p as o } from "./calendar-B2sdi6Qs.js";
const f = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"], d = { 水局: ["申", "子", "辰"], 木局: ["亥", "卯", "未"], 火局: ["寅", "午", "戌"], 金局: ["巳", "酉", "丑"] };
function l(i, n) {
  return e(i, n);
}
function a(i, n) {
  return o(i, n);
}
function g(i, n) {
  return t(i, n);
}
function p(i, n) {
  return ["子酉", "丑辰", "寅亥", "卯午", "巳申", "未戌"].some((u) => u.includes(i) && u.includes(n) && i !== n);
}
function L(i) {
  if (["子", "卯"].includes(i)) return "无礼之刑";
  if (["寅", "巳", "申"].includes(i)) return "无恩之刑";
  if (["丑", "戌", "未"].includes(i)) return "恃势之刑";
  if (["辰", "午", "酉", "亥"].includes(i)) return "自刑";
  throw new Error(`地支无效：${i}`);
}
function E(i, n) {
  return i === "子" && n === "卯" || i === "卯" && n === "子" || ["寅", "巳", "申"].includes(i) && ["寅", "巳", "申"].includes(n) && i !== n || ["丑", "戌", "未"].includes(i) && ["丑", "戌", "未"].includes(n) && i !== n ? !0 : ["辰", "午", "酉", "亥"].includes(i) && i === n;
}
function S(i) {
  const n = ["青龙", "朱雀", "勾陈", "螣蛇", "白虎", "玄武"], s = { 甲: 0, 乙: 0, 丙: 1, 丁: 1, 戊: 2, 己: 3, 庚: 4, 辛: 4, 壬: 5, 癸: 5 };
  if (s[i] === void 0) throw new Error(`日干无效：${i}`);
  return n.map((u, r) => n[(s[i] + r) % 6]);
}
export {
  f as C,
  d as S,
  E as a,
  g as b,
  p as c,
  l as d,
  S as e,
  L as g,
  a as i
};
