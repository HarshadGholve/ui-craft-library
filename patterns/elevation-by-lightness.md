---
name: Elevation by lightness
slug: elevation-by-lightness
category: theming
sources: https://www.instagram.com/reel/Dgayat5pgPa/
idea: On dark, show what is in front by making it lighter: page, card, raised and sheet each one small step lighter, instead of relying on shadows.
use: Cards, menus, popovers, bottom sheets and dialogs in a dark theme.
avoid: Dark shadows as the only depth cue on a dark page (they vanish); steps so big that surfaces look like separate colours.
timing: Not an animation
refs: https://developer.apple.com/design/human-interface-guidelines/dark-mode https://codelabs.developers.google.com/codelabs/design-material-darktheme/
a11y: Neighbouring surfaces are only 1.1 to 1.2:1 apart, which is fine for decoration, but a control's edge must still reach 3:1, so give inputs and buttons a border or fill that does. Check text on the lightest surface too: #A0A6AE on #30353D is 5.03:1.
port: Tokens --s0 #121417, --s1 #1C1F24, --s2 #262A31, --s3 #30353D. Cards use --s1, menus and raised cards --s2, sheets and dialogs --s3. Drop the data-demo shadows-only switch. A faint shadow under a sheet can stay as a second cue.
---

Code: `skills/ui-craft/code/elevation-by-lightness.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/theming.js`, block `ui('elevation-by-lightness', ...)`
Related: [Layered shadows](layered-shadows.md) (the light-theme way), [No pure black](no-pure-black.md), [Dark theme from tokens](dark-theme-tokens.md).

## What the research says

Apple's iOS dark mode has two background sets, base and elevated: "the base colors are dimmer, making background interfaces appear to recede, and the elevated colors are brighter, making foreground interfaces appear to advance". The system switches a sheet or popover to the elevated colour by itself.

Material does the same with a light overlay on each surface, stronger the higher it sits, because dark shadows are hard to see on a dark background.

## Steps from the reel

| Level | Use | Hex |
|---|---|---|
| 0 | Page | `#121417` |
| 1 | Card | `#1C1F24` |
| 2 | Raised | `#262A31` |
| 3 | Sheet | `#30353D` |

## Do

- Keep each step about the same size, and use few levels (three or four).
- Put the most important layer (a dialog) on the lightest surface.
- If raised surfaces still look flat, add a 1px lit line along the edge that faces the light. neu fades such a "glint" in on dark surfaces only.

## Don't

- Don't turn shadows white to make them visible: that is the "glowing shadow" the reel calls out.
- Don't make text darker as surfaces get lighter; keep the same text tokens.

## Sources

- Reel: ale.uiux, "Dark mode from a light design: 5 rules (don't just invert it)", Dec 1 2026 (labelled AI content), https://www.instagram.com/reel/Dgayat5pgPa/
- Apple Human Interface Guidelines, Dark Mode: https://developer.apple.com/design/human-interface-guidelines/dark-mode
- neu, Theming (`--neu-glint`): https://neu.beyondtheinnovation.com/theming
- Google codelab, Design a dark theme with Material and Figma: https://codelabs.developers.google.com/codelabs/design-material-darktheme/
