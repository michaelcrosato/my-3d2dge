// A flat view has no ground slope. The stage still needs to leave room for a saved game's
// extra Continue row. Check the actual row under the hero and change the view while here.
import { game, check, done } from './lib.mjs';
for (const who of ['wanderer', 'codex', 'dan']) {
  const G = await game({ at: 'title', search: '?view=side&character=' + who, draw: 0, size: [1280, 720] });
  const { X, ED } = G, g = X.game;
  let first;
  for (const saved of [false, true]) {
    if (saved) X.party.saveHero(ED.titleHero, X.characterSaveKey(who));
    for (const view of saved ? ['iso', 'topdown', 'side'] : ['side']) {
      X.chooseView(view); g.cam.snap = true; await G.step(24); g.advance(0, { draw: true });
      const h = ED.titleHero, top = X.UI.hot[0].y, feet = g.r.w(h.x, h.y, 0)[1], head = feet + G.E.charView(g.view).bz * h.rig.head()[2];
      if (!saved) first = top;
      check(h.character === who && (!saved || top < first) && feet <= top && feet >= top - 6 && head > 28 && head < feet - 12,
        who + ' on stage above the ' + (saved ? 'saved game' : 'new game') + ' menu in ' + view, [h.character, first, head, feet, top]);
    }
  }
}
done();
