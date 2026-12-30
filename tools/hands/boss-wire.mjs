// A boss in a shared world on 52in1 (src/emberdeep/35a-boss-rides.js, its part of 98-net.js): three copies of the page in one round (tools/hub-page.mjs) and the way between them. The host's boss is spent, and the three of them see it
// on its knee, its fire out; a player of another device climbs it with his own key and stabs it down: it goes over on both at once, he stands on it on both, what he strikes there hurts it on the host, he hops off it on both. What came
// off it is off it on every copy. At its last it kneels on all three, and the blow he gives it from the floor, from its back and from on top of it is the end of it, once, and leaves him on his feet in one place. The Wyrm has him in its
// jaws and he tears himself out; a crawler of the host's is on his back on all three, and dies as he rolls on his own.
import { check, near, note, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 3, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard' }), [A, B, D] = R.cells;
await R.start(); const H = A.copy.ed(), C = B.copy.ed(), T = D.copy.ed(), h1 = H.ED.heroes[0], h2 = H.ED.heroes[1], own = C.ED.heroes[0], pageB = B.copy.page, W = [A, B, D].map(c => c.copy.page.window), hold = W.map(w => w.__edHold), giants = W.map(w => w.__edGiants), act = q => (q && q.act && q.act.name) || null, go = ms => R.C.advance(ms);
const L = H.ED.L, free = (x, y, r) => { for (let a = 0; a < 16; a++) for (let d = 8; d <= r; d += 8) if (!H.botWalkable(L, x + Math.cos(a * Math.PI / 8) * d, y + Math.sin(a * Math.PI / 8) * d)) return false; return true; }; let spot = null; for (let r = 88; r > 50 && !spot; r -= 8) for (let cy = 2; cy < L.h - 2 && !spot; cy++) for (let cx = 2; cx < L.w - 2 && !spot; cx++) if (free(cx * 16 + 8, cy * 16 + 8, r)) spot = [cx * 16 + 8, cy * 16 + 8];
const [x, y] = spot, third = H.ED.heroes[2], still = () => { for (const X of [H, C, T]) for (const h of X.ED.heroes) h.bot = null; for (const h of H.ED.heroes) { h.inv = h === h2 ? Math.min(h.inv, 0) : 9; h.hp = h.maxHp; } }; for (const m of H.ED.foes) m.alive = false;
const stand = async (dx = -20) => { for (const X of [H, C, T]) for (const h of X.ED.heroes) if (h.act) h.act = null; Object.assign(h1, { x: x - 60, y: y - 50, vx: 0, vy: 0 }); Object.assign(third, { x: x - 60, y: y + 50, vx: 0, vy: 0 }); for (const h of [h2, own]) Object.assign(h, { x: x + dx, y, vx: 0, vy: 0, facing: 0, aim: 0, z: 0 }); still(); await go(1100); still(); };
const there = m => C.net.W.get('foe', H.net.W.idOf(m)), eye = m => T.net.W.get('foe', H.net.W.idOf(m)), clear = async () => { for (const m of H.ED.foes) { m.alive = false; m.gone = true; } H.ED.boss = null; await go(900); }, key = (c, on) => pageB.key(on ? 'keydown' : 'keyup', c), tap = async (c, ms = 50) => { key(c, true); await go(ms); key(c, false); };
const until = async (f, ms = 3000) => { for (let t = 0; t < ms; t += 25) { if (f()) return t; await go(25); } return -1; }, one = () => Math.hypot(own.x - h2.x, own.y - h2.y) < 16 && near(own.z, 0, .5) && near(h2.z, 0, .5);
/** a boss of the host's, with no mind to begin anything, at the share life of its life */
const boss = async (id, life = 1, phase = 0) => { await stand(-22); const m = H.spawnBoss(id, x + 6, y, { level: 5 }); H.ED.boss = m; Object.assign(m, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + 6, y, facing: 0, phase, bosPh: phase, untargetable: false }); m.BRD.had = phase; m.maxHp = 4000; m.hp = Math.round(4000 * life); m.dmg = 8; m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai: q => { q.vx = q.vy = 0; q.patT = 99; q.introT = 0; } }); if (id === 'wyrm') { m.hz = 14; m.body.rig.reset(m.x, m.y, 14, 0, 'line'); if (m.bst) m.bst.introDone = true; } if (m.bst) { m.bst.introDone = true; m.bst.intro = -1; } H.ED.L.things = H.ED.L.things.filter(t => t.kind !== 'throne'); await go(700); still(); return m; };
const spends = async m => { giants[0].spends(m); await go(500); return [act(m), act(there(m)), act(eye(m))]; };
const climbs = async m => { await spends(m); await tap('KeyE'); return until(() => [0, 1].every(k => { const p = [...hold[k].HLD.pairs][0]; return p && p.kind === 'ride' && p.E0.phase === 'on'; }), 2600); };
const stabs = async m => { for (let i = 0; i < 6 && act(own) === 'HLD_rides'; i++) { const p = [...hold[1].HLD.pairs][0]; await until(() => !p.fist || p.over, 1500); p.E0.grip = 1; await tap('KeyJ'); await go(620); } return until(() => act(m) === 'toppled' && act(own) === 'BRD_atop' && act(h2) === 'BRD_atop', 1500); };
await go(800);

const only = (process.argv.find(a => a.startsWith('--body=')) || '').slice(7);   // (--body=wyrm: that one alone; --body=rest: what comes after the three. All of it is minutes on a busy machine)
for (const id of ['cinderking', 'broodmother', 'wyrm']) {
  if (only && id !== only) continue; console.log(id); const m = await boss(id, .9), a = await spends(m); check(a.every(q => q === 'spent'), 'spent: the three of them see it', a); check(own.HND_u && own.HND_u.id === 'ride', 'his own key is over it', own.HND_u && own.HND_u.id); await until(() => !act(m), 5000); await go(400);
  const up = await climbs(m), hp = m.hp; check(up >= 0, 'his key takes him up on both', [up, act(own), act(h2)]); const dn = await stabs(m); check(dn >= 0 && m.hp < hp, 'his stabs bring it down on both, and he stands on it on both', [dn, act(own), act(h2), act(m), act(there(m)), hp - m.hp]);
  await until(() => m.act && m.act.u > .42 && there(m).act.u > .42, 3000); const low = m.hp; await tap('KeyJ', 700); await go(300); check(m.hp < low, 'what he strikes there hurts it on the host', low - m.hp); check(m.BRD_x > 0 && there(m).BRD_x === m.BRD_x && eye(m).BRD_x === m.BRD_x, 'what came off it is off it on every copy', [m.BRD_x, there(m).BRD_x, eye(m).BRD_x]);
  await tap('Space'); const off = await until(() => act(own) !== 'BRD_atop' && act(h2) !== 'BRD_atop', 1500); await go(1100); check(off >= 0 && one(), 'he hops off it on both, and is in one place', [off, own.x - h2.x, own.y - h2.y, own.z, h2.z]); await until(() => !act(m), 6000); await clear();
  for (const from of ['the floor', 'its back', 'on top of it']) {
    const b = await boss(id, .04, 2); let dead = 0; H.BUS.on('kill', e => { if (e.tgt === b) dead++; }, 'global');
    if (from === 'the floor') { H.dealDamage(b, { src: h1, amount: 1e6, el: 'phys', kb: 0 }); await go(700); const s = [b, there(b), eye(b)].map(act); check(s.every(q => q === 'last'), 'at its last it kneels on all three', s); still(); await tap('KeyE'); }
    else { b.hp = 3000; await climbs(b); if (from === 'on top of it') await stabs(b); if (from === 'on top of it') await until(() => b.act && b.act.u > .42 && there(b) && there(b).act && there(b).act.u > .42, 3000); b.hp = 2; await go(150); const p = [...hold[1].HLD.pairs][0]; if (p) await until(() => !p.fist || p.over, 1500); await tap('KeyJ', 300); }
    const saw = new Set(); const t = await until(() => { saw.add('own ' + act(own)); saw.add('host ' + act(h2)); return dead > 0; }, 5000); await go(2600); check(t >= 0 && dead === 1 && saw.has('own execute') && saw.has('host execute') && !C.ED.foes.includes(there(b)) && !own.dead && one(), `his last blow from ${from}: dead, once, on both, and he is on his feet in one place`, [t, dead, [...saw], own.x - h2.x, own.y - h2.y, own.z, h2.z, act(own), act(h2)]); await clear();
  }
}
if (!only || only === 'rest') { console.log('the key heard before the word of it; its jaws, and a crawler');
{ const cut = []; for (let k = 0; k < 4; k++) {   // (his bare key is heard by the host now a moment before what he says he has begun with it, now with it: pressed at one moment after another between two frames)
  const b = await boss('cinderking', .04, 2); H.dealDamage(b, { src: h1, amount: 1e6, el: 'phys', kb: 0 }); await go(700 + 8 * k); still(); let began = false, blow = false; key('KeyE', true); for (let t = 0; t < 2000 && !blow; t += 20) { await go(20); if (t === 40) key('KeyE', false); if (act(own) === 'execute') { began = true; blow = !!own.act.x.struck; } else if (began) break; } await go(900); if (!began || !blow || b.alive) cut.push([k, began, blow, b.alive]); await clear(); }
  check(!cut.length, 'its last blow, given by the use key: his own copy plays it to the blow every time, and the host with it', cut); }
{ const m = await boss('wyrm', .9); still(); H.dealDamage(h2, { src: m, amount: 3, el: 'phys', kb: 0, hold: 'jaws' }); const t = await until(() => act(own) === 'HLD_held' && act(h2) === 'HLD_held', 1500); for (let i = 0; i < 12 && act(own) === 'HLD_held'; i++) { await tap('KeyJ', 40); await go(80); } const o = await until(() => act(own) !== 'HLD_held' && act(h2) !== 'HLD_held', 3000); await go(900); check(t >= 0 && o >= 0, 'in its jaws on both, and out of them by his own presses', [t, o]); check(act(m) === 'spent' && act(eye(m)) === 'spent' && one(), 'and it is spent of it', [act(m), act(there(m)), act(eye(m)), own.x - h2.x, own.y - h2.y]); await clear(); }
{ await stand(-20); const m = H.spawnMonster('crawler', x, y, { instant: true, level: 1 }); m.hp = m.maxHp = 60; m.dmg = 5; m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai: q => { q.vx = q.vy = 0; } }); await go(500); still(); giants[0].clings(h2, m); await go(500); const a = [m, there(m), eye(m)].map(act), d = Math.hypot(there(m).x - own.x, there(m).y - own.y); check(a.every(q => q === 'clings') && d < 8 && there(m).z > 6, 'on his back on all three', [a, d, there(m).z]); key('KeyD', true); await go(60); await tap('Space'); key('KeyD', false); const t = await until(() => !m.alive, 1500); await go(900); check(t >= 0 && !C.ED.foes.includes(there(m)) && !own.dead, 'he rolls on his own, and it is crushed', [t, m.alive]); await clear(); } }
// The rider is a guest. His host runs the mount, the third seat only hears about it. Catch the short gather before the leap as well as the climb.
if (!only || only === 'cinderking') {
  const m = await boss('cinderking', .9); await spends(m);
  const seen = [m, there(m), eye(m)].map(q => ({ q, up: false, off: 0 }));
  const watch = () => {
    for (const a of seen) {
      const h = a.q.act?.by, s = h?.rigState?.pair ? h.rigState : h?.act?.rig;
      if (s?.pair === 'mount.armed' && s.handL) a.up = true;
      a.off = Math.max(a.off, a.q.act?.rig?.rideOff || 0);
    }
  };
  await tap('KeyE'); await until(() => { watch(); return [0, 1].every(i => seen[i].q.act?.pair?.E0?.phase === 'on'); }, 2600);
  await go(120); await tap('Space'); await until(() => { watch(); return seen.every(a => a.off > .2); }, 1700);
  check(seen.every(a => a.q.rig.o.armedMount && a.up && a.off > .2 && a.off <= 1), 'all three see the same grip and the King spread his arms as the rider leaps', seen.map(a => [a.up, a.off]));
  await go(1000); await clear();
}
const errs = R.cells.flatMap(c => R.errors(c)), S = C.net.stats; check(!errs.length && !S.faults && !S.bad && !C.HUB.stats.refused, 'no error, no fault, nothing refused', [errs.slice(0, 2), S.faults, S.bad, C.HUB.stats.refused]); note('done');
done();
