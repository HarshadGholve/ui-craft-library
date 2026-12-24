---
name: Text before assets
slug: text-before-assets
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/ https://www.instagram.com/reel/DhTSRhduoeX/ https://www.instagram.com/reel/DhVvJr-RRra/
idea: Names and prices show at once while images load into space already reserved for them, so nothing jumps.
use: Product grids, feeds, articles, any list with images.
avoid: Hiding a card until its image arrives, or images without a set size that push the text down when they load.
timing: Image fades in over 400ms ease-out; text never waits
a11y: Give every product image real alt text; while it loads the name and price are already readable by everyone.
port: Port only the After state. Use real img elements with width and height attributes (or aspect-ratio) and loading="lazy" below the fold; fade them in on the load event. Drop the data-demo switch, the Reload button and the fake timers.
---

Code: `skills/ui-craft/code/text-before-assets.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('text-before-assets', ...)`
Related: [Skeleton loader](skeleton.md) when the text is not ready either. [Tiny photo preview](blur-preview.md) fills the reserved space with the photo's own colours, sent together with the text. [Save its seat](reserve-space.md) for banners, offers and anything else that arrives late.

## Make the photos themselves lighter

- **Load late only what is below the first screen.** `loading="lazy"` on the photo people see first makes it arrive later. Give that one `fetchpriority="high"` instead.
- **WebP or AVIF, whichever is smaller.** web.dev finds WebP often beats JPEG, and AVIF can save more than half in some cases. Offer both with `picture`, or let your image service choose.
- **Send the size the screen needs.** A 2 MB photo in a 300 px card is a size problem before it is a format problem. Use `srcset` and `sizes`.
- **Check first whether your framework or host does this already.** Many do.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ (lazy images and WebP; it does not mention the first-screen exception)
- web.dev, Browser-level image lazy loading: https://web.dev/articles/browser-level-image-lazy-loading
- web.dev, Image performance: https://web.dev/learn/performance/image-performance
