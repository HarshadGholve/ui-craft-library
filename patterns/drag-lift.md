---
name: Drag lift to sort
slug: drag-lift
category: lists
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhB18uut7Kn/
idea: The card lifts, its shadow grows and the list parts.
use: Reorderable lists.
avoid: Order has no meaning.
timing: 200ms lift, 250ms reflow
a11y: Offer a keyboard way to reorder (move up and down buttons, or arrow keys on a focused handle) and announce the new position.
---

Code: `skills/ui-craft/code/drag-lift.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('drag-lift', ...)`
Related: [Jiggle to edit](jiggle-edit.md) for a grid that is arranged once in a while.
