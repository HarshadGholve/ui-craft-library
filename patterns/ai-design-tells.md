---
name: AI design tells
slug: ai-design-tells
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/ https://www.instagram.com/reel/Dg5ThLByVmU/ https://www.instagram.com/reel/DgbdGymIfzP/
idea: Audit a page for the defaults that make it read as generated, and remove them until what is left is a choice.
use: Reviewing any landing page, hero or portfolio built fast or with an AI tool, before you ship it.
avoid: Treating the list as a ban: one tell on its own is fine. It is the stack of five or more that reads as generated.
timing: Not an animation
refs: https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics https://www.nngroup.com/articles/good-visual-design/ https://daily.dev/blog/how-to-make-website-not-look-ai-generated/ https://adriankrebs.ch/blog/design-slop/ https://github.com/JCarterJohnson/vibecoded-design-tells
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

## What has been measured since

The reels are opinions. By the end of 2026 there are counts as well.

| Sign | Share of 1,100 AI-built pages (daily.dev, Dec 2026) |
|---|---|
| A row of big stats | 29% |
| A small pill badge above the headline | 23% |
| Always-dark page with grey text | 22% |
| Two fonts mixed in the headline | 20% |
| Gradients | 19% |
| Purple | 3% |

- Purple is almost gone. It still leads the older complaint lists, so a page can avoid purple and look every bit as generated.
- The same article says each sign is fine alone and three on one page give it away.
- A scan of 1,590 Show HN pages found four or more of 16 signs on 22%, two or three on 32%, and one or none on 46%. Its author puts false alarms at 5 to 10%.
- The best-known list, from Reddit, scanned 3.2 million posts, but only 46,971 were on topic and the ranking comes from 3,033 comments.
- One added line in the project's instructions, "Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.", cut the signs by 32% on two Claude models.

## The kit nobody restyled

The top complaint in the Reddit list is the untouched component kit: the same zinc greys, 8px corners, thin borders, Button and Card. The kit is not the problem. shadcn/ui was found on about 124,000 sites in October 2026, three times as many as a year before (HTTP Archive data, read by DIXI), so its defaults now look like nobody's.

Restyle five parts before the first screen: button (with its pressed state), input, card, chip and sheet. Give them your colours, corners, depth and type as tokens, and build screens only from those.

## One card for each decision

This card is the overview. The "ai-tells" group has a working Before and After for each decision:

- **Words:** [The swap test](swap-test.md), [Say it plainly](plain-copy.md), [Proof you can check](proof-you-can-check.md), [Let the layout talk](cut-the-labels.md), [Say what the AI button does](name-the-ai-button.md), [An honest no](honest-no.md)
- **Layout:** [New coat, same page](second-default.md), [Show it working](show-it-working.md), [No boxes needed](unbox-it.md), [Start with what needs you](needs-you-first.md), [A chart with a question](chart-with-a-question.md)
- **Look:** [Colour from the subject](colour-from-the-subject.md), [Colour with a job](colour-with-a-job.md), [One set of corners](three-radii.md), [One icon family](one-icon-family.md)
- **Behaviour:** [Five states, one screen](five-states.md), [Design with ugly data](ugly-data.md), [Keep what they typed](keep-their-words.md), [Say it where it happened](say-it-in-place.md), [Visible before it moves](visible-first.md), [Motion that can turn round](interruptible-motion.md), [Nothing hides behind hover](nothing-behind-hover.md), [Real buttons](real-buttons.md), [Finish the tab](finish-the-tab.md)

To review a whole site, ask Claude Code "does this look AI-made?". The `looks-ai-made` skill in this plugin goes through 30 checks and says how sure the evidence is for each.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- Reel: Charles Liu (charles.unemployed), "10 underrated tips to unslop your website", Dec 2026, https://www.instagram.com/reel/Dg5ThLByVmU/
- Anthropic cookbook: Prompting for frontend aesthetics: https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- NN/g: Good visual design, explained: https://www.nngroup.com/articles/good-visual-design/
- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
- daily.dev, 18 design skills on 1,100 pages (Dec 2026): https://daily.dev/blog/how-to-make-website-not-look-ai-generated/
- Adrian Krebs, Scoring Show HN submissions for AI design patterns: https://adriankrebs.ch/blog/design-slop/
- JCarterJohnson, vibecoded-design-tells: https://github.com/JCarterJohnson/vibecoded-design-tells
- DIXI, Why AI websites all look the same: 2026 data and fix: https://www.dixi.agency/blog/why-ai-websites-look-the-same
