// The Silk Hook (28e-hook.js). One press, one named target. Who owns its body, when he can have it again, what passes to his hands, and what he can do with it.
// Books and the first throw are played in hook-book.mjs. Crossings are in ways.mjs. The same rescue on three copies of the game is in hook-wire.mjs.
import { game, tap, check, near, done } from './lib.mjs';

const G = await game({ depth: 5, draw: 0 }), { X, ED } = G, W = G.page.window, A = W.__edArts, K = W.__edHook, H = W.__edHold, [x, y] = G.open(8);
const who = ['wanderer', 'codex', 'dan'], dist = (p, q = { x, y }) => Math.hypot(q.x - p.x, q.y - p.y), act = h => h.act?.name, name = m => m?.kind;
const mark = h => K.marks(h).map(q => q.p), target = (h, dx, dy = 0) => { h.bot.input.aimAt = [x + dx, y + dy]; h.aim = Math.atan2(dy, dx); };
const prepare = (G, h, rune) => { G.hand(h); G.page.window.__edArts.learn(h, 'hook'); h.ART_new = null; h.slots[2] = 'hook'; h.skills.hook.rune = rune; h.ember = 100; h.inv = 0; h.cds = {}; };
const fresh = async (id = 'wanderer', rune) => {
  G.clear(); X.MOV.flying.length = 0; H.HLD.pairs.clear(); const h = ED.heroes[0] = ED.hero = X.newHero(id);
  G.put(h, x, y, 0); prepare(G, h, rune); target(h, 89); await G.step(3); return h;
};
const wait = async (h, state, n = 180) => G.until(() => h.act?.part === state || act(h) === state, n);
const casts = []; G.hear('skill', e => { if (e.id === 'hook') casts.push(e.h); });
const go = async h => { await tap(G, h, 's2'); return G.until(() => !h.act, 200); };
const foe = (d = 89, r = 0, id = 'bonethrower') => G.foe(id, x + d, y + r);

for (const id of who) {
  const h = await fresh(id), m = foe(); const nearOne = foe(43, 6, 'husk');
  check(mark(h)[0] === m, id + ' aims past a nearer body at the archer', mark(h).map(name));
  await tap(G, h, 's2'); const k = await wait(h, 'tug'); let high = 0, step = 0, was = m.x;
  const grip = m.act?.by === h && act(m) === 'snared' && h.act?.holds.includes(m);
  const t = await G.until(() => { high = Math.max(high, m.z); step = Math.max(step, Math.abs(m.x - was)); was = m.x; return !h.act; });
  check(k > 0 && t > 0 && grip && high > 13 && step < 6 && (k + t) < 145, id + ' has it on his line and off its feet, all in about a second', [k, t, grip, high, step]);
  check(act(m) === 'reeling' && m.alive && dist(m, h) < 25 && dist(nearOne) > 35 && m.hp < m.maxHp && h.ember < 99 && h.cds.hook > 0, 'down by his boots and his to finish, the other still where it was', [act(m), m.hp, dist(m, h), dist(nearOne), h.ember, h.cds.hook]);
  await tap(G, h, 'interact'); await G.step(28);
  check(h.act?.name === 'execute' && m.exeBy === h, 'a tap of use takes it', [act(h), act(m)]);
}
{
  const h = await fresh(), m = foe(89, 0, 'husk'); m.hp = 1; await go(h); const low = m.hp;
  await tap(G, h, 'interact', 82);
  check(low === 1 && m.alive && (act(m) === 'aloft' || act(m) === 'grabbed'), 'even on its last point of life a hold can lift it', [low, act(h), act(m)]);
}
{
  const h = await fresh(), m = foe(); const n = casts.length;
  G.hold(h, 's2'); h.bot.input._p = {}; await G.step(20); G.hold(h, 's2', false);
  check(casts.length === n && !h.cds.hook && !h.act && !X.useSlot(h, 2, true), 'a repeated key or the touch assist never casts it');
  target(h, 0, 110); await go(h); check(casts.length === n && !h.cds.hook && m.hp === m.maxHp, 'aimed at nothing it costs nothing and never turns to a different foe');
  target(h, 89); await tap(G, h, 's2'); G.put(m, x + 500, y); const other = foe();
  await G.step(150); check(!other.act && other.hp === other.maxHp && casts.length === n + 1, 'one that steps out of range is not exchanged for what stood behind it');
}
{
  const h = await fresh(), m = foe(), L = G.L, cells = [0, 1, -1].map(j => ({ cx: Math.floor(x / 16) + 3, cy: Math.floor(y / 16) + j, wall: 1 }));
  X.hands.changeFloor(L, cells, { force: true }); await G.step(2);
  check(!mark(h).includes(m) && !X.useSlot(h, 2), 'a wall across his aim lets nothing through');
  X.hands.changeFloor(L, cells.map(c => ({ ...c, wall: 0 })), { force: true }); await G.step(2);
  check(mark(h)[0] === m, 'the opening reads both ways');
  await tap(G, h, 's2'); X.hands.changeFloor(L, cells, { force: true }); await G.step(100);
  check(!m.act && dist(m) > 80 && m.hp === m.maxHp, 'a gate shut during the flight turns it into a miss');
  X.hands.changeFloor(L, cells.map(c => ({ ...c, wall: 0 })), { force: true });
}
for (const id of who) {
  const h = await fresh(id), m = foe(), pack = [foe(2, 31, 'husk'), foe(-34, 0, 'husk'), foe(0, -34, 'husk')], seen = new Set(), hit = [];
  G.hear('hit', e => { if (e.hit?.skill === 'hook' && pack.includes(e.tgt)) hit.push(e.tgt); });
  G.hold(h, 's2'); const n = await wait(h, 'swing'); h.bot.input._p = {};
  await G.step(50, () => { seen.add(Math.sign(m.y - y) + ':' + Math.sign(m.x - x)); });
  target(h, 0, -100); G.hold(h, 's2', false); const t = await G.until(() => act(m) === 'hurled');
  check(n > 0 && t > 0 && seen.size >= 3 && m.vy < -100 && Math.abs(m.vx) < 2, id + ' swings it round and throws where he looked as he let go', [n, t, seen.size, m.vx, m.vy]);
  check(pack.every(q => q.hp < q.maxHp) && hit.length === 3 && new Set(hit).size === 3, 'everybody in the sweep takes one blow each', [hit.length, pack.map(q => q.hp)]);
  await G.step(200); check(!h.act && (!m.act || !m.act.by), 'the body is free of his hand at the end');
}
{
  const h = await fresh('dan'), m = foe(); G.hold(h, 's2'); await G.step(90); h.bot.input._p = {}; await G.step(480);
  check(!h.act && !m.act?.by && casts.filter(q => q === h).length === 1, 'a key forgotten down lets go and cannot begin a second cast', [act(h), act(m), casts.filter(q => q === h).length]);
}
{
  const h = await fresh('codex', 'twine'), a = foe(), b = foe(80, -34, 'husk'), c = foe(74, 36, 'knight');
  await tap(G, h, 's2'); let lines = 0, nearest = Infinity, letGo = 0;
  await G.step(163, () => { if (h.rigState?.silkLine?.length === 8) lines++; if (b.act?.by === h && a.act?.by === h) nearest = Math.min(nearest, dist(a, b)); if (a.act?.name === 'reeling' && b.act?.name === 'reeling') letGo++; });
  check(lines >= 20 && nearest < 8 && letGo > 15 && dist(a) < 29 && dist(b) < 29 && dist(c) > 65, 'Twin Barbs takes two, they meet aloft and part at his boots', [lines, nearest, letGo, [a, b, c].map(q => [dist(q), act(q)])]);
}
{
  const h = await fresh('wanderer', 'tether'), m = foe();
  await tap(G, h, 's2'); const came = await G.until(() => act(m) === 'trailing'), x0 = m.x;
  G.push(h, -1, 0); await G.step(106); G.push(h, 0, 0);
  const followed = x0 - m.x, nearIt = dist(h, m); let cameOff = await G.until(() => act(m) !== 'trailing');
  check(came > 0 && followed > 34 && nearIt < 25 && near((106 + cameOff) / 120, 3, .04) && !m.act?.by, 'the Leash follows a moving hero for three seconds, right to the beat the line goes slack', [came, followed, nearIt, cameOff, act(m)]);
}
{
  const h = await fresh(), m = foe(89, 0, 'bulwark'); await go(h);
  const t = G.L.things.find(t => t.kind === 'SHD_shield');
  check(t && t.use && m.SHD_off && dist(m) > 70 && !h.SHD_on, 'the Bulwark is stripped, and the real shield lies there for anybody', [m.SHD_off, !!t, !!t?.use, act(m)]);
}
for (const id of who) {
  const h = await fresh(id), m = foe(89, 0, 'brute'); const before = [m.x, m.y]; let high = 0;
  await tap(G, h, 's2'); await G.step(145, () => { high = Math.max(high, h.z); });
  check(high > 13 && dist(h, m) < 24 && dist(h) > 65 && m.hp < m.maxHp && near(m.x, before[0], 3), id + ' goes to a Brute and kicks it', [dist(h, m), m.hp, high]);
  const a = await fresh(id), b = foe(89, 0, 'brute'); H.dazed(b, 5); await tap(G, a, 's2');
  let low = 0, hands = 0, worst = 0;
  const mounted = await G.until(() => {
    const r = a.rigState; low = Math.min(low, a.z);
    if (act(a) === 'HLD_rides' && r.handL === 1 && r.hang) { hands++; worst = Math.max(worst, Math.abs(a.rig.hand('L')[2] - r.handLZ)); }
    return !!a.act?.pair && a.act.pair.E0.phase === 'on';
  }, 285);
  check(mounted > 0 && act(b) === 'ridden' && low >= -.01 && hands > 0 && worst < 3.5, 'a spent one takes him onto its back, feet above the ground and a hand on its neck', [mounted, act(b), low, hands, worst]);
}
{
  const h = await fresh(), giant = foe(89, 0, 'knight'); giant.elite = 1; await go(h);
  check(dist(h, giant) < 26 && dist(h) > 58 && !giant.act?.by, 'an elite of ordinary size has the weight of a giant');
}
for (const mode of ['held', 'rapid', 'dodge', 'hit', 'death']) {
  const h = await fresh(), m = foe();
  await tap(G, h, 's2'); const n = await wait(h, 'tug');
  if (mode === 'held') G.hold(h, 's0');
  if (mode === 'dodge') await tap(G, h, 'dodge');
  if (mode === 'hit') X.dealDamage(h, { src: m, amount: 6, el: 'phys', kb: 0, var: 0 });
  if (mode === 'death') X.party.kill(0);
  await G.step(130, i => { if (mode === 'rapid' && i % 15 === 0) G.press(h, 's0'); });
  check(n >= 0 && act(h) !== 'HK_cast' && !m.act?.by && X.botWalkable(G.L, m.x, m.y) && (mode !== 'death' || h.dead), 'nothing left hanging after ' + mode, [n, act(h), act(m), m.z, h.dead]);
}
done();
