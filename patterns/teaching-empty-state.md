---
name: Empty state that teaches
slug: teaching-empty-state
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/ https://www.instagram.com/reel/DhVvJr-RRra/
idea: No results says what was searched, suggests a shorter search and offers links to browse. A list that is empty because it is new says what will live there and offers the first step.
use: Search, filters, empty inboxes, first-run screens.
avoid: Cute illustrations with no next step.
timing: Empty state rises in 300ms
a11y: Announce the result count in a polite live region; suggestion chips are real buttons that run the search.
port: Port only the After state: drop the data-demo switch and the before branch. Build the shorter-search suggestion from the query, as the demo does.
---

Code: `skills/ui-craft/code/teaching-empty-state.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('teaching-empty-state', ...)`
Related: [Open folder](open-folder.md) for a playful empty-state icon. [Search as you type](search-as-you-type.md) for the search itself, [Only the buttons you can use](role-aware-ui.md) when the list is empty because of a role. [Five states, one screen](five-states.md). [One need, one page](one-need-one-page.md).

## Four kinds of empty

"Nothing here" has four causes, and each needs its own words and its own button. The demo shows the second.

| Why it is empty | Say | Offer |
|---|---|---|
| First use, nothing made yet | "No orders yet. Your first one will show up here." | One button that makes the first one |
| Nothing matches | What was searched, and that nothing matched | A shorter search, or clear the filters |
| Everything is done | "All caught up." | Nothing, or what comes next |
| It failed to load, or this role may not see it | That it failed, or who can give access | Try again, or ask that person |

The last row is the one that gets mixed up: showing "No orders yet" when the request failed tells people their data is gone.

## Keep the searches that found nothing

Save the words (not who typed them) each time a search returns nothing, and read the list once a month. Some are spelling, some are a name you use and customers don't, and some are things you could offer. See [One need, one page](one-need-one-page.md).

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ (its empty orders screen says "No orders yet" with a button to order one)
- NN/g, Designing empty states in complex applications: https://www.nngroup.com/articles/empty-state-interface-design/
