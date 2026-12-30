---
name: Keep what they typed
slug: keep-their-words
category: ai-tells
sources: https://blog.vibecoder.me/empty-states-loading-states-error-states https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
idea: When sending fails, keep every word in place, say what went wrong and that nothing is lost, and let the same button try again.
use: Messages, reviews, reports, applications, long forms.
avoid: Passwords and card numbers. Never store those as a draft.
timing: Instant; no motion needed
a11y: The message is a status region linked to the field. The button uses aria-disabled while sending, so focus stays where it was.
port: Save the draft on the device as they type, clear it only after the server says yes, and tell them when it is only on this device. Send a key with the message so a second try can't post it twice (see Pay once). The failing server is pretend.
---

Code: `skills/ui-craft/code/keep-their-words.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('keep-their-words', ...)`. Press Send twice in both states.
Related: [Autosave status](autosave-status.md), [Offline queue](offline-queue.md), [Errors explain the fix](errors-explain-fix.md), [Time limit, then a way on](timeout-retry.md), [Pay once](pay-once.md).

## Why it reads as AI-made

In quickly built forms the submit handler clears the fields and then waits for the answer. It works in every demo, because in a demo the network never fails. For the person it means writing the same text twice, or not at all.

## Do

- Say three things: not sent, why, and that the text is safe.
- Change the button to "Send again".
- Test with the network switched off.

## Don't

- Don't clear before success.
- Don't say only "Something went wrong".

## How sure is this

Common sense with a short source list. The Vibecoder guide covers the message; keeping the draft is our addition. The design, the words and the code here are our own.

## Sources

- Vibecoder, Empty, loading and error states: https://blog.vibecoder.me/empty-states-loading-states-error-states
- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
