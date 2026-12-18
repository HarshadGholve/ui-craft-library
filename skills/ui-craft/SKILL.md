---
name: ui-craft
description: Use whenever you design or build a user interface or add motion to one - a page, screen, component, form, login or sign-up, dashboard, landing page, list, modal, loader, toggle or button - or when asked for UI that feels premium, creative, polished, alive or animated. Picks from a curated library of 124 interaction, animation, usability and art-direction patterns, each with readable, scoped, working code.
---

# UI Craft

Everything this skill needs is in its own folder (the folder that holds this SKILL.md):

- `catalog.md`: every pattern in one file, with idea, when to use, when to avoid and timing. Component patterns also carry an **A11y** note, and some a **Port** note. Laws and principles also carry **Origin** and **Research** links: use them when you explain a design choice.
- `code/<slug>.html`: one standalone file per pattern. It opens in a browser as is. Its CSS is scoped under `.uc-<slug>` and its keyframe names are prefixed, so it does not restyle the rest of a page.

Skip this skill for back-end work, or when the user wants plain, unstyled markup.

## Workflow

1. Read `catalog.md`.
2. Pick what fits the screen and say in one line which patterns you chose.
   - One big moment per screen. The **signature** category lists patterns that can carry a screen. You may use one of them as the big moment; it is allowed, not required. When the user asks for something calm or "not over the top", keep it small or skip it. Others from that category are fine in a quieter form (shorter, run once, no loop).
   - Respect each **Avoid**.
   - **Motion** and **principles** entries are rules to apply (anticipation, easing, Fitts, Hick and so on), not components. Their demos show Before and After side by side: take only the After.
   - **Usability** entries are everyday UX rules that come with a working component (labels above inputs, errors that explain the fix, undo instead of confirm, visible focus, readable mobile tables and so on). Apply them to every form and flow you build. Their demos have a Before / After switch marked `data-demo`: port only the After state and leave out the `.before` rules.
   - **Polish** entries are small visual details to apply everywhere: tabular numbers, optical centering, concentric radius, alpha borders, layered shadows, balanced headlines, origin-aware popovers, a strong ease-out curve, masked scroll edges and a tactile press. Most are one or two CSS lines (see each **Port** note). Their demos also have a Before / After switch marked `data-demo`.
   - **Editorial** entries are art direction for landing pages, heroes and portfolios. Start with **AI design tells** as a checklist: count the generated defaults on the page and remove them. Then pick a few of the others (monumental type, break the axis, studio light, corner-pinned specs, glass dock, one hero moment, film grain, sequenced hero entrance, cursor tilt, product in the hero). Do not use all of them on one page: one living hero moment, one glass element.
3. Read the `code/<slug>.html` file for each chosen pattern and port it (see "Porting" below).
4. Check keyboard use, visible focus, touch and `prefers-reduced-motion` before calling it done.

## Porting

Each code file has three parts: a **Demo staging** style block, the **pattern** style block, and the markup and script. Port like this:

- **Keep** the structure, durations and easing curves exactly. They are the design.
- **Leave out** the Demo staging block (it only centres the demo on its page), anything marked `data-demo` (Replay buttons and similar gallery controls), and any line commented `demo only`.
- **Resize to fit.** The demos are sized for a small gallery tile (often about 200px tall). Resize widths, heights and font sizes for where the pattern goes: up for a hero, down for an inline control such as a like button in a row. Keep the timings. Where a script holds a size (for example a digit height), a comment says which CSS value it must match: change both.
- **Real content.** Text and numbers are samples. Build charts and sparklines from real data.
- **Tokens.** `--ink`, `--mute`, `--line`, `--card`, `--a` (accent), `--b`, `--ok`, `--warm` and `--sky` are a dark theme. Map them to the project's tokens, and give them light values too if the project has a light theme (check contrast).
- **Scoping.** Keep the scope class (rename it if you like). Rules such as `.uc-x span` or `.uc-x button` assume the root holds only this pattern: if your root wraps other content, or patterns nest (a checkbox inside a list row), change those rules to classes. Never paste rules as bare tag selectors.
- **Several patterns on one page.** Every file repeats the same shared base (tokens, reset, `button`, `input`, `svg`). Put it once on a page-level scope, then add each pattern's own rules.
- **Many instances.** Each script sets up one instance. For lists and repeated components, run the logic for each instance or use event delegation, and build rows with `textContent`, never `innerHTML` with user text.
- **A11y and Port notes.** Apply them from the catalog. Where a note asks for more than the demo code does, the note wins.

## The script in each file

Most files end with a small script (CSS-only patterns such as checkbox, spinner and skeleton have none). It calls the pattern's function with:
`s` (the pattern's root element), `$` and `$$` (query inside the root), `still` (true when the user prefers reduced motion) and, where used, `replay(el, cls)` (restarts a CSS animation by removing and re-adding `cls`, which defaults to `go`).

## Per stack

- **Plain HTML:** paste the pattern style block and the markup, and run the script after the markup exists.
- **React or Next.js:** turn the markup into JSX (`class` to `className`, `for` to `htmlFor`, self-close inputs). Put the CSS in a CSS module or global stylesheet and keep the scope class. Run the script logic in `useEffect` with a ref as `s`, and clean up timers, listeners and animation frames on unmount. Use `useId` for ids. Add `'use client'` in the Next.js App Router. Using state instead of `classList` toggles is fine, but keep the CSS transitions.
- **Tailwind v4:** use utilities for layout and spacing. Keep keyframes, clip-paths and custom cubic-bezier curves in plain CSS (or as `--animate-*` and `--ease-*` variables in `@theme`). Don't swap the curves for Tailwind's default easings. For a class-based dark mode, declare `@custom-variant dark (&:where(.dark, .dark *));`.
- **Tailwind v3:** the same, with `theme.extend` in `tailwind.config.js` and `darkMode: 'class'`.
- **Vue or Svelte:** same as React, with `onMounted` and `onUnmounted` (or `onDestroy`).

## Taste rules

- Motion explains a change: feedback 150-300ms, layout 250-450ms, hero moments under 900ms.
- Animate on first view or on user action, not on every data refresh, and never loop forever unless it shows live state.

## Showing the user

To let the user see a pattern, open `code/<slug>.html` in a browser. The full gallery is `gallery/index.html` in the library repository.

## Adding a pattern

Only inside the library repository (it has `tools/build.py`). Follow "Add a new pattern" in its README. If this skill folder is a copy without the repository, ask the user where the repository is.
