#!/usr/bin/env node
/* Writes skills/ui-craft/code/<slug>.html: one readable, self-contained file per pattern.
   The gallery keeps each demo in a shadow root. These files instead scope every CSS rule under
   .uc-<slug> and prefix keyframe names, so the code can be pasted into a real page without
   restyling the rest of it. Run through tools/build.py. Prettier is used when installed
   (npm install --prefix tools); without it the files are still valid, just less tidy. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'skills', 'ui-craft', 'code');

/* Load the gallery runtime and demos the same way the gallery does. */
const ctx = { window: {}, matchMedia: () => ({ matches: false }) };
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'gallery', 'core.js'), 'utf8'), ctx);
for (const f of fs.readdirSync(path.join(root, 'gallery', 'demos')).sort())
  vm.runInContext(fs.readFileSync(path.join(root, 'gallery', 'demos', f), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'gallery', 'cards.js'), 'utf8'), ctx);

/* ---------- a small CSS scoper (enough for the CSS this library writes) ---------- */
function blocks(css) {
  const items = []; let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const head = css.slice(i, open).trim();
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { if (css[j] === '{') depth++; else if (css[j] === '}') depth--; j++; }
    items.push({ head, body: css.slice(open + 1, j - 1) });
    i = j;
  }
  return items;
}
function splitTop(s, sep = ',') {
  const parts = []; let depth = 0, cur = '';
  for (const ch of s) {
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth--;
    if (ch === sep && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  parts.push(cur);
  return parts.map(p => p.trim()).filter(Boolean);
}
function scopeSelector(sel, P, rootTouched) {
  sel = sel.replace(/:host\b/g, P);
  if (sel === P || sel.startsWith(P + ' ') || sel.startsWith(P + ':') || sel.startsWith(P + '.')) return [sel];
  if (/^\.s(?![\w-])/.test(sel)) return [P + sel.slice(2)];          /* .s was the demo's root */
  if (/^(\*|html|body)\b/.test(sel)) {                                  /* * { } : root and everything in it */
    return sel.startsWith('*') ? [P + sel.slice(1), `${P} ${sel}`] : [P + sel.replace(/^(html|body)/, '')];
  }
  const out = [`${P} ${sel}`];
  if (rootTouched && /^[.[]/.test(sel)) out.push(P + sel);             /* a class or state the script sets on the root itself */
  return out;
}
function scopeCss(css, P, renames, rootTouched) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let res = '';
  for (const { head, body } of blocks(css)) {
    if (/^@keyframes/.test(head)) {
      const name = head.split(/\s+/)[1];
      res += `@keyframes ${renames.get(name)}{${body}}\n`;
    } else if (/^@(page|font-face)/.test(head)) {
      res += `${head}{${body}}\n`;                                      /* page-level at-rules: not scoped */
    } else if (/^@(media|supports|container)/.test(head)) {
      res += `${head}{\n${scopeCss(body, P, renames, rootTouched)}}\n`;
    } else {
      const sels = splitTop(head).flatMap(s => scopeSelector(s, P, rootTouched));
      res += `${[...new Set(sels)].join(',')}{${renameAnimations(body, renames)}}\n`;
    }
  }
  return res;
}
function renameAnimations(decls, renames) {
  return decls.replace(/(animation(?:-name)?\s*:)([^;}]*)/g, (m, prop, val) => {
    for (const [from, to] of renames) val = val.replace(new RegExp(`(?<![\\w.-])${from}(?![\\w-])`, 'g'), to);
    return prop + val;
  });
}
function keyframeNames(css, P) {
  const map = new Map();
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)/g)) map.set(m[1], `${P.slice(1)}-${m[1]}`);
  return map;
}

/* Split the gallery base: tokens and real base rules stay with the pattern, centring is demo staging. */
function splitBase(BASE, P) {
  const keep = /^(--|position|color|font)/;
  let base = '', staging = [], rp = '';
  for (const { head, body } of blocks(BASE.replace(/\/\*[\s\S]*?\*\//g, ''))) {
    if (head === ':host' || head === '.s') {
      const decls = splitTop(body, ';');
      base += `${head}{${decls.filter(x => keep.test(x)).join(';')}}`;
      staging.push(...decls.filter(x => !keep.test(x)));
    } else if (head === '.rp') {
      rp = `${P} .rp{${body}}`;
    } else base += `${head}{${body}}`;
  }
  const last = new Map(staging.map(x => [x.split(':')[0].trim(), x]));
  return { base, staging: `${P}{${[...last.values()].join(';')}}`, rp };
}

/* ---------- write one file per pattern ---------- */
let prettier = null;
try { prettier = (await import(path.join(root, 'tools', 'node_modules', 'prettier', 'index.mjs'))).default; } catch { }

fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.html')) fs.unlinkSync(path.join(out, f));
let n = 0;
for (const card of ctx.CARDS) {
  const d = ctx.UI[card.slug];
  const P = `.uc-${card.slug}`;
  const j = d.j ? String(d.j) : '';
  const rootTouched = /\bs\.(classList|setAttribute|dataset|style)|replay\(s\b/.test(j);
  const { base, staging, rp } = splitBase(ctx.BASE, P);
  const allCss = base + (d.c || '') + ctx.RM(d.c || '');
  const css = '/* Library tokens: --ink text, --mute muted text, --line borders, --card surfaces, --a accent fill,\n   --on-a text on the accent, --a-ink accent as text or icon, --b pink, --ok success, --warm amber,\n   --sky blue. They are a dark theme. The project\'s own tokens, motion limits and DESIGN.md win:\n   map every colour, duration and curve here to them (light values: porting.md in the skill). */\n'
    + scopeCss(allCss, P, keyframeNames(allCss, P), rootTouched);
  const usesReplay = /\breplay\(/.test(j);
  const note = [
    `${card.name} (${card.category}) from ui-craft-library.`,
    `Idea: ${card.idea}`, `Use: ${card.use}`, `Avoid: ${card.avoid}`, `Timing: ${card.timing}`,
    card.a11y ? `Accessibility: ${card.a11y}` : '',
    card.port ? `Porting: ${card.port}` : '',
    card.origin ? `Origin: ${card.origin}` : '',
    /^(motion|principles)$/.test(card.category) && /Before/.test(d.h) ? 'This demo shows Before and After side by side: port only the After figure.' : '',
    'How to reuse: everything is scoped under the class ' + P.slice(1) + ', so it can be pasted as is.',
    'Text and numbers are sample content. Elements marked data-demo are gallery controls (such as Replay): leave them out.',
    'The second style block (Demo staging) only centres the pattern on this page: leave it out.',
    'The project decides: its DESIGN.md, design tokens, lint and motion limits override every duration, curve, colour and radius here. Keep the structure; take the values from the project (keep these only when it has none).',
    'Sizes are set for a small gallery tile: resize them to fit the page. Where the script holds a size, a comment says which CSS value it must match.',
    'Using several patterns on one page: include the shared base rules (tokens, reset, button, input, svg) once, not once per pattern.',
    'Selectors like .uc-x span or .uc-x button assume the root holds only this pattern: give those elements classes if the root wraps other content.',
    `Source: ${card.sources}`,
    card.refs ? `Research: ${card.refs}` : '',
  ].filter(Boolean).join('\n  ');
  let html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${card.name}</title>
<!--
  ${note}
-->
<style>
/* Demo staging: lets the file open on its own and centres the pattern. Not part of the pattern. */
html,body{height:100%;margin:0;background:#0a0d1f}
${staging}${/data-demo/.test(d.h) ? '\n' + rp : ''}
</style>
<style>
${css}</style>
</head>
<body>
<div class="${P.slice(1)}">${d.h}</div>
${j ? `<script>
(() => {
  const s = document.querySelector('${P}');
  const $ = q => s.querySelector(q), $$ = q => [...s.querySelectorAll(q)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;${usesReplay ? `
  /* restart a CSS animation by removing and re-adding its class */
  const replay = (el, c = 'go') => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };` : ''}
  (${j})({ s, $, $$, still });
})();
</script>` : ''}
</body>
</html>
`;
  if (prettier) html = await prettier.format(html, { parser: 'html', printWidth: 100 });
  fs.writeFileSync(path.join(out, `${card.slug}.html`), html);
  n++;
}
console.log(n, 'code files', prettier ? '(formatted)' : '(prettier not installed: unformatted)');
