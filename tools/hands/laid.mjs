// What has what of a body at once (src/emberdeep/18-characters.js, one row a move: gives, of, not, rank; 24a-stand-ins.js), on Codex and Dan, the two bodies the rows
// are laid on: a blow has the hands whatever is said of them, but for those that hold something, and is seen from a seat, the body staying on it; a thing in one hand
// stays there through a blow of the other; a keg, a lip and a rope keep the hands from what ails it; the flask takes them at its own pace; of several ailments the
// highest shows alone, as the engine has it, and none on a body that lies, hangs, swims or sits; and a hand comes to what it holds.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, E } = G, R = X.rows, V = E.V3, list = R.list, two = ['codex', 'dan'], base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, len = (a, b) => Math.hypot(...a.map((q, i) => q - b[i]));
const body = (id, t = 3) => { const rig = X.charRig(X.newHero(id)); rig.t = t; return rig; }, step = (rig, s, dt = 1 / 60) => rig.update(dt, Object.assign({}, base, s)), go = (rig, s, secs) => { for (let i = 0; i < Math.round(secs * 60); i++) step(rig, typeof s === 'function' ? s(i / 60) : s); return rig; };
const slash = (u, spec = E.MOVES.slash) => ({ attack: { spec, phase: u < .3 ? 'wind' : u < .6 ? 'active' : 'recover', u: Math.min(.99, u < .3 ? u / .3 : u < .6 ? (u - .3) / .3 : (u - .6) / .4) } }), key = M => M.word || M.id;
/** where a hand is by the body's own reckoning of it: Codex's float from its feet, Dan's hang from its shoulders; and where its blade or its quill points */
// A spring turns the whole rig after the weapon and contact passes. Compare the hand to the same
// stroke in its own frame: undo just that pitch around the folio (Codex), or on the shoulder-relative
// vector (Dan). Thus all four new moves still face every arm, grip, weapon and flask check below.
const turns = M => M.state && E.ACTIONS[M.state.act]?.tumbling;
const upright = (rig, v, point = false) => {
  const row = rig.rows.over.find(q => turns(q.M));
  if (!row) return v;
  const a = E.angDiff(0, row.P.over) * row.w, c = Math.cos(a), s = Math.sin(a);
  const x = point ? rig.B.f : 0, z = point ? rig.B.z : 0;
  return [x + c * (v[0] - x) - s * (v[2] - z), v[1], z + s * (v[0] - x) + c * (v[2] - z)];
};
const hand = (rig, k) => rig.J['sh' + k] ? upright(rig, V.sub(rig.J['hand' + k], rig.J['sh' + k])) : upright(rig, rig.J['hand' + k], true);
const blade = (rig, k) => upright(rig, rig.J['dir' + k] || rig.J.bladeDir);
/** the state of a row without what the row itself says or puts aside: its height, its run, its pose by name */
const under = (M, t = 1) => { const s = {}, L = typeof M.instead === 'function' ? M.instead(1, M.state, t) : M.instead || []; for (const k of ['z', 'vx', 'pose', 'frame']) if (M.state[k] !== undefined && !L.includes(k)) s[k] = M.state[k]; return s; };
/** the rows laid over this body (except the older full turns that have no separate pitch channel here) */
const laid = (id, more) => list.filter(M => M.state && !M.still && !M.look && R.pose(M, { hero: null }, id) && !['tumble', 'wall_flip', 'lie_side', 'die_back', 'die_side', 'die_stiff', 'die_blown'].includes(M.id) && !(id === 'codex' && M.id === 'vault') && more(M));   // (Codex goes over a low wall end over end)

// ---- a blow, a cast ----
const HOLDS = new Set(['clings_back', 'stabs_neck', 'hugged', 'slammed', 'bursts_free', 'push', 'pull', 'haul', 'held']);   // (whose hands are on something, or pinned, or at a work of their own)
{ const no = list.filter(M => M.gives === 'none' && !HOLDS.has(M.id)).map(M => M.id), lost = [...HOLDS].filter(id => X.REG.moves[id] && X.REG.moves[id].gives !== 'none'); check(!lost.length, 'what holds on with its hands holds on through a blow', lost); check(!no.length || !no.some(id => ['shocked', 'stumble', 'slip', 'struck', 'tottering', 'seat', 'parry', 'recoil', 'vault'].includes(id)), 'and hands that hold nothing are a blow\'s', no); }
for (const id of two) {
  const off = []; let n = 0;
  for (const M of laid(id, M => M.gives !== 'none' && M.gives !== 'hand' && M.rank > 0)) {
    n++; const a = go(body(id), M.state, .5), b = go(body(id), under(M), .5); for (let i = 0; i < 16; i++) { const u = slash(i / 24); step(a, Object.assign({}, M.state, u)); step(b, Object.assign({}, under(M), u)); if (i > 8) for (const k of ['L', 'R']) { const rests = a.J['tip' + k] && a.J['tip' + k][2] < -.9, d = Math.max(len(hand(a, k), hand(b, k)), rests ? 0 : len(blade(a, k), blade(b, k))); if (d > (id === 'dan' ? .3 : 1e-3)) { off.push(`${M.id} ${k} ${d.toFixed(1)}`); break; } } }
  }
  const came = []; for (const M of laid(id, M => M.gives !== 'none' && M.gives !== 'hand' && M.rank > 0)) for (const [what, busy] of [['a blow', i => slash(.3 + i / 60)], ['a keg', () => ({ hold: [.5, 30, 5, 12] })]]) {   // (the word comes while its hands are at something else)
    const keg = what === 'a keg'; if (keg && (M.gives === 'arms' || (Array.isArray(M.instead) && M.instead.includes('hold')))) continue;   // (none is held up lying, or where the row is in its place)
    const a = go(body(id), i => busy(0), .5), b = go(body(id), i => busy(0), .5); let d = 0; for (let i = 0; i < 12; i++) { const u = busy(i); step(a, Object.assign({}, M.state, u), 1 / 120); step(b, Object.assign({}, under(M, 0), u), 1 / 120); for (const k of ['L', 'R']) d = Math.max(d, keg ? len(a.J['hand' + k], b.J['hand' + k]) : len(hand(a, k), hand(b, k))); } if (d > (keg ? 2.5 : id === 'dan' ? .3 : 1e-3)) came.push(`${M.id} in ${what} ${d.toFixed(1)}`); }
  check(!came.length, `${id}: a word that comes while its hands are at a blow or on a keg never has them`, came);
  check(!off.length && n > 30, `${id}: under each of ${n} moves a blow has its hands where it always has them${id === 'codex' ? ' (its bolts leave from them: D174)' : ' (but a blade that has come to lie on the floor)'}`, [...new Set(off.map(q => q.replace(/ [\d.]+$/, '')))]);
}
for (const id of two) {
  for (const [what, ride] of [['a seat', { seat: 8 }], ['a saddle', { seat: 8, astride: true }]]) {
    const r = go(body(id), ride, .8), sat = r.J.hipC[2], from = hand(r, 'R'), rests = r.J.handL; let goes = 0, rise = 0, off = 0; for (let i = 0; i < 24; i++) { step(r, Object.assign({}, ride, slash(i / 24))); goes = Math.max(goes, len(hand(r, 'R'), from)); rise = Math.max(rise, Math.abs(r.J.hipC[2] - sat)); off = Math.max(off, len(r.J.handL, rests)); }
    check(goes > 8 && rise < 1 && off < 2, `a blow struck from ${what} is seen, and ${id} stays on it, its other hand where it was`, [goes, rise, off]);
  }
  const f = go(body(id), { carryHigh: -1 }, .8), up = f.J.handL[2]; let low = 99, R0 = hand(f, 'R'), sweep = 0; for (let i = 0; i < 24; i++) { step(f, Object.assign({ carryHigh: -1 }, slash(i / 24))); low = Math.min(low, f.J.handL[2]); sweep = Math.max(sweep, len(hand(f, 'R'), R0)); } const held = low; go(f, { carryHigh: -1, pose: 'cast' }, .3);
  check(up - held < 3 && sweep > 8 && up - f.J.handL[2] > 5, 'a thing held high in the left stays up through a blow of the right, and a cast has that hand too', [up, held, sweep, f.J.handL[2]]);
}

// ---- the flask ----
for (const id of two) {
  let most = 0, at = ''; const kept = [], quiet = go(body(id), {}, .5); quiet.hero.potionT = .8; const sip = (rig, s) => { rig.hero.potionT -= 1 / 120; step(rig, s, 1 / 120); };
  for (const M of laid(id, M => M.gives !== 'none' && (M.rank > 0 || M.gives === 'all'))) for (const on of M.rank > 0 ? [true] : [false, true]) {   // (in play an idle's word goes as he drinks: 24-moves.js MOV_lively; what is over it may stay)
    const a = go(body(id), M.state, .7), b = go(body(id), M.state, .7), s = on ? M.state : M.vs || {}; a.hero.potionT = .8;
    for (let i = 0; i < 48; i++) { const pa = [hand(a, 'L'), hand(a, 'R')], pb = [hand(b, 'L'), hand(b, 'R')], da = [blade(a, 'L'), blade(a, 'R')], db = [blade(b, 'L'), blade(b, 'R')]; sip(a, s); step(b, s, 1 / 120); ['L', 'R'].forEach((k, j) => { const d = len(hand(a, k), pa[j]) - len(hand(b, k), pb[j]) + 15 * (len(blade(a, k), da[j]) - len(blade(b, k), db[j])) * (id === 'dan' ? 1 : 0); if (d > most) { most = d; at = `${M.id}${on ? ' (still said)' : ''} ${k}`; } }); }
    if (on && M.rank > 0 && (!M.state.z || turns(M)) && !M.state.vx) { const q = go(body(id), under(M), .7); q.hero.potionT = .8; for (let i = 0; i < 48; i++) sip(q, under(M)); const d = len(hand(a, 'L'), hand(q, 'L')); if (d > 1.2) kept.push(`${M.id} ${d.toFixed(1)}`); }
  }
  check(most < (id === 'dan' ? 5.5 : 2.5), `${id} drinks out of any move: no hand and no blade leaps to it (the furthest in a 120th of a second)`, [most, at]);
  check(!kept.length, 'and the hand that lifts it is the flask\'s, whatever is still said', kept);
  const e = go(body(id), { teeter: 1 }, .8), row = (r, q) => [...r.rows.under, ...r.rows.over].find(m => m.M.id === q); e.hero.potionT = .8; let own = true; for (let i = 0; i < 10; i++) { sip(e, {}); const m = row(e, 'teeter'); own = own && !!m && m.l === m.w && m.r === m.w; }
  const c = go(body(id), { cold: 1 }, .8); c.hero.potionT = .8; for (let i = 0; i < 24; i++) sip(c, { cold: 1 }); const taken = row(c, 'cold').l; let back = 0; for (let i = 0; i < 12; i++) { sip(c, {}); const m = row(c, 'cold'); if (m) back = Math.max(back, m.l); }
  check(own && taken === 0 && back === 0, 'what he was doing goes at its own pace, and as it goes it takes no hand back from the flask', [own, taken, back]);
}

// ---- several ailments at once ----
const ails = list.filter(M => M.of === 'ailment'), light = ails.filter(M => M.rank < 1).map(M => M.id);
const RANK = E.AILMENTS ? Object.fromEntries(Object.entries(E.AILMENTS).map(([k, A]) => [k, A.rank])) : Object.fromEntries('wet hot cold coughing sick entranced blinded deafened afraid dizzy stuck thrownOpen tottering asleep lifted shocked frozen'.split(' ').map((k, i) => [k, i]));   // (section 28's order, for an engine that has it not yet)
{ const known = ails.filter(M => RANK[key(M)] !== undefined); check(known.length >= 17 && known.every((M, i) => !i || RANK[key(known[i - 1])] < RANK[key(M)]), `they rank as the engine has them${E.AILMENTS ? ' (E.AILMENTS)' : ''}`, known.map(M => [M.id, RANK[key(M)]])); }
check(ails.length >= 18 && light.length >= 11 && ails.every(M => M.id === 'frozen' || M.not), `${ails.length} ailments of one kind, ${light.length} of them under every move he makes`, light);
for (const id of two) {
  const two2 = [], over = []; for (let i = 0; i < ails.length; i++) for (let j = i + 1; j < ails.length; j++) if (!ails[j].still) {
    const s = Object.assign({}, ails[i].state, ails[j].state), alone = Object.assign({}, s, { [key(ails[i])]: undefined }), a = go(body(id), s, .4), b = go(body(id), alone, .4); if (JSON.stringify(a.J) !== JSON.stringify(b.J)) two2.push(ails[i].id + ' + ' + ails[j].id);
  }
  check(!two2.length, `${id} with two of them shows the higher one alone, to the last bit`, two2.slice(0, 8));
  for (const [what, s] of [['down', { down: 1 }], ['on a lip', { hang: true, hangZ: 26, z: 6 }], ['on a rope', { swing: .3, z: 8 }], ['afloat', { swim: true, afloat: true, stroke: .5 }], ['sitting', { sit: true }], ['on a seat', { seat: 8 }], ['on a great back', { seizing: 'back', hang: true, hangZ: 28 }], ['in its arms', { seized: 'hug', gripLeft: .8 }], ['on its hip', { hipSlide: true, slideOn: 'hip', vx: 90 }]]) {
    const b = JSON.stringify(go(body(id), s, .25).J); for (const M of ails) if (!M.still && JSON.stringify(go(body(id), Object.assign({}, M.state, { z: 0 }, s), .25).J) !== b) over.push(`${what}, ${M.id}`);
  }
  check(!over.length, 'and none where something else has its whole body', over.slice(0, 8));
  const keg = { hold: [.5, 30, 5, 12] }, full = go(body(id), keg, .8), slipped = ails.filter(M => !M.still && !M.state.z).map(M => { const r = go(body(id), Object.assign({}, M.state, keg), .8); return [M.id, Math.max(len(r.hand('L'), full.hand('L')), len(r.hand('R'), full.hand('R')))]; }).filter(q => q[1] > 3.2); check(!slipped.length, 'with a keg in its arms they stay on the keg', slipped);
  const stays = []; for (const [what, s, but] of [['a roll', { dash: true, vx: 220 }, []], ['a flinch', { hurt: true }, ['afraid']], ['a pose by name', { pose: 'cheer' }, ['afraid', 'dizzy']]]) for (const M of ails) if (M.rank < 1) {
    const r = go(body(id), M.state, .8), lay = () => Math.max(0, ...r.rows.over.filter(m => m.M === M).map(m => m.w)), whole = lay(); go(r, Object.assign({}, M.state, s), .4); const then = lay(); go(r, M.state, .8); if (whole !== 1 || lay() !== 1 || (then < .01) === but.includes(M.id)) stays.push(`${what}, ${M.id} ${then.toFixed(2)}`);
  }
  check(!stays.length, 'what leaves it its legs steps back for a roll, a flinch and a pose by name, and is there again after (but fear, which a blow does not end)', stays);
}

// ---- hands come to what they hold ----
for (const id of two) {
  const miss = []; for (const M of laid(id, M => M.rank > 0)) {
    const r = go(body(id), M.state, 1.2), m = r.rows.over.find(q => q.M === M); if (!m || !m.P || m.w < .99) continue; const ride = id === 'codex' && m.P.z === undefined ? r.hover - 4 : 0;
    for (const [k, sd, w] of [['L', -1, m.l], ['R', 1, m.r]]) { const h = m.P[k] || m.P.hands; if (h && w > .99) { const d = len([h[0], sd * h[1], h[2] + ride], id === 'codex' ? hand(r, k) : r.J['hand' + k]); if (d > 1.5) miss.push(`${M.id} ${k} ${d.toFixed(1)}`); } }
  }
  check(!miss.length, `${id}: every row that says where a hand is has it there`, miss);
  const far = []; for (const [what, p, s] of [['a latch', [9, -3, 14]], ['a lid by its feet', [10, -4, 7]], ['a strap overhead', [4, -3, 33]], ['a lever at its side', [4, -11, 15]], ['the block it pushes', [6, -3, 12], { push: 3 }], ['the block it pulls', [6, -3, 12], { pull: 6 }]]) for (const face of [0, 2.2]) {
    const c = Math.cos(face), n = Math.sin(face), at = q => [q[0] * c - q[1] * n, q[0] * n + q[1] * c, q[2]], L = at(p), Q = at([p[0], -p[1], p[2]]), r = go(body(id), Object.assign({ facing: face, handL: 1, handLX: L[0], handLY: L[1], handLZ: L[2], handR: 1, handRX: Q[0], handRY: Q[1], handRZ: Q[2] }, s), 1), d = Math.max(len(r.hand('L'), L), len(r.hand('R'), Q)); if (d > 1.2) far.push(`${what} ${d.toFixed(1)}`);
  }
  check(!far.length, 'and where the state says a point of the world for it, there it is, whichever way it faces', far);
  const k = go(body(id), { pose: 'kneel' }, .5), knelt = k.J.head[2]; let top = 0; for (let i = 0; i < 40; i++) { step(k, { pose: 'kneel', work: .001 + i / 60 }); top = Math.max(top, k.J.head[2]); } check(top < knelt + 1 && k.J.head[2] < knelt - 3, 'down on a knee and then at its work, it goes on down: no hop up between', [knelt, top, k.J.head[2]]);
}
done();
