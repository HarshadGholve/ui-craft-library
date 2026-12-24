---
name: Keep scroll position
slug: preserve-scroll
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: Going back to a list puts people exactly where they were, with focus on the item they opened.
use: Product lists, feeds, search results, tables people drill into.
avoid: Restoring scroll after the list content has changed order; jump to the top then.
timing: Detail slides in over 280ms; the return is instant
a11y: Return focus to the item that was opened so keyboard and screen reader users keep their place too.
port: Port only the After state. For full page loads keep history.scrollRestoration = 'auto' and avoid scrolling on load; if you render the list late, save scrollY on pagehide (sessionStorage) and restore it on pageshow once the list exists. In a single-page app keep the list mounted, or save its scrollTop per route.
---

Code: `skills/ui-craft/code/preserve-scroll.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('preserve-scroll', ...)`
Related: [Pages that know the way back](page-push.md) for the way in and back.

