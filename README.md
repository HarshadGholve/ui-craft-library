# ui-craft-library

UI/UX patterns collected from design reels, each with a card, a live demo and timing notes.
For designers and for Claude Code.

## For designers
Download the repo (Code → Download ZIP) and open `gallery/index.html`. No install, no build.
[CATALOG.md](CATALOG.md) is the quick index. Each gallery card has a **Clean code** link that
opens that pattern on its own page.

## For Claude Code

The `ui-craft` skill is self-contained: `skills/ui-craft/` holds the instructions, a full
catalog and one readable code file per pattern. Pick one way to install it.

**Option 1: plugin (recommended, works on macOS, Linux and Windows).** In Claude Code:
```
/plugin marketplace add HarshadGholve/ui-craft-library
/plugin install ui-craft@ui-craft-library
```
The repository is private, so the machine needs git access to it (for example `gh auth login`).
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
To make sure Claude reaches for it every time in a project, add this line to the project's
`CLAUDE.md`: `Use the ui-craft skill for any UI or animation work.`

## Add a new pattern
1. Add `patterns/<slug>.md` (copy an existing card; `a11y:` is optional but recommended).
   For a law or principle, add `origin:` (who named it and when, one line) and `refs:`
   (research links, space-separated), and write the card body as What the research says,
   Do, Don't and Sources.
2. Add `ui('<slug>', {h, c, j})` to `gallery/demos/<category>.js` (`h` HTML, `c` CSS, `j` script).
   Mark gallery-only controls such as Replay with `data-demo`, use real form controls, and
   read `still` in `j` for any motion the script drives.
3. Run `python3 tools/build.py`. It checks every card, rebuilds the catalogs and writes
   `skills/ui-craft/code/<slug>.html`. It needs Node for the code files; run
   `npm install --prefix tools` once so they come out formatted.
4. Open the gallery and the new code file, try the demo, bump `version` in
   `.claude-plugin/plugin.json`, commit.

## About the sources
The demos are original code written from what was visible in each reel (frames, captions, on-screen
text). They are interpretations, not copies of the creators' components. Audio was not heard.
Where a reel only named a tip, the demo is our reading of that name. Each card links its source.
