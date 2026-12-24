---
name: Studio light
slug: studio-light-shadow
category: editorial
sources: https://www.instagram.com/reel/DgJsZRpztOv/ https://www.instagram.com/reel/DgbdGymIfzP/
idea: Light the hero product from one direction, with a soft cast shadow and a tight contact shadow where it meets the ground.
use: Product heroes, 3D objects, cut-out photos, device mockups.
avoid: Neon glows and coloured halos instead of shadows; shadows that point in different directions on one page.
timing: Not an animation
refs: https://www.joshwcomeau.com/css/designing-shadows/
a11y: Purely visual. Do not rely on the shadow to separate the product from the background; keep enough contrast without it.
port: Two shapes under the object: a small, dark, barely blurred ellipse (contact) and a wider, softer one offset away from the light (cast). Move the light by one custom property. Drop the slider (data-demo). For photos, shoot or render with one key light instead.
---

Code: `skills/ui-craft/code/studio-light-shadow.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('studio-light-shadow', ...)`
Related: [Lamp-lit panel](lamp-lit-panel.md) turns the same rule into something people can play with.

## Why it works

The first reel's third step: one directional key light and grounded depth. Generated product shots float with an even glow around them. A real studio has one main light, so one side is brighter, the shadow falls the other way, and a dark contact line shows where the object touches the floor. That contact shadow is what makes an object feel heavy and real.

Josh Comeau gives the same rule for interfaces: light every element on the page from one global source, so every shadow falls the same way, and grow the offset and blur as things get higher. Tint shadows toward the background hue rather than pure black.

The third reel (li.on.ai) splits this into two tricks: "something to stand on" (its subject goes from floating in the air to standing on a fence rail) and "one light source" (a single warm backlight from one side, so the whole scene agrees). For a web hero without a photo, the same idea is a ground line or a faint floor under the main card plus one shadow direction for every lifted element.

## Do

- Pick one light direction for the whole page and keep every shadow consistent with it.
- Pair a tight contact shadow with a softer cast shadow.
- Brighten the edge of the object that faces the light.

- Give the subject a surface to stand on: a ground line, a shelf, a horizon, or at least a contact shadow.

## Don't

- Do not use a big blurred glow in the brand colour behind the object.
- Do not centre a large shadow directly under an object that is lit from the side.

## Sources

- Reel: ali.builds.things, "AI design audit: everyone knows AI built this" (headphones page), Nov 2026, https://www.instagram.com/reel/DgJsZRpztOv/
- Josh W. Comeau: Designing beautiful shadows in CSS: https://www.joshwcomeau.com/css/designing-shadows/
- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
