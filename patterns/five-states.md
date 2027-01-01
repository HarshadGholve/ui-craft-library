---
name: Five states, one screen
slug: five-states
category: ai-tells
sources: https://blog.vibecoder.me/empty-states-loading-states-error-states https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://arxiv.org/pdf/2611.29822
idea: Design empty, loading, partly loaded, failed and no access next to the full screen, because the first version only ever shows the full one.
use: Every screen that loads something.
avoid: Static pages.
timing: State change 200ms fade; bones pulse slowly at 1.6s
a11y: The region is a polite live region with aria-busy while it loads. Skeleton rows are hidden, and one hidden sentence says what is loading. Each state has one clear button.
port: Make a component with a state for each of these and no way to render without choosing one. Keep the last good data and its time for the failed state. The chips are the test.
---

Code: `skills/ui-craft/code/five-states.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('five-states', ...)`. Press Partly in Before and look for the problem.
Related: [Skeleton loader](skeleton.md), [Empty state that teaches](teaching-empty-state.md), [One part down, the rest works](one-part-down.md), [Only the buttons you can use](role-aware-ui.md), [Time limit, then a way on](timeout-retry.md).

## Why it reads as AI-made

A prompt describes the working screen, so the working screen is what gets built. The rest falls back to "No data found", a spinner and "Something went wrong".

The dangerous one is Partly. In Before it looks perfect: two bookings, no warning. The website's bookings are missing and nobody knows.

## Do

- Say in the prompt: "show me this screen empty, loading, partly loaded, failed and without access".
- In a failure, say what you still know and when you knew it.
- Name a person or a next step for no access.

## Don't

- Don't show partial data as if it were complete.
- Don't show an error code to a waiter.

## How sure is this

The four usual states are in the cited guide. Partly and No access come from our own list. The design, the words and the code here are our own.

## Sources

- Vibecoder, Empty, loading and error states: https://blog.vibecoder.me/empty-states-loading-states-error-states
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Can Vibe Coding Produce Accessible Websites? (arXiv 2611.29822, Nov 2026): https://arxiv.org/pdf/2611.29822
