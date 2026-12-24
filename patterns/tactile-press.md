---
name: Tactile press
slug: tactile-press
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Shrink a button very slightly while it is pressed, so a click feels like pushing something physical.
use: Buttons, cards and list rows that act on click, icon buttons, add to cart.
avoid: Text links, buttons pressed many times in a row (number pads, steppers), large surfaces where a scale looks like a wobble.
timing: scale(.96) on :active, 120ms ease-out back
refs: https://emilkowal.ski/ui/7-practical-animation-tips
a11y: Not a substitute for a visible focus style; keep both. The scale is small enough to be safe with reduced motion, but drop the transition there.
port: .btn{transition:transform .12s cubic-bezier(.22,1,.36,1)} .btn:active{transform:scale(.96)}. The tap counter is demo only.
---

Code: `skills/ui-craft/code/tactile-press.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('tactile-press', ...)`
Related: [Ripple tap](ripple-tap.md) and [Exaggerated feedback](exaggerated-feedback.md) are stronger press effects for special cases. [Raised or sunken](raised-or-sunken.md) is the soft UI version, where the key sinks.

## Why it works

A real button gives a little under your finger. Scaling to about 96 to 97% on press echoes that, and confirms the press at the very moment it happens, before the app has done anything else.

## Do

- Keep the scale between .95 and .98.
- Use :active so it follows the pointer exactly, with a fast return.
- For a key-like feel, make the two halves uneven: down in about 90ms, back up in about 240ms. Put the slow timing on the button and the fast one on `:active`. neu does this for its soft keys (100ms ease-in, 250ms ease-out).

## Don't

- Do not scale on hover; save it for the press.
- Do not combine it with a large bounce or overshoot on every button.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- neu, Theming (press and release timing): https://neu.beyondtheinnovation.com/theming
- Emil Kowalski: 7 practical animation tips (scale buttons on press): https://emilkowal.ski/ui/7-practical-animation-tips
