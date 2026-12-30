---
name: Real buttons
slug: real-buttons
category: ai-tells
sources: https://arxiv.org/pdf/2612.02028 https://arxiv.org/pdf/2611.29822 https://faculty.washington.edu/wobbrock/pubs/assets-26.04.pdf
idea: Build controls from the browser's own button, input, select and link, and test the main task with the Tab key alone.
use: Everything people press, tick, choose or type in.
avoid: Rebuilding a native control for looks. Style the real one first.
timing: Focus ring is instant
a11y: Native controls bring focus, Enter and Space, a name and a role. The ring is 3px with a 3px gap and shows for the keyboard only.
port: Use button type="button" for actions, a for places, label around or for every input. Add one automated test that finishes the main task with keys only. The "Press Tab" button is the test.
---

Code: `skills/ui-craft/code/real-buttons.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/ai-tells.js`, block `ui('real-buttons', ...)`. Press Tab for me, in both states. Your own Tab key works too.
Related: [Visible keyboard focus](visible-focus.md), [Contrast in every state](contrast-every-state.md), [Checkbox draw](checkbox.md), [Toggle](toggle.md).

## Why it reads as AI-made

Before and After look the same, and that is the trouble. A styled span is not a button: Tab skips it and Enter does nothing.

Accessible name and role problems were found on 58 of 90 AI-built websites in one study, and keyboard problems on 22. A second study planted 14 barriers in real public forms: linters, a security scan and the projects' own tests caught none, and an accessibility scanner caught one. Only a run with real key presses found the keyboard ones. The same study has good news: in 91 merged changes written by AI agents, none broke the keyboard.

## Do

- Put the mouse away and buy something.
- Ask for native elements by name in the prompt.
- Re-run the main task after an accessibility fix. In the first study a general fix-it skill lowered the score for working features from 97 to 78 out of 100.

## Don't

- Don't add role="button" to a div when a button would do.
- Don't trust a perfect scanner score.

## How sure is this

Two of the three sources are preprints from the last two months. Form components from most current models do well on their own (ASSETS 2026); trouble starts when they are restyled and combined. The design, the words and the code here are our own.

## Sources

- AI Coding Agents and Web Accessibility: Keyboard and Screen-Reader Access to Public-Benefit Forms (arXiv 2612.02028, Dec 2026): https://arxiv.org/pdf/2612.02028
- Can Vibe Coding Produce Accessible Websites? (arXiv 2611.29822, Nov 2026): https://arxiv.org/pdf/2611.29822
- Prompt and Circumstance: accessibility in LLM-generated form components (ASSETS 2026): https://faculty.washington.edu/wobbrock/pubs/assets-26.04.pdf
