---
name: Sliding tab switch
slug: tab-switch
category: controls
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: A pill slides under the active tab, and the content slides in from the side of the tab you moved to (right for a later tab, left for an earlier one).
use: 2 to 4 views of the same data.
avoid: Tabs that navigate to very different pages.
timing: Pill 280ms ease-out; content 260ms, 24px offset plus fade
a11y: Use role="tablist", "tab" and "tabpanel" with aria-selected and arrow-key movement.
---

Code: `skills/ui-craft/code/tab-switch.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('tab-switch', ...)`
