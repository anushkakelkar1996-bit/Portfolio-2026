#!/usr/bin/env node
// fix-contrast: check a text/background pair against WCAG 2.2 and find the
// nearest passing color that keeps the original hue. No dependencies.
//
// Usage:
//   node contrast.mjs <text> <background> [--large | --ui] [--aaa] [--json]
//   node contrast.mjs "#8a8a8a" "#ffffff"
//   node contrast.mjs "#6b4eff" "#18171c" --large
//
// Colors: #rgb, #rrggbb, rgb(r g b) or rgb(r, g, b).

const args = process.argv.slice(2);
const flags = new Set(args.filter(a => a.startsWith('--')));
const [fgIn, bgIn] = args.filter(a => !a.startsWith('--'));
if (!fgIn || !bgIn) {
  console.error('Usage: node contrast.mjs <text> <background> [--large | --ui] [--aaa] [--json]');
  process.exit(1);
}

// ---------- parsing ----------
function parse(c) {
  c = c.trim().toLowerCase();
  let m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = [...h].map(x => x + x).join('');
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  }
  m = c.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (m) return [m[1], m[2], m[3]].map(v => Math.min(255, +v) / 255);
  throw new Error(`Can't read color "${c}". Use #rrggbb or rgb(r g b).`);
}
const hex = rgb => '#' + rgb.map(v => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('');

// ---------- WCAG 2.2 contrast ----------
const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// ---------- OKLab / OKLCH ----------
function toOklab([r, g, b]) {
  [r, g, b] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function fromOklab([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const enc = v => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(enc);
}
const toLch = rgb => { const [L, a, b] = toOklab(rgb); return [L, Math.hypot(a, b), Math.atan2(b, a)]; };
const inGamut = rgb => rgb.every(v => v >= -1e-4 && v <= 1 + 1e-4);
// Same lightness and hue; reduce chroma only as far as needed to fit sRGB.
function fromLch(L, C, h) {
  let lo = 0, hi = C, best = fromOklab([L, 0, 0]);
  if (inGamut(fromOklab([L, C * Math.cos(h), C * Math.sin(h)]))) return fromOklab([L, C * Math.cos(h), C * Math.sin(h)]);
  for (let i = 0; i < 24; i++) {
    const c = (lo + hi) / 2, rgb = fromOklab([L, c * Math.cos(h), c * Math.sin(h)]);
    if (inGamut(rgb)) { lo = c; best = rgb; } else hi = c;
  }
  return best;
}
const dE = (p, q) => { const [a, b] = [toOklab(p), toOklab(q)]; return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); };

// Move one color's lightness (hue kept) until the pair reaches the target.
function nearestPassing(move, fixed, target) {
  const [L0, C, h] = toLch(move);
  const fixedL = toLch(fixed)[0];
  // Only move away from the other color: a fix never swaps which one is lighter.
  const dir = L0 >= fixedL ? 1 : -1;
  for (let step = 0; step <= 1000; step++) {
    const L = L0 + dir * step * 0.001;
    if (L < 0 || L > 1) break;
    const rgb = fromLch(L, C, h);
    if (ratio(rgb, fixed) >= target) return rgb;
  }
  return null;
}

// ---------- run ----------
const fg = parse(fgIn), bg = parse(bgIn);
const kind = flags.has('--large') ? 'large text' : flags.has('--ui') ? 'UI component or graphic' : 'body text';
const aa = kind === 'body text' ? 4.5 : 3;
const aaa = kind === 'body text' ? 7 : kind === 'large text' ? 4.5 : null;
const target = flags.has('--aaa') && aaa ? aaa : aa;
const level = flags.has('--aaa') && aaa ? 'AAA' : 'AA';
const r = ratio(fg, bg);
const pass = r >= target;

const fixFg = pass ? null : nearestPassing(fg, bg, target);
const fixBg = pass ? null : nearestPassing(bg, fg, target);
const out = {
  text: hex(fg), background: hex(bg), kind, level, target,
  ratio: +r.toFixed(2), pass,
  passes: { AA: r >= aa, AAA: aaa ? r >= aaa : null },
  fixText: fixFg && { color: hex(fixFg), ratio: +ratio(fixFg, bg).toFixed(2), change: +dE(fixFg, fg).toFixed(3) },
  fixBackground: fixBg && { color: hex(fixBg), ratio: +ratio(fg, fixBg).toFixed(2), change: +dE(fixBg, bg).toFixed(3) },
};

if (flags.has('--json')) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }
console.log(`${out.text} on ${out.background}: ${out.ratio}:1, ${kind}, needs ${target}:1 for ${level}`);
if (pass) { console.log(`Passes ${level}.${out.passes.AAA === false && level === 'AA' ? ` (AAA would need ${aaa}:1.)` : ''}`); process.exit(0); }
console.log('Fails.');
if (out.fixText) console.log(`Change the text to ${out.fixText.color} (${out.fixText.ratio}:1, shift ${out.fixText.change})`);
if (out.fixBackground) console.log(`Or the background to ${out.fixBackground.color} (${out.fixBackground.ratio}:1, shift ${out.fixBackground.change})`);
if (!out.fixText && !out.fixBackground) console.log('No color with this hue can pass here. Change the hue or the layout (a scrim, a solid chip behind the text).');
