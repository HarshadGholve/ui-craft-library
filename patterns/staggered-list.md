---
name: Staggered list cascade
slug: staggered-list
category: lists
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/ https://www.instagram.com/reel/Dhga_iNRW4_/
idea: When a list appears, rows come in one after another a few tens of milliseconds apart, in reading order, so the eye is led down the list instead of hit by a block.
use: The first load of a feed, a search result list, a menu or a set of cards; filtering that swaps the whole list.
avoid: Long lists (stagger only the first visible rows), lists that refresh often, and delays so long that people wait for the last row.
timing: Each row 260ms ease-out from 8px below; 50ms between rows (Material uses 20ms or less for dense lists); cap the delay after about 8 rows so the whole list lands within about 0.6s.
refs: https://m1.material.io/motion/choreography.html https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/dynamic-sibling-animations https://motion.dev/docs/stagger
a11y: The list is usable at once (rows are only faded and moved, never hidden from screen readers). Under reduced motion turn the stagger off or show a single quick fade.
port: animation-delay: calc(min(sibling-index() - 1, 8) * 50ms) where sibling-index() is supported (feature-detect with @supports and a literal time), otherwise set --i on each row and use calc(min(var(--i), 8) * 50ms). Use fill mode both so rows wait hidden. Replay is demo only.
---

Code: `skills/ui-craft/code/staggered-list.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('staggered-list', ...)`
Related: [Sequenced hero entrance](sequenced-hero-entrance.md) for a page's first view, [Follow through](follow-through.md), [Speed dial](speed-dial.md) for the same timing on a plus button.

## Why it works

The reel's thirteenth effect: "Staggered List Cascade. Rows enter with a crisp 50ms directional offset delay." Material's motion choreography guidance says lists should enter with a slight stagger along one clear path (top to bottom, left to right in grids), because everything appearing at once gives the eye nowhere to start. It also warns to keep it quick: each item should start soon after the one before, without waiting for it to finish.

Chrome's current guide shows the modern CSS way to do it with sibling-index(), and marks turning it off under reduced motion as a must.

## Do

- Keep one direction and one short gap.
- Cap the delay so long lists don't take seconds to appear.
- Stagger only on first appearance, not on every update.

## Don't

- Do not hide content until the animation ends for assistive tech.
- Do not stagger rows that are already on screen when one row changes.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ (buttons appear "one after another instead of all at once")
- Material Design (v1), motion choreography: https://m1.material.io/motion/choreography.html
- Chrome for Developers, Creating a stagger animation (sibling-index): https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/dynamic-sibling-animations
- Motion, stagger: https://motion.dev/docs/stagger
