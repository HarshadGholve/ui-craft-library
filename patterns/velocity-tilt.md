---
name: Velocity tilt
slug: velocity-tilt
category: controls
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: A dragged label (a slider's value bubble, a dragged card) leans by how fast it is moving, trailing behind the move like something hanging from it, then springs upright when the drag slows.
use: Value bubbles on sliders, dragged cards and chips, playful pickers: anywhere a small object follows the finger.
avoid: Big angles, text people must read while it moves, dense data tools, and anything at all under reduced motion.
timing: Angle tracks speed with an 80ms follow, capped at about 12 to 15 degrees; returns with a springy 450ms ease (cubic-bezier(.3,1.6,.5,1)).
refs: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions https://developer.mozilla.org/docs/Web/CSS/rotate
a11y: Decoration only: the real control is a native range input with a label and aria-valuetext. Skip the tilt under prefers-reduced-motion.
port: On each input or pointermove, velocity = distance moved / time since the last event (px per ms). Set rotate to minus velocity times a factor, clamped, with transform-origin at the point where the bubble meets the thumb. Reset to 0deg after about 70ms without movement so the spring transition plays.
---

Code: `skills/ui-craft/code/velocity-tilt.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('velocity-tilt', ...)`
Related: [Range slider with bubble](range-slider.md), [Follow through](follow-through.md).

## Why it works

The reel's ninth effect: "Velocity Tilt. Draggable bubble tilts proportionally to drag speed." It is the animation principles of drag and follow-through in one line of maths. A stiff bubble that slides with the thumb feels like a sticker; one that lags and swings back feels like it has weight, so the control feels physical without any extra elements.

Tie the angle to speed, not to position, so a slow, careful drag keeps the bubble upright and readable, and only quick flicks get the swing.

## Do

- Clamp the angle and keep the pivot at the thumb.
- Let it settle with a small overshoot.
- Keep the value text upright when the drag is slow.

## Don't

- Do not tilt it by position, which leaves it crooked at rest.
- Do not run it under reduced motion.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- W3C, Understanding SC 2.3.3 Animation from interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
- MDN, rotate property: https://developer.mozilla.org/docs/Web/CSS/rotate
