---
name: Readable line length
slug: readable-line-length
category: usability
sources: https://www.instagram.com/reel/DgWIRkYtR2T/
idea: Body text stops at about 60 to 75 characters per line, with roomy line height.
use: Articles, docs, policies, product descriptions, long help text.
avoid: Squeezing tables, code or headlines to the same width.
timing: Width eases over 450ms (demo only)
a11y: Use relative units (ch, rem) so the measure holds when people zoom or enlarge text.
port: Only the .tx rule is the pattern: max-width about 60 to 65ch and line-height 1.5 to 1.7. The page thumbnail, the scale transform and the character meter are demo only.
---

Code: `skills/ui-craft/code/readable-line-length.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('readable-line-length', ...)`

