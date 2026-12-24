// What has a foe's body in a shared world on 52in1 (src/emberdeep/98-net.js: netActPack, netActPut, netFoes), two copies of the
// page in one round (tools/hub-page.mjs) and the way between them: a client sees the act the host's foe is in, how far it is,
// never running back, its own words, and lets go of it when the host does; a foe in a hero's hands is in his hands on each copy;
// what a client's own hero takes is his at once, thrown it flies at once, and it is where the host has it after; what the host
// did not let him have he has no more a second later; which finisher and which way arrive, of one he had in hand already too;
// one act right after another is never shown as the first begun again; a boss's phase has a place of its own.
import { check, near, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard' }), [A, B] = R.cells, F = [A, B].map(c => c.copy.page.window.__edFoe);
for (const f of F) { f.REG.acts.t_lie = { id: 't_lie', rank: 3, noMind: true, noPush: true, shown: 0, show() { this.shown++; }, wear: { rig: (m, u) => ({ down: 1 - u }), blob: (m, u) => ({ squash: -.4 + .4 * u }) } }; f.REG.acts.t_hang = { id: 't_hang', rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true }; f.REG.acts.t_quick = { id: 't_quick', rank: 6, noMind: true, noPush: true, noFall: true, wear: { rig: (m, u) => ({ down: u }) } }; }   // (the same kinds on both, before a word of them goes)
await R.start(); const H = A.copy.ed(), C = B.copy.ed(), h1 = H.ED.heroes[0], h2 = H.ED.heroes[1], own = C.ED.heroes[0], ghost = C.ED.heroes[1]; check(H.HUB.isHost && C.ED.net === 'client' && own.pid === h2.pid && ghost.pid === h1.pid, 'two copies of one world', [C.ED.net]);
let shakes = 0, crashes = 0; { const G0 = C.game, sh = G0.shake; G0.shake = function (...a) { shakes++; return sh.apply(this, a); }; C.BUS.on('crashed', () => { crashes++; }, 'global'); }   // (a crash shakes the picture once: how many a copy has seen)
let each = null; B.after = () => each && each(); const go = ms => R.C.advance(ms), rest = q => { q.vx = q.vy = 0; };
// an open place for both, far from everybody
const L = H.ED.L, free = (x, y, r) => { for (let a = 0; a < 16; a++) for (let d = 8; d <= r; d += 8) if (!H.botWalkable(L, x + Math.cos(a * Math.PI / 8) * d, y + Math.sin(a * Math.PI / 8) * d)) return false; return true; }; let spot = null; for (let cy = 2; cy < L.h - 2 && !spot; cy++) for (let cx = 2; cx < L.w - 2 && !spot; cx++) if (free(cx * 16 + 8, cy * 16 + 8, 64)) spot = [cx * 16 + 8, cy * 16 + 8];
const [x, y] = spot, still = () => { for (const X of [H, C]) for (const h of X.ED.heroes) { h.bot = null; h.inv = 9; h.hp = h.maxHp; } }; for (const m of H.ED.foes) m.alive = false;
Object.assign(h1, { x, y: y - 20, vx: 0, vy: 0 }); Object.assign(h2, { x, y: y + 20, vx: 0, vy: 0 }); Object.assign(own, { x, y: y + 20, vx: 0, vy: 0 }); still(); await go(2500); still();
const born = (id, dx, dy) => { const m = H.spawnMonster(id, x + dx, y + dy, { instant: true, level: 1 }); m.hp = m.maxHp = 1e4; m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); return m; }, there = m => C.net.W.get('foe', H.net.W.idOf(m));

/* ---------- an act of the host's ---------- */
{
  const m = born('husk', 30, 0), s = born('slime', 40, 10); await go(900); const q = there(m), w = there(s); check(q && w && !q.act, 'a foe of the host\'s is there, nothing on it', q && q.act); let us = [], down = [], names = new Set(), words = new Set(), blob = [];
  each = () => { if (q.act) { us.push(q.act.u); names.add(q.act.name + (q.act.net ? '' : ' own')); down.push(F[1].foeWears(q).down); words.add(F[1].foeWears(q).expr); } if (w.act) blob.push(F[1].foeWears(w).squash); };
  F[0].foeAct(m, { name: 't_lie', dur: 1, rig: { expr: 'shout' } }); F[0].foeAct(s, { name: 't_lie', dur: 1 }); await go(2200); let back = 0; for (let i = 1; i < us.length; i++) back = Math.max(back, us[i - 1] - us[i]);
  check([...names].join() === 't_lie' && us.length > 40 && us.length < 75 && !q.act && !m.act, 'its act is there as long as the host\'s, by its kind, and over with it', [[...names], us.length]); check(us[0] < .3 && Math.max(...us) > .93 && back < .02, 'how far it is runs forward, never back', [us[0], Math.max(...us), back]);
  check(near(down[us.findIndex(u => u > .5)], .5, .1) && words.has('shout') && Math.min(...blob) < -.3 && Math.max(...blob) > -.06, 'its picture worked out there, its own words with it, a slime\'s too', [down[0], [...words], blob[0]]); const shows = F.map(f => f.REG.acts.t_lie.shown); check(shows[0] > 100 && Math.abs(shows[1] - shows[0]) < shows[0] * .2, 'and what it does by itself is done on both', shows);
  us = []; F[0].foeAct(m, { name: 't_lie', dur: .4 }); await go(420); F[0].foeAct(m, { name: 't_lie', dur: .4 }); await go(1500); let starts = 0; for (let i = 1; i < us.length; i++) if (us[i] < us[i - 1] - .3) starts++; check(starts === 1 && !q.act, 'the same again right after is one more, from its beginning', [starts, us.length]);
  each = null; m.alive = s.alive = false; await go(600);
  const t = born('husk', -10, 0); await go(700); shakes = 0; F[0].flingFoe(t, { by: h1, ang: Math.PI, speed: 150, up: 60 }); await go(1800); check(!t.act && shakes === 1 && !crashes, 'where one the host threw comes down is seen there too', [shakes, crashes]); t.alive = false; await go(500);
}

/* ---------- in the host's hero's hands ---------- */
const carry = (h, m, F0) => (h.act = { name: 't_carry', t: 0, holds: m, on: true, moveK: 1, cancel: false, rig: { hold: [0, 36, 5, 8] }, update(dt) { this.t += dt; if (m.act) m.act.u = Math.min(1, this.t / .4); return this.on; } }, F0.holdFoe(m, h));
{
  const m = born('husk', 12, -20); await go(700); const q = there(m); check(!!carry(h1, m, F[0]), 'the host\'s hero takes hold of it', F[0].holdNot(m, h1)); let off = 0, n = 0, high = 0; each = () => { if (!q.act || !q.act.by) return; n++; const P = F[1].REG.acts.held.at(q, ghost, q.act); off = Math.max(off, Math.hypot(q.x - P[0], q.y - P[1], q.z - P[2])); high = Math.max(high, q.z); };
  for (let i = 0; i < 40; i++) { h1.x += 1; await go(50); } check(n > 80 && off < .01 && high > 20 && q.act.by === ghost, 'there it is in the hands of that hero as he stands there', [n, off, high]); h1.act.on = false; await go(800); const lay = [q, m].map(w => [w.act && w.act.name, w.act && w.act.rig && w.act.rig.lie, w.z < 1].join()); await go(1700); check(lay[0] === lay[1] && /^floored,.*,true$/.test(lay[0]) && !q.act && !m.act && q.z < .5, 'let go, it is on the floor on both, lies the same way, and is up again on both', [lay, q.act && q.act.name, m.act && m.act.name, q.z]); each = null; m.alive = false; Object.assign(h1, { x, y: y - 20 }); await go(700);
}

/* ---------- one act right after another: the count slides on while the kind is the old one's still ---------- */
{
  const m = born('husk', 12, -20); await go(700); const q = there(m); let bad = [], n = 0; for (let k = 0; k < 6; k++) {
    carry(h1, m, F[0]); await go(900 + k * 11); const T = []; each = () => T.push([q.act ? q.act.name : '-', q.act ? +q.act.u.toFixed(2) : 0, +q.z.toFixed(1)]); F[0].endFoeAct(m); h1.act = null; F[0].foeAct(m, { name: 't_quick', u: 1 }); await go(500); each = null; F[0].endFoeAct(m); const i = T.findIndex(t => t[0] === 't_quick'); if (i > 0) n++; T.slice(0, Math.max(i, 0)).forEach(t => { if (t[0] === 'held' && t[1] < .99) bad.push(t); }); await go(300); m.x = h1.x; m.y = h1.y + 12; m.z = 0; await go(300); }
  check(n === 6 && !bad.length, 'held, then something that is far on at once, six times: the other copy never shows it as just seized', [n, bad.slice(0, 4)]); m.alive = false; await go(500);
}

/* ---------- the client's own hero takes one, walks, throws it ---------- */
{
  const m = born('husk', 14, 20); await go(900); const q = there(m); check(!!carry(own, q, F[1]) && q.act && !q.act.net, 'the client\'s hero takes hold of one: his at once', F[1].holdNot(q, own)); await go(160); check(!!carry(h2, m, F[0]), 'and on the host, when his word is there', F[0].holdNot(m, h2));
  let bad = 0, was = null, jump = 0, path = []; each = () => { const P = q.act && q.act.name === 'held' ? F[1].REG.acts.held.at(q, own, q.act) : null; if (!P) bad++; else if (Math.hypot(q.x - P[0], q.y - P[1], q.z - P[2]) > .01) bad++; }; await go(2200); check(!bad && q.act && q.act.by === own, 'it stays in his hands, however old the host\'s word of it is', bad);
  each = () => { path.push([q.x, q.y, q.z, q.act ? q.act.name : '']); if (was) jump = Math.max(jump, Math.hypot(q.x - was[0], q.y - was[1], q.z - was[2])); was = [q.x, q.y, q.z]; }; shakes = crashes = 0; F[1].flingFoe(q, { ang: 0, speed: 200, up: 80 }); own.act = null; await go(160); F[0].flingFoe(m, { ang: 0, speed: 200, up: 80 }); h2.act = null; const gone = path.findIndex(p => p[3] === 'thrown'); await go(2600);
  check(gone >= 0 && gone < 3, 'thrown, it flies at once', path.slice(0, 4)); check(jump < 14 && !path.slice(5).some(p => p[3] === 'held'), 'and never back into his hands, nor in jumps', [jump, path.map(p => p[3]).filter((p, i, P) => p !== P[i - 1])]); check(near(q.x, m.x, 2) && near(q.y, m.y, 2) && !q.act && !m.act, 'it lies where the host has it', [q.x - m.x, q.y - m.y]); check(crashes > 0 && shakes === crashes, 'and he has seen its crash once, as it happened to him', [crashes, shakes]); each = null; m.alive = false; await go(600);
}

{   // one with wings: it flies here too as he throws it
  const m = born('bat', 14, 20); await go(900); const q = there(m), z = []; carry(own, q, F[1]); await go(160); carry(h2, m, F[0]); await go(700); F[1].flingFoe(q, { ang: 0, speed: 200, up: 80 }); own.act = null; each = () => z.push([q.x, q.z, q.act ? q.act.name : '']); await go(130); check(z.length > 5 && z.at(-1)[0] - z[0][0] > 15 && z.at(-1)[2] === 'thrown', 'a bat thrown by him flies at once', [z[0], z.at(-1)]); each = null; F[0].flingFoe(m, { ang: 0, speed: 200, up: 80 }); h2.act = null; await go(1500); m.alive = false; await go(600);
}

/* ---------- what the host did not let him have ---------- */
{ const m = born('husk', 14, 20); await go(900); const q = there(m); let why = null; carry(own, q, F[1]); q.act.end = w => { why = w; }; await go(600); check(q.act && !why, 'one the host knows nothing of is his for a moment', why); await go(1200); check(why === 'lost' && (!q.act || q.act.name === 'floored'), 'and then no more', why); own.act = null; m.alive = false; await go(600); }
{ // two reach for one foe at the same moment: on the host it is the host's hero's, and soon on both
  const m = born('husk', 0, 0); await go(900); const q = there(m); let why = null; carry(own, q, F[1]); q.act.end = w => { why = w; }; carry(h1, m, F[0]); await go(260); const first = q.act && q.act.by; await go(2200); check(first === own && why === 'lost' && q.act && q.act.net && q.act.by === ghost && m.act.by === h1, 'one that is in another\'s hands on the host is his only for that moment, and then there too', [first === own, why, q.act && q.act.by && q.act.by.pid]); check(Math.hypot(q.x - m.x, q.y - m.y) < 6, 'and is seen where the host has it', [q.x - m.x, q.y - m.y]);
  own.act = null; h1.act.on = false; await go(1200); m.alive = false; await go(600); }

/* ---------- an execution: which finisher, which way ---------- */
{
  const m = born('skeleton', 24, 20); m.hp = 5; await go(900); const q = there(m); m.reelT = H.game.time + 9; await go(500); let how = null; const act0 = () => { if (h2.act && h2.act.name === 'execute' && !how) how = h2.act.how; }; A.after = act0; F[1].exeStart(own, q, 'finish', [3, 1.25]); check(q.act && q.act.name === 'finished' && !q.act.net && q.exeBy === own, 'the client\'s hero executes one: it is his there at once', q.act && q.act.name);
  let dead = false; H.BUS.on('execute', e => { if (e.m === m) dead = true; }); await go(2500); check(how && how[0] === 3 && near(how[1], 1.25, .01), 'the host plays that finisher, that way', how); check(dead && !m.alive && !C.ED.foes.includes(q), 'and it falls on both', [dead, m.alive]); A.after = null;
}
{   // one he has in his hands on both copies: the host lets him finish it
  const m = born('skeleton', 14, 20); m.hp = 5; await go(900); const q = there(m); carry(own, q, F[1]); await go(160); carry(h2, m, F[0]); await go(600); let how = null, off = 0; A.after = () => { if (h2.act && h2.act.name === 'execute' && !how) how = h2.act.how; }; F[1].exeStart(own, q, 'finish', [2, .5]); check(q.act && q.act.name === 'finished' && own.act.name === 'execute', 'he finishes the one he has in hand: his at once', q.act && q.act.name); const a = q.act; each = () => { if (q.alive && C.ED.foes.includes(q) && q.act !== a) off++; }; await go(700); check(how && how[0] >> 1 === 1 && !off, 'and the host does not say no', [how, off, own.act && own.act.name]); each = null; await go(2000); check(!m.alive && !C.ED.foes.includes(q), 'it falls on both', m.alive); A.after = null;
}

/* ---------- laid flat, slain, out of the floor (30-foe-falls.js, 24d-hero-falls.js) ---------- */
{
  const FA = [A, B].map(c => c.copy.page.window.__edFalls), out = [];
  for (const lie of ['face', 'left', 'seat']) { const m = born('husk', 30, 0); await go(900); const q = there(m); let same = 0, all = 0, seen = null; each = () => { if (q.act && q.act.name === 'floored' && q.act.u < .45) { all++; const w = F[1].foeWears(q); if (q.lying === lie && (lie === 'seat' ? w.splat > 0 && !w.down : w.lie === lie && w.down === 1)) same++; else seen = [q.lying, w.lie, w.down, w.splat]; } }; FA[0].foeFloor(m, { lie }); await go(2600); each = null; out.push([lie, all > 20 && same > all - 4 && !q.lying && !q.act, all, same, seen]); m.alive = false; await go(500); }
  check(out.every(o => o[1]), 'a foe the host lays flat lies the same way there, and is up again there too', out);
  const L = []; for (const [what, o] of [['fire', { el: 'fire' }], ['frost', { el: 'frost' }], ['a blow from behind', { kb: 60, turn: Math.PI }]]) { const m = born('husk', 30, 0); m.facing = 0; await go(900); const q = there(m); m.hp = 1; H.dealDamage(m, Object.assign({ src: null, amount: 9, el: 'phys', kb: 0, ang: Math.PI + (o.turn || 0), tags: ['melee'], crit: false }, o)); await go(1500); L.push([what, !m.alive && !!q.lies && q.lies.dieBy === m.lies.dieBy && near(q.lies.from, m.lies.from, .02) && C.ED.corpses.includes(q) && Math.hypot(q.x - m.x, q.y - m.y) < 14, m.lies.dieBy, q.lies && q.lies.dieBy, Math.hypot(q.x - m.x, q.y - m.y)]); m.gone = q.gone = true; } check(L.every(o => o[1]), 'and one it slays dies of the same there, and lies in the same place', L);
  const r = H.spawnMonster('husk', x + 30, y, { level: 1 }); r.arch = Object.assign(Object.create(r.arch), { ai: rest }); let hid = 0, up = 0, was = null, first = null; each = () => { const q = there(r); if (!q) return; if (!was) first = [q.rig.head()[2], q.act && q.act.name]; was = q; if (q.act && q.act.name === 'rising') { if (q.untargetable) hid++; else up++; } }; await go(2200); each = null; check(!!was && up > 5 && !was.untargetable && !was.act, 'one that climbs out of the floor does so there, and can be found once it is out', [hid, up, was && was.untargetable]); check(first && first[0] < 14 && first[1] === 'rising', 'and is under it in the first picture of it', first); r.alive = false; await go(500);
  still(); H.DEV.god = C.DEV.god = false; h2.inv = 0; h2.act = null; h2.facing = 0; h2.hp = 1; H.dealDamage(h2, { src: null, amount: 9, el: 'storm', kb: 0, ang: Math.PI, tags: ['melee'], crit: false }); await go(1200); check(h2.dead && own.dead && h2.lies.dieBy === 'heap' && own.lies && own.lies.dieBy === 'heap' && own.rigState.dieBy === 'heap', 'a hero slain dies of the same on his own copy', [h2.lies, own.lies]);
  H.party.raise(H.ED.heroes.indexOf(h2)); await go(1500); check(!h2.dead && !own.dead && !own.lies, 'and raised by his friend he is up on both', [h2.dead, own.dead]); still(); await go(1500); still();
}

/* ---------- a boss's phase ---------- */
{
  const id = Object.keys(H.REG.bosses).find(k => (H.REG.bosses[k].phases || []).length > 2 && !H.REG.archetypes[H.REG.bosses[k].arch || 'knight'].bossBody), b = H.spawnBoss(id, x + 60, y, { noScars: true }); await go(3500); const q = there(b); check(q && q.boss && (q.phase || 0) === 0, 'a boss of the host\'s is there', q && q.phase);
  for (const want of [1, 2]) { still(); b.hp = b.maxHp * (b.bossDef.phases[want].at - .01); await go(1800 + H.TUNE.bossSpent * 1000);   // (at the end of each it is spent first, and nobody climbs it: 35a-boss-rides.js)
    check(b.phase === want && q.phase === want, `its phase ${want} on both`, [b.phase, q.phase]); } check(!!q.bosRage === !!b.bosRage && q.reelT <= C.game.time, 'and no other word of it is said by that', [q.bosRage, q.reelT]);
}
const errs = R.cells.flatMap(c => R.errors(c)), S = C.net.stats; check(!errs.length && !S.faults && !S.bad && !C.HUB.stats.refused, 'no error, no fault, nothing refused', [errs.slice(0, 2), S.faults, S.bad]);
done();
