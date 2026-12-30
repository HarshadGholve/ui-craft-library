---
name: Toast stack
slug: toast-stack
category: overlays
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhB18uut7Kn/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: Notifications pile up with each older toast a little smaller and lower, then expand; a toast can be flicked away sideways, and a fast flick dismisses it even if it only moved a little.
use: Non-blocking updates.
avoid: Errors that need action.
timing: 300ms
a11y: Render toasts in an aria-live="polite" region; never put the only copy of important actions in a toast.
port: Cap the stack at about three visible toasts and auto-dismiss after 4 to 6 seconds, pausing while hovered or focused. For swipe: track pointer x and speed; dismiss when it passes about 40% of its width or moves faster than about 0.5px per ms, otherwise spring back. Always keep a close button, because a swipe is not the only way.
---

Code: `skills/ui-craft/code/toast-stack.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/overlays.js`, block `ui('toast-stack', ...)`
Related: [Undo, don't confirm](undo-not-confirm.md) for an Undo toast. [Say it where it happened](say-it-in-place.md) first: most success toasts are not needed.
