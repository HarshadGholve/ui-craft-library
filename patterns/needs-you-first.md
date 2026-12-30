---
name: Start with what needs you
slug: needs-you-first
category: ai-tells
sources: https://ui-design-lab.vercel.app/en/knowledge/dashboard-hierarchy-and-alerts https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
idea: Open the home screen on the few things that wait for this person, each with its action, and put the totals underneath.
use: Home screens of business apps, admin panels, shop and school dashboards.
avoid: Screens whose job really is watching numbers (a trading desk, a control room). There the state comes first.
timing: Tick draws in 250ms; nothing else moves
a11y: After an action the button is gone, so focus moves to the next one, or to the heading when none is left. The heading holds the count, and a status message says it.
port: Build the list from real conditions (missing, late, below the limit), each with one action. Cap it at about five and link the rest. Say plainly when it is empty.
---

Code: `skills/ui-craft/code/needs-you-first.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('needs-you-first', ...)`. Do the three jobs.
Related: [A chart with a question](chart-with-a-question.md), [Empty state that teaches](teaching-empty-state.md), [Proof you can check](proof-you-can-check.md), [Banner blindness](banner-blindness.md).

## Why it reads as AI-made

Ask for a dashboard and you get four equal cards with a number and a green percentage. The row of stats is one of the most repeated patterns in the lists we read, because it fits any business and commits to nothing. Four numbers of the same size also hide the only question a busy person has: do I need to do something?

## Do

- Write each item as a thing, a reason and a verb.
- Keep one quiet line of totals for orientation.
- Celebrate zero: "Nothing needs you."

## Don't

- Don't show a trend arrow nobody acts on.
- Don't give every number the same size.

## How sure is this

Our reading. The dashboard guide we read puts overall health and key numbers first and problems second. We put the work first because this is for people who run something small, not people who monitor. The design, the words and the code here are our own.

## Sources

- UI Design Lab, Dashboard hierarchy and alerts: https://ui-design-lab.vercel.app/en/knowledge/dashboard-hierarchy-and-alerts
- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
- Developers Digest, AI design slop: 16 patterns: https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
