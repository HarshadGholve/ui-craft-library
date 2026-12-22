---
name: Accordion
slug: accordion
category: lists
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: The panel height opens smoothly and the chevron turns; the text fades in just after the height starts, and on close the text fades out first, so letters are never clipped by the moving edge.
use: FAQs and optional detail.
avoid: Content everyone needs.
timing: Height 300ms; text fades in 200ms after a 140ms delay; on close text fades in 100ms, then the height closes
a11y: Use a button with aria-expanded and aria-controls for each header; the panel stays in the tab order only when open.
---

Code: `skills/ui-craft/code/accordion.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('accordion', ...)`
