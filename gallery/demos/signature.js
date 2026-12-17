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
.k{position:absolute;inset:0;background:linear-gradient(135deg,#7c6cff,#2453d6 60%,#38bdf8)}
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
