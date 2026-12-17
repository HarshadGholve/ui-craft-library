---
name: Von Restorff effect
slug: von-restorff
category: principles
sources: https://www.instagram.com/reel/DgxygUcOb7F/
idea: The one thing that looks different is the one people notice and remember, so give only the main action the accent colour.
use: Primary buttons, the recommended plan on a pricing page, the one new or urgent item in a list.
avoid: Colouring every tag, row and button; when everything is loud, nothing stands out.
timing: Not an animation
a11y: Do not rely on colour alone: the standout item also differs in size, weight or position, and its text keeps 4.5:1 contrast.
---

Code: `skills/ui-craft/code/von-restorff.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('von-restorff', ...)`
Quick check: blur the screen (the demo's Squint test). The main action should still be the first thing you see.
Related: [Fitts's law](fitts-law.md) makes that same action big and easy to reach.
