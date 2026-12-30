---
name: Frequency of use
slug: frequency-of-use
category: principles
sources: https://www.instagram.com/reel/DfphRvFBx54/
idea: The more often something is used, the less it should animate.
use: Command palettes, keyboard navigation, menus used all day.
avoid: First-run and rare moments, which can afford motion.
timing: Instant for repeated actions
refs: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md https://rauno.me/craft/interaction-design
---

Code: `skills/ui-craft/code/frequency-of-use.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('frequency-of-use', ...)`
Related: [Motion that can turn round](interruptible-motion.md).

## How much motion for how often

| How often a person sees it | Motion |
|---|---|
| 100 times a day or more (shortcuts, command palette) | None |
| Tens of times a day (hover, moving through a list) | None, or almost none |
| Now and then (dialogs, drawers, toasts) | Normal, short |
| Rarely, or the first time (setup, a finished goal) | Some delight is fine |

The bands are Emil Kowalski's. He also never animates anything started from the keyboard. Rauno Freiberg tells the same story from his own bookmarks app: it felt slow until he took the motion off the main keyboard actions.

"Smooth and alive" in a prompt usually comes back as motion on everything. Give the assistant this table instead.

## Sources

- Emil Kowalski, animation standards: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
- Rauno Freiberg, Invisible details of interaction design: https://rauno.me/craft/interaction-design
