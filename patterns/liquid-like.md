---
name: Liquid fill like
slug: liquid-like
category: feedback
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: When liked, the heart fills from the bottom with liquid that rises past the top, sloshes once or twice and settles full; un-liking drains it.
use: Likes, saves and favourites in consumer apps where a little delight fits the brand.
avoid: Serious or work tools, lists with dozens of hearts animating at once, and money or delete actions.
timing: Fill 900ms with an overshoot ease (cubic-bezier(.25,1.55,.45,1)) so the surface overshoots and settles; wave slides 1.1s twice then stops; drain 250ms ease-in.
refs: https://developer.mozilla.org/docs/Web/SVG/Element/clipPath https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
a11y: A real button with aria-pressed and a text label (aria-label="Like"); the count is plain text next to it. Under reduced motion it simply fills.
port: An SVG with the heart as a clipPath and a wide wavy path inside it. Move the wave group up with translateY to fill, and slide the wave path sideways by exactly whole wavelengths so the loop is seamless. Give each clipPath a unique id when there are several hearts on a page.
---

Code: `skills/ui-craft/code/liquid-like.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('liquid-like', ...)`
Related: [Like burst](like-burst.md) is the quick, particle version; pick one per product. [Like now, sync later](optimistic-like.md) covers the request behind it.

## Why it works

The reel's tenth effect: "Liquid Heart. Like icon fills with sloshing liquid before settling." The fill turns a binary state into a tiny story with weight: liquid rises, overshoots and calms down. It lasts under a second, so it rewards the tap without slowing the next one, and the drain on un-like is quicker, so undoing never feels punished.

## Do

- Let the motion finish within about a second and then stay still.
- Keep the outline visible so the empty heart still reads as a heart.
- Make un-like faster than like.

## Don't

- Do not loop the slosh while the item stays liked.
- Do not combine it with a particle burst on the same tap.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- MDN, SVG clipPath element: https://developer.mozilla.org/docs/Web/SVG/Element/clipPath
- W3C, Understanding SC 2.3.3 Animation from interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions
