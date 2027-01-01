---
name: One-surface theme
slug: one-surface-theme
category: soft-ui
sources: https://neu.beyondtheinnovation.com/theming https://github.com/BeyondTheInnovation/bti4-neu
idea: Give the page one colour and let CSS work out the rest: the light and dark shadows, the curved faces, the text and the edge all come from it, so a new theme, dark mode included, is one changed value. A second value, the light angle, lights the whole page from one side.
use: Soft UI screens, tenant or brand themes, a settings panel, a music or smart-home app.
avoid: White or black pages (there is no room left for a lighter or a darker shadow); screens with many colours; older browsers without a fallback (neu lists Chrome 119, Safari 16.4 and Firefox 128 as the floor for the same technique).
timing: Theme change 450ms colour fade; press 90ms down, 240ms up
refs: https://developer.chrome.com/en/blog/css-relative-color-syntax/ https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
a11y: Text is solved for 8:1, secondary text for 4.9:1 and edges for 3.3:1 against the surface. On middle tones no colour can reach 8:1, so text becomes plain black or white there. Shadows never carry a control alone: the field, the button and the switch have that solved edge.
port: Set --light once on :root (315deg is top left) so every soft part on the page is lit from the same side; --sx, --sy and --from carry it into shadows and faces. Copy the .sf block, put it on the element that sets --s, and read --tx, --mu, --ed, --dk, --lt, --f1 and --f2 below it. If the project already has tokens, keep its text and border tokens and take only --dk, --lt and the faces. Add a plain fallback colour before each oklch(from ...) or color(from ...) if older browsers matter. Leave out the sun and the swatches (data-demo).
---

Code: `skills/ui-craft/code/one-surface-theme.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/soft-ui.js`, block `ui('one-surface-theme', ...)`
Related: [Visible soft edges](visible-soft-edges.md) (use them together), [Raised or sunken](raised-or-sunken.md), [Solved text colour](solved-text-colour.md) for the text part alone, [Dark theme from tokens](dark-theme-tokens.md), [Elevation by lightness](elevation-by-lightness.md).

## Why it works

Soft UI normally needs a hand-picked trio (surface, lighter shadow, darker shadow) for every theme, and it goes muddy as soon as one of them is off. CSS relative colours can take a colour apart and put it back changed: `oklch(from var(--s) calc(l + .085) c h)` is "this colour, a little lighter". Chrome's guide recommends OKLCH for this because its lightness channel is reliable.

| Token | Made from the surface by |
|---|---|
| `--lt`, `--dk` | a step lighter, a bigger step darker |
| `--sx`, `--sy`, `--from` | not the surface but the light angle: which way shadows fall and faces curve |
| `--f1`, `--f2` | a small step each way, for a gently curved face |
| `--tx`, `--mu`, `--ed` | the WCAG contrast formula run backwards: pick the ratio, get the colour |

Measured in Chrome 160 over 864 test surfaces, the lowest ratios were 4.65:1 for text, 4.63:1 for secondary text and 3.14:1 for edges.

## Do

- Put the page and its panels on the same colour. The style depends on it.
- Start from a soft light or a soft dark, so there is room for a shadow on both sides.
- Light everything from one angle. In neu a single `--neu-light-angle` turns every shadow; mixed directions break the illusion at once. Tap the sun in the demo.
- Keep one filled accent for the main action.

## Don't

- Don't put soft panels on a white page: the light shadow has nowhere to go.
- Don't hard-code a shadow colour in a component. That is what breaks the next theme.

## The stock recipe is a tell of its own

`#E0E5EC` with one white and one blue-grey shadow (`#A3B1C6`) is the example in guide after guide, so it is what an assistant writes when asked for soft UI. Start from the project's own tint and let the shadows follow it, as this card does.

## Sources

- neu, Theming (one `--neu-surface` and one `--neu-light-angle`, everything derived) and its README: https://neu.beyondtheinnovation.com/theming , https://github.com/BeyondTheInnovation/bti4-neu . The idea is theirs; the formulas and code here are our own.
- Chrome for Developers: CSS relative color syntax: https://developer.chrome.com/en/blog/css-relative-color-syntax/
- W3C: Understanding SC 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
- Setproduct, Neumorphism guide (the stock values): https://setproduct.com/blog/neumorphism-design-guide
