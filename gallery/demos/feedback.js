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

/* The label changes letter by letter: letters both words share slide to their new place, the rest fade. */
ui('text-morph', {
  h: `<button type="button" class="tm p" aria-label="Sign in"><span class="tm-i" aria-hidden="true"><i class="tm-sp"></i><svg class="tm-ok" viewBox="0 0 24 24"><path d="M5 13l5 5 9-11"/></svg></span><span class="tm-l" aria-hidden="true"></span></button><p class="tm-st" role="status"></p><button type="button" class="rp" data-demo aria-pressed="false" lang="mr">मराठी</button>`,
  c: `.tm{display:inline-flex;align-items:center;height:56px;padding:0 28px;border-radius:28px;font-size:20px;font-weight:650;cursor:pointer}
.tm[aria-disabled=true]{cursor:progress}
.tm-l{position:relative;display:inline-block;white-space:nowrap}
.tm-c{display:inline-block;white-space:pre}
.tm-c.out{position:absolute;top:0}
.tm-i{position:relative;display:inline-block;width:0;height:20px;opacity:0;transition:width .32s cubic-bezier(.2,.8,.2,1),opacity .2s}
.busy .tm-i,.done .tm-i{width:30px;opacity:1}
.tm-sp,.tm-ok{position:absolute;left:0;top:0;width:20px;height:20px;transition:opacity .18s,transform .18s,filter .18s}
.tm-sp{border-radius:50%;border:3px solid #ffffff55;border-top-color:#fff}
.busy .tm-sp{animation:tm-turn .8s linear infinite}
.tm-ok,.done .tm-sp{opacity:0;filter:blur(4px);transform:scale(.6)}
.done .tm-ok{opacity:1;filter:none;transform:none}
.tm-ok{stroke-width:3.2}
@keyframes tm-turn{to{transform:rotate(360deg)}}
.tm-st{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`,
  j: ({ $, still }) => {
    const btn = $('.tm'), label = $('.tm-l'), say = $('.tm-st');
    const MOVE = { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' };
    let parts = []; // what is on screen now: [{ t: text, el: span }]

    /* Latin text moves letter by letter. Scripts whose letters join or stack (Devanagari, Arabic) move word by word. */
    const split = text => (/[^\u0000-\u024f\u2000-\u206f]/.test(text) ? text.split(/(\s+)/).filter(Boolean) : [...text]);

    /* Longest run of pieces both texts share, in order. Returns new index -> old index. */
    const shared = (a, b) => {
      const n = a.length, m = b.length, best = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
        best[i][j] = a[i] === b[j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
      const map = new Map();
      for (let i = 0, j = 0; i < n && j < m;) {
        if (a[i] === b[j]) map.set(j++, i++);
        else if (best[i + 1][j] >= best[i][j + 1]) i++;
        else j++;
      }
      return map;
    };

    const morph = text => {
      const from = label.getBoundingClientRect();
      const old = parts.map(p => ({ ...p, x: p.el.getBoundingClientRect().left - from.left })); // read first, even mid-move
      label.getAnimations({ subtree: true }).forEach(a => a.cancel());
      label.querySelectorAll('.out').forEach(el => el.remove());
      const next = split(text), keep = shared(old.map(p => p.t), next), kept = new Set(keep.values());
      parts = next.map((t, j) => {
        if (keep.has(j)) return old[keep.get(j)];
        const el = document.createElement('span');
        el.className = 'tm-c'; el.textContent = t;
        return { t, el, fresh: true };
      });
      label.replaceChildren(...parts.map(p => p.el));
      const to = label.getBoundingClientRect();
      const blur = 'blur(5px)';
      parts.forEach(p => {
        if (p.fresh) p.el.animate(still ? { opacity: [0, 1] } : { opacity: [0, 1], filter: [blur, 'blur(0)'] }, still ? 150 : { ...MOVE, delay: 60, fill: 'backwards' });
        else if (!still) {
          const dx = p.x - (p.el.getBoundingClientRect().left - to.left);
          if (Math.abs(dx) > .5) p.el.animate({ transform: [`translateX(${dx}px)`, 'none'] }, MOVE);
        }
      });
      parts = parts.map(({ t, el }) => ({ t, el }));
      if (still) return;
      old.forEach((p, i) => { // letters that are not in the new word fade where they stood
        if (kept.has(i)) return;
        p.el.classList.add('out'); p.el.style.left = p.x + 'px';
        label.append(p.el);
        p.el.animate({ opacity: [1, 0], filter: ['blur(0)', blur] }, { duration: 160, fill: 'forwards' }).onfinish = () => p.el.remove();
      });
      label.animate({ width: [from.width + 'px', to.width + 'px'] }, MOVE);
    };

    const WORDS = { en: ['Sign in', 'Signing in…', 'Signed in'], mr: ['साइन इन करा', 'साइन इन होत आहे…', 'साइन इन झाले'] };
    let lang = 'en', timer = 0;
    const set = (i, cls) => {
      btn.classList.remove('busy', 'done');
      if (cls) btn.classList.add(cls);
      btn.lang = lang;
      btn.setAttribute('aria-label', WORDS[lang][i]);
      btn.setAttribute('aria-disabled', String(!!cls));
      say.textContent = cls ? WORDS[lang][i] : '';
      morph(WORDS[lang][i]);
    };
    set(0);
    btn.onclick = () => {
      if (btn.getAttribute('aria-disabled') === 'true') return;
      set(1, 'busy');
      timer = setTimeout(() => { // demo only: your server's answer goes here
        set(2, 'done');
        timer = setTimeout(set, 1800, 0);
      }, 1500);
    };
    $('.rp').onclick = e => { // demo only
      clearTimeout(timer);
      lang = lang === 'en' ? 'mr' : 'en';
      e.currentTarget.setAttribute('aria-pressed', String(lang === 'mr'));
      set(0);
    };
  },
});

/* One shape from start to finish: the loading ring closes, fills and draws its own tick in the same spot. */
ui('ring-to-check', {
  h: `<div class="rc"><ul class="rc-l" aria-label="Backup"></ul><button type="button" class="rc-b p">Back up</button><p class="rc-st" role="status"></p></div>`,
  c: `.rc{display:grid;gap:12px;width:264px}
.rc-l{list-style:none;display:grid;gap:8px}
.rc-l li{display:flex;align-items:center;gap:12px;min-height:40px;font-size:14px}
.rc-l b{font-weight:600}
.rc-l small{margin-left:auto;font-size:12px;color:#a9b0d0}
.rc-r{margin-left:auto;padding:4px 12px;font-size:12px;border-radius:999px}
.rc-l small+.rc-r{margin-left:0}
.rc-v{width:34px;height:34px;flex:none;overflow:visible}
.rc-t,.rc-a{stroke-width:4}
.rc-t{stroke:var(--line)}
.rc-a{stroke:var(--sky);stroke-dasharray:26 74;opacity:0;transition:stroke-dasharray .36s cubic-bezier(.4,0,.2,1),stroke .3s,opacity .2s}
.rc-g,.rc-d{transform-origin:22px 22px}
.rc-d{stroke:none;fill:var(--ok);transform:scale(0);transition:transform .26s cubic-bezier(.2,.8,.2,1) .3s}
.rc-k{stroke:#06281c;stroke-width:4.5;stroke-dasharray:1;stroke-dashoffset:1;opacity:0;transition:stroke-dashoffset .24s ease-out .5s,opacity .01s .48s}
.rc-e{stroke:#2b1800;stroke-width:4.5;opacity:0;transition:opacity .15s .5s}
[data-st=run] .rc-a,[data-st=ok] .rc-a,[data-st=bad] .rc-a{opacity:1}
[data-st=run] .rc-g,.rc-turn .rc-g{animation:rc-turn .9s linear infinite}
[data-st=ok] .rc-a,[data-st=bad] .rc-a{stroke-dasharray:100 0}
[data-st=ok] .rc-a{stroke:var(--ok)}
[data-st=bad] .rc-a{stroke:var(--warm)}
[data-st=bad] .rc-d{fill:var(--warm)}
[data-st=ok] .rc-d,[data-st=bad] .rc-d{transform:none}
[data-st=ok] .rc-k{stroke-dashoffset:0;opacity:1}
[data-st=bad] .rc-e{opacity:1}
[data-st=wait] *{transition-duration:0s;transition-delay:0s}
@keyframes rc-turn{to{transform:rotate(360deg)}}
.rc-b{justify-self:start}
.rc-b[aria-disabled=true]{opacity:.55;cursor:progress}
.rc-st{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`,
  j: ({ $, $$ }) => {
    const list = $('.rc-l'), btn = $('.rc-b'), say = $('.rc-st');
    const RING = `<svg class="rc-v" viewBox="0 0 44 44" aria-hidden="true"><circle class="rc-t" cx="22" cy="22" r="19"/><circle class="rc-d" cx="22" cy="22" r="21"/><g class="rc-g"><circle class="rc-a" cx="22" cy="22" r="19" pathLength="100"/></g><path class="rc-k" pathLength="1" d="M13.5 23l6 6 11.5-13"/><path class="rc-e" d="M22 12.5v11.5M22 30.5v.1"/></svg>`;
    const SAY = { wait: 'Waiting', run: 'Saving', ok: 'Saved', bad: 'Not saved' };
    const set = (li, st) => {
      li.dataset.st = st;
      li.querySelector('small').textContent = SAY[st];
      li.querySelector('.rc-r').hidden = st !== 'bad';
      if (st === 'ok' || st === 'bad') { // the ring keeps turning while it closes, then rests: a closed ring looks still anyway
        li.classList.add('rc-turn');
        setTimeout(() => li.classList.remove('rc-turn'), 450);
      }
      if (st !== 'wait' && st !== 'run') say.textContent = li.querySelector('b').textContent + ': ' + SAY[st];
    };
    let busy = false, failOnce = true;
    ['Photos', 'Invoices', 'Contacts'].forEach(name => {
      const li = document.createElement('li');
      li.innerHTML = RING + '<b></b><small></small><button type="button" class="rc-r" hidden>Retry</button>';
      li.querySelector('b').textContent = name;
      li.querySelector('.rc-r').setAttribute('aria-label', 'Retry ' + name);
      list.append(li);
      set(li, 'wait');
      li.querySelector('.rc-r').onclick = () => { btn.focus(); save(li); };
    });
    const save = li => new Promise(done => { // demo only: stands in for a real upload; Invoices fails the first time
      set(li, 'run');
      setTimeout(() => {
        const fail = failOnce && li.querySelector('b').textContent === 'Invoices';
        if (fail) failOnce = false;
        set(li, fail ? 'bad' : 'ok');
        setTimeout(done, 500);
      }, 1300);
    });
    btn.onclick = async () => {
      if (busy || $('[data-st=run]')) return;
      busy = true;
      btn.setAttribute('aria-disabled', 'true');
      $$('.rc-l li').forEach(li => set(li, 'wait'));
      for (const li of $$('.rc-l li')) await save(li);
      btn.setAttribute('aria-disabled', 'false');
      btn.textContent = 'Back up again';
      busy = false;
    };
  },
});
ui('pill-split', {
  h: `<div class="ps"><div class="ps-goo" aria-hidden="true"><i class="ps-p"></i><i class="ps-d"></i></div>
<div class="ps-now"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/></svg><span class="ps-sr">Playing: Slow tide</span><span class="ps-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>
<div class="ps-tm" role="timer" aria-label="Tea timer"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="ps-tr" cx="18" cy="18" r="13"/><circle class="ps-rg" cx="18" cy="18" r="13" pathLength="1"/></svg><b></b></div>
<p class="ps-cl" aria-hidden="true">9:41</p><button type="button" class="ps-go">Start tea timer</button><span class="ps-sr" role="status"></span>
<svg width="0" height="0" class="ps-defs" aria-hidden="true"><filter id="ps-goo" x="-20%" y="-60%" width="140%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="6"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9.500"/></filter></svg></div>`,
  c: `.ps{position:relative;width:280px;height:192px;border-radius:26px 26px 14px 14px;overflow:hidden;color:#fff;background:linear-gradient(165deg,#0d5c63,#1d3f72 55%,#43246b)}
/* the two black shapes live alone on a layer that melts whatever touches */
.ps-goo{position:absolute;inset:0;filter:url(#ps-goo)}
.ps-goo i,.ps-now,.ps-tm{position:absolute;top:14px;height:36px;border-radius:18px;transition:transform .62s cubic-bezier(.34,1.45,.5,1)}
.ps-goo i{background:#000}
.ps-p,.ps-now{left:74px;width:132px}
.ps-d,.ps-tm{left:170px;width:36px}
.two .ps-p,.two .ps-now{transform:translateX(-22px)}
.two .ps-d,.two .ps-tm{transform:translateX(22px)}
.ps-now{display:flex;align-items:center;justify-content:space-between;padding:0 14px 0 9px}
.ps-now svg{width:20px;height:20px;padding:3px;border-radius:6px;background:#c2410c}
.ps-eq{display:flex;align-items:center;gap:2.5px;height:14px}
.ps-eq i{width:2.5px;height:100%;border-radius:2px;background:#fdba74;animation:ps-eq .9s ease-in-out infinite alternate}
.ps-eq i:nth-child(2){animation-delay:-.5s}.ps-eq i:nth-child(3){animation-delay:-.2s}.ps-eq i:nth-child(4){animation-delay:-.75s}
@keyframes ps-eq{0%{transform:scaleY(.25)}50%{transform:scaleY(1)}100%{transform:scaleY(.45)}}
.ps-tm{display:grid;place-items:center;opacity:0;transition:transform .62s cubic-bezier(.34,1.45,.5,1),opacity .14s}
.two .ps-tm{opacity:1;transition:transform .62s cubic-bezier(.34,1.45,.5,1),opacity .2s .16s}
.ps-tm svg{position:absolute;inset:0;transform:rotate(-90deg)}
.ps-tr{stroke:#4a3410;stroke-width:3}
.ps-rg{stroke:#ffb648;stroke-width:3;stroke-dasharray:1;stroke-dashoffset:var(--gone,0);transition:stroke-dashoffset 1s linear}
.ps-tm b{position:relative;font-size:12px;font-variant-numeric:tabular-nums;color:#ffd28a}
.ps-cl{position:absolute;left:0;right:0;top:66px;text-align:center;font-size:46px;font-weight:700;line-height:1;letter-spacing:-.03em}
.ps-go{position:absolute;left:50%;bottom:18px;translate:-50% 0;border:0;border-radius:99px;background:#fff;color:#14223f;font-weight:600;white-space:nowrap}
.ps-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ps-defs{position:absolute}`,
  j: ({ $ }) => {
    const TIME = 12; // seconds on the timer
    const box = $('.ps'), go = $('.ps-go'), num = $('.ps-tm b'), status = $('.ps-sr[role=status]');
    let left = 0, tick = 0;
    const show = () => { num.textContent = left; box.style.setProperty('--gone', 1 - left / TIME); };
    const stop = why => { // the drop runs back into the pill
      clearInterval(tick); tick = 0;
      box.classList.remove('two');
      go.textContent = 'Start tea timer';
      status.textContent = why;
    };
    go.onclick = () => {
      if (tick) return stop('Timer stopped');
      left = TIME; show();
      box.classList.add('two');
      go.textContent = 'Stop timer';
      status.textContent = `Tea timer started, ${TIME} seconds`;
      tick = setInterval(() => { left -= 1; show(); if (left <= 0) stop('Tea is ready'); }, 1000);
    };
  },
});
