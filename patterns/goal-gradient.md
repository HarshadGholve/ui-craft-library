---
name: Goal-gradient effect
slug: goal-gradient
category: principles
sources: https://www.instagram.com/reel/DgxygUcOb7F/ https://www.instagram.com/reel/Dgr0uSIoVEH/
idea: People speed up as they get closer to a goal, so show progress and count the steps they have already done.
use: Onboarding checklists, profile completion, sign-up flows, loyalty cards.
avoid: Fake progress people did not earn; only start above 0% for steps that are really done, such as creating the account.
timing: Bar fills in 450ms with an ease-out
a11y: Use a progressbar with aria-valuenow and a visible percentage, real checkboxes for the steps, and announce the new percentage politely.
---

Code: `skills/ui-craft/code/goal-gradient.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('goal-gradient', ...)`
Related: [Step progress](step-progress.md) for a form split into steps; [Progress bar](progress-bar.md) is for loading.

## Also in the contact-form reel

heyyaliweb's reel (Dec 8 2026) shows an "Almost done!" badge as the bar nears the end of a three-step enquiry, with the caption "keep going". Use that line only when it is true (the last or second-to-last step). See [One question at a time](one-question-form.md).
