ui('accordion',{h:`<div><button aria-expanded="false">What is included? <b>⌄</b></button><section><p>Demos, timing notes and copy-ready code for every pattern.</p></section></div>`,c:`div{width:240px;align-self:flex-start;margin-top:40px}button{width:100%;display:flex;justify-content:space-between}b{transition:.3s}section{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease .1s}p{overflow:hidden;color:var(--mute);padding:0 8px;opacity:0;transition:opacity .1s}[aria-expanded=true] b{rotate:180deg}[aria-expanded=true]+section{grid-template-rows:1fr;transition-delay:0s}[aria-expanded=true]+section p{padding-top:10px;opacity:1;transition:opacity .2s .14s}`,
j:({$})=>{const b=$('button');b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')}});

ui('swipe-actions',{h:`<div class="w"><nav><button>Pin</button><button>Delete</button></nav><button class="row">Swipe or tap me ←</button></div>`,c:`.w{position:relative;width:240px;height:52px;border-radius:12px;overflow:hidden}nav{position:absolute;inset:0 0 0 auto;display:flex;width:0;transition:width .3s cubic-bezier(.2,.9,.3,1)}nav button{flex:1;min-width:0;border:0;border-radius:0;padding:0;background:var(--a);overflow:hidden}nav button+button{background:var(--b)}.row{position:absolute;inset:0;width:100%;border:0;touch-action:pan-y;transition:transform .3s cubic-bezier(.2,.9,.3,1)}.on nav{width:140px}.on .row{transform:translateX(-140px)}`,
j:({$})=>{const w=$('.w'),r=$('.row');let x=null,swiped=false;r.onpointerdown=e=>{x=e.clientX;swiped=false};r.onpointerup=e=>{if(x!==null&&Math.abs(e.clientX-x)>30){w.classList.toggle('on',e.clientX<x);swiped=true}x=null};r.onclick=()=>{if(!swiped)w.classList.toggle('on');swiped=false}}});

ui('drag-lift',{h:`<ul>${['Design','Build','Ship'].map(t=>`<li tabindex="0">⠿ ${t}</li>`).join('')}</ul>`,c:`ul{list-style:none;width:200px;height:156px;position:relative}li{position:absolute;left:0;right:0;height:44px;line-height:44px;padding-left:14px;border-radius:12px;background:var(--card);border:1px solid var(--line);cursor:grab;touch-action:none;transition:top .25s,box-shadow .2s,scale .2s}li.up{scale:1.05;box-shadow:0 16px 30px #000a;z-index:1;transition:box-shadow .2s,scale .2s;border-color:var(--a)}`,
j:({$,$$})=>{const o=$$('li'),H=52,lay=skip=>o.forEach((li,i)=>li!==skip&&(li.style.top=i*H+'px'));lay();const move=(li,to)=>{to=Math.max(0,Math.min(o.length-1,to));o.splice(o.indexOf(li),1);o.splice(to,0,li)};o.slice().forEach(li=>{let dy;li.onpointerdown=e=>{li.setPointerCapture(e.pointerId);dy=e.clientY-parseFloat(li.style.top);li.classList.add('up')};li.onpointermove=e=>{if(!li.classList.contains('up'))return;const y=e.clientY-dy;li.style.top=y+'px';move(li,Math.round(y/H));lay(li)};li.onpointerup=li.onpointercancel=()=>{li.classList.remove('up');lay()};li.onkeydown=e=>{const d={ArrowUp:-1,ArrowDown:1}[e.key];if(d){e.preventDefault();move(li,o.indexOf(li)+d);lay()}}})}});

ui('delete-collapse',{h:`<ul></ul>`,c:`ul{list-style:none;width:220px;align-self:flex-start;margin-top:18px}li{overflow:hidden;height:46px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;padding:0 6px 0 14px;border-radius:12px;background:var(--card)}li button{padding:4px 10px}`,
j:({$,still})=>{const u=$('ul');
const row=t=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=t;b.textContent='✕';b.setAttribute('aria-label','Delete '+t);li.append(b);return li};
const fill=()=>u.replaceChildren(...['Invoice 101','Invoice 102','Invoice 103'].map(row));fill();
u.onclick=e=>{const b=e.target.closest('button');if(!b)return;const li=b.parentNode;li.animate([{},{height:0,marginBottom:0,opacity:0,transform:'scaleY(.4)'}],{duration:still?1:350,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{li.remove();if(!u.children.length)setTimeout(fill,400)/* demo only: refills the list */}}}});

ui('grid-list',{h:`<div><button>Grid / List</button><section>${[1,2,3,4].map(()=>'<i></i>').join('')}</section></div>`,c:`div{width:200px;display:grid;gap:10px;justify-items:center}section{position:relative;width:200px;height:140px}i{position:absolute;border-radius:10px;background:linear-gradient(135deg,var(--a),var(--sky));transition:.4s cubic-bezier(.5,0,.2,1)}`,
j:({$,$$})=>{let list=false;const all=$$('i'),lay=()=>all.forEach((e,i)=>Object.assign(e.style,list?{left:0,top:i*36+'px',width:'200px',height:'28px'}:{left:(i%2)*104+'px',top:(i>>1)*72+'px',width:'96px',height:'64px'}));lay();$('button').onclick=()=>{list=!list;lay()}}});

ui('card-flip',{h:`<button aria-label="Flip card"><span><small>PLATINUM</small><b>•••• 4417</b></span><span class="k"><i></i><small>CVV •••</small></span></button>`,c:`button{width:200px;height:122px;position:relative;transform-style:preserve-3d;background:none;border:0;padding:0;transition:.6s cubic-bezier(.4,.2,.2,1.2)}span{position:absolute;inset:0;border-radius:14px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:linear-gradient(135deg,var(--warm),var(--b),var(--a))}small{color:#fff}.k{transform:rotateY(180deg);background:#1b2250}i{height:24px;background:#000;margin:0 -16px}.on{transform:rotateY(180deg)}.s{perspective:700px}`,
j:({$})=>$('button').onclick=e=>e.currentTarget.classList.toggle('on')});

ui('carousel-depth',{h:`<div>${['#7c6cff','#ff6b9d','#ffb648','#38bdf8','#2fd39a'].map((c,i)=>`<button style="background:${c}" aria-label="Card ${i+1}">${i+1}</button>`).join('')}</div>`,c:`div{position:relative;width:110px;height:140px}button{position:absolute;inset:0;border:0;border-radius:16px;font-size:32px;font-weight:700;transition:.45s cubic-bezier(.3,.9,.3,1)}`,
j:({$$})=>{const a=$$('button'),go=n=>a.forEach((b,i)=>{const d=i-n;Object.assign(b.style,{transform:`translateX(${d*70}px) scale(${1-Math.abs(d)*.18})`,filter:`blur(${Math.abs(d)*2}px)`,zIndex:9-Math.abs(d),opacity:Math.abs(d)>2?0:1})});a.forEach((b,i)=>b.onclick=()=>go(i));go(2)}});

ui('avatar-fan-out',{h:`<button aria-label="Show team">${['HG','AK','PS','RM'].map((t,i)=>`<i style="background:${['#7c6cff','#ff6b9d','#ffb648','#2fd39a'][i]}">${t}</i>`).join('')}</button>`,c:`button{display:flex;background:none;border:0}i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:700;color:#0a0d1f;border:3px solid #10142b;margin-left:-22px;transition:margin .3s cubic-bezier(.3,1.7,.5,1),translate .2s}i:first-child{margin:0}button:hover i,.on i{margin-left:6px}button:hover i:first-child,.on i:first-child{margin:0}i:hover{translate:0 -6px}`,
j:({$})=>$('button').onclick=e=>e.currentTarget.classList.toggle('on')});

ui('open-folder',{h:`<button aria-label="Open folder"><i class="b"></i><i class="d"></i><i class="f"></i></button>`,c:`button{position:relative;width:130px;height:100px;background:none;border:0;perspective:400px}i{position:absolute;left:0;right:0;bottom:0;border-radius:10px;transition:.3s cubic-bezier(.3,1.5,.5,1)}.b{height:90px;background:#e89b1f}.d{left:14px;right:14px;height:66px;bottom:10px;background:#fff}.f{height:70px;background:#ffc44d;transform-origin:bottom}button:hover .f,.on .f{transform:rotateX(-32deg)}button:hover .d,.on .d{translate:0 -22px}`,
j:({$})=>$('button').onclick=e=>e.currentTarget.classList.toggle('on')});

ui('doc-preview',{h:`<button aria-label="Preview document">${[70,100,90,100,60].map(w=>`<i style="width:${w}%"></i>`).join('')}</button>`,c:`button{width:92px;height:118px;background:#fff;border:0;border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:9px;transition:.3s cubic-bezier(.3,1.3,.5,1)}i{height:6px;border-radius:3px;background:#cfd4ea}i:first-child{background:var(--b)}button:hover,.on{scale:1.4;box-shadow:0 14px 30px #000a;rotate:-2deg}`,
j:({$})=>$('button').onclick=e=>e.currentTarget.classList.toggle('on')});

/* From mangoblogger.website, "20 UI effects" (Dec 2026). Original code written from the frames. */

ui('staggered-list', {
  h: `<ul class="sl" aria-label="Activity"><li style="--i:0"><b class="sl-d"></b>Design tokens updated</li><li style="--i:1"><b class="sl-d"></b>Spring settings tuned</li><li style="--i:2"><b class="sl-d"></b>Gestures added</li><li style="--i:3"><b class="sl-d"></b>Shared cards linked</li><li style="--i:4"><b class="sl-d"></b>Reduced motion checked</li></ul><button type="button" class="rp" data-demo>Replay</button>`,
  c: `.sl{list-style:none;display:grid;gap:6px;width:230px}
.sl li{display:flex;align-items:center;gap:10px;padding:7px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);font-size:12px}
.sl-d{width:8px;height:8px;border-radius:50%;background:var(--a-ink)}
.sl.go li{animation:sl-in .26s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(min(var(--i),8) * 50ms)}
@supports (animation-delay:calc(sibling-index() * 1ms)){.sl.go li{animation-delay:calc(min(sibling-index() - 1,8) * 50ms)}}
@keyframes sl-in{from{opacity:0;transform:translateY(8px)}}`,
  j: ({ $ }) => {
    const l = $('.sl');
    const play = () => replay(l);
    $('.rp').onclick = play;
    play();
  },
});

/* Deeper slides in from the right, back slides out to the right, and side-by-side tabs only fade. */
ui('page-push',{h:`<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div><div class="ph"><section class="pg li" aria-label="Trips"><p class="h" tabindex="-1">Trips</p><ul></ul></section><section class="pg de" aria-label="Trip" inert><button type="button" class="bk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Trips</button><p class="h" tabindex="-1"></p><p class="dt"></p><svg class="rt" viewBox="0 0 220 70" aria-hidden="true"><path d="M14 54C60 6 96 66 134 34S190 12 206 18"/><circle cx="14" cy="54" r="5"/><circle cx="206" cy="18" r="5"/></svg></section><section class="pg sv" aria-label="Saved" inert><p class="h" tabindex="-1">Saved</p><p class="dt">Nothing saved yet. Tap the heart on any trip to keep it here.</p></section><nav class="tb" aria-label="Main"><button type="button" class="t" data-t="li" aria-current="page">Trips</button><button type="button" class="t" data-t="sv">Saved</button></nav></div>`,
c:`.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.ph{position:relative;width:min(236px,84%);height:290px;margin-top:22px;border-radius:26px;background:var(--card);border:1px solid var(--line);box-shadow:0 0 0 5px #0e1330,0 18px 40px #0008;overflow:hidden}.pg{position:absolute;inset:0 0 50px;padding:16px;background:var(--card);visibility:hidden;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .3s cubic-bezier(.2,.8,.2,1),visibility 0s .3s}.pg.on{visibility:visible;transition-delay:0s}
.de{transform:translateX(100%);box-shadow:-14px 0 30px #0007}.de.on{transform:none}.li.under{transform:translateX(-26%);opacity:.45}.sv{z-index:2;opacity:0}.sv.on{opacity:1}.tabs .pg{transition:opacity .15s ease-out,visibility 0s .15s}.tabs .pg.on{transition-delay:0s}.before .pg{transition:none}
.h{font-size:18px;font-weight:750;outline:0}ul{list-style:none;display:grid;margin-top:8px}.go{width:100%;min-height:46px;display:flex;align-items:center;justify-content:space-between;padding:0;border:0;border-bottom:1px solid var(--line);border-radius:0;background:none;text-align:left;font-size:14px}.go small{font-size:12px}
.bk{display:flex;align-items:center;gap:2px;min-height:40px;margin:-8px 0 4px -10px;padding:0 12px 0 4px;border:0;background:none;color:var(--a-ink);font-size:13.5px}.bk svg{width:18px}.dt{margin-top:6px;font-size:13px;line-height:1.45;color:var(--mute)}.rt{width:100%;margin-top:18px;color:var(--a-ink)}.rt circle{fill:var(--card)}
.tb{position:absolute;inset:auto 0 0;height:50px;display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);background:#0e1330}.t{border:0;border-radius:0;background:none;font-size:12.5px;color:var(--mute)}.t[aria-current]{color:var(--ink);font-weight:650}
@media (prefers-reduced-motion:reduce){.de,.de.on,.li.under{transform:none}.de{opacity:0}.de.on{opacity:1}.li.under{opacity:0}}`,
j:({s,$,$$})=>{const TRIPS=[['Hampi','3 days','Boulders, ruins and a river you cross by coracle.'],['Gokarna','2 days','Five beaches, one walk along the cliffs.'],['Spiti','8 days','High, dry and slow. Pack for four seasons.'],['Majuli','4 days','A river island. Rent a cycle.']];
const ph=$('.ph'),li=$('.li'),de=$('.de'),sv=$('.sv');let from=null,deep=false,tab='li';
/* One place decides what shows. "tabs" swaps the slide for a short fade: tabs sit side by side, they are not deeper. */
const render=byTab=>{const cur=tab==='sv'?sv:deep?de:li;ph.classList.toggle('tabs',byTab);[li,de,sv].forEach(p=>{p.classList.toggle('on',p===cur);p.inert=p!==cur});li.classList.toggle('under',deep);$$('.t').forEach(x=>x.dataset.t===tab?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'))};
const open=(b,[name,days,text])=>{from=b;deep=true;$('.de .h').textContent=name;$('.de .dt').textContent=days+'. '+text;render(false);$('.de .h').focus({preventScroll:true})};
const back=byTab=>{deep=false;render(byTab);from&&from.focus({preventScroll:true})};
$('ul').append(...TRIPS.map(t=>{const row=document.createElement('li'),b=document.createElement('button'),a=document.createElement('span'),d=document.createElement('small');b.type='button';b.className='go';a.textContent=t[0];d.textContent=t[1];b.append(a,d);b.onclick=()=>open(b,t);row.append(b);return row}));
$('.bk').onclick=()=>back(false);
/* Pressing the tab you are on goes back to its top level. */
$$('.t').forEach(b=>b.onclick=()=>{if(b.dataset.t===tab){if(tab==='li'&&deep)back(false);return}tab=b.dataset.t;render(true)});render(true);
$$('.cmp-b').forEach(b=>b.onclick=()=>{s.classList.toggle('before',b.textContent==='Before');$$('.cmp-b').forEach(x=>x.setAttribute('aria-pressed',x===b))})}});
ui('card-tuck', {
  h: `<div class="ct"><ul class="ct-l"></ul><p class="ct-hint" aria-hidden="true"><b>Ready to scan</b>Hold it near the reader</p><button type="button" class="ct-all" aria-label="Show all cards" hidden></button></div>`,
  c: `.ct{position:relative;width:236px;height:306px;overflow:hidden;border-radius:18px}
.ct-l{list-style:none}
.ct-l li{position:absolute;left:0;right:0;top:0;transform-origin:50% 0;transition:transform .56s cubic-bezier(.3,1.12,.4,1);will-change:transform}
.ct-c{display:block;width:100%;height:150px;padding:13px 15px;border:0;border-radius:16px;text-align:left;color:#fff;background:linear-gradient(150deg,var(--c1),var(--c2));box-shadow:0 -5px 14px #0006,inset 0 1px 0 #ffffff59}
.ct-c:focus-visible{outline-offset:-4px;outline-color:#fff}
.ct-h{display:flex;justify-content:space-between;font-size:14px;font-weight:600}
.ct-h span:last-child{font-variant-numeric:tabular-nums}
.ct-b{display:block;height:58px;margin-top:29px;padding:8px 12px;border-radius:9px;background:#fff;opacity:0;transform:translateY(8px);transition:.2s}
.ct-b svg{width:100%;height:100%;stroke:none;fill:#111}
.picked .ct-b{opacity:1;transform:none;transition:.3s .2s}
.ct-hint{position:absolute;left:0;right:0;top:172px;display:grid;gap:3px;text-align:center;font-size:12.5px;color:var(--mute);opacity:0;transition:opacity .15s}
.ct-hint b{font-size:14px;color:var(--ink)}
.on .ct-hint{opacity:1;transition:opacity .3s .26s}
.ct-all{position:absolute;left:0;right:0;bottom:0;height:78px;z-index:9;border:0;border-radius:16px;background:none}
.ct-all[hidden]{display:none}`,
  j: ({ $ }) => {
    const CARDS = [['Museum pass', '2 visits', '#b4532a', '#8c2f39'], ['Library card', 'No. 2207', '#0f766e', '#155e52'], ['Metro card', '₹240', '#4f46c8', '#3730a3'], ['Coffee club', '7 of 10', '#2c3245', '#12151f']];
    const PEEK = 48;    // how much of each card shows in the stack
    const FOOT = 58;    // how much of the front card shows once they are tucked away
    const TALL = 306;   // height of .ct
    const box = $('.ct'), list = $('.ct-l'), all = $('.ct-all');
    const bars = seed => { let x = 0, d = ''; while (x < 176) { seed = (seed * 73 + 41) % 997; const w = 1 + (seed % 3); d += `M${x} 0h${w}v42h-${w}z`; x += w + 1 + ((seed >> 3) % 3); } return `<svg viewBox="0 0 180 42" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`; };
    const items = CARDS.map(([name, note, a, b], i) => {
      const li = document.createElement('li');
      li.innerHTML = `<button type="button" class="ct-c" aria-expanded="false"><span class="ct-h"><span>${name}</span><span>${note}</span></span><span class="ct-b">${bars(i * 91 + 17)}</span></button>`;
      li.style.setProperty('--c1', a); li.style.setProperty('--c2', b);
      list.append(li);
      return li;
    });
    const btn = li => li.firstChild;
    let picked = -1;
    const place = () => {
      let k = 0;
      items.forEach((li, i) => {
        const mine = i === picked, last = items.length - 2; // last: the front card of the tucked pile
        // the picked card rises to the top; the rest slide into a shallow pile at the bottom, in their own order
        const y = picked < 0 ? i * PEEK : mine ? 0 : TALL - FOOT - (last - k) * 9;
        const scale = picked < 0 || mine ? 1 : 1 - (last - k) * .035;
        if (!mine) k++;
        li.style.transform = `translateY(${y}px) scale(${scale})`;
        li.classList.toggle('picked', mine);
        li.inert = picked >= 0 && !mine; // the pile is one button while a card is out
        btn(li).setAttribute('aria-expanded', mine);
      });
      box.classList.toggle('on', picked >= 0);
      all.hidden = picked < 0;
    };
    const back = () => { const was = items[picked]; picked = -1; place(); btn(was).focus({ preventScroll: true }); };
    items.forEach((li, i) => { btn(li).onclick = () => { if (picked === i) return back(); picked = i; place(); }; });
    all.onclick = back;
    box.addEventListener('keydown', e => { if (e.key === 'Escape' && picked >= 0) { e.stopPropagation(); back(); } });
    place();
  },
});
ui('jiggle-edit', {
  h: `<div class="jg"><header><b>Shortcuts</b><button type="button" class="jg-undo" hidden>Undo</button><button type="button" class="jg-e" aria-pressed="false">Edit</button></header><ul></ul><p class="jg-tip">Press and hold an icon, or tap Edit.</p><span class="jg-sr" role="status"></span></div>`,
  c: `.jg{width:268px}
.jg header{display:flex;align-items:center;gap:8px;height:34px;margin-bottom:10px}
.jg header b{flex:1;font-size:16px}
.jg header button{padding:5px 13px;border-radius:99px;font-size:13px}
.jg-e[aria-pressed=true]{background:var(--a);color:var(--on-a);border-color:transparent}
.jg ul{list-style:none;position:relative;height:228px}
.jg li{position:absolute;left:0;top:0;width:67px;height:76px;transition:transform .32s cubic-bezier(.3,1.1,.4,1)}
.jg-w{position:relative;display:block;width:52px;margin:0 auto}
.jg-i{display:grid;justify-items:center;gap:4px;width:52px;padding:0;border:0;border-radius:14px;background:none;font-size:11px;color:var(--ink);touch-action:manipulation;-webkit-touch-callout:none}
.jg-i span{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;color:#fff;background:var(--c);box-shadow:inset 0 1px 0 #ffffff4d,0 4px 10px #0005;transition:scale .18s,box-shadow .18s}
.jg-i svg{width:26px;height:26px;stroke-width:2}
.jg-x{position:absolute;left:-10px;top:-10px;width:26px;height:26px;padding:0;border:0;border-radius:50%;background:none;display:grid;place-items:center;transform:scale(0);opacity:0;visibility:hidden;transition:.2s cubic-bezier(.3,1.5,.5,1)}
.jg-x::before{content:'';grid-area:1/1;width:20px;height:20px;border-radius:50%;background:#e6e9f5;box-shadow:0 1px 4px #0007}
.jg-x::after{content:'';grid-area:1/1;z-index:1;width:9px;height:2px;border-radius:1px;background:#1b2140}
/* edit mode */
.edit .jg-x{transform:none;opacity:1;visibility:visible}
.edit .jg-i{touch-action:none;cursor:grab}
.edit .jg-w{animation:jg-w .26s ease-in-out infinite alternate;animation-delay:var(--d);animation-duration:var(--t)}
@keyframes jg-w{from{transform:rotate(-1.7deg) translateY(.4px)}to{transform:rotate(1.7deg) translateY(-.4px)}}
.jg li.up{z-index:3;transition:none}
.jg li.up .jg-w{animation:none}
.jg li.up .jg-i span{scale:1.16;box-shadow:0 14px 24px #000a}
.jg li.up .jg-x{opacity:0}
.jg-i[aria-pressed=true] span{outline:2.5px solid var(--sky);outline-offset:2px}
.jg li.gone{opacity:0;scale:.3;transition:.22s;pointer-events:none}
.jg-tip{margin-top:4px;text-align:center;font-size:12px;color:var(--mute)}
.jg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.edit .jg-i span{outline:1.5px dashed #9aa3cf;outline-offset:2px}}`,
  j: ({ $ }) => {
    const APPS = [['Notes', '#b45309', '<path d="M6 4h12v11l-5 5H6zM13 20v-5h5M9 9h6"/>'], ['Maps', '#15803d', '<path d="M12 21s7-6 7-11.500A7 7 0 0 0 5 9.500C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>'], ['Camera', '#475569', '<path d="M4 8h4l1.500-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13" r="3.300"/>'], ['Mail', '#1d4ed8', '<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>'], ['Music', '#be123c', '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'], ['Chat', '#0f766e', '<path d="M4 5h16v11h-9l-4 4v-4H4z"/>'], ['Weather', '#7c3aed', '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11.500 3.300 3.300 0 0 0 7 18z"/>'], ['Clock', '#1f2937', '<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>'], ['Goals', '#a21caf', '<path d="M6 21V4h12l-3 4.500L18 13H6"/>'], ['Books', '#9a3412', '<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.500 12 6zM12 6v13"/>'], ['Files', '#0369a1', '<path d="M4 6h6l2 2.500h8V19H4z"/>']];
    const COLS = 4, W = 67, H = 76; // one cell, as li in the CSS
    const HOLD = 420;               // ms to hold before edit mode starts
    const box = $('.jg'), list = $('.jg ul'), edit = $('.jg-e'), undo = $('.jg-undo'), tip = $('.jg-tip'), status = $('.jg-sr');
    let order = [], editing = false, picked = null, lost = null, later = 0;
    const spot = i => [(i % COLS) * W, Math.floor(i / COLS) * H];
    const at = li => { const [x, y] = spot(order.indexOf(li)); return `translate(${x}px,${y}px)`; };
    const place = () => order.forEach(li => { if (!li.classList.contains('up')) li.style.transform = at(li); });
    const sync = () => { // once things have settled, give the page the same order as the screen, for keyboards and screen readers
      clearTimeout(later);
      later = setTimeout(() => {
        if ($('.jg li.up')) return sync();
        const focus = list.getRootNode().activeElement;
        list.append(...order);
        if (focus && list.contains(focus)) focus.focus({ preventScroll: true });
      }, 400);
    };
    const say = t => { status.textContent = t; };
    const pick = li => { // tap one, then tap where it goes: the way to sort without dragging
      if (picked) picked.querySelector('.jg-i').setAttribute('aria-pressed', 'false');
      picked = li;
      if (li) { li.querySelector('.jg-i').setAttribute('aria-pressed', 'true'); say(`${li.dataset.n} picked up. Tap another icon to move it there, or use the arrow keys.`); }
      tip.textContent = !editing ? 'Press and hold an icon, or tap Edit.' : li ? `Now tap where ${li.dataset.n} should go.` : 'Drag to sort, or tap one and then its new place.';
    };
    const move = (li, to) => {
      const from = order.indexOf(li); to = Math.max(0, Math.min(order.length - 1, to));
      if (from === to) return;
      order.splice(from, 1); order.splice(to, 0, li);
      place(); sync();
      say(`${li.dataset.n} moved to place ${to + 1} of ${order.length}`);
    };
    const mode = on => {
      editing = on; box.classList.toggle('edit', on);
      edit.textContent = on ? 'Done' : 'Edit'; edit.setAttribute('aria-pressed', on);
      if (!on) { undo.hidden = true; if (lost) lost[0].remove(); lost = null; }
      pick(null);
    };
    APPS.forEach(([name, colour, shape], n) => {
      const li = document.createElement('li');
      li.dataset.n = name;
      li.innerHTML = `<span class="jg-w"><button type="button" class="jg-i"><span><svg viewBox="0 0 24 24" aria-hidden="true">${shape}</svg></span>${name}</button><button type="button" class="jg-x" aria-label="Remove ${name}"></button></span>`;
      li.style.setProperty('--c', colour);
      li.style.setProperty('--d', -((n * 137) % 260) + 'ms'); // each one starts elsewhere in the swing
      li.style.setProperty('--t', 230 + ((n * 53) % 70) + 'ms'); // and swings at its own pace
      order.push(li); list.append(li);
      const icon = li.querySelector('.jg-i');
      let hold = 0, start = null, dragged = false;
      icon.addEventListener('pointerdown', e => {
        if (e.button) return;
        dragged = false;
        const r = list.getBoundingClientRect(), [x, y] = spot(order.indexOf(li));
        start = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left - x, dy: e.clientY - r.top - y, id: e.pointerId };
        if (!editing) hold = setTimeout(() => { mode(true); dragged = true; }, HOLD);
      });
      icon.addEventListener('pointermove', e => {
        if (!start) return;
        const far = Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6;
        if (!editing) { if (far) { clearTimeout(hold); start = null; } return; } // it was a scroll, not a hold
        if (!li.classList.contains('up')) {
          if (!far) return;
          dragged = true; pick(null); li.classList.add('up'); icon.setPointerCapture(start.id);
        }
        const r = list.getBoundingClientRect(), x = e.clientX - r.left - start.dx, y = e.clientY - r.top - start.dy;
        li.style.transform = `translate(${x}px,${y}px)`;
        const c = Math.max(0, Math.min(COLS - 1, Math.round(x / W))), row = Math.max(0, Math.round(y / H));
        const to = Math.min(order.length - 1, row * COLS + c), from = order.indexOf(li);
        if (to !== from) { order.splice(from, 1); order.splice(to, 0, li); place(); } // the others make room at once
      });
      const drop = () => {
        clearTimeout(hold); start = null;
        if (!li.classList.contains('up')) return;
        li.classList.remove('up');
        void li.offsetWidth; // let the transition back in before it glides to its cell
        place(); sync();
        setTimeout(() => (dragged = false), 50); // the click that follows a drag is ignored, the next one is not
        say(`${name} moved to place ${order.indexOf(li) + 1} of ${order.length}`);
      };
      icon.addEventListener('pointerup', drop);
      icon.addEventListener('pointercancel', drop);
      icon.addEventListener('touchmove', e => { if (editing) e.preventDefault(); }, { passive: false }); // hold, then drag in one go, without the page scrolling
      icon.addEventListener('contextmenu', e => { if (editing || start) e.preventDefault(); });
      icon.onclick = () => {
        if (dragged) { dragged = false; return; }
        if (!editing) { tip.textContent = `${name} opened`; return; }
        if (!picked) pick(li); else if (picked === li) pick(null); else { const p = picked; move(p, order.indexOf(li)); pick(null); p.querySelector('.jg-i').focus({ preventScroll: true }); }
      };
      icon.onkeydown = e => {
        const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLS, ArrowDown: COLS }[e.key];
        if (!editing || !by) return;
        e.preventDefault();
        move(li, order.indexOf(li) + by);
      };
      li.querySelector('.jg-x').onclick = () => {
        const i = order.indexOf(li);
        if (lost) lost[0].remove(); // Undo covers the last one only
        lost = [li, i]; order.splice(i, 1); pick(null);
        li.classList.add('gone'); li.inert = true; place();
        undo.hidden = false; undo.focus({ preventScroll: true });
        say(`${name} removed`);
      };
    });
    undo.onclick = () => {
      const [li, i] = lost; lost = null;
      order.splice(i, 0, li); li.inert = false; li.classList.remove('gone'); place(); sync();
      undo.hidden = true; li.querySelector('.jg-i').focus({ preventScroll: true });
      say(`${li.dataset.n} is back`);
    };
    edit.onclick = () => mode(!editing);
    box.addEventListener('keydown', e => { if (e.key === 'Escape' && editing) { e.stopPropagation(); if (picked) pick(null); else { mode(false); edit.focus({ preventScroll: true }); } } });
    place();
  },
});
