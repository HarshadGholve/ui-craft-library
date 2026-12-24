---
name: Expanding search
slug: search-expand
category: controls
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: A search icon grows into a field and pushes the items next to it aside instead of covering them.
use: Search is secondary and space is tight.
avoid: Search is the main action.
timing: 320ms
a11y: The icon is a button labelled "Search" that moves focus into the field; Escape collapses it.
port: Animate the form width (or flex-basis) so neighbours in the same flex row move with it; keep the close (x) button inside the field once it is open.
---

Code: `skills/ui-craft/code/search-expand.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('search-expand', ...)`
Related: [Search as you type](search-as-you-type.md) for the results.
