---
name: Skeleton loader
slug: skeleton
category: loading
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/ https://www.instagram.com/reel/DhTSRhduoeX/ https://www.instagram.com/reel/DhVvJr-RRra/
idea: Grey shapes shimmer where content will appear, then hand over: the real content fades in exactly where the shapes were, with nothing jumping.
use: The first load of a whole screen or list with a known layout, when nothing is there to show yet.
avoid: Responses under a second, a photo whose text is already there (use Tiny photo preview), people coming back to a screen they have seen (use Open on the last screen), and uploads (use a progress bar).
refs: https://www.nngroup.com/articles/skeleton-screens/
timing: 1.4s shimmer; handover 300ms crossfade
a11y: Mark the container aria-busy="true" and hide the shapes from screen readers.
port: Stack the skeleton and the real content in one grid cell (grid-area: 1/1) at the same size, then crossfade them when data arrives; set aria-busy back to false. The Reload button is demo only.
---

Code: `skills/ui-craft/code/skeleton.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('skeleton', ...)`
Related: [Text before assets](text-before-assets.md) when the text is ready before the images, [Tiny photo preview](blur-preview.md) for the photos themselves, [Open on the last screen](last-screen-first.md) for return visits. [Five states, one screen](five-states.md) for the other four.

## When to skip it

The "Make app fast" reel says to stop using skeletons. It is right about photos and return visits, where you have something better to show. NN/g still finds skeletons useful for full-page loads under about 10 seconds, and advises no indicator at all under one second.

## Reserve the real size

A skeleton only helps if the content lands exactly on it. Give each shape the height of the thing it stands for, or the page jumps at the handover. [Save its seat](reserve-space.md) shows what that jump costs.

## Which waiting time?

Articles give thresholds such as "skeleton after 400ms" or "nothing under 200ms" as if they were settled. The pages we checked disagree with each other, and one that is cited for them has no numbers at all. NN/g's advice (no indicator under about one second) is the best supported. Pick one number for the whole app, and let a skeleton that has appeared stay for a moment, so it doesn't flash.

## Sources

- Reel: gadirlabs (Ahmed Gadir), "Make app fast", Dec 2026, https://www.instagram.com/reel/DhTSRhduoeX/
- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ (skeletons so nobody looks at a blank screen)
- NN/g, Skeleton screens 101: https://www.nngroup.com/articles/skeleton-screens/
