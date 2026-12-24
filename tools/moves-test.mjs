// The moves suite: the engine's bodies move by move, each case scripted with no browser at the engine's own 120 steps a
// second. Each move's suite is a file of its own in tools/moves/, its header its manual (what it holds and how):
//   E.Platformer, the side views (section 16): acrobatics, footing, grab, knock, lively, platformer-verbs (what the ground views' body does with its hands and legs, done from the side: 37)
//   E.Mover, the ground views (section 17): ladder, mover-acrobatics, mover-aim, mover-air, mover-analog, mover-bed,
//     mover-blade, mover-bonk, mover-brace, mover-bump, mover-carry, mover-chair-table, mover-clearance, mover-climb,
//     mover-cover, mover-crouchslide, mover-doors, mover-drag, mover-edge, mover-faceto, mover-forces, mover-grab,
//     mover-grip, mover-guard, mover-hands-full, mover-hatch, mover-hide, mover-high, mover-hot, mover-jump, mover-kneel, mover-knock,
//     mover-land, mover-ledge, mover-light, mover-lively, mover-off-hand, mover-operate, mover-pump, mover-rap, mover-reach,
//     mover-roll, mover-seat, mover-seat-arms, mover-seat-front, mover-setdown, mover-sheathe, mover-sidle,
//     mover-slide, mover-stairs, mover-startle, mover-stumble, mover-sweep, mover-swim, mover-under, mover-vault,
//     mover-ways, mover-window,
//     pole, rail, shove, swing
//     and its chains of moves, the speed measured at every join (the plan's rule of feel 3; 19o, 19p): chain
//   both bodies: ailments (what ails them, section 28, and its pictures and skins), breakfall, falls (down by the side he was struck, dying, thrown over, down a wall, and up again: 25), grip, hit-sides, hung (by its hands, the ground told), plunge, stomp, twirl; what a body rides (21g): ride; the Humanoid's head
//     (11b): lookat, lively-head; its gestures (11f): gestures; those of the whole body, the feelings and signs, and the music's beat: whole-body; the dances,
//     two hand in hand, the instruments and what a figure holds (29): dance-music; a thing given and taken (11h): handover;
//     a thing read, and one held up and turned (19w): read-examine; a bite and a drink (11n): eat-drink
//   two bodies at once (26): pairs (the takedown, the finishers, the throw, one carried over another's head, which of them fits)
//     and one that has hold of another, or is ridden against its will (31): holds
//   what pushes back (34): heavy (a pillar, a table, a chain, a gate, a door held shut, a windlass, a capstan, a cart, a boulder, a tug of war: on any two objects, by words, and a tile map's own worked by a Mover)
//   animals (33): beasts (how they go, what they do, a foe, a friend, ridden);  the work of both hands (32): tools (a stroke of each, what is pulled up and shaken, an animal stroked, coaxed and carried)
//   two who help each other (36): friends (carried over a shoulder, on the back, in both arms, taken up and set down; a hand up, the crawl; a five, a hug, a handshake, two mugs; led; up a wall)
//   a ball, and the rest of section 38: catching (caught and thrown back, a keeper's dive, a throw, a bowl, a bat, a club and a putter; walks with a mood; the last breath and the shore; a wall, a desk, a glass, a sail; a door kicked in, a chest, the last steps, the way down)
//   what a body is, both of them and the figure (11m): mass (how heavy, how big, what it can do)
//   the ground they walk (13c, 13e): depth, slopes
//   the end of a move, both bodies, and the figure's first step out of it (11g, 19r): stride; its feet where they stand (11i): feet; its hands on things (11j): contacts; on a slope, a start and
//     a stop (11k): walk; under the water, up over a lip, a lip reached for and a duck (11p, 11e, 17b, 17j): over-under
//   what a figure did in a step, both bodies (11l): events
//   what its other hand holds, a weapon in both, a board (30): off-hand (the figure), mover-off-hand (the body's rules)
//   along a wall, round a bar, on a rope, a rail, a board, skates, a sledge, its belly, and a hook (35): ways (the figure, the actions), mover-ways (the body's rules)
//   what the player carries (5, 10l, 21): slots (the quick slots and the wheel); the use button (21): use
//   where the player aims (10): aim (the right stick through the view, else the mouse)
//   one scene in several views at once (10, 10j): views (a split screen with a view to each viewport); a tile map from the side (13g): from-side (the line it is cut at, what gives way, the earth, marks on the ground)
//   who is drawn before a long shape and who behind it (21e, 21g): long-shapes (a door's leaf, a fence, a cart, a counter)
// This runs them in turn in one process (they once were 22 suites of the runner, each a process of its own): each loads
// the engine as it does alone (tools/engine-lib.mjs: a context of its own, its own console for the engine's warnings), its
// checks printed under its name, then a line for each with how long it took. A suite dropped into the folder runs with
// the others. node tools/moves/<name>.mjs runs one alone, as before.
// Usage: node tools/moves-test.mjs [name ...] [--part 1/3]   (needs no build and no browser; every one named runs, or a third
// of them all; exit code 1 when one fails, 2 for a name that is no suite)
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { refuse, share } from './asked.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'moves'), all = readdirSync(dir).filter(f => f.endsWith('.mjs')).map(f => f.slice(0, -4)).sort();
const args = process.argv.slice(2), at = args.indexOf('--part'), part = at < 0 ? [] : args.splice(at, 2), odd = args.filter(n => !all.includes(n));
if (odd.length) refuse(`no suite ${odd.map(n => `"${n}"`).join(', ')} in tools/moves/. There are ${all.join(', ')}`);
const names = share(args.length ? args : all, part);

// a suite ends with process.exit(code) (or simply ends, passed): here that ends its turn, not the run
const exit = process.exit, t0 = Date.now(), done = [];
class Ended { constructor(code) { this.code = code; } }
for (const name of names) {
  console.log(`\n▶ ${name} (tools/moves/${name}.mjs)`);
  const t = Date.now(); let code = 0;
  process.exit = c => { throw new Ended(c || 0); };
  try { await import(pathToFileURL(join(dir, name + '.mjs')).href); }
  catch (e) { if (e instanceof Ended) code = e.code; else { code = 1; console.log(`  FAIL ${name} threw: ${e && e.stack || e}`); } }
  finally { process.exit = exit; }
  done.push({ name, ok: code === 0, s: (Date.now() - t) / 1000 });
}
const failed = done.filter(d => !d.ok);
console.log('\n' + done.map(d => `${d.ok ? 'ok  ' : 'FAIL'} ${d.name.padEnd(17)} ${d.s.toFixed(1)} s`).join('\n'));
console.log(failed.length ? `\nmoves: FAILED ${failed.map(d => d.name).join(', ')} (${failed.length} of ${done.length})` : `\nmoves: all ${done.length} passed in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
exit(failed.length ? 1 : 0);
