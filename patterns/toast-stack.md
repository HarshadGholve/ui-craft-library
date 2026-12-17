---
name: Toast stack
slug: toast-stack
category: overlays
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhB18uut7Kn/
idea: Notifications pile up, then expand.
use: Non-blocking updates.
avoid: Errors that need action.
timing: 300ms
a11y: Render toasts in an aria-live="polite" region; never put the only copy of important actions in a toast.
port: Cap the stack at about three visible toasts and auto-dismiss after 4 to 6 seconds, pausing while hovered or focused.
---

Code: `skills/ui-craft/code/toast-stack.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/overlays.js`, block `ui('toast-stack', ...)`
Related: [Undo, don't confirm](undo-not-confirm.md) for an Undo toast.
