---
name: Labels above inputs
slug: labels-above-inputs
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: Every field keeps a visible label above it; placeholders only show an example.
use: All forms, above all ones people come back to and edit.
avoid: Placeholder-only fields: the hint vanishes as soon as someone types.
timing: Focus ring 200ms
a11y: Use a real label element tied with for and id; never rely on placeholder text as the label.
port: Port only the After state: drop the data-demo switch and the .before rules.
---

Code: `skills/ui-craft/code/labels-above-inputs.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('labels-above-inputs', ...)`
Related: [Floating label](float-label.md) is the compact option when space is tight, [Mark optional fields](mark-optional.md), [Show format hints upfront](format-hints.md).
