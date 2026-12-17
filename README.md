# ui-craft-library

UI/UX patterns collected from design reels, each with a card, a live demo and timing notes.
For designers and for Claude Code.

## For designers
Download the repo (Code → Download ZIP) and open `gallery/index.html`. No install, no build.
[CATALOG.md](CATALOG.md) is the quick index.

## For Claude Code
```bash
git clone https://github.com/HarshadGholve/ui-craft-library ~/ui-craft-library
mkdir -p ~/.claude/skills
ln -s ~/ui-craft-library/skills/ui-craft ~/.claude/skills/ui-craft
```
Then ask for any screen. The `ui-craft` skill tells Claude to check the library first.

## Add a new pattern
1. Add `patterns/<slug>.md` (copy an existing card).
2. Add `ui('<slug>', {h, c, j})` to `gallery/demos/<category>.js` (`h` HTML, `c` CSS, `j` script).
3. Run `python3 tools/build.py`, open the gallery, try the demo, commit.

## About the sources
The demos are original code written from what was visible in each reel (frames, captions, on-screen
text). They are interpretations, not copies of the creators' components. Audio was not heard.
Where a reel only named a tip, the demo is our reading of that name. Each card links its source.
