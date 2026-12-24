/* Soft UI (neumorphism). Studied on neu, neu.beyondtheinnovation.com (MIT); all code and art here is our own.
   SOFT is the shared material: give an element one colour, --s, and it works out its own light side,
   dark side, readable text and a visible edge. The "solve" lines turn a contrast target into a
   luminance (WCAG formula, run backwards) and keep a little of the surface's own tint, less of it near
   black and white, where a tint would leave the colour gamut and spoil the ratio.
   One light for the whole page: set --light once on :root (0deg is above, 315deg top left) and every
   shadow (--sx, --sy) and curved face (--from) turns with it. */
const SOFT = `
.sf{--sx:calc(sin(var(--light,315deg))*-1);--sy:cos(var(--light,315deg));--from:calc(var(--light,315deg) + 180deg);
--up:clamp(0,(y - .1791)*10000,1);
--tx:color(from var(--s) xyz-d65 calc((var(--T))*((1 - var(--wT))*.9505 + var(--wT)*x/max(y,.001))) calc(var(--T)) calc((var(--T))*((1 - var(--wT))*1.089 + var(--wT)*z/max(y,.001))));
--wT:(1.3*(var(--T))*(1 - (var(--T))));--T:clamp(0,var(--up)*((y + .05)/8 - .05) + (1 - var(--up))*((y + .05)*8 - .05),1);
--wM:(1.3*(var(--M))*(1 - (var(--M))));--M:clamp(0,var(--up)*((y + .05)/4.9 - .05) + (1 - var(--up))*((y + .05)*4.9 - .05),1);
--mu:color(from var(--s) xyz-d65 calc((var(--M))*((1 - var(--wM))*.9505 + var(--wM)*x/max(y,.001))) calc(var(--M)) calc((var(--M))*((1 - var(--wM))*1.089 + var(--wM)*z/max(y,.001))));
--wE:(1.3*(var(--E))*(1 - (var(--E))));--E:clamp(0,var(--up)*((y + .05)/3.3 - .05) + (1 - var(--up))*((y + .05)*3.3 - .05),1);
--ed:color(from var(--s) xyz-d65 calc((var(--E))*((1 - var(--wE))*.9505 + var(--wE)*x/max(y,.001))) calc(var(--E)) calc((var(--E))*((1 - var(--wE))*1.089 + var(--wE)*z/max(y,.001))));
--dk:oklch(from var(--s) calc(l*.9 - .1) calc(c*1.2) h / .75);
--lt:oklch(from var(--s) calc(l + .085) calc(c*.8) h);
--f1:oklch(from var(--s) calc(l + .035) c h);
--f2:oklch(from var(--s) calc(l - .035) c h)}`;

/* ---------- signature piece: a panel lit by a lamp you can carry around ---------- */
ui('lamp-lit-panel', {
  h: `<div class="ll sf" data-lamp="on">
<i class="ll-pool" aria-hidden="true"></i>
<div class="ll-box" data-d="15"><i class="ll-face" aria-hidden="true"></i>
<div class="ll-left"><div class="ll-dial" role="slider" tabindex="0" aria-label="Volume" aria-valuemin="0" aria-valuemax="10" aria-valuenow="6" data-d="11"><i class="ll-ring" aria-hidden="true"></i><i class="ll-metal" aria-hidden="true"></i><i class="ll-mark" aria-hidden="true"></i></div><p class="ll-cap" aria-hidden="true">Volume</p></div>
<div class="ll-mid"><div class="ll-scr" data-in="6"><p class="ll-t"><b>Slow Harbour</b><span class="ll-v">06</span></p><div class="ll-eq" aria-hidden="true"></div></div>
<div class="ll-keys"><button type="button" class="ll-k" data-d="6" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M18 6l-8 6 8 6zM7 6v12"/></svg></button><button type="button" class="ll-k ll-play" data-d="7" aria-label="Play" aria-pressed="true"><svg viewBox="0 0 24 24"><path class="ll-pa" d="M8 5v14M16 5v14"/><path class="ll-pl" d="M8 5l11 7-11 7z"/></svg></button><button type="button" class="ll-k" data-d="6" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M6 6l8 6-8 6zM17 6v12"/></svg></button></div></div>
<div class="ll-right" aria-hidden="true"><i class="ll-slot" data-in="3"></i><i class="ll-slot" data-in="3"></i><i class="ll-slot" data-in="3"></i><i class="ll-slot" data-in="3"></i><i class="ll-slot" data-in="3"></i><i class="ll-slot" data-in="3"></i></div>
</div>
<button type="button" class="ll-lamp" aria-pressed="true" aria-label="Lamp"><i aria-hidden="true"></i></button>
<p class="ll-tip" data-demo>Drag the lamp. Tap it for lights out.</p>
</div>`,
  c: SOFT + `
.ll{position:relative;width:100%;height:100%;overflow:hidden;container-type:inline-size;--s:#dcd6cd;--glow:#ff8a3d;--rg:#c24a0a;--t:.7s cubic-bezier(.4,0,.2,1);background:var(--s);color:var(--tx);transition:background-color var(--t),color var(--t);touch-action:pan-y}
.ll[data-lamp=off]{--s:#26221f;--rg:var(--glow)}
.ll-pool{position:absolute;left:0;top:0;width:900px;height:900px;margin:-450px 0 0 -450px;border-radius:50%;background:radial-gradient(closest-side,rgb(255 250 238 / .95),rgb(255 246 228 / .45) 28%,rgb(255 240 215 / 0) 72%);transform:translate(var(--px,300px),var(--py,60px));transition:opacity var(--t)}
.ll[data-lamp=off] .ll-pool{opacity:0}
.ll-box{position:absolute;left:50%;top:50%;width:640px;height:220px;margin:-110px 0 0 -320px;border-radius:34px;display:grid;grid-template-columns:170px 1fr 104px;align-items:center;gap:26px;padding:0 34px;background:var(--s);transition:background-color var(--t)}
.ll-face{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(var(--an,135deg),rgb(255 255 255 / .5),rgb(255 255 255 / 0) 45%,rgb(70 45 20 / .12));transition:opacity var(--t)}
.ll[data-lamp=off] .ll-face{opacity:.09}
.ll-box>*:not(.ll-face){position:relative}
/* raised parts: the script sets --ox and --oy so every shadow falls away from the lamp */
.ll [data-d]{box-shadow:calc(var(--ox,6)*1px) calc(var(--oy,6)*1px) calc(var(--bl,16)*1px) var(--dk),calc(var(--ox,6)*-.6px) calc(var(--oy,6)*-.6px) calc(var(--bl,16)*.9px) var(--lt),inset calc(var(--ox,6)*-.12px) calc(var(--oy,6)*-.12px) 1px var(--lt)}
.ll [data-in]{box-shadow:inset calc(var(--ox,3)*1px) calc(var(--oy,3)*1px) calc(var(--bl,8)*1px) var(--dk),inset calc(var(--ox,3)*-.6px) calc(var(--oy,3)*-.6px) calc(var(--bl,8)*.8px) var(--lt)}
.ll.fade [data-d],.ll.fade [data-in]{transition:box-shadow var(--t),background-color var(--t),color var(--t)}
.ll-left{display:grid;justify-items:center;gap:10px}
.ll-dial{position:relative;width:136px;height:136px;border-radius:50%;border:0;background:var(--s);touch-action:none;cursor:grab}
.ll-dial:active{cursor:grabbing}
.ll-dial:focus-visible,.ll-k:focus-visible,.ll-lamp:focus-visible{outline:3px solid var(--ed);outline-offset:4px}
.ll-ring{position:absolute;inset:5px;border-radius:50%;background:conic-gradient(from 225deg,var(--rg) calc(var(--v,.6)*270deg),oklch(from var(--s) calc(l - .12) c h) 0 270deg,transparent 0);-webkit-mask:radial-gradient(closest-side,transparent 91%,#000 92%);mask:radial-gradient(closest-side,transparent 91%,#000 92%);transition:filter var(--t)}
.ll[data-lamp=off] .ll-ring{filter:drop-shadow(0 0 7px var(--glow))}
/* turned metal: bright bands that always point at the lamp */
.ll-metal{position:absolute;inset:18px;border-radius:50%;background:radial-gradient(closest-side,rgb(255 255 255 / .28),transparent 60%),repeating-radial-gradient(circle,rgb(0 0 0 / .05) 0 .7px,transparent .7px 2.2px),conic-gradient(from var(--la,0deg),#fffdf9,#b9b1a6 42deg,#857d73 92deg,#c9c1b6 138deg,#efe9e0 180deg,#c9c1b6 222deg,#857d73 268deg,#b9b1a6 318deg,#fffdf9);box-shadow:0 0 0 1px rgb(60 45 30 / .3),calc(var(--ox,6)*.5px) calc(var(--oy,6)*.5px) 9px rgb(50 32 15 / .45);transition:filter var(--t)}
.ll[data-lamp=off] .ll-metal{filter:brightness(.34) contrast(1.15)}
.ll-mark{position:absolute;left:50%;top:50%;width:5px;height:18px;margin:-46px 0 0 -2.5px;border-radius:3px;background:#2b1d12;transform-origin:50% 46px;transform:rotate(calc((var(--v,.6)*270 - 135)*1deg));transition:background-color var(--t),box-shadow var(--t)}
.ll[data-lamp=off] .ll-mark{background:var(--glow);box-shadow:0 0 10px var(--glow)}
.ll-cap{font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--mu);transition:color var(--t)}
.ll-scr{height:92px;border-radius:18px;padding:12px 16px;background:#17120f;color:#ffd9b8;display:grid;align-content:space-between;overflow:hidden;position:relative}
.ll .ll-scr{box-shadow:calc(var(--ox,3)*.32px) calc(var(--oy,3)*.32px) 1px var(--lt),calc(var(--ox,3)*-.3px) calc(var(--oy,3)*-.3px) 1.5px var(--dk)}
.ll-scr::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset calc(var(--ox,3)*1px) calc(var(--oy,3)*1px) 10px rgb(0 0 0 / .9);background:linear-gradient(var(--an,135deg),rgb(255 255 255 / .13),transparent 36%);transition:opacity var(--t)}
.ll[data-lamp=off] .ll-scr::after{opacity:.35}
.ll-t{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}
.ll-v{font:600 13px ui-monospace,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums;color:#ffab70}
.ll-eq{height:36px;display:flex;align-items:flex-end;gap:3px}
.ll-eq i{flex:1;height:100%;border-radius:2px 2px 1px 1px;background:linear-gradient(#ffc08c,var(--glow));transform-origin:50% 100%;transform:scaleY(var(--h,.2));transition:transform .16s linear}
.ll[data-lamp=off] .ll-eq{filter:drop-shadow(0 0 8px rgb(255 130 50 / .75))}
.ll-keys{display:flex;justify-content:center;align-items:center;gap:20px;margin-top:20px}
.ll-k{width:46px;height:46px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:linear-gradient(var(--an,135deg),var(--f1),var(--f2)) var(--s);color:var(--tx);transition:transform .22s cubic-bezier(.2,.8,.3,1),color var(--t)}
.ll-k svg{width:20px;height:20px;stroke-width:2.2}
.ll-k:active{transform:scale(.93);transition:transform .08s ease-in,color var(--t)}
.ll-play{width:58px;height:58px;color:oklch(from var(--tx) l c h)}
.ll-play[aria-pressed=true] .ll-pl,.ll-play[aria-pressed=false] .ll-pa{display:none}
.ll-play[aria-pressed=true] .ll-pa{stroke-width:3.2}
.ll-right{display:grid;gap:11px}
.ll-slot{height:9px;border-radius:5px}
.ll-lamp{position:absolute;left:0;top:0;width:64px;height:64px;margin:-32px 0 0 -32px;padding:0;border:0;border-radius:50%;background:none;cursor:grab;touch-action:none;transform:translate(var(--px,300px),var(--py,60px));z-index:3}
.ll-lamp.drag{cursor:grabbing}
.ll-lamp i{position:absolute;inset:14px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#fff 30%,#fff1cf 62%,#ffd98f);box-shadow:0 0 0 1px rgb(150 95 20 / .55),0 0 26px 10px rgb(255 224 160 / .95),0 0 70px 26px rgb(255 214 140 / .5);transition:background var(--t),box-shadow var(--t)}
.ll[data-lamp=off] .ll-lamp i{background:#4a423b;box-shadow:0 0 0 1.5px #a3988c}
.ll-tip{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-size:12px;color:var(--mu);transition:color var(--t);pointer-events:none}
@container (max-width:700px){.ll-box{width:300px;height:236px;margin:-128px 0 0 -150px;grid-template-columns:104px 1fr;gap:16px;padding:0 20px;border-radius:28px}.ll-right{display:none}.ll-dial{width:100px;height:100px}.ll-metal{inset:14px}.ll-mark{height:14px;margin-top:-33px;transform-origin:50% 33px}.ll-scr{height:88px;padding:10px 12px;border-radius:15px}.ll-t{font-size:12px}.ll-keys{gap:9px;margin-top:18px}.ll-k{width:40px;height:40px}.ll-play{width:48px;height:48px}.ll-k:not(.ll-play) svg{width:17px}}
@media (forced-colors:active){.ll-box,.ll-k,.ll-dial,.ll-scr{border:1px solid ButtonText}.ll-lamp i{border:3px solid ButtonText}.ll-lamp[aria-pressed=true] i{border-color:Highlight}.ll-mark{forced-color-adjust:none;background:ButtonText}}`,
  j: ({ $, $$, still }) => {
    const root = $('.ll'), lamp = $('.ll-lamp'), dial = $('.ll-dial'), eq = $('.ll-eq'), play = $('.ll-play');
    const parts = $$('.ll [data-d],.ll [data-in]');
    let box, spots = [], px = 0, py = 0, touched = false;
    /* where each part sits, measured once and again on resize */
    const measure = () => {
      box = root.getBoundingClientRect();
      spots = parts.map((el) => { const r = el.getBoundingClientRect(); return { el, x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, d: +(el.dataset.d || el.dataset.in) }; });
    };
    /* the whole effect: every shadow points away from the lamp and grows with distance */
    const light = () => {
      root.style.setProperty('--px', px + 'px'); root.style.setProperty('--py', py + 'px');
      spots.forEach(({ el, x, y, d }) => {
        const vx = x - px, vy = y - py, r = Math.hypot(vx, vy) || 1, k = d * Math.min(1.45, 0.25 + r / 260);
        el.style.setProperty('--ox', ((vx / r) * k).toFixed(2)); el.style.setProperty('--oy', ((vy / r) * k).toFixed(2));
        el.style.setProperty('--bl', (d * 1.1 + k * 1.1).toFixed(1));
        const deg = (Math.atan2(vy, vx) * 180) / Math.PI;
        el.style.setProperty('--an', (deg + 90).toFixed(1) + 'deg'); el.style.setProperty('--la', (deg - 90).toFixed(1) + 'deg');
      });
    };
    const put = (x, y) => { px = Math.max(24, Math.min(box.width - 24, x)); py = Math.max(24, Math.min(box.height - 24, y)); light(); };
    let fx = 0.2, fy = 0.16; /* lamp position as a share of the panel, kept through a resize */
    const place = () => { measure(); if (box.width) put(box.width * fx, box.height * fy); };
    const keep = () => { fx = px / box.width; fy = py / box.height; };
    new ResizeObserver(place).observe(root);

    const flip = () => {
      const on = root.dataset.lamp === 'off';
      root.classList.add('fade'); root.dataset.lamp = on ? 'on' : 'off'; lamp.setAttribute('aria-pressed', on);
      setTimeout(() => root.classList.remove('fade'), 760); /* a little longer than --t */
    };
    let from = null, moved = false;
    lamp.addEventListener('pointerdown', (e) => { touched = true; measure(); from = { x: e.clientX - px, y: e.clientY - py, cx: e.clientX, cy: e.clientY }; moved = false; lamp.setPointerCapture(e.pointerId); lamp.classList.add('drag'); });
    lamp.addEventListener('pointermove', (e) => { if (!from) return; if (Math.hypot(e.clientX - from.cx, e.clientY - from.cy) > 4) moved = true; if (moved) put(e.clientX - from.x, e.clientY - from.y); });
    const drop = () => { if (from) keep(); from = null; lamp.classList.remove('drag'); };
    lamp.addEventListener('pointerup', drop); lamp.addEventListener('pointercancel', drop);
    lamp.addEventListener('click', () => { if (moved) moved = false; else flip(); });
    lamp.addEventListener('keydown', (e) => {
      const m = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
      if (m) { e.preventDefault(); touched = true; put(px + m[0], py + m[1]); keep(); }
    });
    /* one tap anywhere on the empty surface brings the lamp there: no dragging needed */
    root.addEventListener('click', (e) => { if (e.target === root || e.target.classList.contains('ll-pool')) { touched = true; measure(); put(e.clientX - box.left, e.clientY - box.top); keep(); } });

    /* volume dial */
    let vol = 6, turn = null;
    const setVol = (v) => { vol = Math.max(0, Math.min(10, v)); const n = Math.round(vol); dial.style.setProperty('--v', vol / 10); dial.setAttribute('aria-valuenow', n); $('.ll-v').textContent = String(n).padStart(2, '0'); };
    const ang = (e) => { const r = dial.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI; };
    let slid = 0; /* degrees turned since the press: under 4 counts as a tap */
    dial.addEventListener('pointerdown', (e) => { turn = ang(e); slid = 0; dial.setPointerCapture(e.pointerId); });
    dial.addEventListener('pointermove', (e) => { if (turn === null) return; const a = ang(e); let d = a - turn; if (d > 180) d -= 360; if (d < -180) d += 360; turn = a; slid += Math.abs(d); setVol(vol + d / 27); });
    dial.addEventListener('pointerup', (e) => { if (slid < 4) { let a = ang(e) + 90; if (a > 180) a -= 360; setVol((a + 135) / 27); } }); /* a tap on the rim sets the level: no turning needed */
    ['pointerup', 'pointercancel'].forEach((t) => dial.addEventListener(t, () => { turn = null; setVol(Math.round(vol)); }));
    dial.addEventListener('keydown', (e) => { const n = { ArrowUp: vol + 1, ArrowRight: vol + 1, ArrowDown: vol - 1, ArrowLeft: vol - 1, PageUp: vol + 3, PageDown: vol - 3, Home: 0, End: 10 }[e.key]; if (n !== undefined) { e.preventDefault(); setVol(n); } });
    setVol(6);

    /* level meter: moves only while "playing", and only when the panel is on screen */
    const bars = Array.from({ length: 22 }, () => eq.appendChild(document.createElement('i')));
    let timer = 0, seen = false, step = 0;
    const draw = () => { step++; bars.forEach((b, i) => b.style.setProperty('--h', (0.1 + (vol / 10) * 0.88 * Math.abs(Math.sin(i * 0.55 + step * 0.42) * Math.cos(i * 0.21 - step * 0.27))).toFixed(2))); };
    const run = () => { clearInterval(timer); if (seen && !still && play.getAttribute('aria-pressed') === 'true') timer = setInterval(draw, 160); };
    draw();
    play.addEventListener('click', () => { const on = play.getAttribute('aria-pressed') !== 'true'; play.setAttribute('aria-pressed', on); if (!on) bars.forEach((b) => b.style.setProperty('--h', 0.06)); run(); });

    /* the lamp swings across once, the first time the panel is seen, to show what it does */
    const intro = () => {
      if (still || touched || !box || !box.width) return;
      const t0 = performance.now();
      const go = (t) => { if (touched) return; const p = Math.min(1, (t - t0) / 2200), e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; put(box.width * (0.12 + 0.68 * e), box.height * (0.2 - 0.1 * (box.width < 700 ? e : Math.sin(e * Math.PI)))); if (p < 1) requestAnimationFrame(go); else keep(); };
      requestAnimationFrame(go);
    };
    new IntersectionObserver((es) => es.forEach((e) => { const first = !seen && e.isIntersecting && !root.dataset.met; seen = e.isIntersecting; if (first) { root.dataset.met = 1; place(); intro(); } run(); }), { threshold: 0.6 }).observe(root);
  },
});

/* ---------- the material: a whole theme from one colour ---------- */
ui('one-surface-theme', {
  h: `<div class="os sf"><div class="os-card"><div class="os-r"><b>Evening scene</b><button type="button" class="os-sw" role="switch" aria-checked="true" aria-label="Evening scene"><i></i></button></div><label class="os-f">Room<input value="Living room" autocomplete="off"></label><button type="button" class="os-b">Save scene</button></div>
<div class="os-ctl" data-demo><div class="os-pal" role="radiogroup" aria-label="Surface colour"></div><button type="button" class="os-sun" aria-label="Move the light"><i></i></button></div></div>`,
  c: SOFT + `
.os{width:100%;height:100%;display:grid;place-content:center;justify-items:center;gap:14px;--s:#e4dfd7;--sf-t:.45s cubic-bezier(.3,.7,.3,1);background:var(--s);color:var(--tx);transition:background-color var(--sf-t),color var(--sf-t)}
.os-card,.os-b,.os-sw i{background:linear-gradient(var(--from),var(--f1),var(--f2)) var(--s)}
.os-card{width:226px;padding:14px 16px 16px;border-radius:22px;display:grid;gap:11px;box-shadow:calc(var(--sx)*12.7px) calc(var(--sy)*12.7px) 20px var(--dk),calc(var(--sx)*-9.9px) calc(var(--sy)*-9.9px) 18px var(--lt),inset calc(var(--sx)*1.4px) calc(var(--sy)*1.4px) 0 var(--lt);transition:box-shadow var(--sf-t)}
.os-r{display:flex;justify-content:space-between;align-items:center;font-size:14px}
.os-f{display:grid;gap:4px;font-size:12px;font-weight:600;color:var(--mu);transition:color var(--sf-t)}
.os-f input{width:100%;padding:7px 11px;border:1px solid var(--ed);border-radius:11px;font-size:13px;font-weight:400;color:var(--tx);background:var(--s);box-shadow:inset calc(var(--sx)*4.2px) calc(var(--sy)*4.2px) 7px var(--dk),inset calc(var(--sx)*-4.2px) calc(var(--sy)*-4.2px) 7px var(--lt);transition:background-color var(--sf-t),box-shadow var(--sf-t),border-color var(--sf-t)}
.os-b{border:1px solid var(--ed);border-radius:12px;padding:8px;font-size:13px;font-weight:600;color:var(--tx);box-shadow:calc(var(--sx)*5.7px) calc(var(--sy)*5.7px) 9px var(--dk),calc(var(--sx)*-4.2px) calc(var(--sy)*-4.2px) 8px var(--lt);transition:box-shadow .24s ease-out,color var(--sf-t),border-color var(--sf-t)}
.os-b:active{box-shadow:0 0 1px var(--dk),0 0 1px var(--lt),inset calc(var(--sx)*4.2px) calc(var(--sy)*4.2px) 7px var(--dk),inset calc(var(--sx)*-2.8px) calc(var(--sy)*-2.8px) 6px var(--lt);transition:box-shadow .09s ease-in}
.os-sw{position:relative;width:46px;height:26px;padding:0;border:1px solid var(--ed);border-radius:13px;background:var(--s);box-shadow:inset calc(var(--sx)*4.2px) calc(var(--sy)*4.2px) 6px var(--dk),inset calc(var(--sx)*-2.8px) calc(var(--sy)*-2.8px) 5px var(--lt);transition:background-color .2s,box-shadow var(--sf-t),border-color var(--sf-t)}
.os-sw[aria-checked=true]{background:var(--tx);box-shadow:inset calc(var(--sx)*2.8px) calc(var(--sy)*2.8px) 5px rgb(0 0 0 / .4)}
.os-sw i{position:absolute;left:2px;top:2px;width:20px;height:20px;border-radius:50%;box-shadow:calc(var(--sx)*2.2px) calc(var(--sy)*2.2px) 4px rgb(0 0 0 / .45);transition:transform .24s cubic-bezier(.2,.8,.3,1)}
.os-sw[aria-checked=true] i{transform:translateX(20px)}
.os :is(button,input):focus-visible{outline:3px solid var(--tx);outline-offset:3px}
.os-ctl{display:flex;align-items:center;gap:16px}
.os-sun{position:relative;width:32px;height:32px;padding:0;border:1px dashed var(--ed);border-radius:50%;background:none}
.os-sun i{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#ffc64d;box-shadow:0 0 0 1px var(--ed),0 0 9px #ffc64d;transform:rotate(var(--light,315deg)) translateY(-15px);transition:transform var(--sf-t)}
.os-pal{display:flex;gap:9px}
.os-pal button{width:26px;height:26px;padding:0;border-radius:50%;border:1px solid var(--ed);background:var(--c);transition:transform .2s}
.os-pal button[aria-checked=true]{outline:2px solid var(--tx);outline-offset:2px}
@media (forced-colors:active){.os-card{border:1px solid CanvasText}.os-sw i{forced-color-adjust:none;background:ButtonText}.os-sw[aria-checked=true]{border:2px solid Highlight}.os-sw[aria-checked=true] i{top:1px;left:1px;background:Highlight}}`,
  j: ({ $ }) => {
    const root = $('.os'), sw = $('.os-sw'), pal = $('.os-pal');
    sw.onclick = () => sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true');
    /* demo only: the sun and the swatches. The pattern itself is two values, --light and --s. */
    let deg = 315;
    $('.os-sun').onclick = () => { deg += 45; root.style.setProperty('--light', deg + 'deg'); };
    const all = [['Bone', '#e4dfd7'], ['Sage', '#c3d0bf'], ['Clay', '#e2b8a2'], ['Lagoon', '#1f8f95'], ['Plum', '#5a3a5e'], ['Ink', '#1f242d']].map(([n, c], i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', n); b.style.setProperty('--c', c);
      b.onclick = () => { root.style.setProperty('--s', c); all.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; }); };
      b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n2 = all[(i + d + all.length) % all.length]; n2.focus(); n2.click(); } };
      b.setAttribute('aria-checked', i === 0); b.tabIndex = i ? -1 : 0; pal.append(b); return b;
    });
  },
});

/* ---------- a dial that behaves like one ---------- */
ui('rotary-dial', {
  h: `<div class="rd sf"><button type="button" class="rd-n" data-s="-1" aria-label="Cooler"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
<div class="rd-w" role="slider" tabindex="0" aria-label="Room temperature" aria-valuemin="10" aria-valuemax="30" aria-valuenow="21" aria-valuetext="21 degrees"><svg class="rd-tk" viewBox="-100 -100 200 200" aria-hidden="true"></svg><i class="rd-sk" aria-hidden="true"></i><span class="rd-cap" aria-hidden="true"><b class="rd-v">21</b><small>Heating</small></span></div>
<button type="button" class="rd-n" data-s="1" aria-label="Warmer"><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg></button></div>`,
  c: SOFT + `
.rd{container-type:inline-size;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:clamp(8px,4vw,16px);--s:#2b2f36;background:var(--s);color:var(--tx)}
.rd-n{flex:none;width:44px;height:44px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:var(--tx);background:linear-gradient(var(--from),var(--f1),var(--f2));box-shadow:calc(var(--sx)*7.1px) calc(var(--sy)*7.1px) 11px var(--dk),calc(var(--sx)*-5.7px) calc(var(--sy)*-5.7px) 10px var(--lt),inset calc(var(--sx)*1.4px) calc(var(--sy)*1.4px) 0 var(--lt);transition:box-shadow .24s ease-out}
.rd-n:active{box-shadow:0 0 1px var(--dk),0 0 1px var(--lt),inset calc(var(--sx)*5.7px) calc(var(--sy)*5.7px) 8px var(--dk);transition:box-shadow .09s ease-in}
.rd-n svg{width:18px;height:18px}
.rd-w{--z:184px;position:relative;flex:none;width:var(--z);height:var(--z);border-radius:50%;cursor:grab;touch-action:none}
.rd-w:active{cursor:grabbing}
.rd-w:focus-visible,.rd-n:focus-visible{outline:3px solid #ffb45e;outline-offset:3px}
.rd-tk{position:absolute;inset:0;overflow:visible}
.rd-tk line{stroke:oklch(from var(--s) calc(l + .13) c h);stroke-width:3.4;transition:stroke .15s}
.rd-tk line.on{stroke:var(--c);filter:drop-shadow(0 0 3px var(--c))}
.rd-tk line.hit{animation:rd-hit .3s ease-out}
@keyframes rd-hit{40%{stroke-width:7}}
/* the skirt turns, the lit face stays: shadows must never rotate with the knob */
.rd-sk{position:absolute;inset:calc(var(--z)*.136);border-radius:50%;background:repeating-conic-gradient(from calc(var(--r,0)*1deg),oklch(from var(--s) calc(l + .1) c h) 0 5deg,oklch(from var(--s) calc(l - .09) c h) 5deg 10deg);box-shadow:calc(var(--sx)*18.4px) calc(var(--sy)*18.4px) 26px var(--dk),calc(var(--sx)*-11.3px) calc(var(--sy)*-11.3px) 20px var(--lt)}
.rd-sk::after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(var(--from),rgb(255 255 255 / .22),transparent 45%,rgb(0 0 0 / .4))}
.rd-w::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:calc(var(--z)*-.342) 0 0 -3px;border-radius:50%;background:#ffb45e;box-shadow:0 0 8px #ffb45e;transform-origin:50% calc(var(--z)*.342);transform:rotate(calc(var(--r,0)*1deg))}
.rd-cap{position:absolute;inset:calc(var(--z)*.196);border-radius:50%;display:grid;place-content:center;justify-items:center;background:linear-gradient(var(--from),oklch(from var(--s) calc(l + .1) c h),oklch(from var(--s) calc(l - .05) c h));box-shadow:0 0 0 1px rgb(0 0 0 / .35),inset calc(var(--sx)*2.1px) calc(var(--sy)*2.1px) 1px rgb(255 255 255 / .22),inset calc(var(--sx)*-2.8px) calc(var(--sy)*-2.8px) 5px rgb(0 0 0 / .35);pointer-events:none}
.rd-v{font-size:40px;line-height:1;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.rd-v::after{content:"\\B0";position:absolute;font-size:.6em}
.rd-cap small{margin-top:4px;font-size:12px;color:oklch(from var(--tx) calc(l - .05) c h)}
@container (max-width:330px){.rd-w{--z:166px}.rd-n{width:42px;height:42px}}
@media (forced-colors:active){.rd-n{border:1px solid ButtonText}.rd-w::after{forced-color-adjust:none;background:Highlight}.rd-tk line{stroke:GrayText}.rd-tk line.on{stroke:Highlight}}`,
  j: ({ $, $$ }) => {
    const w = $('.rd-w'), tk = $('.rd-tk'), MIN = 10, MAX = 30, SWEEP = 270; /* degrees of turn from MIN to MAX */
    const ticks = Array.from({ length: 41 }, (_, i) => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'), a = ((-135 + (i * SWEEP) / 40) * Math.PI) / 180, big = i % 2 === 0;
      const [x, y] = [Math.sin(a), -Math.cos(a)];
      Object.entries({ x1: x * (big ? 82 : 86), y1: y * (big ? 82 : 86), x2: x * 95, y2: y * 95 }).forEach(([k, v]) => l.setAttribute(k, v.toFixed(2)));
      l.style.setProperty('--c', `oklch(.8 .15 ${Math.round(235 - (i / 40) * 195)})`); /* cool blue to warm orange */
      tk.append(l); return l;
    });
    let v = 21, at = 21, a0 = null;
    const set = (n) => {
      v = Math.max(MIN, Math.min(MAX, n)); const p = (v - MIN) / (MAX - MIN), r = Math.round(v);
      w.style.setProperty('--r', (-135 + p * SWEEP).toFixed(1));
      ticks.forEach((t, i) => t.classList.toggle('on', i <= p * 40 + 0.01));
      if (r !== at) { at = r; const t = ticks[(r - MIN) * 2]; t.classList.remove('hit'); void t.getBoundingClientRect(); t.classList.add('hit'); if (a0 !== null && navigator.vibrate) navigator.vibrate(6); }
      $('.rd-v').textContent = r; w.setAttribute('aria-valuenow', r); w.setAttribute('aria-valuetext', r + ' degrees');
    };
    const ang = (e) => { const b = w.getBoundingClientRect(); return (Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) * 180) / Math.PI; };
    /* grabbing turns from where it is; it never jumps to the finger */
    w.addEventListener('pointerdown', (e) => { a0 = ang(e); w.setPointerCapture(e.pointerId); });
    w.addEventListener('pointermove', (e) => { if (a0 === null) return; const a = ang(e); let d = a - a0; if (d > 180) d -= 360; if (d < -180) d += 360; a0 = a; set(v + (d / SWEEP) * (MAX - MIN)); });
    ['pointerup', 'pointercancel'].forEach((t) => w.addEventListener(t, () => { a0 = null; set(Math.round(v)); }));
    w.addEventListener('keydown', (e) => { const r = Math.round(v), n = { ArrowUp: r + 1, ArrowRight: r + 1, ArrowDown: r - 1, ArrowLeft: r - 1, PageUp: r + 5, PageDown: r - 5, Home: MIN, End: MAX }[e.key]; if (n !== undefined) { e.preventDefault(); set(n); } });
    $$('.rd-n').forEach((b) => (b.onclick = () => set(Math.round(v) + +b.dataset.s)));
    set(21);
  },
});

/* ---------- depth means state ---------- */
ui('raised-or-sunken', {
  h: `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="rs sf"><div class="rs-g">
<button type="button" class="rs-k" aria-pressed="true"><svg viewBox="0 0 24 24"><path d="M2.500 9a14 14 0 0 1 19 0M5.500 12.600a9.500 9.500 0 0 1 13 0M8.700 16.100a5 5 0 0 1 6.600 0M12 19.500v.01"/></svg><span>Wi-Fi</span></button>
<button type="button" class="rs-k" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg><span>Sleep</span></button>
<button type="button" class="rs-k" aria-pressed="true"><svg viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 6-2 7-2 7h16s-2-1-2-7M10.300 20a2 2 0 0 0 3.400 0"/></svg><span>Alerts</span></button>
<button type="button" class="rs-k" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M9 3h6l-1 6h4l-8 12 2-9H7z"/></svg><span>Boost</span></button></div></div>`,
  c: SOFT + `
.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.rs{width:100%;height:100%;display:grid;place-items:center;--s:#c9d3c4;--on:#0b5a3c;background:var(--s);color:var(--tx)}
.rs-g{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(9px,3.4%,14px);width:min(292px,92%);padding-top:22px}
.rs-k{position:relative;height:104px;padding:20px 0 0;border:1px solid transparent;border-radius:20px;display:grid;justify-items:center;align-content:start;gap:12px;font-size:12px;font-weight:600;color:var(--tx);background:linear-gradient(var(--from),var(--f1),var(--f2)) var(--s);
box-shadow:calc(var(--sx)*9.9px) calc(var(--sy)*9.9px) 15px var(--dk),calc(var(--sx)*-8.5px) calc(var(--sy)*-8.5px) 13px var(--lt),inset 0 0 0 transparent,inset 0 0 0 transparent;transition:box-shadow .24s ease-out,color .2s,border-color .2s}
.rs-k svg{width:24px;height:24px;stroke-width:2}
/* sunk: the same two shadows, moved inside. Press goes down fast, release comes up slowly. */
.rs-k[aria-pressed=true],.rs-k:active{box-shadow:0 0 0 transparent,0 0 0 transparent,inset calc(var(--sx)*8.5px) calc(var(--sy)*8.5px) 12px var(--dk),inset calc(var(--sx)*-7.1px) calc(var(--sy)*-7.1px) 11px var(--lt)}
.rs-k:active{transition:box-shadow .09s ease-in}
/* the second cue: colour, a lit bar and an edge, so state never rests on shadow alone */
.rs-k::after{content:"";position:absolute;bottom:13px;width:20px;height:4px;border-radius:2px;background:var(--ed);transition:background-color .2s,width .24s cubic-bezier(.2,.8,.3,1)}
.rs-k[aria-pressed=true]{color:var(--on);border-color:var(--on)}
.rs-k[aria-pressed=true]::after{width:34px;background:var(--on)}
.rs-k:hover:not([aria-pressed=true]){border-color:var(--ed)}
.rs-k:focus-visible{outline:3px solid var(--tx);outline-offset:3px}
.before .rs-k,.before .rs-k:hover{color:var(--mu);border-color:transparent}
.before .rs-k::after{display:none}
@media (forced-colors:active){.rs-k{border:1px solid ButtonText}.rs-k[aria-pressed=true]{border:3px solid Highlight}}`,
  j: ({ s, $$ }) => {
    $$('.rs-k').forEach((k) => (k.onclick = () => k.setAttribute('aria-pressed', k.getAttribute('aria-pressed') !== 'true')));
    const c = $$('.cmp-b'); /* demo only: Before / After */
    c.forEach((b, i) => (b.onclick = () => { s.classList.toggle('before', i === 0); c.forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
  },
});

/* ---------- the fix for soft UI's old problem ---------- */
ui('visible-soft-edges', {
  h: `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="ve sf"><div class="ve-form"><label class="ve-f">Work email<input type="email" autocomplete="off" placeholder="name@company.com"></label><div class="ve-r"><button type="button" class="ve-b">Cancel</button><button type="button" class="ve-b ve-p">Send invite</button></div></div>
<label class="ve-blur" data-demo><input type="checkbox">See it with blurred sight</label></div>`,
  c: SOFT + `
.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.ve{width:100%;height:100%;display:grid;place-content:center;gap:18px;padding-top:22px;--s:#e3e6ec;--ac:#2346b8;background:var(--s);color:var(--tx)}
.ve-form{display:grid;gap:14px;width:252px;transition:filter .25s}
.ve-f{display:grid;gap:6px;font-size:13px;font-weight:600;color:var(--tx)}
.ve-f input{width:100%;padding:10px 13px;border-radius:13px;border:1.5px solid var(--ed);font-size:14px;font-weight:400;color:var(--tx);background:var(--s);box-shadow:inset calc(var(--sx)*5.7px) calc(var(--sy)*5.7px) 9px var(--dk),inset calc(var(--sx)*-5.7px) calc(var(--sy)*-5.7px) 9px var(--lt)}
.ve-f input::placeholder{color:var(--mu);opacity:1}
.ve-r{display:grid;grid-template-columns:1fr 1.4fr;gap:12px}
.ve-b{padding:10px;border-radius:13px;font-size:14px;font-weight:600;color:var(--tx);border:1.5px solid var(--ed);background:linear-gradient(var(--from),var(--f1),var(--f2)) var(--s);box-shadow:calc(var(--sx)*7.1px) calc(var(--sy)*7.1px) 11px var(--dk),calc(var(--sx)*-7.1px) calc(var(--sy)*-7.1px) 11px var(--lt);transition:box-shadow .24s ease-out}
.ve-p{color:#fff;border-color:transparent;background:linear-gradient(var(--from),#3359d6,var(--ac))}
.ve-b:active{box-shadow:0 0 1px var(--dk),0 0 1px var(--lt),inset calc(var(--sx)*5.7px) calc(var(--sy)*5.7px) 8px rgb(20 30 60 / .3);transition:box-shadow .09s ease-in}
.ve :is(button,input):focus-visible{outline:3px solid var(--ac);outline-offset:3px}
/* Before: shadow is the only edge, and the labels are pale too */
.before .ve-f input,.before .ve-b{border-color:transparent}
.before .ve-f input::placeholder{color:#b9bfcb}
.before .ve-f,.before .ve-b{color:#9aa2b1}
.before .ve-p{background:linear-gradient(var(--from),var(--f1),var(--f2)) var(--s)}
.ve-blur{justify-self:center;display:flex;gap:8px;align-items:center;font-size:12px;color:var(--mu)}
.ve-blur input{width:16px;height:16px;accent-color:#2346b8}
.ve.dim .ve-form{filter:blur(2.6px) contrast(.8)}
/* people who ask for more contrast get a full-strength edge; forced colours drop every shadow */
@media (prefers-contrast:more){.ve-f input,.ve-b{border-color:var(--tx)}}
@media (forced-colors:active){.ve-f input,.ve-b,.ve-p{border:2px solid ButtonText}}`,
  j: ({ s, $, $$ }) => {
    /* demo only: Before / After and the blur */
    const c = $$('.cmp-b');
    c.forEach((b, i) => (b.onclick = () => { s.classList.toggle('before', i === 0); c.forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
    $('.ve-blur input').onchange = (e) => $('.ve').classList.toggle('dim', e.target.checked);
  },
});

/* ---------- engraving you can read ---------- */
ui('engraved-plate', {
  h: `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="ep sf"><div class="ep-p"><p class="ep-n">N&ordm; 24</p><i class="ep-l" aria-hidden="true"></i><dl class="ep-d"><div><dt>Finish</dt><dd>Bead blasted</dd></div><div><dt>Batch</dt><dd>0417 / 0600</dd></div></dl></div></div>`,
  c: SOFT + `
.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.ep{width:100%;height:100%;display:grid;place-items:center;--s:#c4c6c8;--ink:#7a1f12;background:#8f9295;color:var(--tx)}
.ep-p{position:relative;width:276px;padding:16px 24px 18px;border-radius:16px;margin-top:22px;
background:repeating-linear-gradient(90deg,rgb(255 255 255 / .07) 0 1px,rgb(0 0 0 / .03) 1px 2px),linear-gradient(125deg,oklch(from var(--s) calc(l + .08) c h),var(--s) 45%,oklch(from var(--s) calc(l - .06) c h));box-shadow:10px 12px 26px rgb(20 24 28 / .5),-1px -1px 0 rgb(255 255 255 / .7),inset 0 0 0 1px rgb(255 255 255 / .25)}
.ep-p::before{content:"";position:absolute;inset:7px;border-radius:10px;pointer-events:none;box-shadow:inset 1px 1px 1px rgb(20 24 28 / .55),inset -1px -1px 0 rgb(255 255 255 / .75),1px 1px 0 rgb(255 255 255 / .65),-1px -1px 0 rgb(20 24 28 / .12)}
/* cut letters: a dark line on the lit side inside the stroke, a bright lip on the far side, paint in between */
.ep-n{font-size:64px;line-height:1;font-weight:800;letter-spacing:-.04em;color:transparent;background:linear-gradient(150deg,oklch(from var(--ink) calc(l - .14) c h) 20%,var(--ink) 75%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(1.2px 1.4px 0 rgb(255 255 255 / .85)) drop-shadow(-.6px -.8px .3px rgb(20 24 28 / .5))}
/* a groove is two lines: the shaded wall, then the lit one */
.ep-l{display:block;height:3px;margin:11px 0 12px;border-radius:2px;background:linear-gradient(rgb(20 24 28 / .6) 0 50%,rgb(255 255 255 / .85) 50%)}
.ep-d{display:grid;grid-template-columns:1fr 1.2fr;gap:14px;font-size:13px}
.ep-d dt{font-size:12px;color:oklch(from var(--tx) l c h)}
.ep-d dd{font-weight:700;color:var(--tx);text-shadow:0 1px 0 rgb(255 255 255 / .7)}
/* Before: letters in the plate's own colour, so only the shadow draws them */
.before .ep-n{background:none;color:#c0c2c4;filter:none;text-shadow:1px 1px 1px rgb(255 255 255 / .7),-1px -1px 1px rgb(20 24 28 / .22)}
.before .ep-d dt,.before .ep-d dd{color:#c0c2c4;text-shadow:1px 1px 1px rgb(255 255 255 / .7),-1px -1px 1px rgb(20 24 28 / .25)}
.before .ep-l{height:1px;background:rgb(20 24 28 / .14)}
@media (forced-colors:active){.ep-n{color:CanvasText;background:none}.ep-p{border:1px solid CanvasText}.ep-l{border-top:1px solid CanvasText}}`,
  j: ({ s, $$ }) => {
    const c = $$('.cmp-b'); /* demo only: Before / After */
    c.forEach((b, i) => (b.onclick = () => { s.classList.toggle('before', i === 0); c.forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
  },
});
