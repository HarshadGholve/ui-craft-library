---
name: Open on the last screen
slug: last-screen-first
category: loading
sources: https://www.instagram.com/reel/DhTSRhduoeX/
idea: The app opens straight onto the screen people left, from a saved copy, and checks for new data behind it; fresh posts slide in at the top or wait behind a "1 new post" button.
use: Apps people open many times a day: feeds, inboxes, dashboards, job lists, order lists.
avoid: Balances, stock, prices at checkout and anything where an old number causes harm (show it only with its time, or wait); shared devices; the very first visit, when nothing is saved yet.
timing: Window grows from the icon in 340ms; new post opens in 420ms; no spinner over the content
refs: https://instagram-engineering.com/making-instagram-com-faster-part-3-cache-first-6f3f130b9669 https://instagram-engineering.com/improving-performance-with-background-data-prefetching-b191acb39898 https://web.dev/articles/stale-while-revalidate https://web.dev/articles/optimize-cls
a11y: Say what people are looking at in a role=status line: "From 8:40, checking…", then "Up to date". New content never takes focus. The new-post button is a real button. Under reduced motion the window and the new post fade in.
port: Save the list and its time after each good response (IndexedDB on the web, a local database on phones), draw from it first, then fetch. Keep what people do on the saved copy, such as likes, in its own list and apply it again on top of the fresh data. Clear the saved copy on sign-out and put a version on it, so an old shape is thrown away after an update. In React, TanStack Query or SWR give you the show-then-check part. Drop the home screen, the side numbers and the Before switch.
---

Code: `skills/ui-craft/code/last-screen-first.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/loading.js`, block `ui('last-screen-first', ...)`. Tap the app, like a post while it checks, then scroll down before the new post arrives. Try Before for the logo and spinner.
Related: [Skeleton loader](skeleton.md) for the first visit, [Keep scroll position](preserve-scroll.md) for going back inside the app, [Offline queue](offline-queue.md) for what people add without signal, [Tiny photo preview](blur-preview.md).

## Why it works

People open an app to look at something, and a slightly old something beats a logo. Instagram's team built its offline support on that belief: older posts are better than grey boxes and a white screen, and being offline is "a status, not an error". Their website later did the same. It keeps part of its state in IndexedDB, shows the previous feed and stories first and swaps in new data when it arrives. The time until the screen was ready improved by 2.5% for feed posts and 11% for the stories tray.

They also found the trap. If someone likes a post on the saved copy and the fresh copy then replaces it, the like disappears. Their fix works like a Git rebase: take the new data, then apply the person's own actions again on top. The demo does the same with its hearts.

## Do

- Show the time of the saved copy while you check, and say so when the check fails: "No signal. Showing 8:40."
- If people are at the top, let new posts slide in. If they have scrolled, wait behind a button.
- Restore the scroll position with the content.
- On the web, `Cache-Control: max-age=60, stale-while-revalidate=600` does the simple version for one request: a copy up to 10 minutes past its minute is shown at once and refreshed behind it.

## Don't

- Don't put a spinner or a dimmed layer over the saved content.
- Don't reorder or push down what someone is reading. web.dev advises letting people trigger the update, or loading it off screen and telling them.
- Don't let an old balance or price look current.

## Checked

In Chrome 160 at desktop and phone width, with and without reduced motion: a like made on the saved copy survives the fresh data, and when the feed is scrolled the new post waits without moving it. Not checked in Safari, Firefox or with a screen reader.

## Sources

- Reel: gadirlabs (Ahmed Gadir), "Make app fast", Dec 2026, https://www.instagram.com/reel/DhTSRhduoeX/ . No code was shown; the drawing, timings and code here are our own.
- Instagram Engineering, Making Instagram.com faster, part 3, cache first: https://instagram-engineering.com/making-instagram-com-faster-part-3-cache-first-6f3f130b9669
- Instagram Engineering, Improving performance with background data prefetching: https://instagram-engineering.com/improving-performance-with-background-data-prefetching-b191acb39898
- web.dev, Keeping things fresh with stale-while-revalidate: https://web.dev/articles/stale-while-revalidate
- web.dev, Optimize Cumulative Layout Shift: https://web.dev/articles/optimize-cls
