---
name: Stripe wipe
slug: stripe-wipe
category: signature
sources: https://www.instagram.com/reel/DgbdGymIfzP/
idea: A row of thin vertical bars drops in at staggered times to cover the old view, the content swaps behind them, then the bars pull away to show the new one.
use: Switching between big full-bleed states: a portfolio project to the next one, a chapter change, a before and after.
avoid: Small UI changes (a tab, a filter), anything people do many times in a row, or bars in many bright colours.
timing: Each bar 380ms with cubic-bezier(.77,0,.175,1), 25ms stagger, swap at full cover, then the same out; about 1.2s in all. Reduced motion: 150ms crossfade, no bars.
refs: https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions
a11y: Move focus or announce the new view as you would without the effect, and mark the outgoing view inert or hidden once it is covered. Under reduced motion, crossfade instead.
port: An aria-hidden overlay of N absolutely placed bars, each with its own delay (and a slightly different length for an uneven edge). Animate scaleY from the top, swap the views when the last bar lands, then animate scaleY back with transform-origin at the bottom. Drop the Next button (data-demo); call the swap from your router.
---

Code: `skills/ui-craft/code/stripe-wipe.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('stripe-wipe', ...)`

## Why it works

Not one of the reel's nine tips: it is the edit the reel opens with. Thin grey bars, with one warm accent bar, fall over the frame at slightly different times and hand over to the next shot. On the web the same move works as a page or chapter transition: the bars hide the moment of the swap, so a layout change that would jump reads as one deliberate cut.

It is a signature move, which means it costs attention. Keep it for the one or two big changes on a site, keep it near a second, and give people a still path (WCAG 2.3.3).

## Do

- Use one neutral colour for the bars, with at most one accent bar.
- Stagger the bars so the edge feels like a curtain, not a block.
- Swap the content only at full cover, so nothing half-drawn shows.

## Don't

- Do not use it for frequent, small changes.
- Do not let it block input for longer than the move itself.

## Sources

- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
- W3C, Understanding SC 2.3.3 Animation from interactions: https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions
