// The Platformer's footing (E.PlatformMap, section 16; E.Platformer, sections 16b to 16d; the agent edition's map and
// body where it has them): what the ground under the side views' body does to it, each case scripted with no browser,
// at the engine's own 120 steps a second. Five faults stood here (docs/HANDOFF-MOVES.md, 0.21 to 0.25): each has its
// case, and beside it what had to stay as it was; the sixth came with the stick.
//   1. a ladder's top: down climbs down it, with a crouch of its own too (crouch, momentum, acrobatics); beside the
//      ladder down still ducks, and up the ladder is what it was
//   2. momentum on a slope: from rest the stick takes it up, either way, on a steep slope and a gentle one; let go, it
//      comes to rest; a slide back down is braked, then climbed; on the flat a turn brakes to nothing as it did
//   3. a belt: run against, on the step its own speed is the belt's, it keeps its speed; a wall on a belt still stops
//      it; thrown down on a belt, its slide is its own all the way
//   4. a dash off a ledge: level over a gap, onto a far edge of its own height; down a slope it keeps to the ground;
//      over a pit it falls when the dash is over (both editions)
//   5. a slope of one cell to a row: bodies 8, 9 and 12 wide, at a run and at twice that, go up it without a stop and
//      down again; a block a slope does not reach, a wall on the block it does reach, and a block on the flat still
//      stop it (both editions)
//   6. a stick pushed part way (a pad's; right and up held is .71 of each): against a wall, at a ledge, clinging, kicking off
//      a hang it does what a full one does, and faces one side or the other (the wall in both editions, the rest in the full)
//   7. random input over all of it: every number a number, the body never in a wall, the same run from the same seed
// Usage: node tools/moves/footing.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const ED = { full: load('full', { modules: [], console: quiet }), agent: load('agent', { modules: [], console: quiet }) };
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
  const rows = ['', '   @', '###H######', '   H', '   H', '##########'], E = ED.full;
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
  const A = stage(ED.agent, rows); run(A, 30); run(A, 240, () => ({ down: true }));
  check('the agent edition: down on a ladder\'s top climbs down it, as it did', Math.abs(A.hero.z - T) < .01, `at ${f1(A.hero.z)}`);
}

console.log('2. momentum on a slope');
{
  const E = ED.full, on = { momentum: true };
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
  const E = ED.full, floor = (ch, n = 60) => ['', '', '   @', '###' + ch.repeat(n) + '###'];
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
for (const ed of ['full', 'agent']) {
  const E = ED[ed], o = { dash: 260 };
  {
    const S = stage(E, ['', '', '  @', '########  ########', '########  ########'], o); S.hero.x = 7 * T; run(S, 20); const z0 = S.hero.z; let low = 1e9, wall = 0, air = 0;
    run(S, 26, i => ({ dash: i === 0 }), (i, h) => { low = Math.min(low, h.z); if (h.hitWall) wall++; if (!h.onGround) air++; });
    check(`${ed}: over a gap of two cells it flies level, onto the far edge`, z0 === 2 * T && low === z0 && !wall && air > 8 && S.hero.onGround && S.hero.x > 10 * T, `lowest ${(low - z0).toFixed(4)} under the ledge, ${air} steps in the air, at a wall ${wall}, ends at x ${f1(S.hero.x)} on the ground ${S.hero.onGround}`);
  }
  {
    const S = stage(E, ['', '', '  @', '########\\', '#########\\', '################', '################', '################'], o); S.hero.x = 7 * T; run(S, 20); const z0 = S.hero.z; let air = 0;
    run(S, 26, i => ({ dash: i === 0 }), (i, h) => { if (!h.onGround) air++; });
    check(`${ed}: down a slope it keeps to the ground`, z0 === 5 * T && !air && S.hero.z === 3 * T && S.hero.x > 10 * T, `${air} steps in the air, ${f1(z0 - S.hero.z)} down, at x ${f1(S.hero.x)}`);
  }
  {
    const S = stage(E, ['', '', '  @', '########' + ' '.repeat(12) + '####', '########' + ' '.repeat(12) + '####', '', '', '#'.repeat(24)], o); S.hero.x = 7 * T; run(S, 20); const z0 = S.hero.z; let low = 1e9;
    run(S, 26, i => ({ dash: i === 0 }), (i, h) => { low = Math.min(low, h.z); }); const zEnd = S.hero.z; run(S, 40);
    check(`${ed}: over a pit it is level while the dash lasts, then falls`, low === z0 && zEnd === z0 && S.hero.z < z0 - 8, `lowest in the dash ${(low - z0).toFixed(4)}, ${f1(z0 - S.hero.z)} down a third of a second on`);
  }
}

console.log('5. a slope of one cell to a row');
for (const ed of ['full', 'agent']) {
  const E = ED[ed], top = 9 * T;
  for (const [name, rows, x, dir] of [['rising right', stair(8), 2 * T, 1], ['rising left', stair(8, true), 18 * T, -1]]) for (const w of [8, 9, 12]) for (const speed of [95, 190]) {
    const S = stage(E, rows, { x, z: T, w, run: speed }); let stops = 0; run(S, 30);
    run(S, 360, () => ({ x: dir }), (i, h) => { if (h.hitWall && h.z < top - 1) stops++; }); const zTop = S.hero.z;
    run(S, 600, () => ({ x: -dir }));
    check(`${ed}: ${name}, ${w} wide at ${speed}: up without a stop, and down again`, !stops && zTop === top && S.hero.z === T && S.hero.onGround, `stopped ${stops} steps on the way up, reached ${f1(zTop)} of ${top}, back down at ${f1(S.hero.z)}`);
  }
  {
    const S = stage(E, ['', '', '', '    a######', '###########'], { x: 2 * T, z: T, w: 9 }); run(S, 30); run(S, 240, () => ({ x: 1 }));
    check(`${ed}: a block a slope does not reach stops it`, S.hero.hitWall === 1 && S.hero.x < 5 * T && S.hero.z < 2 * T, `at x ${f1(S.hero.x)} (the block is at ${5 * T}), z ${f1(S.hero.z)}`);
  }
  {
    const S = stage(E, ['', '', '     ###', '    /###', '########'], { x: 2 * T, z: T, w: 9 }); run(S, 30); run(S, 240, () => ({ x: 1 }));
    check(`${ed}: a wall on the block a slope runs up to stops it`, S.hero.hitWall === 1 && S.hero.x < 5 * T && S.hero.z < 2 * T, `at x ${f1(S.hero.x)} (the wall is at ${5 * T}), z ${f1(S.hero.z)}`);
  }
  {
    const S = stage(E, ['', '', '', '     ###', '########'], { x: 2 * T, z: T, w: 9 }); run(S, 30); run(S, 240, () => ({ x: 1 }));
    check(`${ed}: a block on the flat stops it`, S.hero.hitWall === 1 && Math.abs(S.hero.x - (5 * T - 4.5)) < .01 && S.hero.z === T, `at x ${f2(S.hero.x)}, z ${f1(S.hero.z)}`);
  }
}

console.log('6. random input over all of it');
for (const ed of ['full', 'agent']) {
  // a block with a gap in it, a ladder through a ledge, a hill of one cell to a row, a ramp of two, a belt up on a ledge
  // and one in the floor (each `at` is a column and what stands from it on)
  const line = (...at) => { let r = ''; for (let i = 0; i < at.length; i += 2) r = r.padEnd(at[i]) + at[i + 1]; return r; };
  const E = ED[ed], rows = [
    '',
    '',
    line(3, '@', 16, 'H'),
    line(0, '####  ####', 13, '###H####', 32, '/####\\', 52, 'ab', 60, 'eeeee', 70, '#'),
    line(0, '####  ####', 16, 'H', 31, '/######\\', 50, 'ab##', 70, '#'),
    line(0, '####  ####', 16, 'H', 30, '/########\\', 48, 'ab####', 70, '#'),
    '#'.repeat(20) + 'ccccc' + '#'.repeat(47)];
  const once = seed => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    const S = stage(E, rows, ed === 'full' ? { dash: 260, crouch: true, momentum: seed % 2 === 0, w: 9 } : { dash: 260, w: 9 }); let bad = 0, inWall = 0, c = {}, sum = 0;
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
    check(`${ed}: 24000 steps of random input, seed ${seed}`, !a.bad && !a.inWall && a.sum === b.sum, `numbers that are none ${a.bad}, steps in a wall ${a.inWall}, the same run twice ${a.sum === b.sum}`);
  }
}

// 6. a stick pushed part way
for (const ed of ['full', 'agent']) { const E = ED[ed], C = 40, wall = (n, at = 12) => [...Array(11 - n).fill(' '.repeat(C)), ...Array(n - 1).fill(' '.repeat(at) + '#'.repeat(C - at)), '    @'.padEnd(at) + '#'.repeat(C - at), '#'.repeat(C)];
  const go = (rows, o, a, after, n = 800) => { const map = new E.PlatformMap({ rows, legend: { '#': 1, '@': 'hero' }, types: { 1: { style: 'stone' } } }), p = map.find('hero'), h = new E.Platformer({ x: p.x, z: p.z, w: 9, h: 28, run: 100, jump: 300, ...o }), out = { wall: 0, hang: 0, cling: 0, face: new Set(), vx: null, held: 0 }; let at = 0, gone = 0; for (let i = 0; i < n; i++) { const held = h.hanging || h.clinging, jump = !at && h.x > 172 && h.onGround; if (jump) at = i; if (held) out.held++; const off = after && (gone || out.held > 20); h.update(DT, map, off ? { x: -a, jump: after === 'jump', jumpPressed: after === 'jump' && !gone } : { x: a, jump: !!at, jumpPressed: jump }); if (off && !gone) { gone = 1; out.vx = h.vx; out.climb = !!h.climbUp; out.let = !h.clinging; } if (h.hitWall) out.wall++; if (h.hanging) { out.hang++; out.face.add(h.facing); } if (h.clinging) out.cling++; } return out; };
  const W = [1, .9, .71, .5].map(a => go(wall(8), { wallJump: true }, a).wall); check(`${ed}: a stick pushed part way keeps to a wall`, W.every(v => v > 300), W.join(' ')); if (ed === 'agent') continue;
  const L = [1, .9, .71, .5].map(a => go(wall(4), { ledge: true }, a)), K = [1, .9, .5].map(a => go(wall(4), { ledge: true }, a, 'jump')), G = [1, .9, .5].map(a => go(wall(8), { wallCling: true }, a)), A = [1, .9, .5].map(a => go(wall(8), { wallCling: true }, a, 'let go'));
  check(`${ed}: ... catches a ledge, and faces it`, L.every(o => o.hang > 300 && [...o.face].join() === '1'), L.map(o => `${o.hang} facing ${[...o.face]}`).join(', ')); check(`${ed}: ... a jump with it held away kicks off the hang`, K.every(o => Math.round(o.vx) === -100 && !o.climb), K.map(o => f1(o.vx)).join(' ')); check(`${ed}: ... clings to a wall, and lets go as it is pulled away`, G.every(o => o.cling > 300) && A.every(o => o.let), G.map(o => o.cling).join(' ')); }

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nfooting: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nfooting: all passed');
process.exit(problems.length ? 1 : 0);
