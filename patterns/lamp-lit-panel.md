---
name: Lamp-lit panel
slug: lamp-lit-panel
category: soft-ui
sources: https://neu.beyondtheinnovation.com/theming
idea: A soft panel lit by a lamp you can carry around: every shadow, bevel and metal glint turns to face it, and tapping the lamp puts the lights out so the screen and dial glow on their own.
use: One showpiece on a landing page or portfolio: audio gear, smart home, lighting, watches, anything sold as a well-made object.
avoid: Forms, dashboards and work screens; more than one per page; long lists of parts, because every part's shadow is repainted while the lamp moves.
timing: Shadows follow the lamp live; lights out 700ms; one 2.2s sweep the first time it is seen; key press 80ms down, 220ms up
refs: https://www.joshwcomeau.com/css/designing-shadows/ https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements https://www.w3.org/WAI/ARIA/apg/patterns/slider/
a11y: The lamp is a real button with aria-pressed; arrow keys move it, Enter switches it, and one tap on the empty surface brings it there, so nothing needs a drag. The dial is role="slider" with arrows, Page Up, Page Down, Home and End, and a tap on its rim sets the level. The meter is hidden from screen readers. With reduced motion there is no opening sweep and the meter stands still. Forced colours drop every shadow, so the parts get borders.
port: Mark each raised part with data-d (its height in px) and each sunken part with data-in; light() does the rest from two numbers, the lamp's x and y. --s is the surface colour, and lights out changes that and the ring colour. Measure positions on resize, not on every move. Keep it to about 15 parts. For a fixed light, call light() once and drop the lamp. Swap the sample track and meter for real data. Leave out .ll-tip.
---

Code: `skills/ui-craft/code/lamp-lit-panel.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/soft-ui.js`, block `ui('lamp-lit-panel', ...)`
Related: [One-surface theme](one-surface-theme.md) for the material, [Rotary dial](rotary-dial.md), [Studio light](studio-light-shadow.md) for the one-light rule, [Eclipse toggle](eclipse-toggle.md) and [Pull-cord lamp sign-in](pull-cord-lamp.md) for other light-led moments.

## Why it works

Soft UI always implies a light, top left, just out of view. neu makes that light a setting: one angle, from which its shadows and curved faces are worked out. This card goes one step further and puts the lamp on the page. Because the light has a place and not only an angle, two keys side by side get slightly different shadows, and that difference is what makes the panel read as an object.

For each part, the script takes the line from the lamp to the part's centre:

| What | How it follows |
|---|---|
| Shadow direction | Along that line, away from the lamp |
| Shadow length and blur | Longer and softer with distance, short right under the lamp |
| Lit edge | The same line, the other way |
| Sunken parts | The same shadows, inside |
| Turned metal on the dial | A conic gradient rotated so its bright bands face the lamp |

## Do

- Let the light come from one place for the whole panel. Josh Comeau gives the same rule for ordinary shadows.
- Give lights out something to reveal: a backlit screen, a lit ring. Without it, dark is only darker.
- Keep icons and labels solid, so they read at every lamp position.
- Show the trick once by itself, then leave it to the visitor.

## Don't

- Don't rotate the lit face with a knob. Only the pointer mark turns; the light stays where it is.
- Don't copy this into working software. Shadows that move are repainted again and again, and slow phones will feel it first.
- Don't hide a needed control behind the lamp.

## Sources

- neu, Theming (`--neu-light-angle`, uneven press and release): https://neu.beyondtheinnovation.com/theming . The site turns the light by angle; the movable lamp, the panel and all code here are our own.
- Josh W. Comeau: Designing beautiful shadows in CSS (one light for the page; layered shadows are costly to animate): https://www.joshwcomeau.com/css/designing-shadows/
- W3C: Understanding SC 2.5.7 Dragging Movements: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
- W3C ARIA Authoring Practices, slider: https://www.w3.org/WAI/ARIA/apg/patterns/slider/
