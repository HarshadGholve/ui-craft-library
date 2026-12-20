---
name: Quiet neutral with one blue
slug: palette-quiet-neutral
category: palettes
sources: https://www.instagram.com/p/DgVUDPPEysa/
idea: A near-white page, near-black text, one mid grey and a single bright blue that only marks what you can press.
use: Product and settings screens, dashboards, docs and stores where the content should lead and the chrome should disappear.
avoid: #AAAAAA for any text on the light page (2.13:1), small #007AFF text, and white labels on #007AFF buttons (4.02:1).
timing: Not an animation
refs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
a11y: Text: #1D1D1F on #F5F5F7 (15.46:1). #AAAAAA is only for hairlines, disabled controls and dark-mode secondary text (7.24:1 on #1D1D1F). Buttons and links need the darker blue steps in the card; #007AFF itself passes only for icons, focus rings and text 24px or larger.
port: Map to the project as --bg, --ink, --line and --accent, and add --accent-ink (#006BE0) for blue text and --accent-fill (#0071ED) for filled buttons. Dark mode flips bg and ink; keep #007AFF for icons only there too (4.19:1 on #1D1D1F).
---

Code: `skills/ui-craft/code/palette-quiet-neutral.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/palettes.js`, block `ui('palette-quiet-neutral', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Von Restorff effect](von-restorff.md) (one accent for the one main action).

## Why it works

The post names this one after Apple's design language. It is premium because it is almost colourless: three greys carry the whole screen and the blue appears only on things you can press, so every blue thing reads as an action.

## Colours

As printed on the slide, with the role the post gave each one.

| Hex | Role | Source |
|---|---|---|
| `#F5F5F7` | Background | printed |
| `#1D1D1F` | Text | printed |
| `#AAAAAA` | Hairlines, disabled | printed |
| `#007AFF` | Accent | printed |

## Text pairings

Ratios are WCAG 2.x contrast. Text needs 4.5:1 (3:1 at 24px, or 18.66px bold); icons, borders and focus rings need 3:1.

**Safe for any text:**

- `#F5F5F7` with `#1D1D1F`: 15.46:1
- `#1D1D1F` with `#AAAAAA`: 7.24:1

**Large text and icons only:**

- `#1D1D1F` with `#007AFF`: 4.19:1
- `#F5F5F7` with `#007AFF`: 3.69:1

**Surfaces and decoration only (never text on text):**

- `#F5F5F7` with `#AAAAAA`: 2.13:1
- `#AAAAAA` with `#007AFF`: 1.73:1

**White labels:**

- White on `#1D1D1F`: 16.83:1
- White on `#007AFF`: 4.02:1

## Text-safe steps (ours, not in the post)

The same hue made darker until it passes. Use these where the original falls short, and keep the original for fills, icons and illustration.

- `#0071ED`: #007AFF darkened so white labels pass on buttons (4.58:1 on `#FFFFFF`).
- `#006BE0`: #007AFF darkened for links and small blue text on #F5F5F7 (4.61:1 on `#F5F5F7`).

## How the demo uses it

Page `#F5F5F7`, text `#1D1D1F`, kicker `#006BE0`, button `#0071ED` with `#FFFFFF` label, chip `#1D1D1F` with `#F5F5F7` text, accent bar `#007AFF` (decoration).

## Do

- Give each colour one job (page, text, action, highlight) and keep that job on every screen.
- Use the brightest colour for the fewest things.
- Check every new pair before shipping; a palette that looks premium in swatches can still fail as text.

## Don't

- Don't trust the swatch slide alone: the post shows colours side by side, not as text on a background.
- Don't use a palette instead of the project's own tokens. When the project has colours, it wins.

## Sources

- Post: figma.tutors (watermark figma.expert), "Most Expensive Colour Pallet In Figma (2026)", Nov 29 2026, "Apple Modern" (slide 2), https://www.instagram.com/p/DgVUDPPEysa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C: Understanding Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
