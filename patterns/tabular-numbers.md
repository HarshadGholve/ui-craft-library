---
name: Tabular numbers
slug: tabular-numbers
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Give every digit the same width so numbers line up in columns and stop jiggling when they change.
use: Prices, totals, tables, timers, counters, stock and score tickers, anything that updates live.
avoid: Running prose and big display headlines, where proportional digits read more naturally.
timing: Not an animation
refs: https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric https://jakub.kr/work/concentric-border-radius
a11y: Purely visual. Keep numbers as real text (not images) so screen readers and copy and paste still work.
port: One line: font-variant-numeric: tabular-nums on the number or its column. Right-align money columns. The ticking timer is demo only.
---

Code: `skills/ui-craft/code/tabular-numbers.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('tabular-numbers', ...)`
Related: [Number odometer](number-odometer.md) needs tabular digits too, or the rolling columns change width.

## Why it works

Most fonts use proportional digits by default: a 1 is narrower than an 8. In a column the decimal points drift, and in a live counter the whole number shifts sideways on every tick. Tabular figures (the OpenType `tnum` feature) give each digit one fixed width.

## Do

- Use it on any number that sits in a column or changes while people watch it.
- Right-align money and line up the decimal places.
- Check your font: the setting only works if the font ships tabular figures, and some fonts (Inter, for one) also change the shape of the digits when it is on.

## Don't

- Do not reach for a monospace font instead; it changes the letters too.
- Do not apply it to body text, where proportional digits look better.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- MDN: font-variant-numeric: https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric
- Jakub Krehel: Details that make interfaces feel better: https://jakub.kr/work/concentric-border-radius
