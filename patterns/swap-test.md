---
name: The swap test
slug: swap-test
category: ai-tells
sources: https://kopfundstift.de/ki-slop/ https://www.dixi.agency/blog/why-ai-websites-look-the-same https://arxiv.org/pdf/2603.13036
idea: Read your headline with another company's name above it: if it still works, it says nothing about you, so rewrite it until only you could say it.
use: Heroes, taglines, about pages, app store text, the first line of a pitch.
avoid: Product screens where plain, expected words are right (a Save button should be the same everywhere).
timing: Name swap 350ms; the test itself takes ten seconds
a11y: The headline is real text in one heading, not split into animated letters. The demo's verdict is a polite status message.
port: There is nothing to port except the After copy style: a thing you do, for whom, and a detail that can be checked. The Swap button, the stamp and the tilt are the test, not the page.
---

Code: `skills/ui-craft/code/swap-test.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('swap-test', ...)`. Swap the company a few times in Before, then in After.
Related: [Say it plainly](plain-copy.md), [Proof you can check](proof-you-can-check.md), [New coat, same page](second-default.md), [AI design tells](ai-design-tells.md).

## Why it reads as AI-made

One designer gave the same prompt, for an invented bathroom firm, to five AI builders. Four of the five wrote the same headline, "Ihr neues Bad." (your new bathroom), which was not in the prompt. Four of five also picked a cream page with a serif headline, and all five put a small label above it.

A model fills a gap with the likeliest sentence, and the likeliest sentence fits everybody. A study of six AI builders calls this a pull towards the mean, and finds that it gets in at two moments: the first prompt, and the moment you accept the result.

## Do

- Name the thing, the person and one detail: a day, a place, a price, a limit.
- Run the test on the headline, the first line under it and the main button.
- Give the model your real words before it writes: what customers ask, what you refuse, how long it takes.

## Don't

- Don't fix a vague line with a stronger adjective.
- Don't make it specific by inventing a fact. See Proof you can check.

## How sure is this

The five-builder test is one prompt, run once per tool, by a designer who wrote their own anti-slop skill. Take the pattern, not the exact share. The swap test itself comes from DIXI. The design, the words and the code here are our own.

## Sources

- kopfundstift, one prompt given to five AI builders (German, 2026): https://kopfundstift.de/ki-slop/
- DIXI, Why AI websites all look the same: 2026 data and fix: https://www.dixi.agency/blog/why-ai-websites-look-the-same
- Interrogating Design Homogenization in Web Vibe Coding, Microsoft Research and co-authors (arXiv 2603.13036, 2026): https://arxiv.org/pdf/2603.13036
