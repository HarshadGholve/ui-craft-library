---
name: Choice overload
slug: choice-overload
category: principles
sources: https://www.instagram.com/reel/Del7XTgsuwI/
origin: Alvin Toffler named it "overchoice" in Future Shock (1970); the best-known test is the jam study by Iyengar and Lepper (2000)
refs: https://lawsofux.com/choice-overload/ https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/
idea: Too many options can make people put off choosing. Showing fewer, better options often gets more decisions, especially when the options are hard to compare.
use: Plan and pricing pages, product grids, menus, onboarding pickers, and any screen where people must pick one thing to move on.
avoid: Showing every option at once with nothing to sort or compare by, and treating "fewer is better" as a fixed rule for people who already know what they want.
timing: No motion needed. Selection is instant.
a11y: Use a real radio group with a legend and a name for every option, so a screen reader announces "Strawberry, 3 of 6". A colour swatch alone is not a name.
---

Code: `skills/ui-craft/code/choice-overload.html` (readable, scoped, runs on its own).
Gallery demo: `gallery/demos/principles.js`, block `ui('choice-overload', ...)`. The bars use the jam study's figures, not live data.

## What the research says
- Iyengar and Lepper (2000) set up a tasting table in a supermarket. With 24 jams, 60% of passers-by stopped but about 3% of those bought; with 6 jams, 40% stopped and about 30% bought.
- The effect is real but not universal. A meta-analysis of 50 experiments (Scheibehenne, Greifeneder and Todd, 2010) found an average effect close to zero, with large swings between studies; people with expertise or clear preferences often liked more choice.
- A later meta-analysis (Chernev, Böckenholt and Goodman, 2015) found overload is most likely when the set is complex, the decision is hard, people are unsure what they prefer, and they want to decide with little effort.

## Do
- Start with a short, curated set, and mark a recommended or most popular option.
- Let people compare side by side, and offer search and filters for big catalogues.
- Keep the full range one tap away for people who know what they want.

## Don't
- Don't hide options people need just to hit a number; cut what is redundant instead.
- Don't quote "3% vs 30%" as a law of nature; test with your own users.

## Sources
- Reel: motion_ui_interface, "UX laws in action, part 4" (24 vs 6 options, 3% vs 30%).
- Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating. Journal of Personality and Social Psychology, 79(6), 995 to 1006.
- Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). Can there ever be too many options? Journal of Consumer Research, 37(3), 409 to 425.
- Chernev, A., Böckenholt, U., & Goodman, J. (2015). Choice overload: A conceptual review and meta-analysis. Journal of Consumer Psychology.

Related: [Hick's law](hick-law.md), [Miller's law](miller-law.md)
