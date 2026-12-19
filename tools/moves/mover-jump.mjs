// A jump by the button (engine/my-3d2dge.js: E.Mover's cut, section 17r): the ground views' body jumps as high as its
// jump button is held, each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: with no cut, and with a cut of 1, a tap, a hold and an intent that says
//      nothing of the button are the same jump, step for step
//   2. a hold is the whole jump: with cut, held to its top, the flight of a body without it, step for step
//   3. a tap is a hop: off the ground on the press at its whole speed; on the step the button is up it keeps cut of its
//      rise; held longer it goes higher, never over the whole jump; let go once over the top, nothing changes
//   4. the button: an intent that says nothing of jump holds it; an input's jump action, held and let go; a press
//      buffered before it lands and one in coyote time, each a hop when the button is up
//   5. game time: the same hold at 120 and at 240 steps a second is the same hop
//   6. the family (acrobatics): the chain's second jump is cut, its third, the long jump and the flips are whole; a jump
//      pressed on a head is cut
//   7. what a body commits to: a leap over a gap lands on its far side whatever the button does; a hit's throw is its own
//   8. a step: an analog body on the move, a tap at a knee-high step still lands on it, where the same tap on the flat
//      is the low hop
//   9. random input: every number a number, never higher than a body without cut, the same run from the same seed
// Usage: node tools/moves/mover-jump.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 } }, LEGEND = { '#': 1, a: 2, b: 3 };
const W = 60, row = (s = '') => s + '.'.repeat(W - s.length), FIELD = Array.from({ length: 20 }, () => row());
/** a field with these rows of it from row r0 on */
const field = (r0, ...mid) => FIELD.map((r, i) => mid[i - r0] !== undefined ? row(mid[i - r0]) : r);
const mapOf = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES }), FLAT = mapOf(FIELD);
const bodyOf = (o = {}) => new E.Mover(Object.assign({ x: 200, y: 152, r: 5 }, o));
/** run a body: go(i, m) is step i's intent or input. Gives its heights step by step, its top, and the steps it left
 *  the ground and came back to it */
function run(m, steps, go, { map = FLAT, dt = DT, each = null } = {}) {
  const R = { m, z: [], vz: [], top: 0, off: -1, on: -1 };
  for (let i = 0; i < steps; i++) {
    const was = m.onGround; m.update(dt, map, typeof go === 'function' ? go(i, m) : go);
    R.z.push(m.z); R.vz.push(m.vz); R.top = Math.max(R.top, m.z);
    if (was && !m.onGround && R.off < 0) R.off = i; if (!was && m.onGround && R.off >= 0 && R.on < 0) R.on = i;
    if (each) each(i, m, R);
  }
  return R;
}
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
// the scripts: a press at step 10, the button held for n steps from it (a press is one step long)
const tap = (n, more) => i => Object.assign({ jumpPressed: i === 10, jump: i >= 10 && i < 10 + n }, more), hold = more => i => Object.assign({ jumpPressed: i === 10, jump: i >= 10 }, more), silent = more => i => Object.assign({ jumpPressed: i === 10 }, more);
const J = 220, G = 700, WHOLE = run(bodyOf(), 120, silent());

console.log('1. asked for nothing');
for (const o of [{}, { cut: 1 }]) {
  const a = run(bodyOf(o), 120, tap(1)), b = run(bodyOf(o), 120, hold()), c = run(bodyOf(o), 120, silent());
  check(`${JSON.stringify(o)}: a tap, a hold and an intent with no word of the button are one jump, step for step`, same(a.z, WHOLE.z) && same(b.z, WHOLE.z) && same(c.z, WHOLE.z) && a.top > 30, `tops ${f2(a.top)}, ${f2(b.top)}, ${f2(c.top)}; ${f2(WHOLE.top)} as ever`);
}
check('a body with no cut has no word of it', bodyOf().cut === undefined && !('_jcOn' in bodyOf()) && !Object.keys(WHOLE.m.rigState()).some(k => /cut|hop/i.test(k)));

console.log('2. a hold is the whole jump');
{
  const a = run(bodyOf({ cut: .45 }), 120, hold()), b = run(bodyOf({ cut: .45 }), 120, tap(60));
  check('held to its top, it is the jump of a body without cut, step for step', same(a.z, WHOLE.z) && same(a.vz, WHOLE.vz), `top ${f2(a.top)} for ${f2(WHOLE.top)}, down on step ${a.on} for ${WHOLE.on}`);
  check('let go once over the top, nothing changes', same(b.z, WHOLE.z), `top ${f2(b.top)}, down on step ${b.on}`);
}

console.log('3. a tap is a hop');
{
  const t = run(bodyOf({ cut: .45 }), 120, tap(1)), v0 = J - G * DT, v1 = v0 * .45 - G * DT;
  check('it is off the ground on the press, at its whole speed', t.off === 10 && near(t.vz[10], v0, 1e-6) && t.z[10] > 1.5, `off on step ${t.off}, rising at ${f2(t.vz[10])} (${f2(v0)}), ${f2(t.z[10])} up`);
  check('on the step the button is up it keeps cut of its rise', near(t.vz[11], v1, 1e-6), `${f2(t.vz[11])} (${f2(v0)} x .45, less a step of gravity: ${f2(v1)})`);
  check('a tap is a low hop, down sooner', t.top > 6 && t.top < WHOLE.top * .3 && t.on > 10 && t.on < WHOLE.on - 20, `${f2(t.top)} high for the whole jump's ${f2(WHOLE.top)}, down on step ${t.on} for ${WHOLE.on}`);
  const tops = [1, 4, 8, 14, 22, 30, 38, 60].map(n => run(bodyOf({ cut: .45 }), 120, tap(n)).top);
  check('held longer it goes higher, and never over the whole jump', tops.every((v, i) => (i === 0 || v > tops[i - 1] - 1e-9) && v <= WHOLE.top + 1e-9) && tops[3] > tops[0] + 5 && tops[7] === WHOLE.top, tops.map(f1).join(' '));
  const c = [.2, .45, .7, 1].map(cut => run(bodyOf({ cut }), 120, tap(1)).top);
  check('the smaller the cut, the lower the tap', c[0] < c[1] && c[1] < c[2] && c[2] < c[3] && c[3] === WHOLE.top, c.map(f1).join(' '));
  const twice = run(bodyOf({ cut: .45 }), 120, i => ({ jumpPressed: i === 10, jump: i === 10 || (i > 14 && i < 18) }));
  check('the button down again in the air does nothing, and up again cuts nothing more', same(twice.z, t.z), `top ${f2(twice.top)} for ${f2(t.top)}`);
}

console.log('4. the button');
{
  const s = run(bodyOf({ cut: .45 }), 120, silent());
  check('an intent that says nothing of jump holds it: the whole jump', same(s.z, WHOLE.z), `top ${f2(s.top)}`);
  // an input: its jump action pressed on step 10 and held for n steps
  const input = n => { const I = { i: 0, map: { jump: ['Space'], sprint: ['Shift'], crouch: ['KeyC'] }, move: () => [0, 0], down: a => a === 'jump' && I.i >= 10 && I.i < 10 + n, pressed: a => a === 'jump' && I.i === 10, value: () => 0 }; return I; };
  const viaInput = n => { const I = input(n); return run(bodyOf({ cut: .45 }), 120, i => { I.i = i; return I; }); };
  const it = viaInput(1), ih = viaInput(60), t = run(bodyOf({ cut: .45 }), 120, tap(1));
  check('an input\'s jump action, tapped and held, is the intent\'s tap and hold', same(it.z, t.z) && same(ih.z, WHOLE.z), `tops ${f2(it.top)} and ${f2(ih.top)}`);
  const noJump = (() => { const I = input(1); delete I.map.jump; return run(bodyOf({ cut: .45 }), 120, i => { I.i = i; return I; }); })();
  check('an input with no jump action jumps nothing', noJump.top === 0);
  // a press buffered before it lands (the button up again by then), and one in coyote time off an edge
  const drop = run(bodyOf({ cut: .45, z: 30, onGround: false }), 120, i => ({ jumpPressed: i === 30, jump: i === 30 })), dropH = run(bodyOf({ cut: .45, z: 30, onGround: false }), 120, i => ({ jumpPressed: i === 30, jump: i >= 30 }));
  const land = drop.z.findIndex((z, i) => i > 0 && z === 0), up = d => Math.max(...d.z.slice(land));
  check('a press buffered before it lands, the button up by then, is a hop; held, the whole jump', land > 30 && land < 44 && up(drop) > 6 && up(drop) < WHOLE.top * .3 && near(up(dropH), WHOLE.top, .5), `it lands on step ${land}: then ${f2(up(drop))} up, held ${f2(up(dropH))}`);
  const LEDGE = mapOf(field(6, ...Array(6).fill('b'.repeat(13)))), edge = 13 * 16;
  const coy = n => run(bodyOf({ cut: .45, x: edge - 30, y: 136, z: 24, hopMax: 0, gapAssist: false, climb: false }), 200, (i, m) => ({ move: [1, 0], jumpPressed: !m._p && !m.onGround && (m._p = i), jump: !!m._p && i < m._p + n }), { map: LEDGE });
  const ct = coy(1), ch = coy(60);
  check('a press in coyote time, just off an edge, is a hop when let go and the whole jump held', ct.top > 24 + 6 && ct.top < 24 + WHOLE.top * .35 && ch.top > 24 + WHOLE.top - 2, `${f2(ct.top - 24)} over the ledge, held ${f2(ch.top - 24)}`);
}

console.log('5. game time');
{
  const at = (dt, secs) => run(bodyOf({ cut: .45 }), Math.round(1 / dt), i => ({ jumpPressed: i === Math.round(.1 / dt), jump: i >= Math.round(.1 / dt) && i < Math.round((.1 + secs) / dt) }), { dt });
  const a = [.05, .1, .2].map(s => at(DT, s).top), b = [.05, .1, .2].map(s => at(DT / 2, s).top);
  check('the same hold at 120 and at 240 steps a second is the same hop', a.every((v, i) => Math.abs(v - b[i]) < 1.2), a.map(f1).join(' ') + ' and ' + b.map(f1).join(' '));
}

console.log('6. the family');
{
  const ac = { acrobatics: true }, cutAc = { acrobatics: true, cut: .45 };
  // the chain: a jump again on each landing; held(n): is the button held on the nth jump of the chain?
  const chain = (o, held) => { const seen = [], tops = []; let n = 0, air = false; run(bodyOf(o), 520, (i, m) => { const p = i === 10 || (i > 10 && m.onGround && m._t !== i && !!(m._t = i)); if (p) { n++; m._p = i; } return { move: [1, 0], jumpPressed: p, jump: held(n) || i === m._p }; }, { each: (i, m) => { if (!m.onGround) { if (!air) { air = true; seen.push(m.trick || 'jump'); tops.push(0); } tops[tops.length - 1] = Math.max(tops[tops.length - 1], m.z); } else air = false; } }); return { seen, tops }; };
  const whole = chain(ac, () => true), heldAll = chain(cutAc, () => true), tap2 = chain(cutAc, n => n !== 2), tap3 = chain(cutAc, n => n !== 3);
  check('held, the chain is the chain of a body without cut', same(heldAll.tops.slice(0, 3), whole.tops.slice(0, 3)) && whole.seen.slice(0, 3).join(' ') === 'jump double triple', `${whole.seen.slice(0, 3).join(' ')}: ${whole.tops.slice(0, 3).map(f1).join(' ')}`);
  check('its second jump tapped is a hop', tap2.seen[1] === 'double' && tap2.tops[1] < whole.tops[1] * .35 && tap2.tops[0] === whole.tops[0], `${f1(tap2.tops[1])} for ${f1(whole.tops[1])}`);
  check('its third, a somersault, is whole however it is pressed', tap3.seen[2] === 'triple' && tap3.tops[2] === whole.tops[2], `${f1(tap3.tops[2])} for ${f1(whole.tops[2])}`);
  // the long jump (crouch at a run, then jump), the backflip (from a crouch, standing) and the turn flip (out of a skid)
  const S = {
    long: (jump) => i => ({ move: [1, 0], crouch: i >= 70 && i < 75, jumpPressed: i === 73, jump: jump(i, 73) }),
    backflip: (jump) => i => ({ crouch: i >= 30 && i < 45, jumpPressed: i === 40, jump: jump(i, 40) }),
    turnflip: (jump) => i => ({ move: [i < 70 ? 1 : -1, 0], jumpPressed: i === 74, jump: jump(i, 74) })
  };
  for (const name in S) {
    const trick = o => { let seen = false; const R = run(bodyOf(o), 300, S[name]((i, p) => i === p), { each: (i, m) => { if (m.trick === name) seen = true; } }); return { seen, top: R.top, z: R.z }; };
    const a = trick(ac), b = trick(cutAc);
    check(`the ${name === 'long' ? 'long jump' : name === 'backflip' ? 'backflip' : 'turn flip'} is whole on a tap`, a.seen && b.seen && same(a.z, b.z), `${f1(b.top)} high for ${f1(a.top)}`);
  }
  // a jump pressed on a head: it comes down on a thing and jumps off it
  const head = (o, n) => { const thing = { x: 200, y: 152, z: 0, r: 8, h: 12 }; let hit = -1, top = 0; run(bodyOf(Object.assign({ z: 60, onGround: false }, o)), 300, (i, m) => ({ jumpPressed: hit >= 0 && i === hit + 1, jump: hit >= 0 && i > hit && i <= hit + n }), { each: (i, m) => { if (hit < 0 && m.stomp(thing)) hit = i; if (hit >= 0 && i > hit + 1) top = Math.max(top, m.z); } }); return { hit, top }; };
  const hw = head({}, 1), ht = head({ cut: .45 }, 1), hh = head({ cut: .45 }, 90);
  check('a jump pressed on a head is cut by the button too', hw.hit > 0 && ht.hit === hw.hit && ht.top < hh.top - 15 && hh.top === hw.top && ht.top > 12, `tapped ${f1(ht.top)} high, held ${f1(hh.top)}, with no cut ${f1(hw.top)}`);
}

console.log('7. what a body commits to');
{
  // two tops 12 high, 40 apart: a jump at the edge leaps for the far one
  const GAP = mapOf(field(6, ...Array(6).fill('a'.repeat(13) + '..' + '.' + 'a'.repeat(12)))), far = 16 * 16;
  const leap = (o, n) => { let leapt = false; const R = run(bodyOf(Object.assign({ x: 150, y: 136, z: 12 }, o)), 240, (i, m) => ({ move: [1, 0], jumpPressed: !m._p && m.x > 13 * 16 - 9 && (m._p = i), jump: !!m._p && i < m._p + n }), { map: GAP, each: (i, m) => { if (m._leap) leapt = true; } }); return { leapt, m: R.m, z: R.z }; };
  const a = leap({}, 1), b = leap({ cut: .45 }, 1), c = leap({ cut: .45 }, 90);
  check('a leap over a gap lands on its far side whatever the button does', a.leapt && b.leapt && same(a.z, b.z) && same(a.z, c.z) && b.m.x > far && b.m.z === 12 && b.m.onGround, `leapt ${b.leapt}, at x ${f1(b.m.x)} (the far top starts at ${far}), ${f1(b.m.z)} high`);
  // a hit on the way up: its throw is not the jump's rise
  const hit = (o, n) => run(bodyOf(o), 200, (i, m) => { if (i === 16) m.knock(Math.PI, { up: 150 }); return { jumpPressed: i === 10, jump: i >= 10 && i < 10 + n }; });
  const h0 = hit({}, 60), h1 = hit({ cut: .45 }, 8), h2 = hit({ cut: .45 }, 60);
  check('a hit on the way up throws it as it would without cut, the button up or not', same(h0.z, h1.z) && same(h0.z, h2.z) && h0.top > 10, `tops ${f1(h1.top)}, ${f1(h2.top)}, ${f1(h0.top)}`);
}

console.log('8. a step');
{
  // an analog body at a run meets a step 12 high, and one 18: a jump there is a jump onto it (section 17q)
  const TYPES2 = Object.assign({}, TYPES, { 4: { h: 18 } }), step = ch => new E.TileMap({ rows: field(6, ...Array(6).fill('.'.repeat(14) + ch.repeat(20))), legend: Object.assign({ c: 4 }, LEGEND), types: TYPES2 });
  for (const [ch, h] of [['a', 12], ['c', 18]]) for (const cut of [.45, .1]) {
    const at = (o, n) => { const acts = new Set(); let top = 0; const R = run(bodyOf(Object.assign({ x: 150, y: 136, analog: true }, o)), 240, (i, m) => ({ move: [1, 0], jumpPressed: !m._p && m.x > 211 && (m._p = i), jump: !!m._p && i < m._p + n }), { map: step(ch), each: (i, m) => { if (m.action) acts.add(m.action.name); top = Math.max(top, m.z); } }); return { m: R.m, acts: [...acts], top }; };
    const t = at({ cut }, 1), w = at({}, 1);
    check(`a step ${h} high (a tap on the flat is 8 high), a cut of ${cut}: a tap still lands on it, lower than the whole jump`, !t.acts.length && t.m.z === h && t.m.onGround && t.m.x > 240 && t.top < w.top - 3 && t.top >= h && h > 8.1, `on it at x ${f1(t.m.x)}, ${f1(t.top)} at its highest for ${f1(w.top)}`);
  }
  const flat = run(bodyOf({ x: 150, y: 136, analog: true, cut: .45 }), 240, (i, m) => ({ move: [1, 0], jumpPressed: !m._p && m.x > 211 && (m._p = i), jump: !!m._p && i < m._p + 1 }));
  check('with no step ahead the same tap is the low hop', flat.top > 6 && flat.top < WHOLE.top * .3, `${f1(flat.top)} high`);
}

console.log('9. random input');
{
  const rows = field(4, ...Array(8).fill('.'.repeat(8) + 'aaaa' + '....' + 'bbbb' + '..' + 'aa' + '......' + '####'));
  const once = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, sum = 0, top = 0;
    const m = bodyOf(Object.assign({ x: 60, y: 120 }, o));
    run(m, 20000, i => { if (i % 20 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .2 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .5, jump: rnd() < .5, sprint: rnd() < .3 }; } else c = Object.assign({}, c, { jumpPressed: false, jump: c.jump && rnd() < .93 }); return c; }, { map: mapOf(rows), each: (i, q) => {
      if (![q.x, q.y, q.z, q.vx, q.vy, q.vz].every(Number.isFinite)) bad++; top = Math.max(top, q.z); sum = (sum * 31 + Math.round(q.x * 100) + Math.round(q.z * 100) * 7) % 2147483647;
      if (q.inHazard) q.respawn();
    } });
    return { bad, sum, top };
  };
  for (const o of [{ cut: .45 }, { cut: .45, acrobatics: true, analog: true }, { cut: .2, acrobatics: true, climbAny: true, glide: true, staminaMax: 100, ledge: true }]) {
    const a = once(3, o), b = once(3, o), w = once(3, Object.assign({}, o, { cut: undefined }));
    check(`${JSON.stringify(o)}: 20000 steps`, !a.bad && a.sum === b.sum && a.top <= w.top + 60, `numbers that are none ${a.bad}, the same run twice ${a.sum === b.sum}, its highest ${f1(a.top)} (${f1(w.top)} with no cut)`);
  }
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nmover-jump: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nmover-jump: all passed');
process.exit(problems.length ? 1 : 0);
