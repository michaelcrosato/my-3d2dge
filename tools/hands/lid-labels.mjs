// The release out of a real lid, with the HUD. A name passing over the hero's hands or the lid waits only
// while that opening is lit. The same reward can still be inspected and picked up straight away.
import { game, tap, check, done } from './lib.mjs';
const G = await game({ draw: 0, size: [1280, 720], search: '?character=codex' }), { X, E, ED, h, page } = G;
const g = X.game, [x, y] = G.open(5);
X.UI.cardT = 0; X.OPT.labels = 0;
const draw = () => { g.advance(1 / 120, { draw: true }); page.clock(1000 / 120); };
async function open() {
  G.clear(); ED.L.TRS = null; G.put(h, x, y, 0); g.setView('iso'); g.cam.snap = true;
  const box = page.window.__edTreasure.put(x + 17, y, 'plain', Math.PI);
  await G.step(7); await tap(G, h); const foe = G.foe('husk', x + 59, y);
  const first = () => ED.drops.find(q => q.kind === 'item');
  await G.until(first, 65);
  if (!first() || !box.st || box.by !== h) throw Error('no prize from a kick');
  draw(); return { d: first(), box, foe };
}
{
  const { d } = await open(); check(!!d.lab, 'an ordinary opening shows the first item at once'); await G.step(52);
}
h.pts.passive = 12; X.UI.panels.tree.api.buy('ks_giltedge');
{
  const { d, box } = await open(), across = [];
  for (const view of ['iso', 'side', 'topdown']) {
    g.setView(view); g.cam.snap = true; draw();
    if (d.lab) across.push([view, d.lab]);
  }
  check(!across.length && ED.fx.some(f => f.kind === 'bolt' && f.src === h), 'the label leaves the kick and the opening clear in all three views', across);
  const floor = { ...d, rest: true, z: 0, noAuto: true }, away = { ...d, x: x - 65 };
  ED.drops.push(floor, away); g.advance(0, { draw: true }); ED.drops.splice(-2);
  check(floor.lab && away.lab && !d.lab, 'gear at rest and another prize clear of the blow both keep their names');
  X.MOV.off = true; g.advance(0, { draw: true }); X.MOV.off = false;
  check(!!d.lab, 'the old labels with moves off');
  page.key('keydown', 'KeyZ'); draw(); const at = d.lab; page.key('keyup', 'KeyZ');
  if (!check(!!at && box.t < .2, 'Labels still shows it straight away')) done();
  const s = g.screen, pointer = { pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0,
    clientX: ((at[0] + at[2] / 2) * s.S + s.OX) / s.dpr, clientY: ((at[1] + 4) * s.S + s.OY) / s.dpr };
  const mouse = kind => s.canvas.dispatchEvent(new page.window.Event(kind, pointer));
  mouse('pointermove'); draw(); draw();
  check(!!d.lab && X.UI.hotItem === d && !d.rest, 'a hover reveals the airborne name without Labels');
  mouse('pointerdown'); draw(); page.window.dispatchEvent(new page.window.Event('pointerup', pointer)); draw();
  check(h.bag.includes(d.item) && !ED.drops.includes(d), 'a click still takes that item'); await G.step(52);
}
X.UI.panels.tree.api.respec('passive', { quiet: true });
X.equip(h, X.makeItem({ slot: 'ring', rarity: 3, power: 'frostlock', ilvl: 16 }));
{
  X.UI.mouse.cx = X.UI.mouse.cy = -100;
  const { d, foe } = await open(); g.setView('topdown'); g.cam.snap = true; draw();
  check(foe.st.freeze && !d.lab, 'Frostlock gives the ice burst the same room');
  const guest = X.party.add({ character: 'dan' }); G.hand(guest); G.put(guest, x - 14, y, 0); X.party.split(true);
  const seen = [], text = E.font.text;
  E.font.text = function(g, name, u) { if (name === d.item.name) seen.push(u); return text.apply(this, arguments); };
  try { g.cam.snap = true; await G.step(3); draw(); } finally { E.font.text = text; }
  check(seen.length === 1 && seen[0] >= g.W / 2, 'the other view still has its label', seen);
  X.party.split(false); g.cam.snap = true; await G.step(34); draw();
  check(!d.rest && d.lab, 'the name appears before the prize lands');
}
done();
