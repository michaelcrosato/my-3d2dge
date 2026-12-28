// Real chasms (48f-ways.js). Both banks on foot, both directions by hand. One launch onto a wall, a kick, the three separate contacts over the dark and a plunge on letting go. The opening and the old ways keep their ground.
import { game, tap, check, near, done } from './lib.mjs';
const G = await game({ depth: 1, keep: true, draw: 0 }), { X, ED } = G, W = G.page.window, S = W.__edWays;
const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), pos = (h, v) => { G.hand(h); G.put(h, v.from.x, v.from.y, v.a); h.bot.input.aimAt = [v.to.x, v.to.y]; h.inv = 9; h.slotQ = null; h.dodgeQ = 0; };
const visit = async (depth, n = 1) => {
  const L = G.L; G.h.visits = { [depth]: n - 1 }; X.game.go('level', { depth }, { fade: 0 }); await G.until(() => G.L !== L, 60); await G.step(7);
  ED.foes.length = 0; ED.drops.length = 0; ED.allies.length = 0;
  return G.L;
};
const walk = L => {
  const at = p => Math.floor(p.y / 16) * L.w + Math.floor(p.x / 16), Q = [at(L.start)], on = new Set(Q);
  for (let i = 0; i < Q.length; i++) for (const a of [1, -1, L.w, -L.w]) {
    const j = Q[i] + a;
    if (!on.has(j) && X.botWalkable(L, (j % L.w + .5) * 16, (Math.floor(j / L.w) + .5) * 16)) { on.add(j); Q.push(j); }
  }
  return p => on.has(at(p));
};
const quiet = L => { const t = L.HOU?.stray; if (t) t.st = 3; };   // A dog that has followed him away can ask to be petted. The original grave never shares a takeoff.
const failures = [];
for (const [depth, n] of [[3, 1], [3, 2], [3, 5], [3, 6], [3, 8], [3, 12], [13, 1], [13, 2], [13, 5], [13, 8], [13, 12], [13, 73], [21, 1], [36, 1], [51, 1], [138, 1], [222, 1]]) {
  const L = await visit(depth, n), route = walk(L), Q = L.WYS || [], rings = L.HK_rings || [];
  if (!route(L.exit) || Q.filter(q => q.kind === 'wall').length !== 1 || Q.filter(q => q.kind === 'bars').length !== (depth === 13 ? 1 : 0) || rings.length !== 2) failures.push([depth, n, Q.map(q => q.kind), rings.length]);
  quiet(L);
  for (const q of Q) for (const v of q.ends) {
    const m = L.MOV, dry = route(v.from) && route(v.to), open = m.cables.concat(m.ropes).every(t => [t.a, t.b].every(([x, y]) => d({ x, y }, v.from) > 14));
    pos(G.h, v); await G.step(5);
    if (!dry || !open || !S.can(G.h, v) || X.hands.useOf(G.h) !== v.use || !near(d(v.from, G.h), 0, .5)) failures.push([depth, n, q.kind, v.from.x, v.from.y, dry, open, X.hands.useOf(G.h)?.id]);
    if (v.kind === 'bars' && (v.bars.length !== 3 || v.bars.some(([x, y]) => G.floor(x, y) !== 'pit'))) failures.push([depth, n, 'bars off the gap']);
  }
  for (const p of rings) {
    const h = G.h; pos(h, { from: p.from, to: p, a: Math.atan2(p.y - p.from.y, p.x - p.from.x) }); await G.step(4);
    if (!route(p) || !route(p.from) || W.__edHook.marks(h)[0]?.p !== p) failures.push([depth, n, 'ring', p.x, p.y]);
  }
}
check(!failures.length, 'all banks lead to the stone on foot, the old ways keep both their ends, every new takeoff is clear and every bar hangs over a drop', failures);
for (const depth of [1, 2, 5, 10, 213]) {
  const L = await visit(depth); check(!L.WYS && !L.HK_rings, depth === 213 ? 'a chasm mix where the ice left no dark cells has no imaginary crossing' : 'no extra crossing at depth ' + depth);
}
for (const id of ['wanderer', 'codex', 'dan']) {
  const L = await visit(13), Q = L.WYS; quiet(L); const h = ED.hero = ED.heroes[0] = X.newHero(id);
  for (const q of Q) for (const [j, v] of q.ends.entries()) {
    pos(h, v); await G.step(9); const blade = h.rig.o.weapon;
    await tap(G, h); const born = h.act?.name, beats = new Set(); let hold = 0, gap = 0, rise = 0, jump = 0, was = h.rig.head();
    const n = await G.until(() => {
      const a = h.act; if (!a) return true; beats.add(a.beat); rise = Math.max(rise, h.z);
      const head = h.rig.head(); if (a.beat === 'over') jump = Math.max(jump, Math.hypot(...head.map((p, k) => p - was[k]))); was = head;
      if (/^bar/.test(a.beat)) {
        const b = v.bars[a.bar]; hold++;
        for (const s of ['L', 'R']) {
          const p = h.rig.hand(s), dx = p[0] - b[0], dy = p[1] - b[1]; gap = Math.max(gap, Math.hypot(dx * v.c + dy * v.s, p[2] - b[2]));
        }
      }
      return false;
    }, 420);
    check(born === (q.kind === 'wall' ? 'WYS_wall' : 'WYS_bars') && n > 15 && rise > 12 && d(h, v.to) < 2 && h.z === 0 && X.botWalkable(L, h.x, h.y) && h.rig.o.weapon === blade,
      id + ' makes the ' + q.kind + ' crossing ' + (j ? 'back' : 'out') + ' and has both feet and weapon back', [born, n, rise, d(h, v.to), h.z, [...beats]]);
    if (q.kind === 'bars') check(hold > 70 && ['bar1', 'bar2', 'bar3', 'fly1', 'fly2', 'over'].every(k => beats.has(k)) && gap < 3 && jump < 6,
      'three catches and three releases, both hands on the iron and the last turn carried out of it', [hold, gap, jump, [...beats]]);
    else check(['on', 'run', 'off'].every(k => beats.has(k)), 'up, along, and off the rock', [...beats]);
  }
  const bar = Q.find(q => q.kind === 'bars').ends[0], wall = Q.find(q => q.kind === 'wall').ends[0];
  {
    const p = wall.from, x = p.x - wall.c * 18, y = p.y - wall.s * 18;
    pos(h, wall); G.put(h, x, y, wall.a); G.push(h, wall.c, wall.s);
    const caught = await G.until(() => h.act?.name === 'WYS_wall', 70); G.push(h, 0, 0);
    const m = G.foe('husk', wall.to.x, wall.to.y);
    await G.step(160);
    check(caught > 0 && m.hp < m.maxHp && d(h, wall.to) < 8 && !h.act, id + ' runs at the worn steps and kicks the foe on the far side', [caught, m.hp, m.maxHp, d(h, wall.to)]);
    ED.foes.length = 0;
  }
  {
    const m = G.foe('husk', bar.to.x, bar.to.y);
    pos(h, bar); await G.step(4); G.hold(h, 'interact'); await G.step(1); h.bot.input._p = {};
    let lost = 0; await G.step(147, () => { if (!X.UI.promptVerb) lost++; });
    G.hold(h, 'interact', false); const down = await G.until(() => h.act?.name === 'STB_dive', 140);
    await G.step(170);
    check(!lost && down > 0 && m.hp < m.maxHp && !h.act && h.z === 0 && X.botWalkable(L, h.x, h.y), id + ' keeps Swing under the thumb and plunges into the pack when it lifts', [lost, down, m.hp, h.z, h.act?.name]);
    ED.foes.length = 0;
  }
  {
    const p = L.HK_rings[0]; W.__edArts.learn(h, 'hook'); h.ART_new = null; h.slots[2] = 'hook'; h.cds = {}; h.ember = 100;
    for (const a of [p, L.HK_rings[1]]) {
      pos(h, { from: a.from, to: a, a: Math.atan2(a.y - a.from.y, a.x - a.from.x) }); h.cds = {}; await G.step(2); await tap(G, h, 's2'); await G.step(180);
      check(!h.act && d(h, a) < 3 && h.z === 0 && X.botWalkable(L, h.x, h.y), id + ' takes the ring ' + (p === a ? 'out' : 'back'), [actName(h), d(h, a)]);
    }
  }
}
function actName(h) { return h.act?.name; }
{
  const L = await visit(3), h = G.h;
  quiet(L); const p = { x: 424, y: 504 }, a = -Math.PI / 4;
  G.put(h, p.x, p.y, a); G.hand(h); h.slots[2] = 'hook'; h.cds = {}; h.ember = 100; h.bot.linger = true;
  h.bot.input.aimAt = [p.x + Math.cos(a) * 180, p.y + Math.sin(a) * 180]; await G.step(4);
  const q = W.__edHook.marks(h)[0]; await tap(G, h, 's2'); const caught = await G.until(() => actName(h) === 'MOV_hang', 185);
  await G.step(155);
  check(q?.kind === 'lip' && near(d(p, q.p), X.TUNE.hookReach, .001) && caught > 0 && d(h, q.p) < 6 && X.botWalkable(L, h.x, h.y), 'the diagonal lip exactly one cast away takes his fingers and he climbs it', [q?.kind, caught, h.x, h.y]);
}
{
  const L = await visit(13), h = G.h; quiet(L);
  for (const v of L.WYS.map(q => q.ends[0])) {
    pos(h, v); await G.step(5); const weapon = h.rig.o.weapon; await tap(G, h);
    const caught = await G.until(() => G.floor(h.x, h.y) === 'pit', 160), t = h.act?.t;
    X.UI.open('skills'); await G.step(37); X.UI.closeAll();
    check(caught > 0 && h.act?.t === t, 'a panel stops even the flight of the ' + v.kind, [caught, t, h.act?.t]);
    h.act.end(true); h.act = null;
    check(X.botWalkable(L, h.x, h.y) && h.z === 0 && h.rig.o.weapon === weapon, 'cut short, he has the nearer bank and his blade');
  }
}
done();
