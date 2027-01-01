# The 30 checks

Read with `SKILL.md`. Each has a way to test it, what to decide instead, how strong the evidence is, and the ui-craft pattern with a working example.

**Evidence.** *Measured*: counted in a study or test (see Sources). *Widely listed*: several independent lists name it, nobody measured the effect. *Judgement*: ours or one author's. A tell is a reason to look, not a fault.

## Words and claims

### 1. Headline fits any company

- **Test:** Put a competitor's name above it. In one test four of five AI builders wrote the same headline.
- **Decide:** A thing you do, for whom, with one detail.
- **Evidence:** measured, small test
- **Pattern:** `swap-test`

### 2. Sentences with no fact

- **Test:** Delete adjectives and see what is left. Watch for "elevate", "seamless", "not just X, but Y" and groups of three.
- **Decide:** What happens, for whom, when.
- **Evidence:** widely listed
- **Pattern:** `plain-copy`

### 3. Invented numbers, quotes or logos

- **Test:** Ask of each: who counted, when, where is it written? Fix this first. In the US, reviews by people who don't exist are banned.
- **Decide:** Small true numbers with a source, or none.
- **Evidence:** measured; a legal risk too
- **Pattern:** `proof-you-can-check`

### 4. Text that explains other text

- **Test:** Tiny label, heading, sentence and field label that say the same thing.
- **Decide:** Delete the label where the value explains itself. Never on form fields.
- **Evidence:** measured (32% fewer signs)
- **Pattern:** `cut-the-labels`

### 5. Vague AI buttons

- **Test:** A sparkle with no words.
- **Decide:** Name the result, keep the old text, say that AI did it.
- **Evidence:** measured (two studies)
- **Pattern:** `name-the-ai-button`

### 6. Pushy yes, hidden no

- **Test:** Countdowns, pre-ticked boxes, guilt, tiny "no", no way back. Check what the assistant added unasked.
- **Decide:** Equal answers in plain words, and an undo.
- **Evidence:** measured (55.8% of 1,080 parts)
- **Pattern:** `honest-no`

## Layout

### 7. The skeleton: badge, centred line, two buttons, three cards

- **Test:** Cover the colours. Could this be any product?
- **Decide:** Make what people came for the largest thing.
- **Evidence:** widely listed; a row of stats on 29% and a badge on 23% of 1,100 pages
- **Pattern:** `second-default`

### 8. Three promise cards with icons

- **Test:** Fast, Simple, Secure.
- **Decide:** One small working piece of the product.
- **Evidence:** widely listed
- **Pattern:** `show-it-working`

### 9. Boxes in boxes

- **Test:** Count the frames around one line of text. More than two?
- **Decide:** Space and type; a box only for what can be picked up.
- **Evidence:** widely listed
- **Pattern:** `unbox-it`

### 10. Four equal numbers on top of a dashboard

- **Test:** Does any of them tell someone to act?
- **Decide:** What needs this person, each with its action.
- **Evidence:** widely listed
- **Pattern:** `needs-you-first`

### 11. Charts nobody asked for

- **Test:** Which question does it answer? What would someone do differently?
- **Decide:** Question above, answer below, limit marked.
- **Evidence:** widely listed
- **Pattern:** `chart-with-a-question`

### 12. Desktop layout squeezed onto a phone

- **Test:** Main action out of thumb reach, tables cut off, tiny targets.
- **Decide:** Main action at the bottom, tables as cards.
- **Evidence:** judgement
- **Pattern:** `sticky-primary-action`, `mobile-tables`

## Look

### 13. A palette with no origin

- **Test:** Ask where each colour comes from. Cream with terracotta and black with one acid colour are the new defaults.
- **Decide:** Colours from the subject's materials.
- **Evidence:** widely listed; purple itself now on only 3% of tested pages
- **Pattern:** `colour-from-the-subject`

### 14. Stripes, dots and chips that mean nothing

- **Test:** Turn the page grey. Can you still find the urgent row?
- **Decide:** One colour for one meaning, with the word.
- **Evidence:** widely listed (one designer calls the stripe almost as reliable a sign as em dashes)
- **Pattern:** `colour-with-a-job`

### 15. An untouched component kit, or random corners and gaps

- **Test:** Compare a button and a card with the kit's own website. Read the corner and gap values from the page.
- **Decide:** Restyle button, input, card, chip and sheet with the project's tokens. Three corner sizes, one spacing step.
- **Evidence:** widely listed
- **Pattern:** `three-radii`

### 16. Emoji or mixed icon sets

- **Test:** Does the icon follow the text colour and the selected state?
- **Decide:** One set, one grid, one line.
- **Evidence:** widely listed
- **Pattern:** `one-icon-family`

### 17. The likeliest font, or a serif word in italics

- **Test:** Was the font chosen, and for what?
- **Decide:** One family used with conviction, or two that are clearly different.
- **Evidence:** widely listed; two fonts mixed in the headline on 20% of 1,100 pages
- **Pattern:** `monumental-type`, `balanced-headlines`

### 18. Text that is hard to read

- **Test:** Check computed contrast for grey text, buttons and dark mode, hover included.
- **Decide:** 4.5:1 for text, checked by a script on every build.
- **Evidence:** measured (90 of 90 sites had contrast failures)
- **Pattern:** `contrast-every-state`

### 19. Glow, glass and gradients as decoration

- **Test:** What does the effect tell people?
- **Decide:** Depth from one light source, or none.
- **Evidence:** widely listed; gradients on 19% of 1,100 pages
- **Pattern:** `layered-shadows`, `studio-light-shadow`

### 20. The stock soft UI recipe

- **Test:** Grey raised shapes everywhere, shadow as the only sign.
- **Decide:** Tint the surface, few raised things, visible edges.
- **Evidence:** judgement
- **Pattern:** `one-surface-theme`, `visible-soft-edges`

## Behaviour

### 21. Only the good day exists

- **Test:** Ask to see it empty, loading, partly loaded, failed and without access. Partly loaded without a warning is the worst one.
- **Decide:** Five states for every screen that loads.
- **Evidence:** widely listed
- **Pattern:** `five-states`

### 22. John Doe data

- **Test:** Try a 40-letter name, a missing email, zero, a minus, ten digits.
- **Decide:** Ugly test data in every preview.
- **Evidence:** judgement
- **Pattern:** `ugly-data`

### 23. Lost words after an error

- **Test:** Switch the network off and press Send.
- **Decide:** Keep the text, say why, same button again.
- **Evidence:** judgement
- **Pattern:** `keep-their-words`

### 24. A toast for everything

- **Test:** Is the result already visible on screen?
- **Decide:** Show it on the row. Toasts for undo and background news.
- **Evidence:** judgement
- **Pattern:** `say-it-in-place`

### 25. Everything fades up, or never appears

- **Test:** Load with scripts off and with reduced motion, then print.
- **Decide:** Visible first; motion only shifts it.
- **Evidence:** documented failure
- **Pattern:** `visible-first`

### 26. Motion that has to finish

- **Test:** Tap everything twice, fast.
- **Decide:** Transitions that turn round.
- **Evidence:** judgement
- **Pattern:** `interruptible-motion`

### 27. Actions only on hover

- **Test:** Use it with a thumb.
- **Decide:** Always visible or one tap away, 44px.
- **Evidence:** standard guidance
- **Pattern:** `nothing-behind-hover`

### 28. Buttons that aren't buttons

- **Test:** Do the main task with Tab and Enter only. Scanners miss most of this.
- **Decide:** Native controls.
- **Evidence:** measured (names on 58, keyboard on 22 of 90 sites)
- **Pattern:** `real-buttons`

## Around the page

### 29. The starter's title and icon

- **Test:** Open five pages and read the tabs. Check the 404 page and the page language.
- **Decide:** A title per page, your own icon.
- **Evidence:** judgement
- **Pattern:** `finish-the-tab`

### 30. Blank link previews

- **Test:** Search the head for a relative image address or localhost; send yourself the link.
- **Decide:** Absolute image address, a real picture per page.
- **Evidence:** judgement
- **Pattern:** `link-preview-card`

## What the evidence can't say

- The big test (1,100 pages) covers five page types on four models in December 2026. Models change every few weeks: purple went from the best-known tell to 3% of pages.
- The Reddit count everyone quotes scanned 3.2 million posts, but only 46,971 were about design, and its ranking comes from 3,033 comments. It shows what people complain about, not what puts customers off.
- The Show HN scan reports 5 to 10% false alarms. A human page can have four tells.
- We found no good study showing that visitors leave a site because it looks AI-made. One hosting company's survey of 1,008 US consumers says 58% trust content less once they suspect AI made it; that is what people say, not what they do. The case for fixing these things is that people understand and trust a page that says something, and that some of them can't use it at all today.

## Sources

- daily.dev, 18 design skills on 1,100 pages (Dec 2026): https://daily.dev/blog/how-to-make-website-not-look-ai-generated/
- Accessibility of 90 AI-built websites (arXiv 2611.29822): https://arxiv.org/pdf/2611.29822
- Keyboard access after AI code changes (arXiv 2612.02028): https://arxiv.org/pdf/2612.02028
- Deceptive patterns in generated shop components (arXiv 2502.13499): https://arxiv.org/html/2502.13499v2
- Design homogenization in web vibe coding (arXiv 2603.13036): https://arxiv.org/pdf/2603.13036
- Adrian Krebs, 1,590 Show HN pages: https://adriankrebs.ch/blog/design-slop/
- kopfundstift, one prompt, five builders (German): https://kopfundstift.de/ki-slop/
- Reddit data on tells: https://github.com/JCarterJohnson/vibecoded-design-tells
- DIXI, 2026 data and the swap test: https://www.dixi.agency/blog/why-ai-websites-look-the-same
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- Impeccable, anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
- Atlassian on testing a DESIGN.md: https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice
- DESIGN.md format: https://raw.githubusercontent.com/google-labs-code/design.md/main/docs/spec.md
- FTC rule on fake reviews: https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials
- NN/g on the sparkles icon: https://nngroup.com/articles/ai-sparkles-icon-problem/ and Google Design: https://design.google/library/ai-sparkle-icon-research-pozos-schmidt
