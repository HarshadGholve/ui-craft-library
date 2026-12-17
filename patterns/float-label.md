---
name: Floating label
slug: float-label
category: controls
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: The placeholder rises into a label on focus.
use: Compact forms.
avoid: Fields that need long help text.
timing: 180ms
a11y: Keep a real <label for>, not only a placeholder; the floating text is that label.
port: The 220px width is demo staging: let the field fill its container.
---

Code: `skills/ui-craft/code/float-label.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('float-label', ...)`
Related: [Labels above inputs](labels-above-inputs.md) is the safer default for forms people edit.
