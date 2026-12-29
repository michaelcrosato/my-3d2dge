// The Last Coal (57b-tavern.js). One room of Emberhold: the real door by its cat and the door home. Each of the three
// bodies from standing to a bite and back, a purchase of its own to a depth of its own. The talk read against the real
// descents. One round, two on the table and the old stone for a party that wants none of it.
// node tools/ed-hands-test.mjs tavern       node tools/move-film.mjs tavern
import { game, tap, player, check, done } from './lib.mjs';

const G = await game({ at: 'town', draw: 0 }), { X, ED } = G, W = G.page.window, T = W.__edTavern;
const store = h => JSON.parse(W.localStorage.getItem('my3d2dge:' + X.characterSaveKey(h.character)) || '{}');
const town = async inside => { const old = G.L; X.goTown({ inside }); await G.until(() => old !== G.L, 250); await G.step(44); };
const pressed = async h => { const E = player(G, h); E(true); await G.step(1); E(false); await G.step(1); };
const at = async (h, x, y) => { G.put(h, x, y); G.hand(h); await G.step(4); return String(X.party.promptOf(h) || ''); };
const weight = (h, id) => h.buffs.find(b => b.id === 'TVN_' + id);
const descend = async d => { const old = G.L; X.descend(d); await G.until(() => G.L !== old && G.L.depth === d, 250); await G.step(3); };
const seat = (h, s) => at(h, s.x, s.y + 9);

// The doors
await G.step(200);
const door = G.L.uses.find(u => u.house === 'tavern');
if (!door) throw Error('No way in at the lit door.');
check(/Enter the Last Coal/.test(await at(G.h, 120, 134)), 'at the door, his prompt before anything on the terrace', X.UI.prompt);
await pressed(G.h); await G.until(() => G.L.inside, 240); await G.step(40);
check(G.L.inside === 'tavern' && ED.mode === 'town' && !G.L.waystone && !ED.foes.length, 'one press at its door and he is inside, still in town');
const all = ['mira', 'lope', 'wilk', 'ness', 'finch'];
check(all.every(id => G.L.npcs.some(n => n.id === id)) && G.L.things.some(t => t.kind === 'cat' && t.use), 'the keeper, a regular, two at supper, Finch on the edge and the cat at the fire');
await at(G.h, 168, 202); await pressed(G.h); await G.until(() => G.L.emberhold, 240); await G.step(30);
check(G.L.emberhold && G.h.x === 120 && Math.abs(G.h.y - 150) < 1 && !/Enter/.test(X.UI.prompt || ''), 'back out on its step and past the prompt', [G.h.x, G.h.y, X.UI.prompt]);
const none = await game({ at: 'town', search: '?moves=off', draw: 0 });
check(!none.L.uses.some(u => u.house === 'tavern') && !none.X.TOWN.build({ inside: 'tavern' }).inside, 'with the moves off, even an arrival by name finds only the square');

// Supper
await town('tavern'); const seats = G.L.TVN.seats, h0 = G.h;
Object.assign(h0, { gold: 0, maxDepth: 5 });
check(/story/.test(await seat(h0, seats[0])), 'a story even with an empty purse');
await tap(G, h0); await G.step(100);
check(!h0.supper && !h0.gold && h0.rigState.seat > 5 && G.L.TVN.news, 'the seat and the news cost nothing');
G.push(h0, -.3, .8); await G.step(12); check(!h0.act && !seats[0].by, 'one step off the seat');
h0.gold = 100; await seat(h0, seats[2]); await tap(G, h0); G.push(h0, 0, 1); await G.step(30);
check(!h0.act && h0.gold === 100 && !h0.supper, 'away before the mouthful, with all his money');
for (const [i, id] of ['wanderer', 'codex', 'dan'].entries()) {
  const h = ED.hero = ED.heroes[0] = X.newHero(id); Object.assign(h, { gold: 100, maxDepth: 5, visits: { 5: 1 } }); G.hand(h); await town('tavern');
  const s = G.L.TVN.seats[i], M = T.food[s.id], price = X.TUNE.mealGold, had = h.stats[M.stat] || 0, weapon = h.rig.o.weapon;
  const offer = await seat(h, s); check(offer.includes(M.name) && offer.includes(price + ' gold'), id + ' sees the price and the dish', offer);
  await tap(G, h); const n = await G.until(() => h.supper, 132);
  check(n > 0 && n < 120 && s.by === h && h.rigState.seat === 5.7 && h.rigState.act === 'eat' && h.gold === 100 - price && store(h).supper === s.id, id + ' eats on the stool in under a second, once, and keeps it', [n, h.supper, h.gold]);
  const words = new Set(); let together = false;
  await G.step(i ? 90 : 1150, () => { const speakers = G.L.npcs.filter(n => n.bubble); if (speakers.length > 1) together = true; for (const n of speakers) words.add(n.bubble.text); });
  if (!i) check(!together && words.size >= 3 && [...words].some(x => x.includes(X.REG.bosses.cinderking.name)), 'one line at a time and the keeper of the stone named', [...words]);
  await tap(G, h); await G.step(3); check(!h.act && !s.by && h.rig.o.weapon === weapon, 'a tap has him back on his feet with his blade');
  await seat(h, G.L.TVN.seats[(i + 1) % 3]); await tap(G, h); await G.step(90);
  check(h.supper === s.id && h.gold === 100 - price, 'a second seat costs nothing and cannot replace a paid meal');
  await town(); check(h.supper === s.id && !weight(h, s.id), 'still his at the stone, no boon on him yet');
  await descend(5);
  check(!h.supper && !store(h).supper && !!weight(h, s.id) && Math.abs((h.stats[M.stat] || 0) - had - M.amount()) < .01, id + ' has the boon on the way down and no second supper saved', [s.id, had, h.stats[M.stat], h.buffs.map(b => b.id)]);
  if (s.id === 'cake') check(h.potions === h.maxPotions, 'the extra flask comes full');
  const L = ED.L; for (const m of ED.foes) m.x += 9000; await G.until(() => !h.act, 300);
  const pt = L.portal = { x: h.x, y: h.y, t: 1 }; G.put(h, pt.x, pt.y); await G.until(() => ED.mode === 'town', 500); await G.step(70);
  check(ED.mode === 'town' && !weight(h, s.id), 'in the square no boon on him');
  const back = G.L.portal; h.supper = 'pot'; G.put(h, back.x, back.y); await G.until(() => G.L === L, 500); await G.step(6);
  check(G.L === L && !!weight(h, s.id) && h.supper === 'pot', 'his first meal stays with the old depth, his second waits for a new one'); delete h.supper;
  await descend(4); check(!h.buffs.some(b => /^TVN_/.test(b.id)), 'a meal for a single depth');
}

// The ten descents: the recipe, not just its title. The chosen opening and a composed boss in the mix.
const right = [];
for (const [d, count] of [[1, 0], [2, 0], [3, 1], [4, 0], [5, 2], [9, 3], [10, 0], [14, 1], [15, 1], [20, 2]]) {
  const h = G.h; h.maxDepth = d; h.visits = { [d]: count }; await town('tavern');
  const { rec, lines } = T.road(), seen = h.visits[d]; await descend(d);
  const q = ED.L.rec, all = lines.map(l => l[1]).join(' ');
  if (seen === count && q.name === rec.name && q.seed === rec.seed && q.mechs.every(id => all.includes(X.REG.mechanics[id].name)) && (q.boss ? !G.L.exit.open && all.includes(X.REG.bosses[q.boss].name) : G.L.exit.open && all.includes('No Warden'))) right.push(d);
}
check(right.length === 10, 'the name, element, Warden and lock at the stone right ten times in ten, no visit spent', right);

// A round and a dance
await town('tavern'); const l = G.L, room = l.TVN, h = G.h; h.gold = 40;
await at(h, 163, 96); await tap(G, h); let clink = false, mug = false;
await G.step(330, () => { if (room.round && room.round.hit) clink = true; if (h.rigState.act === 'toast') mug = true; });
check(clink && mug && !room.round && h.gold === 40 - X.TUNE.roundGold, 'one round paid once, the mugs meet and they sit back down');
h.gold = 0; await at(h, 163, 96); await tap(G, h); check(!room.round && h.gold === 0, 'no round on credit');
const other = X.party.add({ character: 'codex' }), join = G.hs.find(q => q !== h);
if (!other || !join) throw Error('No second seat');
for (const q of [h, join]) q.gold = 40;
const keys = [player(G, h), player(G, join)], use = async () => { keys.forEach(k => k(true)); await G.step(1); keys.forEach(k => k(false)); await G.step(1); };
for (const [i, q] of [h, join].entries()) G.put(q, 70 + i * 4, 102);
await G.step(5); await use(); await G.step(105);
check([h, join].filter(q => q.supper).length === 1 && h.gold + join.gold === 80 - X.TUNE.mealGold, 'two hands reach one stool together, one meal, one payment');
await use(); await G.step(5);
for (const [i, q] of [h, join].entries()) G.put(q, 134 + i * 24, 167);
await G.step(8); await use(); await G.step(76);
check(room.dancers.every(Boolean) && h.z === 10.5 && join.z === h.z && Math.abs(h.x - join.x) > 10, 'one table, two dancers clear of one another', [room.dancers.map(q => q && q.character), h.z, join.z]);
const a = h.rigState.act; await use(); await G.step(10);
check(h.rigState.act && h.rigState.act !== a, 'a second press changes step', [a, h.rigState.act]);
G.page.key('keydown', 'KeyJ'); await G.step(3); G.page.key('keyup', 'KeyJ');
check(room.show && room.show.stamps, 'attack on the board is a stamp');
G.page.key('keydown', 'KeyS'); await G.step(45); G.page.key('keyup', 'KeyS');
check(!h.act && !h.z && room.show && room.show.h === join, 'a step over the edge ends only his own turn');
await town(); check(room.dancers.every(v => !v) && !room.show && !join.act, 'through the door, no dance or hands left behind');
done();
