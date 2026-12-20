ui('fitts-law',{h:`<div><small>Before</small><button style="padding:1px 5px;font-size:10px">Pay</button></div><div><small>After</small><button class="p" style="padding:18px 34px">Pay now</button></div>`,c:`div{display:grid;gap:12px;justify-items:center;width:45%}button:active{scale:.95}`});

ui('hick-law',{h:`<div><section></section><button>Show fewer / more</button></div>`,c:`div{display:grid;gap:14px;justify-items:center}section{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:260px}span{padding:6px 10px;border-radius:8px;background:var(--card);border:1px solid var(--line);font-size:12px}`,
j:({$})=>{let few=false;const all=['Edit','Copy','Share','Archive','Export','Print','Tag','Move','Pin','Mute','Merge','Delete'],draw=()=>$('section').replaceChildren(...(few?['Edit','Share','More…']:all).map(t=>{const e=document.createElement('span');e.textContent=t;return e}));draw();$('button').onclick=()=>{few=!few;draw()}}});

ui('doherty-threshold',{h:`<div><small>Waits for server</small><button class="a">♡ 129</button></div><div><small>Responds instantly</small><button class="b">♡ 129</button></div>`,c:`div{display:grid;gap:10px;justify-items:center;width:45%}button{width:90px;font-size:17px}.on{color:var(--b);border-color:var(--b)}`,
j:({$})=>{const flip=b=>{const on=b.classList.toggle('on');b.textContent=(on?'♥ 130':'♡ 129')};const a=$('.a');let t;a.onclick=()=>{clearTimeout(t);t=setTimeout(()=>flip(a),1500)};$('.b').onclick=e=>flip(e.currentTarget)}});

/* The icon stays 14px. An invisible ::before makes the tappable area 44px. Tap near each one. */
ui('bigger-hit-areas',{h:`<div class="g"><figure><figcaption><b>Before</b>Hit area = icon</figcaption><button aria-label="Close">×</button><small class="n">Tap near the ×</small></figure><figure><figcaption><b>After</b>Hit area bigger than it looks</figcaption><button class="big" aria-label="Close">×</button><small class="n">Tap near the ×</small></figure></div><button class="p">Show hit areas</button>`,
c:`.s{flex-direction:column;gap:10px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}figure{position:relative;height:140px;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;cursor:crosshair}figcaption{position:absolute;top:8px;left:10px;right:8px;font-size:11px;color:var(--mute)}figcaption b{display:block;color:var(--ink);font-size:12px}
figure button{position:absolute;left:50%;top:62px;width:14px;height:14px;margin-left:-7px;padding:0;border:0;border-radius:4px;background:#2c3566;font-size:12px;line-height:14px;cursor:pointer}
.big::before{content:'';position:absolute;inset:-15px;border-radius:12px}
.show figure button{outline:1.5px dashed var(--warm);outline-offset:0}.show .big{outline:none}.show .big::before{outline:1.5px dashed var(--warm)}
.n{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:11px}.hit{color:var(--ok)}.miss{color:#ff6b6b}`,
j:({s,$,$$})=>{$$('figure').forEach(f=>{let h=0,m=0;const b=f.querySelector('button'),n=f.querySelector('.n');f.onclick=e=>{e.composedPath().includes(b)?h++:m++;n.textContent=`${h} hit · ${m} missed`;n.className='n '+(e.composedPath().includes(b)?'hit':'miss')}});
$('.p').onclick=()=>{const on=s.classList.toggle('show');$('.p').textContent=on?'Hide hit areas':'Show hit areas'}}});

/* One set of digits, shown two ways. Type in either field. */
ui('miller-law',{h:`<div class="r"><figure><figcaption><b>Before</b> raw</figcaption><label>Card number<input inputmode="numeric" class="c" value="4532015112830366"></label><label>Phone<input inputmode="numeric" class="t" value="4155550132"></label></figure><figure><figcaption><b>After</b> chunked</figcaption><label>Card number<input inputmode="numeric" class="c k" value=""></label><label>Phone<input inputmode="numeric" class="t k" value=""></label></figure></div>`,
c:`.r{display:grid;gap:8px;width:92%}figure{display:grid;grid-template-columns:3fr 2fr;gap:8px;padding:28px 10px 10px;position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{color:var(--ink);font-size:12px}
label{display:grid;gap:3px;font-size:10px;color:var(--mute)}input{width:100%;min-width:0;padding:6px 7px;border-radius:8px;border:1px solid var(--line);background:#0f1430;font:600 12px ui-monospace,SFMono-Regular,Menlo,monospace}.k{color:#ffd9a8}`,
j:({$,$$})=>{const g=(v,n)=>v.replace(/\D/g,'').slice(0,n),fmt={c:v=>g(v,16).replace(/(\d{4})(?=\d)/g,'$1 '),t:v=>{v=g(v,10);return[v.slice(0,3),v.slice(3,6),v.slice(6)].filter(Boolean).join(' ')}};
const sync=(cls,v)=>$$('.'+cls).forEach(i=>{const nv=i.classList.contains('k')?fmt[cls](v):g(v,cls==='c'?16:10);if(i.value!==nv)i.value=nv});
['c','t'].forEach(cls=>{sync(cls,$('.'+cls).value);$$('.'+cls).forEach(i=>i.oninput=()=>sync(cls,i.value))})}});

/* Strict expects YYYY-MM-DD. Forgiving reads 15 jan, jan 15, 15/1/27, today, tomorrow, and answers with one clean date. */
ui('postel-law',{h:`<div class="r"><figure><figcaption><b>Before</b> strict</figcaption><form class="x"><input value="15 jan" aria-label="Date"><button>↵</button></form><small class="m"></small></figure><figure><figcaption><b>After</b> forgiving</figcaption><form class="y"><input value="15 jan" aria-label="Date"><button>↵</button></form><small class="m"></small></figure></div>`,
c:`.r{display:grid;gap:8px;width:92%}figure{position:relative;padding:28px 10px 8px;background:var(--card);border:1px solid var(--line);border-radius:14px;display:grid;gap:4px}figcaption{position:absolute;top:8px;left:10px;font-size:11px;color:var(--mute)}figcaption b{color:var(--ink);font-size:12px}
form{display:flex;gap:6px}input{flex:1;min-width:0;padding:6px 9px;border-radius:8px;border:1.5px solid var(--line);background:#0f1430;transition:border-color .2s}form button{padding:4px 10px}
.m{min-height:14px;font-size:11px}.bad input{border-color:#ff6b6b}.ok input{border-color:var(--ok)}.bad+.m{color:#ff6b6b}.ok+.m{color:var(--ok)}`,
j:({$})=>{const M=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const parse=v=>{v=v.trim().toLowerCase();const now=new Date();now.setHours(0,0,0,0);if(/^(today|now)$/.test(v))return now;if(/^(tomorrow|tmrw?|tmr)$/.test(v)){now.setDate(now.getDate()+1);return now}
const words=v.match(/[a-z]+/g)||[],n=(v.match(/\d+/g)||[]).map(Number);let d,m,y;const mi=words.map(w=>M.indexOf(w.slice(0,3))).find(i=>i>=0);
if(mi!==undefined){m=mi;d=n.find(x=>x<=31);y=n.find(x=>x>31)}else if(words.length)return null;else if(/^\d{4}-\d{1,2}-\d{1,2}$/.test(v)){[y,m,d]=n;m--}else{[d,m,y]=n;m--}
if(!(d>=1&&d<=31&&m>=0&&m<12))return null;if(y===undefined){y=now.getFullYear();if(new Date(y,m,d)<now)y++}else if(y<100)y+=2000;const r=new Date(y,m,d);return r.getDate()===d?r:null};
const show=(f,ok,msg)=>{f.className=f.className.split(' ')[0]+' '+(ok?'ok':'bad');f.nextElementSibling.textContent=msg};
$('.x').onsubmit=e=>{e.preventDefault();const v=e.target.elements[0].value.trim(),ok=/^\d{4}-\d{2}-\d{2}$/.test(v)&&parse(v);show(e.target,ok,ok?'✓ Accepted':'Use the format YYYY-MM-DD')};
$('.y').onsubmit=e=>{e.preventDefault();const i=e.target.elements[0],r=parse(i.value);if(r)i.value=r.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});show(e.target,!!r,r?'✓ Got it':'Try something like 15 jan')}}});

ui('jakob-law',{h:`<div class="g"><div><small>Before · novel layout</small><figure class="nv"><header><span class="nav"><i></i><i></i><i></i></span><b>shop</b></header><section><p></p><p></p><p></p></section><button class="cart" aria-label="Cart"><svg width="16" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h11l2-8H7"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg><em>0</em></button><span class="q">?</span></figure></div><div><small>After · familiar layout</small><figure class="fm"><header><b>shop</b><span class="nav"><i></i><i></i><i></i></span></header><section><p></p><p></p><p></p></section><button class="cart" aria-label="Cart"><svg width="16" viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h11l2-8H7"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg><em>0</em></button><span class="q">?</span></figure></div></div><small>Find the cart in each shop</small>`,
c:`.s{flex-direction:column;gap:8px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.g>div{display:grid;gap:5px}.g small{font-size:11px}
figure{position:relative;height:140px;border-radius:12px;background:#f4f5fb;color:#1b2250;overflow:hidden}
header{display:flex;align-items:center;gap:8px;height:28px;padding:0 10px;border-bottom:1px solid #e2e5f2}header b{font-size:12px}.nv header{justify-content:space-between;padding-right:10px}.fm header{padding-right:36px}.fm .nav{margin-left:auto}
.nav{display:flex;gap:4px}.nav i{width:12px;height:4px;border-radius:2px;background:#c9cee3}
section{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:10px}p{height:44px;border-radius:7px;background:#f6c9a0}p:nth-child(2){background:#a9c3e8}p:nth-child(3){background:#b4d0b0}
.cart{position:absolute;padding:4px;border:0;background:none;color:#1b2250;border-radius:8px}.nv .cart{left:6px;bottom:6px}.fm .cart{right:6px;top:2px}
em{position:absolute;right:-2px;top:-2px;min-width:14px;height:14px;border-radius:7px;background:var(--warm);color:#0a0d1f;font:700 9px/14px system-ui;font-style:normal;text-align:center;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}.cart.has em{transform:scale(1)}
.q{position:absolute;width:18px;height:18px;border-radius:50%;background:#1b2250;color:#fff;font-size:11px;text-align:center;line-height:18px;opacity:0;pointer-events:none;transition:opacity .2s}.q.on{opacity:1}`,
j:({$$})=>{$$('figure').forEach(f=>{const c=f.querySelector('.cart'),e=c.querySelector('em'),q=f.querySelector('.q');let n=0,t;c.onclick=ev=>{ev.stopPropagation();n++;e.textContent=n;c.classList.remove('has');void c.offsetWidth;c.classList.add('has')};
f.onclick=ev=>{const r=f.getBoundingClientRect();q.style.left=ev.clientX-r.left+6+'px';q.style.top=ev.clientY-r.top-22+'px';q.classList.add('on');clearTimeout(t);t=setTimeout(()=>q.classList.remove('on'),700)}})}});

/* Same palette twice. Move with the arrows or the arrow keys: the animated one lags behind every keypress. */
ui('frequency-of-use',{h:`<div class="g"><div><small>Before · animated every time</small><figure class="a"><p>⌕ Search…</p><ul><i></i><li>New file</li><li>Open recent</li><li>Search docs</li><li>Settings</li><li>Toggle theme</li></ul></figure></div><div><small>After · instant</small><figure><p>⌕ Search…</p><ul><i></i><li>New file</li><li>Open recent</li><li>Search docs</li><li>Settings</li><li>Toggle theme</li></ul></figure></div></div><div class="k"><button aria-label="Up">↑</button><button aria-label="Down">↓</button></div>`,
c:`.s{flex-direction:column;gap:8px}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.g>div{display:grid;gap:5px}.g small{font-size:11px}
figure{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px}p{font-size:11px;color:var(--mute);padding:2px 4px 5px;border-bottom:1px solid var(--line);margin-bottom:4px}
ul{position:relative;list-style:none}li{position:relative;height:19px;line-height:19px;padding:0 6px;font-size:11px;white-space:nowrap}
i{position:absolute;left:0;right:0;top:0;height:19px;border-radius:6px;background:#2c3566}.a i{transition:top .32s cubic-bezier(.3,1.5,.5,1)}
.k{display:flex;gap:8px}.k button{padding:4px 16px}`,
j:({s,$$})=>{let n=0;const mv=d=>{n=(n+d+5)%5;$$('i').forEach(i=>i.style.top=n*19+'px')};const[u,d]=$$('.k button');u.onclick=()=>mv(-1);d.onclick=()=>mv(1);
s.tabIndex=0;s.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();mv(e.key==='ArrowDown'?1:-1)}}}});

/* Laws from the "9 laws your app can't break" reel. Original code; the workout content is sample text. */

/* Same screen twice. Squint test blurs both: only the After screen still shows where to tap. */
ui('von-restorff',{h:`<div class="vr-g"><figure class="vr-ph vr-before"><figcaption class="vr-cap"><b>Before</b> everything loud</figcaption><div class="vr-scr"><p class="vr-t">Leg day</p><div class="vr-tags"><span class="vr-tag" style="background:#ff4d6d">Quads</span><span class="vr-tag" style="background:#a855f7">Glutes</span><span class="vr-tag" style="background:#f59e0b">Calves</span></div><ul class="vr-rows"><li class="vr-row"><i class="vr-dot" style="background:#22c55e"></i>Squat</li><li class="vr-row"><i class="vr-dot" style="background:#ef4444"></i>Lunges</li><li class="vr-row"><i class="vr-dot" style="background:#38bdf8"></i>Leg press</li></ul><div class="vr-acts"><button type="button" class="vr-btn" style="background:#f59e0b">Swap</button><button type="button" class="vr-btn" style="background:#a855f7">Share</button><button type="button" class="vr-btn vr-go" style="background:#22c55e">Start</button></div></div></figure><figure class="vr-ph vr-after"><figcaption class="vr-cap"><b>After</b> one thing stands out</figcaption><div class="vr-scr"><p class="vr-t">Leg day</p><div class="vr-tags"><span class="vr-tag">Quads</span><span class="vr-tag">Glutes</span><span class="vr-tag">Calves</span></div><ul class="vr-rows"><li class="vr-row"><i class="vr-dot"></i>Squat</li><li class="vr-row"><i class="vr-dot"></i>Lunges</li><li class="vr-row"><i class="vr-dot"></i>Leg press</li></ul><div class="vr-acts"><button type="button" class="vr-btn vr-quiet">Swap</button><button type="button" class="vr-btn vr-quiet">Share</button><button type="button" class="vr-btn vr-go vr-main">Start</button></div></div></figure></div><button type="button" class="vr-sq" aria-pressed="false" data-demo>Squint test</button>`,
c:`.s{flex-direction:column;gap:8px;--hi:#c9f24a}.vr-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}
.vr-ph{position:relative;display:grid;gap:4px}.vr-cap{font-size:11px;color:var(--mute)}.vr-cap b{color:var(--ink);font-size:12px}
.vr-scr{height:150px;padding:9px;border-radius:14px;background:#f3f4f8;color:#141a33;display:flex;flex-direction:column;gap:6px;transition:filter .3s}
.vr-t{font-size:13px;font-weight:750;letter-spacing:-.01em}.vr-tags{display:flex;gap:3px}.vr-tag{padding:2px 6px;border-radius:999px;font-size:8.5px;font-weight:600;color:#4b5275;background:#e3e5ee}.vr-after .vr-tag{color:#4b5275}
.vr-rows{list-style:none;display:grid;gap:3px}.vr-row{display:flex;align-items:center;gap:6px;padding:4px 6px;border-radius:7px;background:#fff;font-size:9.5px;font-weight:600}.vr-dot{width:9px;height:9px;border-radius:3px;background:#d7dae6}
.vr-acts{margin-top:auto;display:flex;gap:4px}.vr-btn{flex:1;padding:6px 0;border:0;border-radius:8px;color:#fff;font-size:9.5px;font-weight:650;transition:transform .12s}.vr-btn:active{transform:scale(.95)}
.vr-quiet{flex:.7;background:none;color:#5b6283}.vr-main{flex:1.6;background:#141a33;color:var(--hi);box-shadow:0 4px 12px #141a3340}
.vr-sq{padding:4px 12px;font-size:11px}.vr-sq[aria-pressed=true]{border-color:var(--sky);color:var(--sky)}.sq .vr-scr{filter:blur(3px)}`,
j:({s,$,$$})=>{const b=$('.vr-sq');b.onclick=()=>{const on=s.classList.toggle('sq');b.setAttribute('aria-pressed',on);b.textContent=on?'Clear':'Squint test'};
$$('.vr-go').forEach(g=>g.onclick=()=>{g.textContent='Started';setTimeout(()=>g.textContent='Start',1000)})}});

/* Tap the steps. Both lists have five steps; the After list counts the account people already made. */
ui('goal-gradient',{h:`<div class="gg-g"><figure class="gg-ph" data-done="0"><figcaption class="gg-cap"><b>Before</b> starts at 0%</figcaption><div class="gg-scr"><p class="gg-t">Set up your plan</p><div class="gg-bar" role="progressbar" aria-label="Setup progress" aria-valuemin="0" aria-valuemax="100"><i class="gg-fill"></i></div><p class="gg-pct" aria-live="polite"></p><div class="gg-list"></div></div></figure><figure class="gg-ph" data-done="1"><figcaption class="gg-cap"><b>After</b> counts what is done</figcaption><div class="gg-scr"><p class="gg-t">Set up your plan</p><div class="gg-bar" role="progressbar" aria-label="Setup progress" aria-valuemin="0" aria-valuemax="100"><i class="gg-fill"></i></div><p class="gg-pct" aria-live="polite"></p><div class="gg-list"></div></div></figure></div>`,
c:`.s{--hi:#c9f24a}.gg-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.gg-ph{display:grid;gap:4px}.gg-cap{font-size:11px;color:var(--mute)}.gg-cap b{color:var(--ink);font-size:12px}
.gg-scr{height:172px;padding:9px;border-radius:14px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:5px}.gg-t{font-size:12px;font-weight:700}
.gg-bar{height:5px;border-radius:3px;background:#ffffff14;overflow:hidden}.gg-fill{display:block;height:100%;width:0;border-radius:3px;background:var(--hi);transition:width .45s cubic-bezier(.2,.8,.2,1)}.gg-pct{font-size:9.5px;color:var(--mute)}
.gg-list{display:grid;gap:3px}.gg-step{display:flex;align-items:center;gap:6px;padding:3px 6px;border-radius:7px;background:#ffffff08;font-size:9.5px;cursor:pointer}.gg-step input{appearance:none;width:12px;height:12px;margin:0;border-radius:50%;border:1.5px solid #5b6390;display:grid;place-items:center;transition:background .2s,border-color .2s;cursor:pointer}
.gg-step input:checked{background:var(--hi);border-color:var(--hi)}.gg-step input:checked::after{content:'';width:5px;height:3px;border:solid #141a33;border-width:0 0 1.5px 1.5px;transform:translateY(-1px) rotate(-45deg)}.gg-step input:focus-visible{outline:2px solid var(--sky);outline-offset:2px}.gg-step:has(input:checked) span{color:var(--mute);text-decoration:line-through}`,
j:({$$})=>{const steps=['Create account','Pick your goal','Choose your days','Connect health app','First workout'];
$$('.gg-ph').forEach((f,k)=>{const list=f.querySelector('.gg-list'),fill=f.querySelector('.gg-fill'),bar=f.querySelector('.gg-bar'),pct=f.querySelector('.gg-pct'),done=+f.dataset.done;
steps.forEach((t,n)=>{const l=document.createElement('label');l.className='gg-step';const c=document.createElement('input');c.type='checkbox';c.checked=n<done;const sp=document.createElement('span');sp.textContent=t;l.append(c,sp);list.append(l)});
const upd=()=>{const boxes=[...list.querySelectorAll('input')],v=Math.round(boxes.filter(b=>b.checked).length/boxes.length*100);fill.style.width=v+'%';bar.setAttribute('aria-valuenow',v);pct.textContent=v===100?'All set':v+'% done'};
list.onchange=upd;upd()})}});

/* Same content, same button, same result. Only the design changes. */
ui('aesthetic-usability',{h:`<div class="au-g"><figure class="au-ph"><figcaption class="au-cap"><b>Before</b> it works</figcaption><div class="au-raw"><p class="au-rh">LEG DAY!!</p><p class="au-rs">tuesday - legs - 50 min - 5 exercises</p><div class="au-img"></div><p class="au-rs">Do all sets!!! Rest 90 sec between sets.</p><button type="button" class="au-rb au-go">Start Workout &gt;&gt;</button><p class="au-rl"><u>stats</u> | <u>settings</u> | <u>help</u></p></div></figure><figure class="au-ph"><figcaption class="au-cap"><b>After</b> same thing, designed</figcaption><div class="au-pro"><div class="au-hero"><p class="au-ey">Today · Week 1</p><p class="au-h">LEG DAY</p><p class="au-sub">50 min · 5 exercises · Legs</p></div><div class="au-stats"><p class="au-st"><b>3/4</b>Days</p><p class="au-st"><b>8.2K</b>kg lifted</p><p class="au-st"><b>+5</b>kg PR</p></div><button type="button" class="au-pb au-go">Start workout</button></div></figure></div>`,
c:`.s{--hi:#c9f24a}.au-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.au-ph{display:grid;gap:4px}.au-cap{font-size:11px;color:var(--mute)}.au-cap b{color:var(--ink);font-size:12px}
.au-raw{height:172px;padding:8px;background:#fff;color:#000;font-family:'Times New Roman',Times,serif;display:flex;flex-direction:column;gap:3px;border-radius:4px}.au-rh{font-size:15px;font-weight:700;text-decoration:underline}.au-rs{font-size:8.5px}
.au-img{width:52px;height:44px;background:linear-gradient(160deg,#555,#111)}.au-rb{align-self:start;padding:1px 6px;border:1px solid #767676;border-radius:2px;background:#efefef;color:#000;font:9px Arial,sans-serif}.au-rl{font-size:8.5px;color:#00e}
.au-pro{position:relative;height:172px;border-radius:16px;overflow:hidden;background:#0b0d12;display:flex;flex-direction:column;padding:9px;gap:7px}
.au-hero{position:relative;flex:1;display:flex;flex-direction:column;justify-content:flex-end;margin:-9px -9px 0;padding:9px;background:radial-gradient(60% 70% at 70% 20%,#3a4256,transparent 70%),radial-gradient(40% 50% at 25% 35%,#252a38,transparent 70%),linear-gradient(#0b0d12 0,#161a24 40%,#0b0d12 100%)}
.au-ey{font-size:7.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--hi)}.au-h{font-size:22px;line-height:.95;font-weight:900;letter-spacing:-.02em;font-stretch:condensed;color:#fff}.au-sub{font-size:7.5px;letter-spacing:.06em;text-transform:uppercase;color:#9aa0b4;margin-top:2px}
.au-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.au-st{padding:4px 5px;border-radius:7px;background:#ffffff0d;border:1px solid #ffffff12;font-size:6.5px;text-transform:uppercase;letter-spacing:.05em;color:#9aa0b4}.au-st b{display:block;font-size:11px;letter-spacing:0;color:#fff}
.au-pb{padding:8px 0;border:0;border-radius:999px;background:var(--hi);color:#0b0d12;font-size:10px;font-weight:750;transition:transform .12s}.au-pb:active{transform:scale(.96)}`,
j:({$$})=>{$$('.au-go').forEach(b=>{const t=[...b.childNodes].map(n=>n.cloneNode(true));b.onclick=()=>{b.textContent='Started ✓';clearTimeout(b._t);b._t=setTimeout(()=>b.replaceChildren(...t.map(n=>n.cloneNode(true))),1100)}})}});

/* The end of a flow. Replay runs the After ending again; with reduced motion it shows the final state. */
ui('peak-end',{h:`<div class="pe-g"><figure class="pe-ph"><figcaption class="pe-cap"><b>Before</b> it just stops</figcaption><div class="pe-plain"><p class="pe-pt">Setup</p><i class="pe-pbar"></i><p class="pe-pm">Setup complete.</p><button type="button" class="pe-ok">OK</button></div></figure><figure class="pe-ph"><figcaption class="pe-cap"><b>After</b> it ends on a high</figcaption><div class="pe-end"><div class="pe-fx" aria-hidden="true"></div><svg class="pe-chk" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><path d="M15 24.5l6 6 12-13"/></svg><p class="pe-h" role="status">You're all set</p><p class="pe-sub">Your 12-week plan is ready</p><button type="button" class="pe-go">Let's go</button></div></figure></div><button type="button" class="rp" data-demo>Replay</button>`,
c:`.s{flex-direction:column;gap:6px;--hi:#c9f24a}.rp{position:static}.pe-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.pe-ph{display:grid;gap:4px}.pe-cap{font-size:11px;color:var(--mute)}.pe-cap b{color:var(--ink);font-size:12px}
.pe-plain{height:156px;padding:9px;border-radius:14px;background:#fff;color:#141a33;display:flex;flex-direction:column;gap:6px}.pe-pt{font-size:11px;font-weight:650}.pe-pbar{display:block;height:3px;border-radius:2px;background:#c9ccd8}.pe-pm{margin:auto 0;text-align:center;font-size:9.5px;color:#4b5275}.pe-ok{padding:6px 0;border:0;border-radius:8px;background:#e6e8ef;color:#4b5275;font-size:9.5px}
.pe-end{position:relative;height:156px;padding:12px 10px 10px;border-radius:16px;overflow:hidden;background:radial-gradient(80% 60% at 50% 0,#2a3215,transparent 70%),#0b0d12;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}
.pe-fx{position:absolute;inset:0;pointer-events:none}.pe-cf{position:absolute;left:50%;top:34px;width:5px;height:8px;border-radius:1px}
.pe-chk{width:38px;height:38px;color:#0b0d12;stroke-width:4}.pe-chk circle{fill:var(--hi);stroke:none;transform-origin:24px 24px}.pe-chk path{stroke-dasharray:30;stroke-dashoffset:0}
.go .pe-chk circle{animation:pe-pop .45s cubic-bezier(.3,1.6,.5,1) both}.go .pe-chk path{animation:pe-draw .45s .2s cubic-bezier(.65,0,.35,1) both}.go .pe-h,.go .pe-sub,.go .pe-go{animation:pe-rise .4s cubic-bezier(.2,.8,.2,1) both}.go .pe-h{animation-delay:.35s}.go .pe-sub{animation-delay:.45s}.go .pe-go{animation-delay:.55s}
@keyframes pe-pop{from{transform:scale(0)}}@keyframes pe-draw{from{stroke-dashoffset:30}}@keyframes pe-rise{from{opacity:0;transform:translateY(8px)}}
.pe-h{margin-top:4px;font-size:17px;font-weight:900;letter-spacing:-.01em;text-transform:uppercase;font-stretch:condensed;color:#fff}.pe-sub{font-size:8.5px;color:#9aa0b4}
.pe-go{margin-top:auto;width:100%;padding:8px 0;border:0;border-radius:999px;background:var(--hi);color:#0b0d12;font-size:10px;font-weight:750;transition:transform .12s}.pe-go:active{transform:scale(.96)}`,
j:({s,$,still})=>{const fx=$('.pe-fx'),cols=['#c9f24a','#38bdf8','#ff6b9d','#ffb648','#ffffff'];
const burst=()=>{fx.textContent='';for(let n=0;n<16;n++){const c=document.createElement('i');c.className='pe-cf';c.style.background=cols[n%cols.length];fx.append(c);
const a=(n/16)*Math.PI*2+Math.random()*.4,d=50+Math.random()*30,x=Math.cos(a)*d,y=Math.sin(a)*d*.8;
c.animate([{transform:'translate(-50%,0) rotate(0)',opacity:1},{transform:`translate(calc(-50% + ${x}px),${y+30}px) rotate(${360+Math.random()*360}deg)`,opacity:0}],{duration:900,delay:250,easing:'cubic-bezier(.2,.7,.3,1)',fill:'both'})}};
const play=()=>{const e=$('.pe-end');if(still)return;replay(e);burst()};$('.rp').onclick=play;play()}});

/* Closure: a cut-off card tells people the row keeps going. Both rows scroll; the readout measures the next card. */
ui('closure',{h:`<div class="cl-g"><figure class="cl-ph"><figcaption class="cl-cap"><b>Before</b> cards fit exactly</figcaption><div class="cl-scr"><p class="cl-t">Trending</p><div class="cl-row cl-fit" role="region" aria-label="Trending playlists, before" tabindex="0"></div><p class="cl-n"></p></div></figure><figure class="cl-ph"><figcaption class="cl-cap"><b>After</b> the next card peeks</figcaption><div class="cl-scr"><p class="cl-t">Trending</p><div class="cl-row cl-peek" role="region" aria-label="Trending playlists, after" tabindex="0"></div><p class="cl-n"></p></div></figure></div>`,
c:`.cl-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.cl-ph{display:grid;gap:4px;min-width:0}.cl-cap{font-size:11px;color:var(--mute)}.cl-cap b{color:var(--ink);font-size:12px}
.cl-scr{height:172px;padding:10px 0 10px 10px;border-radius:14px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:7px;min-width:0;overflow:hidden}.cl-t{font-size:12px;font-weight:700}
.cl-row{display:grid;grid-auto-flow:column;gap:6px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:10px 0 0 10px}.cl-row::-webkit-scrollbar{display:none}
.cl-fit{grid-auto-columns:calc((100% - 6px)/2)}.cl-peek{grid-auto-columns:calc((100% - 12px)/2.32)}
.cl-c{scroll-snap-align:start;height:104px;border-radius:10px;padding:7px;display:flex;flex-direction:column;justify-content:flex-end;gap:1px;color:#fff;font-size:10px;font-weight:700;line-height:1.15;box-shadow:inset 0 0 0 1px #ffffff1a}.cl-c small{color:#ffffffb3;font-size:8.5px;font-weight:500}
.cl-n{margin-top:auto;font-size:9.5px;color:var(--mute)}.cl-n b{color:var(--ink)}`,
j:({$$})=>{const items=[['Night drive','#7c6cff','#ff6b9d'],['Deep focus','#0ea5e9','#2fd39a'],['Slow jazz','#ffb648','#ff6b9d'],['Rain walk','#38bdf8','#7c6cff'],['Lo-fi beats','#2fd39a','#0f766e'],['Neon city','#ff6b9d','#a855f7']];
$$('.cl-row').forEach(row=>{items.forEach(([t,a,b],n)=>{const c=document.createElement('div');c.className='cl-c';c.style.background=`linear-gradient(150deg,${a},${b})`;const s=document.createElement('small');s.textContent=`${12+n*7} songs`;c.append(t,s);row.append(c)});
const out=row.parentNode.querySelector('.cl-n');
/* measure how much of the first card past the right edge is on screen */
const measure=()=>{const r=row.getBoundingClientRect();if(!r.width){out.textContent='';return}
const next=[...row.children].find(c=>c.getBoundingClientRect().right>r.right+1);
if(!next){out.textContent='End of the row';return}
const b=next.getBoundingClientRect(),v=Math.max(0,Math.min(1,(r.right-b.left)/b.width));
{const b=document.createElement('b');b.textContent=Math.round(v*100)+'%';out.replaceChildren('Next card showing: ',b)}};
row.addEventListener('scroll',measure,{passive:true});if(window.ResizeObserver)new ResizeObserver(measure).observe(row);requestAnimationFrame(measure)})}});

/* Figure-ground: dim the page so the dialog becomes the only figure. The readout is the page text's real contrast. */
ui('figure-ground',{h:`<div class="fg-g"><figure class="fg-ph" data-a="0"><figcaption class="fg-cap"><b>Before</b> no backdrop</figcaption><div class="fg-scr"></div><p class="fg-n"></p></figure><figure class="fg-ph" data-a="70"><figcaption class="fg-cap"><b>After</b> page dimmed</figcaption><div class="fg-scr"></div><p class="fg-n"></p></figure></div><label class="fg-sl" data-demo>Backdrop <input type="range" min="0" max="90" step="5" value="70"><output>70%</output></label>`,
c:`.s{flex-direction:column;gap:6px}.fg-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.fg-ph{display:grid;gap:4px}.fg-cap{font-size:11px;color:var(--mute)}.fg-cap b{color:var(--ink);font-size:12px}
.fg-scr{position:relative;height:146px;border-radius:14px;overflow:hidden;background:#fff;color:#141a33}
.fg-pg{padding:9px;display:grid;gap:4px}.fg-pt{font-size:12px;font-weight:750}.fg-ps{font-size:8.5px;color:#4b5270}.fg-gr{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-top:2px}.fg-gr i{position:relative;aspect-ratio:1;border-radius:5px}.fg-gr i.on::after{content:'';position:absolute;right:3px;top:3px;width:8px;height:8px;border-radius:50%;background:#2563eb;box-shadow:0 0 0 1.5px #fff}
.fg-sc{position:absolute;inset:0;background:#05070f;opacity:var(--a);transition:opacity .2s ease-out}
.fg-dl{position:absolute;left:12%;right:12%;top:50%;translate:0 -50%;padding:9px;border-radius:12px;background:#fff;box-shadow:0 10px 28px #0000002e;display:grid;gap:3px;text-align:center;transition:opacity .2s ease-out,scale .2s ease-out}
.fg-dh{font-size:10.5px;font-weight:750}.fg-dp{font-size:8.5px;color:#4b5270}.fg-db{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:4px}.fg-db button{padding:5px 0;border-radius:7px;font-size:9.5px;border:0;background:#eef0f6;color:#141a33}.fg-db .fg-yes{background:#dc2626;color:#fff}
.fg-off .fg-sc{opacity:0}.fg-off .fg-dl{opacity:0;scale:.96;pointer-events:none}
.fg-n{font-size:9.5px;color:var(--mute)}.fg-n b{color:var(--ink)}
.fg-sl{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--mute)}.fg-sl input{width:110px;accent-color:var(--sky)}.fg-sl output{width:28px;color:var(--ink)}`,
j:({$,$$})=>{const photos=['#f59e0b,#ef4444','#38bdf8,#6366f1','#22c55e,#0ea5e9','#f472b6,#a855f7','#facc15,#f97316','#14b8a6,#3b82f6'];
/* WCAG 2 contrast of the page's own text after the backdrop is laid over it */
const PAGE=[255,255,255],TEXT=[20,26,51],SCRIM=[5,7,15];
const mix=(c,a)=>c.map((v,i)=>v*(1-a)+SCRIM[i]*a),lum=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const ratio=a=>{const x=lum(mix(PAGE,a)),y=lum(mix(TEXT,a));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const set=(f,pct)=>{f.querySelector('.fg-scr').style.setProperty('--a',pct/100);{const b=document.createElement('b');b.textContent=ratio(pct/100).toFixed(1)+':1';f.querySelector('.fg-n').replaceChildren('Page text contrast: ',b)}};
$$('.fg-ph').forEach(f=>{const scr=f.querySelector('.fg-scr');
scr.innerHTML=`<div class="fg-pg" aria-hidden="true"><p class="fg-pt">Photos</p><p class="fg-ps">3 selected · Today</p><div class="fg-gr">${photos.map((p,n)=>`<i class="${n<3?'on':''}" style="background:linear-gradient(140deg,${p})"></i>`).join('')}</div></div><i class="fg-sc"></i><div class="fg-dl" role="dialog" aria-modal="true" aria-label="Delete 3 photos?"><p class="fg-dh">Delete 3 photos?</p><p class="fg-dp">You can't undo this.</p><div class="fg-db"><button type="button">Cancel</button><button type="button" class="fg-yes">Delete</button></div></div>`;
scr.querySelectorAll('.fg-db button').forEach(b=>b.onclick=()=>{scr.classList.add('fg-off');setTimeout(()=>scr.classList.remove('fg-off'),1100)});
set(f,+f.dataset.a)});
const r=$('.fg-sl input'),o=$('.fg-sl output'),after=$$('.fg-ph')[1];r.setAttribute('aria-label','Backdrop strength, after');
r.oninput=()=>{o.textContent=r.value+'%';set(after,+r.value)}}});

/* Banner blindness: the same warning styled as an ad, then styled like the content around it.
   The gaze path is a model of what eye-tracking studies report, not measured data. */
ui('banner-blindness',{h:`<div class="bb-g"><figure class="bb-ph"><figcaption class="bb-cap"><b>Before</b> looks like an ad</figcaption><div class="bb-scr"><p class="bb-hi" data-g="1">Hi, Sam</p><p class="bb-bal" data-g="2"><small>Balance</small>$2,480.00</p><button type="button" class="bb-ad"><b>CARD EXPIRES FRIDAY!</b><span>Tap to update now ›</span></button><div class="bb-row" data-g="3"><i class="bb-ic">☕</i><span><b>Coffee</b><small>Today</small></span><em>−$4.50</em></div><div class="bb-row" data-g="4"><i class="bb-ic">↓</i><span><b>Salary</b><small>Mon</small></span><em class="bb-in">+$3,200</em></div></div><p class="bb-n"></p></figure><figure class="bb-ph"><figcaption class="bb-cap"><b>After</b> looks like content</figcaption><div class="bb-scr"><p class="bb-hi" data-g="1">Hi, Sam</p><p class="bb-bal" data-g="2"><small>Balance</small>$2,480.00</p><div class="bb-row bb-warn" data-g="3" data-n><i class="bb-ic">!</i><span><b>Card ending 4421</b><small>Expires Friday</small></span><button type="button" class="bb-up" data-g="4" data-n>Update</button></div><div class="bb-row" data-g="5"><i class="bb-ic">☕</i><span><b>Coffee</b><small>Today</small></span><em>−$4.50</em></div></div><p class="bb-n"></p></figure></div><button type="button" class="bb-gz" aria-pressed="false" data-demo>Show gaze path (model)</button>`,
c:`.s{flex-direction:column;gap:6px;--hi:#c9f24a}.bb-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.bb-ph{display:grid;gap:4px}.bb-cap{font-size:11px;color:var(--mute)}.bb-cap b{color:var(--ink);font-size:12px}
.bb-scr{position:relative;height:150px;padding:9px;border-radius:14px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:5px;overflow:hidden}
.bb-hi{font-size:9.5px;color:var(--mute)}.bb-bal{font-size:16px;font-weight:800;letter-spacing:-.02em;line-height:1}.bb-bal small{display:block;font-size:8px;font-weight:500;letter-spacing:0}
.bb-ad{display:grid;gap:1px;padding:5px 6px;border:0;border-radius:4px;text-align:left;color:#1a1300;background:repeating-linear-gradient(-45deg,#ffb648 0 6px,#ffc96e 6px 12px)}.bb-ad b{font-size:9px;letter-spacing:.02em}.bb-ad span{font-size:8px}
.bb-row{display:flex;align-items:center;gap:6px;padding:4px 5px;border-radius:8px;background:#ffffff08;font-size:9px}.bb-row span{display:grid;flex:1;min-width:0}.bb-row small{font-size:8px}.bb-row em{font-style:normal;font-weight:650}.bb-in{color:var(--ok)}
.bb-ic{width:18px;height:18px;flex:none;display:grid;place-items:center;border-radius:6px;background:#ffffff12;font-style:normal;font-size:9px}
.bb-warn .bb-ic{background:var(--warm);color:#1a1300;font-weight:900}.bb-up{padding:3px 7px;border:0;border-radius:999px;background:var(--hi);color:#11160a;font-size:8.5px;font-weight:700}
.bb-fx{position:absolute;inset:0;pointer-events:none}.bb-fx svg{position:absolute;inset:0;width:100%;height:100%;stroke:var(--sky);stroke-width:1.5;opacity:.8}.bb-fx polyline{stroke-dasharray:1;stroke-dashoffset:0;animation:bb-draw 1.6s ease-in-out both}
.bb-dot{position:absolute;width:15px;height:15px;margin:-7.5px 0 0 -7.5px;border-radius:50%;background:var(--sky);color:#04121c;font:700 8.5px/15px system-ui;text-align:center;box-shadow:0 0 0 3px #38bdf833;animation:bb-pop .3s cubic-bezier(.3,1.6,.5,1) both}
@keyframes bb-draw{from{stroke-dashoffset:1}}@keyframes bb-pop{from{transform:scale(0)}}
.bb-n{font-size:9.5px;color:var(--mute)}.bb-n b{color:var(--ink)}`,
j:({$,$$})=>{const btn=$('.bb-gz');
$$('.bb-ph').forEach(f=>{const n=f.querySelectorAll('[data-n]').length;{const b=document.createElement('b');b.textContent=n;f.querySelector('.bb-n').replaceChildren('Gaze stops on the notice: ',b)}});
const draw=on=>{$$('.bb-scr').forEach(scr=>{scr.querySelector('.bb-fx')?.remove();if(!on)return;
const box=scr.getBoundingClientRect(),fx=document.createElement('div');fx.className='bb-fx';fx.setAttribute('aria-hidden','true');
const pts=[...scr.querySelectorAll('[data-g]')].sort((a,b)=>a.dataset.g-b.dataset.g).map(el=>{const r=el.getBoundingClientRect();return [r.left-box.left+Math.min(r.width/2,46),r.top-box.top+r.height/2]});
fx.innerHTML=`<svg><polyline pathLength="1" points="${pts.map(p=>p.join(',')).join(' ')}"/></svg>`+pts.map(([x,y],i)=>`<i class="bb-dot" style="left:${x}px;top:${y}px;animation-delay:${i*.38}s">${i+1}</i>`).join('');
scr.append(fx)})};
btn.onclick=()=>{const on=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',on);btn.textContent=on?'Hide gaze path':'Show gaze path (model)';draw(on)}}});

/* Parkinson's law: a task swells to fill what it is given, so give it less. Count real key presses. */
ui('parkinsons-law',{h:`<div class="pk-g"><figure class="pk-ph"><figcaption class="pk-cap"><b>Before</b> type it all</figcaption><form class="pk-f"><label>Street<input autocomplete="address-line1" name="street"></label><label>City<input autocomplete="address-level2" name="city"></label><label>PIN code<input inputmode="numeric" autocomplete="postal-code" maxlength="6" name="pin"></label><p class="pk-n"><b>0</b> keys</p></form></figure><figure class="pk-ph"><figcaption class="pk-cap"><b>After</b> PIN code first</figcaption><form class="pk-f pk-look"><div class="pk-pc"><label>PIN code<input inputmode="numeric" autocomplete="postal-code" maxlength="6" name="pin"></label><button type="submit" class="pk-find">Find</button></div><label>House / flat<input autocomplete="address-line1" name="street"></label><label>Area<input autocomplete="address-line2" name="area"></label><label>City<input autocomplete="address-level2" name="city"></label><p class="pk-n"><b>0</b> keys <span class="pk-m" role="status"></span></p></form></figure></div><button type="button" class="pk-at" data-demo>Auto-type both</button>`,
c:`.s{flex-direction:column;gap:6px;--hi:#c9f24a}.pk-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.pk-ph{display:grid;gap:4px}.pk-cap{font-size:11px;color:var(--mute)}.pk-cap b{color:var(--ink);font-size:12px}
.pk-f{height:150px;padding:8px;border-radius:14px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:4px}
.pk-f label{display:grid;gap:1px;font-size:8px;color:var(--mute)}.pk-f input{width:100%;height:19px;padding:0 6px;border-radius:6px;border:1px solid var(--line);background:#0e1330;font-size:9.5px;transition:border-color .2s,background .2s}
.pk-f input.pk-auto{border-color:var(--hi);background:#c9f24a14}.pk-pc{display:flex;align-items:end;gap:4px}.pk-pc label{flex:1}.pk-find{height:19px;padding:0 8px;border-radius:6px;font-size:9px;background:var(--hi);color:#11160a;border:0;font-weight:700}
.pk-n{margin-top:auto;font-size:9.5px;color:var(--mute)}.pk-n b{font-size:13px;color:var(--ink);font-variant-numeric:tabular-nums}.pk-m{display:block;font-size:8px}`,
j:({$,$$,still})=>{/* a tiny stand-in for a real postal lookup service */
const PINS={'110001':['Connaught Place','New Delhi'],'400001':['Fort','Mumbai']};
const forms=$$('.pk-f');forms.forEach(f=>{f.k=0;f.show=()=>f.querySelector('.pk-n b').textContent=f.k;
f.addEventListener('input',e=>{if(!e.isTrusted)return;f.k+=e.inputType==='insertText'?(e.data||'').length||1:1;f.show()})});
const look=forms[1],msg=look.querySelector('.pk-m'),F=n=>look.elements[n];
const lookup=()=>{const hit=PINS[F('pin').value];['area','city'].forEach(n=>F(n).classList.toggle('pk-auto',!!hit));
if(hit){F('area').value=hit[0];F('city').value=hit[1];msg.textContent='Found. Check it, edit if needed.'}else{if(F('pin').value.length===6)['area','city'].forEach(n=>F(n).value='');msg.textContent=F('pin').value.length===6?'No match. Fill in below.':''}};
look.onsubmit=e=>{e.preventDefault();look.k++;look.show();lookup()};
F('pin').addEventListener('input',()=>{if(F('pin').value.length===6)lookup()});
forms[0].onsubmit=e=>e.preventDefault();
/* demo only: type the same address into both forms, one key at a time */
let timer;$('.pk-at').onclick=()=>{clearInterval(timer);forms.forEach(f=>{f.reset();f.k=0;f.show();f.querySelectorAll('input').forEach(i=>i.classList.remove('pk-auto'))});msg.textContent='';
const jobs=[[forms[0],[['street','12 Connaught Place'],['city','New Delhi'],['pin','110001']]],[look,[['pin','110001'],['street','12']]]];
const steps=jobs.flatMap(([f,fields])=>fields.flatMap(([n,t])=>[...t].map(ch=>()=>{f.elements[n].value+=ch;f.k++;f.show();if(f===look&&n==='pin'&&f.elements.pin.value.length===6)lookup()})));
if(still){steps.forEach(s=>s());return}
const a=jobs[0][1].reduce((n,[,t])=>n+t.length,0),A=steps.slice(0,a),B=steps.slice(a);
timer=setInterval(()=>{const x=A.shift(),y=B.shift();x&&x();y&&y();if(!A.length&&!B.length)clearInterval(timer)},55)}}});

/* Uniform connectedness: a line turns four dots into one path. */
ui('uniform-connectedness',{h:`<div class="cn-g"><figure class="cn-ph"><figcaption class="cn-cap"><b>Before</b> loose dots</figcaption><div class="cn-scr"><p class="cn-t">Checkout</p><ol class="cn-st cn-loose" aria-label="Checkout steps"></ol><p class="cn-now" aria-live="polite"></p><p class="cn-n">Reads as 4 separate things</p></div></figure><figure class="cn-ph"><figcaption class="cn-cap"><b>After</b> joined by a line</figcaption><div class="cn-scr"><p class="cn-t">Checkout</p><ol class="cn-st cn-line" aria-label="Checkout steps"></ol><p class="cn-now" aria-live="polite"></p><p class="cn-n">Reads as one path</p></div></figure></div><div class="cn-k" data-demo><button type="button" class="cn-b">Back</button><button type="button" class="cn-f p">Next</button></div>`,
c:`.s{flex-direction:column;gap:6px;--hi:#c9f24a}.cn-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.cn-ph{display:grid;gap:4px}.cn-cap{font-size:11px;color:var(--mute)}.cn-cap b{color:var(--ink);font-size:12px}
.cn-scr{height:140px;padding:10px 8px;border-radius:14px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:12px}.cn-t{font-size:12px;font-weight:700}
.cn-st{position:relative;list-style:none;display:flex;--p:0}.cn-st li{flex:1;display:grid;justify-items:center;gap:4px;font-size:8.5px;color:var(--mute);position:relative;z-index:1}
.cn-st i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:700 9px/1 system-ui;font-style:normal;background:#ffffff14;color:var(--mute);transition:background .3s,color .3s,box-shadow .3s}
.cn-st li.done i{background:var(--hi);color:#11160a}.cn-st li[aria-current] i{background:var(--card);color:var(--hi);box-shadow:inset 0 0 0 2px var(--hi)}.cn-st li[aria-current],.cn-st li.done{color:var(--ink)}
.cn-loose li:nth-child(2){translate:-3px 6px}.cn-loose li:nth-child(3){translate:4px -3px}.cn-loose li:nth-child(4){translate:-2px 4px}
.cn-line::before,.cn-line::after{content:'';position:absolute;left:12.5%;top:9px;height:3px;border-radius:2px}.cn-line::before{right:12.5%;background:#ffffff1f}.cn-line::after{width:calc(75% * var(--p));background:var(--hi);transition:width .4s cubic-bezier(.2,.8,.2,1)}
.cn-now{font-size:9.5px}.cn-n{margin-top:auto;font-size:9.5px;color:var(--mute)}.cn-k{display:flex;gap:8px}.cn-k button{padding:5px 14px;font-size:12px}`,
j:({$,$$})=>{const names=['Cart','Ship','Pay','Done'];let k=1;
$$('.cn-st').forEach(ol=>names.forEach((t,n)=>{const li=document.createElement('li'),i=document.createElement('i');i.textContent=n+1;li.append(i,t);ol.append(li)}));
const show=()=>{$$('.cn-st').forEach(ol=>{ol.style.setProperty('--p',k/3);[...ol.children].forEach((li,n)=>{li.classList.toggle('done',n<k);n===k?li.setAttribute('aria-current','step'):li.removeAttribute('aria-current');li.querySelector('i').textContent=n<k?'✓':n+1})});
$$('.cn-now').forEach(p=>p.textContent=`Step ${k+1} of 4 · ${names[k]}`);$('.cn-b').disabled=k===0;$('.cn-f').disabled=k===3};
$('.cn-b').onclick=()=>{k=Math.max(0,k-1);show()};$('.cn-f').onclick=()=>{k=Math.min(3,k+1);show()};show()}});

/* Choice overload: the jam study. Pick one and add it to the cart in each version. */
ui('choice-overload',{h:`<div class="co-g"><figure class="co-ph" data-n="24" data-v="3"><figcaption class="co-cap"><b>Before</b> 24 jams</figcaption><div class="co-scr"><fieldset class="co-sw"><legend>Pick a jam, 24 flavours</legend></fieldset><p class="co-pk">Pick one</p><button type="button" class="co-add" disabled>Add to cart</button></div><div class="co-bar"><i></i></div><p class="co-n"></p></figure><figure class="co-ph" data-n="6" data-v="30"><figcaption class="co-cap"><b>After</b> 6 jams</figcaption><div class="co-scr"><fieldset class="co-sw co-few"><legend>Pick a jam, 6 flavours</legend></fieldset><p class="co-pk">Pick one</p><button type="button" class="co-add" disabled>Add to cart</button></div><div class="co-bar"><i></i></div><p class="co-n"></p></figure></div><p class="co-src">Bars: of shoppers who stopped at the table, the share who bought (Iyengar &amp; Lepper, 2000). Later studies vary a lot.</p>`,
c:`.s{flex-direction:column;gap:5px;--hi:#c9f24a}.co-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:92%}.co-ph{display:grid;gap:4px}.co-cap{font-size:11px;color:var(--mute)}.co-cap b{color:var(--ink);font-size:12px}
.co-scr{height:118px;padding:8px;border-radius:14px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:5px}
.co-sw{border:0;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;justify-items:center}.co-sw legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.co-few{grid-template-columns:repeat(3,1fr);gap:6px}
.co-sw input{appearance:none;margin:0;width:13px;height:13px;border-radius:50%;background:var(--c);box-shadow:inset 0 -2px 0 #0000002e;cursor:pointer;transition:box-shadow .15s,scale .15s}.co-few input{width:22px;height:22px}
.co-sw input:checked{box-shadow:0 0 0 2px var(--card),0 0 0 3.5px var(--hi);scale:1.08}.co-sw input:focus-visible{outline:2px solid var(--sky);outline-offset:3px}
.co-pk{margin-top:auto;font-size:9px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.co-add{padding:5px 0;border-radius:8px;font-size:9.5px;font-weight:700;background:var(--hi);color:#11160a;border:0;transition:opacity .2s}.co-add:disabled{opacity:.35;cursor:default}
.co-bar{height:5px;border-radius:3px;background:#ffffff14;overflow:hidden}.co-bar i{display:block;height:100%;width:var(--v);background:var(--sky);border-radius:3px;transform-origin:left;animation:co-grow .7s .2s cubic-bezier(.2,.8,.2,1) both}@keyframes co-grow{from{transform:scaleX(0)}}
.co-n{font-size:9.5px;color:var(--mute)}.co-n b{color:var(--ink)}.co-src{width:92%;font-size:8.5px;color:var(--mute);text-align:center}`,
j:({$$})=>{const jams=['Strawberry','Apricot','Blueberry','Orange','Raspberry','Peach','Blackberry','Plum','Cherry','Fig','Mango','Guava','Lemon','Lime','Grape','Pineapple','Rhubarb','Gooseberry','Quince','Cranberry','Pear','Apple','Kiwi','Passion fruit'];
$$('.co-ph').forEach((f,k)=>{const n=+f.dataset.n,sw=f.querySelector('.co-sw'),pk=f.querySelector('.co-pk'),add=f.querySelector('.co-add');
jams.slice(0,n).forEach((t,i)=>{const r=document.createElement('input');r.type='radio';r.name='co-'+k;r.value=t;r.setAttribute('aria-label',t);r.style.setProperty('--c',`hsl(${(i*360/n+350)%360} 75% ${i%2?52:62}%)`);sw.append(r)});
sw.onchange=e=>{pk.textContent=e.target.value;add.disabled=false;add.textContent='Add to cart'};
add.onclick=()=>{add.textContent='Added ✓'};
f.querySelector('.co-bar i').style.setProperty('--v',f.dataset.v+'%');{const b=document.createElement('b');b.textContent=f.dataset.v+'%';f.querySelector('.co-n').replaceChildren(b,' bought')}})}});

/* Ask the cheap questions first and the personal one last (reel: heyyaliweb, Dec 8 2026).
   The rows move to their new order; with reduced motion they simply swap. */
ui('easy-questions-first',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="eq"><p class="eh">Ask in this order</p><ol class="rows" aria-label="Question order"><li class="r" data-k="need"><span class="n" aria-hidden="true"></span><span class="t">What do you need?</span><span class="cost tap">1 tap</span></li><li class="r" data-k="size"><span class="n" aria-hidden="true"></span><span class="t">How big is it?</span><span class="cost tap">1 tap</span></li><li class="r" data-k="phone"><span class="n" aria-hidden="true"></span><span class="t">Your WhatsApp number</span><span class="cost type">Type 10+ digits</span></li></ol><p class="note" role="status"></p></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.eq{width:min(260px,90%);display:grid;gap:8px;margin-top:14px}.eh{font-size:13px;font-weight:750}
.rows{list-style:none;position:relative;height:120px}.r{position:absolute;left:0;right:0;top:0;height:34px;display:flex;align-items:center;gap:8px;padding:0 10px;border-radius:11px;background:var(--card);border:1px solid var(--line);font-size:11.5px;transform:translateY(calc(var(--i)*40px));transition:transform .4s cubic-bezier(.2,.8,.2,1),border-color .2s}
.n{width:18px;height:18px;flex:none;border-radius:6px;display:grid;place-items:center;background:var(--ink);color:#0e1330;font-size:10px;font-weight:750}.t{flex:1;font-weight:600}
.cost{padding:1px 7px;border-radius:999px;font-size:9.5px;font-weight:650;border:1px solid currentColor}.tap{color:var(--ok)}.type{color:var(--warm)}
.first{border-color:var(--warm)}.note{min-height:28px;font-size:10.5px;line-height:1.35;color:var(--mute)}`,
j:({s,$,$$})=>{
  const order={after:['need','size','phone'],before:['phone','need','size']};
  const draw=()=>{const b=s.classList.contains('before'),o=b?order.before:order.after,ol=$('.rows');
    const rows=o.map(k=>ol.querySelector(`[data-k=${k}]`));rows.forEach((r,i)=>{r.style.setProperty('--i',i);r.querySelector('.n').textContent=i+1;r.classList.toggle('first',b&&i===0)});
    ol.append(...rows); /* keep the DOM order the same as the visual order for screen readers */
    $('.note').textContent=b?'The first screen asks for a phone number before people have said what they want.':'Two easy taps first. By the time the number comes up, people have already started.'};
  draw();
  $$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
}});
