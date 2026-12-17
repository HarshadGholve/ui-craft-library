---
name: Obvious selected state
slug: obvious-selection
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: The chosen option gets a strong border, a filled check and bolder text, not just a faint tint.
use: Plans, shipping speeds, sizes, any pick-one card list.
avoid: Relying on colour alone; the check mark and weight carry it for colour-blind users.
timing: Border and fill 200ms, check draws in 250ms
a11y: Keep native radio inputs inside a fieldset with a legend so arrow keys work, and show focus on the whole card with :has(:focus-visible).
port: Port only the After state: drop the data-demo switch and the .before rules. Uses :has(), supported in all current browsers.
---

Code: `skills/ui-craft/code/obvious-selection.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('obvious-selection', ...)`
Related: [Radio group](radio-group.md).
