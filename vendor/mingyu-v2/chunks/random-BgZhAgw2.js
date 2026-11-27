function i(n) {
  function a() {
    var t;
    let r;
    if (n) r = n();
    else {
      if (!((t = globalThis.crypto) != null && t.getRandomValues)) throw new Error("当前环境不支持安全随机数。");
      const e = globalThis.crypto.getRandomValues(new Uint32Array(2));
      r = ((e[0] >>> 5) * 67108864 + (e[1] >>> 6)) / 9007199254740992;
    }
    if (!Number.isFinite(r) || r < 0 || r >= 1) throw new Error("随机值必须大于等于 0 且小于 1。");
    return r;
  }
  function l(r) {
    const t = Math.floor(4294967296 / r), e = t * r;
    let o;
    do
      o = Math.floor(a() * 4294967296);
    while (o >= e);
    return Math.floor(o / t);
  }
  return { sample: a, integer: l };
}
export {
  i as r
};
