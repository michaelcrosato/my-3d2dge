# critic-engineer: a critic's reading of the plan (docs/HANDOFF-HANDS.md), 2026-12-22

Buildable and worth it, but not in the order written. What breaks first is three seams under all the moves.

(1) A foe's body has no owner. A1, A2, A4, B1, B4 and B5 each add a state to the same few functions of 30-monsters-core.js, and to a wire record with no flag bit left.
(2) The autopilot that drives hub-sim, the census, the party sim and the inert check is told to do nothing new. Those suites will stay green over broken moves.
(3) Rule 5's switch takes every new thing in a level out of shared worlds, where rule 4 wants it.

Put the additions below into G1, run four lanes with one package of each in flight, and measure once per wave. Then it holds.

Marked "measured" is what I ran on the committed page, with the machine under heavy load, so trust the ratios more than the milliseconds. Scripts: review-eng/probe1.mjs, pose-cost.mjs, pose-cost2.mjs. The rest is read from the code, the nine reports, the task notes in specs/ and the worktrees as they stood today. No suite was run.

## Change

- **Rule 5's switch for what changes a level (`HUB.active`, `ED.staged`), against rule 4's shared world**
  - why: A shared world is a 52in1 session, so `HUB.active` is true in it. Chests, altars, rooms, cracked bridges and carts (B2, B3, B4) would never stand in co-op, though rule 4 asks that they be filed for it. The census plays `?hubtest=round,world`, where `HUB.active` is true too, so it stays green with nothing filed.
  - how: One function every placer asks: nothing new when `ED.staged || MOV.off || MOV.noPlace || (ED.round && !ED.net)`. Races, clips, moments and `?moves=off` stay as they are; co-op gets it all. Place on `levelStart`, never on the first step as ropes are: the lists are numbered and `netPrint` is taken as the place is built, and a thing with a state that comes later is swept on a client. A floor changed in play is told by a thing's record and done by G1's one call, not by each copy's own step. If co-op shall not have them, say so in rule 4 and file nothing.
- **Decision 4 (A2): use alone finishes, use with the stick pushed hurls**
  - why: Whoever runs at a reeling foe has the stick pushed, so the throw becomes the normal press, and the heal the rare one just when he is low and running in for it. On a pad, use is L3 (the stick's own click) or d-pad right, which the thumb on the stick cannot reach. Even the autopilot had its stick pushed in 12 of 23 executions (measured). Held uses also arrive with B2, B3 and B4: the raise starts on a key that is merely down (`PTY_offer`), so a key still held from a finisher would start the next thing.
  - how: Tap and hold on one shared beat. The press starts the reach and grab (.17 s) for both. Let go by then, it finishes; still down, the foe goes overhead, the stick says where, and letting go throws. Nothing waits, as the rules of feel ask. Held uses start only on a fresh press made under their own prompt. G1's list of uses carries a rank: a foe to be had, a fallen friend, what he holds, an item, then the nearest use.
- **The order: which packages may be in flight together**
  - why: A2 stands on A1 (a foe that lies, a flat landing). A1, A2, A4, B1, B4's fingers and B5's packs all write in `updateFoes`, `animFoe`, `updateCorpses`, `exeKind` and the monster's record. The lip (`MKA_fallCheck` to `MKA_fall`, inside 46's block) is wanted by A2's boot, A4's totter and B4's fingers. B3's windlass and B4's pillar, cart and thread are drawn, then drawn again by A8. B4's lantern takes the left hand before A6 gives it an owner. In the worktrees today A5 is rewriting section 11c (`Action`, `_does`, `_slot`) under five packages that draw by it, and A3 and A4 both add `HOOKS.rows =` at the same line with different names in it.
  - how: First, alone: 11c's change, and one `HOOKS.rows` holding all the names. Then four lanes, one package of each at a time.
- Foes: A1, A2 (with all three uses of the lip), A4, B1, B5's packs.
- His hands: A3, A6 (with the lantern), A9, A10.
- Levels: A8's engine half, B2, B3, the rest of B4, B5's way down, then B7 alone.
- Yard and town: A5, A7, B6, A11, A12.
- **A4's table drawn as words of the rig's state on every foe, and A1's deaths the same way**
  - why: A word costs 2.2 to 2.9 times a plain pose: 78 to 102 microseconds a body against 35, where a held pose of `E.Humanoid.pose` costs 41 (measured). By that, 150 statused bodies on the screen are some 6 to 10 ms more in a 60 Hz frame, and twice that for staggered ones, which `animFoe` poses every step. The task note allows a tenth of a millisecond. Corpses, up to 160, are posed every step too.
  - how: Foes wear held poses; words are for the heroes and the dozen foes nearest them. While 11c is open, give `_slot` a short path for one whole-body entry that is fully in, with no copies of the joints. Work out what a foe wears on each copy from `m.st`, `stunT`, `reelT` and `air`, which the record already carries, and never write it into `m.rigState`. Budget: 1 ms with 150 on the screen.
- **B4: a bridge that falls plank after plank, and which bridges may**
  - why: `map.setFloor` repaints: 7 to 16 ms in the frame of each change on this desktop (ed-levels, section 11). A bridge that goes plank by plank stutters all the way he runs it, worse on a phone. And 'never one the way needs' fails with two of them: an islands level is a tree with one or two loops, so two cracked bridges on one loop each pass a trial alone and together cut the level in two.
  - how: Give a cracked bridge a floor tag of its own that every theme paints as the void from the start, with its planks as things drawn over it. A plank goes by changing its tag and calling `map.block`, which does not repaint. The trial takes all the cracked ones away at once and asks `MKB_reach` for the waystone and every room.
- **B1: how a foe takes hold of him**
  - why: Written as an action the monster starts, a hold skips everything a blow goes through: the wait for a roll already pressed (`netGraced`), mercy, the perfect dodge, a guard, versus' rules. On a poor network he is caught after he rolled. And 'never from off the screen' cannot be judged: the host does not know what another player's screen shows.
  - how: A hold is a hit that says so (`hold: 'hug'`). It goes through `dealDamage`, begins in `heroReact` where a knockdown does, is told as a third kind in the record that tells those (`NET_hu`), and starts part way through on his copy (`netInto`). Near means within 90 units in a clear line. One function ends it for every reason: foe slain or staggered, a friend's blow, his presses, 1.5 s, his death, the level or seat left. A4's shaking out of the ice reads the stick by the same function.
- **New monsters in the pools: A7's wolves and boar, B2's chest that bites**
  - why: An archetype without `noPack` joins `levelPool` and the Proving Grounds' waves (`proveExtras`). Every pack from its depth on is then dealt anew, in rounds, clips, moments and versus too (ed-tests, 3.5: every pack changes). Rule 5's switch does not reach that.
  - how: Set `noPack: true` and place them from the package's own stream, as the Wardens are. Wolves and boar wait for B7, where the depths are dealt anew anyway.

## Add

- **One owner of a foe's body: `foeAct(m, act)`, the hero's `startAction` for a monster, with `update`, `end`, a rig, and flags for no mind, no push, no gravity. Lying, held, thrown, hanging, ridden, resting and rising are acts.**
  - why: Today some ten fields shut each other out (`atk`, `sp`, `pat`, `stunT`, `air`, `exeBy`, `falling`, `st.stun`, `spawnT`, `dormant`). `m.rigState` has several writers, and whoever forgets to clear it leaves a body stuck. Six packages would each add a field and a branch. An execution holds its victim by a stun, so A4's stunned pose could show on a foe being slain. The record has no bit left: flags up to 1024 are taken and a boss's phase starts at 2048 (`netFoePack`). Move the phase up now and send the act as one number.
  - where: G1, before anything else
- **The show autopilot in the suites: a flag that sets `bot.show` in hub-sim, the census, the party sim and a soak, with each package adding its line beside `botKeg` and `botRope`.**
  - why: Rule 4 has the autopilot take nothing new except in a show, and the plain autopilot is the only player those suites have. They will pass without once playing a new move in a party, in versus, in a split or over a poor network.
  - where: G1 (98-hub.js, tools/hub-page.mjs, tools/ed-party-sim.mjs)
- **Two prints kept in the repository and compared by every pull request: 600 steps of the autopilot under `?moves=off` at depths 1 to 15 with each hero; and `hubFingerprint(false)` plus the things, for first visits of depths 1 to 15 and the mixes of 16 to 60.**
  - why: The inert check compares only until `MOV.applied` turns true. At depths 1, 2, 4, 8 and 12 it never did in 25 s of play. But the autopilot's first execution or blow of 200 came at step 436, 178, 313 and 201 of the test's 600 at depths 1, 2, 4 and 12 (measured, one seed). After A1 and A2 it compares nothing from there on and still says ok. And I found nothing that holds rule 5: the suites compare copies of one build, not this build with the last.
  - where: G1, once its mends are in (tools/ed-moves-test.mjs, tools/ed-scenes-test.mjs)
- **Actions that say what they are by flags (`slots`: a slot's press goes to it; `placed`: no leash, no correction), and a `levelEnd` that calls every `end()`.**
  - why: Lines in 98-net.js, 86, 24, 91, 93 and 96 know an action by its name, so each new carry, hold or ride must be added to them all, and every package edits the same lines. A level's exit drops `h.act` without its `end()` unless it is named `MOV_carry` or owns its place. A blade put away by `MOV_sheathe`, which A2, A8, A10, B1 and B2 will want, then stays gone in the next depth. A shared world already ends them (`netEnter`).
  - where: G1
- **One row a move for all three bodies: `def('moves', id, { key, state, codex, dan, ghost, gallery, stage })`, read by both rigs, `CHAR_STATES`, `MOV_ghost`, the gallery and the character test.**
  - why: Today a pose is written in seven places. Dan's weights are one statement in his constructor and Codex's are one list, so every A package edits those same lines and forgets a ghost code or a gallery row. The tests' reader puts the break-even at the fifth new move; many more than five are coming.
  - where: G1, before the first game half (parts 18, 21, 22, 24, 92)
- **M, a measuring step at the end of each wave: the round (`ed-hub-test --measure`), the eleven moments, versus (`--fair`), the shared world, the covers' seconds, and TUNING.md's tables.**
  - why: Rule 5 lets bodies move alike everywhere. Foes that lie down, finishers of another length, holds and a dazed boss therefore change what the round's ten minutes, the moments' heroes and versus' 54 to 46 rest on. Part G's moves had the moments measured again; no package here has that job. Done per package it would be repeated and stale by the next merge.
  - where: A package of its own after each wave, by one hand

## Drop

- **B3's terrace (the picture raised over flat rules)**
  - why: It needs a public hook in everything that projects a point, plus the mouse, the lights, the shadows and the visibility test, for a room or two where a man below still hits the man above. Nothing else in B3 needs the engine. An action that owns his place, on a statue's foot or a coffin, gives the plunge.
- **A5's wheel of feelings in the game**
  - why: No button is free on a pad or on touch, and rule 2 forbids a new one. Holding use is taken by B2, B3 and B4 in a depth, and by the second use at a shop in town. Codex and Dan have no `rig.play`. Keep it in the yard; in town, let use answer a wave beside someone who only talks.
- **A2's finisher up a Brute's back (its task note)**
  - why: It is the same foe, the same moment (reeling) and the same press as B1's mount. The ride is the better of the two: let it end in the kill.
- **For the first release, B1's husk clinch and the three holds its task note adds: the Webspinner's strand, the mire slime, the hands from the floor**
  - why: Each holder is another kind of body whose pose goes over the wire by another field (`rigState`, `bp`, `blobState`), times three heroes, times every way out. The Brute, the crawler and the Wyrm cover three kinds of holder. Add the others once those have been played.

## Risks, by package

- **G1**
  - what: Its mends change fights everywhere, under `?moves=off` too: a boss stands dazed, foes over the void die, an execution's victim keeps its mark. And 'one landing' folds three prices into one: a pad's crash is 1.4 hits and 12% of its life, the ice's 1.1 and 5%, the kick has its own share.
  - guard: Take the `?moves=off` print right after G1 and explain its difference from main in the pull request. One crash function that takes its caller's numbers, with a test that lands a husk in each of the three ways and finds main's damage and stun.
- **G2**
  - what: The yard calls every ground's step wherever he stands. Four more grounds with partners, a band, a crowd and beasts add many bodies to every frame, and every A package then writes in `YARD_SIGNS`, `YARD_SPOTS` and `HOWTO`.
  - guard: `bench.mjs --at playground --against` main's page in its pull request. A ground sleeps when he is far off, and keeps its signs, spots and how-tos in its own hooks.
- **A1**
  - what: A foe slain on the floor stands up to die: `updateCorpses` starts every death from standing (measured: a husk's head lies at 6, rises to 22 of its 24, and is down again after .7 s). And each copy of a shared world guesses the death, since `netFoeWhy` sends the throw and not the cause.
  - guard: Slay a lying foe by each cause: its head never rises above where it lay. hub-sim with the show bots: the same death on both copies.
- **A2**
  - what: Online, whatever is held shows on every other player's screen as a powder keg (`MOV_ghost` code 4, `MOV_paintHeld`). A foe in his own hands goes back to the host's records after one second (`HOLD` in hub-world.js), less than a finisher may last. A refused finisher is let go only if the action is named `execute` (`netMissed`).
  - guard: The record says in whose hands a foe is, and each copy puts it there. hub-sim with the show bots: within 3 units of the hands on every copy, and every refusal let go within half a second.
- **A3**
  - what: Online the host rolls him where his own copy vaulted, stepped or kicked off a wall. Only the direction of a dodge is told (`netDid(6)`), and the host reads it as a pushed stick, so 'stick let go' never arrives. After a wall kick he can be pulled back some 60 units.
  - guard: Code 6 carries which dodge it was and where it ends. hub-sim's bar for a client's own hero (40 units, p99), with show bots that use each one.
- **A4**
  - what: The frame time comes first (see the change on words). Then a stun that means two things at once: a status to show, and the way an execution keeps its victim still.
  - guard: A place of its own in `bench.mjs`: 150 statused foes on the screen against main's page, at `--rate 4`. And a strip of an execution on a stunned, burning, chilled foe.
- **A5**
  - what: It changes how every action eases, gives way and waits, while A1 to A4 and A6 judge their pictures on the old behaviour.
  - guard: `figure-same.mjs` with a row for each of their actions, run as each merges, and 11c merged before them.
- **A6**
  - what: The parry runs on the host's clock: a blow waits `netGrace` for a roll and nothing else, so a guard raised in time on his screen is late on the host's. And after the rig's step the flask, the wounded hand, the lantern and the shield all claim the left arm.
  - guard: `netGraces` also asks for a guard raised before the blow. `hub-sim --fair` with a bot that raises it as the swing shows: the client parries as often as the host's player. One function says who has the left arm.
- **A7**
  - what: The hound that comes along is seen by nobody else: `netAllyBorn` knows an echo and a broodling and answers null for the rest. The census lists things, mechanics and effects, not allies, so it will not say so.
  - guard: The census lists `ED.allies` by kind and fails on one that is not filed.
- **A8**
  - what: A rule written for the Mover's fixtures gives Emberdeep nothing, so each load is built twice and drifts. And a pillar, gate or table that falls in play can cut the way for a pack, a bot or a friend.
  - guard: Where a load follows a set path it is an `E.ACTIONS` entry with `at`, run by both bodies. G1's call for a changed floor asks whether the landing still reaches the waystone, and refuses if not.
- **A9**
  - what: An action over the void that is cut short by a freeze, a death, a refused hook or the level's end leaves him over nothing.
  - guard: The `lines` part of `ed-moves` for each new way: ten starts, each cut at every tenth of its length by each cause. He ends on open floor with his blade in his hand.
- **A10**
  - what: A fallen hero who crawls lies in two places. The correction refuses a fallen one (`netPut`), his step returns before it reads his stick, and online he rises by himself after three seconds. The friend kneels beside nothing.
  - guard: hub-sim: fell one, crawl him 60 units, raise him. He is within 6 units on every copy, and the raise takes.
- **A11**
  - what: Actions on `E.Platformer` add a clock and keys to the state that every side-view game reads, whether it asked for them or not.
  - guard: The moves suites' own 'off by default' case: with none of the options, a Platformer's `rigState` is main's to the letter.
- **A12**
  - what: The chest, the bow and 'walk the last steps' move out of the page into the engine underneath stations that other packages have built on by then. And the faults on its list (guard-like calls that answer true and do nothing on a seat, the belly crawl's blade, `take()` of a standing body) lie under everybody until the end.
  - guard: Mend the faults with G2. Do the move alone in its own pull request, with the whole of `ed-playground` run on it.
- **B1**
  - what: A rider is left on nothing: a boss's next phase clears `m.pat` and tells no one (35-bosses-core.js), and so does its death.
  - guard: A table test with no browser: every hold and ride against every ending (phase, either one's death, a freeze, the portal key, the level left, the seat left, time out). He is free within a step, on open floor, blade in hand, and the foe has its mind back.
- **B2**
  - what: After the town portal the level comes back without `levelStart` and with its level-scope listeners cleared. Anything that waits on one, such as a cursed room that opens when its pack is dead or an altar half lit, stays as it was for good.
  - guard: Leave by the portal and come back in each state of each kind, then finish it.
- **B3**
  - what: The doors shut with a friend outside. On one screen, once the two are apart past the screen's edge, the party's own rule puts him at player 1's side, through the gate. In a split he cannot reach whoever falls inside.
  - guard: A ring shuts only when every standing hero is inside, the waystone's own rule. ed-party-sim: parties of two to four sent into it still leave every depth from 1 to 6.
- **B4**
  - what: A foe at the lip is over a pit, so `MKA_fallCheck` takes it out of `ED.foes` in that step and the other copies hear that it fell. One that climbs back is a new foe to them, and its kill may be paid twice or not at all. (The bridges are in the changes.)
  - guard: Knock ten over, let five climb back, stamp on five: the same ten foes on every copy, each kill paid once. And `bench.mjs` at `--phone --rate 4` as a bridge falls, its longest frame against main's page.
- **B5**
  - what: The way in is known by its name, `dropin`, in the leash, the correction, the rise and the Wanderer's captured landing. An arrival under another name is leashed or corrected in mid-fall. And a theme's own landing makes a longer or shorter descent, in races and in the best times that are kept.
  - guard: The name stays. A case in `ed-hub-test`: from the first step on the waystone to the first free step below, no theme takes longer than main's, to the step.
- **B6**
  - what: The strongbox cannot come home the way the keg is carried: the portal key ends any action that does not own its place, and `levelEnd` sets what he carries down in the level he is leaving.
  - guard: With it in his arms, leave by the portal, the waystone, a fall, a rope and deep water. Afterwards there is exactly one box, where it should be, and in the save.
- **B7**
  - what: Every depth past 15 becomes another level (with one more mechanic, none of 45 keeps its mix). `PLANNED` moves under saves whose best times go by depth number. And three suites say 15 by hand and will not look at the new depths.
  - guard: The print of depths 16 to 60, before and after, in the pull request. The three suites read `PLAN`'s length. Best times past 15 are kept or cleared by a rule that is written down.
