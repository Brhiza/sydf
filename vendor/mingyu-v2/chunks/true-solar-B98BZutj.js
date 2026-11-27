import { A as t } from "./engine-tztGd8Py.js";
function T(e, o) {
  if (!(e instanceof Date) || !Number.isFinite(e.getTime())) throw new Error("起局时间无效。");
  if (!Number.isFinite(o) || o < -180 || o > 180) throw new Error("经度必须在 -180 至 180 度之间。");
  const c = t.GeoVector(t.Body.Sun, e, !0), s = t.EquatorFromVector(t.RotateVector(t.Rotation_EQJ_EQD(e), c)), m = e.getTime() / 6e4 % 1440, r = (((t.SiderealTime(e) - s.ra) * 60 + 720 - m + 720) % 1440 + 1440) % 1440 - 720, i = (o - 120) * 4, n = r + i, f = Math.floor((e.getTime() + n * 6e4) / 1e3) * 1e3;
  return { longitude: o, longitudeCorrectionMinutes: i, equationOfTimeMinutes: r, totalCorrectionMinutes: n, effectiveTimestamp: f };
}
export {
  T as trueSolarTime
};
