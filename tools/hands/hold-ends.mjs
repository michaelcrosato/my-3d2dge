// Every way out of a hold and a ride (src/emberdeep/34a-holds.js, HLD_ends): in each part of both (reached for, shut, held, raised to be slammed, slammed, bursting out; leaping up, up, in a lurch, at the brink, thrown, leaping off)
// each thing that may end them happens: it is slain, he is, it is frozen, something else takes its body or his, the town portal's key, the level is left, his seat is. Within a step nobody has anybody, and within a second and a half
// (ice does not keep him: the hold goes on to its own end) he is on his feet on open floor, his blade in his hand, seen and struck like anybody, and it has its mind again. A table: a hold or a ride of a boss that is a row of its own is tried here by its name.
import { game, check, note, done } from './lib.mjs';

const G = await game({ depth: 5, draw: 0, heroes: 2 }), { X, ED } = G, W = G.page.window, H = W.__edHold, h = G.h, friend = G.hs[1], [x, y] = G.open(6), act = q => (q.act && q.act.name) || null, pair = () => [...H.HLD.pairs].find(p => p.h === h), weapon = h.rig.o.weapon;
let m = null; const errs0 = G.errs().length;
/** another action takes his body, as startAction has it (20-hero.js) */
const begins = (q, a) => { if (q.act && q.act.end) q.act.end(true); q.act = Object.assign({ t: 0, since: X.game.time }, a); };
const fresh = () => { if (h.act) { const a = h.act; h.act = null; if (a.end) a.end(false); } if (!h.alive) X.reviveHero(h); G.clear(); H.HLD.pairs.clear(); X.game.timeScale = 1; for (const q of G.hs) { if (!q.alive) X.reviveHero(q); q.hp = q.maxHp; q.inv = 0; q.st = {}; q.slotQ = null; q.dodgeQ = 0; q.act = null; q.dead = false; } G.put(h, x, y, 0); G.put(friend, x - 120, y, 0); friend.inv = 1e9; G.push(h, 0, 0); m = G.foe('brute', x + 20, y, { mind: true, hp: 1e4 }); Object.assign(m.ai, { slamCd: 1e9, chargeCd: 1e9, heftCd: 1e9, hugCd: 1e9 }); m.cool = 1e9; m.facing = Math.PI; };
const mash = i => { if (i % 12 === 0) G.press(h, 's0'); }, till = (f, n = 600, each) => { let i = 0; return G.until(() => { if (each) each(i++); return f(); }, n); };
const HOLDS = {
  reached: async () => { H.takes(h, m, 'hug'); await G.step(1); }, shut: async () => { H.takes(h, m, 'hug'); await till(() => pair().shut); await G.step(4); }, held: async () => { H.takes(h, m, 'hug'); await till(() => pair().E0.phase === 'held'); await G.step(20); },
  raised: async () => { H.takes(h, m, 'hug'); await till(() => pair().E0.phase === 'out'); await G.step(30); }, slammed: async () => { H.takes(h, m, 'hug'); await till(() => act(h) === 'down'); }, bursting: async () => { H.takes(h, m, 'hug'); await till(() => pair().E0.phase === 'out', 600, mash); await G.step(10); }
}, RIDES = {
  leaping: async () => { up(); await G.step(30); }, clinging: async () => { up(); await G.step(62); }, seated: async () => { up(); await till(() => pair().E0.phase === 'on'); await G.step(20); }, running: async () => { up(); await till(() => pair().E0.phase === 'on'); G.push(h, -1, 0); await G.step(40); }, lurching: async () => { up(); await till(() => !!pair().fist); await G.step(50); },
  stabbing: async () => { up(); await till(() => pair().E0.phase === 'on'); await G.step(4); G.press(h, 's0'); await G.step(22); }, thrown: async () => { up(); await till(() => pair().E0.phase === 'on'); pair().E0.throws(); await G.step(40); }, 'leaping off': async () => { up(); await till(() => pair().E0.phase === 'on'); G.press(h, 'dodge'); await G.step(34); }
};
const up = () => { m.facing = 0; H.dazed(m, 9); if (!H.ride(h, m)) throw new Error('he does not get up on it'); };
const ENDS = {
  'it is slain': () => X.dealDamage(m, { src: friend, amount: 1e7, el: 'phys', kb: 0 }), 'he is slain': () => { h.inv = 0; const a = h.act; if (a) a.takes = null; X.dealDamage(h, { src: null, amount: 1e7, el: 'fire', kb: 0 }); }, 'it is frozen': () => { m.st.freeze = { t: .9, p: 0 }; }, 'he is frozen': () => { h.st.freeze = { t: .9, p: 0 }; },
  "a friend's blow": () => X.dealDamage(m, { src: friend, amount: 5, el: 'phys', kb: 80, ang: 0 }), 'something else has its body': () => { W.__edFoe.endFoeAct(m, 'phase'); }, 'something else has his': () => { begins(h, { name: 'other', cancel: true, update() { return this.t++ < 3; } }); }, 'it is gone from the level': () => { ED.foes.splice(ED.foes.indexOf(m), 1); m.alive = false; m.gone = true; if (m.act) W.__edFoe.endFoeAct(m, 'fell'); }
};
/** what does not have him off its back */
const STAYS = new Set(['it is frozen', 'he is frozen', "a friend's blow"]);
async function run(what, begin, end, does) {
  fresh(); await begin(); if (!pair() && what !== 'hold') return; const n0 = G.errs().length; does(); await G.step(2); const p = pair(), slain = !h.alive, bad = [];
  if ((end === 'it is slain' || end === 'something else has its body' || end === 'it is gone from the level') && p && p.its) bad.push('it still has part in it');
  if ((slain || end === 'something else has his') && p && p.his) bad.push('he still has part in it');
  G.push(h, 0, 0); await G.step(end === 'he is frozen' ? 360 : 200); if (pair()) bad.push('the pair is there after a second and a half: ' + JSON.stringify([pair().kind, pair().out || pair().off, pair().E0.phase]));
  if (h.alive) { if (h.act && !/^(MOV_|STB_|down|gets_up)/.test(h.act.name)) bad.push('he is still in ' + h.act.name); if (h.z > 1 || !X.botWalkable(G.L, h.x, h.y)) bad.push(`not on open floor (${h.x | 0}, ${h.y | 0}, ${h.z.toFixed(1)})`); if (h.rig.o.weapon !== weapon) bad.push('his blade is not in his hand'); if (!(h.inv <= 1.2)) bad.push('nothing can touch him: ' + h.inv); const s = h.rigState || {}; for (const k of ['seized', 'seizing', 'paired', 'pair', 'seat', 'hang']) if (s[k] && !/^MOV_/.test(act(h) || '')) bad.push('his body still says ' + k); } else if (!h.dead || h.z > 1) bad.push('he does not lie there: ' + h.z);
  if (m.alive && ED.foes.includes(m)) { if (m.act && !['dazed', 'reeling', 'floored', 'getting_up'].includes(m.act.name)) bad.push('it is still in ' + m.act.name); if (!X.botWalkable(G.L, m.x, m.y) || m.z > 1) bad.push('it is not on open floor'); }
  const e = G.errs().slice(n0); if (e.length) bad.push('error: ' + e[0]); return bad;
}
let runs = 0;
for (const [what, T] of [['hold', HOLDS], ['ride', RIDES]]) for (const [part, begin] of Object.entries(T)) {
  const out = []; for (const [end, does] of Object.entries(ENDS)) { if (what === 'ride' && STAYS.has(end)) continue; const bad = await run(what, begin, end, does); if (!bad) { out.push(end + ': no pair to end'); continue; } runs++; if (bad.length) out.push(end + ': ' + bad.join(', ')); }
  check(!out.length, `${what}, ${part}: ${Object.keys(ENDS).length - (what === 'ride' ? STAYS.size : 0)} ways out of it, each clean`, out.join(' | '));
}
note(runs + ' endings');
for (const end of STAYS) { fresh(); await RIDES.running(); const at = [m.x, m.y]; ENDS[end](); G.push(h, 0, 0); await G.step(40); const d = Math.hypot(m.x - at[0], m.y - at[1]); check(!!pair() && act(h) === 'HLD_rides' && h.z > 8 && (end !== 'it is frozen' || d < 2) && !h.st.freeze, `up there, ${end}: he stays up${end === 'it is frozen' ? ', and it stands under him' : ''}`, [act(h), h.z, d]); }

console.log('the place is left, or his seat');
for (const [what, T, part] of [['hold', HOLDS, 'held'], ['ride', RIDES, 'running'], ['ride', RIDES, 'lurching']]) {
  fresh(); await T[part](); const L0 = ED.L; G.press(h, 'portal'); await G.step(10); check(!L0.portal || !!pair(), `${what}, ${part}: his portal key opens none from it`, !!L0.portal);
  X.goTown ? X.goTown() : X.descend(5); await G.step(60); check(!H.HLD.pairs.size && ED.heroes.every(q => !q.act || !/^HLD_/.test(q.act.name)), `${what}, ${part}: the place is left: nobody has anybody`, [H.HLD.pairs.size, act(h)]); X.descend(5); await G.step(90); await G.until(() => !h.act, 600); G.clear(); if (ED.L !== L0) { const at = G.open(6); [HOLDS, RIDES].length; XY(at); }
}
function XY(at) { G.at = at; }
{ const q = G.at || G.open(6); G.clear(); G.put(friend, q[0], q[1], 0); friend.inv = 0; friend.hp = friend.maxHp; const b = G.foe('brute', q[0] + 20, q[1]); b.facing = Math.PI; const p = H.takes(friend, b, 'hug'); await G.step(60); X.party.remove(1); await G.step(4); check(!!p && !H.HLD.pairs.size && !b.act, 'his seat is left while it has him: it has nobody', [!!p, H.HLD.pairs.size, b.act && b.act.name]); }
check(G.errs().length === errs0, 'no error on the way', G.errs().slice(errs0, errs0 + 3));
done();
