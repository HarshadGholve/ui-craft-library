---
name: Solved text colour
slug: solved-text-colour
category: theming
sources: https://neu.beyondtheinnovation.com/theming
idea: Let CSS work out the text colour from the background, so almost any brand colour a customer picks gets readable text without a hand-made pair.
use: White-label and multi-tenant apps, invoice and email headers, tags with user-picked colours, avatars, category labels.
avoid: Text over photos or gradients; a brand with fixed, tested pairs; browsers without relative colours, unless you set a fallback first.
timing: Not an animation; the heading flips between white and black at once
refs: https://developer.mozilla.org/docs/Web/CSS/color_value/contrast-color https://developer.chrome.com/en/blog/css-relative-color-syntax/
a11y: Aim above the minimum (the demo asks for 5.5:1), because on middle tones no text colour gets far past 4.6:1 and a few land just under 4.5:1. The formula follows WCAG 2 and nothing more: check small or thin text by eye, above all black on a strong middle blue.
port: Set --bg and --want on the element; --best is black or white, --soft is the solved tint. Where support allows, contrast-color(var(--bg)) does the black or white part in one word. Write a plain colour first as a fallback. If the colour is saved on a server, work out the text colour there once and store both. Leave out the sliders and the reading.
---

Code: `skills/ui-craft/code/solved-text-colour.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/theming.js`, block `ui('solved-text-colour', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Dark theme from tokens](dark-theme-tokens.md), [Desaturate the brand on dark](desaturate-brand-dark.md), [One-surface theme](one-surface-theme.md).

## Why it works

White text on the brand colour is fine until a customer's brand is yellow. We ran the demo's sliders through 1,075 colours in Chrome 160: white text fell below 4.5:1 on 503 of them, the solved text on 3 (all middle teals, the lowest at 4.4:1).

WCAG contrast is a fraction: (lighter + .05) / (darker + .05), where each side is a luminance. Turn it round and you can ask for the luminance that gives a chosen ratio:

- light background: `(Y + .05) / want - .05`
- dark background: `(Y + .05) * want - .05`

CSS can do this because `color(from var(--bg) xyz-d65 ...)` hands over Y, the luminance, as a number. The switch between the two happens at Y = .179, where black and white are equally good. A little of the background's own tint goes back in, less near black and white, so the text looks chosen and not merely grey.

## contrast-color()

The new `contrast-color()` gives black or white, whichever contrasts more. MDN lists it as Baseline 2026, newly available since April. It can't aim for a ratio or keep a tint, and MDN warns that on middle tones such as `#2277d3` the result may not be readable at small sizes. For a colour like that, darken or lighten the background a step instead.

## Do

- Solve secondary text and borders the same way with a lower target.
- Offer a slightly darker version of the brand colour when the picked one is a middle tone.

## Don't

- Don't use it for text on top of a picture.
- Don't switch at 50% lightness. The real crossing is much darker than it looks.

## Sources

- neu, Theming ("the text solve runs the WCAG formula in CSS"): https://neu.beyondtheinnovation.com/theming ; it credits a pen by Devon Govett. The formula and code here are our own.
- MDN: contrast-color(): https://developer.mozilla.org/docs/Web/CSS/color_value/contrast-color
- Chrome for Developers: CSS relative color syntax: https://developer.chrome.com/en/blog/css-relative-color-syntax/
