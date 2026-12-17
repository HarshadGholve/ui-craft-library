---
name: Exaggerated feedback
slug: exaggerated-feedback
category: motion
sources: https://www.instagram.com/reel/DfphRvFBx54/
idea: Push the reaction a little further than real life so it is noticed.
use: Wrong PIN, failed sign-in, invalid field.
avoid: Success states that happen often.
timing: Shake about 360ms
a11y: Set aria-invalid on the field and tie the message to it with aria-describedby; announce failed sign-in in an aria-live region.
port: Use the After figure only: the .bad class with the shake keyframes and the message. Add the class on a failed submit or invalid field and remove it on the next input.
---

Code: `skills/ui-craft/code/exaggerated-feedback.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/motion.js`, block `ui('exaggerated-feedback', ...)`
