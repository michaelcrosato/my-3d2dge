// The new stars in a fight, through the actual grab, guard, dodge, climb, rune and lid. A star gives only its owner anything.
import { game, tap, check, done } from './lib.mjs';
const G = await game({ draw: 0 }), { X, ED } = G, W = G.page.window, T = X.UI.panels.tree.api, [x, y] = G.open(5), hp = m => m.maxHp - m.hp;
const hits = [], events = [];
G.hear('hit', e => { if (e.hit.proc) hits.push(e); });
for (const what of ['finished', 'parried', 'mounted', 'vaulted', 'perfectDodge', 'crashed', 'opened']) G.hear(what, e => events.push([what, e]));
const count = what => events.filter(q => q[0] === what).length;
function buy(g, h, ...ids) {
  const { UI } = g.X, a = UI.panels.tree.api; UI.who = h; h.pts.passive = 30;
  for (const id of ids) a.buy(id);
  UI.who = null;
}
let h;
const reset = async (id, ...stars) => {
  G.clear(); ED.hero = ED.heroes[0] = h = X.newHero(id); G.hand(h); buy(G, h, ...stars); G.put(h, x, y, 0); h.bot.input.aimAt = [x + 100, y]; h.inv = 0;
  await G.step(26); hits.length = events.length = 0;
};
const foe = (dx, dy, life = 1, kind = 'husk') => { const m = G.foe(kind, x + dx, y + dy); m.hp *= life; m.facing = Math.PI; return m; };
const blow = m => X.dealDamage(h, { src: m, amount: 10, el: 'phys', kb: 80, var: 0, crit: false, ang: Math.PI });
const wall = (type, n) => G.find((px, py, i, j) => [-1, 0, 1].every(d => G.L.map.cell(i + 1, j + d) === type &&
  Array.from({ length: n }, (_, k) => X.botWalkable(G.L, px - 16 * k, py + d * 16)).every(Boolean)));
if (!check(T.N.ks_stormwing, 'the new stars can be bought before going down')) done();

for (const id of ['wanderer', 'codex', 'dan']) {
  await reset(id, 'ks_redhand'); h.ember = 0; h.stats.emberRegen = 0;
  const a = foe(20, 0, .1), b = foe(36, 14, .5), c = foe(30, -22, .5), elite = foe(0, 16, .4);
  elite.elite = 1; a.reelT = X.game.time + 9; await G.step(5); await tap(G, h); await G.until(() => count('finished') && !h.act && !a.alive, 310); await G.step(3);
  const ready = [b, c].filter(m => m.act?.name === 'reeling');
  check(count('finished') === 1 && !a.alive && h.ember === X.TUNE.gripEmber && ready.length === 1 && !elite.reelT, id + ' finishes one, recovers Ember and drops just one common foe to its knees', [events.map(q => q[0]), h.ember, ready.length, elite.reelT]);
  if (ready.length) {
    const away = q => Math.round(Math.hypot(q.x - h.x, q.y - h.y)), waiting = await G.until(() => h.exeCur?.m === ready[0] && !(X.game.hitstop > 0), 48);
    await tap(G, h); await G.until(() => count('finished') === 2, 300);
    check(count('finished') === 2 && waiting >= 0, id + ' can finish that one with the next tap', [waiting, h.act?.name, away(ready[0]), events.map(([k, e]) => e.how || k)]);
  }

  await reset(id, 'nt_crossguard'); W.__edArts.learn(h, 'guard'); h.slots[2] = 'guard'; const guard = foe(20, 0);
  G.hold(h, 's2'); await G.step(1); h.bot.input._p = {}; await G.step(9); blow(guard);
  check(count('parried') === 1 && guard.st.vuln?.src === h, id + ' turns the blow and exposes its attacker', count('parried'));

  await reset(id, 'nt_bonebreaker'); const flying = foe(20, 0, .1), pin = foe(64, 0); flying.reelT = X.game.time + 9;
  h.bot.input.aimSource = 'bot'; h.bot.input.aimAt = [pin.x, pin.y];
  await G.step(6); await tap(G, h, 'interact', 112); await G.until(() => pin.st.bleed, 200);
  check(events.some(([k, e]) => k === 'crashed' && e.who === pin) && pin.st.bleed?.src === h && !flying.st.bleed, id + ' hurls a foe through the next one and only the latter bleeds', events.map(([k, e]) => [e.into || k, e.x - x, e.y - y]));

  await reset(id, 'ks_stormwing', 'nt_spurs'); const brute = foe(22, 0, 1, 'brute'); W.__edHold.dazed(brute, 9); await G.step(8); await tap(G, h); await G.until(() => count('mounted') || brute.st.bleed, 180);
  check(count('mounted') === 1 && brute.st.bleed?.src === h, id + ' plants the spurs only as the climb lands', [count('mounted'), hp(brute)]);
  const cut = hp(brute); await G.step(12); check(hp(brute) > cut, 'and the mount bleeds before the first stab', hp(brute));

  await reset(id, 'ks_stormwing'); const near = foe(18, 0), next = foe(50, 0), last = foe(72, 7), asleep = foe(0, 20); asleep.dormant = true;
  await G.step(6); await tap(G, h, 'dodge'); await G.step(6); blow(near);
  check(count('perfectDodge') === 1 && h.st.haste?.src === h && [near, next, last].every(m => hp(m) > 0) && !hp(asleep) && hits.length === 3 && hits.every(e => e.src === h && e.hit.el === 'storm'), id + ' dodges through a blow, gains Haste and strikes three awake enemies once each', [count('perfectDodge'), hits.length, [near, next, last, asleep].map(hp)]);
  await reset(id, 'ks_stormwing'); const [lx, ly] = wall(3, 3); G.put(h, lx - 8, ly, 0); const m = G.foe('husk', lx - 30, ly); h.bot.input.aimAt = [lx + 100, ly]; h.dodges = 1; h.dodgeRe = 9;
  await G.step(4); G.push(h, 1, 0); await tap(G, h, 'dodge'); await G.step(10); blow(m); await G.until(() => count('vaulted'), 100);
  check(count('vaulted') === 1 && count('perfectDodge') === 1 && hits.length === 1 && h.dodges === 1, id + ' regains a dodge on clearing the wall, only one bolt for a vault that was also perfect', [events.map(q => q[0]), hits.length, h.dodges]);

  await reset(id, 'ks_giltedge', 'nt_hiddenflask'); h.potions = 0; const chest = W.__edTreasure.put(x + 16, y, 'plain', Math.PI);
  await G.step(6); await tap(G, h); const left = foe(-26, -25), right = foe(51, 18);
  await G.until(() => count('opened'), 80); const flasks = h.potions; await G.step(85);
  check(count('opened') === 1 && chest.st === 1 && flasks === 1 && hp(left) && hp(right) && hits.length === 2 && hits.every(e => e.src === h && e.hit.el === 'phys'), id + ' kicks a lid, gets a flask, and a shard reaches each foe without smashing the chest', [count('opened'), chest.st, flasks, hits.length, hp(left), hp(right)]);
}
{
  await reset('wanderer', 'ks_giltedge'); const [wx, wy] = wall(1, 5); G.put(h, wx - 55, wy, 0);
  const m = G.foe('husk', wx - 18, wy), mark = G.foe('husk', wx - 40, wy + 14);
  await G.step(4); W.__edFoe.flingFoe(m, { by: h, ang: 0, speed: 250, up: 60 }); await G.until(() => count('crashed'), 70); await G.step(40);
  check(events.some(([k, e]) => k === 'crashed' && e.into === 'wall') && ED.drops.some(d => d.kind === 'gold') && hp(mark), 'a body hitting a wall shakes loose gold and the wall shoots back', [events.map(([k, e]) => [k, e.into]), hp(mark), ED.drops.map(d => d.kind)]);
  const n = ED.drops.length; X.BUS.emit('crashed', { h, m, by: h, into: 'wall', x: m.x, y: m.y });
  check(ED.drops.length === n, 'the same foe never pays a second toll');
}
{
  const R = await game({ depth: 2, keep: true, draw: 0 }), b = R.h, w = R.L.mkaWards[0]; R.ED.foes.length = 0;
  buy(R, b, 'nt_deepspark'); b.ember = 0; b.stats.emberRegen = 0;
  for (const dy of [-15, 0, 15]) R.foe('husk', w.x + 15, w.y + dy);
  let was; R.put(b, w.x - 12, w.y, 0); await R.step(10); await tap(R, b); await R.until(() => { if (w.spent) return true; was = b.ember; }, 110);
  check(w.spent && Math.round(b.ember - was) === R.X.TUNE.deepEmber, 'driving a blade into a rune returns the set amount of Ember once', [w.spent, b.ember, was]);
}
done();
