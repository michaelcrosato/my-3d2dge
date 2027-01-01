// Beasts done by hand in a shared world on 52in1 (src/emberdeep/33a-beasts-by-hand.js, 98-net.js): two copies of the page in one round over a poor network. Whatever slew it, each kind goes the same way on
// both, comes to lie in the same place, and is gone from both where nothing of it is left; a bloater bursts on both however it died, in the ice too, and one that was let go goes round the room the same way and bursts in the same
// place, though it was born in play (netPh). One laid flat, turned over or bowled off is so on both.
import { check, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard' }), [A, B] = R.cells; await R.start(); const H = A.copy.ed(), C = B.copy.ed(), h1 = H.ED.heroes[0], go = ms => R.C.advance(ms), L = H.ED.L;
const free = (x, y, r) => { for (let a = 0; a < 16; a++) for (let d = 8; d <= r; d += 8) if (!H.botWalkable(L, x + Math.cos(a * Math.PI / 8) * d, y + Math.sin(a * Math.PI / 8) * d)) return false; return true; }; let spot = null; for (let r = 88; r > 50 && !spot; r -= 8) for (let cy = 2; cy < L.h - 2 && !spot; cy++) for (let cx = 2; cx < L.w - 2 && !spot; cx++) if (free(cx * 16 + 8, cy * 16 + 8, r)) spot = [cx * 16 + 8, cy * 16 + 8]; const [x, y] = spot;
const still = () => { for (const X of [H, C]) for (const h of X.ED.heroes) { h.bot = null; h.inv = 9; h.hp = h.maxHp; } }, rest = q => { q.vx *= .8; q.vy *= .8; }, there = m => C.net.W.get('foe', H.net.W.idOf(m)), KINDS = ['slime', 'mireslime', 'imp', 'bat', 'bloater', 'wisp', 'crawler', 'webspinner', 'burrower', 'eye'];
for (const m of H.ED.foes) m.alive = false; still(); for (const h of [...H.ED.heroes, ...C.ED.heroes]) { h.act = null; h.x = x - 64; h.y = y - 34; h.vx = h.vy = 0; } await go(1500);
/** one of each kind in two rows, on both copies: [the host's, the other's] */
const born = async (hp = 100) => { still(); const M = KINDS.map((k, i) => { const m = H.spawnMonster(k, x - 40 + 22 * (i % 5), y - 6 + 26 * Math.floor(i / 5), { instant: true, level: 1, roost: false }); m.hp = m.maxHp = hp; m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); if (k === 'burrower') { m.hz = 14; m.untargetable = false; } if (m.arch.flies) m.z = 14; return m; }); await go(900); still(); return [M, M.map(there)]; };
const clear = async () => { for (const m of H.ED.foes) m.alive = false; await go(700); H.ED.corpses.length = C.ED.corpses.length = 0; H.ED.fx.length = 0; }, hit = (m, o) => H.dealDamage(m, Object.assign({ src: h1, amount: 1, el: 'phys', kb: 70, ang: 0, tags: ['melee'] }, o));

const BLOWS = { cut: {}, blast: { kb: 200, up: 110, tags: ['aoe', 'blast'] }, fire: { el: 'fire', kb: 30, tags: ['spell'] }, frost: { el: 'frost', kb: 30, tags: ['spell'] }, venom: { el: 'venom', kb: 0, tags: ['dot'] } };
for (const [name, blow] of Object.entries(BLOWS)) {
  const [M, Q] = await born(), end = M.map(() => [0, 0]); check(Q.every(Boolean), `${name}: each kind is there on both copies`, KINDS.filter((k, i) => !Q[i])); for (const m of M) { m.hp = 1; hit(m, Object.assign({ amount: 5 }, blow)); }
  const t0 = H.HUB.now, see = i => (i ? Q : M).forEach((m, k) => { if (m && m.gone && !end[k][i]) end[k][i] = H.HUB.now - t0; }); A.after = () => see(0); B.after = () => see(1); await go(4200); A.after = B.after = null; const bad = [];
  KINDS.forEach((k, i) => { const m = M[i], q = Q[i]; if (!q) return; const a = m.lies || {}, b = q.lies || {}, loose = a.bones || k === 'bloater' || k === 'wisp'; if (a.way !== b.way || !!m.gone !== !!q.gone || !!a.bones !== !!b.bones || (!loose && !m.gone && Math.hypot(m.x - q.x, m.y - q.y) > 14)) bad.push([k, a.way, b.way, !!m.gone, !!q.gone, Math.round(Math.hypot(m.x - q.x, m.y - q.y))]); });
  check(!bad.length, `${name}: each goes the same way on both, and lies or is gone alike`, bad); const n = KINDS.indexOf('bloater'); check(end[n][0] > 0 && end[n][1] > 0 && end[n][1] - end[n][0] < 1, `${name}: the bloater has burst on both`, end[n]); await clear();
}
{ const [M, Q] = await born(1e5); for (const [i, m] of M.entries()) { if (/crawler|webspinner/.test(KINDS[i])) { m.ai.state = 'crouch'; m.ai.spit = .5; hit(m, { kb: 40 }); } else hit(m, { kb: 260 }); } const on = [M, Q].map(() => KINDS.map(() => new Set())), see = i => (i ? Q : M).forEach((m, k) => { if (m && m.act) on[i][k].add(m.act.name); }); A.after = () => see(0); B.after = () => see(1); await go(2600); A.after = B.after = null;
  check(on[0].filter(s => s.size).length > 8 && on[0].every((s, k) => [...s].every(a => on[1][k].has(a))) && /flipped/.test([...on[1][6]].join()) && /bowled/.test([...on[1][4]].join()), 'laid flat, turned over, bowled off: each is so on both', KINDS.map((k, i) => [k, [...on[0][i]], [...on[1][i]]])); await clear(); }
{ const off = []; for (let n = 0; n < 4; n++) { still(); const m = H.spawnMonster('bloater', x - 20 + 12 * n, y, { instant: true, level: 1 }); m.hp = m.maxHp = 100; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); await go(800); still(); const q = there(m), at = [null, null], see = i => { const u = i ? q : m; if (u && u.gone && !at[i]) at[i] = [u.x, u.y]; }; A.after = () => see(0); B.after = () => see(1); m.hp = 1; hit(m, { amount: 5 }); await go(2600); A.after = B.after = null; off.push([m.lies && m.lies.way, at[0] && at[1] ? Math.round(Math.hypot(at[0][0] - at[1][0], at[0][1] - at[1][1])) : 'not gone on both']); await clear(); }
  check(off.every(([way, d]) => way === 'balloon' && d < 14), 'one let go by a cut goes round the room the same way on both, and bursts in the same place', off); }
// The red ring has to follow the bloater on this copy, between the blow and its end, even when one comes over the wire before the other.
for (const slain of [true, false]) {
  still(); const m = H.spawnMonster('bloater', x - 12, y, { instant: true, level: 1 }); m.hp = m.maxHp = 100; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); m.facing = Math.PI; await go(650);
  const q = there(m); if (slain) m.hp = 1; else m.ai.swell = .25; hit(m, { amount: 5, kb: slain ? 50 : 90 });
  let seen = 0, apart = 0, swell = 0; B.after = () => { if (!q || q.gone || !(slain ? q.lies && q.lies.way === 'balloon' : q.act && q.act.name === 'bowled')) return;
    const f = C.ED.fx.find(f => f.kind === 'tele' && !f.cancelled); if (f) { seen++; apart = Math.max(apart, Math.hypot(q.x - f.x, q.y - f.y)); } swell = Math.max(swell, q.MON_swell || 0); };
  await go(2300); B.after = null;
  check(seen > 10 && apart < 7 && swell > .6, `a ${slain ? 'slain' : 'bowled'} bloater swells inside its own warning on the other copy`, [seen, apart, swell]); await clear();
}
{
  still(); const m = H.spawnMonster('bloater', x - 12, y, { instant: true, level: 1 }); m.hp = 3; m.maxHp = 100; m.stunT = 60; m.reelT = H.game.time + 60; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); m.facing = Math.PI;
  for (const X of [H, C]) { X.TUNE.foeGrip = 2; for (const h of X.ED.heroes) { h.bot = h.act = null; h.x = x - (h.pid === h1.pid ? 34 : 62); h.y = y; h.vx = h.vy = h.aim = h.facing = 0; h.inv = 9; } }
  await go(700); const q = there(m), keys = (down) => { A.copy.sync(); A.copy.page.key(down ? 'keydown' : 'keyup', 'KeyE'); };
  keys(true); let seen = 0, peak = 0, swell = 0, held = 0, dupe = 0; B.after = () => {
    if (q && q.act && q.act.name === 'aloft') held++;
    const rings = C.ED.fx.filter(f => f.kind === 'tele' && f.owner === q && !f.cancelled);
    if (rings.length > 1) dupe++; if (rings.length) { seen++; peak = Math.max(peak, rings[0].t / rings[0].dur); } swell = Math.max(swell, q && q.MON_swell || 0);
  }; await go(4000); B.after = null; keys(false);
  check(held > 90 && seen > 30 && !dupe && peak > .9 && swell > 1 && m.gone && q.gone, 'his friend sees the warning fill once as his grip runs out', [held, seen, dupe, peak, swell]); await clear();
}
{
  H.MOV.off = C.MOV.off = true; const m = H.spawnMonster('bloater', x, y, { instant: true, level: 1 }), ph = m.ph; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); await go(700);
  check(there(m) && m.ph === ph, 'moves off leaves the phase the monster was born with alone', [ph, m.ph]); H.MOV.off = C.MOV.off = false;
}
// Before the first motion update the birth itself is a position sample. A guest that rolls
// a different wall for a bat would infer a whole room's flight in a single step.
{
  const host = H.net.W.o.kinds.foe, guest = C.net.W.o.kinds.foe;
  for (const hangs of [false, true]) {
    const m = H.spawnMonster('bat', h1.x, h1.y, { roost: false, instant: true });
    m.MON_roost = hangs; m.z = hangs ? 29 : 14; m.facing = hangs ? 2.5 : -.75;
    const d = host.born(m), errors = [];
    for (let id = 501; id < 507; id++) {
      const q = guest.make(id, d);
      if (!q || Math.hypot(m.x - q.x, m.y - q.y, m.z - q.z) > .08 || Math.abs(m.facing - q.facing) > .01 || !!q.MON_roost !== hangs)
        errors.push([id, q?.x, q?.y, q?.z, q?.facing, q?.MON_roost]);
    }
    check(!errors.length, hangs ? 'a bat starts on the wall the host chose' : 'a bat born flying never rolls a new roost on a guest', errors);
  }
}
const errs = R.cells.flatMap(c => R.errors(c)); check(!errs.length, 'no copy has an error', errs.slice(0, 3)); done();
