---
name: Toggle
slug: toggle
category: controls
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: Knob slides and squashes slightly as the track fills; while pressed or travelling it stretches wider, then settles round.
use: Settings that apply instantly.
avoid: The change needs a Save button (use a checkbox).
timing: 220ms, springy ease-out; stretch about 25% wider while pressed
a11y: Use role="switch" with aria-checked, or a native checkbox, with a visible label.
---

Code: `skills/ui-craft/code/toggle.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('toggle', ...)`
