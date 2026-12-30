---
name: Errors explain the fix
slug: errors-explain-fix
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: The error message says what to change, with an example, instead of just saying it is wrong.
use: Any form validation: email, phone, dates, passwords.
avoid: Specific sign-in errors such as 'no account with this email': they let attackers check which emails are registered. Keep sign-in failures generic.
timing: Tick draws in 300ms; one 240ms shake on submit only
a11y: Link the message with aria-describedby, set aria-invalid, announce it in a polite live region and move focus to the field on submit. Validate on blur and submit, then live while the user fixes it.
port: Port only the After state: drop the data-demo switch and the before branch of the message. Keep the specific messages and their order.
---

Code: `skills/ui-craft/code/errors-explain-fix.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('errors-explain-fix', ...)`
Related: [Exaggerated feedback](exaggerated-feedback.md) for the shake, [Show password rules upfront](password-rules.md), [Show format hints upfront](format-hints.md). [Keep what they typed](keep-their-words.md) when sending fails.
