---
name: Desaturate the brand on dark
slug: desaturate-brand-dark
category: theming
sources: https://www.instagram.com/reel/Dgayat5pgPa/
idea: Give the brand colour a lighter, less saturated dark-theme value (the reel takes #3D5AFE from 76% to 45% saturation, giving #8C9EFF) so it stops glowing and passes contrast.
use: Primary buttons, links, selected states, chart highlights and focus rings in a dark theme.
avoid: The light theme's vivid brand on a dark surface; desaturating so far that the brand is lost.
timing: Not an animation
refs: https://design.google/library/material-design-dark-theme https://codelabs.developers.google.com/codelabs/design-material-darktheme/ https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
a11y: #3D5AFE as link text on #1C1F24 is 3.22:1 (fails); #8C9EFF is 6.65:1. On a #8C9EFF button, dark text #121417 (7.42:1) passes and white does not, so the label colour changes with the theme (--on-br).
port: --br #8C9EFF with --on-br #121417 in dark; --br #3D5AFE with --on-br #FFFFFF in light. Drop the saturation slider: it is a gallery control. Keep the hue; change saturation and lightness only.
---

Code: `skills/ui-craft/code/desaturate-brand-dark.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/theming.js`, block `ui('desaturate-brand-dark', ...)`
Related: [Dark theme from tokens](dark-theme-tokens.md), [Von Restorff effect](von-restorff.md), [Midnight neon](palette-midnight-neon.md).

## What the research says

Google's design team found that colours chosen for light backgrounds "look dramatically different" on dark ones; Calendar built a system for desaturating hues and setting brightness, and Material recommends lighter tonal variants because saturated colours vibrate against dark backgrounds and are harder to read.

Contrast says the same: a saturated mid-blue is dark, so it sits too close to a dark surface. A lighter, softer version of the same hue reads as the same brand and passes.

## Do

- Keep the hue and change saturation and lightness.
- Re-check the label on the brand button: it often has to switch from white to dark.
- Use the brand for the one main action, as in light mode.

## Don't

- Don't use the light theme's brand hex for text on dark.
- Don't add a glow to make the brand pop; that is the "neon blue" the reel warns about.

## Sources

- Reel: ale.uiux, "Dark mode from a light design: 5 rules (don't just invert it)", Dec 1 2026 (labelled AI content), https://www.instagram.com/reel/Dgayat5pgPa/
- Google Design, Material Design dark theme (how Photos, News, Calendar and Android Auto did it): https://design.google/library/material-design-dark-theme
- Google codelab, Design a dark theme with Material and Figma: https://codelabs.developers.google.com/codelabs/design-material-darktheme/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
