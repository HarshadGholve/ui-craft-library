---
name: Colour with a job
slug: colour-with-a-job
category: ai-tells
sources: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui https://adriankrebs.ch/blog/design-slop/
idea: Keep stripes, dots and bright chips for one meaning each, write the meaning next to them, and leave everything else neutral.
use: Order lists, task boards, status columns, notifications, calendars.
avoid: Category colours people chose themselves (calendar colours, labels). Those are a tool, but still need names.
timing: Grey check 250ms
a11y: Colour is never the only sign: the word is always there. Look at the screen in grey, which is what the demo's button does.
port: Define a short status list (ready, working, late, tomorrow), one style each, in one file. The left stripe belongs only to the status that needs action. Drop the grey button.
---

Code: `skills/ui-craft/code/colour-with-a-job.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('colour-with-a-job', ...)`. Find the late order in Before, then press See it in grey.
Related: [Start with what needs you](needs-you-first.md), [Von Restorff effect](von-restorff.md), [Contrast in every state](contrast-every-state.md), [Colour from the subject](colour-from-the-subject.md).

## Why it reads as AI-made

A coloured stripe down the left side of every card is one of the best-known tells. A designer quoted by Adrian Krebs calls coloured left borders "almost as reliable a sign of AI-generated design as em-dashes for text". Dots beside things that have no state are the same habit.

The harm is practical. When every row shouts in its own colour, the late order looks like all the others.

## Do

- Use one strong colour for "act now".
- Put the word in the chip.
- Take the colour away and see if the list still works.

## Don't

- Don't rotate through colours to make a list lively.
- Don't show a dot without a state behind it.

## How sure is this

The stripe is one designer's strong opinion, repeated by several lists, not a measured rate. A stripe with a meaning is fine. The design, the words and the code here are our own.

## Sources

- W3C, Understanding SC 1.4.1 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- The Fountain Institute, 7 signs a UI has been vibe coded: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui
- Adrian Krebs, Scoring Show HN submissions for AI design patterns (2026): https://adriankrebs.ch/blog/design-slop/
