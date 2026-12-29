// Every deep trigger in 41a-hand-powers.js. With two wearing the same inscription only the hand that did it is
// paid, at the event's own place. Also the old single-hero fallback, passive credit, a lid opened by a proc,
// a bolt that outlived its maker, and the wall run over a chasm. The six named powers are played in hand-powers.
import { game, check, near, tap, done } from './lib.mjs';
const G = await game({ depth: 1, heroes: 2, draw: 0 }), { X, ED, page } = G, W = page.window, H = W.__edHands, F = W.__edFoe;
const [h, q] = G.hs, [x, y] = G.open(5), foe = G.foe('husk', x + 28, y), box = { x: x - 16, y: y + 13 };
G.put(h, x, y, 0); G.put(q, x, y - 27, 0); await G.step(8);
function wear(who, slot, power) {
  const it = X.makeItem({ slot, ilvl: 22, rarity: 0 }); it.power = power; it.rarity = 3; X.equip(who, it, slot); who.bag.length = 0;
}
const words = {
  finished: ['weapon', by => ({ m: foe, by, kind: 'finish', how: 'wall' })],
  hurled: ['gloves', by => ({ m: foe, by, ang: .7 })],
  crashed: ['legs', by => ({ m: foe, by, into: 'wall', ang: .7, x: x + 41, y })],
  parried: ['ring', by => ({ by, m: foe, what: 'blow', el: 'fire', ang: .4 })],
  vaulted: ['boots', h => ({ h, how: 'kick', ang: .9 })],
  opened: ['amulet', by => ({ by, what: 'gate', how: 'key', thing: box })],
  mounted: ['cloak', h => ({ h, on: foe })]
};
if (!check(Object.keys(words).every(k => Object.hasOwn(H.EVENTS, k)), 'the bus declares all seven moments')) done();
const shots = () => ED.fx.filter(f => f.hit?.cx);
for (const [ev, [slot, make]] of Object.entries(words)) {
  const id = 'cx.' + ev + '.nova.storm.3'; wear(h, slot, id); wear(q, slot, id);
  const p = X.REG.powers[id];
  check(p?.hands && p.composed && p.rank === 3 && p.name && p.desc && !/[{}]/.test(p.desc), ev + ' reads back by id when worn');
  for (const who of [q, h]) {
    ED.fx.length = 0; const e = H.event(ev, make(who)), at = ev === 'parried' ? who : e, [f] = shots();
    check(e.h === who && shots().length === 1 && f.src === who && f.hit.src === who && f.hit.proc && f.el === 'storm' && near(f.x, at.x) && near(f.y, at.y),
      ev + ' belongs to seat ' + (who === h ? 1 : 2) + ' at the right place', [shots().length, f?.x, f?.y, at.x, at.y]);
  }
}
ED.fx.length = 0;
H.event('opened', { what: 'gate', how: 'plate', thing: box });
H.event('crashed', { thing: box, into: 'floor' });
H.event('hurled', { m: foe, by: foe });
H.event('parried', { h, by: foe, what: 'blow' });
check(!shots().length, 'a door on a plate, fallen scenery, a Brute’s throw and a hero parried belong to neither seat', shots().length);
H.event('parried', { h: q, by: q, what: 'bolt', el: 'frost', ang: 0 });
check(shots().length === 1 && shots()[0].src === q, 'a bolt can outlive its maker and be parried');
ED.fx.length = 0;
for (const [flag, value] of [['staged', {}], ['round', {}], ['net', 'client']]) {
  const was = ED[flag]; ED[flag] = value;
  try { for (const [ev, [, make]] of Object.entries(words)) H.event(ev, make(q)); } finally { ED[flag] = was; }
  check(!shots().length, flag + ' cannot wake worn hands powers');
}
X.party.remove(1); ED.fx.length = 0;
H.event('opened', { thing: box, what: 'gate', how: 'deed', by: null }); H.event('crashed', { m: foe, into: 'floor', by: null });
check(!shots().length, 'no fallback to the lone player for an opening or a crash');
{
  // A real passive flight: the damage is still credited to him. The two new triggers require his actual throw.
  const M = G.L.map, cx = Math.floor(x / 16) + 3, cy = Math.floor(y / 16), v = G.foe('husk', x + 12, y);
  M.set(cx, cy, 1); const crashes = []; G.hear('crashed', e => { if (e.m === v) crashes.push(e); });
  F.flingFoe(v, { ang: 0, speed: 240, up: 42 }); await G.step(34); M.set(cx, cy, 0);
  check(crashes.some(e => e.indirect && e.into === 'wall' && e.by === h) && v.hp < v.maxHp && v.hitBy === h && !shots().length, 'no gear trigger for a wall crash credited to the player by default', [crashes.map(e => [e.indirect, e.into]), v.hp, shots().length]);
}
{
  G.clear(); wear(h, 'ring', 'frostlock'); const t = W.__edTreasure.put(x + 19, y), m = G.foe('husk', x + 54, y); await G.step(4);
  const f = X.FX.nova({ team: 'hero', src: h, x: t.x, y: t.y, r0: 4, r1: 8, dur: .2, el: 'fire', hit: X.heroHit(h, 1, { extra: { proc: true, cx: true } }) });
  await G.step(4);
  check(t.st && !m.st.freeze && shots().length === 1 && shots()[0] === f, 'a chest opened by a power gives treasure but sets off no second power', [t.st, shots().length, m.st.freeze?.t]);
}
{
  // First, an actual wall kick. Bars on the same level do not arm it.
  const was = G.L; h.visits = { 13: 0 }; X.game.go('level', { depth: 13 }, { fade: 0 }); await G.until(() => G.L !== was, 60); await G.step(8);
  ED.foes.length = ED.drops.length = ED.fx.length = 0; const rows = G.L.WYS, out = [];
  wear(h, 'boots', 'wingshear'); const air = [];
  G.hear('vaulted', e => out.push([e, h.act?.beat]));
  G.hear('hit', e => { if (e.src === h && e.hit.cx && e.hit.stun) air.push([h.act?.beat, h.z, e.tgt]); });
  for (const kind of ['bars', 'wall']) {
    const v = rows.find(r => r.kind === kind).ends[0]; G.hand(h); G.put(h, v.from.x, v.from.y, v.a); h.bot.input.aimAt = [v.to.x, v.to.y]; h.inv = 9;
    const m = kind === 'wall' && G.foe('husk', v.to.x, v.to.y); await G.step(8); await tap(G, h); const act = h.act?.name; await G.until(() => !h.act, 420);
    if (m) check(air.length === 1 && air[0][0] === 'off' && air[0][1] > 0 && air[0][2] === m, 'the actual kick in the air carries the sweep', air.map(a => a.slice(0, 2)));
    check(act === (kind === 'wall' ? 'WYS_wall' : 'WYS_bars') && (kind === 'bars' ? out.length === 0 : out.length === 1 && out[0][0].how === 'kick' && out[0][1] === 'off' && near(out[0][0].ang, v.a)), kind === 'bars' ? 'the bars never report a kick' : 'the wall reports the kick off the last step', [act, out.length]);
  }
}
check(!page.logs.some(r => /handsEvent/.test(r[1])), 'no malformed event');
done();
