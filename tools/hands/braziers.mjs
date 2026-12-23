// The Rime Deep's braziers (src/emberdeep/54c-braziers.js): every one that burns blue in a level of ice catches from fire, and from no other blow, or from a spark of his hands; red it is an island: he kneels to it in under a second, the chill is out of
// him and stays off for as long as the knob says; the picture is the same torch the level had. In another theme there are none, with the moves off there are none, and in a shared world each copy sees it red.
import { game, tap, check, note, done } from './lib.mjs';

const B = G => G.page.window.__edBraziers, G = await game({ depth: 3, keep: true }), { X, ED } = G, h = G.h, says = q => X.party.promptOf(q) || '';
const to = async d => { const was = ED.L; X.descend(d); await G.until(() => ED.L !== was, 400); };
console.log('1. where they are');
{
  const at = {}; for (let d = 1; d <= 24; d++) { await to(d); const n = B(G).all().length, t = G.L.torches.filter(b => b.kind === 'brazier').length; const th = G.L.theme.id; if ((th === 'frost') !== (n > 0) && t) check(false, `depth ${d} (${th}): ${n} of ${t}`); if (th === 'frost') { at[d] = [n, t]; if (n !== t) check(false, `depth ${d}: ${n} of ${t}`); } }
  check(Object.keys(at).length > 0, 'every brazier of every level of ice, and none in any other', at);
}
const depth = await (async () => { for (let d = 1; d <= 24; d++) { await to(d); if (G.L.theme.id === 'frost') return d; } })();
const all = B(G).all(), t = all.find(b => { for (let a = 0; a < 8; a++) if (X.botWalkable(G.L, b.x + Math.cos(a * Math.PI / 4) * 14, b.y + Math.sin(a * Math.PI / 4) * 14)) return true; return false; }), spot = (b, r = 13) => { for (let a = 0; a < 16; a++) { const px = b.x + Math.cos(a * Math.PI / 8) * r, py = b.y + Math.sin(a * Math.PI / 8) * r; if (X.botWalkable(G.L, px, py)) return [px, py, Math.atan2(b.y - py, b.x - px)]; } return null; };
ED.foes.length = 0; note(`depth ${depth}, ${all.length} braziers`);
console.log('2. lit by fire');
{
  const [px, py, a] = spot(t); G.put(h, px, py, a); await G.step(30); const cold = says(h), r0 = t.b.radius, c0 = t.b.color; check(!t.lit && /interact/.test(cold) && /burning/.test(cold), 'blue: the key, and what he would do', cold);
  for (const el of ['phys', 'frost', 'storm', 'void']) t.onHit({ el, src: h, tags: ['melee'] }); check(!t.lit, 'nor any blow but fire');
  t.onHit({ el: 'fire', src: h, tags: ['proj'] }); await G.step(10); check(t.lit && t.b.color !== c0 && t.b.radius > r0 && !t.hittable, 'struck with fire it burns red, throws its light further, and is out of the way of blows', [t.b.color, r0, t.b.radius, t.hittable]);
}
console.log('3. he kneels to it');
{
  const [px, py, a] = spot(t); G.put(h, px, py, a + 2); h.st.chill = { t: 9, p: 0, n: 4 }; h.st.freeze = undefined; delete h.st.freeze; await G.step(30); const line = says(h), sp = h.hp; check(/interact/.test(line) && /Warm/.test(line), 'red: the key, and the word', line);
  await tap(G, h); let deep = 0; const warm = await G.until(() => { deep = Math.max(deep, h.rigState.fireside || 0); return B(G).isWarm(h); }, 240); check(warm > 0 && warm / 120 < 1 && deep > .5 && !h.st.chill, 'under a second and the cold is out of him', [warm / 120, deep, !!h.st.chill]); await G.until(() => !h.act, 120); check(!h.act && h.hp === sp, 'then he is up again');
  const chill = () => { h.inv = 0; X.dealDamage(h, { src: G.foe('husk', px + 200, py), amount: 1, el: 'frost', kb: 0, status: 'chill', statusChance: 1, tags: [] }); }; ED.foes.length = 0; chill(); await G.step(2); check(!h.st.chill, 'no chill takes hold of him'); const left = h.buffs.find(b => b.id === 'warmth').t; h.buffs.find(b => b.id === 'warmth').t = .1; await G.step(30); chill(); await G.step(2); check(left > 15 && !!h.st.chill && !B(G).isWarm(h), 'until it has worn off', [left, !!h.st.chill]); ED.foes.length = 0;
  await G.step(60); h.st = {}; await tap(G, h); await G.step(24); const x0 = h.x; G.push(h, 0, 1); await G.step(8); const still = !!h.act; G.push(h, 0, 0); h.act = null; h.dodges = 3; G.put(h, px, py, a); await G.step(20); await tap(G, h); await G.step(12); const down = !!h.act; G.press(h, 'dodge'); await G.step(6); h.bot.input._p.dodge = false; check(down && !(h.act && h.act.name === 'BRZ_warm') && !B(G).isWarm(h), 'a roll has him up from it at once', [down, still, h.act && h.act.name, x0 - h.x]); await G.step(60);
  await tap(G, h); await G.step(12); const kneels = !!h.act; X.dealDamage(h, { src: null, amount: 1, el: 'phys', tags: [] }); await G.step(2); check(kneels && !h.act, 'and so has a blow');
}
console.log('4. by hand');
{
  const v = all.find(b => !b.lit && spot(b)), [px, py, a] = spot(v); ED.foes.length = 0; h.buffs.length = 0; h.act = null; h.inv = 0; G.put(h, px, py, a); await G.step(30); await tap(G, h); const lit = await G.until(() => v.lit, 200), warm = await G.until(() => B(G).isWarm(h), 240); check(lit > 0 && lit / 120 < .75 && warm > 0 && (lit + warm) / 120 < 1.4, 'a spark into a blue one, and he warms himself at it: under a second and a half in all', [lit / 120, warm / 120]); await G.until(() => !h.act, 120);
}
console.log('5. whoever burns against one lights it');
{
  const u = all.find(b => !b.lit && b !== t); if (u) { ED.foes.length = 0; const m = G.foe('husk', u.x + 8, u.y); G.put(h, u.x + 60, u.y, 0); await G.step(30); const before = u.lit; m.st.burn = { t: 3, p: 0, n: 1 }; const k = await G.until(() => { m.x = u.x + 8; m.y = u.y; return u.lit; }, 60); check(!before && k >= 0, 'a burning foe', [before, k]); }
}
console.log('6. its knob, and the moves off');
{
  X.TUNE.brazierWarm = 0; await to(depth); check(!B(G).all().length, 'at 0 there are none'); X.TUNE.brazierWarm = X.TUNE_KNOBS.find(k => k.id === 'brazierWarm').def; await to(1); await to(depth); check(B(G).all().length > 0, 'and there they are again');
  const O = await game({ depth, search: '?moves=off', keep: true }); check(!B(O).all().length && O.L.torches.some(b => b.kind === 'brazier'), 'with the moves off the braziers are light, and no more');
}
done();
