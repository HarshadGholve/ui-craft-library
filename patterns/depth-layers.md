---
name: Depth layers
slug: depth-layers
category: editorial
sources: https://www.instagram.com/reel/DgbdGymIfzP/
idea: Build the hero image from three planes (far, mid, close) and let each move at its own speed as the page scrolls, so a flat picture gains real depth.
use: A hero or section image with a clear subject and a background: landscapes, product shots, portraits, a card floating over a backdrop.
avoid: Moving text with the layers, more than three planes, big offsets, or parallax that keeps running for people who asked for less motion.
timing: Scroll-linked, no duration. Far about 0.05 of the scroll, mid about 0.15, close about 0.4 (in pixels per pixel scrolled), capped to the first screen.
refs: https://www.nngroup.com/articles/parallax-usability/ https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
a11y: Scroll-linked motion is the kind that can make people with vestibular disorders dizzy. Turn it off under prefers-reduced-motion and behind any pause switch, and keep text still.
port: Three absolutely placed layers in an overflow-hidden frame, each moved with the translate property (so it composes with any transform it already has). Set one --p (0 to 1) from a passive, rAF-throttled scroll handler, or use animation-timeline view() where supported. Drop the Before / After switch and the hint (data-demo).
---

Code: `skills/ui-craft/code/depth-layers.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('depth-layers', ...)`

## Why it works

The reel's fifth trick: "depth: far, mid, close". Its demo page puts misty hills far back, a row of trees in the middle and a weathered fence close to the camera, with the subject standing on the fence. Photographers call this foreground, midground and background; on screen the three planes read as space instead of a flat card. Moving them at different speeds as you scroll is the motion version of the same idea, and it is what the reel's last trick ("make it move, every scroll") builds on.

The research is cautious about parallax. NN/g (Sherwin, 2019) found most people scroll quickly to scan and pay little attention to the effect, that scroll-linked motion can carry text away before it is read, and that heavy motion can cause dizziness. WCAG 2.3.3 (level AAA) gives parallax as an example of non-essential motion that people should be able to turn off. So keep the planes behind the content, keep the offsets small and keep text still.

## Do

- Keep it to three planes, and make the close one move most.
- Let the motion stop once the hero has scrolled away (cap the scroll value).
- Use the translate property or transforms only, from one passive scroll handler.

## Don't

- Do not move headings or body text with the layers.
- Do not replay or reverse big moves when people scroll back up.
- Do not ship it without a reduced-motion and pause path.

## Sources

- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
- NN/g, Sherwin (2019), on parallax scrolling and usability: https://www.nngroup.com/articles/parallax-usability/
- W3C, Understanding SC 2.3.3 Animation from interactions: https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions
- WebKit, Saron Yitbarek: A guide to scroll-driven animations with just CSS (2025): https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
