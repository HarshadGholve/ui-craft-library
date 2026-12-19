ui('toggle',{h:`<span class="lb" id="tg-l">Wi-Fi</span><button role="switch" aria-checked="false" aria-labelledby="tg-l"><i></i></button>`,
c:`button{width:76px;height:42px;border-radius:21px;padding:4px;transition:.22s}i{display:block;width:32px;height:32px;border-radius:16px;background:#fff;transition:.22s cubic-bezier(.3,1.5,.5,1)}button:active i{width:40px}[aria-checked=true]{background:var(--a)}[aria-checked=true] i{transform:translateX(34px)}[aria-checked=true]:active i{transform:translateX(26px)}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true')}});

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

ui('tab-switch',{h:`<nav><i></i><button>Day</button><button>Week</button><button>Year</button></nav>`,
c:`nav{position:relative;display:flex;background:var(--card);border-radius:12px;padding:4px}button{width:74px;background:none;border:0;position:relative}i{position:absolute;top:4px;bottom:4px;left:4px;width:74px;border-radius:9px;background:var(--a);transition:transform .28s cubic-bezier(.2,.9,.3,1)}`,
j:({$,$$})=>$$('button').forEach((b,i)=>b.onclick=()=>$('i').style.transform=`translateX(${i*100}%)`)});

ui('float-label',{h:`<label><input placeholder=" "><span>Work email</span></label>`,
c:`label{position:relative;width:220px}input{width:100%;background:none;border:1.5px solid var(--line);border-radius:12px;padding:20px 14px 8px;outline:0}span{position:absolute;left:14px;top:15px;color:var(--mute);pointer-events:none;transition:.18s}input:focus{border-color:var(--a)}input:focus+span,input:not(:placeholder-shown)+span{top:5px;font-size:11px;color:var(--a-ink)}`});

ui('search-expand',{h:`<form><input placeholder="Search…" aria-label="Search"><button type="button" aria-label="Open search"><svg width="20" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button></form>`,
c:`form{display:flex;background:var(--card);border-radius:24px;width:46px;transition:width .32s cubic-bezier(.2,.9,.3,1)}form.on{width:230px}input{flex:1;min-width:0;width:0;background:none;border:0;outline:0;padding:0;opacity:0}.on input{padding-left:18px;opacity:1}button{width:46px;height:46px;border:0;background:none;display:grid;place-items:center;padding:0}`,
j:({$})=>{$('button').onclick=()=>{if($('form').classList.toggle('on'))$('input').focus()};$('form').onsubmit=e=>e.preventDefault()}});

ui('menu-to-close',{h:`<button aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>`,
c:`button{width:60px;height:60px;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:0 16px;border-radius:16px}i{height:3px;border-radius:2px;background:var(--ink);transition:.25s}[aria-expanded=true]{background:var(--b)}[aria-expanded=true] i:nth-child(1){transform:translateY(9px) rotate(45deg)}[aria-expanded=true] i:nth-child(2){opacity:0}[aria-expanded=true] i:nth-child(3){transform:translateY(-9px) rotate(-45deg)}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}});

ui('day-night',{h:`<span class="lb" id="dn-l">Dark mode</span><button role="switch" aria-checked="false" aria-labelledby="dn-l"><i></i></button>`,
c:`button{width:110px;height:52px;border-radius:26px;padding:5px;background:#8fd3ff;border:0;transition:.4s}i{display:block;width:42px;height:42px;border-radius:50%;background:#ffd23f;box-shadow:inset 0 0 0 0 #1b2250;transition:.4s cubic-bezier(.4,1.4,.5,1)}[aria-checked=true]{background:#1b2250}[aria-checked=true] i{transform:translateX(58px);background:#e8ecff;box-shadow:inset -13px 5px 0 0 #9aa3cf}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true')}});
