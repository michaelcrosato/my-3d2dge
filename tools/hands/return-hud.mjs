// A steep view puts the health bar of a horizontal husk between the two palms (41b-return.js). Measure the actual overlay in each view of a split.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 5, heroes: 2, draw: 0, size: [1280, 720] }), { X, ED, E } = G, [x, y] = G.open(8);
X.chooseView('topdown'); X.party.split(true); await G.step(40); G.clear();
const h = ED.hero = ED.heroes[0] = X.newHero('codex'), f = ED.heroes[1], I = G.hand(h);
G.put(h, x, y, 0); G.put(f, x - 18, y + 24, 0); G.hand(f); I.lastDevice = 'touch'; I.aimAt = [x + 96, y];
X.equip(h, X.makeItem({ unique: 'homeward', ilvl: 7 })); X.UI.hideHud = false; X.UI.cardT = 0; X.game.cam.snap = true;
const m = G.foe('husk', x + 22, y, { hp: 100 }); m.hp = 10; m.reelT = X.game.time + 9;
await G.step(10); G.hold(h, 'interact'); await G.step(1); I._p = {}; await G.until(() => h.act?.part === 'up', 130);
const named = () => X.UI.promptVerb && X.UI.prompt?.includes(X.UI.promptVerb.toUpperCase()) && !X.UI.prompt.includes('{key:interact}');
await G.step(2); check(named(), 'the first lift names the button under the finger', X.UI.prompt);
const px = E.px, r = X.game.r, was = px.rect, owner = [], other = [];
px.rect = (g, a, b, w, k, col, ...args) => {
  if (col === '#3a1a26' && w === 16 && k === 2 && r.viewport) {
    const V = E.charView(r.view), hand = side => V.p(...h.rig.worldOffset(h.rig.J['hand' + side]))[1] + r.w(h.x, h.y, 0)[1];
    const base = r.w(m.x, m.y, (Math.max(m.z, m.rig.head()[2]) + 5) * V.bz / r.view.bz + 4)[1];
    if (r.viewport.i) other.push(Math.abs(b - base));
    else owner.push(Math.min(hand('L'), hand('R')) - b);
  }
  return was(g, a, b, w, k, col, ...args);
};
try {
  X.game.advance(0, { draw: true });
  check(owner.length && owner[0] > 6, 'the first lift keeps the bar clear too', owner);
  G.hold(h, 'interact', false); await G.until(() => h.act?.RTN?.caught, 180); await G.step(6);
  for (let i = 0; i < 6; i++) {
    X.game.advance(0, { draw: true });
    if (i === 1) G.hold(h, 'interact');
    if (i === 3) G.hold(h, 'interact', false);
    await G.step(2);
    check(!X.party.promptOf(f) && named() && X.UI.promptVerb === (I.down('interact') ? 'Hurl' : 'Aim'), 'the button belongs to the hand catching the husk', [I.down('interact'), X.UI.promptVerb, X.UI.prompt, X.party.promptOf(f)]);
  }
} finally { px.rect = was; }
check(owner.length >= 5 && Math.min(...owner) > 6, 'the thrower can see both palms below the bar', owner);
check(other.length >= 5 && Math.max(...other) < .01, 'the other half retains the normal bar for that same foe', other);
done();
