---
name: Only the buttons you can use
slug: role-aware-ui
category: production
sources: https://www.instagram.com/reel/DhVvJr-RRra/
idea: What a role can never do is not shown; what it could do under other conditions is shown with the reason and the next step; and the server checks every request again.
use: Any app with roles: owner, manager, accountant, staff, client.
avoid: Hiding a main action people expect to find (say why it is not available), and treating a hidden button as security.
timing: Instant; no motion when the role is known at load
refs: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html https://www.smashingmagazine.com/2024/05/hidden-vs-disabled-ux/
a11y: The unavailable button uses aria-disabled and aria-describedby pointing at the reason, so it can be reached and explained. A role with no actions gets a sentence, not an empty space.
port: Keep one list of who may do what and read it in both places: the server refuses, the screen only follows. Send the allowed actions with the record ("can": ["edit"]), so the screen never guesses. Read the role before the first paint, so buttons do not appear and vanish. Drop the View as switch and the server line.
---

Code: `skills/ui-craft/code/role-aware-ui.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/production.js`, block `ui('role-aware-ui', ...)`. Look at the order as each role. Then press Skip the screen as Buyer.
Related: [Explain disabled buttons](explain-disabled.md) for the reason line, [Separate destructive actions](separate-destructive.md), [Empty state that teaches](teaching-empty-state.md).

## Why it works

The reel shows everyone wearing a crown and says to add roles. Two questions decide each button.

| Can this person ever do it? | Show |
|---|---|
| Yes, now | The button |
| Yes, but not for this record or not yet | The button, unavailable, with the reason and who can help |
| Never | Nothing |

This follows Smashing Magazine's test for hiding or disabling: ask whether the person will ever be able to use the element.

The screen is a courtesy. OWASP is clear that developers must never rely on access checks in the client, that access should be denied by default, and that permission is checked on every request.

## Do

- Offer the way forward: "Ask a manager" beats a dead end.
- Test with each role, and with a direct call to the server.
- Check the record as well as the role. "Is a buyer" is not the same as "may see this order". OWASP prefers rules based on attributes and relationships over roles alone.

## Don't

- Don't show every button and answer with "403 Forbidden".
- Don't send data the role may not see and hide it with CSS.

## Checked

In Chrome at 1280 and 390 px wide, with and without reduced motion: the buttons for all three roles, the reason beside the locked one, and the pretend server refusing a call that skips the screen. Not checked in Safari, Firefox, on a real phone or with a screen reader.

## Sources

- Reel: samajhgaya.tech, "32 prompts to make your vibe-coded app production ready", Dec 2026, https://www.instagram.com/reel/DhVvJr-RRra/ . It names the idea in one line and shows no code; the design, timings and code here are our own.
- OWASP, Authorization cheat sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- Smashing Magazine, Hidden vs. disabled in UX: https://www.smashingmagazine.com/2024/05/hidden-vs-disabled-ux/
