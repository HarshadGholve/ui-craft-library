---
name: Button to progress
slug: button-to-progress
category: feedback
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: The button you pressed widens into its own progress bar, shows the real percentage inside it, turns into the result when done, and only then goes back to being a button.
use: One action that reports real progress and takes long enough to watch: deploying, exporting, uploading one file, processing a batch ("3 of 50").
avoid: Instant actions (use a pressed state), work with no real progress numbers (use a spinner or Send to Sent), and long jobs people should leave running in the background.
timing: Morph 320ms (cubic-bezier(.2,.9,.3,1)); fill follows real progress; result stays about 1.5s before the button returns.
refs: https://www.nngroup.com/articles/progress-indicators/
a11y: Mark the button aria-disabled while it works, so focus stays on it; announce the start and the result in a status region (not every percent). Keep the label readable on both the filled and unfilled parts (4.5:1 against each).
port: One button with a fill span (transform: scaleX(var(--p))) and a label span. Add a running class that changes width and radius, update --p and the label from your real progress events, then switch to a done class with the result. The random steps in the demo only stand in for real events.
---

Code: `skills/ui-craft/code/button-to-progress.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('button-to-progress', ...)`
Related: [Send to Sent](send-button.md) when there is no progress to show, [Progress bar](progress-bar.md), [Doherty threshold](doherty-threshold.md). [Leave it running](background-job.md) when the work takes longer than a few seconds.

## Why it works

The reel's sixth effect: "Button to Progress. Button morphs into a progress bar and returns on finish." Putting the progress where the click happened answers "did it work?" without moving the eye, and turning the same element back into a button shows the job is over. NN/g's guidance on progress indicators (Sherwin, 2014) is the rule underneath: show some indicator for anything over about a second, a looping spinner for roughly 2 to 10 seconds, and a percent-done bar for 10 seconds or more, or for work done in countable steps. So morph into a bar when you have real numbers, and into a spinner when you don't.

## Do

- Show real numbers only; if you have none, use a spinner instead.
- Keep the button disabled while it works so it can't be pressed twice.
- Hold the result for a moment before the button comes back.

## Don't

- Do not move the button's position while it grows; widen it in place.
- Do not announce every percentage to screen readers.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- NN/g, Katie Sherwin: Progress indicators make a slow system less insufferable (2014): https://www.nngroup.com/articles/progress-indicators/
