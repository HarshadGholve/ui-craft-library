---
name: Autosave status
slug: autosave-status
category: business
sources: https://primer.style/ui-patterns/saving https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
refs: https://design.va.gov/components/form/autosave
idea: A form that saves by itself shows one quiet status line in place: Saving…, Saved at 14:32, or Couldn't save, retrying (with Retry now). No toast.
use: Long forms and drafts that save on change: invoice drafts, notes, project details.
avoid: Toasts that vanish before anyone reads them, a Saved that shows before the server confirms, and autosave for changes that affect other people or can't be undone (use an explicit Save there).
timing: Save 800ms after typing stops; the status text fades in over 150ms; retry every 3s while it fails
a11y: The status line is role=status, so screen readers hear Saved and Couldn't save without losing focus; only state changes are written to it, not every keystroke; each state has an icon and words, never colour alone.
port: Port only the After state: drop the data-demo switch, the toast and the Simulate checkbox. Keep a local copy of unsent edits, warn before leaving the page while a save is pending, use the app's own clock format, and back off between retries. The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/autosave-status.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/business.js`, block `ui('autosave-status', ...)`. Type in a field, then tick Simulate no connection and type again.

## What the research says
- GitHub's Primer says it should always be obvious whether a change saved, and warns that a saved mark can be mistaken for a validation result, so word it plainly ("Saved at 14:32", not a lone tick). For feedback that stays on the page, it prefers an inline message over a toast, and it avoids toasts on github.com because of their accessibility problems.
- Primer also keeps explicit Save as the default for forms; automatic saving suits changes people expect to take effect at once. Pick one model per form.
- WCAG 2.2 counts "saving", "saved" and "couldn't save" as status messages: they must reach screen reader users without taking focus.
- The US VA design system shows the save time in its autosave message and says it saves on every change; it does not cover failures, so the error state here (retry plus keep the text) is our own reading.

## Do
- Keep the status in one fixed place near the form title.
- Say what happens next on failure ("Retrying…") and offer Retry now.
- Keep the user's text on screen and in local storage until the server has it.

## Don't
- Don't flash "Saved!" toasts for every keystroke or hide errors in a toast that disappears.
- Don't say Saved before the server confirms.
- Don't mix autosave and Save buttons in one form.

## Sources
- GitHub Primer, Saving: https://primer.style/ui-patterns/saving
- W3C, Understanding SC 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- VA.gov Design System, Autosave: https://design.va.gov/components/form/autosave

Related: [Offline queue](offline-queue.md), [Toast stack](toast-stack.md) for messages that really are passing news, [Doherty threshold](doherty-threshold.md). [Keep what they typed](keep-their-words.md).
