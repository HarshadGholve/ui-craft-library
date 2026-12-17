---
name: Number odometer
slug: number-odometer
category: signature
sources: https://www.instagram.com/reel/DhB18uut7Kn/
idea: Each digit rolls into place.
use: Totals, revenue, counters.
avoid: Numbers that change many times a second.
timing: 900ms
a11y: Expose the final number as text (aria-label or a visually hidden span); hide the rolling digit columns.
port: One digit column per character; rebuild the columns when the number of digits changes. Format the number for the locale before splitting it.
---

Code: `skills/ui-craft/code/number-odometer.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('number-odometer', ...)`
Related: [Tabular numbers](tabular-numbers.md) keeps the digit columns the same width.
