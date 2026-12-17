---
name: Corner-pinned specs
slug: corner-pinned-specs
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/
idea: Use a strict grid, leave most of the frame empty, and pin the few real specs to its corners.
use: Product and portfolio heroes, posters, spec sheets, launch pages.
avoid: Dense dashboards or pages where people must compare many values side by side.
timing: Not an animation
refs: https://www.nngroup.com/articles/good-visual-design/ https://www.nngroup.com/articles/image-focused-design/
a11y: Keep specs as real text in a sensible reading order (a description list works), not as image text. The corner positions are visual only.
port: Absolutely position four small blocks inside the hero (top-left, top-right, bottom-left, bottom-right) with tabular numbers. The faint column lines are a gallery guide (data-demo).
---

Code: `skills/ui-craft/code/corner-pinned-specs.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('corner-pinned-specs', ...)`

## Why it works

The first reel's fourth step: a Swiss grid with about 60% empty space, and real specs pinned to the corners. International Typographic Style posters work this way: a strict grid, a lot of space, and small precise text at the edges. Empty space makes the centre important, and specs at the corners read as confident facts rather than marketing.

Compare the usual generated version: the same facts squeezed into coloured pills under the product. Same information, much louder, much cheaper.

## Do

- Use real, specific numbers (battery hours, weight, price) with tabular figures.
- Keep labels tiny and muted, values slightly larger.
- Let at least half of the frame stay empty.

## Don't

- Do not wrap each spec in a badge or pill.
- Do not fill the corners with slogans; they are for facts.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- NN/g: Good visual design, explained: https://www.nngroup.com/articles/good-visual-design/
- NN/g, Kathryn Whitenton: Image-focused design, is bigger better? (2014): https://www.nngroup.com/articles/image-focused-design/
