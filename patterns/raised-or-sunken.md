---
name: Raised or sunken
slug: raised-or-sunken
category: soft-ui
sources: https://neu.beyondtheinnovation.com/
idea: Depth means one thing: raised can be pressed, sunken is on or can be typed in. Hover never changes depth, and a colour and a lit bar repeat the message.
use: Toggle keys, control centres, toolbars, filter chips and tabs in a soft UI.
avoid: Raising things that can't be pressed; showing on or off by shadow alone; mixing it with flat buttons on the same screen.
timing: Press 90ms ease-in, release 240ms ease-out; bar and colour 200ms
refs: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast https://webflow.com/blog/neumorphism https://www.nngroup.com/articles/flat-design/
a11y: Real buttons with aria-pressed. The on state adds colour (5.35:1 on the surface), an outline and a wider bar, because 1.4.11 also covers the marks that show a state. Focus is an outline, never a change of depth.
port: Shadows follow --light, one angle set on :root for the whole page (see One-surface theme). Write the raised and the sunken shadow as lists of the same length and order (outer, outer, inset, inset, with empty ones as 0 0 0 transparent) so CSS can move between them. Put the slow timing on the button and the fast one on :active. Port only the After state.
---

Code: `skills/ui-craft/code/raised-or-sunken.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/soft-ui.js`, block `ui('raised-or-sunken', ...)`
Related: [Visible soft edges](visible-soft-edges.md), [One-surface theme](one-surface-theme.md), [Tactile press](tactile-press.md), [Obvious selected state](obvious-selection.md), [Toggle](toggle.md).

## Why it works

A real key sits proud, goes down when pushed and stays down when latched. If depth always means that and nothing else, people can read a new screen without trying it. neu puts it as a rule: raised is idle and pressable, inset is active, selected or editable, and hover never changes depth.

The rule has a weak spot. Webflow's account of why the style faded says that in single-colour layouts light and shadow were the only cues, so people often couldn't tell whether a control was on. Turn on Before in the demo and see how long it takes you to say which two are on. So the shadow says it first, and colour, edge and bar say it again.

The press is uneven on purpose: down fast, because the finger is already there, and back up slowly, like a spring.

## Do

- Use two depths, raised and sunken. A third level has no meaning left to carry.
- Change the outline or colour on hover, not the height.
- Sink text fields too: sunken also means "you can put something in here".

## Don't

- Don't raise a plain information card the same way as a button. Give it a softer, wider shadow or none.
- Don't sink a disabled button. It would read as switched on.

## Sources

- neu, Introduction ("Depth is state", "Focus is never depth") and Theming (press 100ms ease-in, release 250ms ease-out): https://neu.beyondtheinnovation.com/ , https://neu.beyondtheinnovation.com/theming
- Webflow: Neumorphism, its rise and fall in UI design: https://webflow.com/blog/neumorphism
- NN/g, Kate Moran on flat design and missing signifiers (2015): https://www.nngroup.com/articles/flat-design/
- W3C: Understanding SC 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast
