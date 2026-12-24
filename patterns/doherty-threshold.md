---
name: Doherty threshold
slug: doherty-threshold
category: principles
sources: https://www.instagram.com/reel/DgOXXIOtR2O/ https://www.instagram.com/reel/DfphRvFBx54/ https://www.instagram.com/reel/DgxygUcOb7F/
idea: Respond within 400ms so the flow is not broken.
use: Likes, saves and other optimistic updates.
avoid: Payments that must wait for the server.
timing: Under 400ms
---

Code: `skills/ui-craft/code/doherty-threshold.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('doherty-threshold', ...)`
Also: when a real wait is unavoidable, show the next screen's shape at once (a skeleton) instead of a blank screen with a spinner.
Related: [Skeleton](skeleton.md) shows the layout while data loads. [Like now, sync later](optimistic-like.md) is the full version of the instant button here, with no signal and a refused request handled. [Show the slow 5%](tail-latency.md) for measuring speed without the average hiding people.
