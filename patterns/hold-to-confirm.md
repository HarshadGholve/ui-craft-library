---
name: Hold to confirm
slug: hold-to-confirm
category: controls
sources: https://www.instagram.com/reel/DhMBJQEK6Xd/
idea: A destructive button only fires after it is held down while a fill sweeps across it; letting go early drains the fill back and nothing happens.
use: Rare, serious actions that can't be undone and where a stray tap is the real risk: deleting a project, wiping a device, ending a live stream.
avoid: Anything you can undo (use Undo, don't confirm), frequent actions, and being the only way to do it. A hold is hard for some motor and switch users, so keep another path.
timing: Hold 1 to 1.5s with a linear fill (the fill is a clock, not an ease); early release drains in about 400ms; result shown at once.
refs: https://baymard.com/blog/handling-accidental-taps-on-touch-devices https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures https://react-aria.adobe.com/useLongPress
a11y: Holding Space or Enter must work the same as holding the pointer, and Escape cancels. Say "press and hold" in the label or right under it, announce the result in a status region, and offer a second route (a typed confirmation or a settings page) for people who can't hold.
port: A real button with a fill span scaled with transform: scaleX. Start on pointerdown (with setPointerCapture) and on keydown without repeat; cancel on pointerup, pointercancel, keyup and Escape. One setTimeout decides; the CSS transition only shows it. Block the long-press context menu on touch. Under reduced motion show the progress as text instead of a moving fill.
---

Code: `skills/ui-craft/code/hold-to-confirm.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/controls.js`, block `ui('hold-to-confirm', ...)`
Related: [Undo, don't confirm](undo-not-confirm.md) for anything you can restore, [Separate destructive actions](separate-destructive.md).

## Why it works

The reel's second effect: "Hold to Confirm. Hold fills destructive action; early release drains back." A confirm dialog asks people to read and click again, and most click through without reading. A hold changes the gesture instead: an accidental tap can't delete anything, and the fill shows exactly how long is left, so letting go is an easy, visible way out.

Baymard's mobile testing (Holst, 2017) found people trigger things by accident while reading, scrolling or shifting their grip, and lists press-and-hold as one way to make people "demonstrate intent" before a serious action, next to confirm dialogs and two-step designs. It also prefers reversibility (Undo) wherever that is possible, which is why this pattern is only for what can't be undone.

It has a cost. A hold is slower than a tap, it is hidden until you are told about it, and it depends on keeping a press down, which some people with tremors or switch devices can't do reliably. WCAG 2.5.1 even lists long press as an acceptable simple pointer action, but that doesn't cover keyboards: React Aria's long-press hook leaves keyboard support out on purpose and tells you to add another way, plus a description of the gesture for screen readers.

## Do

- Write "Hold to delete" on the button itself, so the gesture is never a secret.
- Make the fill linear and the hold short (about 1.2s).
- Drain the fill back on early release, so people see that nothing happened.

## Don't

- Do not use it for undoable actions or everyday buttons.
- Do not stack it with a confirm dialog as well.
- Do not let the long-press menu or text selection pop up on touch.

## Sources

- Reel: mangoblogger.website (AI website redesign account), "20 UI effects", Dec 2026, https://www.instagram.com/reel/DhMBJQEK6Xd/
- Baymard Institute, Jamie Holst: Handling accidental taps on touch devices (2017): https://baymard.com/blog/handling-accidental-taps-on-touch-devices
- W3C, Understanding SC 2.5.1 Pointer gestures: https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures
- Adobe React Aria, useLongPress (no built-in keyboard support; accessibilityDescription): https://react-aria.adobe.com/useLongPress
