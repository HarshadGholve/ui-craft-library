---
name: Plum sunset
slug: palette-plum-sunset
category: palettes
sources: https://www.instagram.com/p/DgVUDPPEysa/
idea: A dusty blush background with deep plum for text and buttons, and orchid pinks kept for highlights, chips and illustration.
use: Creative tools, beauty and fashion, events, social and community apps, playful brand pages.
avoid: Magenta #BE5CA9 for text or as a fill under white labels (3.97:1), and pink-on-pink pairs: #D59CC5 on #EADADA is 1.65:1.
timing: Not an animation
refs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
a11y: Text: #4D3A4D on #EADADA (7.66:1); plum on the orchid chip #D59CC5 (4.63:1); #EADADA on a plum button (7.66:1). #BE5CA9 is 2.94:1 on the background, under even the 3:1 icon minimum, so keep it decorative or use the darker steps.
port: Plum is both --ink and --a (the filled button), blush is --bg, #D59CC5 is a chip or selected-row fill, and #BE5CA9 is decoration (bars, blobs, illustration). Add --a-ink #9A3D86 for magenta links.
---

Code: `skills/ui-craft/code/palette-plum-sunset.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/palettes.js`, block `ui('palette-plum-sunset', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Von Restorff effect](von-restorff.md) (one accent for the one main action).

## Why it works

Plum and blush sit far apart in lightness, so the pair reads calm and expensive even though the hues are loud. The two pinks in the middle are close to each other and to the background, which is why they work as soft fills and fail as text.

## Colours

As printed on the slide, with the role the post gave each one.

| Hex | Role | Source |
|---|---|---|
| `#4D3A4D` | Primary | printed |
| `#BE5CA9` | Secondary | printed |
| `#D59CC5` | Tertiary | printed |
| `#EADADA` | Background | printed |

## Text pairings

Ratios are WCAG 2.x contrast. Text needs 4.5:1 (3:1 at 24px, or 18.66px bold); icons, borders and focus rings need 3:1.

**Safe for any text:**

- `#4D3A4D` with `#EADADA`: 7.66:1
- `#4D3A4D` with `#D59CC5`: 4.63:1

**Large text and icons only:**

- none

**Surfaces and decoration only (never text on text):**

- `#BE5CA9` with `#EADADA`: 2.94:1
- `#4D3A4D` with `#BE5CA9`: 2.61:1
- `#BE5CA9` with `#D59CC5`: 1.77:1
- `#D59CC5` with `#EADADA`: 1.65:1

**White labels:**

- White on `#4D3A4D`: 10.36:1
- White on `#BE5CA9`: 3.97:1

## Text-safe steps (ours, not in the post)

The same hue made darker until it passes. Use these where the original falls short, and keep the original for fills, icons and illustration.

- `#9A3D86`: #BE5CA9 darkened for links and small magenta text on #EADADA (4.59:1 on `#EADADA`).
- `#B84DA1`: #BE5CA9 darkened just enough for white button labels (4.55:1 on `#FFFFFF`).

## How the demo uses it

Page `#EADADA`, text `#4D3A4D`, kicker `#9A3D86`, button `#4D3A4D` with `#EADADA` label, chip `#D59CC5` with `#4D3A4D` text, accent bar `#BE5CA9` (decoration).

## Do

- Give each colour one job (page, text, action, highlight) and keep that job on every screen.
- Use the brightest colour for the fewest things.
- Check every new pair before shipping; a palette that looks premium in swatches can still fail as text.

## Don't

- Don't trust the swatch slide alone: the post shows colours side by side, not as text on a background.
- Don't use a palette instead of the project's own tokens. When the project has colours, it wins.

## Sources

- Post: figma.tutors (watermark figma.expert), "Most Expensive Colour Pallet In Figma (2026)", Nov 29 2026, "Vibrant Sunset" (slide 3), https://www.instagram.com/p/DgVUDPPEysa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C: Understanding Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
