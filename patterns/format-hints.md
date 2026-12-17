---
name: Show format hints upfront
slug: format-hints
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: A hint under the label shows the expected format before typing, and the field adds the slashes as digits go in.
use: Dates, phone numbers, card expiry, postcodes, IDs.
avoid: Format only in a placeholder (it vanishes) or only in the error after submit.
timing: None; the hint is static and formatting happens as you type
a11y: Tie the hint and the error to the input with aria-describedby; use inputmode="numeric" for digits and explain the actual problem on error.
port: Port only the After state: drop the data-demo switch and the generic Before message. Only auto-format when the caret is at the end, so editing the middle still works; use the locale's own date order.
---

Code: `skills/ui-craft/code/format-hints.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('format-hints', ...)`
Related: [Labels above inputs](labels-above-inputs.md), [Errors explain the fix](errors-explain-fix.md).
