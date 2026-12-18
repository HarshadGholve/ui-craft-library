---
name: Concentric radius
slug: concentric-radius
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: A rounded box inside a rounded box gets a smaller radius: inner radius = outer radius minus the padding between them.
use: Cards with an inner image or panel, buttons inside pill inputs, segmented controls, app icons, nested surfaces.
avoid: Using one radius token for every level of nesting; it makes the inner corners look fat and the gap uneven.
timing: Not an animation
refs: https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/ https://jakub.kr/work/concentric-border-radius
a11y: Purely visual.
port: Set --outer-r and --pad on the parent and give the child border-radius: max(0px, calc(var(--outer-r) - var(--pad))). The radius slider is demo only.
---

Code: `skills/ui-craft/code/concentric-radius.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('concentric-radius', ...)`

## Why it works

Two corners look parallel only when they share a centre point. With the same radius inside and out, the gap at the corner is wider than along the edges, which reads as slightly off even when people cannot say why.

## Do

- Derive the inner radius from the outer one with calc, so changing the padding keeps them in step.
- Clamp at zero: when the padding is larger than the outer radius, the inner corner should be square.

## Don't

- Do not give nested surfaces the same radius.
- Do not hand-tune each nested radius as a separate token if one formula can do it.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Cloud Four: The math behind nesting rounded corners: https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/
- Jakub Krehel: Details that make interfaces feel better: https://jakub.kr/work/concentric-border-radius
