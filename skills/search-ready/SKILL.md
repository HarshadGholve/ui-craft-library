---
name: search-ready
description: A read-only review that answers "can people find this site on Google and in AI answers, and will the page help them when they arrive?". Checks whether pages can be indexed, whether each real need has one good page, titles and descriptions in customers' words, answer-first content, honest structured data and links, with proof for each, then says how to measure a change fairly. Also lists popular SEO advice to ignore. Use it when the user asks about SEO, ranking, Google visibility, keywords, schema markup, AI answers or search traffic for a website they own. It never promises a ranking. Not for paid ads, and not for making pages in bulk.
---

# Search ready

Help the right person find the right page, and make that page worth finding.

It started from a reel that promised "rank on Google under 60 seconds" with Claude. Much of its method is sound: start from real searches, sort them by need, use one page template, review every change, measure later. Some of it is not. `checklist.md` has both, with sources read in December 2026 and January 2027. Google changes these rules often, so open the linked page before you rely on a detail.

## Who decides

1. **The user**, on what the business offers and what is true.
2. **Google's published rules**, on what gets a site demoted or removed.
3. **The project's** routes, templates, content rules and design system.
4. **This skill.**

## Rules

- **Review first, change nothing.** Fix only what the user picks.
- **No promises.** Never say a change will rank, or how fast. Google says indexing and serving aren't guaranteed, and that changes can take from a few hours to several months to show.
- **Never invent facts** for a page: no prices, reviews, ratings, addresses or opening hours the user hasn't given. Leave a marked gap.
- **No bulk pages.** Don't make one page per wording or per town. Merge before you add.
- **The user does every sign-in and payment.** Never ask for a password or a card number. If a browser assistant works in an account that holds a card, suggest a separate browser profile with nothing else signed in.
- **Every edit gets read by a person** before it goes live, titles, descriptions and schema included. Show a before and after for each.
- **Proof or "not checked".** You can't see Search Console or Google's index from the code. Say where the user can look.

## Steps

1. **Learn the business.** In five lines: what it does, for whom, where, in which languages, and what a good visit leads to.
2. **Write down the starting line** before any change: date, pages indexed, clicks, impressions, top searches, enquiries. Without it nobody can say later whether the work helped.
3. **Collect real searches**, best first: Search Console, the site's own search, customers' messages and calls, then a keyword tool set to the user's country and language.
4. **Map them.** Three columns: the search, the need behind it, the page that answers it or "no page yet". Most sites need fewer pages than searches by a long way.
5. **Go through `checklist.md`** in order. Things that stop a page from being found come before wording.
6. **Report, and ask which to fix.**
7. **Fix in small batches**, with the date noted. Leave some similar pages alone to compare with.
8. **Look again** after four weeks or more, over the same length of time before and after.

## Report

One sentence first: can people find it, and what is the biggest thing in the way. Then the table, worst first, at most seven rows.

| Level | Page | What | Proof | Fix |
|---|---|---|---|---|
| Blocked | every page | The live site still tells search engines to stay away | `<meta name="robots" content="noindex">` in the built HTML of `/` | Remove it for production only, then ask Google to index the home page |

- **Blocked**: the page can't appear at all.
- **Misleading**: the page or its schema says something untrue. Fix before anything cosmetic.
- **Missed**: people search for it and no page answers.
- **Better**: clearer title, answer or link.

Then three short lists: **Good already**, **Ignore** (advice the user may have heard that isn't worth doing) and **Not checked** (and where to look).

Don't give an SEO score.
