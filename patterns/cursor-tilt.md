---
name: Cursor tilt
slug: cursor-tilt
category: editorial
sources: https://www.instagram.com/reel/Dg5ThLByVmU/
idea: The hero product mockup tilts gently in 3D toward the pointer, with its inner layers at different depths and a soft sheen following the cursor.
use: One hero mockup or product card on a desktop landing page.
avoid: Touch screens, lists of cards, anything people need to read or click precisely, and strong angles.
timing: Follows the pointer (80ms); returns over 500ms ease-out
refs: https://web.dev/articles/prefers-reduced-motion https://motion.dev/docs/3d-transforms
a11y: Turn it off for prefers-reduced-motion (tilt and parallax can cause dizziness) and for coarse pointers. Nothing should depend on it.
port: Parent gets perspective (about 700px); the card gets transform-style: preserve-3d and rotateX/rotateY from custom properties set on pointermove (max about 8deg). Lift inner layers with translateZ. Reset on pointerleave. Check matchMedia for reduced motion and pointer: fine first.
---

Code: `skills/ui-craft/code/cursor-tilt.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('cursor-tilt', ...)`

## Why it works

From the second reel's tenth and last tip: give the hero a 3D parallax effect with the cursor to make it feel complete. The dashboard mockup in the reel tilts as the pointer moves. Depth comes from two things: the card rotates a little, and its layers (header, numbers, chart) sit at different translateZ depths, so they shift against each other.

web.dev warns that parallax and zooming effects trigger dizziness and nausea for people with vestibular disorders, so this effect must respect prefers-reduced-motion. It is a pointer effect, so leave it out on touch.

## Do

- Keep the maximum angle small (6 to 10 degrees).
- Ease back to flat when the pointer leaves.
- Apply it to one hero object only.

## Don't

- Do not tilt every card in a grid.
- Do not run it on touch devices, where it fires on scroll.

## Sources

- Reel: Charles Liu (charles.unemployed), "10 underrated tips to unslop your website", Dec 2026, https://www.instagram.com/reel/Dg5ThLByVmU/
- web.dev, Thomas Steiner: prefers-reduced-motion, sometimes less movement is more: https://web.dev/articles/prefers-reduced-motion
- Motion: 3D transforms: https://motion.dev/docs/3d-transforms
