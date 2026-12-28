---
name: Leave it running
slug: background-job
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: A long job moves into a small tray with its own progress, and the person gets the screen back at once.
use: Exports, reports, imports, video or photo processing, bulk messages: anything over about ten seconds.
avoid: Work that ends in a second or two (keep it on the button), and work people must watch because they have to react.
timing: Tray rises 20px over 300ms; the ring follows real progress; the result stays until it is opened
refs: https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply https://www.nngroup.com/articles/progress-indicators/
a11y: Start and finish are announced in role=status, not every percent. Cancel and Open have full names ("Cancel the March report"). The start button stays focusable with aria-disabled and says where the job went.
port: Answer the request at once with 202 and an address for the job; a queue does the work; the tray asks that address for status, or gets a push. Keep the tray in the app shell, so it survives moving between pages, and read running jobs back after a reload. Drop the clock.
---

Code: `skills/ui-craft/code/background-job.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('background-job', ...)`. Make the report, then go to Calls and tick something off while it runs.
Related: [Button to progress](button-to-progress.md) for shorter work, [Upload while they type](upload-while-typing.md), [Toast stack](toast-stack.md), [Progress ring](progress-ring.md), [Pay once](pay-once.md) so a job is not started twice.

## Why it works

The reel says "move heavy work to a job queue, so users don't wait". A queue alone does not do that. If the page still shows a blocking spinner, people wait exactly as long as before. The queue makes it possible to leave; the tray makes it clear that they may.

Microsoft's pattern for this is a good contract between screen and server: 202 Accepted with a status address and a suggested time to ask again, a status that says pending, running, succeeded, failed or cancelled, and a way to cancel.

## Do

- Say the sentence: "You can leave this page."
- Let people cancel, and make the server really stop.
- Keep the result until it is opened. For jobs of many minutes, send a message as well.

## Don't

- Don't show a percentage you made up. Without real progress, say which step is running.
- Don't forget failure. The tray needs a "Didn't work, try again" state too.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: the other tab works while the report is made, Cancel stops it, a second press is explained, and Open brings focus back. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- Microsoft, Asynchronous Request-Reply pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply
- NN/g, Progress indicators make a slow system less insufferable: https://www.nngroup.com/articles/progress-indicators/
