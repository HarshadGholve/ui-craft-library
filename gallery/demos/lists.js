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
