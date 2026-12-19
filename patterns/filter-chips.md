---
name: Filter chips
slug: filter-chips
category: business
sources: https://baymard.com/blog/how-to-design-applied-filters https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
idea: Every applied filter shows as a removable chip above the list, with a live result count and Clear all, so people always see why the list looks the way it does.
use: Any filtered list or table: invoices, clients, projects, payments, audit logs.
avoid: A bare "Filters (3)" count with the filters themselves hidden in a panel, and hidden auto-applied filters (show those as chips too).
timing: A new chip fades and grows in 180ms; rows fade in 150ms; removing a chip is instant
a11y: Each chip is a real button named "Remove filter: Status Unpaid" (the visible text is part of the name); the result count sits in a polite live region; after a chip is removed, focus moves to the next chip, or to Add filter when none are left.
port: Port only the After state: drop the data-demo switch and the .before rules. Keep the applied filters in the URL query (for example ?status=unpaid&client=sharma) so reload, Back and a shared link keep them. Filters of the same type are OR, different types are AND. The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/filter-chips.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/business.js`, block `ui('filter-chips', ...)`. Pick from Add filter, remove chips, try Before to see the same list with no clue why it is short.

## What the research says
- Baymard's e-commerce testing found that a list of applied filters gives three things at once: proof the filter worked, a quick way to undo it, and context for the results. About 28% of the sites they benchmarked had no such overview.
- Each applied filter should be removable right where it is shown, without reopening the filter panel, and there should be a Clear all.
- A count alone ("Filter (3)") tested poorly: people still have to open the panel to see what is on. A count is fine as a second cue next to the chips.
- Show the filter type ("Status", "Client") in quieter text when the value alone could be ambiguous, such as a number or a size.
- On phones, keep the chips on one scrolling line or show a row or two with a "See all" button, and make it obvious there are more (fade the cut edge).
- WCAG 2.2 counts a line like "4 of 12 invoices" as a status message: it must be announced without moving focus.

## Do
- Put the chips right above the list they change, with the count and Clear all on the same band.
- Name every chip button with the action and the filter ("Remove filter: Client Sharma Solar").
- Keep filters in the URL so they survive reload, Back and sharing.
- When nothing matches, say so in the list and offer to remove a filter (see Empty state that teaches).

## Don't
- Don't leave filters on with no sign of them, especially ones set by the app or carried over from a link.
- Don't make people reopen a dialog just to remove one filter.
- Don't rely on colour to show a chip is active; the chip itself is the sign.

## Sources
- Baymard Institute, "How to design applied filters": https://baymard.com/blog/how-to-design-applied-filters
- W3C, Understanding SC 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

Related: [Empty state that teaches](teaching-empty-state.md), [Masked scroll edges](masked-scroll-edges.md) for a single scrolling row of chips on phones, [Undo, don't confirm](undo-not-confirm.md) for Clear all on big filter sets, [Tabular numbers](tabular-numbers.md) for the count.
