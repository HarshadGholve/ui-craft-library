---
name: No pure black
slug: no-pure-black
category: theming
sources: https://www.instagram.com/reel/Dgayat5pgPa/
idea: Make the dark page a very dark grey such as #121417, not #000000, so light text is softer and there is room for surfaces to step up.
use: The base (page) colour of any dark theme.
avoid: Pure #000000 pages with pure white text; going so light (around #202328) that dark mode reads as grey.
timing: Not an animation
refs: https://codelabs.developers.google.com/codelabs/design-material-darktheme/ https://design.google/library/material-design-dark-theme
a11y: Dark grey still leaves lots of contrast: #E6E8EB on #121417 is 15.03:1 and #A0A6AE is 7.52:1. Black is not needed for legibility.
port: Use #121417 (or the project's own near-black) as --bg and build surfaces from it. Drop the page-colour slider: it is a gallery control. If the product has an OLED "true black" option, keep it as a separate, opt-in theme.
---

Code: `skills/ui-craft/code/no-pure-black.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/theming.js`, block `ui('no-pure-black', ...)`
Related: [Dark theme from tokens](dark-theme-tokens.md), [Elevation by lightness](elevation-by-lightness.md).

## What the research says

Material's dark theme uses a dark grey, #121212, for the bottom layer. Google's design team chose "a dark gray rather than pure black" for Photos and used the same deep grey in News and charcoal in Calendar, because bright photos and text sit better on it. On black, small white text "contrasts too heavily" and seems to blur.

The other reason is structure: when the page is black, nothing can be darker, so every surface has to be lighter, and the first step from black is easy to miss.

## Do

- Pick a near-black with a tiny hint of the brand hue (the reel's #121417 is a cool grey).
- Keep one page colour; show depth with lighter surfaces on top of it.

## Don't

- Don't use #000000 with #FFFFFF text as the default dark theme.
- Don't go so light that the page looks grey and the cards above it lose their step.

## Sources

- Reel: ale.uiux, "Dark mode from a light design: 5 rules (don't just invert it)", Dec 1 2026 (labelled AI content), https://www.instagram.com/reel/Dgayat5pgPa/
- Google codelab, Design a dark theme with Material and Figma: https://codelabs.developers.google.com/codelabs/design-material-darktheme/
- Google Design, Material Design dark theme (how Photos, News, Calendar and Android Auto did it): https://design.google/library/material-design-dark-theme
