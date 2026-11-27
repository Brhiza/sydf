import { r as c, b as h } from "./fortune-scope-Dc5KvWtc.js";
import { r as u } from "./random-BgZhAgw2.js";
function f(t, a) {
  var s;
  const e = a == null ? void 0 : a.enabledMethods;
  if (t.methods && e && t.methods.some((n) => !e.includes(n)))
    throw new Error("候选术数包含当前服务未启用的方法。");
  const o = ((s = t.methods) != null ? s : h).filter((n) => !e || e.includes(n));
  if (!o.length) throw new Error("当前服务没有启用可供随机选择的术数。");
  return o;
}
async function p(t, a, e, o, s) {
  const n = f(t, e), r = n[u(s).integer(n.length)], i = { question: t.question, currentTime: a }, m = r === "taiyi" ? { ...i, taiyi: { scope: "year", year: new Date(Date.parse(a) + 8 * 36e5).getUTCFullYear() } } : i, { prompt: l, ...d } = await o(r, m, e);
  return {
    data: { selectedMethod: r, candidates: n, result: d },
    summary: { title: `随机选用${c[r]}`, lines: d.summary.lines },
    prompt: l
  };
}
export {
  f as randomCandidates,
  p as randomDivination
};
