---
name: Finish the tab
slug: finish-the-tab
category: ai-tells
sources: https://dev.to/polydraft/your-vibe-coded-site-gives-every-page-the-same-title-i-wrote-a-checker-3bfo https://dev.to/polydraft/your-vibe-coded-link-preview-is-a-blank-card-i-wrote-a-checker-6i0 https://developers.google.com/search/docs/appearance/title-link
idea: Give every page its own title, page first and name second, and your own icon, before anyone else sees the site.
use: Every website and web app, before the first link is shared.
avoid: Stuffing titles with keywords.
timing: Not an animation
a11y: The title is the first thing a screen reader says about a page. Set the page language too: 29 of 90 AI-built sites in a recent study had it missing or wrong.
port: Set title, description, icon and lang per route, on the server or at build time, not after load. Then search the build for the starter's own title and icon. The tabs in the demo are a drawing.
---

Code: `skills/ui-craft/code/finish-the-tab.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('finish-the-tab', ...)`. Play the round in Before, then in After.
Related: [The words people type](words-people-type.md), [Link preview card](link-preview-card.md), [The swap test](swap-test.md), [Jakob's law](jakob-law.md).

## Why it reads as AI-made

Nobody prompts for the browser tab, so it keeps what the starter project shipped with: the framework's name and the framework's icon, on every page. It is a small thing that says "nobody checked", and it has a cost: with three tabs open, you can't tell which is which, and search engines get the same title for every page.

## Do

- Write the page first: "Prices | Reshma Violins".
- Make the title true. Google may swap in its own title when yours doesn't match the page, and a guide called "GIF maker" disappoints whoever clicks it.
- Check the 404 page and the sign-in page as well.
- Open five pages and look only at the tabs.

## Don't

- Don't set titles only with a script after load; not every crawler runs it.
- Don't reuse one description everywhere.
- Don't cut a good title to hit a magic number. Google sets no length limit; it shortens long ones to fit the screen, so put the important words first.

## How sure is this

The cause is easy to verify in any starter project. How common it is, nobody has measured well; the "99%" that goes round is a social media post. The language figure is from arXiv 2611.29822. The design, the words and the code here are our own.

## Sources

- polydraft, Every page has the same title: a checker: https://dev.to/polydraft/your-vibe-coded-site-gives-every-page-the-same-title-i-wrote-a-checker-3bfo
- polydraft, Your link preview is a blank card: https://dev.to/polydraft/your-vibe-coded-link-preview-is-a-blank-card-i-wrote-a-checker-6i0
- Google Search Central, title links: https://developers.google.com/search/docs/appearance/title-link
