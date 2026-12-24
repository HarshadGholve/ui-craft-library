---
name: Upload while they type
slug: upload-while-typing
category: loading
sources: https://www.instagram.com/reel/DhTSRhduoeX/
idea: The upload starts the moment a photo is picked, while the person is still writing the caption, so pressing Share waits only for whatever is left.
use: Posts, listings, expense claims, site photos, job applications: any form where a file comes first and typing follows.
avoid: Private or sensitive files people expect to stay on the device until they press the button (say so, or wait), very large files on mobile data without asking, and forms people often abandon.
timing: Upload starts on selection; progress follows the real upload; result pops in over 320ms
refs: https://highscalability.com/3-secrets-to-lightning-fast-mobile-design-at-instagram/ https://speakerdeck.com/mikeyk/secrets-to-lightning-fast-mobile-design https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html https://www.nngroup.com/articles/skeleton-screens/
a11y: One role=progressbar with a name and a value, and a role=status line that speaks only when something changes ("Uploading while you write", "Photo is ready"), not every percent. Share is never disabled; without a photo it says what is missing and moves focus there.
port: On change of the file input, ask the server for an upload id and start sending; the post later refers to that id. Use fetch with an AbortController (or XMLHttpRequest when you need upload progress) so Remove really stops it. Delete the file on Remove, and clean up uploads nobody shared after a day or so. If Share comes first, keep the button in place as "Sharing…" and finish then. Drop the comparison bars and the pretend upload.
---

Code: `skills/ui-craft/code/upload-while-typing.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('upload-while-typing', ...)`. Add the photo, write something, press Share and read the wait. Do the same on Before.
Related: [Upload](upload.md) for a plain upload button, [Progress ring](progress-ring.md), [Button to progress](button-to-progress.md) for a button that shows its own wait, [Offline queue](offline-queue.md) when there is no signal at all.

## Why it works

The upload takes just as long. It runs while the person is busy, so they don't notice it. Mike Krieger described this for Instagram in 2012: most apps start uploading at the share screen, Instagram started earlier, sent data as soon as it was ready and matched it with the post later. He called it a non-optimal engineering solution, since it takes two requests, and still worth it, even when the photo is thrown away on cancel.

## Do

- Show progress on the photo itself, small. The person's job now is the caption.
- Let Share work at any moment. If the photo is not done, finish it then and say so.
- Delete what was not shared. On S3, a lifecycle rule can clear unfinished multipart uploads by itself, which AWS recommends; finished files nobody used need your own clean-up.
- Tell people when an upload starts before they press anything, in one short line.

## Don't

- Don't lock the caption or the button during the upload.
- Don't publish anything early. Only the file goes up; the post exists when they press Share.
- Don't use a spinner here. NN/g advises a progress bar for uploads, since the length is known.

## Checked

In Chrome 160 at desktop and phone width, with and without reduced motion: typing works during the upload, Remove stops it, and Share waits only for the rest. Not checked in Safari, Firefox or with a screen reader.

## Sources

- Reel: gadirlabs (Ahmed Gadir), "Make app fast", Dec 2026, https://www.instagram.com/reel/DhTSRhduoeX/ . No code was shown; the drawing, timings and code here are our own.
- High Scalability, 3 secrets to lightning fast mobile design at Instagram: https://highscalability.com/3-secrets-to-lightning-fast-mobile-design-at-instagram/
- Mike Krieger, Secrets to lightning fast mobile design (slides 82 to 88): https://speakerdeck.com/mikeyk/secrets-to-lightning-fast-mobile-design
- AWS, Lifecycle rule for incomplete multipart uploads: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html
- NN/g, Skeleton screens 101 (progress bars for uploads): https://www.nngroup.com/articles/skeleton-screens/
