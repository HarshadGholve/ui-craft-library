---
name: Magnetic button
slug: magnetic-button
category: editorial
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: As the pointer comes close, the main call to action leans a few pixels toward it and its label leans a little further, then springs back when the pointer leaves, so the one button that matters feels alive.
use: One hero call to action on a desktop landing page or portfolio.
avoid: Touch screens, every button on a page, forms and toolbars, and big pulls that make the button hard to hit.
timing: Follows the pointer (120ms ease-out); springs back over 500ms (cubic-bezier(.3,1.5,.5,1)). Pull about 0.2 of the distance, capped near 10px; label travels 1.6 times the button.
refs: https://motion.dev/blog/introducing-magnetic-cursors-in-motion-cursor https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
a11y: Purely decorative: the button works the same without it and keeps its focus ring. Turn it off for prefers-reduced-motion and for coarse pointers.
port: On pointermove inside a zone around the button, read the offset from the button's centre and set four custom properties (--bx/--by on the button, --lx/--ly on the label) used by the translate property, so it doesn't fight other transforms. Clear them on pointerleave so the spring transition plays. Check matchMedia('(pointer: fine)') and reduced motion before adding the listener.
---

Code: `skills/ui-craft/code/magnetic-button.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('magnetic-button', ...)`
Related: [Cursor tilt](cursor-tilt.md) (pick one pointer effect per page), [One hero moment](one-hero-moment.md).

## Why it works

The reel's third effect: "Magnetic Button. Button leans toward cursor; label leans slightly further." The pull rewards the pointer for heading to the main action, and moving the label further than its pill adds a hint of depth, as if the text floats above the button. Motion's magnetic cursor tools (Perry, 2025) describe the same "pull" toward buttons and links, and ask that every cursor effect respects reduced motion.

## Do

- Use it on one button, the one you most want clicked.
- Keep the pull small, so the button is still where people aim.
- Spring back with a slight overshoot when the pointer leaves.

## Don't

- Do not run it on touch, where there is no hover.
- Do not move the button so far that it slips out from under the pointer.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- Motion, Matt Perry: Introducing magnetic cursors in Motion Cursor (2025): https://motion.dev/blog/introducing-magnetic-cursors-in-motion-cursor
- W3C, Understanding SC 2.3.3 Animation from interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
