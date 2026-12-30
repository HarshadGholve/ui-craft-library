---
name: Say it plainly
slug: plain-copy
category: ai-tells
sources: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md https://techcrunch.com/2025/11/20/the-best-guide-to-spotting-ai-writing-comes-from-wikipedia/ https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns https://capitalandcompute.net/md/fix-ai-slop-design.md
idea: Take out every word that says nothing; if the sentence disappears, it had no fact in it, so write what happens, for whom and when.
use: Hero text, feature text, onboarding, buttons, empty states, notifications.
avoid: Cutting so far that people have to guess. Short is not the goal, facts are.
timing: Filler shrinks away in 450ms; instant with reduced motion
a11y: The removed words are hidden from screen readers as well. In a real page the words are simply gone.
port: Nothing to port but the habit. Squeezing is a review step: mark filler, delete it, read what is left aloud.
---

Code: `skills/ui-craft/code/plain-copy.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('plain-copy', ...)`. Press the button in Before, then in After.
Related: [The swap test](swap-test.md), [Let the layout talk](cut-the-labels.md), [Descriptive button text](descriptive-buttons.md), [Errors explain the fix](errors-explain-fix.md).

## Why it reads as AI-made

The voice is as recognisable as the look: "Elevate your workflow", "It's not just a tool, it's a journey", three adjectives in a row. Impeccable's checker keeps a list of about 30 such phrases and flags the short-rebuttal shape when it shows up three times. Wikipedia's editors name the same habits: claims of importance, and marketing words that could describe anything.

Anthropic's own design guidance treats copy as design material: plain verbs, the reader's words, one name for one thing (a Publish button gives a "Published" message).

## Do

- Start with a verb and an object: "Send an invoice from your phone."
- Keep the same word through the whole flow.
- Use a number, a time or a place where you have one.

## Don't

- Don't write "not just X, but Y".
- Don't hunt for single banned words. The TechCrunch piece notes that word lists age quickly; look for sentences with no fact.

## How sure is this

Which words count as filler in the demo is marked by hand, by us. The design, the words and the code here are our own.

## Sources

- Anthropic, frontend-design skill: https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/skills/frontend-design/SKILL.md
- TechCrunch on Wikipedia’s guide to signs of AI writing (Nov 2025): https://techcrunch.com/2025/11/20/the-best-guide-to-spotting-ai-writing-comes-from-wikipedia/
- Impeccable (Paul Bakaus), anti-patterns: https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
- Capital & Compute, Fix AI slop tell by tell (Sep 2026): https://capitalandcompute.net/md/fix-ai-slop-design.md
