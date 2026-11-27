async function w(c, e, n) {
  let r;
  {
    if (!n) throw new Error("字库资源加载器未配置。");
    r = n;
  }
  const o = [...new Set(e.map((t) => t % 32))], m = await Promise.all(o.map(async (t) => [t, await r(c, t)])), p = new Map(m);
  return Object.fromEntries(e.map((t) => {
    var a, s;
    return [t, (s = (a = p.get(t % 32)) == null ? void 0 : a[t]) != null ? s : null];
  }));
}
export {
  w as characterEntries
};
