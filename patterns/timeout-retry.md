---
name: Time limit, then a way on
slug: timeout-retry
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: Every wait has an end: the screen says it is slow after a moment, stops at a set limit, says nothing was lost and offers Try again.
use: Any screen that waits for a server, above all on phones and weak networks.
avoid: Automatic retries of actions that change something (payments, orders) unless they carry a key, see Pay once; and limits so short that a normal slow day trips them.
timing: "Still working" at 1.5s; stop at 4s in the demo; views fade up 5px over 220ms
refs: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter https://www.nngroup.com/articles/progress-indicators/
a11y: Each stage is announced once in a role=status line, and focus moves to Try again when the limit is reached or to the list when it arrives. The spinner is decoration. Under reduced motion it stands still and the words carry the state.
port: fetch(url, { signal: AbortSignal.timeout(ms) }) and handle TimeoutError apart from other errors. Pick the limit from your own numbers: a little above the slowest normal answer. If you also retry by itself, do it once or twice, wait longer each time and add some randomness. Drop the server switch and the time line.
---

Code: `skills/ui-craft/code/timeout-retry.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('timeout-retry', ...)`. Leave it on Stuck and press Open the list. Switch to Fast before you try again. On Before it never ends.
Related: [Doherty threshold](doherty-threshold.md) for the first second, [Skeleton loader](skeleton.md), [One part down](one-part-down.md) when only a piece fails, [Offline queue](offline-queue.md) for no signal, [Show the slow 5%](tail-latency.md) to choose the limit.

## Why it works

A spinner with no end makes the person decide when to give up, without telling them anything. The reel shows "5 sec limit" with a Try again button, which is the right screen. The number needs more thought.

Amazon picks it from data: choose how many false alarms are acceptable, such as 0.1%, then set the limit at the matching point of the real response times (p99.9), with some room for the network. A limit copied from a reel is a guess.

## Do

- Say something before the limit. "This is slower than usual" is honest and costs nothing.
- Say what happened to their work: "Nothing was lost."
- Change the message on the second failure. Repeating "Try again" is no help when it keeps failing.

## Don't

- Don't retry at every layer. AWS works out that three retries in each of five layers put 243 times the load on the database. Retry in one place.
- Don't retry something with side effects unless it is safe to repeat.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: a fast answer, a slow one that says so after 1.5 seconds, a stuck one that stops at 4 seconds with focus on Try again, and a retry that works. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- Amazon Builders' Library, Timeouts, retries and backoff with jitter: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
- NN/g, Progress indicators make a slow system less insufferable: https://www.nngroup.com/articles/progress-indicators/
