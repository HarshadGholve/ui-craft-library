---
name: Bar chart grow
slug: bar-chart
category: signature
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: Bars rise from the baseline in turn.
use: First view of a chart.
avoid: Every data refresh.
timing: 500ms, 70ms stagger
a11y: Give the chart a text alternative (role="img" with a summary, or a data table). Animate on first view only.
---

Code: `skills/ui-craft/code/bar-chart.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('bar-chart', ...)`
Related: [Show the slow 5%](tail-latency.md) for a histogram that explains response times.
