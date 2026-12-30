ui('modal-pop',{h:`<button class="p open">Open dialog</button><div class="m" role="dialog" aria-label="Confirm"><section><b>Publish now?</b><button class="p x">Done</button></section></div>`,c:`.m{position:absolute;inset:0;display:grid;place-items:center;background:#0008;opacity:0;visibility:hidden;transition:.2s}section{background:var(--card);padding:20px 26px;border-radius:16px;display:grid;gap:14px;justify-items:center;scale:.86;transition:scale .26s cubic-bezier(.3,1.8,.5,1)}.on{opacity:1;visibility:visible}.on section{scale:1}`,
j:({$})=>{$('.open').onclick=()=>$('.m').classList.add('on');$('.x').onclick=()=>$('.m').classList.remove('on')}});

ui('toast-stack',{h:`<button class="p">Add toast</button><ol aria-live="polite"></ol>`,c:`.s{flex-direction:column;justify-content:flex-start;padding-top:16px}ol{list-style:none;position:relative;width:230px;height:150px;cursor:pointer}li{position:absolute;left:0;right:0;top:0;height:40px;line-height:40px;padding-left:14px;border-radius:12px;background:var(--card);border:1px solid var(--line);box-shadow:0 6px 16px #0007;transition:.3s cubic-bezier(.3,1.2,.5,1)}`,
j:({$})=>{const o=$('ol');let n=0,open=false;const lay=()=>[...o.children].forEach((li,i)=>Object.assign(li.style,{transform:open?`translateY(${i*48}px)`:`translateY(${i*9}px) scale(${1-i*.06})`,zIndex:9-i,opacity:i>2?0:1}));const add=()=>{const li=document.createElement('li');li.textContent='✓ Update '+ ++n;li.style.transform='translateY(-20px)';li.style.opacity=0;o.prepend(li);if(o.children.length>3)o.lastChild.remove();o.offsetWidth;lay()};$('button').onclick=add;o.onclick=()=>{open=!open;lay()};add();add();add()/* demo only: seeds three toasts */}});

ui('stage-the-focus',{h:`<div class="g">${['#7c6cff','#ff6b9d','#ffb648','#38bdf8','#2fd39a','#a78bfa'].map(c=>`<i style="background:${c}"></i>`).join('')}</div><section><b>Rename project</b><button>Focus on / off</button></section>`,c:`.g{position:absolute;inset:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;transition:.25s}i{border-radius:12px}section{position:relative;background:var(--card);padding:16px 20px;border-radius:16px;display:grid;gap:12px;justify-items:center;box-shadow:0 14px 30px #000a}.on .g{filter:blur(5px) brightness(.4);scale:.97}`,
j:({s,$})=>{s.classList.add('on');$('button').onclick=()=>s.classList.toggle('on')}});

/* Close a card and it is poured back into the button it came from, so you see where it went. */
ui('genie-close', {
  h: `<div class="gc"><article class="gc-card" role="dialog" aria-label="Postcard" hidden><div class="gc-pic"></div><footer><b class="gc-t"></b><button type="button" class="gc-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></footer></article>
<div class="gc-warp" aria-hidden="true" inert></div>
<nav class="gc-dock" aria-label="Postcards"></nav><p class="gc-tip" data-demo>Open a postcard, then close it. Tap again halfway to pull it back.</p></div>`,
  c: `.gc{position:absolute;inset:0;overflow:hidden}
.gc-card,.gc-row>div{width:264px;height:204px;border-radius:14px;overflow:hidden;background:#fffaf0;color:#2a2118}
.gc-card{position:absolute;left:50%;top:20px;margin-left:-132px;box-shadow:0 18px 40px #0008}
.gc-card[hidden]{display:none}
.gc-pic svg{width:264px;height:160px}
.gc svg *{stroke:none}
.gc footer{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 8px 0 14px;font-size:14px}
.gc-x{width:32px;height:32px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:#efe4d0;color:#2a2118}
.gc-x svg{width:16px;height:16px}
.gc .gc-x path{stroke:currentColor}
.gc-warp{position:absolute;inset:0;pointer-events:none}
.gc-row{position:absolute;left:0;top:0;overflow:hidden;transform-origin:0 50%;will-change:transform}
.gc-row>div{position:absolute;left:0}
.gc-dock{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:10px;padding:8px;border-radius:18px;background:#ffffff14;border:1px solid var(--line)}
.gc-dock button{width:62px;height:42px;padding:0;border:0;border-radius:10px;overflow:hidden;background:#ffffff1f}
.gc-dock svg{width:100%;height:100%;transition:opacity .2s}
.gc-dock [aria-expanded=true] svg{opacity:.22}
.gc-dock .got{animation:gc-got .26s ease-out}
@keyframes gc-got{40%{transform:scale(1.12,.9)}}
.gc-tip{position:absolute;top:110px;left:0;right:0;padding:0 30px;text-align:center;font-size:12px;color:var(--mute)}`,
  j: ({ $, $$, still }) => {
    const ART = [ // own drawings, 264 by 160
      ['Monsoon hills', '<path fill="#8fb8c9" d="M0 0h264v160H0z"/><path fill="#e8f1ee" d="M30 34h70a13 13 0 0 0 0-26 22 22 0 0 0-42-4 16 16 0 0 0-28 30zM168 52h62a11 11 0 0 0 0-22 19 19 0 0 0-36-3 14 14 0 0 0-26 25z"/><path fill="#5f8f7b" d="M0 96l58-44 46 40 52-52 108 66v54H0z"/><path fill="#3a6f57" d="M0 122l74-32 70 34 60-26 60 28v34H0z"/><path fill="#f3f8f6" d="M150 62l6-4 5 62-9 8z"/><path fill="#234c3b" d="M0 146q66-20 132-4t132-6v24H0z"/>'],
      ['Harbour light', '<path fill="#f6a35c" d="M0 0h264v160H0z"/><circle cx="82" cy="76" r="30" fill="#ffe3a8"/><path fill="#d9653f" d="M0 88h264v72H0z"/><path fill="#ffcf8a" d="M58 100h52v4H58zM66 114h36v4H66zM72 128h24v4H72z"/><path fill="#4a2338" d="M186 34h24l8 90h-40zM188 22h20v12h-20zM264 160h-120q20-38 60-38t60 20z"/><path fill="#fff1cf" d="M192 25h12v7h-12zM184 62h28l1 12h-30zM181 92h34l1 12h-36z"/>'],
      ['City at night', '<path fill="#161a3d" d="M0 0h264v160H0z"/><circle cx="208" cy="36" r="16" fill="#f4ecd0"/><path fill="#fff" d="M40 24h2v2h-2zM92 40h2v2h-2zM128 18h2v2h-2zM156 50h2v2h-2zM246 72h2v2h-2z"/><path fill="#2c3270" d="M0 84h36v-22h30v40h26V48h34v52h30V70h36v26h32V80h40v80H0z"/><path fill="#ffc861" d="M44 72h6v6h-6zM54 88h6v6h-6zM102 60h6v6h-6zM112 76h6v6h-6zM102 92h6v6h-6zM166 82h6v6h-6zM176 98h6v6h-6zM236 94h6v6h-6zM10 98h6v6h-6z"/><path fill="#0d1029" d="M0 128h264v32H0z"/>'],
    ].map(([name, shapes]) => [name, `<svg viewBox="0 0 264 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shapes}</svg>`]);
    const stage = $('.gc'), card = $('.gc-card'), warp = $('.gc-warp'), dock = $('.gc-dock'), tip = $('.gc-tip');
    const ROW = 3;      // height of one strip in px: lower is smoother, higher is lighter
    const TIME = 620;   // ms from open to gone
    const MOUTH = 34;   // how narrow the card gets where it enters the button
    const clamp = v => Math.min(1, Math.max(0, v));
    const ease = v => (v < .5 ? 2 * v * v : 1 - 2 * (1 - v) ** 2);
    const smooth = v => v * v * (3 - 2 * v);
    let from = null, t = 1, goal = 1, raf = 0, last = 0, rows = [], geo = null, after = null; // t: 0 = open, 1 = inside the button

    const measure = () => {
      const o = stage.getBoundingClientRect(), c = card.getBoundingClientRect(), b = from.getBoundingClientRect();
      const mid = b.left - o.left + b.width / 2, down = b.top + b.height / 2 > c.top + c.height / 2;
      const top = c.top - o.top, far = down ? top : top + c.height;                   // the edge that enters last
      const mouth = b.top - o.top + b.height / 2;
      return { left: c.left - o.left, top, w: c.width, h: c.height, down, far, reach: Math.abs(mouth - far), a: mid - MOUTH / 2, z: mid + MOUTH / 2 };
    };
    const slice = () => { // the card, cut into thin strips that can each be squeezed on their own
      geo = measure();
      rows = [];
      for (let y = 0; y < geo.h; y += ROW) {
        const row = document.createElement('div'), copy = document.createElement('div');
        row.className = 'gc-row';
        row.style.width = geo.w + 'px'; row.style.height = ROW + 1 + 'px'; // 1px overlap hides the seams
        copy.style.top = -y + 'px';
        copy.innerHTML = card.innerHTML;
        row.append(copy);
        rows.push({ el: row, y });
      }
      warp.replaceChildren(...rows.map(r => r.el));
    };
    const draw = () => {
      const pinch = ease(clamp(t / .42)), pour = ease(clamp((t - .2) / .8)); // first the funnel forms, then the card runs down it
      for (const r of rows) {
        const own = geo.down ? r.y : geo.h - r.y, d = own + pour * geo.reach; // distance from the far edge
        const k = smooth(clamp(d / geo.reach)) * pinch;
        const l = geo.left + (geo.a - geo.left) * k, right = geo.left + geo.w + (geo.z - geo.left - geo.w) * k;
        r.el.style.visibility = d > geo.reach && t > 0 ? 'hidden' : '';
        r.el.style.transform = `translate(${l}px,${geo.far + (geo.down ? d : -d)}px) scaleX(${(right - l) / geo.w})`;
      }
    };
    const settle = () => { // open: show the real card again. Closed: put it away
      warp.replaceChildren(); rows = [];
      card.style.visibility = '';
      card.hidden = t === 1;
      if (t === 0) $('.gc-x').focus({ preventScroll: true });
      else {
        from.setAttribute('aria-expanded', 'false');
        if (!still) replay(from, 'got');
        if (after) { const next = after; after = null; open(next); }
      }
    };
    const step = now => {
      t = goal ? Math.min(1, t + (now - last) / TIME) : Math.max(0, t - (now - last) / TIME);
      last = now;
      draw();
      if (t !== goal) raf = requestAnimationFrame(step); else { raf = 0; settle(); }
    };
    const go = to => {
      goal = to;
      if (still) { // reduced motion: a short fade in place, no warp
        const fade = card.animate({ opacity: to ? [1, 0] : [0, 1] }, 150);
        fade.onfinish = () => { t = to; settle(); };
        return;
      }
      if (raf) return; // already moving: it turns round from where it is
      slice(); draw();
      card.style.visibility = 'hidden';
      last = performance.now();
      raf = requestAnimationFrame(step);
    };
    const open = b => {
      const [name, art] = ART[+b.dataset.i];
      from = b;
      $('.gc-pic').innerHTML = art; $('.gc-t').textContent = name;
      card.setAttribute('aria-label', name);
      card.hidden = false;
      tip.hidden = true;
      b.setAttribute('aria-expanded', 'true');
      go(0);
    };
    const close = () => { if (!from) return; from.focus({ preventScroll: true }); go(1); };
    ART.forEach(([name, art], i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.i = i;
      b.setAttribute('aria-label', name); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-haspopup', 'dialog');
      b.innerHTML = art;
      b.onclick = () => {
        if (card.hidden) return open(b);
        if (b === from) { after = null; return goal ? go(0) : close(); }
        after = b; // another postcard: put this one away first
        if (!goal) close();
      };
      dock.append(b);
    });
    $('.gc-x').onclick = close;
    stage.onkeydown = e => { if (e.key === 'Escape' && !card.hidden && !goal) { e.stopPropagation(); close(); } };
  },
});
ui('sheet-step-back', {
  h: `<div class="sb"><section class="sb-page" aria-label="Ridge walk"><svg viewBox="0 0 206 118" aria-hidden="true"><path fill="#f2b27a" d="M0 0h206v118H0z"/><circle cx="150" cy="40" r="17" fill="#fff0cf"/><path fill="#b9716b" d="M0 74l44-34 34 26 40-38 88 58v32H0z"/><path fill="#6d4a63" d="M0 96l58-28 52 26 46-20 50 24v20H0z"/><path fill="#33304d" d="M0 110q50-18 104-6t102-8v22H0z"/></svg><h3>Ridge walk</h3><p>9.4 km, about 4 hours</p><button type="button" class="sb-open" aria-haspopup="dialog">Hourly weather</button><i class="sb-dim" aria-hidden="true"></i></section>
<section class="sb-sheet" role="dialog" aria-modal="true" aria-label="Hourly weather" inert><header class="sb-top"><i class="sb-grab" aria-hidden="true"></i><h3>Hourly weather</h3><button type="button" class="sb-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></header><table><tr><th scope="row">6 AM</th><td>14°</td><td>Clear</td></tr><tr class="sb-best"><th scope="row">8 AM</th><td>18°</td><td>Clear, best start</td></tr><tr><th scope="row">11 AM</th><td>25°</td><td>Haze</td></tr><tr><th scope="row">2 PM</th><td>29°</td><td>Storm risk</td></tr></table></section></div>`,
  c: `/* one number drives everything: --p is 0 when the sheet is shut and 1 when it is open */
.sb{--p:0;position:relative;width:216px;height:312px;border-radius:32px;border:5px solid #04060d;overflow:hidden;background:#04060d;box-shadow:0 0 0 1px #ffffff2e}
.sb-page,.sb-sheet{position:absolute;left:0;right:0;transition:transform .48s cubic-bezier(.32,.72,0,1),border-radius .48s cubic-bezier(.32,.72,0,1)}
.sb-page{inset:0;overflow:hidden;background:#f7f3ea;color:#1c2421;border-radius:calc(27px - var(--p)*13px);transform-origin:50% 0;transform:translateY(calc(var(--p)*13px)) scale(calc(1 - var(--p)*.1))}
.sb-page svg{width:100%;stroke:none}
.sb h3{font-size:18px;letter-spacing:-.02em}
.sb-page h3{margin:14px 14px 2px}
.sb-page p{margin:0 14px 14px;font-size:13px;color:#56605a}
.sb-page .sb-open{margin:0 14px;border:0;border-radius:99px;background:#1c2421;color:#fff;font-size:13px;font-weight:600}
.sb-dim{position:absolute;inset:0;background:#000;opacity:calc(var(--p)*.42);transition:opacity .48s cubic-bezier(.32,.72,0,1);pointer-events:none}
.sb-sheet{bottom:-40px;height:254px;padding-bottom:40px;background:#fff;color:#1c2421;border-radius:18px 18px 0 0;transform:translateY(calc((1 - var(--p))*104%));visibility:hidden;transition:transform .48s cubic-bezier(.32,.72,0,1),visibility 0s .48s}
.on .sb-sheet{visibility:visible;transition-delay:0s}
.drag .sb-page,.drag .sb-sheet,.drag .sb-dim{transition:none}
.sb-top{position:relative;display:flex;align-items:center;justify-content:space-between;padding:18px 10px 8px 16px;touch-action:none;cursor:grab}
.sb-grab{position:absolute;left:50%;top:7px;width:34px;height:4px;margin-left:-17px;border-radius:2px;background:#c3c8c4}
.sb-x{width:30px;height:30px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:#eceeea;color:#1c2421}
.sb-x svg{width:16px;height:16px}
.sb-sheet table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
.sb-sheet th,.sb-sheet td{height:34px;padding:0 0 0 16px;text-align:left;border-top:1px solid #e7eae5}
.sb-sheet td{padding-left:8px}
.sb-best{background:#e4f3ea}
@media (prefers-reduced-motion:reduce){.sb-page{transform:none;border-radius:27px}.sb-sheet{transform:none;opacity:var(--p)}}`,
  j: ({ $ }) => {
    const box = $('.sb'), page = $('.sb-page'), sheet = $('.sb-sheet'), top = $('.sb-top'), opener = $('.sb-open'), x = $('.sb-x');
    const TALL = 214; // how much of the sheet shows when open: height minus the 40px tucked below
    const set = p => box.style.setProperty('--p', p);
    const open = () => {
      box.classList.add('on'); set(1);
      sheet.inert = false; page.inert = true; // the page behind can't be reached until the sheet is gone
      x.focus({ preventScroll: true });
    };
    const close = () => {
      box.classList.remove('on'); set(0);
      page.inert = false; opener.focus({ preventScroll: true }); sheet.inert = true;
    };
    opener.onclick = open;
    x.onclick = close;
    box.addEventListener('click', e => { if (e.target === box && box.classList.contains('on')) close(); }); // the page is inert, so a tap on it lands on the frame: go back
    sheet.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    // drag the sheet: the page behind follows the finger, so both read as one movement
    let from = null, y = 0, at = 0, speed = 0;
    top.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      from = y = e.clientY; at = e.timeStamp; speed = 0;
      top.setPointerCapture(e.pointerId);
      box.classList.add('drag');
    });
    top.addEventListener('pointermove', e => {
      if (from === null) return;
      const d = e.clientY - from, dt = e.timeStamp - at;
      if (dt > 0) speed = .6 * ((e.clientY - y) / dt) + .4 * speed;
      y = e.clientY; at = e.timeStamp;
      set(d > 0 ? Math.max(0, 1 - d / TALL) : 1 + Math.min(.1, -d / 900)); // pulling up gives a little, then holds
    });
    const drop = e => {
      if (from === null) return;
      const d = y - from;
      from = null;
      box.classList.remove('drag');
      if (e.type === 'pointerup' && (d > TALL * .4 || (d > 12 && speed > .5))) close(); else set(1);
    };
    top.addEventListener('pointerup', drop);
    top.addEventListener('pointercancel', drop);
  },
});
