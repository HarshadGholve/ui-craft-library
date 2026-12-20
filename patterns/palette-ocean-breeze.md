---
name: Ocean breeze
slug: palette-ocean-breeze
category: palettes
sources: https://www.instagram.com/p/DgVUDPPEysa/
idea: Deep navy carries the text and the main button, ice blue is the page, sky blue and mint are for highlights.
use: Travel, wellness and health, fintech onboarding, booking flows, clean SaaS marketing.
avoid: White text on sky blue #3BA7F2 (2.63:1), navy text on sky blue (3.82:1) and mint as text on the light page (1.33:1).
timing: Not an animation
refs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
a11y: Text: #0B3D91 on #E8F6FF (9.12:1); white on navy buttons (10.04:1); navy on a mint chip #7FE7D6 (6.84:1). Sky blue and mint are fills and decoration; for blue links use the darker step.
port: Navy is --ink and --a, ice is --bg, mint is a success or tag fill with navy text, sky blue is decoration and charts. Add --a-ink #0C73BB if you want a lighter blue for links than the navy.
---

Code: `skills/ui-craft/code/palette-ocean-breeze.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/palettes.js`, block `ui('palette-ocean-breeze', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Von Restorff effect](von-restorff.md) (one accent for the one main action).

## Why it works

A single blue family from very dark to almost white, plus one mint that shifts the hue just enough to feel fresh. Because the darkest and lightest are 9:1 apart, the screen stays readable however much of the middle you use.

## Colours

As printed on the slide, with the role the post gave each one.

| Hex | Role | Source |
|---|---|---|
| `#0B3D91` | Primary | printed |
| `#3BA7F2` | Secondary | printed |
| `#7FE7D6` | Tertiary | printed |
| `#E8F6FF` | Background | printed |

## Text pairings

Ratios are WCAG 2.x contrast. Text needs 4.5:1 (3:1 at 24px, or 18.66px bold); icons, borders and focus rings need 3:1.

**Safe for any text:**

- `#0B3D91` with `#E8F6FF`: 9.12:1
- `#0B3D91` with `#7FE7D6`: 6.84:1

**Large text and icons only:**

- `#0B3D91` with `#3BA7F2`: 3.82:1

**Surfaces and decoration only (never text on text):**

- `#3BA7F2` with `#E8F6FF`: 2.38:1
- `#3BA7F2` with `#7FE7D6`: 1.79:1
- `#7FE7D6` with `#E8F6FF`: 1.33:1

**White labels:**

- White on `#0B3D91`: 10.04:1

## Text-safe steps (ours, not in the post)

The same hue made darker until it passes. Use these where the original falls short, and keep the original for fills, icons and illustration.

- `#0C73BB`: #3BA7F2 darkened for links and small sky-blue text on #E8F6FF (4.55:1 on `#E8F6FF`).
- `#0D79C4`: #3BA7F2 darkened for white button labels (4.62:1 on `#FFFFFF`).

## How the demo uses it

Page `#E8F6FF`, text `#0B3D91`, kicker `#0C73BB`, button `#0B3D91` with `#FFFFFF` label, chip `#7FE7D6` with `#0B3D91` text, accent bar `#3BA7F2` (decoration).

## Do

- Give each colour one job (page, text, action, highlight) and keep that job on every screen.
- Use the brightest colour for the fewest things.
- Check every new pair before shipping; a palette that looks premium in swatches can still fail as text.

## Don't

- Don't trust the swatch slide alone: the post shows colours side by side, not as text on a background.
- Don't use a palette instead of the project's own tokens. When the project has colours, it wins.

## Sources

- Post: figma.tutors (watermark figma.expert), "Most Expensive Colour Pallet In Figma (2026)", Nov 29 2026, "Ocean Breeze" (slide 4), https://www.instagram.com/p/DgVUDPPEysa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C: Understanding Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
