// The Platformer's footing (E.PlatformMap, section 16; E.Platformer, sections 16b to 16d): what the ground under the side
// views' body does to it, each case scripted with no browser, at the engine's own 120 steps a second. Five faults stood
// here (docs/HANDOFF-MOVES.md, 0.21 to 0.25): each has its case, and beside it what had to stay as it was; the sixth came
// with the stick.
//   1. a ladder's top: down climbs down it, with a crouch of its own too (crouch, momentum, acrobatics); beside the
//      ladder down still ducks, and up the ladder is what it was
//   2. momentum on a slope: from rest the stick takes it up, either way, on a steep slope and a gentle one; let go, it
//      comes to rest; a slide back down is braked, then climbed; on the flat a turn brakes to nothing as it did
//   3. a belt: run against, on the step its own speed is the belt's, it keeps its speed; a wall on a belt still stops
//      it; thrown down on a belt, its slide is its own all the way
//   4. a dash off a ledge: level over a gap, onto a far edge of its own height; down a slope it keeps to the ground;
//      over a pit it falls when the dash is over
//   5. a slope of one cell to a row: bodies 8, 9 and 12 wide, at a run and at twice that, go up it without a stop and
//      down again; a block a slope does not reach, a wall on the block it does reach, and a block on the flat still
//      stop it. And it is on the slope's own line from its foot to its top, up and down, at a walk and a run, on a slope of two
//      cells to a row too: at no step is its height off the line, or changed by more than it went along (it went up
//      in a jump of half its width at each block's corner, and down in one; at a walk down it went in a sawtooth). A
//      jump at a run with its edge already under a block's corner meets no wall; with stepUp 0 it still comes to the
//      top; let down from the air beside a corner it lands on the slope; standing there it stands still. A body lower
//      than half its width has its head in under that corner too: a jump anywhere on a slope's cell rises and meets no
//      ceiling (it was put under the slope, in the floor); under a slope, in a gap below the block, it still meets the block
//   6. a stick pushed part way (a pad's; right and up held is .71 of each): against a wall, at a ledge, clinging, kicking off
//      a hang it does what a full one does, and faces one side or the other
//   7. random input over all of it: every number a number, the body never in a wall, the same run from the same seed
// Usage: node tools/moves/footing.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const E = load({ modules: [], console: quiet });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, T = 16, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
const TYPES = { 1: { style: 'stone' }, 2: { kind: 'ladder' }, 3: { kind: 'slope', dir: 1 }, 4: { kind: 'slope', dir: -1 }, 5: { carry: -60 }, 6: { carry: -64 }, 7: { kind: 'slope', from: 0, to: .5 }, 8: { kind: 'slope', from: .5, to: 1 }, 9: { carry: 60 }, 10: { carry: 0 } };
const LEGEND = { '#': 1, H: 2, '/': 3, '\\': 4, c: 5, d: 6, a: 7, b: 8, e: 9, p: 10, '@': 'hero' };
/** a level and a body on it: at its '@', or at o.x, o.z */
function stage(E, rows, o = {}, types = TYPES) {
  const wide = Math.max(...rows.map(r => r.length)), map = new E.PlatformMap({ rows: rows.map(r => r.padEnd(wide)), legend: LEGEND, types }), at = map.find('hero') || { x: 0, z: 0 };
  return { map, hero: new E.Platformer(Object.assign({ x: at.x, z: at.z, w: 8, h: 22 }, o)) };
}
/** n steps: go(i, hero) is step i's intent, each(i, hero) sees the step done */
function run(S, n, go, each) { for (let i = 0; i < n; i++) { S.hero.update(DT, S.map, (go && go(i, S.hero)) || {}); if (S.map.update) S.map.update(DT); if (each) each(i, S.hero); } return S.hero; }
/** a slope of one cell to a row, n rows high, rising to the right from column 4 (mirror: to the left), flat for 8 on top */
const stair = (n, mirror) => { const wide = 4 + n + 8, rows = [' '.repeat(wide), ' '.repeat(wide)]; for (let r = n; r >= 1; r--) rows.push(' '.repeat(3 + r) + '/' + '#'.repeat(n - r + 8)); rows.push('#'.repeat(wide)); return mirror ? rows.map(r => [...r].reverse().join('').replace(/\//g, '\\')) : rows; };
/** a slope of two cells to a row (a, b), n rows high, rising to the right from column 4 */
const ramp = n => { const wide = 4 + 2 * n + 8, rows = [' '.repeat(wide), ' '.repeat(wide)]; for (let r = n; r >= 1; r--) rows.push(' '.repeat(4 + 2 * (r - 1)) + 'ab' + '#'.repeat(2 * (n - r) + 8)); rows.push('#'.repeat(wide)); return rows; };

console.log('1. a ladder\'s top');
{
  const rows = ['', '   @', '###H######', '   H', '   H', '##########'];
  for (const o of [{}, { crouch: true }, { momentum: true }, { acrobatics: true }, { crouch: true, acrobatics: true }]) {
    const S = stage(E, rows, o), name = JSON.stringify(o); run(S, 30); const z0 = S.hero.z; let climbed = false, ducked = false;
    run(S, 240, () => ({ down: true }), (i, h) => { if (h.climbing) climbed = true; if (h.crouching && h.z > 2 * T) ducked = true; });
    check(`${name}: down on a ladder's top climbs down it`, z0 === 4 * T && climbed && !ducked && Math.abs(S.hero.z - T) < .01, `stood at ${f1(z0)}, climbed ${climbed}, ducked on top ${ducked}, at ${f1(S.hero.z)} after 2 s`);
    run(S, 20); let up = false; run(S, 360, () => ({ up: true }), (i, h) => { if (h.climbing) up = true; });
    check(`${name}: and up it again, to stand on its top`, up && Math.abs(S.hero.z - 4 * T) < .01 && S.hero.onGround && !S.hero.climbing, `at ${f1(S.hero.z)}, on the ground ${S.hero.onGround}`);
  }
  for (const o of [{ crouch: true }, { momentum: true }]) {
    const S = stage(E, rows, o); S.hero.x = 7.5 * T; run(S, 30); run(S, 30, () => ({ down: true }));
    check(`${JSON.stringify(o)}: beside the ladder down still ducks`, !!S.hero.crouching && S.hero.h === 11 && !S.hero.climbing && S.hero.z === 4 * T, `crouching ${!!S.hero.crouching}, h ${S.hero.h}`);
  }
}

console.log('2. momentum on a slope');
{
  const on = { momentum: true };
  for (const [name, rows, x, z, dir] of [['a steep slope, rising right', stair(14), 4 * T + 8, T + 8, 1], ['a steep slope, rising left', stair(14, true), 26 * T - 4 * T - 8, T + 8, -1], ['a gentle slope', ramp(7), 4 * T + 8, T + 4, 1]]) {
    const P = stage(E, rows, { x, z }), M = stage(E, rows, Object.assign({ x, z }, on));
    run(P, 60); run(M, 60); const x0 = M.hero.x, still = M.hero.onGround && M.hero.vx === 0;
    run(P, 240, () => ({ x: dir })); run(M, 240, () => ({ x: dir }));
    const plain = (P.hero.x - x) * dir, went = (M.hero.x - x0) * dir;
    check(`${name}: at rest on it, the stick takes it up`, still && went > 150 && went <= plain, `2 s of the stick: ${f1(went)} (${f1(plain)} with no momentum)`);
    run(M, 120); const x1 = M.hero.x; run(M, 120);
    check(`${name}: let go, it comes to rest`, Math.abs(M.hero.x - x1) < .5 && M.hero.vx === 0 && M.hero.onGround, `moved ${f2(M.hero.x - x1)} in its second second`);
  }
  {
    const S = stage(E, stair(14), Object.assign({ x: 10 * T + 8, z: 7 * T + 8 }, on)); run(S, 60); S.hero.vx = -60; let low = 0, turned = -1;
    run(S, 240, () => ({ x: 1 }), (i, h) => { low = Math.min(low, h.vx); if (turned < 0 && h.vx > 0) turned = i; });
    check('sliding back down, the stick up it: braked, then climbed', low < -40 && turned > 0 && turned < 30 && S.hero.vx > 60, `slowest ${f1(low)}, going up from step ${turned}, ${f1(S.hero.vx)} after 2 s`);
  }
  {
    const S = stage(E, ['', '', '  @', '#'.repeat(60)], on); run(S, 180, () => ({ x: 1 })); const v0 = S.hero.vx, seen = [];
    run(S, 10, () => ({ x: -1 }), (i, h) => seen.push(h.vx));
    const want = []; let v = v0; for (let i = 0; i < 10; i++) { v = v > 0 ? Math.max(0, v - 1100 * 1.3 * DT) : Math.max(-95, v - 900 * DT); want.push(v); }
    check('on the flat a turn brakes to nothing, then goes the other way, as it did', v0 === 95 && seen.every((q, i) => q === want[i]) && seen.includes(0), `from ${f1(v0)}: ${seen.map(f1).join(' ')}`);
  }
}

console.log('3. a belt');
{
  const floor = (ch, n = 60) => ['', '', '   @', '###' + ch.repeat(n) + '###'];
  for (const [ch, name, least] of [['c', 'a belt of 60', 100], ['d', 'a belt of 64', 95]]) {
    const S = stage(E, floor(ch), { run: 100 }); S.hero.x = 20 * T; run(S, 20); const x0 = S.hero.x; let zeroed = 0;
    run(S, 360, () => ({ x: 1 }), (i, h) => { if (i > 0 && h.vx === 0) zeroed++; });
    check(`${name} against a run of 100: it keeps its speed`, S.hero.vx === 100 && !zeroed && S.hero.x - x0 > least, `3 s: ${f1(S.hero.x - x0)} forward, its own speed ${f1(S.hero.vx)}, steps at nothing ${zeroed}`);
  }
  {
    const S = stage(E, ['', '', '   @', '###' + 'e'.repeat(10) + '#', '#'.repeat(14)].map((r, i) => i === 2 ? r.padEnd(13) + '#' : r), {}); S.hero.x = 6 * T; run(S, 240);
    const wall = 13 * T - 4, there = Math.abs(S.hero.x - wall) < .01;
    check('a belt carries it to a wall, where it stops', there && S.hero.vx === 0 && S.hero.hitWall === 1, `at ${f2(S.hero.x)} (the wall holds it at ${wall}), its speed ${f1(S.hero.vx)}`);
    run(S, 60, () => ({ x: 1 }));
    check('and run at that wall, it stays there with no speed of its own', Math.abs(S.hero.x - wall) < .01 && S.hero.vx === 0, `at ${f2(S.hero.x)}, its speed ${f1(S.hero.vx)}`);
  }
  {
    const slide = carry => { const S = stage(E, floor('p', 90), {}, Object.assign({}, TYPES, { 10: { carry } })), V = [], G = []; S.hero.x = 40 * T; run(S, 20); S.hero.knock(1, { down: true }); run(S, 150, null, (i, h) => { V.push(h.vx); G.push(h.onGround && h.downed); }); return { V, G }; };
    // (the first step of its slide: with no belt its speed after it is A.V[k], so a belt of that against it makes the sum nothing)
    const A = slide(0), k = A.G.findIndex((g, i) => i > 0 && A.G[i - 1]), B = slide(-A.V[k]), off = B.V.findIndex((v, i) => Math.abs(v - A.V[i]) > 1e-6);
    check('thrown down on a belt, its slide is its own on the step the belt\'s speed is its own', k > 0 && A.V[k] > 30 && off < 0, k > 0 ? `on step ${k} its speed is ${f2(A.V[k])}, the belt's ${f2(-A.V[k])}: ${off < 0 ? 'the same slide to its end' : `it differs from step ${off} (${f2(B.V[off])} for ${f2(A.V[off])})`}` : 'it never slid');
  }
}

console.log('4. a dash off a ledge');
{
  const o = { dash: 260 };
  {
    const S = stage(E, ['', '', '  @', '########  ########', '########  ########'], o); S.hero.x = 7 * T; run(S, 20); const z0 = S.hero.z; let low = 1e9, wall = 0, air = 0;
    run(S, 26, i => ({ dash: i === 0 }), (i, h) => { low = Math.min(low, h.z); if (h.hitWall) wall++; if (!h.onGround) air++; });
    check('over a gap of two cells it flies level, onto the far edge', z0 === 2 * T && low === z0 && !wall && air > 8 && S.hero.onGround && S.hero.x > 10 * T, `lowest ${(low - z0).toFixed(4)} under the ledge, ${air} steps in the air, at a wall ${wall}, ends at x ${f1(S.hero.x)} on the ground ${S.hero.onGround}`);
  }
  {
    const S = stage(E, ['', '', '  @', '########\\', '#########\\', '################', '################', '################'], o); S.hero.x = 7 * T; run(S, 20); const z0 = S.hero.z; let air = 0;
    run(S, 26, i => ({ dash: i === 0 }), (i, h) => { if (!h.onGround) air++; });
    check('down a slope it keeps to the ground', z0 === 5 * T && !air && S.hero.z === 3 * T && S.hero.x > 10 * T, `${air} steps in the air, ${f1(z0 - S.hero.z)} down, at x ${f1(S.hero.x)}`);
  }
  {
    const S = stage(E, ['', '', '  @', '########' + ' '.repeat(12) + '####', '########' + ' '.repeat(12) + '####', '', '', '#'.repeat(24)], o); S.hero.x = 7 * T; run(S, 20); const z0 = S.hero.z; let low = 1e9;
    run(S, 26, i => ({ dash: i === 0 }), (i, h) => { low = Math.min(low, h.z); }); const zEnd = S.hero.z; run(S, 40);
    check('over a pit it is level while the dash lasts, then falls', low === z0 && zEnd === z0 && S.hero.z < z0 - 8, `lowest in the dash ${(low - z0).toFixed(4)}, ${f1(z0 - S.hero.z)} down a third of a second on`);
  }
}

console.log('5. a slope of one cell to a row');
{
  const top = 9 * T;
  for (const [name, rows, x, dir] of [['rising right', stair(8), 2 * T, 1], ['rising left', stair(8, true), 18 * T, -1]]) for (const w of [8, 9, 12]) for (const speed of [95, 190]) {
    const S = stage(E, rows, { x, z: T, w, run: speed }); let stops = 0; run(S, 30);
    run(S, 360, () => ({ x: dir }), (i, h) => { if (h.hitWall && h.z < top - 1) stops++; }); const zTop = S.hero.z;
    run(S, 600, () => ({ x: -dir }));
    check(`${name}, ${w} wide at ${speed}: up without a stop, and down again`, !stops && zTop === top && S.hero.z === T && S.hero.onGround, `stopped ${stops} steps on the way up, reached ${f1(zTop)} of ${top}, back down at ${f1(S.hero.z)}`);
  }
  {
    const S = stage(E, ['', '', '', '    a######', '###########'], { x: 2 * T, z: T, w: 9 }); run(S, 30); run(S, 240, () => ({ x: 1 }));
    check('a block a slope does not reach stops it', S.hero.hitWall === 1 && S.hero.x < 5 * T && S.hero.z < 2 * T, `at x ${f1(S.hero.x)} (the block is at ${5 * T}), z ${f1(S.hero.z)}`);
  }
  {
    const S = stage(E, ['', '', '     ###', '    /###', '########'], { x: 2 * T, z: T, w: 9 }); run(S, 30); run(S, 240, () => ({ x: 1 }));
    check('a wall on the block a slope runs up to stops it', S.hero.hitWall === 1 && S.hero.x < 5 * T && S.hero.z < 2 * T, `at x ${f1(S.hero.x)} (the wall is at ${5 * T}), z ${f1(S.hero.z)}`);
  }
  {
    const S = stage(E, ['', '', '', '     ###', '########'], { x: 2 * T, z: T, w: 9 }); run(S, 30); run(S, 240, () => ({ x: 1 }));
    check('a block on the flat stops it', S.hero.hitWall === 1 && Math.abs(S.hero.x - (5 * T - 4.5)) < .01 && S.hero.z === T, `at x ${f2(S.hero.x)}, z ${f1(S.hero.z)}`);
  }
  // on the slope's own line: lineZ(x) is the height of the stair under a body's middle, from its foot to its top (on the floor at its foot it may be a fifth of a
  // unit over it for a step, as on any floor it comes down to: foot)
  const clampZ = (v, a, b) => Math.max(a, Math.min(b, v)), LINES = { right: x => clampZ(T + (x - 4 * T), T, 9 * T), left: x => clampZ(T + (16 * T - x), T, 9 * T), gentle: x => clampZ(T + (x - 4 * T) / 2, T, 8 * T) };
  const onLine = (rows, o, dir, lineZ, a, n) => {
    const S = stage(E, rows, o), R = { off: 0, more: 0, air: 0, wall: 0, foot: 0 }; run(S, 30); let pz = S.hero.z, px = S.hero.x;
    const each = (i, h) => { const on = lineZ(h.x) > T && lineZ(h.x) < lineZ(dir > 0 ? 1e9 : -1e9); if (lineZ(h.x) > T) R.off = Math.max(R.off, Math.abs(h.z - lineZ(h.x))); else R.foot = Math.max(R.foot, Math.abs(h.z - T)); R.more = Math.max(R.more, Math.abs(h.z - pz) - Math.abs(h.x - px) * (lineZ === LINES.gentle ? .5 : 1)); if (!h.onGround) R.air++; if (h.hitWall && on) R.wall++; pz = h.z; px = h.x; };
    run(S, n, () => ({ x: dir * a }), each); R.top = S.hero.z; run(S, n, () => ({ x: -dir * a }), each); R.end = S.hero.z; return R; };
  for (const [name, rows, x, dir, lineZ, topZ] of [['rising right', stair(8), 2 * T, 1, LINES.right, 9 * T], ['rising left', stair(8, true), 18 * T, -1, LINES.left, 9 * T], ['two cells to a row', ramp(7), 2 * T, 1, LINES.gentle, 8 * T]]) for (const w of [8, 9, 12]) {
    const W = onLine(rows, { x, z: T, w }, dir, lineZ, .5, lineZ === LINES.gentle ? 700 : 520), Rn = onLine(rows, { x, z: T, w }, dir, lineZ, 1, lineZ === LINES.gentle ? 350 : 260);
    check(`${name}, ${w} wide: on the slope's own line from its foot to its top, up and down, at a walk and at a run`, W.off < .02 && Rn.off < .02 && W.foot < .3 && Rn.foot < .3 && W.more < .01 && Rn.more < .01 && !W.air && !Rn.air && !W.wall && !Rn.wall && W.top === topZ && Rn.top === topZ && W.end === T && Rn.end === T,
      `off the line ${f2(W.off)} and ${f2(Rn.off)} at the most; its height changed by ${f2(Math.max(W.more, Rn.more))} more than it went along at the most; ${W.air + Rn.air} steps off the ground`);
  }
  for (const before of [3.9, 2.5, 1]) {   // (its edge is under the corner of the block at 8 cells from 4 before it)
    const S = stage(E, stair(8), { x: 2 * T, z: T, w: 8 }); run(S, 30); let jumped = false, wall = 0, slow = 999, air = 0, zj = 0;
    run(S, 300, (i, h) => { const j = !jumped && h.onGround && h.x >= 8 * T - before && h.x < 8 * T; if (j) { jumped = true; zj = h.z; } return { x: 1, jump: jumped, jumpPressed: j }; }, (i, h) => { if (jumped && !h.onGround) { air++; if (h.hitWall) wall++; slow = Math.min(slow, h.vx); } });
    check(`a jump at a run, ${before} before a block's corner and under its top: it meets no wall and keeps its speed`, jumped && zj < 5 * T - .5 && air > 20 && !wall && slow > 94, `from ${f1(5 * T - zj)} under the block's top; ${air} steps in the air, never slower than ${f1(slow)}`);
  }
  {
    const S = stage(E, stair(8), { x: 2 * T, z: T, w: 9 }); S.hero.stepUp = 0; let stops = 0; run(S, 30); run(S, 300, () => ({ x: 1 }), (i, h) => { if (h.hitWall && h.z < 9 * T - 1) stops++; });
    check('with stepUp 0 it still goes up it to the top without a stop', !stops && S.hero.z === 9 * T && S.hero.x > 12 * T, `stopped ${stops} steps, reached ${f1(S.hero.z)} at x ${f1(S.hero.x)}`);
  }
  {
    const S = stage(E, stair(8), { x: 8 * T - 2, z: LINES.right(8 * T - 2) + 30, w: 8 }); run(S, 120); const z = S.hero.z; let moved = 0, off = 0; run(S, 120, null, (i, h) => { if (h.z !== z || !h.onGround) moved++; }); off = Math.abs(z - LINES.right(8 * T - 2));
    check('let down from the air beside a block\'s corner it lands on the slope under its middle, and stands still there', off < .02 && !moved && S.hero.x === 8 * T - 2, `${f2(off)} off the line, ${f1(5 * T - z)} under the block's top; ${moved} steps it moved`);
  }
  // a body lower than half its width has its head in under the corner of the block its slope runs up to, as its edge is: that corner is no ceiling to it (a jump
  // there put it under the slope, in the floor). A body under the slope, in a gap below the block, still meets the block
  const rise = o => { const S = stage(E, [...Array(7).fill(''), '#'.repeat(12)], Object.assign({ x: 6 * T, z: T }, o)); run(S, 30); const z0 = S.hero.z; let high = 0; run(S, 240, i => ({ jump: true, jumpPressed: i === 0 }), (i, b) => { high = Math.max(high, b.z); }); return high - z0; };
  for (const [name, rows, x, dir, cell] of [['rising right', stair(8), 2 * T, 1, 6 * T], ['rising left', stair(8, true), 18 * T, -1, 14 * T]]) for (const o of [{ w: 24, h: 8 }, { w: 12, h: 5, jump: 60 }, { w: 8, h: 22 }]) {
    const flat = rise(o); let n = 0, bad = 0, ceil = 0, said = '';
    for (let at = .5; at < T; at += .5) {   // (its middle this far up a slope's cell as it jumps)
      const S = stage(E, rows, Object.assign({ x, z: T }, o)); run(S, 30); let jumped = false, zj = 0, low = 1e9, high = 0, hit = 0;
      run(S, 520, (i, b) => { const j = !jumped && b.onGround && (b.x - cell) * dir >= at; if (j) { jumped = true; zj = b.z; } return jumped ? { jump: true, jumpPressed: j } : { x: dir * .5 }; },
        (i, b) => { if (jumped) { low = Math.min(low, b.z); high = Math.max(high, b.z); if (b.hitCeiling) hit++; } });
      n++; ceil += hit;
      // (it may rise up to half a unit more than on the flat: its middle may come to the block's top in the step it jumps)
      if (!jumped || low < zj - .01 || high - zj < flat - .01 || high - zj > flat + .5 || hit) { bad++; if (!said) said = `; ${at} up the cell it went from ${f2(zj)} down to ${f2(low)} and up to ${f2(high)}`; }
    }
    check(`${name}, a body ${o.w} wide and ${o.h} high${o.jump ? ', its jump a low one' : ''}: a jump anywhere on a slope's cell rises as on the flat, and meets no ceiling`, n === 31 && flat > 2 && !bad && !ceil, `${bad} of ${n} jumps went wrong, ${ceil} ceilings met; on the flat it rises ${f1(flat)}${said}`);
  }
  for (const [w, h, x] of [[24, 8, 6 * T + 6], [8, 22, 7 * T - 2]]) {
    const S = stage(E, ['', '', '      /###', '', '', '##############'], { x, z: T, w, h }); run(S, 30); let head = 0, hits = 0, at = null;
    run(S, 120, i => ({ jump: true, jumpPressed: i === 0 }), (i, b) => { head = Math.max(head, b.z + b.h); if (b.hitCeiling) { hits++; at = b.bumped && b.bumped.cx; } });
    check(`under a slope, in a gap below the block it runs up to, a jump still meets the block (a body ${w} wide and ${h} high)`, hits > 0 && at === 7 && head <= 3 * T, `met a ceiling ${hits} times, at column ${at}; its head came to ${f2(head)} (the block's underside is at ${3 * T})`);
  }
}

console.log('6. random input over all of it');
{
  // a block with a gap in it, a ladder through a ledge, a hill of one cell to a row, a ramp of two, a belt up on a ledge
  // and one in the floor (each `at` is a column and what stands from it on)
  const line = (...at) => { let r = ''; for (let i = 0; i < at.length; i += 2) r = r.padEnd(at[i]) + at[i + 1]; return r; };
  const rows = [
    '',
    '',
    line(3, '@', 16, 'H'),
    line(0, '####  ####', 13, '###H####', 32, '/####\\', 52, 'ab', 60, 'eeeee', 70, '#'),
    line(0, '####  ####', 16, 'H', 31, '/######\\', 50, 'ab##', 70, '#'),
    line(0, '####  ####', 16, 'H', 30, '/########\\', 48, 'ab####', 70, '#'),
    '#'.repeat(20) + 'ccccc' + '#'.repeat(47)];
  const once = seed => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    const S = stage(E, rows, { dash: 260, crouch: true, momentum: seed % 2 === 0, w: 9 }); let bad = 0, inWall = 0, c = {}, sum = 0;
    run(S, 24000, i => { if (i % 24 === 0) c = { x: rnd() < .2 ? 0 : rnd() < .5 ? -1 : 1, up: rnd() < .2, down: rnd() < .25, jump: rnd() < .4, jumpPressed: rnd() < .3, dash: rnd() < .15 }; else c = Object.assign({}, c, { jumpPressed: false, dash: false }); return c; }, (i, h) => {
      if (![h.x, h.z, h.vx, h.vz].every(Number.isFinite)) bad++;
      if (S.map.kind(Math.floor(h.x / T), Math.floor((h.z + h.h / 2) / T)) === 'solid') inWall++;
      if (h.z < -40 || h.x < 4 || h.x > 71 * T + 12) { h.x = 3.5 * T; h.z = 5 * T; h.vx = h.vz = 0; }   // (off the map: back to the start)
      sum = (sum * 31 + Math.round(h.x * 100) + Math.round(h.z * 100) * 7) % 2147483647;
    });
    return { bad, inWall, sum };
  };
  for (const seed of [1, 2]) {
    const a = once(seed), b = once(seed);
    check(`24000 steps of random input, seed ${seed}`, !a.bad && !a.inWall && a.sum === b.sum, `numbers that are none ${a.bad}, steps in a wall ${a.inWall}, the same run twice ${a.sum === b.sum}`);
  }
}

// 6. a stick pushed part way
{ const C = 40, wall = (n, at = 12) => [...Array(11 - n).fill(' '.repeat(C)), ...Array(n - 1).fill(' '.repeat(at) + '#'.repeat(C - at)), '    @'.padEnd(at) + '#'.repeat(C - at), '#'.repeat(C)];
  const go = (rows, o, a, after, n = 800) => { const map = new E.PlatformMap({ rows, legend: { '#': 1, '@': 'hero' }, types: { 1: { style: 'stone' } } }), p = map.find('hero'), h = new E.Platformer({ x: p.x, z: p.z, w: 9, h: 28, run: 100, jump: 300, ...o }), out = { wall: 0, hang: 0, cling: 0, face: new Set(), vx: null, held: 0 }; let at = 0, gone = 0; for (let i = 0; i < n; i++) { const held = h.hanging || h.clinging, jump = !at && h.x > 172 && h.onGround; if (jump) at = i; if (held) out.held++; const off = after && (gone || out.held > 20); h.update(DT, map, off ? { x: -a, jump: after === 'jump', jumpPressed: after === 'jump' && !gone } : { x: a, jump: !!at, jumpPressed: jump }); if (off && !gone) { gone = 1; out.vx = h.vx; out.climb = !!h.climbUp; out.let = !h.clinging; } if (h.hitWall) out.wall++; if (h.hanging) { out.hang++; out.face.add(h.facing); } if (h.clinging) out.cling++; } return out; };
  const W = [1, .9, .71, .5].map(a => go(wall(8), { wallJump: true }, a).wall); check('a stick pushed part way keeps to a wall', W.every(v => v > 300), W.join(' '));
  const L = [1, .9, .71, .5].map(a => go(wall(4), { ledge: true }, a)), K = [1, .9, .5].map(a => go(wall(4), { ledge: true }, a, 'jump')), G = [1, .9, .5].map(a => go(wall(8), { wallCling: true }, a)), A = [1, .9, .5].map(a => go(wall(8), { wallCling: true }, a, 'let go'));
  check('... catches a ledge, and faces it', L.every(o => o.hang > 300 && [...o.face].join() === '1'), L.map(o => `${o.hang} facing ${[...o.face]}`).join(', ')); check('... a jump with it held away kicks off the hang', K.every(o => Math.round(o.vx) === -100 && !o.climb), K.map(o => f1(o.vx)).join(' ')); check('... clings to a wall, and lets go as it is pulled away', G.every(o => o.cling > 300) && A.every(o => o.let), G.map(o => o.cling).join(' ')); }

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nfooting: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nfooting: all passed');
process.exit(problems.length ? 1 : 0);
