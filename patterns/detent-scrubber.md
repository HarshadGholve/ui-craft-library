---
name: Detent scrubber
slug: detent-scrubber
category: controls
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: A timeline scrubber with chapter marks that pull the thumb in when you drag near them, like the notches on a dial: the mark pulses, the chapter label updates and phones give a tiny tick.
use: Video and audio timelines with chapters, step sliders with a few meaningful stops, zoom levels, before and after scrubbers.
avoid: Fine values where every point matters, or so many marks that the thumb can't land between them.
timing: Snap zone about 2 to 3 percent of the track either side of a mark; mark pulse 350ms with a small overshoot; haptic tick about 8ms.
refs: https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-seek/ https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements https://developer.mozilla.org/docs/Web/API/Navigator/vibrate
a11y: Use a native range (or role="slider") with aria-valuetext that says the time and the chapter. Snap only while a pointer drags, so arrow keys still move one step at a time, and give Page Up and Page Down chapter jumps. Clicking anywhere on the track still works, so there is a single-pointer way that is not a drag.
port: Keep a list of marks. On input, while the pointer is down, if the value is within the zone of a mark, set it to the mark; fire the pulse and navigator.vibrate only when you enter a new mark. Marks are aria-hidden spans placed by percentage over the track. vibrate has limited support (not in Safari) and needs a user gesture, so the pulse must carry the feedback.
---

Code: `skills/ui-craft/code/detent-scrubber.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('detent-scrubber', ...)`
Related: [Range slider with bubble](range-slider.md), [Stepper](stepper.md).

## Why it works

The reel's fourteenth effect: "Spring Detent Scrubber. Timeline gently pulses and ticks at chapter snap points." Landing exactly on the start of a chapter with a free slider takes several tries. A detent gives the hand a target: near a mark the thumb jumps the last few pixels, and the pulse and tick tell you it landed, so you can let go without looking twice.

The W3C media seek slider example shows the accessible side of the same control: a text value that reads the time, and keys that move by bigger steps. Chapter jumps on Page Up and Page Down are the keyboard version of the detent.

## Do

- Keep the snap zone small enough that people can still stop just before a mark.
- Pulse the mark that caught the thumb, not the whole track.
- Read the chapter name in the value text.

## Don't

- Do not snap on arrow keys, which would trap the thumb on the mark.
- Do not rely on vibration alone; many devices ignore it.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- W3C ARIA Authoring Practices, media seek slider example: https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-seek/
- W3C, Understanding SC 2.5.7 Dragging movements: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements
- MDN, Navigator.vibrate(): https://developer.mozilla.org/docs/Web/API/Navigator/vibrate
