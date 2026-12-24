---
name: Offline queue
slug: offline-queue
category: business
sources: https://www.instagram.com/reel/DhTSRhduoeX/ https://web.dev/articles/offline-ux-design-guidelines https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
idea: Entries made without signal appear in the list at once with a Queued chip and a line saying "2 waiting for signal. They send by themselves."; when the connection returns they send one by one, oldest first, with progress in place. Never an error, never lost.
use: Field and site work on phones: expenses, site visits, job cards, attendance, delivery notes.
avoid: "Network error" with the entry thrown away, a full-screen loader while sending, and grey-only styling for waiting rows (grey reads as disabled).
timing: A new row fades in and drops 4px over 200ms (fade only for reduced motion); each send shows a 500ms progress line; 150ms between sends
a11y: The connection line is role=status and the waiting count a polite live region; each row's state is a chip with an icon and a word (Queued, Sending, Sent), never colour alone.
port: Port only the After state: drop the data-demo switch and the Signal button. Store the queue in IndexedDB, give each entry its own id so a retried send can't create it twice, and listen to the online and offline events but also retry with backoff, because those events are not reliable. The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/offline-queue.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/business.js`, block `ui('offline-queue', ...)`. Add an entry, then press Signal to watch the queue send. Try Before to lose the entry.

## What the research says
- web.dev's offline guidelines: tell people what state the app is in and what they can still do, and reassure them that their work will go through when the network is back. Don't block them with a loader; queue the work and let them carry on.
- Make it clear when something is saved on the device and waiting to sync, and sync as soon as the connection returns. Feedback that an action was saved stops people from entering it twice.
- Avoid the word "offline" for non-technical people; describe it in their terms ("No signal").
- Show state with colour plus words and icons; grey alone reads as disabled. WCAG 1.4.1 says colour must never be the only way to tell states apart.

## Do
- Add the entry to the list at once, marked Queued.
- Show one count of what is waiting and say it will send by itself.
- Send the oldest first and update each row in place.

## Don't
- Don't show an error for something the app can retry by itself.
- Don't clear the form until the entry is safely stored on the device.
- Don't block the screen while the queue sends.

## Sources
- web.dev, Offline UX design guidelines: https://web.dev/articles/offline-ux-design-guidelines
- W3C, Understanding SC 1.4.1 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html

Related: [Like now, sync later](optimistic-like.md) for one-tap actions, [Open on the last screen](last-screen-first.md) for reading without signal, [Autosave status](autosave-status.md), [Upload](upload.md), [Checkmark draw](checkmark-draw.md). [Time limit, then a way on](timeout-retry.md) when there is signal but no answer.
