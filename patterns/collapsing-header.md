---
name: Collapsing header
slug: collapsing-header
category: signature
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: On a detail screen the big hero image scrolls away slower than the content, softly zooms and blurs, its title fades, and a compact bar with the same title fades in at the top, so you always know where you are.
use: Detail screens with a hero image: a place, a product, a profile, an article on a phone.
avoid: Screens without a strong image, lists people scroll through quickly, and text that moves with the image.
timing: Scroll-linked over the first 70 to 80px of scroll; image moves at 0.3 to 0.4x the body speed, scales up to about 1.2x and blurs up to 4px; compact bar fades in over the same range.
refs: https://m1.material.io/patterns/scrolling-techniques.html https://developer.android.com/reference/kotlin/androidx/compose/material3/LargeTopAppBar.composable https://www.nngroup.com/articles/parallax-usability/
a11y: The compact bar repeats the title, so hide it from screen readers (aria-hidden) and keep the real heading in the content. Under reduced motion the image stays still and the bar simply appears once the hero has scrolled away.
port: Inside the scrolling element, put the image layer in an overflow-hidden header. A passive, rAF-throttled scroll handler sets --p (0 to 1) and --y (scrollTop x 0.6) on a wrapper; the image uses translateY(var(--y)) scale() blur(), the title opacity 1 - p, the bar opacity p. Where supported, animation-timeline: scroll() does the same without script.
---

Code: `skills/ui-craft/code/collapsing-header.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('collapsing-header', ...)`
Related: [Depth layers](depth-layers.md) for landing-page heroes, [Rubber band edge](rubber-band.md).

## Why it works

The reel's nineteenth effect: "Parallax Header Collapse. Hero scales, blurs, and moves slower than the scrolling body." Material's scrolling techniques describe the app version: a flexible space holds the image, the content pushes it up as you scroll, and the title shrinks into the toolbar, which returns when you scroll back to the top. Android's large top app bar does the same with its collapsing behaviour. The slower image and the blur add depth and push the image into the background, so the content you scrolled to becomes the focus.

NN/g's parallax research still applies: keep it subtle, keep text still and give a reduced-motion path.

## Do

- Collapse into a bar that names the screen.
- Keep the scroll range short, so the bar is there after one flick.
- Stop all movement once the hero is gone.

## Don't

- Do not move or blur text.
- Do not hide the back or share actions while the header collapses.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- Material Design (v1), scrolling techniques (flexible space with image): https://m1.material.io/patterns/scrolling-techniques.html
- Android Developers, LargeTopAppBar (Compose Material 3): https://developer.android.com/reference/kotlin/androidx/compose/material3/LargeTopAppBar.composable
- NN/g, Sherwin (2019), on parallax scrolling and usability: https://www.nngroup.com/articles/parallax-usability/
