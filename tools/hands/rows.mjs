// One row a move for three heroes (src/emberdeep/18-characters.js, def('moves', id, { ... })): every row is whole and every body keeps it; a row made
// here, on the spot, is on Codex and Dan, in the checks, in the reel's list and among the stages by that alone; once a row is gone nothing is left of it;
// what is caught in ice is held as it was, and trembles whole; a new hero with no pose for a move is told the nearest it has; the row the manual gives to
// copy is a good one; what a row says that nobody reads is told to whoever wrote it. (What a blow, a load, the flask, one ailment beside another have of a
// row: laid.mjs.)
import { readFileSync } from 'node:fs';
import { game, check, note, near, done } from './lib.mjs';
import { SoftCanvas } from '../soft-canvas.mjs';

const G = await game({ depth: 1 }), { X, E, h } = G, R = X.rows, len = v => Math.hypot(...v), sub = (a, b) => a.map((q, i) => q - b[i]), V3 = E.V3;
const body = (id, t = 3) => { const H = X.newHero(id), rig = X.charRig(H); rig.t = t; return rig; }, base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, go = (rig, s, secs) => { for (let i = 0; i < Math.round(secs * 60); i++) rig.update(1 / 60, Object.assign({}, base, typeof s === 'function' ? s(i / 60) : s)); return rig; };
/** a canvas that keeps what is drawn on it: what is not its background is there (the page's own keeps nothing: tools/page.mjs) */
const canvas = (w, h) => Object.assign(new SoftCanvas(w, h, '#010203'), { getImageData() { const d = this.data.slice(), b = this.bg; for (let i = 0; i < d.length; i += 4) d[i + 3] = d[i] === b[0] && d[i + 1] === b[1] && d[i + 2] === b[2] ? 0 : 255; return { data: d }; } });
const apart = (a, b, ks = Object.keys(a.J)) => Math.max(...ks.map(k => (Array.isArray(a.J[k]) ? len(sub(a.J[k], b.J[k])) : 0)));

// ---- the rows there are ----
const list = R.list, ids = list.map(M => M.id), bad = [];
check(list.every((M, i) => !i || list[i - 1].rank <= M.rank), 'the rows lie in the order of their ranks');
for (const M of list) {
  if (M.rank > 0 && (M.codex || M.dan) && !M.like && !M.still) bad.push(M.id + ': no like (a new hero has nothing to show)');   // (rank 0: the idle's, a new hero's template has them; still: rowStill holds any body)
  if ((M.codex && !M.dan) || (M.dan && !M.codex)) bad.push(M.id + ': a pose for one of the two only');
}
check(!bad.length, `each of the ${list.length} rows has a pose for both bodies of their own and the nearest word for a new one's`, bad);
for (const id of ['wanderer', 'codex', 'dan']) { const r = X.checkRig(id, { canvas }); check(r.ok && r.states >= list.filter(M => M.state).length + 14, `${id} keeps the contract, every row of them (checkRig, ${r.states} states)`, r.problems.slice(0, 4)); }

// ---- how they move: the character sheet's own marks (tools/ed-sheet.mjs, 5), here for both bodies of their own ----
// (a death to its end, whatever else for .7 s. By the game's own step, a 120th, and at clocks set here: a body begins its breathing at a random moment, and a row more before a state would move that moment)
for (const id of ['codex', 'dan']) {
  const pops = [], low = [], span = {};
  for (const clock of [2, 5.5]) for (const [name, st, hold, mv] of X.CHAR_STATES) {
    const rig = body(id, clock), walk = {}; let was = null, deep = 0;
    for (const [s, secs] of [[{}, .2], [st, st.dieBy ? hold : Math.min(hold, .7)], [{}, .4]]) for (let i = 0; i < Math.round(secs * 120); i++) {
      rig.update(1 / 120, Object.assign({}, base, { facing: .6 }, s)); const J = rig.J, now = {}; for (const k in J) if (!/^(bladeDir|dir)/.test(k)) { now[k] = rig.worldOffset(J[k]); if (was) (walk[k] || (walk[k] = [])).push(len(sub(now[k], was[k]))); deep = Math.min(deep, rig.z + now[k][2]); } was = now;
      for (const [a, b] of rig.bones || []) { const l = len(sub(J[a], J[b])), q = span[a + '-' + b] || (span[a + '-' + b] = [l, l, '', '']); if (l < q[0]) { q[0] = l; q[2] = name; } if (l > q[1]) { q[1] = l; q[3] = name; } }
    }
    for (const k in walk) { const d = walk[k]; for (let i = 1; i < d.length - 1; i++) if (d[i] > 9 && d[i] > 2.5 * Math.max(d[i - 1], d[i + 1], .5)) pops.push(`${name}: ${k} ${d[i].toFixed(1)}`); }
    if (deep < -1.5 && !(mv && mv.below)) low.push(`${name}: ${deep.toFixed(1)}`);
  }
  const stretched = Object.entries(span).filter(([, q]) => q[1] > q[0] * 1.12).map(([k, q]) => `${k} ${q[0].toFixed(1)} (${q[2]}) to ${q[1].toFixed(1)} (${q[3]})`);
  check(!pops.length, `${id} eases into and out of all ${X.CHAR_STATES.length} states: no joint jumps in one step`, pops); check(!low.length, 'nothing of it goes under the floor', low); check(!stretched.length, 'its bones keep their length', stretched);
}
// one thing after another, as a fight brings them: [seconds, the state, or how it goes over them (0 to 1)] in turn
const cut = u => ({ attack: u < .35 ? E.move('slash', u / .35, 'wind') : u < .6 ? E.move('slash', (u - .35) / .25, 'active') : E.move('slash', (u - .6) / .4, 'recover') });
const SEQ = { 'thrown over, on its face': [[.7, u => ({ down: 1, hurt: true, air: true, lie: 'face', tumble: -Math.max(.0001, u), z: 96 * u * (1 - u) })], [.8, { down: 1, lie: 'face' }], [.6, {}]], 'thrown over, on its back, and off backward': [[.7, u => ({ down: 1, hurt: true, air: true, tumble: Math.max(.0001, u), z: 96 * u * (1 - u) })], [.4, { down: 1 }], [.6, { scramble: true, down: 1 }], [.5, {}]],
  'struck, on its side': [[.3, {}], [.15, { hurt: true, hitK: 1, hitFrom: 1.5 }], [.8, { down: 1, lie: 'left' }], [.6, {}]], 'on a wall and down it': [[.3, { vx: -80 }], [.9, u => ({ splat: Math.max(.0001, u) })], [.5, {}]], 'cold, sick, cold again': [[.5, { cold: 1 }], [.8, { cold: 1, sick: 1 }], [.6, { cold: 1 }], [.4, {}]],
  'afraid, off, looking back': [[.4, { afraid: 1 }], [2, u => ({ afraid: 1, vx: Math.min(84, 2000 * u) })], [.4, { afraid: 1 }]], 'a blow on its guard, thrown off, one of its own': [[.4, { pose: 'block' }], [.2, u => ({ pose: 'block', guardHit: 1 - u })], [.35, u => ({ pose: 'block', parry: Math.max(.0001, u) })], [.4, cut], [.3, {}]],
  'back from a blow, and at it': [[.2, {}], [.16, u => ({ stepBack: Math.max(.0001, u), air: true, z: 6 * u * (1 - u) })], [.4, cut], [.3, {}]], 'up on a great back, a stab, off': [[.1, { reach: true, air: true, z: 8 }], [.4, { seizing: 'back', hang: true, hangZ: 28, gripLeft: 1, wrench: 1, z: 20 }], [.4, { seizing: 'neck', seat: 10.3, astride: true, fights: true, gripLeft: 1, wrench: 1, z: 20 }], [.5, u => ({ seizing: 'neck', seat: 10.3, astride: true, fights: true, gripLeft: 1, wrench: 1, z: 20, stabs: Math.max(.0001, u) })], [.5, u => ({ seizing: 'neck', seat: 10.3, astride: true, fights: true, gripLeft: 1 - .4 * u, wrench: 1, z: 20, buck: Math.sin(Math.PI * u), buckDir: 1.57 })], [.2, { air: true, z: 12 }], [.3, {}]],
  'in a brute\'s arms, over its head, down': [[.2, { paired: 'bearHug', pairedU: .5, hurt: true, air: true, flail: .8, z: 4 }], [.6, u => ({ seized: 'hug', gripLeft: 1 - .4 * u, struggled: u > .5 && u < .51, wrench: 1, hurt: true, air: true, flail: .8, z: 12 })], [.94, u => ({ paired: 'slam', pairedU: Math.max(.0001, u), hurt: true, air: u < .43, flail: u < .43 ? 1 : 0, down: u < .43 ? 0 : 1, lie: 'back', z: u < .3 ? 12 + 60 * u : u < .43 ? 30 * (1 - (u - .3) / .13) : 0 })], [.6, { down: 1, lie: 'back' }], [.4, {}]],
  'in its arms, and out of them': [[.4, { seized: 'hug', gripLeft: .6, wrench: -1, hurt: true, air: true, flail: .8, z: 12 }], [.54, u => ({ pair: 'breakFree.hug', pairU: Math.max(.0001, u), air: u < .5, z: 12 * Math.max(0, 1 - 2 * u) })], [.4, {}]] };
for (const id of ['codex', 'dan']) {
  const leaps = []; for (const name in SEQ) { const rig = body(id, 2), walk = {}; let was = null; for (const [secs, st] of SEQ[name]) for (let i = 0, n = Math.round(secs * 120); i < n; i++) { rig.update(1 / 120, Object.assign({}, base, typeof st === 'function' ? st(i / n) : st)); if (was) for (const k in rig.J) if (!/^(bladeDir|dir)/.test(k)) (walk[k] || (walk[k] = [])).push(len(sub(rig.J[k], was[k]))); was = rig.J; }
    for (const k in walk) { const d = walk[k]; for (let i = 1; i < d.length - 1; i++) if (d[i] > 9 && d[i] > 2 * Math.max(d[i - 1], d[i + 1], .5)) leaps.push(`${name}: ${k} ${d[i].toFixed(1)}`); } }
  check(!leaps.length, `and from one to the next in ${Object.keys(SEQ).length} turns a fight may take`, leaps);
}
for (const id of ['codex', 'dan']) {
  const l = go(body(id), { down: 1, lie: 'left' }, 1), r = go(body(id), { down: 1, lie: 'right' }, 1), v = go(body(id), t => ({ overWall: .5, wallTop: 4, wallIn: 0, wallOut: 6, air: true, z: 16 }), .4), up = q => { const a = V3.sub(q.J.shC, q.J.hipC); return a[1]; };
  check(id === 'dan' ? l.J.shL[2] < l.J.shR[2] - 4 && r.J.shR[2] < r.J.shL[2] - 4 : up(l) < -4 && up(r) > 4, `${id} lies on the side it is told`, id === 'dan' ? [l.J.shL[2], l.J.shR[2], r.J.shL[2], r.J.shR[2]] : [up(l), up(r)]);
  if (id === 'dan') {   // (it leaps: a scythe's point to the stone as it comes over, then nothing of it: daylight under its belly, and its hind legs before it as it comes down)
    const at = (x, top, near0, far0) => go(body(id), { overWall: x, wallTop: top, wallIn: near0, wallOut: far0, air: true, z: 12 - top }, .4), on = at(.3, -3, -2, 14), mid = at(.52, -5, -7, 9), low = ['hipC', 'shC', 'kneeL', 'kneeR', 'hockL', 'hockR', 'footL', 'footR', 'handR'], out = at(.82, 1.5, -14, 2);
    check(near(on.J.tipR[2], -3, 2.5) && on.J.tipR[0] > -4 && on.J.tipR[0] < 16, 'over a wall the point of a scythe is on the top of it', on.J.tipR); check(low.every(k => mid.J[k][2] > -5 + 5), 'and its body well clear of the stone', low.map(k => [k, +(mid.J[k][2] + 5).toFixed(1)])); check(out.J.footL[0] > 4 && out.J.footR[0] > 4, 'its hind legs before it as it comes down', [out.J.footL, out.J.footR]);
  }
  else check(Math.abs(v.over) > 1.8, 'over a wall it goes shut, end over end: half way it is upside down', v.over);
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

// ---- and gone again ----
for (const id of ['codex', 'dan']) {
  const a = body(id), all = ids.filter(q => q !== 'test_bow' && list.find(M => M.id === q).state && !list.find(M => M.id === q).still);
  for (const q of all) { const s = list.find(M => M.id === q).state; a.update(1 / 60, Object.assign({}, base, s)); }
  go(a, {}, 9); check(a.rowT.size === 0, `every word said to ${id} and let go of leaves nothing on it`, [...a.rowT.keys()].map(M => M.id));
}

// ---- caught as it was ----
for (const id of ['codex', 'dan']) {
  const a = go(body(id), { vx: 84, run: 1 }, .4), J = JSON.stringify(a.J), head = a.head(); a.update(1 / 60, Object.assign({}, base, { frozen: 1, vx: 0 })); const J1 = JSON.stringify(a.J); go(a, { frozen: .9 }, .3);
  check(J1 === J && JSON.stringify(a.J) === J, `${id} in ice stays as it was caught, in the middle of a stride`);
  a.update(1 / 60, Object.assign({}, base, { frozen: .2, x: 5 })); check(near(a.head()[0], head[0] + 5, 1.2) && JSON.stringify(a.J) !== J, 'it goes where it is shoved, and trembles as the ice gives', a.head()[0] - head[0]);
  const rows = new Set(); let moved = 0, was = null; for (let i = 0; i < 12; i++) { a.update(1 / 60, Object.assign({}, base, { frozen: .12 - i * .002, facing: .35 })); const c = canvas(90, 90); a.draw(c, 45, 65, E.VIEWS.iso); if (was) for (let q = 0; q < c.data.length; q += 4) if (c.data[q] !== was[q] || c.data[q + 1] !== was[q + 1] || c.data[q + 2] !== was[q + 2]) { moved++; rows.add(Math.floor(q / 360)); } was = c.data; }
  check(moved / 11 > 120 && Math.max(...rows) - Math.min(...rows) > 34, 'the whole of it trembles, not its hands alone (what is drawn of it, over all its height)', [Math.round(moved / 11), Math.max(...rows) - Math.min(...rows)]);
  go(a, {}, 1); check(apart(a, go(body(id), {}, 1)) < 25 && a.J.hipC.every(Number.isFinite), 'and comes out of it standing');
}

// ---- a hero with a body the rows do not know ----
const C = X.CHARACTERS.codex, rig = body('codex'), H = rig.hero, told = {};
const step = (key, s) => { const q = Object.assign({}, base, s), T = { t: 0, hero: H, facing: 0 }; H.character = 'nobody'; try { return R.step(T, key, q, 1 / 60); } finally { H.character = 'codex'; } };
const s1 = step('nobody', { dizzy: 1 }), s2 = step('nobody', { stabs: .2, seat: 5 }); check(s1.s.pant === true && s2.s.sit === true && s2.s.pose === 'cast' && !s1.over.length, 'a body with no pose for a move is told the nearest that every body has', [s1.s, s2.s]);
C.poses = { dizzy: { hands: [1, 2, 3] } }; const own = go(body('codex'), { dizzy: 1 }, .8); delete C.poses; check(near(own.J.handL[0], 1, .01) && near(own.J.handR[1], 2, .01), "and a hero's own pose for a row (poses, his entry) goes before the row's", [own.J.handL, own.J.handR]);

// ---- the manual's own row, copied as it stands ----
{ const text = readFileSync(new URL('../../src/emberdeep/18-characters.js', import.meta.url), 'utf8'), at = text.indexOf("*     def('moves', 'shake_off'"), copy = text.slice(at, text.indexOf('});\n', at) + 3).replace(/^ ?\*/gm, ''); new Function('def', copy)(R.def);
  const M = X.REG.moves.shake_off, faults = ['codex', 'dan'].flatMap(id => X.checkRig(id, { canvas }).problems); h.rigState = Object.assign({ x: h.x, y: h.y, z: 0, vx: 0, vy: 0, facing: 0 }, M.state); const there = R.told(JSON.parse(JSON.stringify(X.hub.frame(null, h))));
  check(!faults.length && R.is(M, there) === .5 && R.is(M, M.gallery(.6)) === .5 && X.CHAR_STATES.some(q => q[3] === M), 'the row the manual gives to copy is on both bodies, in the checks, on the other screens and in the gallery as it stands', [faults, there.shakeOff]); h.rigState = null; }

// ---- what nobody reads is told to whoever wrote it ----
const told2 = (id, o = { canvas }) => X.checkRig(id, o).problems, drop = id => { for (const l of [list, X.CHAR_STATES]) { const i = l.findIndex(q => (q.id || (q[3] && q[3].id)) === id); if (i >= 0) l.splice(i, 1); } delete X.REG.moves[id]; };
const deaf = told2(() => { const r = X.charRig(X.newHero('dan')); r.names = new Set([...r.names, 'shut']); return r; }); check(deaf.length === 4 && deaf.every(p => /knows the name "shut" and passes it over/.test(p)), 'a name a body says it knows and does not read: as it stands, in add, and both in an idle\'s row', deaf);
R.def('moves', 'test_word', { word: 'test_word', state: { test_word: 1, testList: [1, 2] }, like: { pose: 'crouch' }, codex: { nod: 1, tilt: [1, 0] }, dan: { nod: 1, tilt: [1, 0] } }); let w = told2('codex'); drop('test_word');
check(w.some(p => /goes by "test_word", which reaches no other screen/.test(p)) && w.some(p => /goes by a list, "testList"/.test(p)) && w.length === 2, 'a word and a list that would reach no other screen', w);
R.def('moves', 'test_mute', { word: 'testMute', state: { testMuted: 1 }, like: { pose: 'crouch' }, codex: { nod: 1, tilt: [1, 0] }, dan: { nod: 1, tilt: [1, 0] } }); w = told2('codex'); drop('test_mute'); check(w.some(p => /has a state that does not say it/.test(p)), 'a state that does not say its own word', w);
note(`${ids.length} rows: ${ids.filter(q => q !== 'test_bow').join(' ')}`);
done();
