// What each kit's bot must reach: a slice's bot() plays to the end through the game's own rules, as a player would, from a
// seed, and returns how it went; ok(r) says whether that is the end it must reach, say what that end is in words.
// Read by tools/kits-test.mjs (every kit in a browser) and tools/kits-node-test.mjs (the 2D kits in a stand-in page, with
// no browser): one list, so the two suites hold a kit to the same end. The 2D kits' are tuned to a window of 960 x 640
// (both suites open that: the road's HD screen, 960 wide).
// what each slice's bot() must reach (docs/KITS.md, What every new kit has: a bot or a scripted route that plays to the end)
export const BOTS = {
  roguelike: { say: 'plays ten floors and wins', ok: r => r.floors >= 10 && r.mode === 'won' },
  shooter: { say: 'flies the horizontal stage to its core battleship', ok: r => r.boss },
  brawler: { say: 'two heroes (player 2 on the keyboard\'s right half) clear the first wave, each landing blows', ok: r => r.players === 2 && r.heroes === 2 && r.wave >= 1 && r.hits.every(n => n > 0) },
  fighting: { say: 'two CPUs fight a match to its end, twice, the same (their randomness is their own)', ok: r => r.over && r.repeat && r.wins[r.winner] >= 2 },
  sky: { say: 'flies each event by the autopilot: the plane through all ten rings and onto the runway, the diver through the three hoops onto the target, the rocket belt through its five rings down softly on the pad, the hang glider up a thermal through its four rings (one higher than it was let go) and down softly near the target, the helicopter\'s five turrets destroyed by its missiles and down on the pad with fewer than three hits, the airship to the three beacons and home; a player who joined another game is let go as it starts (the whole keyboard player 1\'s again); last, the helicopter left hovering 5 up beside a turret (above the 3 a missile needs, below the 10 the flak once waited for) is fired on and hit', ok: r => r.solo === 1 && r.plane.rings === 10 && r.plane.landed && r.plane.score >= 75 && r.dive.rings === 3 && r.dive.dist < 40 && r.belt.rings === 5 && r.belt.dist < 40 && r.belt.soft && r.glider.rings === 4 && r.glider.dist < 60 && r.glider.soft && r.glider.score >= 75 && r.heli.turrets === 5 && r.heli.landed && r.heli.hits < 3 && r.heli.dist < 30 && r.low.z === 5 && r.low.hits >= 1 && r.voyage.lit === 3 && r.voyage.home && !r.errors },
  sim: { say: 'lays out a park (paths, four rides, two shops) and runs ten days at 4x: its money each midnight in a sane range, guests served and leaving happy', ok: r => r.days >= 10 && r.built === 8 && r.low > -1000 && r.high < 100000 && r.served >= 200 && r.rating >= 40 && !r.errors },
  pinball: { say: 'plays a ball by the flipper keys and the plunger: it scores, flips, hits bumpers, then drains, twice, the same', ok: r => r.drained && r.score > 0 && r.flips > 5 && r.bumpers > 0 && r.repeat && !r.errors },
  artillery: { say: 'two CPUs play a match on the island to its end, each turn trying its shots in simulation: the island carved, grubs blown away, falling, drowning; twice, the same', ok: r => r.over && r.winner >= 0 && r.repeat && r.shots >= 4 && r.carved > 0 && r.kills + r.drowned >= 3 && !r.errors },
  rts: { say: 'the Vale\'s own AI plays a match against the Ash Clan\'s to its end and burns their camp, twice, the same', ok: r => r.won && r.over && r.repeat && !r.errors },
  tactics: { say: 'the heroes\' own AI takes the fort by charge time, twice, the same (the AI\'s turns repeat), then by phases', ok: r => r.won && r.repeat && r.phases.won && r.heroes >= 1 && !r.errors },
  rpg: { say: 'plays the journey by the keys: the elder\'s quest and key, the shop, a sword and a vest worn from the menu, the chest, a save at the crystal; the road north (each battle on AUTO, training to level 3), the cave, the knight\'s scene and fight, home; then loads the save: the town, the quest taken and not done, its gold and gear',
    ok: r => r.quest && r.key && r.bought && r.equipped && r.chest && r.saved && r.world && r.cave && r.boss && r.home && r.battles >= 3 && r.loaded.at === 'town' && r.loaded.quest && !r.loaded.done && r.loaded.gold === r.savedGold && r.loaded.key && r.loaded.bronze && !r.errors },
};
// what each 3D slice's bot() must reach
export const BOTS3D = {
  horror: { say: 'plays the wing from the foyer through every room (the doors between rooms, the dead and the dogs, the crank, both keys) to the gallery, beats what waits there and escapes; a save made on the way loads back', ok: r => r.reached && r.boss && r.won && r.rooms.length === 7 && r.opened.length === 2 && !r.dead && !r.errors && r.loaded && r.loaded.crank && r.loaded.brass && r.loaded.room === 'library' },
};
