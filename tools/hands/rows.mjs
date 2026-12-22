// One row a move for three heroes (src/emberdeep/18-characters.js, def('moves', id, { ... })): every row is whole and every body keeps it; a row made
// here, on the spot, is on Codex and Dan, in the checks, in the reel's list and among the stages by that alone; a hand a blow has is a blow's; once a row
// is gone nothing is left of it, to the last bit where a shot leaves from; what is caught in ice is held as it was; a new hero with no pose for a move is
// told the nearest it has.
import { game, check, note, near, done } from './lib.mjs';

const G = await game({ depth: 1 }), { X, E, h } = G, R = X.rows, len = v => Math.hypot(...v), sub = (a, b) => a.map((q, i) => q - b[i]), V3 = E.V3;
const body = id => { const H = X.newHero(id), rig = X.charRig(H); rig.t = 3; return rig; }, base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, go = (rig, s, secs) => { for (let i = 0; i < Math.round(secs * 60); i++) rig.update(1 / 60, Object.assign({}, base, typeof s === 'function' ? s(i / 60) : s)); return rig; };
const apart = (a, b, ks = Object.keys(a.J)) => Math.max(...ks.map(k => (Array.isArray(a.J[k]) ? len(sub(a.J[k], b.J[k])) : 0)));

// ---- the rows there are ----
const list = R.list, ids = list.map(M => M.id), bad = [];
check(list.every((M, i) => !i || list[i - 1].rank <= M.rank), 'the rows lie in the order of their ranks');
for (const M of list) {
  if (M.rank > 0 && (M.codex || M.dan) && !M.like && !M.still) bad.push(M.id + ': no like (a new hero has nothing to show)');   // (rank 0: the idle's, a new hero's template has them; still: rowStill holds any body)
  if ((M.codex && !M.dan) || (M.dan && !M.codex)) bad.push(M.id + ': a pose for one of the two only');
}
check(!bad.length, `each of the ${list.length} rows has a pose for both bodies of their own and the nearest word for a new one's`, bad);
for (const id of ['wanderer', 'codex', 'dan']) { const r = X.checkRig(id), p = r.problems.filter(q => !/put nothing on screen/.test(q)); check(!p.length && r.states >= list.filter(M => M.state).length + 14, `${id} keeps the contract, every row of them (checkRig, ${r.states} states)`, p.slice(0, 4)); }   // (what it draws is the browser's to check: tools/ed-character-test.mjs)

// ---- how they move: the character sheet's own marks (tools/ed-sheet.mjs, 5), here for both bodies of their own ----
for (const id of ['codex', 'dan']) {
  const pops = [], low = [], span = {}, said = X.CHAR_STATES.map(q => q[0]);
  for (const [name, st, hold, mv] of X.CHAR_STATES) {
    const rig = X.charRig(X.newHero(id)), walk = {}; let was = null, deep = 0;
    for (const [s, secs] of [[{}, .3], [st, hold], [{}, .5]]) for (let i = 0; i < Math.round(secs * 60); i++) {
      rig.update(1 / 60, Object.assign({}, base, { facing: .6 }, s)); const J = rig.J, now = {}; for (const k in J) if (!/^(bladeDir|dir)/.test(k)) { now[k] = rig.worldOffset(J[k]); if (was) (walk[k] || (walk[k] = [])).push(len(sub(now[k], was[k]))); deep = Math.min(deep, rig.z + now[k][2]); } was = now;
      for (const [a, b] of rig.bones || []) { const l = len(sub(J[a], J[b])), q = span[a + '-' + b] || (span[a + '-' + b] = [l, l, '', '']); if (l < q[0]) { q[0] = l; q[2] = name; } if (l > q[1]) { q[1] = l; q[3] = name; } }
    }
    for (const k in walk) { const d = walk[k]; for (let i = 1; i < d.length - 1; i++) if (d[i] > 9 && d[i] > 2.5 * Math.max(d[i - 1], d[i + 1], .5)) pops.push(`${name}: ${k} ${d[i].toFixed(1)}`); }
    if (deep < -1.5 && !(mv && mv.below)) low.push(`${name}: ${deep.toFixed(1)}`);
  }
  const stretched = Object.entries(span).filter(([, q]) => q[1] > q[0] * 1.12).map(([k, q]) => `${k} ${q[0].toFixed(1)} (${q[2]}) to ${q[1].toFixed(1)} (${q[3]})`);
  check(!pops.length, `${id} eases into and out of all ${said.length} states: no joint jumps in one step`, pops); check(!low.length, 'nothing of it goes under the floor', low); check(!stretched.length, 'its bones keep their length', stretched);
}
for (const id of ['codex', 'dan']) {
  const l = go(body(id), { down: 1, lie: 'left' }, 1), r = go(body(id), { down: 1, lie: 'right' }, 1), v = go(body(id), t => ({ overWall: .5, wallTop: 4, wallIn: 0, wallOut: 6, air: true, z: 16 }), .4), up = q => { const a = V3.sub(q.J.shC, q.J.hipC); return a[1]; };
  check(id === 'dan' ? l.J.shL[2] < l.J.shR[2] - 4 && r.J.shR[2] < r.J.shL[2] - 4 : up(l) < -4 && up(r) > 4, `${id} lies on the side it is told`, id === 'dan' ? [l.J.shL[2], l.J.shR[2], r.J.shL[2], r.J.shR[2]] : [up(l), up(r)]);
  check(near(v.J.handR[2], 5, 1.2) && len(sub(v.J.shC, v.J.hipC)) > 3 && Math.abs(up(v)) > 2.5, 'over a wall its hand is on the top and its body beside it, leant over', [v.J.handR, up(v)]);
}

// ---- one more, made here ----
const n0 = X.CHAR_STATES.length;
R.def('moves', 'test_bow', { word: 'testBow', side: true, state: { testBow: 1 }, rate: [20, 20], like: { pose: 'crouch' }, gallery: { testBow: 1 }, ghost: { keys: ['testAt'] }, stage: { depth: 1, begin: () => true },
  codex: { L: [9, 3, 12], add: { tilt: [.5, .3], nod: .4 } }, dan: [[0, { armL: [5, 3, -4, -30, 0], add: { tilt: [0, 0] } }], [1, { armL: [9, 3, 4, 10, 0], add: { tilt: [.5, .3] } }]] });
for (const id of ['codex', 'dan']) {
  const a = go(body(id), { testBow: 1 }, .4), b = go(body(id), {}, .4), c = go(body(id), { testBow: -1 }, .4), d = go(body(id), { testBow: .5 }, .4);
  const lean = q => sub(q.J.shC, q.J.hipC)[1], L = apart(a, b, ['handL']), r = apart(a, b, ['handR']);
  check(L > 3 && len(sub(a.J.shC, b.J.shC)) > 1.5, `${id} shows a row made this moment: its left hand goes there, its trunk leans`, [L, r]);
  check(lean(a) > 1 && lean(c) < -1 && apart(c, b, ['handR']) > 3, `turned over for the other side: ${id} leans the other way and it is the right hand that goes`, [lean(a), lean(c)]);
  check(lean(d) > lean(b) + .3 && lean(d) < lean(a) - .3, `half the number is half the way for ${id}`, [lean(b), lean(d), lean(a)]);
}
check(X.CHAR_STATES.length === n0 + 1 && X.checkRig('codex').states === n0 + 1, 'it is a state of the checks and of the character sheet');
check(X.MOV.stages().some(S => S.name === 'test_bow') && X.MOV.stage('test_bow') === true, 'and its stage is one the character test plays');

const n1 = list.length; R.def('moves', 'test_bow', Object.assign({}, X.REG.moves.test_bow, { rank: 4 })); check(list.length === n1 && X.CHAR_STATES.length === n0 + 1 && list.filter(M => M.id === 'test_bow').length === 1 && list.find(M => M.id === 'test_bow').rank === 4, 'registered again, the last one is the row, and the only one');

// ---- a blow's hands ----
const blow = u => ({ attack: { spec: E.MOVES.slash, phase: u < .1 ? 'wind' : 'active', u: Math.min(.99, u < .1 ? u * 10 : (u - .1) * 10) } });
for (const id of ['codex']) {   // (the bolts leave from Codex's quill and gauntlets: D174)
  const a = body(id), b = body(id); go(a, t => ({ dizzy: 1 }), .6); go(b, {}, .6); const before = len(sub(a.hand('R'), b.hand('R'))); let worst = 0, tip = 0;
  for (let i = 0; i < 12; i++) { a.update(1 / 60, Object.assign({}, base, { dizzy: 1 }, blow(i / 60))); b.update(1 / 60, Object.assign({}, base, blow(i / 60))); if (i > 6) { worst = Math.max(worst, len(sub(a.hand('R'), b.hand('R')))); tip = Math.max(tip, len(sub(a.tip(), b.tip()))); } }
  check(before > 4 && worst < 1e-9 && tip < 1e-9, `${id} reeling strikes from where it always does, to the last bit`, [before, worst, tip]);
}
for (const id of ['codex', 'dan']) {
  const a = body(id), b = body(id), all = ids.filter(q => q !== 'test_bow' && list.find(M => M.id === q).state && !list.find(M => M.id === q).still); let left = 0, who = '';
  for (const q of all) { const s = list.find(M => M.id === q).state; a.update(1 / 60, Object.assign({}, base, s)); }
  go(a, {}, 9); check(a.rowT.size === 0, `every word said to ${id} and let go of leaves nothing on it`, [...a.rowT.keys()].map(M => M.id));
}

// ---- caught as it was ----
for (const id of ['codex', 'dan']) {
  const a = go(body(id), { vx: 84, run: 1 }, .4), J = JSON.stringify(a.J), head = a.head(); a.update(1 / 60, Object.assign({}, base, { frozen: 1, vx: 0 })); const J1 = JSON.stringify(a.J); go(a, { frozen: .9 }, .3);
  check(J1 === J && JSON.stringify(a.J) === J, `${id} in ice stays as it was caught, in the middle of a stride`);
  a.update(1 / 60, Object.assign({}, base, { frozen: .2, x: 5 })); check(near(a.head()[0], head[0] + 5, 1.2) && JSON.stringify(a.J) !== J, 'it goes where it is shoved, and trembles as the ice gives', a.head()[0] - head[0]);
  go(a, {}, 1); check(apart(a, go(body(id), {}, 1)) < 25 && a.J.hipC.every(Number.isFinite), 'and comes out of it standing');
}

// ---- a hero with a body the rows do not know ----
const C = X.CHARACTERS.codex, rig = body('codex'), H = rig.hero, told = {};
const step = (key, s) => { const q = Object.assign({}, base, s), T = { t: 0, hero: H, facing: 0 }; H.character = 'nobody'; try { return R.step(T, key, q, 1 / 60); } finally { H.character = 'codex'; } };
const s1 = step('nobody', { dizzy: 1 }), s2 = step('nobody', { stab: .2, seat: 5 }); check(s1.s.pant === true && s2.s.sit === true && s2.s.hurt === true && !s1.over.length, 'a body with no pose for a move is told the nearest that every body has', [s1.s, s2.s]);
C.poses = { dizzy: { hands: [1, 2, 3] } }; const own = go(body('codex'), { dizzy: 1 }, .8); delete C.poses; check(near(own.J.handL[0], 1, .01) && near(own.J.handR[1], 2, .01), "and a hero's own pose for a row (poses, his entry) goes before the row's", [own.J.handL, own.J.handR]);
note(`${ids.length} rows: ${ids.filter(q => q !== 'test_bow').join(' ')}`);
done();
