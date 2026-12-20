---
name: Ask the easy questions first
slug: easy-questions-first
category: principles
sources: https://www.instagram.com/reel/Dgr0uSIoVEH/
origin: The foot-in-the-door effect, first tested by Freedman and Fraser (1966)
refs: https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Freedman_Fraser_Foot-in-the-door.pdf https://design-system.service.gov.uk/patterns/question-pages
idea: Open with questions people can answer in one tap and want to answer (what they need, how big it is), and ask for the personal detail (phone, email) last, once they have started.
use: Enquiry and quote forms, sign-up flows, onboarding, surveys, and any flow that ends by asking for contact details.
avoid: Hiding what the flow is for until the last step, or adding easy questions you will never use just to build momentum. People should know from the first screen that you will ask how to reach them.
timing: Not an animation. In the demo the rows move to their new order in 400ms with an ease-out
a11y: Say on the first screen what the flow is for and roughly how long it is. Keep the visual order and the reading order the same.
---

Code: `skills/ui-craft/code/easy-questions-first.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('easy-questions-first', ...)`. Switch Before and After to see the phone number move.
Related: [One question at a time](one-question-form.md), [Goal-gradient effect](goal-gradient.md), [Hick's law](hick-law.md).

## What the reel shows

heyyaliweb (Ali Raza), Dec 8 2026, "Ask in this order": 1 What do you need?, 2 How big is the project?, 3 What's your WhatsApp number?, with the first two ticked. The number comes last, after two one-tap answers.

## What the research says

- Freedman and Fraser, "Compliance without pressure: the foot-in-the-door technique", Journal of Personality and Social Psychology, 1966. In their first experiment, 52.8% of people who had first agreed to a small request agreed to a much larger one, against 22.2% who were asked the large request straight away. That is about asking strangers for favours, not about web forms, so read it as the reason the order feels right, not as a number for your form.
- GOV.UK Question pages: improve the order, type and number of questions before adding a progress bar, and make clear why each question is asked.

## Do

- Put the questions that help you route the enquiry first: they are quick for people and useful for you.
- Ask for one way to reach them, and say how you will use it ("We reply on WhatsApp").

## Don't

- Don't make the first screen a wall of personal fields.
- Don't ask for a phone number and an email when one will do.

## Sources

- Reel: heyyaliweb (Ali Raza), Dec 8 2026, https://www.instagram.com/reel/Dgr0uSIoVEH/
- Freedman, J. L. and Fraser, S. C. (1966), J. Pers. Soc. Psychol. 4(2), 195-202: https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Freedman_Fraser_Foot-in-the-door.pdf
- GOV.UK Design System, Question pages: https://design-system.service.gov.uk/patterns/question-pages
