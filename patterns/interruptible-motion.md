---
name: Motion that can turn round
slug: interruptible-motion
category: ai-tells
sources: https://rauno.me/craft/interaction-design https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
idea: Let a second tap reverse a movement from where it is now, instead of jumping to the end and playing the way back.
use: Drawers, menus, accordions, toggles, anything people open and close quickly.
avoid: One-time scenes that nobody reverses, such as a finished-goal moment.
timing: The demo runs 700ms so you can see it; use about 300ms in a real drawer
a11y: The closed panel is visibility: hidden, so the keyboard can't reach it. With reduced motion it fades instead.
port: Use CSS transitions (or a spring) that move towards a state, not keyframes that replay a film. Don't block taps while something moves. Drop the "Change your mind" button.
---

Code: `skills/ui-craft/code/interruptible-motion.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('interruptible-motion', ...)`. Press "Change your mind halfway" in both states.
Related: [Strong ease-out](strong-ease-out.md), [Snappy timing](snappy-timing.md), [Frequency of use](frequency-of-use.md), [Rubber band edge](rubber-band.md).

## Why it reads as AI-made

Ask for "smooth animations" and you often get keyframes. They look right the first time. Tap twice and the panel snaps to the far end before it starts back, because a keyframe always starts at its first frame. Emil Kowalski's standards say to use transitions for anything triggered in quick succession, and Rauno Freiberg compares it to turning a page: you can change your mind halfway.

## Do

- Tap everything twice, fast, before you ship it.
- Watch new motion at quarter speed once; browser dev tools can slow it down.
- Move transform and opacity, not height or top.

## Don't

- Don't queue animations.
- Don't lock the button until the movement ends.

## How sure is this

How transitions and keyframes behave is a fact you can check in the demo. How much people mind is a judgement. The design, the words and the code here are our own.

## Sources

- Rauno Freiberg, Invisible details of interaction design: https://rauno.me/craft/interaction-design
- Emil Kowalski, animation standards: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
