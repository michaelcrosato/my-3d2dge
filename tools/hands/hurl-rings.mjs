// A raised husk used to promise every body and keg along a line, even the ones it flew high
// over, and miss a target just inside its landing. Aim, read the marks and actually let go.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 5, draw: 0 }), { X, ED } = G, [x, y] = G.open(7), thr = G.page.window.__edThrow;
for (const who of ['wanderer', 'codex', 'dan']) for (const kind of ['skeleton', 'keg']) {
  G.clear();
  const h = ED.hero = ED.heroes[0] = X.newHero(who), I = G.hand(h), name = who + ' over a ' + kind;
  G.put(h, x - 45, y, 0); I.aimAt = [h.x + 95, h.y];
  const body = G.foe('husk', h.x + 16, y, { hp: 100 }); body.hp = 8; body.reelT = X.game.time + 3;
  const at = d => kind === 'keg' ? G.thing('keg', h.x + d, y) : G.foe(kind, h.x + d, y, { hp: 150 });
  const near = at(45), far = at(123), struck = q => kind === 'keg' ? !!q.dead || q.fuse >= 0 : q.hp < 150;
  await G.step(4); G.hold(h, 'interact'); await G.step(); I._p.interact = false;
  if (!check(await G.until(() => h.act?.part === 'up', 200) >= 0, name + ' has the husk aloft')) continue;
  await G.step(12);
  const snap = () => [h.x, h.y, h.z, h.facing, body.x, body.y, body.z, body.facing, body.hp].join();
  const before = snap(), ring = thr.meets(h, body, h.act.aims()), marks = [...ring.foes, ...ring.things];
  check(before === snap() && !struck(near) && !struck(far), name + ' preview leaves the bodies still');
  G.hold(h, 'interact', false); await G.step(158);
  check(!marks.includes(near) && !struck(near) && marks.includes(far) && struck(far),
    name + ' marks only the far one, caught by the landing', [marks.includes(near), struck(near), marks.includes(far), struck(far)]);
}
done();
