---
name: Scroll zoom reveal
slug: scroll-zoom-reveal
category: editorial
sources: https://www.instagram.com/reel/DgbdGymIfzP/
idea: As the section scrolls through the screen, the image eases in towards its subject and a glass info card slides in beside it, both tied to the scroll position.
use: One feature section, an About photo or a product close-up: the moment you want people to slow down on.
avoid: Zooming text, zooming more than about 15% in a real layout, or using it on every section.
timing: Scroll-linked over the section's pass through the screen: zoom over the first 65%, card over 28% to 50%, smoothstep easing. Paused or reduced motion: final state, no zoom.
refs: https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ https://developer.chrome.com/docs/css-ui/scroll-driven-animations https://www.nngroup.com/articles/parallax-usability/ https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions
a11y: The card is real text in the DOM from the start (only its opacity and position change), so screen readers and people who scroll fast still get it. Under reduced motion, show it in place and leave the image unscaled.
port: Work out one progress value p for the section, (viewport height minus its top) divided by (viewport height plus its height), from a passive, rAF-throttled scroll handler that runs only while an IntersectionObserver says the section is near. Map p to --z (image scale, transform-origin on the subject) and --c (card opacity and slide). animation-timeline view() does the same in CSS where supported. Drop the hint (data-demo).
---

Code: `skills/ui-craft/code/scroll-zoom-reveal.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('scroll-zoom-reveal', ...)`

## Why it works

The reel's last trick, "make it move, every scroll". On its demo page, scrolling pushes the camera in on the squirrel and a frosted card with its name and a few facts slides in next to it. The motion is driven by the scroll itself, so it never runs ahead of the reader and stops the moment they stop.

Scroll-linked motion is the most likely kind to cause discomfort (WebKit's guide singles out parallax and zoom), and NN/g found people often scroll past effects faster than they play. So the content must be complete without the motion: the card is already in the page, the zoom is small, and the final state is what reduced-motion and paused visitors see.

## Do

- Set transform-origin on the subject so the zoom moves towards it.
- Keep the card's content short: a name and three or four real facts.
- Leave the end state in place when people scroll back up instead of replaying a big move.

## Don't

- Do not hide the card's content until the animation finishes.
- Do not run the scroll math when the section is far off screen.

## Sources

- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
- WebKit, Saron Yitbarek: A guide to scroll-driven animations with just CSS (2025): https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- Chrome for Developers: Animate elements on scroll with scroll-driven animations: https://developer.chrome.com/docs/css-ui/scroll-driven-animations
- NN/g, Sherwin (2019), on parallax scrolling and usability: https://www.nngroup.com/articles/parallax-usability/
- W3C, Understanding SC 2.3.3 Animation from interactions: https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions
