/* Search: pages that someone can find, and that answer them when they arrive.
   Every demo has a Before / After switch (marked data-demo). The After state is the pattern; rules under
   .before only exist to show the mistake. Nothing here predicts a ranking: the demos show what a reader
   sees. Shops, people and numbers are invented. Text is built with textContent, never innerHTML. Original code. */
(() => {
const CMP = `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>`;
const CMPC = `.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:var(--on-a)}
.wr{width:min(286px,94%);display:grid;gap:10px;margin-top:26px}
.cap{min-height:32px;font-size:12px;line-height:1.35;color:var(--mute);text-align:center;text-wrap:balance}
`;

/* 1 ------------------------------------------------------------------------------------------- */
ui('words-people-type', {
h: `${CMP}<div class="wr"><div class="sb"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><span class="q"></span><i class="cr" aria-hidden="true"></i></div><article class="rs"><span class="ad">reshmaviolins.example</span><h3 class="ti"></h3><p class="ds"></p></article><p class="cap" role="status"></p><div class="qs" role="group" aria-label="What people type"></div></div>`,
c: `${CMPC}.sb{display:flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:13.5px;color:var(--ink)}.sb svg{flex:none;color:var(--mute)}.q{white-space:pre;overflow:hidden}.cr{width:1.5px;height:16px;margin-left:-6px;background:var(--a-ink);animation:wp-bl 1s steps(1) infinite}@keyframes wp-bl{50%{opacity:0}}
.rs{display:grid;gap:3px;padding:12px 14px;border-radius:14px;background:#fff;color:#1c1a17}.ad{font-size:11.5px;color:#57524a}.ti{font-size:16.5px;line-height:1.25;font-weight:600;color:#1a3fb0;text-wrap:balance}.ds{min-height:51px;font-size:12.5px;line-height:1.36;color:#57524a}
.w{border-radius:3px;background:linear-gradient(#ffd75e,#ffd75e) 0 96%/0 34% no-repeat;transition:background-size .38s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--n)*70ms)}.w.hit{background-size:100% 34%}
.qs{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}.qs button{padding:6px 10px;border-radius:999px;font-size:11.5px;color:var(--mute)}.qs button[aria-pressed=true]{border-color:var(--a-ink);color:var(--ink)}`,
j: ({ s, $, $$, still }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  /* demo only: one page of an invented shop, and three ways its customers ask for it */
  const page = {
    before: ['Solutions', 'We combine passion and expertise to bring your sound to life.'],
    after: ['Violin bow rehair, ready in two days', 'Worn or loose bow hair replaced while your violin is checked. Price on the page, repair at a bench you can visit.'],
  };
  const asks = ['bow rehair', 'loose bow hair', 'violin price'];
  const norm = w => w.toLowerCase().replace(/[^a-z]/g, '');
  let at = 0, run = 0;
  const words = (el, text, hits) => el.replaceChildren(...text.split(' ').flatMap((w, i) => {
    const span = E('span', 'w', w);
    if (hits.has(norm(w))) { span.dataset.hit = '1'; }
    return i ? [document.createTextNode(' '), span] : [span];
  }));
  const draw = async () => {
    const me = ++run, ask = asks[at], [t, d] = page[s.classList.contains('before') ? 'before' : 'after'], want = new Set(ask.split(' '));
    words($('.ti'), t, want); words($('.ds'), d, want);
    $$('.qs button').forEach((b, i) => b.setAttribute('aria-pressed', i === at));
    $('.cap').textContent = '';
    if (!still) for (let i = 1; i <= ask.length; i++) { $('.q').textContent = ask.slice(0, i); await new Promise(r => setTimeout(r, 34)); if (me !== run) return; }
    $('.q').textContent = ask;
    const hit = $$('.w').filter(x => x.dataset.hit);
    hit.forEach((x, n) => { x.style.setProperty('--n', still ? 0 : n); void x.offsetWidth; x.classList.add('hit'); });
    const found = new Set(hit.map(x => norm(x.textContent))).size;
    $('.cap').textContent = found ? found + ' of ' + want.size + ' words they typed are on the page, in a plain sentence.' : 'None of their words are here. Would you know this is the place?';
  };
  $('.qs').append(...asks.map((a, i) => { const b = E('button', '', a); b.type = 'button'; b.onclick = () => { at = i; draw(); }; return b; }));
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 2 ------------------------------------------------------------------------------------------- */
ui('answer-then-detail', {
h: `${CMP}<div class="wr"><article class="pg"><h3 class="ti"></h3><p class="an"></p><div class="mo"></div><i class="ck" aria-hidden="true"></i></article><ul class="got" aria-label="What a hurried reader took away"></ul><p class="cap" role="status"></p><button type="button" class="go p" data-demo>Read it for 3 seconds</button></div>`,
c: `${CMPC}.pg{position:relative;height:166px;padding:13px 15px;border-radius:14px;background:#fff;color:#1c1a17;overflow:hidden}.ti{font-size:16px;line-height:1.2;letter-spacing:-.01em}.an{margin-top:7px;padding-left:10px;border-left:3px solid #1b7a4b;font-size:13.5px;line-height:1.38;font-weight:600}.before .an{padding-left:0;border:0;font-weight:400;font-size:12px;color:#57524a}
.mo{margin-top:9px;display:grid;gap:4px}.mo b{font-size:12px}.mo p{font-size:12px;line-height:1.35;color:#57524a}
.ti,.an,.mo{transition:filter .25s,opacity .25s}.shut .ti,.shut .an,.shut .mo{filter:blur(7px);opacity:.35}
.ck{position:absolute;left:0;bottom:0;height:4px;width:100%;background:#1b7a4b;transform:scaleX(0);transform-origin:left}.run .ck{animation:at-ck 3s linear}@keyframes at-ck{0%{transform:scaleX(1)}99%{transform:scaleX(0)}100%{transform:scaleX(0)}}
.got{list-style:none;display:flex;justify-content:center;flex-wrap:wrap;gap:6px;min-height:27px}.got li{padding:4px 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:12px;color:var(--ok);animation:at-in .3s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:calc(var(--n)*90ms)}.before .got li{color:var(--warm)}@keyframes at-in{from{opacity:0;transform:translateY(-8px) scale(.9)}}
.go{justify-self:center;padding:8px 16px;font-size:12.5px}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  /* demo only: the same page twice. The template: title, answer, then questions as headings. */
  const page = {
    before: { ti: 'All about cycle servicing', an: 'In today’s fast-paced world, a cycle is more than a way to get around. Since the nineteenth century people everywhere have enjoyed the freedom of two wheels. In this guide we explore what servicing means.', mo: [], got: ['Cycles are old'], cap: 'Three seconds, and still no price.' },
    after: { ti: 'What does a cycle service cost?', an: '₹450, ready the same day if you come before 11.', mo: [['What is included?', 'Brakes, gears, chain and both tyres.'], ['What costs extra?', 'New parts. We call before we fit them.']], got: ['₹450', 'Same day', 'Before 11'], cap: 'Three seconds was enough. The rest is for people who want more.' },
  };
  let timer;
  const draw = () => {
    clearTimeout(timer);
    const p = page[s.classList.contains('before') ? 'before' : 'after'];
    s.classList.remove('run', 'shut');
    $('.ti').textContent = p.ti; $('.an').textContent = p.an;
    $('.mo').replaceChildren(...p.mo.flatMap(([q, a]) => [E('b', '', q), E('p', '', a)]));
    $('.got').replaceChildren(); $('.cap').textContent = 'How much does someone in a hurry take away?';
    $('.go').textContent = 'Read it for 3 seconds';
    return p;
  };
  $('.go').onclick = () => {
    const p = draw();
    void s.offsetWidth; s.classList.add('run');
    $('.cap').textContent = 'Reading…';
    timer = setTimeout(() => {
      s.classList.remove('run'); s.classList.add('shut');
      $('.got').replaceChildren(...p.got.map((g, n) => { const li = E('li', '', g); li.style.setProperty('--n', n); return li; }));
      $('.cap').textContent = p.cap; $('.go').textContent = 'Read it again';
    }, 3000);
  };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });

/* 3 ------------------------------------------------------------------------------------------- */
ui('one-need-one-page', {
h: `${CMP}<div class="wr"><div class="bd"></div><p class="cap" role="status"></p><button type="button" class="go p">Plan the pages</button></div>`,
c: `${CMPC}.wr{width:min(300px,96%);gap:8px}.bd{position:relative;height:212px}
.pg,.ch{position:absolute;left:0;top:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .25s;transition-delay:calc(var(--n,0)*45ms)}
.ch{padding:5px 9px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:11.5px;white-space:nowrap;color:var(--ink);z-index:2}
.pg{display:grid;align-content:start;gap:2px;padding:8px 10px;border-radius:12px;background:#fff;color:#1c1a17;opacity:0}.on .pg{opacity:1}.pg b{font-size:12.5px;line-height:1.2}.pg small{font-size:11px;color:#57524a}
.pg.mi{background:none;border:1.5px dashed var(--warm);color:var(--ink)}.pg.mi i{font-style:normal;font-weight:400;color:var(--warm)}
.before .pg{padding:8px 9px}.before .pg b{font-size:11px;white-space:nowrap}.go{justify-self:center;padding:8px 16px;font-size:12.5px}`,
j: ({ s, $, $$ }) => {
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  /* demo only: seven searches an invented cycle shop sees. g is the need behind the words. */
  const asks = [['cycle puncture repair', 0], ['gear slipping', 1], ['fix flat tyre', 0], ['gear not shifting', 1], ['rent a kids cycle', 2], ['puncture shop near me', 0], ['tube change cost', 0]];
  const needs = ['Puncture and tube repair', 'Gear repair', 'Kids’ cycles on rent'];
  const W = 282;
  let on = false;
  const put = (el, x, y) => { el.style.transform = `translate(${x}px,${y}px)`; };
  /* lay chips in rows from (x, y) inside a width, and return the height used */
  const flow = (els, x0, y0, w) => { let x = 0, y = 0; els.forEach(el => { const cw = el.offsetWidth; if (x && x + cw > w) { x = 0; y += 28; } put(el, x0 + x, y0 + y); x += cw + 6; }); return y + 26; };
  const chips = asks.map(([t], i) => { const e = E('span', 'ch', t); e.style.setProperty('--n', i); return e; });
  const draw = () => {
    const bad = s.classList.contains('before');
    $$('.pg').forEach(p => p.remove());
    s.classList.toggle('on', on);
    $('.go').textContent = on ? 'Mix them again' : 'Plan the pages'; $('.go').setAttribute('aria-pressed', on);
    if (!on) { flow(chips, 6, 22, W - 12); $('.cap').textContent = 'Seven searches. How many pages is that?'; return; }
    if (bad) { /* one page per wording: seven near-copies */
      asks.forEach(([t], i) => {
        const p = E('div', 'pg'); p.append(E('b', '', t), E('small', '', 'Same text again'));
        p.style.width = '137px'; p.style.height = '45px'; p.style.setProperty('--n', i);
        put(p, (i % 2) * 145, Math.floor(i / 2) * 50); put(chips[i], (i % 2) * 145, Math.floor(i / 2) * 50); chips[i].style.opacity = 0; $('.bd').append(p);
      });
      $('.cap').textContent = 'Seven near-copies. Google’s rules call this scaled content abuse when it is done to rank.'; return;
    }
    let y = 0;
    needs.forEach((need, g) => {
      const mine = chips.filter((_, i) => asks[i][1] === g), miss = g === 2;
      const p = E('div', 'pg' + (miss ? ' mi' : '')); p.append(E('b', '', need));
      if (miss) p.firstChild.append(E('i', '', ' No page yet'));
      const top = 27, h = flow(mine, 8, y + top, W - 16) + top + 5;
      p.style.width = W + 'px'; p.style.height = h + 'px'; p.style.setProperty('--n', g); put(p, 0, y); $('.bd').append(p);
      y += h + 5;
    });
    $('.cap').textContent = 'Two real pages, and one question: do we rent kids’ cycles?';
  };
  $('.bd').append(...chips);
  const reset = () => chips.forEach(c => { c.style.opacity = 1; });
  $('.go').onclick = () => { on = !on; reset(); draw(); };
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); draw(); }; });
  draw();
} });

/* 4 ------------------------------------------------------------------------------------------- */
ui('mark-the-change', {
h: `${CMP}<div class="wr"><div class="old" aria-hidden="true"><b>620</b><span>views since we rewrote the site!</span><svg viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M0 38 20 33 40 34 60 24 80 20 100 11 120 3"/></svg></div><figure class="ch"><svg class="pl" viewBox="0 0 280 116" aria-hidden="true"><path class="un"/><path class="re"/><path class="mk" d="M140 6V104"/><circle class="dt" r="4.5"/></svg><span class="ml">Rewrite goes live</span><div class="kl"><span class="k1">Pages we rewrote</span><span class="k2">Pages we left alone</span></div><label class="sl"><span>Weeks since</span><input type="range" min="0" max="6" step="1" value="2"><output></output></label></figure><p class="cap" role="status"></p></div>`,
c: `${CMPC}.old{display:none;justify-items:center;gap:2px;height:196px;align-content:center;font-size:13px;color:var(--mute)}.old b{font-size:54px;line-height:1;letter-spacing:-.03em;color:var(--ok)}.old svg{width:160px;height:46px;margin-top:10px;stroke:var(--ok)}.before .old{display:grid}.before .ch{display:none}
.ch{position:relative;display:grid;gap:8px}.pl{width:100%;height:auto;stroke-width:2.5}.re{stroke:var(--a-ink)}.un{stroke:var(--mute);stroke-dasharray:3 5}.mk{stroke:var(--warm);stroke-width:1.5}.dt{fill:var(--a-ink);stroke:none}
.ml{position:absolute;left:50%;top:0;padding:2px 7px;border-radius:6px;transform:translate(-103%,0);font-size:11px;color:var(--warm)}
.kl{display:flex;justify-content:center;gap:14px;font-size:11.5px}.kl span{display:flex;align-items:center;gap:6px;color:var(--ink)}.kl span:before{content:"";width:16px;border-top:2.5px solid var(--a-ink)}.kl .k2:before{border-top-color:var(--mute);border-top-style:dashed}
.sl{display:grid;grid-template-columns:auto 1fr 1.2em;align-items:center;gap:10px;font-size:12px;color:var(--mute)}.sl input{width:100%;height:24px;accent-color:var(--a)}.sl output{font-variant-numeric:tabular-nums;color:var(--ink);text-align:right}
.cap{min-height:50px;font-size:12.5px;color:var(--ink)}`,
j: ({ s, $, $$ }) => {
  /* demo only: views a week, six weeks before the rewrite and six after. Both groups were already rising. */
  const re = [60, 66, 64, 74, 80, 88, 84, 82, 96, 110, 118, 130], un = [70, 74, 73, 78, 82, 84, 83, 86, 85, 90, 89, 92], cut = 6, wait = 4;
  const X = i => 8 + i * 24, Y = v => 104 - (v - 50) * 1.15, d = a => a.map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v).toFixed(1)).join('');
  const sum = a => a.reduce((x, y) => x + y, 0);
  /* same length of time on both sides of the line, so a longer stretch can't win by being longer */
  const change = (a, n) => Math.round((sum(a.slice(cut, cut + n)) / sum(a.slice(cut - n, cut)) - 1) * 100);
  const draw = () => {
    if (s.classList.contains('before')) { $('.cap').textContent = 'A big number with no starting line. Was it already rising?'; return; }
    const n = +$('input').value, end = cut + n;
    $('.re').setAttribute('d', d(re.slice(0, end))); $('.un').setAttribute('d', d(un.slice(0, end)));
    $('.dt').setAttribute('cx', X(end - 1)); $('.dt').setAttribute('cy', Y(re[end - 1]).toFixed(1));
    $('output').textContent = n; $('input').setAttribute('aria-valuetext', n === 1 ? '1 week' : n + ' weeks');
    const a = change(re, n || 1), b = change(un, n || 1);
    $('.cap').textContent = !n ? 'This is the starting line. Views were already rising before we touched anything.'
      : n < wait ? 'Too early to say. Search changes can take weeks to show. Look again at week ' + wait + '.'
      : 'Rewritten pages: up ' + a + '%. The ones we left alone: up ' + b + '%. ' + (a - b > 10 ? 'The rewrite probably helped.' : 'Hard to credit the rewrite.');
  };
  $('input').oninput = draw;
  $$('.cmp-b').forEach(b => { b.onclick = () => { s.classList.toggle('before', b.textContent === 'Before'); $$('.cmp-b').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
  draw();
} });
})();
