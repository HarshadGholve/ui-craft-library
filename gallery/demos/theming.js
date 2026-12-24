/* Theming: dark mode built from colour tokens, not by inverting the light design. Original code
   written from a reel's five rules (ale.uiux, "Dark mode from a light design"); the hex values are
   the ones the reel printed, checked here. Each screen gets its colours only from custom properties,
   so one set of rules serves both themes: the theme classes (.lt, .dk) only swap the tokens. */

ui('dark-theme-tokens', {
  h: `<div class="tt"><div class="tt-seg" role="radiogroup" aria-label="Theme"><button type="button" role="radio" aria-checked="true" data-t="lt">Light</button><button type="button" role="radio" aria-checked="false" data-t="dk">Dark</button><button type="button" role="radio" aria-checked="false" data-t="before" data-demo>Inverted</button></div><div class="tt-sc lt"><div class="tt-card"><p class="tt-k">Goa trip fund</p><p class="tt-v">$4,210.50</p><p class="tt-m">62% saved, next deposit Friday</p><p class="tt-row"><button type="button" class="tt-b">Add money</button><span class="tt-c">On track</span></p></div></div><p class="tt-out" aria-live="polite">Light tokens</p></div>`,
  c: `.tt{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px}
.tt-seg{display:flex;gap:4px;padding:3px;border-radius:999px;background:#0c0f22;border:1px solid var(--line)}
.tt-seg button{padding:4px 12px;border:0;border-radius:999px;background:none;font-size:12px}
.tt-seg button[aria-checked=true]{background:var(--a);color:var(--on-a)}
.tt-sc.lt{--bg:#F4F5F8;--s1:#FFFFFF;--tx:#14161A;--tx2:#5B6270;--br:#3D5AFE;--on-br:#FFFFFF;--chip:#E8ECFF;--chip-tx:#2A3FB8;--edge:#E2E5EA;--sh:0 1px 2px rgb(20 22 26 / .06),0 6px 16px rgb(20 22 26 / .08)}
.tt-sc.dk{--bg:#121417;--s1:#1C1F24;--tx:#E6E8EB;--tx2:#A0A6AE;--br:#8C9EFF;--on-br:#121417;--chip:#262A31;--chip-tx:#B9C4FF;--edge:#262A31;--sh:none}
.tt-sc{width:min(100%,290px);padding:12px;border-radius:16px;background:var(--bg);transition:background-color .2s}
.tt-card{padding:12px 14px;border-radius:12px;background:var(--s1);border:1px solid var(--edge);box-shadow:var(--sh);transition:background-color .2s,border-color .2s}
.tt-card .tt-k{font-size:11px;font-weight:600;color:var(--tx2)}
.tt-card .tt-v{font-size:24px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:var(--tx)}
.tt-card .tt-m{font-size:12px;color:var(--tx2)}
.tt-row{display:flex;align-items:center;gap:8px;margin-top:8px}
.tt-card .tt-b{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:var(--br);color:var(--on-br)}
.tt-card .tt-c{padding:2px 9px;border-radius:999px;font-size:11px;font-weight:600;background:var(--chip);color:var(--chip-tx)}
.tt-sc.before{background:#000000}
.tt-sc.before .tt-card{background:#000000;border-color:#000000;box-shadow:0 1px 2px rgb(235 233 229 / .3),0 6px 16px rgb(235 233 229 / .35)}
.tt-sc.before .tt-k,.tt-sc.before .tt-m{color:#FFFFFF}
.tt-sc.before .tt-v{color:#FFFFFF}
.tt-sc.before .tt-b{background:#3D5AFE;color:#FFFFFF;box-shadow:0 0 14px rgb(61 90 254 / .8)}
.tt-sc.before .tt-c{background:#17137A;color:#D5D1FF}
.tt-out{min-height:1.3em;font-size:12px;color:var(--mute);text-align:center}`,
  j: ({$,$$})=>{const sc=$('.tt-sc'),out=$('.tt-out');const say={lt:'Light tokens',dk:'Dark tokens: grey page, lighter card, soft text, calmer brand',before:'Inverted: pure black, glowing shadow, neon button, all-white text'};$$('.tt-seg button').forEach(b=>b.onclick=()=>{$$('.tt-seg button').forEach(x=>x.setAttribute('aria-checked',x===b));sc.className='tt-sc '+b.dataset.t;out.textContent=say[b.dataset.t]})},
});

ui('no-pure-black', {
  h: `<div class="nb"><div class="nb-sc"><div class="nb-card"><p class="nb-k">Balance</p><p class="nb-v">$4,210.50</p><p class="nb-m">Updated just now</p></div></div><label class="nb-l">Page colour <input type="range" min="0" max="4" step="1" value="2" aria-describedby="nb-out"></label><p class="nb-out" id="nb-out" aria-live="polite">#121417 page, #1C1F24 card. Room to step surfaces up.</p></div>`,
  c: `.nb{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px}
.nb-sc{--bg:#121417;--s1:#1C1F24;--tx:#E6E8EB;--tx2:#A0A6AE;width:min(100%,270px);padding:14px;border-radius:16px;background:var(--bg);border:1px solid #2a3158;transition:background-color .2s}
.nb-card{padding:12px 14px;border-radius:12px;background:var(--s1);transition:background-color .2s}
.nb-card .nb-k{font-size:11px;font-weight:600;color:var(--tx2)}
.nb-card .nb-v{font-size:22px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:var(--tx)}
.nb-card .nb-m{font-size:12px;color:var(--tx2)}
.nb-l{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink)}
.nb-l input{width:130px;accent-color:var(--a)}
.nb-out{min-height:2.6em;max-width:290px;font-size:12px;line-height:1.3;color:var(--mute);text-align:center}`,
  j: ({$})=>{const sc=$('.nb-sc'),r=$('input'),out=$('.nb-out');
    /* page, card one step up, what it means. Card = page lifted by the same step each time. */
    const steps=[['#000000','#16181C','Pure black: light text glares (17.1:1 for #E6E8EB, 21:1 for white) and nothing sits below the page, so depth only goes up.'],['#0B0C0E','#16181C','Almost black: better, still very hard next to bright content.'],['#121417','#1C1F24','#121417 page, #1C1F24 card. Room to step surfaces up.'],['#181B1F','#22262C','Also fine: a bit softer, a bit less contrast.'],['#202328','#2A2E35','Too light: reads as grey, and every lighter surface above it gets washed out.']];
    const set=()=>{const [bg,s1,t]=steps[r.value];sc.style.setProperty('--bg',bg);sc.style.setProperty('--s1',s1);out.textContent=t};r.oninput=set;set()},
});

ui('elevation-by-lightness', {
  h: `<div class="ev"><div class="ev-sc"><div class="ev-l ev-0"><span>0 page</span><code>#121417</code></div><div class="ev-l ev-1"><span>1 card</span><code>#1C1F24</code></div><div class="ev-l ev-2"><span>2 raised</span><code>#262A31</code></div><div class="ev-l ev-3"><span>3 sheet</span><code>#30353D</code></div></div><button type="button" class="ev-sw" data-demo aria-pressed="false">Show with shadows only</button></div>`,
  c: `.ev{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:8px}
.ev-sc{--s0:#121417;--s1:#1C1F24;--s2:#262A31;--s3:#30353D;--tx:#E6E8EB;--tx2:#A0A6AE;position:relative;width:min(100%,280px);height:150px;border-radius:14px;background:var(--s0)}
.ev-l{position:absolute;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:10px;transition:background-color .25s,box-shadow .25s}
.ev-sc .ev-0{inset:0;border-radius:14px;background:var(--s0);color:var(--tx2)}
.ev-sc .ev-1{left:18px;right:18px;top:30px;bottom:12px;background:var(--s1);color:var(--tx2)}
.ev-sc .ev-2{left:36px;right:36px;top:58px;bottom:24px;background:var(--s2);color:var(--tx2)}
.ev-sc .ev-3{left:60px;right:60px;top:86px;bottom:36px;background:var(--s3);color:var(--tx)}
.ev-l span{font-size:11px;font-weight:600}
.ev-l code{font:10px ui-monospace,SFMono-Regular,Menlo,monospace}
.ev-sc.before .ev-1,.ev-sc.before .ev-2,.ev-sc.before .ev-3{background:#121417;box-shadow:0 4px 12px rgb(0 0 0 / .5),0 12px 28px rgb(0 0 0 / .45)}
.ev-sc.before .ev-l code{visibility:hidden}`,
  j: ({$})=>{const sc=$('.ev-sc'),b=$('.ev-sw');b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);sc.classList.toggle('before',on);b.textContent=on?'Show with lighter surfaces':'Show with shadows only'}},
});

ui('soft-dark-text', {
  h: `<div class="st"><div class="st-sc"><ul class="st-list"><li><span class="st-t">Bloom Coffee</span><span class="st-m">Today, 9:12</span><span class="st-a">-$4.80</span></li><li><span class="st-t">Metro card</span><span class="st-m">Today, 8:03</span><span class="st-a">-$2.90</span></li><li><span class="st-t">Payroll</span><span class="st-m">Yesterday</span><span class="st-a">+$3,200.00</span></li></ul></div><button type="button" class="st-sw" data-demo aria-pressed="false">Show all pure white</button><p class="st-out" aria-live="polite">Titles #E6E8EB (13.5:1), details #A0A6AE (6.7:1)</p></div>`,
  c: `.st{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px}
.st-sc{--s1:#1C1F24;--tx:#E6E8EB;--tx2:#A0A6AE;--ok:#7FD8A6;width:min(100%,280px);padding:6px 12px;border-radius:14px;background:var(--s1)}
.st-list{list-style:none}
.st-list li{display:grid;grid-template-columns:1fr auto;column-gap:10px;padding:7px 0;border-bottom:1px solid #262A31}
.st-list li:last-child{border-bottom:0}
.st-sc .st-t{font-size:13px;font-weight:600;color:var(--tx)}
.st-sc .st-m{grid-row:2;font-size:11px;color:var(--tx2)}
.st-sc .st-a{grid-row:1/3;grid-column:2;align-self:center;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--tx)}
.st-sc .st-list li:last-child .st-a{color:var(--ok)}
.st-sc.before{background:#000000}
.st-sc.before .st-t,.st-sc.before .st-m,.st-sc.before .st-a{color:#FFFFFF;font-weight:700}
.st-sc.before .st-list li:last-child .st-a{color:#00FF66}
.st-out{min-height:1.3em;font-size:12px;color:var(--mute);text-align:center}`,
  j: ({$})=>{const sc=$('.st-sc'),b=$('.st-sw'),out=$('.st-out');b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);sc.classList.toggle('before',on);b.textContent=on?'Show soft text':'Show all pure white';out.textContent=on?'Everything #FFFFFF and bold: no order to read in, and it glares':'Titles #E6E8EB (13.5:1), details #A0A6AE (6.7:1)'}},
});

ui('desaturate-brand-dark', {
  h: `<div class="db"><div class="db-sc"><p class="db-k">Spending this week</p><div class="db-bars" aria-hidden="true"><i style="height:40%"></i><i style="height:65%"></i><i style="height:30%"></i><i class="db-hi" style="height:90%"></i><i style="height:50%"></i></div><p class="db-row"><button type="button" class="db-b">Send money</button><button type="button" class="db-a">See all</button></p></div><label class="db-l">Brand saturation <input type="range" min="25" max="76" step="1" value="45" aria-describedby="db-out"></label><p class="db-out" id="db-out" aria-live="polite"></p></div>`,
  c: `.db{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:8px}
.db-sc{--s1:#1C1F24;--tx:#E6E8EB;--tx2:#A0A6AE;--br:#8C9EFF;--on-br:#121417;--bar:#30353D;width:min(100%,270px);padding:10px 14px;border-radius:14px;background:var(--s1)}
.db-sc .db-k{font-size:11px;font-weight:600;color:var(--tx2)}
.db-bars{display:flex;align-items:flex-end;gap:8px;height:44px;margin:6px 0}
.db-bars i{flex:1;border-radius:4px 4px 2px 2px;background:var(--bar)}
.db-bars .db-hi{background:var(--br)}
.db-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.db-sc .db-b{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:var(--br);color:var(--on-br)}
.db-sc .db-a{padding:2px 0;border:0;background:none;font-size:12px;font-weight:600;color:var(--br);text-decoration:underline;text-underline-offset:3px}
.db-l{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink)}
.db-l input{width:130px;accent-color:var(--a)}
.db-out{min-height:2.6em;max-width:290px;font-size:12px;line-height:1.3;color:var(--mute);text-align:center}`,
  j: ({$})=>{const sc=$('.db-sc'),r=$('input'),out=$('.db-out');
    /* HSB with the reel's hue and full brightness: 45% gives #8C9EFF, 76% is about the light-theme brand #3D5AFE. */
    const H=230.9;const hsv=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5),f(3),f(1)]};
    const hex=c=>'#'+c.map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('').toUpperCase();
    const lum=c=>c.map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
    const cr=(a,b)=>{const[x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05)};
    const S1=[28,31,36].map(x=>x/255),DK=[18,20,23].map(x=>x/255),W=[1,1,1];
    const set=()=>{const c=hsv(H,r.value/100,1),onDark=cr(c,DK),onW=cr(c,W),link=cr(c,S1);
      sc.style.setProperty('--br',hex(c));sc.style.setProperty('--on-br',onW>=onDark?'#FFFFFF':'#121417');
      out.textContent=`${hex(c)}: link on card ${link.toFixed(1)}:1 ${link>=4.5?'(passes)':'(fails 4.5:1)'}, button label ${Math.max(onW,onDark).toFixed(1)}:1`+(r.value>=70?'. Vivid enough to vibrate on dark.':'')};
    r.oninput=set;set()},
});

/* From neu's "text colour is solved against the surface" (neu.beyondtheinnovation.com); own formula and demo. */
ui('solved-text-colour', {
  h: `<div class="cmp" role="group" aria-label="Compare" data-demo><button type="button" class="cmp-b" aria-pressed="false">Before</button><button type="button" class="cmp-b" aria-pressed="true">After</button></div>
<div class="st"><div class="st-card"><p class="st-n">Northwind Traders</p><p class="st-p">Your order leaves today.</p><span class="st-r" aria-live="off"></span></div>
<div class="st-c" data-demo><label>Colour<input type="range" class="st-h" min="0" max="360" value="265"></label><label>Lightness<input type="range" class="st-l" min="12" max="96" value="48"></label></div></div>`,
  c: `.cmp{position:absolute;top:8px;right:8px;z-index:5;display:flex;padding:2px;border-radius:999px;background:var(--card);border:1px solid var(--line)}.cmp-b{border:0;background:none;padding:3px 10px;border-radius:999px;font-size:11px;color:var(--mute)}.cmp-b[aria-pressed=true]{background:var(--a);color:#fff}
.st{display:grid;gap:14px;width:min(290px,90%);padding-top:32px}
/* --bg is the only input. Heading: black or white, whichever reads better. Body: solved to --want:1. */
.st-card{--bg:oklch(.48 .14 265);--want:5.5;position:relative;padding:15px 18px 14px;border-radius:18px;background:var(--bg);box-shadow:inset 0 0 0 1px rgb(255 255 255 / .16);
--dark:clamp(0,(y - .1791)*10000,1);
--Y:clamp(0,var(--dark)*((y + .05)/var(--want) - .05) + (1 - var(--dark))*((y + .05)*var(--want) - .05),1);
--best:color(from var(--bg) xyz-d65 calc((1 - (var(--dark)))*.9505) calc(1 - (var(--dark))) calc((1 - (var(--dark)))*1.089));
--tint:(1.3*(var(--Y))*(1 - (var(--Y))));
--soft:color(from var(--bg) xyz-d65 calc((var(--Y))*((1 - var(--tint))*.9505 + var(--tint)*x/max(y,.001))) calc(var(--Y)) calc((var(--Y))*((1 - var(--tint))*1.089 + var(--tint)*z/max(y,.001))))}
.st-n{font-size:21px;font-weight:700;letter-spacing:-.02em;color:var(--best)}
.st-p{margin-top:3px;font-size:14px;line-height:1.4;color:var(--soft)}
.st-r{display:inline-block;margin-top:9px;padding:2px 9px;border-radius:99px;border:1px solid var(--soft);font-size:12px;font-variant-numeric:tabular-nums;color:var(--soft)}
.before .st-n,.before .st-p,.before .st-r{color:#fff;border-color:#fff}
.st-c{display:grid;gap:7px;font-size:12px;color:var(--ink)}
.st-c label{display:grid;grid-template-columns:62px 1fr;align-items:center;gap:10px}
.st-c input{width:100%;height:20px;accent-color:#a89fff}`,
  j: ({ s, $, $$ }) => {
    const card = $('.st-card'), h = $('.st-h'), l = $('.st-l'), out = $('.st-r');
    /* demo only: the sliders, and a live reading of the real pixels */
    const cv = document.createElement('canvas'); cv.width = cv.height = 1;
    const g = cv.getContext && cv.getContext('2d', { willReadFrequently: true });
    const lum = (c) => { g.fillStyle = '#000'; g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0); };
    const read = () => { if (!g) return; const a = lum(getComputedStyle(card).backgroundColor), b = lum(getComputedStyle($('.st-p')).color), r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); out.textContent = `Contrast ${r.toFixed(1)}:1, ${r >= 4.5 ? 'passes' : 'fails'}`; };
    const set = () => { const L = l.value / 100; card.style.setProperty('--bg', `oklch(${L} ${(0.15 * Math.min(1, (1 - L) / 0.3, L / 0.35)).toFixed(3)} ${h.value})`); read(); };
    h.oninput = l.oninput = set; set();
    const c = $$('.cmp-b');
    c.forEach((b, i) => (b.onclick = () => { s.classList.toggle('before', i === 0); c.forEach((x) => x.setAttribute('aria-pressed', x === b)); read(); }));
  },
});
