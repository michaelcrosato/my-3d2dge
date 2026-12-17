// Builds the standalone pages by inlining the engine and game scripts.
// Usage: node tools/build.mjs
// Every output is a single self-contained HTML file (no network, no other files) that
// you can open, host, or hand to another AI model.
//   dist/my-3d2dge.html          readable engine + API card + every starter slice (the reference)
//   dist/my-3d2dge-compact.html  same, with the engine minified (fewer tokens)
//   dist/kits/my-3d2dge-<genre>.html  minified engine + API card + ONE slice: the smallest file to
//                                hand a model that is making a game in that genre. Its engine is on the kit diet: the
//                                core less the sections its game never calls (DIET below, tools/diet.mjs)
//   dist/my-3d2dge.js / .min.js  the engine alone, for multi-file projects: the core and every module (engine/modules/) in
//                                one file
//   dist/my-3d2dge-3d.html       the 3D starter: the engine and the 3D engine (engine/my-3d2dge-3d.js: three.js r182 and
//                                Rapier 0.19.3 from vendor/, through the page's import map: served, not double-clicked),
//                                the API card and every 3D slice (src/starter3d/)
//   dist/kits/my-3d2dge-3d-<genre>.html  the same with ONE 3D slice: a 3D genre kit
//   dist/my-3d2dge-3d.js         the 3D engine alone (an ES module), readable
//   dist/my-3d2dge-agent.js      the agent edition: the essential engine plus its manual in one readable file,
//                                for AI coding agents (source: engine/my-3d2dge-agent.js; test: node tools/agent-test.mjs)
//   API-INDEX.md                 every public name in the engine, one line each (tools/api-index.mjs)
//   dist/handoff/                the package for coding agents: the 2D engine, the agent edition and the 3D engine with
//                                the libraries it loads (vendor/), API.md, the index, AI_GUIDE.md, the tools that check,
//                                film and replay a game, every genre kit readable (kits/: 2D and 3D), and a 2D and a 3D
//                                template game (game/, game3d/) (sources: src/handoff/). The only output of several files;
//                                text only
// LINES (AI Hub Languages v1; tools/lines.mjs): <!-- @lines --> in a template's <head> becomes the page's game-lines block, the
// words its players read by id: each part's src/<dir>/<part>.lines.json, then the engine's own (and its modules', and the
// 3D engine's on a 3D page), so a translation step can work on the page as the hub ships it.
// THE CATALOGUE (AI Hub Catalogue v1, 52in1's card for a page: docs/HANDOFF-52IN1.md): <!-- @icon <file.svg> --> in a
// template's <head> becomes its icon, the drawing as a data: address (Emberdeep's tags are in its template); the play
// file's tags come at <!-- @play-head description|tags --> (PLAY_HUB, below). node tools/catalogue-test.mjs checks both pages.
// MODULES (engine/modules/<name>.js, engine/modules/README.md): each loads after the core, in a <script> of its own. The
// reference editions carry every module; a kit carries the ones its slice names in its header (@modules grid gen) and
// the ones those need; an examples page the ones its entry names (Emberdeep: dualsense, hub).
// THE SESSION CLIENT (AI Hub Session Protocol v1; D159): <!-- @hub-client --> in a template's <head>, right after its
// <meta charset>, becomes 52in1's client exactly as vendor/hub/session.js holds it, in a <script> of its own with nothing
// else inside (52in1's checker finds it by its banner and hashes it to its last line), the page's first script. The
// build checks the file against vendor/hub/VERSION.json first and stops on a difference. The play file has one copy, its
// own first script (<!-- @play-client -->), and leaves it out of the pages it carries (tools/play.mjs prepare; D250).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { modules as allModules, resolve as resolveModules, sliceModules } from './engine-lib.mjs';
import { gameLines, partLines, blockHTML, labsLines, LABS_BRIEF, slug } from './lines.mjs';
import { pack, LIMITS, HEAD_ADVICE, headBytes } from './play.mjs';
import { slim } from './slim.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ENGINE = 'engine/my-3d2dge.js';
const STARTER = 'src/starter', STARTER3D = 'src/starter3d', ENGINE3D = 'engine/my-3d2dge-3d.js';
const SLICES = { adventure: 'ADVENTURE (a top-down action adventure: a village, ruins and a shrine, a sword, a key and a great door, talk with portraits; Zelda and Secret of Mana)', platformer: 'PLATFORMER (a side-scroller: a night approach to a castle in five zones, a sword, a dash, candles, a 2.5D view; Castlevania, Mega Man X, Klonoa)', metroidvania: 'METROIDVANIA (a world of rooms: its map, two abilities that open its gates, a save room, two bosses)', brawler: "BRAWLER (a beat-'em-up: a city block at dusk, combos, grabs and kicks, waves that lock the screen, a second player who drops in; Final Fight, Streets of Rage)", fighting: 'FIGHTING (one on one: three fighters, versus, arcade, training)', shooter: 'SHOOTER (a vertical shoot-\'em-up stage, then a horizontal one: waves, power-ups, bosses; 1943 and Raiden, then Gradius and R-Type)', arcade: 'ARCADE (a cabinet of three: maze, formation, rocks)', pinball: 'PINBALL (one table: flippers, bumpers, a ramp, drop targets, a spinner, a kickback, a mission, multiball, tilt, a dot-matrix display)', kart: 'KART (Mode 7 karts: six on a circuit, three laps, items, two players in a split screen)', road: 'ROAD (the pseudo-3D road: a coast run of six stages picked at the forks, in a car or on a bike that leans, traffic, checkpoints, a rewind; a closed circuit with a qualifying lap, three laps against a pack of seven, fuel and a pit lane; a bike race against riders who fight; two players on the circuit in a split screen; a police chase that rams a getaway car; an armoured car flown over the night road, shooting; a witch on a broom over the hills, shooting into the screen, a boss at the end; OutRun, Super Hang-On, Pole Position, Top Gear, Road Rash, Chase H.Q., Night Striker, Panorama Cotton)', blaster: 'BLASTER (shooters into the screen, six stages: a jet-pack hero over a checkered plain, a jet that rolls the horizon and locks on, a first-person ride with a cursor, a craft along a winding neon course, a speeder free over the dunes that hunts crawlers by radar, an attack helicopter up a city\'s avenue, seen first from overhead; four bosses; Space Harrier, After Burner, Yoshi\'s Safari, HyperZone, Super Star Wars, Thunder Blade)', zero: 'ZERO (anti-gravity racing in Mode 7: a night city circuit with energy, dash plates and a pit, and a ribbon track raised on pillars that climbs and crosses itself; two to four players split)', special: 'SPECIAL (Mode 7 bonus stages and arenas: a planet of spheres that curves away, a half-pipe in space, kart battle with balloons for one to four, a fort seen from above that turns with you, a room seen side on that turns a quarter at a time, gravity down the screen; Blue Sphere, Sonic 2\'s half-pipe, Super Mario Kart\'s battle, Contra III, Super Castlevania IV)', sky: 'SKY (Mode 7 flight, six ways: a light plane through rings onto a runway, a skydive onto a target, a rocket belt through low rings onto a pad, a hang glider climbing in thermals, an attack helicopter against flak turrets, an airship over a world that curves away; the camera pitched and rolled; Pilotwings, Final Fantasy VI\'s airship)', puzzle: 'PUZZLE (falling blocks and falling pairs that chain, versus with a second player or the CPU; Tetris, Puyo Puyo)', rhythm: 'RHYTHM (four lanes on the music clock: two songs, notes, jumps, holds, a rapping teacher to answer, a dancer and a crowd on the beat, grades, the audio offset)', rpg: 'RPG (a JRPG\'s journey: a town, a world map, a cave and its boss, the ATB battle, menus and save slots)', roguelike: 'ROGUELIKE (a turn-based crypt of ten generated floors: fields of view and fog, turns by speed, potions and scrolls; Rogue, Mystery Dungeon)', tactics: 'TACTICS (an isometric battle on a map of heights: charge time or phases, facing, arcs, areas, a scoring AI)', rts: 'RTS (real-time strategy: workers, gold, a barracks and a stable, three kinds to fight, fog, an enemy camp that builds and attacks in waves)', sim: 'SIM (a theme park: paths, four rides and two shops, guests with needs and money, prices, a rating, day and night, time controls)', artillery: 'ARTILLERY (two teams of three on an island every blast carves: turns, aim and power, wind, a rocket, a bouncing grenade, a cluster bomb, falls and the sea, a CPU that tries its shots in simulation)', pointclick: 'POINT-AND-CLICK (an adventure of three rooms: a dock, a tavern, a lighthouse; four puzzles, the nine verbs or a verb coin, an inventory, a riddle contest)', stealth: 'STEALTH (third-person stealth and parkour: a rooftop district at dusk, guards with sight and suspicion, climbing, takedowns, an HTML HUD; Assassin\'s Creed, Metal Gear)', sports: 'SPORTS (two against two in a walled cage, up to four players: a ball that bounces and curls, passes, lobs, shots on a meter, formations, a match clock; Sensible Soccer and NBA Jam)', animlab: 'ANIMATION LAB (every move, pose, skin and view of the character rigs)' };
// THE KIT DIET (docs/KITS.md, The kit diet): a kit's engine leaves out the core's sections its game never calls. This
// table names the parts that may go (one or more of the core's sections, by number) and, where a part is reached only
// through a method or field of what stays, those (entries), or through a string or option name the kit writes (names:
// game.go's 'iris'); tools/diet.mjs works out the rest from the code: what the kit calls (its
// shell, slice, sets, modules and, in 3D, the 3D engine), and what each of the core's statements needs. A part the kit
// calls stays, and so does anything it needs; a kit that would call what went fails the build.
const EASES = ['inSine', 'outSine', 'inOutSine', 'inCubic', 'inOutCubic', 'inOutQuad', 'inBack', 'inOutBack', 'outElastic', 'inElastic', 'inOutElastic', 'outBounce', 'inBounce', 'inOutBounce'];
const DIET = [
  { part: 'blob', sections: ['12'] },                         // E.Blob
  { part: 'tilemap', sections: ['13'] },                      // E.TileMap, and what extends it (wall faces, shapes as solids)
  { part: 'flow', sections: ['14'] },                         // E.FlowField
  { part: 'tex', sections: ['15'] },                          // E.tex
  { part: 'platformmap', sections: ['16'] },                  // E.PlatformMap (side-scroller levels), E.TILES
  { part: 'platformer', sections: ['16b', '16c'] },           // E.Platformer, and its further moves and their poses
  { part: 'platformerhits', sections: ['16d'], entries: ['knock'], names: ['knock'], with: 'platformer' },   // the Platformer's fuller hits (knock(from, o): a knock-down, the get-up, the mercy after): only for a kit that calls knock
  { part: 'platformerstomp', sections: ['16e'], entries: ['stomp'], with: 'platformer' },   // the Platformer's stomps (stomp(thing): down on a thing's top and sprung off it): only for a kit that calls stomp
  { part: 'platformertwirl', sections: ['16f'], entries: ['twirl', 'twirlHit', 'twirling', 'twirled'], names: ['twirl', 'twirlPressed'], with: 'platformer' },   // the Platformer's twirl (twirl(), twirlHit(thing): a whirl that hits what it touches, and lifts it once in the air): only for a kit that twirls
  { part: 'headturn', sections: ['11b'], entries: ['headYaw', 'headPitch', 'lively'], names: ['lookAt', 'lively'] },   // a Humanoid's head turned to look at something: only for a kit that writes the rig state's lookAt as an option ({ lookAt: thing }), reads rig.headYaw / rig.headPitch, or writes or reads lively (a lively body's head moves by itself: the reaction 'head') (lookAt is not an entry: the 3D engine's camera has a lookAt of its own)
  { part: 'body', sections: ['17'] },                         // E.Body
  { part: 'shapes', sections: ['21e'], via: ['r'] },          // E.SHAPES, r.shape (on the renderer: the grid's grid.shape is not it); the core library's shapes go with it, its materials stay (a roof: 'cobble')
  { part: 'solids', sections: ['21g'], entries: ['solid', 'solids', 'moveSolid', 'solidFits'], with: 'tilemap', proto: false },   // map.solid, map.moveSolid and map.solidFits; its collide, groundAt and heightAt wrap the map's own
  { part: 'thirdperson', sections: ['17b', '17c', '17d'] },   // E.ACTIONS, E.Action, E.Mover, E.sees, E.hears, E.Suspicion
  { part: 'moveracro', sections: ['17e'], entries: ['acrobatics'], names: ['acrobatics'], with: 'thirdperson' },   // the Mover's acrobatic moves: only for a kit that writes or reads acrobatics
  { part: 'movergrab', sections: ['17f'], entries: ['grab'], names: ['grab'], with: 'thirdperson' },   // the Mover's hands (take, toss, putDown): only for a kit that writes or reads grab
  { part: 'moverlively', sections: ['17g'], entries: ['lively'], names: ['lively'], with: 'thirdperson' },   // the Mover's reactions (push, teeter, balance, tired, fidget, fall): only for a kit that writes or reads lively
  { part: 'moverhits', sections: ['17h'], entries: ['knock'], names: ['knock'], with: 'thirdperson' },   // the Mover's hits (knock: a flinch, a knock-down, the get-up, the mercy after): only for a kit that calls knock
  { part: 'moverswim', sections: ['17i'], entries: ['swim', 'swimming'], names: ['swim'], with: 'thirdperson' },   // the Mover's swimming (deep water open to it, the swim at the surface): only for a kit that writes swim or reads swimming
  { part: 'moverledge', sections: ['17j'], entries: ['hanging'], names: ['ledge'], with: 'thirdperson' },   // the Mover's ledges (a lip caught, the hang, the shimmy, lowering off an edge): only for a kit that writes ledge or reads hanging
  { part: 'moverstomp', sections: ['17k'], entries: ['stomp'], with: 'thirdperson' },   // the Mover's stomps (stomp(thing): down on a thing's top and sprung off it): only for a kit that calls stomp
  { part: 'movertwirl', sections: ['17l'], entries: ['twirl', 'twirlHit', 'twirling', 'twirled'], names: ['twirl', 'twirlPressed'], with: 'thirdperson' },   // the Mover's twirl (twirl(), twirlHit(thing): a whirl that hits what it touches, and lifts it once in the air): only for a kit that twirls
  { part: 'movershove', sections: ['17m'], entries: ['shoving', 'pulling', 'pushable', 'shoveStep'], names: ['shove', 'pushable'], with: 'thirdperson' },   // the Mover's shoves (a pushable solid pushed and pulled: the lean, the push, the grip, the drag): only for a kit that writes shove or pushable, or reads shoving
  { part: 'moverswing', sections: ['17n'], entries: ['swingFrom', 'swinging'], with: 'thirdperson' },   // the Mover's swing (swingFrom(x, y, z, len): it hangs from a point on a rope and swings, pumps, reels and lets go): only for a kit that swings
  { part: 'moverpole', sections: ['17o'], entries: ['poles', 'onPole', 'perched'], names: ['poles'], with: 'thirdperson' },   // the Mover's poles (poles: [{ x, y, h }]: a pole caught in a jump, the climb, the slide, the turn round it, the perch on its top and the leap off it): only for a kit that writes poles or reads onPole
  { part: 'moverrail', sections: ['17p'], entries: ['rails', 'onRail'], names: ['rails'], with: 'thirdperson' },   // the Mover's rails (rails: [{ x, y, z, x2, y2 }]: a rail overhead caught in a jump, hand over hand under it, the swing off it, and a line to slide down, slide: true): only for a kit that writes rails or reads onRail
  { part: 'bullets', sections: ['18'] },                      // E.Bullets, E.pattern
  { part: 'hash', sections: ['19'] },                         // E.SpatialHash
  { part: 'gpu', sections: ['22'], entries: ['enableGPU'] },  // GPU lighting: only through game.enableGPU
  { part: 'easings', sections: ['1b'], entries: EASES, names: EASES },   // E.ease's names beyond the core's (read, or named in a string)
  { part: 'sprites', sections: ['2b'], names: ['rot'] },      // E.anim, E.rotSprite, E.recolor, and r.sprite's { rot }
  { part: 'tweens', sections: ['10d'] },                      // game.tween, game.script, E.until, E.all, E.any
  { part: 'paths', sections: ['10e'] },                       // E.Path
  { part: 'transitions', sections: ['10f'], names: ['wipe', 'iris', 'mosaic', 'swirl', 'dissolve'] },   // game.go's { fade: 'iris' }
  { part: 'weather', sections: ['10g'], entries: ['weather'] },   // game.weather = { ... }
  { part: 'sequences', sections: ['10h'], entries: ['history'] },   // input.sequence, input.motion, input.history
  { part: 'camera', sections: ['10i'], entries: ['window', 'snapY', 'frame'] },   // game.cam.window, cam.snapY, cam.frame
  { part: 'players', sections: ['10j'], entries: ['allowJoin', 'addPlayer', 'removePlayer', 'splitScreen', 'viewport', 'halfKeys', 'joinPrompt'] },   // game.allowJoin, game.splitScreen, Input.halfKeys (game.players and game.viewports are the core's)
  { part: 'saves', sections: ['10k'], entries: ['saves'], names: ['saves'] },   // game.saves, and menu: { saves }
  { part: 'spans', sections: ['9b'], entries: ['queueSpan'] },   // r.queueSpan
  { part: 'input2', sections: ['10l'], entries: ['value', 'hook'], names: ['never'] }   // input.value, game.hook, and touch: 'never''s notice
];
// THE 3D DIET: the 3D engine's sections a 3D kit's game never calls, left out as the kit diet leaves out the core's
// (tools/diet.mjs, reading the 3D engine as the ES module it is): what the kit calls is its shell, slice and modules
const DIET3D = [
  { part: 'vehicles', sections: ['8b'], entries: ['vehicle', 'track', 'flyer'] }   // world.vehicle, world.track, world.flyer
];
// the parts a slice's deep link can jump into (#arcade/maze): each slice's own header names them ("#arcade/maze"), for its
// kit's header, the reference editions' and the handoff package's table of kits
const partsOf = dir => Object.fromEntries(readdirSync(join(root, dir)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).map(f => {
  const id = f.replace(/^\d+-|\.js$/g, ''), head = readFileSync(join(root, dir, f), 'utf8').split(/\*\/\s*$/m)[0];
  return [id, [...new Set([...head.matchAll(new RegExp('#' + id + '/([a-z0-9]+)', 'g'))].map(m => m[1]))]];
}).filter(([, p]) => p.length));
const PARTS = partsOf(STARTER), PARTS3D = partsOf(STARTER3D);
/** a long line of a page's header, wrapped at its width and continued at its indent (at: the columns its first line has used) */
const wrapHead = (text, at = 0, w = 116) => { const out = ['']; let col = at; for (const word of text.split(' ')) { if (col + word.length + 1 > w && out[out.length - 1]) { out.push(''); col = 7; } out[out.length - 1] += (out[out.length - 1] ? ' ' : '') + word; col += word.length + 1; } return out.join('\n       '); };
const links = (ids, parts, one) => wrapHead((one ? 'Deep link: add #' : 'Deep links: add #') + ids.join(', #') + ' to the address to start ' + (one ? 'the slice' : 'a slice') +
  (Object.keys(parts).some(id => ids.includes(id)) ? '; ' + ids.flatMap(id => (parts[id] || []).map(p => '#' + id + '/' + p)).join(', ') + ' jump into a part.' : '.'), 2);
const GENRES = Object.keys(SLICES).filter(id => id !== 'animlab');
const ALL = {
  WHOLE: 'the whole engine', GAMES: GENRES.length + ' working games and an animation lab',
  ENGINE: '\n       Every module follows it, each a script marked "inlined from engine/modules/<name>.js" that starts with its manual.',
  CONTENTS: wrapHead('a title menu plus ' + GENRES.length + ' vertical slices (' + GENRES.map(id => SLICES[id].split(' (')[0]).join(', ') + ') and an ANIMATION LAB that plays every move, pose and skin in every view.', 52),
  LINKS: links(Object.keys(SLICES), PARTS)
};
// a kit's line on its modules (the scripts marked "inlined from engine/modules/...", after the engine), when it has any
const modLine = mods => mods.length ? '\n       ' + wrapHead('Its modules follow it, each a script marked "inlined from engine/modules/<name>.js" that starts with its manual: ' + resolveModules(mods, MODS).map(m => m.name).join(', ') + '.', 7) : '';
const kit = (id, mods = []) => ({
  EDITION: id + ' kit', WHOLE: 'the engine (on the kit diet: 2. says what it leaves out)', GAMES: 'one working game to copy', ENGINE: modLine(mods),
  CONTENTS: 'a title menu plus the ' + SLICES[id] + ' slice.\n       This is a genre kit: dist/my-3d2dge.html has every slice, and the handoff package (dist/handoff/)\n       every kit readable, with the index, the guide and the tools (both in github.com/michaelcrosato/my-3d2dge).',
  LINKS: links([id], PARTS, true)
});
// the 3D slices: their ids and what each is (the kit's header names it)
const SLICES3D = { action: 'ACTION (a 3D arena: combos, dashes and waves, Zelda 64 and Diablo by way of the stress test)', platformer: 'PLATFORMER (a 3D course of islands, platforms and coins, Mario 64 and Spyro)', shooter: 'SHOOTER (an open world to move through and fight in, first or third person: Apex Legends without the multiplayer)', horror: 'HORROR (a mansion\'s wings by flashlight under fixed cameras: a pistol that locks on, zombies, dogs, keys, a crank, an item box and saves, a boss; Resident Evil and Alone in the Dark)', racing: 'RACING (a kart circuit in a valley: banked bends, a hill, a jump, a dirt shortcut, five drivers, items, three laps, two players in a split screen; Mario Kart 64 and Crash Team Racing)', flight: 'FLIGHT (a stage on rails over the sea to a base, then a boss in free flight: lasers, charged lock-on shots, barrel rolls, rings and a wingman on the radio; Star Fox 64 and Panzer Dragoon)', crawler: 'CRAWLER (a dungeon in first person, a cell at a time: a party of four with portraits, gates, a lever, plates, an automap, real time or turns; Eye of the Beholder, Dungeon Master and Wizardry)' };
const ALL3D = { EDITION: '3D edition', GAMES: 'the 3D starter games', ENGINE: '', CONTENTS: 'a title menu plus every 3D slice (' + Object.keys(SLICES3D).map(k => k.toUpperCase()).join(', ') + ').', LINKS: links(Object.keys(SLICES3D), PARTS3D) };
const kit3d = (id, mods = []) => ({ EDITION: '3D ' + id + ' kit', GAMES: 'one 3D game to copy', ENGINE: modLine(mods), CONTENTS: 'a title menu plus the ' + SLICES3D[id] + ' slice.\n       This is a 3D genre kit: dist/my-3d2dge-3d.html has every 3D slice and the whole of both engines\n       (github.com/michaelcrosato/my-3d2dge).', LINKS: links([id], PARTS3D, true) });
// the modules a slice names (@modules in its header), and those of a folder of slices together
const sliceMods = file => sliceModules(readFileSync(join(root, file), 'utf8'));
const dirMods = dir => [...new Set(readdirSync(join(root, dir)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).flatMap(f => sliceMods(join(dir, f))))];
const MODS = allModules();
// THE PLAY FILE ON 52in1 (AI Hub Catalogue v1, https://52in1.com/lib/hub/catalogue.md; D250): the one game of this
// repository on the wall, my-3d2dge, one of its Top 52: everything in one file, its home Emberdeep. So its head says what
// Emberdeep's says, read from its template here (a Game, an RPG, its controls, its ways to play together, its rounds and
// its moments: what the home plays is what the file plays, never written twice), but for the words that are the file's
// own: its title (TITLE below), its description, its icon and its tags (own). In the catalogue's order, before any script
// but 52in1's client: the description, theme-color (the template's), the icon and the hub:* tags, written at
// <!-- @play-head description|tags --> in the play file only (the Labs page, the same template, has none)
const hubTags = file => [...readFileSync(join(root, file), 'utf8').matchAll(/^<meta name="(hub:[\w-]+)" content="([^"]*)">$/gm)].map(m => [m[1], m[2].replace(/&quot;/g, '"').replace(/&amp;/g, '&')]);
const PLAY_HUB = {
  description: 'The my-3D2dge engine in one file: its games (Emberdeep, an isometric action RPG, among them), labs, kits and tools, in 2D and 3D.',
  icon: 'src/labs.icon.svg', home: 'src/emberdeep.template.html', own: { 'hub:tags': 'pixel art, procedural, action-rpg, gamepad, touch' }
};
const builds = [
  // one arena page for every view: iso by default, arena.html#threequarter (or keys 1-4, V) for the others
  { template: 'src/arena.template.html', out: 'examples/arena.html', vars: { VIEW: 'iso', TITLE: 'Emberwell · my-3D2dge' } },
  { template: 'src/lab.template.html', out: 'examples/perspective-lab.html', vars: {} },
  { template: 'src/stress.template.html', out: 'examples/stress-test.html', vars: {}, modules: ['mode7'] },
  // imported animation clips (tools/anim-import.mjs) on a look-alike mannequin and on the hero
  { template: 'src/mocap.template.html', out: 'examples/mocap-lab.html', vars: {} },
  // every entry of the asset store (src/assets/sets/, inlined) and the core library, to browse, search and copy
  { template: 'src/asset-lab.template.html', out: 'examples/asset-lab.html', vars: {} },
  // a Temporary lab (src/labs.json): every move of v0.122.0 to v0.143.0 switched on, a side course and a top-down yard
  { template: 'src/moves.template.html', out: 'examples/moves.html', vars: {} },
  // one page that links to every lab, test page and demo, from the list in src/labs.json (index.html, the play file, holds
  // the same list with every page inside it, built last, below, at ?list and #list beside its home, Emberdeep: D139)
  { template: 'src/labs.template.html', out: 'examples/labs.html', vars: { HOME: 'labs', TITLE: 'Labs · my-3D2dge', H1: 'Labs', INTRO: 'Every page of my-3D2dge to play, test or judge, one tap away. Each opens in this tab; your browser\'s back button returns here.' } },
  // the signature game: src/emberdeep/*.js (one script, joined in name order)
  { template: 'src/emberdeep.template.html', out: 'examples/emberdeep.html', vars: {}, modules: ['dualsense', 'hub', 'hub-world'] },   // (a DualSense's extras: docs/CONTROLS.md; 52in1's sessions: engine/modules/hub.js, and a shared world on them: hub-world.js)
  // the files to share with AI models: API card + engine + starter slices
  { template: 'src/starter.template.html', out: 'dist/my-3d2dge.html', vars: Object.assign({ EDITION: 'single-file edition' }, ALL), modules: 'all' },
  { template: 'src/starter.template.html', out: 'dist/my-3d2dge-compact.html', vars: Object.assign({ EDITION: 'compact edition (engine minified)' }, ALL), compact: true, modules: 'all' },
  // genre kits: the shell (00-shell.js, not 05-families.js: one slice needs no families), one slice and the start code
  ...readdirSync(join(root, STARTER)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).map(f => {
    const id = f.replace(/^\d+-|\.js$/g, '');
    if (!SLICES[id]) throw new Error(STARTER + '/' + f + ': name the slice in SLICES (tools/build.mjs)');
    return { template: 'src/starter.template.html', out: 'dist/kits/my-3d2dge-' + id + '.html', vars: kit(id, sliceMods(join(STARTER, f))), label: SLICES[id].split(' (')[0], compact: true, kit: true, parts: p => /^(00|9)/.test(p) || p === f, modules: sliceMods(join(STARTER, f)) };
  }),
  // the 3D starter (src/starter3d/: the shell, every 3D slice, the start) and a 3D genre kit for each slice
  { template: 'src/starter3d.template.html', out: 'dist/my-3d2dge-3d.html', vars: ALL3D, compact: true, modules: dirMods(STARTER3D) },
  ...readdirSync(join(root, STARTER3D)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).map(f => {
    const id = f.replace(/^\d+-|\.js$/g, '');
    if (!SLICES3D[id]) throw new Error(STARTER3D + '/' + f + ': name the slice in SLICES3D (tools/build.mjs)');
    return { template: 'src/starter3d.template.html', out: 'dist/kits/my-3d2dge-3d-' + id + '.html', vars: kit3d(id, sliceMods(join(STARTER3D, f))), label: '3D ' + SLICES3D[id].split(' (')[0], compact: true, kit: true, parts: p => /^(00|9)/.test(p) || p === f, modules: sliceMods(join(STARTER3D, f)) };
  }),
  // the play file, index.html at the repository's root: its home the one @play-boot names (Emberdeep, D139; or the Labs
  // list), with the list at #list and ?list, and every page it opens inside it, so the one file plays
  // everything, offline (tools/play.mjs, D87). Last: it carries the pages built above
  { template: 'src/labs.template.html', out: 'index.html', play: true, hub: PLAY_HUB, vars: { HOME: 'play', TITLE: 'my-3D2dge — The whole engine in one file', H1: 'my-3D2dge', INTRO: '<a class="go" href="?play=emberdeep">Play Emberdeep →</a> Everything of my-3D2dge is in this one file: the games, the labs and every kit, 2D and 3D, with nothing to install and nothing downloaded. Keep it, open it in a browser, pick anything below; the back button returns here. Send the same file to a friend. On a phone, open it from a web address: the file works as it is on any static host. (The Mocap Lab\'s CMU library, 68 MB, isn\'t in it.)' } }
];

let minified = null, minified3d = null;
const dieted = new Map();
/** a kit's code, everything that may call the engine: what its template inlines for its parts (the shell, the slice, the
 *  start, its sets; in 3D the 3D engine), and its modules */
function kitCodes(b) {
  const tpl = readFileSync(join(root, b.template), 'utf8'), raw = f => readFileSync(join(root, f), 'utf8'), codes = [];
  const dirParts = dir => readdirSync(join(root, dir)).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort().map(f => raw(join(dir, f))).join('\n');
  for (const m of tpl.matchAll(/<!-- @inline-with (\S+) (\S+) -->/g)) if (!b.parts || b.parts(m[1])) codes.push({ text: raw(m[2]) });
  for (const m of tpl.matchAll(/<!-- @inline-(parts|module) (\S+) -->/g)) codes.push({ text: dirParts(m[2]), module: m[1] === 'module' });
  for (const m of tpl.matchAll(/<!-- @inline-esm (\S+) -->/g)) codes.push({ text: raw(m[1]), module: true });
  for (const m of tpl.matchAll(/<!-- @inline (\S+) -->/g)) if (m[1] !== ENGINE) codes.push({ text: raw(m[1]) });
  for (const m of resolveModules(b.modules || [], MODS)) codes.push({ text: m.src });
  return codes;
}
/** what each of E's names is in the full engine (a class, a function or an object), for the stubs of what a kit leaves out */
const KINDS = (() => { const ctx = { console: { log() {}, warn() {}, error() {} } }; vm.createContext(ctx); vm.runInContext(readFileSync(join(root, ENGINE), 'utf8'), ctx); const E = ctx.My3D2dge, out = {};
  for (const k of Object.keys(E)) { const v = E[k]; out[k] = typeof v === 'function' ? (/^class\b/.test(Function.prototype.toString.call(v)) ? 'class' : 'function') : 'object'; } return out; })();
/** a kit's engine on the diet, minified (its manual kept): { diet, min }; null without acorn or terser (npm install) */
async function kitEngine(b) {
  let D; try { D = await import('./diet.mjs'); } catch (e) { console.warn('acorn is not installed (npm install); skipping the kits'); return null; }
  const d = D.diet(readFileSync(join(root, ENGINE), 'utf8'), DIET, D.uses(kitCodes(b)), KINDS, b.template === 'src/starter3d.template.html' ? { full: 'dist/my-3d2dge-3d.html, both engines whole' } : {});
  if (!dieted.has(d.src)) { let code = false; try { const { minify } = await import('terser'); code = (await minify(d.src, { compress: true, mangle: true, format: { comments: /^!/ } })).code; } catch (e) { /* no terser */ } dieted.set(d.src, code); }
  return { diet: d, min: dieted.get(d.src) };
}
const dieted3d = new Map();
/** a 3D kit's 3D engine on the 3D diet, minified as a module (its manual kept): { diet, min }; null without acorn or terser */
async function kitEngine3d(b) {
  let D; try { D = await import('./diet.mjs'); } catch (e) { return null; }
  const src = readFileSync(join(root, ENGINE3D), 'utf8'), codes = kitCodes(b).filter(c => c.text !== src);
  const d = D.diet(src, DIET3D, D.uses(codes), {}, { module: true, warn: 'E.warn', full: 'dist/my-3d2dge-3d.js; dist/my-3d2dge-3d.html for every 3D slice' });
  // a kit that leaves out the vehicles keeps one line of its manual's section on them
  const out = d.left.some(l => l.part === 'vehicles') ? d.src.replace(/^## Vehicles, tracks, flight.*\n[\s\S]*?(?=^## )/m, '## Vehicles, tracks, flight: left out of this kit (the 3D diet); dist/my-3d2dge-3d.html has them\n\n') : d.src;
  if (!dieted3d.has(out)) { let code = false; try { const { minify } = await import('terser'); code = (await minify(out, { module: true, compress: true, mangle: true, format: { comments: /^!/ } })).code; } catch (e) { /* no terser */ } dieted3d.set(out, code); }
  return { diet: d, min: dieted3d.get(out) };
}
/** a kit's API card: the whole card, but its genre playbook keeps the rows of the kit's own slice and its list of modules
 *  the kit's own (the card diet: every row and every module are in API.md, in the repo and in the reference editions); its
 *  pieces on a part its engine leaves out go, a line in their place naming them (CARD_PARTS); and where its quick start
 *  calls what the kit's engine leaves out (diet.gone), the quick start is the kit's own game */
const DIETLIB = await import('./diet.mjs').catch(() => null);
// the card's pieces on a part of the kit diet (DIET's part names): a bold head and the lines under it to a blank line
// (**TileMap**), or an item and the lines under it to the next item (- Weather: ...), each gone from a kit whose engine
// leaves that part out (calling what it describes there only warns); one line in their place names them and says where
// they are. A piece on a part that stays, or a part no diet leaves out, stays word for word
const CARD_PARTS = {
  head: { TileMap: 'tilemap', Heights: 'tilemap', PlatformMap: 'platformmap', Platformer: 'platformer', Body: 'body', Mover: 'thirdperson', Bullets: 'bullets', Blob: 'blob' },
  item: { Tweens: 'tweens', Scripts: 'tweens', Paths: 'paths', Weather: 'weather', 'GPU lighting': 'gpu' }
};
const cardFor = (b, card, diet) => {
  const label = b.label, mods = new Set(resolveModules(b.modules || [], MODS).map(m => m.name)), lines = card.split('\n'), out = [];
  const qs = /^## Quick start.*\n```js\n([\s\S]*?)\n```$/m.exec(card), lost = qs && diet && DIETLIB ? [...DIETLIB.uses([{ text: qs[1] }]).E].filter(n => diet.gone.includes(n)) : [];
  const mine = row => { const cols = row.split('|'), copy = (cols[cols.length - 2] || '').toUpperCase(); return new RegExp('(^|[^0-9A-Z-])' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Z-])').test(label.startsWith('3D ') ? copy : copy.replace(/3D [A-Z-]+/g, '')); };
  const row = l => /^\| /.test(l) && !/^\| Genre/.test(l), kept = (() => { let sec = ''; return lines.filter(l => { if (l.startsWith('## ')) sec = l; return sec.startsWith('## Genre playbook') && row(l) && mine(l); }).length; })();
  const LEFT = new Set(diet ? diet.left.map(p => p.part) : []);
  const headOf = l => { const m = /^\*\*([A-Za-z]+)\*\*/.exec(l); return m && m[0]; }, itemOf = l => { const m = /^- ([A-Z][A-Za-z]*(?: [a-z]+)?)(?= \(|:)/.exec(l); return m && m[1]; };
  let sec = '', cut = 0, modsIn = 0, modsCut = 0, skip = null, gone = [];   // (skip: the piece being left out, 'head' or 'item'; gone: the section's pieces left out)
  const note = () => { if (gone.length) { out.push(`(This kit's engine leaves out ${gone.join(', ')}: API.md, in the repo and in dist/my-3d2dge.html, has ${gone.length > 1 ? 'them' : 'it'}.)`, ''); gone = []; } };
  for (const l of lines) {
    if (skip === 'head' && (!l.trim() || l.startsWith('## ') || headOf(l))) { skip = null; if (!l.trim()) continue; }   // (a head's piece ends at a blank line, which goes with it)
    if (skip === 'item' && (/^- /.test(l) || !l.trim() || l.startsWith('## ') || headOf(l))) skip = null;
    if (skip) continue;
    if (l.startsWith('## ')) { note(); sec = l; }
    const h = headOf(l), it = !h && itemOf(l), part = h ? CARD_PARTS.head[h.slice(2, -2)] : it ? CARD_PARTS.item[it] : null;
    if (part && LEFT.has(part)) {   // (Heights is the tile map's rule: named with it)
      skip = h ? 'head' : 'item'; const name = h ? (h === '**Heights**' ? null : '`' + h.slice(2, -2) + '`') : /^[A-Z][a-z]/.test(it) ? it.toLowerCase() : it;
      if (name && !gone.includes(name)) gone.push(name); continue;
    }
    // the card describes the full engine: say once that this kit's leaves sections out
    if (l.startsWith('**Looking a name up:**') && diet && diet.left.length) out.push(`**This kit's engine** leaves out the sections its game never calls (the kit diet: the file's header lists them). A name from one warns once, naming its section, and a class throws; the card describes the full engine, \`dist/my-3d2dge.html\`.`, '');
    if (sec.startsWith('## Quick start') && lost.length) { if (l === sec) out.push(l, `This kit's engine leaves out ${lost.map(n => '`E.' + n + '`').join(', ')}, which the card's quick start (a top-down walk) is built on. This kit's quick start is its own game, between \`GAME START\` and \`GAME END\`: the slice's header says what it plays and how. \`API.md\` and the reference editions have the card's.`, ''); continue; }
    if (sec.startsWith('## Genre playbook')) {
      if (!kept && /^\|/.test(l)) { if (!cut++) out.push(`(API.md, in the repo and in dist/my-3d2dge.html, has the playbook: a row for each genre, none of them this kit's.)`); continue; }   // (no table)
      if (row(l)) { if (mine(l)) out.push(l); else cut++; continue; }
      if (cut && kept && !/^\|/.test(l)) { out.push(`(This kit's ${label} rows; API.md, in the repo and in dist/my-3d2dge.html, has the playbook's every genre.)`); cut = 0; }
    }
    const m = /^  - `([a-z0-9]+)`/.exec(l);
    if (sec.startsWith('## More') && m) { modsIn++; if (mods.has(m[1])) out.push(l); else modsCut++; continue; }
    if (modsIn && modsCut) { out.push(mods.size ? `  - (the modules this kit carries; API.md lists every one)` : `  - (this kit carries no module; API.md lists every one)`); modsCut = 0; }
    out.push(l);
  }
  note();
  return out.join('\n');
};
/** a kit's header line on what its engine leaves out (a 3D kit's whole engine, with every 3D slice, is the 3D starter's) */
const dietLine = (d, is3d) => {
  if (!d.left.length) return '';
  const items = d.left.flatMap(l => l.sections.map(([id, t]) => id + ' ' + t));
  return '\n       ' + wrapHead('It leaves out what its game never calls (the kit diet): ' + items.join('; ') + '. Calling one of them warns, naming its section (a class throws). ' +
    (is3d ? 'dist/my-3d2dge-3d.html has both engines whole.' : 'A game of several genres starts from the full engine: dist/my-3d2dge.html (every slice and section, readable) or dist/my-3d2dge-compact.html.'), 7);
};
/** a 3D kit's header line on what its 3D engine leaves out (the 3D diet) */
const dietLine3d = d => {
  if (!d.left.length) return '';
  const items = d.left.flatMap(l => l.sections.map(([id, t]) => id + ' ' + t));
  return '\n       Its 3D engine leaves out what its game never calls (the 3D diet): ' + items.join(', ') + '.\n       Calling one warns, naming its section; dist/my-3d2dge-3d.html has the whole 3D engine.';
};
const minMods = new Map();
/** a module minified, its manual (the /*! header) kept; false without terser */
async function moduleMin(m) {
  if (minMods.has(m.name)) return minMods.get(m.name);
  let code = false;
  try { const { minify } = await import('terser'); code = (await minify(m.src, { compress: true, mangle: true, format: { comments: /^!/ } })).code; } catch (e) { /* no terser */ }
  minMods.set(m.name, code); return code;
}
/** the <script> of each module a build carries, after the engine's (minified in a compact build) */
async function moduleScripts(b) {
  const out = [];
  for (const m of resolveModules(b.modules || [], MODS)) {
    const min = b.compact ? await moduleMin(m) : null, src = (min || m.src).replaceAll('</script', '<\\/script');
    out.push(`<script>\n/* ---- inlined from ${m.file}${min ? ' (minified; the readable module is in the repo)' : ''} ---- */\n${src}\n</script>`);
  }
  return out.join('\n');
}
async function engineMin() {
  if (minified !== null) return minified;
  try {
    const { minify } = await import('terser');
    const res = await minify(readFileSync(join(root, ENGINE), 'utf8'), { compress: true, mangle: true, format: { comments: /^!/ } });
    minified = res.code;
  } catch (e) { console.warn('terser is not installed (npm install); skipping the compact build'); minified = false; }
  return minified;
}
/** the 3D engine minified as a module, its manual (the /*! header) kept */
async function engine3dMin() {
  if (minified3d !== null) return minified3d;
  try {
    const { minify } = await import('terser');
    minified3d = (await minify(readFileSync(join(root, ENGINE3D), 'utf8'), { module: true, compress: true, mangle: true, format: { comments: /^!/ } })).code;
  } catch (e) { minified3d = false; }
  return minified3d;
}

const read = file => readFileSync(join(root, file), 'utf8').replaceAll('</script', '<\\/script');
/** 52in1's session client as vendor/hub/session.js holds it, once its bytes are the ones VERSION.json pins (D159) */
let hubClient = null;
function hubClientScript() {
  if (hubClient) return hubClient;
  const pin = JSON.parse(readFileSync(join(root, 'vendor/hub/VERSION.json'), 'utf8')).files['session.js'], buf = readFileSync(join(root, 'vendor/hub/session.js'));
  const sha = createHash('sha256').update(buf).digest('hex');
  if (!pin || sha !== pin.sha256 || buf.length !== pin.bytes) throw new Error(`vendor/hub/session.js is not the client vendor/hub/VERSION.json pins (sha256 ${sha.slice(0, 12)}…): node tools/vendor-hub.mjs --check`);
  const text = buf.toString('utf8');
  if (/<\/script|<!-- @|\{\{/i.test(text)) throw new Error('vendor/hub/session.js holds </script, <!-- @ or {{: it cannot be pasted as it is');
  return (hubClient = '<script>\n' + text + '</script>');
}
// every page may say which release it is: {{VERSION}} (package.json) and {{BUILD}}, a placeholder that tools/stamp.mjs
// turns into the commit in a copy made to share (the repo's copies keep it, so a rebuild matches them exactly)
const GLOBAL = { VERSION: JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version, BUILD: 'dev-build' };
// <!-- @boot Title --> becomes the boot screen's splash (the engine's own E.bootSplash, so the page's first paint and the
// screen the engine takes it over with never drift apart): it shows while the page's scripts load
const bootSplash = (() => { const ctx = { console }; vm.createContext(ctx); vm.runInContext(read(ENGINE), ctx); return ctx.My3D2dge.bootSplash; })();
const boot = html => html.replace(/<!-- @boot ?(.*?) -->/g, (_, t) => bootSplash(t.trim()));
// <!-- @labs-data --> becomes the list's data for Emberdeep's Lantern Quarter (src/emberdeep/57-quarter.js: the museum's
// exhibits, the Workshop's stations), a JSON block (id labs-data): every section (id, title, short, about, empty, line)
// and entry: key (its place's and the labs.* lines': <section>/<slug>, as the hall's stations were keyed), slug, pid (the play file's page id its
// address opens: a lab's own, 2d or 3d), route (that address as the play file's route, ?play=2d#animlab, the same in
// every copy: what the Workshop chooses its stations by and a note's tried mark hashes, as the hall did), its words,
// href (its address from examples/, as the Labs page writes it there: the page's file, a starter's under ../dist/) and
// links [[label, href, slug]]. In the play file, whose pages' links become its routes (tools/play.mjs prepare), each
// href is the list's own anchor there
const LABS_PID = page => { const k = /^dist\/(?:kits\/my-3d2dge-(3d-)?[\w-]+|my-3d2dge(-3d|-compact)?)\.html$/.exec(page); return !k ? page : k[1] || k[2] === '-3d' ? '3d' : '2d'; };
const labsHref = (page, add = '') => add.startsWith('dist/') ? '../' + add : (page.startsWith('dist/') ? '../' + page : page + '.html') + add;
/** an address as the play file's route: the Labs page's own rule in the play file (src/labs.template.html play) */
const labsRoute = (page, add = '') => { const k = /^dist\/(?:kits\/my-3d2dge-(3d-)?([\w-]+)|my-3d2dge(-3d|-compact)?)\.html(.*)$/.exec(add.startsWith('dist/') ? add : page + add); if (!k) return '?play=' + page + (add.startsWith('?') ? '&' + add.slice(1) : add); return '?play=' + ((k[2] ? k[1] : k[3] === '-3d') ? '3d' : '2d') + (k[4] || (k[2] ? '#' + k[2] : '')); };
function labsData() {
  const LABS = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8')), keep = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
  const data = { sections: LABS.sections.map(S => keep({ id: S.id, title: S.title, short: S.short, about: S.about, empty: S.empty, line: S.line ? true : undefined,
    entries: S.entries.map(L => { const sl = slug(L.key || L.title);
      return keep({ key: S.id + '/' + sl, slug: sl, pid: LABS_PID(L.page), route: labsRoute(L.page, L.at || ''), title: L.title, made: L.made, what: L.what, question: L.question, look: L.look, deviates: L.deviates,
        added: L.added, next: L.next, href: labsHref(L.page, L.at || ''), links: (L.links || []).map(([label, add]) => [label, labsHref(L.page, add), slug(label)]) }); }) })) };
  const j = v => JSON.stringify(v).replace(/</g, '\\u003c'), rows = data.sections.map(({ entries, ...S }) => j(S).slice(0, -1) + ',"entries":[' + entries.map(e => '\n' + j(e)).join(',') + ']}');   // (an entry a line)
  return `<script type="application/json" id="labs-data">\n{"sections":[\n${rows.join(',\n')}\n]}\n</script>`;
}
const labsBlock = html => html.replace('<!-- @labs-data -->', () => labsData());
// <!-- @icon <file.svg> --> becomes the page's icon (the catalogue's square emblem, which 52in1 shows on its cabinet's
// screen): a <link rel="icon"> with the drawing as a data: address, its comments and runs of spaces gone and the rest
// URL-encoded, so the one file carries it (52in1's cap: 32 KB)
const iconLink = file => {
  const svg = readFileSync(join(root, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
  const href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  if (href.length > 32768) throw new Error(file + ': the icon is ' + href.length + ' characters as a data: address, past 52in1\'s 32 KB');
  return `<link rel="icon" href="${href}">`;
};
/** an attribute's value: its & and " written as entities */
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
/** the catalogue's tags for a page's head (o: PLAY_HUB), in two parts around the template's theme-color: 'description',
 *  then 'tags' (its icon, then each hub:* tag of its home's template in that order, its own words in place: one a line) */
const hubHead = (o, part) => {
  if (part === 'description') return `<meta name="description" content="${attr(o.description)}">`;
  const tags = hubTags(o.home), lacks = Object.keys(o.own).filter(k => !tags.some(([n]) => n === k));
  if (!tags.some(([n, v]) => n === 'hub:catalogue' && v === '1') || lacks.length) throw new Error(`${o.home}: its head has no ${lacks.join(', ') || 'hub:catalogue 1'} for the play file's to stand in for`);
  return [iconLink(o.icon), ...tags.map(([k, v]) => `<meta name="${k}" content="${attr(o.own[k] ?? v)}">`)].join('\n');
};
// THE PLAY FILE (index.html: tools/play.mjs; D124, D125, D139): its directives run last, after every other, so none of
// those searches the pages it carries. A build that is not the play file's (the Labs page) removes each with its line, and
// empties <!-- @play-boot <home> --> and <!-- @play-data --> in place, so examples/labs.html is the list as it always was
//   <!-- @play-client -->                52in1's session client, the file's first script (its home's too: D250)
//   <!-- @play-head description|tags --> the catalogue's tags (head, before any other script, around the template's
//                                       theme-color: PLAY_HUB), 52in1's card for the file
//   <!-- @play-boot emberdeep|list -->  the bootstrap (head): the home it opens, Emberdeep's page (D139) or the Labs list
//   <!-- @play-lines <dir> <part>... --> the game-lines block (head), where 52in1's translator reads it: the lines files
//                                       of the home's parts it names (57-quarter: the Lantern Quarter's, call 8 of
//                                       docs/HANDOFF-52IN1.md; Emberdeep's page carries the rest in a block of its own),
//                                       the names of the dir's every part, labs.json's prose (labsLines), the engine core's
//   <!-- @play-splash Title -->         the boot screen's splash, as @boot makes it (the home's, while the file is read)
//   <!-- @play-data -->                 the pages, the shared parts and the libraries
const PLAY_LINE = /^[ \t]*<!-- @play-(lines|splash|head|client)\b.*? -->\n?/gm;
const kb = n => n.toLocaleString('en-US');
function playStep(b, html) {
  if (!/<!-- @play-/.test(html)) return html;
  if (!b.play) return html.replace(PLAY_LINE, '').replace(/<!-- @play-boot(?: \w+)? -->/, '').replace('<!-- @play-data -->', '');
  const LABS = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8'));
  const home = (/<!-- @play-boot (\w+) -->/.exec(html) || [])[1] || 'list';
  if (!['list', 'emberdeep'].includes(home)) throw new Error(b.template + ': @play-boot ' + home + ': the home is emberdeep or list');
  const p = pack(root, { lists: ['list', ...LABS.sections.map(S => S.id)], home });
  if (!/<meta charset="[\w-]+">\s*<!-- @play-client -->/.test(html)) throw new Error(b.template + ': <!-- @play-client --> comes right after the charset (52in1\'s client is a page\'s first script)');
  html = html.replace('<!-- @play-client -->', () => hubClientScript());
  html = html.replace(/<!-- @play-head (description|tags) -->/g, (_, part) => { if (!b.hub) throw new Error(b.template + ': @play-head, and the play build names no hub tags (PLAY_HUB)'); return hubHead(b.hub, part); });
  if (/<!-- @play-head/.test(html)) throw new Error(b.template + ': <!-- @play-head --> takes description or tags');
  // the words 52in1 translates (D126): the lines files of the home's parts it names (the quarter's: the head's budget), the
  // names of all of them, the list's prose as labs.* lines, the engine core's (no modules)
  html = html.replace(/<!-- @play-lines (\S+)((?: [\w-]+)+) -->/g, (_, dir, only) => {
    const all = readdirSync(join(root, dir)).filter(f => f.endsWith('.js')).sort(), want = only.trim().split(' ');
    for (const w of want) if (!all.includes(w + '.js')) throw new Error(b.template + ': @play-lines ' + dir + ' names ' + w + ', not a part of it');
    const names = all.flatMap(f => (partLines(join(dir, f)) || {}).names || []);
    return blockHTML(gameLines(want.map(w => join(dir, w + '.js')), { modules: [], extra: { lines: labsLines(LABS), brief: LABS_BRIEF, names } }));
  });
  if (/<!-- @play-lines/.test(html)) throw new Error(b.template + ': <!-- @play-lines <dir> <part>... --> names the parts whose lines the play file\'s head carries');
  html = html.replace(/<!-- @play-splash ?(.*?) -->/g, (_, t) => bootSplash(t.trim()));
  html = html.replace(/<!-- @play-boot(?: \w+)? -->/, () => p.boot).replace('<!-- @play-data -->', () => p.body);
  // the budgets (LIMITS in tools/play.mjs): the head, where 52in1's translator reads the lines; the file
  const head = headBytes(html), size = Buffer.byteLength(html);
  if (head > LIMITS.head) throw new Error(`${b.out}: its head is ${kb(head)} B, 52in1's client left out, past its limit of ${kb(LIMITS.head)}: ${HEAD_ADVICE}`);
  if (head > LIMITS.headWarn) console.warn(`  warning: ${b.out}'s head is ${kb(head)} B, past ${kb(LIMITS.headWarn)}: ${kb(LIMITS.head - head)} B left of its limit; ${HEAD_ADVICE}`);
  if (size > LIMITS.file) throw new Error(`${b.out} is ${kb(size)} B, past its limit of ${kb(LIMITS.file)} (14.5 MiB; 52in1 takes 15 MiB): trim before raising it`);
  const parts = (html.match(/<script type="text\/plain" data-part="/g) || []).length;
  console.log(`  (the play file: ${p.pages.length} pages, ${parts} data-part elements, ${p.libs} 3D libraries, its home ${home === 'emberdeep' ? 'Emberdeep' : 'the Labs list'}; its head ${kb(head)} B of ${kb(LIMITS.head)}, the file ${kb(size)} B of ${kb(LIMITS.file)})`);
  return html;
}
for (const b of builds) {
  const ke = b.kit ? await kitEngine(b) : null, min = b.compact ? (ke ? ke.min : b.kit ? null : await engineMin()) : null;
  if (b.compact && !min) continue;
  let html = readFileSync(join(root, b.template), 'utf8');
  const ke3 = b.kit && /@inline-esm engine\/my-3d2dge-3d\.js/.test(html) ? await kitEngine3d(b) : null;
  const vars = Object.assign({}, GLOBAL, b.vars); if (ke) vars.ENGINE += dietLine(ke.diet, !!ke3 || b.template === 'src/starter3d.template.html'); if (ke3) vars.ENGINE += dietLine3d(ke3.diet);
  for (const [k, v] of Object.entries(vars)) html = html.replaceAll(`{{${k}}}`, v);
  html = labsBlock(boot(html)).replace(/<!-- @icon (\S+) -->/g, (_, f) => iconLink(f));
  // the page's game-lines block: the lines of the parts it inlines, then the engine's (its modules', the 3D engine's)
  html = html.replace('<!-- @lines -->', () => {
    const dir = /@inline-parts (\S+)/.exec(html) || /@inline-module (src\/starter3d)/.exec(html), parts = dir ? readdirSync(join(root, dir[1])).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort().map(f => join(dir[1], f)) : [];
    return blockHTML(gameLines(parts, { modules: b.modules === 'all' ? 'all' : resolveModules(b.modules || [], MODS).map(m => m.name), threeD: /@inline-esm engine\/my-3d2dge-3d\.js/.test(html) }));
  });
  // a file one part needs, only where that part is (a kit of one slice leaves out the others' sets)
  html = html.replace(/<!-- @inline-with (\S+) (\S+) -->/g, (_, part, file) => !b.parts || b.parts(part) ? `<!-- @inline ${file} -->` : '');
  html = html.replace(/<!-- @inline-raw (\S+) -->/g, (_, file) => file === 'API.md' && b.kit ? cardFor(b, read(file), ke && ke.diet) : read(file));
  // a folder of script parts joined in name order into one <script> (the starter game: shell + one file per slice)
  html = html.replace(/<!-- @inline-parts (\S+) -->/g, (_, dir) => {
    const parts = readdirSync(join(root, dir)).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort();
    const js = `/* ---- inlined from ${dir} (${parts.join(', ')}) ---- */\n${parts.map(f => read(join(dir, f))).join('\n')}`;
    return `<script>\n${dir === 'src/emberdeep' ? slim(js) : js}\n</script>`;   // (Emberdeep's without its comments: its page has 25 MiB to keep, every translation in it: D154, D227)
  });
  // one ES module file as a <script type="module"> (the 3D engine; minified, its manual kept, in a compact build)
  const min3d = b.compact ? (ke3 && ke3.min ? ke3.min : await engine3dMin()) : null;
  html = html.replace(/<!-- @inline-esm (\S+) -->/g, (_, file) => {
    const src = file === ENGINE3D && min3d ? min3d.replaceAll('</script', '<\\/script') : read(file);
    const how = file !== ENGINE3D || !min3d ? '' : ke3 && ke3.diet.left.length ? ' (minified, less the sections its game never calls: the header above lists them; the readable engine is in the repo)' : ' (minified; the readable engine is in the repo)';
    return `<script type="module">\n/* ---- inlined from ${file}${how} ---- */\n${src}\n</script>`;
  });
  // a folder of module parts joined in name order into one <script type="module"> (they share one scope; imports go first)
  html = html.replace(/<!-- @inline-module (\S+) -->/g, (_, dir) => {
    const parts = readdirSync(join(root, dir)).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort();
    return `<script type="module">\n/* ---- inlined from ${dir} (${parts.join(', ')}) ---- */\n${parts.map(f => read(join(dir, f))).join('\n')}\n</script>`;
  });
  // a file's first section, raw: everything before its second /* ==== banner (Dan's body, without Emberdeep's skills)
  html = html.replace(/<!-- @inline-head (\S+) -->/g, (_, file) => {
    const src = read(file), at = [...src.matchAll(/^\/\* =+$/gm)].map(m => m.index);
    if (at.length < 2) throw new Error(file + ': @inline-head needs a second /* ==== section banner');
    return `/* ---- inlined from ${file} (its first section) ---- */\n` + src.slice(0, at[1]);
  });
  const mods = await moduleScripts(b);
  html = html.replace(/<!-- @inline (\S+) -->/g, (_, file) => {
    const src = file === ENGINE && min ? min.replaceAll('</script', '<\\/script') : read(file);
    const how = file !== ENGINE || !min ? '' : ke && ke.diet.left.length ? ' (minified, less the sections its game never calls: the header above lists them; the readable engine is in the repo)' : ' (minified; the readable engine is in the repo)';
    return `<script>\n/* ---- inlined from ${file}${how} ---- */\n${src}\n</script>` + (file === ENGINE && mods ? '\n' + mods : '');
  });
  html = html.replace('<!-- @hub-client -->', () => hubClientScript());   // (after every other directive: none of them reads the client)
  html = playStep(b, html);   // last: no directive above searches the pages the play file carries (D125)
  mkdirSync(dirname(join(root, b.out)), { recursive: true });
  writeFileSync(join(root, b.out), html);
  console.log('built', b.out, (html.length / 1024).toFixed(1) + ' KB' + (ke && ke.diet.left.length ? ', leaving out ' + ke.diet.left.map(l => l.part).join(', ') : ''));
}
// the engine alone: the core, then every module (each starts with its manual)
const EVERY = resolveModules('all', MODS);
writeFileSync(join(root, 'dist/my-3d2dge.js'), [readFileSync(join(root, ENGINE), 'utf8'), ...EVERY.map(m => m.src)].join('\n'));
console.log('built dist/my-3d2dge.js' + (EVERY.length ? ' (the core and ' + EVERY.length + ' module' + (EVERY.length > 1 ? 's' : '') + ')' : ''));
writeFileSync(join(root, 'dist/my-3d2dge-agent.js'), readFileSync(join(root, 'engine/my-3d2dge-agent.js'), 'utf8'));
console.log('built dist/my-3d2dge-agent.js');
writeFileSync(join(root, 'dist/my-3d2dge-3d.js'), readFileSync(join(root, ENGINE3D), 'utf8'));
console.log('built dist/my-3d2dge-3d.js');
const min = await engineMin();
if (min) { const mm = []; for (const m of EVERY) mm.push(await moduleMin(m)); writeFileSync(join(root, 'dist/my-3d2dge.min.js'), [min, ...mm].join('\n')); console.log('built dist/my-3d2dge.min.js'); }

// the API index, from the engine itself
const { build: indexOf, render: renderIndex } = await import('./api-index.mjs');
writeFileSync(join(root, 'API-INDEX.md'), renderIndex(indexOf()));
console.log('built API-INDEX.md');

// the handoff package: [its path, the source] (the README, package.json and index page take {{VERSION}} and {{BUILD}}).
// Its layout, for an agent that lands in it: the three engines at its top (the full 2D engine, the agent edition, the 3D
// engine) beside the manuals; the games to start from (kits/: every 2D and 3D kit; game/ and game3d/: the templates); the
// libraries the 3D engine loads (vendor/, as in the repository, less vendor/hub/: 52in1's client, harness and checker are
// this repository's tools for its own pages, not the engine's); the tools; docs/ and src/assets/ at the repository's paths
const H = 'dist/handoff', VENDOR = readdirSync(join(root, 'vendor')).filter(d => d !== 'hub').sort().flatMap(d => readdirSync(join(root, 'vendor', d)).sort().map(f => 'vendor/' + d + '/' + f));
const HANDOFF = [
  ['README.md', 'src/handoff/README.md'], ['package.json', 'src/handoff/package.json'],
  ['my-3d2dge.js', 'dist/my-3d2dge.js'], ['my-3d2dge-agent.js', 'engine/my-3d2dge-agent.js'], ['my-3d2dge-3d.js', ENGINE3D],
  // each module on its own too, to load after the agent edition (or the full engine) with a <script> of its own
  ...EVERY.map(m => ['modules/' + m.name + '.js', m.file]),
  ['API.md', 'API.md'], ['API-INDEX.md', 'API-INDEX.md'], ['AI_GUIDE.md', 'AI_GUIDE.md'],
  // three.js r182 and Rapier 0.19.3 (their licences and VERSION.json with them), byte for byte: the 3D pages' import maps name them
  ...VENDOR.map(f => [f, f]),
  ['tools/check.mjs', 'tools/check.mjs'], ['tools/filmstrip.mjs', 'tools/filmstrip.mjs'], ['tools/replay.mjs', 'tools/replay.mjs'],
  ['tools/lines.mjs', 'tools/lines.mjs'], ['tools/lines-scan.mjs', 'tools/lines-scan.mjs'], ['docs/LANGUAGES.md', 'docs/LANGUAGES.md'],
  // the asset card, its tools and the store, at the repository's own paths so the card's commands work as written
  ['docs/ASSETS.md', 'docs/ASSETS.md'], ...['find', 'sheet', 'set', 'lib'].map(t => ['tools/asset-' + t + '.mjs', 'tools/asset-' + t + '.mjs']),
  ...readdirSync(join(root, 'src/assets/sets')).filter(f => f.endsWith('.js')).sort().map(f => ['src/assets/sets/' + f, 'src/assets/sets/' + f]),
  ...readdirSync(join(root, 'src/assets/catalogs')).filter(f => f.endsWith('.json')).sort().map(f => ['src/assets/catalogs/' + f, 'src/assets/catalogs/' + f]),
  // motion clips: the clip card, the player and the format it reads, the sets with their catalogs (each clip's tags and
  // description, to read where no command can run) and the tools that find, show and cut them, at the repository's own
  // paths so the card's commands work as written (the raw CMU takes and their ledger stay in the repository)
  ['docs/CLIPS.md', 'docs/CLIPS.md'], ['src/mocap/readable.js', 'src/mocap/readable.js'], ['src/mocap/mocap.js', 'src/mocap/mocap.js'],
  ...readdirSync(join(root, 'src/mocap/sets')).filter(f => f.endsWith('.js')).sort().map(f => ['src/mocap/sets/' + f, 'src/mocap/sets/' + f]),
  ...readdirSync(join(root, 'src/mocap/catalogs')).filter(f => f.endsWith('.json')).sort().map(f => ['src/mocap/catalogs/' + f, 'src/mocap/catalogs/' + f]),
  ...['anim-find', 'anim-strip', 'anim-set', 'mocap-lib', 'soft-canvas'].map(t => ['tools/' + t + '.mjs', 'tools/' + t + '.mjs']),
  ...readdirSync(join(root, 'src/handoff/game')).sort().map(f => ['game/' + f, 'src/handoff/game/' + f]),
  // the clips example: a figure that plays clips by name, its own small set (moves.js) and its headless test
  ...readdirSync(join(root, 'src/handoff/clips')).sort().map(f => ['clips/' + f, 'src/handoff/clips/' + f])
];
if (existsSync(join(root, H))) rmSync(join(root, H), { recursive: true });
const fill = s => boot(s.replaceAll('{{VERSION}}', GLOBAL.VERSION).replaceAll('{{BUILD}}', GLOBAL.BUILD));
for (const [to, from] of HANDOFF) {
  mkdirSync(dirname(join(root, H, to)), { recursive: true });
  if (from.startsWith('vendor/')) { writeFileSync(join(root, H, to), readFileSync(join(root, from))); continue; }   // (as they are: their checksums are in VERSION.json)
  const text = readFileSync(join(root, from), 'utf8');
  const own = /^src\/handoff\/(game|clips)\/index\.html$/.exec(from);
  const lines = own ? blockHTML(gameLines(['src/handoff/' + own[1] + '/game.js'], { modules: [] })) : null;   // (the template game's words, and the clips example's, each in its page's head)
  writeFileSync(join(root, H, to), (from.startsWith('src/handoff/') && !from.endsWith('.js') && !from.endsWith('.mjs') ? fill(text) : text).replace('<!-- @lines -->', () => lines || ''));
}
// the store: a page of its own listing every set (what each holds, from its header; the folder itself has no page), and
// one line for it on the index
const sets = HANDOFF.filter(([to]) => to.startsWith('src/assets/sets/')).map(([to, from]) => { const t = readFileSync(join(root, from), 'utf8'), n = /(\d+) shapes, (\d+) materials, (\d+) sprites/.exec(t);
  return `- [${to.split('/').pop()}](sets/${to.split('/').pop()}): ${n ? n[0] : ''}${existsSync(join(root, 'src/assets/catalogs', to.split('/').pop().replace(/\.js$/, '.json'))) ? ` ([catalog](catalogs/${to.split('/').pop().replace(/\.js$/, '.json')}))` : ' (a game\'s own cut)'}`; });
writeFileSync(join(root, H, 'src/assets/README.md'), '# The asset store\n\nSets of still objects, materials and sprites converted from CC0 libraries (each entry says where it came from),\nand the hand-written catalogs that describe them. `docs/ASSETS.md` is the card;\n`node tools/asset-find.mjs \"words\"` searches them; a game loads one with its script and\n`E.addAssets(window.ASSETS[\'<set>\'])`, or cuts the few it uses with `node tools/asset-set.mjs`.\n\n' + sets.join('\n') + '\n');
// the genre kits, readable (kits/; sources src/handoff/kits/): each kit's game, what the single-file kit holds between
// GAME START and GAME END (the shell, its slice, the start), a page that plays it on the package's engines with the asset
// set the starter's page gives that slice, a table of them, and the 2D kits' headless test. A 3D kit is 3d-<id> (as on the
// site, /kits/3d-<id>): its game a module after both engines, its page served (it loads ES modules and vendor/)
const kitsOf = (dir, slices, template) => {
  const SETS = Object.fromEntries([...readFileSync(join(root, template), 'utf8').matchAll(/<!-- @inline-with (\S+) (\S+) -->/g)].map(m => [m[1], m[2]]));
  return readdirSync(join(root, dir)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).sort().map(f => {
    const id = f.replace(/^\d+-|\.js$/g, ''), [, label, what] = /^(.+?) \((.*)\)$/.exec(slices[id]);
    return { id, f, label, what, set: SETS[f], mods: resolveModules(sliceMods(join(dir, f)), MODS).map(m => m.name) };
  });
};
const KITS = kitsOf(STARTER, SLICES, 'src/starter.template.html'), KITS3D = kitsOf(STARTER3D, SLICES3D, 'src/starter3d.template.html');
// the 3D pages' import map: the 3D starter's (the one vendor-3d.mjs says to update), its /vendor/ paths relative to the page
const MAP3D = JSON.parse(/<script type="importmap">([\s\S]*?)<\/script>/.exec(readFileSync(join(root, 'src/starter3d.template.html'), 'utf8'))[1]).imports;
const importMap = up => '<script type="importmap">\n' + JSON.stringify({ imports: Object.fromEntries(Object.entries(MAP3D).map(([k, v]) => [k, v.replace(/^\/vendor\//, up + 'vendor/')])) }, null, 2) + '\n</script>';
mkdirSync(join(root, H, 'kits'), { recursive: true });
for (const [kits, dir, three] of [[KITS, STARTER, false], [KITS3D, STARTER3D, true]]) {
  const page = readFileSync(join(root, 'src/handoff/kits/' + (three ? 'kit3d.html' : 'kit.html')), 'utf8');
  for (const k of kits) {
    const [shell, slice, start] = ['00-shell.js', k.f, '90-start.js'].map(p => readFileSync(join(root, dir, p), 'utf8')), name = (three ? '3d-' : '') + k.id;
    const head = three
      ? `// The 3D ${k.label} kit's game (${k.what}), readable: the 3D starter's shell (${dir}/00-shell.js), then\n// the slice from line {{AT}} (${dir}/${k.f}: its header says what it plays and how), then the start (90-start.js), as the single-file\n// 3D kit holds them between GAME START and GAME END. A module, loaded after both engines (../my-3d2dge.js, then ../my-3d2dge-3d.js,\n// whose header is the 3D manual): ${name}.html plays it, served (node tools/check.mjs kits/${name}.html#${k.id}).\n`
      : `// The ${k.label} kit's game (${k.what}), readable: the starter's shell (${dir}/00-shell.js), then\n// the slice from line {{AT}} (${dir}/${k.f}: its header says what it plays and how), then the start (90-start.js), as the\n// single-file kit holds them between GAME START and GAME END. ${name}.html plays it; node kits/test.mjs ${k.id} runs it headless.\n`;
    writeFileSync(join(root, H, 'kits', name + '.js'), head.replace('{{AT}}', head.split('\n').length + shell.split('\n').length) + [shell, slice, start].join('\n'));
    const lines = blockHTML(gameLines(['00-shell.js', k.f, '90-start.js'].map(p => join(dir, p)), { modules: k.mods, threeD: three }));
    writeFileSync(join(root, H, 'kits', name + '.html'), fill(page.replaceAll('{{LABEL}}', k.label).replaceAll('{{ID}}', k.id).replace('{{IMPORTMAP}}', () => importMap('../')).replace('{{SETS}}', k.set ? `<script src="../${k.set}"></script>\n` : '')).replace('<!-- @lines -->', () => lines));
  }
}
const kitRow = (k, parts, name) => `| ${k.label} | [${name}.js](${name}.js), [${name}.html](${name}.html) | ${k.what} | ${k.mods.join(', ') || 'none'} | #${k.id}${(parts[k.id] || []).map(p => `, #${k.id}/${p}`).join('')} |`;
writeFileSync(join(root, H, 'kits/README.md'), fill(readFileSync(join(root, 'src/handoff/kits/README.md'), 'utf8'))
  .replace('{{KITS}}', () => KITS.map(k => kitRow(k, PARTS, k.id)).join('\n')).replace('{{KITS3D}}', () => KITS3D.map(k => kitRow({ ...k, label: '3D ' + k.label }, PARTS3D, '3d-' + k.id)).join('\n')));   // (3D ACTION: the playbook's name)
writeFileSync(join(root, H, 'kits/test.mjs'), readFileSync(join(root, 'src/handoff/kits/test.mjs'), 'utf8'));
// the 3D template game (game3d/): the 3D manual's quick start, a complete game, on the package's engines
const manual3d = readFileSync(join(root, ENGINE3D), 'utf8').split('*/')[0], quick = (manual3d.split('```js quickstart\n')[1] || '').split('```')[0];
if (!quick) throw new Error(ENGINE3D + ': its manual has no ```js quickstart block (game3d/ in the handoff package is built from it)');
mkdirSync(join(root, H, 'game3d'), { recursive: true });
writeFileSync(join(root, H, 'game3d/game.js'), '// The 3D template game: the 3D engine\'s quick start (the manual, the header of ../my-3d2dge-3d.js), a complete small\n// game (collect the gems, mind the slimes) to change into yours. index.html loads it as a module after both engines;\n// node tools/check.mjs game3d/index.html plays it in a browser. For a genre\'s game, start from its 3D kit instead\n// (kits/3d-<id>.js: kits/README.md). Its words are not lines yet (docs/LANGUAGES.md: E.t and the page\'s game-lines block).\n' + quick);
writeFileSync(join(root, H, 'game3d/index.html'), fill(readFileSync(join(root, 'src/handoff/game3d/index.html'), 'utf8').replace('{{IMPORTMAP}}', () => importMap('../'))).replace('<!-- @lines -->', () => blockHTML(gameLines([], { modules: [], threeD: true }))));
// the index page: the package's files by what an agent wants of them
const clipSets = HANDOFF.filter(([to]) => to.startsWith('src/mocap/sets/'));
const SAY = { 'my-3d2dge.js': 'the full 2D engine, readable: the core and every module; every 2D page here loads it, and so does every 3D page, first',
  'my-3d2dge-agent.js': 'the agent edition: the essential engine, its header a short manual', 'my-3d2dge-3d.js': 'the 3D engine (an ES module): a three.js and Rapier world under a game; its header is the 3D manual, with a complete game',
  'vendor/': 'three.js r182 and Rapier 0.19.3, the libraries the 3D engine loads (their licences and checksums with them)',
  'API.md': 'the API card: read it whole', 'API-INDEX.md': 'every public 2D name, one line each: search it (3D names: the 3D manual)', 'AI_GUIDE.md': 'the guide: recipes for every genre, the look, heights, sessions: search it',
  'docs/ASSETS.md': 'the asset card: objects and materials as data (r.shape), the core library, writing one', 'docs/LANGUAGES.md': 'every word a line: a game in the player\'s own language',
  'game/index.html': 'the 2D template game: play it; game/game.js to copy, node game/test.mjs its headless test', 'game3d/index.html': 'the 3D template game (the 3D manual\'s quick start): served, node tools/check.mjs game3d/index.html; game3d/game.js to copy',
  'tools/check.mjs': 'plays a game in a browser (a 3D page served) and reports errors, screenshots and its snapshot', 'tools/filmstrip.mjs': 'records frames into one picture',
  'tools/replay.mjs': 'replays a recorded play session exactly', 'tools/lines.mjs': 'a page\'s words: puts the engine\'s lines in its game-lines block, --check checks it as the AI Hub will', 'tools/lines-scan.mjs': 'plays a page in the test language en-XA and lists words not from its lines',
  'tools/asset-find.mjs': 'searches the core library and the store: node tools/asset-find.mjs "tavern table"', 'tools/asset-sheet.mjs': 'draws an object in every view and says what reads badly',
  'tools/asset-set.mjs': 'cuts the few entries a game uses from the store\'s sets (asset-lib.mjs is theirs)', 'src/assets/README.md': `the asset store: ${sets.length} sets of objects and materials converted from CC0 libraries, and their catalogs`,
  'docs/CLIPS.md': 'the clip card: captured movement played on a figure by name (rig.clips.play), finding a clip, seeing it without a browser', 'clips/index.html': 'the clips example: a figure that plays clips by name; clips/game.js to copy, node clips/test.mjs its headless test',
  'tools/anim-find.mjs': 'searches every clip by words: node tools/anim-find.mjs "sit down"', 'tools/anim-strip.mjs': 'draws a clip\'s frames as a picture and says each in words, with no browser',
  'tools/anim-set.mjs': 'cuts the few clips a game plays into a small set of its own (mocap-lib.mjs and soft-canvas.mjs are theirs)',
  'src/mocap/mocap.js': `the clip player (its header its manual), the format it reads (readable.js) and ${clipSets.length} sets of clips with their catalogs (sets/, catalogs/)` };
const item = (href, text, say) => `<li><a href="${href}">${text}</a><span>${say}</span></li>`;
const linkList = (list, f) => list.map(x => `<a href="${f(x)[0]}">${f(x)[1]}</a>`).join(' ');
const GROUPS = [
  ['Start here', [item('README.md', 'README.md', 'what the package holds, 2D or 3D, which page to read, how to run and test a game'), item('API.md', 'API.md', SAY['API.md'])]],
  ['Games to start from', [
    `<li><a href="kits/README.md">kits/</a><span>the ${KITS.length} 2D genre kits, readable (each kit's game, kits/&lt;id&gt;.js, and the page that plays it; node kits/test.mjs runs them headless): ${linkList(KITS, k => ['kits/' + k.id + '.html', k.id])}</span></li>`,
    `<li><a href="kits/README.md">kits/3d-*</a><span>the ${KITS3D.length} 3D genre kits on the 3D engine, readable (kits/3d-&lt;id&gt;.js, and the page that plays it, served): ${linkList(KITS3D, k => ['kits/3d-' + k.id + '.html#' + k.id, '3d-' + k.id])}</span></li>`,
    item('game/index.html', 'game/', SAY['game/index.html']), item('game3d/index.html', 'game3d/', SAY['game3d/index.html']), item('clips/index.html', 'clips/', SAY['clips/index.html'])]],
  ['The engines', [...['my-3d2dge.js', 'my-3d2dge-agent.js', 'my-3d2dge-3d.js'].map(f => item(f, f, SAY[f])),
    `<li><a href="modules/${EVERY[0].name}.js">modules/</a><span>each module on its own, loaded after the engine (its header its manual; my-3d2dge.js has them all): ${linkList(EVERY, m => ['modules/' + m.name + '.js', m.name])}</span></li>`,
    item(VENDOR.find(f => /three.*VERSION\.json$/.test(f)), 'vendor/', SAY['vendor/'])]],
  ['Manuals', ['API-INDEX.md', 'AI_GUIDE.md', 'docs/ASSETS.md', 'docs/CLIPS.md', 'docs/LANGUAGES.md'].map(f => item(f, f, SAY[f]))],
  ['Tools', ['tools/check.mjs', 'tools/filmstrip.mjs', 'tools/replay.mjs', 'tools/lines.mjs', 'tools/lines-scan.mjs', 'tools/asset-find.mjs', 'tools/asset-sheet.mjs', 'tools/asset-set.mjs', 'tools/anim-find.mjs', 'tools/anim-strip.mjs', 'tools/anim-set.mjs'].map(f => item(f, f, SAY[f])).concat(item('package.json', 'package.json', 'pins Playwright for the tools'))],
  ['Assets', [item('src/assets/README.md', 'src/assets/', SAY['src/assets/README.md']), item('src/mocap/mocap.js', 'src/mocap/', SAY['src/mocap/mocap.js'])]]
];
writeFileSync(join(root, H, 'index.html'), fill(readFileSync(join(root, 'src/handoff/index.html'), 'utf8')).replace('{{FILES}}', () => GROUPS.map(([h, l]) => `<h2>${h}</h2>\n<ul>\n${l.join('\n')}\n</ul>`).join('\n')));
console.log('built ' + H + '/ (' + (HANDOFF.length + 6 + (KITS.length + KITS3D.length) * 2) + ' files)');
