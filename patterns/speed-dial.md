---
name: Speed dial
slug: speed-dial
category: controls
sources: https://www.instagram.com/reel/Dhga_iNRW4_/
idea: One plus button opens into a few labelled actions, one after another, and turns into the button that closes them.
use: A phone screen with one main job, adding something, in two to six kinds: a note, a photo, a voice memo, a place.
avoid: A single action (let the button do it), unrelated actions or navigation, more than six items (use a sheet), and desktop screens with room for a normal menu.
timing: Each action 320ms with a small overshoot, 45ms apart; closing 160ms, 20ms apart, last one first
refs: https://developer.android.com/develop/ui/compose/components/fab-menu https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
a11y: A button with aria-expanded that shows a list of ordinary buttons. Its name changes from Add to Close. Every action has a visible word, not only an icon. Hidden actions cannot be focused, Escape closes and returns focus, and Tab goes from the plus to the first action. Under reduced motion the actions appear without flying.
port: Each item holds its place in two custom properties, --x and --y, and its order in --i. For a button in the bottom right corner, use a quarter circle or a straight column so nothing leaves the screen, and mirror --x for right-to-left languages. Keep 48px targets and room for the safe area. visibility is part of the transition, so a closed action is really gone.
---

Code: `skills/ui-craft/code/speed-dial.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('speed-dial', ...)`
Related: [Staggered list cascade](staggered-list.md) for the one-after-another timing, [Main button in one spot](sticky-primary-action.md), [Bigger hit areas](bigger-hit-areas.md), [Origin-aware popover](origin-aware-popover.md) for a normal menu.

## Why it works

The actions come out of the button you pressed, so nobody has to look for them. Coming one after another, a few hundredths of a second apart, they read as a group with an order. All at once, they read as a jump. Closing is faster than opening, because by then people have decided.

Android's current guidance keeps this idea as the FAB menu: two to six related actions, a toggle that switches from Add to Close, and a text label on every item. It replaces the older speed dial with icons only.

## Do

- Put the most used action closest to the thumb.
- Keep the words short: one noun each.
- Close it after a choice, on a tap outside and on Escape.

## Don't

- Don't hide the only way to do something important behind it.
- Don't stagger so slowly that people wait for the last one. The whole set should be there in under half a second.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ . It uses a plus button with four icons to explain stagger. The labels, the arc and the code here are our own.
- Android Developers: Floating action button menu: https://developer.android.com/develop/ui/compose/components/fab-menu
- W3C ARIA Authoring Practices: Disclosure pattern: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/
