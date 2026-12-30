---
name: Visible before it moves
slug: visible-first
category: ai-tells
sources: https://dev.to/lawebe/how-an-accessibility-saas-broke-its-own-landing-and-how-we-fixed-it-5802 https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
idea: Put the content on the page visible and let motion only shift it, so nothing is lost when the script, the motion setting or the printer gets in the way.
use: Landing pages with scroll reveals, blogs, menus, any page that animates in.
avoid: Fading in every section. One arrival per page is plenty.
timing: Shift of 16px over 420ms, 60ms apart, once
a11y: Text at opacity 0 is unread by people who turned motion off, if the script or style that reveals it never runs. Test with reduced motion switched on.
port: Animate transform only and leave opacity alone. If you must fade, set the hidden state from the script that also reveals it, inside @media (prefers-reduced-motion: no-preference), and add a print rule. The visit buttons are the test.
---

Code: `skills/ui-craft/code/visible-first.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('visible-first', ...)`. Press all four visits in Before.
Related: [Sequenced hero entrance](sequenced-hero-entrance.md), [Staggered list cascade](staggered-list.md), [One hero moment](one-hero-moment.md), [Text before assets](text-before-assets.md).

## Why it reads as AI-made

Fade up on scroll, on every section: Anthropic's guidance names it as a generic default. It also breaks quietly. A company that sells accessibility checks found that its own page stayed blank for visitors with reduced motion: the start state was opacity 0 and the step that ended it was skipped. A standard scan did not catch it, because the scanner does not switch that setting on.

## Do

- Load the page once with scripts off, once with reduced motion, and print it.
- Add an automated check that every reveal ends at full opacity with reduced motion.

## Don't

- Don't write opacity: 0 in the stylesheet for content.
- Don't make people scroll to make text exist.

## How sure is this

The failure is documented by the team it happened to. The four visits in the demo are simulated. The design, the words and the code here are our own.

## Sources

- lawebe, How an accessibility SaaS broke its own landing page: https://dev.to/lawebe/how-an-accessibility-saas-broke-its-own-landing-and-how-we-fixed-it-5802
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Emil Kowalski, animation standards: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
