---
name: An honest no
slug: honest-no
category: ai-tells
sources: https://arxiv.org/html/2502.13499v2 https://www.deceptive.design/types/confirmshaming
idea: Give yes and no the same size and plain words, tick nothing in advance, invent no hurry, and offer a way back.
use: Upsells, cookie and notification asks, subscriptions, cancelling, deleting an account.
avoid: Two equal buttons where one choice destroys something. There, make the safe one stronger.
timing: Instant
a11y: After a choice, focus moves to the new heading. "No thanks" has the same target size and contrast as the yes.
port: Port the After card. Then check the flow, not only the card: is leaving as short as joining? Say it in the prompt: "no countdowns, no pre-ticked boxes, no shaming, same weight for no".
---

Code: `skills/ui-craft/code/honest-no.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('honest-no', ...)`. Try to say no in Before.
Related: [Undo, don't confirm](undo-not-confirm.md), [Separate destructive actions](separate-destructive.md), [Choice overload](choice-overload.md), [Proof you can check](proof-you-can-check.md).

## Why it reads as AI-made

Models learned shop pages from shop pages. When four models were asked for 1,080 common shop components, 55.8% came back with at least one deceptive pattern, without being asked for one. Every deal banner had one, and so did 82% of the cancel-membership screens. Telling the model to serve business goals raised the rate to 68%.

So this is a tell you may not see, because you didn't ask for it. Read what came back.

## Do

- Read the small button aloud. Would you say it to a customer at the counter?
- Take one no as an answer.
- Put the price and "once" or "every month" next to the button.

## Don't

- Don't restart a countdown.
- Don't write a no that insults the person.

## How sure is this

The study used models from 2025 and shop components only. The design, the words and the code here are our own.

## Sources

- Hidden Darkness in LLM-Generated Designs (arXiv 2502.13499): https://arxiv.org/html/2502.13499v2
- Deceptive Patterns, confirmshaming: https://www.deceptive.design/types/confirmshaming
