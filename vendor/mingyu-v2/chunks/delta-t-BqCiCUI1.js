function o(s) {
  if (!Number.isFinite(s) || s < 1899 || s >= 2202)
    throw new Error("ΔT 估算的 UTC 年份需在 1899-2201 之间。");
  let n;
  if (s < 1900) {
    const t = s - 1860;
    n = 7.62 + 0.5737 * t - 0.251754 * t ** 2 + 0.01680668 * t ** 3 - 4473624e-10 * t ** 4 + t ** 5 / 233174;
  } else if (s < 1920) {
    const t = s - 1900;
    n = -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 61966e-7 * t ** 3 - 197e-6 * t ** 4;
  } else if (s < 1941) {
    const t = s - 1920;
    n = 21.2 + 0.84493 * t - 0.0761 * t ** 2 + 20936e-7 * t ** 3;
  } else if (s < 1961) {
    const t = s - 1950;
    n = 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547;
  } else if (s < 1986) {
    const t = s - 1975;
    n = 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718;
  } else if (s < 2005) {
    const t = s - 2e3;
    n = 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 17275e-7 * t ** 3 + 651814e-9 * t ** 4 + 2373599e-11 * t ** 5;
  } else if (s < 2050) {
    const t = s - 2e3;
    n = 62.92 + 0.32217 * t + 5589e-6 * t ** 2;
  } else s < 2150 ? n = -20 + 32 * ((s - 1820) / 100) ** 2 - 0.5628 * (2150 - s) : n = -20 + 32 * ((s - 1820) / 100) ** 2;
  return Number(n.toFixed(3));
}
export {
  o as estimateDeltaTSeconds
};
