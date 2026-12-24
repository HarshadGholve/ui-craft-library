---
name: Visible soft edges
slug: visible-soft-edges
category: soft-ui
sources: https://github.com/BeyondTheInnovation/bti4-neu https://axesslab.com/neumorphism/
idea: Keep the soft shadows for feel, but draw every field and button with a thin edge people can really see, and fill the main button with the accent.
use: Every soft UI that people have to work in: forms, settings, sign-in, small business apps.
avoid: Shadow as the only border; pale grey labels to match the mood; skipping it because it looks fine on a good laptop screen.
timing: Not an animation; press 90ms down, 240ms up
refs: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/forced-colors https://boia.org/blog/how-soft-user-interface-designs-impact-accessibility
a11y: Field edges and focus rings 3:1 or more, text and placeholder 4.5:1 or more. W3C does not ask for a border on a button whose label already shows it is there, but an empty field has little else, so the field edge is the one that must not be skipped. Forced colours remove every box-shadow, so real borders have to take over. Raise the edge further under prefers-contrast: more.
port: Shadows follow --light, one angle set on :root for the whole page (see One-surface theme). Use a real border, not a ring made of box-shadow, so it survives forced colours. With no tokens, take --ed from One-surface theme; otherwise use the project's input-border token and check it on the soft surface. Port only the After state and leave out the blur box.
---

Code: `skills/ui-craft/code/visible-soft-edges.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/soft-ui.js`, block `ui('visible-soft-edges', ...)`
Related: [One-surface theme](one-surface-theme.md), [Raised or sunken](raised-or-sunken.md), [Contrast in every state](contrast-every-state.md), [Labels above inputs](labels-above-inputs.md).

## Why it matters

This is where neumorphism got its bad name. Surface and control share one colour, so the shadow is all there is to see. Axess Lab looked at examples of the trend through a low-vision filter in 2020 and could no longer see the buttons at all. Tick the box in the demo in Before, then in After.

It is still the hard part. neu is careful work, and its own accessibility report marks this one point as only partly met: field edges at 1.34 to 1.40:1, and the active tab at 1.42:1 in its light theme, where 3:1 is the minimum. It raises them when a visitor's system asks for more contrast. Our choice is to start with the visible edge for everyone.

Measured in this demo, in Chrome 160:

| Part | Before | After |
|---|---|---|
| Field edge | shadow only | 3.3:1 line plus the shadow |
| Label | 2.05:1 | 8.04:1 |
| Placeholder | 1.48:1 | 4.88:1 |
| Main button | same colour as the page | accent fill, white text 5.9:1 or more |

## Do

- Fill the main action. One solid button per view anchors the whole soft layout.
- Look at the screen blurred, on a cheap phone, and outdoors.
- On small or sunlit screens use shallower shadows and a stronger edge.

## Don't

- Don't darken the shadow until it passes. It looks dirty long before that.
- Don't offer a "high contrast mode" instead of fixing the normal one.

## Sources

- neu README, WCAG 2.2 report, row 1.4.11 (measured by its authors on Oct 22 2026): https://github.com/BeyondTheInnovation/bti4-neu
- Axess Lab, Hampus Sethfors: Neumorphism, the accessible and inclusive way (2020): https://axesslab.com/neumorphism/
- Bureau of Internet Accessibility: How soft user interface designs impact accessibility (2023): https://boia.org/blog/how-soft-user-interface-designs-impact-accessibility
- W3C: Understanding SC 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
- MDN: forced-colors: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/forced-colors
