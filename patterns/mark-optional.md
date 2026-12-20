---
name: Mark optional fields
slug: mark-optional
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/ https://www.instagram.com/reel/Dgr0uSIoVEH/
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

## Also in the contact-form reel

heyyaliweb's reel (Dec 8 2026) shows a six-box contact form (name, email, phone, company, budget, message) abandoned "at box 2 of 6" on a phone. Marking optional fields helps; dropping fields helps more. Baymard's 2024 checkout research counts 11.3 fields on an average checkout where about 8 would do: https://baymard.com/blog/checkout-flow-average-form-fields. For enquiries, see [One question at a time](one-question-form.md).
