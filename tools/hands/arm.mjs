// Varr's table (57c-arm.js). Press the real use key, watch the champion's breath, and measure the two hands and elbows
// as the grip turns in each direction. Cash, practice, a friendly bout, leaving and breaking off.
// node tools/build.mjs && node tools/ed-hands-test.mjs arm
import { game, check, player, done, near } from './lib.mjs';
async function room(G) {
  const before = G.L;
  G.X.game.go('town', { inside: 'tavern' }, { fade: 0 });
  await G.until(() => before !== G.L, 80);
  if (!G.L.arm) throw Error('Varr’s table was not in the tavern');
  return G.L.arm;
}
const press = async (G, key) => { key(true); await G.step(); key(false); await G.step(2); };
async function sit(G, a, h, key, east = false) {
  G.put(h, a.x + (east ? 23 : -23), a.y, east ? Math.PI : 0); await G.step(4); await press(G, key); await G.step(48);
  check(h.act && h.act.armSeat === a.match && a.match?.p[east ? 1 : 0] === h, 'the use button seats ' + h.character + (east ? ' in Varr’s place' : ''), [h.x, h.y, h.act?.name]);
}
function contact(h, a, i) {
  const r = h.rig, J = r.J, d = i ? -1 : 1, e = J.elbowR && r.worldOffset(J.elbowR), g = r.hand('R'), x = a.x - d * 2.4, y = a.y + d * 3.2;
  const elbow = e ? Math.hypot(h.x + e[0] - x, h.y + e[1] - y, e[2] - 12.4) : 0;
  return Math.max(elbow, Math.abs(Math.hypot(g[0] - x, g[1] - y, g[2] - 12.4) - Math.hypot(4, 5.45)));
}
/** Listen for the breath and push once in it (or hammer the key eight times a second). Use the feet of a hero,
 * and each joint of the grip, after the two updates in each step. */
async function play(G, a, keys, style = 'watch') {
  let steps = 0, off = 0, slip = 0, worst = 0, pinned = 0, end = null;
  const on = new Set();
  await G.step(1750, i => {
    for (const k of on) k(false); on.clear();
    const m = a.match; if (!m) return false;
    if (m.down) end = m.won;
    if (m.phase !== 'pull' && !(m.phase === 'pin' && m.t <= .35)) return;
    const body = [m.p[0], m.p[1] || a.varr], [w, e] = body.map(u => u.rig.hand('R'));
    off = Math.max(off, Math.hypot(...w.map((n, j) => n - e[j]))); steps++;
    if (m.down && w[2] < 13) pinned++;
    for (const [k, u] of body.entries()) {
      worst = Math.max(worst, contact(u, a, k));
      slip = Math.max(slip, Math.abs(u.x - (a.x + (k ? 13 : -13))), Math.abs(u.y - a.y));
      const key = keys[k]; if (m.phase !== 'pull' || !key) continue;
      if (style === 'mash' ? i % 15 === 0 : !m.used[k] && !m.tap[k] && m.span - m.t < .04 + G.X.TUNE.armOpen / 2) { key(true); on.add(key); }
    }
  });
  check(!a.match && steps > 240 && off < .01 && worst < .01 && slip < .01 && (!end || pinned), 'hands together, elbows on the wood, forearms of one length to the pin, stools in place', { steps, off, worst, slip, pinned, end });
  await G.step(8);
  return end;
}
for (const [i, id] of ['wanderer','codex','dan'].entries()) {
  const G = await game({ at: 'town', search: '?character=' + id, draw: 0 }), { X, h } = G, key = player(G, h), a = await room(G);
  check(h.character === id, 'at the table as ' + id);
  if (!i) {
    // The pose on the character sheet must work without the table moving his arms for him.
    const r = X.charRig(X.newHero(id)), pose = armLock => {
      for (let j = 0; j < 32; j++) r.update(1 / 60, { x: 0, y: 0, z: 0, facing: 0, seat: 6, armLock });
      return structuredClone(r.J);
    };
    const seat = pose(0), ready = pose(.4), drive = pose(.95);
    check(ready.handR[2] > ready.elbowR[2] + 3 && ready.handR[0] > ready.shR[0] + 2 && ready.handL[0] > ready.shL[0] + 3 && ready.handL[1] < ready.shL[1], 'the seated Wanderer braces on his left and raises his right fist before the two hands meet', ready);
    check(drive.shC[0] > ready.shC[0] + 1 && ['hipC', 'footL', 'footR'].every(k => drive[k].every((n, j) => near(n, seat[k][j]))), 'he drives from the shoulder without shifting on the stool', [seat.shC, ready.shC, drive.shC]);
  }
  X.game.setView(['iso', 'topdown', 'side'][i]); h.gold = 23;
  await sit(G, a, h, key); check(h.gold === 23 && !a.match?.tide, 'sitting costs nothing');
  await press(G, key); check(h.gold === 23 - X.TUNE.armStake, 'the second press commits the stake');
  const won = await play(G, a, [key]), save = JSON.parse(G.page.window.localStorage.getItem('my3d2dge:' + X.characterSaveKey(id)) || '{}');
  check(won === 1 && h.gold === 23 + X.TUNE.armStake && save.gold === h.gold && save.deeds?.arm === 1, 'a press on each breath earns the stake and a mark that is saved', [won, h.gold, save.gold, save.deeds]);
  if (i) continue;
  const b = await room(G); await sit(G, b, h, key); await press(G, key);
  const loss = await play(G, b, [key], 'mash');
  check(loss === -1 && h.gold === 23 && h.deeds.arm === 1, 'a flurry of presses loses the stake and leaves his mark');
  h.gold = 0; await sit(G, b, h, key); await press(G, key);
  const practice = await play(G, b, [key]);
  check(practice === 1 && h.gold === 0 && h.deeds.arm === 1, 'you can try your hand without a penny, for no prize');
  h.gold = 23; G.put(h, b.x - 23, b.y, 0); await G.step(4);
  const sitPrompt = X.party.promptOf(h); key(true); await G.step(); key(false);
  const offered = await G.until(() => X.party.promptOf(h) && X.party.promptOf(h) !== sitPrompt, 48);
  await press(G, key); await G.step(100);
  check(offered >= 0 && b.match?.tide && h.gold === 23 - X.TUNE.armStake, 'a fresh press the first step he is offered the stake counts once', { offered, gold: h.gold, phase: b.match?.phase });
  const at = b.match?.t;
  X.UI.open('pause'); await G.step(50); check(near(b.match?.t, at), 'a pause stops the contest'); X.UI.closeAll();
  G.page.key('keydown', 'KeyA'); await G.step(8); G.page.key('keyup', 'KeyA');
  check(!b.match && !h.act && h.gold === 23 - X.TUNE.armStake, 'walking away leaves the stake on the table');
}
{
  const G = await game({ at: 'town', heroes: 2, draw: 0 }), [h, q] = G.hs, mine = player(G, h), yours = player(G, q), a = await room(G); h.gold = 47; q.gold = 28;
  for (const k of [0,1]) {
    await sit(G, a, h, mine); await sit(G, a, q, yours, true);
    const won = await play(G, a, k ? [null, yours] : [mine]);
    check(won === (k ? -1 : 1) && h.gold === 47 && q.gold === 28 && !h.deeds?.arm && !q.deeds?.arm, 'either player can pin the other, neither stakes a coin or claims Varr’s mark', { k, won });
    await G.step(70);
  }
}
{
  const G = await game({ at: 'town', search: '?moves=off', draw: 0 }), L = G.L; G.X.game.go('town', { inside: 'tavern' }, { fade: 0 }); await G.until(() => L !== G.L, 80);
  check(!G.L.arm, 'no table with the moves off');
}
done();
