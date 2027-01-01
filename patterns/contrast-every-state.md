---
name: Contrast in every state
slug: contrast-every-state
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/ https://www.instagram.com/reel/Dgayat5pgPa/
idea: Placeholder, hover and disabled states get checked for contrast too, not just the resting button, and every theme is checked on its own, dark mode included.
use: Design systems, themes, dark mode, any new colour token.
avoid: Pale placeholders, hover colours lighter than the base, and disabled text you can't read.
timing: Hover background 150ms
a11y: Aim for 4.5:1 for text in every state (placeholder and hover included) and 3:1 for focus rings and borders; disabled text is exempt in WCAG, but keep it legible (the demo aims for 3:1). In dark mode, check text on the lightest surface it can sit on, and watch for light-theme greys left behind: #6B7280 on #1C1F24 is 3.42:1.
port: Port only the After colours: drop the data-demo switch and the contrast badges (they are a gallery check). Map the palette to the project's tokens and check them with a contrast tool.
refs: https://arxiv.org/pdf/2611.29822
---

Code: `skills/ui-craft/code/contrast-every-state.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('contrast-every-state', ...)`
Related: [Solved text colour](solved-text-colour.md) for backgrounds you don't control. [Visible soft edges](visible-soft-edges.md) for soft UI. [Explain disabled buttons](explain-disabled.md). The palette cards (category palettes) list which pairs in each palette pass. Dark themes: [Dark theme from tokens](dark-theme-tokens.md), [Soft text on dark](soft-dark-text.md), [Desaturate the brand on dark](desaturate-brand-dark.md). [Real buttons](real-buttons.md) for the second most common fault.

## In a dark theme

A light design that passes can fail once it is dark. The dark mode reel's last rule is "at least 4.5:1 for body text"; its frame passes the greeting (7.5:1), the balance (11.7:1) and the brand button (7.2:1), and fails one small detail line at 2.7:1. That is the typical miss: a secondary grey or a brand colour carried over from the light theme without a new dark value.

- Check every text token on every surface of the dark theme, not just on the page.
- Check the brand colour twice: as text on the surface and as a button fill under its label.
- Apple asks for 4.5:1 at the least and 7:1 for small text in custom colours.

## The most common fault in AI-built sites

A November 2026 study had coding agents build 90 websites from three briefs and tested them. All 90 failed the minimum text contrast somewhere, with 63 failing elements on an average page. No other rule came close.

Telling the agent to care is not enough. Giving it a contrast script to run cut the failing share from 12.5% to 4.0% of elements. So put the check in the build, and run the app's main task again afterwards: the same fixes sometimes broke features.

## Sources

- Reel: David Feldman (theecommguy), "10 more UX/UI tips", Dec 6 2026, tip 19, https://www.instagram.com/reel/DgnaAdmC_qd/
- Reel: ale.uiux, "Dark mode from a light design: 5 rules (don't just invert it)", Dec 1 2026, rule 5, https://www.instagram.com/reel/Dgayat5pgPa/
- W3C: Understanding Contrast (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Apple Human Interface Guidelines, Dark Mode: https://developer.apple.com/design/human-interface-guidelines/dark-mode
- Can Vibe Coding Produce Accessible Websites? (arXiv 2611.29822, Nov 2026): https://arxiv.org/pdf/2611.29822
