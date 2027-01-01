---
name: No boxes needed
slug: unbox-it
category: ai-tells
sources: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
idea: Group with space, order and type; draw a box only around something people can pick up, press or move as one piece.
use: Detail pages, settings, recipes, reports, any screen where cards sit inside cards.
avoid: Boards, galleries and pick-one lists, where each card really is an object.
timing: Boxes fold in 280ms
a11y: Without boxes the headings carry the structure, so use real heading levels and lists.
port: Port level 0: the two gap sizes (about 6px inside a group, 18px between groups) and the heading styles. The slider is the test.
---

Code: `skills/ui-craft/code/unbox-it.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('unbox-it', ...)`. Drag the slider up to see it get worse.
Related: [One set of corners](three-radii.md), [Uniform connectedness](uniform-connectedness.md), [Alpha borders](alpha-borders.md), [Let the layout talk](cut-the-labels.md).

## Why it reads as AI-made

A generated component arrives in its own card, and gets put into a section that has its own card, on a page panel that is a card. Nobody chose three frames. Each one costs padding on both sides, so on a phone the content pays: four levels in the demo take 80 of 286 pixels.

## Do

- Make the gap between groups at least twice the gap inside them.
- Remove one box and look. If nothing got harder to read, keep it out.
- Keep the box on what is tappable as a whole.

## Don't

- Don't replace a box with a line everywhere. Try space first.
- Don't nest a card in a card.

## How sure is this

Named by nearly every list we read, but as opinion, not as a measured effect. The design, the words and the code here are our own.

## Sources

- The Fountain Institute, 7 signs a UI has been vibe coded: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui
- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
- Developers Digest, AI design slop: 16 patterns: https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
