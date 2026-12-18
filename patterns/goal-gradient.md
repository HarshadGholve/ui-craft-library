---
name: Goal-gradient effect
slug: goal-gradient
category: principles
sources: https://www.instagram.com/reel/DgxygUcOb7F/
idea: People speed up as they get closer to a goal, so show progress and count the steps they have already done.
use: Onboarding checklists, profile completion, sign-up flows, loyalty cards.
avoid: Fake progress people did not earn; only start above 0% for steps that are really done, such as creating the account.
timing: Bar fills in 450ms with an ease-out
a11y: Use a progressbar with aria-valuenow and a visible percentage, real checkboxes for the steps, and announce the new percentage politely.
---

Code: `skills/ui-craft/code/goal-gradient.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('goal-gradient', ...)`
Related: [Step progress](step-progress.md) for a form split into steps; [Progress bar](progress-bar.md) is for loading.
