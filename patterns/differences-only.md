---
name: Highlight only the differences
slug: differences-only
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: A comparison table tints the rows that differ, and a Differences only switch hides the rows where every product matches.
use: Product, plan and spec comparisons with more than a few rows.
avoid: Hiding equal rows by default with no switch: people also want to confirm what is the same.
timing: Equal rows fold away in 300ms; switch thumb 200ms
a11y: Use a real button with role="switch" and aria-checked, and announce how many rows are shown in a status region. Keep header cells for the products.
port: Port only the After state: drop the data-demo switch. Work out equal rows from the data (a row differs when its values are not all the same), not by hand.
---

Code: `skills/ui-craft/code/differences-only.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('differences-only', ...)`
Related: [Toggle](toggle.md) for the switch.
