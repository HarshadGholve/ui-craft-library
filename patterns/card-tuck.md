---
name: Card tuck
slug: card-tuck
category: lists
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: A stack of cards shows only their top edges. Pick one and it rises to the top and opens, while the rest slide into a small pile at the bottom, still there, out of the way.
use: A handful of card-like things used one at a time: passes and tickets, payment cards, loyalty cards, saved addresses, bookings.
avoid: More than about 8 cards, things people compare side by side, and plain lists that have no card in real life.
timing: 560ms with a very small overshoot; the code on the card fades in after 200ms
refs: https://www.nngroup.com/articles/progressive-disclosure/
a11y: Each card is a button with aria-expanded, in the order you see them. While one is out, the pile is a single button named "Show all cards" and its cards are inert, so nobody tabs through hidden edges. Escape goes back and focus returns to the card. Under reduced motion the cards change places without sliding.
port: place() works out every position from three numbers: PEEK, FOOT and TALL (the height of .ct in the CSS). With more cards, lower PEEK or let the stack scroll. Keep the real order in the pile, so the way back is the way out. Load the barcode or code before the tap, not after it: people are standing at a reader.
---

Code: `skills/ui-craft/code/card-tuck.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('card-tuck', ...)`
Related: [Expand the same element](expand-same-element.md) for one card into a detail page, [Carousel depth](carousel-depth.md), [Card flip](card-flip.md), [Accordion](accordion.md) for text.

## Why it works

It is how people handle real cards: pull one out, push the others together. The picked card gets the whole screen without the rest vanishing, so there is no question of where they went or how to get back.

It also puts the important thing first at the moment it matters. At a reader you need one code, large, on white, at the top of the screen.

## Do

- Put the name and the one useful fact (balance, visits left) on the edge that shows.
- Keep the picked card's code dark on white, with space around it, or scanners struggle.
- Let the whole pile be the way back, and the picked card as well.

## Don't

- Don't reorder the stack after a pick. People find cards by place and colour.
- Don't rely on colour alone. Every edge carries its name.

## Checked

In a simulated page only (jsdom): each card can be picked and put back by tap, by the pile and by Escape, and the positions stay inside the frame. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a wallet: "Pick one card and the rest tuck away right below". It shows no code; the design, timings and code here are our own.
- NN/g: Progressive Disclosure, on showing the few things that matter first: https://www.nngroup.com/articles/progressive-disclosure/
