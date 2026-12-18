---
name: Balanced headlines
slug: balanced-headlines
category: polish
sources: https://www.instagram.com/reel/Df3Oi9Atj63/
idea: Let the browser even out the line lengths of a heading so it never ends with one lonely word.
use: Headings, hero titles, card titles, pull quotes, captions: short text of six lines or fewer.
avoid: Body paragraphs (use text-wrap: pretty there) and headings inside tight boxes where the empty space would show.
timing: Not an animation
refs: https://developer.chrome.com/docs/css-ui/css-text-wrap-balance https://jakub.kr/work/concentric-border-radius
a11y: Purely visual; no manual <br> tags, which break when the text is zoomed or translated.
port: h1,h2,h3{text-wrap:balance} and p{text-wrap:pretty}. The width slider is demo only. Browsers without support simply wrap normally.
---

Code: `skills/ui-craft/code/balanced-headlines.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('balanced-headlines', ...)`
Related: [Readable line length](readable-line-length.md) covers the body text under the heading.

## Why it works

Normal wrapping fills each line greedily, so a heading often ends with one short word on its own line. Balancing picks break points that make the lines about equal, the way a typesetter would, and it keeps doing so at every screen width.

## Do

- Turn it on for headings and short blocks only; it works on six lines or fewer.
- Use text-wrap: pretty on paragraphs to avoid a single word on the last line.

## Don't

- Do not set it on every element (the * selector): balancing costs extra layout work.
- Do not use it where the box should hug the text; balancing narrows the lines but not the box, so the box can look half empty.

## Sources

- Reel: David Feldman (theecommguy), "10 Niche Design Hacks", Nov 2026, https://www.instagram.com/reel/Df3Oi9Atj63/
- Chrome for Developers: CSS text-wrap: balance: https://developer.chrome.com/docs/css-ui/css-text-wrap-balance
- Jakub Krehel: Details that make interfaces feel better (balance and pretty): https://jakub.kr/work/concentric-border-radius
