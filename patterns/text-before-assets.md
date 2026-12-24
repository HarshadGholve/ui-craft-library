---
name: Text before assets
slug: text-before-assets
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/ https://www.instagram.com/reel/DhTSRhduoeX/
idea: Names and prices show at once while images load into space already reserved for them, so nothing jumps.
use: Product grids, feeds, articles, any list with images.
avoid: Hiding a card until its image arrives, or images without a set size that push the text down when they load.
timing: Image fades in over 400ms ease-out; text never waits
a11y: Give every product image real alt text; while it loads the name and price are already readable by everyone.
port: Port only the After state. Use real img elements with width and height attributes (or aspect-ratio) and loading="lazy" below the fold; fade them in on the load event. Drop the data-demo switch, the Reload button and the fake timers.
---

Code: `skills/ui-craft/code/text-before-assets.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('text-before-assets', ...)`
Related: [Skeleton loader](skeleton.md) when the text is not ready either. [Tiny photo preview](blur-preview.md) fills the reserved space with the photo's own colours, sent together with the text.
