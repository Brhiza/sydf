import "./engine-tztGd8Py.js";
const c = 864e5, m = 24405875e-1, D = 2451545;
function a(e) {
  return (e % 360 + 360) % 360;
}
function l(e, o) {
  return (e - o + 540) % 360 - 180;
}
function M(e) {
  return e / c + m;
}
function h(e) {
  const n = (M(e) - D) / 36525, s = a(
    280.46646 + 36000.76983 * n + 3032e-7 * n ** 2
  ), t = a(
    357.52911 + 35999.05029 * n - 1537e-7 * n ** 2 + n ** 3 / 2449e4
  ) * Math.PI / 180, i = (1.914602 - 4817e-6 * n - 14e-6 * n ** 2) * Math.sin(t) + (0.019993 - 101e-6 * n) * Math.sin(2 * t) + 289e-6 * Math.sin(3 * t), r = s + i, u = (125.04 - 1934.136 * n) * Math.PI / 180;
  return a(r - 569e-5 - 478e-5 * Math.sin(u));
}
export {
  D as J,
  m as U,
  h as a,
  a as n,
  l as s,
  M as t
};
