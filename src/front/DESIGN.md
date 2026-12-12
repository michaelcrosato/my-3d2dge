# THE WAYSTONE HALL: design and contract

The Waystone Hall is the play file's front door: the page `index.html` opens at its root, which 52in1 shows as
my-3D2dge's entry. It runs on the engine (`engine/my-3d2dge.js`, the copy the carried pages already share) over the
Labs list the file carries (`src/labs.json`): Emberdeep's Rune Hall, where the Wanderer walks to a station for every
page, the Board holds the notes the owner has yet to try, and toys between them show the engine off. `#list` shows the
list over it, and `?list` is the list with no engine at all.

It was built in seven parts, A1 to A7 (v0.109.0 to v0.115.0), from `docs/HANDOFF-FRONT.md`, which keeps the reasons and
measurements behind each choice; its calls are D123 to D132 in `docs/DECISIONS.md`. This file is what lasts: the rules
a change to the hall keeps. The parts' own comments say how each piece works; where a comment points here, the rule it
follows is below.

## Files and load order

`src/front/*.js` are joined in name order into ONE script (the build's `@play-run src/front`, a run part of the play
file), wrapped in one IIFE: `00-core.js` opens it, `99-start.js` closes it. Every part shares one scope.

- A name declared in two parts is a SyntaxError: `node tools/ed-syntax.mjs --all --dir src/front` finds it, and any
  name it doesn't know (it knows Node's globals and its BROWSER and PAGE lists: write any other browser name through
  `window.`, as `window.history`, `window.__play`, `window.PageTransitionEvent`).
- Code that runs at load time may only read what earlier parts declare: a top-level read of a later part's `const`
  (`P`, `map`, `hero`, `ui`, `F`) is a TDZ error at load, which `ed-syntax` does not find. Inside functions, anything.
- No `.html` path as a whole quoted string (`'index.html'`, `'examples/arena.html'`): the play build's link rule
  (`tools/play.mjs` `prepare`) runs over the hall's part too and would rewrite it. Every page address comes from the
  list's own anchors.

| File | Holds |
| --- | --- |
| `00-core.js` | the header (the hall's manual); constants (`T`, `HALL`, `CIRCLE`, `BG`); `say()`; `keep` (`E.store` under `front:`); the address helpers (`place`, `langOf`, `withParam`, `carry`) and a return's language put back; `new E.Game(...)`; the input maps (`KEYS`, `LIST_KEYS`) |
| `05-look.js` | Emberdeep's values, copied (the title room, the braziers, the embers, the rune light, the ambient, the logo, the heroes and their save keys, the banners, the moss); the phone's baked glow; the Gate's drawing; the logo. Constants and functions only |
| `10-plan.js` | `plan()`, pure: slugs, keys, rooms, doors, slots, wings, signs, the Annex, the toys' cells, the notes' targets |
| `20-world.js` | the plan made (`P`), the floor and walls (`map`, an `E.TileMap`), the signs, the stations' things, the mannequin, the world's particles |
| `25-lights.js` | the lights' rule and the step-down (D131) |
| `30-hero.js` | the Wanderer (walking, his motion capture's two moments) and Ilsa (her figure, her lantern, her words) |
| `40-cards.js` | the Shell (`ui`): a station's card, the Gate's, the inbox, the directory, the pause menu's items, the map; tried marks; the 3D notice; Open and record; Copy a note; the bar over the Shell |
| `50-arrive.js` | the address: arriving, returns, leaving, the leave and blank scenes, the opening (D130) |
| `55-list.js` | the list view's pad |
| `60-toys.js` | the runes and their flare, the dummies and the kata, the cold braziers, the embers to find, the rune pads, the idle; the toys' handle and their bits in the checksum |
| `70-audio.js` | Emberdeep's four sounds and its title song, never before a gesture |
| `99-start.js` | the scenes (blank, hall, list, leave), the HUD, the bar's links, the start, the handles |

Also here: `*.lines.json` beside the parts (the words: below); `page/` (`head.html`, the hall's CSS in the head;
`bar.html`, the bar and the canvas; `list-tail.js`, spliced into the list's own script), which the build splices with
`@play-raw` and which are not run parts (`@play-run` and `ed-syntax` read the folder's own `.js` alone); and this file.

## How it runs

- The bootstrap in the head (`tools/play.mjs` `boot`) gives the root `window.__play`: `hall` (true with no `?list`
  when the home is the hall or the hash is a hall form), `run(file)`, `fail(why)`, `lists` (the list's address forms),
  `late` (the motion capture's files), and from the list's tail `labs` (`{ data: LABS, cards }`). On a `?play=` route
  there is none, and nothing of the hall runs.
- The runner runs the engine's part, then the hall's. Any throw, no `window.__front`, or no whole frame of the hall
  scene in 3 s of the hall's visible time (`__front.frames`, counted once a draw has finished; the list view's time is
  not the hall's) calls `__play.fail`: the hall's game disposed, the list shown, for good. After the first frame the
  engine reports a failure itself, and the bar's Every page still works. The part starts with
  `if (!PLAY || !PLAY.hall || PLAY.failed) return;`.
- The hall takes the page's classes over from the bootstrap (`PLAY.taken`): `html.front` while it shows, `html.listview`
  while the list shows over it, kept by `follow()` on every `hashchange`.
- The late parts (the motion capture) run once the page is parsed and the hall has drawn, never on its first frame's
  path (first, in a recorded or replayed session). The first that throws stops the rest, with a warning, never an
  error: the hall goes on without them.

## Stations from labs.json

`plan(labs, cards)` (`10-plan.js`) is pure: the list (`labs.json`, as the list's script read it) and the list's own
cards (`[section index, entry index, main anchor, [[label, anchor], ...]]`, which `page/list-tail.js` collects from
`#list`) in, the hall's layout out, the same for the same list. A new kit, note or section needs no edit here: the list
makes its anchor, `plan()` gives it a place (a kit: its edition's one file's, folded into it), and `labsLines()` its
words.

- **A station per entry,** keyed `<section id>/<slug>`. The slug is the entry's `key`, else its title (a link's, its
  label), NFD-normalised without its combining marks, lowercased, each run of other characters an `_`, trimmed of
  `_`: the same function as `tools/lines.mjs` `slug`, each naming the other. Keep them equal.
- **The wing by the section, and a kit by the route the list made**, never by a title: `?play=2d` itself the great
  anvil and `?play=3d` itself the Far Gate, side by side in the Forge, `?play=2d#animlab`'s mannequin on the anvil's
  other side. Every other `?play=2d…` and `?play=3d…` kit is **folded** into its edition's one file (the owner's word,
  v0.116.0, D133: one large anvil and one gate, the file's own menu opening each kit): its `host` the one file's key,
  no place of its own, its wing and cells the host's, its key a name for the host's place (`placeOf`), so `#at/<its
  key>` and a return to it stand him at the host with the kit's own card open, and a note on it hangs its ! over the
  host. The Vault stays, empty: a wing's sign stands only where something stands in it, and the directory, the map's
  names and the idle tour pass an empty wing by, and `#wing/vault` opens the wings with To check first. A folded kit's
  card shows only by address (`#at/`, a return): USE at the one file opens the file's own card, and the directory and
  the map list places alone, so a kit's carried links (Road's modes, Metroidvania's Boss and Map, a racer's versus)
  are the list's (Every page) and its card's. An edition whose one file the list lacks keeps its kits' own places:
  anvils in the Forge (less the Far Gate's cell when it stands there), rifts in the Vault.
  `check` is the Board's (the notes, one station: its card is the inbox), `line` the road's (Emberdeep the Ember Gate,
  the rest milestones), `keep` the Forge's (the Tools, behind its row; the Workshop's benches where the 2D one file is
  missing) and `temporary` the Workshop's (scaffolds). The road's stand in the Rune Hall (the owner's word, v0.117.0,
  D134): the Gate before the road's door, its two banners either side on the north wall, the four milestones along
  that wall two either side of it, the oldest outermost, each off the pillars' columns (in the iso view a pillar south
  of a thing on its own x - y stands over it), and the road's sign at the row's west end. The wing keeps its name: the
  waystone's row, its sign, `#wing/road`, the map's name under the row. The road, the apse, the Vault and the Workshop
  stay as rooms, empty, their braziers and embers still the toys'. Past a wing's slots, and for any section the hall
  doesn't know, the Annex: a room south of the Hall sized to fit, a row a section. Nothing is ever dropped.
- **Each page its own piece** (`20-world.js`, v0.117.0, D134): the road's milestones and the Tools are drawn as what
  their pages are, by page id (`PIECES`: Scarfrunner's steps and scarf, Emberwell's well of fire, the Perspective
  Lab's camera, the Stress test's heap, the Asset Lab's shelf, the Mocap Lab's stage and its walker), each with how
  tall it stands for its ! and its name; still parts are the engine's shapes as data (`E.SHAPES.front_*`), what moves
  on game time. A page the hall doesn't know keeps its kind's thing (a pillar, a bench).
- **Refusals** (each throws): a section id that is one of the hall's address words (`hall`, `gate`, `board`, `at`,
  `wing`, `list`) or a page's id (`#<id>` would mean both); two entries making one key (give one a `key` in
  `labs.json`).
- **A note's !** hangs over the station whose main anchor's route is the note's; else one with a carried link of that
  route; else the first with its page; else the Board alone.
- Every `#list a` is exactly one station's main or link anchor, the element itself: a station's Play clicks the list's
  own anchor, so the address is the one the list opens.

## The rooms, and how to add a wing

The map is 74 x 62 cells of 16 world units (taller with an Annex): the Rune Hall (Emberdeep's title room: its pillars
are wall cells of type 2, its four braziers blocked cells) at the middle with the rune circle at (32,48); the road
north to the apse (empty since v0.117.0: the road's five, the Ember Gate among them, stand along the Hall's north wall);
the Forge east, the Vault north-east of it (empty since v0.116.0: its brazier and ember the toys'), the Workshop west
(empty since v0.117.0: the Tools are the Forge's, the prototypes gone); the Annex south, only when the plan makes one. Every cell outside the rooms, doors and walls is void (cell 0, blocked), drawn in the
background's colour; `map.isFront` cuts a wall only where the hall's own floor lies behind it (the engine reads cell 0
behind a wall as floor, and the void is cell 0).

- `E.TileMap` copies `blocked` when it is made (`20-world.js`): whatever stands on a cell (a station's thing, a sign, a
  pillar, a brazier, Ilsa, a dummy, a cold brazier) goes into `plan()`'s cells and `blocked` before that. After it,
  only `map.set` and `map.block` reach the map, and `P` must follow them (the click reads `P`, the walk the map).
- **A new section** lands in the Annex with no edit.
- **A wing of its own:** in `10-plan.js` its room (`ROOMS`), its door (`DOORS`), its slots (`SLOTS`), its place in
  `WINGS` (the wings' order), its sign (`SIGNS_AT`) and the routing in `plan()` (which section or route fills it);
  in `20-world.js` its name's English (`WING_EN`, and `SIGN_EN` for a line under it); in `40-cards.js` its row in the
  directory (`DIR_WINGS`) and its name's place on the map (`MAP_AT`); in `50-arrive.js` `wingFor`, so
  `#wing/<section id>` reaches it; and its lines `front.wing.<id>` (and `.line`) with their notes
  (`20-world.lines.json`). Keep it clear of the toys' cells (`TOY_CELLS`) and every ring; `front-test` group 5 checks
  that every ring is reached from the circle and no two things share a cell, and group 18 that the toys stand clear.

## The address: arriving, leaving and returns

The hall reads `location.hash` at start, on `hashchange` and on `pageshow` (D127: returns ride the address, so nothing
needs storage).

| Hash | What happens |
| --- | --- |
| none, `#hall` | the hall (a fresh start: the opening, or an iris on a later visit of the version) |
| `#at/<section>/<slug>` | that station, its card open (a note's: at the Board, its card open) |
| `#gate` | the Ember Gate's card |
| `#board` | the inbox, at the page of the next note to try |
| `#board/<slug>` | back from a note: it is marked tried, and the address settles (`replaceState`) on the next note's card, `#at/<key>`, or on `#board` when none is left, so a reload marks nothing again |
| `#wing/<wing or section>` | the directory at that wing |
| `#<page id>` | that page's station, one outside To check first, and of those the one whose own address is the page (`#2d`: the great anvil, not a kit folded into it); a carried page's All labs gives `?#<page id>` |
| `#list`, `#<section id>` | the list view, at that section |
| anything else | the rune circle, and a toast (an object's own property, `#at/constructor`, is anything else too) |

- **Leaving** (a card's Play or link, `leave()`): `E.store` `front:left = { key, v, lang, page }` (no date: `lang`
  the address's `?lang=`, `page` the page left); the hash replaced by `#at/<key>` (`#board/<slug>` for a note), so the
  browser's Back comes back to it; a .35 s swirl into the leave scene; then a click on the list's own anchor, or on an
  anchor the hall makes from it (another hero's Continue, `character=<id>`; Open and record, `record=1`), put in the
  page hidden while it is clicked and taken out again, never in `#list`.
- **Coming back:** by Back (the address as it was left; a back-forward cache restore finds the leave scene and goes to
  the hall with an iris), or by a carried page's All labs (`?#<page id>`). Either irises in on the station left, from
  the blank scene (`go()` plays no transition before a scene runs). `front:left` only refines the arrival.
- **The language rides along.** Under `?lang=` (52in1 passes one) every way out keeps it: the list's own anchors carry
  it (`carry`, put on at the hall's start, once the plan has read their addresses; never without `?lang=`), so does an
  anchor the hall makes from one of them (another hero's Continue), one made without it (Open and record's, from the
  route) is clicked as a copy with `&lang=`, and the bar's Play Emberdeep carries it from the first paint (the list's
  tail) and leaves `front:left` for the Gate once the hall runs. A way home that drops the query (All labs) gets it
  back where `front:left` was written: before the game is made (`00-core.js`), a load at the address `front:left`
  describes puts `lang=` into the address and has `E.lang` read it again, so the engine's own words made with the game
  come back in it too; `returned()` checks the record against the plan and forgets it. Any other load forgets it too
  (`returned()` at the start, a list view's start, a back-forward cache restore outside the leave scene): the bar's
  Play Emberdeep leaves the hash as it was, so its Back describes no return, and a record kept would bring an old
  language back to a later All labs. A page followed from the list view (or from the bar before the hall runs) carries
  `?lang=` out but leaves no `front:left`, so its All labs comes back in the browser's language; Back keeps it. With
  storage blocked, the browser's language shows.
- **The list view** (`#list`, the bar's Every page, L, the pause menu's or the directory's Every page): the list shown
  over the hall in a scene of its own whose input map holds only the keys that bring the hall back (cancel) and the
  pad's (the d-pad steps through the links, ✕ follows one, each an action of its own, never `start` or `pause`), so
  Tab, Enter, Space and the arrows stay the browser's. The Shell's screens close on the way (a menu left open would take
  the list's first Escape).
- **The one-tap rule** (D132): To check (`#board`) and Every page (`#list`) are real links on the bar from the first
  paint, before the engine has run; every page is two taps (Every page, then the page). The hall changes its own hash
  with `pushState` and handles the bar's `#` links in code: a plain fragment link fires `popstate`, which the engine
  reads as a phone's back gesture (the pause menu).

## The opening

A first visit of a version (`front:opened`) at an empty address plays it (D130); a later visit irises in on the circle;
reduced motion cuts it; a return, or an address that asks for something, never plays it (`openingKind`).

- It is a state of the hall scene, never a scene of its own: the watchdog and the late parts count the hall's own
  frames. Phases: `armed`, then `gate`, `pan`, `fall`, `land`, `done`.
- The camera holds still on the Gate until `DOMContentLoaded`, then pans by `game.focus` along `inOutCubic` for 2.4 s
  at a fixed zoom (never a `setZoom` glide), the follow off and `cam.smooth` 0 meanwhile. The Wanderer falls onto the
  circle as Emberdeep's `dropIn` falls him (from 150 under 520, a .35 s crouch), begun in the pan's last stretch so
  his feet touch .15 s after the camera rests; `Land_Three_Point` plays at touchdown where the motion capture is in.
- Any key the hall binds, a click or a tap skips it, the press doing nothing else; Escape too (the scene's `back()`); P
  holds it under the pause menu. A zoom, a screen, an address that asks for something, leaving the hall scene and the
  bar's Play Emberdeep end it.
- It ends in one function (`openEnd`), which every way out calls, never a tween's or a timer's `onDone`: a scene
  change cancels those unrun.

## Cards, the Gate, the inbox, the directory and the map

All are `E.Shell` screens (`ui`, `40-cards.js`), opaque paper, buttons of 44 px and more, the first focused.

- **A station's card:** its kicker (the wing and the section), its title and words (its `labs.*` lines), Play, a
  button per carried link, Back. A note adds Open and record, Mark tried or untried, Next note ▸, All notes and Copy a
  note, and says where Open and record's session is kept (saved from that page's pause menu, or Emberdeep's Settings ·
  Tools · Save this session, before coming back: Back drops it).
- **The 3D notice,** on every card whose Play opens the 3D edition: what the 3D edition needs (WebGL 2, WebAssembly
  with SIMD, import maps), asked once a visit without loading its libraries; it names what is missing, and only informs.
- **Copy a note** puts the note's title, `E.diagnose(game).short` and its route on the clipboard; refused, missing, or
  in any recorded or replayed session (the clipboard's answer is no part of a session), the same text shows in the
  hall's own text box over the card, selected, with its own Escape and Back. The card stays as it was either way: only
  its words say how it went.
- **The Ember Gate's card** reads Emberdeep's save and never writes it (no `ed:*` key is ever set). A save counts as
  Emberdeep's `loadSave` counts it (a truthy `v`; no usable level or depth is Emberdeep's 1); a Continue for each hero
  with one (the one Emberdeep opens with first, by the list's Town link; another by a made anchor with
  `character=<id>`), then Begin the descent and the entry's links. A bad save shows no Continue and throws nothing.
- **Tried marks** (D129): `front:tried` holds, for each note tried, an FNV-1a hash of its words (title, what, look,
  route) with the version it was tried on. A reworded note comes back untried. The list's tail counts them the same way
  for the bar's first paint (`page/list-tail.js` and `40-cards.js` name each other). With storage blocked, the marks
  last the visit.
- **The inbox:** the notes in the list's order, six a page, the untried bright, the first of them focused. **The
  directory** (the waystone: T, △, TRAVEL, the pause menu): To check and the wings with their counts, then a wing's
  stations, six a page; picking one carries the Wanderer there with a swirl, its card open. Its footer is the version.
- **The map** (M, Tab, Create, the touchpad, the pause menu's Map, the minimap): the Shell's map of the plan, its void
  fogged out, the wings named, a dot for each place and a ! over each with a note to try. A click on a place carries
  him there; on open floor, walks there (the map hidden first: an open screen ends a walk). On a coarse pointer a tap
  opens the directory at the nearest wing (a station is a few pixels across there).
- **The bar over the Shell:** it stands over the Shell's screens (z-index 41 over 20), so while a screen lies under it
  (the Shell's Back, a tall card's top) or Copy a note's box shows, it is hidden (`html.front-shell`), measured on every
  change of the Shell's screen layer and on a resize; its foot (`--front-bar-b`) is where an upright phone's tip stands.

## The toys

None gates a page, keeps a score or fails. Each is in `60-toys.js`, reached through `__front.toys`.

- **The runes,** one a note round the circle's rim, lit as its note is tried; drawn each frame from the marks, never
  baked. The mark that lights the last flares them (a ring of light, sparks, the chime, Ilsa's last line, the fist pump
  with the motion capture), once the Shell screen over it closes; never on a load that finds them all lit.
- **The dummies and the kata:** three dummies on Emberdeep's training-dummy spring by the Hall's south wall. SWING (J,
  X, □, its touch button) plays Emberdeep's title kata as an `E.Combo` chain (slash, backslash, spin, thrust), each
  press taken from the input's buffer (`input.buffered('swing')`) only when the chain takes it (`press()` refuses one in
  a hit's wind or active: a press in its recover, or within the chain's window after it, swings the next); standing
  still he turns to the nearest dummy within the thrust's reach. A hit is `game.hitFx(..., { sound: false })` and the hall's own clang; the thrust knocks all three.
- **The cold braziers** (six, `front:braziers`, a bit each): USE lights one; the Gate's fire grows with each, and all
  six make it roar. **The embers to find** (seven, `front:embers`): walking over one picks it up ("Embers n/7" in the
  HUD); all seven make the Gate flare and him pump a fist. A load that finds them all plays nothing again.
- **The rune pads,** six round the circle and RESET, each changing the running engine while he stays in the Rune Hall
  and showing the call that did it as its tip (`front.pad.ran`, the call a `{code}` value): VIEW
  (`game.setView`), TURN (`game.rotateView(90)`), WEATHER (`game.weather`), LAMP (the lights' rule flipped), FILTER
  (`game.screen.filter`, back to the player's own), SLOW (`game.timeScale = .25` for one game second, its timer kept and
  cancelled). RESET, and walking out of the Rune Hall, put back what was there (the view and its turn, no weather, the
  lights as the rule says, the player's filter, the time at 1).
- **The idle:** the hall's own clock in game time (the engine keeps none), counted while the hall shows with nothing
  open, set back by any input and at the opening's end: after 8 s he runs the title kata in the air, after 30 s the
  camera tours the hall once at a fixed zoom, the follow off. Never under reduced motion (read each time it would
  start: Settings can change it).

## Emberdeep's, copied

Emberdeep is never edited, and the hall never loads it (D123). Every value it takes from Emberdeep (and from the stress
test's rune hall) is copied with where it lives there, in a comment, and `front-test` group 10 compares each with
Emberdeep's own, read live from a `?play=emberdeep` page (`__ed`) where Emberdeep has it, else from its sources: the
background and resting zoom, the title room (its pillars, braziers, ambient, rune light, logo, version colour), the
braziers' `flicker`, drawing and light (never `drawTorches`: its clock draws `Math.random`), the heroes (names,
colours, save keys), the Wanderer's look and x-ray, the save's fields and `loadSave`'s guard, Ilsa (her rig, lantern,
circlet, stance, kick, turn, smile and shadow), the four sounds and the title song, the landing, the clip player, the
training dummy, the kata and `titleKata`. A change in Emberdeep that one of these follows fails group 10: copy the new
value with its new place.

## Lights and sound

- **The lights** (D131): a desktop and a TV (no coarse pointer) light the hall with the engine's canvas lighting
  (`game.lights`: the braziers, the rune light, the Gate) over an ambient of .58; a phone (`(pointer: coarse)`) has no
  lights, the fires' and the circle's glow baked into its floor and each fire's halo drawn. Only the hall's scene lights
  (the renderer lights any scene while they are on). The step-down: while lit, when the median `updateMs + renderMs`
  over 2 s of real time passes 30 ms, the lights go off for the visit. It only draws: nothing in the hall reads the
  frame rate, and `stateHash` never holds the lights.
- **The sound:** Emberdeep's portal, clang, thud and chime (`game.audio.define`d: they are no engine presets) and its
  title song, passed as the copied object (`music('title')` would play the engine's own). Nothing calls `game.audio`
  before the hall's own gesture flag (the first `pointerdown`, `keydown` or `touchstart`: a pad's press is none), since
  the first call makes the AudioContext and a context may run with no gesture at all. The song starts then, in the
  hall, and stops while the list shows.

## Devices

- **Keys** (`docs/CONTROLS.md`; the adventure kit's `ADV_KEYS`): one action a key but the pairs the engine's menus make
  (Escape in cancel and pause; Enter, NumpadEnter and Pad9 in start):

| Action | Keys | Pad |
| --- | --- | --- |
| move | WASD, the arrows | the stick, the d-pad |
| confirm (USE) | E, F, Enter, NumpadEnter, Space, Z | ✕ |
| cancel | Escape, Backspace, K | ○ |
| swing | J, X | □ |
| waystone | T | △ |
| inbox | C | L1 |
| map | M, Tab | Create, the touchpad (Pad17, bound by hand) |
| pause | P, Escape | Options |
| list | L | |

  USE is `confirm`, the one action a Shell screen presses its focused button on; its touch label follows what is near
  (`touchSet`: OPEN, TALK, LIGHT, USE), never an `action.confirm` line. Pad16 (PS) is the hub's: never bound.
- **Touch:** the touch buttons are USE (shown only by something), SWING and TRAVEL (the waystone), each 44 px or more,
  none an `.esh-hb` HUD button (about 27 px); on an upright phone the start zoom is 1 (`camera.tall`). The map's way in
  on a phone is the pause menu's Map. Every target the hall makes is 44 CSS px or more and what a tap at its centre
  hits (group 12).
- **TV and pad:** the Shell's screens stand in two columns on a wide window (words left, buttons right), unscrolled at
  1920x1080 and 1280x800 but for a long note's words, which the right stick scrolls; the bar's words grow with the
  window as the Shell's do and fade to .35 under a pad (`html.front-pad`); the minimap shows at the bottom right; the
  gold of a screen's first button moves with a shown focus, so one button is lit.
- **The page's CSS** (`page/head.html`, every rule under `html.front` or `html.listview`): the hall's stage fixed over
  the page with no page scroll, zoom or gesture (`touch-action: none`, `100dvh`); the bar in the safe area, 60 px clear
  of the engine's corner button, at ten feet on a TV, .35 under a pad, hidden over a Shell screen it would cover; the
  Shell's toast below the bar (above the window once gone), and at the foot while the logo shows; a tip as wide as its
  words, and on an upright phone the tip and the HUD's column under the bar's foot; Copy a note's box; the map fitted
  to its screen, beside its words on a wide one; the screens' two columns and the one highlight; in the list view the
  bar in the page's flow and none of the hall's controls over the list.
- **52in1:** the hub frames the game, so `fullscreen: false`; `?lang=` comes from it (the hall's own words, and the
  ways out: above); storage only through `E.store` under `front:` (`left`, `tried`, `opened`, `braziers`, `embers`),
  never `clear()`, never the hub's keys, and everything works with storage blocked; no WebHID, no light bar.

## Words

Every word a player reads is a line (D126; AI Hub Languages v1), read with `say(id, values, English)` (`E.t`): without
the English `E.t` shows the bare id, so the hall always passes it.

- **The hall's own words** are `front.*` lines (and `action.*` for its own actions' names on the controls screen) in
  the lines file of the part that says them, each with a note for the translator. Two kinds live in
  `00-core.lines.json`: an action's name, beside the map that binds it, and the bar's words (`front.bar.*`), since the
  `page/` files have no lines file. The proper names (Ilsa, MY-3D2DGE, Emberdeep) are in a file's `names`. A count is
  always `{count}` (`E.t` picks a plural form by it); code shown is a `{code}` value; the version is `front.version`'s
  `{version}`. No hall id starts with `engine.` (`gameLines` throws: the engine's lines would silently win).
- **The list's prose** becomes `labs.*` lines at build time (`tools/lines.mjs` `labsLines`: `labs.section.<id>.*`,
  `labs.<section>.<slug>.*`, `labs.<section>.<slug>.link.<label>`), read with the list's own English, so no id ever
  shows. It throws on a duplicate, a brace, a bad id or empty text.
- **The block:** `@play-lines src/front` writes one `#game-lines` block into the head (the hall's lines, the labs
  lines and the engine core's), where 52in1's translator reads it. Keep it in the head (moving it is a logged
  deviation: the budgets, below).
- **The HTML list stays English** (`#list`, the list view, `?list`), a logged deviation (D126): its script runs before
  the engine, and the Labs page shares it.
- **The bar's words** carry `data-line` only on elements that hold words alone; the hall fills them with
  `E.lang.fillPage` once it runs, and writes the count, `front.bar.left` ("{count} left"); the list's tail writes the
  same English count at the first paint, so in English nothing in the bar moves as the hall starts (D132). Under
  another language the bar's words are English at the first paint and the language's once the hall runs, and longer
  ones may wrap it a row deeper (en-XA wraps it to three rows at 390x844): the hold is English's alone, logged (an A7
  call; D132's Amended line). The tail cannot make the language: only the engine can.
- **The engine's own words** the hall cannot reach (attributes): the corner's full-screen label, each touch button's
  `aria-label` (its action's raw id) and a HUD bar's (its hard-coded "of", in no bar of the hall's):
  `docs/FEEDBACK-LOG.md` F10.18 to F10.20.
- **Checked:** `lines-scan` at `#hall` and `#board --keys down` finds no word outside a line; `front-test` group 16
  reads the rest under en-XA (the cards, the inbox, the map, the bar, the touch labels, Ilsa, the desktop HUD, the
  directory) and checks every id the hall names against the block (en-XA fakes a missing line from the English given,
  so no bracket check can find one) and the English it gives with each, its line's.

## Handles, for agents and tests

- `window.__front`: `game`, `ui`, `hero` (his `rig`, the clip he plays `HCL`), `frames` (the hall scene's whole draws:
  the watchdog's), `card` (the open card's key), `leaving`, `arrival`, `redirect`, `plan(labs, cards)`, `layout` (`P`),
  `stations`, `station(key)`, `near()`, `go(key)` (stand on its ring), `open(key)`, `leave(key, label)`, `list(on)`,
  `tried { on(key), mark(key, on), left() }`, `ilsa { said, talk() }`, `opening { kind, phase, skip() }`,
  `map { open(), marks(), tiles }`, `budget { rule, lit, median, force(ms) }`, `toys { kata, dummies, braziers,
  light(i), embers, gate, pads, use(pad), idle { t, mode, stops } }`. Each has its doc comment in `99-start.js` (the toys' in
  `60-toys.js`) and its place in the header's list (`00-core.js`): a new handle goes in both.
- `window.__game = { game, front }` (the house's shape); `game.debug = { snapshot(), teleport(x, y) }` (`replay.mjs`
  logs the snapshot when given no `--log`); `game.stateHash`; `performance.mark('front:frame')` at the first frame.

## Replay and determinism

- A session recorded at the root (`index.html?record=1`, never `E.session.record(true)`, which flags the whole origin)
  replays on the play file: `tools/replay.mjs` sends a `/` or root `index.html` session recorded at v0.109.0 or later
  to `./index.html` (D128). `replay-test`'s case 10 records the opening, a pad, the kata, the waystone to the Forge, the
  great anvil's card and a walk, and replays it with every checksum matched.
- Time only from `dt` and the game's clocks; randomness only from `Math.random` (in update, never in draw) or the
  hall's own `E.rng` streams (`SPARKS`, `TOY_RNG`), which a toy started by another page's `storage` event must use (a
  session holds no storage event, and a counted draw would put the replay off). `stepRunes` keeps its name: group 8
  counts the draws made with it on the stack.
- `game.stateHash` holds the hero's place and facing, the open screen and card, a leave under way, the opening's phase
  and the toys' state (`toyHash`); never the lights, which the step-down may change. A call made outside a session's
  record (`__front.*`, `teleport`) never replays: a recorded test reaches everything by input alone.
- Nothing the browser answers outside a session's record changes state: Copy a note's box shows in any session; the
  3D notice changes only words; the late parts run before frame 0 in a session; the opening's branch comes from
  `E.store`, which a replay restores; the list's `age()` reads `Date.now()` for words alone.

## Budgets

`tools/play.mjs` `LIMITS`, which the build fails past (`tools/build.mjs` prints each) and group 1 checks:

| What | Limit | At v0.115.0 |
| --- | --- | --- |
| the head (the bytes before `</head>`: the bootstrap, the lines block, the CSS) | 120,000 B, a warning past 112,000 (52in1 refuses one over 128 KB) | 111,549 B (its lines block 93,030 B and the hall's CSS 6,040 B, as bodies): 451 B under the warning |
| the hall's part (`src/front`) | 196,608 B | 180,032 B (16,576 B under it) |
| `index.html` | 15,204,352 B (14.5 MiB; 52in1 takes 15 MiB) | 14,037,803 B |
| readable copies of the engine | 1 (group 1 counts its banner) | 1 |

- **A full head:** retire To check notes the owner has tried first (about 1.3 KB of lines each: a note's `labs.check.*`
  lines); then move the CSS only a screen or the HUD reads (about 3 KB) into a `<style>` the hall's part adds at its
  start, before any screen (a reversible call). Keep the lines block in the head for 52in1's translator: moving it is a
  logged deviation first. The build's warning and its failure say so (`HEAD_ADVICE`).
- Every line costs the head twice: its English and its note (about as much again). Code costs the part, not the head.
- Past a limit, trim first; a raise is a reversible call in its own commit, flagged and logged. The part keeps `data-part`
  elements at 9: a labs link inside a shared script would unshare it.

## Traps that last

- `labs-test`'s root contract is the hard edge: the first `h1` (none in the splash, the bar or any screen the hall
  shows), the 192 `#list a` (the hall clicks them and never adds one), every carried page letter for letter, and both
  ways back (Back, All labs).
- No engine edit: a gap is worked round on the public API and logged (below). Outside `engine/` no name starting `_`.
- The engine calls `preventDefault` on every bound code: the list view needs its own scene's map, and Copy a note's
  fallback is a text field (over a selected paragraph Ctrl+C is the hall's C).
- `game.start({ boot: false })` leaves the game booting for good: never pass `boot`.
- `E.t(id)` without the English shows the id; with it, an id that is no line shows the English, under en-XA bracketed
  like any line. Check the ids against the block (group 16).
- The file has no `game-translations` block, so under a language it lacks (`?lang=de`) `E.lang.code` is `en`: a test
  that the language is carried reads the address.
- A follow re-focuses after every update and `cam.smooth` trails a pan: the opening and the idle tour clear the follow
  and set `cam.smooth = 0` where they pan, and put both back from one function. A scene change cancels the tweens and
  timers not kept, without their `onDone`.
- Entering a scene resets its view and start zoom, clears the weather and the follow; `rotateView`'s turn outlives it
  (`game.resetCamera()` undoes it). A fade steps on the scaled `dt`: set `game.timeScale = 1` before `game.go`.
- The canvas lighting lights any scene while it is on: the list, blank and leave scenes clear it. The minimap is a HUD
  piece: each `hud()` call hides what it leaves out, so the hall makes one call a step, and the scenes it leaves clear
  it.
- Show a hidden canvas again, then call `game.screen.resize()`: it measured nothing while hidden. The game is made on a
  laid-out canvas (the bootstrap sets `html.front` before the part runs).
- `requestAnimationFrame` stops in a hidden tab and a session's frames wait for the page to load: the watchdog counts
  visible time only and sleeps in a session. `__play.fail` and the late parts warn with `console.warn`, never
  `console.error`.
- Splice anything into the page with a function replacer: the engine's text holds `$'`.
- The touch back guard: a touch's `pointerup` arms the phone's back gesture, and a later fragment navigation fires
  `popstate`; the hall changes its hash with `pushState` and handles the bar's `#` links in code.
- `E.TileMap` copies `blocked` when it is made: block a cell in `plan()` first.
- A filmstrip cannot follow a leave (an eval that navigates ends the run): film a return as a fresh load at its hash.

## Open questions

The owner has the plan's section 8; the proposed defaults stand (A7), and the code does each:
1. The name: "The Waystone Hall" (or "The Rune Hall", "The Ember Gate"). It is no line: the hall never shows it.
2. 52in1's hold: the hall leaves by a real anchor's click after a tap or press (the list's own; a hidden copy for
   another hero's Continue and Open and record). If 52in1 holds it, the cards show a real link.
3. Storage in 52in1's frame: nothing changes; without storage the marks last the visit.
4. The opening: in full on the first visit of a version, else an iris, never on a return (D130).
5. The way home from the starters and a lab (Scarfrunner) with no labs link: not in this run (an engine change); Back
   or the hub.
6. Tried marks: a note stays tried until its words change (D129).
7. `ed:card`: no; the hall reads Emberdeep's save under the drift check, and never writes it.
8. The DualSense's light bar per wing: out of scope.
9. Whether this is the plan `docs/HANDOFF-FINISH.md`'s B3 waits for: B3 stays as it is until the owner says.
10. The hub's back: nothing changes in the hall; if it closes the game, the reopened file opens on the circle and the
    note stays untried until its Mark tried.

## Engine gaps

Found while building the hall, each worked round in it or left, none fixed here (no engine change). They are source F10
in `docs/FEEDBACK-LOG.md`, counted by theme: E.Shell on a phone and a TV (HUD buttons under 44 px, two buttons lit by
the gold and the focus, the toast's hidden offset, the map's fixed 12 px labels, no pad scroll of a panel's words, the
tip mid-screen on a phone); pages with no way home on a pad; storage in a sandboxed frame; input (`THIRDPERSON` lacks
Pad17, no idle time, `input.move()` notes a steer); lighting (no tier for phones, `r.prop` takes no `solid`); state a
game must reset (`boot: false`, `rotateView`'s turn); sound before a gesture (`hitFx`); colours as arrays (`px.col`
reads a fourth number as alpha); and the engine's words no language reaches (the corner's full-screen label, the touch
buttons' and a HUD bar's `aria-label`).

## Testing

- `npm run test:front` (`tools/front-test.mjs`, after `node tools/build.mjs`), 18 groups, each naming the part that
  added it: 1 the build's shape and budgets; 2 the carried routes untouched; 3 the launch and the bar's first paint; 4
  the fallback; 5 the plan; 6 walking and the cards; 7 leaving and returning, the language with it; 8 the inbox loop and
  the runes; 9 the Gate; 10 the drift from Emberdeep; 11 the controls; 12 touch; 13 the lights; 14 the opening; 15
  timing; 16 the words; 17 the pad and the TV; 18 the toys. With `FRONT_TIMING=report` (set by `npm test`, and by hand
  on a machine another suite shares) it reports group 15's timings and never fails on them.
- `node tools/replay-test.mjs` (case 10: a session at the root, replayed); `node tools/labs-test.mjs` (the root's
  contract); `node tools/lines-scan.mjs index.html '#hall'` and `'#board' --keys down`; `node tools/ed-syntax.mjs --all
  --dir src/front`; `npm run doctrine:check`. `npm run test:changed` picks `front`, `replay` and `labs` for a change
  here.
- Look at what you change: screenshots at phone (390x844, 3x, touch) and TV (1920x1080) sizes, and a filmstrip of any
  animation with `--compare` against the build before it (`git show origin/main:index.html >
  check-output/front-before.html`), always with an `--out` under `check-output/` (an untracked picture fails
  `doctrine:check`): `node tools/filmstrip.mjs index.html#hall --out check-output/front-<what>.png --steps "..."
  --compare check-output/front-before.html#hall`. The opening plays first in a fresh page: Escape skips it.
