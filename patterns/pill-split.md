---
name: Pill split
slug: pill-split
category: feedback
sources: https://www.instagram.com/reel/DhjOCpCilnL/
idea: One thing is running in a small pill. A second one starts, and the pill lets go of a round drop with a thin neck that snaps, so you see that there are now two and that they belong together.
use: Two live things that both have a start and an end: music and a timer, an upload and a call, a recording and a download.
avoid: Three or more at once, adverts or promotions, anything that needs reading, and web pages that would copy the phone's own cut-out at the top of the screen.
timing: 620ms with a small overshoot; the content of the drop fades in after 160ms
refs: https://developer.apple.com/design/human-interface-guidelines/live-activities https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/
a11y: The black shapes are decoration (aria-hidden). The drop is role="timer" with a label, and a polite status says when it starts, stops and is done, not every second. Under reduced motion the drop is simply there, with a short fade.
port: Two layers: the shapes sit alone under an SVG filter (blur, then a hard cut on alpha) that melts whatever touches, and the icons sit on top without a filter so they stay sharp. Both layers share the same translateX values: change them together. stdDeviation sets how long the neck gets; the resting gap (8px here) must be wider than about one stdDeviation or the two never part. Keep the filtered layer small.
---

Code: `skills/ui-craft/code/pill-split.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('pill-split', ...)`
Related: [Text morph](text-morph.md), [Toast stack](toast-stack.md) for messages that come and go, [Progress ring](progress-ring.md), [Liquid login swap](liquid-auth-swap.md).

## Why it works

If a second badge just appears, people have to work out what changed. Here the first pill visibly makes room and gives birth to the second, so the change explains itself: one became two. When the timer ends, the drop runs back in, and two are one again.

Apple's guidance for the same idea on iPhone is that the small version should show live information where it can and not only a logo, and it names the Timer app, which shows the time left. The demo follows that: the drop holds the seconds and a ring, not a clock icon.

## Do

- Shift the pair so it stays centred. The pill moves left while the drop moves right.
- End it when the thing ends, and let the drop run back in.
- Show the one fact people want (time left, percent done) in the drop.

## Don't

- Don't put text under the filter. It turns to blobs.
- Don't use it for promotions. Apple rules those out for its own version too.

## Checked

In a simulated page only (jsdom): the timer counts down, runs back in by itself, and Stop works halfway. Not yet looked at in a real browser, on a phone or with a screen reader.

## Sources

- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It shows a music pill on a lock screen that splits when a timer starts, "like a drop of water". It shows no code; the design, timings and code here are our own.
- Apple, Human Interface Guidelines: Live Activities: https://developer.apple.com/design/human-interface-guidelines/live-activities
- Codrops, Lucas Bebber: Creative Gooey Effects, for the blur and alpha filter and its warning about large areas: https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/
