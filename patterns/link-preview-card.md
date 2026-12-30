---
name: Link preview card
slug: link-preview-card
category: editorial
sources: https://www.instagram.com/reel/DhIYgxXtGgb/
refs: https://ogp.me/ https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/ https://developers.facebook.com/documentation/sharing/webmasters/images https://developer.x.com/cards/markup
idea: Put Open Graph tags (og:title, og:description, og:image, og:url) in every page's head so a shared link opens as a card with a picture, a title and a line of description instead of a bare blue address.
use: Any page people share by chat or social: home, portfolio, product, case study, blog post, invoice or quote pages sent to clients.
avoid: Pages behind a sign-in (the crawler can't see them), one generic title and image on every page, a share image that is mostly small text, and an image heavier than 600KB.
timing: No motion on the page. Apps read the tags when the link is shared and keep a copy, so changes show on new shares only.
a11y: Add og:image:alt describing what the picture shows (not a caption). Keep the title readable on its own; apps cut it at about 2 lines and the description at 1 to 2.
port: Port the meta tags from the card's The tags section into each page's head, not the chat mock-up: the chat, the Before/After switch and the tag buttons are gallery-only. Write a real title, description and image per page from the page's own data. The project's own design tokens and motion limits win over the demo's values.
---

Code: `skills/ui-craft/code/link-preview-card.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('link-preview-card', ...)`. Tap a tag to remove it and watch the card fall back; hover or focus a tag to see which part it fills.
Related: [Enquiry on every page](enquiry-on-every-page.md), [Text before assets](text-before-assets.md).

## What the reel shows

merastartup.in, Dec 19 2026 (an ad for their store builder, in Hinglish): you send your site's link on a chat and only a blue address shows, "blank links don't get clicked" and look like spam. The fix it names is Open Graph tags: `og:image`, `og:title` and `og:description` in the `<head>`. It labels each part of a sample card (Image, Title, Description), shows the same link turned into a card with a picture, and calls it a ten-minute job. Only this one tip is in the reel; the rest is the ad and a comment request.

## What the research says

- ogp.me (the Open Graph protocol): every page needs `og:title`, `og:type`, `og:image` and `og:url`; `og:description` and `og:site_name` are recommended. "If the page specifies an og:image it should specify og:image:alt."
- WhatsApp's own link preview guide: `og:title` (shown bold, at most 2 lines, "without any branding"), `og:description` (1 to 2 lines, "80 characters will suffice"), `og:url` (undecorated, no session or tracking parameters) and `og:image` as an absolute URL. The image should be under 600KB, at least 300px wide, with an aspect ratio of 4:1 or less, and the tags must sit within the first 300KB of the HTML.
- Meta's image guide: use at least 1200 x 630 for sharp previews, keep close to 1.91:1, and add `og:image:width` and `og:image:height` so the first share shows the image without waiting. Images are cached by URL: to change one, publish it under a new URL.
- X shows the large card when the page also sets `twitter:card` to `summary_large_image` (its markup example).
- Not from the research: the reel's red "this link may be suspicious" label is drama. WhatsApp's warning, as reported when it launched (Android Authority, Jul 2018), was about links with unusual characters that imitate another site, not about missing preview tags. The reel also gives no click-rate figure, so this card doesn't either.

## The tags

```html
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/work/">
<meta property="og:title" content="Monsoon Ceramics | Handmade mugs and plates, Pune">
<meta property="og:description" content="Small-batch stoneware, glazed by hand. Visit the studio or order online.">
<meta property="og:image" content="https://example.com/share/work-1200x630.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A terracotta mug on a blue table, with the words Monsoon Ceramics">
<meta property="og:site_name" content="Monsoon Ceramics">
<meta name="twitter:card" content="summary_large_image">
```

## Do

- Give every page its own title, description and image; a portfolio case study shares better with its own picture than with the home page's.
- Make the share image 1200 x 630 JPG or PNG under 600KB, with the subject and any words in the middle (apps crop the edges for small thumbnails).
- Use absolute https URLs, and check the page in Meta's Sharing Debugger before you send it to anyone.
- Render the tags on the server or at build time; most link crawlers don't run JavaScript.

## Don't

- Don't reuse one generic image and title on every page.
- Don't put the brand twice in the title; the domain already shows under the card.
- Don't change the image at the same URL and expect old shares to update.

## What goes wrong when an assistant adds it

A worked example from a developer's checker: after the prompt "add social preview and favicon" the tags were there, but the picture's address was relative, the picture itself had never been made, and the icon was still the starter's. The page looked done and the card stayed blank. After any change to the head: open the image address in a browser, search for `localhost`, and look at the tab (see [Finish the tab](finish-the-tab.md)).

## Sources

- Reel: merastartup.in, Dec 19 2026, https://www.instagram.com/reel/DhIYgxXtGgb/
- The Open Graph protocol: https://ogp.me/
- WhatsApp Business Platform, Link previews: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
- Meta for Developers, Images in link shares: https://developers.facebook.com/documentation/sharing/webmasters/images
- X Developer, Cards markup: https://developer.x.com/cards/markup
- Android Authority on WhatsApp's suspicious link label (Jul 9 2018): https://www.androidauthority.com/whatsapp-suspicious-link-detection-883950
- polydraft, Your link preview is a blank card (a checker script): https://dev.to/polydraft/your-vibe-coded-link-preview-is-a-blank-card-i-wrote-a-checker-6i0
