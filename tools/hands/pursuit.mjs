// A10g. Cover, a thrown stone, two things a monster can do with a wounded traveller, the keeper and a portal.
// node tools/ed-hands-test.mjs pursuit
import { game, tap, check, done } from './lib.mjs';
const rescue = G => G.page.window.__edDelvers, distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
{
  const G = await game({ depth: 4, draw: 0 }), { X, h, L } = G, [x, y] = G.open(3);
  // An early shoulder frame made a traveller dip a whole head below the paving as the actual lift began.
  const wait = X.TUNE.delverWait;
  for (const lie of ['seat', 'face']) {
    G.clear(); G.put(h, x, y, 0); L.DLV = null; X.tuneSet('delverWait', .3);
    const d = rescue(G).free(L, 1, h, { x: x + 17, y, facing: Math.PI, lie }), m = G.foe('husk', x + 35, y + 3);
    let low = Infinity, last = null, leap = 0, n = 0;
    await G.step(340, () => {
      if (m.act?.mode === 'run') return false;
      const z = d.rig.head()[2];
      if (m.act?.mode === 'lift') { low = Math.min(low, z); leap = Math.max(leap, Math.abs(z - last)); n++; }
      last = z;
    });
    check(n > 40 && m.act?.mode === 'run' && low > 1 && leap < 6, 'the captor gets under Penn without a dip or a jump from ' + lie, [low, leap, n]);
  }
  X.tuneSet('delverWait', wait);
  const release = async id => {
    G.clear(); L.mechs.length = 0; G.put(h, x, y, 0); G.hand(h); L.DLV = null;
    const d = rescue(G).free(L, id, h, { x: x + 16, y, facing: Math.PI });
    await G.step(2); await tap(G, h); await G.step(166); await tap(G, h); await G.step(81); return d;
  };
  let d = await release(3); G.put(h, x - 15, y);
  const guard = G.foe('husk', d.x + 39, d.y, { hp: 2 }); let arc = 0;
  await G.step(140, () => { if (d.stones[0]) arc = Math.max(arc, d.stones[0].z); });
  check(arc > 14 && guard.hp === 1 && guard.alive, 'Sere stoops, throws and leaves the final blow for the player', [arc, guard.hp, d.phase]);
  d = await release(1); G.put(h, x - 25, y);
  const cover = G.thing({ kind: 'pillar', solid: true, x: d.x - 4, y: d.y + 14, r: 6 });
  const m = G.foe('husk', d.x + 32, d.y), spot = { x: d.x, y: d.y };
  await G.step(90);
  check(d.state.afraid && distance(d, spot) > 5 && distance(d, cover) < 13 && d.x < cover.x, 'Penn ducks behind a pillar', [distance(d, spot), distance(d, cover)]);
  m.x = d.x + 10; m.y = d.y; cover.dead = true;
  const grab = await G.until(() => m.act?.mode === 'run', 520);
  check(grab >= 0 && d.hunter === m && d.phase === 'taken' && d.z > 13, 'the pack gets hold and runs off with Penn', [grab, m.act?.mode, d.phase]);
  X.dealDamage(m, { amount: 5, src: h, el: 'phys', var: 0, crit: false, kb: 0 });
  const height = () => d.z + d.rig.worldOffset(d.rig.J.head)[2]; let low = height();
  await G.step(51, () => { low = Math.min(low, height()); });
  check(!d.hunter && d.phase === 'free' && !d.z && low > 3 && !L.HME_taken && d.alive, 'one blow frees Penn, who unfolds above the ground and lands', [low, d.z, d.phase]);
  G.put(h, d.x - 15, d.y, 0); await G.step(4); await tap(G, h); await G.step(85);
  check(d.carrier === h && d.phase === 'walk', 'the rescuer can take over from the captor');
  await tap(G, h); await G.step(82); G.put(h, x - 25, y);
  m.x = d.x + 10; m.y = d.y; X.tuneSet('delverFlee', 1);
  const spent = await G.until(() => !!L.HME_taken, 680);
  check(spent >= 0 && !L.HME_returned && d.alive && h.deeds.below[1] === 4 && !G.page.window.__edLost.missing(L).includes(1), 'a second escape takes Penn deeper, alive', [spent, m.act?.mode, d.phase]);
}
{
  const G = await game({ depth: 8, draw: 0, keep: true }), { ED, h, L } = G, t = L.BWD.find(t => t.kind === 'BWD_door'), at = G.page.window.__edTimber.at;
  h.inv = 100; ED.foes = ED.foes.filter(m => t.q.foes.includes(m));
  const [x, y] = at(t, 24); G.put(h, x, y, t.a + Math.PI);
  const [dx, dy] = at(t, 13);
  const d = rescue(G).free(L, 4, h, { x: dx, y: dy, facing: t.a });
  await G.step(2); await tap(G, h); await G.step(168);
  const press = d.carrier === h; await tap(G, h);
  const caught = await G.until(() => t.holder === d, 140);
  const alone = caught >= 0 && !h.act && t.st === 1;
  await G.step(240);
  check(press && alone && t.st === 3 && !d.door && !t.holder && t.hits > 0 && !t.gate.shut, 'Kitt braces the oak and the hero is free to fight through the fuse', [press, alone, t.st, t.hits, d.phase, t.gate.shut]);
}
{
  const G = await game({ depth: 3, draw: 0 }), { X, h, L, ED } = G, [x, y] = G.open(2);
  G.put(h, x, y, 0); const d = rescue(G).free(L, 0, h, { x: x + 14, y, facing: Math.PI });
  await G.step(3); await tap(G, h); await G.step(156);
  L.portal = { x: h.x + 4, y: h.y, t: 1 }; const left = await G.until(() => ED.mode === 'town', 160);
  check(left > 0 && !d.carrier && ED.savedLevel?.L === L && !L.HME_taken && !L.HME_returned, 'a harmless portal leaves Ketta waiting in the same depth');
  await G.step(100); Object.assign(h, { x: ED.L.portal.x, y: ED.L.portal.y });
  const back = await G.until(() => ED.L === L, 160); await G.step(58); G.hand(h);
  G.put(h, d.x - 13, d.y, 0); await G.step(2); await tap(G, h); await G.step(88);
  check(back > 0 && L.DLV === d && d.carrier === h && d.phase === 'walk', 'she is still there and can be lifted again after coming back', [back, d.phase]);
  X.party.kill(0); await G.step(2);
  check(!!L.HME_taken && d.alive && !L.HME_returned, 'losing the fight costs the rescue, never the traveller');
}
{
  const G = await game({ depth: 4, draw: 0 }), { X, h, L, ED } = G, [x, y] = G.open(3);
  G.put(h, x - 21, y, 0); Object.assign(L.exit, { x: x + 40, y, open: true });
  ED.staged = { S: { hands: ['delvers'] } }; if (L.RSC) L.RSC.done = true;   // this test starts at release
  const d = rescue(G).free(L, 0, h, { x: x + 3, y, facing: Math.PI });
  X.bot(true); h.bot.show = true;
  const n = await G.until(() => L.HME_returned, 490);
  check(n > 130 && distance(h, L.exit) <= 13 && !h.deeds?.delvers, 'in a show the autopilot takes a traveller all the way to the stone without writing a save', [n, d.phase, distance(h, L.exit)]);
}
done();
