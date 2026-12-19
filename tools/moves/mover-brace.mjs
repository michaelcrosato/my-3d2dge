// Bracing (engine/my-3d2dge.js: E.Mover's brace, section 17z, on the solids that move, section 21g): what the ground
// views' body feels of the floor it rides. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without brace there is no word of it, and with it the body moves as it
//      did, step for step (the switch only says)
//   2. a floor that moves evenly is no push; nor is the body's own walk across it, nor the ground
//   3. a floor that sets off at once is a jolt: bracing jumps up and dies away; it is thrown the way the floor did not
//      go, and the rig's state says brace, braceBy: 'floor' and braceDir from the way it faces
//   4. a floor that swings to and fro is a steady lean, greatest where it turns back; braceFull sets how hard is 1
//   5. a turntable leans it outward, the more the further from its middle
//   6. a lift that starts or stops pushes with no way on the ground: braceDir is null
//   7. on and off: stepping onto a floor that moves, and off one, is a jolt; landing on the floor it jumped from is none
//   8. a tremor: the game's to set, wherever it stands; bracing is that at the least, with no way to it
//   9. random input on a raft that wanders: every number a number, bracing between 0 and 1, the same run twice
// Usage: node tools/moves/mover-brace.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
// the test's own shapes: a raft 96 square and 2 high, a lift's deck 8 high, a round table to turn
E.SHAPES.braceRaft = { parts: [['box', 'oak', [0, 0, 0], [96, 96, 2]]] };
E.SHAPES.braceDeck = { parts: [['box', 'oak', [0, 0, 0], [64, 64, 8]]] };
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]), span = a => a.length ? `${a[0]} to ${a[a.length - 1]}` : 'never';
/** run a body on a floor: place(i, t) says where the solid is on step i ({ x, y, z, facing }); go(i, m) is its intent.
 *  br: bracing each step; dir: braceDir each step; rig: the rig's state each step */
function run(o, place, go, steps, { shape = 'braceRaft', at = [300, 240, 2], each = null } = {}) {
  const map = new E.TileMap({ w: 60, h: 40 }), p0 = place(0, 0), sol = map.solid(shape, p0.x, p0.y, p0.z || 0, p0.facing === undefined ? {} : { facing: p0.facing });
  const m = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2], r: 5, brace: true }, o)), R = { m, sol, map, br: [], dir: [], rig: [], pos: [], most: 0 };
  for (let i = 0; i < steps; i++) {
    const p = place(i, i * DT); map.moveSolid(sol, p.x, p.y, p.z, p.facing === undefined ? undefined : { facing: p.facing });
    m.update(DT, map, go ? go(i, m) : { move: [0, 0] }); const s = m.rigState();
    R.br.push(m.bracing || 0); R.dir.push(m.braceDir === undefined ? null : m.braceDir); R.rig.push(s); R.pos.push(m.x, m.y, m.z); R.most = Math.max(R.most, m.bracing || 0);
    if (each) each(i, m, R, s);
  }
  return R;
}
const STILL = () => ({ x: 300, y: 240 }), glide = v => (i, t) => ({ x: 300 + v * t, y: 240 });
// a raft that stands for 60 steps, then goes east at v
const setOff = v => (i, t) => ({ x: 300 + Math.max(0, i - 60) * DT * v, y: 240 });

console.log('\nBracing (engine/my-3d2dge.js, section 17z)\n');

console.log('1. asked for nothing');
{
  const go = (i, m) => ({ move: i % 200 < 100 ? [1, 0] : [0, 1], jumpPressed: i === 150, sprint: i > 250 });
  const off = run({ brace: false }, setOff(60), go, 400), none = run({ brace: undefined }, setOff(60), go, 400), on = run({}, setOff(60), go, 400);
  check('without brace there is no word of it: no field, and nothing in the rig\'s state', off.m.bracing === undefined && off.m.braceDir === undefined && off.rig.every(s => s.brace === undefined && s.braceBy === undefined && s.braceDir === undefined) && same(off.pos, none.pos));
  check('with it the body moves as it did, step for step', same(on.pos, off.pos) && on.most > .5);
}

console.log('2. no push');
{
  const even = run({}, glide(60), null, 300), walk = run({}, STILL, i => ({ move: i < 120 ? [1, 0] : [0, 1], sprint: i > 60 }), 300);
  check('a floor that moves evenly is none, once it is under way', even.br.slice(60).every(v => v < .02) && even.rig.slice(60).every(s => s.brace === undefined) && even.m.riding === even.sol, `bracing ${f2(Math.max(...even.br.slice(60)))} at the most after half a second`);
  check('nor is its own walk across a floor that stands', walk.most === 0 && walk.rig.every(s => s.brace === undefined));
  const map = new E.TileMap({ w: 30, h: 30 }), m = new E.Mover({ x: 100, y: 100, brace: true }); let most = 0; for (let i = 0; i < 300; i++) { m.update(DT, map, { move: i < 150 ? [1, 0] : [-1, 0], sprint: true, jumpPressed: i === 80 }); most = Math.max(most, m.bracing); }
  check('nor the ground: a run, a turn and a jump on a map with no solid', most === 0 && m.bracing === 0 && m.braceDir === null);
}

console.log('3. a floor that sets off at once');
{
  const R = run({}, setOff(60), null, 240), peak = R.br.indexOf(R.most), gone = R.br.findIndex((v, i) => i > peak && v < .02);
  check('is a jolt: bracing jumps up on the step it goes, and dies away', R.br[59] === 0 && peak >= 60 && peak <= 62 && R.most > .9 && gone - peak > 15 && gone - peak < 70 && R.br[239] < .001, `0 before, ${f2(R.most)} on step ${peak}, under .02 by step ${gone}`);
  check('it is thrown the way the floor did not go: braceDir is west when the raft sets off east', near(Math.abs(R.dir[peak]), Math.PI, 1e-6), `braceDir ${f2(R.dir[peak])}`);
  const s = R.rig[peak];
  check('the rig\'s state says brace (its bracing), braceBy: \'floor\' and braceDir from the way it faces', s.brace === R.br[peak] && s.braceBy === 'floor' && near(Math.abs(s.braceDir), Math.PI, 1e-6) && R.rig.every((t, i) => (t.brace !== undefined) === (R.br[i] > .02)), JSON.stringify({ brace: +f2(s.brace), braceBy: s.braceBy, braceDir: +f2(s.braceDir) }));
  // facing north (-y), a push west is to its left hand: - ; facing south, to its right: +
  const north = run({ facing: -Math.PI / 2 }, setOff(60), null, 70).rig[61], south = run({ facing: Math.PI / 2 }, setOff(60), null, 70).rig[61];
  check('braceDir is + toward its right hand: thrown west, a body that faces north says to its left and one that faces south to its right', near(north.braceDir, -Math.PI / 2, 1e-6) && near(south.braceDir, Math.PI / 2, 1e-6), `${f2(north.braceDir)} and ${f2(south.braceDir)}`);
  const stop = run({}, (i, t) => ({ x: 300 + Math.min(i, 120) * DT * 60, y: 240 }), null, 200);
  check('a floor that stops at once throws it on the way it was going', stop.br[122] > .9 && near(stop.dir[122], 0, 1e-6), `bracing ${f2(stop.br[122])}, braceDir ${f2(stop.dir[122])}`);
  const said = stop.rig.map(t => t.braceDir).filter(v => v !== undefined);
  check('straight ahead the rig is told .0001, never 0 (which another screen is not sent, and no way is a floor that only shakes)', said.length > 5 && said.every(v => v !== 0) && stop.rig[122].braceDir === 1e-4, `${said.length} steps, told ${stop.rig[122].braceDir}`);
}

console.log('4. a floor that swings to and fro');
{
  // x = 300 + 40 sin(2t): its speed changes by 160 sin(2t) at the most
  const sway = (i, t) => ({ x: 300 + 40 * Math.sin(2 * t), y: 240 }), R = run({}, sway, null, 720), late = R.br.slice(240);
  const hi = Math.max(...late), lo = Math.min(...late), at = 240 + late.indexOf(hi), x = R.sol.x;
  check('is a steady lean that comes and goes with the swing', hi > .4 && hi < .6 && lo < .08, `bracing between ${f2(lo)} and ${f2(hi)} (160 of 300 at the most)`);
  const far = Math.abs(40 * Math.sin(2 * at * DT));
  check('greatest where the floor turns back, and thrown outward there', far > 34 && Math.abs(Math.abs(R.dir[at]) - (Math.sin(2 * at * DT) > 0 ? 0 : Math.PI)) < 1e-6, `greatest on step ${at}, the floor ${f1(far)} from its middle of 40`);
  const soft = run({ braceFull: 600 }, sway, null, 720), hard = run({ braceFull: 150 }, sway, null, 720);
  check('braceFull sets how hard a push is 1', near(Math.max(...soft.br.slice(240)), hi / 2, .01) && Math.max(...hard.br.slice(240)) > .99, `${f2(Math.max(...soft.br.slice(240)))} with braceFull 600, ${f2(Math.max(...hard.br.slice(240)))} with 150`);
}

console.log('5. a turntable');
{
  // a table turning 1.5 radians a second about (300, 240): a body 30 from its middle is pulled round at 30 * 1.5 * 1.5 = 67.5
  const turn = (i, t) => ({ x: 300, y: 240, facing: 1.5 * t }), near30 = run({}, turn, null, 360, { at: [330, 240, 2] }), near10 = run({}, turn, null, 360, { at: [310, 240, 2] });
  const a = near30.br.slice(120), b = near10.br.slice(120), m = near30.m, out = Math.atan2(m.y - 240, m.x - 300);
  check('leans it outward: thrown away from the middle', Math.min(...a) > .18 && Math.max(...a) < .27 && Math.abs(E.angDiff ? E.angDiff(near30.dir[359], out) : near30.dir[359] - out) < .2, `bracing ${f2(a[a.length - 1])} (67.5 of 300), thrown at ${f2(near30.dir[359])} where outward is ${f2(out)}`);
  check('the more the further from its middle', Math.max(...b) < Math.min(...a) / 2 && Math.max(...b) > .04, `${f2(b[b.length - 1])} at 10 from the middle, ${f2(a[a.length - 1])} at 30`);
}

console.log('6. a lift');
{
  const lift = (i, t) => ({ x: 300, y: 240, z: Math.max(0, Math.min(i, 180) - 60) * DT * 50 }), R = run({}, lift, null, 300, { shape: 'braceDeck', at: [300, 240, 8] });
  check('that starts or stops pushes, with no way on the ground: braceDir is null, and the rig is told no braceDir', R.br[61] > .9 && R.dir[61] === null && R.rig[61].brace > .9 && R.rig[61].braceBy === 'floor' && !('braceDir' in R.rig[61]) && R.br[182] > .9 && R.dir[182] === null, `bracing ${f2(R.br[61])} as it starts, ${f2(R.br[182])} as it stops`);
  check('rising evenly between, it is no push, and the body rides it up', Math.max(...R.br.slice(120, 178)) < .02 && near(R.m.z, 8 + 50, 1e-6) && R.m.onGround, `it stands ${f1(R.m.z)} up`);
}

console.log('7. on and off');
{
  // a raft passing east at 50; the body walks north onto it from the floor beside it
  const pass = (i, t) => ({ x: 200 + 50 * t, y: 240 }); let on = -1, off = -1;
  const R = run({}, pass, (i, m) => ({ move: on < 0 || (i > on + 60 && off < 0) ? [0, -1] : [0, 0] }), 600, { at: [260, 330, 0], each: (i, m) => { if (on < 0 && m.riding) on = i; if (on >= 0 && off < 0 && i > on + 30 && !m.riding && m.onGround) off = i; } });
  check('stepping onto a floor that moves is a jolt, thrown back the way it came from', on > 0 && Math.max(...R.br.slice(on, on + 4)) > .9 && near(Math.abs(R.dir[on + 1]), Math.PI, 1e-6), `on it on step ${on}: bracing ${f2(Math.max(...R.br.slice(on, on + 4)))}`);
  check('and stepping off one is too, thrown on the way it was carried', off > on && Math.max(...R.br.slice(off, off + 4)) > .9 && near(R.dir[off + 1], 0, 1e-6), `off it on step ${off}: bracing ${f2(Math.max(...R.br.slice(off, off + 4)))}`);
  let up = -1, down = -1; const J = run({}, glide(60), i => ({ move: [0, 0], jumpPressed: i === 120 }), 300, { each: (i, m) => { if (up < 0 && !m.onGround) up = i; if (up >= 0 && down < 0 && m.onGround) down = i; } });
  check('landing on the floor it jumped from is none: it kept the floor\'s speed in the air', up > 0 && down > up + 40 && J.m.riding === J.sol && Math.max(...J.br.slice(up, down + 30)) < .02, `in the air ${up} to ${down - 1}, bracing ${f2(Math.max(...J.br.slice(up, down + 30)))} at the most`);
}

console.log('8. a tremor');
{
  const map = new E.TileMap({ w: 30, h: 30 }), m = new E.Mover({ x: 100, y: 100, brace: true }); m.tremor = .6; m.update(DT, map, {}); const s = m.rigState();
  check('is the game\'s to set, wherever it stands: bracing is that, with no way to it', m.bracing === .6 && m.braceDir === null && s.brace === .6 && s.braceBy === 'floor' && !('braceDir' in s));
  m.tremor = 0; m.update(DT, map, {});
  check('and gone when the game says so', m.bracing === 0 && m.rigState().brace === undefined);
  const R = run({}, setOff(60), (i, m) => { m.tremor = .3; return { move: [0, 0] }; }, 240);
  check('on a floor that jolts, the greater of the two: the jolt with its way, then the tremor with none', R.br[61] > .9 && R.dir[61] !== null && near(R.br[239], .3) && R.dir[239] === null);
}

console.log('9. random input');
{
  const go = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, said = 0, t = 0, px = 300, py = 240, vx = 0, vy = 0, a = 0; const out = [];
    const map = new E.TileMap({ w: 60, h: 40 }), sol = map.solid('braceRaft', px, py, 0), m = new E.Mover(Object.assign({ x: 300, y: 240, z: 2, r: 5, brace: true }, o));
    for (let i = 0; i < 20000; i++) {
      if (i % 90 === 0) { vx = (rnd() - .5) * 120; vy = (rnd() - .5) * 120; }
      px = Math.max(120, Math.min(840, px + vx * DT)); py = Math.max(120, Math.min(520, py + vy * DT)); a += (rnd() < .5 ? .4 : 0) * DT; map.moveSolid(sol, px, py, 0, { facing: a });
      if (i % 30 === 0) { const d = rnd() * 6.283; c = { move: rnd() < .4 ? [0, 0] : [Math.cos(d) * .5, Math.sin(d) * .5], jumpPressed: rnd() < .2, crouch: rnd() < .05 }; } else c = Object.assign({}, c, { jumpPressed: false });
      m.update(DT, map, c); const st = m.rigState();
      for (const v of [m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.bracing]) if (!Number.isFinite(v)) bad++;
      if (m.bracing < 0 || m.bracing > 1 || (m.braceDir !== null && !Number.isFinite(m.braceDir))) bad++; if (st.brace !== undefined) { said++; if (st.braceBy !== 'floor') bad++; }
      if (m.inHazard) m.respawn(); out.push(m.x, m.y, m.z, m.bracing);
    }
    return { out, bad, said };
  };
  for (const o of [{}, { analog: true }, { acrobatics: true, lively: true, landBySpeed: true, walkOff: true, traction: true, hillSlide: true }]) {
    const A = go(5, o), B = go(5, o);
    check(`${JSON.stringify(o)} with brace: 20000 steps on a raft that wanders and turns`, A.bad === 0 && same(A.out, B.out) && A.said > 500, `numbers out of bounds ${A.bad}, the same run twice ${same(A.out, B.out)}, steps the rig was told brace ${A.said}`);
  }
}
check('the engine warned of nothing', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nmover-brace: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-brace: all passed');
process.exit(problems.length ? 1 : 0);
