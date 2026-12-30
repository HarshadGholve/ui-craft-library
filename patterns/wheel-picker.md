---
name: Wheel picker
slug: wheel-picker
category: controls
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: Numbers printed on a drum. You flick it, it rolls on, slows down and clicks into place, and the row in the middle is the answer.
use: Short values with a natural order that people set by feel on a phone: a timer, an alarm, a height or weight, a rough duration.
avoid: Birth dates and years (too far to spin), exact amounts of money, long or unordered lists, desktop forms where typing is faster, and lists of fewer than five.
timing: The browser's own scroll physics; it settles on a row about 140ms after the last movement
refs: https://developer.apple.com/design/human-interface-guidelines/pickers https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton
a11y: Each wheel is one role="spinbutton" with a label and a spoken value ("25 minutes"). Up and Down move one, Page Up and Page Down five, Home and End go to the ends, and typing digits sets the number. Tapping a row brings it to the middle, so a drag is never needed. The full answer is written out below. Under reduced motion key presses jump instead of rolling.
port: It is a real scrolling list with scroll-snap, so flicks, wheels and trackpads feel right without any physics code. Script only bends the rows round a drum: ROW and DRUM must match the CSS. The list is repeated five times and quietly returns to the middle copy when it stops, which is what makes 59 roll over to 0. For minutes in a booking form use steps of 5 or 15. In a plain form, offer <input type="time"> first.
---

Code: `skills/ui-craft/code/wheel-picker.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('wheel-picker', ...)`
Related: [Rotary dial](rotary-dial.md) for a level, [Stepper](stepper.md) for small counts, [Detent scrubber](detent-scrubber.md), [Tabular numbers](tabular-numbers.md), [Show format hints upfront](format-hints.md).

## Why it works

A drum shows where you are, what comes next and what came before, in one glance. It also cannot hold a wrong value: there is no 75th minute to type.

The feel comes from two parts. The flick has weight, because the browser's own scrolling does it. And it never stops between two numbers, because scroll snapping pulls it onto a row.

Apple's guidance sets the limits. Use a picker for medium to long lists, with values people can predict without seeing them, close to the field it belongs to. For a short list it is too heavy, and for a very long one a list with search is quicker. It also suggests larger steps for minutes.

## Do

- Bend the rows with `sin`, not just by shrinking them. The rows at the edge must crowd together, or it reads as a flat list with a fade.
- Keep the units still beside the middle row.
- Write the result out in words under the wheel.

## Don't

- Don't make spinning the only way. Typing is quicker for anyone who knows the number.
- Don't trap the page: `overscroll-behavior: contain` keeps a flick inside the wheel, so leave free space beside it for scrolling the page.

## Checked

In a simulated page only (jsdom): arrow keys, Home, End, typed digits and tapping a row all land on the right number, and 59 rolls over to 0. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a timer with hours, minutes and seconds: "Scroll around like a real dial and click into place". It shows no code; the design, timings and code here are our own.
- Apple, Human Interface Guidelines: Pickers: https://developer.apple.com/design/human-interface-guidelines/pickers
- W3C ARIA Authoring Practices, spinbutton: https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton
