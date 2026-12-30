// A hand up from either side of the clasp and a passenger who really gets off the ground.
// The second actor is never a seat: no split screen, no saved delver or guest.
import { game, check, done } from './lib.mjs';
const gap = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
for (const [hero, view] of [['wanderer', 'side'], ['codex', 'iso'], ['dan', 'topdown']]) {
  const G = await game({ at: 'gallery/moves/raise-friend', search: '?character=' + hero + '&view=' + view, draw: 0, keep: true });
  const { h, X, ED } = G, { GAL } = X, D = G.page.window.__edDelvers;
  const saved = JSON.stringify(h.deeds);
  for (const id of ['raise-friend', 'take-hand', 'shoulder', 'lead']) {
    X.galOpen('moves', id); if (!check(!!GAL.i, hero + ' can select ' + id)) continue;
    X.galReset();
    const who = ED.L.DLV, states = new Set(); let raised, touch = 0, worst = 0, low = 99, high = 0, first = null, walk = 0, split = false;
    G.hear('heroRaise', e => { raised = e; });
    if (who) {
      // The waiting actor must reach the renderer too, even with the in-world tips suppressed.
      let shown = 0; const draw = who.rig.draw;
      who.rig.draw = function (...args) { shown++; return draw.apply(this, args); };
      await G.step(26); X.game.advance(1 / 60, { draw: true }); who.rig.draw = draw;
      check(shown > 0 && !who.carrier, 'a friend is visible before the first reach');
    }
    await G.step(700, () => {
      split ||= ED.heroes.length !== 1 || !!X.party.PTY.all;
      if (who) {
        states.add(who.phase);
        const c = who.contact;
        if (who.phase === 'walk') { if (!first) first = [h.x, h.y]; walk = Math.max(walk, gap(first, [h.x, h.y])); }
        if (c?.w >= .99) {
          const p = D.hand(h.rig, 'hand' + c.side), q = c.other ? D.hand(who.rig, 'hand' + c.other) : c.at;
          worst = Math.max(worst, gap(p, q)); touch++;
        }
        if (who.phase === 'free' && states.has('down')) return false;
      } else {
        const r = GAL.play?.rescuer, f = GAL.play?.fallen;
        if (!r || !f) return false;
        if (f.rigState?.dragStep > .4) states.add('crawl');
        if (r.act?.name === 'PTY_raise' && r.rigState?.handR >= .99 && f.rigState?.handR >= .99) {
          const p = r.rig.hand('R'); touch++; worst = Math.max(worst, gap(p, f.rig.hand('R'))); low = Math.min(low, p[2]); high = Math.max(high, p[2]);
        }
        if (raised) return false;
      }
    });
    const effect = who ? walk > 28 && states.has('lift') && states.has('down') && who.phase === 'free' && !who.carrier :
      raised?.pulled && (id === 'take-hand' ? raised.h === h : raised.by === h) && high - low > 6 && states.has('crawl');
    check(!split && touch > 24 && worst < .5 && effect, hero + ' keeps hold through ' + id, { touch, worst, high, low, walk, states: [...states], split });
  }
  X.galOpen('poses', 'idle'); X.galReset(); await G.step(3);
  check(!ED.L.DLV && !h.dead && !ED.allies.length && saved === JSON.stringify(h.deeds), 'no companion follows the hero off the stage');
}
done();
