# For whoever builds or reviews a package of docs/HANDOFF-HANDS.md

Read this whole, then the plan (`docs/HANDOFF-HANDS.md`), then what your package's spec names in `docs/hands/maps/` (search them by heading). The maps are a survey of 2026-12-22, checked line by line at commit
2721bfae: what they say of the game's weaknesses and of the moves worth having still holds, their line numbers do not, and a script or a picture they name was never committed.

## The bar

The owner wants it to feel **meaningful and cool**. That is the test for every choice:

- **An animation** has anticipation, contact, follow-through and weight. Hands meet what they hold; feet stay where they stand; the limb that tells the story leaves the outline. It must read on a figure 30 pixels tall in the isometric view,
  turned any way, in a crowd. A first draft is never the last: film it, look at the picture, write down what is wrong, mend it, at least three rounds for each new move. Look at it slowly and at the speed it plays (0.8 to 1.3 s for a
  big one, no more). The best-looking version wins, not the first that works.
- **A mechanic** gives the player a decision or a thrill he did not have, that he can read in the world without a text, with sound, light, particles, a shake and hit-stop in the measure the game uses elsewhere. If it is only decoration,
  make it matter or leave it out and say so.
- **Fast.** This is a hack and slash. Nothing holds the player still longer than it is fun.
- **Whole.** No stub, no TODO, no "later" hidden in the code. If you leave something out, say it in your report.

**Who plays** (52in1's own count): 4.8 minutes a play. The first two depths are the only ones most people see. What you build is met by itself, without a text first, and it never costs a delay: no kneeling at lids, no waiting, no carrying
slowly, no errand.

## Where you work

- A branch of your own from today's main, a pull request a package. Several agents at once: a worktree each, and files of their own (a worktree whose `node_modules` is a link to another's never runs `npm ci`: it empties
  that one). Requests stacked on one another conflict after every squash: land what belongs together as one.
- `node tools/build.mjs` (8 s) writes every page. Never commit what it writes (`git checkout HEAD -- dist examples index.html API-INDEX.md` before you commit). **Never rebuild a page while a suite reads it:** copy
  `examples/emberdeep.html` somewhere under `check-output/` and give the suites `--file <that copy>`.
- Add files by name. Scratch files, pictures and logs go under `check-output/` (git-ignored).
- The repository is public: no name, address or path of the owner's in anything that goes into it.

## The house style

- Plain, dense, commented JavaScript: long lines, small functions, a section's header its full manual, comments that say why, in the voice of the file you are in. Read a neighbour before you write.
- **Never put a `//` comment inside a one-line block or in the middle of a `const` list:** it comments out the rest of the line. Put it at the line's end. Run `node tools/ed-syntax.mjs` after every scripted edit.
- Gameplay time from `dt` and the game's clock; an act goes by its own `update(dt, ...)`, never by `game.time`, which runs on while a panel holds the world still. Randomness from the game's streams or `Math.random`, never in a `draw`.
- **One name, one thing.** All parts share one scope and one table a kind: a knob, a shape, a sentence's id, a rig's word, a field of a ground or a foe named twice is a fault that says nothing (the later one wins). Search before you name.
  Private names start with the part's prefix (`MOV_`, `EXE_`, `RMB_`...).

## The engine (`engine/my-3d2dge.js`)

- Every move the plan found missing is in it, and each of its 425 names has a place in the yard (`node tools/yard-names-test.mjs`, `--list`): look there first at what a move looks like when it is right.
- A new thing is behind a switch: an option of the body, a word of the rig's state, a call nobody makes until a game does. A game that says none of it is the same to the bit (`node tools/figure-same.mjs`; a new state key gets its row in
  `tools/figure-states.mjs`). A section of its own, its header the manual; a doc comment on every public name (`node tools/api-index.mjs --missing`); one row in `API.md` and no more; a file in `tools/moves/`; a station, and its word in
  `tools/yard-names.mjs`.

## Emberdeep (`src/emberdeep/`; DESIGN.md is its contract: search it, "Hands: ..." has a section a subject)

- The hero is **not** an `E.Mover`: a move is a hero action (`startAction(h, {...})`, 20-hero.js) that dresses the body through `rig`; the contract, field by field, is section 2 of `docs/hands/maps/ed-hero.md`. `h.z` is reset every step from
  `act.z`. What a depth holds goes through `17-hands.js`: placers, uses (`addUse`, `holdUse`), a floor that changes, the show.
- **Three heroes** (Wanderer: `E.Humanoid`; Codex: a floating folio with gauntlets; Dan: a beast on reversed knees). Codex and Dan ignore every word they do not know, silently: one row a move (`def('moves', ...)`, its manual in
  18-characters.js), with a pose for each and a `like` for a hero to come; `node tools/ed-hands-test.mjs rows laid`, `npm run character:check -- <id>`.
- **Every hero of a party** is served: `ED.heroes`, `heroPrompt(h, ...)`, `heroInput(h)`, `viewHeroes(r)`, `MOV_stick(h)`, never a new literal `ED.hero` or `game.input` (a census fails on them). A split screen draws once a view: step
  nothing in a `draw`.
- **Versus**: off where it would be unfair (`PTY.vs`), and say so. **The autopilot** (`h.bot`) takes nothing new but in a show, and gets itself out of anything that takes hold of it. **`?moves=off`** (`MOV.off`): every new move returns
  early under it. Set `MOV.applied = true` at the moment a move first changes play, a look that throws dice included: `ed-moves` holds the plain autopilot to the same steps until then.
- **A shared world** (98-net.js; DESIGN.md, "A shared world"): a new kind of thing, effect maker or state is filed (`netFile`), and what each copy moves for its own picture as well (`local`): `node tools/hub-sim.mjs --page
  examples/emberdeep.html --census` and `--purity`. A word off the wire is looked up with `Object.hasOwn` in a table of known words. On a client `ED.heroes` holds only his own hero during 'step'.
- **Levels**: never one more draw from the level's own `R`. New things are placed after it, from a stream of their own; the way to the waystone stays open on foot; the bots finish every level without any of it. `tools/hands/levels.txt` is
  the print of what is placed: written anew (`node tools/hands/levels.mjs --write`) with the reason in the commit. The first two depths hold nothing that `OPN.only` (59-opening.js) does not name.
- **Balance is the players'**: tune no number that exists. A new number that matters is a knob in `01-tune.js` with its row in `TUNING.md`, its group named in a player's words.
- **Every word a player reads is a line** (`TX('area.id')`, the part's `.lines.json`, with a note for translators; an internal string that looks like a word gets `/* not words */` right after it): `node tools/ed-words.mjs --check`.
- **Sounds, events and rumbles** of hands are in `71-hands.js`: `sfxAt`, `sfxBody`, `sfxRun`, `handsEvent`. A new sound is measured (`node tools/ed-sounds.mjs`) and named in DESIGN.md.
- **One rule for the use button:** a tap does it, a hold takes it in hand, letting go throws it. In a fight it offers only bodies, kegs and ways out. No new button; a new blow is a skill in a slot. No new tip in depths 1 and 2, and a
  wordless sign for each new thing, drawn in the world.
- `window.__ed` and each part's `window.__ed...` handle have nearly everything for a test or a film.

## Looking

- **Three views, all judged:** iso, top-down, and from the side. From the side `view.toGround` is null (`screenDirToGround` works), all stand on one line, and what is drawn by `r.queue` as scenery says `{ gives: true }`. In the top-down view
  a figure is drawn taller than the ground's own heights: `MOV_tall(view)` belongs on every height that has to match a body; an action's `tall: false` is for one on a beast that paints itself.
- **One action, several sides:** `node tools/pose-strip.mjs <spec.js>`. **A moment of the game, three heroes, three views, one sheet:** `node tools/move-film.mjs <a name of MOV.stage | a spec of tools/films/>` with `--measure`,
  `--compare <older page>`; write a spec for each big moment of yours. **As a player sees it:** `node tools/filmstrip.mjs <page>#depth-N --steps "..." --seed 1`.
- **Open your pictures. A thing you have not looked at is not done.** Real size matters more than the enlargement. Look at the very first frame of what appears.
- No browser on the machine: `npx playwright install chromium`, else the workflow Look (the header of `tools/look.mjs`).

## Playing it

- **The way people play:** the attack held down, pressed eight times a second, and the stick held all the while; by keys, by an emulated pad, and on an emulated phone (390x844) with the touch assists. That one habit catches most of the
  serious faults. The loops to copy are in `tools/hands/blade.mjs` and `step.mjs`; two heroes at once, each of the three heroes, a shared world (`tools/hub-sim.mjs`, `tools/ed-party-sim.mjs`).
- **What carries him somewhere waits for a press,** never for a held key or the touch assist (`ctx.held`). It never goes at another foe than the one he points at. *Is he dodging?* `heroDodges(h, 0)`. *May he land there?* `botWalkable`.
- **A crowd:** film it with eight foes about. Whoever is nearer the camera covers it.

## Checks

- `node tools/test-run.mjs --changed --list` names the suites and why; `npm run test:changed` runs them; GitHub runs them for the pull request. The rules of the game's hands are `tools/hands/` (seconds each, no browser): add a file a
  subject. A new test must fail without your change: try it.
- A suite that pins what you changed on purpose is updated, with the reason in the commit. A failure you did not cause: check it on main's page, under a few seeds (`game({ seed })`), before you call it luck. A number that is wrong by the
  same factor everywhere is no luck.
- **A failure that comes twice at one place is no flake.** Run that one check on the very page it failed on before you explain it. A test on the virtual clock has to wait for whatever goes by the browser's own
  (`waitForFunction(..., { polling: 50 })`); a test of a prompt walks up from several sides and presses on the first frame it shows. What only installs the browser and fails is GitHub's machine: `gh api -X POST
  repos/michaelcrosato/my-3d2dge/actions/runs/<run>/rerun-failed-jobs`, once the run has ended.
- **What a review has found every time:** a body that rubs out or tints its own picture without `own: true` spoils the floor when outlines are off; signs drawn for one player that show in the other's view; a hold or a ride that ends over a
  drop; a thing that comes only when a foe lives long enough; a rule that counts a foe before it knows that the blow was taken; a noise made where a quiet way was offered.
- **And what the last five found, so try these first:** the use button hammered (people press a prompt till it answers: what the first press did, the third undid); whoever is off his feet, a roll, a pounce, a pair of wings, for whom a floor
  that is only blocked is no wall; a walk to town and back in the middle of it (`ED.t` begins anew there, so a moment kept in it lies far ahead: keep it in `game.time`, or by `dt`); the hero with no fire, no blade, no fast legs; and in a
  shared world, on three copies: a press the host reads as well as the word that follows it (it is done twice, or refused the second time), what a kept key brings up, what each copy rolls for itself (`m.ph`), what is begun in the
  frame in which something else ends.

## Your report

What was built (each move and mechanic, one line), the switches and knobs, the files, decisions you made and why, what you left out and why, which suites ran with what result (say plainly what did not run), known faults, and the pictures
that show it best. Its Progress line goes into `docs/HANDOFF-HANDS.md`.
