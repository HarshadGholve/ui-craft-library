---
name: Trash lid
slug: trash
category: feedback
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: The lid lifts as the bin shakes.
use: Delete buttons.
avoid: No undo and no confirmation exist.
timing: 500ms
a11y: Label the button "Delete <item>" and confirm or offer Undo for destructive actions.
---

Code: `skills/ui-craft/code/trash.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('trash', ...)`
Related: [Separate destructive actions](separate-destructive.md) for where Delete sits.
