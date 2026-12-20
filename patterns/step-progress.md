---
name: Step progress
slug: step-progress
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/ https://www.instagram.com/reel/Dgr0uSIoVEH/
idea: A segmented bar and 'Step 2 of 3' tell people how far they are and how much is left.
use: Checkouts, onboarding, sign-up and any form split into 3 to 5 steps.
avoid: Long or branching flows where the step count keeps changing; show the section name instead.
timing: Segment fills in 450ms with an ease-out
a11y: Use an ordered list with aria-current="step" on the current step and announce 'Step 2 of 3' in a polite live region. Let people go back without losing input.
port: Port only the After state: drop the data-demo switch and the .before rule.
---

Code: `skills/ui-craft/code/step-progress.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('step-progress', ...)`
Related: [Progress bar](progress-bar.md) is for loading, not for steps.
[Uniform connectedness](uniform-connectedness.md) explains why the joining line matters.

## Also in the contact-form reel

heyyaliweb's reel (Dec 8 2026) puts the same idea on a one-question-at-a-time enquiry: a small STEP 1 OF 3 caption over a thin bar, and an "Almost done!" badge on the second step. GOV.UK's Question pages advice is to test a flow without the indicator first and fix the order and number of questions before adding one. See [One question at a time](one-question-form.md).
