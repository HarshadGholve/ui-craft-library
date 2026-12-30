---
name: Exaggerated feedback
slug: exaggerated-feedback
category: motion
sources: https://www.instagram.com/reel/DfphRvFBx54/ https://www.instagram.com/reel/DhjOCpCilnL/
idea: Push the reaction a little further than real life so it is noticed. At a wrong code the field shakes its head, "no", and then empties itself, ready for the next try.
use: Wrong PIN, failed sign-in, invalid field.
avoid: Success states that happen often.
timing: Shake about 440ms, wide first and dying away; then the code clears in 220ms
a11y: Set aria-invalid on the field and tie the message to it with aria-describedby; announce failed sign-in in an aria-live region. The words carry the news, not the shake: under reduced motion only the border and the message change. Keep focus in the field.
port: Use the After figure only: the .bad class with the shake keyframes and the message. Add the class on a failed submit or invalid field and remove it on the next input. Clear only the short code or the password, never the email or user name, and only after the server has said no. The dots here are a picture of a code field: use a real input.
---

Code: `skills/ui-craft/code/exaggerated-feedback.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/motion.js`, block `ui('exaggerated-feedback', ...)`
Related: [Errors explain the fix](errors-explain-fix.md) for what the message should say, [Show password rules upfront](password-rules.md), [Resend code timer](resend-timer.md).
