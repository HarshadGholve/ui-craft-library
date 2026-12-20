---
name: Opt-in UI sound
slug: opt-in-ui-sound
category: feedback
sources: https://www.instagram.com/p/Dg-dNYWFALa/
idea: Tiny sounds made in the browser (a click, a rising two-note done, a falling error) that stay off until the person turns them on, and only repeat what the screen already shows.
use: Playful products, creative tools, games, and one signature moment such as a lamp switch or a toggle.
avoid: Business tools used all day, shared offices, sound as the only signal, sound on page load, background music.
timing: 30 to 150ms per sound, peak gain about 0.3 or less
refs: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices https://www.w3.org/WAI/WCAG21/Understanding/audio-control.html https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-sound
a11y: Off by default behind a labelled switch (role="switch", aria-checked) with a volume control. Every sound has a visual twin, so deaf and muted users miss nothing. Nothing longer than 3 seconds plays by itself (WCAG 1.4.2). Remember the choice.
port: Copy the switch and the play functions. Create the AudioContext inside the click that turns sound on (browsers block it otherwise). Save the choice in localStorage. Keep each sound under about 150ms and quiet; test on laptop speakers and headphones.
---

Code: `skills/ui-craft/code/opt-in-ui-sound.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/feedback.js`, block `ui('opt-in-ui-sound', ...)`
Related: [Pull-cord lamp sign-in](pull-cord-lamp.md), [Exaggerated feedback](exaggerated-feedback.md).

## What the research says

The post's caption promises procedural audio and its video shows a Sound toggle next to the lamp controls; the code slides don't include the audio, so this card is built from the research. Procedural means the sound is made in code, so there are no files to load: a few milliseconds of fading noise through a band-pass filter makes a click, and two short sine or triangle notes make a done or error cue.

MDN's Web Audio guide: browsers only start audio from a user action, so create or resume the AudioContext inside a click, and give people mute and volume controls, using role="switch" for an on/off button. WCAG 1.4.2 Audio Control: audio that plays by itself for more than 3 seconds needs a way to stop it or turn it down, because sound distracts some people and gets in the way of screen readers. Microsoft's Windows UX guidelines on sound: use sound with restraint ("when in doubt, don't use sound"), never as the only way to communicate, keep each sound under a second, and don't attach sounds to frequent events by default, so people never have to switch off an annoying first experience. (That guide was written for Windows 7, but the principles carry over.)

## Do

- Start with sound off and let the person opt in.
- Make each sound match its meaning: rising for done, falling for error, a short tick for a tap.
- Pair every sound with a visual change.

## Don't

- Don't play anything on load or on hover.
- Don't give every button a sound; keep it for a few meaningful moments.
- Don't use sound to carry information that is not also on screen.

## Sources

- Post: code_and_craft.dev, "Login Page Part #11" (Sound toggle and caption only), Dec 15 2026, https://www.instagram.com/p/Dg-dNYWFALa/
- MDN: Web Audio API best practices: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- W3C: Understanding Success Criterion 1.4.2 Audio Control: https://www.w3.org/WAI/WCAG21/Understanding/audio-control.html
- Microsoft: Windows UX guidelines, Sound: https://learn.microsoft.com/en-us/windows/win32/uxguide/vis-sound
