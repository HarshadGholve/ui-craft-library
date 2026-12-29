---
name: Toggle
slug: toggle
category: controls
sources: https://www.instagram.com/reel/DgFUOPxtOJK/ https://www.instagram.com/reel/DhMBJQEK6Xd/ https://www.instagram.com/reel/Dhga_iNRW4_/
idea: Knob slides and squashes slightly as the track fills; while pressed or travelling it stretches wider, then settles round.
use: Settings that apply instantly.
avoid: The change needs a Save button (use a checkbox).
timing: 280ms with a small overshoot; about 30% wider and 16% flatter at the middle of the trip
a11y: Use role="switch" with aria-checked, or a native checkbox, with a visible label.
---

Code: `skills/ui-craft/code/toggle.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('toggle', ...)`

## Soft UI version

In a soft UI the track is sunken and the knob raised. Fill the track when it is on, so the state does not rest on shadow. See [Raised or sunken](raised-or-sunken.md) and [One-surface theme](one-surface-theme.md).

## What the Dec 28 reel added

It uses a toggle to explain squash and stretch: the knob is widest and flattest halfway across, then round again. Before, our knob only stretched under your finger. Now it also stretches as it travels. See [Squash and stretch](squash-stretch.md) for the principle.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/
