---
name: ui-craft
description: Use before designing or building any UI (page, screen, component, dashboard, form, animation). Picks proven, creative interaction patterns from the ui-craft-library with working code.
---

# UI Craft

The library lives at `~/ui-craft-library`. If it is missing, ask the user before cloning
`https://github.com/HarshadGholve/ui-craft-library` there.

## Before designing
1. Read `~/ui-craft-library/CATALOG.md`.
2. Pick patterns that fit the screen. Read each chosen card in `patterns/` and respect its **Avoid** line.
3. Copy the code from `gallery/demos/<category>.js`, block `ui('<slug>', ...)`, plus the tokens in `BASE` in `gallery/core.js`. Adapt it to the project's stack and design tokens.

## Taste rules
- One signature moment per screen (for example the liquid login swap). Everything else stays quiet.
- Motion explains a change: feedback 150-300ms, layout 250-450ms, hero moments under 900ms.
- Keep keyboard access, visible focus, touch support and `prefers-reduced-motion`.
- The demos show the idea. Check accessibility and edge cases before shipping them.

## Adding a pattern
Follow "Add a new pattern" in the library's README.
