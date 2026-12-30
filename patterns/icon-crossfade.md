---
name: Icon crossfade with blur
slug: icon-crossfade
category: signature
sources: https://www.instagram.com/reel/DgOXXIOtR2O/ https://www.instagram.com/reel/Dhga_iNRW4_/
idea: Icons swap through a quick blur.
use: Any icon button with two states: menu and close, play and pause, copy and copied.
avoid: Large illustrations, and pairs whose lines can simply bend into each other (see Menu to close).
timing: 200ms
a11y: Change the accessible name with the icon (for example "Copy" then "Copied"). The icons are aria-hidden. Under reduced motion they only fade.
port: Stack both icons in one grid cell so nothing shifts. The one leaving shrinks to 0.6 and blurs by 6px while the other does the reverse, at the same time. In React keep both in the markup and toggle a class; mounting and unmounting loses the way out.
---

Code: `skills/ui-craft/code/icon-crossfade.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('icon-crossfade', ...)`
Related: [Menu to close](menu-to-close.md) folds the bars instead, [Copy confirm](copy-confirm.md), [Text morph](text-morph.md) does the same for words.

## What the Dec 28 reel added

It shows the menu and close pair: "notice how the icons blur into each other when transitioning". The demo now uses three real pairs of line icons in place of emoji, and the button's name changes with the icon.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/
