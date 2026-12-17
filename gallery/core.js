/* Shared runtime. Each demo lives in its own shadow root, so its CSS can be copied without clashes. */
window.UI = {};
window.ui = (slug, d) => { UI[slug] = d; };
window.BASE = `
:host{display:block;height:100%;--ink:#eef1ff;--mute:#8b93b8;--line:#2a3158;--card:#171d3a;--a:#7c6cff;--b:#ff6b9d;--ok:#2fd39a;--warm:#ffb648;--sky:#38bdf8}
*{box-sizing:border-box;margin:0;padding:0}
.s{position:relative;height:100%;display:flex;align-items:center;justify-content:center;gap:14px;overflow:hidden;color:var(--ink);font:14px system-ui,-apple-system,Segoe UI,Roboto,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
button{font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:9px 16px;cursor:pointer}
button.p{background:var(--a);border-color:transparent;color:#fff}
button:focus-visible,[tabindex]:focus-visible,input:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
input{font:inherit;color:inherit}
svg{display:block;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
small{color:var(--mute)}
/* [data-demo] marks gallery-only controls such as Replay. They are not part of the pattern. */
.rp{position:absolute;right:10px;bottom:10px;padding:4px 10px;font-size:12px;opacity:.8}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important;transition-delay:0s!important;animation-delay:0s!important}}
`;
window.mount = (el, slug) => {
  const d = UI[slug], r = el.shadowRoot || el.attachShadow({ mode: 'open' });
  r.innerHTML = `<style>${BASE}${d.c || ''}</style><x-s class="s">${d.h}</x-s>`;
  const s = r.querySelector('.s'), $ = q => r.querySelector(q), $$ = q => [...r.querySelectorAll(q)];
  d.j && d.j({ s, $, $$, still: matchMedia('(prefers-reduced-motion:reduce)').matches });
};
/* restart a CSS animation class */
window.replay = (el, c = 'go') => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
