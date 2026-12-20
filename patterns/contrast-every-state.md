---
name: Contrast in every state
slug: contrast-every-state
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: Placeholder, hover and disabled states get checked for contrast too, not just the resting button.
use: Design systems, themes, any new colour token.
avoid: Pale placeholders, hover colours lighter than the base, and disabled text you can't read.
timing: Hover background 150ms
a11y: Aim for 4.5:1 for text in every state (placeholder and hover included) and 3:1 for focus rings and borders; disabled text is exempt in WCAG, but keep it legible (the demo aims for 3:1).
port: Port only the After colours: drop the data-demo switch and the contrast badges (they are a gallery check). Map the palette to the project's tokens and check them with a contrast tool.
---

Code: `skills/ui-craft/code/contrast-every-state.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('contrast-every-state', ...)`
Related: [Explain disabled buttons](explain-disabled.md). The palette cards (category palettes) list which pairs in each palette pass.
