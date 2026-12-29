---
name: Ring to check
slug: ring-to-check
category: feedback
sources: https://www.instagram.com/reel/Dhga_iNRW4_/
idea: The loading ring does not disappear when the work is done. It closes, fills and draws its own tick, in the same spot, so the wait and the result are one shape.
use: Items that finish one by one: files saving, setup steps, a synced list, a payment being confirmed.
avoid: Work with a known percentage (use Progress ring), waits too short to see a ring, and choices people make themselves (use a real checkbox).
timing: Ring closes in 360ms, disc fills from 300ms, tick draws from 500ms to 740ms
refs: https://www.nngroup.com/articles/progress-indicators/
a11y: The ring is decoration (aria-hidden). Each row says its state in words (Saving, Saved, Not saved) and a role="status" region announces the result, not the start. Failure differs by shape, colour and text, and comes with Retry. Under reduced motion the end state simply appears.
port: One data-st attribute per item: wait, run, ok or bad. The arc has pathLength="100", so closing it is stroke-dasharray from 26 74 to 100 0. Keep the ring turning while it closes and stop it afterwards; stopping it at once makes the arc jump. Set the state from your real response.
---

Code: `skills/ui-craft/code/ring-to-check.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('ring-to-check', ...)`
Related: [Spinner](spinner.md) and [Checkmark draw](checkmark-draw.md) are its two halves on their own, [Progress ring](progress-ring.md), [Upload](upload.md), [Time limit, then a way on](timeout-retry.md) for the wait that never ends.

## Why it works

A spinner that is replaced by a tick is two pictures, and the change is easy to miss. One ring that closes is a small story with an end: open means working, closed means done. In a list, the eye can stay on the column of rings and see it fill from top to bottom.

The same shape can carry bad news too. In the demo one item fails the first time: its ring also closes, but turns amber with an exclamation mark, and Retry appears next to it.

## Do

- Keep size and position exactly the same from ring to tick.
- Show the failed state with the same care as the finished one.
- Let finished rows rest. No looping, no confetti per row.

## Don't

- Don't close the ring before the server has answered.
- Don't make people tap the result. It looks like a checkbox but is only a report.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ . "The ring closes, becomes a checkbox and draws its own checkmark." The list, the failed state and the code are our own.
- NN/g, Katie Sherwin: Progress indicators make a slow system less insufferable: https://www.nngroup.com/articles/progress-indicators/
