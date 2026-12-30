// The Gallery's Moves, by address. A request for a move proves little: the wrong partner or the wrong ground
// silently gives him another. Listen for what really lands, on the body that took it.
import { game, check, done } from './lib.mjs';

for (const [who, view] of [['wanderer', 'iso'], ['codex', 'topdown'], ['dan', 'side']]) {
  const G = await game({ at: 'gallery/moves/finish-wall', search: '?character=' + who + '&view=' + view, keep: true, draw: 0 });
  const { X, ED, h } = G, { GAL, REG } = X, missing = [], seen = [], paid = [], wrong = [];
  const take = (id, t) => {
    X.galOpen('moves', id);
    if (!GAL.i) { missing.push(id); return; }
    X.galReset();
    const m = GAL.mon, keg = G.L.things.find(q => q.kind === 'keg'), kills = [], hits = [];
    G.hear('execute', e => { if (e.m === m && e.h === h) hits.push(e.how); });
    G.hear('kill', e => { if (e.tgt === m) kills.push(e); });
    return G.step(420, () => {
      if (h.act?.x?.m === m && h.act.x.long && h.act.x.A.beat === 'strike') {
        if (!t.land) t.land = h.act.x;
      }
      if (GAL.t > .5 && (!h.act && m && !m.alive && (keg ? keg.dead : true)) || GAL.t > 3.3) return false;
    }).then(() => {
      seen.push(t.how);
      if (!m || m.alive || kills.length !== 1 || !t.land || hits.join() !== t.how) wrong.push([who, id, m?.kind, hits, kills.length, !!t.land]);
      if (t.how === 'works' && keg?.dead || t.how === 'heads' && t.land?.all.length === 2 && t.land.all.every(q => !q.alive) ||
          t.how === 'edge' && (m.gone || m.falling || !ED.foes.includes(m)) || t.how === 'wall' && t.land?.o.wall > 0) paid.push(t.how);
    });
  };
  const can = f => !f.boss && (!f.who || f.who.includes(who)) && !f.not?.includes(who) &&
    !(who === 'codex' && ['pierce', 'cut', 'over'].includes(f.id)) && !(who === 'dan' && f.id === 'over');
  const want = Object.values(REG.finishers).filter(can);
  for (const f of want) await take(f.id === 'silent' ? 'takedown' : 'finish-' + f.id.replaceAll('_', '-'), { how: f.id });
  check(GAL.reel === 4 && seen.length === want.length && h.character === who && !wrong.length, who + ' really gives every finisher available with this weapon, once and in full', { missing, wrong });
  check(['heads', 'wall', 'works', 'edge'].every(id => paid.includes(id)), who + ' uses the second foe, wall, keg and pit', paid);
}
done();
