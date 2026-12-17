---
name: Mark optional fields
slug: mark-optional
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/
idea: Optional fields say (optional) in their label, and the form says once that everything else is required.
use: Checkout, sign-up, contact and profile forms.
avoid: Unmarked forms where people fill in everything just in case. Better still, drop optional fields you can ask for later.
timing: None; static labels
a11y: Put (optional) inside the label text so screen readers read it; mark required fields with the required attribute too, and name the missing field in the error.
port: Port only the After state: drop the data-demo switch and the Before message. If most fields are required, mark the optional ones; never rely on colour or an asterisk alone.
---

Code: `skills/ui-craft/code/mark-optional.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('mark-optional', ...)`
Related: [Labels above inputs](labels-above-inputs.md).
