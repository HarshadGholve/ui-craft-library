# Porting notes

Read this when you move a pattern into a real project. The project's own design system always wins: these notes only cover what to do where it says nothing.

## 1. Map values to the project first

Before writing any CSS, find the project's tokens (a `tokens.ts`, `tokens.css`, Tailwind `@theme`, `DESIGN.md` table or similar) and map each library value to the nearest project token of the same role:

| Library | Role | Map to the project's |
|---|---|---|
| `--ink`, `--mute` | body text, secondary text | text and muted-text tokens |
| `--card`, `--line` | surface, decorative divider | surface and divider tokens |
| `--a`, `--on-a`, `--a-ink` | accent fill, text on it, accent used as text or icon | primary button and link tokens |
| `--ok`, `--warm`, `--b`, `--sky` | success, warning, highlight, info and focus | status and focus tokens |
| durations, delays, `cubic-bezier(...)` | how big the moment is | motion tokens or motion classes |
| radii, shadows, font sizes | shape and depth | radius, elevation and type scale |

If the project has a lint rule or test for raw values (durations, hex colours, curves), the ported code must pass it. Write tokens, not numbers.

## 2. Light theme values for the shared tokens

Use these only when the project has no tokens of its own. Every text pair is checked against white (`#ffffff`) and the light page (`#f6f7fb`).

```css
.uc-light {
  --ink: #151a33;   /* 17.1:1 on white */
  --mute: #5b6280;  /* 6.0:1 on white, 5.6:1 on the page */
  --line: #d5d9e8;  /* decorative dividers only; input borders need 3:1, use --mute */
  --card: #ffffff;
  --a: #5646d8;     /* accent fill: white text on it is 6.4:1 */
  --on-a: #ffffff;
  --a-ink: #4a3bc9; /* accent as text or icon: 7.6:1 on white */
  --b: #c2185b;     /* 5.9:1 on white */
  --ok: #0f7b55;    /* 5.3:1 on white */
  --warm: #9a5b00;  /* 5.4:1 on white */
  --sky: #0b6fa8;   /* focus ring and links: 5.5:1 on white */
}
```

The dark values are in each code file's base block (`--a: #6656ec` gives white text 5.1:1, `--a-ink: #a89fff` is 7.1:1 on `--card`). Some demos also use a few literal colours for their own mock screens: check those against the project's surfaces too.

## 3. Build text safely

Patterns show sample text. Real text (names, search terms, notes, anything a user or the server sends) goes in as text, never as HTML:

```js
// Not this: res.innerHTML = items.map(n => `<li>${n}</li>`).join('');
const li = (text) => { const e = document.createElement('li'); e.textContent = text; return e; };
res.replaceChildren(...items.map(li));
```

In React, Vue or Svelte, normal rendering (`{name}`) is already safe; never reach for `dangerouslySetInnerHTML`, `v-html` or `{@html}` with data. A few demos still use `innerHTML` for fixed markup with no data in it (a mock phone screen, a digit column, an SVG path built from numbers); port those as JSX or templates.

## 4. Reduced motion

Match the project's rule if it has one. Otherwise: when `prefers-reduced-motion: reduce` is on, every move, scale and slide becomes an opacity fade of 150 ms or less, colour changes stay, nothing loops, and counters show their final value. The library's base block does this for CSS (`transition-property` limited to opacity and colour, arrivals turned into a 150 ms fade by `RM()` in `gallery/core.js`); scripts read `still` and skip their own motion.

## 5. A worked React example

The `copy-confirm` pattern as a React component, mapped to a project's tokens and motion classes. The structure (button, icon swap, announced result) comes from the pattern; every value comes from the project.

```tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './copy-button.module.css'; // keeps the .uc-copy-confirm scope, values from tokens

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" className={styles.root} data-copied={copied} onClick={copy}>
      <span className={styles.label}>{copied ? 'Copied' : `Copy ${label}`}</span>
      <span role="status" className="sr-only">{copied ? `${label} copied` : ''}</span>
    </button>
  );
}
```

```css
/* copy-button.module.css: the pattern's structure, the project's values */
.root { transition: background-color var(--ui-motion-quick) var(--ui-ease-out); }
.root[data-copied='true'] { background: var(--ui-settled-bg); color: var(--ui-settled); }
@media (prefers-reduced-motion: reduce) { .root { transition-duration: var(--ui-motion-fade); } }
```

General rules for React and Next.js:

- Markup to JSX: `class` to `className`, `for` to `htmlFor`, self-close inputs, `useId` for ids.
- The pattern's script becomes `useEffect` with a ref as `s`; clean up timers, listeners and animation frames in the effect's return.
- `classList` toggles can become state, but keep the CSS transitions (they reverse smoothly when interrupted).
- `'use client'` for anything interactive in the App Router.
- Lists render from data with keys; never build rows as HTML strings.

## 6. Tailwind

Utilities for layout and spacing. Use the project's `--ease-*` and duration tokens (or `@theme` values); add a pattern's own curve only when the project has none. Keep keyframes and clip-paths in plain CSS.
