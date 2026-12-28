---
name: One part down, the rest works
slug: one-part-down
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: When one service stops answering, only its tile changes: it keeps its last good number, says how old it is and when it tries again, and everything else carries on.
use: Dashboards and home screens built from several services: bank feeds, maps, weather, messages, reports.
avoid: Numbers that are dangerous when old (stock before a sale, a balance before a payment): there, show no number and say so.
timing: Border and colour change in 200ms; three failed calls, then a pause of 4s that doubles up to 16s
refs: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
a11y: The state is words plus a dashed border, never colour alone. One polite announcement when a part goes down and one when it is back; the countdown is not announced.
port: Give every tile its own loading, error and old-data state (an error boundary per tile in React). Store the last good answer with its time. Put the pause between tries in the code that calls the service, shared by everyone, not in each browser. Drop the plugs and the breaker line.
---

Code: `skills/ui-craft/code/one-part-down.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('one-part-down', ...)`. Pull the plug on Bank feed and watch the line below the tiles. Put it back and wait for the test call.
Related: [Time limit, then a way on](timeout-retry.md) for a whole screen, [Open on the last screen](last-screen-first.md) for old data on purpose, [Offline queue](offline-queue.md), [Glass KPI card](glass-kpi.md) for the tiles.

## Why it works

The reel's picture is a barrier that keeps one falling server from knocking over the others: "so one falls, not all". A circuit breaker is a little different. It sits in the code that calls a service. After several failures it stops calling for a while, so nobody waits for an answer that will not come, and then it lets one test call through.

| Breaker | Calls | The tile says |
|---|---|---|
| Closed | Go through | Up to date |
| Open | None for a while | From 10:42. Next try in 4 s. |
| Half-open | One test call | Trying now |

## Do

- Start with the screen. Separate tiles with their own error state help from day one, with or without a breaker.
- Say how old the number is.
- Try again by yourself, and wait longer each time.

## Don't

- Don't add a breaker library to a small app out of habit. Microsoft lists cases where it does not fit, such as when plain retries are enough. Amazon warns that breakers add a mode that is hard to test and can slow recovery, and limits retries instead.
- Don't replace the whole page with "Something went wrong" because one widget failed.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: three failed calls mark one tile as down, the other three carry on, and the tile recovers by itself after the plug goes back. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- Microsoft, Circuit Breaker pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
- Amazon Builders' Library, Timeouts, retries and backoff with jitter: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
