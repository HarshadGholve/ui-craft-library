---
name: Midnight neon
slug: palette-midnight-neon
category: palettes
sources: https://www.instagram.com/p/DgVUDPPEysa/
idea: A midnight navy base with a violet primary, an electric cyan accent and pale lavender for text and light surfaces.
use: SaaS and developer tools, AI products, dark dashboards, launch pages and anything that should feel technical and new.
avoid: Violet #7C3AED as text on navy (3.13:1), cyan or lilac text on the lavender light surface (1.52:1 and 2.29:1), and big cyan areas that glare in a dark room.
timing: Not an animation
refs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
a11y: Text on navy: lavender #EDE9FE (15.04:1), cyan (9.88:1), lilac #A78BFA (6.56:1). White on violet buttons (5.70:1). On the light lavender surface use navy (15.04:1) or violet (4.80:1). Violet on navy passes only for icons and large text.
port: Navy is --bg, lavender is --ink, violet is --a with white --on-a, cyan is a status or highlight colour (badges, live dots, charts), lilac is --a-ink for links on dark. For a light theme, swap to lavender bg with navy and violet text.
---

Code: `skills/ui-craft/code/palette-midnight-neon.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/palettes.js`, block `ui('palette-midnight-neon', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Von Restorff effect](von-restorff.md) (one accent for the one main action).

## Why it works

Dark navy is softer than black, and the two neon hues are from opposite sides of the wheel, so they look electric next to each other while the navy keeps them in check. Unlike the other light palettes here, almost every bright colour passes as text on the dark base.

## Colours

As printed on the slide, with the role the post gave each one.

| Hex | Role | Source |
|---|---|---|
| `#0F172A` | Primary | printed |
| `#7C3AED` | Secondary | printed |
| `#22D3EE` | Accent | printed |
| `#A78BFA` | Tertiary | printed |
| `#EDE9FE` | Background | printed |

## Text pairings

Ratios are WCAG 2.x contrast. Text needs 4.5:1 (3:1 at 24px, or 18.66px bold); icons, borders and focus rings need 3:1.

**Safe for any text:**

- `#0F172A` with `#EDE9FE`: 15.04:1
- `#0F172A` with `#22D3EE`: 9.88:1
- `#0F172A` with `#A78BFA`: 6.56:1
- `#7C3AED` with `#EDE9FE`: 4.80:1

**Large text and icons only:**

- `#7C3AED` with `#22D3EE`: 3.15:1
- `#0F172A` with `#7C3AED`: 3.13:1

**Surfaces and decoration only (never text on text):**

- `#A78BFA` with `#EDE9FE`: 2.29:1
- `#7C3AED` with `#A78BFA`: 2.09:1
- `#22D3EE` with `#EDE9FE`: 1.52:1
- `#22D3EE` with `#A78BFA`: 1.51:1

**White labels:**

- White on `#0F172A`: 17.85:1
- White on `#7C3AED`: 5.70:1

## How the demo uses it

Page `#0F172A`, text `#EDE9FE`, kicker `#22D3EE`, button `#7C3AED` with `#FFFFFF` label, chip `#22D3EE` with `#0F172A` text, accent bar `#A78BFA` (decoration).

## Do

- Give each colour one job (page, text, action, highlight) and keep that job on every screen.
- Use the brightest colour for the fewest things.
- Check every new pair before shipping; a palette that looks premium in swatches can still fail as text.

## Don't

- Don't trust the swatch slide alone: the post shows colours side by side, not as text on a background.
- Don't use a palette instead of the project's own tokens. When the project has colours, it wins.

## Sources

- Post: figma.tutors (watermark figma.expert), "Most Expensive Colour Pallet In Figma (2026)", Nov 29 2026, "Midnight Neon" (slide 6), https://www.instagram.com/p/DgVUDPPEysa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C: Understanding Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
