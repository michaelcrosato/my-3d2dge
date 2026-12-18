# Handoff: Emberdeep on 52in1

> **Status (2026-12-17, at v0.169.1): done, Parts A to M.** Everything is in the one game 52in1 has of this repository, `my-3d2dge`, the play file,
> one of its Top 52 (D250): v0.167.3 went in first (2026-12-17), and v0.169.1, with Emberdeep's online rounds, takes its place the same day. Which build
> the wall has now its own page says (Emberdeep's title), and 52in1's `PATCH-NOTES.md` when it came; `drive-emberdeep-foundry` stays for now.
> Each part's version and commit are in [Progress](#progress). [Where it stands](#where-it-stands-2026-12-17) says what was found at the hand-in and
> where it went, what a person should still play, and the owner's open calls; [Part M](#part-m-the-hand-in-the-owners) how the next build goes in, which
> is what this file stays for. The designs the parts were built from
> are folded away, their text in the commit of v0.166.0: `git show 744d00c1:docs/HANDOFF-52IN1-G.md`, and the same for `-HI`, `-J` and `-KL`. Written at
> v0.143.0 (`79b7e33c`) from 52in1's three standards as published that day (AI Hub Session Protocol v1, client 1.4.0;
> AI Hub Catalogue v1; AI Hub Languages v1), my-game-matrix's attract mode `attr-10s-v3` and multiplayer `mp-hub-v6`, a run of 52in1's catalogue
> checker on Emberdeep's page and the play file, and an audit of Emberdeep's code. Parts A to L land in order, each as
> versions of its own; Part M is the owner's. When a part lands, its row in [Progress](#progress) says where. Where a
> standard has changed since, follow the standard and write down here what changed.

**In short** (as written at v0.143.0). 52in1 shows the play file (`index.html`) as `my-3d2dge`, a Tech demo with no sessions, at v0.140.0.
Emberdeep is not on the wall as a game of its own. This plan makes it one: a page with the catalogue's head, ready for
translation, an attract mode built of clips a filming tool can call, and play together in every mode the standards
name: online parallel, ghost, moments, and a shared world played co-op and versus; on one device same-screen co-op and
versus, and split-screen co-op. Its hero takes the moves the engine's roaming hero gained in v0.125.0 to v0.143.0 where
Emberdeep's depths can use them. At the end one package, `examples/PACKAGE/`, holds Emberdeep and a refreshed play
file with every check passed, and waits for the owner's word to go to 52in1.

**The order** is the parts' letters: the head and the words first, so every later part writes its words as lines;
parallel before ghost (a ghost race is a parallel round with company); the scenes (E) before the moments that use
them, Part G adding the clips and moments that show its moves; several heroes in one world (H) before split screen
and the shared world, which both stand on it.

## Where it stands (2026-12-17)

**Done:** Parts A to L, and the fixes found along the way, each a version of its own: a signed number right to left (v0.148.1), the bag's
powers list (v0.148.2), the suites' wall-clock checks (v0.151.1), a failed boot's message, an execution's sound, loot names under
a depth's card, a ghost's name and the autopilot on an icy waystone (v0.153.1 to v0.153.5), the play file's size (v0.156.1) and the
page's (v0.162.1), a joined player's rumble and keys (v0.158.1), the camera through a round's 3-2-1 (v0.159.1), the layouts in the
three test languages (v0.166.1 to v0.166.3), and the suites' browser, which a controller in use on the machine could steer (v0.167.3). Every
version from v0.153.0 on has had the whole `npm test` at its own commit (2026-12-16 and 17); what failed there passed when run alone, or was the
suites' own fault, mended in v0.167.3.

**Left:** nothing of the plan. A package is written anew after any change to the games: `node tools/package.mjs --check` on a clean main.

**Found at the hand-in** (2026-12-17, each measured), and where each went:

| What | How big it was | Where it went |
| --- | --- | --- |
| The play file played none of Emberdeep's online rounds. | all five modes, in the game that is in the Top 52 | v0.168.0 (D250): it plays every one |
| It showed nothing until all of it had arrived. | 5.5 s to the title on a phone on good 4G, 13.0 on slow | v0.168.0 (D251): 2.7 and 5.2 |
| A full run of the suites took three hours, twice for a change to the engine. | 172 to 190 minutes, one suite after another | v0.168.1 (D255): 50 to 60 minutes, five at a time, and never twice on one tree |
| The play file came near this repository's own limit. | 14.4 of 15.2 MB | v0.168.1 (D252): no file has a limit |
| A slime's pounce never landed. | 0 of 24 in 80 s; slimes are a fifth of depth 1's monsters by weight | v0.168.2: 20 of 22, its numbers as they were |
| In a race on 52in1, the hub's scores lay over Bag, Map and Back on a phone and took their taps. | parallel and ghost rounds, until the player folded the scores | v0.168.2 (D256): the buttons stand clear |
| A long skill name broke inside a word on its touch button. | Lightni-ng, Returni-ng; looks only | v0.168.2: whole, in smaller letters |
| Accented capitals in the 3 x 5 font read as other letters. | 26 letters (É as 2, Ñ as R), the full engine's small labels | v0.168.3 (D257): the letter whole, its accent over the line |
| 52in1's translator can't reach most of Emberdeep's words in the play file. | no problem: 52in1 translates nothing, and a translation made by hand reaches every line | D253 |
| The host wins versus online more often than not between equal autopilots. | no problem of a check's: balance is the players' | D254 |

**What no check here can say** (everything was played by autopilots, stand-in controllers and scripted keys; a person should play it):
- online with people and their own connections: how versus feels, where a rival who runs is struck where the host has him and not where you saw
  him (D231);
- a split screen on a real phone or TV: the head says two views, judged by shares of a frame on this machine (D215);
- the party's leash and gathering, and real controllers.

Who wins is not on this list: balance is the players' (D254), and what people who played say is what changes a number.

**The owner's calls, open:**
- `drive-emberdeep-foundry`: it stays for now, and the owner may take it down later (2026-12-17).
- No translation work until the owner starts it (D261, 2026-12-18): nothing is translated and no screen is mended for another language before then.
  Then: translations are the owner's own pass, by hand (gpt-6.2-sol at max); 52in1 translates nothing (D253). A `game-translations` block in the play
  file's head reaches every line of Emberdeep's, whether that head lists it or not (tried on 2026-12-17).
- D165: a panel open on the title stops the attract mode's count, a deviation from attr-10s-v3's letter; one line undoes it.
- D174: the Wanderer's Ember Bolt, cast the instant after a calm pose, leaves up to 8 units off, because the engine's Humanoid eases its own
  move weights out; the fix is a small public engine way to empty them, in both editions.

**For whoever changes a part:** a new word is a line, as ever; a new screen went into `tools/ed-lang-test.mjs`' list with it (DESIGN.md, "What a
screen owes the three test languages") until D261, and owes it nothing while translations wait for the owner; a check that fails only on a busy machine is run alone before it is believed, then the test is mended, never the game.

## The standards

Read each original before a part that rests on it: they change, and they win over this summary. 52in1's repository is
checked out at `/home/micha/dev/52in1` (its `lib/hub/` matched the site on 2026-12-13); the hub's own test of a game
is its `scripts/hub-check.mjs`.

| Standard | Where | Its tool |
| --- | --- | --- |
| Sessions | https://52in1.com/lib/hub/README.md | the client `session.js` (1.4.0, MIT) and the harness (`harness.html`, `bridge.js`, `round.js`) |
| Catalogue | https://52in1.com/lib/hub/catalogue.md | `catalogue-check.mjs` |
| Languages | https://52in1.com/lib/hub/languages.md | the engine's side is done: section 6b, `docs/LANGUAGES.md`, `tools/lines.mjs` |
| Attract mode | my-game-matrix `matrix.config.json`, `dimensions.attractMode`, `attr-10s-v3` (quoted in Part E) | my-ai-marketing `tools/footage/capture.mjs` films it |
| Play together | my-game-matrix `mp-hub-v6` (below) | the session harness, in each online mode |

**What changed in them since the plan was written** (read again on 2026-12-16; `vendor/hub/` re-pinned that day, v0.167.0):
- Sessions: the client, the harness, the bridge and the round are the same files; its page now sends a one-file upload to a guide of its own.
- Catalogue: a new optional tag, `hub:play-start`, with the signal `52in1:playing` (Emberdeep has it: D248), which the checker reads
  (`catalogue-check.mjs`, the one file that changed); `0.jpg` is the only screenshot a wall card shows; some filters have
  other names; anyone signed in may upload a game. Nothing of ours is asked to change by these.
- Catalogue, again on 2026-12-17 (52in1 `f58066af`, the owner's word there): `hub:tags` is every tag of the list that fits, at least two, where it was
  two to five, and phones are dealt only games tagged `touch`. Emberdeep's head names its fifteen and the play file takes them
  (D258); the checker was re-pinned (v0.168.4).
- Languages: a game brings its own translations; 52in1 makes none (D253). Its hourly import had still sent each new game to a model; the owner had
  that step taken out on 2026-12-17 (52in1 `9a0c0ed7`), and with it the checker's own checks of a page's `game-lines` and
  `game-translations` (re-pinned again, v0.169.1). `node tools/lines.mjs <page> --check` still holds ours to the standard.

`mp-hub-v6`, word for word: "Support 52in1 sessions: follow https://52in1.com/lib/hub/README.md and pass the harness
check in each online mode. Parallel is required, and ghost too when the game allows it. Also add these when the game
can support them. Online: shared-world co-op and versus. On one device: same-screen co-op and versus, and split-screen
co-op. List every mode in hub:multiplayer. Each mode should extend the core game, not reshape it, unless the core game
is multiplayer." The session protocol adds moments: a new game offers at least five.

## Where things stand (v0.143.0)

- **On the wall:** `my-3d2dge`, the play file at v0.140.0: `Tech demo`, `hub:session` 0, ten languages 52in1
  translated, three covers. Its head has none of the catalogue's tags: 52in1's entry was made for it. 3,505 games are
  on the wall, 782 of them built on my-3D2dge; one other is called Emberdeep (`drive-emberdeep-foundry`).
- **The checker** (`catalogue-check.mjs`) on `examples/emberdeep.html`: 49 checks, 10 failed (no `hub:catalogue`,
  description, icon, type, genre, tags, controls, model, session, `game-lines` block), and notes for `hub:effort`,
  `hub:harness`, `navigator.hid`, `localStorage.clear()` and three dialogs. On the play file: 48 checks, 10 failed (the
  same tags, and `names` missing from its block).
- **Scenes:** `title`, `town` (the Lantern Quarter; a house is `town` with `ED.L.inside`), `level`, `proving`,
  `gallery` (99-start.js). The title's menu: CONTINUE, NEW GAME, EVERY PAGE and TO CHECK (play file only), CHARACTER,
  PROVING GROUNDS, GALLERY, SETTINGS. A depth: `levelScene.enter` (90-scenes.js) runs `recipe`, `buildLevel`,
  `populate`, `dropIn`, the level card and BUS `levelStart`; the exit waystone opens once no boss lives and standing on
  it 0.7 s calls `levelCleared`, then `descend(depth + 1)`. Bosses at depths 5, 10 and 15, then one every fifth. The
  descent is endless: a death opens the death panel (back to Emberhold, or the waystone to depth n, for a tenth of the
  gold). The Proving Grounds are endless waves, a boss every tenth.
- **What could score a round:** the level clock `L0.t` and best time per depth `h.best`, kills (`ED.stats.kills`),
  the `RUN` record (time, kills, items, gold, depths since leaving town), `h.maxDepth`, `PROVE.wave`; `bossWake` and
  `bossDown` bracket a boss fight.
- **Randomness:** a depth's seed is `RNG('emberdeep:' + depth + ':' + visit)` (50-levels-core.js), so a fresh hero's
  first visit to a depth always has the same layout, packs and wardens (streams seeded from it). Combat rolls use
  `rnd = RNG(Math.random() * 1e9)` (00-core.js) and about 430 direct `Math.random()` calls in 28 files. No `Date.now`;
  `performance.now` times slow motion, menus and the automatic quality.
- **Storage:** through `E.store` (prefix `my3d2dge:`): `ed:save`, `ed:save:<id>`, `ed:diff`, `ed:opt`, `ed:tune`,
  `ed:tune:ovr`, `ed:character`, `ed:controls`, `ed:dev:tier`, `ed:menu:tab`, `ed:quarter:left`, `front:tried`; the
  engine's `settings:<page>` and `record`, and `lang:<page>` unprefixed (the languages standard's own key). The one
  `localStorage.clear()` is the engine's session replay (section 23).
- **Sound:** music (`OPT.music`) and effects (`OPT.sfx`) are Emberdeep's; the engine's audio already multiplies them
  by `AIHubSettings.music` and `.effects` and follows `change`. Rumble scales by the game's own setting (the hub scales
  it by the player's).
- **Words:** `E.t` only in the Lantern Quarter (57-quarter.js, 66 `quarter.*` lines in `57-quarter.lines.json`, which
  the play file's head carries: `<!-- @play-lines src/emberdeep -->`). Everything else is English in the code: about
  2,200 distinct phrases (3,500 with one-word names), some 420 of them the developer's tuning and tools pages. No
  Language menu (the engine's standard menu is off, `menu: false`).
- **The attract demo:** after 28 s idle on the title it plays one random depth (1 to 15) with a fresh hero of level
  3 + 2 x depth and random gear, the autopilot at the controls (93-autopilot.js), until any input, 70 s or the hero's
  death, then the title; it loops. No cheats, no clips, and a "DEMO • PRESS ANY KEY" line over it.
- **Hiding the HUD:** H or Settings > Interface (`UI.hideHud`, not saved) hides the HUD, bars, the level card, prompts
  and notices; not the HTML touch buttons, the demo line, the Proving Grounds' wave line, panels or the talk box.
  *Changed at Part E (D166):* H hides a boss's name card and the Proving Grounds' wave line too; `?noui` hides the rest
  while a scene plays.
- **Addresses it reads:** `?view=`, `?character=`, `?mechs=`, `?lang=`, `?record=1`; hashes `#town`, `#quarter`,
  `#depth-N`, `#proving`, `#gallery/...` and the quarter's own (99-start.js). `window.__ed` and `game.debug` are
  always there.
- **The hero:** one `ED.hero`, read from `game.input` (or its bot's): one keyboard and mouse, one pad, touch. Its own
  controller (20-hero.js `updateHero`), not an `E.Mover`: no jump; a dodge that is a forward somersault with charges
  and i-frames; a rig state built each step (20-hero.js 318-334) for the Wanderer's `E.Humanoid` or a character's own
  rig (Codex, Dan: procedural, `ownLayers`); 15 motion-capture moments for a Humanoid (96-hero-clips.js). Companions
  are AI only (`ED.allies`). The level is a flat `E.TileMap` (floor tags pit, water, deep, ice, lava, web, blood,
  snow); nothing pushable, no ropes, no moving platforms.
- **The engine's play together:** several local players (`game.players`, `addPlayer`, `allowJoin`,
  `Input.halfKeys`: section 10j), split screen (`game.splitScreen(n)`, 2 to 4 views), a camera that frames several
  actors (`cam.frame(targets)`); the kart, zero, road, special, sports, brawler and puzzle kits use them. No network
  layer: `E.session` is the local recorder.
- **Against the hub's rules:** `confirm()` (62-developer.js, Reset all tuning) and `prompt()` (the tuning's copy and
  paste); `location.assign` for EVERY PAGE, "Every page ↗" and the quarter's PLAY buttons (57-quarter.js
  `TOWN.open`); `location.reload()` to start a recording. No network. The picture fills the window, at a whole-number
  scale capped at 640 x 330 game pixels (1000 tall upright): bars only where a cap is hit.

## Calls this plan makes

Each is logged in `docs/DECISIONS.md` when its part lands (D145 was the next free number on 2026-12-13).

1. **Emberdeep is a game of its own on the wall; the play file stays the Tech demo.** The Game is
   `examples/emberdeep.html`, the page the play file already carries as its home. 52in1's `my-3d2dge` (the play file,
   Tech demo, `hub:session` 0) is refreshed in the same package, so the wall never shows two Emberdeeps of different
   builds.
   *Changed by the owner, 2026-12-17 (D250):* one game, the play file, which plays everything Emberdeep plays, its rounds too.
2. **The name.** Another game on the wall is called Emberdeep, so ours shows its tagline beside its name: the title is
   `Emberdeep — TAGLINE`, a tagline that stands on its own (at most 60 characters). Its file is
   `emberdeep-vX.Y.Z.html`, slug `emberdeep` (free on 2026-12-13).
   *Changed at Part A (D146):* the wall tells namesakes apart by the model and the effort first, not by the tagline
   (52in1's `scripts/lib/names.mjs`: a `nameTag` in its overrides, then the model and effort, then those with a short
   subtitle). Ours shows as "Emberdeep (Opus 5.5 xhigh)" where the names collide, beside the other's "Emberdeep (Opus
   5.5)", and its marquee shows its tagline. The title stays `Emberdeep — A hack-and-slash that descends forever`; the
   online check's warning about the namesake is written down in A7.
   *Found at Part L-1 (D244):* the namesake is an early build of this Emberdeep (engine v0.6.0, the depths beneath
   Emberhold), so whether this build replaces it or both stay is the owner's, asked in Part M.
3. **The package is made, never kept.** `examples/PACKAGE/`, beside the game's page, written by a tool and ignored by
   git: its screenshots are JPEGs, and the repository keeps no binary files.
4. **The session client is pasted unmodified.** The protocol requires 52in1's own `session.js`, byte for byte, as the
   page's first script (the hub swaps an unmodified copy for each new version). It is pinned in `vendor/hub/` with the
   harness and the checker, fetched by a tool and verified by hash, as three.js and Rapier are: the one script in a
   game the repository did not write, an exception to "no dependencies in the games".
5. **Sessions are an engine module,** `engine/modules/hub.js` (`E.Hub`: `E.session` is the recorder's name), so any
   kit can join sessions later; Emberdeep is its first user.
6. **One registry of scenes** (`def('scene', id, spec)`) feeds the attract mode's clips, the moments and the
   screenshots: a scene opens straight into a part of the game, set up the same way every time.
7. **Emberdeep keeps its own hero controller.** The new moves come in as the poses and the few behaviours its depths
   can use, not by making the hero an `E.Mover`.
8. **The play file keeps its budgets** (D125: a head of 120,000 B, a file of 14.5 MiB, 52in1's upload limits). It
   carries the Lantern Quarter's lines as now; the standalone Emberdeep carries all of them, and is the translated one
   on 52in1. (Raising the play file's head budget instead is the owner's call: the 128 KB limit binds uploads, and the
   play file goes in by `pnpm ingest`.)
   *Changed by the owner, 2026-12-17 (D252):* no file has a budget.

## Part A. The head and the hub's house rules

- **A1. Emberdeep's head, in the catalogue's order** (`src/emberdeep.template.html`): `<!doctype html>`, `<html
  lang="en">`, `<meta charset="utf-8">`, the session client (from Part C), the viewport, `<title>Emberdeep —
  TAGLINE</title>`, `description` (one or two plain sentences, at most 200 characters), `theme-color`, `<link
  rel="icon">` (a square emblem drawn for it, as an SVG `data:` URI, at most 32 KB), `hub:catalogue` 1, `hub:type`
  Game, `hub:genre` RPG, `hub:tags` (2 to 5 from the lists, since 2026-12-17 every one that fits; `isometric`, `action-rpg`, `dungeon crawler`, `gamepad`,
  `touch` is a fair set: `gamepad` and `touch` only while it plays fully on each), `hub:controls` (keys first in the
  catalogue's keycap words, `Square`, `Cross`, `left stick`, at most 160 characters, from `INPUT` in 00-core.js),
  `hub:model`, `hub:effort` and `hub:harness` (the model and tool that build this part: `Claude Opus 5.5`, `Claude
  Code`), `hub:session` 0 until Part C, `hub:dualsense` (what the DualSense module does: the wall lists light bar,
  adaptive triggers, motion, touchpad and speaker for the play file; check each), the `game-lines` block (Part B), then
  everything else. No script or style before the tags but the client.
  *At Part A (D150):* `hub:effort` is `xhigh`, the effort the run that built it ran at (a run at another effort writes
  its own, in both heads). The client waits for Part C (pasted with `hub:session` 0 the checker warns that it is for
  sessions only). `theme-color` is the light bar's ember orange (`#ff8a2a`), which 52in1 reads from the file; outside
  52in1 the page sets its bar back to the game's black as it loads (99-start.js), so a phone's bar is as it was.
- **A2. The play file's head** (`src/labs.template.html`): the same tags as the Tech demo it is (`hub:type` Tech demo,
  `hub:genre` Tech Demo, `hub:session` 0), and `names` in its block. Its head stays under `LIMITS.head`.
  *At Part A:* the tags are `PLAY_HUB` in `tools/build.mjs`, written in the catalogue's order around the template's
  `theme-color` (`<!-- @play-head description -->`, `<!-- @play-head tags -->`), in the play file only (the Labs page has
  none). Its block carries the quarter's lines only (`<!-- @play-lines src/emberdeep 57-quarter -->`) and the names of
  every part, so Part B's lines stay out of its head (call 8; Emberdeep's page in it has a block of its own, which the
  bootstrap merges the root's into): 99,038 B of 120,000. Its `gamepad` tag is the wall's: its games and kits play on a
  pad, but the list (EVERY PAGE) reads none yet, so a player on a pad leaves it by the hub's PS bar; pad navigation for
  the list is a fix of its own.
- **A3. Storage.** Keys stay under `my3d2dge:` (Emberdeep's under `my3d2dge:ed:`); the engine's replay restore removes
  the page's own keys instead of `localStorage.clear()`, in both editions (the play file carries the agent edition's
  copy too). Nothing touches a key starting `ai-hub:`.
  *At Part A (D149):* the agent edition has no session recorder and no `localStorage.clear()`, and the play file's
  second copy is the minified full engine, so the one fix in `engine/my-3d2dge.js` covers every copy. The recorder keeps
  the engine's keys (`my3d2dge:`, which on 52in1's shared origin are every my-3D2dge game's) and the page's `lang:` key,
  and a replay removes and writes only those. Its switch (`my3d2dge:record`) is still the origin's, as
  `docs/HANDOFF-FRONT.md` knew: on 52in1 Settings, Tools offers no Start recording now (a reload drops a session).
- **A4. No browser dialogs.** The developer panel's `confirm()` and `prompt()` become the game's own (its dialogs, an
  input in them, the clipboard). Reword the two comments the checker reads as dialogs (`alert ('!')` in the engine's
  noise comment, `'[E] Talk to Bram'`) so the check is quiet.
  *At Part A:* the two comments were Emberdeep's (32-wardens.js, 61-controls.js). The play file also had the Stress
  Test's `prompt()` (Copy camera link, now a box under its buttons) and the kits' helper `prompt(action, words)`, which the
  checker reads as a dialog (a note, A7).
- **A5. Nothing leaves the page that has nowhere to go.** In the standalone page on 52in1 there are no pages beside it:
  the quarter's PLAY buttons, EVERY PAGE and "Every page ↗" show nothing that navigates (say where the page is: the
  my-3D2dge play file), unless the address is one this copy carries (57-quarter.js already asks for the play file).
  The package's copy says it stands alone (a flag the package tool writes, as the stamp writes the build).
  *At Part A (D148):* the flag is `<meta name="my3d2dge:standalone" content="1">` (no script may come before the tags
  but the client), read by `TOWN.standalone()`. The Workshop's notes to check stay in that copy, without PLAY (the
  default; the owner's to change).
- **A6. The rest of "In the hub":** the picture reaches every edge at 1600 x 900, 2100 x 900, 1200 x 900 and a phone
  either way up, and follows a resize (if a cap leaves bars at any of them, draw past the cap); keys by `event.code`;
  `?lang=` followed and the rest of the address ignored; nothing errors in the console. PS and Create + Options are
  already the hub's (engine `Input`, docs/CONTROLS.md).
  *At Part A (D149):* those four shapes and a phone at its own density filled already; bars were at a phone on its side
  at a pixel ratio of 1 (844 x 390) and at odd shapes (near-square, 32:9, very tall), so the caps are gone. In the play
  file EVERY PAGE and "Every page ↗" keep the address's `?lang=`, and so do the list's links, as PLAY did.
- **A7. A suite that keeps it:** the checker, run offline on `examples/emberdeep.html` and the play file, fails on any
  `✗` but the screenshots (a package's) and on a note not written down here. The `navigator.hid` note stays: the
  DualSense module opens a controller only outside the hub, and in it reads `AIHubSettings.dualsense`, as the
  catalogue says of this engine.
  *At Part A:* `tools/catalogue-test.mjs` (`npm run test:catalogue`; its `ACCEPTED` holds these). The notes written down:
  - both pages: "the page opens a controller itself (navigator.hid)": the DualSense module opens one only outside the
    hub; in 52in1 it never does, and reads `AIHubSettings.dualsense`;
  - the play file: two lines that "show a browser dialog", each the kits' own helper `prompt(action, words)`
    (src/starter/00-shell.js, src/starter3d/00-shell.js), which names the player's key for an action: no dialog, though
    the checker's rule reads one in its name (the suite checks that each line it names is that helper);
  - online only (Part L), compared with 52in1's `data/games.json` of 2026-12-13: Emberdeep's namesake, "the wall already
    shows a game called "Emberdeep" (drive-emberdeep-foundry): this one would show as "Emberdeep (Opus 5.5 xhigh)"" (call
    2; a `nameTag` is 52in1's to set). Nothing else.

- **A8. Brought forward:** C1's vendoring of the hub's files (A7 needs the checker) and B1's block (the checker fails
  a page with no `game-lines` block) land with Part A.

Done when the checker passes both pages offline but for the screenshots, and Emberdeep plays as before.

## Part B. Words: Emberdeep ready for translation

The engine's side is done (section 6b). Emberdeep's is not: its page has no `game-lines` block and most of its words
are in its code.

- **B1. The block** (lands with Part A, A8). The build writes Emberdeep's page a `game-lines` block as it writes each kit's: the engine's lines
  and its modules' (`tools/lines.mjs`), and Emberdeep's own from `src/emberdeep/*.lines.json` (`{ lines, notes, max,
  names, brief }`). `node tools/lines.mjs examples/emberdeep.html --check` passes.
- **B2. Every word a player reads becomes a line,** shown with `E.t(id, values)`: menus, the HUD, prompts, notices,
  cards, tips, items and their stats, skills and passives, monsters, bosses, depths and mechanics, the townsfolk's
  talk (Harrow, Seren, Cobb, Ilsa, Pip, Bram, Finch), the shop, deaths and the gallery. Whole sentences with
  `{blanks}`, plural forms on `{count}`, keys as `{key:action}`, numbers through `E.lang.num`; ids that say where a line
  shows, kept once published. Saves keep ids, never sentences. The developer's tuning and tools pages (01-tune.js,
  62-developer.js) stay English, out of the block. A tool lists what is left (string literals that reach `notify`,
  `showCard`, `P.text`, the menus and the panels), so the work is measured, file by file.
  *Set up (before the parts are converted):* the convention is `src/emberdeep/DESIGN.md`, Words (a lines file a part,
  ids by registry kind or by the part's own area, `TX`/`TXS`/`CAPS`/`NUM` in 00-core.js, `fmt` and `pct` in the player's
  language, no English fallback in the code); `94-tips.js` is the worked example, its English the same to the byte. The
  tool is `tools/ed-words.mjs` (`--total`, `--files`, `--strict`; `--ids`, the suite `ed-words`: the lines files and the
  code agree). `ed-build.mjs` and `new-character.mjs --test` write the block into their test pages too.
  *At Part B (D154):* 40 lines files, 3,092 lines, 75,790 characters of English; `ed-words --strict` passes every
  part. Emberdeep's head is 545,231 B: 52in1 weighs a head's catalogue entry (776 B), not its lines, so the catalogue
  suite holds the entry to 128 KiB and the file, with 79 translations, to 25 MiB (about 22.8 MiB today); the play file
  keeps D125.
- **B3. Names and the brief.** `names`: Emberdeep, Emberhold, the Lantern Quarter's people, Codex, Dan, and the
  bosses' names that are names. `brief`: no story, one depth after another, each named for the element it brings; the
  tone; who speaks and how; the hero (each character's own); what a translator would ask.
  *At Part B (D155):* 26 names; myth's names in item names off the list; names shown alone are lines.
- **B4. A Language menu** on the title (where a restart costs nothing), listing the languages the page has, each in
  its own language, shown only when the address has no `lang` (the engine's `E.lang`: choosing, saving under
  `lang:<page>`).
  *At Part B:* LANGUAGE after SETTINGS on the title (90-scenes.js), an HTML window of the page's languages, a choice
  through `E.lang.choose` after the hash is dropped.
- **B5. The three test languages,** in a browser test: `?lang=en-XA` leaves no text without brackets on the title, the
  menus, the HUD, a depth, the bag, the skills, the tree, the shop, a boss and the death panel, and no `]` cut off;
  `zh-XC` shows no `?` or empty box and wraps; `ar-XB` runs right to left.
  *At Part B:* still to do as a test of its own (v0.146.x): the probes so far ran in Node's stand-in page. Its
  exemptions: the logo (EMBERDEEP) and the version line, a language's own name in the Language window, Cobb's signpost
  (scenery), the Tuning and Tools pages and the Tools switches' words over play, the Gallery's Objects reel's shape
  ids.
  *At v0.147.1:* `tools/ed-lang-test.mjs` (the suite `ed-lang`) plays the page in a browser, in the three test
  languages on a laptop and a phone held either way: 315 screens, each held to the rules above, every one passing. Its
  first run found 494 problems, every one fixed (taller rows in Chinese and Arabic, longer lines in en-XA, wrapped rows
  from the right). One more exemption: the boot screen's system check (`E.diagnose`'s report, debug text).
  Settings > Keys & help's guide to the Tuning pages became `dev.guide.*` lines.
- **B6. Every later part** writes its words as lines from the start.

## Part C. Sessions: the module, the harness, and parallel

- **C1. Vendor the hub's files** (lands with Part A, A8). `node tools/vendor-hub.mjs` fetches `session.js`, `harness.html`, `bridge.js`,
  `round.js` and `catalogue-check.mjs` from https://52in1.com/lib/hub/ into `vendor/hub/`, pinned by hash; `--check`
  verifies them. The build pastes `vendor/hub/session.js` unmodified right after `<meta charset>` in Emberdeep's page.
  Log the exception (call 4).
- **C2. `engine/modules/hub.js`, `E.Hub`.** Its header is its manual (a soft budget of 1,500 tokens, D98), the public
  API only (`engine/modules/README.md`), tested in `tools/contract-test.mjs` on both editions. The protocol for any
  game: `join({ modes, seats, card })` over `AIHub.connect` (null: the game runs as on its own); `ready()`; the clock
  (`AIHub.time()` in seconds, play from 0); streams from `AIHub.rng(label)` shaped as `E.rng`'s; progress at most once
  a second; `result` and `finish` that send once; time-up answered within `graceMs`; `end` (input and sound stop,
  nothing sent after); `leave`; a send clock that keeps 30 messages a second whatever the frame rate (Parts D and J).
  The rules every game keeps while `AIHub.active`: no dialog, and quitting, restarting or a title do nothing.
- **C3. The harness as a suite.** `tools/hub-test.mjs <page>` serves the page beside the harness's files, opens
  `harness.html?game=<page>&players=N&auto=1` in Chromium and waits for `window.__hubCheck.pass` and
  `document.body.dataset.complete`, as `scripts/hub-check.mjs` does: parallel and moments at 1 and 2 players, the
  others at 2, 3 and 4, each on a poor network (`&latency=150&jitter=50&loss=5`), once more with
  `&scenario=host-leave`, a shared world with `&players=2&scenario=server`, and `&mode=...&how=...` for each mode
  `hub:multiplayer` names. Registered in `tools/test-run.mjs`'s SUITES. Four copies of Emberdeep share one page in the
  harness: the automatic quality (95-perf.js) keeps each drawing.
- **C4. In a session Emberdeep opens straight into the round:** no title, quarter, menu, tip, intro or prompt before
  it; the hub's card until Part K. Every seat plays the same hero with the same level and kit (the same start).
  Depth seeds mix in the session's (`'emberdeep:' + seed + ':' + depth`, the seed from `AIHub.rng`), so every copy
  builds the same depths and each round differs. While `AIHub.active`, pause, saving, the town portal, the quarter, the
  developer panel and anything that leaves the round do nothing; the page's storage is the client's empty one.
- **C5. The round: the Descent.** From depth 1 down to the Cinder King (depth 5): his fall is the finish,
  `result({ time })`, lower winning. A hero who falls rises at the depth's entrance three seconds later, the clock
  running. On time-up, `result({ score })`: depth x 1000 plus the depth's progress (rooms cleared, kills). Progress
  each second with a label in the player's language ("Depth 3 · 41 kills"). Measure the autopilot's time to the
  Cinder King first; if a round would run past about eight minutes, end it sooner (the stairs of depth 3) or start the
  hero stronger, and set `hub:session-minutes` from the measure.
- **C6. The head:** `hub:session` 1, `hub:session-players` 1-4, `hub:session-mode` parallel, `hub:session-goal` (at
  most 60 characters), `hub:session-howto` (keys first, at most 80), `hub:session-minutes`, and `hub:multiplayer`
  `parallel 1-4` (each later part adds its mode).

Done when the harness passes parallel at 1 and 2 players, on a poor network and with the host leaving, and Emberdeep
outside a session plays as before.

## Part D. Ghost

- **D1. In `E.Hub`:** a copy's own player sent 30 times a second whatever the screen's rate (unreliable: small and
  late is fine; a frame that comes late sends what it owes, within the burst), and each other player's last states
  kept and drawn about 100 ms behind, moving on every frame.
- **D2. In Emberdeep:** each copy sends its hero's depth, place, height, facing and pose; another player's hero shows
  only on the same depth, as their character's rig, faded, in their seat's colour, their name over it (the hub's, drawn
  as text, never HTML). It touches nothing.
- **D3. The head:** `ghost 1-4` in `hub:multiplayer`, its card lines if they differ (`hub:session-goal-ghost`).

Done when the harness passes ghost at 2, 3 and 4 players, every copy sending 30 messages a second while the round
plays.

**As it landed (v0.148.0, D160).** D1 was C-1's (E.Hub's stream, `Track` and `S.others`); nothing in the module changed.
D2 is `src/emberdeep/98-hub.js` (`hubFrame`, `hubGhosts`, `hubDrawGhosts`; DESIGN.md, Sessions (52in1)): the frame is
the hero's area, character, place, facing and speed and what his body was told this step (`h.rigState`): about 75
bytes while he walks, 110 to 160 on average in a fight, at most about 270 (mid-swing, a skill's own spec travels as its
fields), far under a packet's 1,200; another player shows on the same depth only, as their character's own body (the
Wanderer, Codex and Dan alike), see-through, tinted with their seat's colour, their name over it, a dot on the minimap,
a rise or a descent snapping it to its new place; the seats' chips say the depth each is on, and ✓ once that seat is
done. D3 named `ghost 2-4`, not `1-4`, with `hub:players` 1-4 (a ghost race of one is a parallel round; the checker asks
for `hub:players` once ghost is named), and no card lines of its own. What looking found, beyond the design: an actor
in front of the hero shows him in his x-ray, so the ghosts are drawn with `r.queue` into a canvas of their own; a rise
slid a ghost across the depth for a frame, so a jump no step makes is a new place in the frame's area; out of the hero's
light a ghost was a name in the dark, so it is laid in again over the darkness (the canvas lighting's emissive, which
lights nothing); names landed on the hero and on each other at every start and rise, so a name fades within a few steps
of him, is faint across his body, takes a row of its own and keeps out of the HUD; a frame from another copy is taken
field by field, and a ghost whose frame its body cannot take is hidden, never stopping this copy's world.
`?hubtest=echo` draws the hero's own frames a second behind as a ghost, for filmstrips. 52in1's harness passes ghost at
2, 3 and 4 players and with the host leaving at 3, on the poor network, every copy sending 30 a second and drawing the
others (`tools/hub-test.mjs`); `tools/ed-hub-test.mjs`, 9, holds the rest.

## Part E. Scenes, the attract mode as clips, and ?noui

The standard (`attr-10s-v3`), word for word:

> After 10 seconds without input on the title/menu screen, start a looping AI-played demo or scripted replay
> (arcade/kiosk style); any input exits it. The AI (or replay) can be simple and may cheat freely (infinite health,
> ammo, abilities, noclip, etc). Its only job is to show as much of the game as possible, the attract mode is not
> meant to balance the game.
>
> We also film the attract mode for trailers, social media posts and ads, one clip at a time:
> - Build it as a series of clips, each a scene showing a different part of the game. The loop plays them in order.
> - Let our filming tool call them: window.attract.clips lists the clips' names, and window.attract.play(name) starts
>   that clip from its beginning, whatever is on screen, and returns a promise that resolves when it ends.
> - If it's easy, make ?noui hide the UI (HUD, labels, prompts) so only the game shows.

The filming tool (my-ai-marketing `tools/footage/capture.mjs`) looks for `window.attract` for up to 15 s as the page
boots, but only when the page's HTML names `window.attract` literally or the API is already live; films the title for
5 s as the page opens; then opens the page again with `?noui=1` and films each clip in `clips` order, from the frame
after `play(name)` starts it until its promise resolves, at most 40 s; a `play()` that throws at once is tried once
more 3 s later.

- **E1. Scenes.** `def('scene', id, spec)`: what a scene opens into, whatever is on screen (the title, a menu, a depth,
  another scene): the depth or the quarter (`#depth-N`, `?mechs=` and the Proving Grounds show the way), the hero
  (character, level, kit), where he stands, the seed, what the autopilot does there, how it ends (a time, a boss's
  fall, the stairs). One spec serves the clips (E), the moments (F) and the screenshots (L).
- **E2. The loop.** After 10 s without input on the title or a menu screen (no panel open: a deviation from the
  standard's "title/menu screen", D165, the owner's to overrule), the clips play in order
  and loop, the autopilot at the controls, cheating freely: he cannot die (`DEV.god`), never runs short of mana or
  potions, and may pass what blocks him. Any input (a key, a button, a stick, a click, the mouse moved, a tap) goes
  back to the title as it was, the player's hero restored. Replaces today's 28 s random depth.
- **E3. The clips,** each 15 to 35 s (the tool cuts at 40), each a different part of the game, short stable names (the
  tool files each take under its name). At least: the Lantern Quarter at work; the Powder Vaults (depth 1); a fight of
  spells and loot; the Sundered Bridges (3); the Rime Deep (6); the Cinder King; the Broodmother; Codex and Dan each in
  a fight; the Drowned Aqueduct and the Leaping Spires once Part G's moves are in.
  *As built (D161):* twelve, in the loop's order: `powder-vaults`, `lantern-quarter`, `sundered-bridges`,
  `molten-throne`, `proving-grounds`, `brood-warrens`, `codex`, `rime-deep`, `webbed-lair`, `howling-galleries`, `dan`,
  `shuddering-descent` (24 to 32 s each, 336 s a loop at most; the two fungal depths three apart; their heroes in
  `src/emberdeep/TUNING.md`, "Clips"). Part G appended `drowned-aqueduct` (the thirteenth, G-3) and `leaping-spires`
  (the fourteenth, G-4), and `sundered-bridges` opens on a rope swing.
- **E4. The API.** `window.attract = { clips, play(name) }`, written so the page's HTML names `window.attract`. `play`
  starts the clip from its beginning from any state (another clip's `play` ends the first), returns a promise that
  resolves when the clip ends (by its own end, or input ending the attract mode), rejects for an unknown name, and
  needs no idle wait.
- **E5. `?noui`** (any value) hides the HUD, bars, labels, prompts, notices, tips, the talk box, the Proving Grounds'
  wave line, the touch buttons, the cursor and the demo line: only the picture. The title as it opens keeps its UI.
- **E6. A browser test:** the clips listed; each `play()` resolves within 40 s from the title, from a depth and from
  inside another clip; 10 s idle on the title starts the loop; a key and a tap end it; with `?noui` none of the HUD's
  pixels are drawn.

## Part F. Moments

At least five, eight if the game has them, each from a scene (E1): ID (lowercase letters, digits, hyphens, at most
24), VERB from the protocol's list, 3 to 60 SECONDS, GOAL in at most 60 characters. From the planned descent, for
example:

| ID | VERB | SECONDS | GOAL |
| --- | --- | --- | --- |
| `powder-vaults` | destroy | 30 | Blow up 6 foes with the powder kegs |
| `sundered-bridges` | reach | 30 | Cross the broken bridges to the waystone |
| `molten-throne` | defeat | 60 | Defeat the Cinder King |
| `brood-warrens` | survive | 30 | Survive the brood for 30 seconds |
| `rime-deep` | reach | 25 | Cross the ice to the waystone |
| `webbed-lair` | defeat | 60 | Defeat the Brood Mother |
| `howling-galleries` | reach | 30 | Reach the waystone against the gale |
| `shuddering-descent` | survive | 30 | Survive the Deep Wyrm for 30 seconds |
| `keg-toss` | throw | 25 | Blow up 6 foes with thrown kegs (Part G-2) |
| `drowned-aqueduct` | reach | 40 | Swim the flooded aqueduct to the waystone (Part G-3) |
| `spire-lines` | reach | 35 | Ride the lines across the spires to the waystone (Part G-4) |

*Changed at Part F (D169):* the table above is as landed (the first eight, in the head's order, which is the
registry's), the goals saying "waystone" (the game's word, not "stairs") and the bosses' own names (the Brood Mother,
the Deep Wyrm), and `powder-vaults` added (destroy: the powder kegs, the first depth's own rule). Part G appended
`keg-toss` (G-2), `drowned-aqueduct` (G-3) and `spire-lines` (G-4: the eleventh).

- **F1.** A moment opens straight into its set-up (no title, menu, story or travel), set up from
  `AIHub.rng(info.moment)` so every copy has the same, and waits for play to begin. It reports `result({ won, time })`
  once, cleared or failed; at time-up a survive moment counts as cleared, the rest as failed. Its hero is strong enough
  for the moment to be fair in its seconds: tune the moment's hero, never the game.
- **F2.** `?moment=ID` opens one outside a session (the tests, the harness's `&moment=ID,ID,ID`).
- **F3. The head:** a `hub:moment` for each, `moments 1-4` in `hub:multiplayer`.

Done when the harness passes moments at 1 and 2 players, every moment drawn at least once.

**As it landed (v0.150.0, D169 to D171).** Eight moments, each a scene of `src/emberdeep/91-reel.js` with a `moment` (verb,
seconds, how it is won: the waystone, the boss's fall, six blasts, standing at the end; its own hero, stand, prep and the
autopilot's plan there), its goal a line (`91-reel.lines.json`, `moment.<id>.goal`, the tag's GOAL word for word). F1: the
hub loads the page afresh for each; `98-hub.js` (`hubJoined`) starts its scene, which builds the moment from the scene's
own seed, so every round of a moment is the one measured, and the round's numbers (`HUB.rng(id)`) choose his stand among
six vetted ones (the same on every copy; to reach, six cells apart or more, the depth clear within 190 of every one and
the waystone shown from the start: the HUD's arrow); the world waits for GO; `momentStep` fails it at a fall (no rise)
and at the limit (but a moment to survive), clears it at the waystone, the boss's fall or the sixth foe blown up by a
keg he set off (a keg a foe struck counts for no one: D170), and `result({ won })` goes once, its time the hub's clock;
its HUD: the 3-2-1, the goal under it until 2 s after GO (the depth's card gone by GO, but the Powder Vaults'), the time
left (amber in its last 5 s), the Powder Vaults' count, then CLEARED or FAILED (and waiting for the others), every row
in the player's language (zh-XC and ar-XB looked at). Each moment's hero was measured with the autopilot playing it as a player
would (D171) and a hero left alone, 12 seeds, and a fight must cost the autopilot life: `src/emberdeep/TUNING.md`,
Moments (from the brief's guesses, the King's hero went from 15 to 7, the Rime Deep's from 10 to 12 and its run
shortened, the Brood Mother's from 22 to 14, the Deep Wyrm's from 24 to 17, the Sundered Bridges' run lengthened). F2:
`?moment=ID[&seed=S][&limit=L]`. F3: the eight `hub:moment` tags, `moments 1-4` in `hub:multiplayer`,
`hub:session-goal-moments` and `hub:session-minutes-moments` 4. 52in1's harness passes moments at 1 and 2 players and
with the host leaving, on the poor network, and every moment in a round of three at 1 (`tools/hub-test.mjs`);
`tools/ed-hub-test.mjs` 10 drives a round of three step by step, `tools/ed-reel-test.mjs` 5 holds each moment's tag,
set-up and runs.

## Part G. The hero's new moves

The engine's roaming hero (`E.Mover`) gained them in v0.125.0 to v0.143.0 (the side view's `E.Platformer` some in
v0.122.0 to v0.124.0); the Moves Playground lab showed each one (since v0.170.0 Emberdeep's own playground, under its Gallery: `examples/emberdeep.html#playground`, D259). Bring in what a depth can
use, as poses the hero's rigs draw and the behaviour that needs them:

| Move | Where in Emberdeep | What it adds |
| --- | --- | --- |
| lively: look about, fidget, teeter, panting | everywhere: the quarter, a cleared room, an edge over a chasm or the void | idles beyond the town's hands on hips and the blade check |
| knock: stagger, downed, getting up, turning to the hit, mercy frames | every fight | richer hits than today's knockdown and `getUp` |
| carry and throw | depth 1's powder kegs (`powder`, 45-mechanics-core.js), and anywhere kegs stand | lift a keg, throw it, it bursts where it lands |
| swim | depth 14's deep canals (`flood`, 47-mechanics-b.js) and any `deep` water | a slow swim where he is blocked today; no skills afloat |
| ledge | the void of the islands and ring layouts (depths 3, 13) | a hero who steps or is knocked off an edge catches it and climbs back, or lets go |
| rope swing | a wide gap at depth 3 (`chasm`) | a way across beside the bridges |
| zip line | between the spires of depth 13 (`launch`) | a cable from one island to the next |
| roll | the landing of a launch pad's arc | a roll out of a long fall |

Left out, each with its reason in the part's changelog: the jump chain, backflip, ground pound, stomp, spin jump and
twirl (Emberdeep has no jump button, and its skills are its attacks); shove, poles and monkey bars (nothing pushable
and no high bars on a flat floor; a later depth may bring them).

- **G1.** Choose the way in: the poses through the rig state the hero already builds (the Humanoid draws the Mover's
  states: `Mover.rigState`, engine section 17) with the behaviours ported into `updateHero`, or an `E.Mover` the hero
  hands his body to while he swims, hangs, swings or rides a cable. Write the choice in DECISIONS.
- **G2.** Each move for each character: the Wanderer through the Humanoid; Codex and Dan in their own rigs
  (docs/CHARACTERS.md; `npm run character:check -- <id>` after each change).
- **G3.** A filmstrip for each move and character (`node tools/filmstrip.mjs ... --seed 1`), read before it lands;
  the clips and moments that show them (E3, F) added as they arrive.

**As it landed.** G1 is answered in D172: the moves reach the hero as keys of the rig state `updateHero` builds, drawn
by the Humanoid itself and by Codex's and Dan's own rigs, and a move that needs a behaviour is an ordinary hero action
in `src/emberdeep/24-moves.js` (`MOV`); no `E.Mover` holds him. The core files it touches are D173's exception. Part G
comes in four minor versions, each with its clips and moments: G-1 lively (poses only), G-2 knocks and kegs, G-3
swimming, G-4 the void (ledges, ropes, zip lines, landing rolls).

- **G-1 (v0.151.0).** Stopped at a pit's edge he teeters (1 facing the drop, -1 with his back to it, the side turned
  over with a pause), along a one-lane bridge he balances, winded (his last roll spent) and standing he pants until his
  rolls are back, his head turns to an unaware foe within 90 that he can see or a townsperson within 40; left alone in a
  depth he glances about (3 s), checks his blade (every 9 s, as before), stretches (13 s, every other 36 s round) and
  taps a foot (22 s); in town hands on hips (6 s, as before), a stretch (12 s), a foot tapped (14 s), and from 22 s he
  sits down where there is room ahead of him and no townsperson, dozing from 36 s; a turn, or a townsperson walking into
  him seated, starts it over. The body's poses wait for calm: half a second after his last action, roll or hit, no foe
  that knows of him within 200, no flask at his lips. Codex and Dan each in poses of their own (`docs/CODEX.md`,
  `docs/DAN.md`), and a custom body is held to every move by `checkRig` (eight new rows of `CHAR_STATES`; a look moves
  no hand; `docs/CHARACTERS.md`, A custom body); the gallery's POSES reel shows them; a ghost in a ghost race wears them
  (the frame's `g`). `?moves=off` is the game as before. The balance runs of all three heroes (to depth 15, seed 1) are
  the same to the last byte, and so are 600 steps of the autopilot at each of depths 1 to 15 for each hero with the
  moves off and on (`tools/ed-moves-test.mjs`), which also casts from every body pose: in a fight the shot and the run
  are the same, and for Codex and Dan at once from a calm pose too. The Wanderer's Ember Bolt cast within a fifth of a
  second of a calm pose leaves from where the Humanoid's easing has his hand (up to 8 units after the pant): D174, the
  owner's call.
- **G-2 (v0.152.0).** A crushing blow throws him off his feet (a short hop with the shove, `TUNE.knockHop`; none toward a
  drop or deep water until G-4's catch) and, once up, he blinks, untouchable for `TUNE.hurtInv`. By an unlit powder keg,
  Lift the keg (interact, the touch Use button): he lifts it over his head, carries it (`TUNE.carrySpeed`) and throws it
  with interact or any skill toward his aim (the assist's foe or the crowd where he has none; a ring shows where), 38 and
  his width to `TUNE.kegThrow` away, bursting on the first foe past that, a wall or where it lands; a roll, a flask,
  another action or leaving the level sets it down unlit, a heavy hit lit. The Wanderer, Codex and Dan each hold and
  heave it in poses of their own (three new rows of `CHAR_STATES`, the gallery's Thrown, Carry and Throw), a ghost
  carries one (`g` code 4). The Powder Vaults' clip throws one into a pack once its bolts have done their work; the ninth
  moment, `keg-toss` (throw 25), asks six foes of three waves of husks to be blown up by thrown kegs and the kegs they set
  off (TUNING.md, Moments). The autopilot never lifts a keg, so the balance runs differ only by the knock: 18 runs (three heroes, seeds
  1 to 6), 14 the same to the second, every total within 10%, no new death; the design's bar per depth is not met where
  one knockdown forks a run (the Wanderer's seeds 1 and 5, Codex's seed 1: depth 5 64 to 183 s), so D175 holds G-2 to
  the totals and says why.
- **G-3 (v0.154.0).** Deep water (depth 14's canals, and any `deep` floor) is open to him: walked, rolled, leapt or knocked
  into it he swims, at `TUNE.swimSpeed` (half) of his run, with no skill and no roll (a press is refused, once a second
  told), and climbs out on any bank; the flask works, a blow is a flinch, a foe's storm still runs through the water to
  him, and it puts his burning out. Walkers cannot follow: the level's flow field leads to the last open floor he stood
  on, so they gather at that bank; the autopilot never heads in, and knocked in makes for the nearest bank. The Wanderer
  swims as the engine's Humanoid afloat, Codex skims nose down, Dan lies flat with its crown up; a twelfth row of the
  moves' states holds every body to it, the gallery shows Swim over a pool, a ghost swims (`g` code 1), and slain in the
  water he lies in it. The thirteenth clip, `drowned-aqueduct`: a fight in a pool with Chain Lightning, the storm running
  through it, then the canal swum with the pack gathering at the bank, and out to fight on. The tenth moment,
  `drowned-aqueduct` (reach 40): two halls of the way flooded wall to wall, the one between keeping its foes, so the only
  way to the waystone is to swim twice (TUNING.md, Moments). Each depth played from one same start before and after (112
  pairs of runs) is the same to the last step in 85, every depth's time within 4% over the heroes, no new death; the
  whole runs fork from the first roll over a gap, as D175's did at a knockdown (D178).
- **G-4 (v0.155.0).** The void (an action over it owns his place, `collide: false`: his way is worked out, never simulated,
  so nothing can strand him). **Ledges:** come down on a drop (a roll that ends over it, a blow that throws him, a leap) he
  catches the lip and hangs, climbs back after `TUNE.ledgeWait` or at once on a push, a skill or a roll, and lets go on a
  fresh push away: he falls into the dark and stands on the lip again a tenth of his life the poorer, never slain by it
  (D181: the void has no floor). **Ropes** over the gaps a roll cannot cross, where a chasm runs (two to a level at most,
  26 of depth 3's first 30 visits), "Swing across" by either lip; **zip lines** from island to island, where launch pads
  are (30 of depth 13's 30), "Ride the line" by the high post, one way; **a landing roll** out of a launch pad's long
  flight and off a line. Placed from a stream of the level's own seed on its first step, so a level is otherwise what it
  was. The Wanderer hangs, climbs, swings and rolls as the engine's Humanoid does, his blade put away; Codex hangs by its
  gauntlets, Dan by its scythes; three more rows of the moves' states (hang, rope swing, zip line) hold every body's hands
  to what it grips; the gallery shows them; a ghost hangs and swings (`g` codes 2 and 3). The fourteenth clip,
  `leaping-spires`: a pad's long arc, the roll out of it, a fight, a line ridden into the next; `sundered-bridges` swings
  its first gap and catches a lip. The eleventh moment, `spire-lines` (reach 35): every bridge to his island and the next
  fallen, the two lines the only way to the waystone (TUNING.md, Moments). Measured: D180.

## Part H. Heroes together on one device: same-screen co-op and versus

- **H1. A world of several heroes.** The groundwork every later part shares: a list of heroes where there is one
  `ED.hero`. Monsters choose among them (the nearest who stands, kept a while: an ally they strike only in passing), the
  camera frames them all
  (`cam.frame(targets)`, zoomed out to a limit, then holding each hero inside the view), loot, doors and the stairs
  work for each, the HUD shows each hero's life and skills, a fallen hero is raised by another or at the next depth.
  One player alone plays exactly as now.
- **H2. Players join** with the engine's own: `game.allowJoin` (a second pad, or the arrows' half of the keyboard
  through `Input.halfKeys`), an input each, bindings each (section 10j); each picks a character on joining.
- **H3. Co-op:** the descent together. **Versus:** the Proving Grounds turned on each other: heroes hit heroes, the
  waves keep coming, the last standing or the most knockouts when time runs out. Both from a Play together item on the
  title.
- **H4. The head:** `same-screen co-op 2-4, same-screen versus 2-4` in `hub:multiplayer`, `hub:players` 1-4, and
  `hub:controls` naming the second keyboard player's keys.
- **As it landed, H-1a (v0.156.0), several heroes under the hood:** `ED.heroes` and `ED.hero` as player 1's alone (D182);
  every line that read the hero or player 1's input filed in a group and turned into its helper (`19-heroes.js`,
  `AI.target`, `UI_hero`; `src/emberdeep/DESIGN.md`, Several heroes), the rest pinned line by line by
  `tools/ed-party-sim.mjs`'s census, which also holds every listener of a hero's event to name its hero; per-hero state
  on the hero or kept by hero (a skill's chain, the execution in reach, the prompt, a launch pad's catch, a power's own
  count); monsters choose the nearest standing hero and keep him a while, though a monster's own blow still strikes its
  mark alone (D184: H-1b's to widen, with a check in the sim: a seat beside the mark inside a wind-up is struck too);
  the moves of `24-moves.js` each hero's (his prompts, his keg, its ring); bot seats for the tests
  (`__ed.party`), and no party in a session or a scene (D185). Nothing shows: one player alone plays exactly as before
  (the balance runs to the byte, filmstrips pixel for pixel). What stays player 1's until H-1b and H-2 is D186; the
  core-file exception D183.
- **As it landed, H-1b (v0.157.0), a party of heroes:** the rules of two to four heroes on one screen, played by bots until
  H-2 seats players (Settings, Tools, Add a bot companion). `86-party.js` and a line each where the thing is (D188): a
  monster's life, the attackers at once and the experience for the party (D195, measured); every blow on every hero in its
  reach (D189); loot rolled for each and his alone, the boss's chest its opener's (D190); a fall that stops nothing while a
  friend stands, raising him, the wipe (D191); the waystone waiting for all, the portal, the doors and the boss for any
  (D192); the camera's frame out to .75, the leash, the gathering after a launch pad (D193); the HUD in sections, half a
  screen each for two where there is room, plates for the rest, rings, prompts over heads (D194). One player alone plays
  exactly as before, proved as H-1a was. `tools/ed-party-sim.mjs` grew a group of rules by hand; `tools/ed-party-test.mjs`
  is new (Chromium). Left for H-2, as designed: joining, the lobby, the keyboard's halves, seat saves, a guest's pause.
- **As it landed, H-2 (v0.158.0), play together on one screen:** PLAY TOGETHER on the title opens a lobby, where a second to
  fourth player joins with Options on a pad or 2 on the keyboard, picks a hero and is ready; in play a pad joins at any
  time, its player choosing in a panel of his own and dropping in (`85-join.js`, D196, D198). Two at one keyboard have a
  half each, every action named in both (D197); each player's panels, prompts, labels, vibration and Controls page are his
  own, a panel has one owner, a lost pad opens its player's pause (D200); a friend's hero has a save of his own and is
  raised near player 1's level (D199); LEAVE THE PARTY, the title and a scene send him home. The head says `same-screen co-op
  2-4` and names the second player's keys (D201). One player alone plays exactly as before; the title has one item more.
  `tools/ed-party-test.mjs` plays depth 1 from the title to its end with two stand-in pads and again with the keyboard's two
  halves. Two faults of the engine's section 10j are worked round in the game (D202): a fix for the engine's next version.
  Left for H-3 and I: their options in the lobby's rows.
- **As it landed, H-3 (v0.159.0), versus in the Proving Grounds:** the lobby's MODE row turns PLAY TOGETHER to versus: two to four
  trial heroes, built the same every time and never saved, drop in round the rune circle, 3-2-1, and fight each other while
  the waves come (`87-versus.js`, D203 to D209). Every blow, power, summons and keg of a hero finds his rivals as it finds monsters
  because the world step says whose doing each thing is (`asHero`, D204); .7 of it lands, a quarter of a life at most, no hold
  past half a second (D206). Three lives, three minutes, a fall credited to the last rival who struck within five seconds;
  the last who stands, or the most knock-outs (D207); a result with a rematch. Fifty bot rounds for each pair of characters
  end no worse than 27 to 23 (`tools/ed-party-sim.mjs --fair 50`; TUNING.md, Versus; D208). The head says `same-screen versus 2-4`
  (D209). One player alone and a co-op party play exactly as before, step by step. `tools/ed-party-test.mjs` plays a round to
  its end and again by two stand-in pads, and by the keyboard's two halves. The rules run with no screen of their own, for Part J's host.

## Part I. Split screen co-op

- **I1.** `game.splitScreen(n)` (2 to 4 views, each its own camera, section 10j), a view each at every window shape
  (side by side when wide, stacked when tall, a grid for three and four), each view its own HUD. GPU lighting is off
  while split: check that lava, the dark and embers still read.
- **I2. The head:** `split-screen co-op 2-4` (2 if four views run too slow on a phone: measure). Split-screen versus
  in the Proving Grounds too, if it costs little once H3 and I1 are in.
- **As it landed (v0.160.0), split-screen co-op:** the lobby's VIEW row offers Split screen (`88-split.js`, D210 to D216).
  Each of two to four heroes has a view with a camera, a HUD, a minimap and a level card of his own: side by side,
  stacked on a tall screen, a grid for three and four, on smaller game pixels where a view would not hold a HUD (D211).
  The notices, a boss's name, the talk and the panels are drawn once over every view, and three views' spare corner has
  the map and everyone's plate (D212). No leash: everyone goes his own way, an arrow at the edge of each view to the
  friends out of it. A draw moves nothing in the world: the same seeds in two, three and four views and in one picture
  play the same (`tools/ed-party-sim.mjs`, split; D213). Lava, the dark and embers read as on one screen, the canvas's
  light worked out view by view. `tools/ed-party-test.mjs` (split) plays depth 1 from the title to its end split, by two
  stand-in pads and again by the keyboard's two halves. One player alone, and a party on one screen, play exactly as
  before. **The head:** `split-screen co-op 2`: three and four play split too, but cost a phone up to two and two and a
  half frames for one (D215, measured: TUNING.md, Together).
- **As it landed, split-screen versus** (the same version, D216): MODE and VIEW together in the lobby. Each view has its
  hero's HUD and lives; the wave's line, the clock and the scores, the card, the 3-2-1 and the result are drawn once
  over them. The same seeds play the same round in two, three and four views and in one picture;
  `tools/ed-party-test.mjs` (split) plays one from the title to its result by two pads, and its rematch. The head:
  `split-screen versus 2`, for the same cost.

## Part J. Shared world: co-op, then versus

The largest part; it builds on H's world of several heroes.

- **J1. The host's copy runs the world** (`AIHub.isHost`): monsters, missiles, loot, doors, the depth's mechanic, the
  stairs. It sends the world at least 30 times a second: things by id, only what changed, each message under 16 KB,
  what must arrive (a death, a pick-up, a new depth) reliable, positions unreliable.
- **J2. The other copies** send their player's input at least 30 times a second, show the host's world moving on
  every frame (interpolated, never jumping when a message lands), and move their own hero at once (predicted, then
  eased to the host's).
- **J3. A host with no player** (`AIHub.server`): the world runs with no hero, camera or input of its own.
- **J4. Co-op:** one descent for all; the stairs take everyone; the host's `finish({ standings, won })` when the Cinder
  King falls (`won`) or time runs out. **Versus:** H3's Proving Grounds online; `finish({ standings, scores })`.
- **J5.** Randomness in a shared world comes from `AIHub.rng(label)` (Math.random is not seeded there).
- **J6. The head:** `shared-world co-op 2-4, shared-world versus 2-4`, each its own card lines
  (`hub:session-goal-co-op`, `hub:session-howto-versus`...).

Done when the harness passes both at 2, 3 and 4 players on a poor network, with the host leaving and with a host that
has no player.

**As it landed: J-1, the module (v0.161.0, D217 to D221).** `E.HubWorld` (`engine/modules/hub-world.js`, "Needs: hub"; its
header is the manual): the world's things by kind, places every copy builds alike (`declare`, `adopt`), births, deaths and
events once each and in order, `W.input(id)` for every player on the host, the view clock, the player's own thing predicted
and mended, the sweep, a hidden host stepped all the same. It is proved by `tools/contract-test.mjs` (both editions, on a
wire that loses, repeats and reorders, and against 1,500 messages that are none), `tools/hub-sim.mjs` (the fixture's
shared world, co-op and versus, in 52in1's own round at 20, 60 and 144 Hz: another's dot within .3 px of the host's at the
same time, its own within 5 px, at the 95th percentile; 11 to 14 KB a second from the host, 2 from a client) and
`tools/hub-test.mjs` (52in1's harness on the fixture, co-op and versus at 2, 3 and 4, the host leaving at 3 and a server at 2,
on both editions). Emberdeep is untouched: J-2 and J-3 stand on it once several heroes share a world.
Its header and doc comments are its manual.

**As it landed: J-2, Emberdeep's co-op (v0.162.0, D222 to D226).** The Descent as one world for two to four players, each on
their own device (`src/emberdeep/98-net.js`; DESIGN.md, "A shared world (52in1)"; TUNING.md, A shared world). The host's copy, or a server
with no player, runs it by the rules of several heroes; every other builds the same places, shows the rest about .3 s behind it and plays its own
hero ahead. A client's hero walks, rolls, casts and executes the moment he is told to, and the host's copy of him does the same from the
same place. Nobody's window, fall or perfect dodge stops the world. The head names `shared-world co-op 2-4` with its card lines; its minutes are measured. New tools:
`tools/hub-sim.mjs --page` (whole copies headless in 52in1's own round, with `--census`, `--purity`, `--replay`, `--measure`)
and `tools/ed-net-test.mjs`. What differs from the design is at its top ("Co-op as built").

**As it landed: J-3, Emberdeep's versus (v0.163.0, D228 to D234).** H-3's round in the Proving Grounds for two to four players, each on their own
device: every hero the same trial Wanderer, the hub's 3-2-1, three lives, three minutes, the waves at everyone. The host's copy (or a server
with no player) runs the rules; the others are told the clock, the lives, who fell to whom, who is back and who has won, and draw it with the same
code. A rival's blow waits until the host has heard what the one it strikes did before it fell, so a roll pressed in time saves him; what a
player's copy is ahead by is lent him and never given; his kit is checked; and he is shoved as he winces. How even that is between the
host's player and the others is measured (TUNING.md, A shared world). The head names `shared-world versus 2-4` with its card lines. `tools/hub-sim.mjs --page` plays versus too
(`--play`, `--fair`), `tools/ed-net-test.mjs` has its pictures (7), and 52in1's harness passes it at 2, 3 and 4, with the host leaving at 3 and with a server at 2.

## Part K. Emberdeep's own card

`join({ ..., card: true })`: the game's screen is the card from its first `card` event until `start`: the title, the
players lined up as their heroes in their seats' colours, who is ready, how to win, this player's controls, the time
left. Ready: Enter, Cross or a tap (`AIHub.answer('ready')`); More time: Triangle, a key it names, or a tap
(`AIHub.answer('more')`). It changes nothing in the round and draws nothing from Math.random (`AIHub.rng('card')`).
Each moment after the first has the hub's cue instead.

**As it landed: K-1, the module (v0.164.0, D235, D236).** E.Hub's local round plays a card on E.Hub's own clock
(`join({ card: true, local: { card } })`: the first card at `ready()`, the stand-ins ready at 1 + 2i s, `more` adds 10 s,
paused while more than half ask, the start .5 s after it starts, all stepped from `Session.tick`, never a timer), a
server's copy answers nothing, `tools/fixtures/hub.html?card=1` takes the card (T for more) so 52in1's harness proves
E.Hub's answer keys ("its own card: Enter answers Ready"), and `tools/fixtures/hub-host.html` sends a card
(`host.card(i, state)`, `host.cardAll(state)`, only to a copy that shows one) and keeps what the hub took
(`cells[i].answers`); contract test 22 on both editions.

**As it landed: K-2, Emberdeep's card (v0.165.0, D237 to D240).** `src/emberdeep/98-hub-card.js`, its words `lineup.*`
(DESIGN.md, Sessions (52in1), "The card"): over the place the round begins in, held and dimmed, from the first card event
until start: the title and the round's kind, the seats lined up as their heroes in their seats' colours (idling, cheering
as they ready, this player's sitting while asking for more time), who is ready, how to win, this player's controls for the
device in use, the time left, READY and MORE TIME (Enter or Cross, T or Triangle: E.Hub's; a tap or a click: the card's),
laid out so nothing runs under the buttons at any size (the heroes as large as they fit; the kind, a size of the title and
the controls' rows give way in that order). In a round of moments the first moment's goal stands under the round's; in a
shared world each seat's hero is the one its player will play, with co-op's own goal and E to raise a friend
(`net.goal.co_op`, `net.howto.co_op`), and a server's copy draws none. The HUD and the touch buttons hide from the ready,
so none flashes before the first card event (the design's risk 7), for a second at most: a round that gets no card (a
moment after the first, an older hub) has them back after it. The wheel and the pinch are held. `card` in `?hubtest=` and
`?hubplayers=N` play each offline. 52in1's harness passes "its own card: Enter answers Ready" in every mode the head
names. A shared world played another way (J-3's versus) needs `net.goal.versus`, the head's `hub:session-goal-versus` word
for word, and a `net.howto.versus` only if its use key does something new; `tools/ed-hub-test.mjs` 11 fails until each play
the head names has its goal line.

## Part L. The package

- **L1. `node tools/package.mjs`** (after the build) writes `examples/PACKAGE/`, git-ignored (and left out of the
  doctrine check's search for binary files, the build's cleaning and `.ignore`'s searches):
  ```
  examples/PACKAGE/
    games/emberdeep-vX.Y.Z.html    examples/emberdeep.html, stamped (tools/stamp.mjs) and marked standalone (A5)
    covers/emberdeep/0.jpg 1.jpg 2.jpg
    games/my-3d2dge-vX.Y.Z.html    index.html, stamped
    covers/my-3d2dge/0.jpg 1.jpg 2.jpg
  ```
- **L2. The screenshots** by Playwright: a 960 x 720 window at device scale 2, JPEG quality 90 (1920 x 1440); `0.jpg`
  the title as it opens; `1.jpg` and `2.jpg` two different moments of play (two scenes with `?noui`); in English,
  outside a session, nothing over them that isn't the game's. Read each before it is handed in: never a loading, blank
  or error screen, no two alike.
- **L3. Every check:** `node vendor/hub/catalogue-check.mjs examples/PACKAGE` online (it compares names and spellings
  with the wall) passes, its notes written down; the harness in every mode `hub:multiplayer` names; a browser at 1600
  x 900, 2100 x 900 and 1200 x 900 filled, `?lang=en-XA`, `zh-XC` and `ar-XB` shown, no console error; the attract
  test. A game in one file stays under 25 MiB.

*At Part L-1 (D241 to D245):* `node tools/package.mjs` writes the package (its header says what, where and why); the
hand-in is `node tools/build.mjs && node tools/package.mjs --check` on a clean main, which refuses a stale build and a
tree with changes (`--force` stamps `<commit>-dirty`), builds the package in `check-output/package-handin` and moves it
to `examples/PACKAGE` only once every check has passed (the old one deleted first: after a failed run there is none).
Without `--check` it writes a trial under `check-output/` (by default `check-output/package`), which never refuses. The
stamp is the commit and the commit's date, so a commit's games are the same bytes any day. There is no npm script
(D245).
- **L1 as built:** the games as above; Emberdeep's copy carries `<meta name="my3d2dge:standalone" content="1">` before
  its `</head>`. `.gitignore` keeps `examples/PACKAGE/` out of git (so out of the doctrine check's search); `.ignore`
  already keeps `examples/` out of searches; the build deletes only `dist/handoff` and never touches the package.
- **L2 as built (D241, D242):** from the package itself (each page from `games/`), a fresh context each, on
  filmstrip's repeatable clock at seed 1 (`tools/filmstrip.mjs` exports it; two runs give the same six JPEGs, byte
  for byte): Emberdeep's title 3.6 s in, `molten-throne` at 20 s (the Cinder King's fight) and `proving-grounds` at
  15 s; the play file's own title (EVERY PAGE, TO CHECK), the Hall of the Road (`#museum`, the HUD hidden by H) and
  `codex` at 5 s. A scene is opened as `?lang=en&noui=1#scene/<id>` and taken at the second the package names, read
  off its frames around the clip's own `shot` where the subject stands clear (at their shots the King stood
  see-through behind his pillar, the Proving Grounds' hero idle between waves, the Codex over an empty floor). At
  v0.149.0 they are 420 to 750 KB each (the 54,000 B floor is far off). `--test` holds them to 52in1's strip
  rules, a luminance spread over 12 and two frames of a strip at least 6 levels apart. The two titles are one face,
  Emberdeep's, as is the wall's `drive-emberdeep-foundry`; each carries its build's version line, and the play file's
  its TO CHECK count (D241: accepted; the covers go with each build as Part M replaces it).
- **L3 as built:** `--check` runs, in order: the covers, 52in1's live `lib/hub/` files against the pin (read, never
  written), the checker on the package against the wall (`tools/catalogue-test.mjs --package <out> --online`, then the
  checker's own list), the window filled by each game at 1600, 2100 and 1200 x 900 (and following a resize between
  them) and on a phone either way up (the canvas the whole viewport, OX and OY 0 or less: at 844 x 390 and 3x OX is
  -2, the picture overfilling by two pixels), the play file's title, `#quarter` and `?list` in the three test languages
  (`E.lang.code` and `<html lang>`; `E.lang.dir` right to left in ar-XB, the page's own `dir` left alone, as 52in1's
  languages standard says outside a layout built to mirror; every link of the list keeping `?lang=`), Emberdeep's
  `tools/ed-lang-test.mjs` on its copy and on the play file's title (`--screens title`), `tools/ed-attract-test.mjs
  --page` on its copy, and `tools/hub-test.mjs` on its copy with the finish. Its screenshots and logs are in
  `check-output/package-check/`.
  The checker online (2026-12-14, 3,518 games on the wall), its two notes beyond the offline ones, both written down
  with what they mean (D244): Emberdeep's ! "the wall already shows a game called "Emberdeep"
  (drive-emberdeep-foundry): this one would show as "Emberdeep (Opus 5.5 xhigh)", and a "nameTag" in
  data/overrides.json can choose other words" (that game is an early build of this one: Part M), and the play file's
  · "my-3d2dge is on the wall as my-3D2dge: this is its build 0.149.0" (52in1's import never adds a build to a game on
  the wall: the build there is replaced, Part M). The first `--check` found the list's intro link (Play Emberdeep,
  which the build writes) dropping `?lang=`: fixed in the list's template. Its `ed-lang-test` failed one screen of 324
  (en-XA, upright, the bag's tooltip: a legendary power's name under the chosen item's buttons), which the
  repository's page failed too: fixed on main in v0.148.2.
  Found there too, and fixed before L-2 (v0.166.1): the play file's title in zh-XC at 1280 x 720 ran its subtitle under NEW
  GAME, the hero and his rune circle pushed up behind the logo. `tools/ed-lang-test.mjs` reads a control its own overlay
  draws after a text as covering it, and holds both titles to it. L-2's run on main is the one that counts.

*At L-2 (2026-12-16, on main; 3,525 games on the wall):* every check of L3 passes, the harness in all five online modes the head names. 52in1 had
published a new checker that morning, so the pin was renewed first (v0.167.0). What the checker says beyond a pass, each note
known and kept (`ACCEPTED`, `tools/catalogue-test.mjs`):
- both games: ! "the page opens a controller itself (navigator.hid)": the DualSense module, which does so only outside the hub;
- Emberdeep: ! "the wall already shows a game called "Emberdeep" (drive-emberdeep-foundry): this one would show as "Emberdeep (Opus 5.5 xhigh)", and
  a "nameTag" in data/overrides.json can choose other words": the question of Part M;
- the play file: ! two lines that "show a browser dialog": the kits' own helper `prompt(action, words)`, which names the player's key
  and opens nothing; · "my-3d2dge is on the wall as my-3D2dge: this is its build": it replaces the build there (Part M).

## Part M. The hand-in (the owner's)

Publishing reaches outside this repository, so it waited for the owner's word (CLAUDE.md: a call that is hard to undo), and with it one
question: does this Emberdeep replace `drive-emberdeep-foundry`, an early build of it (engine v0.6.0, the depths beneath Emberhold)? **The
owner's answer, 2026-12-17:** "everything should go into replacing the version on 52in1 (its the one in the top52) and drive-emberdeep-foundry
we will leave now, I may remove it later". So one game goes in, the play file, in the place of the `my-3d2dge` that is there; Emberdeep gets no
tile of its own (D250).

1. **v0.167.3, on the wall since 2026-12-17** (52in1 `7a253e2a`, live with its deploy, the page served the one committed byte for byte): every
   part that plays on one device (the moves, the party, versus, the split screen, the attract mode). It kept the slug, the votes, its place in
   Newest and the nine translations (all 639 lines the old build had are the new one's, word for word; the 28 new ones show in English).
2. **v0.169.1, the same day**: the same file with Emberdeep's online rounds and an earlier first paint (D250, D251), the Moves playground's new yard, and
   what the first hand-in had shown to be wrong, mended (the table in [Where it stands](#where-it-stands-2026-12-17)).

**How a build goes in** (52in1's docs/nightly-import.md, "A new build of a game on the wall", by hand, since `pnpm ingest` never adds a build to a
game it finds on the wall: its free-name rule would make it `my-3d2dge-vX.Y.Z-2.html`, a game of its own, and keep the old covers), from a
package `--check` has just written on main, in a checkout of 52in1 of its own at `origin/main`:
- the build there comes out: its page, `covers/my-3d2dge/`, and its lines in `data/added.json` and `data/source-dates.json`
  (`scripts/lib/nightly-files.mjs`, `takeOut`);
- `pnpm ingest <this repository>/examples/PACKAGE --dry-run`, which should name `games/my-3d2dge-vX.Y.Z.html` and its covers with no other
  name and no "already has a strip, which stays"; then the same without `--dry-run`;
- the old build's translations of the lines whose English has not changed go into the new page (`scripts/lib/languages.mjs`, `gameBlocks` and
  `withTranslations`), and with them any made by hand for lines of Emberdeep's that the head doesn't list (their English is in the two files'
  packed pages: compare it there); its first date goes back, the day it changed kept (`scripts/lib/dates.mjs`, `recordReplacement`); each detail of its
  `data/overrides.json` entry that the new page changes leaves the entry, so the page's own shows;
- 52in1's tests, its PATCH-NOTES.md line, the commit, the push (it deploys in about fifteen minutes), `pnpm strips:upload`, and the live
  `/data/games.json` and page read.

## Every part

- The flow in CLAUDE.md: a version (minor for a feature), its changelog lines (Emberdeep's under **Emberdeep**, the
  module under **Engine**, the tools under **Tools**), the build, `npm run test:changed`, push, a squash merge titled
  `vX.Y.Z: what it does`, the full `npm test` in the background, a failure fixed forward at once.
- New words as lines (B), new public names with doc comments, no binary files, nothing over the network but `AIHub`.
- Outside a session Emberdeep plays as it did: its quarter, saves, settings and the play file's routes.
- Look at what changed: screenshots and filmstrips read before a part lands.

## Progress

| Part | Landed | Notes |
| --- | --- | --- |
| A. The head and house rules | v0.144.0 (`1ebf5c4a`) | the checker passes both pages offline but for the screenshots (`npm run test:catalogue`); C1's vendoring and B1's block came with it (A8); D145 to D150 |
| B. Words | v0.146.0 (`d0450226`) | every word a line (40 files, 3,092 lines), the Language menu, names and brief; D154, D155. B5, the browser test in the three test languages (315 screens): v0.147.1 (`ffb992fc`) |
| C. Sessions and parallel | C-1 v0.145.0 (`d7d92d69`), C-2 v0.147.0 (`1ff564ac`) | C-1, the module: `E.Hub` (`engine/modules/hub.js`), its contract tests on both editions, `tools/hub-sim.mjs`, the fixtures and `tools/hub-test.mjs`: 52in1's harness passes the fixture in all four modes and the server scenario (35 of 35 runs); D151 to D153. C-2, Emberdeep's round (`src/emberdeep/98-hub.js`; DESIGN.md, Sessions (52in1)): the client pasted by the build and left out of the play file, the head's session tags (parallel 1-4, `hub:session-minutes` 10 from the measurement of a farming and a rushing autopilot: TUNING.md, The round), the Descent to the Cinder King (a fall rises with the potions he had); 52in1's harness passes Emberdeep in parallel at 1 and 2 players and with the host leaving, on the poor network, and its finish (two copies of the autopilot to depth 1's waystone, a time from each); `tools/ed-hub-test.mjs` drives the round step by step; D156 to D159. Four copies hello within 0.74 s and are ready within 2.85 s (risk 1 measured away). The design's one change: the King's waystone is kept after the finish (runtime spawners read it) and goes nowhere |
| D. Ghost | v0.148.0 (`d7e9b588`) | ghost 2-4 and `hub:players` 1-4 in the head (D160: not the plan's 1-4); each copy sends its hero 30 times a second (`hubFrame`: about 75 B walking, 110 to 160 B on average fighting, at most about 270 B) and draws the others on its depth as their own bodies, see-through, in their seats' colours, named, a dot on the minimap, never part of the world (`r.queue`, not an x-ray occluder; seen in the dark, lighting nothing); a rise or a descent snaps a ghost; the chips say each seat's depth, ✓ once done; a frame a ghost cannot take hides it, never stops the copy; `?hubtest=echo`. 52in1's harness passes ghost at 2, 3 and 4 and the host leaving at 3 on the poor network, every copy sending 30 a second and drawing the n - 1 others; `tools/ed-hub-test.mjs` 9 holds the rest |
| E. Scenes, attract clips, ?noui | v0.149.0 (`f9af7458`) | E-1 and E-2 as one version: `def('scene')` and its runner (`91-attract.js`), twelve clips (`91-reel.js`), the attract mode after 10 s idle, `window.attract`, `?noui`, `#scene/<id>`; `tools/ed-reel-test.mjs`, `tools/ed-attract-test.mjs`; D161 to D168 |
| F. Moments | v0.150.0 (`36815fd2`) | eight moments (`91-reel.js`; DESIGN.md, Sessions (52in1)), each the same every round but for the hero's stand (one of six vetted, by the round's seed), its hero measured (TUNING.md, Moments: the autopilot as a player clears each in 11 or 12 seeds of 12, a hero left alone fails every one but those to survive); the head's eight `hub:moment` tags, `moments 1-4`; `?moment=ID`; 52in1's harness passes moments at 1 and 2 and the host leaving, every moment played; D169 to D171 |
| G. The hero's new moves | G-1 v0.151.0 (`e2b86def`), G-2 v0.152.0 (`bd714010`), G-3 v0.154.0 (`2e209281`), G-4 v0.155.0 (`047ed8b7`) | G-1, lively, poses (`src/emberdeep/24-moves.js`): teeter, balance, pant, the head's look, the idling and sitting in town, for the Wanderer, Codex and Dan, the body's poses only when calm; `checkRig` holds every body to the moves; a ghost wears them; `?moves=off`; `tools/ed-moves-test.mjs`; the balance runs the same to the last byte, a cast from a pose in a fight the same; the Wanderer's cast the moment after a calm pose is D174 (the owner's call); D172 to D174. G-2, knocked off his feet and kegs in hand: the hop and the mercy, a keg lifted, carried and thrown, the Powder Vaults' clip's throw, the `keg-toss` moment; D175. G-3, swimming: deep water open to him alone, no skills or rolls afloat, the foes at the bank he left, the three bodies afloat, the `drowned-aqueduct` clip and moment; D178. G-4, the void: a lip caught, hung from and climbed, ropes over the gaps, zip lines between the spires, the roll out of a long landing, the `leaping-spires` clip and the `spire-lines` moment; D179 to D181 |
| H. Same screen | H-1a v0.156.0 (`c8c49b3d`) | H-1a, several heroes under the hood: `ED.heroes` (D182), the census (`tools/ed-party-sim.mjs`: player 1's literal `ED.hero` and `game.input` line by line, and the hero events' listeners), `19-heroes.js`'s helpers and `AI.target` (D184), per-hero state, bot seats for the tests (`__ed.party`; none in a session or a scene, D185); one player alone the same to the byte; bot parties of 2 to 4 through depths 1 to 3, and each mechanic with a seat taken mid-depth; D182 to D186 |
| | H-1b v0.157.0 (`16e8b811`) | H-1b, a party of heroes: `86-party.js` (D188 to D195): party factors, every blow on every hero in reach, loot each his own, falls and raising, the waystone for all, the frame, the leash and the gathering, the HUD's halves and plates, a bot companion in Settings' Tools; one player alone the same to the byte; `tools/ed-party-test.mjs` |
| | H-2 v0.158.0 (`474298e5`) | H-2, play together on one screen: `85-join.js` (D196 to D202): the lobby, joining by pad or half the keyboard, drop-ins, a save and a catch-up for each friend, one owner a panel, a guest's pause, a lost pad, Controls' Player tabs; `same-screen co-op 2-4` in the head; one player alone the same to the byte but for the title's new item; depth 1 played to its end by two pads and by two keyboard halves in `tools/ed-party-test.mjs` |
| | H-3 v0.159.0 (`5858e117`) | H-3, versus in the Proving Grounds: `87-versus.js` (D203 to D209): trial heroes, whose doing each blow is (`asHero`), lives, knock-outs, the clock, the result and the rematch, the lobby's MODE row; `same-screen versus 2-4` in the head; one player alone and a co-op party the same step by step; a round played to its end and again by two pads and by two keyboard halves; fifty bot rounds a pair of characters (TUNING.md, Versus) |
| I. Split screen | v0.160.0 (`2e1e2116`) | split screen, co-op and versus: `88-split.js` (D210 to D216): VIEW in the lobby, a view, a camera, a HUD, a map and a level card each, at every window's shape, the notices and the panels once over them, the spare corner's map and plates, the mouse through player 1's view, shakes and flashes where they happen; versus' clock, scores, 3-2-1 and result once; the same world however many views draw it; one player alone, a party and a versus round on one screen as before; depth 1 played to its end split by two pads and by two keyboard halves, a versus round by two pads; the cost measured (TUNING.md), `split-screen co-op 2, split-screen versus 2` in the head |
| J. Shared world | J-1 v0.161.0 (`6cd865ee`), J-2 v0.162.0 (`f0ffefeb`), J-3 v0.163.0 (`be256894`) | J-1, the module `E.HubWorld` (`engine/modules/hub-world.js`) with the fixture's shared world, co-op and versus, on it: 52in1's harness passes both at 2, 3 and 4 players, with the host leaving and with a server, on the poor network and both editions; D217 to D221. J-2 v0.162.0, Emberdeep's co-op at 2 to 4 (`src/emberdeep/98-net.js`): 52in1's harness passes it at 2, 3 and 4, with the host leaving at 3 and hosted by a server at 2, on the poor network; D222 to D226. J-3 v0.163.0, versus at 2 to 4 in the Proving Grounds, the same harness runs on it; D228 to D234. Part J is done |
| K. Its own card | K-1 v0.164.0 (`e0076670`), K-2 v0.165.0 (`60317c2c`) | K-1, the module: E.Hub's local round plays a card on its own clock, a server answers nothing, the fixtures' card (`hub.html?card=1` passes 52in1's "its own card: Enter answers Ready"), contract test 22 on both editions; D235, D236. K-2, Emberdeep's own card (`98-hub-card.js`): the seats lined up as their heroes (a shared world's each its player's), ready and more time by key, pad and tap, in three test languages; 52in1's harness passes every mode of the head with the card check; `tools/ed-hub-test.mjs` 11 and `--card-shots`; D237 to D240 |
| L. The package | L-1 v0.166.0 (`744d00c1`), the language fixes v0.166.1 (`222d83f0`), v0.166.2 (`470bd2da`) and v0.166.3 (`c867c5bd`), L-2 v0.167.1 (`c2ea2b51`) | `tools/package.mjs` (the package, its covers, `--test` the suite `package`, `--check` every L3 check, the hand-in moved to `examples/PACKAGE` once all pass), `tools/filmstrip.mjs` exporting its clock (one copy), `tools/stamp.mjs`'s stamp exported, `tools/catalogue-test.mjs --package`, the finish on any Emberdeep (`tools/hub-test.mjs`), `tools/ed-attract-test.mjs --page`, `tools/ed-lang-test.mjs` reading a control over a text outside a panel; D241 to D245. The language fixes: the title's room, the HUD and the panels, playing together and 52in1's rounds. L-2: the package written from main, every check passed, the checker's notes below Part L |
| M. The hand-in | v0.167.3 (52in1 `7a253e2a`), then v0.169.1, both 2026-12-17 | the owner's word: one game, the play file, in the place of `my-3d2dge`; D250, D251. What the first one showed, mended in v0.168.0 to v0.168.3 (Where it stands) |
