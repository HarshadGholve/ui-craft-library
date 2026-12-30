---
name: Moving in arcs
slug: move-in-arcs
category: motion
sources: https://www.instagram.com/reel/DfphRvFBx54/ https://www.instagram.com/reel/Dhga_iNRW4_/
idea: Things travel along curves, not straight lines.
use: Add to cart, fly to favourites, drag and drop return.
avoid: Tiny moves where a curve cannot be seen.
timing: 600-700ms
refs: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path
a11y: The flying copy is decoration (aria-hidden). Announce the result in words, such as "Added to cart, 3 items". Under reduced motion skip the flight and change the count.
port: Two nested elements make the curve: the outer one moves sideways, the inner one up and down, each with its own easing. CSS offset-path with offset-distance does the same with one element when the path is fixed. Fly a small copy of the product picture, and update the count when it lands.
---

Code: `skills/ui-craft/code/move-in-arcs.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/motion.js`, block `ui('move-in-arcs', ...)`
Related: [Genie close](genie-close.md) for putting a whole card away.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ . Its shop sends each product to the cart in an arc.
- MDN: CSS motion path: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path
