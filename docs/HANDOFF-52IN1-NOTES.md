# Handoff: Emberdeep on 52in1, the notes of the parts in flight

> **Status (2026-12-14, at v0.151.2):** what each part built on a branch of its own and not yet landed holds: its changelog lines, its decisions, what it measured and looked at, and what to redo at its rebase. Part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md). Each branch is on origin; its WIP commit is the part's whole work. A section goes when its part lands; the file goes with the last. Paths under `scratch/` were a working session's scratch files and are gone (logs, screenshots, probes): run the checks again rather than look for them.

## The title's room in taller letters (a translation fix, parked)

Branch `claude/title-room` (`016e9351`). Done and verified, parked by the owner's rule that translation work comes last: it lands with the other language fixes, just before L-2.


Worktree `.claude/worktrees/fix-title`, branch `claude/title-room`, on main v0.149.0
(f9af7458). Not committed, no version taken (the next free patch number, e.g. 0.149.1, is the lander's). Two rounds:
the first fix, then a verifier's findings and the second round below (round 2 replaces what round 1 said where they
differ).

#### The bug

The play file in `?lang=zh-XC` at 1280 x 720 (the game 427 x 240): its title has 7 items, rows of 18 px in the device's
taller letters, so the menu ran up from the legend to y 41, over the subtitle (y 34 to 50). On main, in zh-XC and
ar-XB, the play file's menu runs over the head at most sizes once it has a save, and the logo's depth rows run into the
subtitle at every size (where the letters are taller `E.font.title` draws the logo's pixel letters 8 px lower at scale 3,
11 at scale 4). English runs over the head too where the play file has a save on a short phone (568 x 320 and 454 x 320
on its side: 5 px under CONTINUE; 320 x 454 upright: the logo under the buttons).

#### What changed (as it stands after round 2)

- `src/emberdeep/90-scenes.js`
  - `titleHead(wrap, small)` (new): the title's head as drawn and measured. The logo drawn `UI_px({ scale })` higher
    where the letters are taller, clear of the subtitle (its ink a pixel under English's at scale 3, two at scale 4:
    UI_px is about what the letters sink, not exactly; said so in the comment). The subtitle wrapped to `wrap` (W - 8:
    one row wherever it fits, so English draws the same). `w`: the width the head takes round the middle (the logo's
    depth and outline, the line's shadow). `foot`: the logo's capitals and depth, or the subtitle's rows
    (`E.font.height`) plus its shadow, plus a row where the device draws the letters (Arabic's hang a pixel under
    their row: round 1 reckoned it a row short). `small`: the short screen's head (scale 3, the line at 34).
  - `titleMenu(n)`: the menu starts under `titleHead().foot`: exactly at it in the pixel font (English: exact; main's
    own layouts kept), 2 px under it where the device draws the letters (reckoned, not measured). Where its rows won't
    fit under the head: the gaps close to a pixel; then, but under a finger, the rows shrink no shorter than their words
    (`UI_bh(11)`); then two columns either side of the hero. **Rows a finger tall (touch, upright or on its side) never
    shrink** (round 2): on its side, where two columns of them won't fit under the head, they stand either side of the
    head from the frame's top (columns at `cx ± max(76, head w + 8)/2`, a notch's inset clear; the head's small form
    and the subtitle wrapped to the room between them where it must). Last resort, where nothing fits: two columns as
    tight as they go, a finger's rows standing over the head (main's behaviour); reached only on a squarish phone on its
    side with big pixels (454 x 320 at 3x: the game 341 x 240, no room beside the logo), not on any size the suites play
    nor the standard's phones at their own pixel ratios.
  - the title's draw takes the logo, the subtitle, their places and the band from the menu's head (`M.hd`); the dark
    band behind the head is as deep as the head (`max(64 + top, foot + 3)`: 64 in English as before).
- `src/emberdeep/DESIGN.md` (round 2): its touch paragraph's line on the title on its side now says the columns stand
  either side of the head where they won't fit under it, and that finger rows never shrink to fit.
- `tools/ed-lang-test.mjs`
  - Part L's cover rule (8953e343's hunk, applied as is): a text in no panel is flagged where a control its own overlay
    draws after it covers part of it (a title's button over its subtitle).
  - the play file's title, `play-title`: where the page walked is examples/emberdeep.html and index.html is built, each
    language and size opens index.html on a page of its own and reads its title **with a save** (round 2: CONTINUE too,
    its longest menu: 9 items on a phone). `--screens play-title` asked for anywhere else now fails with what it needs
    (round 1 ran nothing and said "all passed: 0 screens").
  - two title checks (round 2), on `title` and `play-title`: the logo's capitals, outline and depth (their rows: the
    record keeps each title's scale) clear of the line under it; and on a touch screen every button at least 44 CSS px
    each way (docs/CONTROLS-TOUCH.md rule 9; `rec.css`, CSS px a game pixel, and `rec.touchy` added to the record).

#### Round 2: the verifier's findings, each

1. REAL, fixed: on a phone on its side the play file's 9 items in zh-XC / ar-XB were shrunk to 24-28 game px rows
   (37.3 to 40.5 CSS px) on 844x390@3, 667x375@2, 568x320@2, 740x360@4. Now the rows stay a finger tall and, where two
   columns won't fit under the head, stand either side of it. Measured: every touch title of 288 (both pages, 18 phone
   and tablet sizes, en, en-XA, zh-XC, ar-XB, with and without a save) has every button at least 44.0 CSS px. The round
   1 tightening would also have shrunk an upright phone's rows (one column first, rows to their words): 320 x 454 at 2x
   would have had 37 px rows; it now goes to two columns of finger rows. No deviation to log: rule 9 and 10 hold.
2. MINOR, fixed: English moved at 740x360@4 with a save (main 0 px clear). The clearance is now 0 in the pixel font
   (its foot is exact), so main's layout stands: 132 of 144 English and en-XA phone titles and 56 of 56 desktop ones the
   same text for text and box for box as main; the 12 that moved all ran over the head on main (the play file with a save
   at 454x320@2, 480x320@2, 568x320@2 and 454x320@3 on its side, and at 320x454@2 upright, with and without a save).
3. MINOR, fixed in the words: the logo's ink is 1 px lower than English at scale 3 and 2 px at scale 4 (UI_px is about
   what the letters sink; exact would need the engine's ascent, which E.font does not give). The comment, these notes and
   the changelog line no longer say it keeps its English place.
4. MINOR, fixed: the foot now counts a row more where the device draws the letters; zh-XC and ar-XB menus under the head
   sit at least 2 px clear of the real ink at every size (desktop 112 titles: least 2; phones, under the head: least 2).
5. NIT (tests), fixed: the logo check fails main's play file in zh-XC and ar-XB at all three of the suite's sizes
   (`ed-lang-test.mjs check-output/main/index.html --screens title`: 7 failures, the logo over the line under it at
   desktop, upright and side in both, plus Part L's cover rule at zh-XC desktop); `--screens play-title` on another
   page fails with "the play file's title is read where the page walked is examples/emberdeep.html and index.html is
   built". The finger check proved itself by a copy with its bar raised to 46: it flagged the side title's 45.0 CSS px
   rows (a game pixel 1.67) and passed the desktop.
6. PRE-EXISTING, left: the Arabic legend's rows and the Arabic subtitle's ink vary from load to load; an Arabic label's
   ink hangs 1 px under its 17 px button on main as here (desktop rows in ar-XB are 17 on main too: UI_bh(13) = 17).
   Which labels it shows on varies with the load.

#### CHANGELOG lines (for the section the lander opens)

**Emberdeep**
- The title's menu stays under its head in every language: the subtitle reckoned in the language's font, the menu's rows
  closing up where they won't fit over the legend, then (with a mouse) no taller than their words, then in two columns
  either side of the hero (the play file's seven items in Chinese or Arabic ran over the subtitle at a laptop's size).
  Rows a finger tall never shrink: on a phone on its side, where two columns won't fit under the head (the play file's
  nine with a save, in Chinese or Arabic), they stand either side of it. The logo drawn higher where the letters are
  taller, clear of the subtitle. English draws as it did wherever its menu cleared the head.

**Tools**
- ed-lang-test: a text in no panel under a control its own overlay draws after it is a problem (a title's button over
  its subtitle: Part L's rule); the play file's title is a screen of its own, `play-title`, read with a save (its longest
  menu); on both titles the logo's letters keep clear of the line under it and, on a touch screen, every button is 44
  CSS px or more (CONTROLS-TOUCH rule 9); `--screens play-title` where it can't be read fails.

#### Results (round 2)

Probe: `scratch/fix-title2/probe3.mjs` (the verifier's probe2 with more sizes and a
finger measure: each title drawn once more onto a blank canvas, text by text, for the real ink), analysis `analyze3.mjs`.
main = main's built pages (v0.149.0, sha1 checked), after = this worktree.
- Phones and tablets (`fix-title2/phones/`, `phones.log`): both pages x 18 sizes (390x844@3 and 844x390@3,
  667x375@2, 568x320@2, 740x360@4, 932x430@3, 375x667@2, 320x568@2, 360x740@4, 1024x768@2 and 768x1024@2, 454x320@2 and
  320x454@2, 640x360@3 and 360x640@3, 430x932@3, 480x320@2, 454x320@3) x 4 languages x save or none = 288 titles.
  - a button under 44 CSS px: main 0, after 0 (smallest 44.0).
  - the head's ink under a button, or buttons over each other or off the screen: main 156 titles, after 5, all at
    454x320@3 (the last resort above: 4 in the play file, ar-XB / zh-XC / en-XA with a save and ar-XB without; 1 in
    Emberdeep's page, ar-XB with a save). Main ran over the head there too, worse (a button off the top).
  - beside the head: 14 titles (the play file with a save in zh-XC and ar-XB at 844x390, 667x375, 568x320, 740x360,
    454x320@2, 480x320, 640x360), rows 44-45 CSS px, gaps of 4; e.g. `phones/after/play-side-zh-XC-save.png`,
    `play-se2side-zh-XC-save.png` (the subtitle in two rows between the columns), `play-s9side-ar-XB-save.png`.
  - English and en-XA: 132 of 144 the same as main (all 12 that moved ran over the head on main), including
    740x360@4 with a save (MINOR 2): menu at 56, the subtitle's ink foot 56, rows 33/37 as main.
- Desktop (`fix-title2/desk/`, `desk.log`): both pages x 1280x720, 1600x900, 2100x900, 1200x900, 1920x1080, 1024x600,
  800x450 x 4 languages x save or none = 112: main 56 titles with the head under a button or the logo into the
  subtitle, after 0; English and en-XA 56 of 56 the same as main; zh-XC and ar-XB at least 2 px clear of the ink.
- No page errors in any of the 400.

Commands:
- `nice -n 19 node tools/build.mjs`: built; run twice, index.html and examples/emberdeep.html byte for byte the same;
  only those two built files differ from main.
- `node tools/ed-syntax.mjs --all`: ok, 51 files. `node tools/ed-words.mjs --strict --ids`: ok.
- the language suite on main's play file with the new checks: FAILED 7 (as in 5 above), 47 s.
- the suites test-run chose: see "Suites (round 2)" below.

#### Suites (round 2)

The suites `test-run --list` chooses for 90-scenes.js and ed-lang-test.mjs, all of them, nice, in three lanes at once
(the machine's load 6 to 12), ed-hub alone after; logs in `scratch/fix-title2/suites/`:
- version, syntax, doctrine, map, ed-words: ok (0 to 1 s each; doctrine and map again after the DESIGN.md edit: ok)
- ed-lang: exit 0 in 283 s: all passed, 333 screens in en-XA, zh-XC, ar-XB (play-title with a save among them; the new
  title checks on all 18 title screens)
- ed-controls 172 s (8 scenarios), ed-codex 38 s (5), ed-character 108 s (wanderer, codex, dan), new-character 52 s,
  ed-tune 5 s, ed-scenes 15 s, ed-reel 238 s, ed-clips 45 s (41 checks), determinism 29 s, replay 129 s, labs 221 s
  (190 links; the play file's 10 pages letter for letter, 124 routes), quarter 86 s, catalogue 2 s, hub 97 s (13),
  ed-hub 87 s, ed-attract 987 s (all 77 passed, "9.5 s idle on the title starts nothing, 10.5 s the first clip"): all
  exit 0.
- the language suite on main's play file with the new checks (`fix-title2/lang-main-play.log`; main's page copied into
  check-output for it, since removed): FAILED 7, as in finding 5.
- the final build after every edit: index.html and examples/emberdeep.html byte for byte the builds the suites ran.

#### Left as it was (seen, not in this brief)

- Where one column only just fits under the head (zh-XC/ar-XB at 1920x1080 in the play file with a save, gaps of 2),
  the hero, who stands just above the menu, is behind the logo and the subtitle; English's own TV play file with a save
  already has his head behind the subtitle, so a rule giving him room would move English: not done.
- On a phone held upright the play file's 8 or 9 rows stand so low that the camera's reach (±150) can't lift the hero
  above them: he is behind the first button, on main as here.
- Two columns are filled left column first in Arabic too (as the phone on its side always has).
- 454 x 320 at 3x on its side (a game 341 wide): nothing fits a finger's rows clear of the head; they stand over it as on
  main. Pages or a third column would do it; not built for a size no suite plays and no phone of the standard has.


