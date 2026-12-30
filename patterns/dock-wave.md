---
name: Dock wave
slug: dock-wave
category: controls
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: The icon under the pointer swells and its neighbours swell a little less, so the row moves like one wave and shows what you are about to press.
use: A short row of 5 to 9 familiar icons with room above it: a tool bar in a canvas app, an app launcher, a reaction picker, a portfolio dock.
avoid: Main navigation in business apps, rows of text links, more than about 10 icons, and any row with content right above it.
timing: Position follows the pointer at once; the swell itself eases in and out over about 200ms
refs: https://www.dgp.toronto.edu/~ravin/papers/chi2002_expandingtargets.pdf https://dev.to/puruvj/amazing-macos-dock-animation-in-svelte-5hfb
a11y: Every icon is a real button with a name, and the wave follows keyboard focus as well as the pointer. The floating label is a picture of that name (aria-hidden). On touch, slide along and let go on the one you want; a plain tap works too. Under reduced motion nothing swells and the label still shows.
port: SIZE, BIG, REACH and GAP set the feel; SIZE, 292 (width) and 196 (height) must match the CSS. Everything is a transform worked out from resting positions, so nothing is measured while it moves. Keep the shift line: it holds the spot under the pointer still. For a dock at the side of the screen swap x for y.
---

Code: `skills/ui-craft/code/dock-wave.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('dock-wave', ...)`
Related: [Speed dial](speed-dial.md) for actions behind one button, [Glass dock](glass-dock.md) for the frosted bar, [Magnetic button](magnetic-button.md), [Bigger hit areas](bigger-hit-areas.md).

## Why it works, and what it does not do

The swell gives a clear answer to "which one am I on?", and the smooth fall-off ties the row together. A hump-shaped curve matters: with a straight-line fall-off the icons twitch as the pointer crosses from one to the next.

It is easy to believe that it also makes icons easier to hit. McGuffin and Balakrishnan tested growing targets in 2002. People were faster when a target grew while they were still on the way to it (1.18 against 1.34 seconds on average). But they point out that the Mac dock only grows an icon once the pointer is already on it, which does not help. They also found that when neighbours are pushed aside, the target can slide away from the pointer.

So this version keeps the spot under the pointer still and pushes the neighbours away from it, and the resting size stays big enough to hit without any help.

## Do

- Grow from the bottom edge, so the row keeps its base line.
- Leave free space above: the swollen icon and its label need about 60px.
- Let the bar behind the icons grow with them.

## Don't

- Don't change widths or margins on every pointer move. Transforms do the same job without a new layout.
- Don't hide the names. An icon alone is a guess for most people.

## Checked

In a simulated page only (jsdom): the middle icon is the largest, sizes fall off evenly on both sides, the point under the pointer moves less than half a pixel, and the row returns to rest. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a desktop dock: "Hover one icon and its neighbours will swell up too". It shows no code; the design, timings and code here are our own.
- McGuffin and Balakrishnan, Acquisition of Expanding Targets (CHI 2002): https://www.dgp.toronto.edu/~ravin/papers/chi2002_expandingtargets.pdf
- Puru Vijay, Amazing macOS dock animation in Svelte, on size as a function of distance: https://dev.to/puruvj/amazing-macos-dock-animation-in-svelte-5hfb
