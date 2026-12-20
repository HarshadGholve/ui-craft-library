---
name: Soft text on dark
slug: soft-dark-text
category: theming
sources: https://www.instagram.com/reel/Dgayat5pgPa/
idea: Use an off-white such as #E6E8EB for titles and a light grey such as #A0A6AE for everything secondary, instead of pure white for all text.
use: Lists, cards, dashboards and long reading in a dark theme.
avoid: #FFFFFF body text on near-black; greys so dim they fail 4.5:1 on the lightest surface.
timing: Not an animation
refs: https://codelabs.developers.google.com/codelabs/design-material-darktheme/ https://design.google/library/material-design-dark-theme https://developer.apple.com/design/human-interface-guidelines/dark-mode
a11y: #E6E8EB is 13.46:1 on #1C1F24 and 10.05:1 on #30353D; #A0A6AE is 6.74:1 and 5.03:1. Both pass everywhere on the reel's surfaces. Apple asks for 7:1 for small text in custom colours where you can.
port: --tx #E6E8EB and --tx2 #A0A6AE as solid colours. Material writes the same idea as white at 87% and 60% opacity; solid tokens are safer because opacity changes contrast on every surface. Drop the data-demo pure-white switch.
---

Code: `skills/ui-craft/code/soft-dark-text.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/theming.js`, block `ui('soft-dark-text', ...)`
Related: [Dark theme from tokens](dark-theme-tokens.md), [Contrast in every state](contrast-every-state.md), [Readable line length](readable-line-length.md).

## What the research says

Material builds dark text from white at three emphasis levels: 87% for high emphasis, 60% for medium and 38% for disabled. It avoids pure white because it can "vibrate" against dark backgrounds and appear to bleed. Google News chose light grey text that "reads clearly, with minimal vibration". The reel shows the same step: #FFFFFF at 100% crossed out, #E6E8EB ticked.

Two text tones also give the screen an order to read in: titles first, details second, without making everything bold.

## Do

- Use two text tokens, and let weight and size do the rest.
- Check the dimmer grey on the lightest surface it will sit on.

## Don't

- Don't make secondary text a third, fourth and fifth grey; two tones plus a disabled one are enough.
- Don't carry the light theme's grey into dark mode: #6B7280 on #1C1F24 is only 3.42:1.

## Sources

- Reel: ale.uiux, "Dark mode from a light design: 5 rules (don't just invert it)", Dec 1 2026 (labelled AI content), https://www.instagram.com/reel/Dgayat5pgPa/
- Google codelab, Design a dark theme with Material and Figma: https://codelabs.developers.google.com/codelabs/design-material-darktheme/
- Google Design, Material Design dark theme (how Photos, News, Calendar and Android Auto did it): https://design.google/library/material-design-dark-theme
- Apple Human Interface Guidelines, Dark Mode: https://developer.apple.com/design/human-interface-guidelines/dark-mode
