---
name: Pay once
slug: pay-once
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: The order carries one key from the moment it opens, so a second tap, a lost reply or an automatic retry can never take the money twice.
use: Payments, orders, bookings, transfers, sending a message: any button that must happen exactly once.
avoid: Relying on the disabled button alone: it does not help when the reply is lost and the request is sent again.
timing: Button answers within 100ms; the state colour changes over 200ms
refs: https://docs.stripe.com/api/idempotent_requests https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
a11y: The button keeps its focus and place: aria-disabled while it works, never removed. One role=status line says each step in words ("No reply. Asking again with the same key."). Success is a word and a receipt number, not only green.
port: Make the key when the order is created (crypto.randomUUID()), store it with the order and send it as an Idempotency-Key header. On the server save the key with its result under a unique constraint in the same transaction as the charge; for a repeat, return the saved result. Drop the bank panel, the key label and the Lose the first reply box.
---

Code: `skills/ui-craft/code/pay-once.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('pay-once', ...)`. Keep Lose the first reply ticked and tap Pay many times, on After and on Before.
Related: [Hold to confirm](hold-to-confirm.md) for actions that need a second thought, [Send to Sent](send-button.md) for the button states, [Time limit, then a way on](timeout-retry.md), [Like now, sync later](optimistic-like.md) for the opposite case.

## Why it works

When a reply is lost, the app cannot tell "the payment never arrived" from "it went through and the answer got lost". Both look like silence. A key removes the guess: the app asks again with the same key, and the server recognises it and returns the first receipt.

Stripe works this way. It saves the first result for each key and gives the same result to every repeat. It suggests a random UUID, keeps keys for at least 24 hours, and returns an error if the same key comes with different details.

## Do

- One key per order, not per tap. A new key on each tap protects nothing.
- Answer a repeat with the original result, not with an error.
- Use the payment provider's own key support as well as your own.

## Don't

- Don't say "Something went wrong, try again" when you don't know. That sentence is how people pay twice.
- Don't put an e-mail address or a phone number in the key. Stripe asks for no personal data there.
- Don't fill the button green before the bank has answered. Payments are not the place for optimistic UI.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: five quick taps with the first reply lost took ₹500 once, and three taps on the Before side took ₹1,500. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- Stripe, Idempotent requests: https://docs.stripe.com/api/idempotent_requests
- Amazon Builders' Library, Timeouts, retries and backoff with jitter ("APIs with side effects aren't safe to retry unless they provide idempotency"): https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
