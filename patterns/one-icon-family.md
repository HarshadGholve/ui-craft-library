---
name: One icon family
slug: one-icon-family
category: ai-tells
sources: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it https://www.dixi.agency/blog/why-ai-websites-look-the-same
idea: Use one icon set with one grid and one line thickness, drawn in the text colour, instead of emoji or a mix of sets.
use: Navigation, toolbars, settings, lists.
avoid: Emoji in messages, reactions and notes, where they are people's own words.
timing: Colour change 150ms
a11y: Icons next to a word are aria-hidden. An icon alone needs an aria-label, and people need to know it already. Screen readers read emoji aloud by name.
port: Set stroke width and size once (a CSS variable or the icon component). Use currentColor so that hover, active and dark mode come free. The slider is a check.
---

Code: `skills/ui-craft/code/one-icon-family.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('one-icon-family', ...)`. Move the slider in both states.
Related: [Optical centering](optical-centering.md), [Say what the AI button does](name-the-ai-button.md), [Bigger hit areas](bigger-hit-areas.md).

## Why it reads as AI-made

Emoji are the quickest icon to type, so they end up in menus. They come with their own colours, shapes and shading, look different on every phone, and can't show that an item is selected. Several of the lists we read name emoji in navigation as a sign.

## Do

- Choose the set before the first screen.
- Keep the label. A word beats a clever picture.
- Redraw or drop the odd one that isn't in the set.

## Don't

- Don't mix filled and outlined icons, unless filled means selected.
- Don't put an icon in a coloured square above every heading.

## How sure is this

Opinion shared by several lists. The point about selected states you can test in the demo. The design, the words and the code here are our own.

## Sources

- The Fountain Institute, 7 signs a UI has been vibe coded: https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui
- Developers Digest, AI design slop: 16 patterns: https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it
- DIXI, Why AI websites all look the same: 2026 data and fix: https://www.dixi.agency/blog/why-ai-websites-look-the-same
