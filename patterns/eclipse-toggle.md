---
name: Eclipse toggle
slug: eclipse-toggle
category: signature
sources: https://www.instagram.com/reel/DhSgG0INYA_/
idea: A clear glass switch where the sun slides across, goes through a full eclipse in the middle and comes out as the moon, while the whole scene falls from day to night with it.
use: The one theme or day/night switch on a landing page, portfolio, smart-home or weather screen, where the change of mood is the point.
avoid: Settings lists, work tools and anything switched many times a day (use Day and night toggle or Toggle); more than one on a page.
timing: 1500ms for a full trip, slow at both ends and again at the eclipse; 350 to 1250ms when reversed part-way; press squash 220ms
refs: https://www.space.com/37744-eclipse-phenomena.html https://www.nngroup.com/articles/toggle-switch-guidelines/ https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements https://aave.com/design/building-glass-for-the-web
a11y: One real button with role="switch", aria-checked and a visible label that says what "on" means ("Night mode"). aria-checked and the real theme change at once; the 1.5 seconds are only the picture catching up. Tap, Space and Enter do everything the drag does. Under reduced motion it jumps to the end and only the colours fade.
port: Everything is drawn from one number, p, from 0 (day) to 1 (night), so the tap, the drag and the way back share one draw(p). Replace the painted dunes with two pictures of the same place in identical framing, set as --day and --night. The glass knob holds a second copy of both pictures, moved against the knob so the view stays put, and bent by the lens filter (see Refractive glass). Travel, lens size and picture size repeat CSS values; change them together. Give the SVG ids unique names if there are two on a page. Leave out .ec-tip.
---

Code: `skills/ui-craft/code/eclipse-toggle.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('eclipse-toggle', ...)`
Related: [Day and night toggle](day-night.md) for the small everyday version, [Refractive glass](lens-glass.md) for the material, [Dark mode wipe](dark-mode-wipe.md) for changing the page itself, [Dark theme from tokens](dark-theme-tokens.md) for the colours, [Pull-cord lamp sign-in](pull-cord-lamp.md) for another light-led moment.

## Why it works

Most sun-to-moon switches swap one icon for another. Here the change has a reason: what turns a sun into a crescent is something dark passing in front of it. So the middle of the trip, usually the part nobody looks at, becomes the best frame.

The order follows a real eclipse. As the sun is covered, its light breaks into beads at the edge, the last bead next to the thin bright ring looks like a diamond ring, and then the corona glows around the dark disc (Space.com). In the switch:

| p | What happens |
|---|---|
| 0 to 0.3 | The knob sets off and stretches; the moon outline ahead of it fades out |
| 0.2 to 0.42 | The rays turn gold and sink behind the disc; the sky darkens |
| 0.42 to 0.57 | Totality: a thin gold ring, a glow, one bright bead; the scene is at its darkest |
| 0.57 to 0.88 | The shadow slides off to the upper right and leaves a crescent; the scene lifts a little |
| 0.72 to 1 | A quiet sun outline appears where the sun was, to show the way back |

The reel plays this as a slow showpiece of about two to three seconds each way. The demo takes 1.5 seconds and lingers only on the eclipse.

## Do

- Drive it all from one number. Then a drag can stop on the eclipse, and a second tap can turn round from wherever it is.
- Slow down in the middle. Without the pause the ring lasts a few frames and nobody sees it.
- Let the scene be darkest at totality and lift slightly after, so night has some light in it.
- Keep both pictures in exactly the same framing; only the light changes.
- Always show the other option as a thin outline, so people can see where the switch goes.

## Don't

- Don't make the page wait for the animation. NN/g: a switch should take effect immediately.
- Don't make dragging the only way. WCAG 2.5.7 asks for a tap that does the same.
- Don't add a sparkle icon for the bright bead. A small round flare reads as light; a four-point star reads as an AI button.
- Don't use it where day and night change nothing around it. The scene is half of the effect.

## Sources

- Reel: uimunna (Niaz Mohammad), "Day / Night Toggle", Dec 23 2026, https://www.instagram.com/reel/DhSgG0INYA_/ . No code was shown; the dunes, the timings and all code here are our own.
- Space.com: Eclipse phenomena, what to watch for (beads, diamond ring, corona): https://www.space.com/37744-eclipse-phenomena.html
- NN/g, Alita Kendrick: Toggle-switch guidelines (2018): https://www.nngroup.com/articles/toggle-switch-guidelines/
- W3C: Understanding SC 2.5.7 Dragging Movements: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
- Aave: Building glass for the web (the lens filter): https://aave.com/design/building-glass-for-the-web
