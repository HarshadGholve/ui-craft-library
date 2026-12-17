---
name: Parkinson's law (shrink the task)
slug: parkinsons-law
category: principles
sources: https://www.instagram.com/reel/Del7XTgsuwI/
origin: C. Northcote Parkinson, a satirical essay in The Economist, 1955: work expands so as to fill the time available for its completion
refs: https://lawsofux.com/parkinsons-law/ https://baymard.com/research-articles/automatic-address-lookup https://www.w3.org/WAI/WCAG21/Understanding/identify-input-purpose
idea: A task swells to fill the time and effort it is given. Ask for less and fill in what you already know, so every saved key is time the task can't take.
use: Address, sign-up and checkout forms, anywhere one answer can fill several fields (postcode to city, card number to card type, email to name).
avoid: Making people type what the system can look up, and hiding the fields after a lookup so they can't fix a wrong match.
timing: Look up as soon as the code is complete, with no extra button press needed, and show the result in well under a second.
a11y: Set autocomplete tokens (postal-code, address-line1, address-level2) so browsers and assistive tech can fill fields, as WCAG 1.3.5 asks. Keep every filled field visible, labelled and editable, and announce the lookup result in a status message.
port: The postcode table in the demo stands in for a real postal lookup service.
---

Code: `skills/ui-craft/code/parkinsons-law.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('parkinsons-law', ...)`. Both counters count real key presses; the sample PIN codes are 110001 and 400001.

## What the research says
- Parkinson's law began as a joke about growing government offices, not a lab finding. UX borrows it as a reminder to keep a task's real effort close to, or below, what people expect (Laws of UX).
- Baymard (Scott, 2023) found that 9% of typed addresses had typos, that full address autosuggest performed best, and that 55% of sites still had no automatic lookup. People who can't find their address must still be able to type it: always show the normal fields too.

## Do
- Ask first for the one field that unlocks the rest, then fill the others and let people check them.
- Use browser autofill tokens on every address field.
- Tolerate small typos in the lookup and rank results by what is nearby.

## Don't
- Don't lock filled fields or hide them behind the lookup.
- Don't add a timer or "hurry" message to make a task faster; take work away instead.

## Sources
- Reel: motion_ui_interface, "UX laws in action, part 4" (typing it all 30 keys vs postcode lookup 7 keys).
- Parkinson, C. N. (1955). Parkinson's Law. The Economist.
- Scott, E. (2023). Provide a Fully Automatic Address Lookup Feature. Baymard Institute. W3C, Understanding SC 1.3.5 Identify Input Purpose.

Related: [Postel's law](postel-law.md), [Doherty threshold](doherty-threshold.md)
