# Handoff: Emberhold's museum quarter (the road and the labs inside Emberdeep)

> **Status (2026-12-12, at v0.121.2):** done. M1 to M5 are merged, v0.118.0 to v0.121.1, and main's full `npm test`
> passed after each ([Progress](#progress)). What lasts lives in `src/emberdeep/DESIGN.md` (the
> Lantern Quarter, the houses, the exhibits, the stations, the play file's home, the quarter's words, the routes and
> the quarter's suite in its Testing), `docs/DECISIONS.md` (D135 to D140) and the README. It is temporary: it stays
> while section 8 waits on the owner (`docs/HANDOFF-FINISH.md` B1 and Part C), then goes (its text stays in git).

The plan for the owner's next step after v0.117.0: what the Waystone Hall holds moves into Emberdeep. Emberhold grows a
quarter of houses you walk into, open from the first visit like a town's history sites: a museum of the road to
Emberdeep and a workshop of the labs. Then Emberdeep becomes the play file's home and the Waystone Hall retires. Five
parts, M1 to M5, each one pull request (section 6). Facts carry the file and line they were read from at v0.117.0
(`63119e2`); check each against the code before building on it, and fix this file in the same pull request where
it's wrong. M1 checked them all at v0.117.1 (five were wrong or loose: corrected in place) and changed the code some
of them cite: where it moved a line, section 2.3 says where it is at v0.118.0. M2 checked those it builds on at
v0.118.1 (all held) and moved four lines of `90-scenes.js`: section 2.3 says where they are at v0.119.0. M4 checked
those it builds on at v0.120.0 (all held) and rewrote them: section 2.3 says where they are at v0.121.0.

## Read this first

- **What changes for a player.** You open the play file (or 52in1's page) on Emberdeep's title. One tap
  (CONTINUE or NEW GAME) puts you in Emberhold. East of the plaza a new lane, the Lantern Quarter, leads to two houses
  with lit windows and open doors:
  - **The Hall of the Road**, a museum: every game that led to Emberdeep as an exhibit, in the order they were made,
    each a live diorama with a plaque and a PLAY.
  - **The Workshop**, the labs: the 2D kits, the 3D kits, the Animation lab, the Asset Lab, the Mocap Lab, and the
    Notice Board of notes to check.

  Nothing locks them: the quarter is there from the first step.
- **What goes.**
  - The Waystone Hall (`src/front/`), at the flip (M4).
  - Its floor's rune pads (view, turn, weather, lamp, filter, slow, reset): Emberdeep's Settings and `?view=` already do
    what they did (the owner's word).
  - Its dummies, braziers, embers and opening.
  - Its bar.
- **What stays.**
  - The list, at `#list` and `?list`.
  - Every page's way back to where it was opened (D127, by the page's id).
  - The notes' tried marks.
  - Each page's carried links.
- **How big.** Bigger than the hall's eight parts in reach, smaller in reach than it looks: the house is the town
  scene with another map (3.3), the exhibits are the hall's stations drawn by Emberdeep's renderer, and the plaques
  are one Emberdeep panel. The flip (M4) is the large part: the hall's 2,500-line test retires and the play file's
  home changes.

## How to work

`docs/HANDOFF-FRONT.md`'s "How to work" holds, read with this plan's names: parts M1 to M5 in its parts' place, and
D135 onward in its D123 to D132's. It covers:
- One part per pull request, branched from a fresh `origin/main` after each merge.
- The version a part names, its `CHANGELOG.md` lines, `node tools/build.mjs`, `npm run test:changed`.
- The squash merge, then the full `npm test` in a worktree of the merged main, in the background.
- A fix forward, or a revert.
- Reversible calls in their own commits, logged.
- Nothing published (no 52in1 upload) unless the owner asks for it in the session.

On top of that:
- Emberdeep's own rules come first: `src/emberdeep/DESIGN.md`. New parts plug into its registries (`def(kind, id,
  spec)`); shared files change only where no registry or BUS event will do. After every change run its checks (its
  Testing section, `:283` at v0.118.0) and `node tools/ed-syntax.mjs --all`.
- Look at what you change: read screenshots of Emberhold's quarter and each house at a phone's size (390x844 with
  touch) and a TV's (1920x1080). Record a filmstrip of each moving piece (`node tools/filmstrip.mjs ... --seed 1`).
- Time only from `dt` and the game's clocks; randomness only from `Math.random` or `E.rng`. A recorded session plays
  back the same (`tools/replay.mjs`).

## 1. What the owner asked

> "why don't we just put this stuff into emberdeep, expand the village, and these can be like houses you can go in,
> kinda like when you go to history sites and its like kinda like historical museum or something you can be creative
> with it. 1) the road to emberdeep 2) an area that has the 5 labs in the east wing 3) you can get rid of the
> perspective things on the floor since that is already built into emberdeep 4) match the quality of the area, UI
> 5) your call to fill any gaps or add anything or remove anything. I think this is the better way to do it, these are
> like little easter egg areas (they are accessible right away)"

How this plan reads each point:
1. **The road:** the museum, the Hall of the Road (3.4).
2. **The 5 labs:** the Workshop (3.5). These are what stands in the Forge at v0.117.0: the 2D kits, the 3D kits, the
   Animation lab, the Asset Lab and the Mocap Lab.
3. **The perspective things:** the hall's rune pads. They go with the hall (3.9).
4. **The quality:** Emberdeep's renderer, lighting, panels, prompts, sounds and music throughout. Nothing in the
   quarter is drawn below the town's bar (`src/emberdeep/DESIGN.md`, Quality bar, `:262` at v0.118.0).
5. **Gaps:** the calls in section 7, and the questions in section 8, each with the default this plan builds.

## 2. What is there today (v0.117.0)

### 2.1 The play file and its home

- `index.html` carries every page. Its home is the one `<!-- @play-boot <home> -->` names in the labs template:
  `list` or `hall` (`tools/play.mjs:2-4`; D123). A pick opens `?play=<id>`.
- A carried page's way home is `?#<its id>`, so the home can bring the player back to that page's place
  (`tools/play.mjs:10-11`; D127).
- The root runs the engine and the hall as parts (`@play-run`), falling back to the list (D124).
- Budgets (`tools/play.mjs` LIMITS):
  - The head: 109,625 B of 120,000. 52in1's translator reads the lines block before `</head>` and refuses one over
    128 KB.
  - The file: 13,735,148 B of 15,204,352. 52in1 takes 15 MiB.
  - The hall's part: 190,333 B of 196,608.

### 2.2 The Waystone Hall (`src/front/`: 12 scripts, eight with a lines file, its DESIGN.md and `page/`)

- **Stations.** Each entry of `src/labs.json` is a station (`10-plan.js` `plan()`, pure; keys `<section>/<slug>`). At
  v0.117.0, by section:
  - `line` (the road): along the Rune Hall's north wall, Emberdeep its Ember Gate.
  - `kits`: the 2D kits (`?play=2d`), the 3D kits (`?play=3d`) and the Animation lab (`?play=2d#animlab`) in the
    Forge, every other kit folded into its one file (D133).
  - `keep` (Tools): the Asset Lab and the Mocap Lab, in the Forge.
  - `check`: the To check notes, on the Board.
  - `temporary`: empty (D134).
- **Each page's piece** (`20-world.js` `PIECES`, `E.SHAPES.front_*`, D134).
- **Cards** (`40-cards.js`): a station's words, PLAY (a click on the list's own anchor), its carried links, Copy a
  note.
- **The notes.** Their tried marks are in storage, keyed by a hash of each note's words (`40-cards.js:24-39`).
- **Navigation.** The waystone's directory, the map, `#at/<key>`, `#wing/<id>`, a return by page id
  (`50-arrive.js` `routeOf`).
- **The toys** (`60-toys.js`): the dummies and the kata, six braziers, seven embers, seven rune pads (`10-plan.js`
  `TOY_CELLS.pads`), the idle tour.
- **The opening** (D130). The lights rule (D131). The bar (D132).
- **Tests.** `tools/front-test.mjs`, 18 groups, about 8 minutes. `tools/replay-test.mjs` case 10.
- **Words.** The hall's are lines (`src/front/*.lines.json`) in the head's lines block, so 52in1 translates them: 669
  lines into nine languages at v0.117.0, $0.69.

### 2.3 Emberdeep

- **Scenes.** `titleScene`, `townScene`, `levelScene`, `provingScene` (`src/emberdeep/90-scenes.js:189, 268, 389,
  456`).
  - The title offers CONTINUE (with a save) and NEW GAME (`:134-136`).
  - `startGame` goes to town, arriving by `intro` or `waystone` (`:140`).
  - `townScene.enter(o)` builds Emberhold (`TOWN.build`), places the hero by `o.arrive`, plays the town's song and
    saves (`:270-282`).
- **Emberhold** (`src/emberdeep/56-town.js`):
  - The map: a walled town of 48 x 40 cells of 16 units (`:14`).
  - The plaza's centre at (392, 328), the waystone on it at (392, 318) (`:39-40`); Seren's tower at (632, 88) (`:44`);
    the gate in the south wall at cells x 22-26 (`:95-96`).
  - `HOUSES` (`:49-62`) are TileMap wall blocks with hand-drawn pitched roofs, windows, chimneys and a door. Nothing
    goes in.
  - The people: `harrow seren cobb ilsa pip bram finch` (`:15`), each a `def('npcs', ...)` on a step machine with a
    greeting layer and a talk layer (`:6-10`).
  - Tall things stand along the north and west only, so nothing tall stands between the camera and the people
    (`:4-5`).
- **Things to use.** A town's `L.uses` are things `{ x, y, r, label, use() }` (the stash chest; `90-scenes.js:310-313`).
- **UI.** A panel is `UI.def(id, { title, modal, w, h, open, close, update, draw })`, shown with `UI.open(id, data)`.
  Everything is pixel art in `r.overlay` (`src/emberdeep/60-ui-core.js:1-6`).
- **Deep links.** `#town`, `#depth-N`, `#proving`, `#gallery/...` (`src/emberdeep/99-start.js:1-5`).
- **Words.** English literals: Emberdeep calls no `E.t`, so 52in1 translates none of its words.
- **Its All labs buttons** do `location.assign('labs.html')` (`62-developer.js:776`, `64-menu.js:176`). The play file
  makes that the home.
- **Its page** is 3,506,423 B (`examples/emberdeep.html`).
- **Ilsa** is an Emberhold townsperson; the hall borrowed her.
- **Moved by M1 (v0.118.0).** In `56-town.js`: `TW` at `:19`, the people at `:21`, the creak at `:40`, the plaza and the
  waystone at `:45-46`, the tower at `:50`, `HOUSES` at `:55-74`, the south gate at `:127-128`. In `90-scenes.js`:
  `townScene.enter` at `:270-283`, `L.uses` at `:311-314`, `levelScene` at `:390`, `provingScene` at `:457`. The deep
  links at `99-start.js:1-2`.
- **Moved by M2 (v0.119.0).** In `90-scenes.js`: `townScene.enter` at `:270-284`, `L.uses` at `:312-315`, `levelScene` at
  `:392`, `provingScene` at `:459`.
- **Checked by M4 (v0.121.0).** `tools/play.mjs:2-4` and `:10-11`, `62-developer.js:776` and `64-menu.js:176` held at
  v0.120.0; M4 rewrote each (the header names `emberdeep` or `list`, `:2-6`; the buttons, Every page, at the same
  lines). Emberdeep's page is 3,696,629 B at v0.121.0 (the list's data inlined since M2).

## 3. The design

### 3.1 The home becomes Emberdeep (M4)

- **The marker.** The labs template's `@play-boot` names `emberdeep`: the root boots Emberdeep's page as it boots a
  pick, whose title is the first paint. The list stays at `#list` and `?list`, and stays the fallback when the boot
  fails (D124's runner, pointed at Emberdeep).
- **The title, in the play file only** (a page built for the play file; standalone Emberdeep is unchanged). Its menu
  gains:
  - **EVERY PAGE**: the list, one tap.
  - **TO CHECK · n LEFT**: the Notice Board's inbox, one tap, while any note is untried.

  Every page stays two taps from the first paint: EVERY PAGE, then the page (D132's rule, carried over).
- **A route that names a place skips the title** (section 3.6). It continues the selected character's save, or makes
  a new hero without the intro's card.
- **As built (M4).** `tools/play.mjs`'s boot writes Emberdeep's page over the root as it writes a pick (its splash,
  EMBERDEEP, while the file is read), the address kept. At the root `#check` and `#list` stay the list's own (its To
  check section, the list), so the inbox's address there is `#board`; every other address of the quarter leads where
  it says. The fallback: no `window.__ed` once written, a boot step that fails, a boot that doesn't end in 30 s of the
  page's visible time, or no step of the game in 3 s after it, and the root reloads as `?list`, at the section the
  address named. `TOWN.playFile()` tells the play file's copy (its Labs
  address is the one the play file's build rewrites): there the title adds EVERY PAGE and TO CHECK · n LEFT, and
  Settings' Every page opens `?list`; standalone it opens the Labs page as All labs did. PLAY now writes `#at/<key>`
  into the address before it leaves, so the browser's Back comes back to the panel (D127), and carries the address's
  `?lang=` into the page; the way home puts it back where the page's link dropped it. The runner, its parts and
  `@play-raw`, `@play-run` and `@play-late` are gone: the root's head is 84,191 B (it was 109,625), the file 13,700,473
  B (196 KB smaller).

### 3.2 Emberhold grows east: the Lantern Quarter (M1)

- **The map.** The town widens from 48 to 64 cells (`TW`). The east wall moves to x 63 and keeps its low front height
  (type 2). The old east wall's line becomes the quarter's mouth: an archway of two gate pillars (type 3) over a
  cobbled lane, with a lamp either side. As built (M1): the old wall comes down; its pillars stand at cells (47, 22) and
  (47, 26) with a segmental arch over the gap, and the land outside the walls (the stream, the bushes, the pines) moves
  east with the wall.
- **The paths.** A path runs from the well (506, 392) east into the lane (`PATHS`). The flow field, the baked floor
  and the camera's bounds follow `TW`.
- **Two houses along the quarter's north edge,** in the town's own house style (a `HOUSES` entry each: TileMap wall
  block, pitched roof, chimney, lit windows) and taller than the cottages, with a door on the south face:
  - the Hall of the Road, 9 x 6 cells (45-53, 2-7), dressed sandstone: type 12, 42 high (type 9, the smithy's stone,
    is no taller than a cottage);
  - the Workshop, 7 x 6 cells (55-61, 2-7), timber: type 13, 38 high (type 5, the tavern's, is 34).

  They stand at the north edge, so the rule holds: nothing tall between the camera and the people. The Hall stands
  across the old wall's line: the town grew over it. The lane climbs from the archway to a square of setts before the
  two doors (`QSQ`, `LANE`; the town's `L.quarter` says where each lies).
- **The Notice Board** stands between the two doors: a signboard with pinned papers that glow amber while any note is
  untried. M1 stands it, NOTICES on a little board under its roof; the glow comes with the notes (M3), Emberdeep having
  no list until M2 inlines it.
- **Lamps, a bench, flower boxes and a hanging sign over each door.** The sign carries the house's name in the town's
  sign style: a board square to the screen, lettered in the tiny font (text on a face seen at an angle can't follow
  the face). Lamps light the lane all the way up: eight in the quarter.
- **The quarter is open from the first step.** The intro's line after `Emberhold, THE LAST LIT TOWN` adds where it is:
  "THE LANTERN QUARTER, EAST OF THE SQUARE, KEEPS THE TOWN'S HISTORY".
- **Check before building:** every NPC's routine stays in the old 48 x 40, and the attract demo and autopilot
  (`93-autopilot.js`) never path into a house. Two checks name `ED.mode === 'town'` (`src/emberdeep/60-ui-core.js`);
  read both.

### 3.3 Going in: the town scene, inside (M1)

- **A door is one of the town's `L.uses`** (label ENTER; on touch, Use says Enter). Using it plays the door's creak
  (`TWN_SFX.creak`, `56-town.js:34`, `:40` at v0.118.0) and a short fade (the scene change's own, `game.go`), then
  `goTown({ inside: '<house id>' })`. As built: USE's line reads "Enter the Hall of the Road", reached within a pace of
  the door's step.
- **`townScene.enter` builds the house's interior** (`INSIDE[id]`, in the new file: as built, a room's spec the file
  builds) in place of Emberhold:
  - a TileMap room of the house's wall material, a plank floor and rugs, windows letting in the dusk;
  - lit by lamps through the GPU light list;
  - the hero standing inside the door.

  `ED.mode` stays `town`, and `ED.L.inside` names the house. Everything the town is (no foes, the pause menu without
  the portal, saving, revival, the town's song) holds inside with no new mode to thread through the 63 places that
  compare `ED.mode` (at v0.117.0: 59 against a mode's name, four `includes`). As built: the room is about its house's
  footprint (the Hall 11 x 7 cells with its walls, the Workshop 9 x 7), its walls toward the camera cut down
  (`map.isFront`), its inner faces panelled and windowed by the wall type's `decorate`; the HUD's second line names the
  house (`L.where`).
- **Leaving.** Walking out through the door (or ENTER again at it) runs `goTown({ arrive: 'door', from: id })`: back in
  Emberhold at that house's door, facing out. As built: USE at it says Leave ("Leave the Hall of the Road"); walking
  out is pushing south at the door, so in the iso view the screen's down (south-east) leaves too; outside, he stands a
  pace past the door's reach, so no prompt asks him straight back in.
- **The camera.** The town's zoom, steps and keys hold inside. The room fits a phone held upright at the town's
  zoom; past that, it follows the hero as the town does. As built: the room's camera bounds are padded to the screen
  where it is smaller, so the camera holds it in the middle (a low view sets a small map on the screen's foot, under a
  phone's touch buttons).
- **Music.** The town's song, muffled: the master filter, or a quieter mix of it. No new song (the owner's call for
  later, section 8). As built: the quieter mix (`audio.layer`: the melody and the bass softer, the arpeggio low, no
  drums), whole again outside; the song never restarts at the door.

### 3.4 The Hall of the Road: the museum (M2)

- **The exhibits.** One exhibit for each entry of `src/labs.json`'s `line` section, in the list's order, along a
  winding carpet (the road) from the door. A new entry needs no edit: past the room's slots, a second room opens
  through an arch (the Annex rule, D123).
- **Each exhibit is three things:**
  - **A live diorama on a plinth**, Emberdeep's quality, running on game time:
    - Scarfrunner: a side-scrolling slice behind glass, parallax hills sliding, a tiny runner with a red scarf.
    - Emberwell: a sunken arena, a hero and two husks trading blows under one GPU light.
    - The Perspective Lab: one small room seen through a lens that turns every few seconds, iso, three-quarter,
      top-down, its label changing.
    - The Stress test: a glass case filling with hundreds of tiny monsters until a gauge needle hits red, then
      emptying.
    - Emberdeep: a window onto Emberhold's square with a brass plate, "YOU ARE HERE".
  - **A plaque:** a small bronze plate at the plinth's foot. Its words show as you near it.
  - **A prompt:** USE on it opens the exhibit's panel, the plaque in full (3.7).
- **One exhibit the list doesn't name: the Waystone Hall.** The home from v0.113.0 to the flip, it gets its own small
  diorama: the Rune Hall in miniature, its circle glowing. Its plaque tells its dates and why it closed (the owner's
  word, this plan). Its PLAY opens nothing; it is history only.
- **A curator.** Ilsa's apprentice, Wren, a new townsperson (`def('npcs', 'wren', ...)` on Emberhold's step machine),
  walks the road between the exhibits:
  - turns to greet the hero as the town's people do;
  - on Talk, tells the road's story, a line an exhibit, from the plaques' words (section 8, Q3: a default the owner
    may refuse).
- **As built (M2).** Six slots round the carpet, every exhibit facing south (the camera's side in every view): the
  road's five clockwise from the one before the door (1) to the road's end under the banner (5), the Waystone Hall by
  the door on the east (`57-quarter.js` `QTR_ROAD`). The carpet winds from the door round the first exhibit, up
  between the rows and east to the road's end. A plinth (its plaque's number; the hall's a star) carries a diorama
  chosen by the page its entry opens (`QTR_DIO`); a page it has none for gets a framed card, so a new entry needs no
  edit. The Emberwell's fighters are the engine's rigs and moves, small. A diorama `lives`: it runs on behind its
  panel (`townLife`). The room's furniture made way: the benches went, the curator's desk became the visitors' ledger
  on a lectern in the south-east corner, where Wren rests, and the banner hangs over the road's end. The annex: past
  five, the rest of the road in a room of its own through an arch at the west end of the hall's north wall (`INSIDE.annex`,
  two to a column, snaking, numbered on). Wren's tour stands her beside each exhibit, never on its viewing place.

### 3.5 The Workshop: the labs (M3)

- **The stations.** One for each entry the Forge holds at v0.117.0, chosen by route as `plan()` does:
  - the 2D kits (`?play=2d`): the great anvil and its hearth;
  - the 3D kits (`?play=3d`): the wooden door, ajar, a 3D world's light behind it;
  - the Animation lab (`?play=2d#animlab`): the mannequin on its stand, posing;
  - the `keep` section: the Asset Lab, the shelf of samples; the Mocap Lab, the capture stage with its walking
    markers.

  Every other kit stays folded into its edition's file (D133): its panel opens by address only (3.6).
- **The pieces** are the hall's (`src/front/20-world.js`), brought to Emberdeep's quality:
  - its lights on the GPU list;
  - its shadows;
  - an idle animation each: the anvil's sparks when the hero swings near, the mannequin cycling poses, the shelf's
    crystal glowing.
- **A prototype added to `temporary` later** stands at the Workshop's back as a scaffold with its question, as the
  hall did.
- **The Notice Board** has two faces: outside in the quarter (3.2) and inside by the door. USE opens the inbox panel:
  - the notes in pages;
  - each opening its own panel, its tried mark set on PLAY;
  - Copy a note (title, version, route), its fallback box as the hall's (`40-cards.js`).

  The tried marks keep their storage key, so marks set in the hall carry over.
- **As built (M3).** Every station faces south (the camera's side in every view), a piece on the floor, not a plinth:
  the back row along the north wall the mannequin, the great anvil (under the tool rack, its hearth beside it), the
  door ajar, the Asset Lab's shelf; before the door the Notice Board; the Mocap Lab's stage on the east; a prototype's
  scaffold on the west, where the room's one spare slot is (the back row is full). The stove, the bench, the stool and
  the planks made way. Stations are chosen by each entry's play-file route (`route`, inlined by M2's build: the same in
  every copy). The inbox shows as many notes a page as fit (a finger tall a row on touch), the untried bright and the
  first of them focused; its pages turn by their buttons, the arrows, L1 R1 and a flick. A note's panel opens over it:
  PLAY and its links mark the note tried, Mark tried (untried), Copy a note, All notes, Back. Copy a note's box is
  Emberdeep's own window (a dialog, as Settings is). The Board glows amber outside and in while a note waits
  (`TOWN.notesLeft`, read by `56-town.js`'s board).

### 3.6 Links and returns (M2, M3)

- **PLAY.**
  - **In the play file:** `?play=<id>` and the page's own `?query` and `#part`, through the list's own anchor, as the
    hall does (D123).
  - **In standalone Emberdeep:** the page's own file under `examples/` or `dist/`, as the list page links it.

  Emberdeep's build inlines the list's data (`src/labs.json`) for this. It is small, but measure it against the page.
- **Returns.**
  - A page's way home, `?#<its id>`, lands at its exhibit or station with the hero facing it and nothing open.
  - `#at/<key>` lands there with its panel open.
  - Added: `#museum` and `#workshop` (just inside the door), `#check` (the inbox), `#quarter` (the archway).
  - The old hall addresses map: `#hall` to `#town`, `#wing/road` to `#museum`, `#wing/forge` to `#workshop`, `#board`
    to `#check`. A bookmark keeps working.
- **A route before any save** makes a new hero with the town's starting kit, quietly: no intro card, no drop-in.
- **As built (M2).** The build inlines the list's data in Emberdeep's page (`<!-- @labs-data -->`: 63.6 KB) with each
  entry's addresses as the Labs page writes them from `examples/` and its play-file route (`route`: what M3 chooses the
  Workshop's stations by, and a note's tried mark hashes); the play file's `prepare()` turns them into its
  routes, so there PLAY is the list's own anchor (all 187 addresses match), and standalone the page's own file (its
  short address at the tools' server). PLAY remembers its exhibit, so a page's way home finds the one it was opened from
  first. `#quarter`, `#at/<key>` and `#<page id>` are M2's (`TOWN.route`, `99-start.js`); `#check` and the Workshop's
  places come with M3, the old hall addresses with M4.
- **As built (M3).** `#check` stands him before the Notice Board, the inbox open; `#at/check/<slug>` before it, the
  note's panel open; `#at/kits/<slug>` of a folded kit at its host's (the great anvil, the door), its own panel open.
  A page's way home finds the station whose own page it is before a kit folded into it or a note (`#2d`: the great
  anvil), as the hall did; a note's page left by its own PLAY comes back to the Board, nothing open.

### 3.7 The panel (M2)

- **One Emberdeep panel, `UI.def('exhibit', ...)`,** opened by an exhibit or a station:
  - **A kicker:** the house and the section.
  - **The title, large:** the station's `labs.*.title` line.
  - **When it was made**, for the road: `made`.
  - **The words:** `what`; for a prototype, `question`.
  - **PLAY**, primary.
  - **Its carried links,** each a button.
  - **Copy a note,** on a note.
  - **Back** (Esc, ○, or a tap outside).
- **Layout.** At a phone's size it fills the width with targets a finger tall (`UI_finger()`); on a controller, focus
  moves by the d-pad.
- **The look:** the town's dusk palette, the pixel font, the frame of Emberdeep's other panels. The exhibit's diorama
  keeps running behind the panel (modal panels pause a level; the town keeps living, `60-ui-core.js:5-6`).
- **As built (M2).** In `57-quarter.js` (the plan allowed 57's own). Its number on the road beside when it was made;
  PLAY and Back across it, the links two to a row (one too long for half a row, or alone, across it). Where its one
  column is taller than the screen (a phone on its side), the words go beside the buttons, the buttons clear of the
  touch bar's Back. The normal font for the words on a TV, held upright and on touch; the tiny one on a laptop.

### 3.8 Words (M5)

- **The museum's and the Workshop's words are lines,** in the head's lines block, so 52in1 translates them:
  - each station's `labs.*` lines;
  - the houses' and the quarter's own new lines (`front.*` renamed `quarter.*`);
  - the panel's buttons.
- **Emberdeep's own menus stay English, as they are now.** Since the hall's whole UI was translated, the home's first
  screens (the title, the HUD) become English-only for 52in1's nine other languages. Translating Emberdeep is a plan
  of its own (section 8, Q4).
- **As built (M5).** `src/emberdeep/57-quarter.lines.json`: 66 lines (`quarter.*`, each with a note), the `front.*`
  ids gone with the hall rather than renamed (the quarter's words are its own). `57-quarter.js` reads them with `QW`
  and the list's prose with `QTR_say`, `QTR_secTitle` and `QTR_linkLabel` (its `labs.*` lines), the English the
  fallback; `56-town.js` its signs, the Board's and the doors' prompts. The play file's head carries them (95,500 B of
  120,000), and `tools/play.mjs`'s boot puts the root's lines block and 52in1's translations into Emberdeep's page as
  it writes it (never spelling the head's closing tag itself: 52in1 reads the head up to the first). D140.

### 3.9 What goes (M4)

- **`src/front/`,** whole: the hall's scene, its plan, its cards, its toys (with the rune pads), its opening, its bar
  and its map.
- **The play file's `hall` boot.** `@play-boot` keeps `list` and gains `emberdeep`.
- **`tools/front-test.mjs`.** Its checks that still apply move to the new test (section 5):
  - the list's boot;
  - the runner's fallback;
  - the parts and their budgets;
  - the returns;
  - the notes' marks;
  - the lines;
  - Copy a note.
- **D123 to D134.** Logged as superseded where they name the hall (a line each in the new decisions, never an edit of
  theirs).
- **As built (M4).** `src/front/` (24 files) and `tools/front-test.mjs` deleted; the `front` suite out of
  `tools/test-run.mjs` (its files to `quarter`'s), `npm run test:front` now `test:quarter`; the fast syntax check's
  `--dir src/front` gone from `CLAUDE.md`. D139 supersedes D123 to D134, a line each. `docs/HANDOFF-FRONT.md` keeps
  only its section 8's five questions that outlived the hall (2, 3, 5, 6, 10); `docs/HANDOFF-FINISH.md` B1, B2 and Part
  C follow.

## 4. How it is built

| File | What changes | Part |
| --- | --- | --- |
| `src/emberdeep/56-town.js` | `TW` 48 → 64, the east wall at x 63, the archway, the lane's paths, two `HOUSES` entries, the outside Board, the doors as `L.uses`; `TOWN.kit` (the town's pieces, for the rooms), `L.quarter` (where the quarter lies) | M1 |
| `src/emberdeep/57-quarter.js` (new) | `INSIDE` (`TOWN.inside`): each house's interior (map, lights, furniture, door), the exhibits and stations (from the list's data), their pieces, Wren; the song's mix | M1-M3 |
| `src/emberdeep/90-scenes.js` | `townScene.enter` builds `o.inside`; `arrive: 'door'` (the place's `start.facing`); the portal home kept in Emberhold; the song's mix; the intro's line | M1 |
| `src/emberdeep/60-ui-core.js` (or 57's own) | the HUD's second line (`L.where`: M1); the `exhibit` and `inbox` panels (`UI.def`) | M1-M3 |
| `src/emberdeep/99-start.js` | the new routes (`#museum`, `#workshop`: M1) and the returns; `window.__ed.TOWN` | M1-M4 |
| `src/emberdeep/64-menu.js`, `62-developer.js` | All labs becomes Every page | M4 |
| `src/emberdeep.template.html`, `tools/build.mjs` | the list's data inlined for Emberdeep (standalone PLAY) | M2 |
| `src/labs.template.html`, `tools/play.mjs` | `@play-boot emberdeep`, the runner pointed at Emberdeep, the title's two items in the play file | M4 |
| `src/front/` | deleted | M4 |
| `src/emberdeep/DESIGN.md` | the quarter, the houses, the panel, the routes | each |
| `tools/quarter-test.mjs` (new), `tools/test-run.mjs` | the suite (section 5), in `npm test` after `front` | each |

`tools/build.mjs` and `tools/play.mjs` change only in M2 and M4: each of those runs every suite (CLAUDE.md, Checks).

## 5. Tests

A new suite, `tools/quarter-test.mjs`, in `npm test` after `front` (and replacing it at M4):
- **The town.** Emberhold at 64 cells:
  - every NPC's routine reached and inside the old 48 x 40;
  - the archway and the lane walkable;
  - every door's ENTER reached from the plaza;
  - no two things on one cell;
  - the same map twice.

  As built (M1): six minutes of the town's life, every round walked whole and every body (Duchess and the cat too)
  under x 768; a hero-sized body walked on a 4-unit grid from the plaza; USE's word Enter at each step; the quarter's
  solid things each on its own cell, none on a wall, the lane or before a door; `TOWN.build` twice; every view drawn.
- **Going in and out.** For each house: inside, the hero at the door; out again, at that door outside, facing out;
  saved both ways; the pause menu without the portal; no foe. As built (M1): ENTER by key, the room's `ED.L.inside`
  and the HUD's line, the save's gold both ways, the song's layers, the pause menu's drawn words, every view; out by
  walking and by USE (Leave); `#museum` and `#workshop` before a save and with one; a new game's intro line.
- **The museum.**
  - One exhibit for each `line` entry, in order. With a stretched list (12 more entries), the second room, every
    exhibit reached.
  - Each panel's words are its lines; PLAY's address is the list's anchor (play file) or the page's file
    (standalone).
- **The Workshop.**
  - Its five stations by route.
  - Folded kits by `#at/`.
  - The inbox: its pages, a note's PLAY marking it tried, the mark kept across a reload, Copy a note and its
    fallback box.
- **Routes and returns.** `#museum`, `#workshop`, `#check`, `#quarter`, `#at/<key>`, `?#<id>` for every carried page,
  the old hall addresses, each before any save (a quiet new hero) and with one (continued).
- **Devices.** At 390x844 with touch, 1280x800 and 1920x1080:
  - every target 44 CSS px or more;
  - the panel fitting without a scroll;
  - USE's label (ENTER, VIEW);
  - a controller's d-pad through a panel.
- **Moving pieces** on game time only: 900 sixtieths at 60 and at 120 Hz give the same state (as the hall's group 18
  did). A recorded session in the museum plays back the same (`tools/replay.mjs`).
- **As built (M2).** Groups 3 (the museum) and 4 (the routes) of `tools/quarter-test.mjs`: the museum's and the routes'
  checks above, the devices' for its panel (and 844x390 with touch), the stretched list's annex walked on foot; a
  session recorded in the museum replays the same (`tools/replay-test.mjs` case 12). The words' check (`?lang=en-XA`)
  waits for M5, which makes them lines.
- **As built (M3).** Group 5 (the Workshop) of `tools/quarter-test.mjs`: the stations by route, the folded kits and
  notes, each USE; the anvil's sparks; the Board's count; the inbox (#check, its pages, a note's panel, PLAY marking it
  tried under the hall's key and hash, kept across a reload, Mark untried); a mark the hall set shown tried; Copy a
  note's box where the clipboard refuses, where there is none and in a recorded session, closed by Escape; a folded
  kit's #at/, and each station's page's way home.
- **Words.** Under `?lang=en-XA`, every word of the quarter's panels and signs is a line.
- **M4 also:**
  - the root boots Emberdeep, its first paint the title;
  - a broken boot falls back to the list;
  - the parts' budgets;
  - `tools/labs-test.mjs` and `tools/replay-test.mjs` follow the new home;
  - the phone suite's Emberdeep checks unchanged.
- **As built (M4).** Group 6 (the play file's home) of `tools/quarter-test.mjs`: the root's title the first paint (as a
  file and served), its EVERY PAGE (the list, no engine) and TO CHECK (the inbox), neither on Emberdeep's own page; the
  list at `?list`, `#list` and a section's id; a broken boot (Emberdeep throwing, or never stepping) back to the list,
  at the section its address named; the head's and the file's budgets; the head's lines (every word of the list's
  prose a `labs.*` line); every carried page's way home at its place; PLAY's `#at/<key>` (Back to the panel) and its
  `?lang=` there and back; the hall's old addresses. `tools/labs-test.mjs` boots the root as Emberdeep and checks the
  list at `?list`; `tools/replay-test.mjs` cases 10 and 11 record at the new home (its title and a new game; Copy a
  note's box where the clipboard refuses). The phone suite never loads the root, so its checks are unchanged.
- **As built (M5).** Group 7 (the words) of `tools/quarter-test.mjs`: the lines file all in the head's block and every
  id the code reads in it; under `?lang=en-XA` at the root, every word of an exhibit's, a note's, a folded kit's and
  the Waystone Hall's panels, Copy a note's box, the inbox, the Workshop's and the doors' prompts, the signs over the
  doors and the Board's, the museum's plates and an exhibit's tag, and Wren's, a line, never its English.

## 6. The parts

| Part | Version | Scope | Done when |
| --- | --- | --- | --- |
| M1 | v0.118.0 | The Lantern Quarter and going inside: Emberhold at 64 cells, the archway, the two houses and the outside Board standing, their doors in and out, the two rooms built, lit and furnished but holding no exhibits yet, `#museum` and `#workshop` | quarter-test's town and in-and-out groups pass; screenshots at phone and TV sizes read; Emberdeep's own suites unchanged |
| M2 | v0.119.0 | The Hall of the Road: the exhibits from the list's road with their dioramas, the Waystone Hall exhibit, the `exhibit` panel, PLAY in both builds, the returns, Wren (if Q3 holds) | the museum and routes groups pass; a filmstrip of each diorama |
| M3 | v0.120.0 | The Workshop: the five stations, folded kits by address, the Board's inbox and tried marks, a later prototype's scaffold | the Workshop group passes |
| M4 | v0.121.0 | The flip: `@play-boot emberdeep`, the title's EVERY PAGE and TO CHECK in the play file, Every page in the menus, `src/front/` and `front-test` retired, the old hall addresses mapped | every suite passes; the root's first paint is Emberdeep's title on a phone and a TV |
| M5 | v0.121.1 | Words (the quarter's lines in the head's block), budgets, filmstrips, `src/emberdeep/DESIGN.md`, the README, this plan folded into the docs | the full test passes; the plan's lasting rules live in the docs |

After M5, the owner decides whether to publish to 52in1. The translation then covers the quarter's lines only
(3.8).

## 7. Calls made without the owner

Logged as the next free D numbers (D134 is the last at v0.117.0), each in its own commit:
- **D135 (M1, logged).** The house is the town scene with another map: `ED.mode` stays `town`, `ED.L.inside` names
  the house.
- **D136 (M1, logged).** The quarter is east, at the north edge, open from the first step.
- **D137 (M2, logged).** The Waystone Hall becomes an exhibit of the museum it led to.
- **D138 (M2, logged).** A curator, Wren, if the owner doesn't refuse (Q3).
- **D139 (M4).** The play file's home is Emberdeep; the hall retires; D123 to D134 are superseded where they name it.
- **D140 (M5).** The quarter's words are lines; Emberdeep's menus stay English until a plan of their own.

## 8. Questions for the owner

Each default stands until the owner answers.

1. **Emberdeep becomes the play file's home, and the Waystone Hall retires.** Default: yes (M4). The other way: the
   hall stays the home with only the Gate and the Board, and the quarter lives in Emberdeep beside it.
2. **The names.** Default: the Lantern Quarter, the Hall of the Road, the Workshop. Others: the Archive Lane, the Ember
   Museum, the Tinkers' Hall.
3. **A curator in the museum, Wren.** Default: yes.
4. **Translating Emberdeep's own menus** (title, HUD, panels) for 52in1's languages, as the hall was. Default: a plan of
   its own after M5. Until then, the home's first screens are English-only.
5. **On the home, Emberdeep's title first.** Default: yes, with EVERY PAGE and TO CHECK on it. The other way: straight
   into Emberhold, continuing the save.
6. **A song for the houses.** Default: the town's, muffled. The other way: a quiet museum tune, a fifth `songs` entry.

## Progress

| Part | Version | Commit | Full test |
| --- | --- | --- | --- |
| The plan | v0.117.1 | `0c24f63` | |
| M1 | v0.118.0 | `7ff0001` | passed: 32 suites in 55 min 5 s (2026-12-11) |
| M2 | v0.119.0 | `c42632f` | passed: 32 suites in 57 min 54 s (2026-12-12) |
| M3 | v0.120.0 | `39dfb4f` | passed: 32 suites in 57 min 46 s (2026-12-12) |
| M4 | v0.121.0 | `620742f` | passed: 31 suites in 50 min 58 s (2026-12-12) |
| M5 | v0.121.1 | `d22c460` | passed: 31 suites in 52 min 47 s (2026-12-12) |
