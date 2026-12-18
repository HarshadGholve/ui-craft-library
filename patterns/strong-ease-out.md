---
name: Strong ease-out
slug: strong-ease-out
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Use a steep custom ease-out curve so movement starts fast and settles softly; the browser's built-in ease feels sluggish.
use: Anything that enters or responds to a tap: menus, toasts, drawers, toggles, sliders, page elements appearing.
avoid: ease-in for UI (it starts slow and feels laggy), and linear for anything except spinners and progress.
timing: cubic-bezier(.22, 1, .36, 1), 200 to 400ms
refs: https://web.dev/articles/choosing-the-right-easing https://emilkowal.ski/ui/7-practical-animation-tips
a11y: Respect prefers-reduced-motion: jump to the end state or cross-fade instead of moving.
port: transition: transform .4s cubic-bezier(.22,1,.36,1). Store it as a token (--ease-out-strong). The side-by-side race track is demo only.
---

Code: `skills/ui-craft/code/strong-ease-out.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('strong-ease-out', ...)`
Related: [Slow in and slow out](slow-in-slow-out.md) is the general rule; this is the curve to use for things that appear. [Snappy timing](snappy-timing.md) sets the duration.

## Why it works

The first frames of an animation decide how responsive it feels. A strong ease-out covers most of the distance right away, so the UI seems to react instantly, then spends the remaining time settling. The default ease and ease-out curves are much gentler at the start.

## Do

- Make a strong ease-out your default for entering and user-triggered motion.
- Keep durations short: most UI motion fits in 200 to 400ms.
- Use ease-in-out for things that move from one place to another while staying on screen.

## Don't

- Do not use ease-in on interface elements.
- Do not lengthen the duration to make it feel smoother; change the curve instead.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- web.dev: Choosing the right easing: https://web.dev/articles/choosing-the-right-easing
- Emil Kowalski: 7 practical animation tips (use ease-out, keep it under 300ms): https://emilkowal.ski/ui/7-practical-animation-tips
