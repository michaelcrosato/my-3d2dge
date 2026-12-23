// Determinism under the harness (D4). Each case plays a fight twice through
// tools/filmstrip.mjs --seed (a virtual clock of exact 1/60 s frames, a seeded Math.random, no sound, controller or GPU)
// and the two runs must match pixel for pixel. A difference means the game read time or randomness the harness doesn't
// control (crypto, a real-time clock outside the loop, an event from outside the page): find it before it costs an agent
// a bug that won't reproduce. Usage: node tools/determinism-test.mjs [--only emberdeep-moves,emberdeep-void]   (run node tools/build.mjs
// first; CHROMIUM_PATH picks a browser; a case there is none of ends the run). Exit code 1 on a difference. The strips: check-output/determinism/<case>.png (run A, run B, and A
// dimmed with the differing pixels in magenta).
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { asked, options } from './asked.mjs';

const ed = code => `eval:{ const e = window.__ed, h = e.ED.hero; ${code} }`;
const CASES = [   // [name, page, steps (' | ' between them), seed]
  // Emberdeep: a pack spawned beside the hero on depth 3 (AI, combat rolls, loot, particles, a perfect dodge's slow motion)
  ['emberdeep', 'examples/emberdeep.html#depth-3', ['wait:3500', ed('e.spawnPack(h.x + 44, h.y + 10, { n: 6, instant: true });'), 'wait:300', 'rec:24:10',
    ed('e.useSlot(h, 0);'), 'wait:700', ed('e.useSlot(h, 0);'), 'wait:700', ed('e.useSlot(h, 1);'), 'wait:900', 'press:Space', 'wait:600', ed('e.useSlot(h, 0);'), 'wait:2000'], 7],
  // Emberdeep's moves (24-moves.js; Part G): a pack spawned by a keg, the hero lifts it and throws it into them (the
  // flight, the blast, the kegs it sets off), then a crushing blow throws him off his feet and he gets up blinking, then
  // he swims a canal (the first depth with the fourteenth's floodwater) and climbs out
  ['emberdeep-moves', 'examples/emberdeep.html?mechs=flood#depth-1', ['wait:3500', ed('const k = e.ED.L.things.filter(t => t.kind === "keg" && !t.dead).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0]; e.spawnPack(k.x + 70, k.y + 10, { n: 4, instant: true }); e.MOV.stage("throw");'), 'rec:40:9',
    'wait:1800', ed('e.MOV.stage("knock");'), 'wait:1800', ed('if (!e.MOV.stage("swim")) throw new Error("no canal to swim");'), 'down:KeyD', 'wait:1200', 'up:KeyD', 'wait:900'], 5],
  // and over the void (G-4): a roll's end at a lip, hung from and climbed, a rope swung, with a pack at the bank of it, then a
  // zip line ridden and rolled out of (the Sundered Bridges with the launch pads of the thirteenth depth)
  ['emberdeep-void', 'examples/emberdeep.html?mechs=launch#depth-3', ['wait:3500', ed('e.spawnPack(h.x + 60, h.y + 10, { n: 4, instant: true }); if (!e.MOV.stage("ledge")) throw new Error("no lip");'), 'rec:40:8',
    'wait:1900', ed('if (!e.MOV.stage("rope")) throw new Error("no rope");'), 'wait:2200', ed('if (!e.MOV.stage("cable")) throw new Error("no line");'), 'wait:3600'], 5],
  // a starter game, what models copy: the shooter slice's first wave comes in, the ship firing as it weaves, then a bomb
  ['shooter', 'dist/kits/my-3d2dge-shooter.html#shooter', ['wait:3600', 'rec:16:6', 'down:Space', 'down:ArrowLeft', 'wait:900', 'up:ArrowLeft', 'down:ArrowUp', 'wait:900',
    'press:KeyX', 'wait:900', 'up:ArrowUp', 'up:Space', 'wait:600'], 3],
  // two players on one keyboard (the players suite's page): player 2 drops in on the right half (2), and the two walk toward
  // each other (in view, the camera holding the arena's middle) and strike
  ['players-2p', 'tools/fixtures/players.html?join=1', ['wait:800', 'press:Digit2', 'wait:300', 'rec:16:6', 'down:KeyD', 'down:ArrowLeft', 'wait:900', 'up:KeyD', 'up:ArrowLeft',
    'press:KeyF', 'wait:200', 'press:Period', 'wait:200', 'press:KeyF', 'wait:900', 'down:KeyW', 'down:ArrowDown', 'wait:600', 'up:KeyW', 'up:ArrowDown', 'wait:600'], 3]
];

options(['only']); const ONLY = asked('only', CASES.map(c => c[0]), 'case');
mkdirSync('check-output/determinism', { recursive: true });
const failed = [];
for (const [name, page, steps, seed] of CASES.filter(c => ONLY.includes(c[0]))) {
  console.log(`\n${name}: ${page}, seed ${seed}, recorded twice`);
  const r = spawnSync('node', ['tools/filmstrip.mjs', page, '--seed', String(seed), '--steps', steps.join(' | '), '--compare', page,
    '--out', `check-output/determinism/${name}.png`, '--scale', '1', '--expect-same'], { stdio: 'inherit' });
  if (r.status !== 0) failed.push(name);
}
console.log(failed.length ? `\nFAILED: ${failed.join(', ')} played differently with the same seed and steps` : '\nall passed: the same seed and steps give the same pixels');
process.exit(failed.length ? 1 : 0);
