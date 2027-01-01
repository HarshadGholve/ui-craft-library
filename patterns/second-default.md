---
name: New coat, same page
slug: second-default
category: ai-tells
sources: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://capitalandcompute.net/md/fix-ai-slop-design.md https://github.com/JCarterJohnson/vibecoded-design-tells https://daily.dev/blog/how-to-make-website-not-look-ai-generated/
idea: Changing the colours is not a design decision: let the one thing people came for set the layout, and the page stays yours in any colour.
use: The moment you ask an AI tool to make a page "less AI", and it answers with a cream background.
avoid: Being different for its own sake. A settings page can look like a settings page.
timing: Repaint 250ms; colour only, so it stays with reduced motion
a11y: All four coats keep body text at 4.5:1 or more on their own background.
port: Port the idea, not the ferry: find the first thing people look for, make it the largest thing, and give everything else less room. The coat buttons are the test.
---

Code: `skills/ui-craft/code/second-default.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('second-default', ...)`. Try all four coats in Before, then in After.
Related: [Colour from the subject](colour-from-the-subject.md), [The swap test](swap-test.md), [Break the axis](break-the-axis.md), [AI design tells](ai-design-tells.md).

## Why it reads as AI-made

The purple gradient is nearly gone: it was on 3% of the 1,100 pages tested in December 2026. What replaced it is a new set of defaults. Anthropic's design guidance lists the ones its own model falls into: warm cream with a serif headline and a terracotta accent, near-black with one acid colour, and a newspaper layout with thin rules. The Reddit study says the same about cream, serif and sage: that is another default.

Turn the coats in Before. The badge, the centred line, the two buttons and the three boxes never move. That skeleton is the tell.

## Do

- Ask what people came for, and draw that first, in grey.
- Choose a coat last, and take it from the subject.
- If the brief asks for cream and serif, do it well. Asked for is not a default.

## Don't

- Don't answer "too AI" with a new palette.
- Don't copy a famous brand's design file. In the same test one such file gave 25 pages with one look.

## How sure is this

The 3% is one test with its own page types and models. Purple still leads in older opinion counts. The design, the words and the code here are our own.

## Sources

- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Capital & Compute, Fix AI slop tell by tell (Sep 2026): https://capitalandcompute.net/md/fix-ai-slop-design.md
- JCarterJohnson, vibecoded-design-tells (Reddit data): https://github.com/JCarterJohnson/vibecoded-design-tells
- daily.dev, 18 design skills tested on 1,100 AI-built pages (Dec 17 2026, updated Dec 29): https://daily.dev/blog/how-to-make-website-not-look-ai-generated/
