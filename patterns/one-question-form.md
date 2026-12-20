---
name: One question at a time
slug: one-question-form
category: usability
sources: https://www.instagram.com/reel/Dgr0uSIoVEH/
idea: Replace a long contact form with a short flow that shows one question per screen, answered with big tap choices where possible, with "Step 2 of 3" and a thin bar on top and the personal detail asked last.
use: Enquiry, quote and booking forms on service websites, lead forms on landing pages, and any short form that people mostly fill in on a phone.
avoid: Forms people fill in from documents (tax, insurance) or by experts who want to see everything at once; more than about 5 steps; questions you could skip. Splitting a 12-field form into 12 screens is still 12 questions.
timing: Each new question slides in 14px and fades over 260ms with an ease-out (from the left when going back); the bar fills in 450ms. Fade only for reduced motion.
refs: https://design-system.service.gov.uk/patterns/question-pages https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/ https://baymard.com/blog/checkout-flow-average-form-fields
a11y: Each step is a fieldset whose legend is the question, and focus moves to that legend when the step changes, so a screen reader reads the new question. "Step 2 of 3" is a polite live region and the bar is a progressbar. Choices are real buttons with aria-pressed, so going back shows the earlier answer. A Back button sits at the top, the browser Back must work in a real multi-page version, and errors name the fix.
port: Port only the After state: drop the data-demo switch, the long Before form and the Start again button. Keep every answer when people go back. Send the answers in one request at the end, or save them as people go if the flow is long. The project's own tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/one-question-form.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('one-question-form', ...)`. Tap a choice to move on, use Back to change it, then try Before for the six-box form.
Related: [Ask the easy questions first](easy-questions-first.md) for the order, [Step progress](step-progress.md) for the bar, [Instant lead alert](instant-lead-alert.md) for what happens after Send, [Enquiry on every page](enquiry-on-every-page.md) for where it lives, [Mark optional fields](mark-optional.md) for cutting fields.

## What the reel shows

heyyaliweb (Ali Raza), Dec 8 2026. A "Contact Us" page with six boxes (name, email, phone, company, budget, message) is tagged "left at box 2 of 6, never sent": on a phone, people start and give up. The replacement is a card titled "One question at a time": STEP 1 OF 3 with a short bar, "What do you need?" with three tap choices (Website, Online store, Redesign), then "How big is the project?" (Small, Medium, Large) with an "Almost done!" badge, then "What's your WhatsApp number?". The reel ends on a bar chart of the same visitors with many more enquiries; it gives no numbers or source, so treat that as a claim, not a result.

## What the research says

- GOV.UK Design System, Question pages: start with one question per page, and make the question the page heading (the legend or label), so it is read once. Always include a Back link and keep the browser Back working. Test without a progress indicator first, improve the order, type and number of questions, and only then add a simple "Question 3 of 9" style indicator if people still need it.
- GOV.UK design notes, "One thing per page" (Tim Paul, 2015): low-confidence users find these forms easier, they work well on phones, and they handle errors, branching and saving progress better. In the comments he warns that the technique should not hide the fact that you ask too many questions.
- Baymard (checkout research, 2024): the average checkout asks 11.3 form fields, while most sites need about 8. Cutting fields comes before any layout trick.

## Do

- Use tap choices for anything with a short, known set of answers; type only what must be typed.
- Move focus to each new question and announce the step.
- Keep answers when people go back, and show which choice they picked.
- Count the steps honestly; only show a total you can keep right.

## Don't

- Don't auto-advance on a radio button: arrow keys change radios, so keyboard users would skip steps. Use buttons, or radios plus a Continue button.
- Don't hide a long form behind one-question screens.
- Don't ask for the phone number or email on the first screen.

## Sources

- Reel: heyyaliweb (Ali Raza), "Delete your Contact Us page", Dec 8 2026, https://www.instagram.com/reel/Dgr0uSIoVEH/
- GOV.UK Design System, Question pages: https://design-system.service.gov.uk/patterns/question-pages
- GOV.UK design notes, One thing per page: https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/
- Baymard Institute, checkout form fields: https://baymard.com/blog/checkout-flow-average-form-fields
