---
name: Alpha borders
slug: alpha-borders
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Draw borders and dividers in a translucent colour (black or white at low alpha) so they blend with whatever is behind them.
use: Cards on tinted or image backgrounds, avatars and thumbnails, dividers that must work in light and dark themes.
avoid: Solid grey borders on coloured or photographic surfaces; they look like a grey outline pasted on top.
timing: Not an animation
refs: https://jakub.kr/work/concentric-border-radius https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html
a11y: When a border is the only thing that shows where an input or control is, it needs 3:1 contrast against the background (WCAG 1.4.11). Keep faint alpha borders for cards, images and dividers.
port: Use border: 1px solid rgb(0 0 0 / .08) in light themes and rgb(255 255 255 / .1) in dark ones. For images, use outline: 1px solid rgb(0 0 0 / .1) with outline-offset: -1px. The background picker is demo only.
---

Code: `skills/ui-craft/code/alpha-borders.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('alpha-borders', ...)`
Related: [Layered shadows](layered-shadows.md) uses the same translucent ring as its first layer.

## Why it works

A solid border is one fixed colour, so it only matches the background it was picked for. A translucent border darkens or lightens whatever sits beneath it, so the edge keeps the same strength on white, on a tinted card, or over a photo.

## Do

- Pair a translucent 1px ring with a soft shadow for cards (see Layered shadows).
- Add a faint inside outline to images so light photos do not bleed into a light page.
- Raise the alpha slightly on hover rather than switching to a new colour.

## Don't

- Do not use a faint alpha border as the only boundary of a text field or button.
- Do not stack translucent borders where elements overlap; the overlap gets darker.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Jakub Krehel: Details that make interfaces feel better (shadows instead of borders, image outlines): https://jakub.kr/work/concentric-border-radius
- W3C: Understanding WCAG 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html
