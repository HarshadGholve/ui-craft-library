---
name: Upload
slug: upload
category: feedback
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: The cloud lifts while a bar fills.
use: File uploads with progress.
avoid: Unknown duration (use a spinner).
timing: Matches real progress
a11y: Use a real file input behind the button and role="progressbar" for the upload progress.
---

Code: `skills/ui-craft/code/upload.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('upload', ...)`
Related: [Upload while they type](upload-while-typing.md) when more fields follow the file, so the wait hides behind the typing.
