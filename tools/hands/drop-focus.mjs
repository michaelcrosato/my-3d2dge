// A kill can put a drop under a mouse still aimed at the next foe. Keep the small ground label
// and take a click on it. Leave the full comparison for Labels or for the end of the fight.
import { game, player, check, done } from './lib.mjs';

const G = await game({ depth: 2, draw: 0, size: [1280, 720] }), { X, E, ED, h, page } = G, g = X.game;
const [x, y] = G.open(4), text = E.font.text;
player(G, h); X.UI.cardT = 0; X.OPT.labels = 0;
let tips = 0;
E.font.text = function (ctx, line) { if (/click to pick up/i.test(line)) tips++; return text.apply(this, arguments); };
const frame = () => { tips = 0; g.advance(1 / 60, { draw: true }); page.clock(1000 / 60); return tips; };
for (const view of ['side', 'iso', 'topdown']) {
  G.clear(); G.put(h, x, y, 0); g.setView(view); g.cam.snap = true;
  const d = { kind: 'item', item: X.makeItem({ slot: 'weapon', rarity: 2, ilvl: 2 }), x: x - 24, y, z: 0, t: 2, rest: true, noAuto: true };
  ED.drops.push(d); await G.step(20); frame();
  if (!check(!!d.lab, view + ' shows the label')) continue;
  const s = g.screen, [left, top, w] = d.lab, click = { pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0,
    clientX: ((left + w / 2) * s.S + s.OX) / s.dpr, clientY: ((top + 4) * s.S + s.OY) / s.dpr };
  s.canvas.dispatchEvent(new page.window.Event('pointermove', click)); frame();
  const calm = frame(), m = G.foe('husk', x + 39, y); m.ai.aware = true;
  const busy = frame(), over = X.UI.hotItem === d;
  page.key('keydown', 'KeyZ'); const held = frame(); page.key('keyup', 'KeyZ'); const letGo = frame();
  check(calm && over && !busy && held && !letGo, view + ' shows the comparison at rest or when asked in a fight', { calm, over, busy, held, letGo });
  s.canvas.dispatchEvent(new page.window.Event('pointerdown', click)); frame();
  page.window.dispatchEvent(new page.window.Event('pointerup', click)); frame();
  check(h.bag.includes(d.item) && !ED.drops.includes(d), view + ' still picks up the hovered item during the fight');
}
E.font.text = text;
G.clear(); G.put(h, x, y, 0);
const m = G.foe('husk', x + 17, y); m.hp = m.maxHp * .1; m.reelT = g.time + 5;
await G.step(8); page.key('keydown', 'KeyE'); await G.step(5); page.key('keyup', 'KeyE');
if (check(await G.until(() => h.act?.name === 'execute', 65) >= 0, 'a finisher on the loot')) {
  const d = { kind: 'item', item: X.makeItem({ slot: 'weapon', rarity: 2, ilvl: 2 }), x: h.x, y: h.y, z: 0, t: 2, rest: true, noAuto: true };
  ED.drops.push(d);
  for (const view of ['iso', 'topdown', 'side']) {
    g.setView(view); g.cam.snap = true; frame();
    const high = g.r.w(h.x, h.y, 30 * E.charView(g.view).bz / g.view.bz)[1];
    check(d.lab && d.lab[1] + d.lab[3] < high, view + ' the resting label leaves the hands clear', [high, d.lab]);
  }
}
done();
