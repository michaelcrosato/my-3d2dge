// What the thread catches besides foes. The keg stays a keg, the head comes off the rime, a skull out of a real heap, an urn shatters with its contents. Two players, including a veto. Never at a rival.
import { game, tap, check, near, done } from './lib.mjs';
const equip = (G, h) => { G.hand(h); G.page.window.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null; h.cds = {}; h.ember = 100; h.inv = 0; h.slotQ = null; h.dodgeQ = 0; };
const G = await game({ depth: 5, draw: 0 }), { X, ED } = G, W = G.page.window, K = W.__edHook, [x, y] = G.open(8), act = h => h.act?.name;
const fresh = async (id = 'wanderer') => {
  G.clear(); X.MOV.flying.length = 0; const h = ED.heroes[0] = ED.hero = X.newHero(id);
  G.put(h, x, y, 0); equip(G, h); h.bot.input.aimAt = [x + 88, y]; await G.step(3); return h;
};
const cast = async h => { await tap(G, h, 's2'); return G.until(() => act(h) !== 'HK_cast', 180); };
for (const id of ['wanderer', 'codex', 'dan']) {
  const h = await fresh(id), k = G.thing('keg', x + 88, y); await cast(h);
  check(act(h) === 'MOV_carry' && k.heldBy === h && !k.solid && h.act.keg === k && k.fuse < 0, id + ' catches an unlit keg with both hands', [act(h), k.hidden, k.fuse]);
  const m = G.foe('husk', x + 94, y); await tap(G, h, 's0'); await G.step(134);
  check(k.dead && m.hp < m.maxHp && !k.heldBy && !h.act && !ED.L.things.includes(k), 'the same keg flies on a skill press and goes off once', [m.hp, k.dead, act(h)]);
}
for (const cut of ['throw', 'wait', 'roll']) {
  const h = await fresh(), k = G.thing('keg', x + 88, y); k.onHit({ src: h }); const before = k.fuse;
  await tap(G, h, 's2'); await G.step(20);
  check(k.fuse > 0 && k.fuse <= before && !k.dead && !X.MOV.lift(h, k), 'a lit keg stays lit and cannot be picked up by hand');
  if (cut === 'roll') { await tap(G, h, 'dodge'); await G.step(2); check(!k.heldBy && !k.HK_pin && k.fuse < before && !k.hidden, 'rolling out of the cast lets the fuse run at the old place'); }
  else {
    const t = await G.until(() => act(h) === 'MOV_carry', 130);
    check(t > 0 && !k.HK_pin && k.heldBy === h && k.fuse > 0 && k.fuse <= before, 'the fuse burns again at his hands', [t, k.fuse, before]);
    if (cut === 'throw') await tap(G, h, 'interact');
  }
  const hp = h.hp; await G.step(130);
  check(k.dead && !k.heldBy && !h.act && (cut !== 'wait' || h.hp < hp), cut + ': the keg is spent and both hands free', [act(h), k.fuse, k.dead, !!k.heldBy, hp, h.hp]);
}
{
  const h = await fresh(), p = { name: 'pot', x: x + 88, y, o: {} }, t = G.thing(W.__edTreasure.fragile(p, 'coin')), hits = [];
  G.hear('broke', e => { if (e.thing === t) hits.push(e); });
  await cast(h);
  check(act(h) === 'HK_carry' && h.act.piece.kind === 'pot' && /pot/.test(X.party.promptOf(h)) && t.heldBy === h && p.hidden && !t.dead, 'the pot is in his hands with its contents');
  const m = G.foe('husk', x + 90, y); await tap(G, h); await G.step(120);
  check(t.dead && hits.length === 1 && !t.heldBy && p.hidden && ED.drops.some(d => d.kind === 'gold') && m.hp < m.maxHp, 'the urn breaks there, the blow and its coins once', [hits.length, ED.drops.map(d => d.kind), m.hp, t.dead, !!t.heldBy]);
}
{
  const h = await fresh('dan'), m = G.foe('skeleton', x + 88, y, { hp: 1 });
  X.dealDamage(m, { src: h, el: 'phys', amount: 500, kb: 0, var: 0 }); await G.step(150);
  const p = m.lies?.parts?.find(p => p.kind === 'skull'); if (p) h.bot.input.aimAt = [p.x, p.y];
  await cast(h); check(p?.gone && act(h) === 'HK_carry' && h.act.piece.kind === 'skull' && /skull/.test(X.party.promptOf(h)), 'one skull out of a fallen skeleton, with its heap left behind', [!!p, p?.gone, act(h)]);
  const releases = []; G.hear('hurled', e => releases.push(e));
  const target = G.foe('husk', x + 80, y); h.bot.input.aimAt = [target.x, target.y]; await tap(G, h, 's0'); await G.step(157);
  check(releases.length === 1 && releases[0].thing === p && releases[0].h === h && Math.abs(releases[0].x - x) < 20, 'one throw from the hands, clear of the heap');
  check(!h.act && target.hp < target.maxHp && !K.marks(h).some(q => q.kind === 'skull'), 'the skull flies as a skull and cannot be taken twice', [target.hp, act(h)]);
}
{
  const Q = await game({ depth: 6, keep: true, draw: 0 }), { h, L, X } = Q; equip(Q, h); Q.ED.foes.length = 0;
  const c = L.things.find(q => q.kind === 'rime' && q.grow >= 1);
  Q.clear(); const [a, b] = Q.open(4);
  if (!c) throw new Error('no rime on the ice'); c.x = a + 53; c.y = b; L.things.push(c); Q.put(h, a, b, 0);
  h.bot.input.aimAt = [c.x, c.y]; await Q.step(3); await tap(Q, h, 's2'); await Q.step(110);
  check(act(h) === 'HK_carry' && h.act.piece.kind === 'shard' && /crystal/.test(X.party.promptOf(h)) && c.grow < 1 && !c.solid, 'he catches the crystal’s head and leaves the stump to grow back', [c.grow, act(h)]);
  const releases = []; Q.hear('hurled', e => releases.push(e));
  const target = Q.foe('husk', a + 47, b); await tap(Q, h, 's0'); await Q.step(100);
  check(releases.length === 1 && releases[0].thing === c && releases[0].h === h && Math.abs(releases[0].x - a) < 20, 'one throw from the hands, clear of the stump');
  check(!h.act && target.hp < target.maxHp && (target.st.chill || target.st.freeze), 'the thrown head bursts in frost', [target.hp, Object.keys(target.st)]);
}
const P = await game({ depth: 5, heroes: 2, draw: 0 }), [h, f] = P.hs, [a, b] = P.open(8), H = P.page.window.__edHook;
const set = async (pack = true) => {
  P.clear(); for (const u of [h, f]) { P.put(u, u === f ? a + 88 : a, b, 0); equip(P, u); u.bot.input.aimAt = [a + 88, b]; u.st = {}; }
  if (pack) for (const j of [18, -18, 28]) P.foe('husk', a + 91, b + j);
  await P.step(4);
};
await set(false);
check(!H.marks(h).length && !P.X.useSlot(h, 2), 'no dragging a healthy friend away on an empty floor');
for (const dodge of ['roll', 'attack', 'away', 'come']) {
  await set(); const q = H.marks(h)[0]; await tap(P, h, 's2'); await P.step(16);
  if (dodge === 'roll') await tap(P, f, 'dodge');
  if (dodge === 'attack') await tap(P, f, 's0');
  if (dodge === 'away') P.push(f, 1, 0);
  let air = 0; await P.step(162, i => { if (act(f) === 'HK_saved') air++; if (i === 30) P.push(f, 0, 0); });
  check(q?.p === f && (dodge === 'come' ? air > 10 && Math.hypot(f.x - a, f.y - b) < 26 : !air && Math.hypot(f.x - a, f.y - b) > 38), dodge + ': his own hands decide, including a press during the cast', [q?.kind, air, f.x - a, act(f)]);
}
await set();
P.X.party.PTY.vs = { ready: 0 };
try { check(!H.marks(h).length && !P.X.useSlot(h, 2) && !h.cds.hook, 'in versus no rival can be roped and the press costs nothing'); } finally { P.X.party.PTY.vs = null; }
{
  const h = await fresh(), m = G.foe('husk', x + 88, y);
  ED.round = {};
  try { check(!K.marks(h).length && !X.useSlot(h, 2) && !m.act, 'no foe is touched in a round'); } finally { ED.round = null; }
}
{
  const Q = await game({ depth: 3, search: '?moves=off', draw: 0 }), u = Q.h;
  Q.put(u, u.x, u.y, 0); equip(Q, u); Q.foe('husk', u.x + 25, u.y); await tap(Q, u, 's2'); await Q.step(45);
  check(!u.act && !u.cds.hook && !Q.L.WYS && !Q.L.HK_rings && Q.ED.foes.every(m => !m.act), 'with the moves off the hook, the wall and the bars leave the old game alone');
}
done();
