---
name: looks-ai-made
description: A read-only review that answers "does this look AI-made?" for a website or app, and says what to decide instead. Checks the words, claims, layout, colour, icons, data, states, motion, browser tab and keyboard use against 30 known tells, with proof for each, how sure the evidence is, and the few changes that matter most. Also helps before the first screen, with a short brief that keeps an assistant away from its defaults. Use it when the user says a page looks generic, templated, vibe coded or like every other AI site, asks for a design review before launch, or starts a new page from nothing. Not for launch safety (use production-ready) and not a tool for proving who or what made someone else's site.
---

# Looks AI-made

Find the places where nobody decided, and help the user decide.

A page looks AI-made when the likeliest choice was accepted everywhere: the likeliest headline, colour, layout and data, and only the screen where all goes well. One default is fine. Four or five on one page is what people notice.

`checklist.md` has the 30 checks. `brief.md` is for the start of a project.

## Who decides

1. **The user's request**, and what they want to keep.
2. **The project.** Its `DESIGN.md`, brand, tokens and design skill. A tell the project chose on purpose is a choice: note it once and move on. If the brief asks for cream and a serif, do it well.
3. **This skill.**

## Rules

- **Review first, change nothing.** Fix only what the user picks.
- **Look at the page, not only the code.** Open it or ask for screenshots: desktop and phone width, light and dark. If you can only read code, say so. In one checker, 10 of 59 rules only work on a rendered page.
- **Proof for every finding:** a file and line, or the words and the place on the page.
- **Say how sure the evidence is.** Each check carries a level: *measured*, *widely listed* or *judgement*. Don't pass off an opinion as a finding.
- **No score, and no verdict on who made it.** Say "reads as generated", never "this was made by AI". People make these choices too.
- **Never replace one default with another.** Cream and serif after purple is the same mistake. Every fix must come from the subject, the user's own facts or the project's tokens.
- **Never invent facts to sound specific.** If a claim has no source, mark the gap and ask the user.
- **Keep it working.** Rerun the main task after changes. In one study, a general accessibility fix-up raised the accessibility score and broke features at the same time.

## Steps

1. **Learn the subject.** In five lines: what it is, who comes, what they want first, what only this business can say, what exists already (brand, photos, real numbers). Ask for what is missing. Most fixes depend on this.
2. **Take the first look.** Five seconds, then write down what you remember. If it is only "clean", that is the finding.
3. **Do the three quick tests.** Swap the company name above the headline. Turn the page grey. Press Tab through the main task.
4. **Go through `checklist.md`.** Mark each: found (with proof), on purpose, or not here.
5. **Pick at most five.** Order: false or misleading things first, then broken for some people, then words, then layout, then colour and polish.
6. **Report, and ask which to fix.**
7. **Fix one at a time**, with the ui-craft pattern named in the check. Show before and after.

## Report

Start with one sentence: which decision is missing most. Then the table, at most five rows.

| Where | What reads as generated | Decide instead | Evidence | Pattern |
|---|---|---|---|---|
| Hero, `app/page.tsx:12` | "Quality you can trust" fits any company | The Friday promise: "playing again by Friday" | measured in a small test | `swap-test` |

Then three short lists: **On purpose** (kept, and why), **Good already** (say what is theirs and should stay), **Not checked**.

## Working with an assistant

- The best-measured single line, for Claude models: `Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.` In a test on 1,100 pages it cut the signs of AI design by 32% on two Claude models, and did almost nothing on two GPT models. Put it in the project's `CLAUDE.md`.
- Add: `Never invent testimonials, logos, user counts or statistics. Leave a marked gap instead.`
- More design skills are not better. In the same test some costly ones did worse than none, and the ranking changed with each new model. Try one on your own page, on the model you use.
- A design file helps most in a project with no components of its own. Where components exist, point to them: Atlassian found that a design file alone led agents to rebuild components they already had.
- Don't borrow a famous company's design file. It gives you their look.
