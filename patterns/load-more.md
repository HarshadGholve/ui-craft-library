---
name: Load more, with a count
slug: load-more
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: The list loads in parts, says how many there are ("Showing 8 of 28") and lets the person ask for more, so the end and the footer stay reachable.
use: Orders, invoices, search results, logs: lists people look for something in.
avoid: Feeds people only browse (endless scrolling suits those), and records people jump around in by number (give them page numbers).
timing: New rows rise 8px over 280ms, 35ms apart, at most six steps; the bar grows over 300ms
refs: https://www.nngroup.com/articles/infinite-scrolling-tips/ https://use-the-index-luke.com/no-offset
a11y: Focus moves to the first new row, so keyboard and screen reader users carry on where they were; the count is role=status. The button is aria-busy while it loads. A scrolling box needs tabindex=0, a role and a name.
port: Ask the server for "the next 8 after this row" (keyset paging), not "skip 800". Put the position in the address or in saved state, so Back returns to the same place. Drop the hint line and the timers.
---

Code: `skills/ui-craft/code/load-more.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('load-more', ...)`. Scroll to Returns at the bottom. Then try to reach it on Before.
Related: [Keep scroll position](preserve-scroll.md) for coming back, [Staggered list cascade](staggered-list.md) for the entrance, [Readable tables on mobile](mobile-tables.md), [Bulk actions](bulk-actions.md).

## Why it works

The reel says "paginate the API results, so they don't all come at once". The server side is right for any list that can grow. What the person sees is a separate choice, and NN/g's advice depends on the task: endless scrolling fits browsing with no particular goal, and gets in the way when people look for one item, compare, or need the footer.

| People are | Give them |
|---|---|
| Browsing a feed | Endless scrolling |
| Looking for something | A Load more button with a count |
| Working through records, or citing "page 7" | Page numbers |

## Do

- Show the total. It tells people whether to scroll or to search.
- Name the number on the button: "Show 8 more".
- Prefer keyset paging on the server. With OFFSET the database still reads every skipped row, and rows added between two pages show up twice.

## Don't

- Don't use keyset paging when people need to jump to page 40. It can only go to the next and the previous page.
- Don't hide the button at the end without a word. Say "That is all 28 orders".

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: each press added 8 rows and moved focus to the first new one, the list ended at 28 with the button gone, and the footer could be reached at any point. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- NN/g, Infinite scrolling: when to use it, when to avoid it: https://www.nngroup.com/articles/infinite-scrolling-tips/
- Markus Winand, We need tool support for keyset pagination: https://use-the-index-luke.com/no-offset
