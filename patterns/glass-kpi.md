---
name: Glass KPI card
slug: glass-kpi
category: signature
sources: https://www.instagram.com/reel/DffBnb2vlUn/
idea: A deep blue glass card with a live dot, big number and sparkline.
use: Dashboard headline metrics.
avoid: Light, print-like reports.
timing: 1.2s line draw
a11y: Keep the metric as plain text; the sparkline is decorative (aria-hidden) or gets a short summary.
port: The deep blue backdrop is the root background and is part of the look: give the card a dark surface behind it in light themes too. Build the sparkline path from real data. Keep the blinking Live dot only for data that really updates live.
---

Code: `skills/ui-craft/code/glass-kpi.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('glass-kpi', ...)`
