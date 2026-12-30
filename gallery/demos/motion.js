/* Motion principles. Each demo is a Before / After pair: press the button to play both at once.
   Original code written from the frames and caption of the source reel. */

ui('squash-stretch',{h:`<div class="g"><figure><figcaption><b>Before</b>Rigid</figcaption><i></i></figure><figure><figcaption><b>After</b>Squash &amp; stretch</figcaption><i></i></figure></div><button class="p">Drop</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
figure::after{content:'';position:absolute;left:25%;right:25%;bottom:14px;height:2px;border-radius:2px;background:var(--line)}
i{position:absolute;left:50%;bottom:16px;width:34px;height:34px;margin-left:-17px;border-radius:10px;background:linear-gradient(135deg,var(--sky),var(--a));transform-origin:50% 100%}
figure:first-of-type .go{animation:r .8s}figure:last-of-type .go{animation:q .8s}
@keyframes r{0%{transform:translateY(-62px);animation-timing-function:ease-in}45%{transform:none;animation-timing-function:ease-out}65%{transform:translateY(-14px);animation-timing-function:ease-in}85%,100%{transform:none}}
@keyframes q{0%{transform:translateY(-62px) scale(.9,1.1);animation-timing-function:ease-in}43%{transform:scale(.86,1.16)}52%{transform:scale(1.3,.7);animation-timing-function:ease-out}66%{transform:translateY(-14px) scale(.94,1.06);animation-timing-function:ease-in}80%{transform:scale(1.12,.88)}100%{transform:none}}`,
j:({$,$$})=>{$('button').onclick=()=>$$('i').forEach(e=>replay(e))}});

ui('anticipation',{h:`<div class="g"><figure><figcaption><b>Before</b>No wind-up</figcaption><i>→</i></figure><figure><figcaption><b>After</b>Small pull back first</figcaption><i>→</i></figure></div><button class="p">Go</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
i{position:absolute;left:14px;bottom:30px;width:42px;height:28px;border-radius:14px;display:grid;place-items:center;font-style:normal;font-weight:700;color:#fff;background:linear-gradient(90deg,var(--a),#b8327a)}
figure:first-of-type .go{animation:a .5s cubic-bezier(.5,0,.2,1) forwards}figure:last-of-type .go{animation:w .7s forwards}
@keyframes a{to{transform:translateX(68px)}}
@keyframes w{0%{animation-timing-function:cubic-bezier(.3,0,.4,1)}30%{transform:translateX(-12px) scaleX(.86);animation-timing-function:cubic-bezier(.5,0,.2,1)}100%{transform:translateX(68px)}}`,
j:({$,$$})=>{$('button').onclick=()=>$$('i').forEach(e=>replay(e))}});

/* The ghost outlines are the three key poses. CSS fills in every frame between them. */
ui('pose-to-pose',{h:`<div class="g"><figure><figcaption><b>Before</b>Hand-timed frames</figcaption><u></u><u></u><u></u><i></i></figure><figure><figcaption><b>After</b>3 poses, browser tweens</figcaption><u></u><u></u><u></u><i></i></figure></div><button class="p">Play</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
i,u{position:absolute;left:14px;bottom:16px;width:26px;height:26px;border-radius:7px}i{background:var(--warm)}u{border:1.5px dashed var(--mute);opacity:.6}
u:nth-of-type(2){transform:translate(44px,-52px) rotate(45deg) scale(1.2)}u:nth-of-type(3){transform:translate(88px,0) rotate(90deg)}
@keyframes p{0%{transform:none}50%{transform:translate(44px,-52px) rotate(45deg) scale(1.2)}100%{transform:translate(88px,0) rotate(90deg)}}
figure:first-of-type .go{animation:p 1s steps(3,jump-none) forwards}figure:last-of-type .go{animation:p 1s cubic-bezier(.45,0,.55,1) forwards}`,
j:({$,$$})=>{$('button').onclick=()=>$$('i').forEach(e=>replay(e))}});

ui('follow-through',{h:`<div class="g"><figure><figcaption><b>Before</b>Stops as one</figcaption><div class="c"><em></em><em></em><em></em></div></figure><figure><figcaption><b>After</b>Parts settle after</figcaption><div class="c"><em></em><em></em><em></em></div></figure></div><button class="p">Slide</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
.c{position:absolute;left:12px;bottom:16px;width:64px;height:68px;border-radius:12px;background:#232b55;padding:10px 8px;display:grid;gap:7px;align-content:start}
em{height:7px;border-radius:4px;background:var(--sky)}em:nth-child(2){width:80%;background:var(--b)}em:nth-child(3){width:55%;background:var(--warm)}
.go{animation:m .5s cubic-bezier(.3,0,.2,1) forwards}@keyframes m{to{transform:translateX(56px)}}
figure:last-of-type .go em{animation:f .8s ease-in-out}figure:last-of-type .go em:nth-child(2){animation-delay:50ms}figure:last-of-type .go em:nth-child(3){animation-delay:100ms}
@keyframes f{0%,100%{transform:none}35%{transform:translateX(-6px)}65%{transform:translateX(8px)}85%{transform:translateX(-2px)}}`,
j:({$,$$})=>{$('button').onclick=()=>$$('.c').forEach(e=>replay(e))}});

/* The faint dots are where the ball is at equal steps of time: even spacing means constant speed. */
ui('slow-in-slow-out',{h:`<div class="r"><figure><figcaption><b>Linear</b> same speed the whole way</figcaption><div class="t"></div></figure><figure><figcaption><b>Ease in-out</b> slow, fast, slow</figcaption><div class="t"></div></figure></div><button class="p">Play</button>`,
c:`.s{flex-direction:column;gap:10px}.r{display:grid;gap:8px;width:92%}figure{position:relative;height:66px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:12px;font-size:11px;color:var(--mute)}figcaption b{color:var(--ink);font-size:12px}
.t{position:absolute;left:14px;right:14px;bottom:12px;height:14px}.t span{position:absolute;top:2px;width:10px;height:10px;margin-left:2px;border-radius:50%;background:var(--mute);opacity:.35}
.t b{position:absolute;left:0;width:14px;height:14px;border-radius:50%;background:var(--b);box-shadow:0 0 12px var(--b)}
figure:first-of-type .go{animation:x 1.2s linear forwards}figure:last-of-type .go{animation:x 1.2s cubic-bezier(.65,0,.35,1) forwards}@keyframes x{to{left:calc(100% - 14px)}}`,
j:({$,$$})=>{const e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;$$('.t').forEach((t,k)=>{for(let i=0;i<=8;i++){const p=k?e(i/8):i/8;t.insertAdjacentHTML('beforeend',`<span style="left:calc(${p} * (100% - 14px))"></span>`)}t.insertAdjacentHTML('beforeend','<b></b>')});$('button').onclick=()=>$$('.t b').forEach(b=>replay(b))}});

/* Two layers: the outer one moves across, the inner one moves up with an overshoot. Same timing on both = a straight line. */
ui('move-in-arcs',{h:`<div class="g"><figure><figcaption><b>Before</b>Straight line</figcaption><s></s><div class="f"><b></b></div><svg class="k" width="24" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h11l2-8H7"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg></figure><figure><figcaption><b>After</b>Moves along a curve</figcaption><s></s><div class="f"><b></b></div><svg class="k" width="24" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h11l2-8H7"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg></figure></div><button class="p">Add to cart</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
s{position:absolute;left:14px;bottom:14px;width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,var(--warm),var(--b))}
.k{position:absolute;right:12px;top:42px;color:var(--ink);transition:transform .2s}.k.bump{transform:scale(1.25)}
.f{position:absolute;left:24px;bottom:24px;opacity:0}.f b{display:block;width:10px;height:10px;border-radius:50%;background:var(--warm)}
.go{opacity:1;animation:x .65s forwards}.go b{animation:y .65s forwards}
figure:first-of-type .go,figure:first-of-type .go b{animation-timing-function:cubic-bezier(.4,0,.6,1)}
figure:last-of-type .go{animation-timing-function:cubic-bezier(.4,0,.6,1)}figure:last-of-type .go b{animation-timing-function:cubic-bezier(.2,1.7,.6,1)}
@keyframes x{to{transform:translateX(var(--dx))}}@keyframes y{to{transform:translateY(var(--dy))}}
.d{position:absolute;width:4px;height:4px;border-radius:50%;background:var(--warm);opacity:.45;pointer-events:none}`,
j:({$,$$,still})=>{$('button').onclick=()=>$$('figure').forEach(fg=>{const f=fg.querySelector('.f'),k=fg.querySelector('.k'),r=fg.getBoundingClientRect(),a=f.getBoundingClientRect(),c=k.getBoundingClientRect();
f.style.setProperty('--dx',(c.left+c.width/2)-(a.left+5)+'px');f.style.setProperty('--dy',(c.top+c.height/2)-(a.top+5)+'px');
fg.querySelectorAll('.d').forEach(d=>d.remove());replay(f);
const t0=performance.now(),dot=f.firstChild;const tr=n=>{if(still)return;const p=dot.getBoundingClientRect();fg.insertAdjacentHTML('beforeend',`<i class="d" style="left:${p.left-r.left+3}px;top:${p.top-r.top+3}px"></i>`);if(n-t0<620)requestAnimationFrame(tr)};requestAnimationFrame(tr);
f.onanimationend=e=>{if(e.target!==f)return;f.classList.remove('go');k.classList.add('bump');setTimeout(()=>k.classList.remove('bump'),200)}})}});

ui('secondary-action',{h:`<div class="g"><figure><figcaption><b>Before</b>Main action only</figcaption><button><svg width="16" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg><span>Send</span></button></figure><figure><figcaption><b>After</b>Plus a small flourish</figcaption><button><svg width="16" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg><span>Send</span></button></figure></div><button class="p">Send both</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:grid;place-items:center;padding-top:26px}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
figure button{display:flex;gap:8px;align-items:center;border-radius:20px;background:#232b55;transition:background .25s}figure button.sent{background:var(--ok);color:#06281c}
figure:last-of-type .sent svg{animation:fly .55s cubic-bezier(.5,0,.7,.4) forwards}
@keyframes fly{30%{transform:translate(-3px,2px) rotate(-14deg)}100%{transform:translate(46px,-40px) rotate(12deg);opacity:0}}`,
j:({$,$$})=>{const send=b=>{if(b.classList.contains('sent'))return;b.classList.add('sent');setTimeout(()=>b.querySelector('span').textContent='Sent',b.closest('figure').matches(':last-of-type')?200:0);setTimeout(()=>{b.classList.remove('sent');b.querySelector('span').textContent='Send'},1800)};
const bs=$$('figure button');bs.forEach(b=>b.onclick=()=>send(b));$('.p').onclick=()=>bs.forEach(send)}});

ui('snappy-timing',{h:`<div class="g"><figure style="--d:.8s"><figcaption><b>Before</b>800ms, feels slow</figcaption><button>Menu ▾</button><ul><li>Rename</li><li>Duplicate</li><li>Archive</li></ul></figure><figure style="--d:.18s"><figcaption><b>After</b>180ms, feels instant</figcaption><button>Menu ▾</button><ul><li>Rename</li><li>Duplicate</li><li>Archive</li></ul></figure></div><button class="p">Open both</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
figure button{position:absolute;left:10px;top:40px;padding:5px 10px;font-size:12px}
ul{position:absolute;left:10px;right:10px;top:72px;list-style:none;background:#232b55;border-radius:10px;padding:4px;transform-origin:top left;transform:scale(.85) translateY(-6px);opacity:0;transition:transform var(--d) cubic-bezier(.2,.8,.2,1),opacity var(--d)}
li{font-size:12px;padding:2px 8px;border-radius:6px}.open ul{transform:none;opacity:1}`,
j:({$,$$})=>{const fs=$$('figure');fs.forEach(f=>f.querySelector('button').onclick=()=>f.classList.toggle('open'));$('.p').onclick=()=>{const o=!fs[0].classList.contains('open');fs.forEach(f=>f.classList.toggle('open',o));$('.p').textContent=o?'Close both':'Open both'}}});

ui('exaggerated-feedback', {
  h: `<div class="g"><figure><figcaption><b>Before</b>Quiet red border</figcaption><div class="pin" aria-hidden="true"><i></i><i></i><i></i><i></i></div><small class="m"></small></figure><figure><figcaption><b>After</b>Shakes its head, then clears</figcaption><div class="pin" aria-hidden="true"><i></i><i></i><i></i><i></i></div><small class="m" role="status"></small></figure></div><button class="p">Enter a wrong code</button>`,
  c: `.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:grid;place-content:center;justify-items:center;gap:8px;padding-top:30px}figcaption{position:absolute;top:8px;left:10px;right:6px;font-size:11px;line-height:1.3;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
.pin{display:flex;justify-content:center;align-items:center;gap:9px;width:110px;height:34px;border-radius:10px;border:1.5px solid var(--line);background:#0f1430;transition:border-color .2s,background-color .2s}
.pin i{width:8px;height:8px;border-radius:50%;background:var(--ink);transform:scale(0);opacity:0;transition:transform .16s,opacity .16s}
.pin i.in{transform:none;opacity:1}
.m{height:14px;font-size:11px;color:#ff8080}
.bad .pin{border-color:#ff6b6b}
figure:last-of-type.no .pin{background:#ff6b6b1a;animation:k .44s cubic-bezier(.36,.07,.19,.97)}
@keyframes k{12%{transform:translateX(-10px)}30%{transform:translateX(9px)}48%{transform:translateX(-7px)}65%{transform:translateX(5px)}82%{transform:translateX(-2px)}}`,
  j: ({ $, $$ }) => {
    const [before, after] = $$('figure'), go = $('.p'), note = after.querySelector('.m');
    const dots = f => [...f.querySelectorAll('.pin i')];
    const fill = (f, n) => dots(f).forEach((d, i) => d.classList.toggle('in', i < n));
    let runs = [];
    const later = (ms, f) => runs.push(setTimeout(f, ms));
    go.onclick = () => {
      runs.forEach(clearTimeout); runs = [];
      [before, after].forEach(f => { f.classList.remove('bad', 'no'); fill(f, 0); });
      note.textContent = '';
      [1, 2, 3, 4].forEach(n => later(n * 110, () => { fill(before, n); fill(after, n); }));
      later(640, () => {
        before.classList.add('bad');            // the old code sits there and has to be deleted by hand
        after.classList.add('bad', 'no');       // a head shake: no
        note.textContent = 'Wrong code, try again';
      });
      [3, 2, 1, 0].forEach((n, i) => later(1120 + i * 55, () => fill(after, n))); // then the field empties itself, ready to retype
      later(1360, () => after.classList.remove('bad', 'no'));
    };
  },
});
