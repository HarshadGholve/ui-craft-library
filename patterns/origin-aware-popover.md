---
name: Origin-aware popover
slug: origin-aware-popover
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: A menu grows out of the button that opened it, because its transform-origin is set to the corner nearest that button.
use: Dropdown menus, popovers, tooltips, context menus, select lists, any panel anchored to a trigger.
avoid: Centred modals and dialogs, which have no anchor and should scale from the centre.
timing: Open 180ms ease-out from scale(.95); close 120ms
refs: https://emilkowal.ski/ui/7-practical-animation-tips https://developer.mozilla.org/docs/Web/CSS/transform-origin
a11y: Use a real button with aria-expanded and aria-controls; close on Escape and return focus to the button. With reduced motion, fade only.
port: .menu{transform-origin:top left} when it opens below and to the right of the trigger; switch the origin when the menu flips. Component libraries expose it: Radix --radix-dropdown-menu-content-transform-origin, Base UI --transform-origin. The Before and After switch is demo only.
---

Code: `skills/ui-craft/code/origin-aware-popover.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('origin-aware-popover', ...)`
Related: [Modal pop](modal-pop.md) is the centred counterpart for dialogs.

## Why it works

Scaling from the centre makes a menu appear in mid-air, with no link to what opened it. Scaling from the anchored corner shows cause and effect: the menu visibly comes out of the button, so the eye knows where it came from and where it will go back to.

## Do

- Start from a scale close to 1 (about .93 to .97), never from 0.
- Keep it quick: under 200ms in, faster out.
- Update the origin when the menu flips above or to the left of its trigger.

## Don't

- Do not apply it to modals; they stay centred.
- Do not animate menus that open many times a minute (command palettes, keyboard-driven menus) at all.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Emil Kowalski: 7 practical animation tips (origin-aware popovers, no scale(0)): https://emilkowal.ski/ui/7-practical-animation-tips
- MDN: transform-origin: https://developer.mozilla.org/docs/Web/CSS/transform-origin
