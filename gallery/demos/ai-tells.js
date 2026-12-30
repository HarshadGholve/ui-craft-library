/* AI tells: the default a generator reaches for, then a decision. Every demo has a Before / After switch
   (marked data-demo). The After state is the pattern; rules under .before only exist to show the mistake.
   Shops, people and numbers are invented. Text is built with textContent, never innerHTML. Original code. */
(() => {
const CMP = `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>`;
const CMPC = `.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.wr{width:min(286px,94%);display:grid;gap:10px;margin-top:26px}
.cap{min-height:32px;font-size:12px;line-height:1.35;color:var(--mute);text-align:center;text-wrap:balance}
.seg{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}.seg button{padding:5px 10px;border-radius:999px;font-size:11.5px;color:var(--mute)}.seg button[aria-pressed=true]{border-color:var(--a-ink);color:var(--ink)}
.go{justify-self:center;padding:8px 16px;font-size:12.5px}
`;

/* 1 ------------------------------------------------------------------------------------------- */
ui('swap-test', {
h: `${CMP}<div class="wr"><article class="pg"><b class="lg"></b><h3 class="hl"></h3><p class="tx"></p><span class="bt"></span><span class="stamp" aria-hidden="true"></span></article><p class="cap" role="status"></p><button type="button" class="go p">Swap the company</button></div>`,
c: `${CMPC}.pg{position:relative;display:grid;gap:8px;justify-items:start;padding:16px;border-radius:14px;background:#fff;color:#1c1a17;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.lg{font-size:12.5px;color:#1c1a17}.lg.in{animation:sw-in .35s cubic-bezier(.2,.8,.2,1)}@keyframes sw-in{from{opacity:0;transform:translateY(-10px)}}
.hl{font-size:22px;line-height:1.1;letter-spacing:-.02em;text-wrap:balance}.tx{font-size:12.5px;line-height:1.4;color:#57524a}.bt{padding:7px 12px;border-radius:8px;background:#1c1a17;color:#fff;font-size:12px;font-weight:600}
.stamp{position:absolute;right:12px;bottom:12px;padding:4px 9px;border:2px solid currentColor;border-radius:6px;font-size:11.5px;font-weight:700;color:#1b7a4b;transform:rotate(-7deg);opacity:0}.swapped .stamp{opacity:1;animation:sw-st .28s cubic-bezier(.2,.8,.2,1)}@keyframes sw-st{from{opacity:0;transform:rotate(-7deg) scale(1.6)}}
.swapped .pg{transform:rotate(-1.4deg)}
.before.swapped .pg{transform:none}.before .stamp{color:#b3261e}`,
j: ({ s, $, $$, still }) => {
  /* demo only: the companies. The test itself: read your headline with someone else's name above it. */
  const names = ['Reshma Violin Repairs', 'Tidewater Dental', 'Goat Yoga Club', 'Harbour Submarine Hire'];
  const copy = {
    before: { hl: 'Quality you can trust.', tx: 'We combine passion and expertise to bring your vision to life.', bt: 'Get started', stamp: 'Fits anyone',
      cap: ['Sounds fine. Now swap the name.', 'Still works for a dentist.', 'Still works for goats.', 'Still works for submarines. So it says nothing about violins.'] },
    after: { hl: 'Your violin, playing again by Friday.', tx: 'Open seams, cracks and bow rehairs, done at a bench you can visit.', bt: 'Book a bench visit', stamp: 'Fits one',
      cap: ['Now swap the name.', 'A dentist can’t say this.', 'Goats can’t say this either.', 'Only one shop can say this. That’s the test passed.'] },
  };
  let i = 0;
  const draw = () => {
    const c = copy[s.classList.contains('before') ? 'before' : 'after'];
    ['hl', 'tx', 'bt', 'stamp'].forEach(k => { $('.' + k).textContent = c[k]; });
    $('.lg').textContent = names[i];
    $('.cap').textContent = c.cap[i];
    s.classList.remove('swapped');
    void s.offsetWidth;
    s.classList.toggle('swapped', i > 0);
    if (!still) replay($('.lg'), 'in');
  };
  $('.go').onclick = () => { i = (i + 1) % names.length; draw(); };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); i = 0; draw(); }; });
  draw();
} });

/* 2 ------------------------------------------------------------------------------------------- */
ui('proof-you-can-check', {
h: `${CMP}<div class="wr"><p class="ask" id="pf-q">Tap a claim and ask: who counted?</p><ul class="cl" aria-labelledby="pf-q"></ul></div>`,
c: `${CMPC}.ask{font-size:12px;color:var(--mute);text-align:center}
.cl{list-style:none;display:grid;gap:8px}.ci{border:1px solid var(--line);border-radius:12px;background:var(--card);overflow:hidden}
.ch{width:100%;display:grid;gap:2px;padding:10px 12px;border:0;border-radius:12px;background:none;text-align:left}.big{font-size:18px;font-weight:700;letter-spacing:-.01em}.qt{font-size:13.5px;font-weight:600;line-height:1.35;letter-spacing:0}.lab{font-size:11.5px;color:var(--mute)}
.src{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .25s cubic-bezier(.2,.8,.2,1),visibility .25s}.src>p{overflow:hidden;font-size:12px;line-height:1.4;color:var(--ok);padding:0 12px}.open .src{grid-template-rows:1fr;visibility:visible}.open .src>p{padding-bottom:10px}
.before .src>p{color:#ff9a9a}.before .open .big{text-decoration:line-through;text-decoration-thickness:2px;color:var(--mute)}.before .open.sh{animation:pf-sh .3s}@keyframes pf-sh{25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}`,
j: ({ s, $, $$, still }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const data = {
    before: [['12M+', 'happy riders', 'Nobody counted. The page filled the gap with a big number.'], ['99.9%', 'satisfaction', 'Of what, asked when? There was no survey.'], ['“It changed everything.”', 'Sarah J., CEO', 'There is no Sarah. Invented reviews can also be against the law.', 1]],
    after: [['214 bikes', 'repaired since 3 March', 'From the job book, 3 March to 30 December.'], ['192 of 214', 'ready within two days', 'The other 22 waited for parts. We say so.'], ['“Ready before lunch, and the squeak is gone.”', 'Imran, 12 December', 'From a real message, printed with permission.', 1]],
  };
  const draw = () => {
    $('.cl').replaceChildren(...data[s.classList.contains('before') ? 'before' : 'after'].map(([big, lab, src, quote], i) => {
      const li = E('li', 'ci'), b = E('button', 'ch'), box = E('div', 'src'), p = E('p', '', src);
      b.type = 'button'; box.id = 'pf-' + i;
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', box.id);
      b.append(E('span', 'big' + (quote ? ' qt' : ''), big), E('span', 'lab', lab));
      box.append(p); li.append(b, box);
      b.onclick = () => {
        const open = !li.classList.contains('open');
        $$('.ci').forEach(x => { x.classList.remove('open', 'sh'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
        li.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
        if (open && !still) li.classList.add('sh');
      };
      return li;
    }));
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 3 ------------------------------------------------------------------------------------------- */
ui('plain-copy', {
h: `${CMP}<div class="wr"><p class="cp"></p><p class="cap" role="status"></p><button type="button" class="go p">Squeeze out the filler</button></div>`,
c: `${CMPC}.cp{min-height:118px;padding:16px;border-radius:14px;background:var(--card);border:1px solid var(--line);font-size:16px;line-height:1.45}
.cp span{transition:font-size .45s cubic-bezier(.2,.8,.2,1),opacity .2s}.sq .f{font-size:0;opacity:0}.sq .k{text-decoration:underline;text-decoration-color:var(--ok);text-decoration-thickness:2px;text-underline-offset:4px}
.cap b{color:var(--ink)}`,
j: ({ s, $, $$ }) => {
  /* demo only: which words are filler (f) and which carry a fact (k) is marked by hand. */
  const copy = {
    before: [['f', 'Elevate your workflow with a seamless, all-in-one platform. '], ['f', 'It’s not just a tool, it’s a journey. '], ['f', 'Fast, simple and powerful. '], ['f', 'Unlock your team’s full potential today.']],
    after: [['f', 'Simply '], ['k', 'send an invoice from your phone'], ['', '. '], ['k', 'Your client pays by bank transfer'], ['', ', and '], ['k', 'you get a message when it lands'], ['', '.']],
  };
  const draw = () => {
    s.classList.remove('sq');
    $('.cp').replaceChildren(...copy[s.classList.contains('before') ? 'before' : 'after'].map(([c, t]) => { const e = document.createElement('span'); if (c) e.className = c; e.textContent = t; return e; }));
    say();
  };
  const say = () => {
    const on = s.classList.contains('sq'), n = $$('.k').length;
    $$('.f').forEach(e => e.setAttribute('aria-hidden', on));
    $('.go').textContent = on ? 'Put it back' : 'Squeeze out the filler';
    $('.cap').textContent = !on ? 'What is left if you take out every word that says nothing?' : n ? n + ' facts left. One word was filler.' : 'Nothing left. Four sentences, no facts.';
  };
  $('.go').onclick = () => { s.classList.toggle('sq'); say(); };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 4 ------------------------------------------------------------------------------------------- */
ui('second-default', {
h: `${CMP}<div class="wr"><div class="win c-purple"><div class="gen"><span class="bdg">New</span><b class="gh">Travel, reimagined</b><span class="gs">The smarter way to cross the water.</span><span class="bs"><i class="b1">Get started</i><i class="b2">Learn more</i></span><span class="tri"><i>Fast</i><i>Simple</i><i>Secure</i></span></div><div class="own"><span class="ro">Skerry ferry, east pier</span><b class="tm">14:20</b><span class="nx">Next boat. 12 seats left.</span><ol class="lt"><li><b>15:40</b><span>31 seats</span></li><li><b>17:00</b><span>full</span></li><li><b>18:20</b><span>last boat</span></li></ol></div></div><div class="seg" role="group" aria-label="Coat of paint" data-demo><button type="button" data-c="purple" aria-pressed="true">Purple glow</button><button type="button" data-c="cream" aria-pressed="false">Cream and serif</button><button type="button" data-c="acid" aria-pressed="false">Black and acid</button><button type="button" data-c="news" aria-pressed="false">Newspaper</button></div><p class="cap" role="status"></p></div>`,
c: `${CMPC}.c-purple{--bg:#1a1033;--fg:#f3eeff;--mu:#b9a9e0;--ac:#7c3aed;--oa:#ffffff;--ln:#3b2a66;--rd:12px;--ff:system-ui,sans-serif}
.c-cream{--bg:#f4f1ea;--fg:#2a211b;--mu:#665849;--ac:#a5462a;--oa:#ffffff;--ln:#dcd3c4;--rd:12px;--ff:Georgia,serif}
.c-acid{--bg:#0b0b0b;--fg:#f2f2f2;--mu:#a3a3a3;--ac:#c6ff3d;--oa:#111111;--ln:#2c2c2c;--rd:6px;--ff:ui-monospace,Menlo,monospace}
.c-news{--bg:#ffffff;--fg:#111111;--mu:#555555;--ac:#111111;--oa:#ffffff;--ln:#111111;--rd:0;--ff:Georgia,serif}
.win{height:166px;padding:14px;border-radius:14px;background:var(--bg);color:var(--fg);overflow:hidden;transition:background-color .25s,color .25s}
.gen{display:none}.before .gen{display:grid;gap:6px;justify-items:center;text-align:center}.before .own{display:none}
.bdg{padding:2px 8px;border:1px solid var(--ln);border-radius:99px;font-size:10px;color:var(--mu);background:var(--bg)}.gh{font:700 20px/1.1 var(--ff);letter-spacing:-.02em}.gs{font-size:11px;color:var(--mu);background:var(--bg)}
.bs{display:flex;gap:6px}.bs i{padding:5px 10px;border-radius:var(--rd);font-size:10.5px;font-style:normal}.b1{background:var(--ac);color:var(--oa)}.b2{border:1px solid var(--ln)}
.tri{width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.tri i{padding:9px 0;border:1px solid var(--ln);border-radius:var(--rd);font-size:10.5px;font-style:normal}
.own{height:100%;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr auto;column-gap:14px}.ro{grid-column:1/-1;font-size:11.5px;color:var(--mu);background:var(--bg)}
.tm{align-self:end;font:750 58px/.9 var(--ff);letter-spacing:-.05em;font-variant-numeric:tabular-nums}.nx{font-size:12px;margin-top:6px}
.lt{grid-column:2;grid-row:2/4;align-self:end;list-style:none;display:grid;gap:7px;font-size:11.5px;font-variant-numeric:tabular-nums}.lt li{display:grid;gap:1px;padding-left:9px;border-left:1px solid var(--ln)}.lt span{font-size:10.5px;color:var(--mu);background:var(--bg)}`,
j: ({ s, $, $$ }) => {
  const say = () => { $('.cap').textContent = s.classList.contains('before') ? 'Four coats, one skeleton: badge, centred line, two buttons, three boxes.' : 'The boat times decide the layout. Any coat still looks like this ferry.'; };
  /* demo only: repaints the page to show how little the coat changes. */
  $$('.seg button').forEach(b => { b.onclick = () => { $('.win').className = 'win c-' + b.dataset.c; $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); say(); }; });
  say();
} });

/* 5 ------------------------------------------------------------------------------------------- */
ui('cut-the-labels', {
h: `${CMP}<div class="wr"><section class="tk"><div class="x"><p class="ey">Your ticket</p></div><div class="x"><p class="hd">Ticket details</p></div><div class="x"><p class="ds">View the details of your upcoming event below.</p></div><div class="x"><p class="lb">Event name</p></div><h3 class="nm">Moth night walk</h3><div class="x"><p class="lb">Date and time</p></div><p class="vl">Saturday 13 February, 19:30</p><div class="x"><p class="lb">Location</p></div><p class="vl">North gate. Bring a torch.</p><div class="x"><p class="ds">Please arrive on time for your event.</p></div><button type="button" class="cx">Give up my place</button></section><p class="cap" role="status"></p></div>`,
c: `${CMPC}.tk{display:grid;padding:16px;border-radius:14px;background:var(--card);border:1px solid var(--line)}
.x{display:grid;grid-template-rows:0fr;visibility:hidden;opacity:0;transition:grid-template-rows .32s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility .32s}.x>p{overflow:hidden}.before .x{grid-template-rows:1fr;visibility:visible;opacity:1}
.ey{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--a-ink)}.hd{font-size:15px;font-weight:650}.ds{font-size:11px;color:var(--mute)}.lb{font-size:10.5px;color:var(--mute);line-height:1.7}
.nm{font-size:22px;line-height:1.15;letter-spacing:-.02em;margin-bottom:6px;transition:font-size .32s}.vl{font-size:14px;line-height:1.5}.before .nm{font-size:14px;letter-spacing:0;margin:0;font-weight:500}.before .vl{font-size:13px}
.cx{justify-self:start;margin-top:12px;padding:7px 12px;font-size:12px}.before .cx{margin-top:7px}`,
j: ({ s, $, $$ }) => {
  /* demo only: counts the words a reader has to pass. */
  const count = () => {
    const before = s.classList.contains('before'), t = $('.tk').cloneNode(true);
    const all = t.textContent.replace(/([a-z.])([A-Z])/g, '$1 $2').trim().split(/\s+/).length;
    t.querySelectorAll('.x').forEach(e => e.remove());
    const kept = t.textContent.replace(/([a-z.0-9])([A-Z])/g, '$1 $2').trim().split(/\s+/).length;
    $('.cap').textContent = before ? all + ' words. ' + (all - kept) + ' of them explain the other ' + kept + '.' : kept + ' words. Size and order do the explaining.';
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); count(); }; });
  count();
} });

/* 6 ------------------------------------------------------------------------------------------- */
ui('needs-you-first', {
h: `${CMP}<div class="wr"><div class="kp"></div><div class="nd"><h3 class="hd" tabindex="-1"></h3><ul class="ls"></ul><p class="td">Today: 31 orders, ₹18,400</p></div><p class="sr" role="status"></p></div>`,
c: `${CMPC}.kp{display:none;grid-template-columns:1fr 1fr;gap:8px}.before .kp{display:grid}.before .nd{display:none}
.k{display:grid;gap:3px;padding:12px;border-radius:12px;background:var(--card);border:1px solid var(--line)}.k span{font-size:11px;color:var(--mute)}.k b{font-size:20px}.k i{font-size:11px;font-style:normal;color:var(--ok)}
.nd{display:grid;gap:10px}.hd{font-size:19px;letter-spacing:-.015em;outline-offset:4px}.ls{list-style:none;display:grid}
.it{display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--line);font-size:12.5px;line-height:1.35;transition:color .2s}.it small{display:block;font-size:11px}.it button{padding:7px 11px;font-size:12px}
.it.dn{color:var(--mute)}.tick{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--ok)}.tick svg{width:15px;stroke-width:3}.tick path{stroke-dasharray:22;animation:ny-dr .25s ease-out}@keyframes ny-dr{from{stroke-dashoffset:22}}
.td{padding-top:9px;border-top:1px solid var(--line);font-size:12px;color:var(--mute)}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  $('.kp').append(...[['Total orders', '1,284', '+12%'], ['Revenue', '₹4.2L', '+8%'], ['Customers', '312', '+5%'], ['Rating', '4.8', '+0.2']].map(([a, b, c]) => { const k = E('div', 'k'); k.append(E('span', '', a), E('b', '', b), E('i', '', c)); return k; }));
  const jobs = [['Dev’s birthday cake', 'No pickup time yet', 'Ask Dev'], ['Rye flour', '4 kg short for Thursday', 'Order it'], ['Order 1182', 'Refund asked for this morning', 'Refund']];
  let left;
  const head = () => { $('.hd').textContent = left ? left + (left > 1 ? ' things need you' : ' thing needs you') : 'Nothing needs you'; };
  const draw = () => {
    left = jobs.length; head();
    $('.ls').replaceChildren(...jobs.map(([a, b, act]) => {
      const li = E('li', 'it'), t = E('div', '', a), btn = E('button', '', act);
      btn.type = 'button'; btn.setAttribute('aria-label', act + ': ' + a);
      t.append(E('small', '', b)); li.append(t, btn);
      btn.onclick = () => {
        const done = E('span', 'tick', 'Done'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); p.setAttribute('d', 'M5 12l5 5L19 8'); svg.append(p); done.prepend(svg);
        btn.replaceWith(done); li.classList.add('dn'); left--; head();
        $('[role=status]').textContent = a + ' done. ' + $('.hd').textContent + '.';
        ($('.it button') || $('.hd')).focus(); /* the pressed button is gone: move on to the next job */
      };
      return li;
    }));
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 7 ------------------------------------------------------------------------------------------- */
ui('unbox-it', {
h: `<div class="wr"><div class="bx l1"><h3 class="tt">Pancakes for six</h3><div class="bx l2"><h4>Buy</h4><div class="bx l3"><p class="bx l4"><span>Buckwheat flour</span><span>450 g</span></p><p class="bx l4"><span>Eggs</span><span>6</span></p></div></div><div class="bx l2"><h4>Do first</h4><div class="bx l3"><p class="bx l4"><span>Rest the batter</span><span>30 min</span></p></div></div></div><label class="rg" data-demo><span>Boxes inside boxes</span><input type="range" min="0" max="4" value="0" step="1"></label><p class="cap" role="status"></p></div>`,
c: `${CMPC}.wr{margin-top:0}.bx{border:1px solid transparent;border-radius:12px;padding:0;transition:padding .28s cubic-bezier(.2,.8,.2,1),border-color .2s,background-color .2s}.bx.on{padding:9px;border-color:#3a4378;background:#ffffff0a}
.l1{display:grid;gap:18px}.l1.on,.l1.on~*{gap:9px}.l2{display:grid;gap:6px}.l3{display:grid;gap:5px}.l4{display:flex;justify-content:space-between;gap:10px;font-size:13px}.l4 span+span{color:var(--mute);font-variant-numeric:tabular-nums;white-space:nowrap}.l4.on{padding:6px 9px}
.tt{font-size:20px;letter-spacing:-.02em}h4{font-size:12.5px;color:var(--a-ink)}
.rg{display:flex;align-items:center;justify-content:center;gap:10px;font-size:12px;color:var(--mute)}.rg input{width:120px;accent-color:var(--a)}.cap{min-height:16px}`,
j: ({ $, $$ }) => {
  /* demo only: the slider puts the boxes back. The pattern is level 0: space and type do the grouping. */
  const r = $('.rg input');
  r.oninput = () => {
    const n = +r.value;
    [1, 2, 3, 4].forEach(k => $$('.l' + k).forEach(e => e.classList.toggle('on', k <= n)));
    $('.cap').textContent = n ? n + (n > 1 ? ' boxes deep: ' : ' box: ') + n * 20 + 'px of width gone to frames.' : 'No boxes. The gaps already say what belongs together.';
  };
  r.oninput();
} });

/* 8 ------------------------------------------------------------------------------------------- */
ui('colour-from-the-subject', {
h: `${CMP}<div class="wr"><article class="cd t-bee"><span class="mo" aria-hidden="true"></span><h3 class="nm"></h3><p class="ln"></p><span class="bt"></span></article><ul class="sw" aria-label="Where the colours come from"></ul><div class="seg" role="group" aria-label="Business" data-demo><button type="button" data-k="bee" aria-pressed="true">Beekeeper</button><button type="button" data-k="sea" aria-pressed="false">Night ferry</button><button type="button" data-k="til" aria-pressed="false">Tile maker</button></div></div>`,
c: `${CMPC}.t-bee{--bg:#fbeec4;--fg:#2b2118;--ac:#f0a81c;--oa:#2b2118;--rd:14px;--ff:Georgia,serif}.t-sea{--bg:#0d2030;--fg:#e8f1f5;--ac:#ffd166;--oa:#0d2030;--rd:99px;--ff:system-ui,sans-serif}.t-til{--bg:#e6ecee;--fg:#17243a;--ac:#1f4e9e;--oa:#ffffff;--rd:2px;--ff:"Trebuchet MS",system-ui,sans-serif}.t-def{--bg:#ffffff;--fg:#1f2937;--ac:#4f46e5;--oa:#ffffff;--rd:8px;--ff:system-ui,sans-serif}
.cd{display:grid;grid-template-columns:1fr auto;gap:6px 12px;align-items:start;padding:16px;border-radius:14px;background:var(--bg);color:var(--fg);transition:background-color .25s,color .25s}
.nm{font:700 21px/1.1 var(--ff);letter-spacing:-.01em}.ln{grid-column:1;font-size:12.5px;line-height:1.4}.bt{grid-column:1;justify-self:start;margin-top:6px;padding:7px 13px;border-radius:var(--rd);background:var(--ac);color:var(--oa);font-size:12px;font-weight:650;transition:border-radius .25s,background-color .25s}
.mo{grid-column:2;grid-row:1/4;width:62px;height:62px;background:var(--ac);transition:clip-path .3s,border-radius .3s}.t-bee .mo{clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)}.t-sea .mo{border-radius:50%;box-shadow:inset 0 0 0 7px var(--bg),inset 0 0 0 9px var(--ac);clip-path:none}.t-til .mo{background:conic-gradient(var(--ac) 25%,transparent 0 50%,var(--ac) 0 75%,transparent 0) 0 0/31px 31px}.t-def .mo{border-radius:14px;background:linear-gradient(135deg,#6366f1,#a855f7)}
.sw{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;min-height:44px}.sw li{display:grid;gap:4px;font-size:11px;line-height:1.25;color:var(--mute)}.sw i{height:14px;border-radius:4px;border:1px solid #ffffff2e}`,
j: ({ s, $, $$ }) => {
  const data = {
    bee: { nm: 'Hill Hive Honey', ln: 'Raw honey from forty hives, by the jar.', bt: 'Order a jar', sw: [['#f0a81c', 'honey on the comb'], ['#fbeec4', 'new wax'], ['#2b2118', 'the smoker']] },
    sea: { nm: 'Skerry Night Boat', ln: 'Leaves at 23:10. You wake up on the island.', bt: 'Pick a bunk', sw: [['#ffd166', 'the harbour lamp'], ['#0d2030', 'water at midnight'], ['#e8f1f5', 'foam at the bow']] },
    til: { nm: 'Kobalt Tiles', ln: 'Floor tiles, glazed by hand and cut to your plan.', bt: 'Send a floor plan', sw: [['#1f4e9e', 'cobalt glaze'], ['#e6ecee', 'wet slip'], ['#17243a', 'the kiln door']] },
  };
  let k = 'bee';
  const draw = () => {
    const d = data[k], b = s.classList.contains('before');
    $('.cd').className = 'cd t-' + (b ? 'def' : k);
    $('.nm').textContent = d.nm; $('.ln').textContent = d.ln; $('.bt').textContent = d.bt;
    $('.sw').replaceChildren(...(b ? [['#4f46e5', 'the demo colour'], ['#a855f7', 'its gradient friend'], ['#ffffff', 'nobody chose this']] : d.sw).map(([c, t]) => { const li = document.createElement('li'), i = document.createElement('i'); i.style.background = c; li.append(i, t); return li; }));
  };
  $$('.seg button').forEach(b => { b.onclick = () => { k = b.dataset.k; $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 9 ------------------------------------------------------------------------------------------- */
ui('colour-with-a-job', {
h: `${CMP}<div class="wr"><ul class="ls" aria-label="Orders"></ul><button type="button" class="go gy" aria-pressed="false">See it in grey</button><p class="cap" role="status"></p></div>`,
c: `${CMPC}.ls{list-style:none;display:grid;gap:7px;transition:filter .25s}.grey .ls{filter:grayscale(1)}
.r{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:9px;padding:9px 12px;border-radius:8px;background:var(--card);font-size:12.5px;overflow:hidden}.r .n{font-variant-numeric:tabular-nums;color:var(--mute)}
.r .d{display:none}.st{font-size:11.5px;color:var(--mute)}.late{box-shadow:inset 4px 0 0 #ff8a8a;background:#33203a}.late .st{padding:2px 8px;border-radius:99px;background:#ff8a8a;color:#2a0d12;font-weight:700}.late .n{color:var(--ink)}
.before .r{box-shadow:inset 4px 0 0 var(--c);background:var(--card)}.before .st{display:none}.before .r .d{display:block;width:8px;height:8px;border-radius:50%;background:var(--d)}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const rows = [['1179', 'Seed cake, two tiers', 'Ready', '#38bdf8', '#2fd39a'], ['1180', 'Twelve rye loaves', 'Baking', '#a89fff', '#ffb648'], ['1182', 'Plum tart', 'Late by 40 min', '#2fd39a', '#a89fff'], ['1185', 'Wedding biscuits', 'Tomorrow', '#ffb648', '#ff6b9d']];
  $('.ls').append(...rows.map(([n, t, st, c, d]) => { const li = E('li', 'r' + (/Late/.test(st) ? ' late' : '')); li.style.setProperty('--c', c); li.style.setProperty('--d', d); const e = E('span', 'st', st); li.append(E('span', 'n', n), E('span', '', t), e, E('i', 'd')); return li; }));
  const say = () => {
    const b = s.classList.contains('before'), g = s.classList.contains('grey');
    $('.cap').textContent = b ? (g ? 'One order is late. Which one? The colours were only paint.' : 'Four stripes, four dots. One order is late: can you tell?') : (g ? 'Still 1182. The words carry it, colour only points.' : 'One colour, one meaning: late.');
  };
  $('.gy').onclick = () => { $('.gy').setAttribute('aria-pressed', s.classList.toggle('grey')); say(); };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); say(); }; });
  say();
} });

/* 10 ------------------------------------------------------------------------------------------ */
ui('three-radii', {
h: `${CMP}<div class="wr"><section class="cd" data-r><div class="im" data-r aria-hidden="true"></div><h3 class="nm">Pottery wheel, two hours</h3><div class="ch"><span data-r>Clay included</span><span data-r>Beginners</span></div><div class="ac"><button type="button" class="p b1" data-r>Book a wheel</button><button type="button" class="b2" data-r>Ask</button></div></section><button type="button" class="go sz" aria-pressed="false" data-demo>Show the sizes</button><p class="cap" role="status"></p></div>`,
c: `${CMPC}.wr{gap:8px}.cd{display:grid;padding:16px;border-radius:24px;background:var(--card);border:1px solid var(--line);transition:border-radius .25s}.im{height:54px;border-radius:8px;background:radial-gradient(circle at 50% 120%,#c98a63 0 42%,transparent 43%),#2b3260;transition:border-radius .25s}
.nm{margin-top:16px;font-size:16px;letter-spacing:-.01em}.ch{display:flex;gap:8px;margin-top:8px}.ch span{padding:4px 8px;border-radius:8px;background:#0e1330;font-size:11px;color:var(--mute)}.ac{display:flex;gap:8px;margin-top:16px}.ac button{padding:8px 12px;border-radius:8px;font-size:12px}
.before .cd{border-radius:20px;padding:15px 18px 13px}.before .im{border-radius:9px}.before .nm{margin-top:11px}.before .ch{gap:5px;margin-top:9px}.before .ch span{border-radius:99px;padding:3px 9px}.before .ch span+span{border-radius:6px}.before .ac{gap:11px;margin-top:13px}.before .b1{border-radius:14px}.before .b2{border-radius:4px}
[data-r]{position:relative}.show [data-r]::after{content:attr(data-r);position:absolute;top:-7px;right:-5px;z-index:2;padding:1px 5px;border-radius:5px;background:#ffb648;color:#241a08;font:700 10px/1.3 ui-monospace,Menlo,monospace}.show .cd::after{right:18px}`,
j: ({ s, $, $$ }) => {
  /* demo only: reads each corner from the page, so the badges can't lie. */
  const read = () => {
    const set = new Set();
    $$('[data-r]').forEach(e => { const v = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, t = v > 50 ? 'pill' : String(Math.round(v)); e.dataset.r = t; set.add(t); });
    $('.cap').textContent = s.classList.contains('before') ? set.size + ' corner sizes and four odd gaps on one small card.' : set.size + ' corner sizes from a set of three. Every gap is 8 or 16.';
  };
  $('.sz').onclick = () => { const on = s.classList.toggle('show'); $('.sz').setAttribute('aria-pressed', on); $('.sz').textContent = on ? 'Hide the sizes' : 'Show the sizes'; read(); };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); setTimeout(read, 300); }; });
  read();
} });

/* 11 ------------------------------------------------------------------------------------------ */
ui('one-icon-family', {
h: `${CMP}<div class="wr"><nav class="nv" aria-label="Shop"><button type="button" aria-current="page"><span class="em" aria-hidden="true">🏠</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/></svg><span>Home</span></button><button type="button"><span class="em" aria-hidden="true">📦</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/></svg><span>Orders</span></button><button type="button"><span class="em" aria-hidden="true">🗓️</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 11h16M9 3v5M15 3v5"/></svg><span>Dates</span></button><button type="button"><span class="em" aria-hidden="true">👥</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/></svg><span>Team</span></button></nav><label class="rg" data-demo><span>Line</span><input type="range" min="1.25" max="3" step=".25" value="2" aria-label="Icon line thickness"></label><p class="cap" role="status"></p></div>`,
c: `${CMPC}.nv{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
.nv button{display:grid;justify-items:center;gap:5px;padding:10px 2px;border:0;border-radius:12px;background:none;font-size:11.5px;color:var(--mute);transition:color .15s,background-color .15s}.nv [aria-current]{background:#262f63;color:var(--ink)}.nv svg{width:24px;stroke-width:var(--sw,2)}.em{display:none;font-size:21px;line-height:24px}
.before .em{display:block}.before svg{display:none}
.rg{display:flex;align-items:center;justify-content:center;gap:10px;font-size:12px;color:var(--mute)}.rg input{width:140px;accent-color:var(--a)}`,
j: ({ s, $, $$ }) => {
  const nav = $('.nv'), r = $('.rg input');
  const say = moved => { $('.cap').textContent = s.classList.contains('before') ? (moved ? 'Nothing moved. Emoji bring their own line, colour and size, and change with every phone.' : 'Tap around: the chosen one can’t even take your colour.') : (moved ? 'One number changed all four.' : 'One set, one grid, one line. The colour follows the state.'); };
  r.oninput = () => { nav.style.setProperty('--sw', r.value); say(true); };
  $$('.nv button').forEach(b => { b.onclick = () => { $$('.nv button').forEach(x => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'page'); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); say(); }; });
  say();
} });

/* 12 ------------------------------------------------------------------------------------------ */
ui('chart-with-a-question', {
h: `${CMP}<div class="wr"><div class="old" aria-hidden="true"></div><figure class="ch"><figcaption><h3>Which days do we run out of sourdough?</h3><p class="an">Friday to Sunday. Saturday is 18 loaves short.</p></figcaption><div class="pl"><div class="bs"></div><span class="ln"><i>40 baked</i></span></div></figure><p class="cap" role="status">Tap a day.</p></div>`,
c: `${CMPC}.old{display:none;grid-template-columns:1fr 1fr;gap:8px}.before .old{display:grid}.before .ch{display:none}.k{display:grid;gap:4px;padding:10px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:11px;color:var(--mute)}.k b{font-size:17px;color:var(--ink)}.k svg{height:22px;width:100%;stroke:var(--a-ink);stroke-width:2}
.ch h3{font-size:16.5px;line-height:1.2;letter-spacing:-.01em;text-wrap:balance}.an{margin-top:4px;font-size:12.5px;color:var(--warm)}
.pl{position:relative;height:122px;margin-top:10px}.bs{height:100%;display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end}.d{position:relative;height:100%;display:grid;align-content:end;gap:4px;padding:0;border:0;border-radius:6px;background:none;font-size:11px;color:var(--mute)}.d i{display:block;height:calc(var(--v)*1.6px);border-radius:4px 4px 0 0;background:#46508f;transform-origin:bottom;transition:background-color .15s}.d.sh i{background:var(--warm)}.d[aria-pressed=true]{color:var(--ink)}.d[aria-pressed=true] i{outline:2px solid var(--ink);outline-offset:1px}
.ln{position:absolute;left:0;right:0;bottom:calc(40*1.6px + 18px);border-top:1.5px dashed var(--ink);pointer-events:none}.ln i{position:absolute;left:0;bottom:3px;font-size:10.5px;font-style:normal;color:var(--ink)}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const NS = 'http://www.w3.org/2000/svg', baked = 40;
  $('.old').append(...[['Sales', '1,204', 'M0 16 20 12 40 15 60 6 80 9 100 3'], ['Orders', '318', 'M0 12 20 14 40 8 60 11 80 5 100 7'], ['Visitors', '9,870', 'M0 18 20 10 40 13 60 9 80 10 100 4'], ['Growth', '+12%', 'M0 17 20 15 40 11 60 12 80 6 100 5']].map(([a, b, d]) => { const k = E('div', 'k', a), v = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); v.setAttribute('viewBox', '0 0 100 20'); v.setAttribute('preserveAspectRatio', 'none'); p.setAttribute('d', d); v.append(p); k.append(E('b', '', b), v); return k; }));
  /* 1.6px per loaf: the bar height and the dashed line in the CSS use the same scale. */
  $('.bs').append(...[['Mon', 28], ['Tue', 31], ['Wed', 33], ['Thu', 38], ['Fri', 47], ['Sat', 58], ['Sun', 52]].map(([d, v]) => {
    const b = E('button', 'd' + (v > baked ? ' sh' : '')), i = E('i');
    b.type = 'button'; b.setAttribute('aria-pressed', 'false'); i.style.setProperty('--v', v);
    const t = d + ': ' + v + ' asked for, ' + (v > baked ? v - baked + ' went home without.' : baked - v + ' left over.');
    b.setAttribute('aria-label', t); b.append(i, E('span', '', d));
    b.onclick = () => { $$('.d').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.cap').textContent = t; };
    return b;
  }));
  $$('.cmp-b').forEach(b => { b.onclick = () => { const on = b.textContent === 'Before'; s.classList.toggle('before', on); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.cap').textContent = on ? 'Four lines going up. What would you do on Monday?' : 'Tap a day.'; }; });
} });

/* 13 ------------------------------------------------------------------------------------------ */
ui('ugly-data', {
h: `${CMP}<div class="wr"><div class="seg" role="group" aria-label="Data" data-demo><button type="button" aria-pressed="false">Demo data</button><button type="button" aria-pressed="true">Real life</button></div><ul class="ls" aria-label="Customers"></ul><p class="cap" role="status"></p></div>`,
c: `${CMPC}.ls{list-style:none;display:grid;border-radius:14px;background:var(--card);border:1px solid var(--line)}
.r{display:grid;grid-template-columns:32px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 12px}.r+.r{border-top:1px solid var(--line)}.av{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#2d3670;font-size:13px;font-weight:650}
.nm{font-size:13px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}.em{font-size:11.5px;color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.am{font-size:13px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.am small{display:block;font-size:10.5px}
.before .ls{overflow:hidden}.before .r{grid-template-columns:32px 120px auto;height:54px}.before .nm,.before .em{white-space:nowrap;overflow:visible;overflow-wrap:normal}.before .am{font-variant-numeric:normal}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const sets = {
    demo: [['Jane Doe', 'jane@example.com', 12345], ['John Smith', 'john@example.com', 6789], ['Amy Lee', 'amy@example.com', 1000]],
    real: [['Venkatanarasimharajuvaripeta Fernandez', null, 124500000], ['सौ. अनुराधा देशपांडे-कुलकर्णी', 'anuradha.deshpande.kulkarni@example.com', 0], ['Al', 'al@example.com', -450]],
  };
  let k = 'real';
  /* The After state decides what a missing, zero or negative value says. The Before state prints whatever arrives. */
  const amount = v => v === 0 ? ['Nothing due'] : v < 0 ? ['₹' + (-v).toLocaleString('en-IN'), 'in credit'] : ['₹' + v.toLocaleString('en-IN'), 'due'];
  const draw = () => {
    const b = s.classList.contains('before');
    $('.ls').replaceChildren(...sets[k].map(([n, e, v]) => {
      const li = E('li', 'r'), t = E('div'), first = n.replace(/^सौ\. /, '');
      const av = E('span', 'av', b ? n[0] : [...first][0]), am = E('div', 'am'), [x, y] = b ? ['₹' + v] : amount(v);
      av.setAttribute('aria-hidden', 'true');
      const mail = E('p', 'em', b ? String(e) : e || 'No email yet'); if (e && !b) mail.title = e;
      const nm = E('p', 'nm', n); if (/[\u0900-\u097F]/.test(n)) nm.lang = 'mr'; /* the reader's voice switches with the script */
      t.append(nm, mail); am.append(x); if (y) am.append(E('small', '', y));
      li.append(av, t, am); return li;
    }));
    $('.cap').textContent = k === 'demo' ? 'Three short names. Every layout survives this.' : b ? '“null”, a cut-off name, ₹0 owed and a minus sign.' : 'Long names wrap, gaps get words, a minus becomes “in credit”.';
  };
  $$('.seg button').forEach((b, i) => { b.onclick = () => { k = i ? 'real' : 'demo'; $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 14 ------------------------------------------------------------------------------------------ */
ui('five-states', {
h: `${CMP}<div class="wr"><div class="seg" role="group" aria-label="State" data-demo><button type="button" data-k="empty" aria-pressed="false">Empty</button><button type="button" data-k="load" aria-pressed="false">Loading</button><button type="button" data-k="part" aria-pressed="true">Partly</button><button type="button" data-k="fail" aria-pressed="false">Failed</button><button type="button" data-k="no" aria-pressed="false">No access</button></div><section class="pn" aria-labelledby="fs-h"><h3 id="fs-h">Tables tonight</h3><div class="bd" role="status"></div></section></div>`,
c: `${CMPC}.pn{min-height:206px;display:grid;grid-template-rows:auto 1fr;gap:10px;padding:14px;border-radius:16px;background:var(--card);border:1px solid var(--line)}.pn h3{font-size:16px}
.bd{display:grid;align-content:start;gap:8px;font-size:13px;line-height:1.4}.bd.mid{align-content:center;justify-items:start}.bd.in>*{animation:fs-in .2s ease-out}@keyframes fs-in{from{opacity:0}}
.rw{display:grid;grid-template-columns:44px 1fr auto;gap:10px;padding:5px 0;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}.rw span:last-child{color:var(--mute)}
.bd strong{font-size:14.5px}.bd small{font-size:12px;line-height:1.4}.bd button{justify-self:start;padding:7px 12px;font-size:12px}
.nt{display:grid;gap:7px;padding:10px;border-radius:10px;background:#3a2c14;color:#ffdc9e;font-size:12px}.nt button{background:none;border-color:#8a6a2c}
.sk{height:14px;border-radius:5px;background:#2b3466;animation:fs-pu 1.6s ease-in-out infinite alternate}.rw .sk:nth-child(1){width:38px}.rw .sk:nth-child(2){width:70%}.rw .sk:nth-child(3){width:26px}@keyframes fs-pu{from{opacity:.55}to{opacity:1}}
.before .bd{place-content:center;justify-items:center;color:var(--mute)}.before .bd.list{place-content:start stretch;justify-items:stretch;color:var(--ink)}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const btn = x => { const b = E('button', '', x); b.type = 'button'; return b; };
  const row = (a, b, c) => { const r = E('p', 'rw'); r.append(E('span', '', a), E('span', '', b), E('span', '', c)); return r; };
  const bone = () => { const r = E('div', 'rw'); r.setAttribute('aria-hidden', 'true'); r.append(E('i', 'sk'), E('i', 'sk'), E('i', 'sk')); return r; };
  const note = () => { const n = E('div', 'nt', 'These are the phone bookings. The ones from the website didn’t load.'); n.append(btn('Load the rest')); return n; };
  const views = {
    before: { empty: () => [E('p', '', 'No data found')], load: () => [E('p', '', 'Loading...')], part: () => [row('19:00', 'Okafor', '4'), row('20:15', 'Lind', '2')], fail: () => [E('p', '', 'Something went wrong')], no: () => [E('p', '', 'Error 403')] },
    after: {
      empty: () => [E('strong', '', 'No tables booked yet'), E('small', '', 'New bookings show up here by themselves.'), btn('Add a booking')],
      load: () => [bone(), bone(), bone(), E('span', 'sr', 'Loading tonight’s tables')],
      part: () => [row('19:00', 'Okafor', '4'), row('20:15', 'Lind', '2'), note()],
      fail: () => [E('strong', '', 'Can’t reach the booking list'), E('small', '', 'At 18:05 there were 6 tables. Check the wifi, then try again.'), btn('Try again')],
      no: () => [E('strong', '', 'Bookings are for floor staff'), E('small', '', 'Meher can add you. It takes a minute.'), btn('Ask Meher')],
    },
  };
  let k = 'part';
  const draw = () => {
    const b = s.classList.contains('before'), bd = $('.bd');
    bd.className = 'bd' + (k === 'part' || k === 'load' ? ' list' : ' mid');
    bd.setAttribute('aria-busy', k === 'load');
    bd.replaceChildren(...views[b ? 'before' : 'after'][k]());
    replay(bd, 'in');
  };
  $$('.seg button').forEach(b => { b.onclick = () => { k = b.dataset.k; $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 15 ------------------------------------------------------------------------------------------ */
ui('say-it-in-place', {
h: `${CMP}<div class="wr"><div class="tp"><h3>Pack for Saturday</h3><span class="ct"></span></div><ul class="ls"></ul><p class="cap"></p></div><div class="ts" aria-live="polite"></div>`,
c: `${CMPC}.tp{display:flex;justify-content:space-between;align-items:baseline}.tp h3{font-size:16px}.ct{font-size:12px;color:var(--mute);font-variant-numeric:tabular-nums}
.ls{list-style:none;display:grid;gap:7px}.r{display:grid;grid-template-columns:1fr auto;align-items:center;padding:8px 8px 8px 12px;border-radius:12px;background:var(--card);font-size:13px;transition:background-color .2s}.r button{min-width:86px;display:flex;align-items:center;justify-content:center;gap:5px;padding:7px 10px;font-size:12px;transition:color .15s,border-color .15s}.r svg{width:14px;stroke-width:3;display:none}.r path{stroke-dasharray:22}
.r.ok{background:#14303a}.r.ok button{color:var(--ok);border-color:transparent;background:none}.r.ok svg{display:block}.r.ok.go1 path{animation:sp-dr .24s ease-out}@keyframes sp-dr{from{stroke-dashoffset:22}}
.before .r.ok{background:var(--card)}.before .r.ok button{color:var(--ink);background:var(--card);border-color:var(--line)}.before .r.ok svg{display:none}
.ts{position:absolute;left:0;right:0;bottom:10px;z-index:4;display:grid;justify-items:center;gap:5px;pointer-events:none}.t{padding:9px 14px;border-radius:10px;background:#eef1ff;color:#171d3a;font-size:12px;box-shadow:0 8px 20px #0007;animation:sp-up .25s cubic-bezier(.2,.8,.2,1)}@keyframes sp-up{from{opacity:0;transform:translateY(12px)}}`,
j: ({ s, $, $$ }) => {
  const items = ['Six rye loaves', 'Card reader', 'Paper bags', 'Folding table'];
  let toasts = 0;
  const say = () => {
    const n = $$('.r.ok').length, b = s.classList.contains('before');
    $('.ct').textContent = b ? '' : n + ' of ' + items.length;
    $('.cap').textContent = b ? (toasts ? toasts + (toasts > 1 ? ' toasts' : ' toast') + ', all with the same news. Which rows are done?' : 'Pack a few things.') : n === items.length ? 'All packed. No message was needed.' : 'The row itself says it. Tap again to undo.';
  };
  const draw = () => {
    toasts = 0; $('.ts').replaceChildren();
    $('.ls').replaceChildren(...items.map(t => {
      const li = document.createElement('li'), b = document.createElement('button'), l = document.createElement('span'), v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      li.className = 'r'; b.type = 'button'; b.setAttribute('aria-pressed', 'false'); l.textContent = 'Pack';
      v.setAttribute('viewBox', '0 0 24 24'); v.setAttribute('aria-hidden', 'true'); p.setAttribute('d', 'M5 12l5 5L19 8'); v.append(p);
      const nm = document.createElement('span'); nm.className = 'sr'; nm.textContent = ' ' + t;
      b.append(v, l, nm); li.append(t, b);
      b.onclick = () => {
        const old = s.classList.contains('before'), on = li.classList.toggle('ok');
        b.setAttribute('aria-pressed', on);
        if (old) {
          toasts++;
          const x = document.createElement('p'); x.className = 't'; x.textContent = 'Success! Item updated successfully.';
          $('.ts').append(x); setTimeout(() => x.remove(), 4000);
        } else { l.textContent = on ? 'Packed' : 'Pack'; li.classList.toggle('go1', on); }
        say();
      };
      return li;
    }));
    say();
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 16 ------------------------------------------------------------------------------------------ */
ui('keep-their-words', {
h: `${CMP}<form class="wr" novalidate><label class="lb" for="kw-t">Message to the violin bench</label><textarea class="tx" id="kw-t" rows="5" aria-describedby="kw-m"></textarea><p class="ms" id="kw-m" role="status"></p><button class="p go sd">Send</button></form>`,
c: `${CMPC}.wr{gap:7px}.lb{font-size:12.5px;font-weight:600}.tx{width:100%;resize:none;padding:11px 12px;border-radius:12px;border:1px solid var(--mute);background:#0e1330;color:var(--ink);font-size:13.5px;line-height:1.45;user-select:text}.tx:focus-visible{outline:2px solid var(--sky);outline-offset:2px}
.ms{min-height:34px;font-size:12px;line-height:1.4;color:var(--mute)}.ms.bad{color:var(--warm)}.ms.ok{color:var(--ok)}.go{justify-self:start;min-width:104px}.sd[aria-disabled=true]{opacity:.7}`,
j: ({ s, $, $$ }) => {
  const text = 'The seam near the chin rest opened again. Could you look at it before the concert on 9 January? I can come any morning.';
  const ta = $('.tx'), ms = $('.ms'), sd = $('.sd');
  let tries = 0, timer;
  const set = (c, t) => { ms.className = 'ms ' + c; ms.textContent = t; };
  const reset = () => { clearTimeout(timer); tries = 0; ta.value = text; sd.textContent = 'Send'; sd.removeAttribute('aria-disabled'); set('', 'Press Send. The first try will fail.'); };
  $('form').onsubmit = e => {
    e.preventDefault();
    if (sd.getAttribute('aria-disabled')) return;
    if (!ta.value.trim()) { set('bad', s.classList.contains('before') ? 'Something went wrong. Please try again.' : 'Write a line first.'); ta.focus(); return; }
    sd.setAttribute('aria-disabled', 'true'); sd.textContent = 'Sending';
    /* demo only: a pretend server that fails once. Keep the draft yourself: save it as they type, clear it only on success. */
    timer = setTimeout(() => {
      sd.removeAttribute('aria-disabled'); tries++;
      if (s.classList.contains('before')) { ta.value = ''; sd.textContent = 'Send'; set('bad', 'Something went wrong. Please try again.'); }
      else if (tries === 1) { sd.textContent = 'Send again'; set('bad', 'Not sent: no connection. Your message is still here, and saved on this phone.'); }
      else { ta.value = ''; tries = 0; sd.textContent = 'Send'; set('ok', 'Sent. The bench answers by evening.'); }
    }, 650);
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); }; });
  reset();
} });

/* 17 ------------------------------------------------------------------------------------------ */
ui('interruptible-motion', {
h: `${CMP}<div class="wr"><div class="fr"><p class="bk">Behind the drawer</p><div class="pn" id="im-p"><b>Filters</b><span>Open now</span><span>Near the harbour</span></div></div><div class="ac"><button type="button" class="tg" aria-expanded="false" aria-controls="im-p">Open</button><button type="button" class="p cy" data-demo>Change your mind halfway</button></div><p class="cap"></p></div>`,
c: `${CMPC}.fr{position:relative;height:150px;border-radius:16px;border:1px solid var(--line);background:#0e1330;overflow:hidden}.bk{padding:14px;font-size:12px;color:var(--mute)}
.pn{position:absolute;left:0;right:0;bottom:0;height:112px;display:grid;align-content:start;gap:7px;padding:14px 16px;border-radius:16px 16px 0 0;background:#2b3570;font-size:13px;transform:translateY(100%);visibility:hidden;transition:transform .7s cubic-bezier(.32,.72,0,1),visibility .7s}.open .pn{transform:none;visibility:visible}
.before .pn{transition:none;visibility:visible}.before .pn.in{transform:none;animation:im-in .7s cubic-bezier(.32,.72,0,1)}.before .pn.out{animation:im-out .7s cubic-bezier(.32,.72,0,1)}@keyframes im-in{from{transform:translateY(100%)}to{transform:none}}@keyframes im-out{from{transform:none}to{transform:translateY(100%)}}
.ac{display:flex;justify-content:center;gap:8px}.ac button{font-size:12.5px;padding:8px 14px}.tg{min-width:74px}
@media (prefers-reduced-motion:reduce){.pn{opacity:0;transform:none}.open .pn{opacity:1}}`,
j: ({ s, $, $$, still }) => {
  /* 700ms so you can see it turn round. In a real drawer use about 300ms, or your own token. */
  const pn = $('.pn'), tg = $('.tg');
  let timer;
  const flip = () => {
    const open = s.classList.toggle('open');
    tg.textContent = open ? 'Close' : 'Open'; tg.setAttribute('aria-expanded', open);
    if (s.classList.contains('before')) { pn.classList.remove('in', 'out'); void pn.offsetWidth; pn.classList.add(open ? 'in' : 'out'); }
  };
  tg.onclick = () => { clearTimeout(timer); flip(); };
  $('.cy').onclick = () => { clearTimeout(timer); flip(); timer = setTimeout(flip, still ? 60 : 170); };
  const say = () => { $('.cap').textContent = s.classList.contains('before') ? 'It jumps to the far end first, then plays the way back.' : 'It turns round from wherever it is.'; };
  $$('.cmp-b').forEach(b => { b.onclick = () => { clearTimeout(timer); s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); s.classList.remove('open'); pn.classList.remove('in', 'out'); tg.textContent = 'Open'; tg.setAttribute('aria-expanded', 'false'); say(); }; });
  say();
} });

/* 18 ------------------------------------------------------------------------------------------ */
ui('visible-first', {
h: `${CMP}<div class="wr"><article class="pg"><h3>The lighthouse is open</h3><p class="rv">Climb 164 steps to the lamp room.</p><p class="rv">Tours at 10:00 and 15:00.</p><p class="rv">Free for island families.</p></article><div class="seg" role="group" aria-label="What happens to the page" data-demo><button type="button" data-k="ok" aria-pressed="true">Normal visit</button><button type="button" data-k="js" aria-pressed="false">Script fails</button><button type="button" data-k="rm" aria-pressed="false">Less motion</button><button type="button" data-k="pr" aria-pressed="false">Printed</button></div><p class="cap" role="status"></p></div>`,
c: `${CMPC}.pg{min-height:150px;display:grid;align-content:start;gap:9px;padding:16px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.pg h3{font-size:20px;letter-spacing:-.02em}.rv{padding:8px 11px;border-radius:9px;background:#26306a;font-size:13px}
.pg.pr{background:#ffffff;color:#111111;border-radius:0}.pg.pr .rv{background:#ffffff;color:#111111;padding:0}
.pg.play .rv{animation:vf-up .42s cubic-bezier(.2,.8,.2,1) backwards}.pg.play .rv:nth-child(3){animation-delay:60ms}.pg.play .rv:nth-child(4){animation-delay:.12s}@keyframes vf-up{from{transform:translateY(16px)}}
.before .rv{opacity:0}.before .pg.play .rv{opacity:1;animation:vf-old .7s ease-out backwards}@keyframes vf-old{from{opacity:0;transform:translateY(24px)}}`,
j: ({ s, $, $$ }) => {
  const pg = $('.pg');
  let k = 'ok';
  const words = {
    before: { ok: 'Looks fine on the maker’s laptop.', js: 'The script that reveals it never ran. The page is blank.', rm: 'The animation was skipped, so nothing ever appeared.', pr: 'Paper can’t scroll. Nothing to read.' },
    after: { ok: 'The text only moves. It was never hidden.', js: 'No script, no problem: the words are in the page.', rm: 'Nothing moves, everything shows.', pr: 'The page prints.' },
  };
  const draw = () => {
    pg.className = 'pg' + (k === 'pr' ? ' pr' : '');
    void pg.offsetWidth;
    if (k === 'ok') pg.classList.add('play'); /* demo only: the other three visits never get this class */
    $('.cap').textContent = words[s.classList.contains('before') ? 'before' : 'after'][k];
  };
  $$('.seg button').forEach(b => { b.onclick = () => { k = b.dataset.k; $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 19 ------------------------------------------------------------------------------------------ */
ui('nothing-behind-hover', {
h: `${CMP}<div class="wr"><div class="seg" role="group" aria-label="Try it with" data-demo><button type="button" aria-pressed="false">Mouse</button><button type="button" aria-pressed="true">Finger</button></div><ul class="ls"></ul><p class="cap" role="status"></p></div>`,
c: `${CMPC}.ls{list-style:none;display:grid;border-radius:14px;background:var(--card);border:1px solid var(--line)}.r{display:grid;grid-template-columns:1fr auto;align-items:center;min-height:52px;padding:4px 6px 4px 14px;font-size:13.5px}.r+.r{border-top:1px solid var(--line)}
.r.pinned{color:var(--warm)}.as{display:flex;gap:2px}.as button{padding:8px 10px;border:0;background:none;font-size:12.5px;color:var(--a-ink);opacity:.75;transition:opacity .15s,background-color .15s}.r:hover .as button,.as button:focus-visible{opacity:1}.as button:hover{background:#262f63}
.mo{display:none;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:var(--ink)}.mo svg{width:20px;stroke-width:4}
.finger .mo{display:grid}.finger .as{display:none;grid-column:1/-1}.finger .r.op .as{display:flex}.finger .as button{min-height:44px;opacity:1;flex:1;background:#262f63}.finger .r.op{padding-bottom:8px}
.before .mo{display:none}.before .as,.before.finger .as{display:flex;grid-column:auto}.before .as button,.before.finger .as button{min-height:0;flex:none;background:none;padding:1px 3px;font-size:10.5px;opacity:0}.before:not(.finger) .r:hover .as button,.before .as button:focus-visible{opacity:1}.before.finger .as button{pointer-events:none}`,
j: ({ s, $, $$ }) => {
  s.classList.add('finger');
  const say = t => { const b = s.classList.contains('before'), f = s.classList.contains('finger'); $('.cap').textContent = t || (b ? (f ? 'There are two actions on every row. A finger will never find them.' : 'Point at a row and two tiny links appear.') : (f ? 'The dots are always there, 44px wide.' : 'Quiet until you point, never hidden.')); };
  const draw = () => {
    $('.ls').replaceChildren(...['Boat timetable', 'Shopping for Skerry', 'Names for the goat'].map((t, i) => {
      const li = document.createElement('li'), as = document.createElement('div'), mo = document.createElement('button'), v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      li.className = 'r'; as.className = 'as'; as.id = 'nh-' + i;
      ['Pin', 'Share'].forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.textContent = a; b.setAttribute('aria-label', a + ' ' + t); b.onclick = () => { if (a === 'Pin') { const on = li.classList.toggle('pinned'); b.setAttribute('aria-pressed', on); } say(a === 'Pin' ? (li.classList.contains('pinned') ? 'Pinned.' : 'Unpinned.') : 'Link copied.'); }; as.append(b); });
      mo.type = 'button'; mo.className = 'mo'; mo.setAttribute('aria-label', 'Actions for ' + t); mo.setAttribute('aria-expanded', 'false'); mo.setAttribute('aria-controls', as.id);
      v.setAttribute('viewBox', '0 0 24 24'); v.setAttribute('aria-hidden', 'true'); p.setAttribute('d', 'M5 12h.01M12 12h.01M19 12h.01'); v.append(p); mo.append(v);
      mo.onclick = () => { const op = !li.classList.contains('op'); $$('.r').forEach(x => { x.classList.remove('op'); x.querySelector('.mo').setAttribute('aria-expanded', 'false'); }); li.classList.toggle('op', op); mo.setAttribute('aria-expanded', op); };
      const nm = document.createElement('span'); nm.textContent = t;
      li.append(nm, mo, as); return li;
    }));
    say();
  };
  /* demo only: a real page asks the browser with @media (hover: hover) and (pointer: coarse). */
  $$('.seg button').forEach((b, i) => { b.onclick = () => { s.classList.toggle('finger', i === 1); $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 20 ------------------------------------------------------------------------------------------ */
ui('finish-the-tab', {
h: `${CMP}<div class="wr"><div class="br"><div class="ts" role="group" aria-label="Browser tabs"></div><div class="pg"><h3></h3><p></p></div></div><p class="cap" role="status"></p></div>`,
c: `${CMPC}.br{border-radius:14px;overflow:hidden;border:1px solid var(--line);background:#2a3158}.ts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;padding:7px 7px 0}
.t{display:flex;align-items:center;gap:5px;padding:7px 7px 8px;border:0;border-radius:8px 8px 0 0;background:#1c2246;font-size:11px;color:#c3c9ea;min-width:0}.t span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.t i{flex:none;width:13px;height:13px;border-radius:4px;background:#e0a458;color:#2a1a06;font:800 9px/13px Georgia,serif;text-align:center}.t[aria-pressed=true]{background:#ffffff;color:#1c1a17}
.pg{min-height:92px;padding:16px;background:#ffffff;color:#1c1a17}.pg h3{font-size:18px;letter-spacing:-.01em}.pg p{margin-top:5px;font-size:12.5px;line-height:1.4;color:#57524a}
.before .t i{background:#8b93b8;color:transparent;border-radius:50%}`,
j: ({ s, $, $$ }) => {
  const pages = [['Repairs', 'What we repair', 'Seams, cracks, pegs, bridges.'], ['Contact', 'Find the bench', 'Pier Road, behind the ice house.'], ['Prices', 'Prices', 'Bow rehair ₹900. Open seam ₹600.']];
  let tries = 0;
  const draw = () => {
    const b = s.classList.contains('before'); tries = 0;
    $('.ts').replaceChildren(...pages.map(([n, h, p], i) => {
      const t = document.createElement('button'), f = document.createElement('i'), x = document.createElement('span');
      t.type = 'button'; t.className = 't'; t.setAttribute('aria-pressed', i === 0); f.setAttribute('aria-hidden', 'true'); f.textContent = b ? '' : 'R';
      x.textContent = b ? 'Vite + React' : n + ' | Reshma Violins'; t.append(f, x);
      t.onclick = () => { $$('.t').forEach(y => y.setAttribute('aria-pressed', y === t)); show(h, p); tries++; $('.cap').textContent = n === 'Prices' ? 'Found it in ' + tries + (tries > 1 ? ' tries.' : ' try.') : b ? 'That was ' + n + '. Try another one.' : 'That is ' + n + '. Prices says so on its tab.'; };
      return t;
    }));
    show(pages[0][1], pages[0][2]);
    $('.cap').textContent = 'Three pages of one site are open. Go to Prices.';
  };
  const show = (h, p) => { $('.pg h3').textContent = h; $('.pg p').textContent = p; };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 21 ------------------------------------------------------------------------------------------ */
ui('real-buttons', {
h: `${CMP}<div class="wr"><div class="cd real"><h3>Two boat tickets</h3><div class="q"><button type="button" class="c mi" aria-label="One ticket fewer">−</button><output class="n">2</output><button type="button" class="c pl" aria-label="One ticket more">+</button></div><label class="ck"><input type="checkbox" class="c"> <span>Bring a bicycle</span></label><a href="#" class="c tl">Boat rules</a><button type="button" class="c p pay">Pay ₹640</button></div><div class="cd fake"><h3>Two boat tickets</h3><div class="q"><span class="fb">−</span><span class="n">2</span><span class="fb">+</span></div><p class="ck"><span class="fx"></span> <span>Bring a bicycle</span></p><a href="#" class="c tl">Boat rules</a><span class="fb pay">Pay ₹640</span></div><button type="button" class="go tab" data-demo>Press Tab for me</button><p class="cap" role="status"></p></div>`,
c: `${CMPC}.cd{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:16px;border-radius:16px;background:var(--card);border:1px solid var(--line)}.cd h3{font-size:16px}.q{display:flex;align-items:center;gap:8px}.q button,.q .fb{display:grid;place-items:center;width:34px;height:34px;padding:0;border-radius:50%;border:1px solid var(--mute);font-size:16px}.n{min-width:16px;text-align:center;font-variant-numeric:tabular-nums}
.ck{display:flex;align-items:center;gap:8px;font-size:13px}.ck input{width:18px;height:18px;accent-color:var(--a-ink)}.fx{width:18px;height:18px;border-radius:5px;border:1px solid var(--mute)}.tl{justify-self:end;font-size:12.5px;color:var(--a-ink)}.pay{grid-column:1/-1;padding:10px;border-radius:10px;text-align:center;font-size:14px;font-weight:650}.fb{cursor:pointer}.fb.pay{background:var(--a);color:var(--on-a)}
.fake,.before .real{display:none}.before .fake{display:grid}.on,.c:focus-visible{outline:3px solid var(--sky);outline-offset:3px}`,
j: ({ s, $, $$ }) => {
  let i = -1, n = 2;
  const names = { mi: 'fewer tickets', pl: 'more tickets', tl: 'the rules link', pay: 'Pay' };
  const say = t => { $('.cap').textContent = t; };
  const list = () => $$((s.classList.contains('before') ? '.fake' : '.real') + ' .c');
  const reset = () => { i = -1; $$('.on').forEach(e => e.classList.remove('on')); say('No mouse today. Can you reach Pay?'); };
  /* demo only: walks the same stops the Tab key would. The outline is drawn by a class so a mouse user sees it too. */
  $('.tab').onclick = () => {
    const l = list(); $$('.on').forEach(e => e.classList.remove('on'));
    i++;
    if (i >= l.length) { const b = s.classList.contains('before'); i = -1; say(b ? 'Out of the card after one stop. Pay was never reachable.' : 'Five stops, in order. Then it starts again.'); return; }
    l[i].classList.add('on');
    const key = Object.keys(names).find(k => l[i].classList.contains(k));
    say('Stop ' + (i + 1) + ': ' + (names[key] || 'the bicycle box') + '.');
  };
  const set = d => { n = Math.min(9, Math.max(1, n + d)); $('.real .n').textContent = n; $('.real .pay').textContent = 'Pay ₹' + n * 320; $('.real h3').textContent = n === 1 ? 'One boat ticket' : n === 2 ? 'Two boat tickets' : n + ' boat tickets'; };
  $('.mi').onclick = () => set(-1); $('.pl').onclick = () => set(1);
  $$('.tl').forEach(a => { a.onclick = e => e.preventDefault(); });
  $('.real .pay').onclick = () => say('Paid. Any key, any mouse, any screen reader.');
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); }; });
  reset();
} });

/* 22 ------------------------------------------------------------------------------------------ */
ui('honest-no', {
h: `${CMP}<div class="wr"><section class="md" aria-labelledby="hn-h"><p class="tm"></p><h3 id="hn-h" tabindex="-1"></h3><p class="tx"></p><label class="ck"><input type="checkbox" checked> <span>Send me a box every month</span></label><div class="ac"><button type="button" class="y"></button><button type="button" class="n"></button></div></section><p class="cap" role="status"></p></div>`,
c: `${CMPC}.md{display:grid;gap:9px;padding:18px;border-radius:18px;background:var(--card);border:1px solid var(--line);min-height:168px;align-content:center}.md h3{font-size:18px;letter-spacing:-.01em;outline-offset:4px}.tx{font-size:13px;line-height:1.4;color:var(--mute)}.tm,.ck{display:none}
.ac{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px}.ac button{padding:10px;font-size:13px;font-weight:600;border-color:var(--mute)}.ac.one{grid-template-columns:auto;justify-content:start}.ac [hidden]{display:none}
.before .tm{display:block;font-size:11.5px;font-weight:700;color:#ff9a9a}.before .ck{display:flex;gap:7px;align-items:center;font-size:10px;color:#6f78a5}.before .ck input{width:12px;height:12px}.before .ac{grid-template-columns:1fr}.before .y{background:var(--a);color:var(--on-a);border-color:transparent;padding:13px;font-size:15px}.before .n{border:0;background:none;padding:2px;font-size:10px;font-weight:400;color:#6f78a5;text-decoration:underline}`,
j: ({ s, $, $$ }) => {
  const set = (h, t, y, n) => { $('h3').textContent = h; $('.tx').textContent = t; $('.y').textContent = y; $('.y').hidden = !y; $('.n').textContent = n; $('.ac').classList.toggle('one', !y); };
  const cap = t => { $('.cap').textContent = t; };
  let no = 0;
  const start = () => {
    no = 0;
    if (s.classList.contains('before')) { $('.tm').textContent = 'Offer ends in 04:59 (again)'; set('WAIT! Don’t miss out!', 'Everyone adds the honey sampler.', 'Yes! Treat me', 'No thanks, I don’t like nice things'); cap('Try to say no.'); }
    else { set('Add a honey sampler?', 'Three small jars, ₹180. Once, not every month.', 'Add it', 'No thanks'); cap('Two answers, same size, one tap each.'); }
  };
  $('.y').onclick = () => {
    if (s.classList.contains('before')) { set('Added!', 'And a box every month, from the ticked line you may not have seen.', '', 'Remove it (call us, weekdays 9 to 11)'); cap('Yes was one tap. The way back is a phone call.'); }
    else { set('Sampler added', '₹180 more. Your basket is ₹1,020.', '', 'Take it out'); cap('And one tap back.'); }
    $('h3').focus();
  };
  $('.n').onclick = () => {
    if (s.classList.contains('before')) {
      if ($('.y').hidden) return;
      no++;
      if (no === 1) { set('Are you sure??', 'The bees worked really hard on this.', 'OK, add it', 'I’m sure, and I dislike bees'); cap('That was a no. It asked again.'); }
      else { set('Last chance!', 'We’ll be so sad.', 'Fine, add it', 'Still no'); cap(no + ' times no. Still asking.'); }
    } else if ($('.y').hidden) start();
    else { set('No sampler', 'It stays in the shop if you change your mind.', '', 'Look at it again'); cap('One no was enough.'); }
    $('h3').focus();
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); start(); }; });
  start();
} });

/* 23 ------------------------------------------------------------------------------------------ */
ui('name-the-ai-button', {
h: `${CMP}<div class="wr"><div class="nt"><p class="tx" id="na-t" tabindex="-1"></p><p class="by"></p></div><div class="ac"></div><p class="cap" role="status"></p></div><template class="t-s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"/></svg></template>`,
c: `${CMPC}.nt{min-height:142px;display:grid;align-content:space-between;gap:8px;padding:15px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.tx{font-size:13.5px;line-height:1.5;outline-offset:4px}.by{min-height:16px;font-size:11.5px;color:var(--sky)}.before .by{visibility:hidden}
.ac{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.ac button{display:flex;align-items:center;gap:6px;padding:8px 12px;font-size:12.5px}.ac svg{width:15px;stroke-width:2;color:var(--a-ink)}`,
j: ({ s, $, $$ }) => {
  const mine = 'Hi all, just a quick note to say that the boat on Friday leaves from the east pier and not from the usual one, so please dont go to the west pier like last time.';
  const out = { short: 'Friday’s boat leaves from the east pier, not the west one.', spell: mine.replace('dont', 'don’t'), odd: 'Ahoy! Friday’s voyage departs from a different pier. Get ready for adventure!' };
  const tx = $('.tx'), by = $('.by');
  const btn = (label, icon, fn, aria) => { const b = document.createElement('button'); b.type = 'button'; if (icon) b.append($('.t-s').content.firstElementChild.cloneNode(true)); if (label) b.append(label); if (aria) b.setAttribute('aria-label', aria); b.onclick = fn; return b; };
  const cap = t => { $('.cap').textContent = t; };
  /* demo only: canned answers. Keep the person's own text until they accept the new one. */
  const start = t => {
    tx.textContent = mine; by.textContent = '';
    if (s.classList.contains('before')) { $('.ac').replaceChildren(...['odd', 'short', 'spell'].map(k => btn('', 1, () => { tx.textContent = out[k]; cap('Something changed. Your own note is gone.'); }, 'AI'))); cap(t || 'Three stars. What does each one do?'); }
    else { $('.ac').replaceChildren(btn('Make it shorter', 1, () => use('short', 'Shortened')), btn('Fix spelling', 1, () => use('spell', 'Spelling fixed'))); cap(t || 'The words say what will happen.'); }
  };
  const use = (k, what) => {
    tx.textContent = out[k]; by.textContent = what + ' by AI. Read it before you send it.';
    $('.ac').replaceChildren(btn('Keep this', 0, () => { by.textContent = ''; $('.ac').replaceChildren(btn('Start again', 0, () => start())); cap('Kept. It is your note again.'); }), btn('Put mine back', 0, () => start('Back to your own words.')));
    cap('You see the change and choose.'); tx.focus();
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); start(); }; });
  start();
} });

/* 24 ------------------------------------------------------------------------------------------ */
ui('show-it-working', {
h: `${CMP}<div class="wr"><div class="tri" aria-hidden="true"><div><i></i><b>Fast</b><span>Get results in seconds.</span></div><div><i></i><b>Simple</b><span>Easy for everyone.</span></div><div><i></i><b>Powerful</b><span>All you need in one place.</span></div></div><div class="lv"><h3>How long is your fence?</h3><div class="fe" aria-hidden="true"></div><label class="rg"><span class="sr">Fence length in metres</span><input type="range" min="2" max="20" step="1" value="9"></label><p class="rs" role="status"></p></div><p class="cap"></p></div>`,
c: `${CMPC}.tri{display:none;grid-template-columns:repeat(3,1fr);gap:7px}.before .tri{display:grid}.before .lv{display:none}.tri div{display:grid;justify-items:center;align-content:start;gap:6px;padding:14px 6px;border-radius:14px;background:var(--card);border:1px solid var(--line);text-align:center;font-size:11px;line-height:1.35;color:var(--mute)}.tri b{font-size:13px;color:var(--ink)}.tri i{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#a855f7)}
.lv{display:grid;gap:12px}.lv h3{font-size:19px;letter-spacing:-.015em}.fe{position:relative;height:74px;border-bottom:2px solid #4f7a4a;display:flex;justify-content:space-between;align-items:end}.fe::before,.fe::after{content:"";position:absolute;left:0;right:0;height:7px;border-radius:2px;background:#b98a58}.fe::before{bottom:42px}.fe::after{bottom:18px}.fe i{position:relative;z-index:1;width:9px;height:62px;border-radius:3px 3px 0 0;background:#d9ab75;transform-origin:bottom}.fe i.new{animation:sw-post .22s cubic-bezier(.2,.8,.2,1)}@keyframes sw-post{from{transform:scaleY(.3)}}
.rg input{width:100%;accent-color:var(--a-ink)}.rs{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}`,
j: ({ s, $, $$ }) => {
  const r = $('.rg input'), fe = $('.fe');
  /* The real sum the product does: a post every 1.8 m plus one, and two rails between each pair. */
  const draw = () => {
    const m = +r.value, gaps = Math.ceil(m / 1.8), posts = gaps + 1;
    while (fe.children.length > posts) fe.lastChild.remove();
    while (fe.children.length < posts) { const i = document.createElement('i'); i.className = 'new'; fe.append(i); }
    $('.rs').textContent = m + ' m: ' + posts + ' posts and ' + gaps * 2 + ' rails';
  };
  r.oninput = draw;
  const say = () => { $('.cap').textContent = s.classList.contains('before') ? 'Three promises. What does it do?' : 'Drag it. That is the whole pitch.'; };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); say(); }; });
  draw(); say();
} });
})();
