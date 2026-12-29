// The bars in the works: a tap and a hold, opposite sides, the last running steps, and what can and cannot leave the floor. A guest's turn is in gears-wire.mjs.
import { game, check, note, done, tap, player } from './lib.mjs';
const G = await game({ depth: 9, keep: true, heroes: 3, draw: 0 }), { L, X, ED, E, hs } = G, W = G.page.window.__edGears, S = W && W.train(), H = X.hands;
if (!check(S && S.axles.length === 3 && S.axles.every(t => t.use && t.solid && !X.botWalkable(L, t.x, t.y)), 'all three gears have a solid axle, each with a use')) done();
const [h, c, d] = hs, [hub, first, last] = S.axles, far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), ang = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const clear = () => { ED.foes.length = 0; ED.drops.length = 0; for (const p of hs) { G.put(p, L.start.x, L.start.y); G.hand(p); p.inv = 99; } };
X.party.split(true); await G.until(() => hs.every(p => !p.act)); clear();
const wait = p => G.until(() => !p.act, 180);
const grip = (p, t, dir = t.g.way, j = 0) => {
  const a = t.WHL.angle + j * W.K.pitch, [x, y] = W.point(t, a, dir); G.put(p, x, y, a + dir * W.K.pitch); p.drift = null;
};
const drive = async (p, t, dir) => {
  grip(p, t, dir); await G.step(); G.hold(p, 'interact'); await G.step();
  return p.act?.atUse === t.use && S.by === p;
};
const off = async p => { G.hold(p, 'interact', false); G.push(p, 0, 0); await wait(p); await G.step(104); };
const guard = () => {
  const F = new E.FlowField(L.map); F.update(L.exit.x, L.exit.y);
  return F.d[Math.floor(L.start.y / G.T) * L.w + Math.floor(L.start.x / G.T)] < 1e9;
};
check(guard(), 'the middle is still open on foot to the waystone');
const empty = [];
for (const t of S.axles) for (let j = 0; j < 96; j++) {
  const [x, y] = W.point(t, j * Math.PI / 48, 1), q = { x, y, z: 0, r: h.r }; L.map.collide(q);
  if (!X.botWalkable(L, x, y) || far(q, { x, y }) > .01) empty.push([t.WHL.i, j]);
}
check(!empty.length, 'all round all three axles his steps have room', empty);
grip(h, first); G.hold(h, 'interact'); delete h.bot.input._p.interact; await G.step(10); G.hold(h, 'interact', false);
check(!h.act && H.useOf(h) === first.use, 'a key held from elsewhere leaves it alone');
await tap(G, h); const a0 = first.WHL.angle; await G.step(24);
check(S.by === h && first.WHL.angle === a0 && !S.extra, 'he gathers before anything moves');
await wait(h); check(!S.by && (first.WHL.angle - a0) * first.g.way > 0 && !S.kick, 'a tap gives one shove and lets go'); await G.step(90);

for (const [i, p] of hs.entries()) {
  const t = S.axles[i], dir = t.g.way * (i % 2 ? -1 : 1); let gap = 0, stood = 0, slip = 0, moved = 0, before;
  if (!check(await drive(p, t, dir), p.character + ' takes a grip on the first press')) done();
  const a0 = t.WHL.angle, start = S.travel;
  await G.step(165, j => {
    const a = p.act; if (!a || a.part === 'off' || j < 26) return;
    const r = p.rig, feet = [];
    for (const [hand, side] of [['L', -1], ['R', 1]]) {
      const to = W.point(t, a.angle, a.dir, side), at = r.hand(hand);
      gap = Math.max(gap, Math.hypot(...to.map((v, k) => v - at[k])));
      const f = r.J['foot' + hand]; if (f) { const o = r.worldOffset(f); feet.push([r.x + o[0], r.y + o[1], r.z + o[2]]); }
    }
    if (j > 80 && before) {
      moved += far(before, r);
      for (const [k, q] of feet.entries()) if (q[2] < .35 && before.feet[k][2] < .35) { stood++; slip += Math.hypot(q[0] - before.feet[k][0], q[1] - before.feet[k][1]); }
    }
    before = { x: r.x, y: r.y, feet };
  });
  const sign = t.g.way * dir, rim = X.TUNE.gearSpeed + S.extra;
  check((t.WHL.angle - a0) * dir > .7 && (S.travel - start) * sign > 25 && rim * sign > X.TUNE.gearSpeed, p.character + ' moves all three gears by the side of the bar chosen', [t.WHL.angle - a0, S.travel - start, rim]);
  check(gap < .75 && moved > 20, p.character + ' keeps both hands on the two grips', gap);
  if (p !== c) check(stood > 18 && slip < moved * .18, 'feet stand on both bends', [stood, slip, moved]);
  note(p.character + ' gap ' + gap.toFixed(2) + ', slip ' + slip.toFixed(2) + ' over ' + moved.toFixed(2));
  await off(p); check(S.extra === 0 && !S.by && X.botWalkable(L, p.x, p.y), 'on release the train runs on, then returns to speed');
  clear();
}
{
  // Turning any one turns all three. A time well slows the foe's mind, never the floor beneath its feet.
  const near = G.foe('husk', hub.x, hub.y + 44), friend = G.put(d, last.x, last.y - 51), coin = { kind: 'gold', n: 1, t: 0, rest: true, x: first.x - 68, y: first.y, z: 0 };
  ED.drops.push(coin);
  await drive(c, first, -first.g.way); await G.step(115);
  const many = [[hub, near], [first, coin], [last, friend]], before = many.map(([t, u]) => [ang(t, u), far(t, u)]), n = 50;
  await G.step(n);
  const gone = many.map(([t, u], i) => [E.angDiff(before[i][0], ang(t, u)) * t.g.rad * t.g.way, far(t, u) - before[i][1]]);
  const want = n / 120 * (X.TUNE.gearSpeed + S.extra);
  check(want < 0 && gone.every(([step, delta]) => Math.abs(step - want) < .5 && Math.abs(delta) < .2), 'a foe in a time well, a coin and a friend all keep up with their own floor', [gone, want]);
  await off(c); clear();
}
{
  grip(c, first); grip(h, last); const hold = player(G, h), also = player(G, c);
  await G.step(2); hold(true); also(true); await G.step(12);
  check(S.by === h && !c.act && !H.useOf(c), 'two hands on the drive at once, only the first has it');
  G.page.key('keydown', 'Space'); await G.step(3); G.page.key('keyup', 'Space');
  check(!S.by && !h.act?.atUse && !c.act?.atUse, 'a roll lets go, a press held from before does not take over');
  hold(false); also(false); await G.step(84); clear();
}
{
  // A running finish at the middle drum. Check the instant each leaves the floor, before a collision can give the flight its own direction.
  const thrown = [], hits = [], others = [G.foe('husk', first.x + 56, first.y), G.foe('wisp', hub.x - 52, hub.y - 32), G.foe('husk', hub.x, hub.y + hub.g.rad + 11)];
  const pack = Array.from({ length: 8 }, (_, i) => G.foe(['husk', 'skeleton', 'monk', 'slime'][i % 4], hub.x + Math.cos(i * Math.PI / 4) * 73, hub.y + Math.sin(i * Math.PI / 4) * 73));
  G.hear('hurled', e => { const m = e.m; thrown.push([m, e.by, E.angDiff(ang(hub, m), e.ang), e.speed]); });
  G.hear('crashed', e => { if (pack.includes(e.m)) hits.push(e); });
  grip(h, hub); G.hold(h, 's0'); await G.step(2); G.hold(h, 'interact'); await G.step(50);
  check(S.by === h && !thrown.length, 'even while holding attack the gear is his, with the pack about him');
  G.push(h, 1, 0); const n = await G.until(() => S.kick, 130);
  check(n >= 0 && n <= 100 && thrown.length === pack.length && pack.every(m => m.air && m.act?.name === 'thrown') && others.every(m => !thrown.some(([u]) => u === m)), 'the turn kicks only grounded foes on this wheel, once', [n, thrown.map(([m]) => m.kind)]);
  check(thrown.length && thrown.every(([m, by, a, v]) => by === h && Math.abs(a - hub.g.way * Math.PI / 2) < .01 && v > 0 && v <= X.TUNE.gearThrow), 'off along the tangent, in the driver’s name');
  G.hold(h, 's0', false); await off(h);
  check(hits.length && !h.act?.atUse && !S.by && X.botWalkable(L, h.x, h.y) && guard(), 'they crash as other bodies do and he steps away onto open floor', hits.length); clear();
}
{
  X.tuneSet('gearThrow', 0);
  await drive(h, first); G.push(h, 1, 0); await G.step(154);
  check(S.by === h && S.k === 1 && S.kick === 1, 'flight can be switched off without losing the run');
  X.tuneSet('gearWind', 0); await G.step(2);
  check(!S.by && !H.useCan(first.use, h), 'turning the drive off while running lets go');
  X.tuneReset(['gearWind', 'gearThrow']); clear();
}
// The crossbars project onto a line in profile. Count the teeth actually drawn between the ends of each wheel, relative to
// its centre so moving the camera alone cannot pass for turning. The little wheel on the drum is separate.
{
  const A = await game({ depth: 9, keep: true, draw: 0 }), { h, L, ED } = A, g = A.X.game, px = A.E.px, rect = px.rect;
  ED.foes.length = 0; h.inv = 99; g.setView('side');
  try {
    for (const [i, t] of L.WHL.wheels.entries()) {
      const teeth = [], n = Math.floor(t.n / 2), draw = () => { teeth.length = 0; g.advance(1 / 120, { draw: true }); return teeth.slice().sort((a, b) => a - b); };
      px.rect = (ctx, x, y, w, height, c) => {
        if (c === '#e6b369' && w === height) {
          const dx = (x + w / 2 - g.r.w(t.x, t.y, 0)[0]) / g.view.zoom;
          if (Math.abs(dx) <= t.rad + .01) teeth.push(dx);
        }
        return rect(ctx, x, y, w, height, c);
      };
      A.put(h, t.x + 24, t.y, Math.PI); g.cam.snap = true; await A.step(10); const a = draw(); await A.step(12); const b = draw();
      check(n > 1 && a.length >= n - 1 && b.length >= n - 1 && a.some((x, j) => Math.abs(b[j] - x) > 1), 'the teeth move under bar ' + (i + 1) + ' in profile', [a.length, b.length, n]);
    }
  } finally { px.rect = rect; }
}
for (const search of ['?moves=off', '?place=off']) {
  const A = await game({ depth: 9, keep: true, search, draw: 0 });
  check(!A.L.WHL && A.L.things.filter(t => t.kind === 'WLD_axle').length === 2, search + ' leaves only the old axles');
}
done();
