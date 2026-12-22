---
name: Skeleton loader
slug: skeleton
category: loading
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: Grey shapes shimmer where content will appear, then hand over: the real content fades in exactly where the shapes were, with nothing jumping.
use: Lists and cards with a known layout.
avoid: Very fast responses.
timing: 1.4s shimmer; handover 300ms crossfade
a11y: Mark the container aria-busy="true" and hide the shapes from screen readers.
port: Stack the skeleton and the real content in one grid cell (grid-area: 1/1) at the same size, then crossfade them when data arrives; set aria-busy back to false. The Reload button is demo only.
---

Code: `skills/ui-craft/code/skeleton.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('skeleton', ...)`
Related: [Text before assets](text-before-assets.md) when the text is ready before the images.
