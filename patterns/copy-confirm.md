---
name: Copy confirm
slug: copy-confirm
category: feedback
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: The label changes to Copied, then returns.
use: Codes, links, IDs.
avoid: Copying is not possible.
timing: Reverts after 1.4s
a11y: Announce "Copied" through an aria-live region; do not rely on the label change alone.
---

Code: `skills/ui-craft/code/copy-confirm.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('copy-confirm', ...)`
