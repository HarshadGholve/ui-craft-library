---
name: Design with ugly data
slug: ugly-data
category: ai-tells
sources: https://alistapart.com/article/design-with-difficult-data
idea: Build and review every screen with the longest name, the empty field, the zero, the minus and the huge number, not with John Doe.
use: Lists, tables, cards, invoices, profiles, anything filled from a database.
avoid: Real people's data in test files. Make up names that are as awkward as real ones.
timing: Not an animation
a11y: Truncated text needs a way to be read in full. Give text in another script a lang attribute so that screen readers switch voice.
port: Port the decisions, not the names: names wrap (overflow-wrap: anywhere, min-width: 0 on the grid cell), long emails shorten with an ellipsis, a missing value gets words, zero and minus get their own words. Keep the ugly set as a fixture for every new screen.
---

Code: `skills/ui-craft/code/ugly-data.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('ugly-data', ...)`. Switch between Demo data and Real life in both states.
Related: [Long and Devanagari text](long-localized-text.md), [Five states, one screen](five-states.md), [Tabular numbers](tabular-numbers.md), [Fit the space, not the screen](fit-the-container.md).

## Why it reads as AI-made

Generated screens come with short names, round amounts and nothing missing. They look finished because the data was chosen to fit. A List Apart calls the cure difficult data: use real long names, missing photos and translated labels from the start.

The first real customer brings a 28-letter name, no email and a credit note, and the screen prints "null".

## Do

- Ask the assistant for ten awful records and use them in every preview.
- Decide the words for missing, zero and negative once.
- Take the initial from whole characters, not from bytes.

## Don't

- Don't cut a person's name.
- Don't show "null", "undefined", "NaN" or "₹-450".

## How sure is this

Common practice, well argued in the source, not measured there. All names are invented. The design, the words and the code here are our own.

## Sources

- A List Apart, Design with difficult data: https://alistapart.com/article/design-with-difficult-data
