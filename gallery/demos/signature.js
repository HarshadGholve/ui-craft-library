/* Original implementation: the panel is a clip-path polygon whose rows start at staggered times, which gives the bowed liquid edge.
   Real forms: the form under the panel is made inert, so keyboard and screen reader users only reach the visible one. */
ui('liquid-auth-swap',{h:`<div class="w">
<form class="l" inert><h2>Create account</h2><label class="vh" for="su-e">Email</label><input id="su-e" type="email" placeholder="Email" autocomplete="email"><label class="vh" for="su-p">Password</label><input id="su-p" type="password" placeholder="Password" autocomplete="new-password"><button class="go-btn">Create account</button></form>
<form class="r"><h2>Sign in</h2><label class="vh" for="si-e">Email</label><input id="si-e" type="email" placeholder="Email" autocomplete="email"><label class="vh" for="si-p">Password</label><input id="si-p" type="password" placeholder="Password" autocomplete="current-password"><button class="go-btn">Sign in</button></form>
<div class="k" aria-hidden="true"></div>
<div class="t"><b>New here?</b><button type="button" class="sw">Create account →</button></div>
</div>`,
c:`.w{position:relative;width:min(440px,94%);height:190px;border-radius:18px;overflow:hidden;background:#f3f5ff;color:#1b2250}
form{position:absolute;top:0;bottom:0;width:50%;padding:18px 22px;display:grid;gap:8px;align-content:center}
.l{left:0}.r{right:0}
h2{font-size:15px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
input{height:28px;border-radius:8px;border:1px solid #d5dbf3;background:#fff;padding:0 10px;font-size:12px;color:#1b2250}
.go-btn{height:30px;padding:0;border-radius:15px;border:0;background:var(--a);color:#fff;font-size:12px}
.k{position:absolute;inset:0;background:linear-gradient(135deg,#6656ec,#2453d6 60%,#1a6fb0)}
.t{position:absolute;top:0;bottom:0;width:50%;left:0;display:grid;place-content:center;justify-items:center;gap:12px;text-align:center;color:#fff;transition:left .9s cubic-bezier(.7,0,.2,1),opacity .2s}
.t b{font-size:19px}
.t button{background:#fff2;border-color:#fff8;color:#fff;font-size:12px}`,
j:({$,$$,still})=>{
  const k=$('.k'),t=$('.t'),sw=$('.sw'),[left,right]=$$('form'),N=14;
  let covered='left',busy=false; /* which form the panel covers */
  $$('form').forEach(f=>f.onsubmit=e=>e.preventDefault()); /* demo only: wire this to your auth */
  const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  /* lead and trail are 0..1 positions of the panel's two edges, per row */
  const draw=(f,dir)=>{const A=[],B=[];for(let i=0;i<=N;i++){const y=i/N,o=Math.sin(Math.PI*y)*.18;const lead=ease(Math.max(0,Math.min(1,(f-(.18-o))/.62))),trail=ease(Math.max(0,Math.min(1,(f-(.38-o))/.62)));const l=dir>0?trail*50:(1-lead)*50,r=dir>0?50+lead*50:100-trail*50;A.push(`${l}% ${y*100}%`);B.unshift(`${r}% ${y*100}%`)}k.style.clipPath=`polygon(${A.concat(B)})`};
  draw(0,1); /* the panel starts over the left half, the Create account form */
  sw.onclick=()=>{
    if(busy)return;busy=true;
    const dir=covered==='left'?1:-1;covered=covered==='left'?'right':'left';
    t.style.left=covered==='right'?'50%':'0';t.style.opacity=0;
    const shown=covered==='right'?left:right,hidden=covered==='right'?right:left;
    hidden.toggleAttribute('inert',true);
    const t0=performance.now(),T=still?1:900;
    const step=n=>{const f=Math.max(0,Math.min(1,(n-t0)/T));draw(f,dir);
      if(f<1)return requestAnimationFrame(step);
      busy=false;shown.toggleAttribute('inert',false);t.style.opacity=1;
      t.querySelector('b').textContent=covered==='right'?'Welcome back':'New here?';
      sw.textContent=covered==='right'?'← Sign in':'Create account →';
      shown.querySelector('input').focus({preventScroll:true});
    };
    requestAnimationFrame(step);
  }}});

ui('stretch-pill',{h:`<nav><i></i>${['⌂ Home','▤ Invoices','◔ Reports','⚙ Settings'].map(t=>`<button>${t}</button>`).join('')}</nav>`,c:`nav{position:relative;width:180px;height:184px;background:var(--card);border-radius:16px;padding:8px}button{display:block;position:relative;width:100%;height:42px;background:none;border:0;text-align:left}i{position:absolute;left:8px;right:8px;top:8px;bottom:134px;border-radius:10px;background:linear-gradient(90deg,var(--a),var(--sky))}`,
j:({$,$$})=>{const p=$('i');let cur=0;const fast='.36s cubic-bezier(.22,1,.36,1)',slow='.55s cubic-bezier(.65,0,.35,1)';$$('button').forEach((b,i,a)=>b.onclick=()=>{const down=i>cur;cur=i;p.style.transition=`top ${down?slow:fast},bottom ${down?fast:slow}`;p.style.top=8+i*42+'px';p.style.bottom=8+(a.length-1-i)*42+'px'})}});

ui('glass-kpi',{h:`<div class="card"><small>Monthly revenue <span>● Live</span></small><b>₹4,87,850</b><em>▲ 5.7%</em><svg viewBox="0 0 200 50" preserveAspectRatio="none"><path pathLength="1" d="M0 44L22 38L44 40L66 30L88 33L110 22L132 26L154 14L176 17L200 4"/></svg></div><button class="rp" data-demo aria-label="Replay animation">↻</button>`,
c:`.s{background:radial-gradient(circle at 20% 20%,#1d4ed8aa,transparent 60%),radial-gradient(circle at 90% 90%,#0e7490aa,transparent 55%),#061030}.card{width:240px;text-align:left;display:grid;gap:6px;padding:18px;border-radius:18px;background:#ffffff0f;border:1px solid #ffffff22;backdrop-filter:blur(12px)}b{font-size:30px}em{color:var(--ok);font-style:normal;font-size:12px}small{display:flex;justify-content:space-between}span{color:var(--ok);animation:b 1.6s infinite}@keyframes b{50%{opacity:.35}}svg{width:100%;height:46px;stroke:var(--sky)}path{stroke-dasharray:1}.go path{animation:d 1.2s ease-out}@keyframes d{from{stroke-dashoffset:1}}`,
j:({$})=>{const c=$('.card');replay(c);$('.rp').onclick=()=>replay(c)}});

ui('bar-chart',{h:`<div class="card" role="img" aria-label="Bar chart">${[45,70,55,90,65,100].map((h,i)=>`<i style="height:${h}%;animation-delay:${i*70}ms;background:${['#38bdf8','#7c6cff','#ff6b9d'][i%3]}"></i>`).join('')}</div><button class="rp" data-demo aria-label="Replay animation">↻</button>`,c:`.card{display:flex;gap:10px;align-items:flex-end;height:140px;background:none;border:0}i{width:20px;border-radius:7px 7px 3px 3px;transform-origin:bottom}.go i{animation:g .5s cubic-bezier(.3,1.5,.5,1) backwards}@keyframes g{from{transform:scaleY(0)}}`,
j:({$})=>{const c=$('.card');replay(c);$('.rp').onclick=()=>replay(c)}});

ui('dark-mode-wipe',{h:`<div class="o"><b>Good evening</b><p>Your dashboard</p></div><div class="n"><b>Good evening</b><p>Your dashboard</p></div><button aria-label="Switch theme">◐</button>`,c:`.o,.n{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font-size:20px;background:#f4f6ff;color:#1b2250}.n{background:#0a0d1f;color:#eef1ff;clip-path:circle(0 at calc(100% - 34px) 34px);transition:clip-path .6s cubic-bezier(.6,0,.2,1)}.on .n{clip-path:circle(150% at calc(100% - 34px) 34px)}button{position:absolute;top:14px;right:14px;width:40px;height:40px;padding:0;border-radius:50%;background:var(--a);color:#fff}`,
j:({s,$})=>$('button').onclick=()=>s.classList.toggle('on')});

ui('number-odometer',{h:`<div class="card" role="img"></div><button class="rp" data-demo>New number</button>`,c:`.card{display:flex;font:700 40px/1.2 ui-monospace,monospace;height:52px;overflow:hidden;padding:0}span{display:block;transition:transform .9s cubic-bezier(.25,1,.3,1)}i{display:block;font-style:normal;height:48px}`,
j:({$})=>{const b=$('.card');let v=48785;
const H=48/* digit height in px: must match the height of i in the CSS */,PRE='₹'/* sample prefix */;
const make=()=>{b.innerHTML=PRE+String(v).split('').map(()=>`<span>${[0,1,2,3,4,5,6,7,8,9].map(n=>`<i>${n}</i>`).join('')}</span>`).join('')};
const set=()=>{if(b.querySelectorAll('span').length!==String(v).length)make();b.setAttribute('aria-label',PRE+v.toLocaleString('en-IN'));[...b.querySelectorAll('span')].forEach((s,i)=>{s.style.transitionDelay=i*50+'ms';s.style.transform=`translateY(${-H*String(v)[i]}px)`})};
make();set();$('.rp').onclick=()=>{v=10000+Math.floor(Math.random()*89999);set()}}});

ui('text-decode',{h:`<h2 class="card">Build things that feel alive</h2><button class="rp" data-demo aria-label="Replay animation">↻</button>`,c:`.card{font:700 19px ui-monospace,monospace;max-width:92%}`,
j:({$,still})=>{const b=$('.card'),txt=b.textContent,g='!<>-_/[]{}=+*^?#0123456789';let id;const run=()=>{clearInterval(id);if(still)return;let f=0;id=setInterval(()=>{f+=.8;b.textContent=[...txt].map((c,i)=>i<f||c===' '?c:g[Math.random()*g.length|0]).join('');if(f>=txt.length)clearInterval(id)},30)};b.setAttribute('aria-label',txt);$('.rp').onclick=run;run()}});

ui('reveal-with-masks',{h:`<div class="card"><span><b>Designed to move.</b></span><span><b>Built to last.</b></span><i></i></div><button class="rp" data-demo aria-label="Replay animation">↻</button>`,c:`.card{display:grid;gap:4px;justify-items:center;font-size:24px}span{display:block;overflow:hidden;padding:2px}b{display:block}i{width:150px;height:60px;border-radius:12px;background:linear-gradient(120deg,var(--a),var(--b),var(--warm));margin-top:8px}.go b{animation:u .7s cubic-bezier(.2,.9,.2,1) backwards}.go span+span b{animation-delay:.12s}.go i{animation:w .7s .25s cubic-bezier(.7,0,.2,1) backwards}@keyframes u{from{transform:translateY(110%)}}@keyframes w{from{clip-path:inset(0 100% 0 0 round 12px)}to{clip-path:inset(0 0 0 0 round 12px)}}`,
j:({$})=>{const c=$('.card');replay(c);$('.rp').onclick=()=>replay(c)}});

ui('expand-same-element',{h:`<button aria-expanded="false"><i></i><b>Solar project</b><small>Tap to open. 12 panels, payment due.</small></button>`,c:`button{position:absolute;width:170px;height:74px;left:calc(50% - 85px);top:calc(50% - 37px);overflow:hidden;text-align:left;display:block;padding:14px;border-radius:16px;transition:.4s cubic-bezier(.5,0,.15,1)}i{display:block;height:0;border-radius:10px;background:linear-gradient(135deg,var(--warm),var(--b));transition:.4s}b{display:block}small{display:block;margin-top:6px}[aria-expanded=true]{width:calc(100% - 24px);height:calc(100% - 24px);left:12px;top:12px}[aria-expanded=true] i{height:96px;margin-bottom:12px}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}});

ui('icon-crossfade',{h:`<button aria-label="Swap icon"><span>☀️</span><span>🌙</span></button>`,c:`button{position:relative;width:88px;height:88px;border-radius:24px;font-size:38px;padding:0}span{position:absolute;inset:0;display:grid;place-items:center;transition:.2s}span+span,.on span{opacity:0;filter:blur(8px);scale:.6}.on span+span{opacity:1;filter:none;scale:1}`,
j:({$})=>$('button').onclick=e=>e.currentTarget.classList.toggle('on')});

ui('rubber-band',{h:`<div class="w"><ul>${['Pull me','down or up','past the edge','and let go'].map(t=>`<li>${t}</li>`).join('')}</ul></div>`,c:`.w{width:200px;height:170px;overflow:hidden;border-radius:14px;border:1px solid var(--line);touch-action:none;cursor:grab}ul{list-style:none;padding:6px}li{padding:11px;margin-bottom:6px;border-radius:9px;background:var(--card)}`,
j:({$})=>{const w=$('.w'),u=$('ul');let y=null,pos=0,at=0;const min=()=>Math.min(0,170-u.offsetHeight);w.onpointerdown=e=>{y=e.clientY;at=pos;u.style.transition='none';w.setPointerCapture(e.pointerId)};w.onpointermove=e=>{if(y===null)return;let p=at+e.clientY-y;const lim=Math.max(min(),Math.min(0,p)),over=p-lim;pos=lim+over/(1+Math.abs(over)/60);u.style.transform=`translateY(${pos}px)`};w.onpointerup=w.onpointercancel=()=>{y=null;pos=Math.max(min(),Math.min(0,pos));u.style.transition='transform .45s cubic-bezier(.2,1.4,.4,1)';u.style.transform=`translateY(${pos}px)`}}});

/* Original implementation of a pull-cord lamp sign-in, after code_and_craft.dev's "Atelier Pendant".
   The cord is a real button (Enter and Space work); a labelled Light button in the corner does the same job
   for people who never find the cord. The form stays readable with the lamp off: the light only adds warmth. */
ui('pull-cord-lamp',{h:`<div class="room" data-lit="false">
<div class="pool" aria-hidden="true"></div>
<div class="rig">
<i class="wire" aria-hidden="true"></i>
<div class="cone" aria-hidden="true"></div>
<svg class="shade" viewBox="0 0 120 48" aria-hidden="true"><rect class="collar" x="53" y="0" width="14" height="10" rx="2"/><path class="dome" d="M12 43 C18 20 38 10 60 10 C82 10 102 20 108 43 Z"/><ellipse class="bulb" cx="60" cy="43" rx="28" ry="4.5"/></svg>
<button type="button" class="cord" aria-pressed="false" aria-label="Lamp cord"><i></i><b></b></button>
</div>
<form class="plate" novalidate aria-labelledby="pl-t">
<h3 id="pl-t">Sign in</h3>
<label class="vh" for="pl-e">Email</label><input id="pl-e" type="email" autocomplete="username" placeholder="Email">
<label class="vh" for="pl-p">Password</label><input id="pl-p" type="password" autocomplete="current-password" placeholder="Password">
<button class="go-btn">Sign in</button>
</form>
<div class="hud-l"><button type="button" class="lt" aria-pressed="false">Light</button></div>
<div class="hud-r"><button type="button" class="snd" role="switch" aria-checked="false">Sound</button>
<label class="wm"><span class="vh">Warmth</span><input type="range" min="2200" max="4000" step="100" value="2700"><output>2700K</output></label></div>
</div>`,
c:`.room{--wall:#0e0c0a;--plate:#1a1714;--well:#110f0d;--ink:#f3eee6;--mute:#aaa397;--brass:#e3c58f;--glow:rgb(255,167,87);position:relative;width:min(600px,96%);height:210px;border-radius:18px;overflow:hidden;background:radial-gradient(120% 90% at 50% 0,#1c1916,var(--wall));color:var(--ink)}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.pool{position:absolute;inset:0;background:radial-gradient(42% 60% at 50% 92%,color-mix(in srgb,var(--glow) 15%,transparent),transparent 72%);opacity:0;transition:opacity .45s ease}
.rig{position:absolute;left:50%;top:0;width:0;height:0;z-index:1}
.wire{position:absolute;left:-1px;top:0;width:2px;height:14px;background:#3d362e}
.shade{position:absolute;top:12px;left:-40px;width:80px;height:32px;overflow:visible}
.dome{fill:#26221e;stroke:#ffffff1a;stroke-width:1}
.collar{fill:#b89a66;stroke:none}
.bulb{fill:#3a332a;stroke:none;transition:fill .3s ease}
.cone{position:absolute;top:40px;left:-175px;width:350px;height:200px;background:radial-gradient(60% 100% at 50% 0,color-mix(in srgb,var(--glow) 32%,transparent),transparent 78%);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);opacity:0;transition:opacity .45s ease;pointer-events:none}
.cord{position:absolute;top:41px;left:-14px;width:28px;height:30px;padding:0;border:0;border-radius:8px;background:none;cursor:grab}
.cord i,.cord b{position:absolute;left:50%;display:block}
.cord i{top:0;width:1.5px;height:15px;margin-left:-.75px;background:#7a7063}
.cord b{top:14px;width:8px;height:12px;margin-left:-4px;border-radius:3px;background:var(--brass)}
.cord:active i,.cord:active b{transform:translateY(6px)}
.cord.tug i,.cord.tug b{animation:tug .32s cubic-bezier(.22,1,.36,1)}
@keyframes tug{40%{transform:translateY(7px)}}
.plate{position:absolute;left:50%;top:74px;z-index:2;transform:translateX(-50%);width:208px;padding:11px 13px;display:grid;gap:6px;border-radius:14px;background:var(--plate);border:1px solid #ffffff14;box-shadow:0 18px 40px -16px #000c;transition:border-color .45s ease,box-shadow .45s ease}
.plate h3{font:400 17px/1.1 Georgia,'Times New Roman',serif;color:var(--ink)}
.plate input{height:23px;padding:0 9px;border-radius:7px;border:1px solid #ffffff1c;background:var(--well);color:var(--ink);font-size:11.5px;outline:none}
.plate input::placeholder{color:var(--mute)}
.plate input:focus{border-color:var(--brass)}
.go-btn{height:25px;padding:0;border:0;border-radius:7px;background:var(--brass);color:#1a150e;font-size:12px;font-weight:600}
.hud-l,.hud-r{position:absolute;top:10px;display:grid;gap:6px;font:10.5px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--mute)}
.hud-l{left:12px;justify-items:start}.hud-r{right:12px;justify-items:end}
.lt,.snd{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;background:#1f1b17;border:1px solid #ffffff1f;color:var(--ink);font:inherit}
.lt::before,.snd::before{content:'';width:6px;height:6px;border-radius:50%;background:#5a5247;transition:background .3s ease,box-shadow .3s ease}
.lt[aria-pressed=true]::before,.snd[aria-checked=true]::before{background:var(--brass);box-shadow:0 0 6px var(--brass)}
.wm{display:flex;align-items:center;gap:6px}
.wm input{width:64px;accent-color:var(--brass)}
.wm output{min-width:38px;text-align:right;color:var(--mute)}
.room[data-lit=true] .cone,.room[data-lit=true] .pool{opacity:1}
.room[data-lit=true] .bulb{fill:var(--glow)}
.room[data-lit=true] .plate{border-color:color-mix(in srgb,var(--glow) 38%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--glow) 34%,transparent),0 22px 48px -18px #000e,0 -12px 40px -22px color-mix(in srgb,var(--glow) 45%,transparent)}`,
j:({$,still})=>{
  const room=$('.room'),rig=$('.rig'),cord=$('.cord'),lt=$('.lt'),snd=$('.snd'),wm=$('.wm input'),out=$('.wm output');
  $('.plate').onsubmit=e=>e.preventDefault(); /* demo only: wire this to your auth */
  /* kelvin to rgb, after Tanner Helland's curve fit of blackbody colours (good from 1000K to 40000K) */
  const kelvin=k=>{const t=k/100,c=v=>Math.round(Math.max(0,Math.min(255,v)));
    return `rgb(${c(t<=66?255:329.7*Math.pow(t-60,-.1332))},${c(t<=66?99.47*Math.log(t)-161.12:288.12*Math.pow(t-60,-.0755))},${c(t>=66?255:t<=19?0:138.52*Math.log(t-10)-305.04)})`};
  const warm=()=>{room.style.setProperty('--glow',kelvin(+wm.value));out.textContent=wm.value+'K';wm.setAttribute('aria-valuetext',wm.value+' kelvin')};
  wm.oninput=warm;warm();
  /* sound is off until the person turns it on; the AudioContext is made inside that click (autoplay rules) */
  let ac=null;
  const click=on=>{if(snd.getAttribute('aria-checked')!=='true'||!ac)return;
    const len=.045,buf=ac.createBuffer(1,Math.round(ac.sampleRate*len),ac.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4); /* a short burst of fading noise */
    const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
    src.buffer=buf;f.type='bandpass';f.frequency.value=on?2600:1800;f.Q.value=2.5;g.gain.value=.22;
    src.connect(f).connect(g).connect(ac.destination);src.start()};
  /* a pull sets the lamp swinging: a damped spring that settles in about 1.5s */
  let raf=0;
  const swing=()=>{if(still)return;cancelAnimationFrame(raf);const t0=performance.now();
    const step=n=>{const t=(n-t0)/1000,a=3*Math.exp(-3*t)*Math.sin(t*9);rig.style.transform=`rotate(${a.toFixed(2)}deg)`;
      if(t<1.5)raf=requestAnimationFrame(step);else rig.style.transform=''};
    raf=requestAnimationFrame(step)};
  const set=lit=>{room.dataset.lit=lit;cord.setAttribute('aria-pressed',lit);lt.setAttribute('aria-pressed',lit);click(lit)};
  cord.onclick=()=>{set(room.dataset.lit!=='true');swing();if(!still)replay(cord,'tug')};
  lt.onclick=()=>set(room.dataset.lit!=='true');
  snd.onclick=()=>{const on=snd.getAttribute('aria-checked')!=='true';snd.setAttribute('aria-checked',on);
    if(on){ac=ac||new AudioContext();ac.resume()}};
}});

/* Stripe wipe (from the opening edit of the li.on.ai "9 UI tricks" reel). Original code: bars fall in at
   staggered times, the views swap at full cover, then the bars pull away. Reduced motion: a 150ms crossfade. */
ui('stripe-wipe', {
  h: `<div class="sw"><section class="sw-v on"><small>01</small><b>Field notes</b><span>A feeder camera, a year of visits</span></section><section class="sw-v" hidden><small>02</small><b>Night shift</b><span>Infrared, 4K at dawn</span></section><div class="sw-bars" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i};--l:${[1, .86, .95, .78, 1, .9, .82, 1, .88, .97, .8, .92][i]}"${i === 7 ? ' class="acc"' : ''}></i>`).join('')}</div></div><button type="button" class="rp p" data-demo>Next</button>`,
  c: `.sw{position:relative;width:250px;height:160px;border-radius:14px;overflow:hidden;background:#11152b}
.sw-v{position:absolute;inset:0;display:grid;align-content:end;gap:2px;padding:16px;background:radial-gradient(90% 70% at 85% 0%,#2c3560,#11152b)}
.sw-v[hidden]{display:none}
.sw-v+.sw-v{background:radial-gradient(90% 70% at 15% 0%,#3b2b4f,#11152b)}
.sw-v small{color:#a6aecf;font-size:11px}.sw-v b{font-size:22px;letter-spacing:-.02em}.sw-v span{font-size:12px;color:#c5cbe6}
.sw-bars{position:absolute;inset:0;display:grid;grid-template-columns:repeat(12,1fr);pointer-events:none}
.sw-bars i{display:block;height:calc(var(--l) * 100% + 2px);background:#2a2f3f;transform:scaleY(0);transform-origin:top}
.sw-bars i:nth-child(odd){background:#3a4052}
.sw-bars i.acc{background:#c9825a}`,
  j: ({ $, $$, still }) => {
    const views = $$('.sw-v'), bars = $$('.sw-bars i');
    let cur = 0, busy = false;
    const swap = () => {
      views[cur].hidden = true; views[cur].classList.remove('on');
      cur = 1 - cur;
      views[cur].hidden = false; views[cur].classList.add('on');
    };
    $('.rp').addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      if (still || !bars[0].animate) {
        const out = views[cur];
        swap();
        views[cur].animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' });
        out.hidden = true;
        busy = false;
        return;
      }
      const ease = 'cubic-bezier(.77,0,.175,1)';
      const cover = bars.map((b, i) => b.animate([{ transform: 'scaleY(0)', transformOrigin: 'top' }, { transform: 'scaleY(1)', transformOrigin: 'top' }], { duration: 380, delay: i * 25, easing: ease, fill: 'forwards' }));
      await Promise.all(cover.map((a) => a.finished));
      swap();
      const off = bars.map((b, i) => b.animate([{ transform: 'scaleY(1)', transformOrigin: 'bottom' }, { transform: 'scaleY(0)', transformOrigin: 'bottom' }], { duration: 380, delay: i * 25, easing: ease, fill: 'forwards' }));
      await Promise.all(off.map((a) => a.finished));
      cover.concat(off).forEach((a) => a.cancel());
      busy = false;
    });
  },
});

/* From mangoblogger.website, "20 UI effects" (Dec 2026). Original code written from the frames. */

ui('collapsing-header', {
  h: `<div class="ch"><div class="ch-bar" aria-hidden="true">Lakeside loop</div><div class="ch-sc" tabindex="0" aria-label="Trail details"><header class="ch-hero"><div class="ch-img"></div><h3 class="ch-h">Lakeside loop</h3></header><ul class="ch-body"><li><span>Distance</span><b>6.2 km</b></li><li><span>Climb</span><b>140 m</b></li><li><span>Time</span><b>1 h 50</b></li><li><span>Surface</span><b>Gravel</b></li><li><span>Best light</span><b>Morning</b></li></ul></div></div><small class="ch-hint" data-demo>Scroll the card</small>`,
  c: `.s{flex-direction:column;gap:6px}
.ch{position:relative;width:190px;height:190px;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#0d1124}
.ch-bar{position:absolute;inset:0 0 auto;z-index:2;height:34px;display:grid;place-items:center;background:#10142a;border-bottom:1px solid var(--line);font-size:12px;font-weight:650;opacity:var(--p,0)}
.ch-sc{height:100%;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.ch-hero{position:relative;height:110px;overflow:hidden}
.ch-img{position:absolute;inset:0;background:radial-gradient(60% 50% at 70% 30%,#ffd28a,transparent 70%),linear-gradient(170deg,#3b4fa8 0%,#7a5fc4 45%,#1d2a4f 100%);transform:translateY(calc(var(--y,0) * 1px)) scale(calc(1 + var(--p,0) * .18));filter:blur(calc(var(--p,0) * 4px));transform-origin:50% 100%}
.ch-h{position:absolute;left:12px;bottom:10px;padding:2px 8px;border-radius:7px;background:#0d1124cc;font-size:15px;opacity:calc(1 - var(--p,0))}
.ch-body{position:relative;list-style:none;padding:8px 12px 40px;background:#0d1124;display:grid;gap:6px}
.ch-body li{display:flex;justify-content:space-between;padding:7px 9px;border-radius:9px;background:var(--card);font-size:12px}
.ch-body span{color:var(--mute)}
.ch-hint{font-size:11px}`,
  j: ({ $, still }) => {
    const box = $('.ch'), sc = $('.ch-sc');
    const RANGE = 76; // pixels of scroll over which the hero collapses
    let busy = false;
    const paint = () => {
      busy = false;
      const y = Math.min(sc.scrollTop, 110), p = Math.min(y / RANGE, 1);
      box.style.setProperty('--p', still ? (p > 0.6 ? 1 : 0) : p.toFixed(3));
      box.style.setProperty('--y', still ? 0 : (y * 0.6).toFixed(1)); // hero moves at 0.4x the body speed
    };
    sc.addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  },
});

/* From uimunna, "Day / Night Toggle" (Dec 2026). Original code and artwork written from the frames. */

ui('eclipse-toggle', {
  h: `<div class="ec">
<div class="ec-scene" aria-hidden="true"><i class="ec-day"></i><i class="ec-night"></i><i class="ec-dim"></i></div>
<button type="button" class="ec-sw" role="switch" aria-checked="false" aria-labelledby="ec-l">
<svg class="ec-idle" viewBox="0 0 264 116" aria-hidden="true"><g class="ec-is"><circle cx="72" cy="58" r="6"/><path d="M72 45v-3M72 74v-3M59 58h-3M88 58h-3M62.8 48.8l-2.1-2.1M83.3 69.3l-2.1-2.1M62.8 67.2l-2.1 2.1M83.3 46.7l-2.1 2.1"/></g><path class="ec-im" d="M194 46.500a12.500 12.500 0 1 0 10.600 16.200a10.200 10.200 0 0 1-10.600-16.200z"/></svg>
<span class="ec-k"><span class="ec-glass"><span class="ec-ref"><span class="ec-move"><i class="ec-day"></i><i class="ec-night"></i><i class="ec-dim"></i></span></span></span>
<svg class="ec-g" viewBox="-50 -50 100 100" aria-hidden="true"><defs>
<radialGradient id="ec-c"><stop offset=".36" stop-color="#ffcf8a" stop-opacity=".75"/><stop offset=".55" stop-color="#ffb45e" stop-opacity=".22"/><stop offset="1" stop-color="#ffb45e" stop-opacity="0"/></radialGradient>
<radialGradient id="ec-b"><stop offset="0" stop-color="#fffdf8"/><stop offset=".22" stop-color="#fff3dc"/><stop offset=".45" stop-color="#ffd79a" stop-opacity=".5"/><stop offset="1" stop-color="#ffc070" stop-opacity="0"/></radialGradient>
<linearGradient id="ec-ink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4038"/><stop offset=".5" stop-color="#1f1915"/><stop offset="1" stop-color="#120e0b"/></linearGradient>
<mask id="ec-m" maskUnits="userSpaceOnUse" x="-30" y="-30" width="60" height="60"><rect x="-30" y="-30" width="60" height="60" fill="#fff"/><circle class="ec-bite" r="17.800" fill="#000"/></mask>
<filter id="ec-lens" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feImage class="ec-map" x="0" y="0" width="188" height="160" preserveAspectRatio="none" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="b"/><feDisplacementMap in="b" in2="m" scale="48" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<circle class="ec-glow" r="46" fill="url(#ec-c)"/>
<path class="ec-rays" d="M0-20v-7M0 20v7M-20 0h-7M20 0h7M-14.140-14.140l-4.950-4.950M14.140 14.140l4.950 4.950M-14.140 14.140l-4.950 4.950M14.140-14.140l4.950-4.950"/>
<g mask="url(#ec-m)"><circle class="ec-moon" r="19"/></g>
<circle class="ec-disc" fill="url(#ec-ink)"/>
<circle class="ec-gem" r="9" fill="url(#ec-b)"/></svg></span>
</button>
<p class="ec-l" id="ec-l">Night mode</p><p class="ec-tip" data-demo>Tap it, or drag the glass and hold the eclipse</p>
</div>`,
  c: `.ec{position:relative;width:100%;height:100%;overflow:hidden;background:#d9cbbd;--rim:255 255 255}
.ec-scene{position:absolute;left:50%;top:50%;width:1200px;height:420px;margin:-210px 0 0 -600px}
.ec-day,.ec-night,.ec-dim{position:absolute;inset:0;background-size:100% 100%}
.ec-day{background-image:var(--day)}
.ec-night{background-image:var(--night);background-color:#0c0a09;opacity:0}
.ec-dim{background:#050404;opacity:0}
.ec-sw{position:absolute;left:50%;top:50%;width:264px;height:116px;margin:-58px 0 0 -132px;padding:0;border:0;border-radius:58px;background:linear-gradient(180deg,rgb(255 255 255 / .1),rgb(255 255 255 / .04));backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);box-shadow:0 18px 40px -18px rgb(30 18 8 / .5),inset 0 2px 10px rgb(60 40 20 / .16);touch-action:pan-y}
.ec-sw:focus-visible{outline:3px solid #0a5fd6;outline-offset:4px;box-shadow:0 0 0 4px #fff}
/* the bright glass rim: a gradient border, cut out with a mask */
.ec-sw::before,.ec-glass::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(135deg,rgb(255 255 255 / .95),rgb(255 255 255 / .25) 32%,rgb(255 255 255 / .2) 62%,rgb(255 236 210 / .95));-webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);pointer-events:none}
.ec-idle{position:absolute;inset:0;width:100%;height:100%;stroke-width:1.8}
.ec-is{stroke:#efe4d6;opacity:0}
.ec-im{stroke:#4b4038}
.ec-k{position:absolute;left:8px;top:8px;width:128px;height:100px;cursor:grab;will-change:transform}
.ec-glass{position:absolute;inset:0;border-radius:50px;overflow:hidden;transition:scale .22s cubic-bezier(.3,.7,.4,1);box-shadow:0 10px 22px -8px rgb(20 12 6 / .55)}
.ec-sw:active .ec-glass{scale:.97 .94}
.ec-ref{position:absolute;left:-30px;top:-30px;width:188px;height:160px;filter:url(#ec-lens)}
.ec-move{position:absolute;left:-446px;top:-130px;width:1200px;height:420px;will-change:transform}
/* light caught inside the thick glass edge */
.ec-glass::before{content:'';position:absolute;inset:0;z-index:1;border-radius:inherit;box-shadow:inset 0 0 0 1.5px rgb(70 46 24 / .16),inset 0 0 12px rgb(255 255 255 / .24),inset 7px 8px 12px -8px rgb(255 255 255 / .85),inset -8px -9px 14px -8px rgb(255 214 160 / .75),inset 0 -3px 8px rgb(40 22 8 / .25)}
.ec-g{position:absolute;left:14px;top:0;width:100px;height:100px;overflow:visible;stroke:none}
.ec-rays{stroke-width:3.4;stroke-linecap:round;fill:none}
.ec-gem{opacity:0}
.ec-glow{opacity:0}
.ec-l,.ec-tip{position:absolute;left:0;right:0;text-align:center;color:#2b221a;transition:color .2s}
.ec-l{top:calc(50% - 92px);font-size:14px;font-weight:600;letter-spacing:.01em}
.ec-tip{top:calc(50% + 72px);width:max-content;max-width:calc(100% - 24px);margin:0 auto;padding:3px 11px;border-radius:999px;background:rgb(255 247 236 / .5);font-size:12px}
.ec.on .ec-l,.ec.on .ec-tip{color:#f6ecdf}
.ec.on .ec-tip{background:rgb(8 6 5 / .72)}
@media (prefers-reduced-transparency:reduce){.ec-sw{background:rgb(120 105 92 / .55);backdrop-filter:none;-webkit-backdrop-filter:none}.ec-ref{filter:none}}`,
  j: ({ $, $$, still }) => {
    const root = $('.ec'), sw = $('.ec-sw'), knob = $('.ec-k');
    const TRAVEL = 120; // track 264 - knob 128 - 2 x 8 padding (CSS)
    const W = 1200, H = 420;

    /* ---- the same place twice, by day and by night. In a real page use two photos or renders with identical framing. ---- */
    const paint = (night) => {
      const c = document.createElement('canvas'), q = 1.25;
      c.width = W * q; c.height = H * q;
      const g = c.getContext && c.getContext('2d');
      if (!g) return 'none';
      g.scale(q, q);
      const grad = (y0, y1, ...cs) => { const l = g.createLinearGradient(0, y0, 0, y1); cs.forEach((k, i) => l.addColorStop(i / (cs.length - 1), k)); return l; };
      g.fillStyle = night ? grad(0, 260, '#040405', '#0b0908', '#1d1510') : grad(0, 260, '#f7f1ea', '#f3e6d8', '#f6d9bd');
      g.fillRect(0, 0, W, H);
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      if (night) for (let i = 0; i < 170; i++) { g.fillStyle = `rgb(255 240 220 / ${(0.15 + rnd() * 0.6).toFixed(2)})`; g.beginPath(); g.arc(rnd() * W, rnd() * 190, 0.3 + rnd() * 0.8, 0, 7); g.fill(); }
      /* each dune: crest points, day colours, night colours, how bright its lit edge is, and where along it the light sits */
      const dunes = [
        [[[-40, 170], [180, 120], [420, 196], [700, 150], [960, 92], [1240, 168]], ['#ead7c4', '#d9c2ab'], ['#1b1410', '#0d0a08'], 0.3, 0.7],
        [[[-40, 96], [210, 176], [440, 262], [660, 206], [900, 176], [1240, 70]], ['#e2cbb4', '#c4ab93'], ['#1a120d', '#090706'], 0.8, 0.18],
        [[[-40, 330], [220, 300], [470, 330], [640, 262], [820, 196], [1040, 238], [1240, 214]], ['#d8bfa6', '#b0967e'], ['#1d140e', '#080605'], 0.95, 0.66],
        [[[-40, 250], [170, 296], [390, 372], [620, 392], [860, 330], [1240, 356]], ['#cdb299', '#977d66'], ['#20160f', '#070504'], 1, 0.3],
      ];
      const crest = (pts, dy) => { g.moveTo(pts[0][0], pts[0][1] + dy); for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [x, y] = pts[i + 1], m = (a + x) / 2; g.bezierCurveTo(m, b + dy, m, y + dy, x, y + dy); } };
      dunes.forEach(([pts, day, dark, lit, at]) => {
        const along = (rgb, a) => { const l = g.createLinearGradient(0, 0, W, 0); [[at - 0.34, 0.12], [at - 0.1, 0.8], [at, 1], [at + 0.12, 0.75], [at + 0.36, 0.12]].forEach(([o, k]) => l.addColorStop(Math.min(1, Math.max(0, o)), `rgb(${rgb} / ${(a * k).toFixed(3)})`)); return l; };
        g.save();
        g.beginPath(); crest(pts, 0); g.lineTo(W + 40, H); g.lineTo(-40, H); g.closePath();
        const top = Math.min(...pts.map((p) => p[1]));
        g.fillStyle = grad(top, H, ...(night ? dark : day)); g.fill(); g.clip();
        /* light spilling down from the crest, then fine wind lines */
        g.lineWidth = 6;
        for (let i = 0; i < 24; i++) { g.beginPath(); crest(pts, i * 4.8); const k = lit * (1 - i / 24) ** 2; g.strokeStyle = night ? along('214 158 108', 0.34 * k) : along('255 244 230', 0.6 * k); g.stroke(); }
        g.lineWidth = 0.6;
        for (let i = 0; i < 56; i++) { g.beginPath(); crest(pts.map(([x, y], n) => [x, y + i * (2.7 + n * 0.6)]), 4); g.strokeStyle = night ? along('255 214 170', 0.02 + rnd() * 0.05) : along(i % 2 ? '255 250 242' : '96 66 40', 0.03 + rnd() * 0.08); g.stroke(); }
        g.restore();
        /* the crest itself glows */
        g.save(); g.beginPath(); crest(pts, 0); g.shadowColor = night ? '#ffb877' : '#fff0dc'; g.shadowBlur = night ? 26 : 18; g.lineWidth = 1 + 1.4 * lit; g.strokeStyle = night ? along('255 217 178', 0.8 * lit) : along('255 252 246', 0.95 * lit); g.stroke(); g.stroke(); g.restore();
      });
      return `url(${c.toDataURL('image/jpeg', 0.9)})`;
    };

    /* ---- the lens: red and green say how far each pixel is pulled in from the rim (128 = not at all) ---- */
    const lensMap = (w, h, pad, bezel) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext && c.getContext('2d'); if (!g) return '';
      const im = g.createImageData(w, h), r = (h - pad * 2) / 2, cx0 = pad + r, cx1 = w - pad - r, cy = h / 2;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const nx = x + 0.5 - Math.min(cx1, Math.max(cx0, x + 0.5)), ny = y + 0.5 - cy, d = Math.hypot(nx, ny) || 1, inn = r - d, i = (y * w + x) * 4;
        const k = inn < 0 || inn > bezel ? 0 : (1 - inn / bezel) ** 2.2;
        im.data[i] = 128 - (nx / d) * k * 127; im.data[i + 1] = 128 - (ny / d) * k * 127; im.data[i + 2] = 128; im.data[i + 3] = 255;
      }
      g.putImageData(im, 0, 0); return c.toDataURL();
    };
    root.style.setProperty('--day', paint(false));
    setTimeout(() => root.style.setProperty('--night', paint(true)), 60); // second picture a moment later, so the page is never held up
    $('.ec-map').setAttribute('href', lensMap(188, 160, 30, 26)); // knob 128 x 100 plus 30 around it (CSS)

    /* ---- one number, p, from 0 (day) to 1 (night) draws everything ---- */
    const sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
    const bump = (v, at, w) => Math.exp(-(((v - at) / w) ** 2));
    const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`;
    const el = { move: $('.ec-move'), glass: $('.ec-glass'), rays: $('.ec-rays'), disc: $('.ec-disc'), moon: $('.ec-moon'), bite: $('.ec-bite'), glow: $('.ec-glow'), gem: $('.ec-gem'), is: $('.ec-is'), im: $('.ec-im') };
    const nights = $$('.ec-night'), dims = $$('.ec-dim');
    let p = 0;
    const draw = (v) => {
      p = v;
      const x = v * TRAVEL, slide = sm(0.57, 0.88, v), grow = sm(0.14, 0.42, v);
      knob.style.transform = `translateX(${x}px)`;
      el.move.style.transform = `translateX(${-x}px)`;                               // the view inside the glass stays put while the glass moves
      el.glass.style.transform = `scaleX(${1 + 0.07 * Math.sin(Math.PI * v)})`;        // stretches on the way across
      nights.forEach((n) => (n.style.opacity = sm(0.1, 0.48, v)));
      dims.forEach((n) => (n.style.opacity = 0.42 * bump(v, 0.5, 0.13)));             // darkest at totality
      el.rays.style.opacity = 1 - sm(0.38, 0.43, v);
      el.rays.style.stroke = mix([43, 34, 26], [255, 206, 138], sm(0.2, 0.36, v));
      el.rays.setAttribute('transform', `scale(${1 - 0.3 * sm(0.2, 0.43, v)})`);      // the rays sink behind the disc
      el.disc.setAttribute('r', 13.5 + 4.6 * grow);
      const dx = 13 * slide, dy = -11 * slide;                                        // the shadow leaves to the upper right
      ['disc', 'bite'].forEach((k) => { el[k].setAttribute('cx', dx); el[k].setAttribute('cy', dy); });
      el.disc.style.opacity = 1 - sm(0.6, 0.8, v);
      el.moon.style.opacity = sm(0.3, 0.42, v);
      el.moon.style.fill = mix([255, 210, 146], [255, 249, 240], sm(0.58, 0.86, v));
      el.glow.style.opacity = bump(v, 0.5, 0.15) + 0.28 * sm(0.7, 1, v);
      const gem = bump(v, 0.52, 0.045);                                               // the last bead of sunlight
      el.gem.style.opacity = gem;
      el.gem.setAttribute('transform', `translate(13.5 -12.6) scale(${0.4 + 0.7 * gem})`);
      el.is.style.opacity = sm(0.72, 0.94, v);
      el.im.style.opacity = 1 - sm(0.06, 0.28, v);
      root.classList.toggle('on', v > 0.29); // label flips when the sky is half dark
    };

    let raf = 0;
    const go = (to) => {
      cancelAnimationFrame(raf);
      if (still) return draw(to);                                                     // reduced motion: straight to the end, colours fade
      const from = p, whole = Math.abs(to - from) > 0.98, ms = whole ? 1500 : 350 + 900 * Math.abs(to - from), t0 = performance.now();
      const step = (n) => {
        const t = Math.min(1, (n - t0) / ms), ease = t * t * (3 - 2 * t);
        /* a full trip lingers in the middle, on the eclipse */
        const e = whole ? 0.72 * (t - Math.sin(4 * Math.PI * t) / (4 * Math.PI)) + 0.28 * ease : ease;
        draw(from + (to - from) * e);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const set = (on) => { sw.setAttribute('aria-checked', on); go(on ? 1 : 0); /* switch your real theme here, straight away */ };

    /* tap or Space or Enter flips it; dragging scrubs the eclipse by hand */
    let drag = null, moved = false;
    sw.addEventListener('pointerdown', (e) => { if (e.button) return; moved = false; drag = { x: e.clientX, p }; });
    sw.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const d = e.clientX - drag.x;
      if (!moved && Math.abs(d) < 5) return;
      if (!moved) { moved = true; cancelAnimationFrame(raf); sw.setPointerCapture(e.pointerId); }
      draw(Math.min(1, Math.max(0, drag.p + d / TRAVEL)));
    });
    const drop = () => { if (drag && moved) set(p > 0.5); drag = null; };
    sw.addEventListener('pointerup', drop);
    sw.addEventListener('pointercancel', drop);
    sw.addEventListener('click', () => { if (moved) return void (moved = false); set(sw.getAttribute('aria-checked') !== 'true'); });
    draw(0);
  },
});
