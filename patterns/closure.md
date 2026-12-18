---
name: Law of closure (peek the next card)
slug: closure
category: principles
sources: https://www.instagram.com/reel/Del7XTgsuwI/
origin: Gestalt psychology (Wertheimer, Koffka, Köhler, 1920s): the eye completes shapes that are cut off
refs: https://www.nngroup.com/articles/principle-closure/ https://www.nngroup.com/articles/mobile-carousels/ https://www.nngroup.com/articles/illusion-of-completeness/
idea: A card cut off at the edge says "there is more this way". When cards fit the row exactly, the row looks finished and people never swipe.
use: Horizontal carousels, chip rows, tab bars and shelves that scroll sideways, on any screen width.
avoid: Letting cards land exactly on the edge, or showing a sliver so thin it reads as a rendering glitch rather than a card.
timing: No motion needed. Snap on scroll; let about a third of the next card show (the reel uses 32%).
a11y: Make the scrolling row a focusable region with a label so arrow keys scroll it, and add Previous and Next buttons for people who can't swipe. Keep a full list or "See all" link reachable.
---

Code: `skills/ui-craft/code/closure.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('closure', ...)`. The readout measures how much of the next card is on screen.

## What the research says
- Closure is one of the Gestalt grouping principles: people see a complete shape even when part of it is missing, so a card cut off by the screen edge is read as a card that continues off screen.
- NN/g (Kendrick, 2021) calls a cut-off card the clearest signal that more content sits to the side, and warns that the opposite, content that ends neatly at the edge, creates an "illusion of completeness" where people stop scrolling.
- NN/g's mobile carousel study (Budiu, 2018) found partly visible items a strong carousel cue; pagination dots alone are a weak one.
- How much to show matters: in NN/g's examples a thin sliver went unnoticed, while showing roughly 40% of the next item worked. The width changes per device, so check the peek on narrow phones.

## Do
- Size cards so the last visible one is clearly cut, roughly a quarter to a half showing, on every breakpoint.
- Snap cards to a start edge so the peek stays the same after each swipe.
- Keep the peek looking like a card (same corners, image, title start), so it can't be read as clipping.

## Don't
- Don't rely on dots or a tiny arrow alone to say the row scrolls.
- Don't put a peeking row right next to other sideways controls; one commenter on the reel noted it can then read as a layout bug.

## Sources
- Reel: motion_ui_interface, "UX laws in action, part 4" (0% vs 32% of the next card visible).
- Kendrick, A. (2021). The Principle of Closure in Visual Design. Nielsen Norman Group.
- Budiu, R. (2018). Mobile Carousels. Nielsen Norman Group.

Related: [Carousel depth](carousel-depth.md), [Uniform connectedness](uniform-connectedness.md)
