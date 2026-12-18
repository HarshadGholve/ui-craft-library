---
name: Banner blindness
slug: banner-blindness
category: principles
sources: https://www.instagram.com/reel/Del7XTgsuwI/
origin: Named by Jan Panero Benway and David Lane, Rice University, 1998
refs: https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/ https://www.nngroup.com/articles/banner-blindness-original-eyetracking/ https://en.wikipedia.org/wiki/Banner_blindness
idea: People skip anything they think is an ad, whether it is one or not. An urgent notice styled like a banner gets fewer looks than the same notice styled like the content around it.
use: Account warnings, expiring cards, failed payments, security notices and any message people must act on.
avoid: Bright full-width boxes, stripes, ALL CAPS, exclamation marks, animation and "Tap here" copy for important messages, and placing them where ads usually sit (top banner, right rail).
timing: No motion. Animation is one of the traits that makes content look like an ad.
a11y: Give the notice a real heading or label and a specific button ("Update card"), not a whole-box link. Announce urgent changes with a status or alert role only when they appear, not on every page load.
---

Code: `skills/ui-craft/code/banner-blindness.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('banner-blindness', ...)`. The gaze path is a model of what eye-tracking studies report, not measured data.

## What the research says
- Benway and Lane (1998) found that people searching a site missed large, colourful banner links that held the answer they were looking for, and named the effect banner blindness.
- NN/g's eye-tracking (Nielsen, 2007) showed almost no fixations on ads, and the same avoidance for page elements that merely looked like ads.
- NN/g revisited it in 2018 (Pernice) and defined it as the tendency to ignore page elements that people perceive, correctly or not, to be ads. Traits that trigger it: being near real ads, sitting where ads usually sit, looking like an ad (animation, a coloured box, text set inside an image), and small rectangles.

## Do
- Style an important message like the content it sits in: the same row, type and spacing, with one accent colour and a clear action.
- Put it in the flow of the task, close to the thing it is about (the card row, the payment form).
- Test notices placed in the top banner or side column; they are the most likely to be skipped.

## Don't
- Don't make your own content look like an ad to "make it pop".
- Don't mix ads and real content in the same row or style.

## Sources
- Reel: motion_ui_interface, "UX laws in action, part 4" (ad-styled notice 0 looks, inline row 2 looks, gaze path is a model).
- Benway, J. P., & Lane, D. M. (1998). Banner Blindness: Web Searchers Often Miss "Obvious" Links. Internetworking, ITG Newsletter.
- Nielsen, J. (2007). Banner Blindness: Original Eyetracking Research. Pernice, K. (2018). Banner Blindness Revisited. Nielsen Norman Group.

Related: [Von Restorff effect](von-restorff.md), [Jakob's law](jakob-law.md)
