---
name: Save its seat
slug: reserve-space
category: loading
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: A block that arrives late gets its space on the first paint, with something useful in it, so the button below never moves under the thumb.
use: Offers, banners, ads, maps, embeds, consent notes, prices that load after the page.
avoid: Reserving a large empty hole for something that rarely comes: put it lower on the page or lay it over the content instead.
timing: Late content fades in over 300ms; nothing else moves, ever
refs: https://web.dev/articles/optimize-cls https://web.dev/articles/browser-level-image-lazy-loading
a11y: A button that jumps is hardest on people who move or read slowly, so this is an accessibility fix too. Do not move focus when the late block arrives. Announce it only if it matters.
port: min-height on the slot (or aspect-ratio, or width and height on images) and a sensible default inside it. If nothing arrives, keep the default: taking the space away shifts the page just as much. Drop the score and the Load button.
---

Code: `skills/ui-craft/code/reserve-space.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('reserve-space', ...)`. Press Load the page and go for Pay at once. Then do it on Before.
Related: [Text before assets](text-before-assets.md) for photos, [Skeleton loader](skeleton.md) for whole screens, [Toast stack](toast-stack.md) for messages that lie on top.

## Why it works

The reel's picture is a finger on its way to Pay when an ad pushes the button down. Browsers measure this as Cumulative Layout Shift: how much of the screen was disturbed, times how far it moved. web.dev calls 0.1 or less good and more than 0.25 poor, for at least 75% of visits. The number in the demo uses the same idea on the small phone.

Movement within half a second of a tap does not count, because the person caused it. An offer that arrives by itself always counts.

## Do

- Give images and videos width and height, always.
- Put late blocks low on the page when you can. A shift near the top moves everything below it.
- Move things with transform, not with top, margin or height.
- Pick a fallback font close to the web font, so text does not jump when it loads.

## Don't

- Don't lazy-load the main picture of the first screen. The reel says "lazy-load the images"; web.dev says to do that only for images outside the first screen.
- Don't collapse the slot when the offer does not come.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: the button stays put (0.00) when the offer arrives late, and jumps by more than 0.1 on the Before side. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- web.dev, Optimize Cumulative Layout Shift: https://web.dev/articles/optimize-cls
- web.dev, Browser-level image lazy loading: https://web.dev/articles/browser-level-image-lazy-loading
