---
name: Show the slow 5%
slug: tail-latency
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: Instead of one average, show the spread of waiting times with a line at p95 and a sentence in people: "5 in 100 people wait longer than this."
use: Status pages, admin dashboards, delivery times, support reply times: any number where the worst cases matter.
avoid: Fewer than about 100 measurements, where p95 rests on a handful of cases (show the cases themselves), and customer-facing pages.
timing: The line and the colours follow the slider directly, with no animation
refs: https://sre.google/sre-book/monitoring-distributed-systems/
a11y: The chart is one image with a full sentence as its name (average, chosen percentile, how many are slower). The slider is a native range input whose value text reads "p95: 3.2 s". The slow side is marked by a dashed line as well as colour.
port: Compute percentiles from counts per time range, on the server; never average several p95 values, add up the counts instead. Real dashboards need p50, p95 and p99 as fixed marks; the slider is for exploring. The numbers here are sample data.
---

Code: `skills/ui-craft/code/tail-latency.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('tail-latency', ...)`. Drag the slider from p50 to p99. Then look at Before.
Related: [Bar chart grow](bar-chart.md), [Tabular numbers](tabular-numbers.md), [Highlight only the differences](differences-only.md), [Time limit, then a way on](timeout-retry.md), which needs this number.

## Why it works

In the sample, the average is 0.9 seconds and looks healthy. One person in twenty waits more than 3 seconds. Both statements describe the same 200 requests.

The reel says to monitor p95 "so you see slow users too". Google's SRE book makes the same point: an average is tempting and hides the slow tail, so collect counts in time ranges and look at the shape. It also names four things to watch: how long, how many, how many fail, and how full. Waiting time is one of the four.

## Do

- Write the number as people: "5 in 100". Few readers know what p95 means.
- Keep failed requests in a separate count. A fast error makes the average look better.
- Keep one scale and start it at zero.

## Don't

- Don't average percentiles from several servers or days.
- Don't cut off the long tail to make the chart prettier. The tail is the message.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: the average stays at 0.9 seconds while p95 reads 3.2, and the slider moves the line (tried at p50). Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- Google SRE book, Monitoring distributed systems (Worrying about your tail; The four golden signals): https://sre.google/sre-book/monitoring-distributed-systems/
