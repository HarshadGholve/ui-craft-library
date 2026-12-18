---
name: Show password rules upfront
slug: password-rules
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: The rules sit under the field from the start and tick off as the person types, so the first try can succeed.
use: Sign-up, password change and any field with format rules.
avoid: Rules that only appear in an error after submit, or rules hidden in a tooltip.
timing: Tick fills and draws in 250ms per rule
a11y: Tie the list to the input with aria-describedby, give each rule a hidden done / not yet text, and put the submit result in a polite live region. Offer a Show password button with aria-pressed.
port: Port only the After state: drop the data-demo switch and the generic Before message. Keep the rules in sync with the server's real policy.
---

Code: `skills/ui-craft/code/password-rules.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('password-rules', ...)`
Related: [Errors explain the fix](errors-explain-fix.md), [Checkmark draw](checkmark-draw.md).
