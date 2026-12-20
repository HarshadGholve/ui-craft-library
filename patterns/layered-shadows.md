---
name: Layered shadows
slug: layered-shadows
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/ https://www.instagram.com/reel/DgJsZRpztOv/
idea: Stack several soft shadows that double in offset and blur, each faint, instead of one big dark shadow.
use: Cards, popovers, menus, modals, floating buttons; anything that should feel lifted off the page.
avoid: Animating the stacked box-shadow on hover in long lists (it repaints); flat designs that use no elevation.
timing: Hover lift 200ms ease-out (demo)
refs: https://tobiasahlin.com/blog/layered-smooth-box-shadows/ https://www.joshwcomeau.com/css/designing-shadows/
a11y: Elevation is decoration: the card still needs a visible edge or contrast so it does not rely on the shadow alone.
port: box-shadow: 0 0 0 1px rgb(0 0 0 / .06), 0 1px 1px rgb(0 0 0 / .06), 0 4px 8px rgb(0 0 0 / .06), 0 16px 32px rgb(0 0 0 / .08). To animate the lift, fade a second shadow on a pseudo-element with opacity rather than transitioning box-shadow.
---

Code: `skills/ui-craft/code/layered-shadows.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('layered-shadows', ...)`
Related: [Alpha borders](alpha-borders.md) provides the 1px ring this stack starts with. [Studio light](studio-light-shadow.md) applies the same one-light rule to a hero product, with a contact shadow. In a dark theme, shadows barely show: use [Elevation by lightness](elevation-by-lightness.md) instead.

## Why it works

Real shadows are sharp and dark close to the object and soft and light further away. One box-shadow cannot do both, so it looks muddy. Several layers, each with double the offset and blur of the last and a low alpha, build that falloff.

## Do

- Keep each layer faint (about 4 to 12% alpha) and let the stack add up.
- Keep one light direction across the app: all shadows fall the same way.
- Tint shadows toward the background hue on coloured surfaces instead of pure black.

## Don't

- Do not use one large, dark, blurry shadow.
- Do not replace shadows with a coloured glow: the headphones audit reel lists the glow behind a hero as a sign of a generated page.
- Do not transition the full layered shadow on many items at once; animate opacity of a pre-made shadow instead.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Tobias Ahlin: Smoother and sharper shadows with layered box-shadows: https://tobiasahlin.com/blog/layered-smooth-box-shadows/
- Josh W. Comeau: Designing beautiful shadows in CSS: https://www.joshwcomeau.com/css/designing-shadows/
