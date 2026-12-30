---
name: Refractive glass
slug: lens-glass
category: polish
sources: https://www.instagram.com/reel/DhSgG0INYA_/ https://www.instagram.com/reel/DhjOCpCilnL/
idea: Glass that bends what is behind it at the rim and stays clear in the middle, instead of blurring everything evenly.
use: One small floating control over rich, moving content: a player bar, a switch knob, a slider thumb, a dock over a photo.
avoid: Large panels, long text, many glass pieces at once, plain backgrounds (there is nothing to bend), and business screens.
timing: Not an animation; the bend follows the scroll, or the glass itself when you drag it, live
refs: https://aave.com/design/building-glass-for-the-web https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap https://bugs.webkit.org/show_bug.cgi?id=245510 https://www.nngroup.com/articles/liquid-glass/
a11y: Put a dark (or light) tint under the text and keep only the rim clear, then check 4.5:1 with the brightest content scrolled behind it. The copy inside the glass is aria-hidden and must hold nothing focusable. Under prefers-reduced-transparency use a solid bar.
port: The bend is an SVG filter (feImage with a map, then feDisplacementMap) on a second copy of the content, kept in step with the scroll and with the bar when it is dragged (the copy moves the other way). Do not put the same filter in backdrop-filter: url() only works there in Chromium. Rebuild the map only when the glass changes size, and match lensMap(width, height, pad, bezel) to the CSS. Keep the copy small and simple. Drop the Frosted / Lens switch.
---

Code: `skills/ui-craft/code/lens-glass.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/polish.js`, block `ui('lens-glass', ...)`
Related: [Glass dock](glass-dock.md) is the frosted version, [Eclipse toggle](eclipse-toggle.md) uses this lens as its knob, [Alpha borders](alpha-borders.md), [Layered shadows](layered-shadows.md).

## Why it works

Frosted glass hides what is behind it. Clear glass keeps it in view and shows its thickness only at the edge, where the picture bends. That bend is what makes the reel's knob read as a solid object and not a see-through rectangle.

Three layers make it:

1. **The bend.** A map says how far each pixel moves: red for sideways, green for up and down, middle grey for not at all. It is flat in the middle and pulls inwards near the rim.
2. **The caught light.** Soft inner highlights at the upper left and lower right, as if one lamp lights the page.
3. **The rim.** A thin line, bright at two opposite corners and faint between them.

## Do

- Keep the bend at the rim (here the outer 20px of a 52px bar) and the middle calm.
- Set `color-interpolation-filters="sRGB"` on the filter. The default is linearRGB, which shifts the neutral grey.
- Use one light direction for the highlights, the rim and the shadow.
- Scroll something behind it, or let people pick the glass up and slide it. Glass over a still page looks like a border.

## Don't

- Don't rely on the glass for contrast. NN/g's review of iOS 26 found text over busy glass hard to read; the tint does that job here.
- Don't put glass on glass, and don't use it for every card.
- Don't animate the map. Move the content under it instead.

## Browser notes

- `backdrop-filter: url(#...)` ignores the filter in Safari (WebKit bug 245510, still open when read in Dec 2026) and is dropped by Firefox for these filters (Mozilla bugs 1972363 and 1961378). The copy used here avoids it.
- Safari can hold on to an old filter result. If the bend freezes after a resize, give the filter a new id (Aave).
- Checked by us in Chrome only.

## Sources

- Reel: uimunna (Niaz Mohammad), "Day / Night Toggle", Dec 23 2026, https://www.instagram.com/reel/DhSgG0INYA_/ . The reel shows the material but not how it was made.
- Reel: theecommguy (David Feldman), "10 Apple details AI skips unless you ask", Dec 29 2026, https://www.instagram.com/reel/DhjOCpCilnL/ . It drags a glass pill across a shop page: "everything underneath bends like real glass". The dragging was added for this one.
- Aave: Building glass for the web: https://aave.com/design/building-glass-for-the-web
- MDN: feDisplacementMap: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap
- WebKit bug 245510: https://bugs.webkit.org/show_bug.cgi?id=245510
- Mozilla bug 1972363: https://bugzilla.mozilla.org/show_bug.cgi?id=1972363
- NN/g: Liquid Glass is cracked, and usability suffers in iOS 26: https://www.nngroup.com/articles/liquid-glass/
