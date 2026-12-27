// Aim with the actual mouse at the ring high above the floor, including the first one by the Mother's book. The ground under the pointer is often a different bearing altogether.
import { game, player, check, done } from './lib.mjs';

async function point(G, q, from, high, zoom = 1.25, kind = 'ring') {
  const { h, X, page, E } = G, g = X.game, v = g.view, s = g.screen;
  player(G, h); G.put(h, from.x, from.y, Math.atan2(q.y - from.y, q.x - from.x));
  h.cds = {}; h.ember = 100; g.setZoom(zoom); g.cam.snap = true; await G.step(16);
  const [px, py, pz] = high ? page.window.__edHook.at({ kind, p: q }) : [q.x, q.y, 0];
  const [x, y] = g.view.p(px, py, pz * E.charView(g.view).bz / g.view.bz);
  const half = g.viewports?.[0], ox = half ? Math.floor(half.cam.x - half.x) : s.ix, oy = half ? Math.floor(half.cam.y - half.y) : s.iy;
  const move = dx => s.canvas.dispatchEvent(new page.window.Event('pointermove', { pointerId: 1, pointerType: 'mouse', isPrimary: true,
    clientX: ((x - ox + dx) * s.S + s.OX) / s.dpr, clientY: ((y - oy) * s.S + s.OY) / s.dpr }));
  move(-14); move(0); await G.step(4);
  const m = page.window.__edHook.marks(h)[0];
  return { hit: m?.p === q, kind: m?.kind, view: v.id, aim: h.aim, ground: [h.tx, h.ty], on: g.input.aimSource === 'mouse' && x > ox && x < ox + (half?.w || g.W) && y > oy && y < oy + (half?.h || g.H) };
}
async function take(G, q, from, high, label, zoom) {
  const { page, h } = G, mark = await point(G, q, from, high, zoom);
  page.key('keydown', 'Digit1'); await G.step(2); page.key('keyup', 'Digit1');
  const cast = h.act?.marks?.[0].p === q; await G.step(155);
  check(mark.on && mark.hit && cast && h.cds.hook > 0 && !h.act && Math.hypot(h.x - q.x, h.y - q.y) < 6, label, [mark, h.x, h.y, cast]);
}
{
  const G = await game({ depth: 10, keep: true, size: [1280, 720], search: '?character=codex', draw: 8 }), { ED, L, X, h, page } = G, b = ED.boss;
  G.put(h, b.x, b.y + 70); h.inv = 99; await G.step(20);
  b.hp = 1; X.dealDamage(b, { src: h, amount: 1e9, el: 'phys', tags: ['execute'] });
  await G.until(() => L.HK_rings?.some(p => p.book), 1200);
  const ring = L.HK_rings.find(p => p.book), t = ring.book;
  ED.foes.length = 0; page.window.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null;
  await take(G, ring, { x: t.x - 9, y: t.y + 10 }, true, 'Codex can point at the gold itself from the reading spot');
}
{
  const G = await game({ depth: 13, size: [1280, 720], draw: 4 }), { h, X, L, page } = G, ring = L.HK_rings[0], K = page.window.__edHook;
  page.window.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null;
  for (const view of ['topdown', 'side', 'iso']) {
    X.game.setView(view);
    for (const high of [true, false]) await take(G, ring, ring.from, high, view + ': across the real gap by ' + (high ? 'the ring' : 'its light on the floor'), view === 'iso' ? 1.25 : 1);
  }
  const back = L.HK_rings[1], along = await point(G, { x: (back.x + back.from.x) / 2, y: (back.y + back.from.y) / 2 }, back.from, false, 1.5);
  check(along.on && K.marks(h)[0]?.p === back, 'pointing along the return crossing still finds the ring beyond the picture', along);
  const m = await point(G, ring, ring.from, true);
  const I = G.hand(h); I.aimAt = m.ground; await G.step(4);
  check(m.hit && Math.abs(m.aim) > K.K.fan && !K.marks(h).some(q => q.p === ring), 'an aim on the ground beyond the fan is still a miss without the mouse', m);
  X.hands.changeFloor(L, [{ cx: Math.floor((ring.x + ring.from.x) / 32), cy: Math.floor((ring.y + ring.from.y) / 32), wall: 1 }], { force: true });
  const blocked = await point(G, ring, ring.from, true);
  check(blocked.on && !blocked.hit, 'the pointer cannot take a ring behind a wall', blocked);
}
{
  const G = await game({ depth: 5, size: [1280, 720], draw: 4 }), { h, X, page } = G, [x, y] = G.open(8), W = page.window, K = W.__edHook;
  W.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null; h.inv = 99;
  for (const [id, d] of [['husk', 34], ['brute', 45], ['bonethrower', 48], ['bulwark', 50], ['bonethrower', 84], ['brute', 75], ['keg', 40]]) {
    G.clear();
    const m = id === 'keg' ? G.thing('keg', x + d, y) : G.foe(id, x + d, y), kind = id === 'keg' ? id : K.weight(m);
    m.facing = Math.PI;
    const mark = await point(G, m, { x, y }, true, 1.25, kind);
    check(mark.on && mark.hit && mark.kind === kind, id + ' at ' + d + ': the line goes to the point it draws', mark);
  }
  G.clear(); const first = G.foe('bonethrower', x + 48, y), next = G.foe('husk', x + 74, y + 15); G.foe('husk', x + 31, y - 29);
  h.skills.hook.rune = 'twine';
  const aimed = await point(G, first, { x, y }, true, 1.25, 'light'), two = K.marks(h);
  check(aimed.hit && two[1]?.p === next, 'Twin Barbs finds a second foe beside the one under the mouse, not beside the patch of floor behind it', [aimed, two.map(q => [q.kind, q.p.x - x, q.p.y - y])]);
  h.skills.hook.rune = null;
  G.clear(); const m = G.foe('brute', x + 72, y), other = G.foe('husk', x + 35, y - 38); m.facing = Math.PI;
  const mark = await point(G, m, { x, y }, true, 1.25, K.weight(m));
  page.key('keydown', 'Digit1'); await G.step(2); page.key('keyup', 'Digit1'); await G.step(45);
  check(mark.hit && h.act?.marks?.[0].p === m && other.act?.name !== 'snared', 'the chest in front of the pointer wins over the other body’s feet behind it', [mark, h.act?.marks?.[0].kind, other.act?.name]);
}
{
  const G = await game({ depth: 5, heroes: 2, size: [1280, 720], draw: 4 }), { h, X, page } = G, [x, y] = G.open(8);
  X.party.split(true); G.put(G.hs[1], x - 65, y + 24); h.inv = 99;
  const m = G.foe('brute', x + 45, y), mark = await point(G, m, { x, y }, true, 1.25, 'heavy');
  check(mark.hit && mark.on && X.game.viewports.length === 2, 'a split uses the camera on the mouse player’s half', mark);
}
{
  const G = await game({ depth: 13, draw: 0 }), { h, X, L, page } = G, ring = L.HK_rings[0]; L.HK_rings = [];
  player(G, h); G.put(h, ring.from.x, ring.from.y, Math.atan2(ring.y - ring.from.y, ring.x - ring.from.x));
  page.window.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null; h.inv = 99; X.UI.cardT = 0;
  await G.step(6); page.key('keydown', 'Digit1'); await G.step(2); page.key('keyup', 'Digit1');
  const at = await G.until(() => h.act?.name === 'MOV_hang' && h.act.HK_up, 180);
  await G.step(154);
  check(at > 0 && !h.act && !h.tips.includes('ledge'), 'the hook climbs the far lip without spending the ledge tip', [at, h.act?.name, h.tips]);
  const slips = X.MOV.stage('ledge'); await G.step(30);
  check(slips && h.act?.part === 'hang' && h.tips.includes('ledge'), 'a real slip still gets its ledge tip', [slips, h.act?.part, h.tips]);
}
done();
