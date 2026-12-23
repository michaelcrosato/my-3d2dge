# Dan, the Brood-Scythe

Dan is Emberdeep's third playable hero.
Open **CHARACTER** on the title, choose **Dan**, then **PLAY AS DAN**, or open `examples/emberdeep.html?character=dan#town`.
It has a save of its own (`ed:save:dan`); the Wanderer's and Codex's saves are untouched.

A thing the deep grew to harvest the deep.
Dan was adapted from a set of concept art (a turnaround, a three-quarter render, and studies of the scythes, the feet and the silhouette) and built through the character recipe (`docs/CHARACTERS.md`):
one file, `src/emberdeep/22-char-dan.js`, that registers with `def('characters', 'dan', ...)`.

## From the concept art to the game

The concept is a painted creature about a thousand pixels tall; in the game a hero is about 45 pixels tall and seen from above at an angle. Everything kept had to read at that size in all four views.

| In the concept | In the game | Why |
|---|---|---|
| Two long bone scythes growing from the forearms | Two ivory crescents, bowed away from the body, a bright cutting edge; each swings on its own | The silhouette's signature: the palest, largest shapes, readable on every floor |
| A crown of horns and spikes | Three horns of bone sweeping up and back, the middle one tallest; they rise when it roars | Tells it from the Wanderer and Codex from above; the same ivory as the scythes, so the crown reads against the body |
| A ridge of spines down the back | Three plates of carapace lapping from the hips to the neck, a bone spine swept back from each, and bone spikes down the tail | Reads in the three-quarter and top-down views |
| Hunched, reverse-kneed legs, three-taloned feet with a spur | Thigh, knee, hock and a long foot bone, solved with IK; three talons and a spur | The stalk is its motion language |
| Purple egg clusters on the hips | Six sacs, three a hip, that swell and glow as they ripen | Became its resource, the brood (below) |
| Tendrils hanging from the jaw | Three tendrils that fan out when it roars (red while it drinks) | A small, living detail |
| A heavy tail | Five segments that sway against the hips, stream back in a crouch and prop it when it rears | Weight and secondary motion |
| Dark chitin, violet flesh in the seams | Violet-grey chitin with pale lit plates over a darker under-shell, violet veins and lit violet eyes | The concept's near-black body vanished on dark floors: the sheet measured it at 36-40% contrast on some themes. The lighter body stands out on all twelve |
| A towering monster | About 1.25x the Wanderer, its head near his height, the crown and the raised scythes over it | Menacing without hiding foes or crowding a phone's screen; its hitbox (radius 5) is close to the other heroes' |

What was left out: the individual scales and the clustered eggs' texture (below a pixel at game scale), and the ground and smoke studies (mood for the depths, not the hero).

## Reading at game scale

The first body was drawn in two close greys, part over part with nothing between them, and at 45 pixels the arms, the thighs and the head ran into the torso.
Since 0.131.0 each part is drawn the way the scythes always were, as a shape of its own:

- **A contour under every part.**
  A limb, a plate, the skull, a spike: each goes down first a pixel wider in its own deepest tone, then in its color.
  Where an arm crosses the chest or a thigh the belly, that pixel is the line between them.
  On the outside it sits inside the renderer's outline as a shaded edge.
- **Light from above.** Every limb has a shaded underside and a lit line along its top (thin ones a line of each), so it reads as round.
- **Three values.** Pale carapace, brow and shoulder plates; mid chitin; a darker belly, jaw and far-side limbs. The shins and feet are a tone under the thighs, not the under-shell's: they vanished on a dark floor.
- **Bone for the silhouette's points.** The horns, the dorsal spines, the tail's spikes and the talons share the scythes' ivory.
- **A face.** A long skull under a pale brow plate, a jaw that drops when it roars or is hurt, and eyes lit on whichever sides the camera sees (one in profile, two from the front, none from behind).
- **The sacs** are plain and dark until they ripen; a ripe one swells, takes a rim and glows.

## Animation

`DanRig` is a body of its own (the engine's Humanoid is a fixed biped, and the captured clips are human, so it plays none).
Every pose is a weight eased toward its state, and the joints are built from those weights.
The whole body answers each one: the shoulders turn about the spine, the spine leans, the hips shift, the head leads a turn and looks about when it stands idle, and the tail trails behind a turn.

- **Stalk**: a forward-tilted spine, scythes hanging forward with their tips near the floor, the tail swaying; its weight shifts from hip to hip and the blades drift with its breath, which is harder when wounded.
- **Run**: a loping stride that reaches flat-footed and pushes off the toes; the scythes are carried low and wide and swing against the legs, the shoulders turn against the hips, the body bobs.
- **Dodge**: it drops low and skitters, the scythes swept back along the body.
- **Strikes**: the right scythe, the left, then both in a scissor cut.
  A cut is an arc through three places (`DAN_CUT`, `DAN_SCISSOR`: wound back, at full reach, swept through), so the blade reaches out at the middle of the strike;
  the shoulder comes round behind it and the spine throws its weight in, then settles.
  Each blade follows its swing on a critically damped spring, so it gathers speed and settles.
- **Whirl**: the body turns twice with both scythes held out flat, one a little above the other; the turns fill the strike and slow into the last of it, the tail swings wide,
  and the blades fold back in front as it recovers.
  Their trails are drawn round the body, not as chords.
- **Pounce**: it coils, leaps stretched out with its legs trailing and both blades reaching forward, gathers as it comes down (the legs swing under it, the blades are drawn back overhead) and lands driving them down,
  bent over them with its tail up.
- **Rear and roar**: the spine straightens and leans back, the scythes are flung up and back like wings with the elbows bent, beating;
  the head is thrown back, the jaw drops, the crown rises, the tendrils fan, and the whole body trembles.
  **Brood Burst** curls low over the brood first and lets go on the blast; **Hatch** squats with the scythes swept clear of the sacs and shivers.
- **Hurt**: it jerks back and turns away from the blow (the other way each time), the scythes pulled up to cover.
- **Guard**: the scythes cross in front. **Drink**: it hunches over the draught.
- **Fall**: it slumps flat with its legs splayed out to the sides and its scythes on the floor, and gets up from there when revived. Dead, it lies crooked: its head turned, one leg drawn in, one scythe folded under it.
- **Its moves** (`24-moves.js`, Part G; `docs/CHARACTERS.md`, A custom body): its head yaws on its neck to what it looks at (an unaware foe, a townsperson, a glance about; `headYaw`), the scythes never moving with it;
  left alone it arches back with its scythes raised, and waits with them folded across its chest while a talon taps;
  in town it sits down on its hocks, chest up, the scythes resting on the floor before it and the tail curled round, and dozing its head sinks and its eyes dim;
  at a pit's edge it rears, scythes spread and wheeling, tail lashing; along a narrow bridge the scythes go out wide, tipping one way and the other;
  out of breath it hunches, head low, flanks heaving, maw open, the sacs pulsing.
  An action, a roll or a blow empties the moves' weights at once (D174: a skill leaves from the scythes).
- **A keg in its arms** (G-2, `24-moves.js`): it bends low to a powder keg, wrists at its sides and the blades down along them, and lifts it over its crown on the crossed flats of its scythes (the forearms raised,
  the wrists under it); the throw is a two-armed heave from where the hold has the wrists, the body thrown forward after the scythes;
  an action empties both at once (a skill pressed during the heave leaves from where it would standing: D174, D175).
  Knocked off its feet, it flies a moment in its flinch, lands flat with the scythes splayed as before, and blinks once it is up.
- **In deep water** (G-3, `24-moves.js`) it swims flat on its belly, half in the water: the head and the crown held up, the scythes folded mantis-wise along its flanks,
  the legs trailing under the surface and kicking in turn, the tail sculling from side to side; what is under the water shows faintly through it, beneath the rest.
  Near a bank it lies clear of it, its snout first.
  Slain there it goes limp where it lies.
- **Over the void** (G-4, `24-moves.js`) it hangs by its scythes: hooked flat over a lip, the body straight under them, its crown over the edge where the floor stands before it,
  the legs treading the air and the tail straight down; on a rope or a zip line the blades cross over it at the wrists and the whole body swings under them by the rope's angle, the legs and the tail trailing.
- **How he dies** (`24d-hero-falls.js`) goes by what kills him: struck, he goes back on his haunches, his legs fold and he is down on his side;
  struck from behind he is flung forward, his scythes catch him and give way, and it is his chest, his chin and his tail last; struck from a side he reaches for the floor with one scythe and folds over it onto that side; worn away he sinks on one leg, then the other, and lays his head between his scythes;
  in the fire he beats at it with both; lightning takes his legs from under him. Up again, he plants the scythes and heaves himself up between them.
- **Everything else a body can be told** (`24a-stand-ins.js`, one row a move) it shows as a beast would: afraid, it cowers under its own scythes, the tail between its legs; wet, it shakes itself dry from the head to the tail;
  held fast by the feet it tears at them, one blade up and then the other; thrown, it turns over in the air and lands on its belly; over a low wall it goes on one arm, the hind legs gathered up behind;
  clinging to a great back it digs in with all four; at its work the blades lie back along its forearms, out of what it works at. Its bones keep their length in all of it (turned over, the whole of it rests on what
  meets the floor first; over a waystone's open ring there is no floor, and it goes down through it). It drinks out of any of them at the drink's own pace, both its scythes with it.
- **What it feels** (`24b-feelings.js`, a row a gesture) it shows with the whole of itself: it bounds and throws its scythes up for joy, stamps for applause, laughs in small roars, howls back on its hocks in despair, bows as a dog does that wants to play,
  and dances the groove, the jig and the whirl, round after its own tail. It has no hands for a mug or a prayer, and no knees for a squat's kicks.
  In the dance for two its partner has it by both paws, and the blades hang out to its sides.
- **Arrival**: in town and in the Proving Grounds it drops in with its blades overhead, lands in a crouch and roars (moving cuts the roar short). Into a depth it falls as the depth's theme has it (`58-way-down.js`).

The character sheet (`npm run character:check -- dan`) finds no pops, no sliding feet, nothing under the floor, and every bone keeps its length (the body lists its 13 rigid bones in `rig.bones`).

## Combat

Dan starts with six skills of its own, at rank 1:

| Slot | Skill | Role | Runes |
|---|---|---|---|
| LMB | Reap | Right, left, then a scissor cut that hurls enemies back; generates Ember | Rending Reap: bleeding. Gorge: the scissor heals |
| RMB | Pounce | A leap to the cursor that lands impaling (a stun); untouchable in the air | Rake: the landing rakes all around. Stalker: farther, sooner |
| 1 | Harvest Whirl | Two turns with both scythes out, four cuts around | Vortex: drags enemies in. Harvest: its kills ripen twice |
| 2 | Hatch | Spends every ripe sac: each becomes a broodling that hunts, bites with void and bursts | Swarm: two more. Volatile: bigger bursts |
| 3 | Frenzy | A roar: faster attacks and movement and life leech for six seconds | Bloodlust: longer. Howl: stuns those close |
| 4 | Brood Burst | Ruptures every ripe sac in a void blast that grows with each one | Venom Brood: a venom pool. Rupture: 40% more damage |

**The brood.** Every kill Dan makes ripens one of the six sacs on its hips (kills by its broodlings do not), shown as six eggs over the skill bar.
Hatch and Brood Burst spend all of them, so a player chooses between a swarm and a blast.
The autopilot waits for a brood before using either (`bot: { ready }`).

Shared skills, gear, crafting and the passive tree all work as for any hero. Gear changes its stats and its weapon's element colors its scythe trails; its body keeps its own look.

## Verification

- `npm run character:check -- dan`: all ten checks of the character test (its entry and body, the menu and its own save, movement and the dodge, its six skills, every shared skill and its Echo, the paper doll,
  arriving, drinking, a knockdown, death and revival, every view, the title and gallery, a phone held upright) and a clean sheet.
- `#gallery/skills/dan_reap` (and the other five) plays each skill on the training dummies with its runes.
