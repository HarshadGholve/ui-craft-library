# ui-craft-library

UI/UX patterns collected from design reels, each with a card, a live demo and timing notes.
For designers and for Claude Code.

## For designers
Download the repo (Code → Download ZIP) and open `gallery/index.html`. No install, no build.
[CATALOG.md](CATALOG.md) is the quick index. Each gallery card has a **Clean code** link that
opens that pattern on its own page.

## For Claude Code

The `ui-craft` skill is self-contained: `skills/ui-craft/` holds the instructions, a short index,
catalog files by kind of work (usability and business, components, polish, soft UI, rules, marketing, colour and dark themes, phone),
porting notes and one readable code file per pattern. Claude reads the index first and then only the
file the screen needs. Pick one way to install it.

**Option 1: plugin (recommended, works on macOS, Linux and Windows).** In Claude Code:
```
/plugin marketplace add HarshadGholve/ui-craft-library
/plugin install ui-craft@ui-craft-library
```
After new patterns are added, run `/plugin marketplace update ui-craft-library`, then
`/plugin update ui-craft@ui-craft-library`.

**Option 2: personal skill (macOS or Linux).**
```bash
git clone https://github.com/HarshadGholve/ui-craft-library ~/ui-craft-library
mkdir -p ~/.claude/skills
ln -s ~/ui-craft-library/skills/ui-craft ~/.claude/skills/ui-craft
```
`git pull` in `~/ui-craft-library` keeps it current. On Windows, copy the
`skills/ui-craft` folder to `%USERPROFILE%\.claude\skills\ui-craft` instead of linking it.

**Option 3: one project only.** Copy `skills/ui-craft` into that project's `.claude/skills/`
and commit it, so everyone working on the project gets it.

Then ask for any screen ("build a premium login page", "add a KPI card to the dashboard").

### With a project that has its own design system

ui-craft is a shelf of ideas, not a rulebook. A project's own `DESIGN.md`, design tokens, lint
rules, motion limits and design skill (such as Impeccable) always win: Claude takes a pattern's idea
and structure and takes every duration, curve, colour and radius from the project. If you want a
line in a project's `CLAUDE.md`, use one that keeps that order, for example:

`DESIGN.md decides. <Your design skill> leads each screen. ui-craft is only for looking up patterns; its timings, curves and colours never override our tokens.`

For a project with no design system of its own, this is enough:
`Use the ui-craft skill to look up UI and animation patterns.`

## Add a new pattern
1. Add `patterns/<slug>.md` (copy an existing card; `a11y:` is optional but recommended).
   For a law or principle, add `origin:` (who named it and when, one line) and `refs:`
   (research links, space-separated), and write the card body as What the research says,
   Do, Don't and Sources.
2. Add `ui('<slug>', {h, c, j})` to `gallery/demos/<category>.js` (`h` HTML, `c` CSS, `j` script).
   Mark gallery-only controls such as Replay with `data-demo`, use real form controls, and
   read `still` in `j` for any motion the script drives.
3. Run `python3 tools/build.py`. It checks every card, rebuilds the catalogs, writes
   `skills/ui-craft/code/<slug>.html` and runs a contrast check on every demo (text 4.5:1, icons 3:1).
   It needs Node for the code files and the check; run `npm install --prefix tools` once so the code
   files come out formatted. A new category must be added to `GROUPS` in `tools/build.py`, and to
   `order` and a `<script>` tag in `gallery/index.html`.
   Colours: use `--a` for accent fills with `--on-a` text on them, and `--a-ink` for accent-coloured
   text or icons. Build text with `textContent`, never `innerHTML` with data. When the script moves
   things, read `still` and use a fade of 150ms or less instead.
4. Open the gallery and the new code file, try the demo, bump `version` in
   `.claude-plugin/plugin.json`, commit.

## Accessibility checks
`tools/contrast.mjs` (run by the build) reads each demo's CSS and checks text and icon contrast.
A rule that only sets custom properties on a class (such as `.x.dk{--bg:#121417}`) counts as a theme,
and every rule that uses `var()` is checked once per theme. It
can't see gradients, images, hover-only states or colours set from scripts, so a real-browser check
with axe is still worth doing after big changes. Accepted exceptions, each with a reason, are in
`tools/contrast-allow.txt`.

## About the sources
The demos are original code written from what was visible in each reel (frames, captions, on-screen
text). They are interpretations, not copies of the creators' components. Audio was not heard.
Where a reel only named a tip, the demo is our reading of that name. Each card links its source.
The **business** patterns come from design-system guidance and research instead of a reel; their
cards link the pages they were written from. The **soft-ui** patterns were studied on neu
(neu.beyondtheinnovation.com, MIT licence); no code was copied from it.
