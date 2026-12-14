# Handoff: Emberdeep on 52in1, the notes of the parts in flight

> **Status (2026-12-14, at v0.151.2):** what each part built on a branch of its own and not yet landed holds: its changelog lines, its decisions, what it measured and looked at, and what to redo at its rebase. Part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md). Each branch is on origin; its WIP commit is the part's whole work. A section goes when its part lands; the file goes with the last. Paths under `scratch/` were a working session's scratch files and are gone (logs, screenshots, probes): run the checks again rather than look for them.

## G-2, knocked off his feet, and kegs in hand

Branch `claude/52in1-part-g2` (`da97865e`). Built, reviewed (16 findings, all fixed or recorded), its final suites not yet run when the session stopped. Land it next: rebase onto main, the version (minor), these changelog lines, test:changed.


Worktree `.claude/worktrees/part-g2`, branch `claude/52in1-part-g2`, on G-1's WIP commit
(`7283a2fb`), on Part F (`272e19b8`, v0.150.0), on main v0.149.0. Nothing committed, no version bumped (the tree says
0.150.0: version:check passes). The next version is a minor one after G-1's v0.151.0: expected v0.152.0. Where the version
goes the sources say `vX.Y.Z` (D175's "Landed in", the plan's status line, its G-2 paragraph and Progress row): fill them
at the merge. The next free decision was D175 (G-1 holds D172 to D174); G-2 takes D175 only (renumber on the rebase if
another part lands first: `rg -n "D175" src tools docs` lists every place: DECISIONS.md, 24-moves.js's header,
TUNING.md's Moments, the plan, CHARACTERS.md, CODEX.md, DAN.md).

The build here is current (`nice -n 19 node tools/build.mjs`, run twice: the same bytes, `examples/emberdeep.html`
3ecc5de4..., `index.html` 3a892bb9...): its built files differ from HEAD's by G-2.

This file was rewritten after the review round (16 findings, all fixed or, for the Wanderer's sheet lint, recorded as
the finding allowed). The first round's notes are kept at `scratchpad/g2/fix/part-g2-notes.before-review.md`.

#### Review round: the 16 findings, verified and fixed

A first run of this round was cut off when the machine ran out of memory; its partial edits (Codex's and Dan's keg
weights, Dan's heave, MOV_hop(h), MOV_aim and the ring, the near floor, the dropped keg's fuse, MOV_wrap passing the
throw on, levelEnd, the item prompt first, MOV_told, the keg toss's stands and kegs more, the clip's throw window, the
ghost's keg test, ed-moves' new checks) were checked against the findings (the reviewer's snapshot of the tree at
`scratchpad/review-g2/after` against this one) and carried on. Every finding was real; none skipped.

1. **Codex's and Dan's hand skills after a heave (medium): fixed.** Codex: the grip and the heave laid over the hands'
   springs (blended in after them), the quill as an offset, P.quick no longer raised, kegW and tossW emptied at 30 a
   second once busy with the keg gone. Dan: hold and toss through `mv`. ed-moves' carry group: Ember Bolt (and Codex's
   Quillshot) pressed during the heave leaves 0.000 (Dan), 0.022 and 0.017 (Codex), 0.015 (the Wanderer) units from
   where it leaves standing (were 2.11, 6.37 and 7.67, 0.02). Codex's last two hundredths are the turn the carry made
   (to the keg, then to his aim: the rig's turn trail, -0.015 against -0.0002 standing, probe `g2/fix/probe/codexcast.mjs`),
   not the keg: the check holds Codex to a twentieth, Dan to a hundredth, the Wanderer to half a unit.
2. **Dan's heave snapped (low): fixed.** The toss pose starts where the hold has the wrists over the crown and swings
   from there; the lean follows the swing (`1 - tw2`); from a whole hold the toss weight comes in at once (60 a second:
   its pose starts there), from anything else at 20 (at 60 always, the character sheet's throw row, straight from
   standing, showed a 19.8-unit pop; now "nothing to look at"). Per step through the heave
   (`review-g2/probe/heave.mjs`): Dan 3.2, 3.3, 3.3, 3.3 (were 4.8, 9.1, 3.2, 2.8), the Wanderer 2.7, 3.9, 3.1, Codex
   3.0, 4.6, 2.4. `g2/fix/fs/dan-heave.png`: the keg goes from over the crown forward and down a little each frame.
3. **The Wanderer's sheet lint (low): recorded, as the finding allows.** `npm run character:check -- wanderer` prints
   "thrown: elbowL goes under the floor (z -2.0)". The Humanoid's own knockdown with the flinch (engine 17g) puts his left
   elbow 4.51 under the floor at its 12th step, on this build and on the build before (`g2/fix/probe/elbow.mjs`: the same
   on both; down alone keeps it 0.71 over); the sheet's thrown row is the first to hold down with hurt, and its sequence
   drops z 8 to 0 in one step after the row. In D175's exceptions; not fixed (an engine pose).
4. **No test for the ghost's keg (low): fixed.** ed-hub-test, ?hubtest=echo for each hero: stage('carry'), and the echo
   ghost's frame has g [4, ...], its state hold, and `hubGhostPaint` paints the keg (opaque over 30% of its rectangle at
   the least); `MOV_paintHeld` returns the rectangle, `hubGhostList` gives rs, keg and cv.
5. **The hop over pits and deep water (medium): fixed.** `MOV_hop(h)` returns 0 where the shove heads for blocked floor
   or a wall low enough to hop (over the step, at most the hop's peak) within 40, his width either side. ed-moves'
   knock group: knocked down 8 from a drop at depth 3 (three banks) and from deep water at depth 14 (two), shoved toward
   it, for each hero: never over it, 2.6 a step at most, z 0. In open floor the hop is as before (z 4.13).
6. **The keg toss's first throw blew up the cluster (medium): fixed, both ways the finding offered and more.** The kegs
   a thrown keg sets off count (`MOV_wrap` marks them thrown); the cluster is a compact pile of four, him in front of it
   facing the first wave with every keg of it clear of a throw at that wave (`REEL_clearArc`), the kegs more clear of
   such a throw and off the waves' way. Measured on the reviewer's human-like probe (`review-g2/kegtoss-human.mjs`): 12
   of 12 in 7.3 s, no hit from a blast, his life whole, no keg of his pile set off by either throw (`--lit`:
   the kegs lit were the two he threw and three 43 to 85 from his stand, ahead, by the waves), tosses equal to the
   keg-blast kills in every seed; a slower hand (react .8 s, throw at 60): 12 of 12 in 8.6 s, his life 91% at the
   least, one blast hit in one seed. Before: kegs by him 6-10 to 0-1, one to three blast hits, the count one short in 5 of 12. The autopilot
   (--measure): 12 of 12 and 24 of 24 in 7.0 s, its life untouched. The first version of this fix (stands on the wave's
   side, kegs more off the way) still blew the cluster up in half the seeds (`g2/fix/probe/kt.mjs --lit --geo`: the
   depth's cluster spread toward the waves, a keg beside the stand); hence the pile.
7. **The heavy hit's keg hurt him on a one-frame tie (low): fixed.** Its fuse is TUNE.hurtInv + .25 (.6 s): stood by
   it, its blast hurts him once his mercy is over (7.6 to 8.7 of 82); rolled clear, nothing; a knockdown's never. Tested
   with DEV.god off (ed-moves' carry group, his burns from before put out first).
8. **Short throws hurt the thrower (low): fixed.** The throw lands 38 and his width away at the least (42.5 for the
   Wanderer, 43 for Codex and Dan), past its own blast's reach on him (34 and his width), and a foe nearer him than that
   does not stop it (in melee the keg flew into the husk at arm's length and burst there: the reviewer's "passes over"
   was not so; now it flies over, lands past it, and its blast takes the husk). ed-moves: at 10, at 24 and at a husk at
   15, DEV.god off, other kegs about him taken away: lands at 42-43, 0 lost, the husk hit. A wall at arm's length still
   bursts it in his face (D175 says so).
9. **Touch and pad throws went 60 ahead (low): fixed.** `MOV_aim`: with no aim of his own the assist's foe, else the
   crowd within range; the keg toss's stands face the first wave; a ring on the floor where the keg will land while he
   holds it up (a keg's width, breathing; still with less motion; not with the HUD hidden). Phone run (844x390, touch,
   seed 2, `g2/fix/phone-*.png`): Lift, then Throw, at the husk the assist had at 36: "4 of 6 blown up" a second later
   (was "0 of 6"). `g2/fix/fs/wanderer-ring.png`: the ring at the crowd.
10. **?moves=off exceptions (low): fixed and noted.** momentHud keeps the prompt's line clear with ?moves=off only in a
   moment won by throws (others as before Part G); the keg toss's moment under ?moves=off (in the head, set up, no keg to
   win it) is D175's one exception, a test switch 52in1 never sets.
11. **The Powder Vaults' clip lost its bolts (medium): fixed.** Its throw waits for two Ember Bolts at kegs (`c.bolts`) or
   its 12th second, until its 22nd: ed-reel `--only powder-vaults --clips`: 3 kegs by his bolt (2 before the fix, 4 on
   the build before G-2), 54 kills, 22 ember casts, 22 chain lightnings; 3 kegs thrown (its own and two of the show's
   `botKeg`, which now meets a crowd by a keg in the clip's second half).
12. **A keg carried through the portal was lost (low): fixed.** A 'levelEnd' listener sets a keg in his hands down and
   puts one in the air back, unlit, in the level that is kept. The reviewer's probe (`review-g2/probe/portal.mjs`): the
   keg back in the saved level, not held, drawn, solid, hittable.
13. **TUNING.md's Moments out of date (low): fixed.** Re-measured every moment at 12 and 24 seeds (below); the rows and
   the 24-seed paragraph updated (the Molten Throne 20.6 s, 25.3 s; a Deep Wyrm's hero left alone falls from 13.2
   s; every other number as it was); D175 says the knock moved them.
14. **D175 replaced the brief's per-depth bar without saying so (low): fixed.** D175 and the plan's G-2 paragraph state
   the per-depth bar is not met, with the swings, which knockdown forked each run (isolated anew: the Wanderer's seeds
   1 and 5 are the hop's, Codex's seed 1 the mercy's) and that the total-within-10% and no-new-death bar replaces it
   (below).
15. **Lift the keg hid the item pick-up prompt (low): fixed.** The keg's prompt waits for `pickupPrompt`: an item only
   interact picks up, by the keg, has its prompt first and interact picks it up. ed-moves' carry group checks it for
   each hero ("Pick up Hood", picked, the keg left).
16. **The tip asked for every step (low): fixed.** Asked for once a level (`MOV_told`). The reviewer's probe
   (`review-g2/probe/tip.mjs`) under the depth's card: live timers 4, 4, 1 (were 4, 141, 1); the tip shown once.

Also found and fixed on the way: the kegThrow knob named `MOV_throw` (none such) as its source; two over-long comment
lines in 91-reel.js and TUNING.md; `MOV_hop` stopped the hop by a wall low enough to step onto (now only over the step).

#### What changed (sources; the build rewrote examples/, index.html, dist/, API-INDEX.md)

- `src/emberdeep/24-moves.js` (G-1's file, G-2's half added): `MOV.flying`, `MOV.dropped`, `MOV.tossing`,
  `MOV.tossKills`, `MOV.alpha(h)` and `MOV.lift(h, k)` (for tests and tools), `MOV.stage('knock' | 'carry' | 'throw')`;
  `MOV_hop(h)` (TUNE.knockHop, sets MOV.applied; 0 where the shove heads for blocked floor, a drop or deep water, or a
  wall low enough to hop within `MOV_HOP_CLEAR`, 40: the engine lets a body in the air over them, G-4 brings the catch),
  `MOV_mercy` (h.inv and h.blinkUntil after the get-up), `MOV_alpha` (.4/1 twelve times a second, .7 with
  reduceMotion, 1 once h.inv runs out); `MOV_KEG` (near: 38), `MOV_kegFree`, `MOV_kegNear`, `MOV_solidAt`, `MOV_crowd`,
  `MOV_wrap` (a keg's update, wrapped once: a thrown keg's blast goes off with MOV.tossing set, and the kegs it lights are
  marked thrown and wrapped too, so their kills count), `MOV_lift` (the action `MOV_carry`: grab .1 s, lift .3 s, carry
  at TUNE.carrySpeed, throw on act.throwAt or a parked skill press h.slotQ, the heave .24 s and the release at .4 of it;
  end() sets the keg down; a flask sets it down), `MOV_setDown`, `MOV_aim` (the mouse's ground point or the right
  stick's; with neither the aim assist's foe, else MOV_crowd, else 60 ahead), `MOV_landAt` (38 and his width to
  TUNE.kegThrow), `MOV_fly`, `MOV_flights` (a foe stops it only past its own blast's reach on him: nearer, it flies
  over; a wall at the last open point; a pit: gone; deep water: put out; else where it lands), `MOV_burst`, `MOV_kegAt`,
  `MOV_drawKeg`, `MOV_drawHeld`, `MOV_paintHeld` (a ghost's keg in its own canvas; returns the rectangle it painted);
  listeners: 'step' (the flights; the prompts Lift the keg / Throw the keg with the Use button's Lift / Throw, after
  pickupPrompt: an item only interact picks up comes first; the tip once a level, `MOV_told`; the autopilot's `botKeg`),
  'draw' (the ring where the keg he holds up would land, while the HUD shows; the gallery's keg; the flying ones), 'hurt'
  (a keg a hit made him set down is lit on a fuse of TUNE.hurtInv + `MOV_DROP_FUSE` .25), 'kill' (MOV.tossKills),
  'levelStart', 'levelEnd' (a keg in his hands set down, one in the air put back, in the level that is kept: the town's
  enter drops his action without its end). `MOV_ghost(rs, head)`/`MOV_unghost(g, head)`: code 4; `MOV_GHOSTED` gains
  hold and toss. `MOV_capeFree` waits while he holds a keg too. The header documents G-2.
- `src/emberdeep/24-moves.lines.json` (new): move.prompt.lift, move.prompt.throw, move.verb.lift, move.verb.throw (max
  10), tip.keg.carry; notes on each.
- `src/emberdeep/20-hero.js` (D173's seam, as the design's 2.1.3 and 2.1.7): `knockDown` returns for an action with
  `noDown`, hops (`MOV_hop(h)`, z on the action, `hurt` while airborne), and calls `MOV_mercy` as the get-up ends;
  drawHero's alpha is `MOV_alpha(h)` where Blink's h.fade is not set.
- `src/emberdeep/01-tune.js`: group 'Moves' in Hero, tier 2: knockHop (70, 0-85, u/s), carrySpeed (.8, .3-1, x),
  kegThrow (110, 40-200, world units; its about says it never lands nearer than its blast reaches him; its source
  `MOV_landAt, MOV_fly`, not the `MOV_throw` that never was); hurtInv's about names the mercy after a knockdown.
- `src/emberdeep/18-characters.js`: the BODY CONTRACT names hold, toss and the thrown knockdown; CHAR_STATES rows
  thrown `{ down: 1, hurt: true, z: 8 }`, carry `{ hold: [.5, 30, 5, 12] }`, throw (toss .6, measured against carry).
- `src/emberdeep/21-codex.js`: the keg held (kegW, tossW; kh, tossP kept): gauntlets at its sides low, gripping its foot
  at each side over its head, the covers flat, the folio dipping to it; the heave flings both forward and down. The grip
  and the heave are laid over where the hands' springs carry them (after the springs, never through them; the quill as
  an offset like the other moves'; P.quick no longer raised), and both weights empty at 30 a second once an action, a
  roll or a blow comes and the keg is gone from the state.
- `src/emberdeep/22-char-dan.js`: W.hold, W.toss through `mv` (emptied at 30 a second by an action, a roll or a blow,
  as the other moves'; the toss comes in at once from a whole hold, else at 20 a second); bent to the keg while it is low, the wrists at its sides with
  the blades down along it; over the crown on the crossed flats of its scythes; the heave starts where the hold has the
  wrists over the crown (`fromSh`) and swings ahead and down, the lean following the swing.
- `src/emberdeep/91-reel.js`: the header knows win 'tosses:N' (the kegs a throw sets off count) and the verb throw;
  `REEL_crowdFrom`, `REEL_kegPlan`, `REEL_clipToss` (the Powder Vaults' clip throws one keg once two Ember Bolts have
  gone at kegs, or from its 12th second, until its 22nd); the 13th scene `keg-toss` (a moment, no clip):
  `REEL_tossKeg`, `REEL_tossSpots`, `REEL_tossWave`, `REEL_tossGone` (the depth's kegs within 45 of the cluster's
  first, taken away), `REEL_tossPile` (three laid behind it, away from the first wave: a compact pile of four),
  `REEL_ahead`, `REEL_clearArc` (would a throw from a stand toward the first wave, 60 degrees either side, set a keg
  off), `REEL_byKegs` (the stands: by a keg of the pile, in front of it, every keg of it clear of such a throw, else
  behind him, else 6 or 12 ahead, else on that side; facing the first wave), `REEL_tossMore` (three kegs more, 44-76
  from the pile, off the waves' way in and clear of a throw from the stands), `REEL_toss`; its prep takes the depth's
  kegs about the cluster away, lays the pile, clears the depth within 360, adds the three kegs more, spawns the first
  wave and registers the waves at 6 and 12 s on the moment's clock (`RNG('scene:keg-toss:wave' + n)`).
- `src/emberdeep/91-reel.lines.json`: moment.keg_toss.goal ("Blow up {count} foes with thrown kegs", one/other, max 60),
  moment.keg_toss.progress (max 28), notes.
- `src/emberdeep/98-hub.js`: `momentStep` clears 'tosses:N' on MOV.tossKills; `momentGoal`'s {count} for tosses;
  `momentHud`'s count line for tosses and the prompt's line kept clear under the goal (a moment won by throws always;
  any other while a prompt shows, but with ?moves=off, as before Part G); the frame's g with his head, `MOV_unghost` from
  the seat's character, `G.rs` kept and `MOV_paintHeld` in `hubGhostPaint` (`G.keg`, the rectangle it painted);
  `hubGhostList` gives tests rs, keg and cv.
- `src/emberdeep/92-gallery.js` and its lines: POSES rows Thrown, Carry, Throw (marked as the moves': gone with
  ?moves=off), `GAL_up()`; a row of its own time keeps its own `down`; `h.rigState = st` so the keg is drawn at his hands.
- `src/emberdeep/93-autopilot.js`: `botKeg(h)` (a show's keg: three foes or more 40 to TUNE.kegThrow away, an unlit keg
  within 18, no foe within 30: lift, then throw at the crowd; outside a show never).
- `src/emberdeep.template.html`: `<meta name="hub:moment" content="keg-toss throw 25 Blow up 6 foes with thrown kegs">`
  after shuddering-descent (the registry's order).
- `src/emberdeep/DESIGN.md`: 24-moves.js's G-2 bullets (the hop and where there is none, the throw's aim, reach and ring,
  the fly-over, the dropped keg's fuse, leaving the level, the item prompt first, Codex's and Dan's weights), ?moves=off's
  one exception, the seam, the engine row, the words' area `24-moves` move, Moments (the keg toss's pile and stands, the
  tosses counting the kegs a throw sets off, momentHud's prompt line), Scenes (a scene may be a moment alone).
- `src/emberdeep/TUNING.md`: the Moves knobs in Hero (the throw range's floor), two rows in "Where do I change…?", the
  Moments table re-measured (the keg toss's row; the mercy moved the others' numbers: see below) and the keg toss's
  paragraph (its review, the pile, the human-like run).
- `docs/CHARACTERS.md` (hold, toss, the thrown knockdown in the moves' table; hold and toss emptied at once too),
  `docs/CODEX.md`, `docs/DAN.md` (a bullet each: the keg's poses, the weights emptied at once), `docs/DECISIONS.md`
  (D175), `docs/HANDOFF-52IN1.md` (status line, Part G's G-2 paragraph, Progress row).
- `tools/ed-moves-test.mjs`: groups knock (the hop, the get-up's length, the mercy and its blink, .7 with less motion;
  knocked down 8 from a drop at depth 3 and from deep water at depth 14, shoved toward it: never over it, never a jump)
  and carry (the prompt, an item only interact picks up first, the lift, the speed, a blast beside him, a skill's press
  throwing it, throws at 50, 80 and 110, short throws at 10 and 24 and at a husk at arm's length landing past 38 and his
  width and never hurting him, a heavy blow's keg lit on a fuse longer than his mercy: stood by it he is hurt, rolled
  clear he is not; a husk on the way, its kill counted; a roll and a knockdown; no prompt for the autopilot or with the
  moves off; a hand skill pressed during the heave leaves from where it does standing: Dan to a hundredth, Codex within a
  twentieth, the Wanderer within half a unit), `--only knock|carry`, the POSES reel's eleven move rows.
- `tools/ed-character-test.mjs`: "takes the moves" (at depth 1, joints finite, no error), screenshot moves.png.
- `tools/ed-codex-test.mjs`: "A keg in its gauntlets: a skill's press throws it, no manuscript page spent, no spell".
- `tools/ed-hub-test.mjs`: ?hubtest=echo for each hero: a keg in his hands, his ghost carries it (the frame's g [4, ...],
  its state's hold, the keg painted in its hands).
- `tools/determinism-test.mjs`: case emberdeep-moves (a pack by a keg, stage('throw'), then stage('knock')), seed 5.
- `tools/ed-reel-test.mjs`: win tosses:N in item 1; the Powder Vaults' clip must throw a keg (counted through
  MOV.flying); a moment run's JSON has tosses and throws, the measure prints them.
- `tools/catalogue-test.mjs`: nine hub:moment tags. `tools/ed-attract-test.mjs`: its clips are the scenes with a clip.
- `tools/new-character.mjs`: the custom-body template answers hold and toss.

#### CHANGELOG lines

**Emberdeep**
- The hero's moves, G-2: knocked off his feet, and kegs in hand (`docs/HANDOFF-52IN1.md`, Part G;
  `src/emberdeep/24-moves.js`; D175). A crushing blow throws him off his feet, a short hop with the shove (Moves:
  Knockdown hop; none toward a drop or deep water until G-4 brings the catch at a lip) onto his back; he lies and gets
  up as before, and once up he blinks, untouchable for Mercy invulnerability's time (a steady dimming where the player
  asks for less motion). By an unlit powder keg the prompt Lift the keg (interact; the touch Use button says Lift; an
  item there that only interact picks up comes first): he lifts it over his head and carries it (Carrying speed), and
  interact (Throw the keg) or any skill's press throws it toward his aim (on touch or a pad with no aim of his own, at
  the aim assist's foe or the crowd; a ring on the floor shows where it will land), never nearer than its own blast
  reaches him and up to Keg throw range; it flies over a foe at arm's length and bursts on the first foe past that, on a
  wall or where it lands, its blast his (no skill cast, no ember, no rune or power woken); over a pit it falls, in deep
  water it is put out. A roll, a flask, another action or leaving the level sets it down unlit; a hit heavy enough to
  end what he does sets it down lit, on a fuse a roll outruns. A one-time tip says how. The autopilot never lifts a keg
  (the balance runs differ only by the knock), but a clip's show does, and the Powder Vaults' clip now throws one into a
  pack once its Ember Bolts have gone at their kegs. A ghost in a 52in1 ghost race carries the keg he carries.
  `__ed.MOV.stage('knock' | 'carry' | 'throw')` sets each up. With `?moves=off` the game is as before Part G
  (filmstrips pixel for pixel against the build before: the knockdown for each hero, the Powder Vaults' clip, the title,
  the echo ghost, the gallery), but that the keg toss's moment cannot be won.
- A ninth 52in1 moment, the Keg Toss (`keg-toss`, throw 25 s: "Blow up 6 foes with thrown kegs"): by a pile of four
  kegs in the first depth, facing the first of three waves of husks from three sides (at GO, 6 s and 12 s), the foes a
  thrown keg's blast slays, and those of the kegs it sets off, count ("2 of 6 blown up"); the prompt's line is kept
  clear under the goal from GO. Measured as Part F measured its own (TUNING.md, Moments): the autopilot clears it in 24
  seeds of 24 (7.0 s), every hero left alone fails it, and a player who lifts at GO and throws at the nearest husk
  clears it in 7.3 s with his life whole.
- The gallery's POSES reel shows Thrown, Carry and Throw (the keg in his hands).

**Characters**
- Codex and Dan hold and throw a keg in poses of their own: Codex's gauntlets at its sides while it is low, the folio
  dipping to it, then gripping its foot at each side over its halo, the covers flat, and a fling of both gauntlets
  forward (laid over its gauntlets' springs); Dan bends low to it, wrists at its sides, and carries it over its crown on
  the crossed flats of its scythes, and throws it in a two-armed heave from there, the body thrown after it. An action
  empties both at once, so a skill pressed during the throw leaves from where it would standing. The keg is drawn
  between each body's hands. Thrown off their feet, both fly a moment in their flinch and land as before.
- The body contract names `hold`, `toss` and the thrown knockdown; three new rows of `CHAR_STATES` (thrown, carry,
  throw, the throw measured against the carry) hold every body to them; the custom-body template answers them
  (`npm run new:character`).

**Tools**
- `tools/ed-moves-test.mjs`: the knock (off his feet with the moves on, not with them off, as many steps either way, the
  mercy and its blink, .7 with less motion; by a drop and by deep water no hop, never over them) and carrying (the
  prompts and the Use button's words, an item's prompt first, the lift, the speed, a blast beside him, a skill's press
  throwing it, throws at 50, 80 and 110 bursting on a dummy where he aims, short throws landing past his reach and never
  hurting him, a husk on the way taking it and its kill counted, a heavy blow's keg on a fuse a roll outruns, a roll and
  a knockdown setting it down, no prompt for the autopilot and none with the moves off, a hand skill pressed during the
  heave leaving from where it does standing), for each hero.
- `tools/ed-character-test.mjs`: every character takes the moves (knocked off its feet, a keg lifted, carried, thrown).
- `tools/ed-codex-test.mjs`: a keg in Codex's gauntlets: a skill's press throws it, no manuscript page, no spell.
- `tools/ed-hub-test.mjs`: the echo ghost carries the keg he carries (the frame's g, its painting).
- `tools/determinism-test.mjs`: a keg thrown into a pack and a knockdown, pixel for pixel twice.
- `tools/ed-reel-test.mjs`: the Powder Vaults' clip throws a keg; moments won by thrown kegs (`tosses:N`); the measure
  reports the tosses. `tools/catalogue-test.mjs`: nine moments. `tools/ed-attract-test.mjs`: the clips are the scenes
  with a clip (a scene may be a moment alone).

**Docs**
- `src/emberdeep/DESIGN.md` (24-moves.js's G-2, the seam, the moments' tosses, a scene that is a moment alone),
  `src/emberdeep/TUNING.md` (the Moves knobs, the keg toss's moment, every moment re-measured), `docs/CHARACTERS.md`,
  `docs/CODEX.md`, `docs/DAN.md`, the plan's Part G (G-2) and its Progress row; D175.

#### Decisions

- **D175** Part G-2: knocked off his feet, kegs in hand, and the keg toss's moment. The changes from the design, each
  with its reason: no hop toward blocked floor or a low wall within 40 (until G-4's catch); the throw's aim with none of
  his own (the assist's foe, the crowd), its floor 38 and his width and the fly-over of a nearer foe, the ring; the
  dropped keg's fuse hurtInv + .25; leaving the level sets the keg down; the item prompt first; the tip once a level;
  the moment's set-up (three waves, the pile of four, the stands in front facing the first wave, the kegs more clear of
  a throw); its count with the kegs a throw sets off (the design said its own blast only); its goal's {count} and the
  prompt's line; the Powder Vaults' clip's throw after its bolts; the ghost's code 4 (code 9 not needed); drinking sets
  the keg down; the cape waits; the keg between the hands, Codex's grip over its springs and both bodies' weights
  emptied at once by an action, Dan's heave from its hold; the blink stops with the mercy. Exceptions: the keg toss's
  moment under ?moves=off; the Wanderer's sheet lint (the Humanoid's own down-plus-hurt elbow, as before Part G). Why:
  the balance (the per-depth bar not met where a knockdown forks a run, the totals within 10%, no new death; which
  forks are the hop's and which the mercy's), and the moments re-measured.
- G-2's core-file edits (20-hero.js's knockDown and drawHero, 98-hub.js's moment and ghost lines) fall under D173 as G-1
  wrote it ("G-2 to G-4 as the design's section 2.1 lists": knockDown, the alpha); 98-hub.js is already in D173.

#### Balance: before and after (re-run in the review round, on the final build)

`node tools/ed-balance.mjs --character <id> --to 15 --seed <s> --page <a copy of the page>`, before = a build of
7283a2fb's sources (`scratchpad/g2/base`; logs `scratchpad/g2/bal/before-<id>-s<seed>.txt`), after = this build (logs
`scratchpad/g2/fix/bal/after-<id>-s<seed>.txt`; the first round's `scratchpad/g2/bal/after-*`). Seeds 1 to 6 for the
Wanderer, Codex and Dan (18 runs). Table: `scratchpad/g2/fix/baltab.py` (`baltab.txt`).

| Hero, seed | total time before -> after | deaths | depths over 10% |
|---|---|---|---|
| Wanderer 1 | 1107 s -> 1013 s (-8.5%) | 2 -> 1 | d5 177 -> 113, d6 63 -> 42, d10 84 -> 93, d11 15 -> 17, d14 100 -> 87 |
| Wanderer 2, 3, 4, 6 | the same to the second (the first round's 2 and 4 had moved: a knockdown in each hopped by a drop, deep water or a low wall, where none hops now) | the same | none |
| Wanderer 5 | 1111 -> 1059 (-4.7%) | 1 -> 1 | nine depths, from d6 54 -> 94 to d12 62 -> 27 |
| Codex 1 | 1064 -> 1105 (+3.9%) | 0 -> 0 | d5 64 -> 183, d6 169 -> 117, d7 44 -> 54, d8 59 -> 68, d10 96 -> 81, d13 36 -> 26, d14 94 -> 69 |
| Codex 2 to 6 | the same (5 depths each: the run stalls at depth 6 before and after alike) | the same | none |
| Dan 1, 2, 3, 5, 6 | the same (the first round's 2 had moved) | the same | none |
| Dan 4 | 915 -> 924 (+1.0%) | 2 -> 2 | none (two depths move, each within 10%) |

Every total within 10% (-8.5% to +3.9%), no new death (one fewer), 14 of 18 the same to the second. The brief's bar per
depth (within about 10%) is not met in the Wanderer's seeds 1 and 5 and Codex's seed 1: each is one knockdown playing
otherwise and the run forking. Isolated anew (`scratchpad/g2/fix/iso/`: the page with the knob's default 0, and with
`MOV_mercy` a no-op, `--to 7` and `--to 9`): with knockHop 0 the Wanderer's seed 1 plays as before at depth 5 (177 s, 2
deaths) and his seed 5 too (149 s): their forks are the hop's; with no mercy Codex's seed 1 plays as before (64 s at
depth 5): its fork is the mercy's (the first round said the mercy for all). In open floor the hop does not move him
(25.66 units on with it and without, `g2/fix/probe/slide.mjs`): it is the quarter second off the floor. D175 and the plan
say so and hold G-2 to the totals and no new death. No knob retuned (hurtInv .35, knockHop 70).

#### The moments, measured (`node tools/ed-reel-test.mjs --measure --seeds 12|24 --jobs 3`; logs
#### `scratchpad/g2/fix/measure12.log`, `measure24.log`; the build before: `scratchpad/review-g2/measure-base.log`)

| Moment | 12 seeds now | before G-2 |
|---|---|---|
| keg-toss | 12 of 12, 7.0 s, 7.0 s, 100%; left alone 12 fail, 9 fall at 15-22 s | (new) |
| molten-throne | 12 of 12, 20.6 s, 25.3 s, 46.5% | 20.4 s, 24.8 s, 46.5% |
| shuddering-descent | survived 12 of 12, 83.5%; left alone fall at 13.2-26.5 s | 13.9-26.5 s |
| the other six | the same rows | |

24 seeds: every moment meets its bars; the keg toss 24 of 24 in 7.0 s, its life untouched, 24 left alone fail (11
fall); the Powder Vaults 20 of 24 (19 within 22.5 s), the Brood Mother 24 of 24 (23 within 45 s, 82%), the Deep Wyrm
24 of 24 (73.5%) with 23 of 24 left alone falling: as TUNING.md says. The human-like keg toss (`review-g2/kegtoss-human.mjs`):
12 of 12 in 7.3 s, life whole, no blast hit; with `--react .8 --range 60` 12 of 12 in 8.6 s, life 91% at the least.

#### Filmstrips and screenshots looked at (each read; the review round's in `scratchpad/g2/fix/fs/`, `g2/fix/shots/`,
#### `g2/fix/cmp/`; the first round's in `scratchpad/g2/fs/`, `g2/shots/`, still valid where nothing changed)

Strips by `scratchpad/g2/fix/fs.sh <hero> <what>` (`tools/filmstrip.mjs --seed 1`, cropped on the hero, the HUD hidden):

- `<id>-heave.png` (Dan, Codex, the Wanderer; 20 frames, every frame): Dan's keg goes from over its crown forward and
  down a little each frame (the first round's dropped from the crown to the chest in one frame), the scythes after it;
  Codex's gauntlets swing it forward and it leaves; the Wanderer's as before.
- `codex-lift.png`, `dan-lift.png` (30 frames): the hands reach the keg on the floor, it goes up with them, over the
  head (Codex gripping its foot at each side, Dan on its crossed scythes), then he turns to his aim; no pop.
- `codex-carry.png`, `dan-carry.png` (50 frames: lift, walk, stop): the keg at the hands the whole walk.
- `wanderer-knock.png`, `dan-knock.png` (72 frames every 2): the flash, the hop with the flinch, on his back, the
  get-up, the blink; the hop as before in open floor (z 4.13).
- `codex-gal-{thrown,carry,throw}.png`, `dan-gal-*.png` (24 frames every 6): the POSES rows as in the first round
  (Codex's post-throw pose held, the quill swung up and back, as the first round's strip shows too).
- `codex-throw.png`, `dan-throw.png` (48 frames, a pack of four husks 82 off): the lift, the heave, the arc, the burst
  among the husks (four damage numbers), the kegs by them going up after it.
- `wanderer-ring.png` (HUD shown, a pack spawned): the yellow ring on the floor at the crowd while he holds the keg up.
- `shots/keg-toss-bot.png` (`?moment=keg-toss&seed=1&hubtest=bot`, 24 frames .75 s apart): the card and 3-2-1 with the
  goal under it, GO "0 OF 6", the first throw at the first wave ("4 OF 6"), the wait with the next keg up, the second
  wave coming, the second throw ("6 OF 6"), CLEARED.
- `shots/keg-toss-player.png` (as a touch player: Lift at GO, Throw .55 s later through the prompt): "[E] Lift the keg"
  under the goal at GO, "Throw the keg" once it is up (no overlap with the goal), the keg over the first wave's husks,
  "4 OF 6 BLOWN UP", his pile behind him untouched.
- `phone-1-go.png` to `phone-4-burst.png`, `phone-2-up-crop.png` (844x390, touch, seed 2): the throw at the assist's
  husk, "4 of 6" at 1.5 s.
- `shots/powder-vaults-clip.png` (`?noui=1#scene/powder-vaults`, 30 frames .9 s apart): the bolts and their kegs first,
  the keg bursts later in the clip.
- `cmp/<id>-knock-off.png` (`?moves=off`, this build against the build before G-2, `scratchpad/g2/base` = 7283a2fb, the
  blow given as `h.react` gives it: the build before has no `MOV.stage('knock')`), `cmp/echo-off.png`,
  `cmp/title-off.png`, `cmp/gal-off.png`, `cmp/powder-vaults-off.png`: all `--expect-same`, A and B identical pixel for
  pixel (`scratchpad/g2/fix/cmp.sh`). A first take with `MOV.stage('knock')` differed in every frame: the build before
  has no stage 'knock', so it was never knocked down there.

#### Suites (each under nice -n 19, one after another, on the final build; logs `scratchpad/g2/fix/suites/`,
#### `scratchpad/g2/fix/suites.sh`)

SUITES_TBD

Not run (as asked): `npm test`, `npm run test:changed`.

#### What is left

- Version (minor, after G-1's v0.151.0: v0.152.0), CHANGELOG section with the lines above, fill `vX.Y.Z` (D175, the
  plan's status line, G-2 paragraph and Progress row), rebuild, `npm run test:changed`, commit `vX.Y.Z: ...`.
- G-3 (swimming) and G-4 (the void) per the brief; 24-moves.js keeps g codes 1 to 3 free and `noDown` ready. G-4's
  catch at a lip lets `MOV_hop` hop by a drop again (its check names it).
- Left as they were: the Humanoid's elbow under the floor in a knockdown's flinch (engine 17g, D175's exceptions; the
  Wanderer's sheet says so); Codex's autopilot stalling at depth 6 in balance seeds 2 to 6 (before Part G too).


## H-1a, several heroes in one world, under the hood

Branch `claude/52in1-part-h1a` (`e5ed26f0`). Built and reviewed (19 findings, 18 fixed; a monster's blow landing only on its mark is H-1b's). It lands after G-4: rebase over G-2 to G-4 and redo the conversions the census names (node tools/ed-party-sim.mjs --only census), as its rebase guide says.


Worktree `.claude/worktrees/part-h1a`, branch `claude/52in1-part-h1a`, on G-1's WIP commit
`7283a2fb` (over F's v0.150.0 and main's v0.149.0). Nothing committed, no version bumped (the tree still says 0.150.0).
The next version is a minor one, after G-2 to G-4 land. Decisions are D175 to D179 (the next free on this tree: G-1 took
D172 to D174); G-2 to G-4 take some first, so renumber on the rebase (`rg -l "D17[5-9]" src tools docs`: DECISIONS.md,
the plan's Part H "As it landed" and Progress row), and fill "Landed in: vX.Y.Z" there and in the plan.

The base for every comparison is a build of `7283a2fb`'s own sources made in this worktree before the first edit
(`scratchpad/h1a/base/emberdeep.html`; the committed `examples/` of that commit is F's, without G-1).

A review round followed (section "Review round" at the end: what was fixed, what was skipped and why). Every proof
below was run again on the build after it (`scratchpad/h1a-fix/final/emberdeep.html`, md5 `3a78d167...`); the first
build's results are kept in `scratchpad/h1a/`.

#### What changed (sources; the build rewrote examples/, index.html, dist/, API-INDEX.md)

- `src/emberdeep/19-heroes.js` (new, a core file now: DESIGN.md's list; prefix `PTY_`; no words): `PTY` (mode, actor,
  vs, step, `stats.branches`), `PTY_NONE` (an input that presses nothing), `heroSeat`, `heroInput`, `heroKeys`,
  `isHero`, `heroOf`, `standing`, `nearestHero`, `nearHero`, `ambientHero`, `viewHeroes`, `eventHeroes` (the heroes a BUS
  event is about, for the powers), `lootHeroes`, `heroPrompt`, `playerKeys`, `promptOf`, `promptFnOf`, `PTY_flow`, and
  the seats: `PTY_seeded`, `PTY_kit`, `PTY_can`, `PTY_end` (a game hook ends a party on the title, the gallery and a
  scene), `PTY_botSeat`, `PTY_seat`, `PTY_unseat`, `PTY_place` (a ring of 24 round player 1, the same every time),
  `PTY_open`. Every helper returns at once with one hero, giving him, and counts `PTY.stats.branches` otherwise.
- `00-core.js`: `heroes: []`, `get hero()` (heroes[0] or null), `set hero(h)` (seat 0; null empties the list); the BUS
  comment's events (`heroLevel {lvl, h}`, `gold {n, h}`, `pickup {item, h}`, `partyJoin`, `partyLeave`).
- Review round: `PTY_can` also asks for a place where the world plays (level, town, proving) and no demo, and
  `PTY_seat` asks it; the powers' own state is each wearer's (a `WeakMap` by hero in thunderstruck, ninepins, skyfall,
  emberwheel; resonant his own summons); player 1's listeners of a hero's event pass a seat's by (`heroSeat(e.h)`: the
  run's report, the notices' clearing, the tips, the light bar, a boss's scars, the balance run's deaths); `reveal`'s
  cache and the crit rumble's throttle each seat's own; the dark records a hero seated mid-depth; a thrown monster's
  crash knocks each hero away from it; a rime crystal credits who broke it; the stash opens for its user; the quarter's
  door and arch are player 1's again; a seat's bot measures paths from itself (`B.me`).
- `30-monsters-core.js`: `AI.target(m)` (D177), `AI.mark(m)` (a draw's pure read), `AI.aware` and `takeTurn` over the
  heroes; the census conversions below. `60-ui-core.js`: `UI.who`, `UI_hero`, `UI_in`, `UI_openFor`, `HUD_heroes`,
  `HUD_in(g, r, h)`; `UI.open`/`close` clear the owner's input and the last close clears `UI.who`.
- Per-hero state (brief 2.4): a skill's combo chain on its caster (`h.combos[S.id]`, `comboResume(S, key, make, h)`,
  `comboLeft(S, h)`; three callers), the execution in reach (`h.exeCur`; `EXE.cur` gone; one step listener for the
  flicker, `EXE_step(h)` for each hero, the draw marks each), the prompt (`heroPrompt`, `h.prompt` for a seat), a launch
  pad's catch (`MKB_padOf(p, h)`: player 1's on the pad as before, a seat's in `p.MKB_by`). The audit of module-level
  `const X = {` objects in 20-29, 41 and 96 found no other hero state (PRG_V, PRG_K, LOT_UI are the open panel's).
- Events: `gainXp` emits `heroLevel { lvl, h }`, `gainGold` `gold { n, h }`, both pick-ups `pickup { item, h }`.
- G's listener (brief section 6): G-1 has none (24-moves.js's two literals are `MOV.stage`'s, player 1's). G-2 to G-4
  add it: see the rebase guide.
- `99-start.js`: `__ed.party` (`add({ character })`, `remove(k)`, `kill(k)`, `go(depth)`, `end()`, `list()`, `blast`,
  `target`, `mark`, the helpers, `stats`, `PTY`, `AI`).
- `src/emberdeep/DESIGN.md`: 19-heroes.js in the core list; ED's line; the BUS events with their hero; a new section
  "Several heroes" (the groups and helpers, the census rule, a new hazard's rule, seats).
- `tools/ed-party-sim.mjs` (new) and its SUITES row (`ed-party-sim`, beside ed-attract, `// (no browser ...)`).
- `tools/ed-clips-test.mjs`: its staged pick-up names its hero (`pickup { item, h }`), as the event now does.
- Docs: `docs/DECISIONS.md` D175 to D179; `docs/HANDOFF-52IN1.md` Part H "As it landed, H-1a (vX.Y.Z)" and the
  Progress row H. The plan's status line at the top was left to whoever lands G-4 (it names G as under way).

#### CHANGELOG lines

**Emberdeep**
- Several heroes in one world, under the hood (`docs/HANDOFF-52IN1.md`, Part H-1a; `src/emberdeep/19-heroes.js`;
  DESIGN.md, Several heroes; D175 to D179): `ED.heroes` holds every hero in seat order and `ED.hero` is player 1's
  alone; every line that read the hero or player 1's input was filed in a group and turned into its helper (the hero a
  monster acts on, `AI.target`; each hero in turn; whose hit, kill or event; a hero near a place; the owner of the open
  panel, `UI_hero`; the heroes a view shows), and per-hero state moved onto the hero (a skill's chain, the execution in
  reach, the prompt, a launch pad's catch, a power's own count). Monsters choose the nearest standing hero and keep him a while; hazards hurt
  each hero in reach; a kill's XP is every hero's and its credit the one who made it; a drop is rolled for each standing
  hero; the paths lead to every hero. `heroLevel`, `gold` and `pickup` name their hero. No party in a 52in1 session or a
  scene; the tests seat bots (`__ed.party`). Nothing shows: one player alone plays exactly as before (the balance runs
  of the three heroes to depth 15 the same to the byte; filmstrips of the title, depths 1, 5 and 11, the town with and
  without a panel, the Proving Grounds, the gallery, a clip under ?noui and a 52in1 round, pixel for pixel; every
  clip's start and whole run the same).

**Tools**
- `tools/ed-clips-test.mjs`: the staged pick-up names its hero, as the event does now.
- `tools/ed-party-sim.mjs` (no browser, about twenty minutes on a loaded machine, ten of them the mechanics; `ed-party-sim` in the suites): the census (each
  literal `ED.hero` and `game.input` left pinned by a piece of its line, a new use failing named by its line with where
  to file it, a pin no line holds failing too; every listener of a hero's event naming its hero; `--pins` prints the
  rows), one hero alone at depths 1 to 3 (no foe given a mark, no helper's party branch taken, one world step a frame),
  bot parties of 2, 3 and 4 through depths 1 to 3 (every foe's mark a hero, no NaN, the kills credited adding up and
  each kill its maker's alone, every hero killing, picking up and going down, a blast beside each seat hurting him
  alone), one character twice (two Blade Dance chains, two Codexes' pages, two Dans' brood, two execution targets, a
  power two heroes wear each his own) and each mechanic with a seat taken mid-depth (every hero updated once a step;
  in town the seat keeps nothing player 1 does not).

**Docs**
- `src/emberdeep/DESIGN.md`, Several heroes: the list, the groups and their helpers, the census rule, a new hazard's and
  loot roll's rule, the seats; 19-heroes.js among the core files; the BUS events name their hero. The plan's Part H
  (H-1a as it landed) and Progress row; D175 (one list), D176 (the core-file exception for Part H), D177 (monsters
  choose among the heroes), D178 (no party in a session or a scene), D179 (what stays player 1's until H-1b and H-2,
  and where H-1a differs from the design).

#### Decisions (docs/DECISIONS.md, appended; renumber on the rebase)

- **D175** One list: `ED.heroes`, `ED.hero` as `heroes[0]` through an accessor and only player 1's; the groups (T, E,
  I, N, U, V, R; the input's own, the panel owner's, every player's) and the census that pins each file's literals.
- **D176** The core-file exception for Part H: each core file H-1a edits and what (00, 01, 10, 20, 25, 30, 35, 40, 45,
  55, 60, 90, 99 and the new 19; 98-hub.js untouched; 18-characters.js untouched in H-1a: the seat saves are H-2's).
- **D177** Monsters choose among the heroes: the nearest standing, kept within 1.3x or for half a second, ties to the
  lower seat, none standing player 1's; `AI.mark` for draws; the flow to every standing hero; hazards hurt each hero in
  reach; a monster's own blow still strikes its mark alone (H-1b: every standing hero in reach). The plan's H1 "as they
  choose among ED.allies" is wrong (they never did): H-1b corrects its text.
- **D178** No party in a 52in1 session or a staged scene, nor on the title or in the gallery (`PTY_can`, which every
  seat passes); the title, the gallery and a scene end one (a game hook that runs before Part E's borrow).
- **D179** H-1a's calls: what stays player 1's until H-1b (the stairs, the portal walked into, the boss's waking, the
  quarter's door and arch, the death panel and the run's report that feeds it, his tips and light bar, the HUD) and H-2 (saveGame, the town's shopkeepers and chats, Settings, Controls); mechanics' damage and
  fallback credit stay his (the design's decision 17); placement round player 1 and a roll per standing hero brought
  forward so a bot party plays; powers hear `eventHeroes` (the design's "the event's hero" would silence a power on a
  keg's kill); the label functions take an input; `pageStep` is the panel owner's; a blood rush is the party's.

#### The census (literal `ED.hero` and `game.input` occurrences, comments included; this tree before and after)

After the review round: 164 `ED.hero` and 56 `game.input` (57-quarter keeps 5 `ED.hero`: the door and the arch are
player 1's again). The test no longer counts: each remaining literal is pinned by a piece of its line (the literal and
up to 24 characters either side, cut at a space) in its file's CENSUS row; a file that is player 1's whole (62, 63,
64, 91-attract, 92, 98) keeps a count and lists every line when it moves. `node tools/ed-party-sim.mjs --pins` prints
every row as the files stand (whys kept), to paste over CENSUS after a rebase once each new line is filed. LISTEN pins
the three listeners of a hero's event that name no hero (47-mechanics-b's blood rush, 60-ui-core's `NT.named`,
90-scenes' empty one). The table below is the first build's.

Before: 394 `ED.hero` (334 lines in 41 files) and 84 `game.input` (79 lines in 18 files). After: 162 and 56, of which
the helpers' own definitions are 6 (`19-heroes.js` 3 and 2, `60-ui-core.js`'s `UI_hero`, `UI_in`, `HUD_heroes` 3 and
1). The test's CENSUS has a row for each file that keeps any, saying what they are (`tools/ed-party-sim.mjs`).

| File | ED.hero before → after | game.input before → after | Converted, by group | Left as player 1's (R), or K |
|---|---|---|---|---|
| 01-tune | 3 → 0 | | E `tuneApply` each hero | |
| 10-combat | 10 → 1 | | E `heroSide`, a shot's and a warning's near miss (each rolling hero); N the glints', the numbers' nearest hero | god mode |
| 19-heroes (new) | 0 → 3 | 0 → 2 | | the helpers: seat 0's input, `playerKeys` alone, a seat beside player 1 |
| 20-hero | 2 → 0 | 2 → 0 | E `heroNearMiss` each hero (`heroNearMissOf`); H `heroInput` (aim, update); events' `h` | |
| 22-char-dan | 4 → 0 | | I `DAN_isMe`, the brood's kill and owner; V the brood's HUD (`HUD_heroes`, `HUD_in(g, r, h)`) | |
| 23-executions | 1 → 0 | 2 → 0 | E each hero's target (`h.exeCur`); H his interact (`heroKeys`); Q his rumble | |
| 24-moves (G-1) | 2 → 2 | | | `MOV.stage`, `MOV_edge` (G-2 to G-4: see the rebase guide) |
| 25-skills-core | 6 → 2 | | I the hit and kill listeners (`heroOf`); the combo on its caster (`h.combos`); `skillCtx`'s `h` | `skillCost`, `skillCd` (developer) |
| 26-skills-melee | 3 → 0 | | I `SKM_hit` (`ctx.h`); E the sword's guard (step, levelEnd) | |
| 27-skills-spells | 5 → 0 | | I `SKS_fear`'s caster (2), the echo's owner, the requiem's check; E the blink's safety step | |
| 28-progression | 28 → 1 | 3 → 1 | I `PRG_on`, two hit listeners, the conflagration's hero; E blood magic; U the tree's and skills' panels and handles (12 lines); P two `UI_in` | `PRG_respec`'s default; the pinch (touch) |
| 29-codex-skills | 2 → 0 | | I the pages (`isHero`); V the pages' HUD | |
| 30-monsters-core | 17 → 2 | | T the three AIs, the fear, a slime's look, `aware`, `takeTurn`; E the push-out, a kill's XP; I the kill's credit | a kill with no hero behind it; a pit fall's credit |
| 31-monsters | 19 → 0 | | T 14 (the vortex's draw `AI.mark`); I the cultist's blink (2), the shield's bounce; E the bloater's burst | |
| 32-wardens | 2 → 0 | 1 → 0 | E the tithe (`lootHeroes`); T the warden's mind; Q the alarm (every player) | |
| 33-beasts | 22 → 0 | | T 15 (the patterns on `b`); E the pounce, the burn's spread, the tremor (lines and rocks round each hero); N the eggs, the web's glints, the quake's dust | |
| 35-bosses-core | 4 → 0 | | T 4 | |
| 36-bosses | 28 → 5 | | T 13 (`BOS_besideHero(d, h)`); E the burst rings, the King's fountain, the vents (2); I the chest's opener; N `BOS_near`, the boss's ambience, the chest's spot, the magma's embers; V the magma's lights | five vent credits |
| 40-loot-core | 5 → 0 | 1 → 1 | E a roll for each hero, the nearest takes a drop; I thunderstruck, shatter, `cxRun` (`eventHeroes`); `pickup`'s `h` | K `labelShown(d, I)`'s default |
| 41-loot | 9 → 4 | 5 → 5 | I `LOT_on` (`eventHeroes`), thorns; E the powers' step and draw; U the tooltip's comparison | `LOT_pickup`'s default (a label's click), the labels' hover; Alt, Shift, the stick |
| 42-inventory | 22 → 6 | 2 → 1 | U 12 lines (the shops, smith, mystic, stash: `UI_hero`); P the panel's keys | `__edLoot`'s handles; the flick |
| 45-mechanics-core | 3 → 2 | | E `blast` each hero | a keg's credit; `heroHitAmount` |
| 46-mechanics-a | 19 → 4 | | E the wards (update for each hero: `MKA_wardBuff`; draw; levelEnd), the gale's drift, the rime's breath, the nest's loot; N the pit's motes, the soul's hero, the leap tip, the vent's sounds, the nests (2); V the glows, the leap hints, the ice (`MKA_iceNear`) | four credits (`MKA_hit`, a fall, the shatter, the pylon) |
| 47-mechanics-b | 19 → 4 | | E the dark (each hero's glow), the blood rush (every standing hero's buff and XP; its end each hero's), the pads (each hero's catch), a crash's blow, the steam and its doused burn; I the rush's end on a fall, the altar's firer; N the well's tick, the lantern's gutter, the pad's stone; V the echoes' order, the arc preview | `MKB_hit` (2), a crash's and the steam's credit |
| 51-themes | 3 → 0 | | N `WLD_awake`, the motes, the sparks | |
| 55-town-core | 1 → 0 | | N the greeting | |
| 56-town | 13 → 2 | | N 10 (a sound's ear, faces, the flash, Cobb's customer, the call, the chicken, the lute, the cat, the fireflies); U/N `life` (the one served or talked to, else the nearest) | `S.extra` (talk); a chicken struck by nothing |
| 57-quarter | 6 → 3 | 5 → 0 | E the door and the arch take any hero (H `heroInput`); N the plaques; P 3 `UI_in` | the door's sound and the annex's; the visit's save |
| 60-ui-core | 15 → 11 | 13 → 7 | E the stash fitted, `setDiff`, the run's clock, a retry; U the pause's portal; V `drawHUD`; P `UI.open`/`close`, `updateUI`'s keys, the pause, `menuKeys`, `pageStep`; V the map key (the hero's) | the pointer (5), the death panel (2), the retry's depth, the waystone (6); the helpers' definitions (3, 1) |
| 61-controls | 3 → 3 | 23 → 23 | K `ctlDevice(I)`, `keyLabel(.., I)`, `keyText(s, I)`, `promptText(s, I)` (the literals stay as defaults) | the touch bar, `applyControls`, the Controls page, the touch buttons |
| 62-developer | 38 → 38 | | | all |
| 63-character-menu, 64-menu | 3 → 3 | 3 → 3 | | all |
| 90-scenes | 21 → 19 | 9 → 6 | E `worldStep` (floor effects, `updateHero`, pick-up prompts, `reveal`, `PTY_flow`), `worldDraw`'s heroes, each enter's revive and `PTY_place`, the prompt (`heroPrompt`, `promptUse(h)`), each player's portal key, the Proving Grounds' spawn distance; U `townLife`, `serveNPC`'s `UI_openFor` | `saveGame`, the camera, the title, the town's chat, hold and portal, the talk, placing player 1, the stairs, the boss's waking, the portal walked into, the death panel, the Proving Grounds' depth, the pinch and camera keys |
| 91-attract, 92-gallery | 15 → 15 | 4 → 4 | | all (a scene, the gallery) |
| 93-autopilot | 8 → 6 | | I the hit listener; E `botThink` for each bot hero; its loot's labels (`heroKeys`) | `botRun`, `BOT_RUN` |
| 94-tips | 2 → 2 | | | all |
| 96-hero-clips | 7 → 2 | | U `townLife`'s wrapper; E the boss's fall cheered by each; I `heroLevel`'s, `pickup`'s, `hurt`'s hero | the gallery's clip rows |
| 97-rumble | 4 → 2 | 9 → 1 | I/Q the hurt one's and the critter's pad; Q the shake and the boss's fall every player's, the perfect dodge, the level, the death, the elite's kill the hero's | the DualSense's light bar and triggers |
| 98-hub, 99-start | 20 → 20 | 2 → 2 | (`__ed.party` added) | all |

#### One player alone, byte-identical (every proof on the final build, `scratchpad/h1a/final/emberdeep.html`, md5 `bf4cc69e...`, against the base)

Base: a build of `7283a2fb`'s sources (`scratchpad/h1a/base/emberdeep.html`, made in this worktree before the first
edit). Final: `scratchpad/h1a/final/emberdeep.html` (the last build; a rebuild gives every built file the same bytes).

- **Balance runs** (`node tools/ed-balance.mjs --character <id> --to 15 --seed 1 --page <page>`, base and final): the
  Wanderer, Codex and Dan the same to the last byte but for the real-time line (`scratchpad/h1a/bal/base-<id>.txt`,
  `final-<id>.txt`; Codex 0.96x the Wanderer's time, Dan 0.66x, the Wanderer 2 deaths at depth 5, as before). Codex
  `--seed 2` the same too (`s2-base.txt`, `s2-final.txt`; both stall at depth 6 the same way: not H's). The runs on the
  first full build (before the townLife fix below) were the same as well (`new1-<id>.txt`).
- **Filmstrips** (`tools/filmstrip.mjs <final> --compare <base> --expect-same --seed 1`, `scratchpad/h1a/fs2/`, each
  "A and B are identical, pixel for pixel"): the title; `#depth-1` with the autopilot (24 frames over 12 s) and with
  keys (D held, two swings); `#town` walking; `#town` with the bag open (townLife under a panel); a clip under
  `?noui=1#scene/molten-throne`; a parallel round's card and 3-2-1 (`?hubtest=round&seed=7`); a bot's round
  (`?hubtest=round,bot&seed=7`); `#depth-5` and `#depth-11` with the autopilot; `#proving` with the autopilot;
  `#gallery`. Strips read: fighting, the bag, the 3-2-1, the gallery's reel; the diff rows blank.
- **The attract clips** (`scratchpad/h1a/clips/run.sh`, F's `clipcmp`: each clip played through tools/page.mjs from its
  first frame to its end, seeded): all 12 the same start fingerprint, ending, end time, steps and whole-run trajectory
  hash on both builds (`clips/clipcmp.txt`); the fingerprints are Part F's recorded ones (powder-vaults 483fd46e,
  molten-throne 81de5b52, ...). `tools/ed-reel-test.mjs` passes (each clip to its end and the same start whatever came
  before; the moments).
- **Determinism and replay:** `tools/determinism-test.mjs` (the same seed and steps give the same pixels) and
  `tools/replay-test.mjs` (a recorded session plays back to the same end state) pass.
- **The sim's alone group:** one hero in `ED.heroes` and every foe's mark his at every step of depths 1 to 3 with the
  autopilot, `PTY.mode` and `PTY.actor` null, `UI.prompt` a data property of `UI`, no split, one player,
  `PTY.stats.branches` 0 (no helper took its party branch), one world step a frame (8,169 steps in 9,000 frames: the
  others are hit-stop's).

#### The sim's results

`node tools/ed-party-sim.mjs` (no browser; 714 s on the loaded machine, 791 s once; `scratchpad/h1a/suites/ed-party-sim.log`):
all passed.
- census: 42 files counted against CENSUS, every one as pinned.
- alone: as above.
- parties (seeds 2, 3, 4; bots throughout; each depth left through player 1's waystone, the seats carried along and
  stood round him): at every step every foe's mark a hero of the world, no NaN in any hero or foe, never two world steps
  in a frame; each depth the kills credited to heroes add up to its kills; every hero killed, picked up gold or an item
  and went down to depth 4 with the party; monsters struck a seat in every party; a blast beside each seat hurt him and
  no other hero.
  - 2: the Wanderer L4 62 kills, 3 blows taken; Codex L4 100 kills, 1 blow (178 s)
  - 3: the Wanderer L4 52 kills, 6 blows; Codex L4 68 kills, 0; Dan L4 55 kills, 3 (215 s)
  - 4: the Wanderer L5 35 kills, 0; Codex L5 49, 2; Dan L5 77, 4; a second Wanderer L5 23, 1 (183 s)
  (The first version checked "every hero took a monster's blow"; Codex at seed 3 took none in three depths, standing
  back behind the Wanderer and Dan, which is the choice working: the check became "monsters struck a seat", and the
  hazard check proves each seat is hurt by what reaches him.)
- twins: two Wanderers' Blade Dance chains each their own (A's second cut 1, B's first 0, distinct `h.combos`); each
  hero sees his own execution target (a reeling skeleton beside each); two Codexes' pages 2 and 1; two Dans' brood 2 and
  1; no errors.
- The smoke probe (`scratchpad/h1a/probe/smoke.mjs`): two seats added to a running depth fight, kill, gain gold and pick
  up; foes' marks split between them.

#### Every suite's result

Every suite `node tools/test-run.mjs --list --files <the changed files>` chose, on the final build, two streams side
by side under `nice -n 19` (`scratchpad/h1a/suites/<name>.log`), seconds in brackets:
version, syntax (53 files; no undeclared names), doctrine, map, ed-words (`--strict --ids`: 0 English left; every id a
line), api-index `--missing` (0 of 1,715): ok. ed-party-sim ok (714); ed-reel ok (321); ed-hub ok (115); hub `--quick`
ok (135, 14 of 14); ed-moves ok (90); ed-scenes ok (14); ed-tune ok (4); catalogue ok (1); ed-attract ok (959); ed-lang
ok (250, 324 screens); ed-character ok (100: wanderer, codex, dan); ed-codex ok (35); ed-controls ok (165); determinism
ok (36); replay ok (143); labs ok (209); quarter ok (99); new-character ok (55); ed-clips failed once ("loot: he reaches
for it with the upper body (null, null)": the test emitted `pickup { item }` without the hero the event now names, and
96-hero-clips.js's listener reads `e.h`), fixed in `tools/ed-clips-test.mjs` (`{ item, h }`), then ok (45, 41 checks).
Nothing failed on the wall clock. Not run, as asked: npm test, test:changed; nor the full `tools/hub-test.mjs` (the
brief's 9.3 asks for it once in the pull request).

#### Found and fixed along the way

- A `// (...)` comment written into the middle of `townLife`'s first line (90-scenes.js) cut off its torches and the
  town's ambience while a panel or a talk was open; `npm run doctrine:check` ("code after a // comment never runs")
  found it. Fixed before the final build; the proofs above are all on the build after the fix (the first balance runs
  and filmstrips, on the build before it, were the same too: nothing they play opens a panel in town).

#### Rebase guide (after G-2, G-3 and G-4 land)

The conversions are mechanical and grouped as the census says; redo them file by file.

1. `git fetch origin main && git rebase origin/main`; in a conflict take main's side for every built file and every
   source this part changed only by its conversions, then redo the conversions in that file by the table above (the
   pattern is always "replace who the hero is, keep the condition": `const h = ED.hero` becomes the group's helper).
2. `node tools/ed-party-sim.mjs --only census` (a second, no build needed): each new literal is named by its file,
   line and text, with where to file it; each pin no line holds any more is named too (G edited the line: pin it anew,
   or the use went); a new listener of a hero's event that names no hero is named. Every file G-2 to G-4 touched will
   show here. For each new literal:
   - **24-moves.js**, G's `'step'` listener (G design 3.3): its per-hero parts loop over `ED.heroes` (1, the safe point
     `h.MOV_safe`; 3, the swim entry; 4, the prompt); the prompt goes through `heroPrompt(h, text, verb, fn)` and tests
     `!promptOf(h)` where it read `!UI.prompt`; its interact reads `heroKeys(h)` (null for a bot's seat: none) where it
     read `game.input`; `MOV.dropped` `{ k, t }` gains `h`, and the `'hurt'` listener lights the keg only when
     `e.tgt === MOV.dropped.h`. The placement (`MOV_place`), the kegs' flight and the ropes' sway stay once; the tips
     and `MOV.stage` stay player 1's (R): pin those in 24-moves.js's CENSUS row and say so in its `why`. G's listeners
     of a hero's event (`hurt` for the keg) read `e.tgt`.
   - **20-hero.js** (G's seven edits): `MOV_catch(h)`, `MOV_wet`, `knockDown(h)`, `MOV_alpha(h)` already take the hero:
     nothing to convert unless a new `ED.hero` appears (file it E or I).
   - **90-scenes.js** (G-3, two lines): the flow line becomes `PTY_flow`'s one-hero branch word for word (`if (h &&
     h.alive) { const g = MOV_ground(h); L0.flow.update(g[0], g[1]); }` in 19-heroes.js), and the several-hero branch
     `L0.flow.update(standing().map(MOV_ground))`; worldStep keeps the single `PTY_flow(L0)` call. The camera's height
     (`8 + Math.max(0, h.z || 0) * .7`) is player 1's (worldStep's `h`, R).
   - **91-reel.js, 98-hub.js** (G's clips and moments, the ghost frame): R (no party in a scene or a session).
   - any other new `ED.hero` or `game.input`: put it in a group (DESIGN.md, Several heroes) and use the helper; only a
     use that is player 1's own is pinned in the file's CENSUS row (`--pins` prints the row with it), its reason in the
     row's `why`. A new power keeps its own state by hero (a `WeakMap` in its `install()`), never one closure
     variable every wearer shares.
3. After every file passes the census: `node tools/ed-syntax.mjs --all` (it also names an undeclared `h` left by a
   conversion), `npm run doctrine:check` (it caught a comment that cut a line here), build, then the alone proofs:
   `node tools/ed-balance.mjs --character <wanderer|codex|dan> --to 15 --seed 1` against a build of main's sources
   before the rebase (`git archive` it and build it: the committed `examples/` may lag), the same table to the byte;
   the filmstrip compares above with `--expect-same`; `scratchpad/h1a/clips/run.sh` (each clip's start fingerprint and
   whole run); `tools/ed-moves-test.mjs` (G's own inert checks); then `node tools/ed-party-sim.mjs` whole.
4. `node tools/version.mjs X.Y.0` (minor), the CHANGELOG lines above into its section, renumber D175 to D179 to the
   next free, fill "Landed in" and the plan's "vX.Y.Z" (Part H's "As it landed" and the Progress row), rebuild,
   `npm run test:changed`, commit `vX.Y.0: Emberdeep holds several heroes in one world, under the hood (52in1, Part H-1a)`.

#### Review round (the reviewers' 19 findings checked against the code; build `scratchpad/h1a-fix/final/emberdeep.html`, md5 `3a78d167...`)

Fixed (each inert with one hero: the proofs below are on this build):

1. **MKB_crash's knockback** (reported three times): each hero under a thrown monster's crash is knocked along his own
   bearing from it (`Math.atan2(q.y - m.y, q.x - m.x)`); `h = ED.hero` stays only for the two credit sources (R).
2. **The powers' closure state**: thunderstruck's every-fourth count, ninepins' bowled foes, skyfall's launched foes and
   emberwheel's per-foe gate are each wearer's (a `WeakMap` by hero inside `install()`; a pin carries its hero,
   `m._lotPin.h`, and another wearer's pin leaves his set); resonant stretches, burns and rings only its wearer's own
   summons (`a.owner === h`: every ally, an echo or a broodling, has an owner). Twins checks added: two Thunderstruck
   wearers each strike on their own fourth hit, two Ninepins wearers each tick their own bowled foe once a step (both
   fail on the first build, pass now).
3. **Listeners that took a seat's event for player 1's**: `heroSeat(e.h)` (or `e.tgt`) passes a seat's by in the run's
   report (RUN's pickup, gold, heroLevel, hurt, heroDie), the notices' clearing on a fall, the tips (hurt, heroLevel,
   perfectDodge, and 41-loot's pickup tips; `it._new` stays every hero's), the DualSense flash on a level, a boss's scars
   and the balance run's deaths. Alone `heroSeat` is 0 for every hero, so nothing changes. The census now reads every
   `BUS.on` of a hero's event and fails one that names no hero unless LISTEN pins it with a why (three pinned).
4. **The census names lines**: CENSUS pins each remaining literal by a piece of its line (a swap cannot cancel; a new
   use is named by file, line and text; a pin no line holds is named), `all` rows for files that are player 1's whole
   (a count, every line listed when it moves); `--pins` prints the rows. Planted in a scratch copy
   (`scratchpad/h1a-fix/plant/`): an `ED.hero` in 33-beasts, a `game.input` in 90-scenes, one gone from 62-developer, a
   swap in 94-tips, an unnamed `gold` listener in 97-rumble: each named, six failures.
5. **The quarter's door and arch** are player 1's again (`const h = ED.hero`, `heroInput(h)`), like the stairs until
   H-1b; D179 and the CENSUS row say so (57-quarter keeps 5 `ED.hero`).
6. **Per-hero caches**: `reveal` keeps a seat's last swept cell per seat and level (`UI_SEEN`, a `WeakMap`); player 1's
   and a place's (91-reel's waystone) stay the level's `_rvx/_rvy`, so alone the same; the crit rumble's throttle is
   each input's (`RMB_.hitT` a `WeakMap`).
7. **The sim's weak checks**: alone checks no foe is ever given a mark (`m.tgt`: AI.target and AI.aware choose only
   among several) instead of the vacuous `AI.mark`; parties add "a kill by seat k counts for him alone" for every seat;
   the row-exists message reads "in CENSUS and present".
8. **The dark's glow**: `update` records each hero the first step it shrinks his glow (a hero seated mid-depth too), so
   the depth's end gives every one back. The mechs group fails on the first build ("lightR 54, lightI .75" kept by the
   seat in town) and passes now.
9. **The rime crystal**: `onHit(hit)` passes `hit.src`; `MKA_rimeBurst(c, by)` credits `heroOf(by) || ED.hero` (the
   chill's source, the nova's `src` and its hit's `src`, which `MKA_hit` would otherwise set to player 1).
10. **A seat's autopilot** measures a foe's path from itself (`B.me`, its own flow field toward itself, only for a seat:
    `heroSeat(h)`); player 1's bot reads the level's field as before. Comment corrected.
11. **PTY_can** is true only where the world plays (ED.mode level, town or proving), never with `ED.demo`, and
    `PTY_seat` asks it (every seat, bot or player). The enter hook keeps the old test (`HUB.active || ED.staged` or the
    title, the gallery, a scene). D178.
12. **The stash** opens for its user: `use: h => chest.use(h)` and `use(h) { ...; UI_openFor(h, 'stash', ...) }`.
13. **Sim group 5, mechs** (brief 9.1 group 3's mechanic sweep): for each of the 15 mechanics (`DEV.mechs`) at depth 2,
    player 1's bot 1 s alone, a Codex seat's bot taken mid-depth, 12 s together, then the town (waited for: the way
    out fades first); every hero updated exactly once a world step (an accessor on `h.rigState` counts `updateHero`),
    no NaN, no error, and in town the seat keeps nothing player 1 does not (`lightR`, `lightI`, `_mkaWard`, the
    mechanics' `MK*_` buffs). `--mechs a,b` runs some. (A first version compared 60 steps after goTown and once caught
    player 1 still in the depth, in a ward, mid-fade: it now waits for the town.)

Noted, not built (H-1b's): **a monster's own blow strikes its mark alone** (the melee swing, the pounce, `MON_land`,
the brute's charge, the bat, the beasts' bites, burrows, charges and wyrm sweeps, the boss's charge). Widening each strike
to `A.hits(standing(), ...)` is the party's rule, and alone it is not provably the same (a dead player 1 would no longer
be passed to `A.hits`, whose arc test and `dealDamage` may draw numbers): DESIGN.md's Several heroes and D177 say so,
the plan's H-1a notes too, so H-1b inherits it knowingly, with the reviewer's sim check (a seat beside the mark inside
a wind-up, expected hit) to add then.

Skipped: the verification summary (no defect: one player alone the same) and the Codex stall at depth 6, seed 3
(`ed-balance --character codex --to 8 --seed 3` stalls at depth 6 on the base build too, the same table: not H's).

##### The review round's results (all on `scratchpad/h1a-fix/final/emberdeep.html`; a rebuild gives the same bytes)

- **Balance runs** against the base (`scratchpad/h1a-fix/bal/`): the Wanderer, Codex and Dan to depth 15 at seed 1, the
  same as `scratchpad/h1a/bal/base-<id>.txt` to the byte but for the real-time line; Codex and Dan to depth 8 at seed 3,
  base and fixed build, the same (Codex stalls at depth 6 on both: the pre-existing stall).
- **Filmstrips** with `--compare` the base and `--expect-same` (`scratchpad/h1a-fix/fs/`, `proofs-fs.sh`): 24, each "A
  and B are identical, pixel for pixel": the title; depth 1 with the autopilot and with keys; the town walking, with the
  bag, with the skills and the tree, at the stash opened by E (the changed chest: the panel open on both); the clips
  molten-throne, webbed-lair and shuddering-descent under ?noui; a round, a bot's round and its echo ghost
  (`?hubtest=round,bot,echo`); depths 2, 6, 11 and 13 with the autopilot (wards, ice, dark, launch pads); the bosses at
  depths 5, 10 and 15 (the hero put beside the boss, the autopilot on); Codex at depth 9 and Dan at depth 12; the
  Proving Grounds; the gallery.
- **The attract clips and moments** (`scratchpad/h1a-fix/clips/clipcmp.txt`): all 12 the same start fingerprint,
  ending, end time, steps and whole-run hash on both builds.
- **Suites** (`scratchpad/h1a-fix/suites/`, two streams under `nice -n 19` beside other worktrees' runs): version,
  syntax, doctrine, map, ed-words `--strict --ids`, api-index `--missing` ok; ed-party-sim ok (1,278 s: census, alone,
  parties of 2, 3 and 4, twins, mechs 618 s); ed-reel ok (373), ed-hub ok (114), ed-moves ok (94), ed-scenes ok (14),
  ed-tune ok (3), catalogue ok (2), determinism ok (25), replay ok (120), ed-clips ok (44), ed-attract ok (989), ed-lang
  ok (229), ed-character ok (93), ed-codex ok (41), ed-controls ok (206), labs ok (201), quarter ok (79), new-character
  ok (45). hub `--quick` failed twice on the moments round ("the moment did not end", "no result" by the end of its
  grace) while the sim and other worktrees loaded the machine; then the moments round alone passed on both builds side
  by side (42 and 41 s), and `--quick` whole passed on both side by side (14 of 14 each, 134 and 135 s): the wall clock.
- **The sim's parties now** (seats' bots measure paths from themselves): 2: the Wanderer L4 52 kills 5 blows, Codex L4
  120 kills 6 blows; 3: the Wanderer 52 kills 10 blows, Codex 66 kills 3, Dan 60 kills 0; 4: the Wanderer L5 26 kills
  4 blows, Codex 44 kills 5, Dan 81 kills 2, a second Wanderer 36 kills 1. Every seat's kill counted for him alone.


## K-1 and K-2, Emberdeep's own card

Branch `claude/52in1-part-k` (`036ca9d2`). Built and reviewed (14 findings, 13 fixed, 1 in part). Two versions (K-1 the module, K-2 Emberdeep): the notes say which change is whose. Lands after J.


Worktree `.claude/worktrees/part-k`, branch `claude/52in1-part-k`, on Part E's v0.149.0
(`7efb4379`). Nothing committed, no version bumped: the CHANGELOG lines below go into the sections `node tools/version.mjs`
opens (K-1 and K-2 are two minor versions, K-1 first); the decisions' "Landed in: vX.Y.Z (K-1|K-2)" and the plan's
Progress row and "As it landed" paragraph take those numbers. F, G, H, I and J land before K: see "At the rebase".

Everything below passed on the final sources (built once more after the last source change, `build6`; the md5s of
`examples/emberdeep.html`, `index.html` and `dist/my-3d2dge.js` were checked unchanged after the runs). Then the review's
fourteen findings were checked against the code and fixed (all in K-2; K-1 untouched): "After the review", below, and
the reruns under it.

#### After the review (all K-2: `98-hub-card.js`, its lines, `61-controls.js`, `90-scenes.js`, the two tests, the docs)

Fixed:
- **The hold before the first card** (findings 1 and 13, and 2): `hubCardReady`'s hold (the HUD hidden, the world dimmed
  from the depth's ready) is now `HUB_K_HOLD` = 1 s at most: with no card event by then the HUD comes back (`hubCardHeld()`
  false, the BUS draw lets it go), so a moment after the first, an older hub and a round whose copy readies after the
  release play as before once it is past; the first card hides it again. A local round without a card (`HUB.local`,
  `HUB.o.local.card` 0: `?hubtest=round`) holds nothing (probe: 10 frames in phase card, the HUD never hidden). Skipped
  from finding 13: the `HUB.info.splash` guard, because every moment's welcome carries `splash: true` (round.js: each
  moment is `createRound({ gate: true })`, and `welcome()` adds `splash` whenever `gate && !again`; the bridge strips
  `step`), so it cannot tell moment 1 from moment 2; the time bound covers both. The touch layer's `show`, the pinch
  hook and the wheel now go by `hubCardHeld()` (the card or its hold: one switch with the HUD and the dim); it reads
  `HUB_K` only in phase card, which comes with the welcome after the script has run, so the touch layer's call at load
  is safe. `shown.hold`, `holdOff`, `holdFrames` and the state's `held` let tests see it.
- **A stale press** (3): a new pointerdown of the same pointer replaces a press whose lift never came (another pointer's
  press still blocks: two fingers), and `blur` and `visibilitychange` to hidden clear it. Probe: a press on READY, a
  blur, then a click on MORE TIME asks; a press on MORE TIME with no lift, then the same mouse down and up again takes
  the ask back.
- **The layout at 667 x 375 in zh-XC and ar-XB** (4, high) and **small heroes on a TV and a laptop** (6):
  `hubCardLayout` now has its steps 0 nothing, 1 the kind, 2 the title a size down, then a row of the controls more
  each, from the last, and picks the first of 0 to 2 whose heroes reach 1.75 times their own size, else the first from
  2 on, down to the controls' first row alone, at their own size or more, else that row alone down to .8 of it, else no
  controls (the heroes .6 at worst); the legend rows are drawn
  only while they end clear of the buttons, and the frame records `layout` (W, H, step, title, kind, legend, legendAll,
  sc, over, bar) in `__ed.hub.card()`. The rune circle is as wide as its hero (`rx` from `sc * dollH * .6`, at most the
  column's .34, 8 to 34). Probe at nine sizes in en, zh-XC, ar-XB, en-XA at 1 and 4 seats: `over` 0 everywhere;
  English as before at every size tried but 667 x 375 (step 1: the kind gone, 1.81, was about 1.5); zh-XC/ar-XB: TV 1.87 (was 1.1, the kind gone, the title a size down, both legend rows kept), laptop zh 1.35
  with two legend rows of three (was 1.87 with one), laptop ar 1.35 (was 1.1), 844 x 390 .84 with one legend row (it overran by 4 px
  before), 667 x 375 1.06 with no legend (it overran the buttons before). The legend's rows are not traded for hero
  size above their own size (the controls are one of the card's five things).
- **The cheer's sword cut off** (5): the body's canvas has `ceil(.6 * sc * dollH)` of room over the doll (`oy` still
  from the bottom), and the seats' words are drawn after all the bodies, so a raised blade passes behind its name and
  ▼ YOU, never over them. Crops at 1920 x 1080 and upright: the tip and its outline whole.
- **The buttons while starting** (7): both off (dimmed, no key, never lit) once the card says starting, and
  `hubCardTap` returns then. Probe: a tap on MORE TIME while starting answers nothing.
- **The idle stretch** (9): left out of the idle cycle (a glance at 2 to 4.5 s, hands on hips and a foot tapped from
  8 s of each seat's 12): only the cheer raises the sword.
- **The bar while paused** (8): held at its last share (`HUB_K.lastU`), in the paused colour.
- **The world upright** (10): dimmed at .875 on a tall screen (px.blend's eighths; .625 elsewhere, as before: .62 was
  stepped to .625), the hold's dim the same (`hubCardDim`). The world's own hero is a shadow now.
- **YOU'RE READY** (11): the dimmed button's word in the seat-state green (#8fe3a0); the starting state's dimmed words
  #8a84a0.
- **Paused, alone** (12): `lineup.paused` is "Paused for more time" (note and max 32 updated), and under it the count
  only where more than one asked (paused: `asking > 1`; alone, or this player alone, nothing: the pause line and TAKE IT
  BACK say it).
- **(b)'s 300 ms on the wall clock** (14): measured in the pages (the host's `performance.timeOrigin + now()` just
  before `host.cardAll`, against copy 1's `timeOrigin + shown.first`), bound 500 ms (82 to 84 ms in the runs).

Tests added or changed: `ed-hub-test` 10 (a) the hold (each copy held from ready about a second, 1.02 to 1.06 s, then
the HUD and the touch buttons back), (a') on a phone (a coarse pointer from the start, `holdWatch`: every frame held
shows the touch buttons hidden, but the step the hold began on; with the old guard it fails: mutation run), (b) in-page
latency, (e) paused with 2 asking (the count, the bar under .95) and with this player alone (no ask line), starting
(both buttons off), (i) moment 2's hold under 2 s with no card (runs once F is in); `--card-shots` adds 667 x 375 (en
1 to 4, en-XA/zh-XC/ar-XB 1, 2, 4) and zh-XC/ar-XB at 4 on 1366 x 768 and on a TV with a pad, each held to `over` 0;
`ed-lang-test` adds the size `side-small` (667 x 375, the card alone) and fails a card with `over` > 0.

#### Which change is which version

##### K-1 (minor: Engine, Tools, Docs) — the module, the fixtures, contract test 22

- `engine/modules/hub.js`: `localClient` (the local round's card: `connect(o)` keeps `cardOn`, `ready()` starts the card
  state `C` and emits the first card at once with no timer, `step(now)` new (the countdown, the stand-ins' ready, paused,
  starting, the start .5 s later, time-up, the end, all on `now`), `answer(w)` (ready / more, emits at once)); its doc
  comment; `Session.tick` calls `this._c.step(t)` for a local round between `_readyNext` and `_sync()`; `answer()` refuses
  on a server (`this.server ||`) and its doc comment; the header: `card` names `moreKeys`, `local ({ seed, mode, moment,
  players, card }...; card: seconds of a card, with join's card)`, `S.answer ... (never on a server)`. Manual 1,307 of
  1,500 tokens (was 1,280).
- `tools/fixtures/hub.html`: `&card=1` (`CARD`): joins with `card: CARD, moreKeys: ['KeyT']`, draws a plain card while
  `S.phase === 'card' && S.card` (not on a server); its header comment.
- `tools/fixtures/hub-host.html`: each cell's `answers` (`onAnswer`), `host.card(i, state)` (only when not gone and
  `bridge.showsCard`; returns whether it sent), `host.cardAll(state)` (every cell, the server's too; returns the count);
  its header comment.
- `tools/hub-test.mjs`, K-1's hunks: the header's sentence on the fixture's card and "and with its own card, then the
  pages named"; `PAGES` gains `FIXTURE + '?card=1'`; `planOf`'s `card` filter (parallel 2 under `--quick`; parallel 2,
  ghost 4, moments 2 and the server run in the full plan).
- `tools/contract-test.mjs`: test 22 (before the last "no line from the client" check), both editions.
- `docs/DECISIONS.md`: D169, D170.
- `docs/HANDOFF-52IN1.md`: the K-1 half of Part K's "As it landed" paragraph and of the Progress row (or write each half
  in its own version: the paragraph names K-1 first).

##### K-2 (minor: Emberdeep, Tools, Docs) — Emberdeep's card

- New: `src/emberdeep/98-hub-card.js`, `src/emberdeep/98-hub-card.lines.json` (`lineup.*`, 20 lines with notes and max).
- `src/emberdeep/00-core.js`: the join gains `card: true, moreKeys: ['KeyT']` (and its comment). Lands with the drawing
  (with `card: true` and no card the hub's card would step aside at ready() and leave nothing).
- `src/emberdeep/61-controls.js`: `syncTouchControls`'s `show` gains `!hubCardHeld() &&` (the card or its hold).
- `src/emberdeep/90-scenes.js`: `legendLines(o = {})` (`o.round`: no portal and menu, the touch line without pause and
  portal; `o.touch` for `TOUCH.el`; no argument: as before); the pinch hook `if (UI.modal || hubCardHeld())`; the wheel
  `|| hubCardHeld()`.
- `src/emberdeep/98-hub.js`: `hubLocal()` reads `?hubtest=round,card` (card 30) and `?hubplayers=N` (`clamp(...,1,4)`);
  its doc comment; the header's test-flag sentence.
- `src/emberdeep/99-start.js`: `__ed.hub` gains `card: hubCardState, cardFrame: hubCardFrame`.
- `src/emberdeep/DESIGN.md`: the file list (`98-hub-card.js`), Words (`98-hub-card` lineup), Sessions (52in1): the intro's
  Parts and decisions, "The card" bullet, the guards' sentence on the card's guards, Test flags, `__ed.hub`'s list, Tests.
- `tools/ed-hub-test.mjs`: the header (10, `--card`, `--card-shots`), `CARD`/`SHOTS` flags, `host(..., o)` (`o.init`,
  `o.viewport`, `o.query`), section 10 (`card()`) and `cardShots()`, the dispatch line.
- `tools/hub-test.mjs`, K-2's hunks: the frames' read gains `card` (safe without `__ed`), the new check "every player's
  copy drew its own card once its first card event came, a server's none" (not in moments), the header's sentence on it.
- `tools/ed-lang-test.mjs`: the `card` screen (last), `rec.seats` and the seats' names exempt from en-XA's check, the
  level card counted as up only with `!UI.hideHud`, the card's fit (`rec.cardFit`: "the round's card run under its
  buttons" when its layout's `over` > 0), the size `side-small` (667 x 375 at 3x, touch) for the card alone
  (`SIZE_ONLY`), the header's and usage's sentences.
- `docs/DECISIONS.md`: D171 to D174. `docs/HANDOFF-52IN1.md`: the K-2 half.

#### CHANGELOG lines

##### K-1

**Engine**
- `E.Hub`: a local round plays a card (`join({ card: true, local: { card: seconds, readyAt } })`) as 52in1's harness
  plays one: the first card event at `ready()`, the stand-ins ready one by one (1 + 2i s after it), `more` adds 10 s and
  takes ready back (again, takes the ask back), paused while more than half ask, starting once the time is up or every
  seat is ready, the start .5 s later; the card, the start, time-up and the end are all stepped on E.Hub's own clock from
  `S.tick()`, never a timer, so a virtual clock reaches each on the same frame every run (D169). A server's copy answers
  nothing on a card: `S.answer()` is false there, for E.Hub's own keys and a game's taps alike (D170). The manual names
  `moreKeys` and `local`'s `players` and `card`.

**Tools**
- `tools/fixtures/hub.html?card=1` takes its own card (T for more time) and draws a plain one, so 52in1's harness proves
  E.Hub's answer keys: `tools/hub-test.mjs` plays it in parallel at 2, ghost at 4, moments at 2 and a shared world's
  server run (`--quick`: parallel at 2), each passing the harness's "its own card: Enter answers Ready".
  `tools/fixtures/hub-host.html` sends a card event (`host.card(i, state)`, `host.cardAll(state)`: only to a copy that
  shows one, as the harness's ticker does) and keeps what each bridge took (`cells[i].answers`).
  `tools/contract-test.mjs` 22, both editions: a local round's card on E.Hub's clock (its course, a pause and its
  release, the pads, a round without a card, a server's copy), nothing posted.

**Docs**
- D169, D170; the plan's Part K (K-1).

##### K-2

**Emberdeep**
- Its own card before a 52in1 round (`src/emberdeep/98-hub-card.js`; the join takes `card: true`, T for more time): from
  the first card event until start, over depth 1 held and dimmed, embers rising: EMBERDEEP and the round's kind; the
  seats lined up as their heroes, each outlined in its seat's colour on a rune circle of it, the hub's name over it, ▼ YOU
  over this player's, READY or … under it, a seat gone kneeling in grey; how to win; this player's controls for the
  device in use (keys, a pad's glyphs, the thumbs on touch); the time left over a draining bar (paused, starting, who
  asked for more); READY and MORE TIME with their keys (Enter or Cross, T or Triangle: E.Hub answers them; a tap or a
  left click: the card's; both off once it is starting). The heroes glance round and tap a foot, cheer as they ready
  (the raised sword whole) and take the ready stance, this player's sits while asking for more time. Laid out with the
  heroes as large as they fit and nothing ever under the buttons, at any size and in taller letters (the kind, a size of
  the title, then the controls' rows give way). Upright, three or four seats in two rows, the world dimmed more; right to
  left, the first seat on the right. The title's song plays under it. Nothing on it changes the round: no Math.random
  (its numbers are `HUB.rng('card')`'s), no particle, nothing saved; the HUD, the level card, the notices and the touch
  buttons hide from the depth's ready (no HUD flashes before the first card event; a second at most when none comes, so
  a moment after the first or an older hub plays as before) and come back at start or at the end; the wheel and the
  pinch are held. Every word a line (`98-hub-card.lines.json`, `lineup.*`). Test flags `?hubtest=round,card` and
  `?hubplayers=N` (D171 to D174).

**Tools**
- `tools/ed-hub-test.mjs` 10, the card (`--card` alone): nothing before the first card event, the HUD and (on a phone)
  the touch buttons held hidden from ready for about a second, then back; each copy's card up within half a second of
  the send, measured in the pages (HUD and touch buttons hidden, the title's song); Enter, T twice, Cross and Triangle
  one answer each; taps and a left click on its buttons, never a drag nor a press made before the card; each state as
  sent (the bar held while paused, both buttons off while starting); every key, the pads, the wheel and a pinch leave
  the round as it was; a frame of it draws on no Math.random and adds no particle; at start it goes (the HUD back, the
  depth's card in the 3-2-1); a round voided on it puts the HUD back; the local round's stand-ins and start; moments'
  first card only (moment 2's HUD back within about a second) and a server's none where the head names them.
  `--card-shots` writes the card at 1 to 4 seats, on a laptop, a TV and three phones (one of 667 x 375 on its side),
  with a pad, and in en-XA, zh-XC and ar-XB to `check-output/ed-hub/card/`, each held to nothing under its buttons.
  `tools/hub-test.mjs` reads each copy's card (`__ed.hub.card`) and checks every player's copy drew it, a server's
  none. `tools/ed-lang-test.mjs` reads the card in the three test languages (its last screen, and alone on a 667 x 375
  phone on its side), holds it to nothing under its buttons, and counts a level card as up only while the HUD shows
  (it is drawn inside it).

**Docs**
- `src/emberdeep/DESIGN.md` (Words: `98-hub-card` lineup; Sessions (52in1): the card, its guards, the test flags);
  D171 to D174; the plan's Part K (as built) and Progress.

#### Decisions (docs/DECISIONS.md, appended; "Landed in: vX.Y.Z (K-1|K-2)")

Numbered from the next free in this worktree (D168 was last). F to J take theirs first: renumber at the rebase and fix
the range in DESIGN.md's Sessions intro ("D169 to D174") and "The card" ("D171 to D174"), the Test flags bullet (D174),
the plan's Part K paragraph and Progress row (D169 to D174), and the CHANGELOG lines.

- D169 (K-1) A local round's card plays on E.Hub's own clock.
- D170 (K-1) A server's copy answers nothing on a card.
- D171 (K-2) Emberdeep's own card: over the gated depth, from the first card event until start (HUD and touch buttons
  hidden from the depth's ready, a second at most when no card comes; first moment only; none on a server).
- D172 (K-2) More time is T; keys and pads are E.Hub's, taps the game's: one path a press (a stale press let go; no
  tap while starting).
- D173 (K-2) The wheel and the pinch are held while the card, or its hold, is up.
- D174 (K-2) Test flags `?hubtest=round,card` and `?hubplayers=N` (extends D158).

#### At the rebase (F to J on main first)

- `98-hub.js` `hubLocal()`: F's `?moment=ID` branch returns `{ seed, mode: 'moments', moment, limit }`: give it the same
  `card: T.includes('card') ? 30 : 0, players: clamp(+qs.get('hubplayers') | 0, 1, 4)` (graft 7), so moment 1's card
  plays offline. J's `world` branch the same, if J added one (J's design gives K `?hubplayers` already: keep one).
- `98-hub-card.js` `hubCardHero(p)`: J's `netHeroOf(p.id)` where J keeps a hero a seat (else `ED.hero`).
  `hubCardGoal()`: with F on main, the first moment's goal may be `TX('moment.' + key + '.goal')` directly (it reads it
  through `hubCardLine(id)`, `E.lang.has`, so this build passes `ed-words --ids` without F); with J, J's `net.goal.*`
  the same. Then `ed-hub-test` (10 i, j) runs (it runs when the head names moments / shared-world): run it and look.
  `lineup.goal.moments`' English is F's head tag as the EF design has it ("Three trials from the depths: clear each in
  time"): if F's landed tag differs, change the line (ed-hub-test 10 holds each `lineup.goal.*` to its head tag where
  the head has one, so it fails until they agree).
- `hubCardReady` holds the HUD hidden (and the world dimmed) from each round's first `levelStart` before the card, for a
  second at most (`HUB_K_HOLD`, since the review): in a moment (F) the moment's set-up emits levelStart too, and moments
  2+ get no card (the game cannot tell them from the first: every moment's welcome has `splash: true`, round.js), so
  their HUD comes back a second after their ready, under the hub's cue. `ed-hub-test` 10 (i) now checks that moment 2's
  hold ends within 2 s with no card (it runs once F's head names moments): run it and look at moment 2.
- `61-controls.js` `show`: E's `!UI_bare() &&` is there already; K's line goes after it (as here).
- G gives CodexRig and DanRig the lively keys; a round's hero is the Wanderer, so nothing changes here.
- `tools/hub-test.mjs`: L-1 changes `FINISH`; K's hunks are elsewhere (PAGES, planOf, the frames' read, a check).
- `tools/ed-hub-test.mjs`: D's section 9 is `ghosts()`; K's is 10 (`card()`), after it.

#### What was run (all with `nice -n 19`, one after another, on a machine at load about 13)

- `node tools/build.mjs`: exit 0 (about 45 s). (The worktree's committed built files were stale from Part E's commit:
  the first build rewrote `API-INDEX.md` and `dist/handoff/` for v0.149.0, as Part E's notes say.)
- `node tools/contract-test.mjs` (both editions, with a browser): all 840 checks passed (219 s). `--node`: all 693 checks
  without a browser passed. Test 22's details (both editions alike): the first card at ready() with 6000 ms and no one
  ready; T at 1 s → asked, left 14,983; T at 1.5 s → taken back, 14,483; Enter → ready [0]; [0, 1] at 3.02 s, [0, 1, 2]
  at 5.00 s with the starting card (left null); start 5.5 s, play 8.5 s; answers that reached the local round: ready 1,
  more 2; answer() false after start. A round of one: paused (left null) and no event for 2 s, T again → left 15,483
  (6000 − 517 + 10,000), Triangle asks (paused), Cross readies and it starts. Without join's card: no card event, the
  start .5 s after ready(). A server's copy: Enter and T post no answer, answer() false. Test 20 unchanged
  (start@0.7, play@3.7, time-up@13.7, end@18.7). Mutation check: without `this.server ||` the server check fails on both
  editions.
- `node tools/hub-sim.mjs`: all 90 rounds passed (5 s).
- `node tools/hub-test.mjs --quick`: all 16 passed (108 s), the fixture's card page in parallel at 2 among them; with -v
  the harness's "its own card: Enter answers Ready" passes there, and the hello says `"card":true`.
- The fixture's whole plan (`node tools/hub-test.mjs tools/fixtures/hub.html tools/fixtures/hub.html?edition=agent
  tools/fixtures/hub.html?card=1 --no-fixture`): all 41 passed (476 s): the full engine and the agent edition in every
  mode at every count, and `?card=1` in parallel 2, ghost 4, moments 2 and the shared world's server run.
- `node tools/hub-test.mjs --no-fixture` (Emberdeep, every mode its head names: parallel 1, 2, host-leave 2; ghost 2, 3,
  4, host-leave 3; on its own; its finish): all 10 passed (192 s), each with the harness's card check and the new "every
  player's copy drew its own card". `--mode ghost --players 4 -v`: "its own card: Enter answers Ready" ✓ at 4 (risk 1:
  the 120 ms Enter was seen on every copy), every copy ready in 3.0 s, cards drawn (p0: 8 card events, 9 frames; p1: 7,
  8; p2: 7, 7). Pre-existing, not K's: at 4 players hub-test reads only three of the four frames (its "refused no send"
  and ghost checks list p0 to p2 too), so the card check sees three there.
- `node tools/ed-hub-test.mjs` (all sections): all passed (113 s). Section 10: the goal line is `hub:session-goal` word for
  word; (a) to (h') and (k), (l) pass; (i) and (j) print "--" (this head names no moments and no shared world: they run
  once F and J are in). Mutation checks: with the touch layer's guard removed (b) fails (the touch buttons stay), with the
  wheel and pinch guards removed (f) fails (zoom 1.25 → 2.5, `OPT` and the storage changed).
- `node tools/ed-hub-test.mjs --card-shots`: 53 shots, all ok (224 s on the final build).
- `node tools/ed-lang-test.mjs --screens card`: first run 9 failures, all one false positive of the test's: "a level card
  without its rule", because depth 1's level card is held (UI.cardT) but hidden with the HUD under the card; the test now
  counts a level card as up only when the HUD shows (`!UI.hideHud`: it is drawn inside the HUD). Rerun: all 9 card
  screens passed (en-XA, zh-XC, ar-XB at desktop, upright, side: no word past its box, under another, cut or unbracketed,
  no missing glyph, rows and numbers right to left). The whole test: all 333 screens passed (277 s).
- `node tools/catalogue-test.mjs`: all checks passed. `node vendor/hub/catalogue-check.mjs examples/emberdeep.html`: pass,
  106 checks, the two known notes (navigator.hid; the wall's other "Emberdeep" shown as "Emberdeep (Opus 5.5 xhigh)").
- `node tools/ed-words.mjs --strict` (0 English left), `--ids` (every id a line, every line used: 3,165 lines in 42
  files); `node tools/ed-syntax.mjs --all` (52 files); `npm run doctrine:check` equivalent (`doctrine ok`; the hub
  module's manual 1,307 of 1,500); `node tools/map-check.mjs` (ok); `node tools/api-index.mjs --missing` (0 of 1,715);
  `node tools/version.mjs --check` (0.149.0 in 34 places).
- Every suite `node tools/test-run.mjs --list --files <the changed files>` chooses: version, syntax, doctrine, map,
  ed-words, ed-controls (166 s, 8 scenarios), ed-codex (38 s), ed-character (102 s: wanderer, codex, dan),
  new-character (51 s), ed-tune (4 s), ed-scenes (16 s), ed-lang (277 s, 333 screens), ed-reel (292 s), ed-attract
  (885 s: "in a local 52in1 round play() rejects" among them), contract (219 s), agent (38 s), modules (50 s, 17),
  ed-clips (48 s, 41 checks), determinism (38 s), replay (146 s), labs (235 s), quarter (95 s), catalogue (2 s),
  hub-sim (5 s), hub (108 s), ed-hub (113 s): all exit 0. Not run: `npm test`, `npm run test:changed` (as asked).

##### Reruns after the review (the final sources: built twice, the second changing no byte; nice 19, serially; load 13 to 16)

The md5s after the last build: `examples/emberdeep.html` a84c765f, `index.html` 7170f0d1, `dist/my-3d2dge.js` 8d98185d
(unchanged: the engine was not touched), checked again after every run below. Logs:
`scratch/kfix/suites/` (`summary.txt`, a log a suite).
- version (0.149.0 in 34 places), syntax (52 files), doctrine (`doctrine ok`; the hub manual 1,307 of 1,500), map,
  `ed-words --strict` (0 English left) and `--ids` (every id a line, every line used), `api-index --missing` (0 of
  1,715), catalogue-test, `vendor/hub/catalogue-check.mjs examples/emberdeep.html` (pass, the two known notes),
  hub-sim (90 rounds): all pass.
- `ed-hub-test.mjs` (every section): all passed (120 s): 10 (a) held 1.14 and 1.01 s, then the HUD and the touch buttons
  back; (b) 83 ms from the send to copy 1's card event; (a') on a phone the touch buttons hidden in every held frame;
  (e) the bar held under .95 while paused, no ask line alone, both buttons off while starting; (i), (j) "--" as before (no moments,
  no shared world in this head). Mutation: with the touch guard back on `hubCardUp()`, (a') fails (touch shown while
  held). `--card` alone ran three more times while fixing: all passed.
- `ed-hub-test.mjs --card-shots`: 70 checks (68 shots, 2 hub-host grids), all ok, every shot `over` 0 (297 s).
- `hub-test.mjs --no-fixture` (Emberdeep, all 10 of its head's runs): all passed (177 s), each with "its own card: Enter
  answers Ready" and "every player's copy drew its own card"; `--mode ghost --players 4 -v`: all 4 passed (33 s);
  `--quick`: all 16 (109 s); the fixtures' whole plan (full, agent, `?card=1`): all 41 (483 s).
- `ed-lang-test.mjs`: 335 screens ok and 1 failure, "en-XA side bag-tooltip: under a touch button": the bag's
  comparison tooltip's first row (a randomly rolled equipped item's long en-XA name) under the Back touch button at
  844 x 390, not the card's; rerun alone (`--lang en-XA --size side --screens bag-tooltip`) it passes. Every card screen
  passes, at side-small (667 x 375) too, in en-XA, zh-XC and ar-XB.
- contract-test (both editions, 840 checks), ed-reel, modules (17), agent, ed-controls (8), ed-codex (5), ed-character
  (wanderer, codex, dan), new-character, ed-tune (4), ed-scenes, ed-clips (41 checks), determinism, replay, labs,
  quarter: all pass; ed-attract: all passed (824 s; "in a local 52in1 round play() rejects" among them).
- Probes (`scratch/kfix/`: `probe2.mjs`, `lay.mjs`, `probe.mjs`): `?hubtest=round`
  (no card) has no hold and the HUD shown in every frame of phase card; a stale mouse press after a blur, and the same
  mouse down twice, then a click: one answer each; while starting a tap answers nothing.
- Not run (as asked): `npm test`, `npm run test:changed`.

#### The screenshots and the strip, read

`check-output/ed-hub/card/` (68 since the review: `<n>p-<shape>-<lang>[-pad].png`, `host-2p.png`, `host-4p.png`),
`check-output/ed-lang/<lang>/<size>-card.png` (and `side-small-card.png`) and `check-output/ed-lang-card/`,
`check-output/ed-hub-card.png` (hub-host, copy 0), `check-output/ed-hub/film/card-4p.png` (and `card-4p-seats.png`,
`probe.png`, from before the review). The review's own shots, retaken after the fixes with its probe (hub-host, the
course: idle, others ready, me ready under 5 s, paused, a seat left, starting) and a layout probe at nine sizes:
`scratch/kfix/hshots/` and `.../kfix/shots/`.

- English, 1 to 4 seats, 960 x 600, 640 x 360, 1600 x 900 (a TV: the legend in the normal font), 390 x 844 and 844 x 390
  at 3x (touch: the thumbs' legend, the buttons' words alone, 44 px tall): EMBERDEEP in the title's colours and RACE
  under it; the heroes lined up, each outlined in its seat's colour (red, blue, green, gold) on a rune circle of it, the
  name over it, ▼ YOU over P1, READY in green or … under each; DESCEND FIVE DEPTHS AND SLAY THE CINDER KING; STARTS IN
  27 SECONDS over the draining amber bar; the controls; READY Enter and MORE TIME T. 1 seat: asked for more time, the
  hero sits, PAUSED FOR MORE TIME alone (since the review; the bar held at its share in purple), TAKE IT BACK. 3 seats:
  this player ready (the ready stance, the sword held before him), YOU'RE READY dimmed, its word green. Upright, three or four
  seats in a 2 x 2 grid, heroes at 4x, the buttons at the bottom for the thumbs. Nothing overlaps or is cut.
- With a pad (2p, 4p English; 4p zh-XC): the stick and button glyphs in the legend, READY ✕ and MORE TIME △.
- en-XA: every word bracketed and padded; the legend takes three rows on a laptop; the buttons fit their longer labels;
  T and P1 are not words.
- zh-XC (since the review): on a TV 1.87x (the kind gone, the title a size down, both pad rows of controls), on a
  1366 x 768 laptop 1.35x with two of its three rows of controls, on 844 x 390 .84x with one row, on 667 x 375 1.06x
  with none (before the review the controls ran under the buttons there); upright 4x; nothing under the buttons
  anywhere, the rune circles as wide as their heroes.
- ar-XB: the page right to left: P1 on the right (upright: P1 top right, P2 top left, P3 bottom right, P4 bottom left),
  ▼ after YOU's word, READY on the right of MORE TIME, numbers isolated (26 reads right). Two problems found by looking
  and fixed: in a right-to-left grid the seats were reversed as one list (P4 top left), now a row at a time; the kind
  line's taller Arabic letters touched the title's foot (and in zh-XC), now the title leaves a taller row's growth below
  it in a language of taller letters.
- hub-host's grids of 2 and 4 (Red Fox, Blue Otter, Green Heron, Gold Lynx): each copy's own ▼ YOU over its own seat,
  Blue Otter's READY and YOU'RE READY on its own copy.
- The strip (`node tools/filmstrip.mjs "examples/emberdeep.html?hubtest=round,card&hubplayers=4&seed=1" --seed 1
  --steps "wait:2100 rec:30:6"`: 30 frames, 2.0 to 4.9 s after the first card, the same every run), retaken after the
  review: P1 glancing round, P3 standing (no stretch: the arms stay below the head), P4 hands on hips tapping a foot, P2
  cheering from 3.0 s (READY under him) for 1.2 s, the sword raised whole to just under his name, then in the ready
  stance; the countdown 28 → 25, the bar draining; the last frame P3 READY.
- Since the review: the cheer's blade whole at 1920 x 1080 and upright (its tip and outline, behind the name); while
  starting both buttons dimmed with no key (YOU'RE READY green, MORE TIME grey); paused, the bar held at its share;
  upright, the world dimmed to an eighth (the world's own hero a faint shadow beside the time bar).
- Seen and left: the sitting hero (one seat asking) stands well below his name; on a wide, short screen in taller
  letters two seats stand small (.84x at 844 x 390) with much width unused (a layout beside the bands would be a
  redesign).


## L-1, the package

Branch `claude/52in1-part-l` (`8953e343`). Built and reviewed (20 findings). Lands after K. Its review rewrote Part M (the play file replaces the build on the wall; the foundry question).


Worktree `.claude/worktrees/part-l`, branch `claude/52in1-part-l`, on Part E's v0.149.0
(`87bf6466`). Nothing committed, no version bumped, no `npm test` / `test:changed` run (as asked). The tree is rebuilt
(`node tools/build.mjs`): Part E's commit carried no rebuilt pages, so the built files differ from HEAD by Part E's
build as well as this part's; take them from a fresh build after the rebase, as always. The notes as they stood
before the review fixes: `part-l-notes.before-review-fixes.md` beside this file.

- The CHANGELOG lines below go into the section `node tools/version.mjs` opens: a **minor** (L-1: Tools and Docs).
- Decisions are **D169 to D173** here (D168 was the last at v0.149.0; the review folded the old D171 away). F to K
  land first and take numbers: renumber at the rebase (AGENTS.md, "When main has moved") and fix the range in the
  plan's Part L note ("*At Part L-1 (D169 to D173):*"), its L2 line ("D169, D170"), the "Found at Part L-1 (D172)" line
  under the plan's call 2, Part M ("D172"), its Progress row, `tools/catalogue-test.mjs` (D172 in the two ACCEPTED
  reasons and the "never accepted" comment and message) and the cross-references inside D169 to D173 (D168, D148,
  D146 stay). `Landed in: vX.Y.Z` in each, and "L-1 vX.Y.Z" in the Progress row, take the version.
- The plan's status line (top of `docs/HANDOFF-52IN1.md`) was not touched (F to K rewrite it): at landing, add L-1,
  "the play file's title in zh-XC next (a version of its own), then L-2, then M, the owner's".
- **`test:changed` no longer runs every suite:** `tools/build.mjs` is untouched now (the clock lives in
  `tools/filmstrip.mjs`, exported). `node tools/test-run.mjs --list --base HEAD` picks 19 suites besides the four that
  always run: ed-lang, ed-attract, kits, contract, motion, players, traversal, views, determinism, replay, labs,
  quarter, catalogue, hub (--quick), package (ed-attract about 15 min and kits about 8 under load are the long ones).
- On main, v0.148.2 changed `tools/ed-lang-test.mjs` (lines 418 to 482, the bag's screens); this part changes its
  header (lines 17 to 20) and one rule (about line 323): they should rebase without a conflict.

#### Files

New: `tools/package.mjs`.
Changed: `tools/filmstrip.mjs` (exports `repeatable`, the one copy of the repeatable clock, with pads from
`window.__pads`; its command runs only when it is the script run), `tools/ed-attract-test.mjs` (imports the clock; the
attract test's `--page`), `tools/stamp.mjs` (exports), `tools/catalogue-test.mjs` (`--package`, `--online`,
`--library`, the dialog pattern, `ACCEPTED` with the online notes and what they mean), `tools/hub-test.mjs` (the finish
on any Emberdeep named), `tools/ed-lang-test.mjs` (a control drawn after a text by its own overlay covers it, in a
panel or not), `tools/test-run.mjs` (the `package` row; filmstrip in the `ed-attract` row), `src/labs.template.html`
(one line: the list intro's route keeps `?lang=`), `.gitignore` (`examples/PACKAGE/`), `AGENTS.md` (a "Find it fast"
row; the package in "What is what"), `docs/DECISIONS.md` (D169 to D173), `docs/HANDOFF-52IN1.md` (Part L as built, the
zh-XC title before L-2, Part M rewritten, a line under call 2, Progress row). `tools/build.mjs` is not changed.

#### CHANGELOG lines

**Tools**
- `tools/package.mjs`: the package for 52in1 (the plan's Part L), after a build: `games/emberdeep-vX.Y.Z.html`
  (Emberdeep stamped with the commit and the commit's date, and marked as standing alone, D148),
  `games/my-3d2dge-vX.Y.Z.html` (the play file, stamped) and each game's three covers (`covers/<slug>/0.jpg` to
  `2.jpg`, 1920 x 1440 at quality 90, on the repeatable clock: the same bytes every run): the title, then moments of play
  chosen by reading their frames (the Cinder King's fight and the Frost Nova in the Proving Grounds; the play file's Hall
  of the Road, its HUD hidden by the player's own key, and the Codex in flight at depth 9). A trial goes under
  `check-output/` (by default `check-output/package`; `--test` is the suite `package`: the package offline and its
  covers, 52in1's strip rules, not blank, no two alike); `--check` is the hand-in: on a clean tree (`--force`: stamped
  `-dirty`) it runs every check, 52in1's live files against the pin, the checker against the wall, each game filling the
  window at 1600, 2100 and 1200 x 900 and on a phone either way up, the play file in the three test languages (and its
  title by the language test), Emberdeep's language, attract-mode and session-harness tests on its copy, and moves the
  package to `examples/PACKAGE` (git-ignored, never cleaned by the build) only when all of them pass (D169 to D171, D173).
- `tools/filmstrip.mjs` exports its repeatable clock (`repeatable`; pads from `window.__pads`), and runs its command
  only when it is the script run: `tools/ed-attract-test.mjs` and the package's covers use the one copy (D170).
- `tools/stamp.mjs` exports its stamp (`stampOf`, `stampText`); `npm run stamp` is unchanged.
- `tools/catalogue-test.mjs --package <dir> [--online | --library <games.json>]`: 52in1's checker on a package, each
  game held to its page with its covers counting, named, stamped and marked as the package's; the wall's two notes
  written down with what they mean (the Emberdeep on the wall is an early build of this one; the play file's build there
  is replaced, as 52in1's import never adds one), and "emberdeep is on the wall" a failure (D172).
- `tools/ed-lang-test.mjs`: a control its own overlay draws after a text, partly over it, counts as covering it outside
  a panel too (a title's button over its subtitle), where a window over the HUD still hides what it covers.
- `tools/hub-test.mjs` plays Emberdeep's finish on any Emberdeep named (a package's copy too);
  `tools/ed-attract-test.mjs --page <file>` plays another copy of the page.
- The play file's list: its intro's Play Emberdeep → keeps the address's `?lang=`, as every other link of the list
  does (the package's check found it dropping it).

**Docs**
- `AGENTS.md`: a row for the package and its checks, and the package in "What is what"; the plan's Part L as built
  (L1 to L3, the checker's notes online, the play file's title in zh-XC to fix before L-2, Progress) and Part M (the
  play file replacing the build on the wall, the owner's question on the early Emberdeep there, what ingest leaves to the
  session); D169 to D173.

#### Decisions (docs/DECISIONS.md, appended)

- D169 the package's six covers: the title, then moments of play chosen by reading their frames (`at` per cover:
  molten-throne 20 s, proving-grounds 15 s, codex 5 s; the play file's Hall of the Road by `#museum` with H); the
  faces accepted (both titles Emberdeep's face, as is the foundry Emberdeep's; the version line and TO CHECK on them;
  the menu over the hero's feet), each later build's covers coming with its replacement
- D170 the covers on the repeatable clock, one copy of it (filmstrip's, exported: no file of its own, so the build and
  the handoff package are untouched), the stamp on the commit's date
- D171 where the package is written (a trial under check-output/, the default; the hand-in only by `--check`, built in
  `check-output/package-handin`, moved to `examples/PACKAGE` once every check passes, the old one deleted first), and
  when a dirty tree is refused (the hand-in only; `--force` stamps `-dirty`)
- D172 the checker's online notes accepted with what they mean (the namesake an early build of this Emberdeep; the
  play file's note a replacement, since ingest never adds a build), "emberdeep is on the wall as ..." a failure
- D173 no npm script for the package

#### The review of L-1: what was done (19 points)

| # | Point | Done |
| --- | --- | --- |
| 1 | Part M's ingest would put the play file in as a second game | real: checked against 52in1's `scripts/ingest.mjs` (`freePath` refuses a name whose `classify()` key is on the wall; the reviewer's probe run read-only: `my-3d2dge-v0.149.0-2.html`, slug `my-3d2dge-v0-149-0-2`; `placeStrips` keeps `covers/my-3d2dge/`), its `docs/nightly-import.md` ("A new build of a game on the wall") and commit `fcd2ed83` (the hand replacement). Part M rewritten: the old build and covers out first, the added.json date kept, what the dry run should show; ACCEPTED's reason for the play file's note says so; D172 |
| 2 | `drive-emberdeep-foundry` is an early build of this Emberdeep | real: its games.json entry (Emberdeep, tagline and engine my-3D2dge, Opus 5.5) and page ("Emberdeep · my-3D2dge", `version: '0.6.0'`, Emberhold 17 times, the Cinder King 6). ACCEPTED's reason corrected; Part M opens with the owner's question (replace it, keeping its slug, plays and ratings, or keep both); D172; a "Found at Part L-1" line under the plan's call 2 |
| 3 | Part M says ingest translates and pushes | real (ingest writes games/, covers/ and data records only; big strips wait in `.cache/strips/` for `pnpm strips:upload`). Part M names the steps after ingest: `translate.mjs --games` and `--catalogue`, the added.json date, `pnpm strips:upload`, the tests, PATCH-NOTES, commit and push; later builds' covers come with each replacement |
| 4, 7 | molten-throne at 14 s: the King see-through, the hero in a flash | real: probed 15 to 22 s at the covers' size; `at: 20` (the King whole, his flaming sweep at the hero uppercutting a husk, the throne behind). Per-cover `at` in GAMES (Emberdeep's 91-reel.js untouched: its own version, and F to K change the clips) |
| 8 | proving-grounds at 16 s: hero idle, a queue of husks; "chain lightning" wrong | real: `at: 15` (the Frost Nova round the hero in the pack); the notes' wording fixed |
| 11 | codex at 12 s: lower half empty floor | real: probed 4 to 7 s; `at: 5` (the Codex in flight over a fight: slimes, swordsmen, the clock well's edge) |
| 9 | the play file's face is Emberdeep's; its two play frames Emberdeep-only, the Hall of the Road lost | real: the play file's cover 1 is now the Hall of the Road (`#museum`, 2 s in, the HUD hidden by the player's H: exhibits, Wren the curator), its own place as the wall's cover shows today; cover 2 the Codex (not in Emberdeep's strip). The title stays (the standard's "title or opening view"): D169 records the shared face (three tiles with the foundry), TO CHECK and the version line, as accepted |
| 5 | title covers carry the stamp and TO CHECK (stale on the wall) | recorded, not hidden: hiding needs Emberdeep's title to change (outside tools and docs). D169 and Part M: since every later build is a replacement (ingest keeps a strip), each build's covers come with it, so the version and the count are the build's own |
| 6, 19 | `--test` writes a `-dirty` package into examples/PACKAGE; a failed `--check` leaves one | real: the default `--out` is `check-output/package`; only `--check` writes `examples/PACKAGE`, deleting the old one first, building in `check-output/package-handin` and moving it only when every check passed; `--out examples/PACKAGE` without `--check` refused; a run that finds another build's package there says so; D171 |
| 10 | the play file's zh-XC title overlaps; `--check` misses it | real (pre-existing, Emberdeep's `titleMenu` with seven entries and a three-row key line). Not fixed here (Emberdeep's file, its own version): logged in the plan as the step before L-2. `--check` now runs `tools/ed-lang-test.mjs <play file> --screens title`, and ed-lang-test now counts a control its own overlay draws after a text outside a panel (it only did inside one): the play file's title fails in zh-XC (desktop), every other title (3 languages x 3 sizes) passes, and Emberdeep's own 324 screens all pass with the rule (a first, broader try caught windows over the HUD: narrowed to the text's own overlay) |
| 12 | repeatability holds; at L-2 the clean stamp; the hero under the menu | no change; the new covers are byte for byte the same in two runs; L-2 confirms the clean stamp (the hand-in refuses a dirty tree); the menu over the hero's feet recorded in D169 for the owner |
| 13 | `tools/build.mjs` changed (D171): test:changed runs everything | real: folded the clock into `tools/filmstrip.mjs` (exported, the command behind a main guard), `tools/clock-lib.mjs` and the HANDOFF entry gone, build.mjs untouched; the handoff's filmstrip runs from inside `dist/handoff` (`--seed 1`); `test-run --list` picks 19 suites, not all |
| 14 | clock-lib missing from five rows | moot with 13 (every row that lists filmstrip.mjs covers the clock); filmstrip added to the ed-attract and package rows |
| 15 | no suite runs the handoff's filmstrip | moot with 13 (filmstrip is one file again, as before L-1) |
| 16 | handoff README doesn't describe clock-lib | moot with 13 |
| 17 | package row lacks tools/vendor-hub.mjs | real: added (with filmstrip, 56-town.js and 57-quarter.js for the Hall of the Road's route) |
| 18 | the header's "refuses to call current" | real: reworded (a rebuild leaves the old package until the tool runs again; each run says when it finds another build's; hand in only what --check has just written) |
| (summary) | the rest holds | nothing to do |

#### Calls made (where the brief and the code differ; the code as built wins)

1. **The clock lives in `tools/filmstrip.mjs`, exported** (the brief: `tools/clock-lib.mjs`). A file of its own would
   have to travel into the handoff package beside filmstrip (a change to `tools/build.mjs`, so `test:changed` runs
   every suite); filmstrip exporting it, its command behind a main guard (as `tools/stamp.mjs` and `vendor-hub.mjs`),
   keeps one copy and the build untouched (D170).
2. **The dirty-tree rule and where it writes:** only the hand-in (`--check`, `examples/PACKAGE`) refuses a dirty tree;
   a trial under `check-output/` (the default now) is stamped `-dirty`. The hand-in is staged and moved only when every
   check passes (D171).
3. **`document.documentElement.dir === 'rtl'`** (the brief) is not what 52in1's languages standard asks ("set `dir`
   on `<html>` only in a layout built to mirror"); the page sets `<html lang>` and `E.lang.dir`, as B5's test checks.
4. **The list's `?lang=`:** `--check` holds every link of the play file's `?list` to the language; its first run found
   the intro's Play Emberdeep dropping it. Fixed with one line in `src/labs.template.html`.
5. **Covers' timing:** frames counted from the settled boot, the boot screen's fade waited out without a step.
6. **The covers' seconds and the Hall of the Road** (the brief: each clip's own `shot`, and two scenes for each game):
   GAMES names each cover's second, read off the frames; the play file's cover 1 is the Hall of the Road by its route,
   the HUD hidden by H (no clip shows it; Emberdeep's clips are not this part's to change) (D169).
7. `--check`'s screenshots and logs go to `check-output/package-check/` (fill/, lang/, ed-lang/, play-lang/).
8. The pin check reads 52in1's live files and compares hashes itself (nothing written).

#### Every check's result (after the review fixes)

On this branch (stamped `87bf646-dirty 2026-12-14`), v0.149.0, the tree rebuilt after the fixes.

- `node tools/package.mjs --test` (trial, `check-output/package`): **all 21 checks passed**, 61 s. Its offline
  checker run: both games pass (107 and 77 checks), the notes as before (navigator.hid twice, the kits' two `prompt(`).
- Repeatability: a second `--test` into another folder gave the six covers byte for byte (md5 below).
- **Final `node tools/package.mjs --check --force` (the hand-in path, stamped `-dirty`, built in
  `check-output/package-handin`): 50 of 51 checks passed, 23.6 min; the one failure is the play file's zh-XC title
  (`play-lang`, the known defect above), so `examples/PACKAGE` was not written (the fake stale one deleted first) and the
  package stays in `check-output/package-handin`.** Each part:
  - the six covers as in `--test`, byte for byte the same as the trial's (a third run, under load);
  - pin: 52in1's live `lib/hub/` files are the pinned ones (client 1.4.0);
  - `node tools/catalogue-test.mjs --package check-output/package-handin --online`: all passed (3,518 games on the
    wall; 107 and 77 checks with the screenshots; every note written down, the two online ones with their new reasons;
    Emberdeep's entry 816 B, 4.5 MiB and 23.7 MiB with 79 translations; the play file's head 101,886 B, its file
    14,910,051 B; both stamped, named `<slug>-v0.149.0.html`, standing alone in Emberdeep only). The checker's own list
    online, word for word as before: Emberdeep `! the page opens a controller itself (navigator.hid) ...` and `! the wall
    already shows a game called "Emberdeep" (drive-emberdeep-foundry): this one would show as "Emberdeep (Opus 5.5
    xhigh)", and a "nameTag" in data/overrides.json can choose other words`; the play file the navigator.hid note, the
    two `prompt(` lines (97483, 98320) and `· my-3d2dge is on the wall as my-3D2dge: this is its build 0.149.0`. "All 2
    games pass." Offline (in `--test`): the same but the two online notes;
  - fill: both games at 1600, 2100, 1200 x 900 (and the resizes), 390 x 844 and 844 x 390 at 3x touch: the canvas the
    whole viewport, OX and OY 0 but 844 x 390 (OX -2, as before); no error;
  - the play file's title, `#quarter` and `?list` in en-XA, zh-XC, ar-XB: all 9 passed (191 links each with `lang=`);
  - `node tools/ed-lang-test.mjs` on the package's Emberdeep: all 324 screens passed (238 s);
  - `node tools/ed-lang-test.mjs` on the package's play file `--screens title`: FAILED 1 (zh-XC desktop: the subtitle
    "中生生来 • ..." at 108,33 212x15 under NEW GAME at 155,41 118x17); the other 8 title screens pass;
  - `node tools/ed-attract-test.mjs --page <its Emberdeep>`: all passed (826 s);
  - `node tools/hub-test.mjs <its Emberdeep> --no-fixture`: all 10 passed (209 s), the finish 114 s.
- Also: `node tools/determinism-test.mjs` all passed; `node tools/motion-test.mjs` 30 passed (both use filmstrip's
  `--seed`); `node tools/catalogue-test.mjs` (the pages, offline) all passed.
- Guards: `--check` on this dirty tree refused (the paths named); `--out examples/PACKAGE` without `--check` refused;
  `--test --check`, `--out check-output/package-handin`, `check-output/package-check/x`, `check-output`, a scratch
  path, `examples` refused before anything is deleted; a trial with a stale `examples/PACKAGE` (a fake v0.148.0 file)
  printed the note and left it; the `--check --force` run deleted it first. The move into `examples/PACKAGE` on
  success (`renameSync`, two lines) is not yet run end to end: the zh-XC title holds it back; L-2's run is its first.
- `node tools/ed-lang-test.mjs examples/emberdeep.html` with the new rule: all 324 screens passed (253 s). On the
  package's play file, `--screens title`: 1 problem, zh-XC desktop, the subtitle under NEW GAME (8 of 9 pass).
- `node dist/handoff/tools/filmstrip.mjs game/index.html --seed 1` from inside `dist/handoff` (rebuilt: no
  clock-lib.mjs there now): works; `node tools/filmstrip.mjs examples/emberdeep.html --seed 1` works; `import
  './tools/filmstrip.mjs'` runs nothing and exports `repeatable`.
- `node tools/doctrine-check.mjs` ok (a fake `examples/PACKAGE` unseen); `node tools/map-check.mjs` ok;
  `node tools/version.mjs --check` ok; `node tools/ed-syntax.mjs --all` ok; `node tools/api-index.mjs --missing` 0 of
  1,715; `node tools/test-run.mjs --list --base HEAD`: 19 suites and the four always (no "everything").
- Not run: `npm test`, `npm run test:changed` (as asked).

#### What each cover shows (read, all six)

md5 (two runs): emberdeep 0 `d0a19925`, 1 `5687c419`, 2 `9304ead1`; my-3d2dge 0 `3b4d2230`, 1 `276f4431`,
2 `10942edc` (the titles unchanged since L-1).

- `emberdeep/0.jpg` (538.6 KB): Emberdeep's title 3.6 s in: the EMBERDEEP logo, "WANDERER · THE EMBERBOUND
  SWORDSMAN", the hero on his teal rune circle between braziers, NEW GAME / CHARACTER / PROVING GROUNDS / GALLERY /
  SETTINGS (NEW GAME over his feet), the key line, the faint version and stamp line (`87BF646-DIRTY` here).
- `emberdeep/1.jpg` (614.5 KB): `molten-throne` at 20 s: the Cinder King whole at the left (crown, red cape, his
  outline), his flaming sweep crossing the floor to the right, where the Wanderer uppercuts a husk (both solid), the
  throne and its crowned banner top right, rune circles on the floor.
- `emberdeep/2.jpg` (583.5 KB): `proving-grounds` at 15 s: the hero in the middle of his Frost Nova, a ring of ice
  spikes round him and the small foes of the pack, embers and a burning brazier, stone blocks, a husk coming in at the
  right edge.
- `my-3d2dge/0.jpg` (544.8 KB): the play file's title: the same scene with EVERY PAGE and TO CHECK · 31 LEFT in its
  seven-entry menu (the hero above NEW GAME).
- `my-3d2dge/1.jpg` (421.6 KB): the Hall of the Road (`#museum`, the HUD hidden): the lit museum room, its plinths and
  cases (ISO, SCARFRUNNER · MADE BEFORE THE ENGINE, YOU ARE HERE), the bookcase, candelabra and a banner, the hero on the
  red rug beside Wren, CURATOR; nothing of the HUD.
- `my-3d2dge/2.jpg` (749.0 KB): `codex` at 5 s: depth 9's clockwork floor, the Codex in flight (quill and pages) over a
  red attack telegraph, slimes and swordsmen fighting at the left, the lamp-bearer, gears, the clock well's edge.

None is a loading, blank, error or debug screen; no two alike (mean differences 35.1 to 79.9 levels); nothing over
the play frames but the game's own (the hall's plaques and the curator's name; the scenes under `?noui` with nothing).

#### What is left

- **Before L-2, a version of its own (Emberdeep):** the play file's title in zh-XC at 1280 x 720 (`titleMenu`,
  `src/emberdeep/90-scenes.js`: seven entries from a three-row key line reach the subtitle). Until it lands, `--check`
  fails one check (`play-lang`). Then rerun `node tools/ed-lang-test.mjs <the play file> --screens title`.
- Land L-1: rebase onto main (F to K), renumber D169 to D173, `node tools/version.mjs <minor>`, the lines above,
  rebuild, `npm run test:changed` (19 suites), push, squash merge, the full `npm test`.
- L-2 (patch, Docs): on main after the merge and the title's fix, `node tools/build.mjs && node tools/package.mjs
  --check` (clean tree: the clean stamp; the package lands in `examples/PACKAGE` only if every check passes), read the
  six covers again and choose the seconds anew where F to K changed the clips (GAMES `at`; the probe
  `scratch/l2fix/probe.mjs` takes a clip at several seconds as the covers do), paste
  the checker's online notes into the plan's Part L, Progress and status "waiting for the owner", and the one-line ask
  for Part M with its question (the early Emberdeep on the wall). Nothing is published: `pnpm ingest` is the owner's.
- If K's card or F's moments change Emberdeep's head (modes, `hub:moment`), the harness plan in `--check` follows the
  head by itself; `catalogue-test`'s PAGES entry (Emberdeep's session tags) is K's/F's to update, and the package mode
  reads the same entry.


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


