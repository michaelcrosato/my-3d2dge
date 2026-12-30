// An attack queued before the grab used to throw the body on its very first step aloft.
// Press the attack at 8 Hz, swap to use, then either release it or press a new skill (23b-throw.js).
import { game, player, check, done } from './lib.mjs';

for (const hero of ['wanderer', 'codex', 'dan']) {
  const G = await game({ depth: 1, draw: 0, search: '?character=' + hero }), { h, X } = G, [x, y] = G.open(), use = player(G, h);
  const attack = on => G.page.key(on ? 'keydown' : 'keyup', 'KeyJ');
  for (const fresh of [false, true]) {
    G.clear(); G.put(h, x - 38, y, 0); h.slotQ = null; h.cds = {}; h.combos = undefined; h.st = {};
    const m = G.foe('husk', h.x + (hero === 'codex' ? 88 : 20), y, { hp: 100 }); m.hp = 2; m.facing = Math.PI;
    X.dealDamage(m, { src: h, amount: 1, el: 'phys', var: 0, crit: false, kb: 23, ang: 0, tags: ['melee'] });
    let thrown = 0, high = 0;
    G.hear('hurled', e => { if (e.by === h && e.m === m) thrown++; });
    await G.until(() => h.exeCur?.m === m, 16);
    attack(true);
    await G.step(35, i => { if (i % 15 === 7) attack(false); if (i % 15 === 14) attack(true); });
    attack(false); const queued = h.slotQ?.i === 0, offered = h.exeCur?.m === m;
    use(true); await G.step(138, () => { if (h.act?.part === 'up' && m.act?.name === 'aloft') high++; });
    check(offered && queued && high > 40 && !thrown && h.act?.part === 'up' && m.alive,
      hero + ' keeps it overhead despite the attack waiting before the grab', [offered, queued, high, thrown, h.act?.part]);
    const before = thrown;
    if (fresh) { attack(true); await G.step(6); attack(false); } else use(false);
    await G.step(170);
    check(!before && thrown === 1 && !m.alive, hero + ' throws once on ' + (fresh ? 'a new attack press with use still held' : 'release'), [thrown, m.alive]);
    use(false); await G.step(25);
  }
}
done();
