/* Usability: everyday UX rules, each with a working component.
   Every demo has a Before / After switch (marked data-demo). The After state is the pattern;
   rules under .before only exist to show the mistake. Original code written from a tips reel. */

ui('sticky-primary-action',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="phone"><div class="scr"><p class="ttl" aria-live="polite">Cart</p><ul class="rows"></ul><div class="dock"><button type="button" class="cta">Continue</button></div></div></div><p class="cap" data-demo>Tap the button a few times. Watch where it sits.</p>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.phone{width:142px;height:196px;padding:8px;border-radius:24px;background:#0e1330;border:1px solid var(--line);box-shadow:0 18px 40px #0008}.scr{height:100%;display:flex;flex-direction:column;overflow:auto;scrollbar-width:none}.ttl{font-size:12px;font-weight:650;margin:4px 4px 8px}.rows{list-style:none;display:grid;gap:5px}.row{display:flex;justify-content:space-between;gap:6px;padding:7px 8px;border-radius:9px;background:var(--card);font-size:10px;color:var(--mute)}.row b{color:var(--ink);font-weight:600}.row.in{animation:in .32s cubic-bezier(.2,.8,.2,1) both}@keyframes in{from{opacity:0;transform:translateY(6px)}}
.dock{position:sticky;bottom:0;margin-top:auto;padding:16px 0 2px;background:linear-gradient(#0e133000,#0e1330 45%)}.cta{width:100%;padding:10px 0;border:0;border-radius:12px;background:var(--a);color:#fff;font-size:12px;font-weight:600;transition:transform .12s}.cta:active{transform:scale(.97)}
.before .dock{position:static;margin-top:8px;padding:0;background:none}.cap{width:110px;font-size:11px;color:var(--mute);line-height:1.4}`,
j:({s,$,$$,still})=>{const steps=[['Cart',[['Chocolate whey','$54.99'],['Shaker','$9.99']],'Continue'],['Shipping',[['Name','Sam Lee'],['Street','12 Park Rd'],['City','Pune'],['Postcode','411033'],['Phone','98765 43210']],'Continue'],['Review',[['2 items','$64.98'],['Delivery','Free']],'Place order'],['Done',[['Order','#4821'],['Arrives','Friday']],'Start over']];let i=0;
const E=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};const draw=()=>{const[t,rows,label]=steps[i];$('.ttl').textContent=t;$('.cta').textContent=label;$('.rows').replaceChildren(...rows.map(([k,v],n)=>{const li=E('li','row'+(still?'':' in'),E('span','',k),E('b','',v));li.style.animationDelay=n*40+'ms';return li}));$('.scr').scrollTop=0};
$('.cta').onclick=()=>{i=(i+1)%steps.length;draw()};draw();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));i=0;draw()})}});

ui('labels-above-inputs',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><form class="form" novalidate><div class="fld"><label class="lbl" for="la-email">Email</label><input class="inp" id="la-email" type="email" autocomplete="email" value="sam@example.co"></div><div class="fld"><label class="lbl" for="la-code">Promo code</label><input class="inp" id="la-code" autocomplete="off"></div></form>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.form{width:min(240px,86%);display:grid;gap:14px}.fld{display:grid;gap:6px}.lbl{font-size:12px;font-weight:600;transition:opacity .2s}.inp{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:13px;outline:none;transition:border-color .2s,box-shadow .2s}.inp::placeholder{color:var(--mute)}.inp:focus{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 30%,transparent)}
.before .lbl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`,
j:({s,$,$$})=>{const set=before=>{s.classList.toggle('before',before);$('#la-email').placeholder=before?'Email':'name@example.com';$('#la-code').placeholder=before?'Promo code':'Optional'};set(false);
$$('.cmp-b').forEach(b=>b.onclick=()=>{set(b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('errors-explain-fix',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><form class="form" novalidate><label class="lbl" for="ef-email">Email</label><div class="wrap"><input class="inp" id="ef-email" type="email" autocomplete="email" value="sam@example" aria-describedby="ef-msg"><svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div><p class="msg" id="ef-msg" aria-live="polite"></p><button class="go">Sign up</button></form>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.form{width:min(240px,86%);display:grid;gap:6px}.lbl{font-size:12px;font-weight:600}.wrap{position:relative}.inp{width:100%;padding:10px 34px 10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:13px;outline:none;transition:border-color .2s,box-shadow .2s}.inp:focus{box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 30%,transparent)}.inp[aria-invalid=true]{border-color:#ff6b6b}.ok .inp{border-color:var(--ok)}
.tick{position:absolute;right:10px;top:50%;width:18px;margin-top:-9px;stroke:var(--ok);stroke-dasharray:24;stroke-dashoffset:24;transition:stroke-dashoffset .3s ease-out}.ok .tick{stroke-dashoffset:0}
.msg{min-height:30px;font-size:11.5px;line-height:1.35;color:#ff8a8a}.ok .msg{color:var(--ok)}.go{margin-top:4px;padding:10px;border:0;border-radius:10px;background:var(--a);color:#fff;font-weight:600}`,
j:({s,$,$$,still})=>{const inp=$('.inp'),msg=$('.msg'),form=$('.form');let tried=false;
const why=v=>{v=v.trim();if(!v)return'Enter your email address.';if(!v.includes('@'))return'Add an @, like name@example.com.';const[a,d]=v.split('@');if(!a)return'Add your name before the @, like name@example.com.';if(!/\.[a-z]{2,}$/i.test(d||''))return'Add the ending after the @, like example.com.';return''};
const check=()=>{const e=why(inp.value),before=s.classList.contains('before');inp.setAttribute('aria-invalid',!!e);form.classList.toggle('ok',!e);msg.textContent=e?(before?'Invalid input.':e):(before?'':'Looks good.');return!e};
form.onsubmit=ev=>{ev.preventDefault();tried=true;if(!check()){inp.focus();still||s.classList.contains('before')||inp.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:240})}};
inp.oninput=()=>{if(tried)check()};inp.onblur=()=>{if(inp.value)tried=true,check()};
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));inp.value='sam@example';tried=false;inp.removeAttribute('aria-invalid');form.classList.remove('ok');msg.textContent=''})}});

ui('preserve-scroll',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="win"><div class="list"><p class="hd">Shop all</p><ul class="items"></ul></div><div class="detail" hidden><button type="button" class="back">‹ Back to list</button><p class="dn"></p><p class="dp"></p></div><p class="toast" role="status"></p></div><p class="cap" data-demo>Scroll down, open an item, then go back.</p>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.win{position:relative;width:168px;height:184px;border-radius:16px;background:#0e1330;border:1px solid var(--line);overflow:hidden}.list{height:100%;overflow:auto;scrollbar-width:thin}.hd{position:sticky;top:0;z-index:1;padding:10px 12px 8px;font-size:12px;font-weight:650;background:#0e1330}.items{list-style:none}.item{display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;border-top:1px solid #ffffff0d;border-radius:0;background:none;font-size:11px;text-align:left}.item:hover{background:#ffffff08}.sw{width:16px;height:16px;border-radius:5px;flex:none}.pr{margin-left:auto;color:var(--mute)}
.detail[hidden]{display:none}.detail{position:absolute;inset:0;padding:12px;display:grid;align-content:start;gap:8px;background:#0e1330;animation:slide .28s cubic-bezier(.2,.8,.2,1)}@keyframes slide{from{transform:translateX(30%);opacity:0}}.back{justify-self:start;border:0;background:none;padding:0;font-size:11px;color:var(--sky)}.dn{font-size:14px;font-weight:650}.dp{font-size:11px;color:var(--mute);line-height:1.5}
.toast{position:absolute;left:8px;right:8px;bottom:8px;padding:6px 8px;border-radius:8px;font-size:10.5px;text-align:center;color:#fff;opacity:0;transform:translateY(8px);transition:.25s}.toast.show{opacity:1;transform:none}.toast.good{background:#16855a}.toast.bad{background:#c0392b}.cap{width:96px;font-size:11px;color:var(--mute);line-height:1.4}`,
j:({s,$,$$})=>{const data=[['Vanilla whey','#e8d9b0','$54.99'],['Chocolate whey','#6b4226','$54.99'],['Strawberry','#f08fa0','$54.99'],['Matcha plant','#8fbf6a','$59.99'],['Salted caramel','#d99a4e','$57.99'],['Cookies and cream','#cfcfcf','$57.99'],['Banana','#f3d36b','$52.99'],['Mocha','#8a5a3c','$56.99'],['Blueberry','#5b6fd6','$55.99'],['Mint chip','#7fd1b9','$55.99'],['Coconut','#f5efe6','$53.99'],['Peanut butter','#c58b4b','$58.99']];
const list=$('.list'),detail=$('.detail'),toast=$('.toast');let y=0,last=0,tt;
const E=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};$('.items').replaceChildren(...data.map(([n,c,p],i)=>{const sw=E('span','sw');sw.style.background=c;const b=E('button','item',sw,n,E('span','pr',p));b.type='button';b.dataset.i=i;return E('li','',b)}));
const say=(t,good)=>{clearTimeout(tt);toast.textContent=t;toast.className='toast show '+(good?'good':'bad');tt=setTimeout(()=>toast.className='toast',1800)};
$$('.item').forEach(b=>b.onclick=()=>{last=+b.dataset.i;y=list.scrollTop;$('.dn').textContent=data[last][0];$('.dp').textContent='Sample product page. '+data[last][2]+' for 1 kg, about 33 servings.';list.hidden=true;detail.hidden=false;$('.back').focus()});
$('.back').onclick=()=>{detail.hidden=true;list.hidden=false;if(s.classList.contains('before')){list.scrollTop=0;say('Back at the top. Where was I?',false)}else{list.scrollTop=y;$$('.item')[last].focus({preventScroll:true});say('Right where you left off',true)}};
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));detail.hidden=true;list.hidden=false;list.scrollTop=0})}});

ui('step-progress',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><form class="card" novalidate><ol class="segs" aria-label="Checkout steps"><li class="seg"><span class="sr">Delivery</span></li><li class="seg"><span class="sr">Payment</span></li><li class="seg"><span class="sr">Review</span></li></ol><p class="where" aria-live="polite"></p><p class="ttl"></p><div class="body"></div><div class="nav"><button type="button" class="bk">Back</button><button class="nx">Continue</button></div></form>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.card{width:min(250px,88%);display:grid;gap:7px;padding:14px;border-radius:16px;background:#0e1330;border:1px solid var(--line)}.segs{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.seg{position:relative;height:5px;border-radius:3px;background:var(--line);overflow:hidden}.seg::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(90deg,var(--warm),#ff8a3d);transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.2,.8,.2,1)}.seg.fill::after{transform:none}
.where{font-size:10.5px;font-weight:600;color:var(--warm)}.ttl{font-size:13px;font-weight:650}.body{display:grid;gap:5px;min-height:56px;font-size:11px;color:var(--mute)}.field{display:grid;gap:3px}.inp{width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--line);background:var(--card);font-size:11.5px}
.nav{display:flex;justify-content:space-between;gap:8px}.bk,.nx{padding:8px 12px;border-radius:10px;font-size:12px}.bk{border:0;background:none;color:var(--mute)}.bk[disabled]{visibility:hidden}.nx{border:0;background:var(--a);color:#fff;font-weight:600}
.before .segs,.before .where{display:none}`,
j:({s,$,$$})=>{const steps=[['Delivery','<label class="field">Address<input class="inp" autocomplete="street-address" value="12 Park Rd, Pune"></label>'],['Payment','<label class="field">Card number<input class="inp" inputmode="numeric" autocomplete="cc-number" value="4242 4242 4242 4242"></label>'],['Review','<p>2 items, free delivery</p><p><b>Total $64.98</b></p>']];let i=0,done=false;
const draw=()=>{const[t,b]=steps[i];$('.ttl').textContent=done?'Order placed':t;$('.body').innerHTML=done?'<p>Thanks! We have emailed your receipt.</p>':b;$('.where').textContent=done?'All done':`Step ${i+1} of 3${i===2?' · almost done':''}`;$$('.seg').forEach((g,n)=>{g.classList.toggle('fill',done||n<=i);n===i&&!done?g.setAttribute('aria-current','step'):g.removeAttribute('aria-current')});$('.nx').textContent=done?'Start over':i===2?'Place order':'Continue';$('.bk').disabled=i===0||done};
$('.card').onsubmit=e=>{e.preventDefault();if(done){done=false;i=0}else if(i===2)done=true;else i++;draw()};$('.bk').onclick=()=>{i=Math.max(0,i-1);draw()};draw();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));i=0;done=false;draw()})}});

ui('obvious-selection',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><fieldset class="fs"><legend class="lg">Choose a plan</legend><label class="opt"><input class="rd" type="radio" name="os-plan" value="monthly"><span class="nm">Monthly</span><span class="pr">$54.99</span><span class="ck" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span></label><label class="opt"><input class="rd" type="radio" name="os-plan" value="biweekly" checked><span class="nm">Every 2 weeks</span><span class="pr">$49.99</span><span class="ck" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span></label><label class="opt"><input class="rd" type="radio" name="os-plan" value="once"><span class="nm">One-time</span><span class="pr">$59.99</span><span class="ck" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span></label></fieldset>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.fs{width:min(240px,86%);border:0;display:grid;gap:7px}.lg{font-size:12px;font-weight:650;margin-bottom:6px}.opt{position:relative;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);font-size:12px;cursor:pointer;transition:border-color .2s,background .2s,box-shadow .2s}.opt:hover{border-color:#3a4378}
.rd{position:absolute;opacity:0;pointer-events:none}.pr{margin-left:auto;color:var(--mute);font-size:11px}.ck{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--line);display:grid;place-items:center;transition:background .2s,border-color .2s}.ck svg{width:12px;stroke:#fff;stroke-width:3;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .25s ease-out .05s}
.opt:has(.rd:checked){border-color:var(--a);box-shadow:inset 0 0 0 1px var(--a);background:color-mix(in srgb,var(--a) 14%,var(--card))}.opt:has(.rd:checked) .nm{font-weight:650}.opt:has(.rd:checked) .ck{background:var(--a);border-color:var(--a)}.opt:has(.rd:checked) .ck svg{stroke-dashoffset:0}.opt:has(.rd:focus-visible){outline:2px solid var(--sky);outline-offset:2px}
.before .opt:has(.rd:checked){border-color:var(--line);box-shadow:none;background:#1d2446}.before .opt:has(.rd:checked) .nm{font-weight:400}.before .ck{visibility:hidden}`,
j:({s,$$})=>{$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});

ui('separate-destructive',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="card"><p class="ttl">Edit subscription</p><dl class="dl"><div class="r"><dt class="k">Flavour</dt><dd class="v">Chocolate</dd></div><div class="r"><dt class="k">Size</dt><dd class="v">2 lb</dd></div><div class="r"><dt class="k">Every</dt><dd class="v">4 weeks</dd></div></dl><div class="acts"><button type="button" class="del"><span class="dl-t">Delete</span><i class="fuse"></i></button><button type="button" class="save">Save</button></div><p class="st" role="status"></p></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.card{width:min(250px,88%);padding:14px;border-radius:16px;background:#0e1330;border:1px solid var(--line);display:grid;gap:8px}.ttl{font-size:13px;font-weight:650}.dl{display:grid;gap:5px;font-size:11px;transition:opacity .3s}.r{display:flex;justify-content:space-between;padding-bottom:5px;border-bottom:1px solid #ffffff0d}.k{color:var(--mute)}.v{font-weight:600}.gone .dl{opacity:.3;text-decoration:line-through}
.acts{display:flex;justify-content:space-between;align-items:center;margin-top:4px}.del{position:relative;border:0;background:none;padding:8px 2px;font-size:12px;color:#ff7070;font-weight:600;overflow:hidden}.fuse{position:absolute;left:0;right:0;bottom:4px;height:2px;background:currentColor;transform:scaleX(0);transform-origin:left}.armed .fuse{animation:fuse 3s linear forwards}@keyframes fuse{from{transform:none}to{transform:scaleX(0)}}.save{padding:8px 18px;border:0;border-radius:10px;background:var(--a);color:#fff;font-weight:600}
.st{min-height:15px;font-size:11px;color:var(--mute)}.before .acts{justify-content:flex-end;gap:6px}.before .del{padding:8px 14px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-weight:400}`,
j:({s,$,$$})=>{const del=$('.del'),st=$('.st'),card=$('.card');let armed=false,t;
const reset=()=>{clearTimeout(t);armed=false;del.classList.remove('armed');$('.dl-t').textContent='Delete';card.classList.remove('gone')};
del.onclick=()=>{if(s.classList.contains('before')||armed){reset();card.classList.add('gone');st.textContent=s.classList.contains('before')?'Subscription deleted. You meant to tap Save?':'Subscription deleted.';t=setTimeout(()=>{reset();st.textContent=''},2200);return}armed=true;del.classList.add('armed');$('.dl-t').textContent='Tap again to delete';st.textContent='Delete this subscription? Tap again within 3 seconds.';t=setTimeout(()=>{reset();st.textContent=''},3000)};
$('.save').onclick=()=>{reset();st.textContent='Changes saved.'};
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));reset();st.textContent=''})}});

ui('teaching-empty-state',{h:`<template class="t-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg></template><div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="box"><label class="sr" for="es-q">Search products</label><div class="bar"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg><input class="q" id="es-q" type="search" value="vegan cookies" autocomplete="off"></div><p class="sr cnt" aria-live="polite"></p><ul class="res"></ul><div class="empty"></div></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.box{width:min(250px,88%);height:172px;display:grid;grid-template-rows:auto 1fr;gap:8px;margin-top:14px}.bar{display:flex;align-items:center;gap:6px;padding:0 10px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.bar:focus-within{border-color:var(--a)}.ic{width:15px;flex:none;color:var(--mute)}.q{flex:1;min-width:0;padding:9px 0;border:0;background:none;outline:none;font-size:12px}
.res{list-style:none;display:grid;gap:4px;align-content:start;font-size:11.5px}.res li{padding:7px 10px;border-radius:9px;background:var(--card)}.res:empty{display:none}
.empty{display:grid;justify-items:center;align-content:center;gap:5px;text-align:center}.empty:empty{display:none}.badge{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--warm) 22%,transparent);color:var(--warm)}.badge svg{width:14px}.eh{font-size:12px;font-weight:650}.et{font-size:10.5px;color:var(--mute)}.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:3px}.chip{padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:10.5px}.chip:first-child{background:var(--ink);color:#0e1330;border-color:transparent;font-weight:600}.empty.pop{animation:pop .3s cubic-bezier(.2,.8,.2,1)}@keyframes pop{from{opacity:0;transform:translateY(6px)}}
.plain{font-size:11.5px;color:var(--mute)}`,
j:({s,$,$$,still})=>{const items=['Vegan protein','Vegan protein bar','Chocolate whey','Cookies and cream whey','Oat cookie bites','Snacks variety box','Best sellers bundle'];const q=$('.q'),res=$('.res'),empty=$('.empty'),cnt=$('.cnt');
const E=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};
const run=()=>{const words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);const hits=words.length?items.filter(n=>words.every(w=>n.toLowerCase().includes(w))):items;res.replaceChildren(...hits.slice(0,4).map(n=>E('li','',n)));cnt.textContent=hits.length+' results';
if(hits.length){empty.replaceChildren();return}
if(s.classList.contains('before')){empty.replaceChildren(E('p','plain','No results.'));return}
const shorter=words.slice(0,-1).join(' ')||words[0].slice(0,4);
const chip=(q2,label)=>{const b=E('button','chip',label);b.type='button';b.dataset.q=q2;return b};const badge=E('span','badge');badge.append($('.t-ico').content.cloneNode(true));empty.replaceChildren(badge,E('p','eh','No matches for “'+q.value.trim()+'”'),E('p','et','Try a shorter search, or browse:'),E('div','chips',chip(shorter,'Try “'+shorter+'”'),chip('snacks','Snacks'),chip('best sellers','Best sellers')));
still||(empty.classList.remove('pop'),void empty.offsetWidth,empty.classList.add('pop'));
empty.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{q.value=c.dataset.q;run();q.focus()})};
q.oninput=run;run();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));q.value='vegan cookies';run()})}});

ui('explain-disabled',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><form class="form" novalidate><label class="lbl" for="ed-email">Email</label><input class="inp" id="ed-email" type="email" autocomplete="email" value="sam@example.com"><label class="chk"><input class="cb" type="checkbox"><span class="box" aria-hidden="true"></span>I agree to the terms</label><button class="go" aria-disabled="true" aria-describedby="ed-why">Continue</button><p class="why" id="ed-why"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg><span class="why-t">Accept the terms to continue.</span></p></form>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.form{width:min(240px,86%);display:grid;gap:7px}.lbl{font-size:12px;font-weight:600}.inp{width:100%;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:12.5px}
.chk{position:relative;display:flex;align-items:center;gap:8px;padding:6px;margin:0 -6px;border-radius:9px;font-size:12px;cursor:pointer}.cb{position:absolute;opacity:0;width:18px;height:18px;margin:0;cursor:pointer}.box{width:16px;height:16px;border-radius:5px;border:1.5px solid var(--mute);display:grid;place-items:center;transition:.2s}.cb:checked+.box{background:var(--a);border-color:var(--a)}.cb:checked+.box::after{content:"";width:8px;height:4px;border:2px solid #fff;border-top:0;border-right:0;transform:translateY(-1px) rotate(-45deg)}.cb:focus-visible+.box{outline:2px solid var(--sky);outline-offset:2px}.chk.nudge{animation:nudge .6s ease-out}@keyframes nudge{0%,100%{background:transparent}30%{background:color-mix(in srgb,var(--warm) 25%,transparent)}}
.go{padding:10px;border:0;border-radius:10px;background:var(--a);color:#fff;font-weight:600;transition:background .2s,color .2s}.go[aria-disabled=true],.go:disabled{background:var(--line);color:var(--mute);cursor:not-allowed}
.why{display:flex;align-items:center;gap:5px;min-height:16px;font-size:11px;color:var(--warm)}.why svg{width:13px;flex:none}.why:not(.on){visibility:hidden}.before .why{display:none}`,
j:({s,$,$$,still})=>{const cb=$('.cb'),go=$('.go'),why=$('.why'),chk=$('.chk');
const sync=()=>{const ok=cb.checked,before=s.classList.contains('before');go.textContent='Continue';if(before){go.disabled=!ok;go.removeAttribute('aria-disabled')}else{go.disabled=false;go.setAttribute('aria-disabled',!ok)}why.classList.toggle('on',!ok);$('.why-t').textContent=ok?'':'Accept the terms to continue.'};
cb.onchange=sync;
$('.form').onsubmit=e=>{e.preventDefault();if(go.getAttribute('aria-disabled')==='true'){cb.focus();if(!still){chk.classList.remove('nudge');void chk.offsetWidth;chk.classList.add('nudge')}return}go.textContent='Done ✓'};
sync();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));cb.checked=false;sync()})}});

ui('readable-line-length',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="col"><div class="view"><div class="page"><h3 class="h">Delivery and changes</h3><p class="tx">Your first order ships within two business days. You can pause, skip or change your flavour at any time from your account page. Changes made before 9 PM the night before renewal apply to the next delivery. If you are away, skip a month instead of cancelling, so you keep your price and any free gifts attached to your plan.</p></div></div><p class="meter" aria-live="polite" data-demo></p></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.col{display:grid;justify-items:center;gap:8px;margin-top:16px}.view{width:268px;height:142px;border-radius:12px;overflow:hidden;background:#f6f4ef;border:1px solid var(--line)}.page{width:820px;padding:30px 28px;transform:scale(.3268);transform-origin:0 0;color:#1d1b18}
.h{font:700 26px/1.2 Georgia,serif;margin-bottom:12px}.tx{max-width:60ch;font:17px/1.65 Georgia,serif;transition:max-width .45s cubic-bezier(.2,.8,.2,1),line-height .3s}.before .tx{max-width:764px;line-height:1.35;font-size:14px}
.meter{font-size:11.5px;color:var(--mute)}.meter b{color:var(--ink)}.meter .good{color:var(--ok)}.meter .bad{color:#ff8a8a}`,
j:({s,$,$$,still})=>{const tx=$('.tx'),m=$('.meter');
const measure=()=>{const cs=getComputedStyle(tx),c=document.createElement('canvas').getContext('2d');c.font=`${cs.fontSize} ${cs.fontFamily}`;const sample='Your first order ships within two business days. You can pause, skip or change',avg=c.measureText(sample).width/sample.length;const n=Math.round(parseFloat(cs.width)/avg),good=n>=45&&n<=75;{const b=document.createElement('b'),v=document.createElement('span');b.textContent=n;v.className=good?'good':'bad';v.textContent=good?'easy to read':'too long';m.replaceChildren('About ',b,' characters per line · ',v,' (aim for 45 to 75)')}};
tx.addEventListener('transitionend',measure);measure();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));still?measure():setTimeout(measure,480)})}});

/* Usability, second set: ten more everyday UX rules from a follow-up tips reel. Same Before / After switch. */
{
const CMP=`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>`;
const CMPC=`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;

ui('text-before-assets',{h:`${CMP}<section class="shop" aria-label="Best sellers"><p class="hd">Best sellers</p><ul class="grid"><li class="it"><div class="ph" role="img" aria-label="Vanilla whey tub" style="--c:#e8d3a8"></div><p class="nm">Vanilla Whey</p><p class="pr">$54.99</p></li><li class="it"><div class="ph" role="img" aria-label="Chocolate whey tub" style="--c:#8a5a3c"></div><p class="nm">Chocolate Whey</p><p class="pr">$54.99</p></li><li class="it"><div class="ph" role="img" aria-label="Matcha plant protein tub" style="--c:#8fb573"></div><p class="nm">Matcha Plant</p><p class="pr">$59.99</p></li></ul></section><button type="button" class="rl rp" data-demo>Reload</button>`,
c:`${CMPC}.shop{width:min(250px,84%)}.hd{font-size:12px;font-weight:650;margin-bottom:8px}.grid{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-items:start}.it{display:grid;gap:3px}
.ph{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;background:color-mix(in srgb,var(--c) 16%,var(--card))}.ph::after{content:'';position:absolute;inset:0;background:radial-gradient(60% 55% at 38% 30%,#ffffff70,transparent 65%),var(--c);opacity:0;transition:opacity .4s ease-out}.on .ph::after{opacity:1}
.nm{font-size:10.5px;font-weight:600;line-height:1.25}.pr{font-size:10px;color:var(--mute)}
.before .ph{aspect-ratio:auto;height:0}.before .on .ph{height:auto;aspect-ratio:1}.before .it:not(.on) :is(.nm,.pr){visibility:hidden}`,
j:({s,$,$$})=>{let t=[];
const load=()=>{t.forEach(clearTimeout);t=[];$$('.it').forEach((it,i)=>{it.classList.remove('on');t.push(setTimeout(()=>it.classList.add('on'),[900,1700,600][i]))})};/* demo only: fakes slow image loads */
$('.rl').onclick=load;load();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));load()})}});

ui('undo-not-confirm',{h:`${CMP}<div class="cart"><p class="hd">Your cart</p><ul class="rows"></ul><div class="ask" role="alertdialog" aria-label="Remove item?" hidden><p>Remove this item?</p><div><button type="button" class="no">Cancel</button><button type="button" class="yes">Remove</button></div></div></div><div class="toast"><span class="tm"></span><button type="button" class="undo">Undo</button><i class="bar"></i></div><p class="sr" role="status"></p><button type="button" class="fill rp" data-demo>Refill</button>`,
c:`${CMPC}.cart{position:relative;width:min(230px,80%);margin-bottom:24px}.hd{font-size:12px;font-weight:650;margin-bottom:4px}.rows{list-style:none;display:grid}
.row{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:11.5px;overflow:hidden}.sw{width:18px;height:18px;flex:none;border-radius:5px;background:var(--c)}.nm{flex:1;font-weight:600}.pr{font-size:10.5px;color:var(--mute)}.rm{padding:2px 6px;border:0;background:none;color:#ff8a8a;font-size:10.5px}.empty{padding:10px 0;font-size:11px;color:var(--mute)}
.ask{position:absolute;inset:-6px;display:grid;place-content:center;gap:10px;text-align:center;border-radius:14px;background:#0e1330f2;font-size:12px}.ask[hidden]{display:none}.ask div{display:flex;gap:8px;justify-content:center}.ask button{padding:6px 12px;font-size:11.5px}.yes{background:#c9363c;border-color:transparent;color:#fff}
.toast{position:absolute;left:10px;bottom:10px;display:flex;align-items:center;gap:10px;padding:7px 8px 9px 12px;border-radius:12px;background:#eef1ff;color:#0a0d1f;font-size:11.5px;overflow:hidden;visibility:hidden;transform:translateY(150%);transition:transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s .3s}.toast.show{visibility:visible;transform:none;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.undo{padding:3px 9px;border:0;background:none;color:#4b3bdb;font-size:11.5px;font-weight:700}.bar{position:absolute;left:0;bottom:0;width:100%;height:3px;background:var(--a);transform-origin:left}.show .bar{animation:shrink 5s linear forwards}.hold .bar{animation-play-state:paused}@keyframes shrink{to{transform:scaleX(0)}}`,
j:({s,$,$$,still})=>{const all=[['Vanilla Whey','$54.99','#e8d3a8'],['Chocolate Whey','$54.99','#8a5a3c'],['Matcha Plant','$59.99','#8fb573']];
const rows=$('.rows'),toast=$('.toast'),bar=$('.bar'),sr=$('.sr'),ask=$('.ask');let items=all.slice(),last=null,timer,busy=false;
const E=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};const draw=()=>{rows.replaceChildren(...(items.length?items.map(([n,p,c],i)=>{const sw=E('i','sw');sw.style.setProperty('--c',c);const rm=E('button','rm','Remove');rm.type='button';rm.setAttribute('aria-label','Remove '+n);const li=E('li','row',sw,E('span','nm',n),E('span','pr',p),rm);li.dataset.i=i;return li}):[E('li','empty','Your cart is empty.')]))};
const hide=()=>{clearTimeout(timer);toast.classList.remove('show','hold');last=null};
const arm=()=>{clearTimeout(timer);toast.classList.remove('hold');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';timer=setTimeout(hide,5000)};
const collapse=(li,done)=>{if(still||!li.animate)return done();li.animate([{height:li.offsetHeight+'px',opacity:1},{height:'0px',paddingTop:'0px',paddingBottom:'0px',opacity:0}],{duration:220,easing:'cubic-bezier(.4,0,1,1)'}).onfinish=done};
const remove=i=>{const it=items[i];
if(s.classList.contains('before')){ask.hidden=false;$('.yes').focus();$('.yes').onclick=()=>{ask.hidden=true;items.splice(i,1);draw();sr.textContent=it[0]+' removed.'};$('.no').onclick=()=>{ask.hidden=true;rows.children[i].querySelector('.rm').focus()};return}
if(busy)return;busy=true;collapse(rows.children[i],()=>{busy=false;items.splice(i,1);draw();last={it,i};$('.tm').textContent=it[0]+' removed';sr.textContent=it[0]+' removed. Undo is available for 5 seconds.';toast.classList.add('show');arm()})};
rows.onclick=e=>{const b=e.target.closest('.rm');if(b)remove(+b.closest('.row').dataset.i)};
$('.undo').onclick=()=>{if(!last)return;const{it,i}=last;items.splice(i,0,it);hide();draw();sr.textContent=it[0]+' is back in your cart.';rows.children[i].querySelector('.rm').focus()};
const hold=()=>{if(toast.classList.contains('show')){clearTimeout(timer);toast.classList.add('hold')}},go=()=>{if(toast.classList.contains('show')&&!toast.matches(':hover,:focus-within'))arm()};
toast.onmouseenter=hold;toast.onfocusin=hold;toast.onmouseleave=go;toast.onfocusout=()=>setTimeout(go);
const reset=()=>{items=all.slice();hide();ask.hidden=true;draw()};$('.fill').onclick=reset;draw();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));reset()})}});

ui('differences-only',{h:`${CMP}<div class="tbl"><div class="top"><p class="hd" id="do-h">Compare</p><button type="button" class="sw" role="switch" aria-checked="false">Differences only<i aria-hidden="true"></i></button></div><table aria-labelledby="do-h"><thead><tr><th scope="col"><span class="sr">Detail</span></th><th scope="col">Whey</th><th scope="col">Plant</th></tr></thead><tbody></tbody></table><p class="sr" role="status"></p></div>`,
c:`${CMPC}.tbl{width:min(250px,84%);margin-top:14px}.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.hd{font-size:12px;font-weight:650}
.sw{display:flex;align-items:center;gap:6px;padding:2px 0;border:0;background:none;font-size:10.5px;color:var(--mute)}.sw i{position:relative;width:26px;height:15px;border-radius:9px;background:var(--line);transition:background .2s}.sw i::after{content:'';position:absolute;top:2px;left:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:transform .2s cubic-bezier(.2,.8,.2,1)}.sw[aria-checked=true]{color:var(--ink)}.sw[aria-checked=true] i{background:var(--a)}.sw[aria-checked=true] i::after{transform:translateX(11px)}
table{width:100%;border-collapse:collapse;font-size:10.5px}th{padding:3px 6px;text-align:left;font-weight:600;color:var(--mute);border-bottom:1px solid var(--line)}td{padding:3px 6px;line-height:1.35;border-bottom:1px solid #2a315866;transition:line-height .3s cubic-bezier(.2,.8,.2,1),padding .3s cubic-bezier(.2,.8,.2,1),opacity .2s,background .3s}td:first-child{color:var(--mute)}
.diff td{background:color-mix(in srgb,var(--warm) 13%,transparent);font-weight:600}.diff td:first-child{color:var(--ink)}.on .same td{line-height:0;padding-top:0;padding-bottom:0;opacity:0;border-color:transparent}
.before .sw{display:none}.before .diff td{background:none;font-weight:400}.before .diff td:first-child{color:var(--mute)}`,
j:({s,$,$$,still})=>{const data=[['Protein','25 g','25 g'],['Servings','30','30'],['Sugar','1 g','1 g'],['Source','Milk','Pea'],['Price','$54.99','$59.99'],['Shipping','Free','Free']];
const tbl=$('.tbl'),sw=$('.sw'),sr=$('[role=status]');let t;
data.forEach(([k,...v])=>{const tr=document.createElement('tr');tr.className=new Set(v).size>1?'diff':'same';[k,...v].forEach(x=>{const td=document.createElement('td');td.textContent=x;tr.append(td)});$('tbody').append(tr)});
const set=on=>{clearTimeout(t);sw.setAttribute('aria-checked',on);const same=$$('.same');
if(on){tbl.classList.add('on');t=setTimeout(()=>same.forEach(r=>r.hidden=true),still?0:300);sr.textContent=`Showing ${data.length-same.length} rows that differ.`}
else{same.forEach(r=>r.hidden=false);void tbl.offsetWidth;tbl.classList.remove('on');sr.textContent=`Showing all ${data.length} rows.`}};
sw.onclick=()=>set(sw.getAttribute('aria-checked')!=='true');
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));set(false);sr.textContent=''})}});

/* Rules follow NIST SP 800-63B-4: length and a check against common and breached passwords, no character-mix rules.
   The strength meter is guidance only; the toy estimate here stands in for a real estimator such as zxcvbn. */
ui('password-rules',{h:`${CMP}<form class="form" novalidate><label class="lbl" for="pw-in">Create password</label><div class="wrap"><input class="inp" id="pw-in" type="password" autocomplete="new-password" value="shopper1" aria-describedby="pw-rules pw-str pw-msg"><button type="button" class="eye" aria-pressed="false" aria-label="Show password">Show</button></div><ul class="rules" id="pw-rules"><li data-r="len"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M5 8.3l2 2 4-4.3"/></svg>15 or more characters<span class="sr st"></span></li><li data-r="common"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M5 8.3l2 2 4-4.3"/></svg>Not a common password<span class="sr st"></span></li></ul><div class="str"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span id="pw-str">Strength: too weak</span></div><p class="msg" id="pw-msg" aria-live="polite"></p><button class="go">Create account</button></form>`,
c:`${CMPC}.form{width:min(240px,84%);display:grid;gap:6px;margin-top:12px}.lbl{font-size:12px;font-weight:600}.wrap{position:relative}
.inp{width:100%;padding:9px 58px 9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:13px;outline:none;transition:border-color .2s,box-shadow .2s}.inp:focus{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 30%,transparent)}.inp[aria-invalid=true]{border-color:#ff6b6b}.ok .inp{border-color:var(--ok)}
.eye{position:absolute;right:5px;top:50%;transform:translateY(-50%);padding:3px 8px;border-radius:7px;font-size:10.5px}
.rules{list-style:none;display:grid;gap:3px;font-size:11px;color:var(--mute)}.rules li{display:flex;align-items:center;gap:6px;transition:color .2s}.rules svg{width:13px;height:13px;stroke-width:1.6}.rules circle{transition:fill .2s,stroke .2s}.rules path{stroke:#0a0d1f;stroke-dasharray:10;stroke-dashoffset:10;transition:stroke-dashoffset .25s ease-out}
.rules .met{color:var(--ok)}.met circle{fill:var(--ok);stroke:var(--ok)}.met path{stroke-dashoffset:0}
.str{display:flex;align-items:center;gap:8px;font-size:10.5px;color:var(--mute)}.bars{display:flex;gap:3px;flex:1}.bars i{flex:1;height:4px;border-radius:2px;background:var(--line);transition:background .25s}
.s1 .bars i:nth-child(1){background:#ff8a8a}.s2 .bars i:nth-child(-n+2){background:var(--warm)}.s3 .bars i{background:var(--ok)}
.msg{min-height:15px;font-size:11px;color:#ff8a8a}.ok .msg{color:var(--ok)}.go{padding:9px;border:0;border-radius:10px;background:var(--a);color:var(--on-a);font-weight:600}
.before .rules,.before .str{display:none}`,
j:({s,$,$$})=>{const inp=$('.inp'),msg=$('.msg'),form=$('.form'),eye=$('.eye'),str=$('.str'),lab=$('#pw-str');let tried=false;
/* demo list only: on a real site, check the whole password on the server against a large breached-password list */
const COMMON=['password','password1','password123','12345678','123456789','1234567890','qwerty123','iloveyou','letmein123','welcome123','passw0rd'];
const common=v=>COMMON.includes(v.toLowerCase());
const tests={len:v=>v.length>=15,common:v=>v.length>0&&!common(v)},fix={len:'Use 15 or more characters. A short phrase is easier to remember.',common:'That one is too common. Try a phrase only you would use.'};
/* toy estimate: length does most of the work, many different characters adds a little */
const score=v=>{if(v.length<8||common(v))return 0;let n=v.length>=15?2:1;if(v.length>=20||new Set(v).size>=12)n++;return Math.min(n,3)};
const check=()=>{const miss=[];$$('.rules li').forEach(li=>{const k=li.dataset.r,ok=tests[k](inp.value);li.classList.toggle('met',ok);li.querySelector('.st').textContent=ok?', done':', not yet';if(!ok)miss.push(k)});
const n=score(inp.value);str.className='str s'+n;lab.textContent='Strength: '+['too weak','weak','good','strong'][n];return miss};
const report=()=>{const miss=check(),before=s.classList.contains('before');inp.setAttribute('aria-invalid',miss.length>0);form.classList.toggle('ok',!miss.length);msg.textContent=miss.length?(before?"Password doesn't meet requirements.":fix[miss[0]]):'Account created.';return!miss.length};
inp.oninput=()=>{tried?report():check()};
form.onsubmit=e=>{e.preventDefault();tried=true;if(!report())inp.focus()};
eye.onclick=()=>{const show=inp.type==='password';inp.type=show?'text':'password';eye.setAttribute('aria-pressed',show);eye.textContent=show?'Hide':'Show'};
const reset=()=>{inp.value='shopper1';tried=false;inp.removeAttribute('aria-invalid');form.classList.remove('ok');msg.textContent='';check()};reset();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));reset()})}});

ui('mark-optional',{h:`${CMP}<form class="form" novalidate><p class="note">All fields are required unless marked optional.</p><div class="fld full"><label for="mo-e">Email</label><input class="inp" id="mo-e" type="email" autocomplete="email" required aria-describedby="mo-msg"></div><div class="fld"><label for="mo-c">Company <span class="opt">(optional)</span></label><input class="inp" id="mo-c" autocomplete="organization"></div><div class="fld"><label for="mo-p">Phone <span class="opt">(optional)</span></label><input class="inp" id="mo-p" type="tel" autocomplete="tel"></div><p class="msg full" id="mo-msg" aria-live="polite"></p><button class="go full">Continue</button></form>`,
c:`${CMPC}.form{width:min(250px,86%);display:grid;grid-template-columns:1fr 1fr;gap:6px 8px;margin-top:14px}.full{grid-column:1/-1}.note{grid-column:1/-1;font-size:10.5px;color:var(--mute)}
.fld{display:grid;gap:4px}.fld label{font-size:11.5px;font-weight:600}.opt{font-weight:400;color:var(--mute)}
.inp{width:100%;padding:7px 10px;border-radius:9px;border:1px solid var(--line);background:var(--card);font-size:12px;outline:none;transition:border-color .2s,box-shadow .2s}.inp:focus{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 30%,transparent)}.inp[aria-invalid=true]{border-color:#ff6b6b}
.msg{min-height:14px;font-size:11px;color:#ff8a8a}.ok .msg{color:var(--ok)}.go{padding:8px;border:0;border-radius:10px;background:var(--a);color:#fff;font-weight:600}
.before .opt,.before .note{display:none}`,
j:({s,$,$$})=>{const form=$('.form'),email=$('#mo-e'),msg=$('.msg');
form.onsubmit=e=>{e.preventDefault();const before=s.classList.contains('before'),v=email.value.trim(),ok=/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
if(before){const empty=$$('.inp').some(i=>!i.value.trim());email.removeAttribute('aria-invalid');form.classList.toggle('ok',!empty&&ok);msg.textContent=empty||!ok?'Please fill in all fields.':'Saved.';return}
email.setAttribute('aria-invalid',!ok);form.classList.toggle('ok',ok);msg.textContent=ok?'Saved. Company and phone can wait.':v?'Check your email, like name@example.com.':'Add your email to continue.';if(!ok)email.focus()};
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));form.reset();email.removeAttribute('aria-invalid');form.classList.remove('ok');msg.textContent=''})}});

ui('descriptive-buttons',{h:`${CMP}<div class="dlg" role="dialog" aria-labelledby="db-t" aria-describedby="db-d"><p class="t" id="db-t"></p><p class="d" id="db-d"></p><div class="acts"><button type="button" class="b1"></button><button type="button" class="b2"></button></div><p class="res" role="status"></p></div><button type="button" class="again rp" data-demo>Ask again</button>`,
c:`${CMPC}.dlg{width:min(250px,84%);display:grid;gap:6px;padding:14px;border-radius:16px;background:var(--card);border:1px solid var(--line);box-shadow:0 18px 40px #0007}.t{font-size:14px;font-weight:650}.d{font-size:11px;color:var(--mute);line-height:1.4}
.acts{display:flex;gap:8px;margin-top:6px}.acts button{flex:1;padding:8px 6px;font-size:11px;border-radius:9px;transition:transform .12s,background .2s}.acts button:active{transform:scale(.97)}.b1{color:#ff8a8a}.b2{background:var(--a);border-color:transparent;color:#fff}
.res{min-height:15px;font-size:11px;color:var(--ok)}.res.warn{color:#ff8a8a}.res:not(:empty){animation:pop .3s cubic-bezier(.2,.8,.2,1)}@keyframes pop{from{opacity:0;transform:translateY(4px)}}`,
j:({s,$,$$})=>{const txt={before:['Are you sure?','This action will cancel your subscription.','Cancel','OK'],after:['Cancel your subscription?','Your next delivery on the 14th will not ship.','Cancel subscription','Keep subscription']};
const res=$('.res'),b1=$('.b1'),b2=$('.b2');
const draw=()=>{const k=s.classList.contains('before')?'before':'after',[t,d,x,y]=txt[k];$('.t').textContent=t;$('.d').textContent=d;b1.textContent=x;b2.textContent=y;res.textContent='';res.className='res';b1.disabled=b2.disabled=false};
const done=(text,warn)=>{res.className='res'+(warn?' warn':'');res.textContent=text;b1.disabled=b2.disabled=true};
b1.onclick=()=>s.classList.contains('before')?done('Did "Cancel" close this box or cancel the plan?',true):done('Subscription cancelled. No more deliveries.');
b2.onclick=()=>s.classList.contains('before')?done('"OK" to what? The plan is now cancelled.',true):done('Subscription kept. Next delivery on the 14th.');
$('.again').onclick=draw;draw();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()})}});

ui('format-hints',{h:`${CMP}<form class="form" novalidate><label class="lbl" for="fh-d">Start date</label><p class="hint" id="fh-h">Format: <b>DD/MM/YYYY</b></p><input class="inp" id="fh-d" inputmode="numeric" autocomplete="off" maxlength="10" aria-describedby="fh-h fh-m"><p class="msg" id="fh-m" aria-live="polite"></p><button class="go">Save</button></form>`,
c:`${CMPC}.form{width:min(240px,84%);display:grid;gap:5px;margin-top:10px}.lbl{font-size:12px;font-weight:600}.hint{font-size:10.5px;color:var(--mute)}.hint b{font:600 10.5px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink);letter-spacing:.04em}
.inp{width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);font:500 13px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.05em;outline:none;transition:border-color .2s,box-shadow .2s}.inp:focus{border-color:var(--a);box-shadow:0 0 0 3px color-mix(in srgb,var(--a) 30%,transparent)}.inp[aria-invalid=true]{border-color:#ff6b6b}.ok .inp{border-color:var(--ok)}
.msg{min-height:30px;font-size:11px;line-height:1.35;color:#ff8a8a}.ok .msg{color:var(--ok)}.go{padding:9px;border:0;border-radius:10px;background:var(--a);color:#fff;font-weight:600}
.before .hint{display:none}`,
j:({s,$,$$})=>{const inp=$('.inp'),msg=$('.msg'),form=$('.form');
inp.oninput=()=>{if(s.classList.contains('before')||inp.selectionStart!==inp.value.length)return;const d=inp.value.replace(/\D/g,'').slice(0,8);inp.value=d.length>4?`${d.slice(0,2)}/${d.slice(2,4)}/${d.slice(4)}`:d.length>2?`${d.slice(0,2)}/${d.slice(2)}`:d};
const why=v=>{const m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(!m)return'Use DD/MM/YYYY, like 25/12/2026.';const[,dd,mm,yy]=m.map(Number);if(mm<1||mm>12)return`There is no month ${mm}. Day comes first: DD/MM/YYYY.`;const max=new Date(yy,mm,0).getDate();if(dd<1||dd>max)return`That month has ${max} days.`;return''};
form.onsubmit=e=>{e.preventDefault();const before=s.classList.contains('before'),err=why(inp.value.trim());inp.setAttribute('aria-invalid',!!err);form.classList.toggle('ok',!err);msg.textContent=err?(before?'Invalid date.':err):'Saved.';if(err)inp.focus()};
const reset=()=>{inp.value='12/25/2026';inp.removeAttribute('aria-invalid');form.classList.remove('ok');msg.textContent=''};reset();
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));reset()})}});

ui('visible-focus',{h:`${CMP}<div class="mini"><nav class="nav" aria-label="Store"><a href="#shop" class="lk">Shop</a><a href="#subscribe" class="lk">Subscribe</a></nav><label class="sr" for="vf-q">Search flavours</label><input class="inp" id="vf-q" type="search" placeholder="Search flavours"><button type="button" class="add">Add to cart</button></div><button type="button" class="tab rp" data-demo>Tab ⇥</button>`,
c:`${CMPC}.mini{width:min(230px,80%);display:grid;gap:9px;padding:12px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.nav{display:flex;gap:12px}.lk{padding:2px 4px;border-radius:6px;font-size:12px;font-weight:600;color:var(--ink);text-decoration:none}
.inp{width:100%;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:#0e1330;font-size:12px}.inp::placeholder{color:var(--mute)}.add{padding:9px;border:0;border-radius:10px;background:var(--a);color:#fff;font-weight:600;font-size:12px}
:is(.lk,.inp,.add):focus{outline:none}:is(.lk,.inp,.add):focus-visible,.demo-ring{outline:2px solid var(--warm);outline-offset:3px;box-shadow:0 0 0 6px color-mix(in srgb,var(--warm) 22%,transparent);transition:outline-offset .15s,box-shadow .15s}
.before :is(.lk,.inp,.add):focus-visible,.before .demo-ring{outline:none;box-shadow:none}`,
j:({s,$,$$})=>{const stops=$$('.lk,.inp,.add');let i=-1;
$$('.lk').forEach(a=>a.onclick=e=>e.preventDefault());/* demo only: the links go nowhere */
stops.forEach(el=>el.addEventListener('blur',()=>el.classList.remove('demo-ring')));
$('.tab').onclick=()=>{i=(i+1)%stops.length;const el=stops[i];el.focus({focusVisible:true});el.classList.add('demo-ring')};/* demo only: steps focus like the Tab key */
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));i=-1})}});

ui('contrast-every-state',{h:`${CMP}<div class="box"><div class="row"><input class="inp" type="search" placeholder="Search flavours" aria-label="Search flavours"><span class="bd" data-k="ph"></span></div><div class="row"><button type="button" class="add">Add to cart</button><span class="bd" data-k="hv"></span></div><div class="row"><button type="button" class="so" disabled>Sold out</button><span class="bd" data-k="ds"></span></div></div>`,
c:`${CMPC}.box{width:min(250px,86%);display:grid;gap:10px;margin-top:12px}.row{display:grid;grid-template-columns:1fr 76px;align-items:center;gap:8px}
.inp{width:100%;padding:8px 10px;border-radius:9px;border:1px solid var(--line);background:var(--field);font-size:12px}.inp::placeholder{color:var(--ph);opacity:1}
.add,.so{padding:9px;border:0;border-radius:10px;font-size:12px;font-weight:600}.add{background:var(--btn);color:#fff;transition:background .15s}.add:hover,.add:focus-visible{background:var(--hov)}.so{background:var(--so);color:var(--sot);cursor:not-allowed}
.bd{display:grid;gap:1px;padding:4px 6px;border-radius:7px;font-size:9.5px;line-height:1.2;color:var(--mute);background:#ffffff0a}.bd b{font-size:11px}.bd.pass b{color:var(--ok)}.bd.fail b{color:#ff8a8a}`,
j:({s,$,$$})=>{const E=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e};const pal={before:{field:'#171d3a',ph:'#3b4266',btn:'#5a49f0',hov:'#b3abff',so:'#20264a',sot:'#363d63'},after:{field:'#171d3a',ph:'#8b93b8',btn:'#5a49f0',hov:'#4335d0',so:'#20264a',sot:'#8b93b8'}};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const ratio=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
const draw=()=>{const p=pal[s.classList.contains('before')?'before':'after'];Object.entries(p).forEach(([k,v])=>s.style.setProperty('--'+k,v));
const checks={ph:['Placeholder',ratio(p.ph,p.field),4.5],hv:['Hover',ratio('#ffffff',p.hov),4.5],ds:['Sold out',ratio(p.sot,p.so),3]};
$$('.bd').forEach(bd=>{const[name,r,min]=checks[bd.dataset.k],ok=r>=min;bd.className='bd '+(ok?'pass':'fail');bd.replaceChildren(E('span','',name),E('b','',r.toFixed(1)+':1 '+(ok?'✓':'✕')),E('span','sr',(ok?'passes':'fails')+', needs '+min+' to 1'))})};
draw();$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()})}});

ui('mobile-tables',{h:`${CMP}<div class="dev"><p class="hd" id="mt-h">Subscription plans</p><table class="plans" aria-labelledby="mt-h"><thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">Every</th><th scope="col">You save</th></tr></thead><tbody><tr><td data-label="Plan">Bi-weekly</td><td data-label="Price">$52.99</td><td data-label="Every">2 weeks</td><td data-label="You save">15%</td></tr><tr><td data-label="Plan">Monthly</td><td data-label="Price">$54.99</td><td data-label="Every">4 weeks</td><td data-label="You save">10%</td></tr><tr><td data-label="Plan">One-time</td><td data-label="Price">$59.99</td><td data-label="Every">Once</td><td data-label="You save">0%</td></tr></tbody></table></div><label class="wd" data-demo>Screen <input type="range" min="150" max="300" value="150"></label>`,
c:`${CMPC}.dev{width:var(--w,150px);height:150px;margin-top:-14px;padding:8px;border-radius:18px;background:#0e1330;border:1px solid var(--line);overflow:auto;scrollbar-width:thin;container-type:inline-size}.hd{margin:2px 2px 6px;font-size:11px;font-weight:650}
.plans{width:100%;border-collapse:collapse;font-size:10px}.plans th,.plans td{padding:4px 5px;text-align:left;white-space:nowrap;border-bottom:1px solid var(--line)}.plans th{font-weight:600;color:var(--mute)}
@container (max-width:240px){.plans thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.plans tr{display:block;margin-bottom:6px;padding:6px 8px;border-radius:10px;background:var(--card)}.plans td{display:flex;justify-content:space-between;gap:8px;padding:1px 0;border:0}.plans td::before{content:attr(data-label);color:var(--mute)}.plans td:first-child{margin-bottom:2px;font-size:11px;font-weight:650}.plans td:first-child::before{content:none}}
.before .plans thead{position:static;width:auto;height:auto;overflow:visible;clip-path:none}.before .plans tr{display:table-row;margin:0;padding:0;background:none}.before .plans td{display:table-cell;padding:4px 5px;border-bottom:1px solid var(--line);font-size:10px;font-weight:400}.before .plans td::before{content:none}
.wd{position:absolute;left:10px;bottom:8px;display:flex;align-items:center;gap:6px;font-size:10.5px;color:var(--mute)}.wd input{width:90px;accent-color:var(--a)}`,
j:({s,$,$$})=>{const dev=$('.dev'),r=$('.wd input');
r.oninput=()=>dev.style.setProperty('--w',r.value+'px');/* demo only: resizes the fake phone */
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));dev.scrollTop=dev.scrollLeft=0})}});

/* Original implementation: one form with two modes. Switching mode changes the heading text, the button,
   the name field and, most important, the password field's autocomplete, so password managers fill the
   saved password on sign-in and offer a new one on sign-up. */
ui('auth-mode-switch',{h:`<div class="am">
<div class="tabs" role="tablist" aria-label="Account"><button type="button" role="tab" id="am-ti" aria-selected="true" aria-controls="am-pn">Sign in</button><button type="button" role="tab" id="am-tu" aria-selected="false" aria-controls="am-pn" tabindex="-1">Create account</button></div>
<div id="am-pn" role="tabpanel" aria-labelledby="am-ti"><form class="form" novalidate>
<div class="fld nm" hidden><label for="am-n">Name</label><input class="inp" id="am-n" autocomplete="name" aria-describedby="am-m"></div>
<div class="fld"><label for="am-e">Email</label><input class="inp" id="am-e" type="email" autocomplete="username" required aria-describedby="am-m"></div>
<div class="fld"><label for="am-pw"><span>Password</span><span class="req" id="am-r" hidden>15+ characters</span></label><div class="pw"><input class="inp" id="am-pw" type="password" autocomplete="current-password" required aria-describedby="am-m"><button type="button" class="eye" aria-pressed="false" aria-label="Show password as plain text. Warning: this will display your password on the screen.">Show</button></div></div>
<button class="go">Sign in</button>
<p class="foot"><span class="msg" id="am-m" role="status"></span><code class="hint" data-demo aria-hidden="true">autocomplete="<span>current-password</span>"</code></p>
</form></div></div>`,
c:`.am{width:min(240px,86%);display:grid;gap:7px}
.tabs{display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:10px;border:1px solid var(--line);background:#0e1226}
.tabs button{border:0;background:none;padding:4px 6px;border-radius:7px;font-size:11.5px;color:var(--mute)}
.tabs [aria-selected=true]{background:var(--card);color:var(--ink)}
.form{display:grid;gap:5px}
.fld{display:grid;gap:2px}
.fld label{display:flex;justify-content:space-between;font-size:10.5px;font-weight:600}
.req{font-weight:400;color:var(--mute)}
.inp{width:100%;height:24px;padding:0 9px;border-radius:7px;border:1px solid var(--line);background:var(--card);font-size:11.5px;outline:none}
.inp:focus{border-color:var(--a)}
.inp[aria-invalid=true]{border-color:#ff6b6b}
.pw{position:relative}.pw .inp{padding-right:46px}
.eye{position:absolute;right:3px;top:50%;transform:translateY(-50%);padding:1px 7px;border-radius:5px;font-size:10px}
.go{margin-top:2px;height:26px;padding:0;border:0;border-radius:8px;background:var(--a);color:var(--on-a);font-weight:600;font-size:12px}
.foot{min-height:13px;font-size:10.5px}
.msg{color:#ff8a8a}.ok .msg{color:var(--ok)}
.msg:not(:empty)+.hint{display:none}
.hint{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--mute)}
.hint span{color:var(--a-ink)}`,
j:({$,$$})=>{
  const tabs=$$('[role=tab]'),panel=$('[role=tabpanel]'),form=$('.form'),nm=$('.nm'),name=$('#am-n'),email=$('#am-e'),pw=$('#am-pw'),eye=$('.eye'),req=$('#am-r'),go=$('.go'),msg=$('.msg'),hint=$('.hint span');
  let up=false;
  const hide=()=>{pw.type='password';eye.setAttribute('aria-pressed','false');eye.textContent='Show'};
  const clear=()=>{$$('.inp').forEach(i=>i.removeAttribute('aria-invalid'));msg.textContent='';form.classList.remove('ok')};
  const setMode=next=>{up=next;
    tabs.forEach((t,i)=>{const sel=(i===1)===up;t.setAttribute('aria-selected',sel);t.tabIndex=sel?0:-1});
    panel.setAttribute('aria-labelledby',up?'am-tu':'am-ti');
    nm.hidden=!up;req.hidden=!up;
    pw.autocomplete=up?'new-password':'current-password';hint.textContent=pw.autocomplete;
    go.textContent=up?'Create account':'Sign in';hide();clear()};
  tabs.forEach((t,i)=>{t.onclick=()=>setMode(i===1);
    t.onkeydown=e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const j=1-i;setMode(j===1);tabs[j].focus()}});
  eye.onclick=()=>{const show=pw.type==='password';pw.type=show?'text':'password';eye.setAttribute('aria-pressed',show);eye.textContent=show?'Hide':'Show'};
  $$('.inp').forEach(i=>i.oninput=()=>{i.removeAttribute('aria-invalid');if(!$$('.inp[aria-invalid=true]').length)msg.textContent=''});
  form.onsubmit=e=>{e.preventDefault();clear(); /* demo only: send to your auth here, and check the password against a breached list on the server */
    const bad=[];
    if(up&&!name.value.trim())bad.push([name,'Add your name.']);
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()))bad.push([email,'Check your email, like name@example.com.']);
    if(up?pw.value.length<15:!pw.value)bad.push([pw,up?'Use 15 or more characters. A short phrase works.':'Enter your password.']);
    if(bad.length){bad.forEach(([i])=>i.setAttribute('aria-invalid','true'));msg.textContent=bad[0][1];bad[0][0].focus();return}
    form.classList.add('ok');msg.textContent=up?'Account created (demo).':'Signed in (demo).'};
}});

}

/* From the "delete your Contact Us page" reel (heyyaliweb, Dec 8 2026). One question per screen,
   easy taps first, the contact detail last. The answers are kept when people go back. */
ui('one-question-form',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<form class="oq" novalidate>
<div class="top"><button type="button" class="bk">Back</button><p class="where" aria-live="polite"></p></div>
<div class="bar" role="progressbar" aria-label="Enquiry progress" aria-valuemin="0" aria-valuemax="3"><i></i></div>
<div class="stage"></div>
</form>
<form class="long" novalidate aria-label="Contact us"><p class="lt">Contact us</p><label>Full name *<input class="li" autocomplete="name"></label><label>Email *<input class="li" type="email" autocomplete="email"></label><label>Phone *<input class="li" type="tel" autocomplete="tel"></label><label>Company<input class="li" autocomplete="organization"></label><label>Budget *<select class="li"><option>Select a range</option></select></label><label>Message *<textarea class="li"></textarea></label><button class="lgo">Submit enquiry</button></form>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.oq{width:min(250px,88%);min-height:176px;margin-top:16px;padding:12px 14px 14px;border-radius:18px;background:#0e1330;border:1px solid var(--line);display:flex;flex-direction:column;gap:8px}
.top{display:flex;align-items:center;justify-content:space-between;min-height:20px}.bk{border:0;background:none;padding:2px 0;font-size:11px;color:var(--mute)}.bk[hidden]{display:block;visibility:hidden}
.where{font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}.where b{color:var(--warm);letter-spacing:0;text-transform:none;font-weight:650}
.bar{height:4px;border-radius:2px;background:var(--line);overflow:hidden}.bar i{display:block;height:100%;width:0;border-radius:2px;background:var(--a);transition:width .45s cubic-bezier(.2,.8,.2,1)}
.stage{display:grid}.step{border:0;display:grid;gap:9px;justify-items:center;text-align:center;animation:oqIn .26s cubic-bezier(.2,.8,.2,1)}.step.back{animation-name:oqBack}
@keyframes oqIn{from{opacity:0;transform:translateX(14px)}}@keyframes oqBack{from{opacity:0;transform:translateX(-14px)}}
.q{font-size:15px;font-weight:750;line-height:1.2;letter-spacing:-.01em;outline:none}
.opts{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}.opt{padding:8px 13px;border-radius:12px;font-size:12px;font-weight:600;transition:transform .12s,background .15s,color .15s}.opt:active{transform:scale(.96)}.opt[aria-pressed=true]{background:var(--ink);color:#0e1330;border-color:transparent}
.fld{display:grid;gap:4px;width:100%;text-align:left;font-size:10.5px;color:var(--mute)}.inp{width:100%;padding:9px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:13px;font-weight:600;outline:none}.inp:focus{border-color:var(--a)}.inp[aria-invalid=true]{border-color:#ff6b6b}
.go{width:100%;padding:9px 0;border:0;border-radius:11px;background:var(--a);color:var(--on-a);font-weight:650;font-size:12px}.msg{min-height:13px;font-size:10.5px;color:#ff8a8a}
.done{display:grid;gap:6px;justify-items:center;text-align:center}.ok{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--ok) 22%,transparent);color:var(--ok)}.ok svg{width:16px}.sum{font-size:11px;color:var(--mute)}.again{padding:5px 12px;font-size:11px}
.long{display:none}
.before .oq{display:none}.before .long{display:grid;gap:4px;width:min(230px,84%);margin-top:16px;padding:10px 12px;border-radius:14px;background:#0e1330;border:1px solid var(--line);font-size:9px;color:var(--mute)}
.lt{font-size:12px;font-weight:700;color:var(--ink)}.long label{display:grid;gap:1px}.li{width:100%;height:16px;padding:0 6px;border-radius:5px;border:1px solid var(--line);background:var(--card);font-size:9px}textarea.li{height:22px;resize:none}.lgo{margin-top:3px;padding:5px 0;border:0;border-radius:7px;background:var(--a);color:var(--on-a);font-size:10px;font-weight:600}`,
j:({s,$,$$})=>{
  const Q=[{q:'What do you need?',k:'need',o:['Website','Online store','Redesign']},{q:'How big is the project?',k:'size',o:['Small','Medium','Large']},{q:"What's your WhatsApp number?",k:'phone'}];
  const ans={};let i=0,dir='';const stage=$('.stage'),bk=$('.bk'),where=$('.where'),bar=$('.bar'),fill=$('.bar i');
  const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const draw=(focus)=>{
    const doneNow=i===Q.length;
    fill.style.width=(doneNow?100:i/Q.length*100)+'%';bar.setAttribute('aria-valuenow',i);bk.hidden=i===0||doneNow;
    where.replaceChildren(doneNow?'Sent':`Step ${i+1} of ${Q.length}`);if(i===Q.length-1)where.append(' ',E('b','','· last one'));
    let el;
    if(doneNow){el=E('div','done');const ok=E('span','ok');ok.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg>';
      const h=E('p','q','Thanks, we have it');h.tabIndex=-1;const again=E('button','again','Start again');again.type='button';again.dataset.demo='';
      again.onclick=()=>{for(const k in ans)delete ans[k];i=0;dir='';draw(true)};
      el.append(ok,h,E('p','sum',`${ans.need} · ${ans.size} · ${ans.phone}`),E('p','sum','We reply on WhatsApp, usually within the hour.'),again)}
    else{const st=Q[i];el=E('fieldset','step'+(dir==='back'?' back':''));const lg=E('legend','q',st.q);lg.tabIndex=-1;el.append(lg);
      if(st.o){const row=E('div','opts');st.o.forEach(o=>{const b=E('button','opt',o);b.type='button';b.setAttribute('aria-pressed',ans[st.k]===o);b.onclick=()=>{ans[st.k]=o;i++;dir='';draw(true)};row.append(b)});el.append(row)}
      else{const f=E('label','fld','Include the country code');const inp=E('input','inp');inp.type='tel';inp.inputMode='tel';inp.autocomplete='tel';inp.placeholder='+91 90000 01234';inp.value=ans.phone||'';inp.setAttribute('aria-describedby','oq-m');
        f.prepend(inp);const go=E('button','go','Send enquiry');const m=E('p','msg');m.id='oq-m';m.setAttribute('role','status');
        inp.oninput=()=>{inp.removeAttribute('aria-invalid');m.textContent=''};
        go.onclick=e=>{e.preventDefault();const digits=inp.value.replace(/\D/g,'');if(digits.length<8){inp.setAttribute('aria-invalid','true');m.textContent='Add the full number with the country code, like +91 90000 01234.';inp.focus();return}
          ans.phone=inp.value.trim();i++;dir='';draw(true)};
        el.append(f,go,m)}}
    stage.replaceChildren(el);if(focus)(el.querySelector('.q')).focus()};
  bk.onclick=()=>{i=Math.max(0,i-1);dir='back';draw(true)};
  $('.oq').onsubmit=e=>e.preventDefault();$('.long').onsubmit=e=>e.preventDefault();
  draw(false);
  $$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))});
}});

/* The enquiry arrives as one short message the owner can answer from their phone. */
ui('instant-lead-alert',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="la"><div class="ph" aria-label="Owner's phone" role="group"><div class="sb"><span>9:41</span><span class="dots" aria-hidden="true"></span></div><div class="feed" aria-live="polite"></div></div>
<button type="button" class="send" data-demo>Send a test enquiry</button></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.s{flex-direction:column}.la{display:grid;justify-items:center;gap:8px;margin-top:14px}
.ph{width:150px;height:168px;padding:8px 7px;border-radius:24px;background:#0e1330;border:1px solid var(--line);box-shadow:0 18px 40px #0008;display:flex;flex-direction:column;gap:6px;overflow:hidden}
.sb{display:flex;justify-content:space-between;padding:0 6px;font-size:9px;font-weight:700}.dots{width:22px;height:6px;border-radius:3px;background:var(--line)}
.feed{display:flex;flex-direction:column;gap:5px}.card{padding:7px 8px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:9.5px;line-height:1.35;animation:laIn .32s cubic-bezier(.2,.8,.2,1)}
@keyframes laIn{from{opacity:0;transform:translateY(-18px) scale(.97)}}
.hd{display:flex;align-items:center;gap:5px;margin-bottom:2px;font-size:9px;color:var(--mute)}.ic{width:14px;height:14px;border-radius:4px;display:grid;place-items:center;background:var(--ok);color:#0e1330}.ic svg{width:9px;stroke-width:3}
.hd b{color:var(--ink);font-size:9.5px}.row b{font-weight:650}.reply{margin-top:5px;width:100%;padding:4px 0;border-radius:8px;font-size:9.5px;font-weight:650;border-color:transparent;background:var(--ok);color:#0e1330}
.mail{color:var(--mute)}.mail b{color:var(--ink)}.send{padding:6px 14px;font-size:11.5px}`,
j:({s,$,$$})=>{
  const leads=[['Website','Medium','+91 90000 01234','Asha'],['Online store','Large','+91 90000 05678','Ravi'],['Redesign','Small','+91 90000 09012','Meera']];let n=0;const feed=$('.feed');
  const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const row=(k,v)=>{const p=E('p','row');p.append(E('b','',k+': '),v);return p};
  const push=()=>{const[need,size,phone,who]=leads[n++%leads.length];let c;
    if(s.classList.contains('before')){c=E('div','card mail');const h=E('div','hd');h.append(E('b','','Mail'),' · 2 days later');
      c.append(h,E('p','',`Website form submission #${4180+n}`),E('p','','Name: '+who+', Email: …, Company: …, Budget: …, Message: …'))}
    else{c=E('div','card');const h=E('div','hd');const ic=E('span','ic');ic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg>';h.append(ic,E('b','','New enquiry'),' · now');
      const r=E('button','reply','Reply to '+who);r.type='button';r.onclick=()=>{r.textContent='Opening chat…'};
      c.append(h,row('Need',need),row('Size',size),row('WhatsApp',phone),r)}
    feed.prepend(c);while(feed.children.length>2)feed.lastElementChild.remove()};
  $('.send').onclick=push;push();
  $$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));feed.replaceChildren();push()});
}});

/* The card asks how wide its own box is, not how wide the screen is. */
ui('fit-the-container',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="w"><div class="bay" data-demo><div class="box"><article class="card"><svg class="pic" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="90" fill="#1d5c63"/><circle cx="88" cy="26" r="12" fill="#ffd166"/><path d="M0 66 34 36l22 20 18-14 46 34v14H0Z" fill="#0f3d43"/><path d="M0 76q30-8 60 0t60 0v14H0Z" fill="#3aa39a"/></svg><div class="tx"><p class="nm">Lake cabin</p><p class="ds">Two rooms, a jetty and no signal at all.</p></div><p class="pr">₹3,200</p><button type="button" class="bk">Book</button></article></div></div><label class="rl" data-demo><span class="sr">Width of the space</span><input type="range" class="r" min="118" max="560" value="300"></label><p class="nt" data-demo></p></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.w{width:min(600px,92%);display:grid;justify-items:center;gap:8px;margin-top:22px}.bay{width:100%;height:226px;display:grid;place-items:center}.box{container-type:inline-size;width:var(--w,300px);max-width:100%;padding:0;outline:1.5px dashed var(--line);outline-offset:6px;border-radius:12px}
.card{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 10px;padding:12px;border-radius:16px;background:var(--card);border:1px solid var(--line);overflow:hidden}.pic{grid-column:1/-1;width:100%;height:96px;border-radius:10px;stroke:none}.tx{grid-column:1/-1;min-width:0}.nm{font-size:15px;font-weight:700}.ds{margin-top:2px;font-size:12px;line-height:1.35;color:var(--mute)}.pr{font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}.bk{min-height:40px;padding:0 16px;border:0;background:var(--a);color:var(--on-a);font-size:13px;font-weight:600}
@container (width < 200px){.card{grid-template-columns:1fr;padding:9px}.pic{height:62px}.ds{display:none}.bk{width:100%}}
@container (width >= 270px){.card{grid-template-columns:104px 1fr auto}.pic{grid-column:1;grid-row:1/3;height:100%;min-height:104px}.tx{grid-column:2/-1}}
@container (width >= 430px){.card{grid-template-columns:128px 1fr auto auto;gap:16px;padding:14px}.pic{grid-row:1;height:92px;min-height:0}.tx{grid-column:2}.nm{font-size:18px}.ds{font-size:13px}.pr{font-size:18px}}
.before .box{container-type:normal}.before .card{grid-template-columns:104px minmax(96px,1fr) auto;width:300px}.before .pic{grid-column:1;grid-row:1/3;height:104px}.before .tx{grid-column:2/-1}.before .box{overflow:hidden}
.rl{width:100%;max-width:300px}.r{width:100%;height:34px;accent-color:var(--a-ink);cursor:ew-resize}.nt{min-height:16px;font-size:12px;color:var(--mute);font-variant-numeric:tabular-nums}`,
j:({s,$,$$})=>{const r=$('.r'),box=$('.box');
/* Demo only: the slider plays the sidebar, the grid cell or the phone the card is dropped into. */
const draw=()=>{box.style.setProperty('--w',r.value+'px');const w=Math.round(box.clientWidth)||+r.value;$('.nt').textContent=s.classList.contains('before')?`${w} px of space. The card only looks at the screen.`:`${w} px of space: ${w<200?'stacked, no description':w<270?'photo on top':w<430?'photo beside the text':'one wide row'}`;r.setAttribute('aria-valuetext',$('.nt').textContent)};
r.oninput=draw;new ResizeObserver(([e])=>{r.max=Math.max(160,Math.min(560,Math.round(e.contentRect.width-14)));draw()}).observe($('.bay'));
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw()}});
