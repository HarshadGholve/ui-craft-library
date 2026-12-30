---
name: Product in the hero
slug: product-in-hero
category: editorial
sources: https://www.instagram.com/reel/Dg5ThLByVmU/ https://www.instagram.com/reel/DgbdGymIfzP/
idea: Show the real product (a dashboard with real-looking numbers) in the hero, with a specific promise, instead of an abstract blob and a vague slogan.
use: SaaS, dashboards and apps; any product whose interface is the thing people buy.
avoid: Fake screenshots with impossible numbers, or a mockup so detailed it cannot be read at hero size.
timing: Not an animation
refs: https://www.nngroup.com/articles/image-focused-design/ https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/
a11y: Give the mockup a short text alternative that states what it shows (role="img" with aria-label), and hide its decorative chart.
port: Build the mockup from a few real components (two or three KPI tiles and one chart) at hero size, with tabular numbers. Use real or realistic sample data. Pair it with a headline that says what the product does.
---

Code: `skills/ui-craft/code/product-in-hero.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/editorial.js`, block `ui('product-in-hero', ...)`
Related: [Show it working](show-it-working.md) when people can try it on the page.

## Why it works

The second reel builds its whole page around a dashboard mockup in the hero, showing a solar site's forecast with real-looking tiles and a curve, under a headline that says exactly what the product does. Generated pages tend to use an abstract gradient shape and a slogan like "Unlock the power of AI".

NN/g's research on big images: they help when they are informative and show what you offer (Apple's product photography is their example), and hurt when they are decorative and push the real content down. A homepage should say clearly what the site does. A real interface does both at once.

The third reel (li.on.ai) adds the other side: a generic stats card (Total visits, a bar chart, +12%) dropped into the hero is now its own tell when the numbers are invented and the chart says nothing. Its after-page swaps it for one real subject, a photo of the thing the product is about. So show the real interface when the interface is the product, and one real subject when it is not; never a dashboard made up for the hero.

## Do

- Use a specific headline that names the result.
- Show a simplified, readable slice of the real UI: a few numbers and one chart.
- Use plausible data that matches the story in the headline.

## Don't

- Do not invent a stats card for the hero. If there is no real UI to show, show the real subject instead.

- Do not use a stock illustration or a gradient blob as the hero.
- Do not fill the mockup with tiny unreadable tables.

## Sources

- Reel: Charles Liu (charles.unemployed), "10 underrated tips to unslop your website", Dec 2026, https://www.instagram.com/reel/Dg5ThLByVmU/
- NN/g, Kathryn Whitenton: Image-focused design, is bigger better? (2014): https://www.nngroup.com/articles/image-focused-design/
- NN/g: Top 10 guidelines for homepage usability: https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/
- Reel: li.on.ai (Li, AI & tech; Instagram labels the profile AI-generated), "9 (niche) UI tricks to fix your Claude slop website", Dec 2026, https://www.instagram.com/reel/DgbdGymIfzP/
