// The one crash of every flying body (src/emberdeep/30-foe-acts.js, part 4: foeCrash), with the numbers of each that brings its
// own: a launch pad's (1.4 hits and 12% of its life; .8 to those within 20, .8 of its own blow to a hero within 11), the ice's
// (1.1 by its speed and 5%), the Spinning Kick's (.6 into a wall; .9 and .3 as it bowls one over). They are what they were before
// there was one crash (counted from the code of then, not read out of that of now); a flight that ends in somebody's hands, or in
// a throw, has no crash of the pad's; a Warden that was thrown knows of whoever did it. And what stands in the way of a body answers
// as it does to a blow: a keg lights, a nest is struck, a crystal bursts, a pylon charges, a vent goes off, a lantern swings,
// an altar drinks, an egg and a cocoon break, a chest opens.
import { game, check, near, note, done } from './lib.mjs';

/** a depth with an ear on every blow and crash, no luck in its numbers */
async function deep(depth) {
  const G = await game({ depth }), { X, h } = G, [x, y] = G.open(3), hits = [], told = []; X.TUNE.dmgVariance = 0; h.critChance = 0; G.hear('hit', e => hits.push(e)); G.hear('crashed', e => told.push(e));
  const D = X.DIFF.heroDmg, S = k => Math.max(X.REG.statuses.stun.dur, k), bare = m => { m.armor = 0; m.res = {}; m.hp = m.maxHp = 1000; return m; }, fresh = () => { G.clear(); hits.length = told.length = 0; h.act = null; h.inv = 0; h.hp = h.maxHp; };
  return { G, X, h, x, y, F: G.page.window.__edFoe, hits, told, D, S, bare, fresh, of: m => hits.filter(e => e.tgt === m).map(e => e.dmg), aoe: k => X.heroHit(h, k, { el: 'phys', tags: ['aoe'] }).amount, fire: k => X.heroHit(h, k, { el: 'fire' }).amount };
}

/* ---------- a launch pad (47-mechanics-b.js) ---------- */
{
  const A = await deep(13), { G, X, h, x, y, D } = A, pad = (px, py, to) => ({ kind: 'MKB_pad', x: px, y: py, r: 9, col: '#6affd0', T: G.E.tones('#6affd0'), ph: 0, spin: 1, flash: 0, hold: false, solid: false, hittable: false, mapColor: '#6affd0', to });
  A.fresh(); const p = pad(x - 40, y), q = pad(x + 40, y, p); p.to = q; G.L.things.push(p, q); (G.L.MKB_pads || (G.L.MKB_pads = [])).push(p, q); const m = A.bare(G.foe('husk', x - 40, y)), by = A.bare(G.foe('husk', x + 52, y)), off = A.bare(G.foe('husk', x + 40, y + 36)); G.put(h, x + 34, y + 5, 0);
  await G.step(3); check(m.act && m.act.name === 'launched' && m.air, 'a pad throws a husk: its act says so', m.act && m.act.name); let hurt = null; G.hear('hurt', e => { hurt = e.hit; }); await G.until(() => A.told.length, 400);
  check(A.told.length === 1 && A.told[0].into === 'floor' && near(A.of(m)[0], (A.aoe(1.4) + 120) * D, .01) && near(m.st.stun.t, A.S(.6), .02), 'its crash: 1.4 hits and 12% of its life, dazed', [A.of(m), (A.aoe(1.4) + 120) * D]);
  check(near(A.of(by)[0], A.aoe(.8) * D, .01) && !A.of(off).length && by.vx > 60 && by.air, 'and .8 to the one beside it, which flies; none to one further off', [A.of(by), A.aoe(.8) * D, by.vx]); check(hurt && near(hurt.amount, m.dmg * .8, .001) && hurt.src === m, 'and .8 of its own blow to the hero under it', hurt && hurt.amount);
  await G.step(200); check(A.told.length === 1 && !m.act && m.z === 0, 'once, and it is on its feet again', [A.told.length, m.act && m.act.name]);
  A.fresh(); G.L.things.push(p, q); G.L.MKB_pads.push(p, q); G.put(h, x, y + 60, 0); const b = G.foe('burrower', x - 40, y, { mind: true }); await G.step(3); check(b.act && b.act.name === 'launched', 'a burrower too', b.act && b.act.name); await G.until(() => A.told.length, 400); G.L.MKB_pads.length = 0; const s0 = b.ai.state; await G.step(500); check(['up', 'dive', 'hunt', 'mark', 'burst', 'lurk'].includes(s0) && b.ai.state !== undefined && (b.ai.state !== s0 || b.hp > 0), 'and its mind goes on after (it stood for ever in a state it does not know)', [s0, b.ai.state]);

  // caught out of its flight, held low, and thrown on out of it: the pad's crash is not to come
  const up = async id => { A.fresh(); G.L.things.push(p, q); G.L.MKB_pads.push(p, q); G.put(h, x, y - 14, Math.PI / 2); h.inv = 99; const z = A.bare(G.foe(id, x - 40, y, { mind: id === 'warden' })); if (id === 'warden') { z.ai.aware = z.alarmed = false; z.facing = Math.PI; } await G.step(3); G.L.MKB_pads.length = 0; await G.step(40); return z; };
  let z = await up('husk'); const high = z.z; h.act = { name: 't_carry', holds: z, t: 0, moveK: 0, cancel: false, rig: { hold: [6, 14, 5, 8] }, update: () => true }; const c = A.F.holdFoe(z, h); await G.step(200); check(high > 20 && c && z.act === c && !A.told.length && z.hp === z.maxHp, 'caught out of a pad\'s flight and held low before him it takes no crash there', [high, z.act && z.act.name, A.told.map(t => t.into), z.maxHp - z.hp]);
  z = await up('husk'); A.F.flingFoe(z, { by: h, ang: 0, speed: 60, up: 60 }); await G.step(300); check(A.told.length === 1 && A.of(z).length === 1 && near(A.of(z)[0], (A.aoe(1.4) + 120) * D, .01), 'thrown on out of it, one crash: the throw\'s', [A.told.map(t => t.into), A.of(z)]);
  // a Warden on its beat, that knows of nobody
  const mind = w => w.ai.wd.mind; z = await up('warden'); G.put(h, x, y + 60, 0); check(mind(z).level >= mind(z).alert && z.act, 'a Warden off a pad knows of him before it is down', [mind(z).level, mind(z).alert]);
  for (const way of ['thrown', 'held']) { A.fresh(); G.put(h, x - 60, y, 0); h.inv = 99; z = A.bare(G.foe('warden', x - 46, y, { mind: true })); z.ai.aware = z.alarmed = false; z.facing = 0; await G.step(3); const calm = mind(z).state; if (way === 'thrown') A.F.flingFoe(z, { by: h, ang: 0, speed: 160, up: 60 }); else { h.act = { name: 't_carry', holds: z, t: 0, moveK: 0, cancel: false, rig: { hold: [6, 14, 5, 8] }, update: () => true }; A.F.holdFoe(z, h); await G.step(20); A.F.letGoFoe(z); h.act = null; } const woke = await G.until(() => { if (!z.act) z.facing = Math.atan2(z.y - h.y, z.x - h.x); return ['search', 'alert'].includes(mind(z).state); }, 400), l = mind(z).last; check(calm === 'calm' && woke > 0 && l && Math.hypot(l.x - h.x, l.y - h.y) < 20, `one ${way} by him goes to look for him where he stands, though it never saw him`, [calm, woke, mind(z).state, l]); }
}

/* ---------- the ice (46-mechanics-a.js) ---------- */
{
  const A = await deep(6), { G, X, h, D } = A, L = G.L, M = L.map, w = G.find((wx, wy) => [0, -16, -32, -48, -64].every(d => X.botWalkable(L, wx + d, wy)) && !M.walkable(Math.floor((wx + 16) / 16), Math.floor(wy / 16))), glides = m => { m.arch = Object.assign(Object.create(m.arch), { ai() {} }); return m; }, ice = () => { for (let k = 0; k < 5; k++) M.setFloor(Math.floor(w[0] / 16) - k, Math.floor(w[1] / 16), 'ice'); };
  ice(); A.fresh(); G.put(h, w[0] - 70, w[1], 0); let m = glides(A.bare(G.foe('husk', w[0] - 26, w[1]))); X.dealDamage(m, { src: h, amount: 1, kb: 260, ang: 0 }); A.hits.length = 0; await G.until(() => A.told.length, 200); const t = A.told[0], k = t && Math.min(1.8, Math.max(.6, t.speed / 170));
  check(t && t.into === 'wall' && near(A.of(m)[0], (A.fire(1.1) * k + 50) * D, .01) && near(m.st.stun.t, A.S(.8 * k), .02), 'on the ice into a wall: 1.1 hits by its speed and 5% of its life', t && [t.into, t.speed, A.of(m), (A.fire(1.1) * k + 50) * D]);
  A.fresh(); const keg = G.thing('keg', w[0] - 20, w[1]); m = glides(A.bare(G.foe('husk', w[0] - 58, w[1]))); X.dealDamage(m, { src: h, amount: 1, kb: 260, ang: 0 }); await G.until(() => A.told.length, 200); check(A.told[0] && A.told[0].into === 'thing' && A.told[0].who === keg && keg.fuse >= 0 && keg.src === h, 'into a keg: it lights, his', [A.told.map(q => q.into), keg.fuse]);
  A.fresh(); m = A.bare(G.foe('husk', w[0] - 58, w[1])); const o = A.bare(G.foe('husk', w[0] - 38, w[1])); X.dealDamage(m, { src: h, amount: 1, kb: 260, ang: 0 }); await G.until(() => A.told.length, 200); check(A.told[0].into === 'foe' && A.told[0].who === o && near(A.of(o)[0], A.fire(.45) * D, .01) && o.vx > 40, 'and it bowls the next one over: .45', [A.told.map(q => q.into), A.of(o), A.fire(.45) * D]);

  /* ---------- the Spinning Kick (26-skills-melee.js) ---------- */
  const learn = () => { h.level = Math.max(h.level, 30); h.skills.kick = h.skills.kick || { rank: 1 }; h.slots[1] = 'kick'; h.cds = {}; h.ember = h.maxEmber; h.act = null; }; learn(); const kick = async () => { learn(); h.aim = h.facing = 0; G.press(h, 's1'); return G.until(() => A.told.length, 260); }, own = c => X.skillCtx(h, 'kick', 1).hit(c).amount;
  if (!check(!!X.REG.skills.kick, 'the kick is there')) done();
  for (let q = 0; q < 5; q++) M.setFloor(Math.floor(w[0] / 16) - q, Math.floor(w[1] / 16), null); A.fresh(); m = A.bare(G.foe('husk', w[0] - 26, w[1])); G.put(h, w[0] - 38, w[1], 0); await kick(); const c = A.told[0]; const last = A.of(m).at(-1);
  check(c && c.into === 'wall' && near(last, own(.6) * D, .02) && near(m.st.stun.t, A.S(.9), .03), 'kicked into a wall: .6 of it, dazed', c ? [c.into, A.of(m), own(.6) * D] : 'no crash');
  await G.step(240); A.fresh(); m = A.bare(G.foe('husk', w[0] - 56, w[1])); const n = A.bare(G.foe('husk', w[0] - 34, w[1])); G.put(h, w[0] - 68, w[1], 0); await kick(); const f = A.told[0]; check(f && f.into === 'foe' && f.who === n && near(A.of(n)[0], own(.9) * D, .02) && near(A.of(m).at(-1), own(.3) * D, .02) && n.vx > 60, 'into the next one: .9 to it and .3 to itself', f ? [f.into, A.of(n), own(.9) * D, A.of(m), own(.3) * D] : 'no crash');
  await G.step(240); A.fresh(); const k2 = G.thing('keg', w[0] - 28, w[1]); m = A.bare(G.foe('husk', w[0] - 56, w[1])); G.put(h, w[0] - 68, w[1], 0); await kick(); const g = A.told[0]; check(g && g.into === 'thing' && g.who === k2 && k2.fuse >= 0, 'into a keg: it lights', g ? [g.into, k2.fuse] : 'no crash');
}

/* ---------- what stands about, by a thrown body: each depth's own things as its mechanic makes them ---------- */
for (const [depth, kind, name, answers] of [[1, 'keg', 'a keg lights', t => t.fuse >= 0], [7, 'nest', 'a nest is struck', t => t.hp < t.maxHp || t.dead], [6, 'rime', 'a rime crystal bursts', t => t.grow < 1], [8, 'pylon', 'a pylon charges', t => t.charge > 0], [5, 'vent', 'a vent goes off', t => t.st !== 'idle'],
  [11, 'MKB_lantern', 'a lantern swings', t => Math.abs(t.swv) > 0 || Math.abs(t.sw) > 0], [12, 'MKB_altar', 'an altar drinks', t => t.charge < 1], [10, 'bst_egg', 'an egg breaks', t => t.dead], [10, 'bst_cocoon', 'a cocoon breaks', t => t.dead]]) {
  const G = await game({ depth, keep: true }), { X, h } = G, F = G.page.window.__edFoe, all = G.L.things.filter(t => t.kind === kind); if (!check(all.length, `depth ${depth} has its ${kind}`, G.L.things.map(t => t.kind).slice(0, 9))) continue;
  X.ED.foes.length = 0; await G.step(60); let done1 = false, tried = 0;
  for (const t of all) {   // (one with room to throw at it)
    const a = [0, .8, 1.6, 2.4, 3.14, -.8, -1.6, -2.4].find(q => [14, 20, 28, 36].every(d => X.botWalkable(G.L, t.x - Math.cos(q) * d, t.y - Math.sin(q) * d) && !G.L.things.some(o => o !== t && o.solid && !o.dead && Math.hypot(o.x - t.x + Math.cos(q) * d, o.y - t.y + Math.sin(q) * d) < o.r + 7))); if (a === undefined) continue; tried++;
    G.put(h, t.x - Math.cos(a) * 60, t.y - Math.sin(a) * 60, a); if (t.kind === 'MKB_lantern') { t.sw = t.swv = 0; } if (t.kind === 'vent') { t.st = 'idle'; t.cool = 0; t.t = 0; } const m = G.foe('husk', t.x - Math.cos(a) * 30, t.y - Math.sin(a) * 30); m.hp = m.maxHp = 1e5; if (answers(t)) continue;
    F.flingFoe(m, { by: h, ang: a, speed: 240, up: 50 }); const at = await G.until(() => answers(t), 60); done1 = at > 0; break;
  }
  check(done1, name, { things: all.length, tried });
}
{ const G = await game({ depth: 5, keep: true }), { X, h } = G, F = G.page.window.__edFoe, [x, y] = G.open(3), t = X.party.chest(x, y); X.ED.foes.length = 0; for (let i = 0; i < 400 && !(t && t.landed && t.hittable); i++) await G.step(1); G.put(h, t.x - 70, t.y, 0); const m = G.foe('husk', t.x - 34, t.y); m.hp = m.maxHp = 1e5; F.flingFoe(m, { by: h, ang: 0, speed: 240, up: 50 }); await G.until(() => t.opened, 80); check(t.opened, 'a chest opens', [t.solid, t.hittable, t.landed]); }
done();
