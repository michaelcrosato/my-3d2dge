# Tuning Emberdeep: Settings' tuning pages

**Balance is the players'** (D254): they set the game to themselves here, and nothing is tuned for fairness or difficulty from this repository unless the
owner asks. What was measured below (Together, Versus, A shared world, Moments) is a record, not a goal to hold.

Open **Settings** from the title or the pause menu (Esc). It is one window for everything the game can change, its pages listed down the side, some of them in tabs:

- **Game**: Graphics (the view, the camera's zoom and turn, full screen, pixel size, the screen filter, frame rate, lighting, outlines, particles, screen shake, the automatic quality), Sound, Interface (damage numbers,
  health bars, loot labels, the HUD, the tips), Controls.
- **Playtest**: Difficulty (the quick 0.25× to 4× multipliers) and **Tools**. Tools act on the hero you play, and he saves as usual: the whole game is a test bench. You can:
  - spawn any monster or boss
  - add a bot (up to three), to see the game as a party plays it, and send them away
  - jump to any depth, the town, the Proving Grounds or the Gallery
  - grant points and gold, unlock every skill, make items
  - turn on invulnerability, unlimited resources, no cooldowns, frozen AI, pause and step frame by frame, slow or fast time (the switches last until you reload, and the screen names the ones in force)
  - record a session for a bug report
- **Tuning**: the game's rule numbers, a page per part of the game (below).
- **Help**: every key as bound now, a "Where is it?" list whose questions each jump straight to the right setting, and the build you are playing.

- **Hero, Combat, Monsters, Bosses, Loot & gold, Progression, Physics & world, Skills**: a tab of Tuning for each part of the game. Each one:
  - opens with a short description of what that part does, its inspectors, and Simple or Advanced
  - lists its settings in groups, and each setting says:
    - what it changes, in plain words
    - its default and range
    - the source file that reads it
  - ends with resets, for this part and for everything
- **Simple / Advanced**: Simple shows the settings that change the game the most, plus any you have changed. Advanced shows every setting.
- **Find** (or the / key): searches every page at once, Graphics to Tuning. It also finds monsters, bosses, items and skills by name, and opens them in their inspector.
- **Inspectors** (in Monsters, Bosses, Loot and Skills): pick one part and change any number in its definition. For example:
  - a husk's life
  - a skeleton's second swing wind-up
  - a boss's rest between attacks in phase 2
  - a sword's damage range
  - an affix's roll range
  - a skill's cooldown, ember cost or damage

  Each field is explained, and Delete (□ on a controller) puts it back.
- **Copy** and **Paste** (under All of the tuning, at the end of every tab) move every change you made as a block of JSON. Paste it back later, share it, or give it to Claude and ask to "make these the new defaults".

Changes take effect at once and are saved in this browser (`ed:tune` for the settings, `ed:tune:ovr` for inspector edits) until you reset them.
While anything differs from the shipped game, a small **TUNED** marker shows at the top of the screen.
The Difficulty page (0.25× to 4×) is separate, and still the quickest way to make playtesting easier or harder.

**When changes apply**
- **At once:** hero stats, combat rules, gravity and the AI.
- **From the next spawn:** inspector edits to monster life, damage and size. In Tools, use **Clear enemies** and then **Spawn**, or the inspector's own **Spawn one to test** button.
- **From the next level:** pack counts per room.

## Where do I change…?

| I want to… | Go to | In the code |
|---|---|---|
| Make monsters more or less aggressive | Monsters → Aggression: sight range, attackers at once, gap between attacks, wind-up | `30-monsters-core.js` (`AI`) |
| Change one monster (life, speed, damage, an attack's timing) | Monsters → Monster inspector | its `def('archetypes', …)` in `30-monsters-core.js`, `31-monsters.js` or `33-beasts.js` |
| Change how one monster moves or decides | *Code:* ask Claude | its AI is `def('ai', …)` next to the archetype |
| Gravity, how things fall | Physics & world → Gravity | `10-combat.js`, `20-hero.js`, `30-monsters-core.js`, `40-loot-core.js` |
| How an item works (damage, armor, rolls, rarity) | Loot → Item base / Item affix inspectors | `40-loot-core.js`, `41-loot.js` |
| A legendary power or unique's effect | *Code:* ask Claude | `def('powers', …)` / `def('uniques', …)` in `40-loot-core.js`, `41-loot.js` |
| More or better loot | Loot → Drops, Rarity luck | `40-loot-core.js` (the kill drop listener, `rollRarity`) |
| More chests, altars, what a barrel holds | Loot → Treasure | `54-treasure.js` (its placers, `TRS_KINDS`, `TRS_pay`), `54b-altars.js` (`TRS_BOONS`) |
| Dodge distance, speed or recharge | Hero → Dodge roll | `18-characters.js`, `20-hero.js` |
| What a dodge becomes (a step back, a slide along ice), a riposte, up off the floor swinging, a dive, a sprint | Hero → Step and blade | `24b-step-and-blade.js` |
| How heavy a knockdown feels (the hop, the mercy after it) | Hero → Moves: Knockdown hop; Getting hit: Mercy invulnerability | `24-moves.js` (`MOV_hop`, `MOV_mercy`), `20-hero.js` (`knockDown`) |
| How the hero's moves feel (carrying a keg, throwing it, swimming) | Hero → Moves: Carrying speed, Keg throw range, Swimming speed | `24-moves.js` |
| When a foe goes to its knees, for how long, what finishing it gives | Combat → Executions: Execution threshold, Reeling time, Time to read the key, Execution heal, Shattering threshold | `23-executions.js` |
| Lifting a foe and throwing it (how far, how long, how fast you walk) | Combat → Throws: Foe throw range, Grip on a foe, Speed with a foe held up | `23b-throw.js` |
| A brute's arms, and its back (how long it squeezes, what the slam costs, how you ride it) | Combat → Holds and rides | `34a-holds.js` (its row for the Brute: `def('holds', 'hug')`, `def('mounts', 'brute')`) |
| What the void costs (hanging at a lip, letting go of it, a rope's rest, a zip line's speed) | Hero → Moves: Hang before climbing, Letting go of a ledge, Rope rest, Zip line top speed | `24-moves.js` (`MOV_hang`, `MOV_swing`, `MOV_ride`) |
| The deep gets too hard or too easy | Monsters → Life and Damage growth per depth, against Loot → Item power growth | `00-core.js` (`SCALE`) |
| Boss life, damage, tempo, phases | Bosses, plus the Boss inspector | `35-bosses-core.js`, `36-bosses.js` |
| When a boss is spent and can be climbed, what bringing it down gives, its last blow | Bosses → Brought down | `35a-boss-rides.js` (`BRD_K`, `BRD_T`), a boss's own row in `35b-giants.js` |
| Crawlers that end on your back | Monsters → Crawlers | `35a-boss-rides.js` (`BRD_CLING`) |
| A skill's damage, cost or cooldown | Skills → Skill inspector | `25`–`29-*.js` |
| How fast you level | Progression | `00-core.js` (`SCALE.xpNeed`), `20-hero.js` (`gainXp`) |
| The optional roads through Might, Grace and Fortune | Progression → Might stars, Grace stars and Fortune stars | `28g-stars.js` |
| How hits feel (freeze, shake, knockback) | Physics & world → Feel, Combat → Knockback | `10-combat.js` |
| What a blade driven into a rune, a nest or a pylon does, how a lantern and a brand burn and are thrown, a sluice, a ride on the wind | Physics & world → Lanterns, water and runes | `48a-hands-a.js` |
| What a spider on its back takes, what a beast that rolls or is thrown does | Combat → Beasts by hand | `33a-beasts-by-hand.js` |
| Which blows lay a monster flat, how long it lies there, how long the slain stay | Combat → Falls | `30-foe-falls.js` (`foeFelled`, `corpseLife`) |
| What a rope bridge bears, who catches the lip, how an ore cart, a chain and a cage hit | Physics & world → Bridges, carts and chains | `48b-hands-b.js` |
| Rocking a pillar, who it crushes and how long to haul the Mother down | Physics & world → Pillars and silk | `48e-heavy.js` |
| Carrying a wounded traveller, how they defend you and how long you have to recover them | Physics & world → The road home | `54f-delvers.js` |
| What the hound does, how many wolves and boars, how long a banner's strength lasts | Physics & world → Wolves, the hound and banners | `54c-hound.js`, `34-fangs.js`, `54d-banner.js` |
| How many blows a cracked wall takes, how far and how hard a Shoulder Charge goes | Physics & world → Cracked walls and the charge | `48-rooms.js`, `28a-arts.js` |
| How far the hook reaches, its pull and leash, the kick off the wall | Physics & world → Ways over the void | `28e-hook.js`, `48f-ways.js` |
| How the Ember Guard, the Shield Ride and Batter work, what a Bulwark’s shield does when it is thrown | Physics & world → Arts you find | `28b-guard.js`, `28c-shield-ride.js`, `28d-batter.js`, `31a-taken-shield.js` |
| Holding up a beam, pulling someone up, breaking bonds and untying them quietly | Physics & world → Rescues | `54e-scenes.js` |
| How many rooms made by hand a depth has, what they hold, the ring's waves, the boulder, how hard a gate falls | Physics & world → Rooms and gates | `48c-room-book.js`, `48d-gates.js` |
| How long a table lasts as cover, how hard it hits, the fuse on the barracks doors | Physics & world → Tables and doors | `48e-heavy-doors.js` |
| Getting out of the ice, tottering at a brink, lightning between the wet, a boss’s roar, a brazier’s warmth, a blade off a shield | Physics & world → What ails them | `24e-hero-ails.js`, `48b-hands-b.js` (`HNB_brinks`), `30-foe-ails.js` (`AIL_leap`), `54c-braziers.js` |
| How many packs are not waiting for you, how far they hear and see, what a blow on one at rest is worth | Physics & world → Packs at rest | `33a-at-rest.js` |
| Light, darkness and the camera | Physics & world → Light & camera | `90-scenes.js` |
| How hard the game is for two to four heroes, how a fallen friend is raised | Physics & world → Together | `30-monsters-core.js`, `86-party.js` |
| A versus match: its heroes, how hard they hit each other, its lives and clock | Physics & world → Versus | `87-versus.js` |
| How fast the great gears of the works carry you | Physics & world → Shapes: How fast great gears turn | `52a-shapes.js` (`WLD_carries`) |
| How much faster a bar turns the gears and how fast it throws foes | Physics & world → Shapes → Wind the gears, Fling foes off a gear | `48e-heavy-gears.js` (`WHL_walk`, `WHL_fling`) |
| A level's layout, theme or mechanic | *Code:* ask Claude | `50-levels-core.js`, `51-themes.js`, `52-layouts.js`, `52a-shapes.js`, `45`–`47-mechanics-*.js` |

Some things are behavior rather than numbers, such as a new attack, a different way to move, or a new item power. For those, describe what you want and name the part. The table shows the file where each part lives.

## Every setting

The game reads each setting from `TUNE.<id>` (defined in `src/emberdeep/01-tune.js`). Every default matches the shipped game, so an untouched game plays exactly as before.

### Hero

How your character moves, survives and recovers: running, the dodge roll, potions, and the base numbers every level starts from (before gear and passives).

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **Run speed** (Movement) | Simple | 1× (0.25× to 4×) | How fast you walk around (the Wanderer runs 84 units a second, the Codex 90; one tile is 16). Gear and passives with Movement Speed add on top. |
| **Acceleration** (Movement) | Advanced | 1× (0.1× to 4×) | How quickly you reach full speed and stop again. Low feels slippery and heavy, high feels snappy. |
| **Dodge speed** (Dodge roll) | Simple | 1× (0.25× to 3×) | How fast the roll travels. Distance = speed x duration, so raise this to roll farther in the same time. |
| **Dodge duration** (Dodge roll) | Advanced | 1× (0.3× to 3×) | How long the roll lasts (0.27 s for the Wanderer). You are untouchable for the whole roll, so longer also means a bigger safe window. |
| **Dodge recharge** (Dodge roll) | Simple | 1.4 s (0.1 s to 10 s) | Seconds for one spent dodge charge to come back. Faster Dodge Recharge on gear shortens it further. |
| **Extra dodge charges** (Dodge roll) | Advanced | 0 (-1 to +8) | Dodges you can chain before waiting (2 to start). Added to the charges from gear. |
| **Mercy invulnerability** (Getting hit) | Advanced | 0.35 s (0 s to 2 s) | After a hit you are untouchable for this long, so a crowd cannot land five blows in one instant; and again for this long once you are back on your feet after being knocked down (you blink). |
| **Knockdown hop** (Moves) | Advanced | 70 (0 to 85) | How hard a crushing blow throws you off your feet: the upward speed of the short hop before you land on your back (70 peaks under 5 units). 0 keeps you on the floor, as before the hero's moves. |
| **Carrying speed** (Moves) | Advanced | 0.8× (0.3× to 1×) | How fast you walk with a powder keg over your head, as a share of your run. |
| **Keg throw range** (Moves) | Advanced | 110 (40 to 200) | How far you can throw a powder keg (world units; 16 = one tile). It flies to where you aim, at most this far (and never nearer than its own blast reaches you), and bursts on the first monster it meets or a wall. |
| **Swimming speed** (Moves) | Advanced | 0.5× (0.2× to 1×) | How fast you swim in deep water, as a share of your run. Afloat you cannot use skills or roll until you climb out. |
| **Hang before climbing** (Moves) | Advanced | 0.6 s (0 to 3) | Over a drop you catch the lip and hang: how long before you climb back by yourself. Push toward the lip, press a skill or roll and you climb at once. |
| **Letting go of a ledge** (Moves) | Advanced | 0.1× (0× to 0.5×) | Share of maximum life you lose when you let go of a lip (a fresh push away from it) and fall into the dark: you come back to the edge, never slain by it. |
| **Rope rest** (Moves) | Advanced | 2.5 s (0 to 10) | How long a rope over a gap swings free before you can take it again. Nothing hurts you on it, so a short rest makes it a place to hide. |
| **Zip line top speed** (Moves) | Advanced | 150 u/s (60 to 300) | The fastest you slide down a line between the spires (you run at about 84). |
| **Step back** (Step and blade) | Simple | 36 (10 to 90) | How far the hop back takes you (a dodge with the stick let go, away from what you face). It costs a dodge as a roll does. World units; 16 = one tile. |
| **Ice slide: blow** (Step and blade) | Advanced | 0.9× (0× to 4×) | What a slide along ice (a dodge on it) does to each monster you go through, as a share of a basic cut. |
| **Opening after a perfect dodge** (Step and blade) | Simple | 1.4 s (0 s to 5 s) | How long whoever struck lies open after a perfect dodge: your basic attack, pressed then, is a lunge at it that breaks its stance. Real seconds, through the slow motion too. 0 turns it off. |
| **Riposte: blow** (Step and blade) | Advanced | 2.4× (0× to 8×) | What that lunge does to the one it is meant for, as a share of a basic cut. |
| **Riposte: elites reel at** (Step and blade) | Advanced | 0.5× (0× to 1×) | A monster with a man’s body reels from a riposte and can be finished, whatever life it has left; an elite only at or under this share of its life. |
| **Rising sweep: blow** (Step and blade) | Advanced | 1.1× (0× to 5×) | What the sweep does that you get up with (a skill pressed while you lie), to everyone round you, as a share of a basic cut. |
| **Dive: blow** (Step and blade) | Simple | 2.2× (0× to 8×) | What a dive does where you land (a skill pressed on a launch pad’s arc, a rope or a zip line), as a share of a basic cut; half of it to whoever stands further out. |
| **Sprint** (Step and blade) | Simple | 1.3× (1× to 1.34×) | How much faster you run once you have run clear for a while, with nobody near who knows of you. 1 turns it off. (Not over 1.34: online the correction would let go of you.) |
| **Sprint after** (Step and blade) | Advanced | 2 s (0 s to 10 s) | How long that clear run is. |
| **Running cut: blow** (Step and blade) | Advanced | 1.5× (0× to 6×) | What the cut out of a sprint does to each monster you run through, as a share of a basic cut. |
| **Potion healing** (Potions) | Simple | 0.45× (0.05× to 1×) | Share of maximum life one potion restores (0.45 = 45%). A third lands at once, the rest over 1.5 s. |
| **Level-up heal** (Potions) | Advanced | 0.35× (0× to 1×) | Share of maximum life restored when you level up (ember always refills). |
| **Extra potion charges** (Potions) | Advanced | 0 (-2 to +10) | Potions you carry (3 to start). Refilled in town and from potion drops. |
| **Starting life** (Base stats) | Simple | 70 (1 to 2000) | Life at level 0 before gear and passives (Difficulty’s "Hero life" multiplies the final total). |
| **Life per level** (Base stats) | Advanced | 12 (0 to 500) | Life gained each hero level. |
| **Life regeneration** (Base stats) | Advanced | 0.4 (0 to 100) | Life per second at level 0. Grows by "regen per level" each level. |
| **Regen per level** (Base stats) | Advanced | 0.08 (0 to 10) | Extra life per second gained each level. |
| **Maximum ember** (Base stats) | Advanced | 100 (10 to 1000) | Ember is the resource spells and strong skills spend. This is the pool before gear. |
| **Ember regeneration** (Base stats) | Simple | 5 (0 to 200) | Ember per second that refills on its own (basic attacks also generate it on hit). |
| **Critical chance** (Base stats) | Advanced | 5% (0% to 95%) | Chance for any of your hits to crit before gear. |
| **Critical damage** (Base stats) | Advanced | 50% (0% to 500%) | Bonus damage on a crit before gear (50% means a crit hits for 1.5x). |
| **Starting armor** (Base stats) | Advanced | 4 (0 to 1000) | Armor at level 0; it softens physical hits (see Combat > Armor strength). |
| **Armor per level** (Base stats) | Advanced | 3 (0 to 200) | Armor gained each hero level. |
| **Pickup radius** (Base stats) | Advanced | 1× (0.25× to 6×) | How close you must walk to gold and potions before they fly to you. |

### Combat

The rules every hit goes through, for both sides: how much damage rolls vary, how armor and resistances soften a hit, critical strikes, status effects (burn, chill, shock...) and knockback.

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **Damage roll spread** (Damage) | Advanced | 0.12× (0× to 0.9×) | Every hit rolls within plus or minus this share of its damage (0.12 = 88% to 112%). 0 makes every hit exact. |
| **Base crit multiplier** (Damage) | Simple | 1.5× (1× to 6×) | What a critical hit multiplies damage by before Critical Damage bonuses (monsters’ crits use it too). |
| **Armor strength** (Mitigation) | Advanced | 1× (0× to 5×) | How much armor reduces physical hits. 0 turns armor off; 2 makes every point count double. Armor can never block more than the cap below. |
| **Armor cap** (Mitigation) | Advanced | 0.75× (0× to 0.95×) | The most armor can ever block of one hit (0.75 = 75%). |
| **Resistance cap** (Mitigation) | Advanced | 75% (0% to 95%) | The highest elemental resistance the hero can reach (fire, frost, storm, void, venom). |
| **Elemental status chance** (Statuses) | Simple | 0.3× (0× to 1×) | Chance an elemental hit applies its status when it has no chance of its own: fire burns, frost chills, storm shocks, void curses, venom poisons. |
| **Status strength** (Statuses) | Advanced | 1× (0× to 5×) | Scales the damage of burns, poison and bleeding. |
| **Status duration** (Statuses) | Advanced | 1× (0.1× to 5×) | How long statuses last on anyone. |
| **Knockback strength** (Knockback) | Simple | 1× (0× to 5×) | How far hits shove whoever they land on, both ways. 0 pins everyone in place; heavy monsters (mass) still move less. |
| **Launch height** (Knockback) | Advanced | 1× (0× to 5×) | How high uppercuts and blasts throw monsters into the air. |
| **Blow that floors** (Falls) | Simple | 170 (0 to 600) | A blow that pushes at least this hard lays a man-sized monster flat on the floor (the basic spin pushes 180, a kick 250). Heavier ones need more, by the root of their weight; champions 1.3 times and rares 1.6 times as much. A few blows floor by themselves (Dan's Pounce, Codex's returning pages). 0 turns it off: they only stagger. |
| **Time on the floor** (Falls) | Simple | 0.5 s (0 s to 4 s) | How long a floored monster lies there before it starts to get up (getting up takes another 0.6 s). One that was launched into the air lies for a little less. |
| **Steady after a fall** (Falls) | Advanced | 2.5 s (0 s to 15 s) | Once it is up again a monster cannot be floored by a blow for this long, so no rhythm of heavy blows keeps it down for good. (Launched into the air it still comes down flat.) |
| **The slain lie for** (Falls) | Advanced | 14 s (1.6 s to 120 s) | How long slain people, dead or alive before, stay where they fell. They tell how a fight was fought; the oldest go first when there are more than 160. |
| **Shards of the frozen** (Falls) | Advanced | 0.35× (0× to 3×) | A monster killed by frost lies there as a statue of ice. Struck again it shatters: its shards do this share of your hit to whoever stands about it, and chill them. 0: it only breaks. |
| **Climbing out of the floor** (Falls) | Advanced | 1.2 s (0.3 s to 5 s) | How long the undead take to climb out of the earth when a boss, a cultist or a wave calls them. From a third of the way on they can be struck. |
| **Execution threshold** (Executions) | Simple | 0.25× (0× to 1×) | A monster you stagger (or crit) at or under this share of its life goes to its knees, and E finishes it (elites at 60% of it). 0 turns it off. |
| **Reeling time** (Executions) | Advanced | 2 s (0.3 s to 8 s) | How long it stays on its knees. |
| **Time to read the key** (Executions) | Advanced | 0.5 s (0 s to 2 s) | Attacks and burns pass a monster by as it starts to reel and when the key first appears. You can still finish or lift it, or hit it with another body. Allow for a guest’s round trip. The reel ends on time. Set to 0 to turn this off. |
| **Execution heal** (Executions) | Advanced | 0.06× (0× to 1×) | Share of maximum life that finishing one gives back (and a dodge charge). |
| **Shattering threshold** (Executions) | Advanced | 0.5× (0× to 1×) | A monster frozen solid at or under this share of its life can be shattered with the use button (elites at 60% of it). 0: only one that reels. |
| **Foe throw range** (Throws) | Simple | 120 (40 to 260) | How far you can throw a monster you hold over your head (world units; 16 = one tile). A heavy one goes half as far. |
| **Speed with a foe held up** (Throws) | Advanced | 0.7× (0.2× to 1×) | How fast you walk with it, as a share of your run (a heavy one: 70% of that). |
| **Grip on a foe** (Throws) | Advanced | 5 s (0 s to 30 s) | How long you can hold it before it tears itself free. 0 turns lifting off: holding the use button finishes it. |
| **Homeward return** (Throws) | Advanced | 300 u/s (80 to 600) | How fast a shield or a monster you throw comes back to your hands with Homeward. Even the shortest toss gives you time to reach for it. |
| **A spider on its back** (Beasts by hand) | Simple | 1.5× (0× to 6×) | Struck as it crouches to spring or rears up to spit, a spider goes over on its back and lies there kicking, open: your blows do so many times as much to it meanwhile. 0: nothing turns one over. |
| **A body that rolls** (Beasts by hand) | Simple | 0.9× (0× to 6×) | An eye that is down on the floor goes off like a ball when you strike it, and a swelling bloater when you shove it (any bloater by a kick). This is what the eye does to each monster in its way, in blows of your weapon; the bloater bursts on the first. 0: neither rolls. |
| **What a thrown beast leaves** (Beasts by hand) | Simple | 0.8× (0× to 6×) | A beast you hurl does where it comes down what is in it: a wisp and an imp go off, a spider’s silk holds fast, a slime sticks to whoever it struck. This is how hard, in blows of your weapon. 0: a body is a body. |
| **Time in its arms** (Holds and rides) | Simple | 1.5 s (0 s to 5 s) | How long a brute that has you in its arms squeezes before it slams you down, unless you tear yourself out first: press anything, or throw the stick from side to side. 0: nothing takes hold of you. |
| **What the slam costs** (Holds and rides) | Simple | 1× (0× to 10×) | Scales what it costs you to be slammed down out of a monster’s arms (1 = seven tenths of one of its own blows). 0: nothing but the time on the floor. |
| **Grip on its back** (Holds and rides) | Simple | 1× (0× to 6×) | How well you hold on to a dazed brute you have climbed: at 1 its third lurch throws you if you never lean against one, its sixth if you always do. 0: nobody climbs anything. |
| **How fast it runs** (Holds and rides) | Simple | 100 u/s (20 to 260) | How fast a brute runs where you lean, with you on its shoulders (your own run is about 90). |
| **What its fists do** (Holds and rides) | Simple | 4× (0× to 20×) | How hard its fists strike its own pack while you ride it, in blows of yours; half of it for whoever it runs down, and one and a half for itself into a wall. |
| **What a stab does** (Holds and rides) | Advanced | 1.5× (0× to 20×) | How hard you stab from its shoulders, in blows of yours. The last one, at the life that would have it on its knees, ends it. |
| **A back to climb** (Holds and rides) | Advanced | 3 s (0 s to 6 s) | How long one brute in a pack stands dazed at half life. At zero it takes the whole blow as before. |

### Monsters

How monsters are built and how they fight: their life and damage, how they grow with depth, how many gang up on you at once, packs, and elites (champions and rares).
Use the inspector at the bottom to change one monster type.

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **Life growth per depth** (Strength) | Simple | 1.1× (1× to 1.4×) | Monster life multiplies by this every depth down (1.10 = +10% a depth, compounding). The biggest lever on how fast the deep gets tanky. |
| **Damage growth per depth** (Strength) | Simple | 1.075× (1× to 1.4×) | Monster damage multiplies by this every depth. Compare with item power growth in Loot: when this is the bigger one, the deep eventually outpaces your gear. |
| **Armor growth per depth** (Strength) | Advanced | 0.15 (0 to 2) | Monster armor gains this share of its base every depth. |
| **Speed growth per depth** (Strength) | Advanced | 0.012 (0 to 0.1) | Walk speed gained per depth (capped at the limit below). |
| **Speed growth limit** (Strength) | Advanced | 0.35× (0× to 3×) | The most extra walk speed depth can add (0.35 = +35%). |
| **Attackers at once** (Aggression) | Simple | 1× (0× to 4×) | Monsters take turns: only a few may swing at you at the same moment (3 at first, +1 every 4 depths, at most 8). This scales that limit. |
| **Sight range** (Aggression) | Simple | 1× (0.2× to 4×) | How far away a monster notices you (150 units, about 9 tiles, for most; it also needs a clear line unless you are very close). When one sees you, its whole pack wakes. |
| **Gap between attacks** (Aggression) | Advanced | 1× (0× to 5×) | Minimum pause between one monster starting an attack and the next one starting (0.22 s, a little random). Lower is relentless. |
| **Attack wind-up** (Aggression) | Advanced | 1× (0.2× to 4×) | How long monsters telegraph a melee swing before it lands (never under 0.36 s by default). Longer is easier to read and dodge. |
| **Pounces that cling** (Crawlers) | Simple | 0.4× (0× to 1×) | How many of a crawler’s pounces end on your back instead of a bite (its lane on the floor is pink then): it clings there and bites until you roll on it, shake it off by throwing the stick from side to side, or a friend strikes it. One at a time. 0: none. |
| **How long it clings** (Crawlers) | Advanced | 3.2 s (0.3 s to 20 s) | How long a crawler stays on your back if you let it. It bites twice a second, for a fifth of its own blow. |
| **Wisp over the void** (Wisps) | Advanced | 2.5 s (0 s to 12 s) | After this long above a pit, a wisp glides in for its next shot, giving you a chance to strike it with a sword. Set to 0 to keep its usual orbit. |
| **Pack size** (Packs) | Simple | 1× (0.2× to 5×) | Monsters per pack (4 to 8 before Difficulty’s "Monster density"). |
| **Packs per room** (Packs) | Advanced | 1× (0.1× to 5×) | How many packs each room of a level holds. Takes hold from the next level. |
| **Champion packs** (Packs) | Advanced | 0 (-5 to +20) | Extra champion packs per level (1, plus 1 every 4 depths, by default). |
| **Elite life** (Elites) | Simple | 1× (0.1× to 10×) | Scales the extra life of champions (2.6x a normal monster) and rares (4.2x). |
| **Elite damage** (Elites) | Advanced | 1× (0.1× to 10×) | Scales the extra damage of champions (1.25x) and rares (1.45x). |
| **Rare affix count** (Elites) | Advanced | 0 (-3 to +5) | Extra affixes (Hasted, Stoneskin, Vampiric...) on rare monsters, on top of 1 + 1 per 6 depths (at most 3). |
| **XP growth per depth** (Rewards) | Advanced | 1.11× (1× to 1.4×) | Experience per kill multiplies by this every depth. |

### Bosses

The boss at the end of every fifth depth: life, damage and how fast its attack patterns come. The inspector changes one boss.

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **Boss life** (Strength) | Simple | 1× (0.05× to 20×) | Multiplies every boss’s life (on top of the Monster life slider and depth). |
| **Boss damage** (Strength) | Simple | 1× (0.05× to 20×) | Multiplies every boss’s damage. |
| **Time on its knee** (Brought down) | Simple | 3.4 s (0 s to 12 s) | How long a boss kneels, spent, before it gets up again: it can be struck, and climbed (the use button). It is spent as each of its phases ends, when it has run into a wall, and when heavy blows, blasts, vents and bodies thrown at it have worn its balance down (the thin bar under its life). 0: bosses are never spent, and nobody gets up on one. |
| **How easily it loses its balance** (Brought down) | Simple | 1× (0× to 10×) | How fast blows wear a boss’s balance down. 0: only the end of a phase and a wall bring it to its knee. |
| **A stab from its back** (Brought down) | Simple | 4× (0× to 40×) | How hard you stab a boss you are riding, in blows of yours. |
| **Bloodknot wound** (Brought down) | Advanced | 0.35× (0× to 3×) | How much bleeding a stab from a boss’s back starts with Bloodknot, as a share of that blow’s status power. At zero you need another source of bleeding to hold your grip. |
| **Stabs that bring it down** (Brought down) | Advanced | 3 (1 to 9) | How many stabs from its back bring a boss down, all its length. A wall you ride it into and a vent you ride it over count as one. |
| **What the fall costs it** (Brought down) | Simple | 0.1× (0× to 0.5×) | The share of its whole life a boss loses as it comes down with all of its weight. 0: nothing. |
| **How long it lies** (Brought down) | Simple | 3.6 s (0.2 s to 15 s) | How long a boss that has been brought down lies there with you on top of it, before it gets up and shakes you off. |
| **A blow while it lies** (Brought down) | Advanced | 2× (0× to 40×) | How hard you strike down into a boss that lies under you, in blows of yours (it is Exposed as well meanwhile: a quarter more). |
| **Whoever it falls on** (Brought down) | Advanced | 6× (0× to 40×) | What a falling boss does to whoever of its own lies under the length of it, in blows of yours. |
| **Time at its last** (Brought down) | Simple | 4 s (0 s to 12 s) | A boss whose life is gone goes down on its knees and waits this long for the last blow, which is yours to give (the use button). For the first second and a bit nothing else reaches it; after that any blow kills it, and at the end it dies by itself. 0: bosses just die. |
| **What comes off a boss** (Brought down) | Advanced | 1× (0× to 20×) | How much gold is in what comes off a boss as it is brought down for the first time (a king’s crown, an egg sac, a shield). |
| **Boss pattern speed** (Tempo) | Advanced | 1× (0.25× to 4×) | How fast bosses think and chain their patterns (slams, charges, novas...). Higher is a faster fight with less rest between attacks. |

### Loot & gold

What drops and how good it is: drop chances, how often items roll magic, rare or legendary, gold, item power, and the price of things in town. The inspector changes one item base (sword, helm, ring...).

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **Item drop chance** (Drops) | Simple | 1× (0× to 10×) | How often monsters drop an item (Difficulty’s "Loot drops" multiplies this too). |
| **Gold amount** (Drops) | Simple | 1× (0× to 20×) | How much gold each pile is worth. |
| **Potion drop chance** (Drops) | Advanced | 1× (0× to 10×) | How often monsters drop a potion. |
| **Elite & boss items** (Drops) | Advanced | 1× (0× to 10×) | Items from champions (60% chance of 1), rares (2 to 3) and bosses (5 to 8). |
| **Rarity luck** (Rarity) | Simple | 0% (-100% to 1000%) | Extra Increased Item Rarity on every drop, as if your gear had it. Higher turns more drops magic, rare and legendary. |
| **Item power growth** (Item power) | Advanced | 1.08× (1× to 1.3×) | Weapon damage, flat life and armor on items multiply by this every item level (the twin of monster growth). |
| **Slingfire damage** (Powers of the deep) | Advanced | 1.5× (0× to 10×) | Weapon damage in the burst when a thrown foe lands. |
| **Slingfire reach** (Powers of the deep) | Advanced | 50 u (0 u to 150 u) | How far the fire reaches at the instant the foe lands. |
| **Prism Guard damage** (Powers of the deep) | Advanced | 1.2× (0× to 10×) | Weapon damage in the wave sent back by a parry. The wave takes the element of the incoming blow. |
| **Wingshear damage** (Powers of the deep) | Advanced | 1× (0× to 10×) | Weapon damage in the sweep that follows a vault or a wall kick. |
| **Wingshear reach** (Powers of the deep) | Advanced | 38 u (0 u to 120 u) | How far the sweep reaches on all sides, even behind you. |
| **Frostlock reach** (Powers of the deep) | Advanced | 62 u (0 u to 180 u) | How far the ice spreads when you open a chest or a gate. |
| **Dread Rider reach** (Powers of the deep) | Advanced | 88 u (0 u to 240 u) | How far the pack feels the fear when you leap onto a monster. |
| **Shop prices** (Economy) | Advanced | 1× (0.05× to 20×) | What the vendor, smith and mystic charge. |
| **Arm-wrestling stake** (Economy) | Advanced | 6 (0 to 100) | Gold you put up against Varr in the tavern. Win it twice over or lose it. Below the stake you may practise for free. |
| **Time to push** (Economy) | Advanced | 0.38 s (0.15 to 0.6) | How long Varr gives you to push as he draws breath, or when he signals in a friendly bout. |
| **Hammer mark** (Economy) | Advanced | 0.5% (0% to 3%) | Increased damage per well-timed blow on a piece you wear. Only the best set of three blows counts on each piece. |
| **Gold growth per depth** (Economy) | Advanced | 1.08× (1× to 1.4×) | Gold per pile multiplies by this every depth. |
| **Treasure amount** (Treasure) | Simple | 1× (0× to 10×) | How much a depth's chests, barrels and pots hold: their items and their gold. |
| **Gold more by hand** (Treasure) | Advanced | 1 (0 to 10) | Piles of gold a chest gives on top of its own when its lid is kicked open. A blow that splits it breaks the flask in it too, and scatters the coins. |
| **Chests a depth, at least** (Treasure) | Advanced | 1 (0 to 8) | The fewest chests a depth has that hold something. Every other trunk only bursts. |
| **Chests a depth, at most** (Treasure) | Advanced | 3 (0 to 8) | The most chests a depth has that hold something. |
| **Barred chest chance** (Treasure) | Advanced | 0.26× (0× to 1×) | A roll for each eligible chest. At most one per depth. Break the irons with three blows or a powder keg for extra loot. The first chest in depths 1 and 2 is plain. |
| **Cursed chest chance** (Treasure) | Advanced | 0.22× (0× to 1×) | From depth 2, on the same roll after the barred chance. At most one per depth. A pack with champions guards the richer loot. A second curse gives a plain chest. |
| **Mimic chance** (Treasure) | Advanced | 0.18× (0× to 1×) | From depth 3, on the same roll after barred and cursed chests. At most one per depth. If those two chances add up to 1 or more, no mimic can appear. |
| **Barrels that hold something** (Treasure) | Advanced | 0.26× (0× to 1×) | The chance that a barrel, a pot, a crate or a dead trunk has a coin in it, a mote of ember or (seldom) a flask. |
| **Ember in a mote** (Treasure) | Advanced | 14 (0 to 100) | How much ember a mote out of a broken barrel gives back. |
| **Depths with an altar** (Treasure) | Advanced | 0.8× (0× to 1×) | How many depths, from the second on, have an altar that answers: a boon for that depth, at a price. Never more than one. |
| **Rest by a camp's fire** (Treasure) | Advanced | 1× (0× to 1×) | Share of your missing life and flasks a camp's fire gives back, once each time you go down. |
| **Meal price** (Tavern) | Simple | 8 (0 to 500) | Gold for a meal in the tavern. One meal a hero, for the next new depth. |
| **Pepper pot** (Tavern) | Advanced | 0.5 (0 to 10) | Life the hot stew gives back each second. |
| **Moon dumplings** (Tavern) | Advanced | 2 (0 to 25) | Ember the dumplings give back each second. |
| **Trail cake** (Tavern) | Advanced | 1 (0 to 4) | Extra potion flasks the cake gives, already full. |
| **A round for the house** (Tavern) | Advanced | 4 (0 to 200) | Gold to buy everybody in the tavern a drink. |
| **Hearth loaf** (Back in Emberhold) | Advanced | 4 (0 to 50) | Extra armor for the next depth from the loaf Ketta bakes at the Last Coal. |
| **Chalk marks** (Back in Emberhold) | Advanced | 3 (0 to 8) | How many unopened hoards Penn marks on your map even in unexplored rooms. |
| **Reinforced bridges** (Back in Emberhold) | Advanced | 1 (0 to 4) | How many failing bridges Gant saves for you in a depth. You can still cut their ropes. |
| **Covering shot** (Back in Emberhold) | Advanced | 0.4× (0× to 3×) | Damage of the arrow Sere sends at the start of a fight, in blows of your weapon. |
| **Lull between fights** (Back in Emberhold) | Advanced | 1.5 s (0.25 s to 8 s) | How long you need to be out of a fight before Sere can shoot for you again. |
| **Shorter fuse** (Back in Emberhold) | Advanced | 15% (0% to 50%) | How much sooner the powder goes off when you brace the oak doors with help from Kitt. |
| **Head start** (Back in Emberhold) | Advanced | 8% (0% to 50%) | Extra running speed at the start of a depth once Tovi is home. |
| **First strides** (Back in Emberhold) | Advanced | 6 s (1 s to 30 s) | How long the extra speed from Tovi lasts after you land. |
| **Amber light** (Back in Emberhold) | Advanced | 68 u (0 to 180) | Reach of the little lamp Vey hangs at your belt. |
| **Last bell** (Back in Emberhold) | Advanced | 110 u/s (0 to 350) | How hard Tarn’s bell drives the pack back the first time a blow leaves you low on life in a depth. |
| **Bell threshold** (Back in Emberhold) | Advanced | 25% (1% to 90%) | Below this much life, a hit that leaves you standing will sound the bell once a depth. |

### Progression

How fast you level and what each level gives: the experience curve, skill and passive points, and how quickly the deep gets harder than you.

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **XP needed per level** (Experience) | Simple | 1× (0.05× to 10×) | Scales the experience every hero level costs. 0.5 levels twice as fast. |
| **Skill points per level** (Points) | Simple | 1 (0 to 10) | Skill points (ranks for actives) gained each level up. |
| **Passive points per level** (Points) | Simple | 1 (0 to 10) | Passive tree points gained each level up. |
| **Damage per skill rank** (Skills) | Advanced | 0.12× (0× to 2×) | Each rank of a skill past the first adds this share of damage (0.12 = +12% a rank). |
| **Ember Grip** (Might stars) | Advanced | 12 (0 to 100) | Ember restored for each foe you finish, even in silence. |
| **Bone Breaker** (Might stars) | Advanced | 0.25× (0× to 3×) | Bleeding each second in blows of your weapon when another foe bowls into this one. Movement makes the cut bleed faster. |
| **Red Hand** (Might stars) | Simple | 0.6× (0× to 1×) | The most life a nearby common foe can have and still fall to its knees when you perform an execution. 0.6 means 60% of its maximum life. |
| **Spring Heel** (Grace stars) | Advanced | 1 (0 to 4) | Spent dodge charges restored by a vault or wall kick. |
| **Spurs** (Grace stars) | Advanced | 0.4× (0× to 3×) | Bleeding each second in blows of your weapon when you climb onto a foe. Movement makes the cut bleed faster. |
| **Stormwing damage** (Grace stars) | Simple | 0.8× (0× to 6×) | Lightning damage to each foe in blows of your weapon after a vault, wall kick or perfect dodge. |
| **Stormwing targets** (Grace stars) | Advanced | 3 (1 to 8) | How many foes the lightning can strike in one leap. |
| **Stormwing reach** (Grace stars) | Advanced | 60 (8 to 160) | How far lightning can travel to each foe, in world units. One tile is 16 units. |
| **Hidden Flask** (Fortune stars) | Advanced | 1 (0 to 4) | Missing potions restored when you open a chest. |
| **Deep Spark** (Fortune stars) | Advanced | 20 (0 to 100) | Ember restored by driving a blade into a rune, nest or pylon. |
| **Wall Toll** (Fortune stars) | Advanced | 5 (0 to 100) | Gold shaken loose the first time you slam a foe into a wall, before depth and gold bonuses. |
| **Gilt Edge damage** (Fortune stars) | Simple | 0.9× (0× to 6×) | Damage of a gold shard in blows of your weapon. Open a chest, break a cracked wall or slam a foe into a wall to fire them. |
| **Gilt Edge shards** (Fortune stars) | Advanced | 4 (1 to 8) | How many shards can fly at once, one per nearby enemy. |
| **Gilt Edge reach** (Fortune stars) | Advanced | 80 (8 to 160) | How far the shards can fly, in world units. One tile is 16 units. |

### Physics & world

The world itself: gravity (falling, lobbed shots, loot bounce), how far knocks push, time, the camera, light and the screen’s reaction to hits.

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|
| **Gravity** (Physics) | Simple | 1× (0.1× to 5×) | How hard things fall: monsters thrown into the air, the hero’s falls, hopping slimes, lobbed shots (bone javelins, spit, mortar orbs) and loot bouncing out of corpses. Low gravity floats; lobbed shots overshoot. High gravity slams; they fall short. |
| **Projectile speed** (Physics) | Advanced | 1× (0.2× to 4×) | Speed of every projectile, yours and theirs (bolts, arrows, orbs). |
| **Game speed** (Time) | Simple | 1× (0.1× to 4×) | The whole world’s clock, like Tools’ simulation speed but kept for your next visit. Under 1 is slow motion. |
| **Perfect-dodge slow motion** (Time) | Advanced | 1× (0× to 3×) | How long the world slows after a perfect dodge (rolling through a blow). 0 turns it off. |
| **Hit stop** (Feel) | Simple | 1× (0× to 4×) | The tiny freeze on a solid hit that sells its weight. 0 turns it off. |
| **Screen shake strength** (Feel) | Advanced | 1× (0× to 4×) | Scales every screen shake (the Screen shake switch in Graphics still turns it off entirely). |
| **The blade in a rune circle** (Lanterns, water and runes) | Simple | 3.2× (0× to 15×) | What driving your blade into a rune circle does to everyone in it, in blows of your weapon (and a twelfth more for each one there past the first). Held up it gathers, up to 1.6 times as much. |
| **A spent rune circle** (Lanterns, water and runes) | Simple | 14 s (1 s to 90 s) | How long a rune circle is dark after a blade was driven into it: until then it gives you nothing. |
| **How far a rune circle draws** (Lanterns, water and runes) | Advanced | 1.2× (0× to 3×) | With the blade driven in, the circle draws in whoever stands round it: how much further than its own width it reaches (1.2 = 120%), and half as far again by the end if you hold the blade up. |
| **The blade in a nest** (Lanterns, water and runes) | Simple | 3× (0× to 15×) | What driving your blade into a flesh nest does to it while it is shut, in blows of your weapon. As it gapes to give birth it bursts whatever it has left, and its brood with it. |
| **The blade at a pylon** (Lanterns, water and runes) | Simple | 2.2× (0× to 15×) | What a full pylon does when your blade earths it, in blows of your weapon, to everyone its charge reaches; one that is half charged does two thirds of it. The charged pylons it is linked to go off after it. |
| **A light thrown** (Lanterns, water and runes) | Simple | 2× (0× to 15×) | What a lantern does where it breaks, in blows of your weapon (a burning brand two thirds of it), to everyone within its fire; the pool it leaves burns on, and gives light, for 4.5 seconds (2.6). |
| **How far a light is thrown** (Lanterns, water and runes) | Advanced | 125 (30 to 260) | How far you can throw a lantern or a brand (world units; 16 = one tile): where you aim, at most this far. |
| **A lantern in your hand** (Lanterns, water and runes) | Advanced | 32 s (3 s to 300 s) | How long a lantern burns once you have taken it from its post. By a post that is lit it fills up again. |
| **A brand in your hand** (Lanterns, water and runes) | Advanced | 22 s (3 s to 300 s) | How long a brand out of a brazier burns. |
| **Down out of the wind** (Lanterns, water and runes) | Simple | 1.6× (0× to 10×) | A roll with the wind behind you, in a gust, carries you down its lane over everybody’s head: what your landing does to those you come down among, in blows of your weapon. |
| **Winding a sluice** (Lanterns, water and runes) | Advanced | 1.6 s (0.2 s to 8 s) | How long you hold the wheel by a canal until its water has run out. Let go of it before that and it runs back, slowly. |
| **The water let in** (Lanterns, water and runes) | Simple | 4× (0× to 20×) | What the wave does to whoever stands in a drained canal as you let the water in again, in blows of your weapon. It carries them along and throws them out on the bank. |
| **What a rope bridge bears** (Bridges, carts and chains) | Simple | 3.5 (0 to 20) | How much weight a rope bridge holds before it gives: an ordinary monster weighs 1, a knight 2, a brute 3 (you weigh nothing here). Past it the bridge groans for half a second and falls, plank after plank. 0: weight never breaks one. |
| **Blows to cut a rope bridge** (Bridges, carts and chains) | Advanced | 3 (1 to 12) | How many blows at the posts of one end part its ropes, one a swing (a slam or a blast is all of them). Only from that end, and not while you fight somebody beside you. No blade cuts it from out on its planks. |
| **Fingers on the edge** (Bridges, carts and chains) | Simple | 0.5× (0× to 1×) | How often a monster with a person’s body that goes over the side catches the lip with its hands (a champion half as often again). It hangs there, and falls by itself, unless it is a champion or a rare: those climb back. 0: they all fall at once. |
| **How long it holds on** (Bridges, carts and chains) | Advanced | 2 s (0.3 s to 8 s) | Seconds a monster hangs from the lip before it falls, or, a champion or a rare, climbs back up. A stamp on its fingers or any blow in that time sends it down and pays you gold, a roll back and an execution’s life. |
| **How fast an ore cart runs** (Bridges, carts and chains) | Simple | 225 u/s (60 to 420) | The speed a cart gathers on its rails with you in it (your own run is about 90). In a bend it takes little more than half of it. |
| **How hard an ore cart hits** (Bridges, carts and chains) | Simple | 2.2× (0× to 10×) | What a cart at full speed does to whoever stands on its rails, in blows of your weapon. It throws them off to the side, into whoever stands there. |
| **How hard he hits round a chain** (Bridges, carts and chains) | Simple | 1.6× (0× to 8×) | What your boots do to whoever they meet as you swing round a hanging chain, in blows of your weapon. |
| **How hard a cage comes down** (Bridges, carts and chains) | Simple | 4× (0× to 15×) | What a hanging cage does to whoever stands under it when you strike its ring, in blows of your weapon. Whoever stands beside it takes a little more than half, and whoever is under it and lives is shut in for three seconds. |
| **Rocking a pillar** (Pillars and silk) | Simple | 0.9 s (0.5 s to 4 s) | How long you hold Use to rock a cracked pillar past its balance. A charge knocks it over at once. |
| **What the pillar crushes** (Pillars and silk) | Simple | 4× (0× to 15×) | Damage to monsters under a falling pillar, in blows of your weapon. A giant that charges into one takes the blow too. |
| **Under a pillar** (Pillars and silk) | Advanced | 12% (0% to 70%) | How much of your full life a pillar can take if it falls on you. Roll clear before the stone hits. |
| **Hauling the Brood Mother down** (Pillars and silk) | Simple | 1.1 s (0.6 s to 5 s) | How long to hold Use at the dangling thread before the Brood Mother wakes. Let go early and she climbs back up. Finish the pull and she lands spent, open to a ride. |
| **Speed with a passenger** (The road home) | Simple | 0.82× (0.4× to 1×) | How fast you run with a wounded delver over your shoulder. A child can keep up at a sprint. |
| **A helping hand** (The road home) | Advanced | 0.35× (0× to 4×) | What a delver’s fist or thrown stone does in blows of your weapon. It always leaves the last hit to you. |
| **Between blows** (The road home) | Advanced | 1.5 s (0.5 s to 8 s) | How long a wounded delver rests before fighting again. |
| **The scent of a captive** (The road home) | Advanced | 96 (0 to 200) | How close an awake pack must be to come after a delver. Zero turns off pursuit. One tile is 16 units. |
| **Before a pursuit** (The road home) | Advanced | 2 s (0 s to 12 s) | How long you have to get between a pack and a delver you just set down. |
| **Time to catch a captor** (The road home) | Simple | 4 s (1 s to 15 s) | How long you have to land a blow once a monster carries someone off. A lost delver can be found again deeper down. |
| **How many wolves and boars** (Wolves, the hound and banners) | Simple | 1× (0× to 4×) | How many wolves a pack has and how many boars go together, in the depths that have any (from the fourth on). |
| **Wolves in the mixes** (Wolves, the hound and banners) | Advanced | 0.4× (0× to 1×) | How often a depth past the fifteenth has a pack of wolves, and a little less often boars. |
| **How long the hound holds one** (Wolves, the hound and banners) | Simple | 1.8 s (0 s to 8 s) | How long your hound has a monster by the leg: it can do nothing meanwhile. A champion gets loose sooner, a knight or a rare kicks it off in less than half of that. |
| **Hound: rest between two** (Wolves, the hound and banners) | Advanced | 4.5 s (0 s to 30 s) | How long it only barks before it goes for the next one. |
| **Hound: bite** (Wolves, the hound and banners) | Advanced | 0.3× (0× to 4×) | What its bite does, as a share of your own blow. It never takes the last of a life: what falls is yours. |
| **Hound: gets up after** (Wolves, the hound and banners) | Advanced | 7 s (0.5 s to 60 s) | How long it lies there when too many blows in a row have laid it down and nobody helps it up. It never dies. |
| **A stray, deeper down** (Wolves, the hound and banners) | Advanced | 0.5× (0× to 1×) | How often a depth past the third has a stray hound, as long as nobody has one. In the second and the third there always is one. |
| **A banner’s strength lasts** (Wolves, the hound and banners) | Simple | 10 s (1 s to 120 s) | How long the strength of a pack’s banner is yours once you have pulled it out of the ground. |
| **Packs with a banner** (Wolves, the hound and banners) | Advanced | 0.55× (0× to 1×) | How many depths, from the third on, have a pack that has planted its banner. |
| **A cat’s luck lasts** (Wolves, the hound and banners) | Advanced | 300 s (0 s to 3600 s) | How long you find a little more gold and magic after you have stroked the tavern’s cat. |
| **Blows that bring down a cracked wall** (Cracked walls and the charge) | Simple | 6 (1 to 30) | A cracked wall has light behind it. A powder keg, a thrown body or a shoulder charge brings it down at once; any other blow only knocks a stone out of it, and this many do it. |
| **Shoulder Charge: how far** (Cracked walls and the charge) | Simple | 150 (40 to 320) | How far a Shoulder Charge runs if nothing stops it (world units; 16 = one tile). |
| **Shoulder Charge: bowled over** (Cracked walls and the charge) | Simple | 1.2× (0× to 10×) | What it does to each monster it runs through, in blows of your weapon (half of it to the one it picks up). |
| **Shoulder Charge: into the wall** (Cracked walls and the charge) | Simple | 3× (0× to 20×) | What it does to the monster it carries when that meets a wall, in blows of your weapon. Whoever stands there is thrown off his feet. |
| **Lifting a weight** (Rescues) | Simple | 1.1 s (0.7 s to 4 s) | How long you hold Use to lift a beam off somebody or pull them up from a ledge. Let go early and they slip back. |
| **Breaking someone free** (Rescues) | Advanced | 1 s (0.6 s to 4 s) | How long you hold Use to break the chains, tear the silk or chip someone out of the ice. The first crack in the ice stays. |
| **Untying a knot quietly** (Rescues) | Advanced | 0.75 s (0.4 s to 3 s) | How long you hold Use after taking the knot to untie it quietly. A tap snaps the rope and wakes the sleepers. |
| **Rooms made by hand** (Rooms and gates) | Simple | 2 (0 to 5) | How many side rooms to try to place from depth 3 on, including cells, barracks and sealed vaults. At zero there are no such rooms or spare copies of books. The original books of the arts keep their places. |
| **What they hold** (Rooms and gates) | Simple | 1× (0× to 6×) | How much gold and how many items the prizes of those rooms hold. |
| **How hard a gate comes down** (Rooms and gates) | Simple | 4× (0× to 20×) | What an iron gate does to a monster that stands under it as it falls, in blows of your weapon. You are only pushed aside. |
| **How long a windlass takes** (Rooms and gates) | Advanced | 1.6 s (0.3 s to 8 s) | How long you hold the use button at a windlass until what hangs from it is hauled in. Let go, it runs back slowly. |
| **The ring: how many waves** (Rooms and gates) | Simple | 3 (1 to 9) | How often they come up out of the floor of the ring before its gates open again and its prize is yours. |
| **The ring: how many at a time** (Rooms and gates) | Simple | 6 (1 to 24) | How many monsters the first wave in the ring has. Each wave after it has one more. |
| **What the boulder does to you** (Rooms and gates) | Simple | 0.35× (0× to 1×) | The share of your life the boulder in the idol’s passage takes if it runs you over. Roll through it, step into a niche, or be faster. |
| **What it does to them** (Rooms and gates) | Simple | 9× (0× to 40×) | What that boulder does to a monster it rolls over, in blows of your weapon. |
| **Shots a table stops** (Tables and doors) | Simple | 5 (0 to 20) | How many bones and bolts a table on its side stops before splitting. At zero there are no tables to flip. |
| **Bowled over by a table** (Tables and doors) | Simple | 2.4× (0× to 20×) | Damage to each foe a sliding table hits, in blows of your weapon. |
| **Sliding table speed** (Tables and doors) | Advanced | 260 u/s (50 u/s to 600 u/s) | Speed as your blow sends it skidding across the floor. It slows to a stop in half a second. |
| **Barracks fuse** (Tables and doors) | Advanced | 1.5 s (0.8 s to 5 s) | How long you must hold the doors against the pack. Let go early and they tumble out. |
| **Powder on the doors** (Tables and doors) | Simple | 4× (0× to 20×) | Damage to the pack behind the doors, in blows of your weapon. At zero the doors are left off the grate. |
| **Ember Guard: time to parry** (Arts you find) | Simple | 0.17 s (0 s to 0.6 s) | A blow or a shot that lands so soon after you raise the guard is parried: it costs no ember, the striker is thrown open and the shot goes back. 0: the guard only stops them. |
| **Ember Guard: who kneels to a parry** (Arts you find) | Simple | 0.6× (0× to 1×) | A monster with no more than this share of its life left goes to its knees when you parry it, and can be finished (a champion at half of that). 0: a parry only throws it open. |
| **Ember Guard: a shot sent back** (Arts you find) | Simple | 2.2× (0× to 15×) | What a parried bolt or bone does to whoever let it go, in blows of your weapon. |
| **Ember Guard: ember a blow costs** (Arts you find) | Simple | 14 (0 to 60) | What the heaviest blow takes out of your ember when it stops on the guard; a light one takes a third of that. Without enough of it the guard is beaten down. |
| **Ember Guard: walking behind it** (Arts you find) | Advanced | 0.5× (0× to 1×) | How fast you walk with the guard up, as a share of your run. |
| **Ember Guard: bash** (Arts you find) | Simple | 0.9× (0× to 10×) | What the blow out of the guard does, in blows of your weapon. It throws the first before you off its feet. |
| **Shield Ride: how far** (Arts you find) | Simple | 170 (40 to 600) | How far the shield carries you over stone if nothing stops it (world units; 16 = one tile). On ice, on water and down a gust it goes twice as far. |
| **Shield Ride: foes on the ice** (Arts you find) | Simple | 5 (0 to 8) | How many foes rise in a line on the ice when somebody first reads the book of Shield Ride. Fewer if somebody stands in the way. 0 leaves the ice clear. |
| **Shield Ride: bowled over** (Arts you find) | Simple | 1.1× (0× to 10×) | What it does to each monster you ride down, in blows of your weapon. |
| **Shield Ride: cut in passing** (Arts you find) | Simple | 0.7× (0× to 10×) | What your blade does to whoever stands beside your way, in blows of your weapon. |
| **Batter: what it does** (Arts you find) | Simple | 2× (0× to 15×) | What a skull, the head of a crystal or a slime does to whoever it meets when you have struck it across the room, in blows of your weapon. |
| **Batter: a shot struck back** (Arts you find) | Simple | 3× (0× to 15×) | What a bolt or a bone does to whoever it meets when you have struck it back, in blows of your weapon. |
| **Batter: shots near you** (Arts you find) | Simple | 0.45× (0.1× to 1×) | How fast the monsters’ shots go near you while you have the blade drawn back, so that you can meet them. 1: as fast as ever. |
| **A Bulwark’s shield, thrown** (Arts you find) | Simple | 2.4× (0× to 20×) | What a shield you have taken off a Bulwark does to everybody in the line you throw it along, in blows of your weapon. On your arm it takes three blows for you. |
| **Silk Hook: reach** (Ways over the void) | Simple | 180 (48 to 300) | How far you can cast over a gap or a crowd (world units, 16 to a tile). |
| **Silk Hook: the pull** (Ways over the void) | Simple | 1.4× (0× to 12×) | What the pull, kick or swinging body does, in blows of your weapon. A foe pulled to your feet lives for you to finish. |
| **Silk Hook: Leash** (Ways over the void) | Advanced | 3 s (0.5 to 8) | How long the Leash rune keeps a monster on the line after you pull it in. |
| **Wall run: kick** (Ways over the void) | Simple | 1.6× (0× to 15×) | What a kick off a wall does, in blows of your weapon. |
| **Lightning between the wet** (What ails them) | Simple | 0.5× (0× to 1×) | Whoever comes out of the water is wet for a few seconds, monsters and heroes: lightning that strikes one of them always shocks it and leaps on to the next wet one near, for this share of the blow, and on from there. 0: it does neither (in floodwater the water still carries it). |
| **Tottering at a brink** (What ails them) | Simple | 0.55 s (0 s to 2 s) | How long a monster with a person’s body totters when a shove leaves it on the very edge of a drop: any touch then, a blow or your shoulder, sends it over. 0: it stands there as anywhere. |
| **Shaking yourself out of the ice** (What ails them) | Simple | 0.1 s (0 s to 0.6 s) | Frozen, each time you throw the stick to its other side, and each button you press, takes so much off the time you stand in the ice (.6 seconds in all). 0: you wait it out. |
| **A boss’s roar** (What ails them) | Simple | 1.2 s (0 s to 4 s) | How long you hold your ears, and walk slower, after a boss has roared near you. Rolling through the roar spares you, and any blow, skill or roll of yours ends it at once. 0: a roar is only a roar. |
| **A brazier’s warmth** (What ails them) | Simple | 25 s (0 s to 120 s) | In the Rime Deep a blue brazier struck with fire, or lit by hand, burns red: whoever is knocked, thrown or slides through it catches fire. And where foes of frost are about, or have chilled you, kneel to it, and for so long no chill takes hold of you. 0: the braziers are only light. |
| **A blade off a shield** (What ails them) | Advanced | 0.2 s (0 s to 1 s) | How long your blade is thrown back when a Bulwark takes it on its shield. You walk on as you like, and what you press meanwhile waits for it: then the combo goes on, and its last blow, as any heavy one, breaks the guard. 0: it swings through as if nothing had stopped it. |
| **How fast great gears turn** (Shapes) | Simple | 60 u/s (0 to 240) | In the works (depth 9 and deeper ones shaped like it) the floor is three gears that turn and carry whoever stands on them: this is how fast their rims go, and the nearer the middle the slower (your own run is about 90). 0 stops them. |
| **Packs at rest** (Packs at rest) | Simple | 0.22× (0× to 1×) | How many of a depth’s packs are not waiting for you: they sit round a fire, sleep, talk, one of them on watch. They have to hear or see you first. 0 turns it off. Takes hold from the next level. |
| **How far they hear you run** (Packs at rest) | Simple | 80 (0 to 400) | How far off a pack at rest hears your steps at a run (world units; 16 = one tile). At a walk it hears nothing. |
| **How far the watch sees** (Packs at rest) | Simple | 96 (0 to 400) | How far the one on watch sees down the cone on the floor before it. Who sits by a fire sees half as far. |
| **How long they take to start up** (Packs at rest) | Advanced | 1× (0.2× to 5×) | How long a pack that has been woken scrambles for its feet and its weapons (about half a second) before it fights. |
| **A blow on one at rest** (Packs at rest) | Simple | 1.5× (1× to 10×) | How much more a blow does to a monster that is at rest, or not yet on its feet. |
| **What a pack taken at rest leaves** (Packs at rest) | Simple | 1× (0× to 1×) | How likely a pack that is slain before any of it gets on its feet leaves an item and gold, as a Warden that never rang does. 0: neither. |
| **Darkness** (Light & camera) | Simple | 1× (0× to 6×) | Scales each place’s ambient light. Higher shows more of the level outside torchlight; 0 is pitch black. |
| **Camera smoothing** (Light & camera) | Advanced | 0.18 s (0 s to 1 s) | How long the camera takes to catch up with you. 0 locks it on you. |
| **Map reveal radius** (Light & camera) | Advanced | 1× (0.3× to 5×) | How much of the map around you is uncovered as you explore (9 tiles). |
| **Camera look-ahead** (Light & camera) | Advanced | 1× (0× to 4×) | How far the camera leans toward where you aim. |
| **Monster life per friend** (Together) | Advanced | 0.75× (0× to 3×) | How much more life monsters and bosses have for each hero past the first in the world when they appear (0.75 = +75% with two heroes, +150% with three). Alone it changes nothing. |
| **Attackers per friend** (Together) | Advanced | 0.5× (0× to 3×) | How much the limit on monsters attacking at the same moment grows for each hero past the first (0.5 = half as many again with two heroes). |
| **Shared experience** (Together) | Advanced | 1× (0× to 3×) | The share of a kill’s experience that each hero of a party gets, whoever made it (1 = all of it, for everyone). |
| **Raising a friend** (Together) | Advanced | 1.5 s (0.2 s to 10 s) | Base time to hold the use key beside a fallen friend. A hand up takes a share of this time. Letting go or taking a hit starts it over. |
| **A hand up** (Together) | Advanced | 0.6× (0.25× to 1×) | With the moves on, pulling a friend to their feet takes this share of the usual time. |
| **Crawling to help** (Together) | Advanced | 10 (0 to 32) | How far a fallen hero can crawl towards a friend each second. At zero they wait where they fell. |
| **Dodge grace online** (Together) | Advanced | 0.12 s (0 s to 0.4 s) | In an online round, co-op or versus: how long a monster’s blow on another player’s hero waits for a roll he had already pressed (his press takes a moment to reach the host’s copy). A rival’s blow waits until that press has been heard; 0 turns both off. |
| **Life when raised** (Together) | Advanced | 0.5× (0.05× to 1×) | Share of his maximum life a fallen friend gets up with. |
| **Friend’s level behind** (Together) | Advanced | 2 (0 to 30) | A friend whose hero is more levels under yours than this as he joins is raised to that many under you, with gear to match (2 = level 18 beside your 20). 0 brings him level with you. |
| **Hero level** (Versus) | Advanced | 20 (1 to 60) | Multiplayer, Versus: the level of every player’s hero. Each is built for the match, the same every time; nobody’s own hero is used. |
| **Item level** (Versus) | Advanced | 10 (1 to 60) | The item level of those heroes’ gear. |
| **Waves from depth** (Versus) | Advanced | 10 (1 to 20) | How deep the monsters that come at everyone in versus are from. |
| **Between waves** (Versus) | Advanced | 8 s (0 s to 60 s) | Seconds between one wave’s last monster and the next wave in versus: time for the heroes alone. |
| **Waves** (Versus) | Advanced | 0.25× (0.05× to 2×) | How many monsters a wave brings in versus, as a share of the Proving Grounds’ own (a pack of eight at least). |
| **Hero against hero** (Versus) | Advanced | 0.7× (0.05× to 3×) | The share of its damage that a hero’s blow does to another player’s hero. |
| **The Wanderer’s blows** (Versus) | Advanced | 1× (0.2× to 3×) | How hard the Wanderer strikes the other heroes, beside the share above: what makes the three characters a fair match. |
| **Codex’s blows** (Versus) | Advanced | 0.92× (0.2× to 3×) | The same for Codex. |
| **Dan’s blows** (Versus) | Advanced | 1.3× (0.2× to 3×) | The same for Dan. |
| **Biggest blow** (Versus) | Advanced | 0.25× (0.05× to 1×) | The most of a hero’s life that one blow of another hero can take (0.25 = a quarter: four blows at least). |
| **Shove between heroes** (Versus) | Advanced | 140 (0 to 400) | The hardest one hero’s blow can shove another (he is never knocked flat by it). |
| **Longest hold** (Versus) | Advanced | 0.5 s (0 s to 3 s) | The longest a hero can be stunned or frozen at a stretch in versus. |
| **Free after a hold** (Versus) | Advanced | 2 s (0 s to 10 s) | How long after a hold nothing can stun or freeze him again. |
| **Lives** (Versus) | Advanced | 3 (1 to 9) | How often a hero may fall in a versus match: at the last he is out. |
| **Match length** (Versus) | Advanced | 180 s (30 s to 900 s) | The longest a versus match lasts: then the most knock-outs win, then the fewest falls, then the most life left. |
| **Back after** (Versus) | Advanced | 3 s (0 s to 15 s) | Seconds a fallen hero waits before he drops in again. |
| **Knock-out window** (Versus) | Advanced | 5 s (0 s to 30 s) | A fall is a knock-out for the last rival who struck him, if that was no longer ago than this, whatever felled him. |
| **Clear of rivals** (Versus) | Advanced | 120 (0 to 400) | How far from every rival a hero comes back (world units; 16 = one tile). |

### Skills

Every skill’s ember cost, cooldown, ember generated, and a damage multiplier. Pick a skill in the inspector.

| Setting | Tier | Default (range) | What it changes |
|---|---|---|---|

## The round (52in1)

A 52in1 round (`src/emberdeep/98-hub.js`; DESIGN.md, Sessions (52in1); D156) has three numbers of its own, constants at the top of `98-hub.js`, not knobs:
every copy of a round must play the same rules, and in a session the page's storage is the hub's, empty, so a knob would only ever hold its default.

| Constant | Value | What it is |
| --- | --- | --- |
| `ROUND_TO` | 5 | the Descent's last depth: the Cinder King's fall is the finish (`?hubgoal=N` for a test) |
| `ROUND_HERO` | `{ character: 'wanderer', level: 1 }` | every seat's hero: a fresh Wanderer, its one skill point spent as the autopilot spends it (a higher level would be raised with its points spent the same way, the same on every copy) |
| `ROUND_RISE` | 3 | seconds of the wall clock from a fall to the rise at the depth's entrance, with full life and the potions he had (a fall refills none; a boss keeps its wounds) |

The head's `hub:session-minutes` (10) tells the hub how long a round runs; the hub stops one at 1.5 times that, at most 15 minutes: 15 minutes.

**The measurement** (`node tools/ed-hub-test.mjs --measure --seeds 1,2,...,12`, and `--rush`: the autopilot from a fresh level-1 Wanderer, a round played offline on a virtual clock,
so a seed plays the same run every time; the time is the hub's clock, wall time, with the death's and finishers' slow motion in it).
The autopilot farms: it clears most of a depth before it leaves.
With `--rush` it takes each waystone as soon as it is open (depths 1 to 4 have no boss: theirs open at once).
At v0.146.0 plus Part C-2, every fall was at the King:

| Seed | Farming: King falls | Falls | Level | Rushing: King falls | Falls | Level |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 8:56 | 4 | 7 | 7:01 | 6 | 7 |
| 2 | 6:00 | 0 | 7 | 10:30 | 11 | 7 |
| 3 | 9:53 | 6 | 7 | 5:29 | 2 | 6 |
| 4 | 8:36 | 1 | 8 | 5:49 | 0 | 7 |
| 5 | 11:10 | 9 | 7 | 7:11 | 3 | 7 |
| 6 | 7:57 | 0 | 8 | 10:33 | 9 | 7 |
| 7 | 5:40 | 0 | 7 | 5:58 | 2 | 6 |
| 8 | 9:10 | 5 | 7 | 12:06 | 15 | 7 |
| 9 | 10:21 | 3 | 8 | 6:20 | 5 | 7 |
| 10 | 8:57 | 3 | 7 | 9:55 | 5 | 7 |
| 11 | 9:32 | 1 | 7 | 6:09 | 1 | 7 |
| 12 | 9:12 | 4 | 7 | 8:04 | 4 | 7 |

Every run beat the King. Farming: median 9:04, slowest 11:10.
Rushing: median 7:07, slowest 12:06, faster on 7 seeds of 12 and slower on 5 (a level at the end counts the King's own experience).
The rush is the gamble it should be: a rusher reaches the King early, a level or two lighter and with fewer potions, and each fall there costs the walk back and the potions drunk.

How the fall's rule was chosen (C-2's review): the first rule refilled his potions at the rise, so a fall cost about 3 s and the walk back, cheaper than a retreat, and the King fell to attrition:
the rusher beat the King on 12 seeds of 12 and the farmer by about two minutes (medians 5:46 and 7:50 in C-2's first measurement), the farmer's extra level saving about 30 s at the King against two minutes spent farming.
Keeping the potions he had made the rush the gamble above.
A King that also mended a share of his life at each fall was measured and dropped: a tenth (with or without a potion at each rise) left 2 to 5 farmers and 5 or 6 rushers of 12 falling at the King for good,
each of the autopilot's lives taking less than he mended; a fifth did so from the first seeds measured.

So a level-1 hero and the five depths stay, and `hub:session-minutes` is 10.
The design's own rule says otherwise in two places, and both were passed knowingly: a median past about eight minutes (9:04) was to start the hero stronger,
which would shorten the race by blunting its choice (the levels a farmer earns are what a rusher gives up); and the median x 1.2 (10.9) was to set the minutes, which the hub's cap holds to 10 (its limit 15 minutes:
a third over the farmer's slowest run, a quarter over the rusher's).
Neither strategy measures a human's time in the bag, skills and passives (modal: the round's clock runs on under them; the autopilot spends its points with no panel): the limit's headroom is theirs.
C-2's first measurement, under the first rule, had a median of 8:29 and set 9.

The same step measured four copies in 52in1's harness (risk 1 of the plan's design): each says hello within 0.74 s of the round and all are ready within 2.85 s (the harness allows 11 and 20),
still passing with the processor slowed eight times.
Four copies share one page's thread: each draws about 17 frames a second, and the automatic quality (95-perf.js) turns every copy to low from two copies up.

## Together

What two to four heroes in one world meet (Physics & world, Together; DESIGN.md, Several heroes). The bar: two heroes
clear a depth in about the time one takes alone, so a friend makes it neither a walk nor a wall.

Measured with the autopilot (both heroes its own), depths 1 to 5 from new heroes, each depth's time over every try, four
seeds; alone, the Wanderer, Codex and Dan; in pairs, each two of them. One bot took 354 s in the mean (the Wanderer 410,
Codex 312, Dan 340; three of its eleven finished runs lost a try or two to a boss: 316 s without those), and one run of
Codex alone never ended (seed 4, depth 5: the same in the game before this).

| `coopLife` | Two bots, depths 1 to 5 | Against one bot | Without one bot's lost tries | Falls, wipes |
|---|---|---|---|---|
| **0.75** (shipped) | 306 s (the Wanderer and Codex 341, the Wanderer and Dan 303, Codex and Dan 273) | 0.86 | 0.97 | 2 falls, both raised; no wipe |
| 0.9 | 302 s (326, 316, 266) | 0.85 | 0.96 | 2; none |
| 1.1 | 345 s (393, 346, 297) | 0.97 | 1.09 | 6; 1 |

So 0.75 holds the bar (within 15%), and the pair's edge is the tries it does not lose: where one hero falls his friend
raises him. Above 0.9 the pairs begin to fall. With one hero every factor is exactly 1.

`coopBehind` (2) is not measured: how many levels under player 1 a friend's hero may be as he joins. Further behind, he is
raised to that many under, with gear for player 1's deepest depth less as many (`85-join.js`, `JOIN_catchUp`): near enough to
fight at that depth, far enough that the hero who has been there stays ahead.

What a split screen costs (DESIGN.md, "The split screen"; `node tools/ed-party-test.mjs --perf`, v0.158.1's tree with Part I,
15 s each): a phone on its side (844 x 390 at three pixels to one, 507 x 234 game pixels), its canvas drawn by a desktop's
graphics card, its processor slowed, every hero the autopilot's, the automatic quality on. Update and draw of a frame, the
middle one, and its share of one hero's alone; the machine was at other work, so read the shares, not the milliseconds.
**These tables are from before a frame was drawn in memory** (the engine's section 4b, 2026-12-21). Since then, slowed 4 times
(6 s each, a quiet machine): the boss of depth 5 takes 17 ms with one hero (55 fps), 28 in 2 views (34), 42 in 3 (23), 52 in 4 (19) and 26
with 4 on one screen (37); the eighth wave 29 (33), 53 (18), 66 (15), 89 (11) and 53 (19):

| Where, and the processor | One hero | 2 views | 3 views | 4 views | 4 on one screen (zoom .75) |
|---|---|---|---|---|---|
| The boss of depth 5, as it is | 13.1 ms, 60 fps | 15.7 ms, 1.20, 57 fps | 20.2 ms, 1.54, 49 fps | 27.7 ms, 2.11, 36 fps | 16.5 ms, 1.26, 58 fps |
| Slowed 4 times | 47.1 ms, 21 fps | 68.1 ms, 1.45, 14 fps | 89.5 ms, 1.90, 11 fps | 118.1 ms, 2.51, 8 fps | 68.0 ms, 1.44, 14 fps |
| Slowed 6 times | 71.8 ms, 13 fps | 107.3 ms, 1.49, 9 fps | 139.1 ms, 1.94, 7 fps | 189.5 ms, 2.64, 5 fps | 109.9 ms, 1.53, 9 fps |
| The Proving Grounds' eighth wave (about 100 foes), as it is | 17.7 ms, 51 fps | 18.0 ms, 1.02, 55 fps | 20.3 ms, 1.15, 48 fps | 27.2 ms, 1.54, 36 fps | 19.4 ms, 1.10, 51 fps |
| Slowed 4 times | 79.8 ms, 12 fps | 91.5 ms, 1.15, 11 fps | 110.1 ms, 1.38, 9 fps | 119.0 ms, 1.49, 8 fps | 93.3 ms, 1.17, 11 fps |
| Slowed 6 times | 119.0 ms, 8 fps | 146.1 ms, 1.23, 7 fps | 185.8 ms, 1.56, 5 fps | 221.3 ms, 1.86, 4 fps | 146.0 ms, 1.23, 7 fps |

Versus the same way (12 s of a round between bots from its first wave, v0.159.0's tree with Part I), as a share of two rivals on
one screen:

| The processor | 2 on one screen | 2 views | 3 views | 4 views | 4 on one screen |
|---|---|---|---|---|---|
| As it is | 9.5 ms, 60 fps | 11.6 ms, 1.22, 59 fps | 14.2 ms, 1.49, 60 fps | 16.5 ms, 1.74, 58 fps | 13.1 ms, 1.38, 60 fps |
| Slowed 4 times | 41.8 ms, 23 fps | 56.5 ms, 1.35, 17 fps | 67.2 ms, 1.61, 15 fps | 104.4 ms, 2.50, 9 fps | 59.5 ms, 1.42, 17 fps |
| Slowed 6 times | 66.3 ms, 15 fps | 74.3 ms, 1.12, 13 fps | 91.3 ms, 1.38, 11 fps | 134.7 ms, 2.03, 7 fps | 86.5 ms, 1.30, 11 fps |

So two views cost what four heroes on one screen do, three and four up to two and two and a half frames for one, and on a
phone their views are too small for a HUD: `split-screen co-op 2, split-screen versus 2` in the page's head (D215). On a laptop (1600 x 900, the
boss of depth 5, stepped by hand) a frame's draw took 10 ms for one hero, 18 for two views, 26 for three, 43 for four.

## Versus

What the heroes do to each other in the Proving Grounds (Physics & world, Versus; `87-versus.js`; DESIGN.md, Several heroes).
The bar: a round of two ends before its three minutes more often than not, its falls are the rivals' doing and not the monsters', and
of any two characters neither wins two rounds of three.

Measured with the autopilot playing both (a rival is a target nearer than a monster as far, his wind-ups and shots rolled from
as a monster's), 50 rounds for each pair, the seats changed round every other one:
`node tools/ed-party-sim.mjs --fair 50` (about fifty minutes; `--pair`, `--tune vsPvp=.8,vsDan=1.2` to try others):

| Pair | Won | To the last life, on time | Median | Knock-outs, falls a round | Lives a round to monsters |
|---|---|---|---|---|---|
| the Wanderer, Codex | 27 : 23 | 46, 4 | 138 s | 4.2, 4.2 | 0.36 |
| the Wanderer, Dan | 23 : 27 | 47, 3 | 112 s | 4.5, 4.5 | 0.21 |
| Codex, Dan | 23 : 27 | 33, 17 | 157 s | 4.0, 4.0 | 0.42 |

So no pair is worse than 54 to 46 (fifty rounds tell within seven in a hundred). On the way there:

- `vsPvp` at the design's .3: no knock-out in three minutes, a hero heals faster than he is hurt. At .5 a round of the Wanderer and Codex
  took 155 s and more, some ran out of time; at .8, 95 to 170 s. `vsCap` (a quarter) keeps the finishers and the slow spells from
  settling a fight alone.
- The characters' own knobs (what each one's blows do to rivals; the rest of the game never reads them), at `vsPvp` .7: with all three at 1 the
  Wanderer lost 5 : 11 to Codex and beat Dan 13 : 3, Codex beat Dan 13 : 3. Codex strikes from afar, and Dan has to get there. `vsDan`
  1.3 evened him with the Wanderer at once; `vsCodex` at .85 lost 5 : 15 to the Wanderer, at .88 16 : 34, at .92 it won 13 : 5 against Dan, at .9 it is
  even with both.
- `vsWaves` and `vsGap`: with the Proving Grounds' own waves, 2.5 s apart, two bots were among 78 monsters by the ninth wave and fought
  those; a quarter of them with 8 s between leaves the heroes to each other, and a wave still comes every fifteen seconds or so.
- A person rolls more than the autopilot, so his rounds run longer: by two controllers in `tools/ed-party-test.mjs` (ten decisions a second) a
  round is often decided on time.
- A new character's blows count 1 until he has a knob of his own (`vs` and his name): `01-tune.js`, Versus, read by `VS_might` in `87-versus.js`.

## A shared world

The same rules for two to four players on their own devices (Physics & world, Together; DESIGN.md, A shared world
(52in1)): monsters' life, attackers and experience are a party's, loot is each player's own, and only
`netGrace` is online's alone. Measured by `node tools/hub-sim.mjs --page examples/emberdeep.html --measure`: whole
rounds of the built page, every hero the autopilot's, in 52in1's round on a poor network (150 ± 50 ms, 5% of the
unreliable messages lost), 60 frames a second.

| Players | To the King's fall (the hub's clock) | The host sends | Frames (median, p99) | A client's monsters off the host's (p95, p99) | Its own hero (p99), but for the second after a blow |
|---|---|---|---|---|---|
| 2 | 5:36 (the median of seeds 1, 2, 3, 4, 7: 4:10 to 6:44) | 17 to 29 KB/s, 41 messages a second at most | 533 to 989, 1,199 characters | .5 px, 1.5 px | 20 px |
| 3 | 4:25 (seed 7) | 25 to 31 KB/s, 43 | 843 to 1,027, 1,487 | 1.1 px, 3.1 px | 12 and 26 px |
| 4 | 4:59 (seed 7) | 28 to 33 KB/s, 44 | 1,020 to 1,107, 1,688 | 1.4 px, 4.2 px | 11 to 18 px |

A client sends 4.4 KB a second in 30 messages. The hub allows 320 KB and 60 messages a second. The head's
`hub:session-minutes-co-op` is 7, the median at two players x 1.2 (people are slower than the autopilot), so the hub
stops a round at 10:30.

`netGrace` (.12 s): a blow on a player of another device is weighed at once and lands that much later, unless a roll he
had pressed before it fell comes first. Each press takes .2 s to reach the host on that network and the swing he saw is .3 s
old, so the grace covers a press made as the blow showed, not one made after. At 0 the host's clock alone decides; past .2 s blows
visibly land late.

**Versus online** (`87-versus.js`' round and knobs, every hero the trial Wanderer; DESIGN.md, A shared world, Versus; D228 to D234).
Measured the same way (`--play versus --measure --rounds 5 --seed 1`: seeds 1 to 5 at each number of players):

| Players | A round (median; all five) | To the last life, on time | The host sends | Frames (median, p99) | Monsters off the host's (p95, p99) | Rivals off the host's (p95, p99) | Its own hero (p99): but for the second after a blow, with it |
|---|---|---|---|---|---|---|---|
| 2 | 2:20 (1:18 to 3:02) | 4, 1 | 20 to 22 KB/s, 39 messages a second (47 in the fullest) | 682 to 765, 1,081 characters | .3 to 1.1 px, .6 to 3.8 px | .8 px, 2 px | 11 to 16 px, 25 to 48 |
| 3 | 2:53 (1:49 to 3:02) | 3, 2 | 26 to 27 KB/s, 42 (47) | 913 to 1,002, 1,116 | .5 to 1.4 px, 1.5 to 4.5 px | .8 px, 2.3 px | 13 to 35 px, 25 to 43 |
| 4 | 2:23 (1:40 to 3:02) | 3, 2 | 30 to 31 KB/s, 44 (47) | 1,055 to 1,066, 1,154 | .9 to 2.5 px, 2.8 to 6.7 px | .8 px, 2.2 px | 11 to 41 px, 30 to 50 |

The head's `hub:session-minutes-versus` is 3: the median at two x 1.2, which is versus' own clock (`vsTime`, three minutes of the
world's time); so the hub stops a round at 4:30, long after that clock has.

How even it is (`--play versus --fair 8`: two heroes alike, 150 ± 50 ms between them, 5% lost; the autopilot rolls from a rival's wind-up a quarter
second after it began, `--react .25`, as soon as a person could): in five sets of 24 rounds the host's own player won 12, 14, 9, 13 and 11, 59 of 120, and
made 260 knock-outs to the other's 281 (the first four sets with .15 of the wait in `NET_MERCY`'s place, which is the same there).
On a near connection (`--net 40,15,.01`) he has an edge: 32 of 48, knock-outs 120 to 93.
An autopilot that rolls from a wind-up the
moment it begins (`--react 0`) wins 9 of 12 as the host: he alone sees it in time. What the balance rests on:

- `NET_MERCY` (98-net.js, .035 s). A blow on a player of another device waits until the host has heard him up to the moment it fell (about .2 s there, .05 s
  near), and his mercy (`hurtInv`) runs from its landing. Were no blow let in before that mercy is over, he would be struck a third less
  often than the host's hero: the host's player won 5 of 24. With a blow let in whenever the mercy would be over as it lands (0) he won 26 of 40, with .07 6 of 24.
  Near, where the wait is short, .05 gave what .035 gives.
- `NET_LEND` (98-net.js): what his copy may be ahead by as it says he began something: .05 s of a cooldown, .15 s of a roll's return, 14 ember, each owed
  after. In the fifteen rounds above no cooldown was ever short, one roll in 250 was, by .14 s at most, and one skill in five was short of ember, by up to the
  14: a swing through three monsters feeds 18 on his copy before the host says how many it struck there. One in 130 is still refused (his hero there
  is held, or not through with the last).
- How near his own hero is to the host's: what is left is how a roll or a lunge that a blow cut short ended on each copy. A shove is no part of it (D234).

## Clips

A staged run starts at the shipped settings. Choose the hero and the stand in `91-reel.js`, `91a-show-fights.js` or `91b-show-depths.js`. The game keeps its numbers.
The Wanderer plays unless named. The hero has seven pieces of gear at the level and rarity in the table, the same kit every take. Named skills are rank 5. The pilot spends any spare points.
The measurements come from `node tools/ed-reel-test.mjs` at seed 1, under `?noui`. The clock starts with the hero already on the ground. Distance and kills count from the end of the first second.
A clip has a wall clock limit of its length plus four seconds. See **Scenes and the attract mode** in `DESIGN.md` for the runner.

| # | Clip | Place | Hero (level, item level, rarity) | Plan | Secs | Measured |
|---|---|---|---|---|---|---|
| 1 | `powder-vaults` | depth 1, 3-4 cells from the densest kegs, two packs aware | 6, 3, 1-2 | fight; an Ember Bolt at a keg a foe stands by (in sight within 160, no foe between) | 26 | time; 2,364 units, 49 kills, 4 kegs lit by his bolt |
| 2 | `lantern-quarter` | the town, from the forge past the waystone, Cobb's stall and Seren's tower, through the archway, up the lane to the two doors | 20, 12, 2-3 | path (2 s at the anvil, 1.5 s at the stall, the tower and each door; the last held) | 26 | time; 1,383 units, 5 townsfolk passed within 140 |
| 3 | `sundered-bridges` | depth 3's third visit (the clip's own), 3-6 cells from its first rope's near lip, a pack about him (Part G) | 10, 5, 1-2 | the rope swung, then exit; from its 8th second the first quiet lip rolled over, caught and climbed | 28 | stairs at 26.4 s; 1,890 units, 27 kills, 1.3 s on the rope, 3.8 s at a lip |
| 4 | `molten-throne` | depth 5, 7-8 cells from the Cinder King | 16, 8, 2-3 | fight; paced | 32 | boss at 24.4 s; 6 kills |
| 5 | `proving-grounds` | the Proving Grounds from wave 3 (42 foes), loot x4, a wave as the last foe falls | 20, 10, 2-3; blade, meteor, blink, frost nova, void rift, bladestorm; depth 8 | fight | 30 | time; 60 kills, each skill cast twice or more |
| 6 | `brood-warrens` | depth 7, 3-4 cells from the nest nearest the middle, packs within 240 aware | 14, 7, 1-2; blade, whirlwind, cleave, leap, uppercut, kick | fight | 26 | time; 45 kills |
| 7 | `codex` | depth 9, inside the time well nearest the start, two packs aware | Codex 16, 8, 1-2 | fight | 26 | time; 65 kills |
| 8 | `rime-deep` | depth 6, 2-3 cells from the rime crystal with a pack nearest, its pack aware | 12, 6, 1-2 | fight; strikes the crystal when three foes are in its burst | 24 | time; 38 kills |
| 9 | `webbed-lair` | depth 10, 7-8 cells from the Brood Mother | 24, 12, 2-3; blade, blade throw, leap, frost nova, war cry, echo | fight; paced | 32 | boss at 30.1 s; 18 kills |
| 10 | `howling-galleries` | depth 4, 2-3 cells from the gale vent nearest the start, its pack aware | 10, 5, 1-2 | fight | 26 | time; 62 kills |
| 11 | `dan` | depth 12 from its start, two packs aware | Dan 22, 11, 1-2 | fight | 28 | time; 75 kills |
| 12 | `shuddering-descent` | depth 15, 7-8 cells from the Deep Wyrm | 30, 16, 2-3 | fight; paced | 32 | boss at 29.5 s |
| 13 | `drowned-aqueduct` | depth 14's third visit (the clip's own), 1-3 cells from the canal without a bridge, on the bank with more foes, two packs aware (Part G) | 18, 9, 1-2; blade, chain lightning, cleave, frost nova, uppercut, whirlwind | fight; from its 11th second the canal's length swum, then the fight again | 25 | time; 1,193 units, 26 kills, 5.4 s swum, 34 storm arcs through the water |
| 14 | `leaping-spires` | depth 13's seventh visit (the clip's own), 1-3 cells from a launch pad whose long flight ends in a roll near a zip line's high post (`REEL_flight`), the landing's packs aware (Part G) | 18, 9, 1-2 | onto the pad; fight where it lands; from its 12th second to the line and down it, then fight | 28 | time; 1,647 units, 45 kills, 1.4 s thrown, .9 s of rolls, 2.1 s down the line |
| 15 | `over-the-brink` | depth 3, west of the spears at the lip | Dan 9, 4, 1–2 | counter, lift a husk and throw it through the pack | 20 | time at 20.0 s, 1199 units, 22 kills |
| 16 | `three-judgments` | depth 14, first lock | 18, 9, 1–2 | a wall, two heads, the edge of the canal | 19 | time at 19.0 s, 879 units, 13 kills |
| 17 | `break-the-crown` | depth 5, level with the throne | 16, 10, 1–2 | reach the flank, mount, ride and topple the King | 31 | boss at 23.5 s, 841 units, 4 kills, 98% by the hero |
| 18 | `wyrm-rider` | depth 15, in the Wyrm’s path | Codex 30, 20, 2–3 | sidestep its eruption, climb its neck and turn it across the floor | 31 | boss at 19.6 s, 591 units, 1 kill, 94% by the hero |
| 19 | `maw-light` | depth 11, west towards the lit post | 20, 11, 1–2 | carry the lamp into the dark and throw it at the feet of the pack | 17 | time at 17.0 s, 1252 units, 19 kills |
| 20 | `hoard` | depth 6, visit 6, between the two hoards | Codex 12, 6, 1–2 | open both and meet the curse with Frost Nova | 16 | time at 16.0 s, 1163 units, 33 kills |
| 21 | `hungry-chest` | depth 7, east of the mimic | 14, 7, 1–2 | kick, take a bite, rise and sweep the mimic away | 16 | time at 16.0 s, 839 units, 8 kills |
| 22 | `falling-bridge` | depth 3, visit 10, east bank | 10, 5, 1–2 | cut the post under three Shocking skeletons | 17 | time at 17.0 s, 1057 units, 28 kills |
| 23 | `mine-cart` | depth 8, facing along the rails | Dan 16, 8, 1–2 | take a full circuit, hit the pack, get off at the station | 20 | time at 20.0 s, 2877 units, 53 kills |
| 24 | `shut-ring` | depth 4, outside the gate | Codex 14, 7, 1–2 | strike the gong, survive three waves and open the gate | 20 | time at 20.0 s, 916 units, 43 kills |

In the first fourteen takes, the two fungal depths are three clips apart. A clip marked `pace` holds the boss within 0.12 of a line from full life at 4 s to none at 24 s and lands the last blow at 27 s if needed.
The boss falls between 22 and 27 s. The scene ends three seconds later. The two rides in takes 17 and 18 leave boss life to the fight. The time in the table includes the three seconds after the fall.

The ordinary pilot can hop toward a blocked goal after four seconds. Takes 15–24 give the first press to `botStep` and disable that hop. A clip grants unlimited resources and refills life below half.
Take 21 allows actual hits. The bite knocks the hero flat and the next attack comes from the rising sweep. The other clips use `DEV.god`.
The show pilot (`h.bot.show`) uses an area attack at two foes and an ultimate at three or at four around the hero. It rotates its skills, so a single expensive spell cannot claim every cast.
Moments are played on their own terms below.

## Moments

52in1's moments (`src/emberdeep/91-reel.js`, a scene's `moment`; `98-hub.js` plays them; DESIGN.md, Sessions (52in1);
D169 to D171; Part G's keg toss, D175, its drowned aqueduct, D178, and its spire lines, D180) are not tuned through these pages either: each opens on the shipped numbers and
its own hero, the same every round but for his stand (one of six vetted, chosen by the round's seed) and the rolls of
the fight. **Tune a moment's hero (or its stand or its place), never the game.** Each hero below is the Wanderer (gear
of seven pieces at that item level and rarity, the same kit every round; none: the starting kit; skills spent as the
autopilot spends them).

| Moment | Verb, s | Place, stand | Hero | Autopilot clears | Its time (median, slowest) | Its lowest life (median) | Left alone |
|---|---|---|---|---|---|---|---|
| `powder-vaults` | destroy, 30 | depth 1; 2-3 cells from one of the three densest keg clusters, none of the three with a foe within 70 at the start; the three nearest packs coming; the depth's card kept (its tip: lure them to the kegs) | 3 (starting kit) | 11 of 12, 10 within 22.5 s | 5.8 s, 28.3 s | 88.5% | 12 of 12 fail (fall at 13-18 s) |
| `sundered-bridges` | reach, 30 | depth 3; 38-52 steps from the waystone, over the long bridge, the quietest ways (below); its circle clear within 90 | 7, ilvl 4 | 12 of 12 | 10.4 s, 14.2 s | 100% | 12 of 12 fail |
| `molten-throne` | defeat, 60 | depth 5; 7-8 cells from the Cinder King (he wakes at GO), every other foe gone | 7, ilvl 4, rarity 1-2 | 12 of 12 | 20.6 s, 25.3 s | 46.5% | 12 of 12 fail (fall at 11-18 s) |
| `brood-warrens` | survive, 30 | depth 7; 2-3 cells from the nest nearest the middle, every pack within 240 coming | 9 (starting kit), 2 potions | 12 of 12 survive | | 54% | 12 of 12 fall |
| `rime-deep` | reach, 25 | depth 6; 26-34 steps from the waystone, the quietest ways; its circle clear within 90 | 12, ilvl 6 | 12 of 12 | 6.4 s, 7.0 s | 100% | 12 of 12 fail |
| `webbed-lair` | defeat, 60 | depth 10; 7-8 cells from the Brood Mother (awake at GO), every other foe gone | 14, ilvl 11, rarity 2 | 12 of 12, all within 45 s | 40.5 s, 43.7 s | 83% | 12 of 12 fall (27-54 s) |
| `howling-galleries` | reach, 30 | depth 4; 40-50 steps from the waystone, the quietest ways; its circle clear within 90 | 8, ilvl 4 | 12 of 12, 12 within 22.5 s | 15.2 s, 19.9 s | 100% | 12 of 12 fail |
| `shuddering-descent` | survive, 30 | depth 15; 7-8 cells from the Deep Wyrm (awake at GO) | 17, ilvl 9 | 12 of 12 survive | | 83.5% | 12 of 12 fall (13-27 s) |
| `keg-toss` | throw, 25 | depth 1; the densest keg cluster made a compact pile of four, him in front of it facing the first wave (every keg of it behind him), in reach of a keg (its prompt at GO), three kegs more off the waves' way, the depth cleared within 360; three waves of four husks from three sides 80-115 from the pile in sight of the kegs, coming, at GO, 6 s and 12 s (Part G) | 3 (starting kit) | 12 of 12, 12 within 18.8 s | 7.0 s, 7.0 s | 100% | 12 of 12 fail (9 fall at 15-22 s) |
| `drowned-aqueduct` | reach, 40 | depth 14; its bridges gone under, so that there is no dry way over any of its three canals; in the first lock, 190 at least from the foes of the second, which keeps them, while the third has none; its circle clear within 90 (Part G) | 18, ilvl 9 | 12 of 12, 12 within 30 s | 18.6 s, 29.3 s | 89.5% | 12 of 12 fail |
| `spire-lines` | reach, 35 | depth 13, its fifth visit; the bridges of his island and of the next fallen, no launch pad, two zip lines in a row the only way to the waystone's island; on his own, which is quiet, 4 cells at least from the first line's post, facing it, 190 at least from the foes of the other two, who keep them; its circle clear within 90 (Part G) | 17, ilvl 9 | 12 of 12, 12 within 26.3 s | 12.7 s, 14.2 s | 100% | 12 of 12 fail |
| `rime-sprint` | reach, 15 | depth 6, same crossing and stands as `rime-deep` | 12, ilvl 6 | 12 of 12 within 11.3 s | 6.4 s, 7.0 s | 100% | 12 of 12 fail |
| `over-the-brink` | throw, 12 | depth 3, six starts on the bank facing a kneeling husk, two more available for a retry | 7, ilvl 4 | 12 of 12 within 9 s | 1.7 s, 1.8 s | 100% | 12 of 12 fail |
| `break-the-crown` | climb, 15 | depth 5, six clear starts along the King's flank, he has 67% life left | 7, ilvl 5 | 12 of 12 within 11.3 s | 7.2 s, 7.5 s | 100% | 12 of 12 fail, 6 fall |

For the last three rows play the short rounds at twelve seeds with `node tools/ed-reel-test.mjs --measure --seeds 12 --moments-only rime-sprint,over-the-brink,break-the-crown`. A throw or a climb must clear in three quarters of the time in at least two runs out of three. A hero left alone must never clear either.

At 24 seeds (`--seeds 24`) each of the first eleven moments meets its bars too: the Powder Vaults 20 of 24 cleared (19 within 22.5 s), the
Brood Mother 24 of 24 (23 within 45 s, the autopilot's lowest life 82% in median), the Deep Wyrm survived in 24 of 24
(73.5%) and 23 heroes of 24 left alone falling, the rest as at 12. Measured again for Part G-2 (D175): its knock (the
hop and the mercy after a get-up) moved the Molten Throne's autopilot from 20.4 s and 24.8 s to 20.6 s and 25.3 s and a
Deep Wyrm's hero left alone falls from 13.2 s (13.9 before), every other number as it was; every moment still meets its
bars.

How it was measured: `node tools/ed-reel-test.mjs --measure --seeds 12` (no browser; each moment offline,
`?moment=ID&seed=S`, its round's seed and `Math.random` both S, 1 to 12, stepped at 120 a second), each seed twice: the
autopilot as a player would play the moment (`?hubtest=bot` and the moment's `botStep`: to reach, straight for the
waystone, striking only what stands in the way, round and past what holds the way; to defeat, never giving up on the
boss; the Powder Vaults, the cluster kept between him and the foes and a keg set off when they stand in it), and a hero
left alone. The bars: a moment to reach, defeat or destroy cleared within three quarters of its seconds in two seeds of
three or more, and failed by every hero left alone; a moment to survive survived in two of three or more, and a hero left
alone falling in half or more; and a moment to defeat or survive a fight that costs the autopilot life (its lowest life,
the median of the seeds, under 90%). Every moment meets them. Tuned from the brief's first guesses: the King's hero at
15 (ilvl 7, rarity 2) slew him in 3 s and at 8 in 15 s, at 6 failed a quarter of the seeds; the Brood Mother's at 22
took 41 s in median and 57 at worst while the autopilot gave her up for 25 s whenever she climbed out of reach (it no
longer does: `REEL_hunt`), 31 and 38 since, but she never threatened it (95% of its life at its lowest in median, all
of it in some seeds) and 5 heroes of 12 left alone lived through her minute; a weaker hero all round only drags the
fight out (at 16, 18 or 20 with their own item levels, or 22 at item level 8: 33 to 47 s in median, 82 to 91%), so less
life and the same gear: at 16 (ilvl 11) 34.6 s and 88.5%, at 14 39.5 s and 82% (24 seeds), at 13 three seeds of 12 past
45 s, at 10 she outlives the minute; the Deep Wyrm's at 24 left 5 heroes of 12 who stood still standing at the end, at
20 (ilvl 11) 6 of 24, at 17 (ilvl 9) 1 of 24 (with ilvl 10 none, but the autopilot keeps more of its life, 79.5%), the
autopilot surviving every seed at each; the Rime Deep's waystone stands in its densest room, the reach at 32-40 steps
lost a fifth of the seeds to the ice and the crowds, so 26-34 steps and a stronger hero; the Sundered Bridges at 40-50
steps took 7.5 s, so its farthest cells, 52-64. A moment to reach starts on the quietest ways to the waystone, in sight
of none of its foes, the waystone shown (`REEL_ways`, `REEL_way`): the quietest third of the cells at its distance (by
the foes within 40 of the shortest way to the waystone), its six stands at least six cells apart (the quietest, then
those nearest it), the depth cleared within 190 of every one of them (a foe sees a hero standing still at 150 and
strolls 34 from its post) whichever the round picks, so the place is the same every round and nothing finds a hero who
stops to get his bearings (before, 18 to 21 foes stood within 60 of one in the Rime Deep 3 s after GO, and its six
stands lay in a patch of 3 cells by 1). The Howling Galleries keep 26 of their 64 foes, the Rime Deep 37 of 64, the
Sundered Bridges 26 of 27; the autopilot runs past what is left (its life untouched, as before): the Howling Galleries
quicker (7.2 s in median, 11.6 before), the Rime Deep about as quick (6.6 s, 5.7 before; 12 seeds of 12 now, 11
before), the Sundered Bridges as before (12.2 s, 11.1). And the waystone's cell is seen from the start, so the HUD's
arrow at the screen's edge (and the minimap) point the way from the 3-2-1 on, as they do for a player who has glimpsed
it: the autopilot steers by a field to it, a player has only what is on the screen.

The keg toss (Part G, `24-moves.js`: a keg lifted, carried and thrown) counts the foes slain by a thrown keg's blast
and by the blasts of the kegs it sets off (`MOV.tossKills`: what a player sees his throw blow up), not by a keg his blade
or a foe lit: the moment is the throw (the Powder Vaults' is the lure). Its autopilot (`REEL_toss`, `REEL_kegPlan`)
lifts the keg nearest him, walks to it if need be, throws it at the crowd 40 to its range away once it is up (a step
away first from a foe at arm's length) and never rolls or casts with a keg in its hands. Tuned from the brief's first
guess (two packs of husks 60 to 110 away, coming at GO): the autopilot cleared it in 1.4 s in every seed (a keg slew a
whole pack at once, two kegs the moment), so the husks come in waves of four from three sides, at GO, 6 s and 12 s: a
keg's blast takes a wave, never two, and six asks for two waves at least; with the depth's own packs cleared within 230
only, the autopilot went off with a keg after a pack 260 away and cleared it at 4 s, so the depth is cleared within 360
of the cluster, and the autopilot with no crowd in range waits with its keg for the next wave. Its review found the
first good throw set off every keg by him (the cluster as the depth had it, spread toward the waves, three kegs more
between it and them): a player who lifts at GO and throws at the nearest husk (`kegtoss-human.mjs`, a review probe)
lost his stock and a tenth of his life in every seed. So the cluster is made a compact pile of four (the depth's kegs
within 45 of its first taken away, three laid behind it away from the first wave), he stands in front of it facing the
first wave, every keg of it far enough behind him that a throw at that wave sets none off (`REEL_clearArc`), and the
three kegs more lie off the waves' way and clear of such a throw: that player now clears it in 7.3 s in every seed of
12 with all his life and his pile (8.6 s and 91% at the least with a slower hand: 0.8 s to react, throwing at 60), and
at 24 seeds the autopilot clears it in every one (7.0 s in median and at worst, its life untouched) while every hero
left alone fails it, 11 of them falling. A moment to throw is held to the bars of a moment to destroy (cleared within
three quarters of its seconds, every hero left alone failing).

The drowned aqueduct (Part G, `24-moves.js`: deep water swum) floods two halls (`REEL_flood`, `REEL_dig`) because no
visit of depth 14 makes a swim worth it as it stands: over its first twelve visits the canals save at most 14 of the 92
steps to the waystone, and he swims at half his run, so the moment would be won on foot, round by a ford. Flooded, the
only way is to swim, twice, and the hall between keeps the pack the depth gave it (a bulwark among them), so the pause
between the swims is a fight or a run past one. Its autopilot (`REEL_swim`) runs for the waystone as the others' do, its
way read with the water open to it. At 24 seeds it clears every one (18.7 s in median, 24.8 s at worst, its lowest life
90% in median), four to seven seconds of it afloat, and every hero left alone fails it. Its hero, 18 at item level 9,
was the first tried, and met every bar.

The spire lines (Part G, `24-moves.js`: zip lines ridden) take the bridges away (`REEL_spires`) because at depth 13 as it
stands the bridges and the pads lead everywhere, so the moment would be won on foot. Two lines in a row (`REEL_chain`)
are the only way: the first from his own quiet island, the second from an island that keeps the pack the depth gave it,
so the walk from one line's end to the next one's post is a fight or a run past one. Its autopilot (`REEL_lines`) walks to
each post, striking only what stands in the way. At 24 seeds it clears every one (14.3 s in median, 19.7 s at worst, its
lowest life 84% in median, 57% at the least), and every hero left alone fails it. A slower hand was probed too, as for the keg toss
(a script that walks straight at each post, rolls from nothing and strikes only what is before it): .8 s to react at GO
and .4 s to press at the prompt, 10.9 to 13.1 s over 12 seeds, its life 56% at the least; 1.8 s and 1 s, 14.6 to 17.1 s
and 44%: half the moment's time. Its hero, 17 at item level 9, was the first tried, and met every bar.

Every moment was measured again for the spire lines at 12 seeds (D179: a drop is caught at its lip now, and a blow throws him
over it): every number as above but the Sundered Bridges' slowest run, 14.1 s (14.0 before).

Every moment was measured again for the drowned aqueduct at 12 seeds (D178: the foes' paths while he is over a gap changed): every number
as above but the Sundered Bridges' slowest run, 14.0 s (14.3 before).

## For developers

**Adding a setting**
1. Add a `knob(...)` line in `src/emberdeep/01-tune.js` with a section, group, tier, id, label, default, range, step, unit, a plain explanation and the file that reads it.
2. Read `TUNE.<id>` where the rule lives.
3. If changing it must recompute something, handle that in `tuneApply`.

The panel, search, badges, reset and copy/paste pick the new setting up automatically, and `tools/ed-tune-test.mjs` checks that every default sits inside its range and is documented.

**Inspectors** list every number in a registered part's spec, except visual fields (palettes, rigs, looks).
They explain the fields named in `DEV_FIELD` (`62-developer.js`).
An edit is stored as an override keyed `kind.id.path` (for example `archetypes.husk.attacks.0.wind`) and laid over the registry when the game loads.

**Baking settings in:** to turn a pasted settings block into the shipped game, change the matching `knob(...)` defaults and spec numbers, then reset the panel.
