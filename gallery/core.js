/* Shared runtime. Each demo lives in its own shadow root, so its CSS can be copied without clashes. */
window.UI = {};
window.ui = (slug, d) => { UI[slug] = d; };
window.BASE = `
:host{display:block;height:100%;--ink:#eef1ff;--mute:#8b93b8;--line:#2a3158;--card:#171d3a;--a:#6656ec;--on-a:#fff;--a-ink:#a89fff;--b:#ff6b9d;--ok:#2fd39a;--warm:#ffb648;--sky:#38bdf8}
*{box-sizing:border-box;margin:0;padding:0}
.s{position:relative;height:100%;display:flex;align-items:center;justify-content:center;gap:14px;overflow:hidden;color:var(--ink);font:14px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
button{font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:9px 16px;cursor:pointer}
button.p{background:var(--a);border-color:transparent;color:var(--on-a)}
button:focus-visible,[tabindex]:focus-visible,input:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
input,textarea,select{font:inherit;color:inherit}
svg{display:block;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
small{color:var(--mute)}
/* [data-demo] marks gallery-only controls such as Replay. They are not part of the pattern. */
.rp{position:absolute;right:10px;bottom:10px;padding:4px 10px;font-size:12px;opacity:.8}
/* Reduced motion: nothing moves. Transitions keep only opacity and colour (150ms); looping and
   multi-step animations stop at their end state; RM() below turns arrivals into 150ms fades. */
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:1ms!important;animation-iteration-count:1!important;animation-delay:0s!important;transition-property:opacity,color,background-color,border-color,outline-color,fill,stroke!important;transition-duration:150ms!important;transition-delay:0s!important;scroll-behavior:auto!important}}
`;
/* For reduced motion: every keyframe animation that only arrives (from-only), only lands (to-only) or
   goes from one state to another becomes a 150ms opacity fade into its end state. Returns extra CSS. */
window.RM = css => {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const kfs = [], names = new Set();
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)) {
    const st = [...m[2].matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(x => [x[1].trim(), x[2].trim().replace(/;?$/, '')]);
    const k = st.map(x => x[0]).join('|');
    const end = /^(to|100%)$/.test(k) ? st[0][1] : /^(from|0%)\|(to|100%)$/.test(k) ? st[1][1] : /^(from|0%)$/.test(k) ? '' : null;
    if (end === null) continue;
    kfs.push(`@keyframes ${m[1]}{from{${end ? end + ';' : ''}opacity:0}to{${end}}}`); names.add(m[1]);
  }
  if (!names.size) return '';
  const flat = css.replace(/@keyframes\s+[\w-]+\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  const sels = [];
  for (const m of flat.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)) {
    const a = (m[2].match(/animation(?:-name)?\s*:[^;]*/g) || []).join(' ');
    if ([...names].some(n => new RegExp(`(^|[\\s:,])${n}(?![\\w-])`).test(a))) sels.push(m[1].trim());
  }
  return `@media (prefers-reduced-motion:reduce){${kfs.join('')}${sels.length ? sels.join(',') + '{animation-duration:150ms!important;animation-timing-function:ease-out!important}' : ''}}`;
};
window.mount = (el, slug) => {
  const d = UI[slug], r = el.shadowRoot || el.attachShadow({ mode: 'open' });
  r.innerHTML = `<style>${BASE}${d.c || ''}${RM(d.c || '')}</style><x-s class="s">${d.h}</x-s>`;
  const s = r.querySelector('.s'), $ = q => r.querySelector(q), $$ = q => [...r.querySelectorAll(q)];
  d.j && d.j({ s, $, $$, still: matchMedia('(prefers-reduced-motion:reduce)').matches });
};
/* restart a CSS animation class */
window.replay = (el, c = 'go') => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
