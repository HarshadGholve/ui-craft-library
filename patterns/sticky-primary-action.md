---
name: Main button in one spot
slug: sticky-primary-action
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: The primary action stays docked in the same place on every step, so the thumb learns where it is.
use: Checkouts, sign-up flows, mobile forms with several steps.
avoid: Pinning more than one button, or covering content without bottom padding.
timing: Rows ease in over 320ms; the button itself never moves
a11y: Keep it a real button in the form; when it docks over content, add bottom padding equal to its height so the last field is never hidden.
port: Port only the After state: drop the data-demo switch and the .before rules. On a real page use position: sticky; bottom: 0 (or fixed with env(safe-area-inset-bottom)).
---

Code: `skills/ui-craft/code/sticky-primary-action.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('sticky-primary-action', ...)`
Related: [Fitts's law](fitts-law.md).
