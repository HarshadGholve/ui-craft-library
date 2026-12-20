---
name: Enquiry on every page
slug: enquiry-on-every-page
category: editorial
sources: https://www.instagram.com/reel/Dgr0uSIoVEH/
refs: https://www.w3.org/WAI/WCAG22/Techniques/general/G220
idea: Put the first question of the enquiry at the end of every page, in the same place, so a tap there starts the enquiry where people already are instead of sending them to a Contact page.
use: Service, agency and freelancer sites, and portfolios, where the point of most pages is to start a conversation.
avoid: Stacking it on top of a pop-up, a chat bubble and a sticky bar; putting it in the middle of reading; more than one copy on a page.
timing: When a choice is tapped the strip fades in its next question over 240ms
a11y: The block is a section with a heading (the question). Focus moves to the next question after a tap. Keep a Contact link in the same place in the main menu on every page (WCAG 2.2 success criterion 3.2.6, Consistent Help).
port: Port only the After state: drop the data-demo switch and Start again. Build the block once as a component so every page shows the same question in the same place; prefill the full flow with the answer from the tap.
---

Code: `skills/ui-craft/code/enquiry-on-every-page.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('enquiry-on-every-page', ...)`. Switch pages, then tap a choice to start the enquiry in place.
Related: [One question at a time](one-question-form.md), [Banner blindness](banner-blindness.md), [Sticky primary action](sticky-primary-action.md).

## What the reel shows

heyyaliweb (Ali Raza), Dec 8 2026: Home, Services and About each end with the same "What do you need?" block (Website, Store, Redesign), caption "not hidden".

## What the research says

- W3C, WCAG 2.2 Technique G220, "Provide a contact-us link in a consistent location", a sufficient technique for 3.2.6 Consistent Help: the link sits in the same place on every page at the same screen size, so people who need help find it again without searching.
- Make the block look like part of the page, not an ad: people skip things that look like banners (see Banner blindness).

## Do

- Use the same question, the same choices and the same place on every page.
- Let the tap carry into the full flow, so people never answer the first question twice.

## Don't

- Don't remove the Contact link from the menu because the block exists.
- Don't animate the block to get attention.

## Sources

- Reel: heyyaliweb (Ali Raza), Dec 8 2026, https://www.instagram.com/reel/Dgr0uSIoVEH/
- W3C WCAG 2.2 Technique G220: https://www.w3.org/WAI/WCAG22/Techniques/general/G220
