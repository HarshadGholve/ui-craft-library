---
name: Jewel and gold
slug: palette-jewel-luxe
category: palettes
sources: https://www.instagram.com/p/DgVUDPPEysa/
idea: Cream paper, deep bottle green and plum, charcoal, and a brushed gold used like foil: thin lines, small marks, text on the dark colours.
use: Premium plans and memberships, restaurants and hotels, invitations, jewellery and fashion, high-end portfolios.
avoid: Gold text on cream (2.24:1) or on white (2.83:1), green next to plum or charcoal as text pairs (about 1.1:1), and more than a touch of gold.
timing: Not an animation
refs: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
a11y: Text: green, plum or charcoal on cream (10.15 to 12.24:1); cream on any of the three darks; gold on charcoal (5.48:1), on green (4.79:1) and on plum (4.54:1, just). Gold on the light colours is for decoration only.
port: Cream is --bg, green is --ink, plum is --a with cream --on-a, charcoal is a dark --card, gold is decoration and the text colour on dark cards. These hex values were sampled from a screenshot, so match them by eye to your own brand before you use them.
---

Code: `skills/ui-craft/code/palette-jewel-luxe.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/palettes.js`, block `ui('palette-jewel-luxe', ...)`
Related: [Contrast in every state](contrast-every-state.md), [Von Restorff effect](von-restorff.md) (one accent for the one main action).

## Why it works

The cover of the post shows five glossy swatches with no codes printed. Dark jewel tones against cream feel like a printed invitation, and gold reads as expensive only when there is very little of it.

## Colours

Sampled from a screenshot of the post (no codes were printed), so treat them as close, not exact.

| Hex | Role | Source |
|---|---|---|
| `#B49560` | Gold | sampled |
| `#E9E4D9` | Cream | sampled |
| `#23312C` | Bottle green | sampled |
| `#561F2E` | Plum | sampled |
| `#242424` | Charcoal | sampled |

## Text pairings

Ratios are WCAG 2.x contrast. Text needs 4.5:1 (3:1 at 24px, or 18.66px bold); icons, borders and focus rings need 3:1.

**Safe for any text:**

- `#E9E4D9` with `#242424`: 12.24:1
- `#E9E4D9` with `#23312C`: 10.71:1
- `#E9E4D9` with `#561F2E`: 10.15:1
- `#B49560` with `#242424`: 5.48:1
- `#B49560` with `#23312C`: 4.79:1
- `#B49560` with `#561F2E`: 4.54:1

**Large text and icons only:**

- none

**Surfaces and decoration only (never text on text):**

- `#B49560` with `#E9E4D9`: 2.24:1
- `#561F2E` with `#242424`: 1.21:1
- `#23312C` with `#242424`: 1.14:1
- `#23312C` with `#561F2E`: 1.05:1

**White labels:**

- White on `#23312C`: 13.57:1
- White on `#561F2E`: 12.87:1
- White on `#242424`: 15.52:1

## Text-safe steps (ours, not in the post)

The same hue made darker until it passes. Use these where the original falls short, and keep the original for fills, icons and illustration.

- `#8D7142`: #B49560 darkened for gold text on white or cream (4.59:1 on `#FFFFFF`).

## How the demo uses it

Page `#E9E4D9`, text `#23312C`, kicker `#561F2E`, button `#561F2E` with `#E9E4D9` label, chip `#242424` with `#B49560` text, accent bar `#B49560` (decoration).

## Do

- Give each colour one job (page, text, action, highlight) and keep that job on every screen.
- Use the brightest colour for the fewest things.
- Check every new pair before shipping; a palette that looks premium in swatches can still fail as text.

## Don't

- Don't trust the swatch slide alone: the post shows colours side by side, not as text on a background.
- Don't use a palette instead of the project's own tokens. When the project has colours, it wins.

## Sources

- Post: figma.tutors (watermark figma.expert), "Most Expensive Colour Pallet In Figma (2026)", Nov 29 2026, the cover swatches (slide 1), https://www.instagram.com/p/DgVUDPPEysa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C: Understanding Non-text Contrast, https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
