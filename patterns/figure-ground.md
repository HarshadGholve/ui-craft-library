---
name: Figure-ground (dim what's behind)
slug: figure-ground
category: principles
sources: https://www.instagram.com/reel/Del7XTgsuwI/
origin: Edgar Rubin, doctoral thesis on seen figures, University of Copenhagen, 1915
refs: https://bps.org.uk/psychologist/looking-back-figure-and-ground-100 https://web.dev/learn/html/dialog https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum
idea: The eye splits every screen into a front and a back. A backdrop behind a dialog pushes the page to the back, so the dialog is the only thing left to look at.
use: Modal dialogs, confirm steps, bottom sheets and lightboxes, above all for destructive actions like Delete.
avoid: Opening a modal over a page at full strength, where the dialog and the page fight for attention. Also avoid dimming for non-modal popovers and toasts that people should be able to work around.
timing: Fade the backdrop and the dialog in together over 150 to 200ms, and out a little faster. The reel dims the page by 70%.
a11y: Use a native dialog opened with showModal(): the page behind becomes inert, Escape closes it, and focus goes back to the button that opened it. The dimmed page text no longer needs AA contrast, because WCAG exempts text in inactive interface parts.
port: The ::backdrop pseudo-element styles the scrim of a native dialog; use it instead of a separate overlay div.
---

Code: `skills/ui-craft/code/figure-ground.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('figure-ground', ...)`. The readout is the real WCAG contrast of the page's text once the backdrop is laid over it: about 17:1 with no backdrop, about 2.5:1 at 70%.

## What the research says
- Edgar Rubin described figure and ground in 1915: the figure has a shape and seems to sit in front, while the ground has no shape of its own and seems to carry on behind it. Smaller, enclosed areas tend to become the figure.
- A dialog is meant to be the figure. Lowering the contrast of everything else is the most direct way to make the page read as ground.
- On the web, a native dialog opened with showModal() makes the rest of the page inert and draws a backdrop behind it by default (web.dev).

## Do
- Dim, blur or desaturate the page behind a modal so the dialog's contrast with its surroundings jumps.
- Keep the dialog the brightest, sharpest thing on screen, with one clear primary action.
- Close it on Escape and on a tap on the backdrop, unless losing the work would hurt.

## Don't
- Don't dim the page for things that aren't modal; people then can't tell they may keep working.
- Don't stack two dimmed layers; the second dialog gets lost.

## Sources
- Reel: motion_ui_interface, "UX laws in action, part 4" (no backdrop vs 70%, page text 17.4:1 vs 2.5:1).
- Pind, J. (2012). Looking back: Figure and ground at 100. The Psychologist, British Psychological Society.
- web.dev, Learn HTML: Dialog. W3C, Understanding SC 1.4.3 Contrast (Minimum).

Related: [Modal pop](modal-pop.md), [Von Restorff effect](von-restorff.md)
