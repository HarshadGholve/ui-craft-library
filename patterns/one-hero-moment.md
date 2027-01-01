---
name: One hero moment
slug: one-hero-moment
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/
idea: Spend the motion budget on one slow living element in the hero and keep everything else still.
use: Landing page heroes, product launches, portfolio intros.
avoid: Pages where several things genuinely change state, and dashboards where motion should mean new data.
timing: 6s ease-in-out float, infinite
refs: https://www.nngroup.com/articles/animation-usability/ https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
a11y: Stop the loop for prefers-reduced-motion. Never make content depend on the animation, and avoid motion that runs forever beside text people are reading.
port: Keep only the .hm-obj float and its shadow (or any single slow loop). Everything else is static. Under prefers-reduced-motion, remove the animation.
---

Code: `skills/ui-craft/code/one-hero-moment.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('one-hero-moment', ...)`

## Why it works

The first reel's sixth step: one living hero moment, and save motion for it. Generated pages animate everything a little: a pulsing dot, a bouncing arrow, a shimmering badge, a wobbling button. Each tug on attention cancels the others, and the page feels nervous.

One slow movement, like a product that breathes or turns, says "this is the thing". NN/g notes that animation attracts attention whether you want it to or not, so it should be reserved for what deserves it. Anthropic's frontend guidance makes the same point: one well-orchestrated moment beats scattered micro-interactions.

## Do

- Pick one element, usually the product, and give it a slow loop of 4 to 8 seconds.
- Move its shadow with it so it stays grounded.

## Don't

- Do not add pulse, bounce or shimmer to badges, arrows and buttons.
- Do not loop fast; slow motion reads as calm and expensive.

## The two motions to leave out

Anthropic's current design guidance names the generic ones: every section fading and sliding up as you scroll, and a hover movement on every card. Motion that answers an action (opening, expanding, confirming) is welcome, because it shows what changed. If you do reveal on scroll, see [Visible before it moves](visible-first.md).

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- NN/g: Animation for attention and comprehension: https://www.nngroup.com/articles/animation-usability/
- Anthropic cookbook: Prompting for frontend aesthetics: https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
