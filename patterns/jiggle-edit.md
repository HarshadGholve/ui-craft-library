---
name: Jiggle to edit
slug: jiggle-edit
category: lists
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: Hold an icon and the whole grid starts to wobble: everything is loose now and can be moved or removed. Tap Done and it all sits still again.
use: Grids people arrange once in a while and then leave alone: home screen shortcuts, dashboard tiles, favourite tools, photo order.
avoid: Lists that are sorted by the system, screens where people edit all the time (show the handles), and long text rows, which are hard to read while they move.
timing: Each icon swings 1.7 degrees every 230 to 300ms, out of step with the others; places change in 320ms; hold for 420ms
refs: https://blog.github.com/engineering/user-experience/exploring-the-challenges-in-creating-an-accessible-sortable-list-drag-and-drop/ https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
a11y: An Edit button does the same as the hold, because nobody can see a hold. Three ways to sort: drag, tap an icon and then its new place, or the arrow keys. Every move is spoken with its new place, removed icons can be undone, and Escape leaves edit mode. Under reduced motion nothing wobbles: a dashed outline marks the icons instead.
port: Set --d and --t for each item from its number, so they never swing together; one shared rhythm looks like an earthquake. order holds the truth and place() draws it. The page order is changed only after the icons have settled, since moving elements earlier would cut the animation. Save the order when Done is pressed. HOLD, COLS, W and H are at the top.
---

Code: `skills/ui-craft/code/jiggle-edit.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('jiggle-edit', ...)`
Related: [Drag lift to sort](drag-lift.md) for lists with handles, [Undo, don't confirm](undo-not-confirm.md), [Hold to confirm](hold-to-confirm.md), [Secondary action](secondary-action.md).

## Why it works

Editing is a mode, and hidden modes cause mistakes. Here nobody can miss it: every icon says "I am loose". The same tap that opens an app a second ago now picks it up, and the wobble is the reason that makes sense.

The wobble has to be small and uneven. Under two degrees, and each icon with its own start and pace, so it reads as a tray of loose things and not as an error.

## Do

- Let the others make room while you drag, not after you let go.
- Stop the wobble on the icon in your hand, lift it and make it larger.
- Keep Done in view the whole time.

## Don't

- Don't make holding the only way in. Give it a button.
- Don't remove for good on one tap. The minus is small and close to the icon, so offer Undo.
- Don't leave it running. Motion that never stops tires people, and WCAG asks for a way to stop it: Done is that way.

## Checked

In a simulated page only (jsdom): hold, drag, tap then tap, arrow keys, remove and undo each give the right order, and an ordinary tap still opens the app. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a grid of app icons: "Everything wobbles so you know you can move it". It shows no code; the design, timings and code here are our own.
- GitHub: Exploring the challenges in creating an accessible sortable list, on offering a second way to move things: https://blog.github.com/engineering/user-experience/exploring-the-challenges-in-creating-an-accessible-sortable-list-drag-and-drop/
- W3C: Understanding SC 2.5.7 Dragging Movements: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
