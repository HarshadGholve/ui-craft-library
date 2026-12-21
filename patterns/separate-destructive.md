---
name: Separate destructive actions
slug: separate-destructive
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: Delete sits apart from Save, looks different, and asks for a second tap before it runs.
use: Edit screens, settings, anything with Save and Delete together.
avoid: A full modal for small, undoable deletes; offer Undo instead.
timing: Confirm window 3s, shown as a shrinking line
a11y: Announce the confirm step and the result in a status region; the second tap must be a deliberate press of the same button, not a timer.
port: Port only the After state: drop the data-demo switch and the .before rules and branch. If the delete can be undone, prefer a single tap plus an Undo toast.
---

Code: `skills/ui-craft/code/separate-destructive.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('separate-destructive', ...)`
Related: [Trash lid](trash.md), [Fitts's law](fitts-law.md), [Undo, don't confirm](undo-not-confirm.md) for deletes you can reverse, [Descriptive button text](descriptive-buttons.md), [Hold to confirm](hold-to-confirm.md).
