---
name: Print-ready document
slug: print-document
category: business
sources: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing https://developer.mozilla.org/en-US/docs/Web/CSS/break-inside
idea: A print stylesheet turns the screen into a clean A4 page: app chrome and buttons hidden, black on white, table headers repeated on every page, rows and totals never split, and link addresses written out after body links.
use: Invoices, quotes, receipts, delivery notes, reports: anything people print or save as PDF from the browser.
avoid: Printing the screen styles (dark backgrounds, buttons and nav on paper, rows cut across pages), and hiding content people need on paper.
timing: No motion. Print styles apply at once.
a11y: Build the document from real headings, a table with th scope and a dl for totals, so the screen, the printout and a saved PDF read in order; keep printed text at least 4.5:1 (the demo uses #000 and #444 on white).
port: Port the @media print block and the @page rule as they are; the .pv:not(.before) rules and the Print preview button are gallery-only stand-ins. @page only works from the document's own stylesheet, not inside a shadow root. Mark app chrome with a no-print class. The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/print-document.html` (readable, scoped, runs on its own). Open it and press Ctrl+P (Cmd+P) to see the real print rules.
Gallery demo: `gallery/demos/business.js`, block `ui('print-document', ...)`. A gallery tile can't print, so Print preview applies the same rules with a class. Page breaks only show in a real print preview.

## What the research says
- MDN: put print rules in `@media print` (or a stylesheet loaded with `media="print"`); they apply only to paper and follow the normal cascade. Use them to hide navigation, adjust layout to the paper and make the page read well in print. `@page` sets the paper size, orientation and margins.
- The browser fires `beforeprint` and `afterprint`, so a page can switch extra things on or off around printing; `window.print()` opens the print dialog.
- MDN on `break-inside`: `avoid` keeps a box (a table row, the totals block) from being split across pages; forced breaks still win. It has worked in all major browsers since 2019; `page-break-inside: avoid` is the old alias.

## Do
- Hide nav, toolbars and buttons on paper; keep the document itself.
- Print black text on white with thin grey rules; browsers drop backgrounds by default anyway.
- Keep `thead` as a table header group so it repeats on every page, and avoid breaks inside rows and the totals.
- Write the address after body links that matter on paper ("pay online at …"), but never for buttons.

## Don't
- Don't print the dark theme, shadows or brand gradients.
- Don't depend on colour alone in the document: status words and totals must read in black and white.
- Don't set fixed pixel widths that overflow A4.

## Sources
- MDN, Printing: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing
- MDN, break-inside: https://developer.mozilla.org/en-US/docs/Web/CSS/break-inside

Related: [Doc preview](doc-preview.md), [Tabular numbers](tabular-numbers.md) for the amount column, [Contrast in every state](contrast-every-state.md).
