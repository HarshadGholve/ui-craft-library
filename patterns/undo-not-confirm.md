---
name: Undo, don't confirm
slug: undo-not-confirm
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: Remove happens on the first tap, and a toast offers Undo for a few seconds that puts the item back where it was.
use: Removing cart items, archiving, deleting drafts, clearing filters: anything you can restore.
avoid: Undo for things that leave your system, such as a sent email or a charged card. Confirm those instead (see Separate destructive actions).
timing: Row collapses in 220ms; toast slides in over 300ms; Undo window 5s, shown as a shrinking line or a countdown ring with the seconds left
a11y: Announce the removal and that Undo is available in a status region; pause the timer while the toast is hovered or focused, and return focus to the restored row after Undo.
port: Port only the After state: drop the data-demo switch, the Refill button and the confirm box (it only exists for Before). Keep the real delete server-side until the Undo window ends, or restore it on Undo. A ring is a stroke-dashoffset on a small SVG circle running for the same duration; pause it with the timer.
---

Code: `skills/ui-craft/code/undo-not-confirm.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('undo-not-confirm', ...)`
Related: [Separate destructive actions](separate-destructive.md) for steps that can't be undone, [Toast stack](toast-stack.md), [Delete collapse](delete-collapse.md), [Hold to confirm](hold-to-confirm.md) when a stray tap is the risk and Undo is impossible.
