import { A as r } from "./engine-tztGd8Py.js";
import { c as w, f as D, g as T } from "./civil-time-2-bieQ7Z.js";
function p(i, n, f, m, c, s) {
  const l = new r.Observer(f, m, 0), u = s ? w(s) : () => c, o = [];
  for (let t = i; t < n; ) {
    const e = r.SearchHourAngle(r.Body.Sun, l, 0, new Date(t), 1).time.date.getTime();
    if (e >= n) break;
    if (e < t) throw new Error("太阳正午搜索未按真实瞬时递增。");
    const a = u(e);
    if (o.push({
      utcTimestamp: e,
      utcDateTime: new Date(e).toISOString(),
      timezone: a,
      localDateTime: D(T(new Date(e), a))
    }), t = e + 1e3, o.length > 16) throw new Error("太阳正午数量异常。");
  }
  return o;
}
export {
  p as solarNoons
};
