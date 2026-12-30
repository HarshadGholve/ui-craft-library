ui('toggle', {
  h: `<span class="lb" id="tg-l">Wi-Fi</span><button type="button" class="tg" role="switch" aria-checked="false" aria-labelledby="tg-l"><i></i></button>`,
  c: `.tg{width:76px;height:42px;padding:4px;border-radius:21px;transition:background-color .24s}
.tg i{display:block;width:32px;height:32px;border-radius:16px;background:#fff;transition:translate .28s cubic-bezier(.3,1.25,.5,1)}
.tg[aria-checked=true]{background:var(--a)}
.tg[aria-checked=true] i{translate:34px}
.tg:active i{scale:1.08 .94}
.tg.go i{animation:tg-squash .28s ease-out}
@keyframes tg-squash{40%{scale:1.3 .84}75%{scale:.95 1.04}}`,
  j: ({ $ }) => {
    const b = $('.tg');
    b.onclick = () => {
      b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true'));
      replay(b); // the knob stretches along its path, then settles round
    };
  },
});

ui('checkbox',{h:`<label><input type="checkbox"><span><svg viewBox="0 0 24 24"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7"/></svg></span>Ship it</label>`,
c:`label{display:flex;gap:12px;align-items:center;cursor:pointer;font-size:17px}input{position:absolute;opacity:0;width:1px;height:1px}span{width:34px;height:34px;border:2px solid var(--line);border-radius:10px;display:grid;place-items:center;transition:.2s}svg{width:24px;stroke:#fff}path{stroke-dasharray:1;stroke-dashoffset:1;transition:.25s .08s}input:checked+span{background:var(--a);border-color:var(--a);transform:scale(1.08)}input:checked+span path{stroke-dashoffset:0}input:focus-visible+span{outline:2px solid var(--sky)}`});

ui('radio-group',{h:`<div>${['Monthly','Quarterly','Yearly'].map((t,i)=>`<label><input type="radio" name="r" ${i?'':'checked'}><i></i>${t}</label>`).join('')}</div>`,
c:`label{display:flex;gap:10px;align-items:center;padding:8px;cursor:pointer}input{position:absolute;opacity:0}i{width:22px;height:22px;border:2px solid var(--line);border-radius:50%;display:grid;place-items:center}i:after{content:'';width:12px;height:12px;border-radius:50%;background:var(--a);transform:scale(0);transition:.2s cubic-bezier(.3,2,.5,1)}input:checked+i{border-color:var(--a)}input:checked+i:after{transform:scale(1)}input:focus-visible+i{outline:2px solid var(--sky)}`});

ui('star-rating',{h:`<div>${[1,2,3,4,5].map(n=>`<button aria-label="${n} stars">★</button>`).join('')}</div>`,
c:`button{background:none;border:0;padding:2px;font-size:36px;color:var(--line);transition:.2s cubic-bezier(.3,2,.5,1)}button.on{color:var(--warm);transform:scale(1.18)}`,
j:({$$})=>$$('button').forEach((b,i,all)=>b.onclick=()=>all.forEach((x,k)=>{x.style.transitionDelay=k*40+'ms';x.classList.toggle('on',k<=i)}))});

ui('range-slider',{h:`<div><output>40</output><input type="range" value="40" aria-label="Value"></div>`,
c:`div{position:relative;width:200px;padding-top:36px}input{width:100%;accent-color:var(--b)}output{position:absolute;top:0;transform:translateX(-50%);background:var(--ink);color:#111;padding:3px 9px;border-radius:7px;font-weight:700}`,
j:({$})=>{const i=$('input'),o=$('output');(i.oninput=()=>{o.textContent=i.value;o.style.left=`calc(${i.value}% + ${8-i.value*.16}px)`})()}});

ui('stepper',{h:`<button aria-label="Less">−</button><b><span>1</span></b><button class="p" aria-label="More">+</button>`,
c:`b{width:44px;height:34px;overflow:hidden;text-align:center;font-size:26px}span{display:block;line-height:34px}button{font-size:20px}`,
j:({$,$$,still})=>{let n=1;const v=$('span');$$('button').forEach((b,i)=>b.onclick=()=>{const m=Math.max(0,n+(i?1:-1));if(m===n)return;n=m;v.textContent=n;still||v.animate([{transform:`translateY(${i?100:-100}%)`,opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'ease-out'})})}});

ui('tab-switch',{h:`<div class="tw"><nav role="tablist" aria-label="Range"><i></i><button role="tab" aria-selected="true" aria-controls="tw-p">Day</button><button role="tab" aria-selected="false" aria-controls="tw-p" tabindex="-1">Week</button><button role="tab" aria-selected="false" aria-controls="tw-p" tabindex="-1">Year</button></nav><p id="tw-p" class="tw-p" role="tabpanel">4 tasks due today</p></div>`,
c:`.tw{display:grid;gap:14px;justify-items:center;overflow:hidden}nav{position:relative;display:flex;background:var(--card);border-radius:12px;padding:4px}button{width:74px;background:none;border:0;position:relative}[aria-selected=true]{color:var(--on-a)}i{position:absolute;top:4px;bottom:4px;left:4px;width:74px;border-radius:9px;background:var(--a);transition:transform .28s cubic-bezier(.2,.9,.3,1)}.tw-p{font-size:13px;color:var(--mute)}.tw-p.r{animation:tw-r .26s cubic-bezier(.2,.9,.3,1)}.tw-p.l{animation:tw-l .26s cubic-bezier(.2,.9,.3,1)}@keyframes tw-r{from{opacity:0;transform:translateX(24px)}}@keyframes tw-l{from{opacity:0;transform:translateX(-24px)}}`,
j:({$,$$})=>{const tabs=$$('[role=tab]'),p=$('.tw-p'),txt=['4 tasks due today','19 tasks due this week','212 tasks this year'];let cur=0;const go=i=>{if(i===cur)return;const dir=i>cur?'r':'l';/* content enters from the side of the tab you moved to */cur=i;$('i').style.transform=`translateX(${i*100}%)`;tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1});p.textContent=txt[i];p.classList.remove('r','l');void p.offsetWidth;p.classList.add(dir)};tabs.forEach((b,i)=>{b.onclick=()=>go(i);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=(i+d+3)%3;go(n);tabs[n].focus()}}})}});

ui('float-label',{h:`<label><input placeholder=" "><span>Work email</span></label>`,
c:`label{position:relative;width:220px}input{width:100%;background:none;border:1.5px solid var(--line);border-radius:12px;padding:20px 14px 8px;outline:0}span{position:absolute;left:14px;top:15px;color:var(--mute);pointer-events:none;transition:.18s}input:focus{border-color:var(--a)}input:focus+span,input:not(:placeholder-shown)+span{top:5px;font-size:11px;color:var(--a-ink)}`});

ui('search-expand', {
  h: `<div class="se"><b class="se-t">Orders</b><form class="se-f" role="search"><button type="button" class="se-o" aria-label="Search" aria-expanded="false" aria-controls="se-q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button><input id="se-q" class="se-q" type="text" enterkeyhint="search" placeholder="Search orders" aria-label="Search orders" tabindex="-1" autocomplete="off"><button type="button" class="se-x" aria-label="Close search" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></form><button type="button" class="se-n">New</button></div>`,
  c: `.se{display:flex;align-items:center;gap:10px;width:280px}
.se-t{flex:1;min-width:0;overflow:hidden;white-space:nowrap;font-size:18px;transition:opacity .2s}
.se:has(.on) .se-t{opacity:0}
.se-f{display:flex;align-items:center;flex:none;width:44px;height:44px;border-radius:22px;background:var(--card);border:1px solid var(--line);overflow:hidden;overflow:clip;transition:width .32s cubic-bezier(.2,.9,.3,1)}
.se-f.on{width:194px}
.se-f:focus-within{border-color:var(--sky)}
.se-f button{flex:none;width:42px;height:42px;padding:0;border:0;border-radius:50%;background:none;display:grid;place-items:center}
.se-f svg{width:20px;height:20px}
.se-q{flex:1;min-width:0;height:100%;border:0;background:none;font-size:16px;opacity:0;transition:opacity .18s}
.se-q:focus-visible{outline:0}
.se-q::placeholder{color:#a9b0d0;opacity:1}
.se-f .se-x{opacity:0;visibility:hidden;transform:scale(.6);transition:opacity .16s,transform .16s,visibility 0s .16s}
.on .se-q{opacity:1;transition-delay:.1s}
.se-f.on .se-x{opacity:1;visibility:visible;transform:none;transition-delay:.14s,.14s,0s}
.se-n{flex:none;padding:9px 14px}`,
  j: ({ s, $ }) => {
    const form = $('.se-f'), opener = $('.se-o'), field = $('.se-q'), x = $('.se-x');
    const isOpen = () => form.classList.contains('on');
    const name = () => x.setAttribute('aria-label', field.value ? 'Clear search' : 'Close search');
    const set = (on, back) => {
      form.classList.toggle('on', on);
      opener.setAttribute('aria-expanded', String(on));
      field.tabIndex = x.tabIndex = on ? 0 : -1; // nothing hidden can take focus
      if (on) field.focus({ preventScroll: true });
      else { field.value = ''; name(); if (back) opener.focus({ preventScroll: true }); }
    };
    const back = () => { // the first press clears the words, the next one closes the field
      if (!field.value) return set(false, true);
      field.value = ''; name(); field.focus({ preventScroll: true });
    };
    opener.onclick = () => (isOpen() ? field.focus() : set(true));
    x.onclick = back;
    field.oninput = name;
    form.onkeydown = e => { if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); back(); } };
    form.onsubmit = e => e.preventDefault(); // demo only: run your search here
    s.addEventListener('pointerdown', e => { if (isOpen() && !field.value && !e.target.closest('.se-f')) set(false); });
  },
});

ui('menu-to-close',{h:`<button aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>`,
c:`button{width:60px;height:60px;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:0 16px;border-radius:16px}i{height:3px;border-radius:2px;background:var(--ink);transition:.25s}[aria-expanded=true]{background:var(--b)}[aria-expanded=true] i:nth-child(1){transform:translateY(9px) rotate(45deg)}[aria-expanded=true] i:nth-child(2){opacity:0}[aria-expanded=true] i:nth-child(3){transform:translateY(-9px) rotate(-45deg)}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}});

ui('day-night',{h:`<span class="lb" id="dn-l">Dark mode</span><button role="switch" aria-checked="false" aria-labelledby="dn-l"><svg class="dn-m" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z"/></svg><svg class="dn-s" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3.500v1.500M12 19v1.500M3.500 12H5M19 12h1.500M6 6l1 1M17 17l1 1M6 18l1-1M17 7l1-1"/></svg><i></i></button>`,
c:`button{position:relative;width:110px;height:52px;border-radius:26px;padding:5px;background:#8fd3ff;border:0;transition:.4s}.dn-m,.dn-s{position:absolute;top:16px;width:20px;height:20px;stroke-width:2;transition:opacity .25s}.dn-m{right:16px;color:#14406b}.dn-s{left:16px;color:#dfe5ff;opacity:0}[aria-checked=true] .dn-m{opacity:0}[aria-checked=true] .dn-s{opacity:1}i{position:relative;display:block;width:42px;height:42px;border-radius:50%;background:#ffd23f;box-shadow:inset 0 0 0 0 #1b2250;transition:.4s cubic-bezier(.4,1.4,.5,1)}[aria-checked=true]{background:#1b2250}[aria-checked=true] i{transform:translateX(58px);background:#e8ecff;box-shadow:inset -13px 5px 0 0 #9aa3cf}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true')}});

/* From mangoblogger.website, "20 UI effects" (Dec 2026). Original code written from the frames. */

ui('hold-to-confirm', {
  h: `<button type="button" class="hc"><span class="hc-fill" aria-hidden="true"></span><span class="hc-lb">Hold to delete project</span></button><p class="hc-st" role="status">Press and hold for 1.2 seconds</p>`,
  c: `.s{flex-direction:column;gap:12px}
.hc{position:relative;overflow:hidden;width:220px;height:46px;padding:0;border-color:#6b2a35;border-radius:12px;background:var(--card);color:var(--ink);font-weight:600;touch-action:none}
.hc-fill{position:absolute;inset:0;background:#a8283a;transform:scaleX(0);transform-origin:left;transition:transform .4s cubic-bezier(.3,.7,.4,1)}
.hc.on .hc-fill{transform:scaleX(1);transition:transform 1.2s linear}
.hc.done{background:#a8283a}
.hc-lb{position:relative}
.hc-st{font-size:12px;color:var(--mute)}
@media (prefers-reduced-motion:reduce){.hc.on:not(.done) .hc-fill{transform:scaleX(0)}}`,
  j: ({ $, still }) => {
    const b = $('.hc'), lb = $('.hc-lb'), st = $('.hc-st');
    const HOLD = 1200;
    let timer = 0, tick = 0, t0 = 0, done = false;
    const start = () => {
      if (done || timer) return;
      t0 = performance.now();
      b.classList.add('on');
      st.textContent = 'Keep holding…';
      if (still) tick = setInterval(() => (st.textContent = 'Keep holding… ' + Math.min(100, Math.round(((performance.now() - t0) / HOLD) * 100)) + '%'), 200);
      timer = setTimeout(finish, HOLD);
    };
    const cancel = () => {
      if (!timer) return;
      clearTimeout(timer); clearInterval(tick); timer = 0;
      b.classList.remove('on'); // the fill drains back
      st.textContent = 'Let go early, nothing was deleted';
    };
    const finish = () => {
      clearInterval(tick); timer = 0; done = true;
      b.classList.add('done');
      lb.textContent = 'Deleted';
      st.textContent = 'Project deleted';
      setTimeout(() => { /* demo only: reset */ done = false; b.classList.remove('on', 'done'); lb.textContent = 'Hold to delete project'; st.textContent = 'Press and hold for 1.2 seconds'; }, 2200);
    };
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); start(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => b.addEventListener(ev, cancel));
    b.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } if (e.key === 'Escape') cancel(); });
    b.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') cancel(); });
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  },
});

ui('velocity-tilt', {
  h: `<label class="vt"><span class="vt-lb">Volume</span><span class="vt-wrap"><output class="vt-tip" aria-hidden="true">60%</output><input type="range" min="0" max="100" value="60" aria-valuetext="60%"></span></label>`,
  c: `.vt{display:grid;gap:34px;width:230px}
.vt-lb{font-size:12px;color:var(--mute)}
.vt-wrap{position:relative;display:block}
.vt input{width:100%;accent-color:var(--warm)}
.vt-tip{position:absolute;bottom:22px;left:calc(var(--x) * 1%);translate:-50% 0;padding:5px 9px;border-radius:9px;background:var(--warm);color:#1d1400;font:700 12px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;transform-origin:50% 120%;rotate:var(--r,0deg);transition:rotate .45s cubic-bezier(.3,1.6,.5,1)}
.vt-tip.drag{transition:rotate .08s linear}
.vt-tip::after{content:'';position:absolute;left:50%;top:100%;translate:-50% 0;border:5px solid transparent;border-top-color:var(--warm)}`,
  j: ({ $, still }) => {
    const r = $('input'), tip = $('.vt-tip');
    let lastV = +r.value, lastT = performance.now(), rest = 0;
    const show = () => {
      tip.textContent = r.value + '%';
      tip.style.setProperty('--x', r.value * 0.94 + 3); // keeps the tip over the thumb
      r.setAttribute('aria-valuetext', r.value + '%');
    };
    r.addEventListener('input', () => {
      const now = performance.now(), dt = Math.max(now - lastT, 8);
      const v = ((+r.value - lastV) * r.offsetWidth) / 100 / dt; // px per ms
      lastV = +r.value; lastT = now;
      show();
      if (still) return;
      const deg = Math.max(-14, Math.min(14, -v * 18)); // the tip lags behind the move
      tip.classList.add('drag');
      tip.style.setProperty('--r', deg.toFixed(1) + 'deg');
      clearTimeout(rest);
      rest = setTimeout(() => { tip.classList.remove('drag'); tip.style.setProperty('--r', '0deg'); }, 70);
    });
    show();
  },
});

ui('detent-scrubber', {
  h: `<div class="ds"><div class="ds-top"><span class="ds-ch" aria-hidden="true">1 · Intro</span><span class="ds-t" aria-hidden="true">0:00</span></div><div class="ds-wrap"><input type="range" min="0" max="240" value="0" step="1" aria-label="Seek" aria-valuetext="0:00, chapter 1, Intro"><span class="ds-ticks" aria-hidden="true"></span></div><p class="ds-hint">Drag near a mark: it clicks into place. Page Up and Page Down jump between chapters.</p></div>`,
  c: `.ds{width:240px;padding:14px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.ds-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.ds-ch{padding:3px 9px;border-radius:20px;background:#0d3a52;color:#bfe9ff;font-size:12px;font-weight:600}
.ds-t{font:600 13px ui-monospace,monospace;font-variant-numeric:tabular-nums}
.ds-wrap{position:relative;display:block}
.ds input{position:relative;z-index:1;width:100%;accent-color:var(--sky)}
.ds-ticks{position:absolute;left:8px;right:8px;top:50%;height:0}
.ds-ticks i{position:absolute;top:-9px;width:2px;height:18px;margin-left:-1px;border-radius:1px;background:#5d6a9c}
.ds-ticks i.hit{background:var(--sky);animation:ds-pulse .35s cubic-bezier(.3,1.6,.5,1)}
@keyframes ds-pulse{40%{transform:scaleY(1.6)}}
.ds-hint{margin-top:10px;font-size:11px;color:var(--mute)}`,
  j: ({ $, $$ }) => {
    const r = $('input'), ch = $('.ds-ch'), tm = $('.ds-t');
    const CH = [[0, 'Intro'], [62, 'Hook'], [135, 'Demo'], [204, 'Outro']];
    const ZONE = 6; // seconds either side of a mark that pull the thumb in
    $('.ds-ticks').append(...CH.map(([s]) => Object.assign(document.createElement('i'), { style: `left:${(s / 240) * 100}%` })));
    const ticks = $$('.ds-ticks i');
    const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    let dragging = false, last = -1;
    const paint = () => {
      const v = +r.value, i = CH.reduce((k, c, n) => (v >= c[0] ? n : k), 0);
      ch.textContent = i + 1 + ' · ' + CH[i][1];
      tm.textContent = fmt(v);
      r.setAttribute('aria-valuetext', `${fmt(v)}, chapter ${i + 1}, ${CH[i][1]}`);
    };
    r.addEventListener('pointerdown', () => (dragging = true));
    r.addEventListener('pointerup', () => (dragging = false));
    r.addEventListener('input', () => {
      const n = CH.findIndex(([s]) => Math.abs(+r.value - s) <= ZONE);
      if (dragging && n >= 0) {
        r.value = CH[n][0]; // the detent: snap to the mark
        if (n !== last) { replay(ticks[n], 'hit'); navigator.vibrate?.(8); }
      }
      last = n;
      paint();
    });
    r.addEventListener('keydown', (e) => {
      if (e.key !== 'PageUp' && e.key !== 'PageDown') return;
      e.preventDefault();
      const v = +r.value;
      const next = e.key === 'PageDown' ? CH.find(([s]) => s > v) : [...CH].reverse().find(([s]) => s < v);
      if (next) { r.value = next[0]; replay(ticks[CH.indexOf(next)], 'hit'); paint(); }
    });
    paint();
  },
});

/* One plus button opens into a few labelled actions, one after another, then folds back into itself. */
ui('speed-dial', {
  h: `<div class="sd"><button type="button" class="sd-b p" aria-expanded="false" aria-controls="sd-l" aria-label="Add"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
<ul class="sd-l" id="sd-l" aria-label="Add">
<li style="--i:0;--x:-98px;--y:-20px"><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg><span>Note</span></button></li>
<li style="--i:1;--x:-42px;--y:-92px"><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Photo</span></button></li>
<li style="--i:2;--x:42px;--y:-92px"><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Voice</span></button></li>
<li style="--i:3;--x:98px;--y:-20px"><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Place</span></button></li></ul></div><p class="sd-st" role="status"></p>`,
  c: `.sd{position:absolute;left:50%;bottom:26px;width:56px;height:56px;margin-left:-28px}
.sd-b{position:relative;z-index:1;width:56px;height:56px;padding:0;border-radius:50%;display:grid;place-items:center;box-shadow:0 6px 18px #0006}
.sd-b svg{width:24px;height:24px;transition:transform .26s cubic-bezier(.2,.8,.2,1)}
[aria-expanded=true] svg{transform:rotate(45deg)}
.sd-l{list-style:none;position:absolute;inset:0}
.sd-l li{position:absolute;left:4px;top:4px;visibility:hidden;opacity:0;transform:scale(.4);
transition:transform .16s ease-in,opacity .12s,visibility 0s .16s;transition-delay:calc((3 - var(--i)) * 20ms),calc((3 - var(--i)) * 20ms),.22s}
.sd.open li{visibility:visible;opacity:1;transform:translate(var(--x),var(--y));
transition:transform .32s cubic-bezier(.2,1.25,.4,1),opacity .14s,visibility 0s;transition-delay:calc(var(--i) * 45ms),calc(var(--i) * 45ms),0s}
.sd-l button{position:relative;width:48px;height:48px;padding:0;border-radius:50%;display:grid;place-items:center}
.sd-l button svg{width:20px;height:20px;stroke-width:2;transform:none}
.sd-l span{position:absolute;top:calc(100% + 3px);left:50%;transform:translateX(-50%);font-size:11px;color:#c9cefa}
.sd-l button:hover{border-color:var(--a-ink)}
.sd-st{position:absolute;top:12px;left:0;right:0;text-align:center;font-size:12px;color:var(--mute)}`,
  j: ({ s, $, $$ }) => {
    const dial = $('.sd'), btn = $('.sd-b'), items = $$('.sd-l button'), say = $('.sd-st');
    const set = (open, back) => {
      dial.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close' : 'Add');
      if (back) btn.focus();
    };
    const isOpen = () => dial.classList.contains('open');
    btn.onclick = () => { say.textContent = ''; set(!isOpen()); };
    dial.onkeydown = e => { if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); set(false, true); } };
    items.forEach(b => { b.onclick = () => { set(false, true); say.textContent = b.textContent.trim() + ' added'; }; }); // demo only: start the real action here
    s.addEventListener('pointerdown', e => { if (isOpen() && !e.target.closest('.sd')) set(false); });
  },
});
ui('dock-wave', {
  h: `<div class="dw"><p class="dw-out" role="status">Run along the dock</p><nav class="dw-dock" aria-label="Apps"><i class="dw-bar" aria-hidden="true"></i></nav><span class="dw-tip" aria-hidden="true"></span></div>`,
  c: `.dw{position:relative;width:292px;height:196px}
.dw-out{position:absolute;left:0;right:0;top:38px;text-align:center;font-size:15px;color:var(--mute)}
.dw-dock{position:absolute;left:0;right:0;bottom:12px;height:48px;touch-action:none}
.dw-bar{position:absolute;top:0;bottom:0;border-radius:17px;background:#ffffff1c;border:1px solid #ffffff33}
.dw-dock button{position:absolute;bottom:8px;width:32px;height:32px;padding:0;border:0;background:none;transform-origin:50% 100%;will-change:transform}
.dw-dock button span{display:grid;place-items:center;width:100%;height:100%;border-radius:9px;color:#fff;background:var(--c);box-shadow:inset 0 1px 0 #ffffff55,0 3px 6px #0005}
.dw-dock button:focus-visible{outline:0}
.dw-dock button:focus-visible span{outline:2px solid var(--sky);outline-offset:1px}
.dw-dock svg{width:20px;height:20px;stroke-width:2}
.dw-dock .hop span{animation:dw-hop .62s}
@keyframes dw-hop{25%{transform:translateY(-14px);animation-timing-function:ease-in}50%{transform:none;animation-timing-function:ease-out}68%{transform:translateY(-6px);animation-timing-function:ease-in}84%{transform:none}}
.dw-tip{position:absolute;left:0;top:0;padding:3px 9px;border-radius:7px;font-size:12px;white-space:nowrap;background:#05070f;color:#fff;opacity:0;transition:opacity .12s;pointer-events:none}
.dw-tip.on{opacity:1}`,
  j: ({ $, still }) => {
    const APPS = [ // six fit a 292px wide box even when swollen
      ['Notes', '#b45309', '<path d="M6 4h12v11l-5 5H6zM13 20v-5h5M9 9h6"/>'],
      ['Maps', '#15803d', '<path d="M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>'],
      ['Camera', '#475569', '<path d="M4 8h4l1.500-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13" r="3.300"/>'],
      ['Mail', '#1d4ed8', '<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>'],
      ['Music', '#be123c', '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'],
      ['Weather', '#7c3aed', '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11.500 3.300 3.300 0 0 0 7 18z"/>'],
    ];
    const SIZE = 32;   // resting size in px, as in the CSS
    const BIG = 54;    // size right under the pointer
    const REACH = 84;  // how far the swell is felt, in px
    const GAP = 6, PAD = 8;
    const box = $('.dw'), dock = $('.dw-dock'), bar = $('.dw-bar'), tip = $('.dw-tip'), out = $('.dw-out');
    const row = APPS.length * SIZE + (APPS.length - 1) * GAP, start = (292 - row) / 2; // 292: width of .dw
    const rest = i => start + i * (SIZE + GAP); // where icon i starts when nothing is swollen
    const btns = APPS.map(([name, colour, shape], i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', name);
      b.innerHTML = `<span><svg viewBox="0 0 24 24" aria-hidden="true">${shape}</svg></span>`;
      b.style.left = rest(i) + 'px'; b.style.setProperty('--c', colour);
      dock.append(b);
      return b;
    });
    let x = 146, amount = 0, goal = 0, raf = 0, near = -1;
    const draw = () => {
      // size falls off as a smooth hump, so there is no step between one icon and the next
      const w = btns.map((_, i) => {
        const d = Math.abs(rest(i) + SIZE / 2 - x);
        return SIZE + (BIG - SIZE) * amount * (d < REACH ? Math.cos((d / REACH) * (Math.PI / 2)) ** 2 : 0);
      });
      const left = []; w.reduce((at, size, i) => ((left[i] = at), at + size + GAP), start);
      // keep the spot under the pointer still: neighbours are pushed away from it, it never slides off
      const j = Math.max(0, Math.min(btns.length - 1, Math.floor((x - start + GAP / 2) / (SIZE + GAP))));
      const into = Math.max(0, Math.min(1, (x - rest(j)) / SIZE)), shift = rest(j) + into * SIZE - (left[j] + into * w[j]);
      btns.forEach((b, i) => { b.style.transform = `translateX(${left[i] + shift + w[i] / 2 - rest(i) - SIZE / 2}px) scale(${w[i] / SIZE})`; });
      const end = left.at(-1) + w.at(-1);
      bar.style.left = left[0] + shift - PAD + 'px'; bar.style.width = end - left[0] + PAD * 2 + 'px';
      near = j;
      tip.textContent = APPS[j][0];
      tip.style.transform = `translate(calc(${left[j] + shift + w[j] / 2}px - 50%),${196 - 12 - 8 - w[j] - 30}px)`; // 196: height of .dw
      tip.classList.toggle('on', goal === 1);
    };
    const step = () => {
      amount += (goal - amount) * .22; // the swell eases in and out; the position follows the pointer at once
      if (Math.abs(goal - amount) < .004) amount = goal;
      draw();
      raf = amount === goal ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (still) { amount = 0; draw(); return; } // reduced motion: the label still shows, nothing swells
      if (!raf) raf = requestAnimationFrame(step);
    };
    const at = clientX => { x = Math.max(start, Math.min(start + row, clientX - box.getBoundingClientRect().left)); goal = 1; wake(); };
    const leave = () => { goal = 0; wake(); };
    const open = i => { out.textContent = `${APPS[i][0]} opened`; if (!still) replay(btns[i], 'hop'); };
    dock.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' || e.pressure) at(e.clientX); });
    dock.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { dock.setPointerCapture(e.pointerId); at(e.clientX); } });
    // touch: slide along, let go on the app you want
    dock.addEventListener('pointerup', e => { if (e.pointerType === 'touch') { open(near); leave(); } });
    dock.addEventListener('pointercancel', leave);
    dock.addEventListener('pointerleave', leave);
    let touched = false;
    dock.addEventListener('pointerdown', e => { touched = e.pointerType === 'touch'; }, true);
    btns.forEach((b, i) => {
      b.onclick = () => { if (!touched) open(i); touched = false; }; // a touch was already handled on pointerup
      b.onfocus = () => { if (b.matches(':focus-visible')) { x = rest(i) + SIZE / 2; goal = 1; wake(); } };
      b.onblur = leave;
    });
    draw();
  },
});
ui('wheel-picker', {
  h: `<div class="wp"><div class="wp-w" role="group" aria-label="Timer length"><i class="wp-band" aria-hidden="true"></i></div><output class="wp-out"></output></div>`,
  c: `.wp{width:272px;display:grid;gap:8px;justify-items:center}
.wp-w{position:relative;display:grid;grid-template-columns:repeat(3,1fr);width:100%;height:164px;border-radius:20px;overflow:hidden;background:linear-gradient(#070a17,#10152c 50%,#070a17)}
.wp-band{position:absolute;left:8px;right:8px;top:66px;height:32px;border-radius:9px;background:#ffffff1f}
.wp-c{position:relative;height:164px;overflow-y:scroll;overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;cursor:grab}
.wp-c::-webkit-scrollbar{display:none}
.wp-c:focus-visible{outline:2px solid var(--sky);outline-offset:-4px;border-radius:16px}
.wp-c ul{list-style:none;padding:66px 0}
.wp-c li{height:32px;scroll-snap-align:center}
.wp-c li span{display:block;line-height:32px;padding-right:calc(50% + 4px);text-align:right;font-size:21px;font-variant-numeric:tabular-nums;visibility:hidden}
.wp-u{position:absolute;top:66px;line-height:32px;font-size:13px;font-weight:600;pointer-events:none}
.wp-out{font-size:13px;color:var(--mute);font-variant-numeric:tabular-nums}`,
  j: ({ $, still }) => {
    const ROW = 32;     // px, height of li in the CSS
    const DRUM = 74;    // px, radius of the drum: about half the height of .wp-w
    const COPIES = 5;   // the list is repeated so it can run past the end; it quietly returns to the middle copy
    const wrap = $('.wp-w'), out = $('.wp-out'), value = {};
    const say = () => { out.textContent = `Rings in ${value.hours} h ${value.min} min ${value.sec} s`; };
    [['hours', 24, 0, 'Hours'], ['min', 60, 25, 'Minutes'], ['sec', 60, 0, 'Seconds']].forEach(([unit, count, first, label], c) => {
      const col = document.createElement('div'), list = document.createElement('ul'), tag = document.createElement('span');
      col.className = 'wp-c'; col.tabIndex = 0;
      col.setAttribute('role', 'spinbutton'); col.setAttribute('aria-label', label);
      col.setAttribute('aria-valuemin', 0); col.setAttribute('aria-valuemax', count - 1);
      for (let i = 0; i < count * COPIES; i++) { const li = document.createElement('li'), n = document.createElement('span'); n.textContent = i % count; li.append(n); list.append(li); }
      const rows = [...list.children].map(li => li.firstChild), // the numbers are bent, never the li: a moved li would move its snap point
        mid = count * Math.floor(COPIES / 2);
      col.append(list);
      tag.className = 'wp-u'; tag.textContent = unit; tag.setAttribute('aria-hidden', 'true');
      tag.style.left = `calc(${(c * 100) / 3}% + ${100 / 6}%)`;
      wrap.append(col, tag);

      let shown = [], timer = 0, target = mid + first; // target: the row we are on, or on the way to
      const paint = () => { // wrap the flat list round a drum
        const pos = col.scrollTop / ROW, now = Math.round(pos), next = [];
        for (let i = Math.max(0, now - 4); i <= Math.min(rows.length - 1, now + 4); i++) {
          const flat = (i - pos) * ROW, a = flat / DRUM; // distance along the rim becomes an angle
          if (Math.abs(a) > 1.5) continue;
          rows[i].style.visibility = 'visible';
          rows[i].style.transform = `translateY(${DRUM * Math.sin(a) - flat}px) perspective(420px) rotateX(${-a}rad)`;
          rows[i].style.opacity = i === now ? 1 : .62 * Math.cos(a) ** .8;
          next.push(rows[i]);
        }
        shown.forEach(r => { if (!next.includes(r)) r.style.visibility = ''; });
        shown = next;
        const v = ((now % count) + count) % count;
        if (v !== value[unit]) {
          if (value[unit] !== undefined && navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(4); // the click, where phones allow it
          value[unit] = v;
          col.setAttribute('aria-valuenow', v); col.setAttribute('aria-valuetext', `${v} ${label.toLowerCase()}`);
          if (value.sec !== undefined) say();
        }
      };
      const settle = () => {
        const at = col.scrollTop / ROW, v = Math.round(at);
        target = mid + (((v % count) + count) % count);
        if (Math.abs(at - target) > .03) { col.scrollTop = target * ROW; paint(); } // same number, middle copy
      };
      const go = (i, jump) => { target = Math.max(0, Math.min(rows.length - 1, i)); col.scrollTo({ top: target * ROW, behavior: still || jump ? 'auto' : 'smooth' }); };
      col.addEventListener('scroll', () => { paint(); clearTimeout(timer); timer = setTimeout(settle, 140); }, { passive: true });
      list.onclick = e => { const i = [...list.children].indexOf(e.target.closest('li')); if (i >= 0) go(i); }; // tap a number to bring it to the middle
      let typed = '', typing = 0;
      col.onkeydown = e => {
        const by = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key];
        if (by) go(target + by);
        else if (e.key === 'Home') go(mid);
        else if (e.key === 'End') go(mid + count - 1);
        else if (/^\d$/.test(e.key)) { // or just type it
          clearTimeout(typing); typed = (typed + e.key).slice(-2); if (+typed >= count) typed = e.key;
          go(mid + +typed, true); typing = setTimeout(() => (typed = ''), 900);
        } else return;
        e.preventDefault();
      };
      col.scrollTop = target * ROW;
      paint();
    });
    say();
  },
});
