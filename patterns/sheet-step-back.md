---
name: Sheet that steps the page back
slug: sheet-step-back
category: overlays
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: A sheet slides up and the page behind it steps back: a little smaller, darker and with rounder corners. Drag the sheet down and the page comes forward with your finger.
use: A short side task on a phone that belongs to the page behind it: a size guide, filters, hourly weather, sharing, picking a date.
avoid: Long or many-step tasks (use a full page), a sheet on top of a sheet, content people need all the time, and wide desktop screens (use a dialog or a side panel).
timing: 480ms cubic-bezier(.32,.72,0,1) both ways; it follows the finger live while dragged
refs: https://www.nngroup.com/articles/bottom-sheet/ https://developer.apple.com/design/human-interface-guidelines/sheets
a11y: role="dialog" with aria-modal and a name. The page behind is inert, focus goes to Close and returns to the button that opened it, and Escape closes it. A visible Close button and a tap on the page do the same as the swipe. Under reduced motion the sheet fades in place and the page does not shrink.
port: One custom property, --p from 0 to 1, drives the sheet, the page, its corners and the dimming, so a drag moves them all together. Put the page in one wrapper with overflow hidden: scaling the body breaks fixed headers. TALL is how much of the sheet shows. On the web, also close it with the browser Back button (push a history entry when it opens). With unsaved changes, ask before a swipe closes it.
---

Code: `skills/ui-craft/code/sheet-step-back.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/overlays.js`, block `ui('sheet-step-back', ...)`
Related: [Modal pop](modal-pop.md) for desktop, [Stage the focus](stage-the-focus.md), [Pages that know the way back](page-push.md), [Figure-ground](figure-ground.md), [Genie close](genie-close.md).

## Why it works

A sheet that only covers the page looks like a new page, and people press Back to leave it. When the page visibly steps back and waits, it is clear that you are still on it and that this is a short detour. The rounded corners turn the page into a card in a stack, and the gap at the top shows the way out.

## Do

- Keep the page at full height behind the sheet, so its top edge stays in view.
- Let go of a short or slow drag and the sheet returns. A fast flick closes it even if it was short.
- Give a visible Close button. NN/g advises against relying on the grab handle, which is easy to miss.

## Don't

- Don't open a second sheet from the first one. Both NN/g and Apple warn that people lose track of where they are. Close the first, or change its content.
- Don't blur the page as well. Smaller and darker is enough, and blur is costly on cheap phones.

## Checked

In a simulated page only (jsdom): open, Close, Escape, a tap on the page, a slow drag that returns, a long drag and a fast flick that close; focus goes in and comes back. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a shop page whose size guide slides up: "A sheet slides up and the page behind it steps back". It shows no code; the design, timings and code here are our own.
- NN/g: Bottom Sheets, Definition and UX Guidelines: https://www.nngroup.com/articles/bottom-sheet/
- Apple, Human Interface Guidelines: Sheets: https://developer.apple.com/design/human-interface-guidelines/sheets
