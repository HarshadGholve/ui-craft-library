---
name: Show password rules upfront
slug: password-rules
category: usability
sources: https://www.instagram.com/reel/DgnaAdmC_qd/ https://www.instagram.com/p/Dg-dNYWFALa/
idea: The rules sit under the field from the start and tick off as the person types, so the first try can succeed; a short strength meter adds guidance without adding rules.
use: Sign-up, password change and any field with format rules.
avoid: Rules that only appear in an error after submit, rules hidden in a tooltip, and character-mix rules (one number, one symbol), which NIST now says not to impose.
timing: Tick fills and draws in 250ms per rule; meter segments 250ms
a11y: Tie the list and the strength text to the input with aria-describedby, give each rule a hidden done / not yet text, and put the submit result in a polite live region. The meter's bars are aria-hidden; its words (Strength: good) carry the meaning, not the colour. Offer a Show password button with aria-pressed.
port: Port only the After state: drop the data-demo switch and the generic Before message. Keep the rules in sync with the server's real policy, check the whole password against a large breached list on the server, and replace the demo's toy score with a real estimator such as zxcvbn.
refs: https://pages.nist.gov/800-63-4/sp800-63b.html https://www.usenix.org/conference/usenixsecurity12/technical-sessions/presentation/ur https://dropbox.tech/security/zxcvbn-realistic-password-strength-estimation
---

Code: `skills/ui-craft/code/password-rules.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('password-rules', ...)`
Related: [Errors explain the fix](errors-explain-fix.md), [Checkmark draw](checkmark-draw.md).

## What the research says

NIST SP 800-63B-4 changed the rules this card used to show. Services shall require at least 15 characters when the password is the only factor (8 when it is part of multi-factor sign-in), shall compare the whole password against a blocklist of common and breached passwords and say why one was refused, shall not impose other composition rules such as mixing character types, should allow spaces so people can use phrases, and shall offer guidance that helps people choose a strong password. So the demo now checks length and commonness, not "one number, one symbol".

The meter came from code_and_craft.dev's login post, whose sign-up form shows a three-segment strength bar under the password. Research backs a meter as that guidance: in a study of 2,931 people (Ur et al., USENIX Security 2012), meters led to longer passwords, and only stringent meters made them meaningfully harder to crack, while a meter with no visual bar made people care less about it. Dropbox's zxcvbn post explains why the score should come from a real estimator: rule-based meters assume random characters, miss dictionary words, keyboard runs and swaps like 3 for e, and punish long passphrases that are actually strong.

## Do

- Show the length rule and the "not common" check before the person types.
- Score with a pattern-aware estimator, and use the meter to nudge toward longer phrases.
- Put the strength in words next to the bars.

## Don't

- Don't require digits, symbols or capitals.
- Don't let the meter contradict the rules (a "strong" bar on a password the server will refuse).
- Don't block paste or password managers.

## Sources

- Reel: the original "show rules upfront" tip, https://www.instagram.com/reel/DgnaAdmC_qd/
- Post: code_and_craft.dev, "Login Page Part #11" (strength bar on the sign-up form), Dec 15 2026, https://www.instagram.com/p/Dg-dNYWFALa/
- NIST SP 800-63B-4, password section: https://pages.nist.gov/800-63-4/sp800-63b.html
- Ur et al., How does your password measure up? The effect of strength meters on password creation, USENIX Security 2012: https://www.usenix.org/conference/usenixsecurity12/technical-sessions/presentation/ur
- Dropbox: zxcvbn, realistic password strength estimation: https://dropbox.tech/security/zxcvbn-realistic-password-strength-estimation

