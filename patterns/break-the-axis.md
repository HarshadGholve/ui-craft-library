---
name: Break the axis
slug: break-the-axis
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/
idea: Float the product dead centre over the giant headline, so image and type overlap instead of sitting side by side.
use: Hero sections with one hero product, object or portrait and a short display word.
avoid: When the overlap would hide the words people need to read, or on pages with many products.
timing: Not an animation
refs: https://www.nngroup.com/articles/good-visual-design/
a11y: Overlapped letters are decoration: keep the readable name and description as normal text nearby, and mark the giant word aria-hidden if it repeats them.
port: Stack the word and the product in one grid cell (or position the product absolutely), give the product a higher z-index and a grounded shadow. Use a cut-out image with a transparent background.
---

Code: `skills/ui-craft/code/break-the-axis.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('break-the-axis', ...)`

## Why it works

Generated heroes almost always use the same split: text on the left, image on the right. The first reel's second step breaks that axis by putting a product cut-out in the middle of the type. Depth comes from layering (word behind, object in front), and the eye lands on the product first, then reads the word around it. The caption sums up the reel: the real jump is a product cut-out dead centre over edge-to-edge display type with lots of empty space.

## Do

- Use a clean cut-out with a real shadow (see Studio light) so it sits in space, not on the page.
- Let only part of the word be covered, so it still reads.

## Don't

- Do not put a glow or a gradient blob behind the product instead of a shadow.
- Do not cover the call to action.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- NN/g: Good visual design, explained: https://www.nngroup.com/articles/good-visual-design/
