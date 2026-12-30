---
name: Number odometer
slug: number-odometer
category: signature
sources: https://www.instagram.com/reel/DhB18uut7Kn/ https://www.instagram.com/reel/Dhga_iNRW4_/
idea: Only the digits that changed roll, one step at a time, up when the number grows and down when it falls, with a little blur while they move.
use: A total next to a slider or stepper, a price that follows a choice, revenue and counters.
avoid: Live feeds that never rest, tables full of numbers, and figures people are copying down.
timing: 280ms in, 200ms out; a faster change takes over at once
a11y: Hide the moving digits (aria-hidden) and give the number as text: aria-valuetext on the slider, or a visually hidden span when there is no control. Under reduced motion the new digits fade in.
port: Format the number for the locale first, then split it into cells, and match cells from the right so a new digit does not make the rest jump. A column holding 0 to 9 that slides is the other way to build it, but from 9 to 0 it runs back through every digit; swapping old for new always moves one step. Needs tabular numbers.
---

Code: `skills/ui-craft/code/number-odometer.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('number-odometer', ...)`
Related: [Tabular numbers](tabular-numbers.md) keeps the digit columns the same width.

## What the Dec 28 reel added

"The digits roll up one number at a time and blur as they move." The first version of this card rolled whole columns of digits for 0.9 seconds. That suits a number that appears once, but not one that follows a finger. This version moves one step per change, knows up from down, and leaves the digits that did not change alone. Drag the slider, or use the arrow keys.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/
