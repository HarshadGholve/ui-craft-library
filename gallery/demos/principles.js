ui('fitts-law',{h:`<div><small>Before</small><button style="padding:1px 5px;font-size:10px">Pay</button></div><div><small>After</small><button class="p" style="padding:18px 34px">Pay now</button></div>`,c:`div{display:grid;gap:12px;justify-items:center;width:45%}button:active{scale:.95}`});

ui('hick-law',{h:`<div><section></section><button>Show fewer / more</button></div>`,c:`div{display:grid;gap:14px;justify-items:center}section{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:260px}span{padding:6px 10px;border-radius:8px;background:var(--card);border:1px solid var(--line);font-size:12px}`,
j:({$})=>{let few=false;const all=['Edit','Copy','Share','Archive','Export','Print','Tag','Move','Pin','Mute','Merge','Delete'],draw=()=>$('section').innerHTML=(few?['Edit','Share','More…']:all).map(t=>`<span>${t}</span>`).join('');draw();$('button').onclick=()=>{few=!few;draw()}}});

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
em{position:absolute;right:-2px;top:-2px;min-width:14px;height:14px;border-radius:7px;background:var(--warm);color:#fff;font:700 9px/14px system-ui;font-style:normal;text-align:center;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}.cart.has em{transform:scale(1)}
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
