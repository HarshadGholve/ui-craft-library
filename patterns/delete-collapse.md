---
name: Delete collapse
slug: delete-collapse
category: lists
sources: https://www.instagram.com/reel/DhB18uut7Kn/
idea: The row folds away and the list closes the gap.
use: Removing list items.
avoid: Without an undo for important data.
timing: 350ms
a11y: Move focus to the next row (or the list) after removal and offer Undo; announce the deletion.
---

Code: `skills/ui-craft/code/delete-collapse.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/lists.js`, block `ui('delete-collapse', ...)`
Related: [Dust away](dust-away.md) for the one delete that deserves a show, [Undo, don't confirm](undo-not-confirm.md).
