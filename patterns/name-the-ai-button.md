---
name: Say what the AI button does
slug: name-the-ai-button
category: ai-tells
sources: https://nngroup.com/articles/ai-sparkles-icon-problem/ https://design.google/library/ai-sparkle-icon-research-pozos-schmidt
idea: Write the result on the button ("Make it shorter"), show the change as a suggestion, and keep the person's own text one tap away.
use: Writing help, summaries, image tools, search answers: any AI feature inside a product.
avoid: A lone sparkle, and a chat box where one clear button would do.
timing: Instant swap; the note says what happened
a11y: The sparkle is decoration (aria-hidden), the words are the name. After a change, focus moves to the new text and a status message says what to do.
port: Keep the original until the person accepts. Say that AI made the change where the change is. Handle slow and failed answers like any other server call. The answers in the demo are canned.
---

Code: `skills/ui-craft/code/name-the-ai-button.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('name-the-ai-button', ...)`. Press a star in Before, then use the buttons in After.
Related: [Descriptive button text](descriptive-buttons.md), [Undo, don't confirm](undo-not-confirm.md), [One icon family](one-icon-family.md), [Typing indicator](typing.md).

## Why it reads as AI-made

Sparkles on everything is a tell inside products. In an NN/g test with 107 people, nobody linked the icon to AI; they guessed favourites, effects or something new. Google's later research with about 2,000 people in eight countries found that people do recognise it as AI in Google's products, but that it doesn't tell them what will happen, or whether to trust the result.

So keep the star if you like it. It can't replace the words.

## Do

- Name the result, not the technology.
- Show old and new, or offer the old one back.
- Say "Read it before you send it" where a mistake would matter.

## Don't

- Don't use three identical stars.
- Don't replace someone's text without a way back.

## How sure is this

The two studies disagree on recognition because they were done at different times and in different products. Both agree that the icon alone doesn't explain the action. The design, the words and the code here are our own.

## Sources

- NN/g, The proliferation and problem of the sparkles icon: https://nngroup.com/articles/ai-sparkles-icon-problem/
- Google Design, All that sparkles is AI: https://design.google/library/ai-sparkle-icon-research-pozos-schmidt
