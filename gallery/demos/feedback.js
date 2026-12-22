ui('like-burst',{h:`<button aria-label="Like">♥${[...Array(8)].map((_,i)=>`<i style="--r:${i*45}deg"></i>`).join('')}</button>`,
c:`button{position:relative;background:none;border:0;font-size:56px;color:var(--line);line-height:1}.on{color:var(--b)}.go{animation:p .45s cubic-bezier(.3,2,.5,1)}@keyframes p{0%{transform:scale(.6)}}i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3px;border-radius:50%;background:var(--warm);opacity:0}.go i{animation:f .45s ease-out}@keyframes f{from{opacity:1;transform:rotate(var(--r)) translateY(-18px)}to{opacity:0;transform:rotate(var(--r)) translateY(-52px)}}`,
j:({$})=>{const b=$('button');b.onclick=()=>{if(b.classList.toggle('on'))replay(b);else b.classList.remove('go')}}});

ui('send-button',{h:`<button class="p">Send</button>`,
c:`button{width:150px;height:44px;border-radius:22px;transition:.3s cubic-bezier(.3,1.4,.5,1)}.w{width:44px;color:transparent!important;border:3px solid #ffffff55;border-top-color:#fff;background:var(--a);animation:r .6s linear infinite}.ok{background:var(--ok)}@keyframes r{to{transform:rotate(360deg)}}`,
j:({$})=>{const b=$('button');b.onclick=()=>{if(b.disabled)return;b.disabled=true;b.classList.add('w');setTimeout(()=>{b.classList.replace('w','ok');b.textContent='✓ Sent'},600);setTimeout(()=>{b.classList.remove('ok');b.textContent='Send';b.disabled=false},2200)}}});

ui('ripple-tap',{h:`<button class="p">Tap me</button>`,
c:`button{position:relative;overflow:hidden;padding:18px 48px;background:var(--b)}span{position:absolute;width:20px;height:20px;margin:-10px;border-radius:50%;background:#fff8;pointer-events:none}`,
j:({$,still})=>$('button').onclick=e=>{if(still)return;const b=e.currentTarget,x=b.getBoundingClientRect(),d=document.createElement('span');d.style.left=(e.clientX?e.clientX-x.left:x.width/2)+'px';d.style.top=(e.clientY?e.clientY-x.top:x.height/2)+'px';b.append(d);d.animate([{transform:'scale(0)',opacity:1},{transform:'scale(14)',opacity:0}],500).onfinish=()=>d.remove()}});

ui('copy-confirm',{h:`<button>⧉ Copy link</button>`,
c:`button{width:150px;transition:.2s}.ok{border-color:var(--ok);color:var(--ok);background:#2fd39a18}`,
j:({$})=>{let t;$('button').onclick=e=>{const b=e.currentTarget;navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{});b.classList.add('ok');b.textContent='✓ Copied!';clearTimeout(t);t=setTimeout(()=>{b.classList.remove('ok');b.textContent='⧉ Copy link'},1400)}}});

ui('download',{h:`<button aria-label="Download"><svg width="30" viewBox="0 0 24 24"><path class="a" d="M12 4v12m-5-5l5 5 5-5"/><path class="t" pathLength="1" d="M5 12l5 5 9-10"/><path class="b" d="M5 21h14"/></svg></button>`,
c:`button{width:66px;height:66px;border-radius:50%;display:grid;place-items:center;padding:0;background:var(--sky);border:0;color:#06122b}.t{stroke-dasharray:1;stroke-dashoffset:1;opacity:0}.go .a{animation:d .9s forwards}.go .b{opacity:0;transition:.2s .6s}.go .t{animation:t .3s .65s forwards}.go{background:var(--ok);transition:.3s .6s}@keyframes d{40%{transform:translateY(4px)}55%{transform:translateY(-3px)}100%{transform:translateY(12px);opacity:0}}@keyframes t{0%{opacity:1}100%{opacity:1;stroke-dashoffset:0}}`,
j:({$})=>$('button').onclick=e=>replay(e.currentTarget)});

ui('upload',{h:`<button aria-label="Upload"><b>☁︎↑</b><i><u></u></i><small>Tap to upload</small></button>`,
c:`button{width:170px;display:grid;justify-items:center;gap:8px;padding:16px}b{font-size:30px;transition:.3s}i{width:100%;height:6px;background:var(--line);border-radius:3px;overflow:hidden}u{display:block;height:100%;background:var(--a);transform-origin:left;transform:scaleX(0)}`,
j:({$,still})=>$('button').onclick=()=>{$('small').textContent='Uploading…';still||$('b').animate([{},{transform:'translateY(-7px)'},{}],{duration:600,iterations:2});$('u').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:1400,fill:'forwards',easing:'ease-in-out'}).onfinish=()=>$('small').textContent='Uploaded ✓'}});

ui('pulse-confirm',{h:`<button>Save changes</button>`,
c:`button{width:160px;height:44px;transition:background .2s}.ok{background:var(--ok);color:#04261a;border-color:transparent;animation:p .6s ease-out}@keyframes p{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ok) 67%,transparent);transform:scale(.96)}50%{transform:scale(1.05)}100%{box-shadow:0 0 0 22px color-mix(in srgb,var(--ok) 0%,transparent)}}`,
j:({$})=>{let t;$('button').onclick=e=>{const b=e.currentTarget;b.textContent='✓ Saved';replay(b,'ok');clearTimeout(t);t=setTimeout(()=>{b.classList.remove('ok');b.textContent='Save changes'},1600)}}});

ui('checkmark-draw',{h:`<div class="card" role="img" aria-label="Success"><svg width="96" viewBox="0 0 52 52"><circle pathLength="1" cx="26" cy="26" r="23"/><path pathLength="1" d="M15 27l8 8 15-17"/></svg></div><button class="rp" data-demo aria-label="Replay animation">↻</button>`,
c:`.card{color:var(--ok)}circle,path{stroke-width:3;stroke-dasharray:1;stroke-dashoffset:1}circle{transform:rotate(-90deg);transform-origin:center}.go circle{animation:d .5s ease-out forwards}.go path{animation:d .3s .45s ease-out forwards}@keyframes d{to{stroke-dashoffset:0}}`,
j:({$})=>{const c=$('.card');replay(c);$('.rp').onclick=()=>replay(c)}});

ui('notification-bell',{h:`<button aria-label="Notifications">🔔<i>0</i></button>`,
c:`button{position:relative;font-size:38px;padding:14px;border-radius:18px}i{position:absolute;top:2px;right:2px;min-width:22px;height:22px;border-radius:11px;background:var(--b);font:700 12px/22px system-ui;font-style:normal;transform:scale(0)}.on i{transform:scale(1);transition:.3s cubic-bezier(.3,2.5,.5,1)}.go{animation:s .7s}@keyframes s{15%{rotate:16deg}30%{rotate:-13deg}45%{rotate:9deg}60%{rotate:-6deg}75%{rotate:3deg}}`,
j:({$})=>{let n=0;$('button').onclick=e=>{const b=e.currentTarget;$('i').textContent=++n;b.classList.add('on');replay(b)}}});

ui('trash',{h:`<button aria-label="Delete"><svg width="44" viewBox="0 0 24 24"><g class="l"><path d="M4 7h16M9 7V4h6v3"/></g><path d="M6 10l1 11h10l1-11M10 12v6M14 12v6"/></svg></button>`,
c:`button{padding:16px;border-radius:18px}.l{transform-origin:4px 7px}.go .l{animation:l .5s}.go{animation:s .5s;color:var(--b)}@keyframes l{35%,65%{transform:rotate(-28deg)}}@keyframes s{45%{rotate:-6deg}60%{rotate:6deg}}`,
j:({$})=>$('button').onclick=e=>replay(e.currentTarget)});

ui('unlock',{h:`<button aria-label="Unlock"><svg width="44" viewBox="0 0 24 24"><path class="h" d="M8 11V7a4 4 0 018 0v4"/><rect x="5" y="11" width="14" height="10" rx="2"/></svg></button>`,
c:`button{padding:16px;border-radius:18px;transition:.35s}.h{transition:.35s cubic-bezier(.3,1.8,.5,1);transform-origin:16px 11px}.on{color:var(--ok);border-color:var(--ok)}.on .h{transform:translateY(-3px) rotate(28deg)}`,
j:({$})=>$('button').onclick=e=>e.currentTarget.classList.toggle('on')});

/* Original implementation: every sound is made in the browser with the Web Audio API (no files), starts off,
   and only ever repeats what the screen already shows. */
ui('opt-in-ui-sound',{h:`<div class="sd">
<button type="button" class="sw" role="switch" aria-checked="false"><span class="knob" aria-hidden="true"></span>Sound</button>
<label class="vol">Volume <input type="range" min="0" max="100" value="40"></label>
<div class="pads"><button type="button" data-s="tap">Tap</button><button type="button" data-s="done">Done</button><button type="button" data-s="oops">Error</button></div>
<p class="note" role="status">Sound is off. Every action still shows on screen.</p>
</div>`,
c:`.sd{display:grid;gap:12px;justify-items:center}
.sw{display:inline-flex;align-items:center;gap:10px;padding:5px 14px 5px 5px;border-radius:999px}
.knob{position:relative;width:34px;height:20px;border-radius:999px;background:var(--line);transition:background .2s ease}
.knob::after{content:'';position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:var(--ink);transition:transform .2s cubic-bezier(.22,1,.36,1)}
.sw[aria-checked=true] .knob{background:var(--a)}
.sw[aria-checked=true] .knob::after{transform:translateX(14px)}
.vol{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mute)}
.vol input{width:110px;accent-color:var(--a)}
.pads{display:flex;gap:8px}
.pads button{min-width:64px}
.pads .hit{animation:hit .3s cubic-bezier(.22,1,.36,1)}
@keyframes hit{from{transform:scale(.94)}}
.pads .ok{border-color:var(--ok)}
.pads .bad{border-color:#ff8a8a}
.note{max-width:240px;min-height:30px;font-size:11.5px;text-align:center;color:var(--mute)}`,
j:({$,$$,still})=>{
  const sw=$('.sw'),vol=$('.vol input'),note=$('.note');
  let ac=null;
  const on=()=>sw.getAttribute('aria-checked')==='true';
  /* one note: a sine or triangle wave with a 5ms attack and a quick exponential fade */
  const note1=(freq,at,dur,type='sine')=>{const o=ac.createOscillator(),g=ac.createGain(),peak=.3*vol.value/100;
    o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+.005);
    g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g).connect(ac.destination);o.start(at);o.stop(at+dur+.02)};
  const tick=at=>{const len=.035,buf=ac.createBuffer(1,Math.round(ac.sampleRate*len),ac.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4);
    const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type='bandpass';f.frequency.value=2200;f.Q.value=2;
    g.gain.value=.5*vol.value/100;s.connect(f).connect(g).connect(ac.destination);s.start(at)};
  const play={tap:t=>tick(t),done:t=>{note1(660,t,.09);note1(990,t+.08,.14)},oops:t=>{note1(330,t,.11,'triangle');note1(247,t+.1,.16,'triangle')}};
  sw.onclick=()=>{const next=!on();sw.setAttribute('aria-checked',next);
    if(next){ac=ac||new AudioContext();ac.resume()} /* created inside the click, so the browser lets it play */
    note.textContent=next?'Sound is on. Short and quiet, never the only signal.':'Sound is off. Every action still shows on screen.'};
  $$('.pads button').forEach(b=>b.onclick=()=>{const k=b.dataset.s;
    $$('.pads button').forEach(x=>x.classList.remove('ok','bad'));
    if(k==='done')b.classList.add('ok');if(k==='oops')b.classList.add('bad');
    if(!still)replay(b,'hit');
    if(on()&&ac)play[k](ac.currentTime)});
}});

/* From mangoblogger.website, "20 UI effects" (Dec 2026). Original code written from the frames. */

ui('button-to-progress', {
  h: `<button type="button" class="bp"><span class="bp-fill" aria-hidden="true"></span><span class="bp-lb">Deploy</span></button><p class="bp-st" role="status"></p>`,
  c: `.s{flex-direction:column;gap:10px}
.bp{position:relative;overflow:hidden;width:120px;height:44px;padding:0;border-radius:22px;border-color:transparent;background:var(--a);color:var(--on-a);font-weight:600;transition:width .32s cubic-bezier(.2,.9,.3,1),border-radius .32s,background-color .2s}
.bp.run{width:236px;border-radius:12px;background:var(--card);border-color:var(--line);color:var(--ink);cursor:progress}
.bp.ok{width:236px;border-radius:12px;background:#13724c;color:#fff}
.bp-fill{position:absolute;inset:0;background:#4b3bdb;transform:scaleX(var(--p,0));transform-origin:left;opacity:0}
.bp.run .bp-fill{opacity:1}
.bp-lb{position:relative;font-variant-numeric:tabular-nums}
.bp-st{font-size:12px;color:var(--mute);min-height:1.2em}`,
  j: ({ $ }) => {
    const b = $('.bp'), lb = $('.bp-lb'), st = $('.bp-st');
    let busy = false;
    b.onclick = () => {
      if (busy) return;
      busy = true;
      b.setAttribute('aria-disabled', 'true');
      b.classList.add('run');
      st.textContent = 'Deploying';
      let p = 0;
      const step = () => {
        p = Math.min(100, p + 4 + Math.random() * 9); // demo only: stands in for real progress events
        b.style.setProperty('--p', p / 100);
        lb.textContent = 'Deploying ' + Math.round(p) + '%';
        if (p < 100) return setTimeout(step, 140);
        b.classList.replace('run', 'ok');
        lb.textContent = 'Live ✓';
        st.textContent = 'Deployed';
        setTimeout(() => { // returns to the button once the result has been read
          b.classList.remove('ok'); b.style.removeProperty('--p'); lb.textContent = 'Deploy';
          b.removeAttribute('aria-disabled'); busy = false;
        }, 1600);
      };
      setTimeout(step, 320);
    };
  },
});

ui('liquid-like', {
  h: `<button type="button" class="ll" aria-pressed="false" aria-label="Like"><svg viewBox="0 0 48 48" aria-hidden="true"><defs><clipPath id="ll-heart"><path d="M24 41 8.6 26.2C4.6 22.3 4.4 16 8.1 12c3.6-3.8 9.6-3.9 13.3-.2L24 14.3l2.6-2.5c3.7-3.7 9.7-3.6 13.3.2 3.7 4 3.5 10.3-.5 14.2Z"/></clipPath></defs><g clip-path="url(#ll-heart)"><g class="ll-lq"><path class="ll-wave" d="M-48 7q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0V60h-96Z"/></g></g><path class="ll-line" d="M24 41 8.6 26.2C4.6 22.3 4.4 16 8.1 12c3.6-3.8 9.6-3.9 13.3-.2L24 14.3l2.6-2.5c3.7-3.7 9.7-3.6 13.3.2 3.7 4 3.5 10.3-.5 14.2Z"/></svg></button><p class="ll-n"><span>248</span> likes</p>`,
  c: `.s{flex-direction:column;gap:8px}
.ll{width:84px;height:84px;padding:12px;border-radius:22px;display:grid;place-items:center}
.ll svg{width:56px;height:56px}
.ll-line{fill:none;stroke:#ff6b8a;stroke-width:2.5}
.ll-wave{fill:#ff4d6d;stroke:none}
.ll-lq{transform:translateY(36px);transition:transform .25s ease-in}
.ll[aria-pressed=true] .ll-lq{transform:translateY(0);transition:transform .9s cubic-bezier(.25,1.55,.45,1)}
.ll[aria-pressed=true] .ll-wave{animation:ll-slosh 1.1s cubic-bezier(.3,.7,.4,1) 2}
@keyframes ll-slosh{to{transform:translateX(24px)}}
.ll-n{font-size:12px;color:var(--mute);font-variant-numeric:tabular-nums}
.ll-n span{color:var(--ink);font-weight:700}`,
  j: ({ $ }) => {
    const b = $('.ll'), n = $('.ll-n span');
    b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      n.textContent = on ? 249 : 248;
    };
  },
});
