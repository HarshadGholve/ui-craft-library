---
name: Modal pop
slug: modal-pop
category: overlays
sources: https://www.instagram.com/reel/DgFUOPxtOJK/
idea: The dialog scales up from slightly smaller.
use: Focused decisions.
avoid: Information that can stay inline.
timing: 260ms overshoot
a11y: Use <dialog> (showModal) or trap focus yourself; close with Escape and return focus to the opener.
---

Code: `skills/ui-craft/code/modal-pop.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/overlays.js`, block `ui('modal-pop', ...)`

Related: [Figure-ground](figure-ground.md) explains why the backdrop matters.
Related: [Origin-aware popover](origin-aware-popover.md) is the anchored counterpart: menus grow from their button, dialogs stay centred.
Related: [Sheet that steps the page back](sheet-step-back.md) on phones.
