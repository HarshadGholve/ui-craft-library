---
name: Skeleton loader
slug: skeleton
category: loading
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: Grey shapes shimmer where content will appear.
use: Lists and cards with a known layout.
avoid: Very fast responses.
timing: 1.4s shimmer
a11y: Mark the container aria-busy="true" and hide the shapes from screen readers.
---

Code: `skills/ui-craft/code/skeleton.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('skeleton', ...)`
Related: [Text before assets](text-before-assets.md) when the text is ready before the images.
