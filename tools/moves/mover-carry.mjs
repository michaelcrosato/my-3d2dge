// Carrying by weight (engine/my-3d2dge.js, section 19j, with the hands of section 17f): a thing that says carry: 'hand'
// rides in one hand with every gait and the jump left free; one that says carry: 'arms' is borne against the belly in
// both arms, slowly, with no run and no jump; one that says nothing goes over the head, as it did. Each case scripted
// with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a thing with no carry is lifted, carried, thrown and set down step for step
//      as by a body the section is taken from
//   2. in one hand: picked up on the move; where it rides, on either side; walk, run, sprint, jump, crouch, sneak and
//      crawl with it; crouch does not set it down, putDown() does; toss() throws it as far as anything
//   3. in both arms: the lift stands still; against the belly; its slow pace, no run, no sprint, no jump; crouch sets
//      it down; toss() heaves it a short way; heavySpeed
//   4. with either: no climb, no vault, no glide, no trick; a fall that hurts, deep water, an action and a hit let go
//   5. what the rig is told: hold while it lifts, then carryHand (the side) or carryArms (the thing's width) beside it
//   6. the figure: E.ACTIONS.carryHand bends the one arm and leaves the other its swing; E.ACTIONS.carryArms brings
//      both hands in front of the belly and leans the chest back; neither bends it to the thing as a lift does
//   7. with every option on, random play with things of all three kinds: no error, no number that is none; the same
//      seed, the same run
// Usage: node tools/moves/mover-carry.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// a yard, 16-unit cells: open floor, a block 24 high to climb (b), a wall 100 high to fall from (T), deep water (~)
const ROWS = ['........................................', '........................................', '.............bbb........TTTT....~~~~~~..', '.............bbb........TTTT....~~~~~~..', '.............bbb........TTTT....~~~~~~..', '........................................', '........................................'];
const yard = () => new E.TileMap({ rows: ROWS, legend: { b: 1, T: 2, '~': { floor: 'water', block: true } }, types: { 1: { h: 24 }, 2: { h: 100 } } });
const LIGHT = { r: 2, h: 8, carry: 'hand' }, HEAVY = { r: 6, h: 11, carry: 'arms' }, PLAIN = { r: 5, h: 10 };
/** a Mover with grab and a thing 13 ahead of it: go(i, hero, thing) the intent of step i (it may call take, toss,
 *  putDown); the log has every step */
function play({ o = {}, thing = LIGHT, at = [60, 96], z = 0, off = [13, 0], go, steps = 300, map = yard(), E2 = E }) {
  const hero = new E2.Mover(Object.assign({ x: at[0], y: at[1], z, r: 5, grab: true }, o)), T = new E2.Body(Object.assign({ x: at[0] + off[0], y: at[1] + off[1], z }, thing)), R = { hero, T, map, log: [], nan: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, T, R) || {};
      hero.update(DT, map, c); T.update(DT, map); if (T.crashed) T.vx = T.vy = 0;   // (where a thrown thing comes down it stays, as a game has it)
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, T.x, T.y, T.z].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      const f = hero.facing, dx = T.x - hero.x, dy = T.y - hero.y;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, sp: Math.hypot(hero.vx, hero.vy), g: hero.onGround, held: hero.holding === T, lift: !!hero.lifting, kind: hero.holding && (hero.holding.carry === 'hand' || hero.holding.carry === 'arms') ? hero.holding.carry : null, crouch: !!hero.crouch, crawl: !!hero.crawling, sprint: !!hero.sprinting, wall: !!hero.wall, act: hero.action ? hero.action.name : null, trick: hero.trick || null, sw: !!hero.swimming,
        ahead: dx * Math.cos(f) + dy * Math.sin(f), side: -dx * Math.sin(f) + dy * Math.cos(f), up: T.z - hero.z, tx: T.x, ty: T.y, tz: T.z, thrown: !!T.thrown, rs });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const sig = R => R.log.map(l => [l.x, l.y, l.z, l.g, l.held, l.tx, l.ty, l.tz, Object.keys(l.rs).join('+')].join()).join('|');
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : '';
const TAKE = (at, more) => (i, h, T, R) => { if (i === at) R.took = h.take(T); return more ? more(i, h, T, R) : {}; };

console.log('\nCarrying by weight: a light thing in one hand, a heavy one in both arms (engine/my-3d2dge.js, section 19j)\n');

console.log('1. asked for nothing, it is what it was');
{
  const script = TAKE(20, (i, h, T) => { if (i === 300) h.toss(); if (i === 420) h.take(T); return { move: [i > 60 && i < 280 ? 1 : 0, i > 150 && i < 200 ? .5 : 0], sprint: i > 100, jumpPressed: i === 130, crouch: i >= 520 && i < 526 }; });
  const A = play({ thing: PLAIN, go: script, steps: 600 });
  check('a thing with no carry goes over the head, at holdSpeed, with a jump and no sprint', fine(A) && A.took === true && A.log[100].held && A.log[100].kind === null && near(A.log[100].up, 33, .01) && Math.abs(A.log[100].ahead) < 1 && near(A.log[120].sp, 68, .5) && !A.log[120].sprint && A.log.slice(130, 180).some(l => l.z > 20) && A.log[100].rs.carryHand === undefined && A.log[100].rs.carryArms === undefined, why(A) || `${f1(A.log[100].up)} over its feet, at ${f1(A.log[120].sp)} a second`);
  // the same script on a body the section is taken from: the engine as the branch before has it
  const same = ['take', 'toss', 'putDown'].every(k => typeof E.Mover.prototype[k] === 'function');
  const B = play({ thing: Object.assign({ carry: 'neither' }, PLAIN), go: script, steps: 600 });
  check('a word that is neither of the two is no word: the same run, number for number', same && fine(B) && sig(A) === sig(B));
  const C = play({ thing: PLAIN, o: { grab: false }, go: script, steps: 200 }), D = play({ thing: LIGHT, o: { grab: false }, go: script, steps: 200 });
  check('with no grab nothing is taken, whatever the thing says', C.took === false && D.took === false && sig(C).replace(/,8/g, '') !== '' && D.log.every(l => !l.held && l.kind === null));
}

console.log('\n2. in one hand');
{
  const A = play({ go: TAKE(40, i => ({ move: [1, 0] })), at: [40, 96], off: [30, 0], steps: 200 }), k = A.log.findIndex(l => l.held && !l.lift);
  check('picked up on the move: it does not stop for it, and has it a fifth of a second on', fine(A) && A.took === true && A.log.slice(40, 70).every(l => l.sp > 80) && k >= 62 && k <= 66 && A.log[41].lift, why(A) || `in its hand at step ${k}, taken at 40`);
  const S = play({ go: TAKE(20), steps: 120 }), s = S.end;
  check('standing, it rides at its right side: 4.2 ahead, 4.6 to the right, the hand 16.4 over its feet', S.end.kind === 'hand' && near(s.ahead, 4.2, .01) && near(s.side, 4.6, .01) && near(s.up, 16.4 - 8 * .25, .01), `${f1(s.ahead)} ahead, ${f1(s.side)} to the right, its foot ${f1(s.up)} up`);
  const L = play({ o: { carrySide: -1 }, go: TAKE(20), steps: 120 });
  check('carrySide: -1 is the left hand', near(L.end.side, -4.6, .01) && L.end.rs.carryHand === -1 && S.end.rs.carryHand === 1);
  const Z = play({ o: { handZ: 20 }, go: TAKE(20), steps: 120 });
  check('handZ is the hand\'s height, for a taller figure', near(Z.end.up, 20 - 2, .01));
  const G = play({ go: TAKE(20, i => ({ move: [i > 50 ? 1 : 0, 0], sprint: i > 150 && i < 260, jumpPressed: i === 300 })), steps: 400 });
  check('it runs at its full pace with it, and sprints', near(G.log[140].sp, 85, .5) && near(G.log[250].sp, 125, .5) && G.log[250].sprint && G.log[250].rs.sprint === true && G.log[250].held, `${f1(G.log[140].sp)}, ${f1(G.log[250].sp)} a second`);
  check('and jumps with it, the thing in its hand all the way', Math.max(...G.log.slice(300, 380).map(l => l.z)) > 30 && G.log.slice(300, 380).every(l => l.held && near(l.up + l.z - l.z, l.up) && l.up > 10 && l.up < 16));
  check('the thing is a little further ahead at a run and at a sprint, as the arm is', G.log[140].ahead > 5.5 && G.log[140].ahead < 6.5 && G.log[250].ahead > 7.5 && G.log[250].ahead < 9, `${f1(G.log[140].ahead)}, ${f1(G.log[250].ahead)}`);
  const C = play({ go: TAKE(20, i => ({ move: [i > 150 ? 1 : 0, 0], crouch: i > 80 })), steps: 300 });
  check('crouch is the crouch: it is not set down, and it sneaks with it', fine(C) && C.end.held && C.log[120].crouch && C.log[120].rs.crouch === true && near(C.end.sp, 32, .5) && C.log[120].up < 10 && C.log[120].up > 8, why(C) || `the thing ${f1(C.log[120].up)} up, at ${f1(C.end.sp)} a second`);
  const W = play({ o: { crawl: true }, go: TAKE(20, i => ({ move: [i > 150 ? 1 : 0, 0], crouch: i > 80 })), steps: 300 });
  check('on hands and knees it goes along the ground in its hand, and the crawl has both its arms', fine(W) && W.end.held && W.end.crawl && W.end.up < 1.01 && W.end.ahead > 12 && W.end.rs.carryHand === undefined && W.end.rs.hold === undefined && !!W.end.rs.crawl, why(W) || `${f1(W.end.up)} up, ${f1(W.end.ahead)} ahead`);
  const P = play({ go: TAKE(20, (i, h, T, R) => { if (i === 100) R.put = h.putDown(); return {}; }), steps: 200 });
  check('putDown() sets it down ahead', P.put === P.T && !P.end.held && P.end.tz === 0 && P.end.kind === null && P.T.heldBy === null && P.end.ahead > 6);
  const far = thing => { let v = 0; const R = play({ thing, go: TAKE(20, (i, h, T) => { if (i === 100) { h.toss(); v = Math.hypot(T.vx, T.vy); } return {}; }), steps: 400 }); return [R.end.tx - R.end.x, v]; };
  const fl = far(LIGHT), fo = far(Object.assign({}, LIGHT, { carry: undefined }));
  check('toss() throws it as hard as it throws anything: from the hand it comes down a little sooner than from over the head', near(fl[1], fo[1], 1e-9) && fl[1] > 150 && fl[0] > 55 && fl[0] < fo[0], `${f1(fl[0])} units at ${f1(fl[1])} a second; from over the head ${f1(fo[0])}`);
  const D = play({ go: TAKE(20, i => ({ move: [1, 0], crouch: i >= 100 && i < 106 })), o: {}, steps: 200 });
  check('a touch of crouch on the move does not drop it either', D.end.held);
}

console.log('\n3. in both arms');
{
  const A = play({ thing: HEAVY, go: TAKE(20, i => ({ move: [1, 0], sprint: i > 200, jumpPressed: i === 260 || i === 261 })), steps: 400 }), k = A.log.findIndex(l => l.held && !l.lift);
  check('the lift stands still, a third of a second', fine(A) && A.took === true && A.log.slice(40, 54).every(l => l.sp < 1 && l.lift) && k >= 55 && k <= 58, why(A) || `up at step ${k}`);
  check('it rides against the belly: its foot 12 up, its middle a little ahead of the body', A.log[100].kind === 'arms' && near(A.log[100].up, 12, .01) && near(A.log[100].ahead, 5 * .2 + 6 * .8, .01) && Math.abs(A.log[100].side) < .01, `${f1(A.log[100].up)} up, ${f1(A.log[100].ahead)} ahead`);
  check('it goes at heavySpeed of its walk, .55: 27.5 a second, and does not run', near(A.log[180].sp, 27.5, .3), `${f1(A.log[180].sp)} a second`);
  check('it does not sprint and does not jump', near(A.log[250].sp, 27.5, .3) && !A.log[250].sprint && A.log.slice(200).every(l => l.z === 0 && l.g) && A.end.held);
  const H = play({ thing: HEAVY, o: { heavySpeed: .8, bellyZ: 15 }, go: TAKE(20, () => ({ move: [1, 0] })), steps: 200 });
  check('heavySpeed and bellyZ are the game\'s to set', near(H.end.sp, 40, .3) && near(H.end.up, 15, .01));
  const D = play({ thing: HEAVY, go: TAKE(20, i => ({ crouch: i >= 100 && i < 106 })), steps: 200 });
  check('crouch sets it down, as it does a thing held over the head', !D.end.held && D.end.tz === 0 && D.end.ahead > 8);
  const far = thing => { const R = play({ thing, go: TAKE(20, (i, h) => { if (i === 100) h.toss(); return {}; }), steps: 400 }); return [R.end.tx - R.end.x, Math.max(...R.log.map(l => l.tz))]; };
  const fh = far(HEAVY), fp = far(Object.assign({}, HEAVY, { carry: undefined }));
  check('toss() heaves it a short way: about a third as far, and hardly up', fh[0] > 12 && fh[0] < fp[0] * .45 && fh[1] < 20, `${f1(fh[0])} units, ${f1(fh[1])} high; over the head ${f1(fp[0])} units, ${f1(fp[1])} high`);
  const aim = play({ thing: HEAVY, go: TAKE(20, (i, h, T, R) => { if (i === 100) h.toss({ at: [300, 96, 0] }); return {}; }), steps: 400 });
  check('aimed at a spot too far, it falls short of it', aim.end.tx < 200 && aim.end.tx > 80, `at x ${f1(aim.end.tx)} for 300`);
}

console.log('\n4. with either');
{
  for (const [name, thing] of [['a light thing', LIGHT], ['a heavy thing', HEAVY]]) {
    const cl = play({ thing, o: { climb: true, climbAny: true, ledge: true, acrobatics: true, glide: true }, go: TAKE(20, i => ({ move: [i > 60 ? 1 : 0, 0], jumpPressed: i > 60 && i % 40 === 0, jump: true })), at: [120, 56], steps: 700 });
    check(`${name}: no climb, no vault, no hold on a ledge, no trick and no glide`, fine(cl) && cl.took === true && cl.log.slice(70).every(l => l.held && !l.wall && !l.act && !l.trick && !l.rs.glide) && (thing === HEAVY ? near(cl.end.x, 16 * 13 - 5, .1) : cl.end.x > 16 * 16), why(cl) || (thing === HEAVY ? `stopped at x ${f1(cl.end.x)} by the block 24 high` : `over the block with its jumps, to x ${f1(cl.end.x)}`));
    const hit = play({ thing, go: TAKE(20, (i, h, T, R) => { if (i === 120) R.hit = h.knock(Math.PI, { down: true }); return { move: [1, 0] }; }), steps: 260 });
    check(`${name}: a hit that throws it down lets go of it`, hit.hit === true && hit.log[119].held && !hit.end.held && hit.T.heldBy === null && hit.end.kind === null);
    const wet = play({ thing, o: { swim: true }, go: TAKE(20, () => ({ move: [1, 0] })), at: [470, 56], steps: thing === HEAVY ? 700 : 300 });
    check(`${name}: deep water lets go of it`, wet.log.some(l => l.sw) && !wet.end.held && wet.end.kind === null, wet.log.some(l => l.sw) ? '' : `never swam: at x ${f1(wet.end.x)}`);
  }
  const fall = play({ thing: LIGHT, go: TAKE(5, () => ({ move: [-1, 0] })), at: [392, 56], z: 100, steps: 300 });
  check('a fall that hurts shakes a light thing loose too', fall.log.some(l => l.z > 50 && l.held) && !fall.end.held);
  const roll = play({ thing: LIGHT, go: TAKE(20, (i, h, T, R) => { if (i === 120) R.roll = h.dodge(0); return { move: [1, 0] }; }), steps: 260 });
  check('an action played lets go of it, as of anything it holds', !!roll.roll && !roll.end.held);
  const own = play({ thing: LIGHT, go: TAKE(20, (i, h, T) => { if (i === 100) T.heldBy = null; return {}; }), steps: 160 });
  check('the game takes it away with thing.heldBy = null', !own.end.held && own.end.kind === null && own.hero.holding === null);
  const two = play({ thing: LIGHT, go: TAKE(20, (i, h, T, R) => { if (i === 100) { R.other = new E.Body({ x: h.x + 10, y: h.y, r: 3, h: 6 }); R.second = h.take(R.other); } return {}; }), steps: 160 });
  check('one thing at a time: its hand full, it takes no other', two.second === false && two.end.held);
}

console.log('\n5. what the rig is told');
{
  const A = play({ go: TAKE(20), steps: 120 });
  check('a light thing: hold alone while it comes up, then carryHand, the side, beside it', A.log[30].rs.hold && A.log[30].rs.carryHand === undefined && A.end.rs.carryHand === 1 && Array.isArray(A.end.rs.hold) && A.end.rs.carryArms === undefined, JSON.stringify(A.end.rs.hold.map(v => +v.toFixed(1))));
  const B = play({ thing: HEAVY, go: TAKE(20), steps: 120 });
  check('a heavy thing: hold alone while it comes up, then carryArms, its half width over 16', B.log[30].rs.hold && B.log[30].rs.carryArms === undefined && near(B.end.rs.carryArms, 6 / 16) && B.end.rs.carryHand === undefined && B.end.rs.crouch === false && B.end.rs.sprint === false);
  const big = play({ thing: Object.assign({}, HEAVY, { r: 20 }), at: [60, 56], off: [28, 0], go: TAKE(20), steps: 120 });
  check('the word is one number, 0 to 1, however wide the thing', big.took === true && big.end.rs.carryArms === 1);
  const C = play({ thing: PLAIN, go: TAKE(20), steps: 120 });
  check('a thing over the head: hold, and neither word', !!C.end.rs.hold && C.end.rs.carryHand === undefined && C.end.rs.carryArms === undefined);
  const D = play({ go: TAKE(20, (i, h) => { if (i === 100) h.toss(); return {}; }), steps: 130 });
  check('a throw is told as a throw', D.log[105].rs.toss > 0 && D.log[105].rs.carryHand === undefined);
  check('hero.holding.carry says which, while it holds it', A.hero.holding.carry === 'hand' && B.hero.holding.carry === 'arms' && C.hero.holding.carry === undefined && D.hero.holding === null);
}

console.log('\n6. the figure');
{
  const still = more => { const rig = new E.Humanoid({ size: 1, weapon: null, seed: 3 }); for (let i = 0; i < 240; i++) rig.update(DT, Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }, more)); return rig; };
  const P = (rig, k) => rig.J[k].map(v => +v.toFixed(2));
  const base = still({}), hand = still({ hold: [4.2, 14.4, 2, 8], carryHand: 1 }), left = still({ hold: [4.2, 14.4, 2, 8], carryHand: -1 }), lift = still({ hold: [4.2, 14.4, 2, 8] });
  check('E.ACTIONS has the two entries, each a word of its own that takes hold\'s place', !!E.ACTIONS.carryHand && !!E.ACTIONS.carryArms && E.ACTIONS.carryHand.mask === 'arm' && E.ACTIONS.carryArms.mask === 'upper' && [E.ACTIONS.carryHand, E.ACTIONS.carryArms].every(e => typeof e.pose === 'function' && e.instead.join() === 'hold' && e.word));
  const hR = P(hand, 'handR'), bR = P(base, 'handR'), o = base.o, sR = P(hand, 'shR'), want = [sR[0] + o.armLower * .78, sR[1] + 1.1, sR[2] - o.armUpper * 1.36];
  check('carryHand: the right forearm out ahead at the waist: the hand ahead of the shoulder by most of a forearm, a little out, an upper arm and a third below it', hR.every((v, k) => near(v, want[k], .05)) && hR[0] > bR[0] + 2.5 && hR[2] > bR[2] + 1 && near(Math.hypot(...P(hand, 'elbowR').map((v, k) => v - sR[k])), o.armUpper, .05), `${hR.join(', ')}; hanging: ${bR.join(', ')}`);
  // (the figure breathes, and its hand goes with its chest: so the hand's place is taken over twenty seconds, not at a moment)
  const heroic = new E.Humanoid({ size: 1, build: 'heroic', weapon: null, seed: 3 }), hs = [[], [], []];
  for (let i = 0; i < 2640; i++) { heroic.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, carryHand: 1 }); if (i >= 240) heroic.J.handR.forEach((v, k) => hs[k].push(v)); }
  const hm = hs.map(v => v.reduce((p, q) => p + q, 0) / v.length), hw = hs.map(v => (Math.max(...v) - Math.min(...v)) / 2), place = [4.2, 4.6, 16.4];
  check('on the heroic build that is 4.2 ahead, 4.6 out and 16.4 up, a third of a unit either way as it breathes: the place the body gives the thing', hm.every((v, k) => near(v, place[k], .1)) && hw.every(v => v < .35), `${hm.map(f2).join(', ')}, give or take ${hw.map(f2).join(', ')}`);
  check('the other arm is left as it hangs, and the chest where it stood', P(hand, 'handL').join() === P(base, 'handL').join() && P(hand, 'shC').join() === P(base, 'shC').join() && P(hand, 'head').join() === P(base, 'head').join());
  check('the left hand\'s is its mirror', near(P(left, 'handL')[0], hR[0], .01) && near(P(left, 'handL')[1], -hR[1] + 2 * P(base, 'shC')[1], .6) && P(left, 'handR').join() === bR.join(), P(left, 'handL').join(', '));
  check('and it is not the lift\'s pose: that one bends the body to the thing', P(lift, 'shC')[0] > P(hand, 'shC')[0] + .5 || P(lift, 'handL').join() !== P(base, 'handL').join(), `the lift's chest ${P(lift, 'shC').join(', ')}`);
  const arms = still({ hold: [5.8, 12, 6, 11], carryArms: 6 / 16 }), aR = P(arms, 'handR'), aL = P(arms, 'handL');
  check('carryArms: both hands in front of the belly, a little over the hips, as wide apart as the thing lets them', near(aR[0], 4.2, .6) && near(aL[0], aR[0], .01) && aR[1] > 4 && aL[1] < -4 && near(aR[1], -aL[1], .01) && near(aR[2], P(base, 'hipC')[2] + .9, .6) && near(aL[2], aR[2], .01), `${aR.join(', ')} and ${aL.join(', ')}`);
  check('the chest and the head leant back from the hips', P(arms, 'shC')[0] < P(base, 'shC')[0] - .9 && P(arms, 'head')[0] < P(base, 'head')[0] - 1.2 && P(arms, 'footR').join() === P(base, 'footR').join());
  const thin = still({ hold: [3, 12, 2, 11], carryArms: 2 / 16 });
  check('a narrower thing brings the hands closer', P(thin, 'handR')[1] < aR[1] - 2, `${P(thin, 'handR')[1]} for ${aR[1]}`);
  const walk = more => { const rig = new E.Humanoid({ size: 1, weapon: null, seed: 3 }), xs = []; for (let i = 0; i < 360; i++) { rig.update(DT, Object.assign({ x: i * 85 / 120, y: 0, z: 0, vx: 85, vy: 0, vz: 0, facing: 0 }, more)); if (i >= 240) xs.push([rig.J.handR[0], rig.J.handL[0]]); } return [0, 1].map(k => Math.max(...xs.map(v => v[k])) - Math.min(...xs.map(v => v[k]))); };
  const sw = walk({ hold: [6, 14, 2, 8], carryHand: 1 }), free = walk({});
  check('at a run the hand with the thing is held steady and the other swings as it did', sw[0] < free[0] * .35 && near(sw[1], free[1], .3), `the right hand moves ${f2(sw[0])} for ${f2(free[0])} free, the left ${f2(sw[1])} for ${f2(free[1])}`);
}

console.log('\n7. with every option on, random play with things of all three kinds');
{
  const run = seed => {
    const rnd = rng(seed), map = yard(); let c = {}, n = [0, 0, 0];
    const hero = new E.Mover({ x: 60 + rnd() * 100, y: 30 + rnd() * 50, r: 5, grab: true, swim: true, swimUnder: true, plunge: true, clearance: true, crawl: seed % 2 === 0, climb: true, climbAny: seed % 4 === 1, glide: true, acrobatics: true, lively: true, ledge: true, analog: seed % 3 === 0, bonk: true, airSteer: true, landBySpeed: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, stumble: true, hotGround: true, breakfall: true, hitSides: true, cut: .45, carrySide: seed % 2 ? 1 : -1 });
    const things = [LIGHT, HEAVY, PLAIN, LIGHT].map((o, k) => new E.Body(Object.assign({ x: 80 + k * 40, y: 80 }, o))), rig = new E.Humanoid({ size: 1, weapon: null, seed }), out = []; let err = null, nan = 0;
    try {
      for (let i = 0; i < 9000; i++) {
        if (i % 25 === 0) { const a = rnd() * 6.283, m = rnd() < .15 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, crouch: rnd() < .15, jump: rnd() < .4, jumpPressed: rnd() < .3 }; } else c = Object.assign({}, c, { jumpPressed: rnd() < .02 });
        const r = rnd();
        if (r < .006) { if (hero.holding) { if (rnd() < .5) hero.toss(rnd() < .3 ? { at: [hero.x + 60, hero.y, 0] } : undefined); else hero.putDown(); } else if (hero.onGround && !hero.swimming) { const t = things[Math.floor(rnd() * things.length)]; if (!t.thrown) { t.x = hero.x + Math.cos(hero.facing) * 11; t.y = hero.y + Math.sin(hero.facing) * 11; t.z = hero.z; t.vx = t.vy = t.vz = 0; hero.take(t); } } }
        else if (r < .023) hero.knock(rnd() * 6.283, { weight: rnd() }); else if (r < .026) hero.dodge(rnd() * 6.283);
        if (hero.inHazard) hero.respawn();
        hero.update(DT, map, c); for (const t of things) { t.update(DT, map); if (t.z < -5 || !(Math.abs(t.x) < 5000)) { t.x = 100; t.y = 80; t.z = 0; t.vx = t.vy = t.vz = 0; } if (map.floorAt(t.x, t.y) === 'water' && !t.heldBy) { t.x = 100 + rnd() * 60; t.y = 80; t.z = 0; t.vx = t.vy = t.vz = 0; } }
        const rs = hero.rigState(); rig.update(DT, rs);
        if (![hero.x, hero.y, hero.z, ...things.flatMap(t => [t.x, t.y, t.z])].every(Number.isFinite) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) nan++;
        const kind = hero.holding ? hero.holding.carry : null; if (kind === 'hand') n[0]++; else if (kind === 'arms') n[1]++; else if (hero.holding) n[2]++;
        if (hero.holding && hero.holding.heldBy !== hero) throw new Error('step ' + i + ': it holds a thing that is not held by it');
        if (rs.carryHand !== undefined && kind !== 'hand' || rs.carryArms !== undefined && kind !== 'arms') throw new Error('step ' + i + ': the rig is told a carry it has not');
        if (i % 40 === 0) out.push([hero.x, hero.y, hero.z, things.map(t => t.x + t.z).join()].join());
      }
    } catch (e) { err = e; }
    return { err, nan, n, sig: out.join('|') };
  };
  let ok = true, detail = '', tot = [0, 0, 0];
  for (const seed of [1, 2, 3, 4, 5, 6, 9, 10]) { const A = run(seed); A.n.forEach((v, k) => { tot[k] += v; }); if (A.err || A.nan) { ok = false; detail = detail || `seed ${seed}: ${A.err ? String(A.err.stack || A.err).split('\n').slice(0, 2).join(' ') : A.nan + ' steps with a number that is none'}`; } }
  check('eight runs of 9000 steps: no error, no number that is none in the body, the things or the figure\'s joints', ok && tot.every(v => v > 500), detail || `${tot[0]} steps with a thing in one hand, ${tot[1]} in both arms, ${tot[2]} over the head`);
  check('the same seed gives the same run', run(7).sig === run(7).sig);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nmover-carry: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-carry: all passed');
process.exit(problems.length ? 1 : 0);
