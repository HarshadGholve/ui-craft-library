---
name: Search as you type
slug: search-as-you-type
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: The search waits for a short pause in the typing before it asks the server, and a late answer to an older search can never replace a newer one.
use: Search boxes, address and customer pickers, filters that call an API.
avoid: Lists already on the device (filter those at once, with no wait), and long delays: past about 300ms the box starts to feel slow.
timing: Ask 250ms after the last letter, from 2 letters on; old results dim in 150ms while new ones load
refs: https://react.dev/learn/you-might-not-need-an-effect https://www.algolia.com/doc/ui-libraries/autocomplete/guides/debouncing-sources
a11y: A real search field with a label inside role=search; Enter searches at once. The result count is a role=status line ("4 cities for nag"), so screen readers hear the outcome and not every keystroke.
port: Two separate guards, keep both: a timer that restarts on each letter, and an AbortController that cancels the request before it (or an "ignore" flag in a React effect clean-up). Keep the old results on screen, dimmed, instead of clearing them. Drop the counters, the Type it for me button and the pretend server.
---

Code: `skills/ui-craft/code/search-as-you-type.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('search-as-you-type', ...)`. Press Type it for me, then do the same on Before and read the line above the results.
Related: [Expanding search](search-expand.md) for the box itself, [Empty state that teaches](teaching-empty-state.md) for no results, [Load more](load-more.md) for long lists.

## Why it works

The reel says to debounce "so every letter isn't a request". That is the smaller half. The bigger bug is order: answers do not have to come back in the order they were asked. React's documentation describes it with "hello": the answer for "hell" can arrive after the answer for "hello", and the screen then shows the wrong list. Waiting for a pause makes this rarer. Only cancelling or ignoring the old request makes it impossible.

In the demo, short searches are slower because they match more. Type "nagpur" on Before: six requests go out, and the answer to "n" lands last and wins.

## Do

- Start near 200 to 250ms. Algolia prefers 200ms and warns that delays over 300ms start to hurt.
- Search at once on Enter.
- Say which search the results belong to.

## Don't

- Don't clear the list on every letter. It flashes.
- Don't count on debounce to protect the server. That is what rate limits are for.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: typing six letters quickly sent one request and showed the right list; the Before side sent six and ended on the list for the first letter. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- React, You might not need an Effect (Fetching data, race conditions): https://react.dev/learn/you-might-not-need-an-effect
- Algolia, Debouncing sources: https://www.algolia.com/doc/ui-libraries/autocomplete/guides/debouncing-sources
