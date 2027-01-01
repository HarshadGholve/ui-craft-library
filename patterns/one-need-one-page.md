---
name: One need, one page
slug: one-need-one-page
category: search
sources: https://www.instagram.com/reel/Dhp_qT4KiI6/ https://developers.google.com/search/docs/essentials/spam-policies https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
idea: Sort everything people search for by the need behind it, give each real need one good page, and keep what no page answers as a list to decide on.
use: Planning a site, a help centre or a shop's categories, and cleaning up a site with many thin pages.
avoid: One page per wording, or a page per town with only the town name changed.
timing: Searches travel to their page in 500ms, 45ms apart
a11y: The plan is a list under headings in real use. In the demo the result is also said in text.
port: Group by need, not by shared words. Keep three columns: the search, the page that answers it, or "no page yet". Decide on the last group by whether you offer it, not by how many people search for it.
---

Code: `skills/ui-craft/code/one-need-one-page.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/search.js`, block `ui('one-need-one-page', ...)`. Plan the pages in Before, then in After.
Related: [Empty state that teaches](teaching-empty-state.md), [Filter chips](filter-chips.md), [The words people type](words-people-type.md).

## Why it helps

"Fix flat tyre" and "cycle puncture repair" are one person with one problem. Seven pages for seven wordings give that person the same text seven times, and give you seven pages to keep true.

The reel's on-screen line, "every search gets its own page", is the risky version. Its own caption corrects it: one page for each need, never one for each wording.

## Do

- Read the searches aloud and ask what the person wants done.
- Merge pages that say the same thing, and redirect the old addresses.
- Look at the searches inside your own site too. The ones with no result are the same list.

## Don't

- Don't make pages in bulk to fill a keyword list. Google's rules call that scaled content abuse when the aim is ranking, whoever or whatever wrote them.
- Don't add a page for something you don't do.

## How sure is this

The rule about bulk pages is Google's written policy. The fear that your own pages "fight each other" is weaker than it sounds. John Mueller of Google put it this way in 2025: "pages aren't duplicates just because they happen to appear in the same search results page." The better reason to merge is the reader. The cycle shop and its searches are invented. The design, the words and the code here are our own.

## Sources

- Reel: build_andlift (Ali Furqan), ranking a website with Claude, Jan 2027, https://www.instagram.com/reel/Dhp_qT4KiI6/ (labelled AI content; it promotes the maker's own guide)
- Google, spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google, guide to AI features in Search: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Search Engine Journal on several pages in one result, Sep 22 2025: https://www.searchenginejournal.com/google-answers-seo-question-about-keyword-cannibalization/556472/
