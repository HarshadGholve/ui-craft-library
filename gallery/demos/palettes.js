/* Palettes: colour sets with every text pairing checked. Each demo is a small screen in the
   palette, built only from pairs that pass (4.5:1 for text, 3:1 for icons), plus the palette's
   swatches. Tap a swatch to see its role and where it is safe. Original code; the colours come from
   a "most expensive colour palettes" carousel (figma.tutors), checked and adjusted here. */

ui('palette-quiet-neutral', {
  h: `<div class="pl"><div class="pl-ui"><i class="pl-bar"></i><p class="pl-k">SETTINGS</p><h3 class="pl-h">Clean. Premium.</h3><p class="pl-t">One accent, everything else grey.</p><p class="pl-row"><button type="button" class="pl-btn">Continue</button><span class="pl-chip">Pro</span></p></div><ul class="pl-sw" aria-label="Swatches"><li><button type="button" class="pl-b" aria-pressed="false" data-n="#F5F5F7 Background: text-safe with #1D1D1F (15.46:1)"><i style="background:#F5F5F7"></i><span>F5F5F7</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#1D1D1F Text: text-safe with white (16.83:1)"><i style="background:#1D1D1F"></i><span>1D1D1F</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#AAAAAA Hairlines, disabled: text-safe with #1D1D1F (7.24:1)"><i style="background:#AAAAAA"></i><span>AAAAAA</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#007AFF Accent: icons and large text only (best pair #1D1D1F, 4.19:1)"><i style="background:#007AFF"></i><span>007AFF</span></button></li></ul><p class="pl-out" aria-live="polite">Tap a swatch</p></div>`,
  c: `.pl{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:10px 14px;background:#F5F5F7;color:#1D1D1F}
.pl :focus-visible{outline-color:#1D1D1F}
.pl-ui{position:relative;padding:8px 12px 8px 16px;border-radius:12px;border:1px solid #AAAAAA}
.pl-bar{position:absolute;left:6px;top:8px;bottom:8px;width:3px;border-radius:2px;background:#007AFF}
.pl .pl-k{font-size:10px;font-weight:600;letter-spacing:.14em;color:#006BE0}
.pl .pl-h{font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:#1D1D1F}
.pl .pl-t{font-size:12px;color:#1D1D1F}
.pl-row{display:flex;align-items:center;gap:8px;margin-top:6px}
.pl .pl-btn{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:#0071ED;color:#FFFFFF}
.pl .pl-chip{padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;background:#1D1D1F;color:#F5F5F7}
.pl-sw{list-style:none;display:flex;gap:6px}
.pl .pl-b{display:grid;justify-items:center;gap:3px;padding:2px;border:0;border-radius:8px;background:none}
.pl-b i{width:34px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12)}
.pl-b[aria-pressed=true] i{box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12),0 0 0 2px #F5F5F7,0 0 0 4px #1D1D1F}
.pl .pl-b span{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:#1D1D1F}
.pl .pl-out{min-height:2.6em;font-size:11px;line-height:1.3;color:#1D1D1F}`,
  j: ({$,$$})=>{const out=$('.pl-out');$$('.pl-b').forEach(b=>b.onclick=()=>{$$('.pl-b').forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=b.dataset.n})},
});

ui('palette-plum-sunset', {
  h: `<div class="pl"><div class="pl-ui"><i class="pl-bar"></i><p class="pl-k">NEW DROP</p><h3 class="pl-h">Golden hour</h3><p class="pl-t">Warm, playful, still grown-up.</p><p class="pl-row"><button type="button" class="pl-btn">Shop now</button><span class="pl-chip">Limited</span></p></div><ul class="pl-sw" aria-label="Swatches"><li><button type="button" class="pl-b" aria-pressed="false" data-n="#4D3A4D Primary: text-safe with white (10.36:1)"><i style="background:#4D3A4D"></i><span>4D3A4D</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#BE5CA9 Secondary: icons and large text only (best pair white, 3.97:1)"><i style="background:#BE5CA9"></i><span>BE5CA9</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#D59CC5 Tertiary: text-safe with #4D3A4D (4.63:1)"><i style="background:#D59CC5"></i><span>D59CC5</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#EADADA Background: text-safe with #4D3A4D (7.66:1)"><i style="background:#EADADA"></i><span>EADADA</span></button></li></ul><p class="pl-out" aria-live="polite">Tap a swatch</p></div>`,
  c: `.pl{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:10px 14px;background:#EADADA;color:#4D3A4D}
.pl :focus-visible{outline-color:#4D3A4D}
.pl-ui{position:relative;padding:8px 12px 8px 16px;border-radius:12px;border:1px solid #D59CC5}
.pl-bar{position:absolute;left:6px;top:8px;bottom:8px;width:3px;border-radius:2px;background:#BE5CA9}
.pl .pl-k{font-size:10px;font-weight:600;letter-spacing:.14em;color:#9A3D86}
.pl .pl-h{font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:#4D3A4D}
.pl .pl-t{font-size:12px;color:#4D3A4D}
.pl-row{display:flex;align-items:center;gap:8px;margin-top:6px}
.pl .pl-btn{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:#4D3A4D;color:#EADADA}
.pl .pl-chip{padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;background:#D59CC5;color:#4D3A4D}
.pl-sw{list-style:none;display:flex;gap:6px}
.pl .pl-b{display:grid;justify-items:center;gap:3px;padding:2px;border:0;border-radius:8px;background:none}
.pl-b i{width:34px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12)}
.pl-b[aria-pressed=true] i{box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12),0 0 0 2px #EADADA,0 0 0 4px #4D3A4D}
.pl .pl-b span{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:#4D3A4D}
.pl .pl-out{min-height:2.6em;font-size:11px;line-height:1.3;color:#4D3A4D}`,
  j: ({$,$$})=>{const out=$('.pl-out');$$('.pl-b').forEach(b=>b.onclick=()=>{$$('.pl-b').forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=b.dataset.n})},
});

ui('palette-ocean-breeze', {
  h: `<div class="pl"><div class="pl-ui"><i class="pl-bar"></i><p class="pl-k">TRIP PLAN</p><h3 class="pl-h">Calm water</h3><p class="pl-t">Fresh blues with a mint lift.</p><p class="pl-row"><button type="button" class="pl-btn">Book trip</button><span class="pl-chip">3 nights</span></p></div><ul class="pl-sw" aria-label="Swatches"><li><button type="button" class="pl-b" aria-pressed="false" data-n="#0B3D91 Primary: text-safe with white (10.04:1)"><i style="background:#0B3D91"></i><span>0B3D91</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#3BA7F2 Secondary: icons and large text only (best pair #0B3D91, 3.82:1)"><i style="background:#3BA7F2"></i><span>3BA7F2</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#7FE7D6 Tertiary: text-safe with #0B3D91 (6.84:1)"><i style="background:#7FE7D6"></i><span>7FE7D6</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#E8F6FF Background: text-safe with #0B3D91 (9.12:1)"><i style="background:#E8F6FF"></i><span>E8F6FF</span></button></li></ul><p class="pl-out" aria-live="polite">Tap a swatch</p></div>`,
  c: `.pl{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:10px 14px;background:#E8F6FF;color:#0B3D91}
.pl :focus-visible{outline-color:#0B3D91}
.pl-ui{position:relative;padding:8px 12px 8px 16px;border-radius:12px;border:1px solid #3BA7F2}
.pl-bar{position:absolute;left:6px;top:8px;bottom:8px;width:3px;border-radius:2px;background:#3BA7F2}
.pl .pl-k{font-size:10px;font-weight:600;letter-spacing:.14em;color:#0C73BB}
.pl .pl-h{font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:#0B3D91}
.pl .pl-t{font-size:12px;color:#0B3D91}
.pl-row{display:flex;align-items:center;gap:8px;margin-top:6px}
.pl .pl-btn{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:#0B3D91;color:#FFFFFF}
.pl .pl-chip{padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;background:#7FE7D6;color:#0B3D91}
.pl-sw{list-style:none;display:flex;gap:6px}
.pl .pl-b{display:grid;justify-items:center;gap:3px;padding:2px;border:0;border-radius:8px;background:none}
.pl-b i{width:34px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12)}
.pl-b[aria-pressed=true] i{box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12),0 0 0 2px #E8F6FF,0 0 0 4px #0B3D91}
.pl .pl-b span{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:#0B3D91}
.pl .pl-out{min-height:2.6em;font-size:11px;line-height:1.3;color:#0B3D91}`,
  j: ({$,$$})=>{const out=$('.pl-out');$$('.pl-b').forEach(b=>b.onclick=()=>{$$('.pl-b').forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=b.dataset.n})},
});

ui('palette-earthy-minimal', {
  h: `<div class="pl"><div class="pl-ui"><i class="pl-bar"></i><p class="pl-k">STUDIO</p><h3 class="pl-h">Made by hand</h3><p class="pl-t">Forest, sage, sand and clay.</p><p class="pl-row"><button type="button" class="pl-btn">Book a visit</button><span class="pl-chip">Pune</span></p></div><ul class="pl-sw" aria-label="Swatches"><li><button type="button" class="pl-b" aria-pressed="false" data-n="#2E3A2F Primary: text-safe with white (11.92:1)"><i style="background:#2E3A2F"></i><span>2E3A2F</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#6B7F5B Secondary: icons and large text only (best pair white, 4.36:1)"><i style="background:#6B7F5B"></i><span>6B7F5B</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#D9C9B2 Tertiary: text-safe with #2E3A2F (7.35:1)"><i style="background:#D9C9B2"></i><span>D9C9B2</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#C96F4F Accent: icons and large text only (best pair white, 3.58:1)"><i style="background:#C96F4F"></i><span>C96F4F</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#F8F6EE Background: text-safe with #2E3A2F (11.01:1)"><i style="background:#F8F6EE"></i><span>F8F6EE</span></button></li></ul><p class="pl-out" aria-live="polite">Tap a swatch</p></div>`,
  c: `.pl{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:10px 14px;background:#F8F6EE;color:#2E3A2F}
.pl :focus-visible{outline-color:#2E3A2F}
.pl-ui{position:relative;padding:8px 12px 8px 16px;border-radius:12px;border:1px solid #D9C9B2}
.pl-bar{position:absolute;left:6px;top:8px;bottom:8px;width:3px;border-radius:2px;background:#C96F4F}
.pl .pl-k{font-size:10px;font-weight:600;letter-spacing:.14em;color:#637655}
.pl .pl-h{font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:#2E3A2F}
.pl .pl-t{font-size:12px;color:#2E3A2F}
.pl-row{display:flex;align-items:center;gap:8px;margin-top:6px}
.pl .pl-btn{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:#B95A39;color:#FFFFFF}
.pl .pl-chip{padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;background:#D9C9B2;color:#2E3A2F}
.pl-sw{list-style:none;display:flex;gap:6px}
.pl .pl-b{display:grid;justify-items:center;gap:3px;padding:2px;border:0;border-radius:8px;background:none}
.pl-b i{width:34px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12)}
.pl-b[aria-pressed=true] i{box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12),0 0 0 2px #F8F6EE,0 0 0 4px #2E3A2F}
.pl .pl-b span{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:#2E3A2F}
.pl .pl-out{min-height:2.6em;font-size:11px;line-height:1.3;color:#2E3A2F}`,
  j: ({$,$$})=>{const out=$('.pl-out');$$('.pl-b').forEach(b=>b.onclick=()=>{$$('.pl-b').forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=b.dataset.n})},
});

ui('palette-midnight-neon', {
  h: `<div class="pl"><div class="pl-ui"><i class="pl-bar"></i><p class="pl-k">AI AGENT</p><h3 class="pl-h">Ship faster</h3><p class="pl-t">Dark ideas, brighter products.</p><p class="pl-row"><button type="button" class="pl-btn">Start free</button><span class="pl-chip">Beta</span></p></div><ul class="pl-sw" aria-label="Swatches"><li><button type="button" class="pl-b" aria-pressed="false" data-n="#0F172A Primary: text-safe with white (17.85:1)"><i style="background:#0F172A"></i><span>0F172A</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#7C3AED Secondary: text-safe with white (5.70:1)"><i style="background:#7C3AED"></i><span>7C3AED</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#22D3EE Accent: text-safe with #0F172A (9.88:1)"><i style="background:#22D3EE"></i><span>22D3EE</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#A78BFA Tertiary: text-safe with #0F172A (6.56:1)"><i style="background:#A78BFA"></i><span>A78BFA</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#EDE9FE Background: text-safe with #0F172A (15.04:1)"><i style="background:#EDE9FE"></i><span>EDE9FE</span></button></li></ul><p class="pl-out" aria-live="polite">Tap a swatch</p></div>`,
  c: `.pl{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:10px 14px;background:#0F172A;color:#EDE9FE}
.pl :focus-visible{outline-color:#22D3EE}
.pl-ui{position:relative;padding:8px 12px 8px 16px;border-radius:12px;border:1px solid #7C3AED}
.pl-bar{position:absolute;left:6px;top:8px;bottom:8px;width:3px;border-radius:2px;background:#A78BFA}
.pl .pl-k{font-size:10px;font-weight:600;letter-spacing:.14em;color:#22D3EE}
.pl .pl-h{font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:#EDE9FE}
.pl .pl-t{font-size:12px;color:#EDE9FE}
.pl-row{display:flex;align-items:center;gap:8px;margin-top:6px}
.pl .pl-btn{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:#7C3AED;color:#FFFFFF}
.pl .pl-chip{padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;background:#22D3EE;color:#0F172A}
.pl-sw{list-style:none;display:flex;gap:6px}
.pl .pl-b{display:grid;justify-items:center;gap:3px;padding:2px;border:0;border-radius:8px;background:none}
.pl-b i{width:34px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12)}
.pl-b[aria-pressed=true] i{box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12),0 0 0 2px #0F172A,0 0 0 4px #EDE9FE}
.pl .pl-b span{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:#EDE9FE}
.pl .pl-out{min-height:2.6em;font-size:11px;line-height:1.3;color:#EDE9FE}`,
  j: ({$,$$})=>{const out=$('.pl-out');$$('.pl-b').forEach(b=>b.onclick=()=>{$$('.pl-b').forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=b.dataset.n})},
});

ui('palette-jewel-luxe', {
  h: `<div class="pl"><div class="pl-ui"><i class="pl-bar"></i><p class="pl-k">RESERVE</p><h3 class="pl-h">Private table</h3><p class="pl-t">Cream, bottle green, plum, gold.</p><p class="pl-row"><button type="button" class="pl-btn">Reserve</button><span class="pl-chip">Members</span></p></div><ul class="pl-sw" aria-label="Swatches"><li><button type="button" class="pl-b" aria-pressed="false" data-n="#B49560 Gold: text-safe with #242424 (5.48:1), sampled"><i style="background:#B49560"></i><span>B49560</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#E9E4D9 Cream: text-safe with #242424 (12.24:1), sampled"><i style="background:#E9E4D9"></i><span>E9E4D9</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#23312C Bottle green: text-safe with white (13.57:1), sampled"><i style="background:#23312C"></i><span>23312C</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#561F2E Plum: text-safe with white (12.87:1), sampled"><i style="background:#561F2E"></i><span>561F2E</span></button></li><li><button type="button" class="pl-b" aria-pressed="false" data-n="#242424 Charcoal: text-safe with white (15.52:1), sampled"><i style="background:#242424"></i><span>242424</span></button></li></ul><p class="pl-out" aria-live="polite">Tap a swatch</p></div>`,
  c: `.pl{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:10px 14px;background:#E9E4D9;color:#23312C}
.pl :focus-visible{outline-color:#23312C}
.pl-ui{position:relative;padding:8px 12px 8px 16px;border-radius:12px;border:1px solid #B49560}
.pl-bar{position:absolute;left:6px;top:8px;bottom:8px;width:3px;border-radius:2px;background:#B49560}
.pl .pl-k{font-size:10px;font-weight:600;letter-spacing:.14em;color:#561F2E}
.pl .pl-h{font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:#23312C}
.pl .pl-t{font-size:12px;color:#23312C}
.pl-row{display:flex;align-items:center;gap:8px;margin-top:6px}
.pl .pl-btn{padding:6px 12px;border:0;border-radius:8px;font-size:12px;font-weight:600;background:#561F2E;color:#E9E4D9}
.pl .pl-chip{padding:3px 9px;border-radius:999px;font-size:11px;font-weight:600;background:#242424;color:#B49560}
.pl-sw{list-style:none;display:flex;gap:6px}
.pl .pl-b{display:grid;justify-items:center;gap:3px;padding:2px;border:0;border-radius:8px;background:none}
.pl-b i{width:34px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12)}
.pl-b[aria-pressed=true] i{box-shadow:inset 0 0 0 1px rgb(0 0 0 / .12),0 0 0 2px #E9E4D9,0 0 0 4px #23312C}
.pl .pl-b span{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;color:#23312C}
.pl .pl-out{min-height:2.6em;font-size:11px;line-height:1.3;color:#23312C}`,
  j: ({$,$$})=>{const out=$('.pl-out');$$('.pl-b').forEach(b=>b.onclick=()=>{$$('.pl-b').forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=b.dataset.n})},
});
