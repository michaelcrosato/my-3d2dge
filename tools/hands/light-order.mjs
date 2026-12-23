// What the use button is for, where several things ask for it at once (src/emberdeep/17-hands.js, 2: first, rank, fight; 48a-hands-a.js). A rune circle with three or more in it comes before a foe that reels, and before a fallen friend;
// with one or two it waits behind both, and behind a keg. Of what is left the circle comes first, then a nest that gapes, a charged pylon, a brand or a lantern to be taken, whichever is nearest; a light in his own hand comes after all of them.
// In a fight nothing else of the depth's is offered; in the beat after a foe has slipped out of his reach a circle with a crowd in it still is. All that is so within thirty of its rim; from further off, where he may spring into it all the same, it waits
// behind a foe that reels and behind whatever is at his feet.
import { game, check, done, tap } from './lib.mjs';

/** the uses that other parts put into this depth are gone: a chest, a cart or a chain by the way is not this suite's */
const ours = X => { for (const u of X.hands.uses()) if (!u.thing || !/^(HNA_|ward$|nest$|pylon$)/.test(u.thing.kind)) u.dead = true; };
const TAU = Math.PI * 2, G = await game({ depth: 2, keep: true, draw: 0, heroes: 2 }), { X, ED } = G, Q = G.page.window.__edLight, h = G.h, friend = G.hs[1]; ED.foes.length = 0; for (const t of G.L.things) if (t.kind === 'keg') t.dead = true; ours(X); await G.step(2);
const W = G.L.mkaWards.find(w => [0, 1, 2, 3, 4, 5, 6, 7].every(k => X.botWalkable(G.L, w.x + Math.cos(k * TAU / 8) * 50, w.y + Math.sin(k * TAU / 8) * 50))), use = () => X.hands.useOf(h), on = () => (h.exeCur ? 'foe' : use() ? (use().raise ? 'friend' : use().thing ? use().thing.kind : 'other') : null);
const crowd = n => Array.from({ length: n }, (_, k) => G.foe(k % 2 ? 'skeleton' : 'husk', W.x + Math.cos(k / n * TAU + .4) * 17, W.y + Math.sin(k / n * TAU + .4) * 17, { hp: 1e4 })), reel = m => { m.hp = m.maxHp * .1; m.reelT = X.game.time + 9; };
const set = async (n, ...what) => { ED.foes.length = 0; G.hand(h); G.hand(friend); W.spent = 0; G.L.things = G.L.things.filter(t => !t.mine); h.HND_had = undefined; if (friend.dead) X.reviveHero(friend); G.put(friend, W.x + 300, W.y); G.put(h, W.x - 12, W.y); const foes = crowd(n); for (const f of what) f(foes); await G.step(3); return on(); };
const fallen = () => { X.party.kill(1); G.put(friend, W.x - 14, W.y + 6); friend.dead = true; friend.alive = false; }, keg = () => { const k = X.party.versus.makeKeg(W.x - 12, W.y + 12); k.mine = true; G.L.things.push(k); };

check(await set(5) === 'ward', 'a circle with five in it: the blade', on()); check(await set(5, f => reel(f[0])) === 'ward', 'and one of them reels: still the blade, for it is worth five', on());
check(await set(3, f => reel(f[0])) === 'ward', 'three are enough', on()); check(await set(2, f => reel(f[0])) === 'foe', 'of two the one that reels comes first', on()); check(await set(2) === 'ward', 'two, and none reels: the blade', on()); check(await set(0) === null, 'nobody in it: nothing is offered', on());
check(await set(2, fallen) === 'friend', 'a fallen friend at his feet comes before a circle with two in it', [on(), friend.dead]); check(await set(5, fallen) === 'ward', 'and after one with a crowd in it', on()); check(await set(2, keg) === 'keg', 'a keg by him, too, as ever', on()); check(await set(5, keg) === 'ward', 'but not before a crowd', on());
// from further off
{
  const d = W.r + Q.C.close + 14, k = [0, 1, 2, 3, 4, 5, 6, 7].map(k => k * TAU / 8).find(a => X.botWalkable(G.L, W.x + Math.cos(a) * d, W.y + Math.sin(a) * d) && G.L.map.los(W.x + Math.cos(a) * d, W.y + Math.sin(a) * d, W.x, W.y)), x = W.x + Math.cos(k) * d, y = W.y + Math.sin(k) * d; await set(5); G.put(h, x, y); await G.step(3); const alone = on(); const f = G.foe('husk', x + 10, y + 4, { hp: 1e4 }); reel(f); await G.step(3); const foe = on(); ED.foes.pop();
  h.exeCur = null; const fire = { x: x + 8, y: y - 8, r: 4 }, T = G.thing(Q.make('torch', fire, 11)); T.mine = true; G.L.torches.push(fire); const u = X.hands.addUse(G.L, { thing: T, fight: true, sight: false, text: 'a brand', near: (q, more) => { const g = Math.hypot(T.x - q.x, T.y - q.y) - 4; return g < 15 + more ? Math.max(0, g) : null; }, press() {} }); await G.step(60); const brand = use() === u; u.dead = true; G.L.torches.pop(); await G.step(2);
  check(alone === 'ward' && foe === 'foe' && brand, 'from further off the circle is his too, but a foe that reels comes before it, and a brand at his feet', [alone, foe, brand]);
}
// he had a foe a moment ago
{ await set(5, f => reel(f[0])); ED.foes[0].reelT = 0; h.HND_had = X.game.time; await G.step(2); check(on() === 'ward', 'in the beat after a foe has slipped away nothing else is offered, but this is', on()); await set(2); h.HND_had = X.game.time; await G.step(2); check(on() === null, 'with two in it, not', on()); await G.step(60); check(on() === 'ward', 'until the beat is over', on()); }
// a boss alone is a crowd
{ await set(0); const b = G.foe('husk', W.x + 8, W.y, { hp: 1e5 }); b.boss = true; await G.step(3); check(on() === 'ward' && Q.inRune(W) >= Q.CROWD, 'a boss in it is as good as a crowd', [on(), Q.inRune(W)]); }
// what is in his own hand
{
  await set(2); const T = Q.lights().find(t => t.what === 'torch' && t.st === 3); check(!!T, 'there is a fire with a brand in it here'); Q.takes(h, T); await G.step(20); check(h.HNA_l === T && on() === 'ward', 'with a brand in his hand the circle still comes first', on()); ED.foes.length = 0; await G.step(3); check(use() === T.use, 'and with nothing else by him the button is the brand\'s', on());
  h.HND_key = null; G.hand(h); G.put(h, T.home.x - 11, T.home.y + 6); await G.step(2); Q.lets(h, T, null); await G.step(40); const at = [h.x, h.y]; check(T.st === 3, 'set down by the fire it is out of, it is back in it', [T.st, T.fl && [T.fl.t, T.fl.T, T.fl.home], T.z]); const all = Q.lights().filter(t => t !== T && t.what === 'torch' && t.st === 3); G.put(h, all[0].home.x - 11, all[0].home.y + 6); await G.step(3); check(use() === all[0].use, 'by a fire: the brand in it', on());
  G.foe('husk', h.x + 40, h.y, { hp: 1e4 }); await G.step(3); check(X.hands.inFight(h) && use() === all[0].use, 'in a fight too, as a keg is', on());
}
done();
