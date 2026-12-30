---
name: Expanding search
slug: search-expand
category: controls
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/ https://www.instagram.com/reel/Dhga_iNRW4_/
idea: A search icon grows into a field and pushes the items next to it aside instead of covering them.
use: Search is secondary and space is tight.
avoid: Search is the main action.
timing: 320ms
a11y: The icon is a button labelled "Search" with aria-expanded that moves focus into the field. Closed, the field and the x cannot be focused. The x and Escape first clear the words, then close and return focus to the icon; the x is named "Clear search" or "Close search" to match.
port: Animate the form width (or flex-basis) so neighbours in the same flex row move with it; keep the close (x) button inside the field once it is open.
---

Code: `skills/ui-craft/code/search-expand.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('search-expand', ...)`
Related: [Search as you type](search-as-you-type.md) for the results.

## What the Dec 28 reel added

"Tap the icon and it opens up into a search bar", with an x inside the field that folds it back. The demo now has that x, Escape, a neighbour that makes room, and closes by itself when you tap elsewhere with nothing typed.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/
