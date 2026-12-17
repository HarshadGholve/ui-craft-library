---
name: Optical centering
slug: optical-centering
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Centre shapes by how they look, not by their box: nudge a play triangle toward its point so it sits in the middle of the circle.
use: Play buttons, arrows and chevrons in round buttons, icon plus text buttons, asymmetric logos in a frame.
avoid: Symmetric icons (plus, close, dots), which are already centred; icon sets that already include the offset.
timing: Not an animation
refs: https://jakub.kr/components/optical-alignment https://medium.com/tab-design/alignment-of-a-play-icon-6ac66b907290
a11y: Give the icon-only button an accessible name (aria-label="Play"); the icon itself is aria-hidden.
port: Shift the asymmetric icon a small amount toward its pointed side (about 8 to 15% of the icon width; the reel uses translateX(15%)). Better still, fix the offset inside the SVG so no extra CSS is needed.
---

Code: `skills/ui-craft/code/optical-centering.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('optical-centering', ...)`

## Why it works

A triangle's bounding box is centred, but most of its visual weight sits on its flat side, so a perfectly centred play icon looks pushed left. The eye judges the centre of mass, not the box.

## Do

- Move the icon toward its point until it looks centred, then check at the real size.
- For a button with an icon and a label, use slightly less padding on the icon side.
- Prefer adjusting the SVG artwork once over adding offsets everywhere.

## Don't

- Do not apply the nudge to an icon set that already does it; you will over-correct.
- Do not trust the numbers alone: optical tweaks are judged by eye.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Jakub Krehel: Optical alignment: https://jakub.kr/components/optical-alignment
- Tab Design: Alignment of a play icon (fit a circle through the three points, centre that circle): https://medium.com/tab-design/alignment-of-a-play-icon-6ac66b907290
