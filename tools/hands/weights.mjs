// The pillar is bait and the thread is a choice (src/emberdeep/48e-heavy.js). Actual use prompts, the same button as the ride.
// Include the interrupted hold, every hand on the load, both sides of a charge, a second player, a way on foot before and after and the option of walking straight past.
import { game, tap, player, check, done } from './lib.mjs';
const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), spot = (t, a, d) => [t.x + d * Math.cos(a), t.y + d * Math.sin(a)];
const ready = async G => {
  await G.until(() => !G.h.act); await G.step(8);
  G.ED.foes.splice(0, G.ED.foes.length, ...G.ED.foes.filter(m => m.boss));
  return G;
};
async function place(G, depth, visit = 1) {
  const was = G.L; G.h.visits[depth] = visit - 1; G.X.game.go('level', { depth }, { fade: 0 }); await G.until(() => G.L !== was); await G.step(3); return G.L;
}

for (const who of ['wanderer', 'codex', 'dan']) {
  const G = await ready(await game({ depth: 3, keep: true, draw: 0, search: '?character=' + who })), { h, X, ED } = G, H = G.page.window.__edHeavy;
  const t = G.L.HVY[0], a = t.dir, n = H.span(t);
  const banks = [...G.L.WYS.flatMap(q => q.ends.map(e => e.from)), ...G.L.HK_rings];
  check(banks.length === 4 && banks.every(q => Math.hypot(t.x - q.x, t.y - q.y) >= 33), 'neither a landing nor the run-up belongs to the pillar', [t.x, t.y]);
  check(h.character === who && n > 0 && G.floor(...spot(t, a, 16)) === 'pit', who + ' finds an upright road on the bank of a real chasm', [h.character, t.x, t.y, n]);
  G.put(h, ...spot(t, a, -17), a); await G.until(() => h.HND_u === t.use, 10);
  await tap(G, h, 'interact', 42); const lean = t.lean; await G.step(30);
  check(lean > .03 && !t.lean && !t.st && t.solid && !h.act, 'one shove gives a little and rocks back', [lean, t.st, t.lean]);
  const seen = []; G.hear('broke', e => { if (e.thing === t) seen.push(e); });
  G.hold(h, 'interact'); G.push(h, Math.cos(a), Math.sin(a));
  let off = 0, count = 0;
  await G.until(() => {
    if (h.act?.atUse === t.use && h.act.k > .18 && h.act.k < .97) for (const side of ['L', 'R']) {
      const [x, y, z] = h.rig.hand(side), f = (x - t.x) * Math.cos(a) + (y - t.y) * Math.sin(a), face = -t.r + Math.tan(t.lean) * z;
      off = Math.max(off, Math.abs(f - face)); count++;
    }
    return t.st === 2;
  }, 240);
  G.hold(h, 'interact', false); G.push(h, 0, 0);
  check(count > 120 && off <= 3.1, 'both hands meet the stone through the two heaves', [count, off]);
  check(!t.solid && seen.length === 1 && seen[0].by === h && t.span === n && t.st === 2 && Array.from({ length: n }, (_, i) => G.floor(...spot(t, a, 16 * (i + 1)))).every(q => q === 'span'), 'it falls away from him and opens only the row it covers', [t.st, t.dir, t.span, n, seen.length]);
  G.push(h, Math.cos(a), Math.sin(a)); const crossed = await G.until(() => (h.x - t.x) * Math.cos(a) + (h.y - t.y) * Math.sin(a) > n * 16 + 12, 240); G.push(h, 0, 0);
  check(crossed >= 0 && !h.z && h.alive && X.botWalkable(G.L, h.x, h.y), 'he walks across it without a jump or a dodge', [crossed, h.x, h.y]);
  await place(G, 10); await ready(G);
  const m = ED.boss, s = G.L.HVY_silk, wake = []; G.hear('bossWake', e => { if (e.m === m) wake.push(m); });
  G.put(h, s.x, s.y + 19, -Math.PI / 2); await G.until(() => h.HND_u === s.use, 30);
  check(m.dormant && m.bstLift > 90 && m.untargetable && h.HND_u === s.use, who + ' can reach the silk before the Mother wakes', [s.x, s.y, m.bstLift]);
  const marks = []; G.hold(h, 'interact');
  const took = await G.until(() => {
    if (h.act?.atUse === s.use && h.act.k > .19) {
      const hand = side => h.rig.hand(side), [x, y, z] = hand('L'), [u, v, w] = hand('R');
      marks.push({ k: h.act.k, lift: m.bstLift, distance: Math.min(Math.hypot(x - s.x, y - s.y), Math.hypot(u - s.x, v - s.y)), high: Math.max(z, w) });
    }
    return !m.dormant;
  }, 270);
  G.hold(h, 'interact', false); await G.step(24);
  const heights = marks.map(q => q.high), grip = Math.max(...marks.map(q => q.distance));
  check(took > 0 && marks.length > 60 && grip < 2.8 && Math.max(...heights) - Math.min(...heights) > 9 && marks.some(q => q.k < .5 && q.lift < 57) && marks.some(q => q.k > .53 && q.lift > 57), 'hand over hand, and she slips back between the two pulls', [took, grip, heights.length, Math.max(...heights) - Math.min(...heights)]);
  check(wake.length === 1 && s.st === 2 && !m.bstLift && !m.untargetable && m.body.rig.over > .9 && m.act?.name === 'spent' && far(h, m) < 44 && h.HND_u?.id === 'ride', 'one wake, on her back, in reach and spent', [wake.length, s.st, m.bstLift, m.body.rig.over, far(h, m), h.HND_u?.id]);
  await tap(G, h); await G.until(() => h.act?.pair?.E0?.phase === 'on', 450);
  check(h.act?.pair?.m === m && h.act.pair.E0.phase === 'on' && m.act?.name === 'ridden' && m.body.rig.over < .2, 'a second press actually gets him on her back', [h.act?.name, h.act?.pair?.E0?.phase, m.act?.name, m.body.rig.over]);
}

{
  const G = await game({ depth: 10, keep: true, draw: 0 }), { h, ED, X } = G;
  for (const steps of [1, 76, -1, 0]) {
    await ready(G); const m = ED.boss, s = G.L.HVY_silk, before = { x: m.x, y: m.y }; let wakes = 0;
    G.hear('bossWake', () => wakes++); G.put(h, s.x, s.y + 13, -Math.PI / 2); await G.step(3);
    if (steps > 0) await tap(G, h, 'interact', steps);
    else if (steps < 0) {
      h.inv = 0; G.hold(h, 'interact'); await G.step(53);
      X.dealDamage(h, { amount: 1, ang: 0, kb: 0 }); G.hold(h, 'interact', false);
    } else G.put(h, before.x, before.y + 124);
    await G.step(68);
    check(!m.dormant && wakes === 1 && !m.act && far(m, before) < 1 && m.bstLift > 80 && h.HND_u !== s.use, (steps === 1 ? 'a tap' : steps === 76 ? 'the last hand lets go' : steps ? 'a blow interrupts him' : 'he walks past the thread') + ' wakes her at her nest', [wakes, far(m, before), m.bstLift, m.act?.name]);
    await G.step(98);
    check(m.bst.landed && !m.bstLift && m.body.rig.over < .1 && !m.untargetable, 'her ordinary landing, on her feet, with no ride', [m.bst.landed, m.bstLift, m.body.rig.over]);
    if (steps !== 0) await place(G, 10);
  }
  X.MOV.off = true; await place(G, 10); check(!G.L.HVY && !G.L.HVY_silk, 'no silk or stone with moves off');
  X.MOV.off = false; X.MOV.noPlace = true; await place(G, 3); check(!G.L.HVY, 'nor a pillar with placement off');
}

{
  const G = await ready(await game({ depth: 10, keep: true, heroes: 2, draw: 0 })), { hs: [h, q], L, ED } = G, s = L.HVY_silk, m = ED.boss;
  const p1 = player(G, h), p2 = player(G, q), y = m.y;
  G.put(h, s.x - 9, s.y + 9); G.put(q, s.x + 10, s.y + 8); await G.step(3); p1(true); p2(true); await G.step(46);
  check(s.use.who === h && !q.act?.atUse && m.dormant && m.y > y + 15, 'the same press by two players gives the thread to one', [h.act?.name, q.act?.name, m.y, y]);
  G.put(q, m.x, y + 118); await G.step(8);
  check(!m.dormant && !h.act && !m.act && s.st !== 2, 'the other player can give him away by entering the nest', [m.dormant, h.act?.name, m.act?.name, s.st]);
}
done();
