# The 14 checks

Read with `SKILL.md`. In working order. **Ask** is a prompt to adapt, **Prove it** is what counts as done.

## 1. Can it be found?

### 1. Nothing tells Google to stay away

- **Ask:** "Build the site for production. In the output, list every page with noindex, a canonical that points elsewhere, or a robots.txt rule that blocks it, and say whether each is meant."
- **Prove it:** The built HTML, not the source. Then the URL Inspection tool in Search Console on the live page.
- **AI answers:** They need the same thing: the page must be indexed and allowed to show a snippet. Search Console also has a site-wide control for AI features, on by default. Blocking Google-Extended does not take a site out of Search or its AI answers.
- **Source:** https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

### 2. The words are in the page that arrives

- **Ask:** "Fetch the page without running scripts and show me the title, the main heading and the first paragraph."
- **Prove it:** Those three, in the raw response. Google can run scripts, but many other crawlers and link previews don't.

### 3. Every page can be reached by a link

- **Ask:** "List pages no other page links to, and links whose text is only 'here' or 'read more'."
- **Prove it:** The list, empty or explained. A sitemap helps discovery; it doesn't replace links.
- **Source:** https://developers.google.com/search/docs/fundamentals/seo-starter-guide

## 2. Is there a page for each real need?

### 4. Searches are sorted by need

- **Ask:** "Group these searches by what the person wants done, not by shared words. For each group name the one page that answers it, or 'no page yet'."
- **Prove it:** Every search is in exactly one group, and someone who knows the business has read the groups.
- **Careful with the numbers:** Keyword Planner shows ranges, and its figures are estimates. Set country and language first: a reel's numbers for English in the United States say nothing about Marathi searches in Maharashtra.
- **Pattern:** One need, one page (`one-need-one-page`)

### 5. No near-copies

- **Ask:** "Find pages that answer the same question. Suggest which to keep, what to move into it, and the redirect for the other."
- **Prove it:** One page per need, old addresses redirect.
- **Why:** Making many pages mainly to rank is what Google calls scaled content abuse, whether a person or an AI wrote them. Google also says more pages don't make a better site.
- **Source:** https://developers.google.com/search/docs/essentials/spam-policies

### 6. Something only this business can say

- **Ask:** "On each main page, underline what a competitor couldn't copy. Tell me which pages have nothing underlined."
- **Prove it:** At least one real fact, photo, price, example or opinion per main page, from the user.
- **Pattern:** The swap test (`swap-test`)

## 3. Does the page help the person who arrives?

### 7. The title says what the page does, in their words

- **Ask:** "List every page's title and description. Flag the same one used twice, names customers don't use, and titles that promise something the page doesn't do."
- **Prove it:** A table of page, old title, new title and why. All true, all different.
- **Length:** There is no limit in Google's rules. Long titles get cut on screen, so the important words go first. Google may also show its own title.
- **Source:** https://developers.google.com/search/docs/appearance/title-link
- **Pattern:** The words people type (`words-people-type`), Finish the tab (`finish-the-tab`)

### 8. The answer comes first

- **Ask:** "For each page, write the question it answers and quote the first sentence that answers it. Tell me how far down that is."
- **Prove it:** The answer is visible on a phone without scrolling.
- **Pattern:** Answer first, then the detail (`answer-then-detail`)

### 9. One template, filled boxes

- **Ask:** "Give this page type separate fields: title, description, short answer, body, questions, updated date. Fail the build when title, description or short answer is empty."
- **Prove it:** Empty one field; the build stops and names the page.

### 10. It reads like a person wrote it

- **Ask:** "Read each page aloud. List phrases repeated so often they sound odd, and sentences that are there only to hold a keyword."
- **Prove it:** A person who knows the business has read every changed page. Keyword stuffing is in Google's spam rules; so "keyword-loaded copy" is a warning sign, not a goal.

## 4. Structured data

### 11. Schema says only what the page says

Schema is a block of labels for machines. It can earn richer search results for some page types (products, recipes, events, breadcrumbs and others). It isn't a way into AI answers.

- **Ask:** "List each schema block, its type, and where each fact in it is visible on the page. Remove anything a reader can't see."
- **Prove it:** Google's Rich Results Test passes for types Google supports, and the Schema Markup Validator passes for the rest. Neither promises that anything will show.
- **Source:** https://developers.google.com/search/docs/appearance/structured-data/sd-policies

### 12. The JSON is built properly

Two things in one object overwrite each other. Given this:

```json
{ "@type": "BlogPosting", "headline": "How to fix a flat", "@type": "FAQPage" }
```

a JSON parser keeps only the last `@type`, and the article is gone. Put each thing in its own object:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "headline": "How to fix a flat", "dateModified": "2027-01-01" },
    { "@type": "BreadcrumbList", "itemListElement": [] }
  ]
}
```

- **Ask:** "Parse every JSON-LD block in the built pages and print the types found. Build the block from the same data as the page, with `<` escaped."
- **Prove it:** The printed types match the intended ones on every page.

## 5. Did it work?

### 13. The starting line is written down

- **Ask:** "Make a file with today's date and the numbers I paste: indexed pages, clicks, impressions, top 20 searches, enquiries. Add a dated line each time we change something."
- **Prove it:** The file exists before the first change.
- **Pattern:** Mark the day you changed it (`mark-the-change`)

### 14. The numbers mean what you say they mean

- An **impression** in Search Console's AI features report is a link to you being shown. It isn't a visit, a ranking or a recommendation. The report covers AI Overviews and AI Mode together, not ChatGPT or the Gemini app.
- Compare equal lengths of time, four weeks or more, next to pages you left alone.
- Count what matters to the business: calls, orders, bookings.
- **Source:** https://support.google.com/webmasters/answer/16984139

## Ignore these

| Advice | Why not |
|---|---|
| Rank on Google in 60 seconds | No one can promise a rank. Changes take from hours to several months to show. |
| Add schema so ChatGPT, Gemini, Claude and Perplexity can read your site | Google says AI answers need no special schema. Ahrefs followed 1,885 pages that added it against similar pages that didn't: no meaningful gain in Google's AI answers or ChatGPT within 30 days (the pages were already being cited, so it says less about unknown ones). |
| Add FAQ schema for questions under your result | Google stopped showing FAQ results in May 2026. Questions on the page can still help readers. |
| Publish an llms.txt | Google Search doesn't use it. |
| Every search gets its own page | One page per need. See checks 4 and 5. |
| Pages must be a certain length | Google says length alone doesn't matter. |
| Fill in the keywords meta tag | Google doesn't use it. |
| Chop text into small chunks for AI | Google says there is no need to. |

## What the reel got right

Start from what people really search for. Keep the searches no page answers as a to-do list. Put the page's parts in separate boxes so none is forgotten. Skip competitors' names and misspellings. Do your own sign-ins. Read every change. Look again in a few weeks. Its caption also says plainly that its 268 appearances in AI answers came **before** the rewrite, so they don't show that the method worked.

## Sources

- Reel: build_andlift (Ali Furqan), Jan 2027: https://www.instagram.com/reel/Dhp_qT4KiI6/
- Google, guide to AI features in Search: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, documentation updates (FAQ results, May 2026): https://developers.google.com/search/updates
- Google, spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google, using AI-made content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Ahrefs, schema and AI citations, May 11 2026: https://ahrefs.com/blog/schema-ai-citations/
- Ahrefs, how to use Keyword Planner: https://ahrefs.com/blog/google-keyword-planner/
- Claude in Chrome, staying safe: https://support.claude.com/en/articles/12902428
