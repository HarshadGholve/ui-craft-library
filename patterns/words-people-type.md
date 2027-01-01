---
name: The words people type
slug: words-people-type
category: search
sources: https://www.instagram.com/reel/Dhp_qT4KiI6/ https://developers.google.com/search/docs/fundamentals/seo-starter-guide https://developers.google.com/search/docs/appearance/title-link
idea: Name the page and write its first lines in the words customers use when they ask for it, in a sentence a person would say.
use: Page titles, headings, link text and search descriptions on a website, shop or help centre.
avoid: Repeating the words to please a search engine, or a title that promises something the page does not do.
timing: Each matched word is marked in 380ms, 70ms apart
a11y: The title is the first thing a screen reader says, so plain words help there too. The marks are decoration; the count is in text.
port: Collect the words from real messages, calls, your own site search and a keyword tool set to your country and language. Keep the title true to the page. The search box and the marks are gallery staging: port the writing, not the yellow marker.
---

Code: `skills/ui-craft/code/words-people-type.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/search.js`, block `ui('words-people-type', ...)`. Tap a search, in Before and in After.
Related: [Finish the tab](finish-the-tab.md), [The swap test](swap-test.md), [Plain copy](plain-copy.md), [Link preview card](link-preview-card.md).

## Why it helps

People search for the job they need done, not for your name for it. "Solutions" can't be found by anyone who wants a bow rehaired, and it doesn't reassure the person who lands on it. Google's starter guide asks for the same thing: think about the words a reader might search for, and write naturally.

## Do

- Write the title as the job, then the name: "Violin bow rehair | Reshma Violins".
- Read the page after the title. If the title says maker, the page must make something, not explain how.
- Put the words that matter first. Google sets no length limit, but it cuts long titles to fit the screen.

## Don't

- Don't repeat a phrase until it sounds odd. Google's spam rules name keyword stuffing.
- Don't treat a keyword tool's number as a count. Accounts with little ad spend see wide ranges (1K to 10K), and close wordings share one figure.
- Don't use other companies' names as bait.

## How sure is this

That plain titles help people choose is Google's guidance and common sense; that a title will lift a page to a given place is not something anyone can promise, and Google may show a different title. The demo counts shared words to make a point. It isn't how ranking works. The design, the words and the code here are our own.

## Sources

- Reel: build_andlift (Ali Furqan), ranking a website with Claude, Jan 2027, https://www.instagram.com/reel/Dhp_qT4KiI6/ (labelled AI content; it promotes the maker's own guide)
- Google, SEO starter guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google, title links: https://developers.google.com/search/docs/appearance/title-link
- Google, spam policies: https://developers.google.com/search/docs/essentials/spam-policies
