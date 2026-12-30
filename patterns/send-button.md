---
name: Send to Sent
slug: send-button
category: feedback
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: The button turns into a green confirmation.
use: Any submit with a clear result.
avoid: The result is not yet known.
timing: 600ms sending, then confirm
a11y: Announce the result ("Sent") in an aria-live region and keep the button disabled while sending.
---

Code: `skills/ui-craft/code/send-button.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('send-button', ...)`
Related: [Button to progress](button-to-progress.md) when there is real progress to show. [Text morph](text-morph.md) to change only the words.
