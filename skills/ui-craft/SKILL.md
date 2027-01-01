---
name: ui-craft
description: A lookup shelf of 228 UI, motion, usability and art-direction patterns, each with when to use it, when to avoid it and readable, scoped, working code. Use it to find an idea or a proven structure when designing or building a screen, component, form, list, dialog, loader, landing page or animation, or when asked for UI that feels polished, premium or alive. It never overrides a project's own design system: DESIGN.md, design tokens, lint rules, motion limits and any design skill the project already uses come first.
---

# UI Craft

A shelf of patterns to look things up in, not a rulebook. Take the idea and the structure from a pattern; take every value from the project.

## Who decides

1. **The project.** Its `DESIGN.md` (or design system docs), its tokens, its lint rules, its tests (for example a motion or contrast test) and any design skill it already uses (such as Impeccable) decide durations, easing curves, colours, radii, shadows, fonts, copy style and which effects are allowed at all. If the project bans something a pattern uses (bounce, glass, shimmer, animated numbers), leave that part out or skip the pattern.
2. **The user's request** for this piece of work.
3. **This library**, only where the first two say nothing. Then its values are a sensible default.

If a pattern and the project disagree, the project wins, and you say in one line what you changed ("used our 220 ms sheet token instead of the pattern's 320 ms"). Never edit a project's DESIGN.md to fit a pattern.

Skip this skill for back-end work, or when the user wants plain, unstyled markup. For "is this app ready to launch?" (keys, access rules, backups, queries, time limits), use the `production-ready` skill from the same library if it is installed; it points back here for the part people see. For "does this look AI-made?", use `looks-ai-made`. For "can people find this on Google?", use `search-ready`.

## Where things are (in this skill's own folder)

- `catalog/index.md`: every pattern by name and slug, grouped, with which file holds its full entry. **Read this first, and only this.**
- `catalog/ai-tells.md`: the defaults that make a screen look generated (words, claims, layout, colour, states, motion), each with the decision that replaces it. Read it when a page or app starts from nothing, or when one looks generic.
- `catalog/search.md`: pages people can find from a search and that answer them on arrival: titles in their words, answer first, one page per need, and a chart that shows whether a change worked. Read it for a public website or help centre.
- `catalog/usability.md`: everyday UX rules (labels, errors, empty states, focus, undo) and business software (filters, bulk actions, autosave, printing, offline, long translations). Start here for forms, lists and office apps.
- `catalog/production.md`: what the screen does when the server is slow, busy, down or says no: search as you type, loading more, time limits, paying once, long jobs, one part down, roles, resend limits. Read it for any app that talks to a real server.
- `catalog/components.md`: controls, feedback, loading, lists and overlays.
- `catalog/polish.md`: small visual details for any screen (tabular numbers, concentric radius, origin-aware popovers and so on).
- `catalog/soft-ui.md`: soft raised and sunken surfaces (neumorphism): one-colour material, visible edges, dial, lamp-lit panel. Only when the project or the user asks for that look.
- `catalog/rules.md`: motion principles and UX laws (Fitts, Hick, peak-end and so on). Guidance, not components.
- `catalog/marketing.md`: signature moments and editorial art direction for landing pages, heroes and portfolios.
- `catalog/colour.md`: ready-made palettes, each with the colour pairs that pass contrast and darker text-safe steps (only for a project with no colours of its own), and how to build a dark theme from a light one with tokens.
- `catalog/phone.md`: the entries that matter most on touch screens, copied from the files above.
- `code/<slug>.html`: one standalone file per pattern. It opens in a browser as is. Its CSS is scoped under `.uc-<slug>` and its keyframe names are prefixed, so it does not restyle the rest of a page.
- `porting.md`: React and Tailwind notes, a light-theme value set for the shared tokens, and how to build text safely.

## Workflow

1. Read the project's design rules first if it has them (`DESIGN.md`, a tokens file, `CLAUDE.md`).
2. Read `catalog/index.md`. Then read only the catalog file (or files) that the screen needs: a business app usually needs `usability.md` and perhaps `components.md` or `polish.md`, rarely `marketing.md`. If the screen loads, saves, pays or searches, add `production.md`.
3. Pick what fits and say in one line which patterns you chose and what you adapted to the project's rules.
   - Respect each **Avoid**.
   - **Signature** patterns can carry a screen: at most one per screen, and only where the project allows that kind of motion. When the user asks for something calm, keep it small or skip it.
   - **Rules** entries (motion and principles) are things to apply, not components. Their demos show Before and After side by side: take only the After.
   - **AI tells** entries are decisions, and many need facts from the user (a real number, a real promise, colours from the subject). Ask for them; never invent them. Several demos contain a test (swap the name, turn it grey, press Tab): run the test on your own page, don't port it.
   - **Usability**, **business**, **polish**, **production** and **AI tells** entries have a Before / After switch marked `data-demo`: port only the After state and leave out the `.before` rules.
   - **Production** entries show the screen's half of a promise that the server has to keep. Their servers and clocks are pretend (marked "Demo only"). Build the server's half from the Port note, or tell the user it is missing: a pay button without a key on the server, or a hidden button without a check there, protects nothing.
   - **Palettes** are starting colours, never a replacement for the project's tokens. Use only the pairs the entry lists as safe for text, and the darker steps where it gives them.
   - **Theming** entries are rules for dark mode (role tokens, no pure black, lighter surfaces for depth, softer text, a calmer brand colour). Apply them to the project's own tokens; their switches and sliders are `data-demo`.
   - **Soft UI** entries belong together: start with **One-surface theme** for the material and always add **Visible soft edges**. **Lamp-lit panel** counts as the screen's one signature moment. Fields, tables and long forms stay flat inside a raised panel.
   - **Editorial** entries are art direction for marketing pages. Start with **AI design tells** as a checklist. Don't use them in office or business software unless asked.
4. Read the `code/<slug>.html` file for each chosen pattern and port it (see "Porting").
5. Check keyboard use, visible focus, contrast (4.5:1 for text, 3:1 for icons, input borders and focus rings), touch targets and `prefers-reduced-motion` before calling it done.

## Porting

Each code file has three parts: a **Demo staging** style block, the **pattern** style block, and the markup and script.

- **Keep the structure:** the markup, the states, the order of steps, what moves relative to what, and the accessibility wiring.
- **Map every value to the project.** Durations, delays, easing curves, colours, radii, shadows and font sizes come from the project's tokens and motion classes. The pattern's numbers only tell you the size of the moment (a quick response, a calm arrival, a hero beat): pick the project token of that size. Only when the project has no tokens, keep the pattern's values.
- **Leave out** the Demo staging block, anything marked `data-demo` (Replay buttons, Before / After switches) and any line commented `demo only`.
- **Resize to fit.** The demos are sized for a small gallery tile. Where a script holds a size (for example a digit height), a comment says which CSS value it must match: change both.
- **Real content.** Text and numbers are samples. Build lists, charts and sparklines from real data, with `textContent` or your framework's normal rendering, never `innerHTML` with data.
- **Tokens.** `--ink`, `--mute`, `--line`, `--card`, `--a` (accent fill), `--on-a` (text on the accent), `--a-ink` (accent as text or icon), `--b`, `--ok`, `--warm` and `--sky` are a dark theme. Map them to the project's tokens. `porting.md` has a light set.
- **Scoping.** Keep the scope class (rename it if you like). Rules such as `.uc-x span` assume the root holds only this pattern: if it wraps other content or patterns nest, change those rules to classes. Never paste rules as bare tag selectors.
- **Several patterns on one page.** Every file repeats the same shared base (tokens, reset, `button`, `input`, `svg`, reduced motion). Put it once on a page-level scope, then add each pattern's own rules.
- **Many instances.** Each script sets up one instance. For lists and repeated components, run the logic per instance or use event delegation.
- **Reduced motion.** Every move, scale and slide becomes an opacity fade of 150 ms or less (or the project's own reduced-motion rule). Colour changes stay. Nothing loops.
- **A11y and Port notes.** Apply them from the catalog. Where a note asks for more than the demo code does, the note wins.

## The script in each file

Most files end with a small script. It calls the pattern's function with `s` (the pattern's root element), `$` and `$$` (query inside the root), `still` (true when the user prefers reduced motion) and, where used, `replay(el, cls)` (restarts a CSS animation by removing and re-adding `cls`, which defaults to `go`).

## Per stack

Short notes here; `porting.md` has a worked React example.

- **Plain HTML:** paste the pattern style block and the markup, and run the script after the markup exists.
- **React or Next.js:** JSX markup, CSS in a module or global stylesheet with the scope class, script logic in `useEffect` with a ref as `s` and cleanup on unmount, `useId` for ids, `'use client'` in the App Router. State instead of `classList` toggles is fine; keep the CSS transitions.
- **Tailwind:** utilities for layout and spacing; use the project's `--ease-*` and duration tokens, and only add a pattern's curve when the project has none.
- **Vue or Svelte:** as React, with `onMounted` and `onUnmounted` (or `onDestroy`).

## Taste rules (defaults when the project has none)

- Motion explains a change: feedback 150 to 300 ms, layout 250 to 450 ms, hero moments under 900 ms. The more often people see a motion, the shorter and quieter it should be.
- Animate on first view or on user action, not on every data refresh, and never loop unless it shows live state.

## Showing the user

To let the user see a pattern, open `code/<slug>.html` in a browser. The full gallery is `gallery/index.html` in the library repository.

## Adding a pattern

Only inside the library repository (it has `tools/build.py`). Follow "Add a new pattern" in its README. If this skill folder is a copy without the repository, ask the user where the repository is.
