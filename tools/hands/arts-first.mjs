// First use of the arts where they are found. Play the real room, book and skill on each hero. The first guard by the page has been beaten in the close shots, as in tools/films/arts-lie.mjs.
import { game, tap, player, check, done } from './lib.mjs';
const newGame = (hero = 'wanderer', heroes = 1) => game({ depth: 1, search: '?character=' + hero, keep: true, draw: 0, heroes });
const visit = async (G, d, v = 1) => {
  const last = G.L; for (const h of G.hs) h.visits = { [d]: v - 1 };
  G.X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => G.L !== last, 60); await G.step(3);
  for (const h of G.hs) { G.hand(h); h.inv = 99; h.ember = h.maxEmber; }
};
const find = (G, id) => G.L.things.find(t => t.kind === 'ART_tome' && t.art === id && !t.hidden && !t.dead);
const room = (G, id) => G.L.LIE.find(q => q.art === id);
const alone = (G, m) => { for (const q of G.ED.foes) if (q !== m) q.alive = false; G.ED.foes = G.ED.foes.filter(q => q === m); };
const stand = (G, h, t) => G.put(h, t.x + 15 * Math.cos(t.facing), t.y + 15 * Math.sin(t.facing), t.facing + Math.PI);
const know = (G, h, id) => G.page.window.__edArts.knows(h, id);
async function read(G, h, t, method = 'tap') {
  const id = t.art, old = h.slots.slice(), full = old.every(Boolean); stand(G, h, t); await G.step(6);
  if (method === 'held') G.hold(h, 's0'); if (method === 'rapid') G.press(h, 's0');
  await G.step(16); const offered = G.X.hands.useOf(h) === t.use;
  await tap(G, h); await G.step(112, i => { if (method === 'rapid' && i % 15 === 0 && i < 72) G.press(h, 's0'); });
  G.hold(h, 's0', false); h.bot.input._p = {};
  const got = know(G, h, id) && h.ART_new && h.ART_new.id === id && (full ? h.ART_new.slot === -1 && old.join() === h.slots.join() : h.slots.includes(id));
  check(offered && got, `${h.character} reads ${id} (${method})${full ? ' without replacing any skill' : ' into a free slot'}`, [offered, h.slots, h.ART_new, G.X.party.promptOf(h)]);
  if (h === G.h && h.slots[2] !== id) G.X.UI.panels.skills.api.assign(2, id);
  if (h === G.h) check(h.slots[2] === id && h.ART_new?.slot === 2, 'the new key follows a choice of slot', h.ART_new);
}
async function fall(G, v, mixed = false) {
  await visit(G, 5, v); const b = G.ED.boss, h = G.h;
  G.put(h, b.x, b.y + 70); await G.step(20); b.hp = 1;
  G.X.dealDamage(b, { src: h, amount: 1e9, el: 'phys', tags: ['execute'] });
  check(G.L.things.some(t => t.kind === 'LIE_embers') && !find(G, 'batter'), 'the King leaves a light as he falls');
  const chest = () => G.L.things.find(q => q.kind === 'bosschest'), k = await G.until(() => chest()?.landed, 840), after = await G.until(() => find(G, 'batter'), 90), t = find(G, 'batter');
  check(t && k > 0 && after >= 0 && after < 60 && Math.hypot(chest().x - t.x, chest().y - t.y) >= 38, 'a book beside the landing chest, without another wait', [v, k, after]);
  if (!t) return null;
  const x = t.x + Math.cos(t.facing) * 15, y = t.y + Math.sin(t.facing) * 15, f = G.L.things.filter(q => q.kind === 'vent');
  check(G.X.botWalkable(G.L, x, y) && G.L.map.los(t.x, t.y, x, y) && f.every(q => Math.hypot(q.x - t.x, q.y - t.y) >= 50), `visit ${v}, a dry place to stand, clear of the throne and vents`, [x, y]);
  const d = G.ED.drops.find(q => q.kind === 'item');
  if (d && !mixed) Object.assign(d, { rest: true, x, y, noAuto: true });
  if (!mixed) check(!!d, 'an item is left right under the reader');
  return t;
}
for (const hero of ['wanderer', 'codex', 'dan']) {
  const G = await newGame(hero), { ED, X } = G, h = G.h;
  if (!check(!!G.page.window.__edLie, 'the three books are in the world')) done();
  await visit(G, 3); const q = room(G, 'guard'), book = find(G, 'guard'); alone(G, hero === 'dan' ? null : q.watch);
  let parried = false, returned = false, met = false; G.hear('parried', e => { if (e.by === h && e.m === q.watch && e.what === 'bolt') parried = true; });
  G.hear('hit', e => { if (parried && e.tgt === q.watch) met = true; });
  await read(G, h, book); h.inv = 0;
  await G.step(450, () => {
    h.bot.input.aimAt = [q.watch.x, q.watch.y]; const p = ED.fx.find(p => p.kind === 'bolt' && p.team === 'foe' && p.src === q.watch);
    if (!returned && p && Math.hypot(h.x - p.x, h.y - p.y) < 26) { returned = true; G.hold(h, 's2'); }
    if (met) return false;
  });
  G.hold(h, 's2', false); check(returned && parried && met, `${hero} sends the first bone back${hero === 'dan' ? ' after both guards were beaten' : ''}`, [returned, parried, met, h.act?.name, q.watch.hp]);
  const t = await fall(G, hero === 'codex' ? 6 : hero === 'dan' ? 7 : 1);
  if (t) {
    await read(G, h, t); const n = t.LIE_coals?.size; h.bot.input.aimAt = [t.x, t.y]; await tap(G, h, 's2', 40);
    let flew = false; await G.step(80, () => { if (ED.fx.some(f => f.kind === 'bolt' && f.team === 'hero' && f.src === h)) flew = true; });
    check(n === 1 && !t.LIE_coals.size && flew, `${hero} can bat the King's last coal away`, [n, t.LIE_coals?.size, flew]);
  }
  await visit(G, 6); const r = find(G, 'shieldride'); alone(G);
  await read(G, h, r); h.bot.input.aimAt = [r.x + 170 * Math.cos(r.facing), r.y + 170 * Math.sin(r.facing)];
  const line = ED.foes.slice(); await G.step(32); await tap(G, h, 's2'); let onIce = false;
  await G.step(180, () => { if (h.act?.name === 'SRD_ride' && G.floor(h.x, h.y) === 'ice') onIce = true; });
  check(onIce && line.length === 5 && line.some(m => !m.alive || m.hp < m.maxHp), `${hero} rides through the fresh rank on the ice`, [onIce, line.map(m => m.hp)]);
}
for (const [d, id] of [[3, 'guard'], [5, 'batter'], [6, 'shieldride']]) {
  const G = await newGame('wanderer', 2), [a, b] = G.hs, A = G.page.window.__edArts; A.learn(a, id);
  const t = d === 5 ? await fall(G, 1, true) : (await visit(G, d), find(G, id));
  check(!!t && !t.use.can(a) && t.use.can(b), `${id} still lies there for a guest whose friend knows it`);
  if (!t) continue;
  alone(G, room(G, id).watch); G.put(a, t.x - Math.sin(t.facing) * 19, t.y + Math.cos(t.facing) * 19);
  await read(G, b, t, d === 3 ? 'held' : d === 6 ? 'rapid' : 'tap');
  const q = room(G, id);
  check(t.read.length === 1 && know(G, b, id) && (d === 3 ? q.watch.tgt === b : d === 5 ? t.LIE_coals.size === 1 : G.ED.foes.length > 0), 'the lesson is for the reader', [t.read, q.watch?.tgt?.character, G.ED.foes.length]);
}
{ const G = await newGame(); G.X.TUNE.iceRanks = 0; await visit(G, 6); alone(G); await read(G, G.h, find(G, 'shieldride'));
  check(!G.ED.foes.length, 'with the ice rank at zero the lesson leaves the way clear');
}
// The small plates are the guest's whole bar. Catch what was actually painted in the engine font, at the right position, on each of the three guest seats, with their own controls.
for (const [n, device] of [[2, 'keyboard'], [3, 'gamepad'], [4, 'gamepad']]) {
  const G = await game({ depth: 1, size: [1280, 720], keep: true, draw: 0 }), { X, E } = G, A = G.page.window.__edArts, P = X.party; P.remove(1);
  for (let i = 1; i < n; i++) P.add({ character: 'wanderer' });
  await visit(G, 3); alone(G); const t = find(G, 'guard'), words = [], guests = G.hs.slice(1); G.put(G.h, t.x - 80, t.y);
  for (const [i, h] of guests.entries()) {
    player(G, h); h.input.lastDevice = device;
    const use = A.learn(h, 'guard'), key = device === 'gamepad' ? ['L1', 'R1', 'L2'][i] : 'F';
    h.input.label = a => a === 's' + use ? key : a;
    G.put(h, t.x - 14 - i * 18, t.y); words.push([key, h, use]);
  }
  const seen = [], text = E.font.text; E.font.text = function (g, s, x, y, ...rest) { if (words.some(([key]) => key === s)) seen.push([s, x, y]); return text.call(this, g, s, x, y, ...rest); };
  const paint = () => { seen.length = 0; X.game.advance(1 / 120, { draw: true }); };
  try {
    await G.step(188); paint(); const plates = P.plates();
    check(plates.length === guests.length && words.every(([key, h, i], k) => i >= 0 && seen.some(([s, x, y]) => s === key && x >= plates[k].x && x <= plates[k].x + 106 && y < plates[k].y && y > plates[k].y - 22)) && plates.slice(1).every((p, k) => plates[k].y - p.y >= 44), `${n} players on ${device}, a cap over every guest's new art clear of the next life bar`, [seen, plates]);
    for (const [, h] of words) X.BUS.emit('skill', { h, id: 'guard' }); paint();
    check(!seen.length && guests.every(h => !h.ART_new), 'after the skill is used, the cap goes', seen);
  } finally { E.font.text = text; }
}
done();
