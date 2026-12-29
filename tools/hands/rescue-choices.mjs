// Same barracks, same party, two answers. Also one press in a fight, a grip lost, a rescue waiting when he comes back through a portal.
import { game, check, done, tap, player } from './lib.mjs';
const at = async (d, options = {}) => {
  const G = await game({ depth: d, keep: true, draw: 0, ...options }), { L, ED, h } = G, s = L.RSC;
  if (!check(!!s, 'a real rescue at ' + d)) done();
  const S = G.page.window.__edRescue, p = S.stand(s);
  ED.foes = s.camp ? ED.foes.filter(m => s.camp.all.includes(m)) : [];
  for (const q of G.hs) { G.put(q, ...p, s.a); q.inv = 99; }
  await G.step(16); return { G, L, ED, h, s, S, p };
};
for (const quiet of [false, true]) {
  const { G, ED, h, s, L } = await at(8, { heroes: 2 }), b = G.hs[1];
  const sleepers = ED.foes.filter(m => m.RST?.as === 'sleeps');
  const asleep = () => sleepers.filter(m => m.act?.name === 'rests' && !m.ai.aware).length;
  if (!check(s.kind === 'camp' && sleepers.length >= 6 && asleep() === sleepers.length, 'the aisle is still quiet')) continue;
  const freed = []; G.hear('freed', e => { if (e.thing === s.person) freed.push(e.by); });
  const key = player(G, h), pad = player(G, b);
  key(true); pad(true); await G.step(1);
  check([h, b].filter(q => q.act?.toUse === s.use).length === 1, 'two players press at once and only one takes the knot');
  if (quiet) await G.until(() => s.done, 300);
  key(false); pad(false); await G.until(() => s.done, 300); await G.step(30);
  check(s.done && L.DLV?.owner === h && freed.length === 1 && freed[0] === h, 'the first press frees one person, once', [s.done, freed.length]);
  check(quiet ? asleep() === sleepers.length : asleep() === 0, quiet ? 'holding lets them sleep on' : 'a quick tug wakes the whole pack', [asleep(), sleepers.length, s.camp.st]);
}
{
  const { G, L, s, S, h, p, ED } = await at(11, { search: '?character=dan&view=side', size: [390, 844] });
  const [x, y] = S.at(s, -27);
  const m = G.foe('husk', x, y);
  await G.step(4);
  check(G.X.hands.inFight(h) && G.X.hands.useOf(h) === s.use, 'in a fight the hanging person is still offered');
  await tap(G, h, 'interact', 62); await G.step(2); const z = s.person.z; await G.step(55);
  check(!s.done && !L.DLV && z > s.person.z && s.person.z < 0, 'let go and the lamp lighter catches the edge again', [z, s.person.z]);
  ED.foes.length = 0; h.inv = 99; G.put(h, ...p, s.a); G.hold(h, 'interact'); await G.step(50);
  h.inv = 0; G.X.dealDamage(h, { src: m, team: 'foe', amount: 2, var: 0, crit: false, el: 'phys', kb: 0 }); G.hold(h, 'interact', false); await G.step(60);
  check(!s.done && !L.DLV && !h.act && G.X.hands.useOf(h) === s.use, 'a blow interrupts, without spending the rescue');
  G.put(h, ...G.open(2), 0); G.page.key('keydown', 'KeyT'); await G.step(2); G.page.key('keyup', 'KeyT'); await G.step(130);
  const portal = L.portal; portal.t = 1; G.put(h, portal.x, portal.y, 0);   // no draw loop here to open the oval
  await G.until(() => ED.mode === 'town', 600); await G.step(60);
  const back = ED.L.portal || ED.L.portals?.[0];
  if (check(ED.mode === 'town' && back, 'through the portal')) {
    G.put(h, back.x, back.y, 0); await G.until(() => ED.L === L, 600); await G.step(60); G.hand(h); G.put(h, ...p, s.a); await G.step(4);
    await tap(G, h, 'interact', 180);
    check(ED.L === L && s.done && L.DLV?.id === 6, 'the same hands find the same person and free them after a return');
  }
}
done();
