---
name: Long and Devanagari text
slug: long-localized-text
category: business
sources: https://www.w3.org/International/articles/article-text-size/index.en https://www.w3.org/TR/2025/DNOTE-deva-gap-20250214/
refs: https://www.w3.org/TR/deva-lreq/ https://www.w3.org/International/questions/qa-html-language-declarations https://developer.mozilla.org/en-US/docs/Web/CSS/Letter-spacing
idea: Layout that survives translation: buttons and labels size to their text and wrap, Marathi or Hindi text carries lang="mr" or lang="hi", gets a Devanagari font stack and taller lines, and never gets letter-spacing or forced uppercase.
use: Any app with Marathi, Hindi or other translations: buttons, tabs, labels, table headers, status chips.
avoid: Fixed-width buttons and tabs, text in images, letter-spacing or text-transform on Devanagari (spacing splits conjuncts; the script has no case), and tight line heights or fixed heights that cut off matras.
timing: No motion. Switching language is instant.
a11y: Set lang on the html element and on any element whose language differs, so screen readers use the right voice; write each option of a language switch in its own language with its own lang (मराठी has lang="mr").
port: Port only the After state: drop the data-demo switch and the language switch (use the app's own setting). Put the Devanagari font stack 'Noto Sans Devanagari','Nirmala UI','Mangal',system-ui and line-height about 1.6 on :lang(mr), and scope uppercase eyebrows to :lang(en). The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/long-localized-text.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/business.js`, block `ui('long-localized-text', ...)`. Switch between English and मराठी, then try Before.

## What the research says
- W3C's "Text size in translation" (quoting IBM figures): short strings grow the most. Text of up to 10 characters can grow to two or three times its English length; longer text grows about 30 to 70%. Design so text can reflow, and avoid small fixed-width boxes, especially for buttons, tabs and form labels.
- The same article notes that Devanagari, Thai, Arabic and CJK scripts often need more line height than Latin text. The 1.6 used here is our choice for Devanagari UI text; test it with your font.
- W3C's Devanagari gap analysis: browsers insert letter-spacing inside conjuncts and leave a gap at the end of the line, so spaced-out Devanagari looks broken. MDN gives the same warning for connected scripts.
- W3C's Devanagari layout requirements: the script has no case, so uppercase transforms do nothing useful and only fight the design.
- W3C: declare the page language on `html` and mark any passage in another language with `lang`, so it can be styled and processed correctly.

## Do
- Let buttons grow to their text and let button rows wrap.
- Use `:lang(mr)` (and `:lang(hi)`) for the font stack and line height.
- Keep translated strings short and natural; check them with a native speaker.

## Don't
- Don't fix widths or heights on anything that holds text.
- Don't letter-space or uppercase labels in a way that also hits Devanagari.
- Don't abbreviate to make English fit; translations can't follow.

## Sample strings used
Invoice बीजक, Amount due देय रक्कम, Due date देय दिनांक, Record payment पेमेंट नोंदवा, Save draft मसुदा जतन करा, Cancel रद्द करा, Draft saved मसुदा जतन केला, Payment recorded पेमेंट नोंदवले.

## Sources
- W3C Internationalization, Text size in translation: https://www.w3.org/International/articles/article-text-size/index.en
- W3C, Devanagari Gap Analysis (2025): https://www.w3.org/TR/2025/DNOTE-deva-gap-20250214/
- W3C, Devanagari Layout Requirements: https://www.w3.org/TR/deva-lreq/
- W3C Internationalization, Declaring language in HTML: https://www.w3.org/International/questions/qa-html-language-declarations
- MDN, letter-spacing: https://developer.mozilla.org/en-US/docs/Web/CSS/Letter-spacing

Related: [Readable line length](readable-line-length.md), [Descriptive button text](descriptive-buttons.md), [Bigger hit areas](bigger-hit-areas.md).
