---
name: Like now, sync later
slug: optimistic-like
category: loading
sources: https://www.instagram.com/reel/DhTSRhduoeX/ https://www.instagram.com/reel/DhVvJr-RRra/
idea: The heart fills on the tap and the request goes out behind it; without signal the like is kept on the phone and sent later, and if the server refuses, the heart goes back and says why.
use: Small, safe, reversible actions that nearly always succeed: like, save, follow, mark as read, reorder, tick a task.
avoid: Payments, bookings, sending to other people, deleting for good, and anything the server often refuses. There, show progress and wait for the real answer.
timing: Fill within 100ms of the tap; pop 380ms; success note leaves after 1.6s, a failure note stays
refs: https://highscalability.com/3-secrets-to-lightning-fast-mobile-design-at-instagram/ https://speakerdeck.com/mikeyk/secrets-to-lightning-fast-mobile-design https://www.react.dev/reference/react/useOptimistic
a11y: A real button with aria-pressed and a fixed label ("Like"); state changes go to one role=status chip in words ("Saved, sends later"), never colour alone. Under reduced motion the heart just changes colour.
port: Keep two values: want, which the screen shows, and known, which the server last confirmed. Send only when they differ and nothing is on its way, then compare again; quick double taps then cost one or two requests. Send the wanted state ("liked: true"), not "toggle", so a retry is harmless. Store want on the device while offline. React has useOptimistic for the show-and-go-back part. Drop the connection switch, the wire and the pretend server.
---

Code: `skills/ui-craft/code/optimistic-like.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('optimistic-like', ...)`. Tap the heart, then tap it on No signal and go back Online. Server says no shows the way back.
Related: [Doherty threshold](doherty-threshold.md) for why speed matters here, [Offline queue](offline-queue.md) for forms and longer entries, [Like burst](like-burst.md) and [Liquid fill like](liquid-like.md) for the look of the heart, [Undo, don't confirm](undo-not-confirm.md). [Pay once](pay-once.md) is the opposite case: money waits for the real answer.

## Why it works

The person has already decided, so the screen can agree at once. Instagram's co-founder Mike Krieger made this one of three rules in a talk on fast mobile design: perform actions optimistically. The like or comment shows immediately while the request goes out, and the person feels productive instead of waiting for the network.

His slides ask the question most copies of this idea skip: "if it fails?" The demo answers it with three endings.

| What happens | What people see |
|---|---|
| The server says yes | The heart stays, a short "Liked" |
| No signal | The heart stays, "Saved, sends later", and it goes by itself |
| The server says no | The heart empties, "Not saved. Tap to retry." |

## Do

- Change the number together with the heart.
- Let people change their mind while a request is out, and send only their last choice.
- Go back quietly and say what happened next to the button, not in a toast far away.

## Don't

- Don't disable the button while you wait. That brings the wait back.
- Don't fail in silence. A like that vanishes by the next visit costs more trust than a slow one.
- Don't add the server's new count to your own guess. Replace the number when the answer comes.

## Checked

In Chrome 160 at desktop and phone width, with and without reduced motion: five quick taps sent one request, a like without signal went out on reconnecting, and a refused one went back. Not checked in Safari, Firefox or with a screen reader.

## Sources

- Reel: gadirlabs (Ahmed Gadir), "Make app fast", Dec 2026, https://www.instagram.com/reel/DhTSRhduoeX/ . No code was shown; the drawing, timings and code here are our own.
- High Scalability, 3 secrets to lightning fast mobile design at Instagram: https://highscalability.com/3-secrets-to-lightning-fast-mobile-design-at-instagram/
- Mike Krieger, Secrets to lightning fast mobile design (slides 26 to 40): https://speakerdeck.com/mikeyk/secrets-to-lightning-fast-mobile-design
- React, useOptimistic (the screen returns to the real value if the action throws): https://www.react.dev/reference/react/useOptimistic
