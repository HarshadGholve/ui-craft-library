---
name: AI design tells
slug: ai-design-tells
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/ https://www.instagram.com/reel/Dg5ThLByVmU/ https://www.instagram.com/reel/DgbdGymIfzP/
idea: Audit a page for the defaults that make it read as generated, and remove them until what is left is a choice.
use: Reviewing any landing page, hero or portfolio built fast or with an AI tool, before you ship it.
avoid: Treating the list as a ban: one tell on its own is fine. It is the stack of five or more that reads as generated.
timing: Not an animation
refs: https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics https://www.nngroup.com/articles/good-visual-design/
a11y: Several tells hurt access too: tiny all-caps eyebrows are hard to read, and emoji in buttons are read aloud by screen readers.
port: This is a checklist, not a component. Use the Before card as the list of things to look for and the After card as the target: one typeface used with conviction, one real product, one clear action.
---

Code: `skills/ui-craft/code/ai-design-tells.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('ai-design-tells', ...)`

## Why it works

Generated pages reuse the same safe defaults, so the same small choices show up on every one of them. The first reel audits a headphones landing page and finds 20 of these. Its point is that no single tell is the problem: one tell is fine, while five stacked together are obvious. Removing all of them only gets you to "clean". The jump to premium comes from art direction (see the other editorial cards), not from deleting things.

Tells the reels name (10 of the first reel's 20 were readable, plus what the second reel and its comments call out):

- Arrows on every button, and sparkle emoji on buttons.
- Interpunct dots between words, and tiny all-caps eyebrows above every heading.
- A warm beige or cream background, and one emotional word in italic (often in an accent colour) inside the headline.
- Badge pills above the headline ("New", "v2.4"), and a pulsing green "live" dot.
- Three icon cards in a row, which the first reel calls the biggest tell, and numbered 01 / 02 / 03 feature cards.
- Words like "real" that add nothing, and made-up stats (99.9%, 12M+) nobody measured.
- Random bold words in body copy, a pastel gradient glow behind the hero, a ghost secondary button beside every primary one.
- Flat digital gradients with no texture (second reel), and a serif headline with an italic word, which commenters still read as generated.
- The third reel (li.on.ai, nine tricks) opens with the two it calls most common: a cream background with a burnt-orange or terracotta accent, and a serif display face with an italic word set beside a grotesk body face. Its fix is to drop both, pick one typeface, and replace the generic stats card in the hero with one real subject (see Product in the hero, Studio light, Depth layers and Focus lock for the rest of its list).

Anthropic's own guidance for frontend prompts names the same family: overused fonts (Inter, Roboto, system fonts), purple gradients on white, predictable layouts and plain solid backgrounds.

## Do

- Count the tells on the page. Keep at most one or two, and keep them on purpose.
- Replace each removed default with a decision: one typeface used boldly, one real product image, one strong action.
- Use real numbers, or no numbers.

## Don't

- Do not swap one default for another default (removing the cream background and adding a purple glow).
- Do not stop at clean: emptiness without a focal point still looks generated.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- Reel: Charles Liu (charles.unemployed), "10 underrated tips to unslop your website", Dec 2026, https://www.instagram.com/reel/Dg5ThLByVmU/
- Anthropic cookbook: Prompting for frontend aesthetics: https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- NN/g: Good visual design, explained: https://www.nngroup.com/articles/good-visual-design/
- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
