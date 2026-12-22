---
name: Expand the same element
slug: expand-same-element
category: signature
sources: https://www.instagram.com/reel/DgOXXIOtR2O/ https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: The tapped item itself grows into the detail view.
use: Cards opening into details.
avoid: Unrelated destinations.
timing: 400ms
refs: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/same-document-transitions https://developer.mozilla.org/docs/Web/CSS/view-transition-name
a11y: The card trigger needs aria-expanded; move focus into the detail view and back when it closes.
port: In a real app the card and the detail view are usually different elements: give both the same view-transition-name and wrap the change in document.startViewTransition() (only one element may hold a name at a time; remove temporary names when finished resolves; without support just swap). Turn the ::view-transition animations off under reduced motion and move focus into the detail heading.
---

Code: `skills/ui-craft/code/expand-same-element.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('expand-same-element', ...)`
