---
name: Nothing hides behind hover
slug: nothing-behind-hover
category: ai-tells
sources: https://web.dev/learn/design/interaction.md https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md https://arxiv.org/pdf/2611.29822
idea: Make every action visible or one tap away without a mouse, at finger size, and use hover only to add polish.
use: List rows, cards, tables, galleries, players.
avoid: Removing hover for mouse users. It is welcome as an extra.
timing: Hover 150ms
a11y: Row actions sit behind a 44px button with a full name ("Actions for Boat timetable") and aria-expanded, and keyboard focus shows them too.
port: Style hover inside @media (hover: hover), make targets bigger inside @media (pointer: coarse), and keep the actions in the page either way. The Mouse and Finger switch is the test.
---

Code: `skills/ui-craft/code/nothing-behind-hover.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('nothing-behind-hover', ...)`. Switch between Mouse and Finger in both states.
Related: [Bigger hit areas](bigger-hit-areas.md), [Swipe actions](swipe-actions.md), [Fitts's law](fitts-law.md), [Main button in one spot](sticky-primary-action.md).

## Why it reads as AI-made

Screens are generated and checked in a desktop browser, so small links that appear on hover look tidy. On a phone they don't exist. web.dev says it directly: don't use hover to hide important information or an important interface element. In a study of 90 AI-built websites, small targets were flagged on 13, all of them meal planners.

## Do

- Use the app for a day with one thumb.
- Give the press its own look, since hover never comes.
- Keep quiet actions quiet with colour, not with absence.

## Don't

- Don't rely on long-press as the only way.
- Don't show a tooltip with text people need.

## How sure is this

The guidance is standard. The 13 of 90 comes from automated checks on three kinds of app. The design, the words and the code here are our own.

## Sources

- web.dev, Learn design: interaction: https://web.dev/learn/design/interaction.md
- Emil Kowalski, animation standards: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
- Can Vibe Coding Produce Accessible Websites? (arXiv 2611.29822, Nov 2026): https://arxiv.org/pdf/2611.29822
