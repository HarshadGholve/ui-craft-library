---
name: Film grain
slug: film-grain
category: editorial
sources: https://www.instagram.com/reel/Dg5ThLByVmU/
idea: Lay a faint noise texture over flat gradients so they feel printed and physical instead of digital.
use: Hero gradients, large colour fields, dark backgrounds, posters and cards with soft colour.
avoid: Over text-heavy areas, small UI, or so strong that it looks dirty; animated grain over large areas (it repaints).
timing: Not an animation
refs: https://blog.master.dev/grainy-gradients/ https://www.freecodecamp.org/news/grainy-css-backgrounds-using-svg-filters/
a11y: Keep the grain faint (opacity about 0.15 to 0.3) so it does not lower text contrast. Mark the SVG aria-hidden.
port: An inline SVG with feTurbulence (fractalNoise, baseFrequency about 0.8, 3 octaves) and a desaturate step, stretched over the gradient with mix-blend-mode: overlay and low opacity. Give the filter a unique id. Drop the slider (data-demo).
---

Code: `skills/ui-craft/code/film-grain.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('film-grain', ...)`

## Why it works

From the second reel's seventh tip: flat, smooth gradients look digital and generated, so add some grain. Noise also hides banding, the visible steps that appear in wide, smooth gradients.

SVG's feTurbulence filter generates the noise in the browser, so there is no image to download. fractalNoise gives an even, film-like texture; higher baseFrequency means finer grain. Keep numOctaves at 3 or 4, since more costs performance and adds little. Blending the noise with overlay keeps the gradient's colours while adding texture.

## Do

- Keep it subtle: you should notice it only when it is removed.
- Use sRGB colour interpolation on the filter so it looks the same across browsers.

## Don't

- Do not animate full-screen grain.
- Do not put grain under small text.

## Sources

- Reel: Charles Liu (charles.unemployed), "10 underrated tips to unslop your website", Dec 2026, https://www.instagram.com/reel/Dg5ThLByVmU/
- Frontend Masters blog: Grainy gradients: https://blog.master.dev/grainy-gradients/
- freeCodeCamp: Grainy CSS backgrounds using SVG filters: https://www.freecodecamp.org/news/grainy-css-backgrounds-using-svg-filters/
