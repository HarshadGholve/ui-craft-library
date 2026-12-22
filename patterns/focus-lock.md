---
name: Focus lock
slug: focus-lock
category: editorial
sources: https://www.instagram.com/reel/DgbdGymIfzP/
idea: Viewfinder brackets close in on the one subject of the image and lock on, then a small tag names one real detail about it.
use: A hero photo or product shot with one clear subject; portfolio portraits; anything where one specific, true detail sells more than a list.
avoid: Several boxes at once, tags with made-up numbers, or brackets over faces of people who did not agree to be framed like that.
timing: Lock-on 700ms with a strong ease-out (cubic-bezier(.22,1,.36,1)); tag fades in 200ms after it lands. Reduced motion: shown locked, 150ms fade.
refs: https://www.nngroup.com/articles/image-focused-design/
a11y: The brackets are decoration (aria-hidden). The tag is real text, so it must meet 4.5:1 on its own solid or glass chip, never straight on the photo.
port: An absolutely placed box over the image with four corner spans (two borders each), animated from the full frame to the subject's box in percentages, plus one caption chip. Measure the subject's box once per image. Drop Replay (data-demo).
---

Code: `skills/ui-craft/code/focus-lock.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('focus-lock', ...)`

## Why it works

The reel's eighth trick: "one product detail". Its after-page frames the subject with thin camera brackets and adds one small chip, the squirrel's name and how long it has been visiting, plus a short row of real specs under the headline. One concrete, specific detail reads as true; a grid of generic feature cards reads as generated (see AI design tells). The brackets also borrow the language of a camera, so the eye goes straight to the subject, which is the same job Stage the focus does with dimming.

NN/g's work on big images makes the same point from the other side: an image helps when it is informative and shows the real thing, and hurts when it is decoration. A detail tied to the subject turns a nice photo into information.

## Do

- Frame one subject, with one tag, and make the tag true and specific.
- Animate inwards once, from the frame edge to the subject, and let it rest.
- Keep the brackets thin and high contrast against the photo (white with a faint shadow works on most images).

## Don't

- Do not put invented numbers in the tag (match 99%, 12M users).
- Do not loop the lock-on or move it with the pointer.

## Sources

- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
- NN/g, Kathryn Whitenton: Image-focused design, is bigger better? (2014): https://www.nngroup.com/articles/image-focused-design/
