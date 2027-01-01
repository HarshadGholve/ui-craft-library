---
name: Show it working
slug: show-it-working
category: ai-tells
sources: https://adriankrebs.ch/blog/design-slop/ https://www.dixi.agency/blog/why-ai-websites-look-the-same https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
idea: Replace the row of three promise cards with one small working piece of the product that people can move.
use: Landing pages for tools, calculators, planners, editors, APIs, courses.
avoid: Products that need an account or a long setup to make sense. Show a real screen with real content there.
timing: Posts rise in 220ms
a11y: The control is a real range input with a label, and the result is text in a status region. The picture is hidden from screen readers because the text says it.
port: Port the idea: one input, one result, the real calculation. Keep it light, with no sign-up. Leave a sensible starting value so that it says something before anyone touches it.
---

Code: `skills/ui-craft/code/show-it-working.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('show-it-working', ...)`. Drag the slider.
Related: [Product in the hero](product-in-hero.md), [The swap test](swap-test.md), [Proof you can check](proof-you-can-check.md), [Range slider with bubble](range-slider.md).

## Why it reads as AI-made

Fast, Simple, Powerful, each with an icon in a gradient square. Three cards need no knowledge of the product, so every generated page has them. A pattern count on about 500 launch pages, quoted by DIXI, found a templated feature grid on 20% and gradient text or heroes on 28%.

## Do

- Ask what a person would try first in a shop, and let them try that.
- Use the real sum, not a fake animation of it.
- Keep the other two promises for a sentence each, if they are true.

## Don't

- Don't autoplay a tour.
- Don't put a gradient tile above every heading.

## How sure is this

The percentages come from launch pages on one site. The fence sum (a post every 1.8 m, two rails) is our example, not building advice. The design, the words and the code here are our own.

## Sources

- Adrian Krebs, Scoring Show HN submissions for AI design patterns (2026): https://adriankrebs.ch/blog/design-slop/
- DIXI, Why AI websites all look the same: 2026 data and fix: https://www.dixi.agency/blog/why-ai-websites-look-the-same
- Developers Digest, AI design slop: 16 patterns: https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
