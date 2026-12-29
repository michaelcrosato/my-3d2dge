// Tables and doors (48e-heavy-doors.js). Real rooms, including the pack in the barracks. A clear floor for shots whose paths and heights are exact.
// Usage: node tools/ed-hands-test.mjs timber
import { game, tap, check, done, near } from './lib.mjs';
const timber = G => G.page.window.__edTimber, find = (G, kind) => G.L.BWD?.find(t => t.kind === kind), rooms = (G, page) => G.L.RMB.rooms.find(q => q.page === page), at = (G, h, t, a, b = 0) => G.put(h, ...timber(G).at(t, a, b), t.a + (a > 0 ? Math.PI : 0));
const pack = async (depth, name, o = {}) => {
  const G = await game({ depth, keep: true, draw: 0, ...o }), q = rooms(G, name); G.ED.foes = G.ED.foes.filter(m => q.foes.includes(m)); for (const h of G.hs) h.inv = 99; await G.step(26); return G;
};
const offered = (G, h) => G.X.hands.useOf(h)?.thing;
// Measure the joints in the world, including the turn into the door. The same .8 units as move-film count as on the floor.
function footing(G, h, t) {
  const r = h.rig, feet = ['L', 'R'].map(k => ({ key: 'foot' + k, steps: 0, slip: 0 })), at = key => {
    const p = r.worldOffset(r.J[key]); return [r.x + p[0], r.y + p[1], r.z + p[2]];
  };
  const word = t.gate ? 'bwdSet' : 'bwdStep'; let worst = 0, high = 0, gap = Infinity, ankle = Infinity, samples = 0, wire;
  const step = () => {
    if (h.character === 'codex') return;
    for (const f of feet) {
      const [x, y, z] = at(f.key);
      if (z < .8 && f.z < .8) f.slip += Math.hypot(x - f.x, y - f.y);
      else if (z >= .8 && f.z < .8) { f.steps++; f.slip = 0; }
      worst = Math.max(worst, f.slip); Object.assign(f, { x, y, z });
    }
    if (h.act) { high = Math.max(high, Math.min(feet[0].z, feet[1].z)); samples++; }
    if (h.character === 'dan' && wire === undefined && h.rigState[word] > .4) {
      const there = G.X.rows.told(JSON.parse(JSON.stringify(G.X.hub.frame(null, h))));
      wire = Math.abs(there[word] - h.rigState[word]);
    }
    if (t.gate && h.character === 'dan' && h.act?.t > .17) for (let i = 0; i <= 5; i++) {
      const [x, y, z] = at('tail' + i), d = (x - t.x) * t.c + (y - t.y) * t.s;
      gap = Math.min(gap, d - 16 * Math.sin(.94 * t.ajar));   // even the tail stays this side of the leading edge
      for (const f of feet) ankle = Math.min(ankle, Math.hypot(x - f.x, y - f.y, z - f.z));
    }
  };
  step();
  return { step, verify() {
    if (h.character === 'codex') return;
    check(samples > 50 && high < 1 && worst < 3.3 && feet.every(f => f.steps >= (t.gate ? 1 : 2)), h.character + (t.gate ? ' pivots into the brace and digs in' : ' steps through the heave and down behind the table'), [samples, high, worst, feet]);
    if (h.character === 'dan') {
      check(wire < .01, 'the other screen gets ' + word, wire);
      if (t.gate) check(Number.isFinite(gap) && gap > 2 && ankle > 4, 'the tail curls clear of the feet and both leaves through the blows', [gap, ankle]);
    }
  } };
}
const shot = (G, t, kind, b = 0, z = 11, speed = 256) => {
  const [x, y] = timber(G).at(t, 26, b); return G.X.FX.bolt({ team: 'foe', x, y, z, ang: t.a + Math.PI, speed, life: 1, r: 2, look: { kind }, hit: { amount: 20 } });
};
{
  const G = await pack(12, 'throne'), { X, h } = G, t = find(G, 'BWD_table');
  if (!check(!!t && rooms(G, 'throne').foes.length >= 6, 'a table before the throne, with its guard')) done();
  at(G, h, t, -30); G.push(h, t.c, t.s); const n = await G.until(() => offered(G, h) === t, 45);
  await tap(G, h); await G.step(121); G.push(h, 0, 0);
  check(n >= 0 && t.st === 2 && t.cover && !h.act, 'a tap at the first prompt throws it over and lets him run', [n, t.st, h.act?.name]);
}
{
  const G = await game({ at: 'proving', heroes: 3, draw: 0 }), { X, L, hs } = G, [x, y] = G.open(5);
  X.party.split(true);
  for (const [i, h] of hs.entries()) {
    G.clear();
    const t = timber(G).table(L, x, y, 0), sign = i === 1 ? -1 : 1;
    for (const u of hs) G.put(u, x + 40, y + 40, 0);
    at(G, h, t, -16 * sign, i * 2); const I = G.hand(h); I.lastDevice = ['keyboard', 'pad', 'touch'][i]; I.assist = i === 2;
    await G.step(4); check(offered(G, h) === t, h.character + ' is offered the right table', offered(G, h)?.kind);
    const walk = footing(G, h, t); await tap(G, h); let samples = 0, worst = 0, full = false, onEdge = 0;
    await G.step(132, () => {
      walk.step();
      const s = h.rigState; if (s.upend > .21 && s.upend < .51) for (const hand of ['L', 'R']) {
        const p = h.rig.hand(hand); samples++; const want = 'hand' + hand;
        worst = Math.max(worst, Math.hypot(...p.map((a, i) => a - s[want + 'XYZ'[i]])));
        const c = Math.cos(t.tilt), n = Math.sin(t.tilt);
        onEdge = Math.max(onEdge, Math.hypot((p[0] - x) * sign - (7 - 14 * c + 10.6 * n), p[2] - (14 * n + 10.6 * c)));
        if (t.tilt > .22) full = true;
      }
    });
    walk.verify();
    check(samples > 30 && full && worst < 1.2 && onEdge < 1.2, h.character + ' grips the rising edge with both hands', [samples, full, worst, onEdge]);
    check(t.st === 2 && near(t.x, x + 18 * sign, .1) && !h.act && near(h.x, x + 18 * sign - (h.r + 4) * sign, 1), 'on edge in front of the kneeling hero', [t.st, t.x - x, h.x - x]);
    const m = G.foe('husk', ...timber(G).at(t, 44, -8)), f = G.foe('skeleton', ...timber(G).at(t, 54, 10)), side = G.foe('husk', ...timber(G).at(t, 55, 30));
    const crashes = []; G.hear('crashed', e => { if (e.thing === t && e.into === 'foe') crashes.push(e); });
    I.aimAt = [t.x, t.y]; G.hold(h, 's0'); await G.step(45); G.hold(h, 's0', false); await G.step(130);
    check(t.st === 4 && m.hp < m.maxHp && f.hp < f.maxHp && side.hp === side.maxHp && crashes.length === 2 && crashes.every(e => e.by === h), h.character + ' sends it sliding through the pack, one hit apiece, to the striker', [t.st, t.v, m.hp, f.hp, side.hp, crashes.length]);
  }
  // A step-in can carry the attacker just past the plank at contact. Keep the direction of the cut.
  G.clear(); const dan = hs[2], c = timber(G).table(L, x, y, Math.PI), I = G.hand(dan); at(G, dan, c, -16);
  await G.step(4); await tap(G, dan); await G.step(135);
  G.put(dan, ...timber(G).at(c, 1), c.a); I.aimAt = timber(G).at(c, 45); await tap(G, dan, 's0', 12); await G.step(50);
  check(c.x < x - 26, 'a forward slash just beyond the edge still sends it forward', [c.x - x, c.st]);
}
{
  const G = await game({ at: 'proving', draw: 0 }), { X, L, h } = G, [x, y] = G.open(4), t = timber(G).table(L, x, y, Math.PI / 2);
  at(G, h, t, -20); await G.step(4); await tap(G, h); await G.step(130); h.inv = 0;
  const high = shot(G, t, 'bone', 0, 35), wide = shot(G, t, 'bolt', 24), bone = shot(G, t, 'bone'), fast = shot(G, t, 'bolt', 0, 10, 4800); await G.step(25);
  check(!high.hitSet.has(t) && !wide.hitSet.has(t) && bone.hitSet.has(t) && fast.hitSet.has(t) && t.hits === 2 && h.hp === h.maxHp, 'real bone and fast bolt met, high and wide ones fly on', [high.hitSet.size, wide.hitSet.size, t.hits, h.hp]);
  const last = []; for (let k = 2; k < X.TUNE.tableShots; k++) last.push(shot(G, t, 'bolt')); await G.step(40);
  check(t.st === 4 && !t.cover && last.every(p => p.hitSet.has(t)), 'the last shot breaks it', [t.st, t.hits, last.length]);
  shot(G, t, 'bolt'); await G.step(30); check(h.hp < h.maxHp, 'the next gets through', h.hp);
  await G.step(90);
  const b = timber(G).table(L, x, y, 0), lean = async a => {
    at(G, h, b, -16); G.push(h, 0, 0); await G.step(6); await tap(G, h);
    await G.until(() => b.tilt > a, 100); G.push(h, -1, 0); await tap(G, h, 'dodge'); await G.step(90);
  };
  await lean(.12); check(!b.st && !b.cover && !b.tilt && !b.use.who, 'a roll out of the lift sets the table back down', [b.st, b.tilt]);
  await lean(.65); check(b.st === 2 && b.cover && !b.use.who, 'past balance, it falls the rest of the way by itself', [b.st, b.tilt]);
  const cx = Math.floor((b.x + 19) / 16), cy = Math.floor(b.y / 16);
  X.hands.changeFloor(L, [{ cx, cy, wall: 1 }], { force: true });
  const foe = G.foe('husk', b.x + 53, b.y); b.onHit({ src: h, tags: ['body'], ang: 0 }); await G.step(90);
  check(b.st === 4 && b.x < cx * 16 && foe.hp === foe.maxHp, 'a wall breaks the table and shields whoever stands behind it', [b.st, b.x - cx * 16]);

}
for (const [i, key] of ['wanderer', 'codex', 'dan'].entries()) {
  const G = await pack(11, 'barracks', { search: '?character=' + key, heroes: i === 1 ? 2 : 1, size: i === 2 ? [390, 844] : [960, 640] }), { h, L, hs, X } = G, q = rooms(G, 'barracks'), t = find(G, 'BWD_door'), g = q.gate;
  if (!check(!!t && !!find(G, 'BWD_table') && g.to && q.foes.every(m => !m.ai.aware), 'a quiet choice before the sleeping pack')) done();
  at(G, h, t, 13, 0); const I = G.hand(h); I.lastDevice = ['keyboard', 'pad', 'touch'][i]; I.assist = i === 2;
  if (hs.length > 1) { X.party.split(true); at(G, hs[1], t, 15, 2); }
  await G.step(6); check(h.character === key && offered(G, h) === t, key + ' can brace', offered(G, h)?.kind);
  const brace = footing(G, h, t);
  G.hold(h, 'interact'); if (hs.length > 1) G.hold(hs[1], 'interact'); await G.step(1); for (const f of hs) f.bot.input._p = {}; await G.step(39, brace.step);
  check(t.holder === h && g.shut && g.cells.every(([a, b]) => !X.botWalkable(L, (a + .5) * 16, (b + .5) * 16)) && q.foes.some(m => m.act?.name === 'BWD_ram'), 'one holder, a blocked gate and the pack coming at it', [t.st, g.shut, t.holder?.character, q.foes.map(m => m.act?.name)]);
  const shoulder = h.rig.J.shC[0]; let thrown = 0, opened = 0;
  await G.step(52, () => { brace.step(); thrown = Math.max(thrown, h.rig.J.shC[0] - shoulder); opened = Math.max(opened, t.ajar); });
  check(thrown > 1.5 && opened > .3 && t.hits, 'a blow drives both shoulders and doors forwards', [thrown, opened, t.hits]);
  const early = i === 1; if (early) G.hold(h, 'interact', false);
  await G.step(72, brace.step); if (early) check(t.st === 2 && q.foes.filter(m => m.act?.name === 'BWD_spill' && !G.page.window.__edBook.inside(q, m)).length >= 2, 'released, they fall out over one another', q.foes.map(m => [m.act?.name, m.x, m.y]));
  else { await G.step(60, () => { if (t.holder === h) brace.step(); }); check(t.st === 3 && t.hits >= 3 && q.foes.filter(m => m.hp < m.maxHp).length >= 2, 'held through all three blows, it goes off inside', [t.hits, t.st, q.foes.map(m => m.hp)]); }
  brace.verify();
  await G.step(90); check(!g.shut && !t.holder && !h.act && g.cells.every(([a, b]) => X.botWalkable(L, (a + .5) * 16, (b + .5) * 16)), 'the way opens again', [g.shut, h.act?.name]);
}
{
  const G = await game({ depth: 4, keep: true, draw: 0 }), t = find(G, 'BWD_table');
  check(t && G.L.TRS.fires.some(f => Math.hypot(t.x - f.x, t.y - f.y) <= 61), 'a table in reach of a camp', t?.x);
  const off = await game({ depth: 11, keep: true, draw: 0, search: '?moves=off' });
  check(!off.L.BWD, 'none with moves off');
}
done();
