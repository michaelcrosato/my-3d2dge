/* =============================================================================
 * HANDS, HEARD AND TOLD: one set of sounds and one set of events for what bodies do to each other and what hands find to
 * do in the deep (docs/HANDOFF-HANDS.md), so whatever a part adds there is heard, felt and known like the rest. A part that
 * adds a hold, a throw, a lid or a gate plays these and tells these, and makes none of its own while one here says it; a
 * new one is a line below with its when, and goes into DESIGN.md's part Hands: sounds and events, the short of all this.
 *   the sounds   hnd_<what>, each with its when at its line's end. At volume 1 each is as loud as it should be beside a hero:
 *              the great ones (a gate, a pillar, a guard broken) just under an explosion, a body or a blade with the game's
 *              blows, the smallest still heard over a depth's music, and all of them out of a phone's loudspeaker, where thud
 *              is not. node tools/ed-sounds.mjs measures them beside the game's others and draws what an ear gets of each
 *   sfxAt(name, at, o)   a sound from a place: at is who or what makes it (anything with x and y). Whole within 80 of the
 *              nearest hero, gone past 280, as a shake is in a split screen; online the ear is this copy's own hero. o: vol,
 *              pitch, vary (.07 where left out, so what comes again and again never comes twice the same; next to none for
 *              the ones in tune), far (3: heard three times as far: a gate, a bridge), side: true (from the side of the
 *              picture it is on: something moved that he cannot see). It gives the sound's handle (audio.sfx: stop()), null
 *              where nobody hears it. The same one again within a tenth of a second is softer, and the next softer still: a
 *              whirl through ten crates is no explosion. A small one of his own hands (at is the hero himself: a grip, a
 *              page, a lock) comes from player 1's controller where he has its speaker on, as a pick-up does
 *   sfxBody(u, { hard, into })   unit u's body comes down where it is: the floor under it says which, its weight how deep,
 *              hard (0 to 1, .6) how loud; into, in a crash's own words, in place of the floor: 'wall', 'foe' or 'hero',
 *              'thing' (wood), 'water'. A skeleton rattles
 *   sfxRun(o, name, went, every, k, at)   what turns or rolls: call it each step with how far it went (units of rail, turns
 *              of a crank, seconds of a grind); each time another `every` is behind it the sound comes, higher and louder
 *              with k (how fast it goes, 0 to 1), and it answers true: the moment to tell 'turned'
 *   handsEvent(name, e)   tells BUS one of HND_EVENTS: m the foe it happens to, or h the hero, by who did it. The hero it is
 *              about (h, where it was his doing) and its place (x, y) are filled in. What does not fit the table is told all
 *              the same and named once in the console, which fails the suites: handsFault(name, e) is that check by itself,
 *              '' where all is well
 * What a pad feels of them is 97-rumble.js. No draw calls any of this. Private names start with HND_. No words.
 * ============================================================================= */
// a body: comes down (sfxBody chooses by the floor), into a wall, into another; and what goes with it
A.define('hnd_body_stone', [{ wave: 'sine', freq: 116, to: 46, dur: .15, vol: .16 }, { wave: 'noise', freq: 1700, to: 330, dur: .08, vol: .2, filter: 'lowpass' }, { wave: 'noise', freq: 1700, to: 800, dur: .045, vol: .14, delay: .085 }, { wave: 'triangle', freq: 262, to: 160, dur: .05, vol: .082, delay: .085 }]);   // on stone, ice, setts: the weight, then what is loose of him
A.define('hnd_body_wood', [{ wave: 'triangle', freq: 185, to: 160, dur: .2, vol: .18 }, { wave: 'triangle', freq: 322, to: 296, dur: .15, vol: .14 }, { wave: 'noise', freq: 1000, to: 520, dur: .045, vol: .21, q: 1.4 }, { wave: 'triangle', freq: 246, to: 224, dur: .12, vol: .084, delay: .13 }, { wave: 'triangle', freq: 410, to: 384, dur: .06, vol: .042, delay: .13 }]);   // on planks: a bridge, a deck, a table; a shoulder against a door
A.define('hnd_body_soft', [{ wave: 'sine', freq: 92, to: 46, dur: .16, vol: .16, attack: .01 }, { wave: 'noise', freq: 760, to: 200, dur: .2, vol: .28, filter: 'lowpass', attack: .014 }, { wave: 'noise', freq: 2600, to: 1500, dur: .17, vol: .069, attack: .03, delay: .03 }]);   // on snow, moss, silk, straw, earth
A.define('hnd_body_water', [{ wave: 'noise', freq: 700, to: 2300, dur: .34, vol: .17, attack: .02, q: .9 }, { wave: 'sine', freq: 230, to: 74, dur: .2, vol: .14 }, { wave: 'sine', freq: 420, to: 930, dur: .07, vol: .059, delay: .17 }, { wave: 'sine', freq: 560, to: 1240, dur: .055, vol: .042, delay: .27 }]);   // into water: thrown, dived, knocked off a bank
A.define('hnd_body_wall', [{ wave: 'sine', freq: 176, to: 70, dur: .1, vol: .15 }, { wave: 'noise', freq: 1500, to: 620, dur: .06, vol: .19, q: .8 }, { wave: 'noise', freq: 3400, to: 2300, dur: .24, vol: .014, filter: 'highpass', attack: .03, delay: .06 }]);   // flat against a wall, grit coming down after
A.define('hnd_body_body', [{ wave: 'noise', freq: 900, to: 260, dur: .1, vol: .33, filter: 'lowpass', attack: .006 }, { wave: 'sine', freq: 170, to: 84, dur: .09, vol: .18, attack: .006 }, { wave: 'sine', freq: 124, to: 60, dur: .12, vol: .14, delay: .042 }, { wave: 'noise', freq: 1500, to: 700, dur: .06, vol: .13, delay: .042 }]);   // into another: thrown into his pack, two heads together, a shoulder charge
A.define('hnd_bones', [{ wave: 'triangle', freq: 980, to: 900, dur: .035, vol: .15 }, { wave: 'triangle', freq: 720, to: 660, dur: .04, vol: .15, delay: .055 }, { wave: 'triangle', freq: 1180, to: 1080, dur: .03, vol: .13, delay: .095 }, { wave: 'triangle', freq: 640, to: 590, dur: .04, vol: .11, delay: .16 }, { wave: 'triangle', freq: 860, to: 800, dur: .03, vol: .077, delay: .23 }, { wave: 'noise', freq: 2300, to: 1500, dur: .2, vol: .077, q: 1.2 }]);   // bones that come apart, or are walked through
A.define('hnd_slide', [{ wave: 'noise', freq: 2100, to: 1100, dur: .42, vol: .033, attack: .02, q: .8, hold: true }, { wave: 'saw', freq: 64, to: 38, dur: .42, vol: .004, attack: .03, vib: [11, .35], hold: true }, { wave: 'noise', freq: 520, to: 300, dur: .4, vol: .013, filter: 'lowpass', attack: .04, hold: true }]);   // dragged or sliding: down a wall, on a hip, a shield under his feet (ice: pitch 1.5)
A.define('hnd_earth', [{ wave: 'noise', freq: 820, to: 380, dur: .12, vol: .2, q: .8 }, { wave: 'sine', freq: 124, to: 62, dur: .08, vol: .12 }, { wave: 'noise', freq: 2600, to: 1700, dur: .18, vol: .036, delay: .07, attack: .02 }]);   // earth broken: a spade, a hand up out of it, a root or a banner coming
A.define('hnd_kneel', [{ wave: 'noise', freq: 1500, to: 520, dur: .08, vol: .18, filter: 'lowpass', attack: .008 }, { wave: 'sine', freq: 150, to: 84, dur: .08, vol: .12, delay: .02 }, { wave: 'noise', freq: 2700, to: 1900, dur: .05, vol: .095, delay: .05, q: 1.6 }, { wave: 'triangle', freq: 1760, to: 1680, dur: .06, vol: .03, delay: .06 }]);   // a knee set down: an altar, a lock, a friend
// hands
A.define('hnd_grip', [{ wave: 'noise', freq: 1400, to: 560, dur: .045, vol: .28, filter: 'lowpass' }, { wave: 'triangle', freq: 230, to: 180, dur: .04, vol: .09 }, { wave: 'noise', freq: 2100, to: 3100, dur: .08, vol: .17, delay: .045, attack: .012, q: 3 }, { wave: 'triangle', freq: 700, to: 880, dur: .05, vol: .028, delay: .05, attack: .01 }]);   // a hold taken: a lip, a rope, a shoulder, a mane, a thing caught
A.define('hnd_slip', [{ wave: 'noise', freq: 3000, to: 1100, dur: .19, vol: .17, attack: .01, q: 2.6 }, { wave: 'saw', freq: 88, to: 36, dur: .17, vol: .03, attack: .01 }, { wave: 'triangle', freq: 470, to: 250, dur: .09, vol: .051, delay: .09, attack: .01 }, { wave: 'noise', freq: 3400, to: 2600, dur: .02, vol: .13, delay: .13, q: 1.4 }]);   // a hold lost
A.define('hnd_struggle', [{ wave: 'noise', freq: 1200, to: 2200, dur: .09, vol: .13, attack: .02, q: 1.2 }, { wave: 'noise', freq: 2200, to: 1100, dur: .1, vol: .12, attack: .02, q: 1.2, delay: .1 }, { wave: 'noise', freq: 1400, to: 2600, dur: .08, vol: .094, attack: .015, q: 1.2, delay: .21 }, { wave: 'saw', freq: 74, to: 104, dur: .14, vol: .02, delay: .09, attack: .02 }]);   // cloth and leather, held and twisting: again every .4 s while it lasts
A.define('hnd_clap', [{ wave: 'noise', freq: 2600, to: 1500, dur: .012, vol: .2, q: 1 }, { wave: 'noise', freq: 1200, to: 900, dur: .035, vol: .26, q: 3.5, delay: .009 }, { wave: 'triangle', freq: 780, to: 540, dur: .045, vol: .14, delay: .009 }]);   // a palm on a palm: a high five, a clap
// blades
A.define('hnd_blade_in', [{ wave: 'noise', freq: 4400, to: 1300, dur: .07, vol: .19, q: 1.2 }, { wave: 'noise', freq: 620, to: 200, dur: .1, vol: .18, filter: 'lowpass', delay: .04 }, { wave: 'sine', freq: 150, to: 70, dur: .09, vol: .11, delay: .04 }]);   // a blade goes in: the finish, a stab from the saddle
A.define('hnd_blade_out', [{ wave: 'noise', freq: 1300, to: 4600, dur: .16, vol: .23, attack: .04, q: 2.4 }, { wave: 'triangle', freq: 1580, to: 2090, dur: .24, vol: .045, attack: .07, delay: .03 }]);   // and is drawn out again, or from its sheath
A.define('hnd_blades', [{ wave: 'square', freq: 742, to: 726, dur: .07, vol: .03 }, { wave: 'triangle', freq: 1480, to: 1470, dur: .26, vol: .061 }, { wave: 'triangle', freq: 2310, dur: .2, vol: .043 }, { wave: 'triangle', freq: 3650, dur: .12, vol: .024 }, { wave: 'noise', freq: 4600, to: 2400, dur: .14, vol: .085, q: 5, delay: .03, attack: .01 }]);   // steel on steel: a guard met, two blades locked
A.define('hnd_blade_shield', [{ wave: 'triangle', freq: 640, to: 596, dur: .2, vol: .074 }, { wave: 'square', freq: 905, to: 870, dur: .06, vol: .018 }, { wave: 'sine', freq: 164, to: 96, dur: .1, vol: .11 }, { wave: 'noise', freq: 2000, to: 1100, dur: .05, vol: .13 }]);   // off a shield
A.define('hnd_blade_stone', [{ wave: 'noise', freq: 3800, to: 2300, dur: .06, vol: .15, q: 1.4 }, { wave: 'square', freq: 2350, to: 1800, dur: .03, vol: .021 }, { wave: 'triangle', freq: 300, to: 190, dur: .05, vol: .076 }, { wave: 'noise', freq: 5200, to: 3600, dur: .15, vol: .012, filter: 'highpass', delay: .04 }]);   // off stone: a wall, a floor, a pillar; a pick on rock; driven into a rune (pitch .7)
A.define('hnd_bat', [{ wave: 'noise', freq: 2600, to: 900, dur: .035, vol: .2, q: .9 }, { wave: 'triangle', freq: 560, to: 330, dur: .08, vol: .12 }, { wave: 'sine', freq: 170, to: 82, dur: .09, vol: .11 }, { wave: 'triangle', freq: 1240, to: 1210, dur: .22, vol: .035, delay: .01 }]);   // the flat of a blade meets what flies off it: a skull, a keg, a slime, a bolt
A.define('hnd_parry', [{ wave: 'triangle', freq: 'E6', dur: .42, vol: .062 }, { wave: 'triangle', freq: 'B6', dur: .5, vol: .044 }, { wave: 'square', freq: 'E6', dur: .05, vol: .022 }, { wave: 'sine', freq: 330, to: 165, dur: .07, vol: .097 }, { wave: 'noise', freq: 6000, dur: .03, vol: .044, filter: 'highpass' }]);   // a blow met in time: in tune, so it is known from any other
A.define('hnd_guard_break', [{ wave: 'noise', freq: 1900, to: 420, dur: .2, vol: .16, q: .8 }, { wave: 'saw', freq: 440, to: 96, dur: .16, vol: .029 }, { wave: 'sine', freq: 140, to: 46, dur: .2, vol: .11 }, { wave: 'triangle', freq: 1040, to: 660, dur: .3, vol: .038, delay: .03 }, { wave: 'triangle', freq: 780, to: 700, dur: .08, vol: .038, delay: .19 }]);   // a guard broken, a shield torn off its arm
// what bursts
A.define('hnd_burst_wood', [{ wave: 'noise', freq: 1500, to: 420, dur: .13, vol: .18, q: .8 }, { wave: 'triangle', freq: 250, to: 140, dur: .1, vol: .11 }, { wave: 'triangle', freq: 430, to: 350, dur: .05, vol: .073, delay: .07 }, { wave: 'triangle', freq: 610, to: 520, dur: .04, vol: .054, delay: .13 }, { wave: 'triangle', freq: 370, to: 310, dur: .05, vol: .044, delay: .2 }]);   // a barrel, a crate, a table, a door kicked in
A.define('hnd_burst_clay', [{ wave: 'triangle', freq: 540, to: 300, dur: .06, vol: .11 }, { wave: 'noise', freq: 2300, to: 1200, dur: .09, vol: .18, q: 1.6 }, { wave: 'triangle', freq: 1500, to: 1420, dur: .035, vol: .055, delay: .07 }, { wave: 'triangle', freq: 1130, to: 1080, dur: .04, vol: .051, delay: .12 }, { wave: 'triangle', freq: 1760, to: 1690, dur: .03, vol: .034, delay: .17 }]);   // a pot, an urn
A.define('hnd_burst_glass', [{ wave: 'noise', freq: 4600, to: 3400, dur: .12, vol: .094, filter: 'highpass' }, { wave: 'triangle', freq: 3150, dur: .1, vol: .047 }, { wave: 'triangle', freq: 4250, dur: .09, vol: .033, delay: .05 }, { wave: 'triangle', freq: 3680, dur: .09, vol: .028, delay: .11 }, { wave: 'triangle', freq: 5100, dur: .08, vol: .019, delay: .18 }]);   // a bottle, a flask, a lamp
A.define('hnd_coins', [{ wave: 'square', freq: 2640, dur: .1, vol: .04 }, { wave: 'square', freq: 3520, dur: .12, vol: .04, delay: .06 }, { wave: 'square', freq: 2960, dur: .1, vol: .036, delay: .1 }, { wave: 'square', freq: 3950, dur: .12, vol: .031, delay: .17 }, { wave: 'square', freq: 3140, dur: .16, vol: .022, delay: .27 }]);   // coins let out over the floor (one coin taken is coin)
// lids, locks, chains
A.define('hnd_lid_lift', [{ wave: 'saw', freq: 92, to: 206, dur: .85, vol: .016, attack: .1, vib: [13, .26], hold: true }, { wave: 'pulse12', freq: 552, to: 1236, dur: .85, vol: .009, attack: .16, vib: [13, .26], hold: true }, { wave: 'noise', freq: 1100, to: 2100, dur: .8, vol: .009, attack: .2, q: 5, hold: true }]);   // a lid lifted slowly (.85 s: sfxAt's handle stops it where his hands stop); any old hinge
A.define('hnd_lid_open', [{ wave: 'noise', freq: 700, to: 1900, dur: .1, vol: .078, attack: .03, q: 1 }, { wave: 'triangle', freq: 232, to: 176, dur: .13, vol: .1, delay: .08 }, { wave: 'noise', freq: 1900, to: 850, dur: .06, vol: .15, delay: .08 }, { wave: 'triangle', freq: 316, to: 280, dur: .06, vol: .052, delay: .15 }]);   // a lid thrown open, and its stop
A.define('hnd_lock', [{ wave: 'square', freq: 1900, to: 1500, dur: .02, vol: .032 }, { wave: 'noise', freq: 3000, dur: .02, vol: .093 }, { wave: 'triangle', freq: 560, to: 430, dur: .06, vol: .1, delay: .085 }, { wave: 'noise', freq: 1700, to: 900, dur: .04, vol: .11, delay: .085 }]);   // a key turned, a latch, a bolt shot
A.define('hnd_lever', [{ wave: 'saw', freq: 30, to: 46, dur: .12, vol: .037, attack: .02 }, { wave: 'noise', freq: 2600, dur: .1, vol: .031, attack: .02, q: 2 }, { wave: 'triangle', freq: 196, to: 120, dur: .12, vol: .11, delay: .11 }, { wave: 'noise', freq: 1900, to: 700, dur: .07, vol: .13, delay: .11 }, { wave: 'triangle', freq: 820, to: 780, dur: .1, vol: .021, delay: .12 }]);   // a lever thrown, a plate that sinks: whatever it moves is further off
A.define('hnd_chain', [{ wave: 'square', freq: 1720, to: 1660, dur: .035, vol: .04 }, { wave: 'square', freq: 2180, to: 2110, dur: .03, vol: .037, delay: .05 }, { wave: 'square', freq: 1510, to: 1460, dur: .035, vol: .037, delay: .09 }, { wave: 'square', freq: 1940, to: 1880, dur: .03, vol: .03, delay: .14 }, { wave: 'noise', freq: 3200, to: 2600, dur: .2, vol: .11, q: 2.4, attack: .01 }]);   // a chain taken up or shaken: hauling, a hook thrown
// what turns, grinds and falls
A.define('hnd_crank', [{ wave: 'square', freq: 1500, to: 1150, dur: .014, vol: .024 }, { wave: 'triangle', freq: 740, to: 560, dur: .035, vol: .049 }, { wave: 'noise', freq: 3000, to: 2100, dur: .018, vol: .098 }, { wave: 'triangle', freq: 190, to: 150, dur: .045, vol: .029, delay: .01 }]);   // one tooth of a crank, a windlass, a great wheel (pitch .6): sfxRun
A.define('hnd_windlass_back', [{ wave: 'saw', freq: 21, to: 48, dur: .75, vol: .034, attack: .01, hold: true }, { wave: 'triangle', freq: 250, to: 330, dur: .75, vol: .004, attack: .05, hold: true }, { wave: 'noise', freq: 2300, to: 3100, dur: .72, vol: .01, attack: .1, q: 1.6, hold: true }]);   // its pawl let go: the drum runs back (.75 s, or as far as it runs)
A.define('hnd_gate_land', [{ wave: 'sine', freq: 96, to: 36, dur: .32, vol: .21 }, { wave: 'noise', freq: 1400, to: 160, dur: .22, vol: .19, filter: 'lowpass' }, { wave: 'triangle', freq: 370, to: 356, dur: .34, vol: .064 }, { wave: 'triangle', freq: 587, to: 570, dur: .24, vol: .05 }, { wave: 'square', freq: 1180, to: 1130, dur: .05, vol: .027, delay: .1 }, { wave: 'triangle', freq: 494, to: 480, dur: .14, vol: .055, delay: .1 }]);   // a gate, a portcullis or a grate comes down on its sill
A.define('hnd_stone_grind', [{ wave: 'noise', freq: 460, to: 360, dur: .62, vol: .048, filter: 'lowpass', attack: .08, hold: true }, { wave: 'saw', freq: 34, to: 28, dur: .62, vol: .014, attack: .08, hold: true, vib: [6, .2] }, { wave: 'noise', freq: 1900, to: 1500, dur: .6, vol: .023, attack: .1, hold: true, q: .8 }]);   // stone over stone: a door, a slab, a sarcophagus; again every .6 s while it moves
A.define('hnd_pillar_go', [{ wave: 'noise', freq: 2300, to: 700, dur: .12, vol: .18, q: 1 }, { wave: 'triangle', freq: 290, to: 170, dur: .06, vol: .084 }, { wave: 'saw', freq: 40, to: 24, dur: .75, vol: .067, attack: .08, vib: [5, .15] }, { wave: 'noise', freq: 380, to: 210, dur: .75, vol: .21, filter: 'lowpass', attack: .14 }]);   // a pillar gives and leans (.8 s)
A.define('hnd_pillar_land', [{ wave: 'sine', freq: 78, to: 30, dur: .46, vol: .2 }, { wave: 'noise', freq: 1300, to: 110, dur: .48, vol: .25, filter: 'lowpass' }, { wave: 'triangle', freq: 150, to: 84, dur: .16, vol: .089 }, { wave: 'noise', freq: 1600, to: 800, dur: .1, vol: .13, delay: .17 }, { wave: 'triangle', freq: 250, to: 160, dur: .07, vol: .089, delay: .17 }, { wave: 'triangle', freq: 330, to: 210, dur: .06, vol: .067, delay: .29 }]);   // and lies: also a slab of roof, a boss brought down
A.define('hnd_rope', [{ wave: 'saw', freq: 118, to: 78, dur: .13, vol: .041, attack: .02, vib: [17, .2] }, { wave: 'noise', freq: 2300, to: 1600, dur: .13, vol: .18, attack: .02, q: 3.5 }, { wave: 'saw', freq: 92, to: 64, dur: .17, vol: .036, attack: .02, vib: [15, .2], delay: .2 }, { wave: 'noise', freq: 1900, to: 1250, dur: .17, vol: .16, attack: .02, q: 3.5, delay: .2 }]);   // a rope's strain, a bridge that takes a weight
A.define('hnd_rope_snap', [{ wave: 'noise', freq: 1500, to: 5200, dur: .05, vol: .2, q: 1 }, { wave: 'triangle', freq: 640, to: 118, dur: .26, vol: .066 }, { wave: 'triangle', freq: 960, to: 176, dur: .2, vol: .023 }, { wave: 'noise', freq: 3200, to: 1100, dur: .14, vol: .026, delay: .06, attack: .02 }]);   // and parts
A.define('hnd_plank', [{ wave: 'triangle', freq: 430, to: 372, dur: .11, vol: .086 }, { wave: 'triangle', freq: 720, to: 650, dur: .06, vol: .04 }, { wave: 'noise', freq: 2300, to: 1100, dur: .03, vol: .13, q: 1.2 }, { wave: 'sine', freq: 160, to: 104, dur: .06, vol: .046 }]);   // a plank goes: a bridge falling, one after another; a knock on wood
A.define('hnd_cart', [{ wave: 'noise', freq: 2300, to: 1700, dur: .03, vol: .15, q: 2 }, { wave: 'triangle', freq: 470, to: 420, dur: .04, vol: .1 }, { wave: 'noise', freq: 2000, to: 1500, dur: .03, vol: .11, q: 2, delay: .07 }, { wave: 'triangle', freq: 410, to: 370, dur: .04, vol: .08, delay: .07 }, { wave: 'noise', freq: 300, to: 220, dur: .2, vol: .19, filter: 'lowpass', attack: .02 }]);   // a wheel over a rail's joint: sfxRun, faster and slower
A.define('hnd_roll', [{ wave: 'noise', freq: 420, to: 300, dur: .32, vol: .18, filter: 'lowpass', attack: .06 }, { wave: 'noise', freq: 1500, to: 1050, dur: .3, vol: .096, attack: .05, q: 1 }, { wave: 'triangle', freq: 118, to: 96, dur: .1, vol: .088, attack: .02 }, { wave: 'triangle', freq: 136, to: 108, dur: .1, vol: .08, delay: .14, attack: .02 }, { wave: 'noise', freq: 2100, to: 1500, dur: .04, vol: .08, delay: .14, q: 1.4 }]);   // a cask, a boulder, a skull rolling: sfxRun
// breath, and small things
A.define('hnd_breath_in', { wave: 'noise', freq: 1200, to: 2700, dur: .36, vol: .053, attack: .26, q: 1.8, hold: true });   // a breath taken and held: hiding, an aim, a lid that breathes
A.define('hnd_breath_out', { wave: 'noise', freq: 2300, to: 900, dur: .55, vol: .098, attack: .04, q: 2 });   // and let go
A.define('hnd_heave', [{ wave: 'saw', freq: 122, to: 184, dur: .17, vol: .067, attack: .025, vib: [26, .05] }, { wave: 'triangle', freq: 610, to: 920, dur: .16, vol: .056, attack: .025, vib: [26, .05] }, { wave: 'noise', freq: 2100, to: 850, dur: .22, vol: .13, attack: .03, q: 1.6, delay: .13 }]);   // one great effort: up over his head, a gate to the shoulder (Codex pitch 1.5, Dan .65)
A.define('hnd_growl', [{ wave: 'saw', freq: 88, to: 108, dur: .4, vol: .025, attack: .05, vib: [23, .09], hold: true }, { wave: 'triangle', freq: 528, to: 648, dur: .4, vol: .018, attack: .06, vib: [23, .09], hold: true }, { wave: 'triangle', freq: 1232, to: 1404, dur: .36, vol: .009, attack: .07, vib: [23, .09], hold: true }, { wave: 'noise', freq: 1900, to: 800, dur: .18, vol: .04, attack: .03, q: 1.8, delay: .38 }]);   // an effort that lasts, through the teeth: a pillar, a door held (as heave)
A.define('hnd_whoosh', [{ wave: 'noise', freq: 460, to: 1500, dur: .3, vol: .15, attack: .16, q: 1.2 }, { wave: 'noise', freq: 1450, to: 420, dur: .32, vol: .14, attack: .05, q: 1.2, delay: .17 }]);   // something big through the air: a body, a table, a fist as big as he is (whoosh is a blade, a roll)
A.define('hnd_bite', [{ wave: 'triangle', freq: 300, to: 190, dur: .05, vol: .12 }, { wave: 'noise', freq: 3000, to: 1700, dur: .03, vol: .22, q: 1 }, { wave: 'noise', freq: 1000, to: 380, dur: .1, vol: .17, delay: .07, q: .9, attack: .008 }, { wave: 'square', freq: 128, to: 74, dur: .08, vol: .04, delay: .07 }]);   // jaws: a chest's, a hound's
A.define('hnd_fire', [{ wave: 'noise', freq: 380, to: 1900, dur: .34, vol: .2, filter: 'lowpass', attack: .07 }, { wave: 'noise', freq: 1100, to: 2300, dur: .26, vol: .065, attack: .08, q: .8 }, { wave: 'sine', freq: 84, to: 150, dur: .22, vol: .093, attack: .04 }, { wave: 'noise', freq: 3400, dur: .02, vol: .2, q: 3, delay: .16 }, { wave: 'noise', freq: 2700, dur: .02, vol: .16, q: 3, delay: .24 }, { wave: 'noise', freq: 3900, dur: .02, vol: .14, q: 3, delay: .33 }]);   // a fire lit: a camp, a brand, an oil pool (a candle: vol .5, pitch 1.6)
A.define('hnd_ice_take', [{ wave: 'triangle', freq: 900, to: 2100, dur: .42, vol: .028, attack: .12 }, { wave: 'noise', freq: 2600, to: 5200, dur: .4, vol: .048, attack: .14, q: 1.4 }, { wave: 'triangle', freq: 2350, dur: .03, vol: .048, delay: .1 }, { wave: 'triangle', freq: 2790, dur: .03, vol: .048, delay: .2 }, { wave: 'triangle', freq: 3320, dur: .03, vol: .048, delay: .29 }]);   // ice takes hold of a body
A.define('hnd_ice_break', [{ wave: 'noise', freq: 3100, to: 1300, dur: .14, vol: .15, q: 1 }, { wave: 'triangle', freq: 1900, to: 1500, dur: .1, vol: .039 }, { wave: 'sine', freq: 190, to: 84, dur: .1, vol: .09 }, { wave: 'triangle', freq: 2500, to: 2400, dur: .05, vol: .03, delay: .07 }, { wave: 'triangle', freq: 3000, to: 2900, dur: .05, vol: .024, delay: .13 }, { wave: 'triangle', freq: 2200, to: 2100, dur: .06, vol: .021, delay: .2 }]);   // and bursts
A.define('hnd_page', [{ wave: 'noise', freq: 2300, to: 4700, dur: .13, vol: .066, attack: .05, q: 1 }, { wave: 'noise', freq: 3200, to: 1900, dur: .05, vol: .083, delay: .12, q: 1.4 }]);   // a page turned
A.define('hnd_secret', [{ wave: 'triangle', freq: 'E5', dur: .7, vol: .094, arp: [0, 5, 10], step: .1, attack: .02 }, { wave: 'sine', freq: 'D7', dur: .5, vol: .025, attack: .06, delay: .2 }]);   // a small thing found: a loose stone, a lid that breathed (a great find is secret)

/* ---------- where a sound comes from ---------- */
/** the ones in tune (a random pitch would put them out of it), and the small ones a hero's own hands make (sfxAt: the controller's speaker) */
const HND_TUNED = new Set(['hnd_parry', 'hnd_secret']), HND_SMALL = new Set(['hnd_grip', 'hnd_slip', 'hnd_page', 'hnd_lock', 'hnd_crank', 'hnd_secret']);
/** how near hero h is to a place { x, y }: 1 within 80, 0 from 280 (SPL_near's measure, 88-split.js), both times far */
const hndNear = (h, at, far = 1) => clamp(1.4 - Math.hypot(at.x - h.x, at.y - h.y) / (200 * far), 0, 1);
/** each sound's last time here and how many of it there have been without a breath between (sfxAt) */
const HND_many = new Map();
/** a sound from the place of at (the header). The playground's body is no hero of the world: there it is heard whole. o.run: sfxRun's own, which comes as quick as it likes */
function sfxAt(name, at, o = {}) {
  const h = ED.mode === 'playground' ? null : (ED.net && netOwn()) || nearestHero(at.x, at.y), k = h ? hndNear(h, at, o.far) : 1; if (k < .04) return null;
  const c = HND_many.get(name), n = c && !o.run && game.real - c[0] < .1 ? c[1] + 1 : 0; HND_many.set(name, [game.real, n]);
  const q = { vol: (o.vol === undefined ? 1 : o.vol) * k / (1 + .4 * n), pitch: o.pitch || 1, vary: o.vary === undefined ? (HND_TUNED.has(name) ? .005 : .07) : o.vary };
  if (o.side && h && !SPL.on) q.pan = clamp(game.view.p(at.x - h.x, at.y - h.y)[0] / 200, -1, 1) * .8;   // (a split screen has no sides)
  return (at === h && !heroSeat(h) && HND_SMALL.has(name) ? padSfx : sfx)(name, q);
}
/** the themes whose bridges are planks (WLD_bridge, 51-themes.js; the others' are stone), and what else a floor's word says of it */
const HND_PLANKS = new Set(['ruins', 'forge', 'frost', 'fungal', 'mine', 'cavern']);
const HND_FLOORS = { water: 'water', deep: 'water', shallow: 'water', snow: 'soft', web: 'soft', grass: 'soft', tall: 'soft', mud: 'soft', sand: 'soft', runner: 'soft', boards: 'wood', rail: 'wood', span: 'wood' };
/** what the floor at (x, y) is to a body that comes down on it: 'stone', 'wood', 'soft' or 'water' */
function hndGround(x, y) {
  const L0 = ED.L, tag = L0 && L0.map && L0.map.floorAt ? L0.map.floorAt(x, y) : null, th = L0 && L0.theme && L0.theme.id;
  return tag === 'bridge' ? (HND_PLANKS.has(th) ? 'wood' : 'stone') : HND_FLOORS[tag] || (!tag && th === 'fungal' ? 'soft' : 'stone');
}
/** what a body goes into, in the words of 'crashed' (the floor asks hndGround) */
const HND_INTO = { wall: 'wall', foe: 'body', hero: 'body', thing: 'wood', water: 'water' };
/** unit u's body comes down, or into something (the header). The name of the sound */
function sfxBody(u, o = {}) {
  const hard = o.hard === undefined ? .6 : clamp(o.hard, 0, 1), name = 'hnd_body_' + (HND_INTO[o.into] || hndGround(u.x, u.y));
  const m = (u.mass || (isHero(u) && characterOf(u).mass) || 1) * (u.scale || 1) * (u.scale || 1), q = { vol: .5 + .5 * hard, pitch: clamp(Math.pow(m, -.2), .55, 1.25), far: o.far };
  sfxAt(name, u, q); if (u.rig && u.rig.o && u.rig.o.skeleton) sfxAt('hnd_bones', u, Object.assign({}, q, { vol: q.vol * .7 }));
  return name;
}
/** what turns or rolls (the header): o keeps how far it is between two sounds */
function sfxRun(o, name, went, every, k = .5, at = o) {
  const R = o.HND_run || (o.HND_run = {}), n = (R[name] || 0) + Math.abs(went); R[name] = n % every; if (n < every) return false;
  sfxAt(name, at, { vol: .6 + .4 * k, pitch: .82 + .36 * k, run: true }); return true;
}

/* ---------- the events ---------- */
/** what a field holds: a foe, a hero, a unit (either), any (whatever has a place: a unit, a thing), k (how much, 0 to 1), n (a number), yes (true or false), id (a name) */
const HND_KINDS = {
  foe: v => v.team === 'foe', hero: v => v.team === 'hero', unit: v => v.team === 'hero' || v.team === 'foe', any: v => Number.isFinite(v.x) && Number.isFinite(v.y),
  k: v => typeof v === 'number' && v >= 0 && v <= 1, n: v => Number.isFinite(v), yes: v => typeof v === 'boolean', id: v => typeof v === 'string' && !!v
};
/** every event of hands: whom it happens to (m a foe, h a hero, thing a thing: one of those named here has to be there), and what else it
 *  carries, a kind or the words to choose from; a field with ? may be left out. The same in all: by, who or what did it; what, the kind of
 *  thing; how, the way; k, how hard or how far; on, what he rides. handsEvent fills in the rest: h, the hero it is about where it was his
 *  doing (by, or whose by is: null where there is none), and x, y, where. So where an m or a thing is given it happened to that, and where
 *  neither is, to h himself. A new word goes into its list here and in DESIGN.md's table */
const HND_EVENTS = {
  seized: [['m', 'h'], { by: 'any', 'how?': ['hug', 'pin', 'bound', 'foot', 'back', 'jaws', 'gulp'] }],   // taken hold of: a foe by a hero or by another; a hero by a foe, a net, a snare (how)
  freed: [['m', 'h', 'thing'], { by: 'any', why: ['let go' /* not words */, 'lost', 'force', 'friend'] }],   // held no more (by: who held): let go, his holder in no state to, broken by himself, by a friend's blow (thing: a captive let out of a cell or a cage: 48c-room-book.js)
  hurled: [['m', 'h', 'thing'], { 'by?': 'unit', 'how?': ['heave', 'boot', 'bat', 'shove'], 'ang?': 'n', 'speed?': 'n', 'indirect?': 'yes' }],   // it leaves by's hands, or his boot
  crashed: [['m', 'h', 'thing'], { into: ['wall', 'foe', 'hero', 'thing', 'floor', 'water'], 'who?': 'any', 'by?': 'any', 'k?': 'k', 'ang?': 'n', 'speed?': 'n', 'indirect?': 'yes' }],   // what flies, falls or charges meets something (who: the foe, the hero or the thing; by: who sent it; k: how hard, else worked out from its speed)
  landed: [['m', 'h'], { k: 'k' }],   // on his feet again out of the air: a leap, a line, a back
  felled: [['m', 'h'], { 'by?': 'any', 'lie?': ['face', 'left', 'right'] }],   // laid flat, alive (lie as the figure's own word: left out, on his back)
  risen: [['m', 'h'], { 'how?': ['roll', 'swing', 'hand', 'earth'] }],   // on his feet: got up, or rolled aside, up swinging, by a friend's hand, or out of the floor
  parried: [['m', 'h'], { by: 'any', what: ['blow', 'bolt'], 'el?': 'id', 'ang?': 'n' }],   // by met the blow in time. A shot whose maker is gone: h alone
  guardBroken: [['m', 'h'], { 'by?': 'any' }],   // his guard is down, his arms wide
  opened: [[], { what: ['chest', 'coffer', 'coffin', 'door', 'gate', 'cell', 'wall'], how: ['hand', 'split', 'blast', 'key', 'lever', 'windlass', 'plate', 'deed', 'self'], 'by?': 'unit', 'thing?': 'any' }],   // it stands open (deed: by what the depth is about; self: at a touch)
  broke: [[], { what: ['barrel', 'crate', 'pot', 'bottle', 'table', 'door', 'shield', 'pillar', 'bridge', 'wall', 'cart', 'rope', 'net', 'web', 'egg', 'vein', 'crystal'], of: ['wood', 'clay', 'glass', 'stone', 'iron', 'bone', 'ice', 'rope', 'silk'], 'by?': 'any', 'thing?': 'any' }],   // once, as it gives
  pulled: [['h'], { what: ['lever', 'chain', 'rope', 'thread', 'root', 'banner', 'blade'], done: 'yes', 'thing?': 'any' }],   // a pull of his (done: it came, or went over; else it only gave a little)
  turned: [[], { what: ['crank', 'windlass', 'wheel', 'gear', 'valve'], k: 'k', 'thing?': 'any' }],   // a tooth further, k wound, by h; no h: it runs back
  rang: [['h'], { what: ['bell', 'gong'], n: 'n', 'thing?': 'any' }],   // by hand: n heard it (makeNoise)
  mounted: [['h'], { on: 'any' }],   // he is up on it: a foe, a boss, a cart
  bucked: [['h'], { on: 'any', k: 'k', 'left?': 'k' }],   // a lurch, k strong; left: what is left of his grip
  thrownOff: [['h'], { on: 'any' }],   // its doing
  leaptOff: [['h'], { on: 'any' }],   // his own
  toppled: [['m'], { 'by?': 'any' }],   // a boss brought down, alive: its balance is gone
  knelt: [['h'], { what: ['altar', 'shrine', 'grave', 'friend'], 'id?': 'id', 'thing?': 'any' }],   // he has knelt as long as it asks (id: the boon he took)
  rested: [['h'], { what: ['fire', 'seat', 'bed'], 'k?': 'k', 'thing?': 'any' }],   // he gets up from it, k of his life mended
  read: [['h'], { what: ['tome', 'page', 'sign', 'map'], 'id?': 'id', 'thing?': 'any' }],   // to its end (id: the art it taught)
  driven: [['h'], { what: ['rune', 'nest', 'pylon'], n: 'n', 'thing?': 'any' }],   // he has driven his blade into it with both hands, and it goes off (n: how many it had in it)
  found: [['h'], { what: ['chest', 'mimic', 'passage', 'room', 'cache', 'captive', 'tome'], 'thing?': 'any' }],   // he has noticed what was hidden: once for each
  finished: [['m'], { by: 'unit', kind: ['finish', 'silent'], how: 'id' }],   // the blow has landed: each of the victims of execute, by its own place
  vaulted: [['h'], { how: ['vault', 'kick'], ang: 'n' }]   // clear of a low wall, or the foot has left the high one
};
/** who or what says where an event is, or undefined */
const HND_where = e => [e.m, e.thing, e.on, e.h, e.by].find(q => q && Number.isFinite(q.x) && Number.isFinite(q.y));
/** what is wrong with event e of that name, a sentence for its maker, or '' */
function handsFault(name, e = {}) {   // (not words: the developer's, in the console)
  if (!HND_EVENTS[name]) return `no event of hands is called ${name}: ${Object.keys(HND_EVENTS).join(' ')}`;   // (not words)
  const [is, S] = HND_EVENTS[name], T = Object.assign({ 'm?': 'foe', 'h?': 'hero', 'x?': 'n', 'y?': 'n' }, is.includes('thing') ? { 'thing?': 'any' } : null, S);
  if (is.length && (!is.some(k => e[k]) || (e.h && e.h === e.by && !e.m && !e.thing && !(name === 'parried' && e.what === 'bolt')))) return `${name} wants ${is.join(' or ')}, whom it happens to`;   // (not words; h filled in from by is whose doing it was)
  for (const q in T) {
    const k = q.replace('?', ''), t = T[q], v = e[k]; if (v === undefined || v === null) { if (k === q) return `${name} wants ${k}`; continue; }   // (not words)
    if (Array.isArray(t) ? !t.includes(v) : !HND_KINDS[t](v)) return `${name}: ${k} is ${typeof v === 'object' ? 'something else' : v}, not ${Array.isArray(t) ? 'one of ' + t.join(', ') : t}`;   // (not words)
  }
  for (const k in e) if (!(k in T) && !(k + '?' in T)) return `${name} carries no ${k}, but ${[...is, ...Object.keys(S)].join(' ')}`;   // (not words)
  return HND_where(e) || (e.x !== undefined && e.y !== undefined) ? '' : `${name} wants its place: x and y, or the thing`;   // (not words)
}
/** tell BUS an event of hands (the header); e, filled in */
function handsEvent(name, e = {}) {
  if (e.h === undefined) e.h = heroOf(e.by); if (name === 'crashed' && e.k === undefined) e.k = e.speed === undefined ? .5 : clamp(e.speed / 260, .2, 1);   // (260: about as fast as a body is flung)
  const at = HND_where(e); if (e.x === undefined && at) { e.x = at.x; e.y = at.y; }
  const bad = handsFault(name, e); if (bad) E.warn('hands:' + bad, 'EMBERDEEP: handsEvent: ' + bad + ' (71-hands.js, HND_EVENTS)');
  return BUS.emit(name, e);
}
// One source for every finisher, including a last stab on a Brute or a heel on the lip. The old event keeps its own
// listeners and shape. The hands that do it say how (the old takedown with the moves off does not).
BUS.on('execute', e => { if (!MOV.off && e.how) handsEvent('finished', { m: e.m, by: e.h, kind: e.kind, how: e.how }); });
/* for tests and tools: window.__edHands */
window.__edHands = { EVENTS: HND_EVENTS, SMALL: HND_SMALL, event: handsEvent, fault: handsFault, at: sfxAt, body: sfxBody, run: sfxRun, ground: hndGround, near: hndNear, grip: rumbleGrip };
