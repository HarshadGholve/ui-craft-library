---
name: Sequenced hero entrance
slug: sequenced-hero-entrance
category: editorial
sources: https://www.instagram.com/reel/Dg5ThLByVmU/
idea: Bring the hero in as a short, ordered sequence (headline first, then the line under it, the actions, then the product) instead of everything at once.
use: The first view of a landing page, a launch page or a portfolio intro: once per visit.
avoid: Content further down the page, repeat visits, and long sequences that keep people waiting to read.
timing: 600ms ease-out per item, 110ms apart (about 1s total)
refs: https://www.nngroup.com/articles/scroll-animations/ https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
a11y: Content must be in the page and readable without the animation: animate only from a class added by script, and skip it for prefers-reduced-motion.
port: Give each item --i (0, 1, 2...) and animate with animation-delay: calc(var(--i) * 110ms) and fill-mode both, only when the parent has the go class. Drop the Replay button (data-demo).
---

Code: `skills/ui-craft/code/sequenced-hero-entrance.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('sequenced-hero-entrance', ...)`

## Why it works

From the second reel's ninth tip: do not load everything at once; bring the headline in first to draw emphasis. The order of appearance is a reading order. When the headline lands first, it is read first.

Keep it short. NN/g found that text animated into view made people wait and felt like lag, so the whole sequence should finish in about a second and play once. Anthropic's frontend guidance recommends exactly this: one orchestrated page load with staggered reveals, rather than motion everywhere.

## Do

- Keep gaps around 80 to 150ms and the whole sequence near one second.
- Animate opacity and a small upward move; a light blur is optional.
- Play it once, on first load.

## Don't

- Do not trigger the same reveal on every section as people scroll.
- Do not hide content until JavaScript runs.

## Sources

- Reel: Charles Liu (charles.unemployed), "10 underrated tips to unslop your website", Dec 2026, https://www.instagram.com/reel/Dg5ThLByVmU/
- NN/g, Aurora Harley: Scroll-triggered text animations delay users (2017): https://www.nngroup.com/articles/scroll-animations/
- Anthropic cookbook: Prompting for frontend aesthetics: https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
