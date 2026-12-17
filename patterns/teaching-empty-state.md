---
name: Empty state that teaches
slug: teaching-empty-state
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: No results says what was searched, suggests a shorter search and offers links to browse.
use: Search, filters, empty inboxes, first-run screens.
avoid: Cute illustrations with no next step.
timing: Empty state rises in 300ms
a11y: Announce the result count in a polite live region; suggestion chips are real buttons that run the search.
port: Port only the After state: drop the data-demo switch and the before branch. Build the shorter-search suggestion from the query, as the demo does.
---

Code: `skills/ui-craft/code/teaching-empty-state.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('teaching-empty-state', ...)`
Related: [Open folder](open-folder.md) for a playful empty-state icon.
