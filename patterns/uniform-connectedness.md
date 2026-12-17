---
name: Uniform connectedness
slug: uniform-connectedness
category: principles
sources: https://www.instagram.com/reel/Del7XTgsuwI/
origin: Stephen Palmer and Irvin Rock, Psychonomic Bulletin and Review, 1994
refs: https://link.springer.com/article/10.3758/BF03200760 https://lawsofux.com/law-of-uniform-connectedness/
idea: Things joined by a line, or sharing one filled region, read as one group. Four loose dots are four things; the same dots on one line are a path.
use: Steppers and progress trackers, timelines, linked form fields, toggle groups and anything that should read as one sequence.
avoid: Spacing related steps as unconnected dots, or drawing lines between things that aren't related.
timing: The line fills to the next step in 400ms with an ease-out.
a11y: Mark the steps up as an ordered list with aria-current="step" on the current one, and say "Step 3 of 4" in text. The line is decoration; the order and state must not rely on it.
---

Code: `skills/ui-craft/code/uniform-connectedness.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('uniform-connectedness', ...)`

## What the research says
- Palmer and Rock (1994) argued that a connected region with uniform visual properties, such as one colour or one texture, is strongly seen as a single unit, and that this happens early in seeing, before grouping by nearness or likeness.
- Their examples show elements joined by a line grouping together even when their shapes differ. Laws of UX turns this into guidance: use lines, frames, shared backgrounds or colour to show what belongs together.

## Do
- Join the steps of a process with a line, and fill it to show progress.
- Use one shared background or frame for controls that act together, like a segmented control.

## Don't
- Don't use connectors as decoration between unrelated items; people will read them as related.
- Don't let the line carry meaning alone: pair it with labels and step numbers.

## Sources
- Reel: motion_ui_interface, "UX laws in action, part 4" (loose circles 4 groups vs one line 1 group).
- Palmer, S., & Rock, I. (1994). Rethinking perceptual organization: The role of uniform connectedness. Psychonomic Bulletin and Review, 1(1), 29 to 55.
- Laws of UX: Law of Uniform Connectedness.

Related: [Step progress](step-progress.md), [Closure](closure.md)
