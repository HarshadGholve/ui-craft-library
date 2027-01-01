---
name: Answer first, then the detail
slug: answer-then-detail
category: search
sources: https://www.instagram.com/reel/Dhp_qT4KiI6/ https://developers.google.com/search/docs/fundamentals/ai-optimization-guide https://developers.google.com/search/docs/fundamentals/seo-starter-guide
idea: One template for every page: a title that is the question, the answer in a sentence or two, then the follow-up questions as headings.
use: Service, price, help and how-to pages, and any page people reach from a search.
avoid: Stories, portfolios and landing pages where the picture is the answer. Padding an answer to make it longer.
timing: The three-second read is a test for you, not an animation to ship
a11y: Real headings in order, so people can jump by heading. Put the answer in text, not in an image.
port: Make the template hold separate fields: title, short answer, body, questions, description. Let the page refuse to publish while the short answer is empty. Leave out the timer and the blur: they are the test.
---

Code: `skills/ui-craft/code/answer-then-detail.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/search.js`, block `ui('answer-then-detail', ...)`. Press the button in Before, then in After.
Related: [Plain copy](plain-copy.md), [Easy questions first](easy-questions-first.md), [The words people type](words-people-type.md).

## Why it helps

Someone who came from a search has one question and a back button. The reel builds this well: a page template where every page must fill its own boxes (title, description, questions, short answer), so no page ships with a hole in it.

## Do

- Put the number, the time or the yes in the first line.
- Take the follow-up questions from real messages and calls.
- Say who wrote it and when it was last checked, when that matters to the answer.

## Don't

- Don't open with history or "In today's world".
- Don't chop the page into tiny pieces for AI tools. Google says there is no need to write in a special way for its AI answers.
- Don't add a questions block for the looks of it. Google stopped showing FAQ results in search in May 2026, so the questions have to earn their place with readers.

## How sure is this

Good writing practice, and in line with Google's advice to write for people. No source we read shows that this layout by itself raises a page in search or in AI answers. The cycle shop and its prices are invented. The design, the words and the code here are our own.

## Sources

- Reel: build_andlift (Ali Furqan), ranking a website with Claude, Jan 2027, https://www.instagram.com/reel/Dhp_qT4KiI6/ (labelled AI content; it promotes the maker's own guide)
- Google, guide to AI features in Search: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, SEO starter guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google, search documentation updates (FAQ results, May 2026): https://developers.google.com/search/updates
