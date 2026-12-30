---
name: Edge glow
slug: edge-glow
category: loading
sources: https://www.instagram.com/reel/Dhga_iNRW4_/
idea: While an assistant works on the whole screen, soft light runs round its edge with one bright spot travelling along it. The middle stays calm and says what is going on.
use: A full-screen wait of a few seconds that belongs to one big request: an AI plan, a voice assistant listening, a first import.
avoid: Ordinary page loads, anything under a second, a wait inside one card (use a skeleton or a spinner), office screens people keep open all day, and more than one glowing thing at a time.
timing: Fade in 350ms, one lap in 3.6s, fade out 700ms when the work is done
refs: https://techcrunch.com/2024/06/10/apple-gives-siri-a-makeover/ https://www.nngroup.com/articles/progress-indicators/
a11y: The light is decoration (aria-hidden). Say the current step in words, on screen and in a role="status" region, set aria-busy on the area that waits, and always offer Stop. Under reduced motion the edge lights up and stays still.
port: One attribute drives it: aria-busy="true" on the frame. When it turns false the light is paused, not removed, so it fades out where it stands. Two masked layers, a wide soft band and a 2px line, each hold one oversized conic gradient that rotates, so nothing is blurred on every frame. On a real page put .eg-glow in a fixed layer with inset: 0 and pointer-events: none, and set its radius to 0 in a browser window. Take the colours from the brand: one light tone, one main tone, one dark tone.
---

Code: `skills/ui-craft/code/edge-glow.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('edge-glow', ...)`
Related: [Skeleton loader](skeleton.md) for ordinary loading, [Leave it running](background-job.md) when people should not have to wait, [Ring to check](ring-to-check.md) for one small item, [Step progress](step-progress.md).

## Why it works

The edge is the one part of the screen that holds no content, so it can move without getting in the way of reading. It also says "the whole app is busy with your request", which a small spinner in a corner does not. Siri made this look familiar: since iOS 18 a glowing light wraps around the edge of the screen while it is active.

The light alone tells people nothing about how long is left. NN/g's guidance on progress indicators still holds: past about ten seconds, show real steps or a percentage. That is why the demo ticks off steps in the middle.

## Do

- Keep the middle dark, plain and readable. The glow is the frame, not the picture.
- Give it one bright spot. That is what makes it look like light and not like a border.
- Tie it to real work: on when the request starts, off when the answer arrives.

## Don't

- Don't leave it running as a mood light. It means "working" and stops meaning that if it is always on.
- Don't use Siri's own colours. Yours should look like your product.
- Don't make people wait longer so that they see it.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ . It shows an orange phone screen, "just like Siri", with steps ticking off. The colours, layers and code here are our own.
- TechCrunch on Siri's new look (Jun 2024): https://techcrunch.com/2024/06/10/apple-gives-siri-a-makeover/
- NN/g, Katie Sherwin: Progress indicators make a slow system less insufferable: https://www.nngroup.com/articles/progress-indicators/
