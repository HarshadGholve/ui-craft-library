#!/usr/bin/env node
/* Contrast check for every demo, run by tools/build.py. No dependencies.
   It reads the CSS the way a reviewer would: a rule that sets a text colour and a solid background
   is checked as a pair; a rule that sets only a light text colour is checked against the two dark
   surfaces a demo sits on (--card and the gallery stage). Text needs 4.5:1 (3:1 when 24px or more,
   or 18.66px bold), icons and strokes 3:1. Rules for the Before state, disabled controls and print
   are skipped (WCAG exempts inactive controls; Before shows the mistake on purpose).
   It cannot see hover-only states, gradients, images, opacity or colours set from scripts:
   a real browser check (axe) still matters. Known, accepted exceptions live in
   tools/contrast-allow.txt as "slug selector  # reason". Exit code 1 when anything fails. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { matchMedia: () => ({ matches: false }) };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'gallery', 'core.js'), 'utf8'), ctx);
for (const f of fs.readdirSync(path.join(root, 'gallery', 'demos')).sort())
  vm.runInContext(fs.readFileSync(path.join(root, 'gallery', 'demos', f), 'utf8'), ctx);

const allowFile = path.join(root, 'tools', 'contrast-allow.txt');
const allow = new Set(fs.existsSync(allowFile)
  ? fs.readFileSync(allowFile, 'utf8').split('\n').map(l => l.replace(/#.*/, '').trim()).filter(Boolean)
  : []);

const NAMED = { white: '#ffffff', black: '#000000', transparent: null };
function hex(v) {
  v = v.trim().toLowerCase();
  if (v in NAMED) return NAMED[v];
  let m = v.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map(c => c + c).join('');
    return '#' + h;
  }
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    const a = p[3] === undefined ? 1 : p[3];
    return '#' + p.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, '0')).join('') + Math.round(a * 255).toString(16).padStart(2, '0');
  }
  return undefined; /* not a plain colour (gradient, currentColor, keyword) */
}
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const alpha = h => (h.length === 9 ? parseInt(h.slice(7), 16) / 255 : 1);
function over(fg, bg) { /* composite a translucent colour over an opaque one */
  const a = alpha(fg), f = rgb(fg), b = rgb(bg);
  return '#' + f.map((x, i) => Math.round((x * a + b[i] * (1 - a)) * 255).toString(16).padStart(2, '0')).join('');
}
function lum(h) {
  return rgb(h).map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function blocks(css) {
  const out = []; let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const head = css.slice(i, open).trim();
    let d = 1, j = open + 1;
    while (j < css.length && d) { if (css[j] === '{') d++; else if (css[j] === '}') d--; j++; }
    out.push({ head, body: css.slice(open + 1, j - 1) });
    i = j;
  }
  return out;
}
function decls(body) {
  const o = {};
  for (const part of body.split(';')) {
    const k = part.indexOf(':');
    if (k > 0) o[part.slice(0, k).trim()] = part.slice(k + 1).replace(/!important/, '').trim();
  }
  return o;
}
function rules(css, media = '') {
  const out = [];
  for (const { head, body } of blocks(css.replace(/\/\*[\s\S]*?\*\//g, ''))) {
    if (/^@keyframes|^@page|^@font-face/.test(head)) continue;
    if (/^@media|^@supports|^@container/.test(head)) { out.push(...rules(body, head)); continue; }
    out.push({ sel: head, d: decls(body), media });
  }
  return out;
}

/* The nearest ancestor (by selector) that paints a background: '.card small' looks at '.card'.
   Returns a colour, null for a gradient or image, or undefined when nothing is found. */
function ancestorBg(rs, sel, resolve) {
  const last = sel.split(',').pop().trim().replace(/::?(before|after)$/, '');
  const parts = last.split(/\s*>\s*|\s+/).filter(Boolean);
  for (let k = parts.length; k >= 1; k--) { /* k = parts.length: the same element, from another rule */
    const tail = parts[k - 1].replace(/:(hover|focus[\w-]*|active)$/, '');
    if (k === parts.length && (tail === last || !tail.includes('.'))) continue; /* same element: only by class */
    for (const r of rs) {
      if (/\.before|print|reduced/.test(r.sel + r.media)) continue;
      if (!r.sel.split(',').some(x => { x = x.trim(); return x === tail || x.endsWith(' ' + tail) || x.endsWith('>' + tail); })) continue;
      const v = r.d['background-color'] ?? r.d.background;
      if (v === undefined) continue;
      const rv = resolve(v, {});
      if (/gradient|url\(/.test(rv)) return null;
      const b = hex(rv.split(/\s+(?![^(]*\))/)[0]);
      if (b) return alpha(b) < 1 ? over(b, tokens['--card']) : b.slice(0, 7);
    }
  }
  return undefined;
}

const base = rules(ctx.BASE);
const tokens = {};
for (const r of base) for (const [k, v] of Object.entries(r.d)) if (k.startsWith('--')) tokens[k] = v;
const STAGE = '#10142b'; /* the gallery tile; standalone code files use #0a0d1f, which is darker */

let failures = 0, checked = 0;
const report = [];
for (const [slug, d] of Object.entries(ctx.UI)) {
  const rs = rules(d.c || '');
  const stage = { ...tokens };
  for (const r of rs) if (/^(\.s|:host)$/.test(r.sel)) for (const [k, v] of Object.entries(r.d)) if (k.startsWith('--')) stage[k] = v;
  /* Theme rules: a rule that sets only custom properties on a class, such as .x-sc.dk{--bg:#121417},
     is a theme. Rules that use var() are checked once with the shared tokens and once per theme. */
  const themes = rs.filter(r => !/^(\.s|:host)$/.test(r.sel) && !/\.before|print|reduced/.test(r.sel + r.media)
    && Object.keys(r.d).length && Object.keys(r.d).every(k => k.startsWith('--')));
  for (const theme of [null, ...themes]) {
  const local = { ...stage, ...(theme ? theme.d : {}) };
  const resolve = (v, own) => {
    for (let n = 0; n < 5 && /var\(/.test(v); n++)
      v = v.replace(/var\((--[\w-]+)(?:,\s*([^)]+))?\)/g, (_, name, fb) => own[name] ?? local[name] ?? fb ?? 'unknown');
    return v;
  };
  for (const r of rs) {
    if (theme && !/var\(/.test(Object.values(r.d).join(';'))) continue;
    if (/print|prefers-reduced-motion|prefers-color-scheme:\s*light/.test(r.media)) continue;
    if (/\.before|:disabled|\[disabled|aria-disabled|\[data-demo|\.cmp|\.rp\b|::placeholder|::selection/.test(r.sel)) continue;
    const own = Object.fromEntries(Object.entries(r.d).filter(([k]) => k.startsWith('--')));
    const colRaw = r.d.color;
    if (!colRaw) continue;
    let fg = hex(resolve(colRaw, own));
    if (!fg) continue;
    const bgRaw = r.d['background-color'] ?? r.d.background;
    let bgs;
    if (bgRaw !== undefined) {
      const v = resolve(bgRaw, own);
      const b = hex(v.split(/\s+(?![^(]*\))/)[0]);
      if (b === undefined || b === null || /gradient|url\(/.test(v)) continue;
      bgs = [alpha(b) < 1 ? over(b, local['--card']) : b.slice(0, 7)];
    } else {
      const anc = ancestorBg(rs, r.sel, resolve);
      if (anc === null) continue; /* sits on a gradient or image: needs a browser */
      bgs = anc ? [anc] : [local['--card'], STAGE];
      if (!anc && lum(alpha(fg) < 1 ? over(fg, local['--card']) : fg.slice(0, 7)) < lum(local['--card'])) continue; /* dark text: its light surface is set where this check can't see */
    }
    const size = parseFloat(r.d['font-size'] || '0'), weight = parseInt(r.d['font-weight'] || '400', 10);
    const icon = /(^|[\s>])(svg|path|circle|line|polyline|i)(\b|$)|icon|ico\b|dot|bar\b|ring|spark/.test(r.sel.split(',').pop());
    const need = icon || size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5;
    for (const bg of bgs) {
      const f = alpha(fg) < 1 ? over(fg, bg) : fg.slice(0, 7);
      const cr = ratio(f, bg);
      checked++;
      if (cr + 1e-9 < need && !allow.has(`${slug} ${r.sel}`)) {
        failures++;
        report.push(`${slug}  ${r.sel}${theme ? ` (theme ${theme.sel})` : ''}  ${f} on ${bg}  ${cr.toFixed(2)}:1 (needs ${need}:1)`);
        break;
      }
    }
  }
  }
}
if (report.length) console.log(report.join('\n'));
console.log(`contrast: ${checked} pairs checked, ${failures} below the minimum`);
process.exit(failures ? 1 : 0);
