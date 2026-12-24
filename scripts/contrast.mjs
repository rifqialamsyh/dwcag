#!/usr/bin/env node
// Contrast checker for color pairs (WCAG 2.2: 1.4.3 text, 1.4.11 UI parts).
// No dependencies.
//
//   node contrast.mjs "#767676" "#ffffff"
//   node contrast.mjs "#999" "#fff" "#0a7" "#fff"      several fg/bg pairs
//   node contrast.mjs --min 3 "#ccc" "#fff"            target 3:1 instead of 4.5:1
//
// Accepts #rgb, #rgba, #rrggbb, #rrggbbaa and rgb()/rgba().
// Exit code: 0 all pairs meet the target, 1 at least one does not, 2 bad input.

const USAGE = 'Usage: node contrast.mjs [--min 4.5] <foreground> <background> [<fg> <bg> ...]';

function fail(message) {
  console.error(`${message}\n${USAGE}`);
  process.exit(2);
}

function parseColor(input) {
  const s = input.trim().toLowerCase();
  const hex = s.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
  }
  const rgb = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/);
  if (rgb) {
    const a = rgb[4] === undefined ? 1 : Number(rgb[4]) / (rgb[5] ? 100 : 1);
    return { r: +rgb[1], g: +rgb[2], b: +rgb[3], a };
  }
  return fail(`Cannot read color "${input}". Use hex or rgb().`);
}

const over = (top, base) => ({
  r: top.r * top.a + base.r * (1 - top.a),
  g: top.g * top.a + base.g * (1 - top.a),
  b: top.b * top.a + base.b * (1 - top.a),
  a: 1,
});

function luminance({ r, g, b }) {
  const f = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const toHex = ({ r, g, b }) =>
  '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

function toHsl({ r, g, b }) {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return { h: h * 60, s, l };
}

function fromHsl({ h, s, l }) {
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return { r: f(0), g: f(8), b: f(4), a: 1 };
}

// Closest lightness, same hue and saturation, that reaches the target.
function nearestPassing(fg, bg, min) {
  const hsl = toHsl(fg);
  for (let step = 1; step <= 200; step++) {
    for (const dir of [-1, 1]) {
      const l = hsl.l + (dir * step) / 200;
      if (l < 0 || l > 1) continue;
      const hex = toHex(fromHsl({ ...hsl, l }));
      if (ratio(parseColor(hex), bg) >= min) return hex;
    }
  }
  return null;
}

const args = process.argv.slice(2);
let min = 4.5;
const at = args.indexOf('--min');
if (at !== -1) {
  min = Number(args[at + 1]);
  if (!(min > 1 && min <= 21)) fail('--min must be a number between 1 and 21.');
  args.splice(at, 2);
}
if (!args.length || args.length % 2) fail('Give colors in foreground/background pairs.');

let failed = false;
for (let i = 0; i < args.length; i += 2) {
  const bg = parseColor(args[i + 1]);
  if (bg.a < 1) fail(`Background "${args[i + 1]}" is see-through. Give the solid color behind it.`);
  const fg = over(parseColor(args[i]), bg);
  const value = ratio(fg, bg);
  const ok = value >= min;
  failed ||= !ok;
  // Round down, so 4.499 never prints as a passing 4.5.
  const shown = (Math.floor(value * 100) / 100).toFixed(2);
  const uses = [
    `text ${value >= 4.5 ? 'pass' : 'FAIL'}`,
    `large text and UI parts ${value >= 3 ? 'pass' : 'FAIL'}`,
  ].join(', ');
  let line = `${args[i]} on ${args[i + 1]}: ${shown}:1 (${uses})`;
  if (!ok) {
    const fgFix = nearestPassing(fg, bg, min);
    const bgFix = nearestPassing(bg, fg, min);
    const tips = [fgFix && `foreground ${fgFix}`, bgFix && `background ${bgFix}`].filter(Boolean);
    line += `\n  to reach ${min}:1, same hue: ${tips.join(' or ') || 'no shade works; change both colors'}`;
  }
  console.log(line);
}
process.exit(failed ? 1 : 0);
