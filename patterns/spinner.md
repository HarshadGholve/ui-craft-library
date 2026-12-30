---
name: Spinner
slug: spinner
category: loading
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: An arc rotates.
use: Short waits of unknown length.
avoid: Waits over about 3 seconds.
timing: 800ms loop
a11y: Use role="status" with a text label such as "Loading".
---

Code: `skills/ui-craft/code/spinner.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('spinner', ...)`
Related: [Ring to check](ring-to-check.md) when the wait ends in a clear result.
