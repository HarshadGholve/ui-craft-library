---
name: Mark the day you changed it
slug: mark-the-change
category: search
sources: https://www.instagram.com/reel/Dhp_qT4KiI6/ https://developers.google.com/search/docs/fundamentals/seo-starter-guide https://support.google.com/webmasters/answer/16984139
idea: Draw a line on the chart where the change went live, compare the same length of time on both sides, and show something you did not change next to it.
use: Search, sales and usage charts after a redesign, a rewrite, a price change or a campaign.
avoid: Changes too small or too recent to read. Say "too early" instead.
timing: Follows the slider at once; no animation
a11y: The verdict is a sentence, not only a line. The two lines differ by dash as well as colour. The slider is a real range input with its value in words.
port: Store the date of every change next to the data. Work the sentence out from the numbers, with a minimum wait before any verdict. In the demo the chart maths (24 units a week, line at 140) sits in the script and the SVG: change them together.
---

Code: `skills/ui-craft/code/mark-the-change.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/search.js`, block `ui('mark-the-change', ...)`. Drag the weeks, then look at Before.
Related: [A chart with a question](chart-with-a-question.md), [Proof you can check](proof-you-can-check.md), [Show the slow 5%](tail-latency.md).

## Why it helps

A rising number is not a result. The reel shows "268 times" in Google's AI answers as the win, and its own caption says those 268 came before the rewrite. They were the starting line.

## Do

- Write down the starting numbers before you touch anything.
- Keep a few similar pages unchanged, and show them.
- Say "probably". Seasons, news and search updates move numbers too.

## Don't

- Don't compare six weeks after with two weeks before.
- Don't call views visits. In Search Console, an impression in the AI report means a link to you was shown. A click is a visit.
- Don't judge a search change after a few days. Google says changes can take from hours to several months to show.

## How sure is this

Comparing with a group you left alone is ordinary good practice, not proof: two groups of pages are never the same. The numbers in the demo are invented, and the cut-off it uses (10 points) is a demo value, not a statistical test. The design, the words and the code here are our own.

## Sources

- Reel: build_andlift (Ali Furqan), ranking a website with Claude, Jan 2027, https://www.instagram.com/reel/Dhp_qT4KiI6/ (labelled AI content; it promotes the maker's own guide)
- Google, SEO starter guide (how long changes take): https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google, Search Console report for AI features (what an impression is): https://support.google.com/webmasters/answer/16984139
