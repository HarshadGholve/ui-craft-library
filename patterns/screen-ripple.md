---
name: Screen ripple
slug: screen-ripple
category: signature
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: Tap anywhere and a wave runs out from your finger through the whole screen, bending the pictures and words it passes, like a stone dropped in a pond.
use: One rare, happy moment on a visual page: a photo picked, a scan that worked, a device paired, a surprise in a portfolio or a launch page.
avoid: Every tap, business screens, pages with a lot of text, video, very large areas, and people in the middle of a task.
timing: 1.1s; the front moves at 520px a second, rises fast and dies away
refs: https://developer.apple.com/videos/play/wwdc2024/10151 https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
a11y: The wave is decoration: the choice is also shown with a ring and aria-pressed. From the keyboard the wave starts in the middle of the tile. Under reduced motion there is no wave at all, only the selection.
port: An SVG filter bends the page: feDisplacementMap reads a small picture of a wave (feImage) and the script only stretches that picture and turns the strength down, so nothing is redrawn per frame. Set the filter's width and height to the size of the box. Put the filter on only while it runs: at rest the text must be drawn normally. BEND, SPEED and TIME set the feel; keep the R * .13 limit, which stops a young, narrow wave from folding the picture over itself. Bend one box of up to about 400px, not the whole desktop page. The bright ring on top needs no filter and carries the effect where the bend is missing. In a WebGL or native app use a shader instead.
---

Code: `skills/ui-craft/code/screen-ripple.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('screen-ripple', ...)`
Related: [Ripple tap](ripple-tap.md) for the small everyday version, [Refractive glass](lens-glass.md) uses the same filter to bend at an edge, [Dust away](dust-away.md), [Tactile press](tactile-press.md).

## Why it works

A normal ripple is painted on top of a button. This one moves the screen itself, so the page feels like a surface with depth, and the wave plainly starts where you touched it. Apple introduced the same effect at WWDC 2024 for that reason: a plain push animation "does not respond to where I touch it" and feels stiff.

The recipe from that talk: the further a point is from the finger, the later the wave reaches it; the height of the wave is a sine that fades out; each pixel is read from a spot slightly further in or out; and the crest is a little brighter.

## Do

- Start it at the exact point of the tap.
- Let the strength die before the front reaches the far corner.
- Take the filter off when it is over.

## Don't

- Don't tie information to it. It is over in a second.
- Don't use it often. In Apple's words, effects like this should be "pleasant to use well after the novelty has worn off", and this one is not a candidate for every tap.

## Limits

- The bend is drawn by the browser's SVG filters, which are heavier than transforms. On an old phone, keep the box small or show the ring only.
- Safari may hold on to an old filter picture (see [Refractive glass](lens-glass.md)). If the bend stays still there, the ring still runs.

## Checked

In a simulated page only (jsdom): the wave grows from the tap, its strength rises and falls to zero, and the filter is removed at the end. The bend itself was worked out from the numbers and drawn as still frames, not seen in a browser. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a shop grid: "Tap and a wave runs through the entire screen". It shows no code; the design, timings and code here are our own.
- Apple, WWDC 2024: Create custom visual effects with SwiftUI: https://developer.apple.com/videos/play/wwdc2024/10151
- MDN: feDisplacementMap: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap
- W3C: Understanding SC 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
