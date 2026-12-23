// The Rime Deep's braziers (src/emberdeep/54c-braziers.js): every one that burns blue in a level of ice catches from fire, and from no other blow, or from a spark of his hands in half a second. Red it is a trap: whoever a blow, the ice or a throw
// sends through it burns, in the name of who sent it, and slides on; nobody who walks by. And it is an island, where there is cold: he kneels to it in under a second, the chill is out of him and stays off for as long as the knob says; with no cold about
// it is not offered. The picture is the same torch the level had. In another theme there are none, with the moves off there are none, and in a shared world each copy sees it red.
import { game, tap, check, note, done } from './lib.mjs';

const B = G => G.page.window.__edBraziers, G = await game({ depth: 3, keep: true }), { X, ED } = G, h = G.h, says = q => X.party.promptOf(q) || '';
const to = async d => { const was = ED.L; X.descend(d); await G.until(() => ED.L !== was, 400); };
console.log('1. where they are');
{
  const at = {}; for (let d = 1; d <= 24; d++) { await to(d); const n = B(G).all().length, t = G.L.torches.filter(b => b.kind === 'brazier').length; const th = G.L.theme.id; if ((th === 'frost') !== (n > 0) && t) check(false, `depth ${d} (${th}): ${n} of ${t}`); if (th === 'frost') { at[d] = [n, t]; if (n !== t) check(false, `depth ${d}: ${n} of ${t}`); } }
  check(Object.keys(at).length > 0, 'every brazier of every level of ice, and none in any other', at);
}
const depth = await (async () => { for (let d = 1; d <= 24; d++) { await to(d); if (G.L.theme.id === 'frost') return d; } })();
const all = B(G).all(), alone = b => all.every(q => q === b || Math.hypot(q.x - b.x, q.y - b.y) > 60), t = all.find(b => { if (!alone(b)) return false; for (let a = 0; a < 8; a++) if (X.botWalkable(G.L, b.x + Math.cos(a * Math.PI / 4) * 14, b.y + Math.sin(a * Math.PI / 4) * 14)) return true; return false; }), spot = (b, r = 13) => { for (let a = 0; a < 16; a++) { const px = b.x + Math.cos(a * Math.PI / 8) * r, py = b.y + Math.sin(a * Math.PI / 8) * r; if (X.botWalkable(G.L, px, py)) return [px, py, Math.atan2(b.y - py, b.x - px)]; } return null; };
ED.foes.length = 0; note(`depth ${depth}, ${all.length} braziers`);
console.log('2. lit by fire');
{
  const [px, py, a] = spot(t); G.put(h, px, py, a); await G.step(30); const cold = says(h), r0 = t.b.radius, c0 = t.b.color; check(!t.lit && /interact/.test(cold) && /burning/.test(cold), 'blue: the key, and what he would do', cold);
  for (const el of ['phys', 'frost', 'storm', 'void']) t.onHit({ el, src: h, tags: ['melee'] }); check(!t.lit, 'nor any blow but fire');
  t.onHit({ el: 'fire', src: h, tags: ['proj'] }); await G.step(10); check(t.lit && t.b.color !== c0 && t.b.radius > r0 && !t.hittable, 'struck with fire it burns red, throws its light further, and is out of the way of blows', [t.b.color, r0, t.b.radius, t.hittable]);
}
console.log('3. he kneels to it, where there is cold');
{
  const [px, py, a] = spot(t); ED.foes.length = 0; G.put(h, px, py, a + 2); await G.step(30); const warm0 = says(h); const far = G.find((qx, qy) => X.botWalkable(G.L, qx, qy) && Math.hypot(qx - px, qy - py) > 140), f = G.foe('husk', far[0], far[1]); f.el = 'frost'; await G.step(10); const frost = says(h); f.el = 'phys'; f.affixes.push('frozen'); await G.step(10); const affix = says(h); ED.foes.length = 0; await G.step(10);
  check(!/interact/.test(warm0) && /interact/.test(frost) && /interact/.test(affix) && !/interact/.test(says(h)), 'red, it is offered where a foe that chills is in the depth, and not where nobody could', [warm0, frost, affix, says(h)]);
  h.st.chill = { t: 9, p: 0, n: 4 }; await G.step(10); const line = says(h), sp = h.hp; check(/interact/.test(line) && /Warm/.test(line), 'and to him who is chilled: the key, and the word', line);
  await tap(G, h); let deep = 0; const warm = await G.until(() => { deep = Math.max(deep, h.rigState.fireside || 0); return B(G).isWarm(h); }, 240); check(warm > 0 && warm / 120 < 1 && deep > .5 && !h.st.chill, 'under a second and the cold is out of him', [warm / 120, deep, !!h.st.chill]); await G.until(() => !h.act, 120); check(!h.act && h.hp === sp, 'then he is up again');
  const chill = () => { h.inv = 0; X.dealDamage(h, { src: G.foe('husk', px + 200, py), amount: 1, el: 'frost', kb: 0, status: 'chill', statusChance: 1, tags: [] }); }; ED.foes.length = 0; chill(); await G.step(2); check(!h.st.chill, 'no chill takes hold of him'); const left = h.buffs.find(b => b.id === 'warmth').t; h.buffs.find(b => b.id === 'warmth').t = .1; await G.step(30); chill(); await G.step(2); check(left > 15 && !!h.st.chill && !B(G).isWarm(h), 'until it has worn off', [left, !!h.st.chill]); ED.foes.length = 0;
  const cold = () => { h.st = { chill: { t: 9, p: 0, n: 2 } }; }; await G.step(60); cold(); await G.step(4); await tap(G, h); await G.step(24); const at = h.act && h.act.name; G.push(h, 0, 1); await G.step(8); const still = !!h.act; G.push(h, 0, 0); h.act = null; h.dodges = 3; G.put(h, px, py, a); cold(); await G.step(20); await tap(G, h); await G.step(12); const down = !!h.act; G.press(h, 'dodge'); await G.step(6); h.bot.input._p.dodge = false; check(at === 'BRZ_warm' && still && down && !(h.act && h.act.name === 'BRZ_warm') && !B(G).isWarm(h), 'a roll has him up from it at once', [at, down, still, h.act && h.act.name]); await G.step(60);
  G.put(h, px, py, a); cold(); await G.step(10); await tap(G, h); await G.step(12); const kneels = !!h.act; X.dealDamage(h, { src: null, amount: 1, el: 'phys', tags: [] }); await G.step(2); check(kneels && !h.act, 'and so has a blow'); h.st = {}; await G.step(60);
}
console.log('4. by hand');
{
  const [v, w] = all.filter(b => !b.lit && b !== t && spot(b)), go = async b => { const [px, py, a] = spot(b); ED.foes.length = 0; h.buffs.length = 0; h.act = null; h.inv = 0; G.put(h, px, py, a); await G.step(30); await tap(G, h); return G.until(() => b.lit, 200); };
  const lit = await go(v); G.push(h, 0, 1); await G.step(4); const free = !h.act; G.push(h, 0, 0); check(lit > 0 && lit / 120 < .55 && free && !B(G).isWarm(h), 'half a second, a spark, and it burns; and he may go', [lit / 120, free]);
  await G.step(60); h.st = { chill: { t: 9, p: 0, n: 3 } }; const l2 = await go(w), warm = await G.until(() => B(G).isWarm(h), 240); check(l2 > 0 && warm > 0 && (l2 + warm) / 120 < 1.4 && !h.st.chill, 'chilled, he warms himself at it as he is there: under a second and a half in all', [l2 / 120, warm / 120]); await G.until(() => !h.act, 120); h.buffs.length = 0; await G.step(30);
}
console.log('5. what a blow sends through it burns');
{
  // (a straight line of open floor through a brazier: the body starts 26 before it)
  const lane = b => { for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, c = Math.cos(a), s = Math.sin(a); if ([-34, -26, -18, -10, 10, 18, 26, 34, 42, 50].every(d => X.botWalkable(G.L, b.x + c * d, b.y + s * d))) return a; } return null; }, red = all.find(b => b.lit && lane(b) !== null) || (() => { const b = all.find(q => lane(q) !== null); B(G).lights(b); return b; })(), blue = all.find(b => !b.lit && lane(b) !== null), heard = [];
  G.hear('hit', e => { if (e.hit.el === 'fire' && (e.hit.tags || []).includes('slam')) heard.push([e.tgt, e.src]); });
  const sent = async (b, how, foe = 'husk') => { ED.foes.length = 0; heard.length = 0; const a = lane(b), c = Math.cos(a), s = Math.sin(a), m = G.foe(foe, b.x - c * 26, b.y - s * 26); G.put(h, b.x - c * 46, b.y - s * 46, a); await G.step(4); await how(m, a, c, s); let burnt = false; await G.step(100, () => { if (m.st.burn) burnt = true; }); return { burnt, n: heard.length, by: heard.length && heard[0][1] === h, far: (m.x - b.x) * c + (m.y - b.y) * s }; };
  const shove = kb => (m, a) => X.dealDamage(m, { src: h, amount: 1, el: 'phys', kb, ang: a, tags: ['melee'] }), knocked = await sent(red, shove(340)), thrown = await sent(red, (m, a) => { G.page.window.__edFoe.flingFoe(m, { by: h, ang: a, speed: 240, up: 20 }); }), walks = await sent(red, async (m, a, c, s) => { await G.step(150, () => { m.vx = c * 30; m.vy = s * 30; }); }), hurled = await sent(red, (m, a, c, s) => { m.z = 20; G.page.window.__edFoe.flingFoe(m, { by: h, to: [red.x + c * 20, red.y + s * 20], up: 62, noHit: true }); }), nudged = await sent(red, shove(70)), cold = await sent(blue, shove(340));
  check(knocked.burnt && knocked.n === 1 && knocked.by && knocked.far > 6, 'knocked through a red one it burns, once, by whoever sent it, and slides on', knocked); check(thrown.burnt && thrown.n === 1 && thrown.by, 'and thrown through it', thrown); check(hurled.n === 1 && hurled.by && hurled.burnt, 'and off his hands, over the bowl and through its flames, where no blow reaches it', hurled); check(!walks.burnt && walks.far > 0 && !nudged.burnt, 'nobody who walks through it does, nor one that is only nudged', [walks, nudged]); check(!cold.burnt && !cold.n, 'and a blue one burns nobody', cold); ED.foes.length = 0;
}
console.log('6. whoever burns against one lights it');
{
  const u = all.find(b => !b.lit && b !== t); if (u) { ED.foes.length = 0; const m = G.foe('husk', u.x + 8, u.y); G.put(h, u.x + 60, u.y, 0); await G.step(30); const before = u.lit; m.st.burn = { t: 3, p: 0, n: 1 }; const k = await G.until(() => { m.x = u.x + 8; m.y = u.y; return u.lit; }, 60); check(!before && k >= 0, 'a burning foe', [before, k]); }
  const v = all.find(b => !b.lit && b !== t && b !== u && spot(b)); if (v) { ED.foes.length = 0; const [px, py] = spot(v, 9); G.put(h, px, py, 0); h.inv = 1e9; await G.step(30); const before = v.lit; h.st.burn = { t: 3, p: 0, n: 1 }; const k = await G.until(() => { h.x = px; h.y = py; return v.lit; }, 60); h.st = {}; check(!before && k >= 0, 'and a burning hero', [before, k]); }
}
console.log('7. its knob, and the moves off');
{
  X.TUNE.brazierWarm = 0; await to(depth); check(!B(G).all().length, 'at 0 there are none'); X.TUNE.brazierWarm = X.TUNE_KNOBS.find(k => k.id === 'brazierWarm').def; await to(1); await to(depth); check(B(G).all().length > 0, 'and there they are again');
  const O = await game({ depth, search: '?moves=off', keep: true }); check(!B(O).all().length && O.L.torches.some(b => b.kind === 'brazier'), 'with the moves off the braziers are light, and no more');
}
done();
