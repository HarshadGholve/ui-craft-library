---
name: Visible keyboard focus
slug: visible-focus
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: Every link, field and button shows a clear ring when reached with the keyboard.
use: Every interactive element on every page.
avoid: outline:none with nothing to replace it, and rings that only show on mouse focus.
timing: Ring offset 150ms
a11y: Style :focus-visible with at least 3:1 contrast against the background and a 2px or thicker ring; never remove the outline without a replacement.
port: Port only the After state: drop the data-demo switch, the Tab button and the .demo-ring class (it only fakes keyboard focus for the gallery).
---

Code: `skills/ui-craft/code/visible-focus.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('visible-focus', ...)`
Related: [Obvious selected states](obvious-selection.md). [Real buttons](real-buttons.md): a ring needs something that can take focus.
