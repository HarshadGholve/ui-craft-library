---
name: Genie close
slug: genie-close
category: overlays
sources: https://www.instagram.com/reel/Dhga_iNRW4_/
idea: Close a card and it is poured into the button it came from, narrow end first, so you see where it went and where to get it back.
use: Things that are put away and not destroyed: a photo or postcard back into its album, a note into the dock, a mini player, a minimised chat.
avoid: Deleting (it looks like you can get it back), dialogs that ask a question, cards that open and close many times a minute, very large panels, and screens where the button has scrolled out of view.
timing: 620ms in total: the funnel forms in the first 260ms, the card runs down it from 120ms on
refs: https://blog-44o.pages.dev/blog/recreating-the-mac-genie-effect https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
a11y: The card is a labelled dialog: focus goes to Close when it opens and back to its button when it closes, and Escape closes it. The strips are a picture of the card (aria-hidden and inert) and exist only while it moves. Under reduced motion the card fades in 150ms.
port: The card is copied into strips 3px high, and each strip gets its own left edge and width from one funnel curve, so it works on any HTML and needs no canvas. Copies cost memory: keep the card small and light (no video, no iframe) or raise ROW. It pours down or up, whichever side the button is on. Values typed into a form are not copied by innerHTML, so use it on cards people look at. Call cancelAnimationFrame when the component unmounts.
---

Code: `skills/ui-craft/code/genie-close.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/overlays.js`, block `ui('genie-close', ...)`
Related: [Expand the same element](expand-same-element.md) for the calmer way to open from a thumbnail, [Origin-aware popover](origin-aware-popover.md) for menus, [Undo, don't confirm](undo-not-confirm.md) for deleting, [Dust away](dust-away.md) for things that are gone for good, [Moving in arcs](move-in-arcs.md).

## Why it works

Most windows vanish when they close, and people have to remember where they were. Here the shape itself points at the answer: the card is pinched towards one button, then runs into it. The Mac has minimised windows this way for years, so many people already read it as "put away, not gone".

It takes two moves that overlap, as Harshil Shah describes in his write-up of the effect. First the near edge narrows to the button while the far edge holds still, which makes a funnel. Then the card slides down that funnel. Start the slide before the funnel is finished, or it looks like two separate animations.

## Do

- Bring it back out of the same button. The way in is the way out.
- Let people change their mind halfway: a second tap turns it round from where it is.
- Mark the button while its card is out. In the demo the thumbnail dims.

## Don't

- Don't use it for every overlay in an app. Once per screen is a delight, everywhere is a delay.
- Don't warp something people are still typing in.

## Limits

- Very thin lines and small text look slightly stepped while the card moves, because it is made of strips.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ . It shows a digital stamp collection where a postcard is sucked back into its button. The postcards, the drawings and the code here are our own.
- Harshil Shah: Recreating the Mac genie effect (2021), on the two phases and the funnel curve: https://blog-44o.pages.dev/blog/recreating-the-mac-genie-effect
- W3C: Understanding SC 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
