---
name: Colour from the subject
slug: colour-from-the-subject
category: ai-tells
sources: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui https://capitalandcompute.net/md/fix-ai-slop-design.md
idea: Take the palette, the shape and the type from what the business touches every day, and be able to say where each colour comes from.
use: New brands, small business sites, portfolios, any project without a colour system.
avoid: A project that already has brand colours. Those win.
timing: Theme change 250 to 300ms
a11y: Check every pair after picking: the honey button has dark text, because white on it fails.
port: Write 4 to 6 named colours with their job and their origin into the design file before any screen exists. Map them to tokens. Choose one shape rule that comes from the same place.
---

Code: `skills/ui-craft/code/colour-from-the-subject.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('colour-from-the-subject', ...)`. Switch the business in After, then in Before.
Related: [New coat, same page](second-default.md), [Colour with a job](colour-with-a-job.md), the palettes group, [Contrast in every state](contrast-every-state.md).

## Why it reads as AI-made

Indigo became the machine's favourite by accident: it was the demo colour of a popular component kit, was copied into thousands of projects, and models learned it from there. A colour with no reason can be swapped for any other, which is why it looks borrowed.

Anthropic's guidance says to look in the subject's own world: its materials, its tools, its trade. A beekeeper has wax, honey and smoke. Nobody else gets that palette by default.

## Do

- List ten things on the workbench. Photograph three. Pick colours from those.
- Give each colour one job.
- Tint the greys towards the main colour.

## Don't

- Don't name colours after moods ("trust blue"). Name them after things.
- Don't start with a generator.

## How sure is this

The origin story of indigo is told by many writers and traced to a joking apology by Tailwind's maker in August 2025; we read it second hand. The design, the words and the code here are our own.

## Sources

- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- The Fountain Institute, 7 signs a UI has been vibe coded: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui
- Capital & Compute, Fix AI slop tell by tell (Sep 2026): https://capitalandcompute.net/md/fix-ai-slop-design.md
