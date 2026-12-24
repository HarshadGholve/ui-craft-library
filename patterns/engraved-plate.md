---
name: Engraved plate
slug: engraved-plate
category: soft-ui
sources: https://neu.beyondtheinnovation.com/theming
idea: Type and lines that look cut into the surface: a groove is a dark wall next to a lit one, and the letters are filled with paint, as on a machine plate, so they can be read.
use: Edition numbers, product names, serial plates, section dividers on a soft or metal surface.
avoid: Body text, labels people need while working, letters in the surface's own colour, more than one or two pieces per page.
timing: Not an animation
refs: https://engineerfix.com/how-to-fill-an-engraving-with-paint/ https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/forced-colors
a11y: The paint carries the contrast (the red is 4.9 to 6:1 on the plate), not the shadow. Keep it as real text. Forced colours drop the shadows and gradients, so set a system colour there.
port: The groove is one element 3px high with a two-stop gradient; use it in place of a 1px border. The letters are a gradient clipped to the text plus two drop-shadow filters, light on the far side and dark on the near side; keep the offsets close to 1px at any size. The cuts are drawn for light from the top left; if the page's --light is elsewhere, turn the offsets to match.
---

Code: `skills/ui-craft/code/engraved-plate.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/soft-ui.js`, block `ui('engraved-plate', ...)`
Related: [One-surface theme](one-surface-theme.md), [Monumental type](monumental-type.md), [Layered shadows](layered-shadows.md), [Studio light](studio-light-shadow.md).

## Why it works

A 1px grey line separates two things. A crease also says that they are made of the same material. neu draws its dividers this way, as a dark crease plus one lit edge, and has a matching shadow for display type.

Letters in the surface's own colour look lovely in a mock-up and are nearly invisible in use: in the demo's Before state they are about 1:1. Workshops have an answer for this: paint rubbed into the cuts, so faint grooves become clear lines. Doing the same here keeps the effect and gives the text real contrast.

## Do

- Keep the cut shallow. One pixel of light and one of shade are enough.
- Use heavy, large type. Thin strokes have no room for a wall and a floor.
- Repeat the groove for the main dividers and leave the small ones out.

## Don't

- Don't engrave buttons. Cut-in means "part of the plate", not "press me".
- Don't blur the edges; a soft cut reads as a smudge.

## Sources

- neu, Theming (`.neu-line`, `.neu-text-emboss`): https://neu.beyondtheinnovation.com/theming . Drawing and code here are our own.
- Engineer Fix: How to fill an engraving with paint: https://engineerfix.com/how-to-fill-an-engraving-with-paint/
- MDN: forced-colors: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/forced-colors
