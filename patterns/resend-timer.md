---
name: Resend code timer
slug: resend-timer
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: The Send again button counts down the time until it works, the wait gets longer each time, and the last step offers another way in.
use: One-time codes by text or e-mail, password reset mails, invitations: anything that costs money or can be abused when repeated.
avoid: A limit only in the browser (a reload would clear it), and a limit nobody is told about until they hit it.
timing: 8s, 16s, 32s in the demo; use 30s and up in real life; the ring follows the clock
refs: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429 https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
a11y: The countdown is the button text and is not announced every second; one role=status message says when a new code can be sent. The button stays focusable with aria-disabled. The field has a label, a number keyboard and autocomplete="one-time-code".
port: The server decides: it answers 429 with Retry-After, and the button counts down to that moment. Store the end time, not the seconds left, so a phone that slept shows the right number. Count per account or phone number and also per IP address. Drop the demo waits.
---

Code: `skills/ui-craft/code/resend-timer.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('resend-timer', ...)`. Wait for the ring and ask again, three times. Then tap Resend quickly on Before.
Related: [Explain disabled buttons](explain-disabled.md), [Errors explain the fix](errors-explain-fix.md), [Hold to confirm](hold-to-confirm.md), [Progress ring](progress-ring.md).

## Why it works

The reel adds a gate, "5 per minute", against bots. Most people who meet a limit are not bots. They are waiting for a text that is slow to arrive, so they press again, and every press can cost you a message and cancel the code that was on its way.

The countdown answers the question before they ask it. A growing wait slows a script down and barely touches a person: OWASP describes the same idea for sign-in attempts, a lockout that starts at about a second and doubles after each failure.

## Do

- Show the limit on the button itself.
- Say that the old code stops working, if it does.
- After the last try, offer a person or another way.

## Don't

- Don't tell strangers whether an account exists. Use the same message and the same limit for every number.
- Don't count sign-in failures only by IP address. OWASP counts them against the account.
- Don't lock an account for good after a few tries; anyone could lock out someone else.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: the first wait of 8 seconds, the next of 16, the answer to an early tap, and a field that keeps digits only. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- MDN, 429 Too Many Requests and Retry-After: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429
- OWASP, Authentication cheat sheet (login throttling, generic messages): https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
