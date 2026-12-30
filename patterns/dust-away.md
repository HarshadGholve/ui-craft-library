---
name: Dust away
slug: dust-away
category: signature
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: Dismiss a card and it crumbles into grains that blow off to one side, then the list closes the gap. Press Undo and the grains fly back and become the card again.
use: Getting rid of something for good that people are glad to see go: a nagging banner, a finished goal, a cancelled plan, clearing a demo.
avoid: Things that are only put away (use Genie close), work screens where people delete many rows, big or complex cards, and sad or serious content.
timing: 1.6s in total, from left to right; the gap closes from 0.9s on; Undo plays it backwards
refs: https://bluewings.github.io/en/thanos-explained https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
a11y: The card is out of reach at once (inert), focus goes to Undo, and a status says it was removed. The grains are copies hidden from screen readers. After Undo, focus returns to the close button. Under reduced motion the card fades in 150ms and nothing flies.
port: No canvas picture of the page is needed: the card is copied SHEETS times, and each copy gets a mask that lets through its own share of the grains. Only transform and opacity move, so it runs on any HTML. Copies cost memory: keep the card small, with no video or iframe. The masks are made on the first use; call cut() again if the card changes size. All moves last equally long, which is what lets reverse() bring the card back. 112 and 100 must match the CSS heights. Give the copies the same styles as the card (.da-card, .da-dust>div).
---

Code: `skills/ui-craft/code/dust-away.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('dust-away', ...)`
Related: [Genie close](genie-close.md) for things you can get back later, [Delete collapse](delete-collapse.md) for the everyday version, [Undo, don't confirm](undo-not-confirm.md), [Trash lid](trash.md).

## Why it works

Every way of leaving says something. A fade says "gone from view". Pouring into a button says "kept over there". Dust says "this no longer exists", and with a pushy banner that is exactly the satisfying answer.

The trick is a sharing-out. Every 2px grain is given to one of 24 sheets, by chance but with a lean: grains on the left tend to get an early sheet. Put together, the sheets are the whole card. Then the sheets leave one after the other, each in a slightly different direction, and the eye sees thousands of grains instead of 24 moving pictures.

## Do

- Blow it towards the nearest edge, away from what stays.
- Close the gap while the last grains are still in the air. Waiting for them feels slow.
- Offer Undo. Playing the same dust backwards is the best part, and it costs one line.

## Don't

- Don't use it for every delete. The tenth time it is in the way.
- Don't use it on a person's message or photo. Watching those crumble is not funny.

## Checked

In a simulated page only (jsdom): every grain belongs to exactly one sheet, dismissing, undoing and changing your mind halfway all end in the right state, and focus follows. Still frames were drawn from its numbers. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a promotion banner in a shop: "Delete something and it just blows away". It shows no code; the design, timings and code here are our own.
- Thanos explained (bluewings), on sharing the pixels of a picture out over layers: https://bluewings.github.io/en/thanos-explained
- W3C: Understanding SC 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
