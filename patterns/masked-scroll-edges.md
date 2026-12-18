---
name: Masked scroll edges
slug: masked-scroll-edges
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Fade the edges of a sideways scrolling row with a CSS mask, so cut-off items hint that there is more to scroll.
use: Chip and filter rows, tab bars, horizontal carousels, logo strips, code blocks that scroll sideways.
avoid: Rows that fit on screen (no fade needed), and essential content that people must not miss; do not hide key items in a sideways scroller.
timing: Edge fades follow the scroll position (no timer)
refs: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/scrollability-affordance-hints https://www.nngroup.com/articles/horizontal-scrolling/ https://developer.mozilla.org/docs/Web/CSS/mask-image
a11y: Keep the scrollbar or arrows as the main cue. Items must stay reachable by keyboard; add scroll-padding-inline equal to the fade so focused items do not stop inside it.
port: Static version: mask-image: linear-gradient(90deg, #0000, #000 15%, #000 85%, #0000). Smart version (in the code file): fade an edge only while there is more content on that side, using the scroll position. Without that, the first item starts half faded.
---

Code: `skills/ui-craft/code/masked-scroll-edges.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('masked-scroll-edges', ...)`
Related: [Law of closure](closure.md) explains why a cut-off item is the cue; [Preserve scroll position](preserve-scroll.md) keeps the row where people left it.

## Why it works

A hard cut at the screen edge looks like the end of the content. A soft fade over the last item says "there is more this way". A mask fades the content itself, so it works over any background, which a white gradient overlay cannot.

## Do

- Fade only the side that has more content; remove the fade when the row is at its start or end.
- Use a mask, not a coloured overlay, so it works on images and tinted backgrounds.
- Let a partly visible item show at the edge, which is itself a strong cue.

## Don't

- Do not fade both sides when the row is scrolled to the start.
- Do not hide the scrollbar and rely on the fade alone without enough contrast.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Chrome for Developers: Scrollability affordance hints: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/scrollability-affordance-hints
- Nielsen Norman Group: Horizontal scrolling: https://www.nngroup.com/articles/horizontal-scrolling/
- MDN: mask-image: https://developer.mozilla.org/docs/Web/CSS/mask-image
