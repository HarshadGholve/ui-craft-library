/* Polish: small visual details that make an interface feel considered (numbers, corners, borders,
   shadows, type, easing, press). Most demos have a Before / After switch (marked data-demo);
   the After state is the pattern and rules under .before only exist to show the mistake.
   Original code written from a "10 niche design hacks" reel and the sources listed on each card. */

ui('tabular-numbers',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><figure class="tn"><figcaption class="tn-h"><span>Live revenue</span><span class="tn-t num" aria-label="Elapsed time">00:00.0</span></figcaption><ul class="tn-rows"><li><span>Pune</span><b class="num">$5,369.22</b></li><li><span>Mumbai</span><b class="num">$7,057.93</b></li><li><span>Nagpur</span><b class="num">$1,111.06</b></li></ul><p class="tn-tot"><span>Total</span><b class="num">$13,538.21</b></p></figure>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.tn{width:200px;padding:14px 16px;border-radius:16px;background:var(--card);border:1px solid rgb(255 255 255 / .08)}
.tn-h{display:flex;justify-content:space-between;align-items:baseline;font-size:11px;color:var(--mute);margin-bottom:10px}
.tn-t{color:var(--sky)}
.tn-rows{list-style:none;display:grid;gap:6px}.tn-rows li,.tn-tot{display:flex;justify-content:space-between;font-size:13px}.tn-rows span,.tn-tot span{color:var(--mute)}
.tn b{font-weight:600}.tn-tot{margin-top:10px;padding-top:9px;border-top:1px solid rgb(255 255 255 / .08)}.tn-tot b{font-size:16px}
.num{font-variant-numeric:tabular-nums;text-align:right}
.before .num{font-variant-numeric:proportional-nums}`,
j:({s,$,$$,still})=>{const fmt=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});const vals=[5369.22,7057.93,1111.06],cells=$$('.tn-rows b'),t0=Date.now();
const tick=()=>{if(!s.isConnected)return clearInterval(id);vals.forEach((v,i)=>{vals[i]=Math.max(0,v+(Math.random()*90-30));cells[i].textContent=fmt(vals[i])});$('.tn-tot b').textContent=fmt(vals.reduce((a,b)=>a+b,0));const e=(Date.now()-t0)/1000;$('.tn-t').textContent=String(Math.floor(e/60)).padStart(2,'0')+':'+(e%60).toFixed(1).padStart(4,'0')};
const id=setInterval(tick,still?1500:250);tick();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('optical-centering',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><button type="button" class="oc-btn" aria-label="Play"><svg class="oc-ico oc-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg><svg class="oc-ico oc-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/></svg></button><span class="oc-guide" aria-hidden="true" data-demo></span><p class="oc-cap" data-demo>Tap to play. Only the triangle gets nudged.</p>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.oc-btn{position:relative;width:84px;height:84px;padding:0;border-radius:50%;border:0;display:grid;place-items:center;color:#fff;background:radial-gradient(circle at 35% 30%,#9a8cff,var(--a) 60%,#5a48e8);box-shadow:0 0 0 1px rgb(255 255 255 / .12) inset,0 10px 30px #7c6cff55;transition:transform .12s cubic-bezier(.22,1,.36,1)}
.oc-btn:active{transform:scale(.96)}
.oc-ico{grid-area:1/1;width:34px;height:34px;fill:currentColor;stroke:none;transition:opacity .18s,transform .18s cubic-bezier(.22,1,.36,1)}
.oc-play{transform:translateX(14%)}
.oc-pause,.oc-btn[aria-pressed=true] .oc-play{opacity:0;scale:.8}.oc-btn[aria-pressed=true] .oc-pause{opacity:1;scale:1}
.before .oc-play{transform:none}
.oc-guide{position:absolute;left:50%;top:50%;width:120px;height:120px;translate:-50% -50%;pointer-events:none;background:linear-gradient(#ffb64888,#ffb64888) center/1px 100% no-repeat,linear-gradient(#ffb64888,#ffb64888) center/100% 1px no-repeat}
.oc-cap{position:absolute;bottom:12px;left:0;right:0;text-align:center;font-size:11px;color:var(--mute)}`,
j:({s,$,$$})=>{const b=$('.oc-btn');b.setAttribute('aria-pressed','false');b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Pause':'Play')};
$$('.cmp-b').forEach(x=>x.onclick=()=>{s.classList.toggle('before',x.textContent==='Before');$$('.cmp-b').forEach(y=>y.setAttribute('aria-pressed',y===x))})}});

ui('concentric-radius',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><article class="cr"><div class="cr-in"><span class="cr-tag">New</span><b>Studio speaker</b><small>Warm, room-filling sound</small></div></article><label class="cr-ctl" data-demo>Padding <input type="range" min="2" max="28" value="10" aria-label="Padding"><output>10px</output></label>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.cr{--outer-r:24px;--pad:10px;width:190px;padding:var(--pad);border-radius:var(--outer-r);background:#1d2448;border:1px solid rgb(255 255 255 / .08);transition:padding .25s cubic-bezier(.22,1,.36,1)}
.cr-in{display:grid;gap:3px;align-content:end;height:118px;padding:12px;border-radius:max(0px,calc(var(--outer-r) - var(--pad)));background:radial-gradient(120% 90% at 80% 10%,#ff6b9d,#7c6cff 55%,#2b2470);transition:border-radius .25s cubic-bezier(.22,1,.36,1)}
.cr-in b{font-size:14px}.cr-in small{color:#ffffffcc;font-size:11px}
.cr-tag{justify-self:start;margin-bottom:auto;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:600;background:rgb(255 255 255 / .2);backdrop-filter:blur(6px)}
.before .cr-in{border-radius:var(--outer-r)}
.cr-ctl{position:absolute;bottom:10px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:8px;font-size:11px;color:var(--mute)}.cr-ctl input{width:96px;accent-color:var(--a)}.cr-ctl output{width:30px}`,
j:({s,$,$$})=>{const r=$('.cr-ctl input');r.oninput=()=>{$('.cr').style.setProperty('--pad',r.value+'px');$('.cr-ctl output').textContent=r.value+'px'};
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('alpha-borders',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="ab-bg"><article class="ab-card"><span class="ab-img" role="img" aria-label="Product photo"></span><div><b>Linen shirt</b><small>Ivory, size M</small></div></article></div><div class="ab-pick" role="group" aria-label="Background" data-demo><button type="button" aria-pressed="true" data-bg="paper">Paper</button><button type="button" aria-pressed="false" data-bg="tint">Tint</button><button type="button" aria-pressed="false" data-bg="photo">Photo</button></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.ab-bg{display:grid;place-items:center;width:230px;height:140px;border-radius:18px;background:#f6f6f8;transition:background .3s}
.ab-bg[data-bg=tint]{background:#ffe7d6}.ab-bg[data-bg=photo]{background:radial-gradient(70% 90% at 20% 20%,#ffd166,transparent),radial-gradient(80% 90% at 90% 80%,#06d6a0,transparent),#118ab2}
.ab-card{display:flex;align-items:center;gap:10px;padding:10px 14px 10px 10px;border-radius:14px;color:#18181b;background:rgb(255 255 255 / .7);backdrop-filter:blur(10px);border:1px solid rgb(0 0 0 / .08)}
.ab-card b{display:block;font-size:13px}.ab-card small{color:#71717a;font-size:11px}
.ab-img{width:44px;height:44px;border-radius:10px;background:linear-gradient(160deg,#fbfbf7,#ecebe4);outline:1px solid rgb(0 0 0 / .1);outline-offset:-1px}
.before .ab-card{border-color:#c9c9d1}.before .ab-img{outline:0}
.ab-pick{position:absolute;bottom:10px;display:flex;gap:6px}.ab-pick button{padding:3px 10px;font-size:11px;border-radius:999px}.ab-pick [aria-pressed=true]{border-color:var(--a);color:#fff}`,
j:({s,$,$$})=>{$$('.ab-pick button').forEach(b=>b.onclick=()=>{$('.ab-bg').dataset.bg=b.dataset.bg;$$('.ab-pick button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('layered-shadows',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="ls-paper"><button type="button" class="ls-card"><b>Pro plan</b><small>Hover or focus to lift</small></button></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.ls-paper{display:grid;place-items:center;width:240px;height:170px;border-radius:18px;background:#f4f4f6}
.ls-card{position:relative;display:grid;gap:4px;text-align:left;width:150px;padding:18px;border:0;border-radius:14px;color:#18181b;background:#fff;
box-shadow:0 0 0 1px rgb(0 0 0 / .06),0 1px 1px rgb(0 0 0 / .06),0 4px 8px rgb(0 0 0 / .06),0 16px 32px rgb(0 0 0 / .08);transition:transform .2s cubic-bezier(.22,1,.36,1)}
.ls-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .2s cubic-bezier(.22,1,.36,1);
box-shadow:0 2px 2px rgb(0 0 0 / .05),0 8px 16px rgb(0 0 0 / .07),0 24px 48px rgb(0 0 0 / .1)}
.ls-card:hover,.ls-card:focus-visible{transform:translateY(-3px)}.ls-card:hover::after,.ls-card:focus-visible::after{opacity:1}
.ls-card b{font-size:14px}.ls-card small{color:#71717a;font-size:11px}
.before .ls-card{box-shadow:0 10px 24px rgb(0 0 0 / .35)}.before .ls-card::after{display:none}`,
j:({s,$$})=>{$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('balanced-headlines',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><section class="bh"><h3 class="bh-h">Small details make the whole product feel considered</h3><p class="bh-p">Balance the heading and let the paragraph avoid a single word left alone on its last line.</p></section><label class="bh-ctl" data-demo>Width <input type="range" min="150" max="260" value="200" aria-label="Width"></label>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.bh{width:200px;display:grid;gap:8px;padding:6px 0;outline:1px dashed rgb(255 255 255 / .14);outline-offset:6px}
.bh-h{font-size:19px;line-height:1.2;letter-spacing:-.01em;text-wrap:balance}
.bh-p{font-size:12px;line-height:1.5;color:var(--mute);text-wrap:pretty}
.before .bh-h,.before .bh-p{text-wrap:wrap}
.bh-ctl{position:absolute;bottom:10px;display:flex;align-items:center;gap:8px;font-size:11px;color:var(--mute)}.bh-ctl input{width:110px;accent-color:var(--a)}`,
j:({s,$,$$})=>{const r=$('.bh-ctl input');r.oninput=()=>{$('.bh').style.width=r.value+'px'};
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('origin-aware-popover',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="op"><button type="button" class="op-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="op-menu">Options <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="op-menu" id="op-menu" role="menu" aria-label="Options"><button type="button" role="menuitem">Rename</button><button type="button" role="menuitem">Duplicate</button><button type="button" role="menuitem">Share</button></div></div><p class="op-cap" data-demo>Open it a few times and watch where it grows from.</p>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.op{position:absolute;top:34px;left:26px}
.op-btn{display:flex;align-items:center;gap:6px;padding:7px 12px;font-size:12px;font-weight:600;border-radius:10px}.op-btn svg{width:14px;height:14px;transition:transform .18s cubic-bezier(.22,1,.36,1)}.op-btn[aria-expanded=true] svg{transform:rotate(180deg)}
.op-menu{position:absolute;top:calc(100% + 6px);left:0;width:150px;display:grid;padding:5px;border-radius:12px;background:#1b2147;border:1px solid rgb(255 255 255 / .1);box-shadow:0 1px 1px #0004,0 8px 16px #0005,0 20px 40px #0006;
transform-origin:top left;opacity:0;transform:scale(.95);visibility:hidden;transition:opacity .12s ease-out,transform .12s ease-out,visibility 0s .12s}
.op-menu.open{opacity:1;transform:none;visibility:visible;transition:opacity .18s cubic-bezier(.22,1,.36,1),transform .18s cubic-bezier(.22,1,.36,1),visibility 0s}
.op-menu button{border:0;background:none;text-align:left;padding:7px 9px;font-size:12px;border-radius:8px}.op-menu button:hover,.op-menu button:focus-visible{background:rgb(255 255 255 / .08)}
.before .op-menu{transform-origin:center}
.op-cap{position:absolute;bottom:12px;left:0;right:0;text-align:center;font-size:11px;color:var(--mute)}`,
j:({s,$,$$})=>{const btn=$('.op-btn'),m=$('.op-menu');const set=o=>{m.classList.toggle('open',o);btn.setAttribute('aria-expanded',String(o));if(o)m.querySelector('button').focus()};
btn.onclick=()=>set(!m.classList.contains('open'));
m.onkeydown=e=>{const items=$$('.op-menu button'),i=items.indexOf(e.target.closest('button'));if(e.key==='Escape'){set(false);btn.focus()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();items[(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()}};
$$('.op-menu button').forEach(b=>b.onclick=()=>{set(false);btn.focus()});
s.addEventListener('pointerdown',e=>{if(!e.target.closest('.op'))set(false)});
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));set(false)})}});

ui('strong-ease-out',{h:`<div class="se"><p class="se-l">Before <code>ease</code></p><div class="se-track"><span class="se-dot se-a"></span></div><p class="se-l">After <code>cubic-bezier(.22, 1, .36, 1)</code></p><div class="se-track"><span class="se-dot se-b"></span></div></div><button type="button" class="rp" data-demo>Run</button>`,
c:`.se{width:230px;display:grid;gap:6px}
.se-l{font-size:11px;color:var(--mute)}.se-l code{color:var(--ink);font:11px ui-monospace,SFMono-Regular,Menlo,monospace}
.se-track{position:relative;height:30px;margin-bottom:8px;border-radius:999px;background:rgb(255 255 255 / .06);box-shadow:inset 0 0 0 1px rgb(255 255 255 / .06)}
.se-dot{position:absolute;top:4px;left:4px;width:22px;height:22px;border-radius:50%;background:var(--warm);box-shadow:0 4px 12px #ffb64866}
.se-a{transition:transform .4s ease}
.se-b{background:var(--a);box-shadow:0 4px 12px #7c6cff88;transition:transform .4s cubic-bezier(.22,1,.36,1)}
.se.go .se-dot{transform:translateX(200px)}`,
j:({s,$})=>{const go=()=>$('.se').classList.toggle('go');$('.rp').onclick=go;$('.se').onclick=go}});

ui('masked-scroll-edges',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="ms"><p class="ms-h" id="ms-h">Flavours</p><div class="ms-row" role="group" aria-labelledby="ms-h"></div></div><p class="ms-cap" data-demo>Scroll the row sideways. The fade shows only where there is more.</p>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.ms{width:240px;display:grid;gap:8px}.ms-h{font-size:12px;font-weight:600}
.ms-row{--fs:0px;--fe:40px;display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;padding:2px 0 8px;scroll-padding-inline:40px;
mask-image:linear-gradient(90deg,#0000,#000 var(--fs),#000 calc(100% - var(--fe)),#0000)}
.ms-row button{flex:none;padding:6px 12px;font-size:12px;border-radius:999px;background:rgb(255 255 255 / .06);border-color:rgb(255 255 255 / .1)}
.ms-row button[aria-pressed=true]{background:var(--a);border-color:transparent;color:#fff}
.before .ms-row{mask-image:none}
.ms-cap{position:absolute;bottom:12px;left:0;right:0;text-align:center;font-size:11px;color:var(--mute)}`,
j:({s,$,$$})=>{const row=$('.ms-row'),F=40; /* F matches the 40px fade and scroll-padding-inline */
['Chocolate','Salted caramel','Mango','Cookies and cream','Vanilla','Pistachio','Strawberry','Coffee'].forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',String(i===0));b.onclick=()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));row.append(b)});
const edges=()=>{const left=row.scrollLeft,right=row.scrollWidth-row.clientWidth-left;row.style.setProperty('--fs',Math.max(0,Math.min(F,left))+'px');row.style.setProperty('--fe',Math.max(0,Math.min(F,right))+'px')};
row.addEventListener('scroll',edges,{passive:true});addEventListener('resize',edges);edges();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('tactile-press',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="tp"><button type="button" class="tp-btn">Add to cart</button><p class="tp-out" aria-live="polite"></p></div><p class="tp-cap" data-demo>Press and hold the button.</p>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.tp{display:grid;justify-items:center;gap:10px}
.tp-btn{padding:12px 26px;font-size:14px;font-weight:600;border:0;border-radius:12px;color:#fff;background:linear-gradient(#5b8cff,#2f5fe0);box-shadow:0 0 0 1px rgb(255 255 255 / .14) inset,0 1px 0 rgb(255 255 255 / .25) inset,0 6px 18px #2f5fe066;
transition:transform .12s cubic-bezier(.22,1,.36,1)}
.tp-btn:active,.tp-btn.down{transform:scale(.96)}
.before .tp-btn:active,.before .tp-btn.down{transform:none}
.tp-out{min-height:16px;font-size:12px;color:var(--ok)}
.tp-cap{position:absolute;bottom:12px;left:0;right:0;text-align:center;font-size:11px;color:var(--mute)}`,
j:({s,$,$$})=>{const b=$('.tp-btn');let n=0;b.onclick=()=>{n++;$('.tp-out').textContent=n===1?'Added to cart':'Added to cart ('+n+')'};
/* keyboard presses do not trigger :active in every browser, so mirror it with a class */
b.onkeydown=e=>{if(e.key===' '||e.key==='Enter')b.classList.add('down')};b.onkeyup=b.onblur=()=>b.classList.remove('down');
$$('.cmp-b').forEach(x=>x.onclick=()=>{s.classList.toggle('before',x.textContent==='Before');$$('.cmp-b').forEach(y=>y.setAttribute('aria-pressed',y===x))})}});
