---
name: Say it where it happened
slug: say-it-in-place
category: ai-tells
sources: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
idea: Show the result on the thing that changed, and keep toasts for news from somewhere else.
use: Checklists, tables, settings, any row with an action.
avoid: Work that finishes later or on another screen, and undo after something disappears. A toast is right there.
timing: Tick 240ms, row colour 200ms
a11y: The button keeps its place and its focus, and aria-pressed tells the new state. The count is visible text. No extra announcement is needed for a state the button already reports.
port: Update the row first, then the server, and put the row back with a reason if it fails. Remove success toasts for anything visible on screen.
---

Code: `skills/ui-craft/code/say-it-in-place.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('say-it-in-place', ...)`. Pack all four in Before, then in After.
Related: [Toast stack](toast-stack.md), [Undo, don't confirm](undo-not-confirm.md), [Like now, sync later](optimistic-like.md), [Pulse to confirm](pulse-confirm.md), [Autosave status](autosave-status.md).

## Why it reads as AI-made

"Success! Item updated successfully." is the easiest feedback to generate: one function, called after everything. It says the same thing each time, covers what you were working on, and disappears before you know which row it meant.

## Do

- Let the row change its look and its words.
- Show progress where the total already is ("3 of 4").
- Use a toast for an undo, or for a job that ends in the background.

## Don't

- Don't confirm what people can see.
- Don't say "successfully".

## How sure is this

A design judgement. We found no study that counts toasts. The design, the words and the code here are our own.

## Sources

- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
