---
name: Readable tables on mobile
slug: mobile-tables
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: On narrow screens each table row becomes a small card, and every value keeps its column label beside it.
use: Pricing, plans, orders, specs: tables with a few columns.
avoid: Shrinking the font or forcing a sideways scroll to read one row.
timing: None; layout switches at the breakpoint
a11y: Keep it a real table. Some browsers drop table semantics once rows are display:block, so add role="table", "row", "columnheader" and "cell" when you stack; take the labels from data-label so they match the headers.
port: Port only the After rules: drop the data-demo switch, the width slider and the .before rules. The demo uses a container query; a media query such as max-width 600px works the same for full-width tables.
---

Code: `skills/ui-craft/code/mobile-tables.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('mobile-tables', ...)`
Related: [Readable line length](readable-line-length.md). [Fit the space, not the screen](fit-the-container.md) for cards that live in narrow and wide places.
