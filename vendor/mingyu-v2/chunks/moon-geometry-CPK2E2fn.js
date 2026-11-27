function i(o) {
  const a = Math.PI / 180, t = (o.moonLongitude - o.sunLongitude) * a, s = Math.sin(o.sunLatitude * a) * Math.sin(o.moonLatitude * a) + Math.cos(o.sunLatitude * a) * Math.cos(o.moonLatitude * a) * Math.cos(t), n = Math.acos(Math.max(-1, Math.min(1, s))), e = Math.hypot(
    o.sunDistance - o.moonDistance * Math.cos(n),
    o.moonDistance * Math.sin(n)
  ), c = (o.moonDistance - o.sunDistance * Math.cos(n)) / e;
  return {
    elongationDegrees: n / a,
    illuminationFraction: (1 + Math.max(-1, Math.min(1, c))) / 2
  };
}
export {
  i as c
};
