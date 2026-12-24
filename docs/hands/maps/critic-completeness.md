# critic-completeness: a critic's reading of the plan (docs/HANDOFF-HANDS.md), 2026-12-22

Not complete, though the plan says it is. The reports score 158 entries at 6 or more, many of them twice, and Decided 1 claims all of the gap readers' are built. Fifteen entries are in no package's words:
- one 9: a move found and learnt (ed-town 9.4)
- five 7s: beasts by hand, foes that use their hands, sprint, a spell cast, chains and cages
- nine 6s

About as many more are there only by half. The rest is covered, and mostly read right.

Nobody opened these, and all five matter:
- the show (attract clips, moments, gallery, covers)
- sound and rumble
- the Proving Grounds and versus
- loot and the constellation as a home for new verbs
- what Codex and Dan can do that no person can

The 3D engine and the kits were not opened either; that hardly matters.

Two things spoil work already under way. The Wanderer wears captured clips over exactly what A1 draws. And B3 and B4 are built before the A8 and A10 moves they need.

Paths are in . A bare NN-name.js is in src/emberdeep/, 'engine' is engine/my-3d2dge.js. I read and searched only; I ran nothing of the game.

## Change

- **A1, A4, A5 and B5 on the Wanderer: his captured clips must go, or their work is not seen**
  - why: 96-hero-clips.js lays a whole-body clip over him when he dies (three of them, chosen by the killing blow), gets up after a revive, lands from a drop, sees a boss fall or gains a level. An upper-body clip covers him on a blow over 12 % of his life. The yard does the same when he is thrown down, gets up, lands hard or runs out of hearts (93-playground.js:3477-3478, 3695-3700). So on the main hero these stay hidden: A1's falls and deaths, A4's leaned-away hit, A5's joy, B5's landings. Neither the plan nor the builders' briefs say so; only engine-vs-playground 5.1 does, in half a line. It also makes 'dies one way' untrue of him.
  - how: In A1, film clip and new move side by side at real size, keep the better and delete the other: HCL_MOVES death, deathSink, deathBlown, rise, hitChest, hitHead; the yard's Death_B, LayToIdle, Land_Three_Point, Death01. A5 and B5 do the same for victory, levelUp and land. tools/ed-clips-test.mjs:99 pins Death01 and changes with them.
- **The order: A8 and A10 come after the packages that need them**
  - why: A8's Emberdeep is 'in the rooms and depths of B3 and B4', and both are built a wave earlier. B4's pillar across a gap, the Brood Mother hauled down on her thread and the gear walked round are A8's topple, haul and capstan. B3's cell with somebody in it needs A10's carried person. 'B4's first half' is defined nowhere.
  - how: Build A8's engine half right after the six now under way, and A10's carry with B3. Name B4's halves. First: the light (11), bridges and hanging foes (3), the blade driven in (2, 7, 8), the cart (8), the sluice (14), the gale (4). Second: the pillar (3), the thread (10), the gear (9) and the depths it does not name yet. Add one 'needs' line to every package.
- **Decided 1 and the references**
  - why: Decided 1's first sentence is false as the text stands. The reference numbers also mean two things. ed-levels 9 is an opening in A3 (the dive) and a section in B3 (height). B4's 12 and 13 and B7's 6 and 7 are sections, and opening 13 (chains and cages, 7) was lost in between. gaps-action 10 is the wall run in A9 and section 10 in B4. A2 cites gaps-action 26 among its throws, but it is a carry. B1 cites 24 (held from behind) and 27 (blades locked) and has no word of either. B4 builds ed-foes 9 and does not cite it.
  - how: Write 'opening 9' or 'section 9' everywhere. Leave 26 to A10. Give 24 and 27 a sentence and a station (the sentry; the partner's third blow), or strike them. Cite ed-foes 9 in B4. Name the trap lists once for all: ed-foes 3 and 16, ed-hero 2 and 10, ed-levels 11 and 14, ed-town 3.3, 6 and 8.3.
- **'What was found' misreads the reports in four places**
  - why: (1) There are eight reports, not nine: four on gaps and four on Emberdeep, in both copies of maps/. (2) '18 of 44 kills' is 18 of the 44 person-shaped foes among 88 killed, by the autopilot, which takes every execution it can; a person's rate is 'not measured'. (3) 'Every boss can be ridden, brought to its knees and thrown down with words the engine has today' is not what ed-foes 7 says. The Wyrm can only be pinned, Codex and Dan have no seat and must cling by `hang`, a stab over the seat does not show, and the leap on and the slow fall are new. (4) The side view has 'not one verb', yet it lifts, carries and throws.
  - how: Correct the four lines. The third one sets the size of B1.
- **B4, 'One thing to do in every depth', names nine depths of fifteen**
  - why: Depths 1, 5, 6, 12, 13 and 15 are not in it. Pieces of them lie in A3, A6, A9 and B1, and nobody is asked to check that each depth gets its one thing.
  - how: Put the fifteen rows of gaps-action section 10 and ed-foes section 13 into the plan, with a package against each:
- 1: a great cask rolled lit down the hall (A8)
- 5: a vent set off under a thrown body, then the King's shoulders (G1, B1)
- 6: the slide and the shield (A3, A6), and hands at a brazier against the chill (A4)
- 12: finishers quick enough to keep the streak, hands out of the floor (A2, B1)
- 13: the dive and the bars (A3, A9)
- 15: the falling gate held, the jaws (A8, B1)
- **A1's deaths and A4's words leave out parts of what they cite; both engine halves are being built now**
  - why: gaps-reactions 3 also has a storm kill (every string cut, a heap), a body blown away and one crushed. The plan drops all three, and storm is one of the game's elements. A4 cites gaps-life 6 (score 8) and gaps-reactions 26, but its twelve words have no wet, no heat and no hands warmed at a fire, which reads at once. `deafened` answers no status the game has, and its one use, the boss's roar that pins whoever is near (gaps-reactions 14), is not in A4's Emberdeep line.
  - how: A1: add a heap and a blown-away death. A4: add `wet` (shaken off, it puts out fire; until then storm finds him easier) and the kneel at a fire. In the Rime Deep a blue brazier struck with fire turns red and takes the chill off. The roar (36-bosses.js:747-755) deafens whoever stands near and does not roll.
- **Rule 5 keeps the new levels out of every clip and moment (`ED.staged`)**
  - why: The attract clips are staged scenes, and tools/package.mjs takes the game's covers from them. As written, what a visitor of 52in1 sees first can never hold a chest, a made room or a carried light.
  - how: Keep it off by default, and on where a scene's spec in 91-reel.js asks for it by name. Old clips and moments stay as they are; new ones can show the new things.
- **A12's 'small faults the readers found' names none**
  - why: The reports are never committed, so the list dies with this machine. Several of these faults are also needed long before A12.
  - how: List them in the plan, each with its package.
- A11: the side body flinches as it leaps off a cling (engine 10824, 10570); breakfall and gripSlip are switched on there and cannot be met.
- A6: a guard held on a seat works unseen (_gdFree, engine 16965, does not ask `seated`); a blow on a pole, a rope, a hip slide or afloat lands and is not seen.
- A9: the belly crawl lays the sword across his face.
- A10: take() lifts any Mover, while the card says a stunned one (API.md:367).
- B2: talkStep (90-scenes.js:459) eats a talk's choices, which an altar with three boons needs.
- A12: on a seat kneelAt, workAt and leanOn answer true and do nothing (engine 16784). The natural gait ignores `lift` and `swing`. The spin jump is named nowhere, and the side course's help leaves out four jumps. The page's own copies of engine moves (engine-vs-playground 3.3) can go. AI_GUIDE.md has no recipe for a farm, a life or a party game.
- **A5's 'wheel of feelings' needs a button, and rule 2 allows none**
  - why: ed-hero 6 found no free button on a pad and none on a phone. No report says how the wheel would open.
  - how: Interact held with no prompt up opens it (E, or d-pad right), and on a phone an entry in the menu bar. Or drop the wheel and let feelings come by themselves: a win, a friend raised, a boss down.

## Add

- **Beasts by hand: the bloater kicked like a ball, a crawler flipped on its back, a burrower hauled out of its hole, a slime thrown, a bat swatted**
  - why: Matters most of what is missing in the fights (ed-foes opening 13, score 7). By spawn weight about half of all foes have no person's body, and two in three in depths 7, 10 and 11. Executions and the reel ask for an E.Humanoid (23-executions.js:21, 50), and A1's falls and A4's words are planned for person-shaped bodies. So those three depths would play much as they do today, and the plan never says so.
  - where: B1. The bloater first: lift the brake that kills every shove while it swells (31-monsters.js:862).
- **Foes that use their hands: a Brute with nobody in reach throws a husk or a keg at him; a bonethrower's javelins stick in the wall and can be pulled out**
  - why: Matters (ed-foes opening 14, score 7). It uses A2's heave and tumble at size 1.5, so hardly any new pose, and seeing it done is how a player learns he can do it.
  - where: A2, its Emberdeep half
- **The arts: a tome in a made room, the reading of it, a saved list, the gate in PRG_canRank (28-progression.js:1002) and in the autopilot's list (93-autopilot.js:83), and the list of which moves are arts**
  - why: The highest score without a home (ed-town 9.4, 9). A6 says 'an art to be found and slotted' and A9 'the hook as an art', and nobody builds the finding. The last new skill comes at level 13, so this is growth whose reward is an animation. Candidates: guard, shoulder charge, shield ride, hook, the flat of the blade that sends a keg flying. Codex and Dan need one each; their six slots are full from the start.
  - where: B3, with A6's guard as its first customer
- **The new verbs in loot and the constellation: triggers for a finish, a throw and a parry; four or five powers (a hurled foe bursts; a finisher at a wall gives the roll back); one keystone**
  - why: Matters, and no report asked. 28, 40, 41 and 42 are 500 KB and were opened only for what they touch. The ten triggers of composed powers (40-loot-core.js:766-789) hold no finish, throw, parry or opened lid. BUS 'execute' is heard by the network code alone (98-net.js:665). The owner asked for depth in the mechanics, and in the endless game a move becomes a build here.
  - where: A package of its own (B8), beside B6
- **Codex's and Dan's own moves: for each a finisher, a dodge step, a way up off the floor and a win that are his alone**
  - why: Matters: they are two heroes of three. All four gap reports say their bodies were not looked at, and rule 3 gives them stand-ins. Both have words made for it that cost no new pose: Codex quill, seal, folio, revision, orbit, finale (21-codex.js:165); Dan coil, pounce, impale, hatch, roar, burst (22-char-dan.js:58-73). ed-foes 5.5 has the first two finishers: the book that shuts on the foe and gains a page, and the pounce with both scythes. In the yard 'what is asked of a person's hands is the Wanderer's alone', so the four new grounds would give the other two almost nothing.
  - where: A2, A3 and B1, one named line in each; the ring in the yard
- **The show: new clips appended in 91-reel.js with a botStep each (a throw into the pack, a finisher at a wall, the King climbed, the light carried, a hoard opened), one or two moments, and every finisher, hold and ride in the Gallery's MOVES reel, which has eight entries today**
  - why: Matters for 52in1. Rule 4 lets the autopilot take new things only 'in a show', and nobody builds the show. The Gallery is also the one place to look at the animations that are Emberdeep's alone, which the owner named.
  - where: A package of its own after the second wave; the covers chosen again at the release
- **One list of shared sounds (a body on stone, wood bursting, a lid, a chain and a crank, two blades, a breath held and let go) and one set of BUS events (seized, freed, hurled, crashed, parried, opened) for 97-rumble.js, the tips and the loot to hear**
  - why: Matters for 'meaningful and cool'. The plan says nothing of a sound effect, and no report mentions rumble. `thud`, `crack` and `bump` stand in for some ninety calls today. A pad feels seven events and the screen's shake, so a grip wearing out, a boss bucking or a windlass would not be felt. Six builders side by side will each invent their own noises.
  - where: G1, now
- **The Proving Grounds and versus named in rule 4, with what each verb does there**
  - why: Matters: versus is played there, and one line in the reports mentions the place. `levelStart` never fires there (only 90-scenes.js:523 emits it), and MOV_heroStep offers nothing unless the mode is 'level' (24-moves.js:1192), so whatever hangs on those two is missing. Yet it has pillars, low walls and a person-shaped boss every tenth wave, so finishers, throws, the vault and the ride belong there. In versus nobody is knocked flat and no hold outlasts vsHold (87-versus.js:79, 87), so A1's falls and B1's holds stay off between rivals. A6's guard is the main thing versus gains.
  - where: G1 (uses and thrown bodies also run in 'proving') and rule 4
- **How the yard's hero readies a thing: fists take the one empty quick slot; everything else lies on a rack at its station and is his until he readies another, as the range's ball is; the gestures get a second wheel page, by touch too**
  - why: Matters now. He has one thing ready of two, one empty slot (93-playground.js:748) and a wheel of eleven gestures. A3 brings fists, A5 four instruments and a dozen gestures, A6 a shield, a second blade and a long gun, A7 seven tools, A9 a hook, A12 a bat. Built side by side, each will take the same slot.
  - where: G2, before the first yard half
- **Three more 7s without a package: a staff and a spell; sprint and what comes out of it; chains swung on and cages cut down on a pack**
  - why: Spell (engine-vs-playground 5.7): the findings name it and nobody builds it, though pose `cast`, E.MOVES.cast and the staff exist, so it is a station. Sprint (ed-hero F): the hip slide that trips a line and the flying kick come out of it, and Emberdeep's hero has no sprint; it must be off for bots. Chains and cages (ed-levels opening 13): the chains already hang in three themes as scenery.
  - where: Spell: A6's range. Sprint: A3. Chains and cages: B3, with A9's bar
- **The 6s without a word, each given a home or struck by name**
  - why: Small, but Decided 1 promises them.
- Appearing and vanishing (gaps-reactions 20): Blink, the Echo, bosses that teleport, the return in versus.
- A raft poled, a canoe, a wheel stood at (gaps-life 20): the yard's raft.
- A knocked-out body dragged off (engine-vs-playground 5.9), with ed-foes 17's Warden hidden and his bell rung.
- A burning brand taken from any brazier (ed-hero I): the same hand as the carried lantern.
- The sword put away in town, a training post, fishing in the dark (ed-town 9.12).
  - where: In that order: B5, A8, A10, B4 beside the light, B6
- **The missing halves of what the packages cite**
  - why: Each scored 6 to 9, and only its easier half reached the text.
- B1: a boss's parts broken (shield, staff, arm, crown: gone, that pattern is gone) and an end of its own for each (ed-foes 5).
- A2: finishers by weapon and by foe, not by place alone (ed-foes 4).
- B4: hands that climb over the bridge's edge (ed-foes 9).
- A3: the war cry, Meteor and the bosses' roars are a crouch and a cheer today (27-skills-spells.js:468-473, 852-857) and should wear the burst A3 builds.
- A3: up on a statue's foot and down in a plunge (ed-levels opening 11).
- A5: a line of lamp oil lit by one bolt (gaps-life 8).
- A8: a table flipped for cover (gaps-action 21).
- A12 has no Emberdeep line at all: a bone, a flask or a keg caught in the air and thrown back (gaps-life 12, 'the parry's cousin').
  - where: The packages named
- **A closing check for the owner's first question: every name in E.ACTIONS, E.REACTIONS, E.MOVES, E.FIXTURES and E.GESTURES has a station, a wheel entry or a written reason**
  - why: He asked to 'make sure' nothing is missing for the playground, and nothing in the plan proves it at the end. By today's text cast, offer, accept, faceTo and jolt would still be shown nowhere but on the bench or not at all. The script exists: enginemap.mjs in evp/.
  - where: A12, as a part of tools/ed-playground-test.mjs
- **One line in Decided: the 3D engine and the kits get nothing of their own**
  - why: No report opened them, and it matters little. The 3D engine draws E.Humanoid from rig.J (engine/my-3d2dge-3d.js:1408), so new poses reach it for nothing, while a shield, a tool or a skin drawn in 2D does not. The 2D shooter's people are portraits. Saying so stops a builder from guessing; tools/kit3d-test.mjs stays green.
  - where: Decided

## Drop

- **A12: work at a wall and at a desk, and walks with a mood**
  - why: Both score 5 (gaps-life 22 and 23; the walk gets 2 in engine-vs-playground). The plan's own line is 6, and fifteen entries above it have no place. Put them last, or leave them out.
- **B1's own engine work on 'a stab from it' (a blow from a seat)**
  - why: A6 builds the same thing for the saddle (gaps-action 6), and ed-foes 7.3 wants it as one small upper-body entry over the seat. One builder makes it, in A6, and B1 uses it.

## Risks, by package

- **The suites stay green while the new deaths and falls are hidden under the Wanderer's clips**
  - package: A1, A5, B5
  - guard: A case that kills each hero by each element and reads rig.mocapW: it must be 0 while the new word is on. Plus the film, looked at.
- **Blows ignore height. eachEnemy measures on the ground alone (10-combat.js:28-34), so a hero on the King's shoulders is struck by the King's own ground blows and by every husk below. ed-foes 7.3 lists eight needs of a ride and not this one, and G1 mends only the push**
  - package: B1, and A3's leap over heads and A9's bars
  - guard: A case in tools/hands: a hero held 40 up among ten husks through a slam takes only what the design says may reach him
- **'Through the pack' herds it instead. A roll shoves every foe ahead of it (67 to 70 of 74 units, measured: ed-hero trap 3), so the ice slide, the dash that strikes and the shoulder charge would end in front of the pack**
  - package: A3
  - guard: Five husks in a line: he comes out beyond the fifth, and each was struck once
- **A player who runs up to a reeling foe is already pushing the stick, so E would hurl nearly every time and the heal would go only to whoever stops. ed-foes left this untried, by hand and on a phone**
  - package: A2
  - guard: Count, in recorded sessions, the presses on a reeling foe with the stick already pushed. If they are many, the throw asks for a push begun after the press
- **The shocked body flickers between two poses twelve times a second, on a whole pack at once. gaps-reactions flags it for players sensitive to flashing; the plan does not**
  - package: A4
  - guard: With game.reduceMotion on, one held pose; a case in A4's own test
- **Stunned and airborne foes are posed every step, not every other (animFoe, 30-monsters-core.js:348-353). Nobody measured a crowd of lying, thrown or ailing foes, and the frame was only just made a quarter lighter (#523)**
  - package: A1, A2, A4
  - guard: tools/bench.mjs --against main's page with sixty foes floored and shocked, and a ceiling written in the plan
- **An art or a new trigger re-deals what seeded heroes learn and wear: the trial heroes of versus, 52in1's and the clips' (ed-hero 8 measured it for one more skill; cxRoll picks from the list of triggers)**
  - package: The arts in B3, and the loot package
  - guard: noAuto on every art, new triggers kept out of seeded kits, and newskill.mjs (in m2/hero/) kept as a case: the trial heroes are the same before and after
