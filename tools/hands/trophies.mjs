// Every Warden's first token is his, from the fall until his own hand puts it on the wall. Even when he has company.
// node tools/ed-hands-test.mjs trophies
import { game, check, done, player, tap } from './lib.mjs';
const read = h => (h.deeds?.wall || []).join('');
function fall(G, depth) {
  const { X, ED } = G, d = ED.depth, mode = ED.mode; ED.mode = 'level'; ED.depth = depth;
  X.BUS.emit('bossDown', { m: { x: 0, y: 0, r: 5, el: 'phys', noLoot: true, bosOwnDeath: true } }); ED.mode = mode; ED.depth = d;
}
async function enter(G, inside = false) {
  const L = G.L; G.X.goTown(inside ? { inside: 'tavern' } : { arrive: 'portal' });
  if (await G.until(() => G.L !== L, 240) < 0) throw Error('could not come home');
  await G.step(135);
}
const at = (G, h, n) => { const p = G.L.TRO_pegs[n]; G.put(h, p.x + 4, p.y + 11, -Math.PI / 2); G.hand(h); };
async function hold(G, panel) {
  const { X } = G, H = G.page.window.__edTown, bram = panel === 'chat' && H.npc('bram');
  const grips = () => G.hs.map(h => [h.rigState.carryTrophy, h.act?.t, h.rig.hand('L'), h.rig.hand('R')]), before = grips();
  if (bram) H.talkTo(bram); else X.UI.open(panel);
  if (panel === 'smith') G.page.window.__edForge.temper(G.h, G.h.gear.weapon, G.h.gear.weapon.ilvl + 1);
  if (panel === 'inventory') for (const h of G.hs) X.equip(h, X.makeItem({ base: 'longsword', ilvl: 3, rarity: 1 }));
  await G.step(42);
  check((bram ? X.talk.open : X.UI.isOpen(panel)) && before.every(a => a[0] > 0) && JSON.stringify(grips()) === JSON.stringify(before), panel + ' holds each trophy where its owner had it', [before, grips()]);
  if (bram) { X.talk.close(); bram.talking = false; } else X.UI.closeAll();
  await G.step(2);
}
for (const hero of ['wanderer', 'codex', 'dan']) {
  const G = await game({ at: 'town', draw: 0, search: '?character=' + hero }), h = G.h;
  h.deeds = { b: [], d: 1, n: 0 }; h.best = {}; h.newcomer = undefined;
  for (const d of [5, 10, 15, 20, 25, 10]) fall(G, d);
  if (!check(h.character === hero && read(h) === '1111', hero + ': one apiece, however often he slays them', h.deeds)) done();
  await enter(G);
  check(G.L.TWL.C?.deed === 'warden' && h.rigState.carryTrophy > .9 && !h.act, 'he is welcomed with both hands up, and free', h.rigState);
  if (hero === 'wanderer') { await hold(G, 'chat'); await hold(G, 'smith'); }
  await enter(G, true);
  check(G.L.inside === 'tavern' && G.L.TRO_pegs?.length === 4, 'four places on the wall');
  at(G, h, 1); await G.step(55); await tap(G, h); await G.step(21);
  await hold(G, 'pause');
  G.X.goTown({ arrive: 'door', from: 'tavern' });
  await G.until(() => !G.L.inside, 240); await G.step(10); check(read(h) === '1111', 'the party leaves during the lift: nothing lost or hung yet', read(h));
  await enter(G, true);
  for (const n of [1, 0, 3, 2]) {
    at(G, h, n); await G.step(55); const right = G.L.TRO.get(h).i === n;
    await tap(G, h); await G.step(45); const before = h.deeds.wall[n] === 1; await G.step(25);
    const p = G.L.TRO_pegs[n], gap = ['L', 'R'].map((s, i) => { const [x, y, z] = h.rig.hand(s); return Math.hypot(x - p.x - (i ? 4 : -4), y - p.y - .6, z - 25); });
    check(Math.max(...gap) < .65, 'both palms on the shelf as the base touches', gap);
    await G.step(59);
    check(right && before && h.deeds.wall[n] === 2 && !h.act, 'peg ' + n + ': the right prize leaves his hands as he hangs it up', h.deeds);
  }
  const save = JSON.parse(G.page.window.localStorage.getItem('my3d2dge:' + G.X.characterSaveKey(hero)) || 'null');
  fall(G, 5); await enter(G);
  check(read(save || {}) === '2222' && read(h) === '2222' && !h.rigState.carryTrophy, 'kept in the save and not given twice', h.deeds);
}
{
  const G = await game({ at: 'town', heroes: 2, draw: 0 }), [a, b] = G.hs;
  a.deeds = { b: [10], n: 1 }; a.best = { 5: 31 }; b.deeds = { b: [], n: 0 };
  await enter(G, true);
  check(read(a) === '2200' && read(b) === '0000', 'an old save has its own trophies up already');
  fall(G, 15);
  for (const h of [a, b]) at(G, h, 2);
  const duo = [a, b].map(h => player(G, h));
  await G.step(45); await hold(G, 'inventory'); duo.forEach(f => f(true)); await G.step(2); duo.forEach(f => f(false)); await G.step(120);
  check(read(a) === '2220' && read(b) === '0020', 'two presses on one step, a peg of their own each', [a.deeds, b.deeds]);
}
{
  const G = await game({ at: 'town', search: '?moves=off', draw: 0 });
  fall(G, 5); await enter(G); check(!G.h.deeds.wall && !G.h.rigState.carryTrophy && !G.L.TRO, 'off: no token and no pose');
}
done();
