---
name: Dark mode wipe
slug: dark-mode-wipe
category: signature
sources: https://www.instagram.com/reel/DhB18uut7Kn/
idea: The new theme spreads from the toggle like ink.
use: Theme switching.
avoid: Apps where people switch theme many times a day; with reduced motion on, switch instantly.
timing: 600ms
a11y: Start from prefers-color-scheme, save the choice, and give the toggle aria-pressed or role="switch" with a clear label.
port: The two .o and .n layers only stand in for a page. In an app, call document.startViewTransition() around the theme change and animate ::view-transition-new(root) with the same clip-path circle growing from the toggle; skip the transition when reduced motion is on.
---

Code: `skills/ui-craft/code/dark-mode-wipe.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('dark-mode-wipe', ...)`
Related: [Eclipse toggle](eclipse-toggle.md) for a switch worth starting the wipe from. [Dark theme from tokens](dark-theme-tokens.md) for the colours the switch turns on.
