// Theme tokens live in index.css as HSL channels ("135 100% 50%"). These helpers
// read them at runtime so canvas, WebGL and GSAP code share the same palette.

/** [h, s, l] with s and l in 0–100. */
export const themeHsl = (token: string): [number, number, number] => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const [h = "0", s = "0", l = "0"] = raw.split("/")[0].trim().split(/\s+/);
  return [parseFloat(h), parseFloat(s), parseFloat(l)];
};

/** Comma-separated hsla() string. GSAP can tween this format; it can't tween var(). */
export const themeColor = (token: string, alpha = 1) => {
  const [h, s, l] = themeHsl(token);
  return `hsla(${h}, ${s}%, ${l}%, ${alpha})`;
};

/** [r, g, b] in 0–1, for WebGL uniforms. */
export const themeRgb = (token: string): [number, number, number] => {
  const [h, s100, l100] = themeHsl(token);
  const s = s100 / 100;
  const l = l100 / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
};
