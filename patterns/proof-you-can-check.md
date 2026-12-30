---
name: Proof you can check
slug: proof-you-can-check
category: ai-tells
sources: https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials https://kopfundstift.de/ki-slop/ https://daily.dev/blog/how-to-make-website-not-look-ai-generated/ https://capitalandcompute.net/md/fix-ai-slop-design.md
idea: Every number, quote and logo on the page can answer "who counted?": show what you really have, say where it comes from, and leave the rest out.
use: Landing pages, portfolios, pricing pages, pitch decks: anywhere a page claims something about itself.
avoid: Filling a stats row because the layout has one. No numbers is better than borrowed ones.
timing: Source opens in 250ms
a11y: Each claim is a button with aria-expanded, and the source follows it in reading order. The strike-through in Before is only decoration; the sentence says it too.
port: Keep the claim and its source together in your content (text, source, date), so neither can be published alone. Render the source as a line, a link or a disclosure. Drop the shake.
---

Code: `skills/ui-craft/code/proof-you-can-check.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('proof-you-can-check', ...)`.
Related: [The swap test](swap-test.md), [Say it plainly](plain-copy.md), [Show it working](show-it-working.md), [Show the slow 5%](tail-latency.md) for honest averages.

## Why it reads as AI-made

Generated pages come with a ready-made stats row and a ready-made happy customer. In the five-builder test, three tools invented a very similar family who loved their new bathroom. In a December 2026 test of 1,100 AI-built pages, a row of big stats was the most common sign of all, on 29% of them. (Invented figures were rarer there: 8 pages, and no fake testimonials.)

It is more than a style problem. In the US, the FTC's 2024 rule bans reviews and testimonials by people who don't exist, AI-written ones included.

## Do

- Use small true numbers. "214 bikes since March" beats "12M+ happy riders".
- Say the weak part too: which 22 were late, and why.
- Give a quote a name, a date and permission.
- Tell the assistant: never invent testimonials, logos, user counts or statistics. Leave a marked gap.

## Don't

- Don't leave sample claims in "for now". They get published.
- Don't round up.

## How sure is this

The FTC rule is US law; other countries have their own. This is a design note, not legal advice. The design, the words and the code here are our own.

## Sources

- FTC, final rule banning fake reviews and testimonials (Aug 2024): https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials
- kopfundstift, one prompt given to five AI builders (German, 2026): https://kopfundstift.de/ki-slop/
- daily.dev, 18 design skills tested on 1,100 AI-built pages (Dec 17 2026, updated Dec 29): https://daily.dev/blog/how-to-make-website-not-look-ai-generated/
- Capital & Compute, Fix AI slop tell by tell (Sep 2026): https://capitalandcompute.net/md/fix-ai-slop-design.md
