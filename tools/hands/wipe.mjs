// The death panel has already stopped the old world. A Wyrm's fire due on the next step used to strike both
// heroes as they accepted a return and burn them in town. A retry must leave the old fight behind it too.
import { game, player, check, done } from './lib.mjs';

for (const [at, heroes, retry, coins, search] of [['depth-15', 2, false, 95, ''], ['depth-15', 1, true, 100, '?moves=off'], ['proving', 2, true, 1, '']]) {
  const G = await game({ at, heroes, search, keep: true, draw: 0 }), { X, ED, hs, L } = G, Y = X.party, boss = ED.boss;
  G.clear(); hs.forEach(q => player(G, q)); if (heroes > 1) Y.split(true); await G.step(210);
  const from = boss || G.foe('husk', hs[0].x + 60, hs[0].y), to = !retry ? 'town' : at === 'proving' ? 'proving' : 'level';
  const label = at + ' to ' + to + search, gold = hs.map((q, i) => q.gold = coins + i * 18);
  if (heroes > 1) {
    const [a, b] = hs;
    G.put(b, a.x + 12, a.y); for (let i = 0; i < 3; i++) X.REG.statuses.chill.apply(b, 3); await G.step(4);
    Y.kill(1);
    if (!retry) {
      await G.until(() => /Raise/.test(Y.promptOf(a)), 120);
      G.page.key('keydown', 'KeyE'); await G.step(42);
      check(a.act?.atUse?.raise && b.dead, 'the last hero falls while raising the other');
    }
  }
  Y.kill(0); G.page.key('keyup', 'KeyE');
  if (!check(await G.until(() => X.UI.isOpen('death'), 900) >= 0, label + ' opens the report')) continue;
  const entered = []; X.game.hook('enter', name => entered.push(name));
  const key = async k => { G.page.key('keydown', k); await G.step(1); G.page.key('keyup', k); await G.step(1); };
  if (retry && heroes > 1) await key('ArrowRight');
  for (const q of hs) X.FX.area({ team: 'foe', src: from, x: q.x, y: q.y, r: 9, el: 'fire', dur: 2, tick: .5, hit: { amount: 20, kb: 0, statusChance: 1 } });
  let hits = 0, thaws = 0;
  X.BUS.on('hurt', e => { if (hs.includes(e.tgt)) hits++; }, 'global');
  X.BUS.on('step', () => { if (hs.some(q => q.rigState.thrownOpen)) thaws++; }, 'global');
  const price = () => {
    const lines = [], say = G.E.font.text;
    G.E.font.text = function (ctx, s) { lines.push(s); return say.apply(this, arguments); };
    try { X.game.advance(0, { draw: true }); } finally { G.E.font.text = say; }
    return lines.join(' ').match(/YOU DROP (\d+) GOLD/)?.[1];
  };
  // A pointer can pick either button without hovering first. Click once more before the old buttons are repainted.
  const click = (back = true) => {
    const { S, OX, OY, dpr } = X.game.screen, r = X.UI.hot.find(b => b.click && (back ? b.label === 'RETURN TO EMBERHOLD' : b.label?.startsWith('WAYSTONE TO')));
    if (!r) return false;
    Object.assign(X.UI.mouse, { active: true, cx: (OX + (r.x + r.w / 2) * S) / dpr, cy: (OY + (r.y + r.h / 2) * S) / dpr });
    X.game.input.tap('click'); return true;
  };
  const choose = async back => {
    const n = hs[0].gold, due = n - Math.floor(n * .9), before = price();
    if (back || heroes === 1) check(click(back), 'the button takes a click on the same step as Enter');
    await key('Enter'); await key('Enter');
    check(G.page.window.__edUI.run.focus === (back ? 0 : 1), 'the chosen button stays lit through the fade');
    const after = price();
    check(+before === due && +after === due, 'with ' + n + ' gold the panel shows the loss of ' + due + ' through the fade', [before, after]);
  };
  const stopped = L.t; await choose(!retry);
  await G.until(() => ED.L !== L, 240);
  if (!retry) click();
  check(ED.mode === to && ED.L !== L && L.t === stopped && !hits, label + ' takes no further step or hit on the old floor', [ED.mode, L.t, stopped, hits]);
  await G.step(165);
  check(hs.every(q => q.alive && !q.dead && q.hp === q.maxHp && q.potions === q.maxPotions && !q.st.burn) && !thaws, label + ' begins at full life without a burn or a thaw from before the fall', [Y.list(), thaws]);
  check(!X.UI.top() && entered.join() === to && hs.every((q, i) => q.gold === Math.floor(gold[i] * .9)), label + ' leaves no panel and takes the tenth once', [X.UI.top()?.id, entered, hs.map(q => q.gold)]);
  if (at === 'proving') {
    const again = hs.map(q => Math.floor(q.gold * .9)); Y.kill(1); Y.kill(0);
    await G.until(() => X.UI.isOpen('death'), 900); await choose(true); await G.until(() => ED.mode === 'town', 180);
    check(entered.join() === 'proving,town' && !X.UI.top() && hs.every((q, i) => q.alive && q.hp === q.maxHp && q.gold === again[i]), 'another fall lets them choose again', [entered, Y.list()]);
  }
}
done();
