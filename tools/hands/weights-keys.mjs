// The loose end of the Mother's silk. A single E under the prompt must take both hands off an attack, even if its next stroke is already waiting.
import { game, player, check, done } from './lib.mjs';

for (const who of ['dan', 'wanderer', 'codex']) {
  const G = await game({ depth: 10, keep: true, draw: 0, search: '?character=' + who }), { ED, X, h } = G, use = player(G, h);
  const key = (code, down = true) => G.page.key(down ? 'keydown' : 'keyup', code);
  async function ready(again) {
    if (again) {
      const old = G.L; h.visits[10] = 0; X.game.go('level', { depth: 10 }, { fade: 0 });
      await G.until(() => G.L !== old); await G.step(3);
    }
    ED.foes = [ED.boss]; h.slotQ = null; h.cds = {}; h.dodgeT = 0; h.combos = undefined;
    const t = G.L.HVY_silk; G.put(h, t.x, t.y + 10, -Math.PI / 2); return t;
  }
  for (const taps of [false, true]) {
    const t = await ready(taps); let press = -1, took = -1, queued, swing;
    await G.step(300, i => {
      if (!i || (taps && i % 15 === 0 && press < 0)) key('KeyJ');
      if (taps && i % 15 === 3) key('KeyJ', false);
      if (press < 0 && i >= 20 && h.HND_u === t.use) { press = i; swing = h.act?.skill; queued = h.slotQ?.i; use(true); }
      if (took < 0 && h.act?.atUse === t.use) took = i;
      if (!ED.boss.dormant) return false;
    });
    use(false); key('KeyJ', false);
    check(swing && (!taps || queued === 0) && press >= 20 && took === press + 1 && t.st === 2 && ED.boss.act?.name === 'spent',
      who + (taps ? ' tapping eight times a second' : ' holding the attack') + ' takes the silk on the first press and brings her down', [swing, queued, press, took, t.k, t.st, ED.boss.act?.name]);
    await G.step(6);
  }
  if (who !== 'dan') continue;
  for (const code of ['KeyJ', 'Space']) {
    const t = await ready(true), m = G.foe('husk', t.x + 48, t.y + 10);
    await G.step(4); check(h.HND_u !== t.use && ED.boss.dormant, 'no offer in an actual fight');
    ED.foes.splice(ED.foes.indexOf(m), 1); await G.until(() => h.HND_u === t.use, 10); use(true); await G.step(48);
    const pulling = h.act?.atUse === t.use && t.k > .2; key(code); await G.step(4); key(code, false); use(false);
    check(pulling && !ED.boss.dormant && t.st !== 2 && h.act?.atUse !== t.use && (code === 'KeyJ' ? h.act?.skill : h.dodgeT > 0 || h.dodges < h.maxDodge),
      'a fresh ' + (code === 'KeyJ' ? 'attack' : 'roll') + ' lets the thread go', [pulling, t.k, t.st, h.act?.name, h.dodgeT, ED.boss.dormant]);
    await G.step(6);
  }
}
done();
