---
name: Instant lead alert
slug: instant-lead-alert
category: usability
sources: https://www.instagram.com/reel/Dgr0uSIoVEH/
refs: https://whatsapp.com/faq/en/general/26000030 https://scholarsarchive.byu.edu/facpub/9711 https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead
idea: Turn the answers into one short message (need, size, how to reach them) that lands where the owner already looks, such as WhatsApp, so they can reply while the person is still interested.
use: Small businesses, freelancers and agencies that get enquiries from their site and answer them from a phone.
avoid: Sending a phone number to a chat app without saying so on the form; a chat link as the only way to reach you; promising a reply time you can't keep.
timing: The alert drops in 18px and fades over 320ms with an ease-out; fade only for reduced motion
a11y: The feed is a polite live region. The reply button names the person ("Reply to Asha"). On the form, say where the answer goes and how you will reply.
port: Port only the After state: drop the data-demo switch and the test button. Without a server, build a click-to-chat link, https://wa.me/<number>?text=<encoded answers>, with the number in international format without + or spaces; the visitor's WhatsApp opens with the message filled in and they press Send. With a server, post the answers to your back end and send the alert from there (WhatsApp Business Platform, email or a bot), and still show a clear "Sent" screen.
---

Code: `skills/ui-craft/code/instant-lead-alert.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/usability.js`, block `ui('instant-lead-alert', ...)`. Press Send a test enquiry, then try Before.
Related: [One question at a time](one-question-form.md), [Doherty threshold](doherty-threshold.md).

## What the reel shows

heyyaliweb (Ali Raza), Dec 8 2026: after the third answer, a notification "New lead · Website form" arrives on a phone, then a WhatsApp chat "Website leads" shows "New enquiry · Website form, Need: Website, Size: Medium, WhatsApp: +1 (212) 555-0147" and a reply, tagged "replied in 9 sec". The reel does not say how the message gets there.

## What the research says

- WhatsApp's own help on click to chat: a link of the form https://wa.me/<number>?text=<URL-encoded text> opens a chat with the message already typed. Use the full international number and leave out +, zeros in front, brackets and dashes. This is the no-server route; the visitor still sends it.
- Oldroyd, McElheran and Elkington, "The Short Life of Online Sales Leads", Harvard Business Review (2011): most companies answer online enquiries far too slowly. HubSpot's write-up of the study reports a typical response time of two days, and leads about seven times more likely to turn into clients when answered within an hour. Those figures come from the write-up; the abstract we read gives no numbers.

## Do

- Put the answers in the message in the order you need them, one per line.
- Tell people on the last step where the message goes and how you will reply.
- Keep email or a plain contact link as a fallback for people who don't use WhatsApp.

## Don't

- Don't make the owner open a dashboard to read a lead.
- Don't add someone's number to a list or send them marketing because they asked for a quote.

## Sources

- Reel: heyyaliweb (Ali Raza), Dec 8 2026, https://www.instagram.com/reel/Dgr0uSIoVEH/
- WhatsApp Help Center, How to use click to chat: https://whatsapp.com/faq/en/general/26000030
- Oldroyd, McElheran and Elkington (2011), HBR 89: https://scholarsarchive.byu.edu/facpub/9711
- HubSpot, write-up of the HBR study: https://blog.hubspot.com/sales/how-to-handle-the-ticking-time-bomb-that-is-an-inbound-lead
