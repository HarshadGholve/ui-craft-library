---
name: Dark theme from tokens
slug: dark-theme-tokens
category: theming
sources: https://www.instagram.com/reel/Dgayat5pgPa/
idea: Build dark mode by giving the same role tokens (page, surface, text, secondary text, brand) a second set of values, never by inverting the light design.
use: Adding dark mode to any app or site that already has a light design; setting up a design system's colour tokens.
avoid: filter: invert() or a hue-rotate trick on the whole page; hard-coded colours inside components; an in-app theme switch that ignores the system setting.
timing: Theme swap 200ms colour fade (demo)
refs: https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode https://developer.apple.com/design/human-interface-guidelines/dark-mode https://codelabs.developers.google.com/codelabs/design-material-darktheme/
a11y: Follow prefers-color-scheme by default and set color-scheme: light dark on :root so form controls and scrollbars switch too. Check every text token against every surface in both themes (4.5:1 for text, 3:1 for icons and borders).
port: Components read only var(--bg), var(--s1), var(--tx), var(--tx2), var(--br), var(--on-br) and so on; the theme classes (or light-dark() values on :root) only swap those tokens. Drop the data-demo Inverted option: it shows the mistake. The dark values are in the four other theming cards (no-pure-black, elevation-by-lightness, soft-dark-text, desaturate-brand-dark); map them to the project's tokens.
---

Code: `skills/ui-craft/code/dark-theme-tokens.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/theming.js`, block `ui('dark-theme-tokens', ...)`
Related: [No pure black](no-pure-black.md), [Elevation by lightness](elevation-by-lightness.md), [Soft text on dark](soft-dark-text.md), [Desaturate the brand on dark](desaturate-brand-dark.md), [Contrast in every state](contrast-every-state.md), [Dark mode wipe](dark-mode-wipe.md) and [Day and night toggle](day-night.md) for the switch itself.

## Why it works

Inverting flips every value: the page goes pure black, text pure white, dark shadows turn into glows and the brand colour stays as saturated as it was, so it looks neon. Apple's guidelines say the same thing in their own words: dark colours "aren't necessarily inversions of their light counterparts", and they ask for colours that adapt (semantic colours with a bright and a dim variant) rather than hard-coded values.

When each component only asks for a role (page, card, text, brand), a theme is one set of values, and the whole screen changes together.

## The reel's token pairs

| Role | Light | Dark |
|---|---|---|
| Page | `#F4F5F8` | `#121417` |
| Surface | `#FFFFFF` | `#1C1F24` |
| Surface +2 | `#FFFFFF` | `#262A31` |
| Text | `#14161A` | `#E6E8EB` |
| Text 2 | `#6B7280` | `#A0A6AE` |
| Brand | `#3D5AFE` | `#8C9EFF` |

One fix: the reel's light secondary text `#6B7280` passes on the white card (4.83:1) but not on the `#F4F5F8` page (4.43:1). The demo uses `#5B6270` (5.62:1 on the page, 6.13:1 on white).

## Do

- Name tokens by role, not by colour (`--surface`, not `--white`).
- Set `color-scheme: light dark` on `:root` (not only on `body`) so native controls and scrollbars follow.
- Start from the system setting; if you offer a switch, save the choice.
- Check every text and icon token on every surface in both themes.

## Don't

- Don't ship `filter: invert(1)`: photos, logos and shadows invert with it.
- Don't let components keep a stray hex value; that is where dark mode breaks.

## Sources

- Reel: ale.uiux, "Dark mode from a light design: 5 rules (don't just invert it)", Dec 1 2026 (labelled AI content), https://www.instagram.com/reel/Dgayat5pgPa/
- Apple Human Interface Guidelines, Dark Mode: https://developer.apple.com/design/human-interface-guidelines/dark-mode
- Chrome for Developers, Dark mode guide (color-scheme, light-dark(), tokens): https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode
- Google codelab, Design a dark theme with Material and Figma: https://codelabs.developers.google.com/codelabs/design-material-darktheme/
