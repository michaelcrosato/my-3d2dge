# critic-player: a critic's reading of the plan (docs/HANDOFF-HANDS.md), 2026-12-22

Build the throw, the falls, the roll that answers the room, trunks that open, the leap down and the Brute. Put them into the first two depths, let people play that, then build the rest. The plan is right about the hands and wrong about when they are met.

WHO PLAYS. 52in1's studio counts 83 plays and 402 minutes, 4.8 minutes a play, and no game night yet. Only nine of the 22 packages (A1 to A4, B2 to B5, B9) have much at depths 1 to 3.

THE FIRST TEN MINUTES, built as written. (Clock: three autopilot runs on the levels every newcomer gets. A person takes two or three times as long, my guess.)
- Before the first blow: town, a card, two notices, a walk to the stone, a panel with one row. A delay.
- Depth 1 (80 s). The first foes are six slimes. The first finisher comes at 7 to 8 s and is a thrill. Then come 10 to 13 a minute at 1.2 to 1.6 s each, about a quarter of all play: soon a delay. The throw is a real decision: at 57 to 91% of executions, three foes together or a live keg stood within reach of one. Rolling over a low wall or off a tall one is a thrill that needs no lesson. A trunk he must kneel at is a chore. Six one-time tips come in the first 16 to 34 s, and a person gets two more. Nobody reads them.
- Depth 2 (to 2:35). The blade driven into the circle is a good decision: stay in it or spend it. Most visits end about here.
- Depth 3 (to 3:00). A bridge falling under a pack is a thrill, if he meets one. Stamping on fingers is a chore.
- Depths 4 and 5. The first Brute, then the King, who fell at a median of 9:04. A ten-minute player rides neither.

AN EVENING OF THIRTY DEPTHS. Several hundred finishers, a throw whenever he wants, a Brute possible in 19 depths, six bosses and thirty descents carry it. Each depth's own verb returns in about three depths of thirty; the cart and the Brood Mother's thread come in one. After level 13, when the last skill opens, the arts (A6) are what is new.

CALL A FRIEND OVER.
1. He picks a husk up and throws it into its own pack among the kegs. Missing: a first level that offers it.
2. He rides a giant whose fists go through its own pack. Missing: a giant before minute five.
3. A bridge drops with ten foes on it while he runs the last planks. Missing: half of depth 3's levels have no bridge that may fall.

WHAT WOULD ANNOY, worst first: a husk that grabs him in the first minute; a use button that does something he did not mean; finishers that eat a quarter of the evening; a foe he knocked into the dark climbing back; kneeling at lids; slow walks with something in his arms; a barrel that was a bomb.

Same tricks twice: see drop. The staging of depths 1 and 2: first item of add.

The plan's text is behind its own specs in places (Decided 4), so I judged both. No person has played any of this, and I saw stills only, nothing on a phone; what is fun is my judgement. My scripts and pictures are in player-review/. The repository is unchanged.

## Change

- **First visits of depths 1 and 2: choose the levels, do not draw them**
  - why: Outside a round the seed is depth and visit alone (50-levels-core.js:33), so every newcomer gets the same level (checked on two page loads). It is a poor stage for this plan. The first foes are six slimes, there is no husk on the way before the waystone's room, the guard is a rare slime, 48% of the foes have a person's body, and the way is 63 cells.
  - how: In levelScene.enter (90-scenes.js:512), only when visit is 1 and neither ED.round nor ED.staged, build another visit's level, as clips already do (91-reel.js:338). Depth 1 takes visit 89 (seed 1444037579): 40 cells, 65 of 77 foes with a person's body, nobody sees him land, a trunk three cells away. Depth 2 takes visit 147 (seed 715281530): the first circle lies on the way with eight skeletons at it, and the waystone's room has four pillars. I looked at both at game size. recipe() is not touched, so clips, moments and rounds stay as they are.
- **New game falls straight into depth 1, and the leap down (B5) moves to the first wave**
  - why: Town is the wrong first half minute for a five-minute visit: seven people, shops, nothing to spend. The descent is met by everybody at every depth, yet it stands in the third wave.
  - how: startGame(true) (90-scenes.js:187) goes to the depth with B5's fall. The town's card and notices wait for his first homecoming, when he has gold and a find in hand. Two suites press the old NEW GAME (tools/replay-test.mjs part 10, tools/ed-controls-test.mjs:619). Keep the whole way down at today's 2.8 s from the stone to his hands (measured). B5's 'under a second longer' would be paid thirty times an evening.
- **Finishers: short by rule, long by merit (A2)**
  - why: On the autopilot today's finisher takes 1.2 to 1.6 s of real time, 21 to 26% of the first four minutes and 42% on one level. Ten of them at 1.0 to 1.3 s keep that price. Variety does not cure length.
  - how: The plain ones are over in .6 s with no slow motion. Full length is only for an elite, the last of a pack, the first of its kind in a depth, or when the place is used (wall, edge, keg). From the strike on, a roll, the stick or the next attack cuts it. Bar: over 75 s at depths 1, 2 and 4, the share of time inside 'execute' is at most half of today's (press.mjs measures it).
- **One rule for the use button, and it keeps quiet in a fight (plan rule 2, G1, A2, Decided 4, B4)**
  - why: The plan still says 'with the stick pushed', the A2 spec says tap and hold, and B4's lantern and cart say the stick again. The stick would throw by accident: even the autopilot is moving at 45 to 59% of its executions, and a person runs up to a foe. Some twenty uses will also share one button. On three of four levels a keg, brazier, trunk or altar stood within the same press at 18 to 23% of executions, so when a reel ends a moment early he lifts a keg or kneels.
  - how: Everywhere: a tap does it, a hold takes it in hand, letting go throws it, at the cursor with a mouse (MOV_aim, 24-moves.js:502). In G1's list, while a foe that knows of him is within about 90 units, offer only bodies, kegs and ways out, never a lid, altar, brand, wheel or pillar. For .4 s after a reeling foe slips out of reach, the press does nothing else.
- **Trunks: a blow opens them, and no held lid until packs rest (B2 together with B5's part 3)**
  - why: 'Quiet or loud' is no choice today. I walked him to 39 trunks with foes in the room: 94% of those foes knew of him when he arrived, and he reached 2 trunks unseen. So the second on his knees is a chore. The two levels chosen above also draw 7 and 14 trunks; if one to three open, the others teach him that trunks are dead.
  - how: Any blow opens a plain trunk at once, and a tap kicks it open in .3 s. The held, quiet lid exists only in a room that sleeps, so build it with the packs at rest. Every drawn trunk that holds no prize bursts like a crate.
- **The edge (B4b): a fall stays won, and every bridge can drop**
  - why: A foe knocked into the dark is depth 3's best moment, and it is free. 'Climbs back in four seconds unless stamped on' makes an errand of it. And letting only spare bridges fall means none at all in 21 of 40 levels of depth 3 (1.9 of 6.1 bridges a level could go).
  - how: The foe hangs two seconds, screaming, and falls by itself; a stamp before that pays extra. Only an elite climbs back. Hands coming up over the rim stay, since those are new foes. A bridge the way needs is two cells wide on the islands: let one lane of it drop with whoever is on it. On the first visit one bridge that may fall lies on the straight way. Crack that one, and let it creak and shed dust under him first.
- **B7: put the new layouts where people walk, not after depth 15**
  - why: Seven of the fifteen planned depths share one layout, halls (1, 2, 4, 8, 9, 12, 14). Almost nobody will see five depths after the fifteenth, and they re-deal every composed depth, where each element comes back only about three times in thirty anyway.
  - how: The causeway goes to the gale (4), the rail loop to the mine (8), the locks to the flood (14). Register them with bossOnly so no composed depth changes, and use them only outside rounds and staged scenes so clips and moments stay. The cart is then the way through a depth instead of a thing beside it.
- **The order, and a release before the end**
  - why: The first wave holds A5, which in Emberdeep is the town, and B4a's lantern and sluice, which belong to depths 11 and 14. The plan has one release, after all 22 packages.
  - how: First wave: G1, A1, A2, A3, the slime of B9, B2 and B5 as changed here, the Brute of B1, B4b (from B4a only the blade in the circle), and one vault of B3 (the cracked wall). Then a candidate for 52in1 with new covers (B10's part 4), asking the owner's word. Everything else comes after, judged by what people then do.

## Add

- **The opening: the first two depths written beat by beat. DEPTH 1 (visit 89): he falls in with nobody near, and a trunk three cells off stands ajar and lit, so the first blow pays. Six husks wait about a low wall (cells 40..46 x 23..30): his roll goes over it, and the first husk sinks to its knees. The next room (37..43 x 11..17) has eight kegs, a second pack and a cracked wall with light behind it; the kegs lean against the wall, so the first fight there blows it open. The waystone (27,11) stands in a ring of some twenty skeletons and bone throwers with five kegs among them: pick one up and throw it in. Then the leap. DEPTH 2 (visit 147): the first circle on the way (33,20) has eight skeletons: fight in it, or drive the blade in and spend it. In the pillared room at the waystone (8,35) a Brute takes the rare's place, with the rare's life. He throws one of his own at the hero, charges, and a pillar dazes him 1.4 s (in the game today, 31-monsters.js:461). Use, and the hero is on his shoulders, going through his pack. DEPTH 3: the bridge on the straight way is the cracked one. Nothing else of the plan enters depths 1 and 2: no altar, mimic, windlass, brand or clinch.**
  - why: At 4.8 minutes a play these are the only depths most people see. A Brute comes at depth 4 at the earliest today. Staged like this, the throw and the ride both come before minute five (my guess for a person), and the Brute teaches the King.
  - where: B3, as its first job (needs G1, A2, B2, B5 and the Brute of B1)
- **One wordless sign for each new thing, and no new tip in depths 1 and 2. A foe to be had: on its knees, the key drawn over its head instead of a line at the bottom. A throw: the ring on the floor that kegs already have (24-moves.js:1228), and whatever would answer lights up. A trunk: ajar and lit. A cracked wall: light through the crack. A bridge: it creaks under him alone before it drops under ten. The blade in the circle: a slot in its middle that glows once three foes are inside. The giant: he turns his back. And foes do it first: the Brute throws a body before the hero climbs him.**
  - why: Six one-time tips already come in the first 16 to 34 s, two more for a person, on top of the cards. The builders' brief lets every package add one more.
  - where: GAME-HALF.md as a rule for every package; first used in A2
- **The first vault's prize is an art, put straight into the empty third slot: the shoulder charge**
  - why: The Wanderer starts with two skills and four empty slots. A sword with better numbers is forgotten, but a new way to move is tried on the next foe. It also tells him from minute two what every later vault may hold.
  - where: A6 (its arts) with B3's cracked-wall vault; it needs only A3's picture. Not in rounds
- **Throw your friend: hold use beside a standing friend and he goes up over your head; let go and he flies where you aim, landing as if off a launch pad. Any press of his lets him down**
  - why: A pad can join in the middle of play (85-join.js:9), so a friend who is called over is in within seconds, and the first thing two people do is grab each other. The plan offers them a high five and a windlass. After A2 it is one more body in the same hands, and the crash exists (47-mechanics-b.js:671).
  - where: A10, right after A2; off in versus at first

## Drop

- **The husk's clinch from depth 1, and most of B1's seven holds**
  - why: Held until you shake free is one trick in seven dresses: husk, hug, crawler, strand, mire slime, hands from the floor, jaws. The husk has the highest spawn weight at depth 1, is met before the player has learned to roll, and takes his hands away in the first minute. Keep the Brute's hug, the Wyrm's jaws, and the crawler on his back, which leaves him his legs and dies under a roll.
- **The great cask, the empty cart shoved off, and the shoulder held against a pillar (B4b, B4c)**
  - why: All three send a weight through a pack. The thrown keg and the thrown body do that already, aimed and without a wait, and depth 1 has 36 kegs. Keep the cart he rides, and the pillar as bait that a charging Brute or boss brings down.
- **The strongbox carried home (B6, part 2)**
  - why: T opens a portal anywhere in .9 s (90-scenes.js:36), so 'carry it home' is two steps, and 'deeper' is a walk without skills or roll. The lost delver (A10) and the lantern give a reason to carry something; keep those.
- **The barrow whose lid wakes the others, and the windlass's noise that calls the room (B3)**
  - why: Open it and a pack comes: the cursed trunk does that small, and the ring with shut doors does it big. Keep those two. The windlass calls a room that is already awake (94%, measured), so either it brings new foes or it needs no alarm.
- **In Emberdeep: ore, loose earth, half a map and the blade in a stone (A7)**
  - why: Standing still for a shard is an errand in a hack and slash. The yard can have every stroke, which answers the owner's first question. Keep the hound, the pack's banner and the cat.
- **His head turning to what is hidden, and the fire's slow mend (B2, parts 4 and 6)**
  - why: The hero is about forty pixels tall and often seen from behind in the dark, so nobody will notice the head. The map's dot does that job, and later the hound, which growls. Nobody waits at a fire while a portal home fills life and flasks: let the fire fill him in a second, once, or leave it as scenery.

## Risks, by package

- **Barrels that pay and barrels that kill look the same. The powder keg and the harmless barrel are one sprite in nearly one brown (45-mechanics-core.js:70, 50-levels-core.js:240), and the crypt's scenery has a harmless keg of its own (53-scenes.js:56). On visit 89 of depth 1, ten of twelve harmless barrels stand within 60 units of a real keg.**
  - package: B2
  - guard: On a powder depth, barrels and scenery kegs are not among what breaks, or the real keg gets a mark that reads in grey at game size (a red band, a smoking stub of fuse). One picture with both side by side.
- **The best second happens where nobody can see it. At depth 1's waystone about twenty foes stand round him in a picture of 429 by 241 pixels. A lifted body, its landing ring and the finisher can vanish in that.**
  - package: A2, B1
  - guard: Film every finisher, the throw and the ride there (depth 1, visit 89, cells 21..32 x 6..15) at 1280 x 720 and 390 x 844, never in an empty hall. The crowd is pushed back or dimmed for the length of the move.
- **The throw fizzles. The flight it is to be built on strikes three foes at most and loses 28% of its speed on each (26-skills-melee.js:493 and 515), and nothing says that what was thrown stays down.**
  - package: G1, A2
  - guard: A test in tools/hands: seven husks in two rows 70 units away, one thrown at them, six or more on the floor. A foe thrown at a quarter of its life is dead where it lands, its loot there.
- **Things get built and are never met, because they wait for scenery. In six visits each, altars were drawn at depths 1, 2, 11 and 12 and in some composed levels, and never from 3 to 10. The mine with its rails comes once in thirty depths.**
  - package: B2, B4b
  - guard: A census over the first visits of depths 1 to 30: for each new thing, in how many depths it stands within ten cells of the way. Under five, place it by hand or write down why not. Seeds: evening.mjs and alt2.mjs in my folder.
- **The autopilot hides what a person meets. It takes each execution the moment it is offered, is never offered a keg, and is shown neither the keg's tip nor the finisher's.**
  - package: G1, A2, B2
  - guard: A scripted player who walks up and presses as the prompt shows, in full fights at depths 1 and 2. Presses that did something other than the prompt said: none. One-time tips on the autopilot over the first two depths: no more than today's seven.
- **The chosen first levels leak into rounds, clips or moments, or a later change to the halls layout quietly turns them into other levels.**
  - package: B3 (the opening)
  - guard: A test that recipe(1, 1) and recipe(2, 1) still give seeds 1545632682 and 1362833130, that a first visit outside a round builds 1444037579 and 715281530, and that the staged rooms, trunk, low wall, circle and pillars stand where the script needs them. ed-reel and the round's fingerprint unchanged.
