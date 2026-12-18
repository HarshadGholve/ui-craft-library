---
name: Descriptive button text
slug: descriptive-buttons
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: Buttons say what happens, such as Keep subscription and Cancel subscription, instead of OK and Cancel.
use: Confirm dialogs, destructive actions, any choice between two outcomes.
avoid: OK / Cancel or Yes / No under a question, above all when one of the outcomes is itself a cancel.
timing: Result line rises in 300ms; press scale 120ms
a11y: Use a dialog with aria-labelledby and aria-describedby; put initial focus on the safe choice and announce the result in a status region.
port: Port only the After state: drop the data-demo switch and the Ask again button. In a real app use the dialog element with showModal().
---

Code: `skills/ui-craft/code/descriptive-buttons.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('descriptive-buttons', ...)`
Related: [Separate destructive actions](separate-destructive.md).
