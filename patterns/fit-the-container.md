---
name: Fit the space, not the screen
slug: fit-the-container
category: usability
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: A card looks at the width of the box it sits in, not the width of the screen, so the same card works in a sidebar, a grid and a full row.
use: Cards, widgets, forms and toolbars that appear in more than one place.
avoid: The page skeleton itself (columns, navigation): that depends on the screen, so media queries are right there.
timing: Instant; layouts switch without animation
refs: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries
a11y: Reading order and tab order stay the same in every layout, because only the grid changes. If a layout hides text, that text must not be needed. Check at 200% zoom: a zoomed page is a narrow page.
port: Wrap the component in an element with container-type: inline-size and write its steps with @container (width >= …). The element you style must be inside the container, not the container itself. Start with the narrowest layout as the default. Drop the slider and the dashed frame.
---

Code: `skills/ui-craft/code/fit-the-container.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('fit-the-container', ...)`. Drag the slider through all four layouts. On Before the card is cut off.
Related: [Readable tables on mobile](mobile-tables.md), [Grid to list](grid-list.md), [Readable line length](readable-line-length.md), [Long and Devanagari text](long-localized-text.md).

## Why it works

The reel shows the same boxes on a phone, a tablet and a laptop: "so it fits every screen". Screens are only half of it. A card in a 260px sidebar on a wide laptop has less room than on a phone, and a media query cannot see that.

Container queries ask the parent element instead. MDN gives the recipe: declare the parent as a container, then write @container rules that measure it.

## Do

- Choose the steps where the content breaks, not at device names.
- Use both: media queries for the page, container queries for the parts.
- Test with long names and large text. They break a layout before a narrow screen does.

## Don't

- Don't build one card per place it is used in.
- Don't shrink the text to make a wide layout fit. Change the layout.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: the four layouts from 120 to 560 px without anything cut off (up to 314 px of space at phone width), and the cut-off card on the Before side. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- MDN, CSS container queries: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries
