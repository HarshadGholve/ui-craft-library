---
name: Pages that know the way back
slug: page-push
category: lists
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: Going deeper slides the new page in from the right, going back slides it out the same way, and switching between tabs only fades, because tabs are not deeper.
use: Phone apps and narrow layouts with a list and a detail page.
avoid: Every link on a website, jumps between unrelated pages, and office screens people open hundreds of times a day (use the short fade, or nothing).
timing: Slide 300ms cubic-bezier(.2,.8,.2,1), the page below follows by a quarter; tabs fade in 150ms
refs: https://developer.chrome.com/docs/web-platform/view-transitions/same-document https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition
a11y: Focus goes to the heading of the new page, and on the way back to the row it came from. Pages that are not showing are inert. Under reduced motion both directions become a short fade.
port: With real routes use document.startViewTransition(() => update()): pass types ["forwards"] or ["backwards"], style each direction with :active-view-transition-type(), and just update the page where the browser has no support. Name an element with view-transition-name only once per page. Take the direction from the history, so the browser Back button slides the right way too. Never delay the data for the animation.
---

Code: `skills/ui-craft/code/page-push.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('page-push', ...)`. Open a trip and go back, then switch to Saved. Do the same on Before.
Related: [Expand the same element](expand-same-element.md) when a card itself grows, [Sliding tab switch](tab-switch.md) for the tab bar, [Keep scroll position](preserve-scroll.md), [Collapsing header](collapsing-header.md).

## Why it works

The reel asks for smooth page transitions "so the app feels like butter". Smooth alone is not the point. The direction tells people where they are: a page that came from the right goes back to the right. When every change uses the same fade, or the same slide, that information is gone.

| Change | Motion |
|---|---|
| List to detail | In from the right |
| Back | Out to the right |
| Tab to tab | Short fade |
| Card to its own detail | The card grows |

## Do

- Start the motion at once and load inside it. Waiting for data and then animating feels slower than no animation.
- Keep the old page partly visible under the new one.
- Return to the same row and the same scroll position.

## Don't

- Don't animate a page people cannot use yet for longer than about 300ms.
- Don't turn all motion off and leave a hard cut under reduced motion if a fade explains the change. Chrome's guide makes the same point.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: focus goes to the new page's title and back to the row that opened it, the page behind is inert, and both tabs switch. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- Chrome for Developers, Same-document view transitions: https://developer.chrome.com/docs/web-platform/view-transitions/same-document
- MDN, Document.startViewTransition(): https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition
