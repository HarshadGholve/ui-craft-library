---
name: One set of corners
slug: three-radii
category: ai-tells
sources: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns https://www.dixi.agency/blog/why-ai-websites-look-the-same https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
idea: Pick three corner sizes and one spacing step for the whole product, and give each size a job.
use: Design tokens, component libraries, any app built screen by screen with an assistant.
avoid: Making every corner the same. One radius on everything is a tell too.
timing: Not an animation
a11y: Corner size is not information: don't use it as the only sign of a state.
port: Tokens: small 8px (buttons, inputs, chips), medium 16px (inner panels), large 24px (cards, sheets), and gaps in steps of 8 (4 for tight spots). Lint for any other value. The size badges are a check.
---

Code: `skills/ui-craft/code/three-radii.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('three-radii', ...)`. Show the sizes in both states.
Related: [Concentric radius](concentric-radius.md) for a corner inside a corner, [No boxes needed](unbox-it.md), [Layered shadows](layered-shadows.md).

## Why it reads as AI-made

Each part was generated in its own answer, so each brought its own numbers: 20 on the card, 9 on the picture, a pill, a 6, a 14, a 4. No single one is wrong. Together they say that nobody looked at the whole.

The opposite is on the lists as well: one radius and one soft shadow on everything. So it is a scale you want, not a constant.

## Do

- Give each size a job and write it down.
- Read the values from the page when you review; eyes adjust to 14 next to 16.
- Tell the assistant to use the tokens and to ask before adding a value.

## Don't

- Don't add a fourth size for one component.
- Don't mix pills and square corners in one row without a reason.

## How sure is this

The values 8, 16 and 24 are our choice. What matters is that there are few and that they are used. The design, the words and the code here are our own.

## Sources

- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
- DIXI, Why AI websites all look the same: 2026 data and fix: https://www.dixi.agency/blog/why-ai-websites-look-the-same
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
