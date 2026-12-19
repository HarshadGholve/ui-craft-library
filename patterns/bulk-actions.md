---
name: Bulk actions
slug: bulk-actions
category: business
sources: https://carbondesignsystem.com/components/data-table/usage/ https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/select-all-actions
refs: https://design-system.agriculture.gov.au/patterns/selectable-table-with-batch-actions
idea: Rows get checkboxes, the header checkbox shows all, none or some (indeterminate), and a sticky bar appears with "3 selected" and the actions, plus "Select all 248" to reach past the current page.
use: Tables where people act on many records at once: mark invoices paid, export, assign, archive.
avoid: Per-row buttons as the only way to act on many records, a select-all that silently means only the visible page, and destructive bulk actions that don't state the real scope ("Archive 248 invoices").
timing: The bar rises 6px and fades in over 200ms (a 150ms fade only for reduced motion); selection itself is instant
a11y: Real checkboxes, each named "Select INV-0142"; the header checkbox is named "Select all invoices on this page" and gets el.indeterminate = true when some rows are chosen; the selected count goes to a polite live region; after an action, focus returns to the header checkbox and the result is announced.
port: Port only the After state: drop the data-demo switch and the per-row Mark paid column (Before only). Store "all results" as the query plus excluded ids, never as a list of loaded ids; on success clear the selection, on failure keep it. Keep the bar sticky at the bottom of the table's scroll area. The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/bulk-actions.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/business.js`, block `ui('bulk-actions', ...)`. Tick a few rows, tick them all to see "Select all 248", then Mark paid.

## What the research says
- IBM's Carbon data table: row checkboxes have two states, the header checkbox has three (checked, unchecked, indeterminate). A batch action bar appears once anything is selected and acts on all selected rows; while it is up, single-row actions are switched off. People leave batch mode with Cancel or by unticking everything.
- Shopify's guidance for Polaris index tables says to decide what "all" means first: this page, everything loaded, or every result of the current search. For "every result", keep the query and a list of excluded ids instead of loading every id, and show the total count from the server. Labels should name the scope ("Select all products on this page"), and destructive confirmations should state the real number ("Archive 2,418 active products").
- The same guidance: disable the action button while it runs, clear the selection and confirm on success, keep the selection and offer a retry on failure. Changing the search or filters while "all" is selected should leave that mode or ask.
- The Australian Department of Agriculture design system puts the action bar at the bottom of the table as a sticky bar, ends it with Cancel, and asks that every action in it works on every selectable row.

## Do
- Show the count in the bar ("3 selected", "All 248 selected") and offer "Select all 248" only once the whole page is ticked.
- Let people untick single rows after "Select all 248"; count them as exclusions.
- Keep two or three actions in the bar; put the rest behind a More menu.

## Don't
- Don't make "select all" mean the visible page without saying so.
- Don't leave row menus live while the bar is up; it makes it unclear what an action will hit.
- Don't run a destructive bulk action without naming the number of records.

## Sources
- Carbon Design System, Data table usage: https://carbondesignsystem.com/components/data-table/usage/
- Shopify, Migrate select-all actions from Polaris React: https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/select-all-actions
- Australian Government Agriculture Design System, Selectable table with batch actions: https://design-system.agriculture.gov.au/patterns/selectable-table-with-batch-actions

Related: [Checkbox draw](checkbox.md), [Separate destructive actions](separate-destructive.md), [Undo, don't confirm](undo-not-confirm.md), [Readable tables on mobile](mobile-tables.md).
