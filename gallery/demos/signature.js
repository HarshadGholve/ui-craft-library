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

ui('number-odometer', {
  h: `<div class="od"><label class="od-n" for="od-r">Monthly target</label><div class="od-v" aria-hidden="true"></div><input type="range" class="od-r" id="od-r" min="5000" max="120000" step="500" value="98500"></div>`,
  c: `.od{display:grid;justify-items:center;gap:8px;width:250px}
.od-n{font-size:13px;color:#a9b0d0}
.od-v{display:flex;font-size:44px;font-weight:700;line-height:1.2;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.od-c{position:relative;display:inline-block}
.od-c span{display:inline-block}
.od-c .old{position:absolute;left:0;top:0}
.up .new{animation:od-in-up .28s cubic-bezier(.2,.8,.2,1)}
.up .old{animation:od-out-up .2s ease-in forwards}
.down .new{animation:od-in-down .28s cubic-bezier(.2,.8,.2,1)}
.down .old{animation:od-out-down .2s ease-in forwards}
@keyframes od-in-up{from{opacity:0;filter:blur(6px);transform:translateY(55%)}}
@keyframes od-out-up{to{opacity:0;filter:blur(6px);transform:translateY(-55%)}}
@keyframes od-in-down{from{opacity:0;filter:blur(6px);transform:translateY(-55%)}}
@keyframes od-out-down{to{opacity:0;filter:blur(6px);transform:translateY(55%)}}
.od-r{width:100%;height:32px;accent-color:var(--a-ink);cursor:pointer}`,
  j: ({ $, still }) => {
    const out = $('.od-v'), range = $('.od-r');
    const text = n => '₹' + n.toLocaleString('en-IN'); // format for the reader first, then split
    let now = null;
    const cell = ch => {
      const c = document.createElement('span'), d = document.createElement('span');
      c.className = 'od-c'; d.textContent = ch; c.append(d);
      return c;
    };
    const set = n => {
      const next = [...text(n)], up = now === null || n >= now;
      if (now === null) out.append(...next.map(cell));
      while (out.children.length < next.length) out.children[0].after(cell('')); // a place was gained or lost:
      while (out.children.length > next.length) out.children[1].remove();        // the other digits keep theirs
      next.forEach((ch, i) => {
        const c = out.children[i], old = c.lastElementChild;
        if (old.textContent === ch) return; // only the digits that changed move
        const d = document.createElement('span');
        d.textContent = ch; d.className = 'new';
        old.className = 'old';
        if (still) c.replaceChildren(d); else c.replaceChildren(old, d); // a faster change simply takes over
        c.className = 'od-c ' + (up ? 'up' : 'down');
        old.onanimationend = () => old.remove();
      });
      now = n;
      range.setAttribute('aria-valuetext', text(n));
    };
    set(+range.value);
    range.oninput = () => set(+range.value);
  },
});

ui('text-decode',{h:`<h2 class="card">Build things that feel alive</h2><button class="rp" data-demo aria-label="Replay animation">↻</button>`,c:`.card{font:700 19px ui-monospace,monospace;max-width:92%}`,
j:({$,still})=>{const b=$('.card'),txt=b.textContent,g='!<>-_/[]{}=+*^?#0123456789';let id;const run=()=>{clearInterval(id);if(still)return;let f=0;id=setInterval(()=>{f+=.8;b.textContent=[...txt].map((c,i)=>i<f||c===' '?c:g[Math.random()*g.length|0]).join('');if(f>=txt.length)clearInterval(id)},30)};b.setAttribute('aria-label',txt);$('.rp').onclick=run;run()}});

ui('reveal-with-masks',{h:`<div class="card"><span><b>Designed to move.</b></span><span><b>Built to last.</b></span><i></i></div><button class="rp" data-demo aria-label="Replay animation">↻</button>`,c:`.card{display:grid;gap:4px;justify-items:center;font-size:24px}span{display:block;overflow:hidden;padding:2px}b{display:block}i{width:150px;height:60px;border-radius:12px;background:linear-gradient(120deg,var(--a),var(--b),var(--warm));margin-top:8px}.go b{animation:u .7s cubic-bezier(.2,.9,.2,1) backwards}.go span+span b{animation-delay:.12s}.go i{animation:w .7s .25s cubic-bezier(.7,0,.2,1) backwards}@keyframes u{from{transform:translateY(110%)}}@keyframes w{from{clip-path:inset(0 100% 0 0 round 12px)}to{clip-path:inset(0 0 0 0 round 12px)}}`,
j:({$})=>{const c=$('.card');replay(c);$('.rp').onclick=()=>replay(c)}});

ui('expand-same-element',{h:`<button aria-expanded="false"><i></i><b>Solar project</b><small>Tap to open. 12 panels, payment due.</small></button>`,c:`button{position:absolute;width:170px;height:74px;left:calc(50% - 85px);top:calc(50% - 37px);overflow:hidden;text-align:left;display:block;padding:14px;border-radius:16px;transition:.4s cubic-bezier(.5,0,.15,1)}i{display:block;height:0;border-radius:10px;background:linear-gradient(135deg,var(--warm),var(--b));transition:.4s}b{display:block}small{display:block;margin-top:6px}[aria-expanded=true]{width:calc(100% - 24px);height:calc(100% - 24px);left:12px;top:12px}[aria-expanded=true] i{height:96px;margin-bottom:12px}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}});

ui('icon-crossfade', {
  h: `<button type="button" class="ic" data-a="Open menu" data-b="Close menu" aria-label="Open menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<button type="button" class="ic" data-a="Play" data-b="Pause" aria-label="Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg></button>
<button type="button" class="ic" data-a="Copy" data-b="Copied" aria-label="Copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg></button>`,
  c: `.ic{display:grid;place-items:center;width:72px;height:72px;padding:0;border-radius:22px}
.ic svg{grid-area:1/1;width:30px;height:30px;transition:opacity .2s,filter .2s,transform .2s cubic-bezier(.2,.8,.2,1)}
.ic svg+svg,.ic.on svg{opacity:0;filter:blur(6px);transform:scale(.6)}
.ic.on svg+svg{opacity:1;filter:none;transform:none}`,
  j: ({ $$ }) => $$('.ic').forEach(b => {
    b.onclick = () => b.setAttribute('aria-label', b.classList.toggle('on') ? b.dataset.b : b.dataset.a); // the name changes with the icon
  }),
});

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
ui('digit-portrait', {
  h: `<div class="dp">
<canvas class="dp-c" role="img" aria-label="An eye drawn entirely with small digits on black"></canvas>
<div class="dp-b"><button type="button" class="dp-z">Dive in</button><button type="button" class="dp-r">Scatter</button><button type="button" class="dp-f">Use my photo</button><input class="dp-i" type="file" accept="image/*" tabindex="-1" aria-hidden="true"></div>
<p class="dp-tip" data-demo>Tap any spot to dive into the numbers</p>
<p class="dp-say" role="status"></p>
</div>`,
  c: `.dp{position:relative;width:100%;height:100%;overflow:hidden;background:#000;--card:#000;--line:#6b6460}
.dp-c{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:zoom-in;touch-action:pan-y;transition:opacity .15s}
.dp-c.in{cursor:zoom-out}
.dp-c.off{opacity:0}
.dp-b{position:absolute;left:0;right:0;bottom:16px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:0 12px;pointer-events:none}
.dp-b button{pointer-events:auto;min-height:44px;padding:0 16px;border-radius:22px;background:#000;color:#f3ece4;font-size:13px}
.dp-i{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.dp-tip,.dp-say:not(:empty){position:absolute;left:50%;top:12px;translate:-50% 0;width:max-content;max-width:calc(100% - 24px);padding:4px 12px;border-radius:14px;background:#000;color:#cfc6bd;font-size:12px;text-align:center;pointer-events:none}
.dp-say:not(:empty){top:44px}`,
  j: ({ $, still }) => {
    const root = $('.dp'), cv = $('.dp-c'), file = $('.dp-i'), zoomBtn = $('.dp-z'), say = $('.dp-say');
    let cellPx = 3.4;    // height of one digit in px before any zoom: smaller is finer and slower
    const FORM = 2.7;    // seconds for the digits to arrive
    const INK = '1742350968'; // digits from least to most ink, so darker spots get thinner digits

    /* ---- 1. The picture. Any canvas, image or video works; this one is painted here so nothing has to be downloaded. ---- */
    const eye = (() => {
      const W = 1024, H = 640, X = 520, Y = 330, R = 128;
      const make = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
      let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const lerp = (a, b, t) => a + (b - a) * t;
      const radial = (g, x, y, r0, r1, stops) => { const l = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => l.addColorStop(o, c)); return l; };
      /* one hair or fibre: a stroke that gets thinner towards its tip */
      const hair = (g, x, y, cx, cy, x2, y2, w, c) => { const nx = y - y2, ny = x2 - x, d = Math.hypot(nx, ny) || 1, a = (nx / d) * w, b = (ny / d) * w; g.fillStyle = c; g.beginPath(); g.moveTo(x - a, y - b); g.quadraticCurveTo(cx, cy, x2, y2); g.quadraticCurveTo(cx + a, cy + b, x + a, y + b); g.fill(); };

      /* skin, brow and the shadow around the eye: painted once */
      const [skin, k] = make(W, H);
      k.fillStyle = '#000'; k.fillRect(0, 0, W, H);
      k.fillStyle = radial(k, 640, 330, 60, 560, [[0, '#a98f80'], [0.45, '#8d7466'], [0.75, '#4a3a32'], [1, '#000']]); k.fillRect(0, 0, W, H);
      const blob = (x, y, rx, ry, c, a) => { k.save(); k.translate(x, y); k.rotate(a || 0); k.scale(1, ry / rx); k.fillStyle = radial(k, 0, 0, 0, rx, [[0, c], [1, c.replace(/[\d.]+\)$/, '0)')]]); k.fillRect(-rx, -rx, rx * 2, rx * 2); k.restore(); };
      blob(210, 300, 230, 260, 'rgba(8,4,3,.85)');            // the nose side falls into shadow
      blob(500, 178, 330, 60, 'rgba(20,10,8,.8)', -0.04);      // under the brow bone
      blob(560, 235, 260, 44, 'rgba(214,190,172,.55)');        // light on the lid
      blob(640, 520, 270, 62, 'rgba(226,200,182,.6)', -0.1);   // light on the cheek
      blob(520, 470, 250, 26, 'rgba(40,22,18,.5)', 0.02);      // fold under the eye
      k.lineCap = 'round';
      for (let i = 0; i < 9; i++) { k.strokeStyle = `rgba(24,12,10,${0.16 - i * 0.014})`; k.lineWidth = 3 + i * 3; k.beginPath(); k.moveTo(268, 300); k.bezierCurveTo(380, 160, 640, 140, 838, 300); k.stroke(); }
      for (let i = 0; i < 430; i++) { const t = rnd(), x = lerp(250, 880, t), arch = 118 - Math.sin(t * 2.5 + 0.35) * 66, y = arch + (rnd() - 0.5) * lerp(52, 14, t), l = 34 + rnd() * 34; hair(k, x, y, x + l * 0.5, y - 14 * (1 - t), x + l, y - lerp(18, -10, t) + rnd() * 6, 1.6 + rnd(), `rgba(${10 + rnd() * 26},${6 + rnd() * 14},6,.85)`); }

      /* iris: hundreds of fibres, painted once */
      const [iris, r] = make(R * 2 + 8, R * 2 + 8); r.translate(R + 4, R + 4);
      r.fillStyle = radial(r, 0, 0, 30, R, [[0, '#0d3a40'], [0.4, '#2b8b90'], [0.8, '#1b5f6b'], [1, '#04161a']]); r.beginPath(); r.arc(0, 0, R, 0, 7); r.fill();
      for (let i = 0; i < 520; i++) { const a = rnd() * 6.283, q = 40 + rnd() * 34, o = R * (0.72 + rnd() * 0.25), b = a + (rnd() - 0.5) * 0.14, c = rnd(); hair(r, Math.cos(a) * q, Math.sin(a) * q, Math.cos(b) * (q + o) / 2, Math.sin(b) * (q + o) / 2, Math.cos(a) * o, Math.sin(a) * o, 0.8 + rnd() * 1.5, c > 0.6 ? 'rgba(190,255,246,.5)' : c > 0.3 ? 'rgba(96,205,205,.45)' : 'rgba(3,26,32,.6)'); }
      for (let i = 0; i < 90; i++) { const a = rnd() * 6.283, q = 46 + rnd() * 12; hair(r, Math.cos(a) * q, Math.sin(a) * q, Math.cos(a) * (q + 9), Math.sin(a) * (q + 9), Math.cos(a) * (q + 20), Math.sin(a) * (q + 20), 1.8, 'rgba(255,196,110,.6)'); }
      r.lineWidth = 15; r.strokeStyle = 'rgba(1,10,13,.8)'; r.beginPath(); r.arc(0, 0, R - 5, 0, 7); r.stroke();

      const lashes = Array.from({ length: 74 }, (_, i) => ({ t: (i + rnd() * 0.8) / 74, l: 0.75 + rnd() * 0.45, s: rnd() - 0.5 }));
      const [c, g] = make(W, H);
      /* the two lid lines; "open" slides the upper one down onto the lower one */
      const IN = [236, 392], OUT = [842, 318];
      const at = (p, t) => { const u = 1 - t; return u * u * u * IN[0 + p[4]] + 3 * u * u * t * p[p[4]] + 3 * u * t * t * p[2 + p[4]] + t * t * t * OUT[p[4]]; };
      const lid = (o) => ({ up: [350, lerp(450, 150, o), 690, lerp(462, 128, o)], lo: [380, 486, 690, 512] });
      const point = (q, t) => [at([...q, 0], t), at([...q, 1], t)];
      return {
        canvas: c, focus: [(X + 62) / W - 0.5, (Y - 6) / H - 0.5], deep: 6.5, levels: 1, colour: 1, cover: true, edge: 0.0005, lo: 0.02, hi: 0.86,
        draw(open, lx, ly) {
          const { up, lo } = lid(open), x = X + lx * 74, y = Y + ly * 40;
          g.globalCompositeOperation = 'source-over'; g.drawImage(skin, 0, 0);
          if (open > 0.03) {
            g.save(); g.beginPath(); g.moveTo(...IN); g.bezierCurveTo(...up, ...OUT); g.bezierCurveTo(lo[2], lo[3], lo[0], lo[1], ...IN); g.clip();
            g.fillStyle = radial(g, X + 30, Y + 20, 60, 330, [[0, '#d8d0ca'], [0.45, '#b9aca4'], [0.8, '#6d5a53'], [1, '#2a1b18']]); g.fillRect(0, 0, W, H);
            g.fillStyle = radial(g, IN[0] + 26, IN[1] + 6, 4, 50, [[0, 'rgba(196,120,106,.9)'], [1, 'rgba(120,60,52,0)']]); g.fillRect(0, 0, W, H);
            g.drawImage(iris, x - R - 4, y - R - 4);
            g.fillStyle = radial(g, x, y, 36, 50, [[0, '#000'], [0.7, '#000'], [1, 'rgba(0,0,0,0)']]); g.beginPath(); g.arc(x, y, 50, 0, 7); g.fill();
            /* a window reflected in the wet surface: it stays put while the eye turns */
            g.save(); g.translate(x + 48 - lx * 14, y - 46 - ly * 10); g.rotate(-0.1); g.fillStyle = 'rgba(255,255,255,.95)'; [[-22, -25], [2, -25], [-22, 2], [2, 2]].forEach(([a, b]) => g.fillRect(a, b, 21, 24)); g.restore();
            g.fillStyle = radial(g, x - 52, y + 60, 0, 40, [[0, 'rgba(200,255,250,.4)'], [1, 'rgba(200,255,250,0)']]); g.fillRect(x - 100, y + 10, 100, 100);
            /* shadow of the upper lid on the ball */
            for (let i = 0; i < 12; i++) { g.strokeStyle = `rgba(6,3,3,${0.17 - i * 0.012})`; g.lineWidth = 8 + i * 9; g.beginPath(); g.moveTo(...IN); g.bezierCurveTo(...up, ...OUT); g.stroke(); }
            g.restore();
          }
          g.lineCap = 'round';
          g.strokeStyle = 'rgba(214,176,160,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(IN[0] + 8, IN[1] + 6); g.bezierCurveTo(lo[0], lo[1] + 8, lo[2], lo[3] + 8, OUT[0] - 6, OUT[1] + 8); g.stroke();
          g.strokeStyle = '#050303'; g.lineWidth = 11; g.beginPath(); g.moveTo(IN[0] + 10, IN[1] - 6); g.bezierCurveTo(...up, ...OUT); g.stroke();
          for (const { t, l, s } of lashes) {
            const [a, b] = point(up, 0.06 + t * 0.94), lean = lerp(-26, 84, t) + s * 20, tall = (46 + 52 * Math.sin(t * 2.6)) * l * lerp(-0.62, 1, open);
            hair(g, a, b, a + lean * 0.25, b - tall * 0.75, a + lean, b - tall, 2.7, '#050303');
            if (s > 0) continue;
            const [d, e] = point(lo, 0.16 + t * 0.8); hair(g, d, e + 6, d + lean * 0.1, e + 20 * l, d + lean * 0.34, e + 32 * l, 1.5, 'rgba(12,6,5,.9)');
          }
        },
      };
    })();

    /* ---- 2. The digits. One point per digit; the graphics card reads the picture and works out where each one goes. ---- */
    const VERT = `precision highp float;
attribute vec2 aI;uniform vec2 uRes,uOrg,uFirst,uPic,uPtr;uniform float uZoom,uCell,uFade,uT,uPush,uDpr,uColour,uEdge,uLo,uHi,uSeed;uniform sampler2D uTex;varying vec4 vC;varying float vN;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
  vec2 id=uFirst+aI;float a=h1(id+uSeed),b=h1(id+71.7),c=h1(id+137.3);
  vec2 w=(id+vec2(.5+.5*mod(id.y,2.)+(b-.5)*.2,.5+(c-.5)*.16))*vec2(uCell*.72,uCell);   /* where this digit lives in the picture */
  vec2 uv=w/uPic+.5;vec3 px=texture2D(uTex,uv).rgb;
  vec2 e=smoothstep(vec2(0.),vec2(uEdge),uv)*smoothstep(vec2(0.),vec2(uEdge),1.-uv);
  px=clamp((px-uLo)/(uHi-uLo),0.,1.);
  float v=dot(px,vec3(.3,.59,.11))*e.x*e.y;
  vec2 p=(w-uOrg)*uZoom;
  /* arrival: right side first, each digit streaming in from the left along its own curve */
  float k=clamp((uT-(.5-p.x/uRes.x)*.75-a*.55)/1.25,0.,1.),g=1.-pow(1.-k,4.),f=1.-g;
  p+=vec2(-uRes.x*(.22+.5*b),(c-.5)*uRes.y*.75)*f+vec2(sin(a*6.3+f*5.),cos(b*6.3+f*4.))*f*70.;
  /* a finger or cursor pushes the digits aside */
  vec2 d=p-uPtr;float r=length(d)+.001;p+=d/r*uPush*exp(-r*r/3200.)*(20.+26.*a);
  float s=uCell*uZoom*(1.02+.34*v);
  gl_Position=v<.025||k<=0.?vec4(2.,2.,2.,1.):vec4(p.x/uRes.x*2.,-p.y/uRes.y*2.,0.,1.);
  gl_PointSize=s*uDpr*1.12;
  vec3 mono=vec3(1.,.93,.86)*dot(px,vec3(.3,.59,.11)),t=mix(mono,px,uColour);
  t=t/max(max(t.r,max(t.g,t.b)),.001);
  float o=(.1+.9*pow(v,.8))*smoothstep(.02,.14,v)*uFade*smoothstep(0.,.3,k);
  vC=vec4(t*o,o);vN=floor(clamp(v+(a-.5)*.7,0.,.999)*10.);
}`;
    const FRAG = `precision mediump float;uniform sampler2D uInk;varying vec4 vC;varying float vN;
void main(){vec2 q=(gl_PointCoord+vec2(mod(vN,4.),floor(vN/4.)))/4.;gl_FragColor=vC*texture2D(uInk,q).a;}`;
    const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    let U = null, cols = 0, rows = 0, W = 1, H = 1, dpr = 1, pic = eye, tex = null;

    const build = () => {
      if (!gl || !gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)) return false;
      const pr = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); });
      gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
      gl.useProgram(pr);
      U = new Proxy({}, { get: (o, n) => (n in o ? o[n] : (o[n] = gl.getUniformLocation(pr, n))) });
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      const loc = gl.getAttribLocation(pr, 'aI'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.UNSIGNED_SHORT, false, 0, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 1);
      /* the ten digits, drawn once into a small sheet */
      const a = document.createElement('canvas'); a.width = a.height = 512;
      const g = a.getContext('2d'); g.font = '700 124px ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
      [...INK].forEach((n, i) => g.fillText(n, (i % 4) * 128 + 64, Math.floor(i / 4) * 128 + 70));
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.activeTexture(gl.TEXTURE0); tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([n, x]) => gl.texParameteri(gl.TEXTURE_2D, n, x));
      gl.uniform1i(U.uTex, 0); gl.uniform1i(U.uInk, 1);
      return true;
    };
    const size = () => {
      W = cv.clientWidth || 1; H = cv.clientHeight || 1; dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height);
      cols = Math.ceil(W / (cellPx * 0.72)) + 3; rows = Math.ceil(H / cellPx) + 3;
      const d = new Uint16Array(cols * rows * 2); for (let i = 0; i < cols * rows; i++) { d[i * 2] = i % cols; d[i * 2 + 1] = Math.floor(i / cols); }
      gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    };
    const upload = () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic.canvas);
    const picSize = () => { const { width: w, height: h } = pic.canvas, s = pic.cover ? Math.max(W / w, H / h) : Math.min(W / w, H / h); return [w * s, h * s]; };

    /* ---- 3. The camera. depth runs from 0 (whole picture) to 1 (dived in). ---- */
    const view = { t: 0, depth: 0, open: 0, lx: 0, ly: 0, px: 0, py: 0, push: 0 };
    let focus = pic.focus.slice(), dirty = true;
    const render = () => {
      if (dirty) { if (pic === eye) eye.draw(view.open, view.lx, view.ly); upload(); dirty = false; }
      const zoom = pic.deep ** view.depth, [pw, ph] = picSize(), go = (1 - 1 / zoom) / (1 - 1 / pic.deep), ox = focus[0] * pw * go, oy = focus[1] * ph * go;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.uRes, W, H); gl.uniform2f(U.uOrg, ox, oy); gl.uniform2f(U.uPic, pw, ph); gl.uniform2f(U.uPtr, view.px, view.py);
      gl.uniform1f(U.uZoom, zoom); gl.uniform1f(U.uT, view.t); gl.uniform1f(U.uPush, view.push); gl.uniform1f(U.uDpr, dpr);
      gl.uniform1f(U.uColour, pic.colour); gl.uniform1f(U.uEdge, pic.edge); gl.uniform1f(U.uLo, pic.lo); gl.uniform1f(U.uHi, pic.hi);
      /* closer in, each digit gives way to four finer ones */
      const L = pic.levels * view.depth, base = Math.floor(L), x = Math.min(1, Math.max(0, (L - base - 0.3) / 0.4)), mix = x * x * (3 - 2 * x);
      [[base, 1 - mix], [base + 1, mix]].forEach(([n, fade]) => {
        if (fade < 0.004) return;
        const cell = cellPx / 2 ** n;
        gl.uniform1f(U.uCell, cell); gl.uniform1f(U.uFade, fade); gl.uniform1f(U.uSeed, n * 17);
        gl.uniform2f(U.uFirst, Math.floor((ox - W / 2 / zoom) / (cell * 0.72)) - 1, Math.floor((oy - H / 2 / zoom) / cell) - 1);
        gl.drawArrays(gl.POINTS, 0, cols * rows);
      });
    };

    /* ---- 4. Movement. Frames are drawn only while something is changing, and only while it is on screen. ---- */
    const want = { t: FORM, depth: 0, open: 1, lx: 0, ly: 0, px: 0, py: 0, push: 0 };
    let raf = 0, last = 0, seen = false, tween = null, deepIn = false, slow = 0;
    const tick = (now) => {
      const gap = now - last, dt = Math.min(0.1, gap / 1000 || 0.016); last = now; raf = 0;
      slow = gap > 45 ? slow + 1 : 0;                                   // a slow device gets fewer, bigger digits, at most twice
      if (slow > 10 && cellPx < 6) { slow = 0; cellPx *= 1.4; size(); }
      let busy = false;
      if (view.t !== want.t) { view.t = want.t > view.t ? Math.min(want.t, view.t + dt) : Math.max(want.t, view.t - dt * 3.6); busy = true; if (view.t === 0) { want.t = FORM; view.open = 0; dirty = true; } }
      if (tween) { const q = Math.min(1, (now - tween.at) / tween.ms), e = q < 0.5 ? 4 * q * q * q : 1 - (2 - 2 * q) ** 3 / 2; view.depth = tween.from + (tween.to - tween.from) * e; if (q === 1) tween = null; busy = true; }
      const ease = (n, rate, min) => { const d = want[n] - view[n]; if (!d) return false; view[n] = Math.abs(d) < min ? want[n] : view[n] + d * (1 - Math.exp(-rate * dt)); return true; };
      const formed = view.t > FORM - 0.7;                               // the eye opens once it has arrived
      if (pic === eye && formed) for (const [n, r] of [['open', 7], ['lx', 9], ['ly', 9]]) if (ease(n, r, 0.004)) busy = dirty = true;
      for (const [n, r, m] of [['px', 16, 0.2], ['py', 16, 0.2], ['push', 7, 0.01]]) if (ease(n, r, m)) busy = true;
      render();
      if (busy && seen) raf = requestAnimationFrame(tick);
    };
    const run = () => { if (!raf && seen && U) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const dive = (into, spot) => {
      if (into) focus = spot || pic.focus.slice();
      deepIn = into; zoomBtn.textContent = into ? 'Back out' : 'Dive in'; cv.classList.toggle('in', into);
      if (still) { cv.classList.add('off'); setTimeout(() => { view.depth = into ? 1 : 0; render(); cv.classList.remove('off'); }, 150); return; }
      tween = { from: view.depth, to: into ? 1 : 0, at: performance.now(), ms: into ? 3200 : 1700 };
      want.lx = want.ly = want.push = 0; run();
    };
    const spotAt = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2]; };

    const load = async (blob) => {
      try {
        const im = await createImageBitmap(blob);
        const s = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s));
        const g = c.getContext('2d'); g.drawImage(im, 0, 0, c.width, c.height);
        /* stretch the photo's own darkest and lightest tones to the full range */
        const m = document.createElement('canvas'); m.width = m.height = 64; const mg = m.getContext('2d'); mg.drawImage(c, 0, 0, 64, 64);
        const d = mg.getImageData(0, 0, 64, 64).data, l = []; for (let i = 0; i < d.length; i += 4) l.push(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11); l.sort((a, b) => a - b);
        const lo = l[120] / 255, hi = Math.max(lo + 0.2, l[4000] / 255);
        pic = { canvas: c, focus: [0, -0.2], deep: 7, levels: 1, colour: 0.35, cover: false, edge: 0.1, lo, hi };
        focus = pic.focus.slice(); dirty = true; tween = null; view.depth = 0; dive(false);
        cv.setAttribute('aria-label', 'Your photo drawn entirely with small digits on black'); say.textContent = '';
        view.t = still ? FORM : 0; want.t = FORM; if (still) render(); else run();
      } catch { say.textContent = 'That file did not open as a picture. Try a JPG or PNG.'; }
    };

    if (!build()) { // no WebGL: show the picture itself
      if (pic === eye) eye.draw(1, 0, 0);
      eye.canvas.className = 'dp-c'; eye.canvas.setAttribute('role', 'img'); eye.canvas.setAttribute('aria-label', 'An eye'); eye.canvas.style.objectFit = 'cover';
      cv.replaceWith(eye.canvas); $('.dp-b').remove(); return;
    }
    if (still) Object.assign(view, { t: FORM, open: 1 });
    size();
    zoomBtn.addEventListener('click', () => dive(!deepIn));
    $('.dp-r').addEventListener('click', () => { if (still) return; if (deepIn) dive(false); want.t = 0; run(); });
    if (still) $('.dp-r').remove();
    $('.dp-f').addEventListener('click', () => file.click());
    file.addEventListener('change', () => { if (file.files[0]) load(file.files[0]); file.value = ''; }); // stays on this device
    cv.addEventListener('pointermove', (e) => {
      if (still) return;
      const [x, y] = spotAt(e); if (want.push === 0 && view.push < 0.05) { view.px = x; view.py = y; }
      want.px = x; want.py = y; want.push = 1;
      if (!deepIn) { want.lx = Math.max(-1, Math.min(1, x / (W * 0.4))); want.ly = Math.max(-1, Math.min(1, y / (H * 0.45))); }
      run();
    });
    const leave = () => { want.push = 0; want.lx = want.ly = 0; run(); };
    cv.addEventListener('pointerleave', leave); cv.addEventListener('pointercancel', leave);
    cv.addEventListener('click', (e) => { if (deepIn) return dive(false); const [x, y] = spotAt(e), [pw, ph] = picSize(); dive(true, [Math.max(-0.5, Math.min(0.5, x / pw)), Math.max(-0.5, Math.min(0.5, y / ph))]); });
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); U = null; cancelAnimationFrame(raf); raf = 0; });
    cv.addEventListener('webglcontextrestored', () => { if (build()) { size(); dirty = true; render(); run(); } });
    new ResizeObserver(() => { if (U && (cv.clientWidth !== W || cv.clientHeight !== H)) { size(); render(); run(); } }).observe(root);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { if (still) render(); else run(); } }, { threshold: 0.25 }).observe(root);
  },
});
ui('screen-ripple', {
  h: `<div class="rw"><div class="rw-page"><header><b>Field notes</b><span>8 places</span></header><ul></ul></div><i class="rw-ring" aria-hidden="true"></i>
<svg width="0" height="0" class="rw-defs" aria-hidden="true"><filter id="rw-wave" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width="292" height="312" color-interpolation-filters="sRGB"><feFlood flood-color="rgb(128,128,128)" result="flat"/><feImage class="rw-map" x="0" y="0" width="10" height="10" preserveAspectRatio="none" result="ring"/><feMerge result="map"><feMergeNode in="flat"/><feMergeNode in="ring"/></feMerge><feDisplacementMap class="rw-bend" in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter></svg></div>`,
  c: `.rw{position:relative;width:292px;height:312px;border-radius:22px;overflow:hidden}
.rw-page{position:absolute;inset:0;padding:16px;color:#fff;background:linear-gradient(160deg,#123c4a,#15506a 55%,#27406f)}
.rw-page header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px}
.rw-page b{font-size:20px;letter-spacing:-.02em}
.rw-page header span{font-size:12px;color:#d6e6ee}
.rw ul{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:12px 10px}
.rw li button{display:grid;gap:5px;width:100%;padding:0;border:0;border-radius:12px;background:none;color:#fff;font-size:11.5px;text-align:left}
.rw li svg{width:100%;aspect-ratio:1.18;border-radius:12px;stroke:none}
.rw li button[aria-pressed=true] svg{box-shadow:0 0 0 2.5px #fff}
/* the light on the crest: carries the effect too where the bend is not drawn */
.rw-ring{position:absolute;left:0;top:0;width:200px;height:200px;margin:-100px 0 0 -100px;border-radius:50%;pointer-events:none;opacity:0;background:radial-gradient(closest-side,transparent 50%,#ffffff40 74%,#ffffff12 88%,transparent)}
.rw-defs{position:absolute}`,
  j: ({ $, still }) => {
    const PLACES = [['Dunes', '#e9b872', '#c9803f', 'M0 62q30-26 62-8t56-14v38H0z'], ['Cove', '#7fc8c2', '#1f6f7d', 'M0 44h118v34H0z'], ['Pines', '#a9c7a0', '#2f5d43', 'M10 70l16-42 16 42zM44 70l18-52 18 52zM82 70l14-36 14 36z'], ['Mesa', '#f0a07c', '#a14a3a', 'M14 78V44h34v-8h30v14h26v28z'], ['Glacier', '#cfe3f2', '#6b93bd', 'M0 78l30-46 22 26 20-36 46 56z'], ['Lagoon', '#8ed3c7', '#2a7f86', 'M0 58q28-10 60 0t58 0v20H0z'], ['Moor', '#c6b3d6', '#6b4f86', 'M0 50q40-18 118 4v24H0z'], ['Delta', '#e6cf9a', '#5a8a72', 'M0 78l40-34 14 34 22-40 42 40z'], ['Reef', '#7cc0e0', '#d2604f', 'M16 78q-6-26 10-30t8 30zM56 78q-8-40 8-44t10 44zM88 78q-2-20 10-24t6 24z']];
    const TIME = 1100;  // ms for one wave
    const SPEED = 520;  // px per second at the front
    const BEND = 34;    // px between the two extremes of the bend, at its strongest
    const box = $('.rw'), page = $('.rw-page'), map = $('.rw-map'), bend = $('.rw-bend'), ring = $('.rw-ring'), list = $('.rw ul');
    /* One picture of a round wave: red says how far a pixel moves sideways, green up and down, 128 is still.
       It is drawn once and then only stretched, which is far cheaper than drawing a new one every frame. */
    const waveMap = n => {
      const c = document.createElement('canvas'); c.width = c.height = n;
      const g = c.getContext && c.getContext('2d'); if (!g) return '';
      const im = g.createImageData(n, n);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const nx = ((x + .5) / n) * 2 - 1, ny = ((y + .5) / n) * 2 - 1, r = Math.hypot(nx, ny) || 1, i = (y * n + x) * 4;
        const u = (r - .74) / .26; // the wave lives in a wide band inside the edge
        const k = Math.abs(u) < 1 ? Math.sin(u * Math.PI) * Math.cos((u * Math.PI) / 2) ** 2 : 0;
        im.data[i] = 128 + (nx / r) * k * 127; im.data[i + 1] = 128 + (ny / r) * k * 127; im.data[i + 2] = 128; im.data[i + 3] = r < 1 ? 255 : 0;
      }
      g.putImageData(im, 0, 0); return c.toDataURL();
    };
    let raf = 0, ready = false;
    const wave = (x, y) => {
      if (still) return; // reduced motion: the selection alone answers the tap
      if (!ready) { map.setAttribute('href', waveMap(256)); ready = true; }
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      page.style.filter = 'url(#rw-wave)';
      const step = now => {
        const t = Math.max(0, now - t0) / TIME;
        if (t >= 1) { page.style.filter = ''; ring.style.opacity = 0; raf = 0; return; } // no filter at rest: text stays crisp
        const R = 18 + (t * TIME / 1000) * SPEED, power = Math.min(1, t * 9) * (1 - t) ** 1.6; // quick to rise, slow to die
        for (const [k, v] of [['x', x - R], ['y', y - R], ['width', R * 2], ['height', R * 2]]) map.setAttribute(k, v.toFixed(1));
        bend.setAttribute('scale', Math.min(BEND * power, R * .13).toFixed(2)); // a small wave may only bend a little, or the picture folds over itself
        ring.style.transform = `translate(${x}px,${y}px) scale(${R / 100})`;
        ring.style.opacity = power;
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    PLACES.forEach(([name, sky, land, d]) => {
      const li = document.createElement('li');
      li.innerHTML = `<button type="button" aria-pressed="false"><svg viewBox="0 0 118 78" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${sky}" d="M0 0h118v78H0z"/><circle cx="88" cy="20" r="9" fill="#fff" opacity=".75"/><path fill="${land}" d="${d}"/></svg>${name}</button>`;
      const b = li.firstChild;
      b.onclick = e => {
        list.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b));
        const o = box.getBoundingClientRect(), r = b.getBoundingClientRect(), key = !e.detail; // from the keyboard: start in the middle of the tile
        wave((key ? r.left + r.width / 2 : e.clientX) - o.left, (key ? r.top + r.height / 2 : e.clientY) - o.top);
      };
      list.append(li);
    });
  },
});
ui('dust-away', {
  h: `<div class="da"><header><b>Today</b><button type="button" class="da-undo" hidden>Undo</button></header>
<div class="da-slot"><section class="da-card" aria-label="Rating request"><b>Enjoying the app?</b><p>You have closed this nine times. Please rate us.</p><span class="da-star" aria-hidden="true">★ 10</span><button type="button" class="da-x" aria-label="Dismiss the rating request"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></section></div>
<ul><li><i style="--c:#0f766e"></i>Water the ferns<small>8:00</small></li><li><i style="--c:#4f46c8"></i>Call the framer<small>11:30</small></li><li><i style="--c:#b45309"></i>Pick up film<small>17:00</small></li></ul>
<div class="da-dust" aria-hidden="true" inert></div><span class="da-sr" role="status"></span></div>`,
  c: `.da{position:relative;width:292px;height:300px}
.da header{display:flex;align-items:center;justify-content:space-between;height:34px;margin-bottom:10px}
.da header b{font-size:20px;letter-spacing:-.02em}
.da-undo{padding:5px 14px;border-radius:99px;font-size:13px}
.da-slot{height:112px}
.da-card,.da-dust>div{position:relative;width:292px;height:100px;padding:20px 16px;border-radius:18px;overflow:hidden;color:#fff;background:linear-gradient(105deg,#c2410c,#be123c 55%,#9d174d)}
.da-card>b,.da-dust b{font-size:19px;letter-spacing:-.02em}
.da p{width:158px;margin-top:3px;font-size:12px;line-height:1.35}
.da-star{position:absolute;right:42px;top:20px;width:60px;height:60px;display:grid;place-items:center;border-radius:50%;background:#ffc94d;color:#5b1a06;font-size:15px;font-weight:800}
.da-x{position:absolute;right:6px;top:6px;width:30px;height:30px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:#0000004d;color:#fff}
.da-x svg{width:14px;height:14px}
.da ul{list-style:none;display:grid;gap:8px}
.da li{display:flex;align-items:center;gap:11px;height:44px;padding:0 14px;border-radius:14px;background:var(--card);border:1px solid var(--line)}
.da li i{width:10px;height:10px;border-radius:4px;background:var(--c)}
.da li small{margin-left:auto;font-variant-numeric:tabular-nums}
.da-dust{position:absolute;left:0;top:44px;pointer-events:none}
.da-dust>div{position:absolute;left:0;top:0;will-change:transform,opacity}
.da-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`,
  j: ({ $, still }) => {
    const SHEETS = 24;  // the card is shared out over this many see-through copies: more is finer, and heavier
    const GRAIN = 2;    // px, size of one grain
    const FLY = 820;    // ms each sheet is in the air
    const WAIT = 34;    // ms between one sheet and the next
    const slot = $('.da-slot'), card = $('.da-card'), dust = $('.da-dust'), undo = $('.da-undo'), x = $('.da-x'), status = $('.da-sr');
    const TOTAL = FLY + (SHEETS - 1) * WAIT;
    let masks = null, moves = [], gone = false, fold = null;
    /* Every grain belongs to exactly one sheet, so together the sheets are the whole card.
       Grains on the left mostly get an early sheet, so the card starts to go from that side. */
    const cut = (w, h) => {
      const cols = Math.ceil(w / GRAIN), rows = Math.ceil(h / GRAIN), owner = new Uint8Array(cols * rows);
      for (let i = 0; i < owner.length; i++) owner[i] = Math.min(SHEETS - 1, SHEETS * (.7 * ((i % cols) / cols) + .3 * Math.random()));
      return Array.from({ length: SHEETS }, (_, n) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const g = c.getContext && c.getContext('2d'); if (!g) return '';
        owner.forEach((o, i) => { if (o === n) g.fillRect((i % cols) * GRAIN, Math.floor(i / cols) * GRAIN, GRAIN, GRAIN); });
        return `url(${c.toDataURL()})`;
      });
    };
    const room = to => { // the list closes the gap once most of the card has left, and opens it again on Undo
      const from = slot.offsetHeight;
      if (fold) fold.cancel();
      slot.style.height = to + 'px';
      fold = slot.animate({ height: [from + 'px', to + 'px'] }, { duration: 340, delay: to ? 0 : TOTAL * .55, fill: 'backwards', easing: 'cubic-bezier(.3,.9,.3,1)' });
    };
    const settle = () => { // back to one real card, or nothing at all
      moves.forEach(m => m.cancel()); moves = [];
      dust.replaceChildren();
      card.style.opacity = gone ? 0 : '';
    };
    const blow = () => {
      masks = masks || cut(card.offsetWidth, card.offsetHeight);
      dust.replaceChildren(...masks.map(m => {
        const d = document.createElement('div');
        d.innerHTML = card.innerHTML; // a picture of the card, not a second one: .da-dust is inert and hidden from screen readers
        d.style.webkitMaskImage = d.style.maskImage = m;
        return d;
      }));
      card.style.opacity = 0;
      moves = [...dust.children].map((d, n) => d.animate([
        { transform: 'none', opacity: 1, easing: 'cubic-bezier(.5,0,.8,.6)' },
        { opacity: .9, offset: .45 },
        { transform: `translate(${60 + Math.random() * 70}px,${-46 + Math.random() * 64}px) rotate(${-7 + Math.random() * 14}deg)`, opacity: 0 },
      ], { duration: FLY, delay: n * WAIT, endDelay: (SHEETS - 1 - n) * WAIT, fill: 'both' })); // same total for all, so it runs backwards cleanly
      moves[0].onfinish = settle;
    };
    x.onclick = () => {
      if (gone) return;
      gone = true;
      if (still) { card.style.opacity = 0; card.animate({ opacity: [1, 0] }, 150); slot.style.height = '0px'; } // reduced motion: a short fade
      else { if (moves.length) moves.forEach(m => m.reverse()); else blow(); room(0); }
      card.inert = true;
      undo.hidden = false; undo.focus({ preventScroll: true });
      status.textContent = 'Rating request removed';
    };
    undo.onclick = () => { // the grains blow back into place
      gone = false;
      card.inert = false;
      if (still) { card.style.opacity = ''; slot.style.height = '112px'; card.animate({ opacity: [0, 1] }, 150); }
      else {
        if (!moves.length) { blow(); moves.forEach(m => { m.currentTime = TOTAL; }); }
        moves.forEach(m => m.reverse());
        room(112); // 112: height of .da-slot in the CSS
      }
      undo.hidden = true; x.focus({ preventScroll: true });
      status.textContent = 'Rating request is back';
    };
  },
});
