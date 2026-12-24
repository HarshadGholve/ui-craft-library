---
name: Glass dock
slug: glass-dock
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/
idea: One quiet frosted control bar floating over the hero holds the only actions, instead of buttons scattered around the page.
use: Product heroes with a few choices (colour, size) and one action; media and 3D viewers.
avoid: Busy or high-contrast backgrounds behind the glass, long forms, and pages with many actions.
timing: Background tint 400ms (demo)
refs: https://www.nngroup.com/articles/glassmorphism/ https://www.nngroup.com/articles/liquid-glass/
a11y: Glass must still give text and controls enough contrast. Provide a solid fallback where backdrop-filter is missing and for prefers-reduced-transparency. Swatches need names (aria-label) and a pressed state.
port: backdrop-filter: blur(16px) saturate(160%) on a faint white fill with a 1px light border and an inset top highlight. Keep the @supports and prefers-reduced-transparency fallbacks.
---

Code: `skills/ui-craft/code/glass-dock.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('glass-dock', ...)`
Related: [Refractive glass](lens-glass.md) bends the background at the rim instead of blurring it.

## Why it works

The first reel's fifth step: a liquid-glass control dock, with zero clutter. Grouping every action into one floating bar keeps the hero empty and makes the controls feel like part of the product rather than the page.

NN/g defines glassmorphism as translucency layered to create depth between foreground and background. Their advice: keep text legible on the glass, blur more over busy backgrounds, use the effect sparingly, and let people reduce transparency. Their review of Apple's Liquid Glass in iOS 26 shows what goes wrong when contrast is ignored.

## Do

- Keep one dock, with at most a few controls and one primary action.
- Test contrast over the busiest part of the background.
- Fall back to a solid surface when blur is not supported or transparency is reduced.

## Don't

- Do not make every card glass; it only works as the exception.
- Do not put long text on glass.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- NN/g, Megan Brown: Glassmorphism, definition and best practices (2024): https://www.nngroup.com/articles/glassmorphism/
- NN/g: Liquid Glass is cracked, and usability suffers in iOS 26: https://www.nngroup.com/articles/liquid-glass/
