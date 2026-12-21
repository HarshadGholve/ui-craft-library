/* Editorial: art direction for landing pages and hero sections, the difference between a page that
   reads as generated and one that reads as designed. Type scale, composition, light, empty space,
   texture and one deliberate motion moment. Most demos have a Before / After switch (marked
   data-demo); the After state is the pattern and rules under .before only show the mistake.
   Original code written from two reels (an AI design audit of a headphones page, and 10 tips to
   "unslop" a dashboard product's landing page) and the sources listed on each card. */

/* Compare switch shared by most demos (same markup and CSS as the polish demos). */
const EDCMP = `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>`;
const EDCMPC = `.cmp{position:absolute;top:8px;right:8px;z-index:9;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}`;
/* An original over-ear headphone drawing used by several demos. */
const EDPHONES = `<svg class="ph" viewBox="0 0 160 150" aria-hidden="true"><defs><linearGradient id="ph-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--hl,#5a6178)"/><stop offset=".55" stop-color="#2a2f40"/><stop offset="1" stop-color="#14161f"/></linearGradient></defs><path d="M30 92C30 34 130 34 130 92" stroke="#2a2f40" stroke-width="11"/><path d="M30 92C30 34 130 34 130 92" style="stroke:var(--hl,#5a6178)" stroke-width="2" opacity=".7"/><rect x="14" y="80" width="34" height="58" rx="15" fill="url(#ph-m)" stroke="none"/><rect x="112" y="80" width="34" height="58" rx="15" fill="url(#ph-m)" stroke="none"/><rect x="40" y="88" width="9" height="42" rx="4" fill="#0d0f16" stroke="none"/><rect x="111" y="88" width="9" height="42" rx="4" fill="#0d0f16" stroke="none"/></svg>`;

ui('ai-design-tells', {
  h: `${EDCMP}<article class="at"><p class="at-pill t" data-n="1">✨ New · v2.4</p><p class="at-eye t" data-n="2">AI-POWERED AUDIO</p><h3 class="at-h">Sound, <em class="t" data-n="3">reimagined</em>.</h3><p class="at-p">Experience <b class="t" data-n="4">real</b> immersion with <b>adaptive</b> noise control.</p><div class="at-row"><span class="t" data-n="5">🎧</span><span>🔋</span><span>📶</span></div><p class="at-cta"><span class="at-btn t" data-n="6">Get started →</span><span class="at-st t" data-n="7">99.9% loved</span></p><div class="at-clean"><h3>Orbit 1</h3><p>40 hours. No cable. No noise.</p><span class="at-buy">Buy, $349</span></div></article><label class="at-tog" data-demo><input type="checkbox" checked> Mark the tells</label>`,
  c: `${EDCMPC}
.at{position:relative;width:236px;padding:14px 16px;border-radius:14px;background:#f4f1ea;color:#2b2a27;font-size:11px;text-align:center}
.at-pill{display:inline-block;padding:2px 8px;border-radius:999px;background:#e6dfd0;font-size:9px}
.at-eye{margin-top:6px;font-size:8px;letter-spacing:.18em;color:#8a826f}
.at-h{margin:2px 0 4px;font:600 22px/1.05 Georgia,serif}.at-h em{color:#c2703d}
.at-p b{font-weight:700}
.at-row{display:flex;justify-content:center;gap:6px;margin:8px 0}.at-row span{width:42px;padding:6px 0;border-radius:8px;background:#fff;box-shadow:0 2px 6px #0001}
.at-cta{display:flex;justify-content:center;align-items:center;gap:8px}.at-btn{padding:5px 10px;border-radius:999px;background:#2b2a27;color:#fff}.at-st{color:#8a826f}
.at-clean{display:none}
.at.mark .t{outline:1.5px dashed var(--b);outline-offset:2px;border-radius:4px}
.at.mark .t::after{content:attr(data-n);position:absolute;translate:-4px -10px;width:13px;height:13px;border-radius:50%;background:var(--b);color:#0a0d1f;font:700 8px/13px system-ui;font-style:normal}
.at-tog{position:absolute;left:10px;bottom:9px;display:flex;align-items:center;gap:5px;font-size:11px;color:var(--mute)}.at-tog input{accent-color:var(--b)}
.after .at{background:#0b0c10;color:#f3f3f1;text-align:left;padding:18px}
.after .at>:not(.at-clean){display:none}
.after .at-clean{display:block}.at-clean h3{font:800 40px/.9 system-ui,sans-serif;letter-spacing:-.04em}.at-clean p{margin:8px 0 12px;color:#9a9ca6;font-size:12px}
.at-buy{display:inline-block;padding:7px 14px;border-radius:8px;background:#f3f3f1;color:#0b0c10;font-weight:600;font-size:12px}
.after .at-tog{display:none}`,
  j: ({ s, $, $$ }) => {
    const a = $('.at'),
      box = $('.at-tog input'),
      bs = $$('.cmp-b');
    a.classList.toggle('mark', box.checked);
    box.onchange = () => a.classList.toggle('mark', box.checked);
    const show = (b) => {
      s.classList.toggle('after', b === bs[1]);
      bs.forEach((x) => x.setAttribute('aria-pressed', x === b));
    };
    show(bs[0]);
    bs.forEach((b) => (b.onclick = () => show(b)));
  },
});

ui('monumental-type', {
  h: `${EDCMP}<div class="mt-frame"><div class="mt"><h3 class="mt-h">ORBIT</h3><p class="mt-sub"><span>Over-ear, 40 h</span><span>$349</span></p></div></div><label class="mt-ctl" data-demo>Width <input type="range" min="55" max="100" value="100" aria-label="Container width"></label>`,
  c: `${EDCMPC}
.mt-frame{width:260px;height:150px;display:flex;align-items:center}
.mt{container-type:inline-size;width:100%;padding:0 4px;transition:width .2s}
.mt-h{font:900 clamp(2rem,27cqi,9rem)/.8 system-ui,-apple-system,sans-serif;letter-spacing:-.055em;margin-left:-.04em}
.mt-sub{display:flex;justify-content:space-between;margin-top:10px;font-size:11px;color:var(--mute);font-variant-numeric:tabular-nums}
.before .mt-h{font:600 26px/1.1 Georgia,serif;letter-spacing:0;margin:0}
.before .mt{text-align:center}.before .mt-sub{justify-content:center;gap:10px}
.mt-ctl{position:absolute;bottom:9px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:8px;font-size:11px;color:var(--mute)}.mt-ctl input{width:110px;accent-color:var(--a)}`,
  j: ({ s, $, $$ }) => {
    const m = $('.mt'),
      r = $('.mt-ctl input');
    r.oninput = () => (m.style.width = r.value + '%');
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

ui('break-the-axis', {
  h: `${EDCMP}<figure class="ba"><p class="ba-word" aria-hidden="true">ORBIT</p><div class="ba-obj">${EDPHONES}</div><figcaption class="ba-cap"><b>Orbit 1</b><span>Wireless over-ear</span></figcaption></figure>`,
  c: `${EDCMPC}
.ba{position:relative;width:270px;height:170px;display:grid;place-items:center}
.ba-word{position:absolute;inset:auto 0 46px;text-align:center;font:900 82px/.8 system-ui,sans-serif;letter-spacing:-.06em;color:#e9e6dc}
.ba-obj{position:relative;z-index:2;width:122px;translate:0 -6px;filter:drop-shadow(0 18px 14px rgb(0 0 0 / .45))}
.ph{width:100%;height:auto}
.ba-cap{position:absolute;left:0;bottom:4px;display:grid;font-size:11px;color:var(--mute)}.ba-cap b{color:var(--ink);font-size:12px}
.before .ba{grid-template-columns:1fr 1fr;place-items:center start}
.before .ba-word{position:static;font:600 24px/1 Georgia,serif;letter-spacing:0;color:var(--ink);text-align:left}
.before .ba-obj{width:92px;translate:0;justify-self:center}`,
  j: ({ s, $$ }) => {
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

ui('studio-light-shadow', {
  h: `${EDCMP}<figure class="sl" style="--lx:-.6"><span class="sl-glow" aria-hidden="true"></span><span class="sl-cast" aria-hidden="true"></span><span class="sl-contact" aria-hidden="true"></span><div class="sl-obj">${EDPHONES}</div></figure><label class="sl-ctl" data-demo>Light <input type="range" min="-100" max="100" value="-60" aria-label="Light direction"></label>`,
  c: `${EDCMPC}
.sl{position:relative;width:240px;height:160px;border-radius:14px;background:radial-gradient(120% 90% at calc(50% + var(--lx) * 40%) 0%,#3a3f52,#161925 70%)}
.sl-obj{position:absolute;left:50%;top:16px;width:112px;translate:-50% 0;--hl:color-mix(in srgb,#9aa3c0 calc(50% + var(--lx) * -30%),#3a4054)}
.ph{width:100%;height:auto}
.sl-cast{position:absolute;left:50%;bottom:20px;width:120px;height:22px;border-radius:50%;background:rgb(0 0 0 / .5);filter:blur(10px);translate:calc(-50% + var(--lx) * -34px) 0;transform:skewX(calc(var(--lx) * 30deg))}
.sl-contact{position:absolute;left:50%;bottom:24px;width:96px;height:6px;border-radius:50%;background:rgb(0 0 0 / .8);filter:blur(2px);translate:-50% 0}
.sl-glow{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(calc(180deg + var(--lx) * 40deg),rgb(255 255 255 / .06),transparent 40%)}
.before .sl{background:#1c2033}.before .sl-cast,.before .sl-contact,.before .sl-glow{display:none}
.before .sl-obj{--hl:#5a6178;filter:drop-shadow(0 0 22px rgb(124 108 255 / .7))}
.sl-ctl{position:absolute;bottom:9px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:8px;font-size:11px;color:var(--mute)}.sl-ctl input{width:110px;accent-color:var(--warm)}`,
  j: ({ s, $, $$ }) => {
    const f = $('.sl'),
      r = $('.sl-ctl input');
    r.oninput = () => f.style.setProperty('--lx', r.value / 100);
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

ui('corner-pinned-specs', {
  h: `${EDCMP}<figure class="cp"><span class="cp-grid" aria-hidden="true" data-demo></span><div class="cp-obj">${EDPHONES}</div><dl class="cp-specs"><div class="tl"><dt>Model</dt><dd>Orbit 1</dd></div><div class="tr"><dt>Battery</dt><dd>40 h</dd></div><div class="bl"><dt>Noise cancelling</dt><dd>−38 dB</dd></div><div class="br"><dt>Price</dt><dd>$349</dd></div></dl></figure>`,
  c: `${EDCMPC}
.cp{position:relative;width:270px;height:178px;padding:12px;border-radius:10px;background:#0e1018}
.cp-grid{position:absolute;inset:12px;background:repeating-linear-gradient(90deg,rgb(255 255 255 / .05) 0 1px,transparent 1px calc(100% / 6))}
.cp-obj{position:absolute;left:50%;top:50%;width:70px;translate:-50% -50%}
.ph{width:100%;height:auto}
.cp-specs{position:absolute;inset:12px;font-size:10px;font-variant-numeric:tabular-nums}
.cp-specs div{position:absolute}.tl{top:0;left:0}.tr{top:0;right:0;text-align:right}.bl{bottom:0;left:0}.br{bottom:0;right:0;text-align:right}
.cp-specs dt{color:var(--mute);letter-spacing:.02em}.cp-specs dd{font-size:13px;font-weight:600}
.before .cp-grid{display:none}
.before .cp-obj{top:34%;width:56px}
.before .cp-specs{inset:auto 12px 10px;display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
.before .cp-specs div{position:static;display:flex;gap:4px;padding:3px 8px;border-radius:999px;background:#7c6cff22;border:1px solid #7c6cff55}
.before .cp-specs dd{font-size:10px}`,
  j: ({ s, $$ }) => {
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

ui('glass-dock', {
  h: `<figure class="gd"><span class="gd-bg" aria-hidden="true"></span><div class="gd-obj" style="--tint:#ff8a3d">${EDPHONES}</div><div class="gd-dock" role="group" aria-label="Choose a colour and buy"><button type="button" class="gd-sw" style="--c:#ff8a3d" aria-label="Ember" aria-pressed="true"></button><button type="button" class="gd-sw" style="--c:#38bdf8" aria-label="Glacier" aria-pressed="false"></button><button type="button" class="gd-sw" style="--c:#c9ced9" aria-label="Silver" aria-pressed="false"></button><span class="gd-sep" aria-hidden="true"></span><button type="button" class="gd-buy">Buy, $349</button></div></figure>`,
  c: `.gd{position:relative;width:270px;height:190px;border-radius:14px;overflow:hidden;background:#0d0f16}
.gd-bg{position:absolute;inset:-20%;background:radial-gradient(40% 50% at 30% 40%,var(--tint,#ff8a3d),transparent 70%),radial-gradient(35% 45% at 75% 60%,#7c6cff,transparent 70%);opacity:.55;transition:background .4s}
.gd-obj{position:absolute;left:50%;top:14px;width:104px;translate:-50% 0;--hl:var(--tint)}
.ph{width:100%;height:auto}
.gd-dock{position:absolute;left:50%;bottom:12px;translate:-50% 0;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 10px;border-radius:999px;background:rgb(255 255 255 / .1);border:1px solid rgb(255 255 255 / .18);box-shadow:inset 0 1px 0 rgb(255 255 255 / .25),0 8px 24px rgb(0 0 0 / .35);backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%)}
.gd-sw{width:18px;height:18px;padding:0;border-radius:50%;background:var(--c);border:2px solid transparent;box-shadow:0 0 0 1px rgb(255 255 255 / .3)}
.gd-sw[aria-pressed=true]{border-color:#0d0f16;box-shadow:0 0 0 2px #fff}
.gd-sep{width:1px;height:18px;background:rgb(255 255 255 / .2)}
.gd-buy{padding:6px 12px;border-radius:999px;border:0;background:#fff;color:#0d0f16;font-size:12px;font-weight:600}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.gd-dock{background:rgb(30 33 46 / .94)}}
@media (prefers-reduced-transparency:reduce){.gd-dock{background:#1e212e;backdrop-filter:none;-webkit-backdrop-filter:none}}`,
  j: ({ s, $, $$ }) => {
    const f = $('.gd');
    $$('.gd-sw').forEach(
      (b) =>
        (b.onclick = () => {
          $$('.gd-sw').forEach((x) => x.setAttribute('aria-pressed', x === b));
          f.style.setProperty('--tint', b.style.getPropertyValue('--c'));
          $('.gd-obj').style.setProperty('--tint', b.style.getPropertyValue('--c'));
        }),
    );
  },
});

ui('one-hero-moment', {
  h: `${EDCMP}<figure class="hm"><p class="hm-badge"><span class="hm-dot"></span>Shipping now</p><div class="hm-obj">${EDPHONES}</div><span class="hm-shadow" aria-hidden="true"></span><p class="hm-cta"><span class="hm-btn">Buy</span><span class="hm-arrow" aria-hidden="true">↓</span></p></figure>`,
  c: `${EDCMPC}
.hm{position:relative;width:240px;height:180px;display:grid;justify-items:center;align-content:center;gap:4px}
.hm-badge{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--mute)}.hm-dot{width:6px;height:6px;border-radius:50%;background:var(--ok)}
.hm-obj{width:96px;animation:hm-float 6s ease-in-out infinite}
.ph{width:100%;height:auto}
.hm-shadow{width:80px;height:8px;border-radius:50%;background:rgb(0 0 0 / .55);filter:blur(4px);animation:hm-shade 6s ease-in-out infinite}
.hm-cta{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12px}.hm-btn{padding:5px 14px;border-radius:8px;background:var(--ink);color:#0d0f16;font-weight:600}
.hm-arrow{color:var(--mute)}
@keyframes hm-float{50%{transform:translateY(-8px) rotate(-2deg)}}
@keyframes hm-shade{50%{transform:scaleX(.82);opacity:.6}}
.before .hm-dot{animation:hm-ping 1s infinite}.before .hm-btn{animation:hm-wob 1.2s infinite}.before .hm-arrow{animation:hm-bounce .7s infinite}
.before .hm-obj{animation-duration:1.4s}.before .hm-shadow{animation-duration:1.4s}.before .hm-badge{animation:hm-shine 1.5s infinite}
@keyframes hm-ping{50%{box-shadow:0 0 0 6px #2fd39a33}}@keyframes hm-wob{50%{transform:scale(1.08)}}@keyframes hm-bounce{50%{transform:translateY(4px)}}@keyframes hm-shine{50%{color:var(--ink)}}`,
  j: ({ s, $$ }) => {
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

ui('film-grain', {
  h: `${EDCMP}<div class="fg"><svg class="fg-noise" aria-hidden="true"><filter id="fg-f" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#fg-f)"/></svg><p class="fg-t">Forecast<br>before sunrise.</p></div><label class="fg-ctl" data-demo>Grain <input type="range" min="0" max="60" value="22" aria-label="Grain amount"></label>`,
  c: `${EDCMPC}
.fg{--grain:.22;position:relative;width:250px;height:150px;border-radius:14px;overflow:hidden;isolation:isolate;background:radial-gradient(90% 120% at 15% 100%,#ff8a3d,transparent 60%),radial-gradient(80% 90% at 90% 0%,#7c3aed,transparent 60%),#120d1d}
.fg-noise{position:absolute;inset:0;width:100%;height:100%;opacity:var(--grain);mix-blend-mode:overlay;pointer-events:none}
.fg-t{position:absolute;left:16px;bottom:14px;font:600 20px/1.05 system-ui,sans-serif;letter-spacing:-.02em}
.before .fg-noise{display:none}
.fg-ctl{position:absolute;bottom:9px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:8px;font-size:11px;color:var(--mute)}.fg-ctl input{width:110px;accent-color:var(--warm)}`,
  j: ({ s, $, $$ }) => {
    const r = $('.fg-ctl input');
    r.oninput = () => $('.fg').style.setProperty('--grain', r.value / 100);
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

ui('sequenced-hero-entrance', {
  h: `${EDCMP}<section class="se go"><h3 class="se-i" style="--i:0">See tomorrow's output.</h3><p class="se-i" style="--i:1">Hour by hour, with honest error bars.</p><p class="se-i se-cta" style="--i:2"><span class="se-btn">Try it free</span><span class="se-ghost">How it works</span></p><div class="se-i se-card" style="--i:3"><span></span><span></span><span></span></div></section><button type="button" class="rp" data-demo>Replay</button>`,
  c: `${EDCMPC}
.se{width:240px;text-align:center}
.se h3{font:700 20px/1.1 system-ui,sans-serif;letter-spacing:-.02em}
.se p{margin-top:5px;font-size:11px;color:var(--mute)}
.se-cta{display:flex;justify-content:center;gap:6px}.se-btn{padding:4px 10px;border-radius:7px;background:var(--warm);color:#1a1205;font-weight:600}.se-ghost{padding:4px 10px;border-radius:7px;border:1px solid var(--line)}
.se-card{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:10px;padding:6px;border-radius:10px;background:var(--card);border:1px solid var(--line)}.se-card span{height:26px;border-radius:6px;background:#232a50}
.se.go .se-i{animation:se-in .6s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--i) * 110ms)}
.before .se.go .se-i{animation-delay:0ms}
@keyframes se-in{from{opacity:0;transform:translateY(10px);filter:blur(4px)}}`,
  j: ({ s, $, $$ }) => {
    $('.rp').onclick = () => replay($('.se'));
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
          replay($('.se'));
        }),
    );
  },
});

ui('cursor-tilt', {
  h: `<div class="ct-stage"><div class="ct"><div class="ct-head"><b>Mesa Ridge</b><small>Tomorrow</small></div><div class="ct-kpis"><p><small>Output</small><b>742 kWh</b></p><p><small>Peak</small><b>1:00 PM</b></p><p><small>Range</small><b>±6%</b></p></div><svg class="ct-chart" viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 48C40 48 60 6 100 6S160 48 200 48" style="stroke:var(--warm)" stroke-width="2"/><path d="M0 48C40 48 60 6 100 6S160 48 200 48V50H0Z" fill="#ffb64822" stroke="none"/></svg><span class="ct-sheen" aria-hidden="true"></span></div></div><p class="ct-hint" data-demo>Move your pointer over the card</p>`,
  c: `.ct-stage{perspective:700px}
.ct{position:relative;width:220px;padding:10px;border-radius:14px;background:#141828;border:1px solid rgb(255 255 255 / .08);box-shadow:0 20px 40px rgb(0 0 0 / .45);transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s cubic-bezier(.22,1,.36,1)}
.ct.live{transition:transform .08s linear}
.ct-head{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;transform:translateZ(14px)}
.ct-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:8px 0;transform:translateZ(24px)}
.ct-kpis p{display:grid;padding:5px 6px;border-radius:8px;background:#1d2236;font-size:9px}.ct-kpis b{font-size:12px;font-variant-numeric:tabular-nums}
.ct-chart{width:100%;height:44px;transform:translateZ(10px)}
.ct-sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(160px circle at var(--mx,50%) var(--my,0%),rgb(255 255 255 / .09),transparent 60%)}
.ct-hint{position:absolute;bottom:9px;font-size:11px;color:var(--mute)}`,
  j: ({ s, $, still }) => {
    const c = $('.ct');
    if (still || !matchMedia('(pointer:fine)').matches) {
      $('.ct-hint').textContent = 'Tilt is off for touch and reduced motion';
      return;
    }
    const MAX = 8;
    s.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      c.classList.add('live');
      c.style.setProperty('--ry', ((x - 0.5) * 2 * MAX).toFixed(2) + 'deg');
      c.style.setProperty('--rx', ((0.5 - y) * 2 * MAX).toFixed(2) + 'deg');
      c.style.setProperty('--mx', x * 100 + '%');
      c.style.setProperty('--my', y * 100 + '%');
    });
    s.addEventListener('pointerleave', () => {
      c.classList.remove('live');
      c.style.setProperty('--rx', '0deg');
      c.style.setProperty('--ry', '0deg');
    });
  },
});

ui('product-in-hero', {
  h: `${EDCMP}<section class="pi-hero"><div class="pi-copy"><h3><span class="pi-a">See tomorrow's solar output, hour by hour.</span><span class="pi-b">Unlock the power of AI.</span></h3><p>Plan maintenance and trading before sunrise.</p></div><div class="pi-dash" role="img" aria-label="Sample forecast: 742 kilowatt hours tomorrow, peaking at 1 PM"><div class="pi-k"><span><small>Tomorrow</small><b>742 kWh</b></span><span><small>Peak</small><b>1:00 PM</b></span></div><svg viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 44C45 44 60 5 100 5S155 44 200 44" style="stroke:var(--warm)" stroke-width="2"/></svg></div><div class="pi-blob" aria-hidden="true"></div></section>`,
  c: `${EDCMPC}
.pi-hero{width:260px;display:grid;gap:10px}
.pi-copy h3{font:700 16px/1.15 system-ui,sans-serif;letter-spacing:-.01em}.pi-copy p{margin-top:4px;font-size:11px;color:var(--mute)}
.pi-dash{padding:8px;border-radius:12px;background:#141828;border:1px solid rgb(255 255 255 / .08)}
.pi-k{display:flex;gap:6px}.pi-k span{display:grid;flex:1;padding:5px 7px;border-radius:8px;background:#1d2236;font-size:9px}.pi-k b{font-size:13px;font-variant-numeric:tabular-nums}
.pi-dash svg{width:100%;height:40px;margin-top:6px}
.pi-blob{display:none;height:96px;border-radius:40% 60% 55% 45%;background:radial-gradient(circle at 30% 30%,#b9a7ff,#7c6cff 50%,#ff6b9d);filter:blur(1px)}
.before .pi-dash{display:none}.before .pi-blob{display:block}
.pi-b,.before .pi-a{display:none}.before .pi-b{display:inline}`,
  j: ({ s, $$ }) => {
    $$('.cmp-b').forEach(
      (b) =>
        (b.onclick = () => {
          s.classList.toggle('before', b.textContent === 'Before');
          $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
        }),
    );
  },
});

/* The first question of the enquiry sits at the end of every page, in the same place, and a tap
   continues the enquiry right there (reel: heyyaliweb, Dec 8 2026). */
ui('enquiry-on-every-page', {
  h: `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="ep"><nav class="nv" aria-label="Site"><span class="lg">Brightline</span><span class="tabs"><button type="button" class="tb" aria-current="page">Home</button><button type="button" class="tb">Services</button><button type="button" class="tb">About</button></span><a class="ct" href="#ep-strip">Contact</a></nav>
<div class="pg"><p class="pt">Home</p><i class="ln"></i><i class="ln s"></i><div class="img"></div></div>
<section class="strip" id="ep-strip" aria-labelledby="ep-q"><p class="st" aria-live="polite"></p><p class="sq" id="ep-q" tabindex="-1"></p><div class="ch"></div></section>
<p class="hid">Want to work with us? Visit the Contact page.</p></div>`,
  c: `.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.ep{width:min(270px,92%);margin-top:16px;padding:8px;border-radius:14px;background:#0e1330;border:1px solid var(--line);display:grid;gap:7px}
.nv{display:flex;align-items:center;gap:6px;font-size:10px}.lg{font-weight:800}.tabs{display:flex;gap:2px;margin-left:auto}.tb{padding:2px 6px;border:0;background:none;border-radius:6px;font-size:10px;color:var(--mute)}.tb[aria-current=page]{background:var(--card);color:var(--ink)}.ct{font-weight:700;color:var(--a-ink);text-decoration:none}
.pg{display:grid;gap:4px}.pt{font-size:12px;font-weight:750}.ln{display:block;height:5px;border-radius:3px;background:var(--line)}.ln.s{width:60%}.img{height:30px;border-radius:8px;background:linear-gradient(120deg,#1f2750,#2c3570)}
.strip{display:grid;gap:5px;padding:8px 9px;border-radius:11px;border:1px solid var(--a);background:color-mix(in srgb,var(--a) 12%,var(--card))}.st{font-size:8.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--a-ink)}.sq{font-size:11.5px;font-weight:700;outline:none}
.ch{display:flex;flex-wrap:wrap;gap:4px}.chip{padding:4px 9px;border-radius:999px;font-size:10px;font-weight:600}.chip[aria-pressed=true]{background:var(--ink);color:#0e1330;border-color:transparent}
.strip.go{animation:epIn .24s ease-out}@keyframes epIn{from{opacity:.4}}
.hid{display:none;font-size:10px;color:var(--mute)}.before .strip{display:none}.before .hid{display:block}`,
  j: ({ s, $, $$ }) => {
    const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
    const steps = [['What do you need?', ['Website', 'Store', 'Redesign']], ['How big is the project?', ['Small', 'Medium', 'Large']]];
    let i = 0; const picked = [];
    const draw = (focus) => {
      const strip = $('.strip');
      if (i === steps.length) {
        $('.st').textContent = 'Step 3 of 3';
        $('.sq').textContent = `${picked.join(', ')}. Last one: your WhatsApp number`;
        const again = E('button', 'chip', 'Start again'); again.type = 'button'; again.dataset.demo = '';
        again.onclick = () => { i = 0; picked.length = 0; draw(true); };
        $('.ch').replaceChildren(again);
      } else {
        const [q, opts] = steps[i];
        $('.st').textContent = `Step ${i + 1} of 3`;
        $('.sq').textContent = q;
        $('.ch').replaceChildren(...opts.map((o) => { const b = E('button', 'chip', o); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { picked[i] = o; i++; draw(true); }; return b; }));
      }
      replay(strip, 'go');
      if (focus) $('.sq').focus();
    };
    $$('.tb').forEach((t) => (t.onclick = () => { $$('.tb').forEach((x) => (x === t ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'))); $('.pt').textContent = t.textContent; }));
    draw(false);
    $$('.cmp-b').forEach((b) => (b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
  },
});

ui('link-preview-card', {
  h: `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="lp">
<div class="chat" aria-label="Chat preview">
<p class="in">Can I see your work?</p>
<div class="out"><div class="pc"><div class="pi" role="img" aria-label="Share image: a terracotta mug on a blue table with the words Monsoon Ceramics"><span class="mug" aria-hidden="true"></span><b class="wm">Monsoon<br>Ceramics</b></div><div class="pt"><p class="ti"></p><p class="de"></p><p class="dm"></p></div></div><span class="ln">https://monsoonceramics.example</span></div>
<p class="sr" role="status"></p>
</div>
<div class="tags" role="group" aria-label="Tags in the page head"><p class="hd">&lt;head&gt;</p>
<button type="button" class="tg" data-k="image" aria-pressed="true">og:image</button>
<button type="button" class="tg" data-k="title" aria-pressed="true">og:title</button>
<button type="button" class="tg" data-k="desc" aria-pressed="true">og:description</button>
<button type="button" class="tg" data-k="url" aria-pressed="true">og:url</button>
<p class="hint">Tap a tag to remove it</p></div>
</div>`,
  c: `.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.lp{display:flex;align-items:flex-end;gap:10px;margin-top:26px}
.chat{width:168px;display:grid;gap:5px;padding:7px;border-radius:14px;background:#0e1330;border:1px solid var(--line)}
.in{justify-self:start;max-width:85%;padding:4px 8px;border-radius:10px 10px 10px 3px;background:var(--card);font-size:10.5px}
.out{justify-self:end;width:100%;display:grid;gap:4px;padding:4px;border-radius:10px 10px 3px 10px;background:#243a63}
.ln{padding:0 4px 2px;font-size:10px;color:#9fdcff;text-decoration:underline;overflow-wrap:anywhere}
.pc{display:grid;border-radius:7px;overflow:hidden;background:#1b2c4f}
.pc.go{animation:lpIn .22s cubic-bezier(.2,.8,.2,1)}@keyframes lpIn{from{opacity:0;transform:translateY(4px)}}
.pi{position:relative;aspect-ratio:1.91/1;background:linear-gradient(160deg,#2b4a86 0%,#1d3366 60%,#c9653f 60.5%,#b2532f 100%)}
.mug{position:absolute;left:58%;bottom:26%;width:30px;height:26px;border-radius:3px 3px 9px 9px;background:#e07a4f;box-shadow:inset -6px 0 0 #b9582f}.mug::after{content:'';position:absolute;right:-9px;top:5px;width:9px;height:12px;border:3px solid #e07a4f;border-left:0;border-radius:0 8px 8px 0}
.wm{position:absolute;left:8px;top:7px;font-size:13px;line-height:1.05;font-weight:800;letter-spacing:-.01em;color:#fff}
.pt{display:grid;gap:1px;padding:5px 6px 6px}
.ti{font-size:10.5px;font-weight:700;line-height:1.25;color:#eef1ff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.de{font-size:9.5px;line-height:1.3;color:#c3cbe8;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dm{font-size:9px;color:#aab3d6}
.no-image .pi,.no-desc .de,.no-card .pc{display:none}
.tags{display:grid;gap:4px;width:112px}.hd{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--mute)}
.tg{padding:4px 7px;border-radius:7px;text-align:left;font:10.5px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--mute)}
.tg[aria-pressed=true]{border-color:var(--ok);color:var(--ok)}
.tg[aria-pressed=false]{text-decoration:line-through}
.hint{font-size:9.5px;color:var(--mute);line-height:1.3}
.hl-image .pi,.hl-title .ti,.hl-desc .de,.hl-url .dm{outline:2px solid var(--warm);outline-offset:-2px;border-radius:3px}`,
  j: ({ s, $, $$, still }) => {
    /* What each tag fills. Without og:title the app falls back to the page's <title>. */
    const on = { image: true, title: true, desc: true, url: true };
    const pc = $('.pc'), ti = $('.ti'), de = $('.de'), sr = $('.sr');
    const draw = (animate) => {
      const card = on.image || on.title || on.desc;
      s.classList.toggle('no-card', !card);
      s.classList.toggle('no-image', !on.image);
      s.classList.toggle('no-desc', !on.desc);
      ti.textContent = on.title ? 'Monsoon Ceramics | Handmade mugs and plates, Pune' : 'Home';
      de.textContent = 'Small-batch stoneware, glazed by hand. Visit the studio or order online.';
      /* Without og:url the shared address, tracking parameters and all, becomes the page's ID. */
      $('.dm').textContent = on.url ? 'monsoonceramics.example' : 'monsoonceramics.example/?ref=chat&sid=8f2c';
      $$('.tg').forEach((b) => b.setAttribute('aria-pressed', on[b.dataset.k]));
      sr.textContent = card
        ? 'Preview shows ' + [on.image && 'image', on.title ? 'title' : 'the page title Home', on.desc && 'description'].filter(Boolean).join(', ')
        : 'Only the bare link shows.';
      if (card && animate && !still) replay(pc);
    };
    $$('.tg').forEach((b) => {
      const k = b.dataset.k;
      b.onclick = () => { on[k] = !on[k]; draw(true); };
      b.onmouseenter = b.onfocus = () => s.classList.add('hl-' + k);
      b.onmouseleave = b.onblur = () => s.classList.remove('hl-' + k);
    });
    $$('.cmp-b').forEach((b) => (b.onclick = () => {
      const after = b.textContent === 'After';
      s.classList.toggle('before', !after);
      Object.keys(on).forEach((k) => (on[k] = after));
      $$('.cmp-b').forEach((x) => x.setAttribute('aria-pressed', x === b));
      draw(after);
    }));
    draw(false);
  },
});

/* Third reel (li.on.ai, "9 (niche) UI tricks to fix your Claude slop website"): a hero rebuilt from
   one real subject with depth, one light and one detail, then moved by scroll. Original art: a small
   bird on a branch, drawn here, shared by the next three demos. */
const EDSKY = `<defs><linearGradient id="sky" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c98b"/><stop offset=".45" stop-color="#7d8db0"/><stop offset="1" stop-color="#3a4668"/></linearGradient><radialGradient id="sun" cx=".92" cy=".05" r=".7"><stop offset="0" stop-color="#ffe3b0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe3b0" stop-opacity="0"/></radialGradient></defs><rect width="260" height="240" fill="url(#sky)"/><rect width="260" height="240" fill="url(#sun)"/>`;
const EDHILLS = `<path d="M0 104 52 78l46 18 50-30 54 24 58-20V240H0Z" fill="#56638a" opacity=".85"/>`;
const EDPINES = `<g fill="#2b3555">${[8, 34, 58, 206, 232, 252].map((x, i) => `<path d="M${x} ${132 - (i % 3) * 6}l14-${44 - (i % 2) * 10} 14 ${44 - (i % 2) * 10}Z"/>`).join('')}<rect y="128" width="260" height="112"/></g>`;
const EDBIRD = `<g class="bird"><path d="M143 101 124 92l5 17Z" fill="#6a4a36"/><ellipse cx="160" cy="104" rx="21" ry="15" fill="#9a5a38"/><ellipse cx="165" cy="109" rx="13" ry="9" fill="#e8a46a"/><circle cx="177" cy="89" r="11" fill="#6a4a36"/><circle cx="181" cy="86.5" r="2.2" fill="#111"/><circle cx="181.6" cy="85.9" r=".7" fill="#fff"/><path d="M187 88l8 2.5-8 2.5Z" fill="#e0a24a"/><path d="M156 118v6M166 118v6" stroke="#3a2a20" stroke-width="2"/><path d="M150 94q10-8 22 0" stroke="#c98b5f" stroke-width="1.5"/></g>`;
const EDBRANCH = `<path d="M40 126Q150 118 262 121" stroke="#4d3a2b" stroke-width="7"/><path d="M40 126Q150 118 262 121" stroke="#7a5d43" stroke-width="2" transform="translate(0 -2)"/><rect y="129" width="260" height="111" fill="#1a2138"/>`;

/* Three planes, each with its own speed. Before: everything moves as one flat picture. */
ui('depth-layers', {
  h: `${EDCMP}<div class="dl-view" tabindex="0" role="img" aria-label="A bird on a branch in front of pine trees and hills. Scroll inside the frame to see the layers move at different speeds."><div class="dl-scene"><svg class="dl-far" viewBox="0 0 260 240" aria-hidden="true">${EDSKY}${EDHILLS}</svg><svg class="dl-mid" viewBox="0 0 260 240" aria-hidden="true">${EDPINES}</svg><svg class="dl-close" viewBox="0 0 260 240" aria-hidden="true">${EDBRANCH}${EDBIRD}</svg></div><div class="dl-space"></div></div><p class="dl-hint" data-demo>Scroll inside the frame</p>`,
  c: `${EDCMPC}
.dl-view{position:relative;width:260px;height:160px;border-radius:14px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;box-shadow:-14px 20px 36px -18px rgb(0 0 0 / .7)}
.dl-view::-webkit-scrollbar{display:none}
.dl-scene{position:sticky;top:0;height:160px;overflow:hidden;--p:0}
.dl-scene svg{position:absolute;left:0;top:0;width:260px;height:240px;overflow:visible}
.dl-far{translate:0 calc(var(--p) * -6px)}
.dl-mid{translate:0 calc(var(--p) * -22px)}
.dl-close{translate:0 calc(var(--p) * -62px)}
.before .dl-far,.before .dl-mid,.before .dl-close{translate:0 calc(var(--p) * -30px)}
.dl-space{height:220px}
.dl-hint{position:absolute;bottom:9px;font-size:11px;color:var(--mute)}`,
  j: ({ s, $, $$, still }) => {
    const view = $('.dl-view'), scene = $('.dl-scene');
    $$('.cmp-b').forEach((b, i) => b.addEventListener('click', () => {
      $$('.cmp-b').forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
      s.classList.toggle('before', i === 0);
    }));
    if (still) {
      $('.dl-hint').textContent = 'Layers stay still for reduced motion';
      return;
    }
    let busy = false;
    view.addEventListener('scroll', () => {
      if (busy) return;
      busy = true;
      requestAnimationFrame(() => {
        busy = false;
        const max = view.scrollHeight - view.clientHeight;
        scene.style.setProperty('--p', max > 0 ? (view.scrollTop / max).toFixed(3) : '0');
      });
    }, { passive: true });
  },
});

/* Camera brackets close in from the frame edge and lock on to the subject; one true detail follows. */
ui('focus-lock', {
  h: `<figure class="fl"><svg viewBox="0 0 260 170" aria-hidden="true">${EDSKY}${EDHILLS}${EDPINES}${EDBRANCH}${EDBIRD}</svg><span class="fl-box" aria-hidden="true"><i></i><i></i><i></i><i></i></span><figcaption class="fl-tag"><b>Pip</b> at the feeder since March</figcaption></figure><button type="button" class="rp" data-demo>Replay</button>`,
  c: `.fl{position:relative;width:260px;height:170px;border-radius:14px;overflow:hidden;margin:0}
.fl svg{display:block;width:260px;height:170px}
.fl-box{position:absolute;left:47%;top:42%;width:28%;height:32%}
.fl.go .fl-box{animation:fl-lock .7s cubic-bezier(.22,1,.36,1) both}
@keyframes fl-lock{from{left:4%;top:5%;width:92%;height:90%;opacity:.4}}
.fl-box i{position:absolute;width:10px;height:10px;border:2px solid #fff;filter:drop-shadow(0 1px 2px rgb(0 0 0 / .5))}
.fl-box i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}
.fl-box i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
.fl-box i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}
.fl-box i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.fl-tag{position:absolute;left:8px;top:8px;padding:3px 8px;border-radius:8px;background:#10142a;color:var(--ink);font-size:11px}
.fl-tag b{font-weight:650}
.fl.go .fl-tag{animation:fl-tag .2s ease-out .7s both}
@keyframes fl-tag{from{opacity:0;transform:translateY(4px)}}`,
  j: ({ $ }) => {
    const f = $('.fl');
    replay(f);
    $('.rp').addEventListener('click', () => replay(f));
  },
});

/* Scroll pushes the camera in on the subject and slides a glass card in beside it. */
ui('scroll-zoom-reveal', {
  h: `<div class="sz-view" tabindex="0" aria-label="Scroll inside the frame to zoom in on the bird"><div class="sz-scene"><svg class="sz-art" viewBox="0 0 260 170" aria-hidden="true">${EDSKY}${EDHILLS}${EDPINES}${EDBRANCH}${EDBIRD}</svg><div class="sz-card"><small>Feeder 1 · 06:12</small><b>Pip</b><dl><div><dt>Regular since</dt><dd>March</dd></div><div><dt>Visits this week</dt><dd>9</dd></div><div><dt>Favourite</dt><dd>Sunflower</dd></div></dl></div></div><div class="sz-space"></div></div><p class="sz-hint" data-demo>Scroll inside the frame</p>`,
  c: `.sz-view{position:relative;width:260px;height:170px;border-radius:14px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.sz-view::-webkit-scrollbar{display:none}
.sz-scene{position:sticky;top:0;height:170px;overflow:hidden;--z:1;--c:1}
.sz-art{display:block;width:260px;height:170px;transform:scale(var(--z));transform-origin:62% 60%}
.sz-card{position:absolute;right:8px;top:10px;width:112px;display:grid;gap:2px;padding:8px;border-radius:10px;background:rgb(14 18 38 / .9);border:1px solid rgb(255 255 255 / .12);opacity:var(--c);transform:translateX(calc((1 - var(--c)) * 30px))}
.sz-card small{font-size:9px;color:#a6aecf}
.sz-card b{font-size:17px;letter-spacing:-.01em}
.sz-card dl{display:grid;gap:2px;margin-top:2px}
.sz-card dl div{display:flex;justify-content:space-between;gap:6px;padding-top:2px;border-top:1px solid rgb(255 255 255 / .1);font-size:9px}
.sz-card dt{color:#a6aecf}
.sz-space{height:240px}
.sz-hint{position:absolute;bottom:9px;font-size:11px;color:var(--mute)}`,
  j: ({ $, still }) => {
    const view = $('.sz-view'), scene = $('.sz-scene');
    const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
    if (still) {
      $('.sz-hint').textContent = 'Shown in its final state for reduced motion';
      return;
    }
    const paint = () => {
      const max = view.scrollHeight - view.clientHeight, p = max > 0 ? view.scrollTop / max : 0;
      scene.style.setProperty('--z', (1 + 0.45 * smooth(p / 0.65)).toFixed(4));
      scene.style.setProperty('--c', smooth((p - 0.28) / 0.22).toFixed(3));
    };
    paint();
    let busy = false;
    view.addEventListener('scroll', () => {
      if (busy) return;
      busy = true;
      requestAnimationFrame(() => { busy = false; paint(); });
    }, { passive: true });
  },
});

/* From mangoblogger.website, "20 UI effects" (Dec 2026). Original code written from the frames. */

ui('magnetic-button', {
  h: `<div class="mg"><button type="button" class="mg-b"><span class="mg-lb">Get started →</span></button></div><small class="mg-hint" data-demo>Bring the pointer close to the button</small>`,
  c: `.s{flex-direction:column;gap:4px}
.mg{display:grid;place-items:center;width:240px;height:170px}
.mg-b{padding:13px 26px;border:0;border-radius:30px;background:#eef1ff;color:#0a0d1f;font-weight:650;box-shadow:0 8px 24px #0006;translate:var(--bx,0) var(--by,0);transition:translate .5s cubic-bezier(.3,1.5,.5,1)}
.mg-lb{display:inline-block;translate:var(--lx,0) var(--ly,0);transition:translate .5s cubic-bezier(.3,1.5,.5,1)}
.mg.near .mg-b,.mg.near .mg-lb{transition-duration:.12s;transition-timing-function:ease-out}
.mg-hint{font-size:11px}`,
  j: ({ $, still }) => {
    const zone = $('.mg'), b = $('.mg-b');
    if (still || !matchMedia('(pointer:fine)').matches) return; // pointer effect only; nothing depends on it
    const REACH = 90, PULL = 0.22, LABEL = 1.6; // the label travels 1.6x the button
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < REACH + r.width / 2;
      zone.classList.toggle('near', near);
      const cap = (v) => Math.max(-10, Math.min(10, v)); // a lean, not a chase
      const x = near ? cap(dx * PULL) : 0, y = near ? cap(dy * PULL) : 0;
      b.style.setProperty('--bx', x.toFixed(1) + 'px'); b.style.setProperty('--by', y.toFixed(1) + 'px');
      b.style.setProperty('--lx', (x * (LABEL - 1)).toFixed(1) + 'px'); b.style.setProperty('--ly', (y * (LABEL - 1)).toFixed(1) + 'px');
    });
    zone.addEventListener('pointerleave', () => {
      zone.classList.remove('near');
      ['--bx', '--by', '--lx', '--ly'].forEach((k) => b.style.removeProperty(k)); // springs back
    });
  },
});
