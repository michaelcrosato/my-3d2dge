/* =============================================================================
 * TUNE: the game's rule numbers, gathered in one place so Settings' tuning pages can change them while you play
 * Every knob is a plain number that the system it belongs to reads where the rule lives (TUNE.dodgeRecharge in
 * 20-hero.js, TUNE.gravity wherever something falls, ...). Its default is the shipped game, so a game with no
 * changes plays exactly as before. Settings (64-menu.js, 62-developer.js) lists them by section, explains them, and saves
 * the ones you change in this browser (ed:tune). Changes count at once, in the game you play.
 *
 * knob(section, group, tier, id, label, default, min, max, step, unit, about, where)
 *   tier 1 = Simple (the few that change the game's feel the most), 2 = Advanced (everything else)
 *   unit 'x' a multiplier, 's' seconds, '%' a percent, 'u/s' world units a second (16 = one tile), '' a plain number
 *   where: the source file that reads it, for anyone who wants to go further than the slider
 * ============================================================================= */
const TUNE_SECTIONS = [
  { id: 'hero', name: 'Hero', icon: '🗡', blurb: 'How your character moves, survives and recovers: running, the dodge roll, potions, and the base numbers every level starts from (before gear and passives).' },
  { id: 'combat', name: 'Combat', icon: '⚔', blurb: 'The rules every hit goes through, for both sides: how much damage rolls vary, how armor and resistances soften a hit, critical strikes, status effects (burn, chill, shock...) and knockback.' },
  { id: 'monsters', name: 'Monsters', icon: '👹', blurb: 'How monsters are built and how they fight: their life and damage, how they grow with depth, how many gang up on you at once, packs, and elites (champions and rares). Use the inspector at the bottom to change one monster type.' },
  { id: 'bosses', name: 'Bosses', icon: '👑', blurb: 'The boss at the end of every fifth depth: life, damage and how fast its attack patterns come. The inspector changes one boss.' },
  { id: 'loot', name: 'Loot & gold', icon: '💰', blurb: 'What drops and how good it is: drop chances, how often items roll magic, rare or legendary, gold, item power, and the price of things in town. The inspector changes one item base (sword, helm, ring...).' },
  { id: 'progress', name: 'Progression', icon: '⭐', blurb: 'How fast you level and what each level gives: the experience curve, skill and passive points, and how quickly the deep gets harder than you.' },
  { id: 'world', name: 'Physics & world', icon: '🌍', blurb: 'The world itself: gravity (falling, lobbed shots, loot bounce), how far knocks push, time, the camera, light and the screen’s reaction to hits.' },
  { id: 'skills', name: 'Skills', icon: '✨', blurb: 'Every skill’s ember cost, cooldown, ember generated, and a damage multiplier. Pick a skill in the inspector.' }
];
const TUNE_KNOBS = [], TUNE_DEFAULT = {};
function knob(sec, group, tier, id, label, def, min, max, step, unit, about, where) {
  if (Object.hasOwn(TUNE_DEFAULT, id)) throw new Error(`EMBERDEEP: two knobs are called ${id}`);   // (the later one would win, and the other's rule would go by its number)
  TUNE_KNOBS.push({ sec, group, tier, id, label, def, min, max, step, unit, about, where }); TUNE_DEFAULT[id] = def;
}

/* ---------- Hero ---------- */
knob('hero', 'Movement', 1, 'heroRun', 'Run speed', 1, .25, 4, .01, 'x', 'How fast you walk around (the Wanderer runs 84 units a second, the Codex 90; one tile is 16). Gear and passives with Movement Speed add on top.', '18-characters.js (speed), 20-hero.js');
knob('hero', 'Movement', 2, 'heroAccel', 'Acceleration', 1, .1, 4, .01, 'x', 'How quickly you reach full speed and stop again. Low feels slippery and heavy, high feels snappy.', '18-characters.js (acceleration)');
knob('hero', 'Dodge roll', 1, 'dodgeSpeed', 'Dodge speed', 1, .25, 3, .01, 'x', 'How fast the roll travels. Distance = speed x duration, so raise this to roll farther in the same time.', '18-characters.js (dodgeSpeed)');
knob('hero', 'Dodge roll', 2, 'dodgeTime', 'Dodge duration', 1, .3, 3, .01, 'x', 'How long the roll lasts (0.27 s for the Wanderer). You are untouchable for the whole roll, so longer also means a bigger safe window.', '18-characters.js (dodgeTime)');
knob('hero', 'Dodge roll', 1, 'dodgeRecharge', 'Dodge recharge', 1.4, .1, 10, .05, 's', 'Seconds for one spent dodge charge to come back. Faster Dodge Recharge on gear shortens it further.', '20-hero.js');
knob('hero', 'Dodge roll', 2, 'dodgeCharges', 'Extra dodge charges', 0, -1, 8, 1, '+', 'Dodges you can chain before waiting (2 to start). Added to the charges from gear.', '15-stats.js (baseStats)');
knob('hero', 'Getting hit', 2, 'hurtInv', 'Mercy invulnerability', .35, 0, 2, .01, 's', 'After a hit you are untouchable for this long, so a crowd cannot land five blows in one instant; and again for this long once you are back on your feet after being knocked down (you blink).', '20-hero.js (heroReact), 24-moves.js (MOV_mercy)');
knob('hero', 'Moves', 2, 'knockHop', 'Knockdown hop', 70, 0, 85, 1, 'u/s', 'How hard a crushing blow throws you off your feet: the upward speed of the short hop before you land on your back (70 peaks under 5 units). 0 keeps you on the floor, as before the hero\'s moves.', '24-moves.js (MOV_hop), 20-hero.js (knockDown)');
knob('hero', 'Moves', 2, 'carrySpeed', 'Carrying speed', .8, .3, 1, .01, 'x', 'How fast you walk with a powder keg over your head, as a share of your run.', '24-moves.js (MOV_lift)');
knob('hero', 'Moves', 2, 'kegThrow', 'Keg throw range', 110, 40, 200, 5, '', 'How far you can throw a powder keg (world units; 16 = one tile). It flies to where you aim, at most this far (and never nearer than its own blast reaches you), and bursts on the first monster it meets or a wall.', '24-moves.js (MOV_landAt, MOV_fly)');
knob('hero', 'Moves', 2, 'swimSpeed', 'Swimming speed', .5, .2, 1, .01, 'x', 'How fast you swim in deep water, as a share of your run. Afloat you cannot use skills or roll until you climb out.', '24-moves.js (MOV_swim)');
knob('hero', 'Moves', 2, 'ledgeWait', 'Hang before climbing', .6, 0, 3, .05, 's', 'Over a drop you catch the lip and hang: how long before you climb back by yourself. Push toward the lip, press a skill or roll and you climb at once.', '24-moves.js (MOV_hang)');
knob('hero', 'Moves', 2, 'fallCost', 'Letting go of a ledge', .1, 0, .5, .01, 'x', 'Share of maximum life you lose when you let go of a lip (a fresh push away from it) and fall into the dark: you come back to the edge, never slain by it.', '24-moves.js (MOV_hang)');
knob('hero', 'Moves', 2, 'ropeRest', 'Rope rest', 2.5, 0, 10, .1, 's', 'How long a rope over a gap swings free before you can take it again. Nothing hurts you on it, so a short rest makes it a place to hide.', '24-moves.js (MOV_swing)');
knob('hero', 'Moves', 2, 'zipTop', 'Zip line top speed', 150, 60, 300, 5, 'u/s', 'The fastest you slide down a line between the spires (you run at about 84).', '24-moves.js (MOV_ride)');
knob('hero', 'Step and blade', 1, 'stepBack', 'Step back', 36, 10, 90, 1, '', 'How far the hop back takes you (a dodge with the stick let go, away from what you face). It costs a dodge as a roll does. World units; 16 = one tile.', '24b-step-and-blade.js (step_back)');
knob('hero', 'Step and blade', 2, 'slideHit', 'Ice slide: blow', .9, 0, 4, .05, 'x', 'What a slide along ice (a dodge on it) does to each monster you go through, as a share of a basic cut.', '24b-step-and-blade.js (slide)');
knob('hero', 'Step and blade', 1, 'openTime', 'Opening after a perfect dodge', 1.4, 0, 5, .05, 's', 'How long whoever struck lies open after a perfect dodge: your basic attack, pressed then, is a lunge at it that breaks its stance. Real seconds, through the slow motion too. 0 turns it off.', '24b-step-and-blade.js (STB_opens)');
knob('hero', 'Step and blade', 2, 'openHit', 'Riposte: blow', 2.4, 0, 8, .1, 'x', 'What that lunge does to the one it is meant for, as a share of a basic cut.', '24b-step-and-blade.js (STB_lunge)');
knob('hero', 'Step and blade', 2, 'openElite', 'Riposte: elites reel at', .5, 0, 1, .05, 'x', 'A monster with a man’s body reels from a riposte and can be finished, whatever life it has left; an elite only at or under this share of its life.', '24b-step-and-blade.js (STB_breaks)');
knob('hero', 'Step and blade', 2, 'riseHit', 'Rising sweep: blow', 1.1, 0, 5, .05, 'x', 'What the sweep does that you get up with (a skill pressed while you lie), to everyone round you, as a share of a basic cut.', '24b-step-and-blade.js (STB_rise)');
knob('hero', 'Step and blade', 1, 'diveHit', 'Dive: blow', 2.2, 0, 8, .1, 'x', 'What a dive does where you land (a skill pressed on a launch pad’s arc, a rope or a zip line), as a share of a basic cut; half of it to whoever stands further out.', '24b-step-and-blade.js (STB_strikes)');
knob('hero', 'Step and blade', 1, 'sprint', 'Sprint', 1.3, 1, 1.34, .01, 'x', 'How much faster you run once you have run clear for a while, with nobody near who knows of you. 1 turns it off. (Not over 1.34: online the correction would let go of you.)', '24b-step-and-blade.js (STB_run)');
knob('hero', 'Step and blade', 2, 'sprintAfter', 'Sprint after', 2, 0, 10, .1, 's', 'How long that clear run is.', '24b-step-and-blade.js (STB_run)');
knob('hero', 'Step and blade', 2, 'dashHit', 'Running cut: blow', 1.5, 0, 6, .05, 'x', 'What the cut out of a sprint does to each monster you run through, as a share of a basic cut.', '24b-step-and-blade.js (STB_dash)');
knob('hero', 'Potions', 1, 'potionHeal', 'Potion healing', .45, .05, 1, .01, 'x', 'Share of maximum life one potion restores (0.45 = 45%). A third lands at once, the rest over 1.5 s.', '20-hero.js (drinkPotion)');
knob('hero', 'Potions', 2, 'levelHeal', 'Level-up heal', .35, 0, 1, .01, 'x', 'Share of maximum life restored when you level up (ember always refills).', '20-hero.js (gainXp)');
knob('hero', 'Potions', 2, 'potionCharges', 'Extra potion charges', 0, -2, 10, 1, '+', 'Potions you carry (3 to start). Refilled in town and from potion drops.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 1, 'baseLife', 'Starting life', 70, 1, 2000, 1, '', 'Life at level 0 before gear and passives (Difficulty’s "Hero life" multiplies the final total).', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'lifePerLevel', 'Life per level', 12, 0, 500, 1, '', 'Life gained each hero level.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'lifeRegen', 'Life regeneration', .4, 0, 100, .1, '', 'Life per second at level 0. Grows by "regen per level" each level.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'regenPerLevel', 'Regen per level', .08, 0, 10, .01, '', 'Extra life per second gained each level.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'baseEmber', 'Maximum ember', 100, 10, 1000, 1, '', 'Ember is the resource spells and strong skills spend. This is the pool before gear.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 1, 'emberRegen', 'Ember regeneration', 5, 0, 200, .5, '', 'Ember per second that refills on its own (basic attacks also generate it on hit).', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'baseCrit', 'Critical chance', 5, 0, 95, 1, '%', 'Chance for any of your hits to crit before gear.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'baseCritDmg', 'Critical damage', 50, 0, 500, 5, '%', 'Bonus damage on a crit before gear (50% means a crit hits for 1.5x).', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'baseArmor', 'Starting armor', 4, 0, 1000, 1, '', 'Armor at level 0; it softens physical hits (see Combat > Armor strength).', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'armorPerLevel', 'Armor per level', 3, 0, 200, 1, '', 'Armor gained each hero level.', '15-stats.js (baseStats)');
knob('hero', 'Base stats', 2, 'pickupRadius', 'Pickup radius', 1, .25, 6, .05, 'x', 'How close you must walk to gold and potions before they fly to you.', '40-loot-core.js');

/* ---------- Combat ---------- */
knob('combat', 'Damage', 2, 'dmgVariance', 'Damage roll spread', .12, 0, .9, .01, 'x', 'Every hit rolls within plus or minus this share of its damage (0.12 = 88% to 112%). 0 makes every hit exact.', '10-combat.js (dealDamage)');
knob('combat', 'Damage', 1, 'critMul', 'Base crit multiplier', 1.5, 1, 6, .05, 'x', 'What a critical hit multiplies damage by before Critical Damage bonuses (monsters’ crits use it too).', '15-stats.js, 10-combat.js');
knob('combat', 'Mitigation', 2, 'armorK', 'Armor strength', 1, 0, 5, .05, 'x', 'How much armor reduces physical hits. 0 turns armor off; 2 makes every point count double. Armor can never block more than the cap below.', '10-combat.js (dealDamage)');
knob('combat', 'Mitigation', 2, 'armorCap', 'Armor cap', .75, 0, .95, .01, 'x', 'The most armor can ever block of one hit (0.75 = 75%).', '10-combat.js (dealDamage)');
knob('combat', 'Mitigation', 2, 'resCap', 'Resistance cap', 75, 0, 95, 1, '%', 'The highest elemental resistance the hero can reach (fire, frost, storm, void, venom).', '15-stats.js (computeStats)');
knob('combat', 'Statuses', 1, 'statusChance', 'Elemental status chance', .3, 0, 1, .01, 'x', 'Chance an elemental hit applies its status when it has no chance of its own: fire burns, frost chills, storm shocks, void curses, venom poisons.', '10-combat.js (dealDamage)');
knob('combat', 'Statuses', 2, 'statusPower', 'Status strength', 1, 0, 5, .05, 'x', 'Scales the damage of burns, poison and bleeding.', '05-elements.js (applyStatus)');
knob('combat', 'Statuses', 2, 'statusTime', 'Status duration', 1, .1, 5, .05, 'x', 'How long statuses last on anyone.', '05-elements.js (applyStatus)');
knob('combat', 'Knockback', 1, 'knockback', 'Knockback strength', 1, 0, 5, .05, 'x', 'How far hits shove whoever they land on, both ways. 0 pins everyone in place; heavy monsters (mass) still move less.', '10-combat.js (knock)');
knob('combat', 'Knockback', 2, 'knockUp', 'Launch height', 1, 0, 5, .05, 'x', 'How high uppercuts and blasts throw monsters into the air.', '10-combat.js (knock)');
knob('combat', 'Falls', 1, 'floorKb', 'Blow that floors', 170, 0, 600, 5, '', 'A blow that pushes at least this hard lays a man-sized monster flat on the floor (the basic spin pushes 180, a kick 250). Heavier ones need more, by the root of their weight; champions 1.3 times and rares 1.6 times as much. A few blows floor by themselves (Dan\'s Pounce, Codex\'s returning pages). 0 turns it off: they only stagger.', '30-foe-falls.js (foeFelled)');
knob('combat', 'Falls', 1, 'floorTime', 'Time on the floor', .5, 0, 4, .05, 's', 'How long a floored monster lies there before it starts to get up (getting up takes another 0.6 s). One that was launched into the air lies for a little less.', '30-foe-falls.js');
knob('combat', 'Falls', 2, 'floorRest', 'Steady after a fall', 2.5, 0, 15, .1, 's', 'Once it is up again a monster cannot be floored by a blow for this long, so no rhythm of heavy blows keeps it down for good. (Launched into the air it still comes down flat.)', '30-foe-falls.js');
knob('combat', 'Falls', 2, 'corpseTime', 'The slain lie for', 14, 1.6, 120, .2, 's', 'How long slain people, dead or alive before, stay where they fell. They tell how a fight was fought; the oldest go first when there are more than 160.', '30-foe-falls.js (corpseLife)');
knob('combat', 'Falls', 2, 'iceBurst', 'Shards of the frozen', .35, 0, 3, .05, 'x', 'A monster killed by frost lies there as a statue of ice. Struck again it shatters: its shards do this share of your hit to whoever stands about it, and chill them. 0: it only breaks.', '30-foe-falls.js (foeShatter)');
knob('combat', 'Falls', 2, 'riseTime', 'Climbing out of the floor', 1.2, .3, 5, .05, 's', 'How long the undead take to climb out of the earth when a boss, a cultist or a wave calls them. From a third of the way on they can be struck.', '30-foe-falls.js (foeRises)');
knob('combat', 'Executions', 1, 'exeLife', 'Execution threshold', .25, 0, 1, .01, 'x', 'A monster staggered (or crit) by you at or under this share of its life goes to its knees and can be finished with the use button (0.25 = 25%; elites at 60% of it). 0 turns executions off.', '23-executions.js');
knob('combat', 'Executions', 2, 'exeWindow', 'Reeling time', 2, .3, 8, .05, 's', 'How long a staggered monster stays open to an execution.', '23-executions.js');
knob('combat', 'Executions', 2, 'exeGrace', 'Time to read the key', .5, 0, 2, .05, 's', 'Attacks and burns pass a monster by when it starts to reel and when its key first appears. You can still finish or lift it, or hit it with a thrown body. Set to 0 to turn this off.', '23-executions.js');
knob('combat', 'Executions', 2, 'exeHeal', 'Execution heal', .06, 0, 1, .01, 'x', 'Share of maximum life an execution or a takedown gives back (it also returns a dodge charge).', '23-executions.js');
knob('combat', 'Executions', 2, 'exeFrozen', 'Shattering threshold', .5, 0, 1, .01, 'x', 'A monster frozen solid at or under this share of its life can be shattered with the use button (elites at 60% of it). 0: only one that reels.', '23-executions.js');
knob('combat', 'Throws', 1, 'foeThrow', 'Foe throw range', 120, 40, 260, 5, '', 'How far you can hurl a reeling monster you hold over your head (world units; 16 = one tile). A heavy one goes half as far.', '23b-throw.js (THR_aim, THR_fling)');
knob('combat', 'Throws', 2, 'foeCarry', 'Speed with a foe held up', .7, .2, 1, .01, 'x', 'How fast you walk with a monster over your head, as a share of your run (a heavy one: 70% of that).', '23b-throw.js (THR_lift)');
knob('combat', 'Throws', 2, 'foeGrip', 'Grip on a foe', 5, 0, 30, .1, 's', 'How long you can hold a monster over your head before it tears itself free. 0 turns lifting off: holding the use button finishes it.', '23b-throw.js (THR_lift)');
knob('combat', 'Throws', 2, 'homewardPace', 'Homeward return', 300, 80, 600, 10, 'u/s', 'How fast a shield or a monster you throw comes back to your hands with Homeward. Even the shortest toss gives you time to reach for it.', '41b-return.js (RTN_turn)');
knob('combat', 'Beasts by hand', 1, 'flipHit', 'A spider on its back', 1.5, 0, 6, .05, 'x', 'Struck as it crouches to spring or rears up to spit, a spider goes over on its back and lies there kicking, open: your blows do so many times as much to it meanwhile. 0: nothing turns one over.', '33a-beasts-by-hand.js (beastFlips)');
knob('combat', 'Beasts by hand', 1, 'bowlHit', 'A body that rolls', .9, 0, 6, .05, 'x', 'An eye that is down on the floor goes off like a ball when you strike it, and a swelling bloater when you shove it (any bloater by a kick). This is what the eye does to each monster in its way, in blows of your weapon; the bloater bursts on the first. 0: neither rolls.', '33a-beasts-by-hand.js (BHD_bowl)');
knob('combat', 'Beasts by hand', 1, 'throwEnds', 'What a thrown beast leaves', .8, 0, 6, .05, 'x', 'A beast you hurl does where it comes down what is in it: a wisp and an imp go off, a spider’s silk holds fast, a slime sticks to whoever it struck. This is how hard, in blows of your weapon. 0: a body is a body.', '33a-beasts-by-hand.js (BHD_ENDS)');
knob('combat', 'Holds and rides', 1, 'holdTime', 'Time in its arms', 1.5, 0, 5, .05, 's', 'How long a brute that has you in its arms squeezes before it slams you down, unless you tear yourself out first: press anything, or throw the stick from side to side. 0: nothing takes hold of you.', '34a-holds.js (HLD_takes)');
knob('combat', 'Holds and rides', 1, 'holdHit', 'What the slam costs', 1, 0, 10, .05, 'x', 'Scales what it costs you to be slammed down out of a monster’s arms (1 = seven tenths of one of its own blows). 0: nothing but the time on the floor.', '34a-holds.js (HLD_blow)');
knob('combat', 'Holds and rides', 1, 'rideGrip', 'Grip on its back', 1, 0, 6, .05, 'x', 'How well you hold on to a dazed brute you have climbed: at 1 its third lurch throws you if you never lean against one, its sixth if you always do. 0: nobody climbs anything.', '34a-holds.js (HLD_ride)');
knob('combat', 'Holds and rides', 1, 'ridePace', 'How fast it runs', 100, 20, 260, 5, 'u/s', 'How fast a brute runs where you lean, with you on its shoulders (your own run is about 90).', '34a-holds.js (HLD_goes)');
knob('combat', 'Holds and rides', 1, 'rideHit', 'What its fists do', 4, 0, 20, .1, 'x', 'How hard its fists strike its own pack while you ride it, in blows of yours; half of it for whoever it runs down, and one and a half for itself into a wall.', '34a-holds.js (HLD_lashes)');
knob('combat', 'Holds and rides', 2, 'rideStab', 'What a stab does', 1.5, 0, 20, .1, 'x', 'How hard you stab from its shoulders, in blows of yours. The last one, at the life that would have it on its knees, ends it.', '34a-holds.js (HLD_stabs)');
knob('combat', 'Holds and rides', 2, 'bruteReel', 'A back to climb', 3, 0, 6, .1, 's', 'How long one brute in a pack stands dazed at half life. At zero it takes the whole blow as before.', '34a-holds.js');

/* ---------- Monsters ---------- */
knob('monsters', 'Strength', 1, 'foeHpGrowth', 'Life growth per depth', 1.1, 1, 1.4, .005, 'x', 'Monster life multiplies by this every depth down (1.10 = +10% a depth, compounding). The biggest lever on how fast the deep gets tanky.', '00-core.js (SCALE.foeHp)');
knob('monsters', 'Strength', 1, 'foeDmgGrowth', 'Damage growth per depth', 1.075, 1, 1.4, .005, 'x', 'Monster damage multiplies by this every depth. Compare with item power growth in Loot: when this is the bigger one, the deep eventually outpaces your gear.', '00-core.js (SCALE.foeDmg)');
knob('monsters', 'Strength', 2, 'foeArmorGrowth', 'Armor growth per depth', .15, 0, 2, .01, '', 'Monster armor gains this share of its base every depth.', '30-monsters-core.js (spawnMonster)');
knob('monsters', 'Strength', 2, 'foeSpeedGrowth', 'Speed growth per depth', .012, 0, .1, .001, '', 'Walk speed gained per depth (capped at the limit below).', '30-monsters-core.js (spawnMonster)');
knob('monsters', 'Strength', 2, 'foeSpeedCap', 'Speed growth limit', .35, 0, 3, .01, 'x', 'The most extra walk speed depth can add (0.35 = +35%).', '30-monsters-core.js (spawnMonster)');
knob('monsters', 'Aggression', 1, 'maxAttackers', 'Attackers at once', 1, 0, 4, .05, 'x', 'Monsters take turns: only a few may swing at you at the same moment (3 at first, +1 every 4 depths, at most 8). This scales that limit.', '30-monsters-core.js (AI.maxAttackers)');
knob('monsters', 'Aggression', 1, 'sight', 'Sight range', 1, .2, 4, .05, 'x', 'How far away a monster notices you (150 units, about 9 tiles, for most; it also needs a clear line unless you are very close). When one sees you, its whole pack wakes.', '30-monsters-core.js (AI.aware)');
knob('monsters', 'Aggression', 2, 'turnGap', 'Gap between attacks', 1, 0, 5, .05, 'x', 'Minimum pause between one monster starting an attack and the next one starting (0.22 s, a little random). Lower is relentless.', '30-monsters-core.js (AI.takeTurn)');
knob('monsters', 'Aggression', 2, 'windUp', 'Attack wind-up', 1, .2, 4, .05, 'x', 'How long monsters telegraph a melee swing before it lands (never under 0.36 s by default). Longer is easier to read and dodge.', '30-monsters-core.js (foeSpec)');
knob('monsters', 'Crawlers', 1, 'clingOdds', 'Pounces that cling', .4, 0, 1, .05, 'x', 'How many of a crawler’s pounces end on your back instead of a bite (its lane on the floor is pink then): it clings there and bites until you roll on it, shake it off by throwing the stick from side to side, or a friend strikes it. One at a time. 0: none.', '35a-boss-rides.js (BRD_clings)');
knob('monsters', 'Crawlers', 2, 'clingTime', 'How long it clings', 3.2, .3, 20, .1, 's', 'How long a crawler stays on your back if you let it. It bites twice a second, for a fifth of its own blow.', '35a-boss-rides.js (BRD_clings)');
knob('monsters', 'Wisps', 2, 'wispBank', 'Wisp over the void', 2.5, 0, 12, .1, 's', 'After this long above a pit, a wisp glides in for its next shot, giving you a chance to strike it with a sword. Set to 0 to keep its usual orbit.', '30-monsters-core.js (ORB_bank)');
knob('monsters', 'Packs', 1, 'packSize', 'Pack size', 1, .2, 5, .05, 'x', 'Monsters per pack (4 to 8 before Difficulty’s "Monster density").', '30-monsters-core.js (spawnPack)');
knob('monsters', 'Packs', 2, 'packsPerRoom', 'Packs per room', 1, .1, 5, .05, 'x', 'How many packs each room of a level holds. Takes hold from the next level.', '50-levels-core.js (populate)');
knob('monsters', 'Packs', 2, 'championPacks', 'Champion packs', 0, -5, 20, 1, '+', 'Extra champion packs per level (1, plus 1 every 4 depths, by default).', '50-levels-core.js (populate)');
knob('monsters', 'Elites', 1, 'eliteHp', 'Elite life', 1, .1, 10, .05, 'x', 'Scales the extra life of champions (2.6x a normal monster) and rares (4.2x).', '30-monsters-core.js (spawnMonster)');
knob('monsters', 'Elites', 2, 'eliteDmg', 'Elite damage', 1, .1, 10, .05, 'x', 'Scales the extra damage of champions (1.25x) and rares (1.45x).', '30-monsters-core.js (spawnMonster)');
knob('monsters', 'Elites', 2, 'eliteAffixes', 'Rare affix count', 0, -3, 5, 1, '+', 'Extra affixes (Hasted, Stoneskin, Vampiric...) on rare monsters, on top of 1 + 1 per 6 depths (at most 3).', '30-monsters-core.js (spawnMonster)');
knob('monsters', 'Rewards', 2, 'foeXpGrowth', 'XP growth per depth', 1.11, 1, 1.4, .005, 'x', 'Experience per kill multiplies by this every depth.', '00-core.js (SCALE.foeXp)');
knob('monsters', 'Wardens', 1, 'wardenSight', 'Warden sight', 130, 20, 400, 5, '', 'How far a Warden sees down its lantern cone (world units; 16 = one tile). Walls and pillars cut the cone short.', '32-wardens.js');
knob('monsters', 'Wardens', 2, 'wardenRing', 'Alarm ring time', 1.4, .2, 6, .05, 's', 'Seconds a Warden rings its bell before the alarm goes off. A stagger restarts it.', '32-wardens.js');
knob('monsters', 'Wardens', 2, 'wardenAlarm', 'Alarm reach', 320, 0, 1200, 10, '', 'How far the alarm carries: every monster that hears it (a wall halves it) wakes and comes for you.', '32-wardens.js');

/* ---------- Bosses ---------- */
knob('bosses', 'Strength', 1, 'bossHp', 'Boss life', 1, .05, 20, .05, 'x', 'Multiplies every boss’s life (on top of the Monster life slider and depth).', '35-bosses-core.js (spawnBoss)');
knob('bosses', 'Strength', 1, 'bossDmg', 'Boss damage', 1, .05, 20, .05, 'x', 'Multiplies every boss’s damage.', '35-bosses-core.js (spawnBoss)');
knob('bosses', 'Brought down', 1, 'bossSpent', 'Time on its knee', 3.4, 0, 12, .1, 's', 'How long a boss kneels, spent, before it gets up again: it can be struck, and climbed (the use button). It is spent as each of its phases ends, when it has run into a wall, and when heavy blows, blasts, vents and bodies thrown at it have worn its balance down (the thin bar under its life). 0: bosses are never spent, and nobody gets up on one.', '35a-boss-rides.js (BRD_spends)');
knob('bosses', 'Brought down', 1, 'bossBalance', 'How easily it loses its balance', 1, 0, 10, .05, 'x', 'How fast blows wear a boss’s balance down. 0: only the end of a phase and a wall bring it to its knee.', '35a-boss-rides.js (BRD_wears)');
knob('bosses', 'Brought down', 1, 'bossStab', 'A stab from its back', 4, 0, 40, .1, 'x', 'How hard you stab a boss you are riding, in blows of yours.', '35a-boss-rides.js, 34a-holds.js (HLD_stabs)');
knob('bosses', 'Brought down', 2, 'knotBleed', 'Bloodknot wound', .35, 0, 3, .05, 'x', 'How much bleeding a stab from a boss’s back starts with Bloodknot, as a share of that blow’s status power. At zero you need another source of bleeding to hold your grip.', '41b-return.js (RTN_wound)');
knob('bosses', 'Brought down', 2, 'bossStabs', 'Stabs that bring it down', 3, 1, 9, 1, '', 'How many stabs from its back bring a boss down, all its length. A wall you ride it into and a vent you ride it over count as one.', '35a-boss-rides.js (BRD_wounds)');
knob('bosses', 'Brought down', 1, 'bossFall', 'What the fall costs it', .1, 0, .5, .01, 'x', 'The share of its whole life a boss loses as it comes down with all of its weight. 0: nothing.', '35a-boss-rides.js (BRD_lands)');
knob('bosses', 'Brought down', 1, 'bossDown', 'How long it lies', 3.6, .2, 15, .1, 's', 'How long a boss that has been brought down lies there with you on top of it, before it gets up and shakes you off.', '35a-boss-rides.js');
knob('bosses', 'Brought down', 2, 'bossHew', 'A blow while it lies', 2, 0, 40, .1, 'x', 'How hard you strike down into a boss that lies under you, in blows of yours (it is Exposed as well meanwhile: a quarter more).', '35a-boss-rides.js (BRD_hews)');
knob('bosses', 'Brought down', 2, 'bossCrush', 'Whoever it falls on', 6, 0, 40, .5, 'x', 'What a falling boss does to whoever of its own lies under the length of it, in blows of yours.', '35a-boss-rides.js (BRD_lands)');
knob('bosses', 'Brought down', 1, 'bossLast', 'Time at its last', 4, 0, 12, .1, 's', 'A boss whose life is gone goes down on its knees and waits this long for the last blow, which is yours to give (the use button). For the first second and a bit nothing else reaches it; after that any blow kills it, and at the end it dies by itself. 0: bosses just die.', '35a-boss-rides.js (BRD_stays)');
knob('bosses', 'Brought down', 2, 'bossSpoils', 'What comes off a boss', 1, 0, 20, .1, 'x', 'How much gold is in what comes off a boss as it is brought down for the first time (a king’s crown, an egg sac, a shield).', '35a-boss-rides.js (BRD_breaks)');
knob('bosses', 'Tempo', 2, 'bossTempo', 'Boss pattern speed', 1, .25, 4, .05, 'x', 'How fast bosses think and chain their patterns (slams, charges, novas...). Higher is a faster fight with less rest between attacks.', '35-bosses-core.js');

/* ---------- Loot ---------- */
knob('loot', 'Drops', 1, 'dropChance', 'Item drop chance', 1, 0, 10, .05, 'x', 'How often monsters drop an item (Difficulty’s "Loot drops" multiplies this too).', '40-loot-core.js (rollDrops)');
knob('loot', 'Drops', 1, 'goldDrop', 'Gold amount', 1, 0, 20, .05, 'x', 'How much gold each pile is worth.', '40-loot-core.js (rollDrops)');
knob('loot', 'Drops', 2, 'potionDrop', 'Potion drop chance', 1, 0, 10, .05, 'x', 'How often monsters drop a potion.', '40-loot-core.js (rollDrops)');
knob('loot', 'Drops', 2, 'eliteLoot', 'Elite & boss items', 1, 0, 10, .05, 'x', 'Items from champions (60% chance of 1), rares (2 to 3) and bosses (5 to 8).', '40-loot-core.js');
knob('loot', 'Rarity', 1, 'rarityBoost', 'Rarity luck', 0, -100, 1000, 5, '%', 'Extra Increased Item Rarity on every drop, as if your gear had it. Higher turns more drops magic, rare and legendary.', '40-loot-core.js (rollRarity)');
knob('loot', 'Item power', 2, 'ilvlGrowth', 'Item power growth', 1.08, 1, 1.3, .005, 'x', 'Weapon damage, flat life and armor on items multiply by this every item level (the twin of monster growth).', '00-core.js (SCALE.ilvl)');
knob('loot', 'Powers of the deep', 2, 'slingfireHit', 'Slingfire damage', 1.5, 0, 10, 0.1, 'x', 'Weapon damage in the burst when a thrown foe lands.', '41a-hand-powers.js');
knob('loot', 'Powers of the deep', 2, 'slingfireReach', 'Slingfire reach', 50, 0, 150, 1, 'u', 'How far the fire reaches at the instant the foe lands.', '41a-hand-powers.js');
knob('loot', 'Powers of the deep', 2, 'prismguardHit', 'Prism Guard damage', 1.2, 0, 10, 0.1, 'x', 'Weapon damage in the wave sent back by a parry. The wave takes the element of the incoming blow.', '41a-hand-powers.js');
knob('loot', 'Powers of the deep', 2, 'wingshearHit', 'Wingshear damage', 1, 0, 10, 0.1, 'x', 'Weapon damage in the sweep that follows a vault or a wall kick.', '41a-hand-powers.js');
knob('loot', 'Powers of the deep', 2, 'wingshearReach', 'Wingshear reach', 38, 0, 120, 1, 'u', 'How far the sweep reaches on all sides, even behind you.', '41a-hand-powers.js');
knob('loot', 'Powers of the deep', 2, 'frostlockReach', 'Frostlock reach', 62, 0, 180, 2, 'u', 'How far the ice spreads when you open a chest or a gate.', '41a-hand-powers.js');
knob('loot', 'Powers of the deep', 2, 'dreadriderReach', 'Dread Rider reach', 88, 0, 240, 2, 'u', 'How far the pack feels the fear when you leap onto a monster.', '41a-hand-powers.js');
knob('loot', 'Economy', 2, 'prices', 'Shop prices', 1, .05, 20, .05, 'x', 'What the vendor, smith and mystic charge.', '41-loot.js, 42-inventory.js');
knob('loot', 'Economy', 2, 'armStake', 'Arm-wrestling stake', 6, 0, 100, 1, '', 'Gold you put up against Varr in the tavern. Win it twice over or lose it. Below the stake you may practise for free.', '57c-arm.js (ARM_gold)');
knob('loot', 'Economy', 2, 'armOpen', 'Time to push', .38, .15, .6, .01, 's', 'How long Varr gives you to push as he draws breath, or when he signals in a friendly bout.', '57c-arm.js (ARM_breath)');
knob('loot', 'Economy', 2, 'forgeMark', 'Hammer mark', .5, 0, 3, .1, '%', 'Increased damage while you wear a piece you helped temper, per blow on white iron. The best set of three blows stays on the piece.', '57d-forge.js');
knob('loot', 'Economy', 2, 'goldGrowth', 'Gold growth per depth', 1.08, 1, 1.4, .005, 'x', 'Gold per pile multiplies by this every depth.', '00-core.js (SCALE.gold)');

knob('loot', 'Treasure', 1, 'chestLoot', 'Treasure amount', 1, 0, 10, .05, 'x', 'How much a depth\'s chests, barrels and pots hold: their items and their gold.', '54-treasure.js (TRS_pay, TRS_breaks)');
knob('loot', 'Treasure', 2, 'chestHand', 'Gold more by hand', 1, 0, 10, 1, '+', 'Piles of gold a chest gives on top of its own when its lid is kicked open. A blow that splits it breaks the flask in it too, and scatters the coins.', '54-treasure.js (TRS_pay)');
knob('loot', 'Treasure', 2, 'chestLeast', 'Chests a depth, at least', 1, 0, 8, 1, '', 'The fewest chests a depth has that hold something. Every other trunk only bursts.', '54-treasure.js (placer: chests)');
knob('loot', 'Treasure', 2, 'chestMost', 'Chests a depth, at most', 3, 0, 8, 1, '', 'The most chests a depth has that hold something.', '54-treasure.js (placer: chests)');
knob('loot', 'Treasure', 2, 'chestBarred', 'Barred chest chance', .26, 0, 1, .02, 'x', 'A roll for each eligible chest. At most one per depth. Break the irons with three blows or a powder keg for extra loot. The first chest in depths 1 and 2 is plain.', '54-treasure.js (TRS_KINDS)');
knob('loot', 'Treasure', 2, 'chestCursed', 'Cursed chest chance', .22, 0, 1, .02, 'x', 'From depth 2, on the same roll after the barred chance. At most one per depth. A pack with champions guards the richer loot. A second curse gives a plain chest.', '54-treasure.js (TRS_KINDS, TRS_answer)');
knob('loot', 'Treasure', 2, 'chestBites', 'Mimic chance', .18, 0, 1, .02, 'x', 'From depth 3, on the same roll after barred and cursed chests. At most one per depth. If those two chances add up to 1 or more, no mimic can appear.', '54-treasure.js (TRS_KINDS), 54a-mimic.js');
knob('loot', 'Treasure', 2, 'breakLoot', 'Barrels that hold something', .26, 0, 1, .02, 'x', 'The chance that a barrel, a pot, a crate or a dead trunk has a coin in it, a mote of ember or (seldom) a flask.', '54-treasure.js (placer: breaks)');
knob('loot', 'Treasure', 2, 'moteEmber', 'Ember in a mote', 14, 0, 100, 1, '', 'How much ember a mote out of a broken barrel gives back.', '54-treasure.js (TRS_mote)');
knob('loot', 'Treasure', 2, 'altarOdds', 'Depths with an altar', .8, 0, 1, .05, 'x', 'How many depths, from the second on, have an altar that answers: a boon for that depth, at a price. Never more than one.', '54b-altars.js (placer: altars)');
knob('loot', 'Treasure', 2, 'fireHeal', 'Rest by a camp\'s fire', 1, 0, 1, .05, 'x', 'Share of your missing life and flasks a camp\'s fire gives back, once each time you go down.', '54-treasure.js (TRS_rest)');
knob('loot', 'Tavern', 1, 'mealGold', 'Meal price', 8, 0, 500, 1, '', 'Gold for a meal in the tavern. One meal a hero, for the next new depth.', '57b-tavern.js');
knob('loot', 'Tavern', 2, 'mealRegen', 'Pepper pot', 0.5, 0, 10, 0.1, '', 'Life the hot stew gives back each second.', '57b-tavern.js');
knob('loot', 'Tavern', 2, 'mealEmber', 'Moon dumplings', 2, 0, 25, 0.5, '', 'Ember the dumplings give back each second.', '57b-tavern.js');
knob('loot', 'Tavern', 2, 'mealFlask', 'Trail cake', 1, 0, 4, 1, '', 'Extra potion flasks the cake gives, already full.', '57b-tavern.js');
knob('loot', 'Tavern', 2, 'roundGold', 'A round for the house', 4, 0, 200, 1, '', 'Gold to buy everybody in the tavern a drink.', '57b-tavern.js');
knob('loot', 'Back in Emberhold', 2, 'kettaLoaf', 'Hearth loaf', 4, 0, 50, 1, '', 'Extra armor for the next depth from the loaf Ketta bakes at the Last Coal.', '57b-tavern.js');
knob('loot', 'Back in Emberhold', 2, 'pennMarks', 'Chalk marks', 3, 0, 8, 1, '', 'How many unopened hoards Penn marks on your map even in unexplored rooms.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'gantSpans', 'Reinforced bridges', 1, 0, 4, 1, '', 'How many failing bridges Gant saves for you in a depth. You can still cut their ropes.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'sereBolt', 'Covering shot', 0.4, 0, 3, 0.05, 'x', 'Damage of the arrow Sere sends at the start of a fight, in blows of your weapon.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'serePause', 'Lull between fights', 1.5, 0.25, 8, 0.25, 's', 'How long you need to be out of a fight before Sere can shoot for you again.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'kittFuse', 'Shorter fuse', 15, 0, 50, 1, '%', 'How much sooner the powder goes off when you brace the oak doors with help from Kitt.', '48e-heavy-doors.js');
knob('loot', 'Back in Emberhold', 2, 'toviRun', 'Head start', 8, 0, 50, 1, '%', 'Extra running speed at the start of a depth once Tovi is home.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'toviSecs', 'First strides', 6, 1, 30, 1, 's', 'How long the extra speed from Tovi lasts after you land.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'veyLamp', 'Amber light', 68, 0, 180, 2, 'u', 'Reach of the little lamp Vey hangs at your belt.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'tarnBell', 'Last bell', 110, 0, 350, 5, 'u/s', 'How hard Tarn’s bell drives the pack back the first time a blow leaves you low on life in a depth.', '54g-gifts.js');
knob('loot', 'Back in Emberhold', 2, 'tarnLife', 'Bell threshold', 25, 1, 90, 1, '%', 'Below this much life, a hit that leaves you standing will sound the bell once a depth.', '54g-gifts.js');

/* ---------- Progression ---------- */
knob('progress', 'Experience', 1, 'xpCurve', 'XP needed per level', 1, .05, 10, .05, 'x', 'Scales the experience every hero level costs. 0.5 levels twice as fast.', '00-core.js (SCALE.xpNeed)');
knob('progress', 'Points', 1, 'skillPts', 'Skill points per level', 1, 0, 10, 1, '', 'Skill points (ranks for actives) gained each level up.', '20-hero.js (gainXp)');
knob('progress', 'Points', 1, 'passivePts', 'Passive points per level', 1, 0, 10, 1, '', 'Passive tree points gained each level up.', '20-hero.js (gainXp)');
knob('progress', 'Skills', 2, 'rankBonus', 'Damage per skill rank', .12, 0, 2, .01, 'x', 'Each rank of a skill past the first adds this share of damage (0.12 = +12% a rank).', '15-stats.js (heroHit)');
knob('progress', 'Might stars', 2, 'gripEmber', 'Ember Grip', 12, 0, 100, 1, '', 'Ember restored for each foe you finish, even in silence.', '28g-stars.js');
knob('progress', 'Might stars', 2, 'boneBleed', 'Bone Breaker', 0.25, 0, 3, 0.05, 'x', 'Bleeding each second in blows of your weapon when another foe bowls into this one. Movement makes the cut bleed faster.', '28g-stars.js');
knob('progress', 'Might stars', 1, 'reelLife', 'Red Hand', 0.6, 0, 1, 0.05, 'x', 'The most life a nearby common foe can have and still fall to its knees when you perform an execution. 0.6 means 60% of its maximum life.', '28g-stars.js');
knob('progress', 'Grace stars', 2, 'heelDodges', 'Spring Heel', 1, 0, 4, 1, '', 'Spent dodge charges restored by a vault or wall kick.', '28g-stars.js');
knob('progress', 'Grace stars', 2, 'spurBleed', 'Spurs', 0.4, 0, 3, 0.05, 'x', 'Bleeding each second in blows of your weapon when you climb onto a foe. Movement makes the cut bleed faster.', '28g-stars.js');
knob('progress', 'Grace stars', 1, 'wingHit', 'Stormwing damage', 0.8, 0, 6, 0.05, 'x', 'Lightning damage to each foe in blows of your weapon after a vault, wall kick or perfect dodge.', '28g-stars.js');
knob('progress', 'Grace stars', 2, 'wingHops', 'Stormwing targets', 3, 1, 8, 1, '', 'How many foes the lightning can strike in one leap.', '28g-stars.js');
knob('progress', 'Grace stars', 2, 'wingReach', 'Stormwing reach', 60, 8, 160, 1, '', 'How far lightning can travel to each foe, in world units. One tile is 16 units.', '28g-stars.js');
knob('progress', 'Fortune stars', 2, 'hiddenPotions', 'Hidden Flask', 1, 0, 4, 1, '', 'Missing potions restored when you open a chest.', '28g-stars.js');
knob('progress', 'Fortune stars', 2, 'deepEmber', 'Deep Spark', 20, 0, 100, 1, '', 'Ember restored by driving a blade into a rune, nest or pylon.', '28g-stars.js');
knob('progress', 'Fortune stars', 2, 'wallToll', 'Wall Toll', 5, 0, 100, 1, '', 'Gold shaken loose the first time you slam a foe into a wall, before depth and gold bonuses.', '28g-stars.js');
knob('progress', 'Fortune stars', 1, 'giltHit', 'Gilt Edge damage', 0.9, 0, 6, 0.05, 'x', 'Damage of a gold shard in blows of your weapon. Open a chest, break a cracked wall or slam a foe into a wall to fire them.', '28g-stars.js');
knob('progress', 'Fortune stars', 2, 'giltShards', 'Gilt Edge shards', 4, 1, 8, 1, '', 'How many shards can fly at once, one per nearby enemy.', '28g-stars.js');
knob('progress', 'Fortune stars', 2, 'giltReach', 'Gilt Edge reach', 80, 8, 160, 1, '', 'How far the shards can fly, in world units. One tile is 16 units.', '28g-stars.js');

/* ---------- Physics & world ---------- */
knob('world', 'Physics', 1, 'gravity', 'Gravity', 1, .1, 5, .05, 'x', 'How hard things fall: monsters thrown into the air, the hero’s falls, hopping slimes, lobbed shots (bone javelins, spit, mortar orbs) and loot bouncing out of corpses. Low gravity floats; lobbed shots overshoot. High gravity slams; they fall short.', '10-combat.js, 20-hero.js, 30-monsters-core.js, 40-loot-core.js');
knob('world', 'Physics', 2, 'projSpeed', 'Projectile speed', 1, .2, 4, .05, 'x', 'Speed of every projectile, yours and theirs (bolts, arrows, orbs).', '10-combat.js (FX.bolt)');
knob('world', 'Time', 1, 'gameSpeed', 'Game speed', 1, .1, 4, .05, 'x', 'The whole world’s clock, like Tools’ simulation speed but kept for your next visit. Under 1 is slow motion.', '00-core.js (slowMo)');
knob('world', 'Time', 2, 'perfectSlow', 'Perfect-dodge slow motion', 1, 0, 3, .05, 'x', 'How long the world slows after a perfect dodge (rolling through a blow). 0 turns it off.', '20-hero.js');
knob('world', 'Feel', 1, 'hitStop', 'Hit stop', 1, 0, 4, .05, 'x', 'The tiny freeze on a solid hit that sells its weight. 0 turns it off.', 'engine game.freeze');
knob('world', 'Feel', 2, 'shake', 'Screen shake strength', 1, 0, 4, .05, 'x', 'Scales every screen shake (Graphics has it too, where 0 is off).', 'engine game.shake');
knob('world', 'Lanterns, water and runes', 1, 'runeHit', 'The blade in a rune circle', 3.2, 0, 15, .1, 'x', 'What driving your blade into a rune circle does to everyone in it, in blows of your weapon (and a twelfth more for each one there past the first). Held up it gathers, up to 1.6 times as much.', '48a-hands-a.js (HNA_runeStrikes)');
knob('world', 'Lanterns, water and runes', 1, 'runeRest', 'A spent rune circle', 14, 1, 90, 1, 's', 'How long a rune circle is dark after a blade was driven into it: until then it gives you nothing.', '48a-hands-a.js (HNA_runeStrikes), 46-mechanics-a.js');
knob('world', 'Lanterns, water and runes', 2, 'runePull', 'How far a rune circle draws', 1.2, 0, 3, .05, 'x', 'With the blade driven in, the circle draws in whoever stands round it: how much further than its own width it reaches (1.2 = 120%), and half as far again by the end if you hold the blade up.', '48a-hands-a.js (HNA_holdsTo)');
knob('world', 'Lanterns, water and runes', 1, 'nestHit', 'The blade in a nest', 3, 0, 15, .1, 'x', 'What driving your blade into a flesh nest does to it while it is shut, in blows of your weapon. As it gapes to give birth it bursts whatever it has left, and its brood with it.', '48a-hands-a.js (HNA_nestStrikes)');
knob('world', 'Lanterns, water and runes', 1, 'pylonHit', 'The blade at a pylon', 2.2, 0, 15, .1, 'x', 'What a full pylon does when your blade earths it, in blows of your weapon, to everyone its charge reaches; one that is half charged does two thirds of it. The charged pylons it is linked to go off after it.', '48a-hands-a.js (HNA_earths)');
knob('world', 'Lanterns, water and runes', 1, 'lightHit', 'A light thrown', 2, 0, 15, .1, 'x', 'What a lantern does where it breaks, in blows of your weapon (a burning brand two thirds of it), to everyone within its fire; the pool it leaves burns on, and gives light, for 4.5 seconds (2.6).', '48a-hands-a.js (HNA_breaks)');
knob('world', 'Lanterns, water and runes', 2, 'lightThrow', 'How far a light is thrown', 125, 30, 260, 5, '', 'How far you can throw a lantern or a brand (world units; 16 = one tile): where you aim, at most this far.', '48a-hands-a.js (HNA_landAt)');
knob('world', 'Lanterns, water and runes', 2, 'lanternBurn', 'A lantern in your hand', 32, 3, 300, 1, 's', 'How long a lantern burns once you have taken it from its post. By a post that is lit it fills up again.', '48a-hands-a.js (HNA_lightStep)');
knob('world', 'Lanterns, water and runes', 2, 'brandBurn', 'A brand in your hand', 22, 3, 300, 1, 's', 'How long a brand out of a brazier burns.', '48a-hands-a.js (HNA_lightStep)');
knob('world', 'Lanterns, water and runes', 1, 'galeHit', 'Down out of the wind', 1.6, 0, 10, .1, 'x', 'A roll with the wind behind you, in a gust, carries you down its lane over everybody’s head: what your landing does to those you come down among, in blows of your weapon.', '48a-hands-a.js (HNA_landsRide)');
knob('world', 'Lanterns, water and runes', 2, 'sluiceTime', 'Winding a sluice', 1.6, .2, 8, .1, 's', 'How long you hold the wheel by a canal until its water has run out. Let go of it before that and it runs back, slowly.', '48a-hands-a.js (HNA_sluiceUse)');
knob('world', 'Lanterns, water and runes', 1, 'sluiceHit', 'The water let in', 4, 0, 20, .1, 'x', 'What the wave does to whoever stands in a drained canal as you let the water in again, in blows of your weapon. It carries them along and throws them out on the bank.', '48a-hands-a.js (HNA_sweeps)');
knob('world', 'Bridges, carts and chains', 1, 'bridgeHolds', 'What a rope bridge bears', 3.5, 0, 20, .5, '', 'How much weight a rope bridge holds before it gives: an ordinary monster weighs 1, a knight 2, a brute 3 (you weigh nothing here). Past it the bridge groans for half a second and falls, plank after plank. 0: weight never breaks one.', '48b-hands-b.js (HNB_bridgeStep)');
knob('world', 'Bridges, carts and chains', 2, 'bridgeCuts', 'Blows to cut a rope bridge', 3, 1, 12, 1, '', 'How many blows at the posts of one end part its ropes, one a swing (a slam or a blast is all of them). Only from that end, and not while you fight somebody beside you. No blade cuts it from out on its planks.', '48b-hands-b.js (HNB_struck)');
knob('world', 'Bridges, carts and chains', 1, 'lipCatch', 'Fingers on the edge', .5, 0, 1, .05, 'x', 'How often a monster with a person’s body that goes over the side catches the lip with its hands (a champion half as often again). It hangs there, and falls by itself, unless it is a champion or a rare: those climb back. 0: they all fall at once.', '48b-hands-b.js (HNB_catches)');
knob('world', 'Bridges, carts and chains', 2, 'lipHang', 'How long it holds on', 2, .3, 8, .1, 's', 'Seconds a monster hangs from the lip before it falls, or, a champion or a rare, climbs back up. A stamp on its fingers or any blow in that time sends it down and pays you gold, a roll back and an execution’s life.', '48b-hands-b.js (HNB_hang)');
knob('world', 'Bridges, carts and chains', 1, 'cartSpeed', 'How fast an ore cart runs', 225, 60, 420, 5, 'u/s', 'The speed a cart gathers on its rails with you in it (your own run is about 90). In a bend it takes little more than half of it.', '48b-hands-b.js (HNB_railGoes)');
knob('world', 'Bridges, carts and chains', 1, 'cartHit', 'How hard an ore cart hits', 2.2, 0, 10, .1, 'x', 'What a cart at full speed does to whoever stands on its rails, in blows of your weapon. It throws them off to the side, into whoever stands there.', '48b-hands-b.js (HNB_runsOver)');
knob('world', 'Bridges, carts and chains', 1, 'chainHit', 'How hard he hits round a chain', 1.6, 0, 8, .1, 'x', 'What your boots do to whoever they meet as you swing round a hanging chain, in blows of your weapon.', '48b-hands-b.js (HNB_boots)');
knob('world', 'Bridges, carts and chains', 1, 'cageHit', 'How hard a cage comes down', 4, 0, 15, .1, 'x', 'What a hanging cage does to whoever stands under it when you strike its ring, in blows of your weapon. Whoever stands beside it takes a little more than half, and whoever is under it and lives is shut in for three seconds.', '48b-hands-b.js (HNB_cageDown)');
knob('world', 'Pillars and silk', 1, 'pillarPush', 'Rocking a pillar', .9, .5, 4, .05, 's', 'How long you hold Use to rock a cracked pillar past its balance. A charge knocks it over at once.', '48e-heavy.js (HVY_shove)');
knob('world', 'Pillars and silk', 1, 'pillarHit', 'What the pillar crushes', 4, 0, 15, .1, 'x', 'Damage to monsters under a falling pillar, in blows of your weapon. A giant that charges into one takes the blow too.', '48e-heavy.js (HVY_crush)');
knob('world', 'Pillars and silk', 2, 'pillarHurt', 'Under a pillar', 12, 0, 70, 1, '%', 'How much of your full life a pillar can take if it falls on you. Roll clear before the stone hits.', '48e-heavy.js (HVY_crush)');
knob('world', 'Pillars and silk', 1, 'silkPull', 'Hauling the Brood Mother down', 1.1, .6, 5, .1, 's', 'How long to hold Use at the dangling thread before the Brood Mother wakes. Let go early and she climbs back up. Finish the pull and she lands spent, open to a ride.', '48e-heavy.js (HVY_pull)');
knob('world', 'The road home', 1, 'delverRun', 'Speed with a passenger', .82, .4, 1, .01, 'x', 'How fast you run with a wounded delver over your shoulder. A child can keep up at a sprint.', '24b-step-and-blade.js (STB_run)');
knob('world', 'The road home', 2, 'delverPunch', 'A helping hand', .35, 0, 4, .05, 'x', 'What a delver’s fist or thrown stone does in blows of your weapon. It always leaves the last hit to you.', '54f-delvers.js (DLV_hit)');
knob('world', 'The road home', 2, 'delverRest', 'Between blows', 1.5, .5, 8, .1, 's', 'How long a wounded delver rests before fighting again.', '54f-delvers.js (DLV_fight)');
knob('world', 'The road home', 2, 'delverRange', 'The scent of a captive', 96, 0, 200, 4, '', 'How close an awake pack must be to come after a delver. Zero turns off pursuit. One tile is 16 units.', '54f-delvers.js (DLV_hunt)');
knob('world', 'The road home', 2, 'delverWait', 'Before a pursuit', 2, 0, 12, .1, 's', 'How long you have to get between a pack and a delver you just set down.', '54f-delvers.js (DLV_hunt)');
knob('world', 'The road home', 1, 'delverFlee', 'Time to catch a captor', 4, 1, 15, .5, 's', 'How long you have to land a blow once a monster carries someone off. A lost delver can be found again deeper down.', '54f-delvers.js (DLV_away)');
knob('world', 'Wolves, the hound and banners', 1, 'fangs', 'How many wolves and boars', 1, 0, 4, .1, 'x', 'How many wolves a pack has and how many boars go together, in the depths that have any (from the fourth on).', '34-fangs.js (FNG_settle)');
knob('world', 'Wolves, the hound and banners', 2, 'fangOdds', 'Wolves in the mixes', .4, 0, 1, .05, 'x', 'How often a depth past the fifteenth has a pack of wolves, and a little less often boars.', '34-fangs.js (placer: fangs)');
knob('world', 'Wolves, the hound and banners', 1, 'houndHold', 'How long the hound holds one', 1.8, 0, 8, .1, 's', 'How long your hound has a monster by the leg: it can do nothing meanwhile. A champion gets loose sooner, a knight or a rare kicks it off in less than half of that.', '54c-hound.js (HOU_grips)');
knob('world', 'Wolves, the hound and banners', 2, 'houndRest', 'Hound: rest between two', 4.5, 0, 30, .5, 's', 'How long it only barks before it goes for the next one.', '54c-hound.js (HOU_grips)');
knob('world', 'Wolves, the hound and banners', 2, 'houndBite', 'Hound: bite', .3, 0, 4, .05, 'x', 'What its bite does, as a share of your own blow. It never takes the last of a life: what falls is yours.', '54c-hound.js (HOU_bites)');
knob('world', 'Wolves, the hound and banners', 2, 'houndDown', 'Hound: gets up after', 7, .5, 60, .5, 's', 'How long it lies there when too many blows in a row have laid it down and nobody helps it up. It never dies.', '54c-hound.js (HOU_lives)');
knob('world', 'Wolves, the hound and banners', 2, 'houndOdds', 'A stray, deeper down', .5, 0, 1, .05, 'x', 'How often a depth past the third has a stray hound, as long as nobody has one. In the second and the third there always is one.', '54c-hound.js (placer: hound)');
knob('world', 'Wolves, the hound and banners', 1, 'bannerTime', 'A banner’s strength lasts', 10, 1, 120, 1, 's', 'How long the strength of a pack’s banner is yours once you have pulled it out of the ground.', '54d-banner.js (BAN_takes)');
knob('world', 'Wolves, the hound and banners', 2, 'bannerOdds', 'Packs with a banner', .55, 0, 1, .05, 'x', 'How many depths, from the third on, have a pack that has planted its banner.', '54d-banner.js (placer: banner)');
knob('world', 'Wolves, the hound and banners', 2, 'catLuck', 'A cat’s luck lasts', 300, 0, 3600, 10, 's', 'How long you find a little more gold and magic after you have stroked the tavern’s cat.', '56a-animals.js (ANI_luck)');
knob('world', 'Cracked walls and the charge', 1, 'wallBlows', 'Blows that bring down a cracked wall', 6, 1, 30, 1, '', 'A cracked wall has light behind it. A powder keg, a thrown body or a shoulder charge brings it down at once; any other blow only knocks a stone out of it, and this many do it.', '48-rooms.js (RMS_struck)');
knob('world', 'Cracked walls and the charge', 1, 'chargeFar', 'Shoulder Charge: how far', 150, 40, 320, 5, '', 'How far a Shoulder Charge runs if nothing stops it (world units; 16 = one tile).', '28a-arts.js (CHG_cast)');
knob('world', 'Cracked walls and the charge', 1, 'chargeHit', 'Shoulder Charge: bowled over', 1.2, 0, 10, .05, 'x', 'What it does to each monster it runs through, in blows of your weapon (half of it to the one it picks up).', '28a-arts.js (CHG_cast)');
knob('world', 'Cracked walls and the charge', 1, 'chargeCrash', 'Shoulder Charge: into the wall', 3, 0, 20, .1, 'x', 'What it does to the monster it carries when that meets a wall, in blows of your weapon. Whoever stands there is thrown off his feet.', '28a-arts.js (CHG_cast)');
knob('world', 'Rescues', 1, 'rescueLift', 'Lifting a weight', 1.1, .7, 4, .05, 's', 'How long you hold Use to lift a beam off somebody or pull them up from a ledge. Let go early and they slip back.', '54e-scenes.js (RSC_work)');
knob('world', 'Rescues', 2, 'rescueBreak', 'Breaking someone free', 1, .6, 4, .05, 's', 'How long you hold Use to break the chains, tear the silk or chip someone out of the ice. The first crack in the ice stays.', '54e-scenes.js (RSC_work)');
knob('world', 'Rescues', 2, 'rescueQuiet', 'Untying a knot quietly', .75, .4, 3, .05, 's', 'How long you hold Use after taking the knot to untie it quietly. A tap snaps the rope and wakes the sleepers.', '54e-scenes.js (RSC_work)');
knob('world', 'Rooms and gates', 1, 'madeRooms', 'Rooms made by hand', 2, 0, 5, 1, '', 'How many side rooms to try to place from depth 3 on, including cells, barracks and sealed vaults. At zero there are no such rooms or spare copies of books. The original books of the arts keep their places.', '48c-room-book.js (placer: rooms)');
knob('world', 'Rooms and gates', 1, 'roomLoot', 'What they hold', 1, 0, 6, .05, 'x', 'How much gold and how many items the prizes of those rooms hold.', '48c-room-book.js (RMB_pays)');
knob('world', 'Rooms and gates', 1, 'gateHit', 'How hard a gate comes down', 4, 0, 20, .1, 'x', 'What an iron gate does to a monster that stands under it as it falls, in blows of your weapon. You are only pushed aside.', '48d-gates.js (GAT_lands)');
knob('world', 'Rooms and gates', 2, 'gateWind', 'How long a windlass takes', 1.6, .3, 8, .1, 's', 'How long you hold the use button at a windlass until what hangs from it is hauled in. Let go, it runs back slowly.', '48d-gates.js (GAT_windlass)');
knob('world', 'Rooms and gates', 1, 'ringWaves', 'The ring: how many waves', 3, 1, 9, 1, '', 'How often they come up out of the floor of the ring before its gates open again and its prize is yours.', '48c-room-book.js (RMB_ringStep)');
knob('world', 'Rooms and gates', 1, 'ringSize', 'The ring: how many at a time', 6, 1, 24, 1, '', 'How many monsters the first wave in the ring has. Each wave after it has one more.', '48c-room-book.js (RMB_wave)');
knob('world', 'Rooms and gates', 1, 'boulderHit', 'What the boulder does to you', .35, 0, 1, .05, 'x', 'The share of your life the boulder in the idol’s passage takes if it runs you over. Roll through it, step into a niche, or be faster.', '48c-room-book.js (RMB_rolls)');
knob('world', 'Rooms and gates', 1, 'boulderCrush', 'What it does to them', 9, 0, 40, .5, 'x', 'What that boulder does to a monster it rolls over, in blows of your weapon.', '48c-room-book.js (RMB_rolls)');

knob('world', 'Tables and doors', 1, 'tableShots', 'Shots a table stops', 5, 0, 20, 1, '', 'How many bones and bolts a table on its side stops before splitting. At zero there are no tables to flip.', '48e-heavy-doors.js (BWD_stops)');
knob('world', 'Tables and doors', 1, 'tableHit', 'Bowled over by a table', 2.4, 0, 20, .1, 'x', 'Damage to each foe a sliding table hits, in blows of your weapon.', '48e-heavy-doors.js (BWD_slide)');
knob('world', 'Tables and doors', 2, 'tableSpeed', 'Sliding table speed', 260, 50, 600, 10, 'u/s', 'Speed as your blow sends it skidding across the floor. It slows to a stop in half a second.', '48e-heavy-doors.js (BWD_shove)');
knob('world', 'Tables and doors', 2, 'doorFuse', 'Barracks fuse', 1.5, .8, 5, .1, 's', 'How long you must hold the doors against the pack. Let go early and they tumble out.', '48e-heavy-doors.js (BWD_brace)');
knob('world', 'Tables and doors', 1, 'doorBlast', 'Powder on the doors', 4, 0, 20, .1, 'x', 'Damage to the pack behind the doors, in blows of your weapon. At zero the doors are left off the grate.', '48e-heavy-doors.js (BWD_finish)');

knob('world', 'Arts you find', 1, 'parryTime', 'Ember Guard: time to parry', .17, 0, .6, .01, 's', 'A blow or a shot that lands so soon after you raise the guard is parried: it costs no ember, the striker is thrown open and the shot goes back. 0: the guard only stops them.', '28b-guard.js (GRD_cast)');
knob('world', 'Arts you find', 1, 'parryReel', 'Ember Guard: who kneels to a parry', .6, 0, 1, .05, 'x', 'A monster with no more than this share of its life left goes to its knees when you parry it, and can be finished (a champion at half of that). 0: a parry only throws it open.', '28b-guard.js (GRD_opens)');
knob('world', 'Arts you find', 1, 'parryBack', 'Ember Guard: a shot sent back', 2.2, 0, 15, .1, 'x', 'What a parried bolt or bone does to whoever let it go, in blows of your weapon.', '28b-guard.js (GRD_returns)');
knob('world', 'Arts you find', 1, 'guardCost', 'Ember Guard: ember a blow costs', 14, 0, 60, 1, '', 'What the heaviest blow takes out of your ember when it stops on the guard; a light one takes a third of that. Without enough of it the guard is beaten down.', '28b-guard.js (GRD_cast)');
knob('world', 'Arts you find', 2, 'guardWalk', 'Ember Guard: walking behind it', .5, 0, 1, .05, 'x', 'How fast you walk with the guard up, as a share of your run.', '28b-guard.js (GRD_cast)');
knob('world', 'Arts you find', 1, 'guardBash', 'Ember Guard: bash', .9, 0, 10, .05, 'x', 'What the blow out of the guard does, in blows of your weapon. It throws the first before you off its feet.', '28b-guard.js (GRD_cast)');
knob('world', 'Arts you find', 1, 'boardFar', 'Shield Ride: how far', 170, 40, 600, 5, '', 'How far the shield carries you over stone if nothing stops it (world units; 16 = one tile). On ice, on water and down a gust it goes twice as far.', '28c-shield-ride.js (SRD_cast)');
knob('world', 'Arts you find', 1, 'iceRanks', 'Shield Ride: foes on the ice', 5, 0, 8, 1, '', 'How many foes rise in a line on the ice when somebody first reads the book of Shield Ride. Fewer if somebody stands in the way. 0 leaves the ice clear.', '48e-arts-lie.js (LIE_rises)');
knob('world', 'Arts you find', 1, 'boardHit', 'Shield Ride: bowled over', 1.1, 0, 10, .05, 'x', 'What it does to each monster you ride down, in blows of your weapon.', '28c-shield-ride.js (SRD_cast)');
knob('world', 'Arts you find', 1, 'boardCut', 'Shield Ride: cut in passing', .7, 0, 10, .05, 'x', 'What your blade does to whoever stands beside your way, in blows of your weapon.', '28c-shield-ride.js (SRD_cast)');
knob('world', 'Arts you find', 1, 'batHit', 'Batter: what it does', 2, 0, 15, .1, 'x', 'What a skull, the head of a crystal or a slime does to whoever it meets when you have struck it across the room, in blows of your weapon.', '28d-batter.js (BTR_ball)');
knob('world', 'Arts you find', 1, 'batBack', 'Batter: a shot struck back', 3, 0, 15, .1, 'x', 'What a bolt or a bone does to whoever it meets when you have struck it back, in blows of your weapon.', '28d-batter.js (BTR_cast)');
knob('world', 'Arts you find', 1, 'batSlow', 'Batter: shots near you', .45, .1, 1, .05, 'x', 'How fast the monsters’ shots go near you while you have the blade drawn back, so that you can meet them. 1: as fast as ever.', '28d-batter.js (BTR_drag)');
knob('world', 'Arts you find', 1, 'shieldThrow', 'A Bulwark’s shield, thrown', 2.4, 0, 20, .1, 'x', 'What a shield you have taken off a Bulwark does to everybody in the line you throw it along, in blows of your weapon. On your arm it takes three blows for you.', '31a-taken-shield.js (SHD_flies)');
knob('world', 'Ways over the void', 1, 'hookReach', 'Silk Hook: reach', 180, 48, 300, 4, '', 'How far you can cast over a gap or a crowd (world units, 16 to a tile).', '28e-hook.js (HK_marks)');
knob('world', 'Ways over the void', 1, 'hookHit', 'Silk Hook: the pull', 1.4, 0, 12, .1, 'x', 'What the pull, kick or swinging body does, in blows of your weapon. A foe pulled to your feet lives for you to finish.', '28e-hook.js (HK_hit)');
knob('world', 'Ways over the void', 2, 'hookTime', 'Silk Hook: Leash', 3, .5, 8, .5, 's', 'How long the Leash rune keeps a monster on the line after you pull it in.', '28e-hook.js (HK_tether)');
knob('world', 'Ways over the void', 1, 'wayKick', 'Wall run: kick', 1.6, 0, 15, .1, 'x', 'What a kick off a wall does, in blows of your weapon.', '48f-ways.js (WYS_strike)');
knob('world', 'What ails them', 1, 'wetLeap', 'Lightning between the wet', .5, 0, 1, .05, 'x', 'Whoever comes out of the water is wet for a few seconds, monsters and heroes: lightning that strikes one of them always shocks it and leaps on to the next wet one near, for this share of the blow, and on from there. 0: it does neither (in floodwater the water still carries it).', '30-foe-ails.js (AIL_leap)');
knob('world', 'What ails them', 1, 'brinkTotter', 'Tottering at a brink', .55, 0, 2, .05, 's', 'How long a monster with a person’s body totters when a shove leaves it on the very edge of a drop: any touch then, a blow or your shoulder, sends it over. 0: it stands there as anywhere.', '48b-hands-b.js (HNB_brinks)');
knob('world', 'What ails them', 1, 'iceShake', 'Shaking yourself out of the ice', .1, 0, .6, .01, 's', 'Frozen, each time you throw the stick to its other side, and each button you press, takes so much off the time you stand in the ice (.6 seconds in all). 0: you wait it out.', '24e-hero-ails.js (HAI_iced)');
knob('world', 'What ails them', 1, 'roarDeaf', 'A boss’s roar', 1.2, 0, 4, .1, 's', 'How long you hold your ears, and walk slower, after a boss has roared near you. Rolling through the roar spares you, and any blow, skill or roll of yours ends it at once. 0: a roar is only a roar.', '24e-hero-ails.js (heroRoared)');
knob('world', 'What ails them', 1, 'brazierWarm', 'A brazier’s warmth', 25, 0, 120, 1, 's', 'In the Rime Deep a blue brazier struck with fire, or lit by hand, burns red: whoever is knocked, thrown or slides through it catches fire. And where foes of frost are about, or have chilled you, kneel to it, and for so long no chill takes hold of you. 0: the braziers are only light.', '54c-braziers.js (BRZ_warm)');
knob('world', 'What ails them', 2, 'bladeRecoil', 'A blade off a shield', .2, 0, 1, .02, 's', 'How long your blade is thrown back when a Bulwark takes it on its shield. You walk on as you like, and what you press meanwhile waits for it: then the combo goes on, and its last blow, as any heavy one, breaks the guard. 0: it swings through as if nothing had stopped it.', '24e-hero-ails.js (heroRecoils)');
knob('world', 'Shapes', 1, 'gearSpeed', 'How fast great gears turn', 60, 0, 240, 5, 'u/s', 'In the works (depth 9 and deeper ones shaped like it) the floor is three gears that turn and carry whoever stands on them: this is how fast their rims go, and the nearer the middle the slower (your own run is about 90). 0 stops them.', '52a-shapes.js (WLD_carries)');
knob('world', 'Shapes', 1, 'gearWind', 'Wind the gears', 180, 0, 360, 5, 'u/s', 'At a hub, push a bar from either side to turn the whole train. This much faster at a run, half as much at a walk. 0 leaves them to turn by themselves.', '48e-heavy-gears.js (WHL_walk)');
knob('world', 'Shapes', 1, 'gearThrow', 'Fling foes off a gear', 240, 0, 480, 5, 'u/s', 'Run the last steps at a bar and foes on its wheel fly off, fastest at the rim. 0 keeps them on it.', '48e-heavy-gears.js (WHL_fling)');
knob('world', 'Packs at rest', 1, 'restShare', 'Packs at rest', .22, 0, 1, .01, 'x', 'How many of a depth’s packs are not waiting for you: they sit round a fire, sleep, talk, one of them on watch. They have to hear or see you first. 0 turns it off. Takes hold from the next level.', '33a-at-rest.js (placer: rest)');
knob('world', 'Packs at rest', 1, 'restEar', 'How far they hear you run', 80, 0, 400, 5, '', 'How far off a pack at rest hears your steps at a run (world units; 16 = one tile). At a walk it hears nothing.', '33a-at-rest.js (RST_loud)');
knob('world', 'Packs at rest', 1, 'restEye', 'How far the watch sees', 96, 0, 400, 2, '', 'How far the one on watch sees down the cone on the floor before it. Who sits by a fire sees half as far.', '33a-at-rest.js (RST_minds)');
knob('world', 'Packs at rest', 2, 'restUp', 'How long they take to start up', 1, .2, 5, .05, 'x', 'How long a pack that has been woken scrambles for its feet and its weapons (about half a second) before it fights.', '33a-at-rest.js (RST_wakes)');
knob('world', 'Packs at rest', 1, 'restHit', 'A blow on one at rest', 1.5, 1, 10, .05, 'x', 'How much more a blow does to a monster that is at rest, or not yet on its feet.', '33a-at-rest.js (RST_caught)');
knob('world', 'Packs at rest', 1, 'restSpoils', 'What a pack taken at rest leaves', 1, 0, 1, .05, 'x', 'How likely a pack that is slain before any of it gets on its feet leaves an item and gold, as a Warden that never rang does. 0: neither.', '33a-at-rest.js (RST_spoils)');
knob('world', 'Light & camera', 1, 'ambient', 'Darkness', 1, 0, 6, .05, 'x', 'Scales each place’s ambient light. Higher shows more of the level outside torchlight; 0 is pitch black.', '90-scenes.js (enterWorld)');
knob('world', 'Light & camera', 2, 'camSmooth', 'Camera smoothing', .18, 0, 1, .01, 's', 'How long the camera takes to catch up with you. 0 locks it on you.', 'engine game.cam.smooth');
knob('world', 'Light & camera', 2, 'reveal', 'Map reveal radius', 1, .3, 5, .05, 'x', 'How much of the map around you is uncovered as you explore (9 tiles).', '60-ui-core.js (reveal)');
knob('world', 'Light & camera', 2, 'camLead', 'Camera look-ahead', 1, 0, 4, .05, 'x', 'How far the camera leans toward where you aim.', '90-scenes.js (worldStep)');

knob('world', 'Together', 2, 'coopLife', 'Monster life per friend', .75, 0, 3, .05, 'x', 'How much more life monsters and bosses have for each hero past the first in the world when they appear (0.75 = +75% with two heroes, +150% with three). Alone it changes nothing.', '30-monsters-core.js (spawnMonster)');
knob('world', 'Together', 2, 'coopTokens', 'Attackers per friend', .5, 0, 3, .05, 'x', 'How much the limit on monsters attacking at the same moment grows for each hero past the first (0.5 = half as many again with two heroes).', '30-monsters-core.js (AI.maxAttackers)');
knob('world', 'Together', 2, 'coopXp', 'Shared experience', 1, 0, 3, .05, 'x', 'The share of a kill’s experience that each hero of a party gets, whoever made it (1 = all of it, for everyone).', '30-monsters-core.js (foeDie)');
knob('world', 'Together', 2, 'coopRaise', 'Raising a friend', 1.5, .2, 10, .1, 's', 'Base time to hold the use key beside a fallen friend. A hand up takes a share of this time. Letting go or taking a hit starts it over.', '86-party.js (PTY_use)');
knob('world', 'Together', 2, 'coopPull', 'A hand up', .6, .25, 1, .05, 'x', 'With the moves on, pulling a friend to their feet takes this share of the usual time.', '86a-friends.js (FRD_hold)');
knob('world', 'Together', 2, 'coopCrawl', 'Crawling to help', 10, 0, 32, 1, '', 'How far a fallen hero can crawl towards a friend each second. At zero they wait where they fell.', '86a-friends.js (FRD_crawl)');
knob('world', 'Together', 2, 'netGrace', 'Dodge grace online', .12, 0, .4, .01, 's', 'In an online round, co-op or versus: how long a monster’s blow on another player’s hero waits for a roll he had already pressed (his press takes a moment to reach the host’s copy). A rival’s blow waits until that press has been heard; 0 turns both off.', '98-net.js (netGraced)');
knob('world', 'Together', 2, 'coopRaiseLife', 'Life when raised', .5, .05, 1, .05, 'x', 'Share of his maximum life a fallen friend gets up with.', '86-party.js (PTY_raise)');
knob('world', 'Together', 2, 'coopBehind', 'Friend’s level behind', 2, 0, 30, 1, '', 'A friend whose hero is more levels under yours than this as he joins is raised to that many under you, with gear to match (2 = level 18 beside your 20). 0 brings him level with you.', '85-join.js (JOIN_catchUp)');
knob('world', 'Versus', 2, 'vsLevel', 'Hero level', 20, 1, 60, 1, '', 'Multiplayer, Versus: the level of every player’s hero. Each is built for the match, the same every time; nobody’s own hero is used.', '87-versus.js (VS_hero)');
knob('world', 'Versus', 2, 'vsIlvl', 'Item level', 10, 1, 60, 1, '', 'The item level of those heroes’ gear.', '87-versus.js (VS_hero)');
knob('world', 'Versus', 2, 'vsDepth', 'Waves from depth', 10, 1, 20, 1, '', 'How deep the monsters that come at everyone in versus are from.', '87-versus.js (VS_hero)');
knob('world', 'Versus', 2, 'vsGap', 'Between waves', 8, 0, 60, .5, 's', 'Seconds between one wave’s last monster and the next wave in versus: time for the heroes alone.', '90-scenes.js (provingScene)');
knob('world', 'Versus', 2, 'vsWaves', 'Waves', .25, .05, 2, .05, 'x', 'How many monsters a wave brings in versus, as a share of the Proving Grounds’ own (a pack of eight at least).', '90-scenes.js (provingScene)');
knob('world', 'Versus', 2, 'vsPvp', 'Hero against hero', .7, .05, 3, .01, 'x', 'The share of its damage that a hero’s blow does to another player’s hero.', '10-combat.js (dealDamage)');
knob('world', 'Versus', 2, 'vsWanderer', 'The Wanderer’s blows', 1, .2, 3, .01, 'x', 'How hard the Wanderer strikes the other heroes, beside the share above: what makes the three characters a fair match.', '87-versus.js (VS_might)');
knob('world', 'Versus', 2, 'vsCodex', 'Codex’s blows', .9, .2, 3, .01, 'x', 'The same for Codex.', '87-versus.js (VS_might)');
knob('world', 'Versus', 2, 'vsDan', 'Dan’s blows', 1.3, .2, 3, .01, 'x', 'The same for Dan.', '87-versus.js (VS_might)');
knob('world', 'Versus', 2, 'vsCap', 'Biggest blow', .25, .05, 1, .01, 'x', 'The most of a hero’s life that one blow of another hero can take (0.25 = a quarter: four blows at least).', '10-combat.js (dealDamage)');
knob('world', 'Versus', 2, 'vsKb', 'Shove between heroes', 140, 0, 400, 5, '', 'The hardest one hero’s blow can shove another (he is never knocked flat by it).', '87-versus.js (VS_blow)');
knob('world', 'Versus', 2, 'vsHold', 'Longest hold', .5, 0, 3, .05, 's', 'The longest a hero can be stunned or frozen at a stretch in versus.', '87-versus.js (VS_holds)');
knob('world', 'Versus', 2, 'vsFree', 'Free after a hold', 2, 0, 10, .1, 's', 'How long after a hold nothing can stun or freeze him again.', '87-versus.js (VS_holds)');
knob('world', 'Versus', 2, 'vsStocks', 'Lives', 3, 1, 9, 1, '', 'How often a hero may fall in a versus match: at the last he is out.', '87-versus.js');
knob('world', 'Versus', 2, 'vsTime', 'Match length', 180, 30, 900, 10, 's', 'The longest a versus match lasts: then the most knock-outs win, then the fewest falls, then the most life left.', '87-versus.js (VS_step)');
knob('world', 'Versus', 2, 'vsRespawn', 'Back after', 3, 0, 15, .5, 's', 'Seconds a fallen hero waits before he drops in again.', '87-versus.js (VS_step)');
knob('world', 'Versus', 2, 'vsCredit', 'Knock-out window', 5, 0, 30, .5, 's', 'A fall is a knock-out for the last rival who struck him, if that was no longer ago than this, whatever felled him.', '87-versus.js');
knob('world', 'Versus', 2, 'vsSafe', 'Clear of rivals', 120, 0, 400, 10, '', 'How far from every rival a hero comes back (world units; 16 = one tile).', '87-versus.js (VS_spot)');

/* ---------- the values: shipped defaults, plus what this browser saved ---------- */
const TUNE = Object.assign({}, TUNE_DEFAULT);
{ const saved = E.store.get('ed:tune', {}); if (saved && typeof saved === 'object') for (const k in saved) if (k in TUNE_DEFAULT && Number.isFinite(saved[k])) TUNE[k] = saved[k]; }
const tuneKnob = id => TUNE_KNOBS.find(k => k.id === id);
const tuneChanged = id => Math.abs(TUNE[id] - TUNE_DEFAULT[id]) > 1e-9;
function tuneSave() { const o = {}; for (const k in TUNE) if (tuneChanged(k)) o[k] = TUNE[k]; E.store.set('ed:tune', o); }
/** set a knob (clamped to its range, snapped to its step) and let the game feel it at once */
function tuneSet(id, v) {
  const K = tuneKnob(id); if (!K || !Number.isFinite(v)) return;
  const dec = (String(K.step).split('.')[1] || '').length;
  TUNE[id] = +clamp(v, K.min, K.max).toFixed(Math.max(dec, 3)); tuneSave(); tuneApply(id);
}
/** the knobs read outside a single line: hero stats are recomputed, the clock retimed, monster swings re-measured */
function tuneApply(id) {
  for (const h of ED.heroes) if (h.stats) computeStats(h);
  if (!SLOW.live) { SLOW.base = (SLOW.raw === undefined ? 1 : SLOW.raw) * TUNE.gameSpeed; game.timeScale = SLOW.base; }
  if (id === 'windUp' || id === undefined) for (const k in REG.archetypes) REG.archetypes[k]._measured = false;   // (wind-ups are measured once per archetype)
}
function tuneReset(ids) { for (const id of ids || Object.keys(TUNE_DEFAULT)) TUNE[id] = TUNE_DEFAULT[id]; tuneSave(); tuneApply(); }
/* hit stop and shake are the engine's: they are scaled on their way in (10-combat.js budgets hit stop after this) */
{ const f0 = game.freeze.bind(game), s0 = game.shake.bind(game);
  game.freeze = s => f0(s * TUNE.hitStop); game.shake = n => s0(n * TUNE.shake); }
/** every world step (90-scenes.js): the light and the camera follow their knobs. A place sets its own ambient light
 *  when it is entered; the darkness knob scales whatever it set */
const TUNE_LIVE = { on: false, amb: null, ambSet: null, gpu: null, gpuSet: null, cam: false };
function tuneStep() {
  const T = TUNE_LIVE;
  if (TUNE.ambient !== 1 || T.on) {   // (untouched, the light is left alone; back at 1, one last pass restores it)
    if (L.ambient !== T.ambSet) T.amb = L.ambient;
    L.ambient = T.ambSet = clamp(T.amb * TUNE.ambient, 0, 1);
    if (typeof gpu !== 'undefined' && gpu && Array.isArray(gpu.ambient)) {
      if (gpu.ambient !== T.gpuSet) T.gpu = gpu.ambient.slice();
      gpu.ambient = T.gpuSet = T.gpu.map(v => clamp(v * TUNE.ambient, 0, 1));
    }
    T.on = TUNE.ambient !== 1;
  }
  if (game.cam && (tuneChanged('camSmooth') || T.cam)) { game.cam.smooth = TUNE.camSmooth; T.cam = tuneChanged('camSmooth'); }
  const base = (SLOW.raw === undefined ? 1 : SLOW.raw) * TUNE.gameSpeed;   // (the game speed knob, once a world runs)
  if (!SLOW.live && Math.abs(SLOW.base - base) > 1e-9) { SLOW.base = base; game.timeScale = base; }
}
