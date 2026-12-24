---
name: Tiny photo preview
slug: blur-preview
category: loading
sources: https://www.instagram.com/reel/DhTSRhduoeX/
idea: The photo's own colours show at once as a soft blur, because a preview of about 200 bytes travels inside the post's data; the real photo then fades in on top.
use: Feeds, galleries, product grids, profile covers and chat photos, above all on phones and slow networks.
avoid: Icons, logos, charts, documents and screenshots, where a blur says nothing; photos already in the cache; blurs of private photos the person may not see yet.
timing: Preview with the first paint, no animation; photo fades in over 500ms ease-out
refs: https://engineering.fb.com/2015/08/06/android/the-technology-behind-preview-photos/ https://github.com/evanw/thumbhash https://www.nngroup.com/articles/skeleton-screens/
a11y: The blur is decoration: hide it (aria-hidden) and put the alt text on the real image, so it is announced once. The fade is opacity only, so it stays under reduced motion, shortened to 150ms.
port: Make the preview once, on the server, when the photo is uploaded, and store it as a short string on the photo record. Send it in the same response as the caption. Use a small library such as ThumbHash (MIT) or BlurHash in real work; the 12 x 8 pixel format here is only the simplest thing that shows the idea. Put a real img with width and height on top and fade it in when img.decode() resolves; if img.complete is already true, skip the fade. Drop the grey card, the counters and the timers.
---

Code: `skills/ui-craft/code/blur-preview.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('blur-preview', ...)`. Press Load again and watch both cards wait for the same photo.
Related: [Skeleton loader](skeleton.md) when the text is not there either, [Text before assets](text-before-assets.md) for reserving the space, [Open on the last screen](last-screen-first.md) for people who come back.

## Why it works

Both cards in the demo get the photo at the same moment. One shows a grey box until then, the other shows a sunrise. The wait is the same length, but only one of them looks empty.

Facebook's engineers built this for cover photos. They set out to shrink a cover to 200 bytes so it could travel in the same response as the page's data, because the extra request for the image was the slow part. About 42 pixels across was enough under a blur. They kept the fixed part of the JPEG header in the app and sent only the rest, and profile and page loads got 30% faster for people on slow connections.

## Do

- Send the preview with the text. A preview that needs its own request arrives too late to help.
- Keep the photo's real shape, so nothing moves when it lands.
- Leave the preview under the photo while it fades in. Fading one out as the other fades in lets the background flash through.
- Count the bytes: 200 bytes on 30 posts is about 6 KB more in one response.

## Don't

- Don't read "stop using skeletons" as a rule for everything. The reel means photos. NN/g keeps skeletons for full-page loads, when you have no text and no colours to show yet.
- Don't blur a full-size photo with CSS and call it a preview; that still waits for the full photo.
- Don't show a sharp-looking thumbnail stretched to full size. Blocky pixels look broken, a blur looks deliberate.

## Checked

In Chrome 160 at desktop and phone width, with and without reduced motion: the preview is on screen with the text and the photo fades in over it. Not checked in Safari, Firefox or with a screen reader.

## Sources

- Reel: gadirlabs (Ahmed Gadir), "Make app fast", Dec 2026, https://www.instagram.com/reel/DhTSRhduoeX/ . No code was shown; the drawing, timings and code here are our own.
- Engineering at Meta, The technology behind preview photos (2015): https://engineering.fb.com/2015/08/06/android/the-technology-behind-preview-photos/
- ThumbHash by Evan Wallace (MIT): https://github.com/evanw/thumbhash
- NN/g, Skeleton screens 101: https://www.nngroup.com/articles/skeleton-screens/
