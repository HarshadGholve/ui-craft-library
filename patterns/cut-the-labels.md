---
name: Let the layout talk
slug: cut-the-labels
category: ai-tells
sources: https://daily.dev/blog/how-to-make-website-not-look-ai-generated/ https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
idea: Remove the labels and helper lines that only explain other text; let size, order and a clear value do that job.
use: Detail screens, tickets, cards, receipts, section headings on landing pages.
avoid: Form fields. An input always keeps its visible label. Also keep a label where the bare value is unclear (two dates, two amounts).
timing: Lines fold away in 320ms; instant with reduced motion
a11y: A value with no label must make sense when read aloud on its own. If it doesn't, keep the label, or use a description list and hide the term visually.
port: Write the value so that it explains itself ("Saturday 13 February, 19:30"), then delete the label. Drop the word counter.
---

Code: `skills/ui-craft/code/cut-the-labels.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('cut-the-labels', ...)`.
Related: [Say it plainly](plain-copy.md), [Labels above inputs](labels-above-inputs.md) (where labels must stay), [No boxes needed](unbox-it.md).

## Why it reads as AI-made

Generated screens explain themselves twice: a small label, a heading that repeats it, a sentence that repeats the heading, then a label on every value. This is the best-measured fix we found. In the 1,100-page test, one line in the project's instructions cut the signs of AI design by 32% on two Claude models: "Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining." It did almost nothing on two GPT models.

## Do

- Read the screen aloud. Delete whatever you say twice.
- Make the main value the heading.
- Add that one line to your CLAUDE.md if you build with Claude.

## Don't

- Don't put a tiny all-caps label above every heading.
- Don't remove labels from inputs.

## How sure is this

Measured, by one team, on five page types. The effect depends on the model. The design, the words and the code here are our own.

## Sources

- daily.dev, 18 design skills tested on 1,100 AI-built pages (Dec 17 2026, updated Dec 29): https://daily.dev/blog/how-to-make-website-not-look-ai-generated/
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
