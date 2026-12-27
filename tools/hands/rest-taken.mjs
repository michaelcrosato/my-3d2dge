// One of a pack at rest is taken without a sound (src/emberdeep/33a-at-rest.js, 23-executions.js): the use button is offered from behind whoever sits or keeps watch, from any side by one that sleeps, not to
// his face, and to no beast; each in its own way (standing, on its log, where it lies), for each hero, and it wakes nobody who does not see it. The first two depths say so by the key alone. A pack that is
// gone before any of it is on its feet leaves what it had, once, and a fire nobody has kicked is his to rest by; woken, it leaves nothing of the kind. The autopilot walks in as it always did, and on touch
// his blade does not strike at them by itself.
import { game, check, tap, done } from './lib.mjs';

for (const who of ['wanderer', 'codex', 'dan']) {
  const G = await game({ depth: 1, draw: 0, search: '?character=' + who }), { X, ED } = G, R = G.page.window.__edRest, EX = G.page.window.__edExe, h = G.h; h.maxHp = h.hp = 1e7; G.hand(h); await G.step(200); let last = null; X.BUS.on('execute', e => { last = e; }, 'global');
  const lay = (kind, id = 'husk', n = 6) => { G.clear(); ED.L.RST = null; const [x, y] = G.open(4), g = Array.from({ length: n }, (_, i) => X.spawnMonster(id, x + i, y, { instant: true, level: 1 })); for (const m of g) m.pack = 77; return R.lay(g, kind) ? R.of(ED.L).packs[0] : null; };
  const by = async (m, a, d = 15) => { G.put(h, m.x + Math.cos(a) * d, m.y + Math.sin(a) * d, a + Math.PI); h.RST_v = 0; h.inv = 1e9; await G.step(2); return EX.kind(h, m); }, outer = (P, m) => Math.atan2(m.y - P.y, m.x - P.x);
  /** he takes m from there with a tap: by which finisher, or null */
  const takes = async (m, a) => { last = null; let ok = false; for (const k of [0, .5, -.5, 1, -1, 1.5, -1.5]) { if (await by(m, a + k, 13) !== 'silent') continue; const t = EX.target(h); if (t && t.m === m) { ok = true; break; } } if (!ok) return null;   // (from where it is the nearest that can be had)
    await tap(G, h); await G.until(() => h.act && h.act.name === 'execute', 40); await G.until(() => last, 300); const how = last && last.how; await G.until(() => !h.act && !m.alive, 500); return m.alive ? null : how; };

  // ---------- from where ----------
  let P = lay('beds'), w = P.all.find(m => m.RST.as === 'watch'), s = P.all.find(m => m.RST.as === 'sleeps'); const kinds = []; for (let i = 0; i < 4; i++) kinds.push(EX.kind(Object.assign(Object.create(h), { x: s.x + Math.cos(i * 1.57) * 14, y: s.y + Math.sin(i * 1.57) * 14 }), s)); check(kinds.every(k => k === 'silent'), `${who}: one that sleeps can be had from any side`, kinds);
  check(EX.kind(Object.assign(Object.create(h), { x: w.x + Math.cos(w.facing) * 14, y: w.y + Math.sin(w.facing) * 14 }), w) === null && EX.kind(Object.assign(Object.create(h), { x: w.x - Math.cos(w.facing) * 14, y: w.y - Math.sin(w.facing) * 14 }), w) === 'silent', `${who}: the one on watch from behind alone`);
  { const Q = lay('heap', 'slime'), m = Q && Q.all[0]; if (m) check(EX.kind(Object.assign(Object.create(h), { x: m.x + 12, y: m.y }), m) === null, `${who}: no slime is`); }

  // ---------- a whole camp of sleepers, one by one ----------
  P = lay('beds'); w = P.all.find(m => m.RST.as === 'watch'); const gold0 = h.gold; let how = await takes(w, w.facing + Math.PI); check(how === 'silent' && P.st < 2, `${who}: the watch is gone, and nobody is up`, [how, P.st, P.lvl]);
  const hows = []; for (const m of P.all) if (m.alive) { hows.push(await takes(m, outer(P, m))); if (P.st > 1) break; } check(hows.length === 5 && hows.every(k => k === 'sleeper'), `${who}: and each of the five who sleep, where it lies`, [hows, P.st]);
  check(P.done && P.woke === undefined, `${who}: not one of them woke`); check(ED.drops.some(d => d.kind === 'item') && ED.drops.length + (h.gold > gold0 ? 1 : 0) >= 3, `${who}: what they had is his`, [ED.drops.map(d => d.kind), h.gold - gold0]); { const n = ED.drops.length; await G.step(60); check(ED.drops.length <= n, `${who}: once`, [n, ED.drops.length]); }

  // ---------- at the fire ----------
  P = lay('fire'); const t = P.all.find(m => m.RST.as === 'tells'); how = await takes(t, t.facing + Math.PI); check(how === 'seated', `${who}: one on his log is had as he sits`, how); check(P.fire.use.can(h, P.fire.use) === false, `${who}: the fire is theirs while they are there`);
  for (const m of P.all) if (m.alive) X.dealDamage(m, { src: h, amount: 1e9, el: 'phys', kb: 0, ang: 0, tags: [] }); await G.step(2); check(P.all.every(m => !m.alive) && P.done, `${who}: they are gone`); if (P.fire.st === 1) { h.hp = h.maxHp * .4; check(P.fire.use.can(h, P.fire.use), `${who}: and it is his to rest by`); h.hp = h.maxHp; }
  P = lay('fire'); ED.drops.length = 0; R.wakes(P, P.all[0], h); await G.step(130); for (const m of P.all) X.dealDamage(m, { src: h, amount: 1e9, el: 'phys', kb: 0, ang: 0, tags: [] }); await G.step(2); check(P.all.every(m => !m.alive), `${who}: a pack that got on its feet is slain as any other`); check(P.woke !== undefined && P.done, `${who}: and it is known that it woke`);

  // ---------- the first one up, even when the player changes how long that takes ----------
  if (who === 'wanderer') {
    const { restUp, restSpoils } = X.TUNE; X.TUNE.restSpoils = 1;
    for (const [up, steps] of [[1, 60], [.2, 45], [5, 150]]) {
      const Q = lay('fire', 'husk', 5); G.put(h, Q.x - 100, Q.y, 0); X.TUNE.restUp = up; R.wakes(Q, Q.all[0], h); await G.step(steps);
      const rose = Q.all.some(m => !m.act || m.act.name !== 'startles'); for (const m of Q.all) X.dealDamage(m, { src: h, amount: 1e9, el: 'phys', kb: 0, ang: 0, tags: [] });
      const tithe = ED.drops.filter(d => d.x === Q.x && d.y === Q.y && d.kind === 'item').length;
      check(Q.done && tithe === (rose ? 0 : 1), `a pack slain ${steps} steps after it wakes, rising at ×${up}: ${rose ? 'one got up and it keeps its loot' : 'all were still rising and it pays once'}`, [rose, tithe]);
    }
    Object.assign(X.TUNE, { restUp, restSpoils });
  }

  // ---------- a chest beside them ----------
  { const TR = G.page.window.__edTreasure, spot = P => { for (const d of [62, 72, 82]) for (let a = 0; a < 6.28; a += .25) { const x = P.x + Math.cos(a) * d, y = P.y + Math.sin(a) * d; if (TR.free(ED.L, x, y, 16) === true) return [x, y]; } return null; }, chest = async (what, side = 0) => { P = lay('beds'); for (const m of P.all) if (!R.sleeps(m)) m.alive = false; const at = spot(P), t = at && TR.put(at[0], at[1], what, .6); if (!t) return null; G.put(h, t.x + Math.cos(.6 + side) * 13, t.y + Math.sin(.6 + side) * 13, .6 + side + Math.PI); await G.step(20); return t; };
    let t = await chest('plain'); if (check(!!t, `${who}: a chest by a camp`)) { { const u = X.hands.useOf(h), d = ED.depth, says = n => { ED.depth = n; const w = u ? u.text(h) : ''; ED.depth = d; return /hold/i.test(w); }; check(!!u && says(3) && !says(1), `${who}: from the third depth on it says that its lid can be lifted`, u && u.text(h)); } await tap(G, h, 'interact', 150); check(t.st === 1 && P.st === 0, `${who}: held, it opens and nobody stirs`, [t.st, P.st, P.lvl]); check(ED.drops.length > 0, `${who}: and it pays as any`); 
      t = await chest('plain', Math.PI); await tap(G, h, 'interact', 150); check(t.st === 1 && P.st === 0 && Math.abs(G.E.angDiff(t.facing, Math.atan2(h.y - t.y, h.x - t.x))) < .6, `${who}: from behind it he goes round to its front first, as quietly`, [t.st, P.st, P.lvl]);
      t = await chest('plain'); await tap(G, h, 'interact', 60); await G.step(40); check(t.st === 0 && P.st === 1, `${who}: let go of too soon it claps to, and they look up, no more`, [t.st, P.st, P.lvl]);
      t = await chest('plain'); await tap(G, h, 'interact'); await G.step(60); check(t.st === 1 && P.st === 2, `${who}: kicked open, it has them up`, [t.st, P.st]);
      t = await chest('bites'); await tap(G, h, 'interact', 150); check(t.st > 1, `${who}: and one that bites, bites`, t.st); await G.until(() => !h.act, 900);
      t = await chest('plain'); for (const m of P.all) m.alive = false; await G.step(30); await tap(G, h, 'interact'); let n = 0; await G.step(60, i => { if (t.st) { n = i; return false; } }); check(t.st === 1 && n < 26, `${who}: with nobody to wake it is a kick, at once`, [t.st, n]); } }

  // ---------- the touch assist, the autopilot ----------
  if (who === 'wanderer') {
    P = lay('beds'); w = P.all.find(m => m.RST.as === 'sleeps'); await by(w, outer(P, w), 16); const I = h.bot.input; I.assist = true; I.lastDevice = 'touch'; h.bot = null; let struck = false; X.BUS.on('strike', () => { struck = true; }, 'level'); G.hand(h); h.bot.input.assist = true; h.bot.input.lastDevice = 'touch'; await G.step(90); check(!struck && P.st < 2, 'on touch his blade lets them sleep', [struck, P.st]);
    const old = EX.target(Object.assign(Object.create(h), { bot: { manual: false } })); check(!old, 'the autopilot is not offered them', old && old.kind); }
}

// ---------- a blow cuts their startle short: it is getting back up that matters ----------
for (const heroes of [1, 2]) {
  const G = await game({ depth: 1, draw: 0, heroes }), { X, ED, h } = G, R = G.page.window.__edRest, [x, y] = G.open(4); await G.step(200); X.TUNE.restSpoils = 1;
  for (const how of ['down', 'back up', 'in the air', 'on landing', 'landed', 'down again']) {
    G.clear(); ED.L.RST = null; const g = Array.from({ length: 5 }, (_, i) => G.foe('husk', x + i, y, { hp: 1000 })); for (const m of g) m.pack = 77;
    R.lay(g, 'fire'); const P = R.of(ED.L).packs[0], hit = (m, o) => X.dealDamage(m, { src: h, amount: 3, kb: 240, pins: true, ang: 0, el: 'phys', tags: ['melee'], ...o });
    G.hs.forEach((q, i) => { G.put(q, P.x - 78, P.y + i * 22, 0); q.inv = 100; }); R.wakes(P, g[0], h); await G.step(4); for (const m of g) hit(m); await G.step(36);
    const flat = g.every(m => m.act && m.act.name === 'floored');
    if (how === 'on landing') {
      const m = g[0]; for (const v of g.slice(1)) hit(v, { kb: 0, amount: 1e9, pins: false }); hit(m, { kb: 0, up: 60, pins: false });
      let paid; ED.fx.push({ update() {   // (a hit in updateFx, as a nova's: after the landing, before the step event)
        if (m.air) return true; hit(m, { kb: 0, amount: 1e9, pins: false }); paid = ED.drops.filter(d => d.kind === 'item' && d.x === P.x && d.y === P.y).length; return false;
      } });
      await G.step(80); check(flat && P.done && paid === 0, `${heroes}: a blow on the very step that one lands finds it up`, [flat, P.done, paid]); continue;
    }
    if (how === 'in the air' || how === 'landed') { hit(g[0], { kb: 0, up: 60, pins: false }); if (how === 'landed') await G.until(() => !g[0].air, 80); else await G.step(5); }
    if (how === 'back up' || how === 'down again') await G.step(1200);
    const up = g.some(m => m.alive && !m.act && !m.air), aloft = !!g[0].air;
    if (how === 'down again') { for (const m of g) hit(m); await G.step(18); }
    for (const m of g) hit(m, { kb: 0, amount: 1e9, pins: false });
    const paid = ED.drops.filter(d => d.kind === 'item' && d.x === P.x && d.y === P.y).length;
    check(flat && aloft === (how === 'in the air') && up === (how !== 'down' && !aloft) && P.done && paid === (up ? 0 : heroes), `${heroes === 1 ? 'alone' : 'in a party'}, ${how}: only a pack that never got up pays for an ambush`, [flat, up, paid]);
  }
}

done();
