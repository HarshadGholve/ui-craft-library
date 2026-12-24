---
name: Rotary dial
slug: rotary-dial
category: soft-ui
sources: https://neu.beyondtheinnovation.com/inspiration
idea: A knob you turn by its rim: a ring of ticks lights up from cool to warm as it goes, each whole step gives a small kick, and the number stays upright in the middle.
use: Values people think of as a turn or a rough level: thermostat, volume, brightness, pan, angle.
avoid: Prices, quantities, dates and anything that needs an exact number (use a field or a stepper); several dials in a row.
timing: Follows the finger live, settles on the nearest step on release; tick kick 300ms
refs: https://www.nngroup.com/articles/sliders-knobs/ https://www.w3.org/WAI/ARIA/apg/patterns/slider/ https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
a11y: role="slider" with aria-valuenow and aria-valuetext ("21 degrees"); arrows move one step, Page Up and Page Down five, Home and End go to the ends. The minus and plus buttons do the same job without a drag. The number is always shown, so colour is never the only sign.
port: Shadows follow --light, one angle set on :root for the whole page (see One-surface theme). Everything is drawn from one value in set(v). MIN, MAX and SWEEP (270 degrees) set the range; the ticks are built from the same numbers. Size it with --z. Dragging adds the change in angle, so grabbing never makes the value jump. The skirt and the mark turn; the lit face and the shadow must not. navigator.vibrate has limited support, so the kick carries the feedback.
---

Code: `skills/ui-craft/code/rotary-dial.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/soft-ui.js`, block `ui('rotary-dial', ...)`
Related: [Range slider with bubble](range-slider.md) (the better choice for most values), [Detent scrubber](detent-scrubber.md), [Stepper](stepper.md), [Lamp-lit panel](lamp-lit-panel.md).

## Why it works, and when it doesn't

A dial is a familiar object, and the lit arc shows the level at a glance. But NN/g is clear about its limits: virtual knobs are physically hard to work with a mouse or trackpad, and they suit values that go round, such as an angle or left-right pan. For a value with a clear start and end, a straight slider is a good default, and for an exact number it should be paired with a text box.

So this one is built to take some of the difficulty out:

- Turn from anywhere. Only the change in angle counts, so there is no small handle to catch.
- Settle on whole steps, with a kick on the tick that caught it.
- Keep minus and plus beside it for exact changes.

## Do

- Print the value large, in the middle, with tabular figures.
- Leave an open gap at the bottom, so the ends of the range are plain to see.
- Set `touch-action: none` on the dial only, so the rest of the page still scrolls.

## Don't

- Don't rotate the shading with the knob. A highlight that spins gives away that the light is painted on.
- Don't make turning the only way to change the value (WCAG 2.5.7).

## Sources

- neu, Inspiration (the players and drum machine it studied): https://neu.beyondtheinnovation.com/inspiration . neu itself has no dial: its "Knob" is the shared round handle of its switch and slider. This dial is our own.
- NN/g, Page Laubheimer: Sliders, Knobs, and Matrices (2017): https://www.nngroup.com/articles/sliders-knobs/
- W3C ARIA Authoring Practices, slider: https://www.w3.org/WAI/ARIA/apg/patterns/slider/
- W3C: Understanding SC 2.5.7 Dragging Movements: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
