---
name: Text morph
slug: text-morph
category: feedback
sources: https://www.instagram.com/reel/Dhga_iNRW4_/
idea: When a label changes, the letters both versions share slide to their new place and only the different ones fade. "Sign in", "Signing in…" and "Signed in" read as one word changing.
use: A short label that changes state in place: Save to Saved, Follow to Following, Sign in to Signed in, a tab title or a small status.
avoid: Sentences and paragraphs, two labels with almost no letters in common (use a plain crossfade), text that changes many times a second, and numbers (use Number odometer).
timing: Shared letters slide in 320ms, old ones fade in 160ms, new ones start 60ms later
refs: https://github.com/lochie/torph https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter
a11y: Screen readers get the whole word, never the loose letters: the letters are aria-hidden, the button has the real label, and a role="status" region says the result. Keep the button focusable with aria-disabled while it works. Under reduced motion nothing slides: new letters fade in within 150ms.
port: morph(text) is the whole pattern: read where every letter is, swap the text, then animate each kept letter from its old place to its new one (FLIP) and animate the width. It reads positions mid-move, so it can be interrupted. Split Latin text by letter. Split scripts whose letters join or stack, such as Devanagari and Arabic, by word: a letter cut out of a conjunct loses its shape. Letters in separate boxes lose kerning, so for large headlines put the plain text back when the move ends. In React keep the label out of the render tree of this function or use the Torph library (MIT).
---

Code: `skills/ui-craft/code/text-morph.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('text-morph', ...)`
Related: [Send to Sent](send-button.md) and [Button to progress](button-to-progress.md) for the whole button, [Text decode](text-decode.md) for a headline, [Long and Devanagari text](long-localized-text.md), [Icon crossfade](icon-crossfade.md).

## Why it works

A label that is swapped at once makes people read it again. When most letters stay on screen and only move, the eye sees that it is the same button in a new state, and only has to read the part that changed.

The trick is choosing which letters count as the same. The demo finds the longest run of letters both words share, in order. That is why "Sign" never blinks: from "Sign in" to "Signing in…" the four letters stay, the last "in" slides right, and "ing" appears in the gap.

## Do

- Write labels that share a stem: Save, Saving, Saved.
- Let the button's width follow the text in the same time and curve.
- Test the longest language you support. Marathi and Hindi labels are often wider and change by whole words.

## Don't

- Don't run it on text people are reading.
- Don't bounce the letters. They are words first.

## Sources

- Reel: charles.unemployed (Charles Liu), "10 High Craft Transitions AI Won't Do Unless You Ask", Dec 28 2026, https://www.instagram.com/reel/Dhga_iNRW4_/ . Its button goes from "Sign in" to "Signing in…" to "Signed in". No code is shown; the matching and the word-by-word mode are our own.
- Torph, a dependency-free library for this (MIT): https://github.com/lochie/torph . No code was copied from it.
- MDN: Intl.Segmenter, for splitting text in other languages: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter
