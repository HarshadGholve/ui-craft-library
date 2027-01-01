---
name: A chart with a question
slug: chart-with-a-question
category: ai-tells
sources: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns https://ui-design-lab.vercel.app/en/knowledge/dashboard-hierarchy-and-alerts
idea: Put the question above the chart and the answer under it, draw only what answers it, and leave out charts that change no decision.
use: Dashboards, weekly reports, client summaries.
avoid: A single number that needs no history. Write the number.
timing: Selection is instant; no drawing animation on return visits
a11y: Every bar is a button whose name says the whole sentence. The answer is in text, so the chart is never the only source. The dashed line has its own label.
port: Write the question first. Mark the limit (stock, budget, capacity) as a line, and colour only what crosses it. Calculate the answer sentence from the same data. In the demo 1.6px stands for one loaf in both the script and the CSS: change them together.
---

Code: `skills/ui-craft/code/chart-with-a-question.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('chart-with-a-question', ...)`. Tap a day.
Related: [Mark the day you changed it](mark-the-change.md), [Start with what needs you](needs-you-first.md), [Bar chart grow](bar-chart.md), [Show the slow 5%](tail-latency.md), [Tabular numbers](tabular-numbers.md).

## Why it reads as AI-made

Tiny lines in every card look like analysis. They have no axis, no limit and no question, so they can't be wrong, and nobody can use them. Impeccable lists decorative sparklines among its tells for that reason.

## Do

- Ask: what will someone do differently after seeing this?
- Name the days, people or things in the answer.
- Sort by time only when time matters.

## Don't

- Don't add a chart because dashboards have charts.
- Don't use nine slices of a pie.

## How sure is this

A design judgement, not a measured result. The bakery and its numbers are invented. The design, the words and the code here are our own.

## Sources

- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
- UI Design Lab, Dashboard hierarchy and alerts: https://ui-design-lab.vercel.app/en/knowledge/dashboard-hierarchy-and-alerts
