---
name: Glass KPI card
slug: glass-kpi
category: signature
sources: https://www.instagram.com/reel/DffBnb2vlUn/ https://www.instagram.com/reel/DgJsZRpztOv/
idea: A deep blue glass card with a live dot, big number and sparkline.
use: Dashboard headline metrics.
avoid: Light, print-like reports.
timing: 1.2s line draw
a11y: Keep the metric as plain text; the sparkline is decorative (aria-hidden) or gets a short summary.
port: The deep blue backdrop is the root background and is part of the look: give the card a dark surface behind it in light themes too. Build the sparkline path from real data. Keep the blinking Live dot only for data that really updates live.
refs: https://www.nngroup.com/articles/glassmorphism/
---

Code: `skills/ui-craft/code/glass-kpi.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('glass-kpi', ...)`

## Using glass well

Glass is strongest as the exception. The headphones audit reel keeps exactly one frosted element in its premium version (a control dock, see [Glass dock](glass-dock.md)), and lists a pulsing live dot as a sign of a generated page when the data is not really live. NN/g's guidance: keep text legible on the glass, blur more over busy backgrounds, use it sparingly, and offer a solid fallback.

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this", Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- NN/g, Megan Brown: Glassmorphism, definition and best practices (2024): https://www.nngroup.com/articles/glassmorphism/
