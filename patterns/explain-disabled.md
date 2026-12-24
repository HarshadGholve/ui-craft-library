---
name: Explain disabled buttons
slug: explain-disabled
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: A button that cannot be used yet says why, right below it, and points to the fix when pressed.
use: Forms with required checks, terms boxes, quotas.
avoid: Hiding the reason in a tooltip; touch users never see it.
timing: Nudge highlight 600ms
a11y: Use aria-disabled="true" instead of disabled so the button stays focusable, link the reason with aria-describedby, and move focus to what needs fixing when it is pressed.
port: Port only the After state: drop the data-demo switch and the before branch (which uses the plain disabled attribute).
---

Code: `skills/ui-craft/code/explain-disabled.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('explain-disabled', ...)`
Related: [Only the buttons you can use](role-aware-ui.md) for roles and limits, [Resend code timer](resend-timer.md) when the reason is time.

