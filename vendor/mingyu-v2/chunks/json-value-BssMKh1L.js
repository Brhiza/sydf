function b(r, s, i) {
  if (r === s || i > 0 && typeof r == "number" && typeof s == "number" && Number.isFinite(r) && Number.isFinite(s) && Math.abs(r - s) <= i) return !0;
  if (!r || !s || typeof r != "object" || typeof s != "object") return !1;
  if (Array.isArray(r) || Array.isArray(s))
    return Array.isArray(r) && Array.isArray(s) && r.length === s.length && r.every((y, o) => b(y, s[o], i));
  const n = r, f = s;
  return Object.keys(n).length === Object.keys(f).length && Object.keys(f).every((y) => Object.hasOwn(n, y) && b(n[y], f[y], i));
}
function t(r, s, i = 0) {
  if (r === void 0 || s === void 0) return r === s;
  if (!Number.isFinite(i) || i < 0) throw new Error("数值比较容差无效。");
  return b(JSON.parse(JSON.stringify(r)), JSON.parse(JSON.stringify(s)), i);
}
export {
  t as s
};
