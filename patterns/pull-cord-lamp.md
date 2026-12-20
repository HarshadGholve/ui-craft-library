---
name: Pull-cord lamp sign-in
slug: pull-cord-lamp
category: signature
sources: https://www.instagram.com/p/Dg-dNYWFALa/
idea: A pendant lamp hangs over the sign-in card; pulling its cord switches on a warm cone of light that falls on the form, and the lamp swings a little as it settles.
use: A brand's own sign-in or welcome page where one memorable moment fits: studios, architecture, interiors, hospitality, creative tools.
avoid: Apps people sign in to many times a day, enterprise and banking logins, any page where the light is the only way to reach or read the form.
timing: Cone and card warm-up 450ms ease; cord dip 320ms; swing a damped spring that settles in about 1.5s
refs: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html https://web.dev/articles/sign-in-form-best-practices
a11y: The cord is a real button with aria-pressed and a label, so Enter and Space pull it. Keep a labelled Light button too, because many people never find a cord. The form must pass contrast with the lamp off; the light only adds warmth. No swing and no dip with reduced motion. Sound starts off behind a switch.
port: Scale the plate to a real sign-in size (about 360px wide, 44px inputs and button, visible labels above the inputs) and keep the lamp above it. The warmth slider and the sound switch are optional; drop them before the Light button. Replace the demo onsubmit with your auth call. On phones keep the lamp small and put the form first in the reading order.
---

Code: `skills/ui-craft/code/pull-cord-lamp.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/signature.js`, block `ui('pull-cord-lamp', ...)`
Related: [Liquid login swap](liquid-auth-swap.md), [Sign in and sign up in one form](auth-mode-switch.md), [Opt-in UI sound](opt-in-ui-sound.md), [Studio light](studio-light-shadow.md), [One hero moment](one-hero-moment.md).

## What the post shows

A 10-slide carousel by code_and_craft.dev ("Login Page Part #11", Atelier Pendant). Slide 2 is a short video: a dark room with an unlit pendant lamp, a cursor pulls the cord, a warm cone of light falls on the sign-in card and the card's edge warms. A small panel in the corner holds a colour temperature slider (3000K), a Lit toggle and a Sound toggle. Slides 3 to 9 show the plain HTML, CSS and JavaScript: the cone is a radial gradient clipped to a trapezoid that fades in when `data-lit` is true, the cord is an SVG group with `role="button"` and `tabindex="0"` that moves down 8px while pressed, and the same lamp state is also set by a labelled button in the corner. The caption also promises a physics-driven lamp and procedural audio, but the code slides show only the fade version; the swing and the sound here are our own.

## Do

- Use a real `<button>` for the cord with `aria-pressed`; a `role="button"` on an SVG group needs its own key handling.
- Keep a visible, labelled Light control as well as the cord.
- Light the card from the lamp's direction: warm top edge, a soft pool on the wall below. One light source per page, as in Studio light.
- Let the light be the only motion on the page (see One hero moment).
- Map a warmth slider to real colour temperatures (about 2200K to 4000K reads as tungsten to warm white).

## Don't

- Don't hide the form in the dark until someone finds the cord. The post's dark state is close to unreadable; ours keeps 4.5:1 text with the lamp off.
- Don't play a sound on page load or before the person turns sound on.
- Don't add a "confirm password" field to the sign-up side; offer Show password instead (web.dev).
- Don't stack small numbered mono labels and caps eyebrows on every field just for atmosphere; they are on the AI design tells list.

## Sources

- Post: code_and_craft.dev, "Login Page Part #11" (Atelier Pendant), 10 slides, Dec 15 2026, https://www.instagram.com/p/Dg-dNYWFALa/
- MDN: Web Audio API best practices (create or resume the AudioContext inside a click; give people mute controls): https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- Tanner Helland: How to convert temperature (K) to RGB: https://tannerhelland.com/2012/09/18/convert-temperature-rgb-algorithm-code.html
- web.dev: Sign-in form best practices: https://web.dev/articles/sign-in-form-best-practices
