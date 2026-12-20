---
name: Sign in and sign up in one form
slug: auth-mode-switch
category: usability
sources: https://www.instagram.com/p/Dg-dNYWFALa/
idea: Two tabs switch one form between Sign in and Create account, and the switch changes everything a browser and a password manager rely on, not just the heading.
use: A single auth page or dialog where people often land on the wrong mode.
avoid: Hiding the mode switch, or reusing one password field without changing its autocomplete; long sign-up forms (give those their own page).
timing: Instant; no animation needed
refs: https://web.dev/articles/sign-in-form-best-practices https://web.dev/articles/sign-up-form-best-practices https://pages.nist.gov/800-63-4/sp800-63b.html
a11y: Tabs use role="tablist", "tab" and "tabpanel" with aria-selected, roving tabindex and arrow keys. Labels sit above the inputs. Errors set aria-invalid, focus the first bad field and are announced in a role="status" line. The Show password button says it will display the password.
port: Port the form and the setMode function; drop the autocomplete hint (data-demo). Keep autocomplete="username" on the email field in both modes, and switch the password between current-password and new-password. Check the new password against a breached list on the server.
---

Code: `skills/ui-craft/code/auth-mode-switch.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('auth-mode-switch', ...)`
Related: [Show password rules upfront](password-rules.md), [Labels above inputs](labels-above-inputs.md), [Errors explain the fix](errors-explain-fix.md), [Sliding tab switch](tab-switch.md), [Pull-cord lamp sign-in](pull-cord-lamp.md).

## What the research says

The post's JavaScript (slides 8 and 9) switches one form between modes and, in the same function, changes the title, the subtitle, the button text, shows a name field, swaps the password's autocomplete between current-password and new-password, hides the password again and clears old errors. That last group is what makes the pattern work, and it matches web.dev's sign-in guidance: current-password tells the browser to fill the saved password, new-password tells it to suggest a strong new one, and the email field should be autocomplete="username" so the two are saved together. web.dev also asks for a Show password toggle with a warning in its label, labels above inputs rather than placeholders, and not asking for the email or password twice.

NIST SP 800-63B-4 says services shall allow password managers and autofill, should allow paste, should offer to display the password, shall not impose character-mix rules, and shall require at least 15 characters when the password is the only factor (8 when it is one part of multi-factor sign-in).

## Do

- Change autocomplete, the button text and the visible fields together whenever the mode changes.
- Reset Show password to hidden and clear old errors on every switch.
- Say what the new password needs before the person types (15 or more characters).

## Don't

- Don't add a confirm password field; the post's sign-up video has one, web.dev and NIST point to Show password instead.
- Don't block paste in the password field.
- Don't put both modes behind one ambiguous button such as "Continue" without saying which happens.

## Sources

- Post: code_and_craft.dev, "Login Page Part #11", slides 3, 4, 8 and 9, Dec 15 2026, https://www.instagram.com/p/Dg-dNYWFALa/
- web.dev: Sign-in form best practices: https://web.dev/articles/sign-in-form-best-practices
- web.dev: Sign-up form best practices: https://web.dev/articles/sign-up-form-best-practices
- NIST SP 800-63B-4, Authentication and Authenticator Management, password section: https://pages.nist.gov/800-63-4/sp800-63b.html
