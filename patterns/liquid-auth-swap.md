---
name: Liquid login swap
slug: liquid-auth-swap
category: signature
sources: https://www.instagram.com/reel/Dg2AmUnT5aA/
idea: A colour panel flows across the card with a bowed liquid edge.
use: Sign-in and sign-up pages that carry the brand.
avoid: Internal tools opened all day.
timing: 900ms, rows staggered
a11y: Real inputs with labels (visually hidden in the demo) and headings for each form; the form under the panel is inert and focus moves to the revealed form.
port: The demo is a 440x190 thumbnail: scale the card up for a real page (about 880x520, 44px inputs and buttons) and keep the 900ms timing. Under about 720px wide, drop the panel and show one form at a time with a plain "Create account" or "Sign in" link, keeping the other form inert. Replace the demo onsubmit with your auth call.
---

Code: `skills/ui-craft/code/liquid-auth-swap.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('liquid-auth-swap', ...)`
