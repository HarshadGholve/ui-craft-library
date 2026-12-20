---
name: Earthy minimal
slug: palette-earthy-minimal
category: palettes
sources: https://www.instagram.com/p/DgVUDPPEysa/
idea: Forest green text on warm off-white, sand for surfaces, sage for secondary details and one terracotta accent for the call to action.
use: Interiors and architecture, food and hospitality, wellness, lifestyle and craft brands, portfolios.
avoid: Sage #6B7F5B for small text (4.03:1, large text only), white labels on terracotta #C96F4F (3.58:1) and terracotta on sage (1.22:1).
timing: Not an animation
refs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
a11y: Text: #2E3A2F on #F8F6EE (11.01:1) and on sand #D9C9B2 (7.35:1). Sage passes only at 24px or 18.66px bold. Terracotta passes as an icon (3.31:1 on the page) but needs a darker step under white text.
port: Forest is --ink, off-white is --bg, sand is --card or a chip, terracotta is --a with the darker #B95A39 under white labels, sage is a large-text or icon colour. Keep terracotta to one or two things per screen.
---

Code: `skills/ui-craft/code/palette-earthy-minimal.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/palettes.js`, block `ui('palette-earthy-minimal', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Von Restorff effect](von-restorff.md) (one accent for the one main action).

## Why it works

Every colour is a little grey and a little warm, so nothing shouts and the page feels natural. The single clay accent is the only saturated thing, which makes it the obvious place to press.

## Colours

As printed on the slide, with the role the post gave each one.

| Hex | Role | Source |
|---|---|---|
| `#2E3A2F` | Primary | printed |
| `#6B7F5B` | Secondary | printed |
| `#D9C9B2` | Tertiary | printed |
| `#C96F4F` | Accent | printed |
| `#F8F6EE` | Background | printed |

## Text pairings

Ratios are WCAG 2.x contrast. Text needs 4.5:1 (3:1 at 24px, or 18.66px bold); icons, borders and focus rings need 3:1.

**Safe for any text:**

- `#2E3A2F` with `#F8F6EE`: 11.01:1
- `#2E3A2F` with `#D9C9B2`: 7.35:1

**Large text and icons only:**

- `#6B7F5B` with `#F8F6EE`: 4.03:1
- `#2E3A2F` with `#C96F4F`: 3.33:1
- `#C96F4F` with `#F8F6EE`: 3.31:1

**Surfaces and decoration only (never text on text):**

- `#2E3A2F` with `#6B7F5B`: 2.73:1
- `#6B7F5B` with `#D9C9B2`: 2.69:1
- `#D9C9B2` with `#C96F4F`: 2.21:1
- `#D9C9B2` with `#F8F6EE`: 1.50:1
- `#6B7F5B` with `#C96F4F`: 1.22:1

**White labels:**

- White on `#2E3A2F`: 11.92:1
- White on `#6B7F5B`: 4.36:1
- White on `#C96F4F`: 3.58:1

## Text-safe steps (ours, not in the post)

The same hue made darker until it passes. Use these where the original falls short, and keep the original for fills, icons and illustration.

- `#637655`: #6B7F5B darkened for small sage text on #F8F6EE (4.56:1 on `#F8F6EE`).
- `#B95A39`: #C96F4F darkened for white button labels (4.58:1 on `#FFFFFF`).
- `#B15736`: #C96F4F darkened for small terracotta text on #F8F6EE (4.53:1 on `#F8F6EE`).

## How the demo uses it

Page `#F8F6EE`, text `#2E3A2F`, kicker `#637655`, button `#B95A39` with `#FFFFFF` label, chip `#D9C9B2` with `#2E3A2F` text, accent bar `#C96F4F` (decoration).

## Do

- Give each colour one job (page, text, action, highlight) and keep that job on every screen.
- Use the brightest colour for the fewest things.
- Check every new pair before shipping; a palette that looks premium in swatches can still fail as text.

## Don't

- Don't trust the swatch slide alone: the post shows colours side by side, not as text on a background.
- Don't use a palette instead of the project's own tokens. When the project has colours, it wins.

## Sources

- Post: figma.tutors (watermark figma.expert), "Most Expensive Colour Pallet In Figma (2026)", Nov 29 2026, "Earthy Minimal" (slide 5), https://www.instagram.com/p/DgVUDPPEysa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C: Understanding Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
