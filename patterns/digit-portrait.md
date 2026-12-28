---
name: Digit portrait
slug: digit-portrait
category: signature
sources: https://www.instagram.com/reel/DhdEl22slA_/
idea: A picture made of nothing but small digits. They stream in and form it, and when the camera dives in, each digit gives way to finer ones, so the picture holds up close.
use: One hero moment where numbers are the story: a data or AI portfolio, a product launch, an event page, a poster.
avoid: Business screens, small thumbnails, pages that already have a signature effect, a face used without that person's permission, and any picture people must read accurately (use the real photo).
timing: 2.7s for the digits to arrive, 3.2s to dive in, 1.7s to come back, 0.75s to scatter
refs: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices https://threejs.org/docs/pages/InstancedMesh.html https://webglfundamentals.org/webgl/lessons/webgl-qna-working-around-gl_pointsize-limitations-webgl.html https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
a11y: The canvas has role="img" and a label that says what the picture shows; the digits themselves mean nothing and are never announced. Everything a tap on the picture does, a real button does too. Under reduced motion the finished picture is there at once, the dive becomes a 150ms fade to the close view, and nothing scatters or follows the cursor. Text over the digits sits on solid black.
port: Plain WebGL, no library. Swap the painted eye for your own picture by setting pic to { canvas, focus, deep, levels, colour, cover, edge, lo, hi }; "Use my photo" shows how for a file, which never leaves the device. cellPx sets how fine the digits are and is the main speed control; a device that keeps dropping frames gets bigger ones by itself. Keep the frame loop that stops when nothing changes, the context-lost handlers and the plain-picture fallback. In a Three.js project the same shaders work in a ShaderMaterial on Points. Call the cleanup of your framework on unmount (cancel the frame, disconnect both observers). Leave out .dp-tip.
---

Code: `skills/ui-craft/code/digit-portrait.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('digit-portrait', ...)`
Related: [Text decode](text-decode.md) for one headline made of scrambling letters, [Scroll zoom reveal](scroll-zoom-reveal.md) for a dive driven by scroll, [Eclipse toggle](eclipse-toggle.md) for another single showpiece, [Film grain](film-grain.md) for texture without any script.

## Why it works

From far away the eye joins the digits into a picture. Up close it can only see digits. The dive crosses that line while you watch, and that is the whole trick: the same thing is two things.

Four parts make it:

1. **The picture is a brightness map.** For each digit, the graphics card looks up the picture at that spot. Dark spots get faint, thin digits such as 1 and 7; bright spots get strong, full ones such as 8 and 6.
2. **The digits are one drawing.** All ten sit on one small sheet, and tens of thousands of them go to the graphics card in one call. MDN gives the same advice: batch the sprites, share one texture.
3. **The arrival has a direction.** Digits stream in from the left and the right side settles first, so the picture develops. The eye stays shut until it has formed, then opens.
4. **Finer digits take over.** Halfway through a dive, one layer fades out while a layer with digits half the size fades in. Without this the picture falls apart into a few huge numbers.

## Do

- Choose a picture with strong light from one side and a black background. Contrast does most of the work.
- Give the dive a target worth reaching: an eye, a logo, a signature.
- Keep the digits in the picture's own colours, or in one warm white.
- Stop drawing when nothing moves and when it is off screen.

## Don't

- Don't make one page element per digit. A browser can't move 70,000 of them.
- Don't use a flat, evenly lit photo. It turns into grey noise.
- Don't loop the arrival. Once is a moment; a loop is a screensaver.
- Don't put text on top of the digits without a solid backing.

## Limits

- Some graphics cards cap how large a single point may be (one report found 63px). The digits here stay under that. For bigger ones, draw small rectangles instead (WebGL Fundamentals).
- Checked by us in Chrome only, with software graphics, so not for speed on a real phone.

## Sources

- Reel: written.ascii, "Not pixels. Not paint. Just numbers.", Dec 27 2026, https://www.instagram.com/reel/DhdEl22slA_/ . It shows a woman's portrait and some of its code: a web page using Three.js that reads a photo at several resolutions. The eye, the shaders and all code here are our own.
- MDN: WebGL best practices: https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
- Three.js: InstancedMesh, for the library route: https://threejs.org/docs/pages/InstancedMesh.html
- WebGL Fundamentals: Working around gl_PointSize limitations: https://webglfundamentals.org/webgl/lessons/webgl-qna-working-around-gl_pointsize-limitations-webgl.html
- W3C: Understanding SC 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
