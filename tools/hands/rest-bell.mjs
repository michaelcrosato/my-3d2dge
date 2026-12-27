// A Warden laid down (src/emberdeep/33a-at-rest.js): slain before it rang it lies there with its bell, and does not fade; a hold of the use button drags it by the heels, slowly, unheard, feet first; a tap
// rings its bell, once: whoever hears it and knows of nobody comes to the bell at a walk, looks about, and goes no further, or sees him, and a pack at rest is woken by it and comes too; so he can wait
// for them with a keg. Another Warden whose light falls on the body goes to see, and beside it rings; one dragged out of its light it never finds. One that has rung has nothing left to give. For each hero.
import { game, check, tap, player, note, done } from './lib.mjs';

for (const who of ['wanderer', 'codex', 'dan']) {
  const G = await game({ depth: 3, draw: 0, search: '?character=' + who }), { X, ED } = G, R = G.page.window.__edRest, EX = G.page.window.__edExe, h = G.h; h.maxHp = h.hp = 1e7; h.inv = 1e9; G.hand(h); X.TUNE.sight = .3; await G.step(200); const [x, y] = G.open(4);
  /** a Warden slain there without a sound: it, lying; rung: its bell was rung first */
  const laid = async rung => { G.clear(); ED.corpses.length = 0; ED.L.RST = null; const W = X.spawnMonster('warden', x, y, { instant: true, level: 1 }); W.facing = 0; W.ai.wd.b = null; if (rung) W.ai.wd.rung = true; G.put(h, x - 15, y, 0); await G.step(2); if (rung) X.dealDamage(W, { src: h, amount: 1e9, el: 'phys', kb: 0, ang: 0, tags: [] }); else EX.start(h, W, 'silent'); await G.until(() => !W.alive, 400); await G.until(() => !h.act, 400); await G.step(90); return W; };
  const by = async (W, d = 12) => { let best = 0, bn = -1; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; let n = d; while (n < 200 && X.botWalkable(ED.L, W.x + Math.cos(a) * n, W.y + Math.sin(a) * n)) n += 6; if (n > bn) { bn = n; best = a; } } G.put(h, W.x + Math.cos(best) * d, W.y + Math.sin(best) * d, best + Math.PI); await G.step(4); return best; };   // (on the side where the floor goes on the furthest)
  const u = W => (h.HND_u && h.HND_u.of === W ? h.HND_u : null), foes = (id, n, px, py, pack) => Array.from({ length: n }, (_, i) => { const m = X.spawnMonster(id, px + (i % 3) * 9, py + Math.floor(i / 3) * 9, { instant: true, level: 1 }); m.pack = pack; m.homeX = m.x; m.homeY = m.y; return m; });
  let rang = null; X.BUS.on('rang', e => { rang = e; }, 'global');

  // ---------- by the heels ----------
  let W = await laid(), a = await by(W); check(!!u(W), `${who}: at a Warden slain unrung the use button has something to do`, W.lies); const x0 = W.x, y0 = W.y; G.hold(h, 'interact', true); await G.step(40); check(h.act && h.act.name === 'HND_hold' && h.act.haul, `${who}: held, he has it by the heels`, h.act && h.act.name);
  let gap = 0, loud = 0, v = 0; G.push(h, Math.cos(a), Math.sin(a)); await G.step(150, () => { gap = Math.max(gap, Math.hypot(h.x - W.x, h.y - W.y)); loud = Math.max(loud, R.loud(h)); v = Math.max(v, Math.hypot(h.vx, h.vy)); }); const went = Math.hypot(W.x - x0, W.y - y0), feet = Math.cos(W.facing - Math.atan2(h.y - W.y, h.x - W.x));
  check(went > 26 && gap < 23, `${who}: it comes after him (${Math.round(went)} in a second and a quarter)`, [went, gap]); check(loud === 0 && v > 30, `${who}: unheard`, [loud, v]); check(feet > .9 && Math.cos(h.facing - Math.atan2(W.y - h.y, W.x - h.x)) > .9, `${who}: feet first, and he looks at it`, feet); check(!!W.rigState || W.lies.says, `${who}: hauled along the floor, not laid there`);
  G.push(h, 0, 0); G.hold(h, 'interact', false); await G.step(20); check(!h.act && W.lies.says === null, `${who}: let go it lies where he left it`); await G.step(120 * 20); check(ED.corpses.includes(W) && !!u(W), `${who}: and is there for as long as he wants it`, W.deadT);

  // ---------- its bell ----------
  const near = foes('husk', 5, ...far(W, 150), 5), knows = foes('husk', 1, ...far(W, 120), 6)[0]; knows.ai.aware = false; let rest = null; { const g = foes('skeleton', 5, ...far(W, 190), 9); rest = R.lay(g, 'fire') ? R.of(ED.L).packs.find(P => P.all.includes(g[0])) : null; } await by(W); await G.step(4); await tap(G, h); await G.until(() => rang, 200);
  check(rang && rang.what === 'bell' && rang.h === h && rang.n >= 6, `${who}: a tap rings its bell, and ${rang && rang.n} hear it`, rang && rang.n); await G.until(() => !h.act, 100); G.put(h, ...hidden(W)); await G.step(120); check(near.every(m => m.act && m.act.name === 'called' && !m.ai.aware), `${who}: they come to see, and know of nobody`, near.map(m => [m.act && m.act.name, m.ai.aware]));
  if (rest) check(rest.st === 2 && rest.all.every(m => !m.alive || (m.act && m.act.name === 'called')), `${who}: a pack at rest is up by it, and comes too`, [rest.st, rest.all.map(m => m.act && m.act.name)]);
  const d0 = near.map(m => Math.hypot(m.x - W.x, m.y - W.y)); await G.step(120 * 5); const d1 = near.map(m => Math.hypot(m.x - W.x, m.y - W.y)); check(d1.every((d, i) => d < Math.max(76, d0[i] - 40)), `${who}: they gather there`, [d0.map(Math.round), d1.map(Math.round)]); await G.step(120 * 10); check(near.every(m => !m.act && !m.ai.aware && Math.hypot(m.x - W.x, m.y - W.y) < 90), `${who}: look about, and stay with it`, near.map(m => [m.act && m.act.name, m.ai.aware, Math.round(Math.hypot(m.x - W.x, m.y - W.y))]));
  rang = null; ED.foes.length = 0; await by(W); await G.step(4); await tap(G, h); await G.step(160); check(!rang && !!u(W), `${who}: it rings once, and can still be dragged`, [!!rang, !!u(W)]);
  { W = await laid(); const m = foes('husk', 3, ...far(W, 90), 5); rang = null; await by(W); await tap(G, h); await G.until(() => rang, 200); await G.until(() => m.some(q => q.ai.aware), 600); check(m.some(q => q.ai.aware && !q.act), `${who}: who stays by the bell is found there`, m.map(q => [q.act && q.act.name, q.ai.aware])); }

  // ---------- another's light ----------
  if (who === 'wanderer') for (const gone of [false, true]) {
    W = await laid(); if (gone) { const b = await by(W); G.hold(h, 'interact', true); await G.step(40); G.push(h, Math.cos(b), Math.sin(b)); await G.until(() => Math.hypot(W.x - x, W.y - y) > 120 || !h.act, 900); G.push(h, 0, 0); G.hold(h, 'interact', false); await G.step(10); }
    G.put(h, ...hidden(W)); let alarm = false; X.BUS.on('alarm', e => { if (!e.by) alarm = true; }, 'level'); const w0 = gone ? Math.atan2(y - W.y, x - W.x) : 0, vx = x + Math.cos(w0) * 50, vy = y + Math.sin(w0) * 50, V = X.spawnMonster('warden', vx, vy, { instant: true, level: 1 }); V.facing = V.ai.wd.sweep = w0 + Math.PI; V.ai.wd.a = { x: vx, y: vy }; V.ai.wd.b = null; await G.until(() => alarm, 120 * 14);
    check(alarm === !gone, gone ? 'one dragged out of the light is not found' : 'another Warden finds the body, and rings', [alarm, W.RST_laid.seen, V.ai.wd.mind.state, Math.round(Math.hypot(V.x - W.x, V.y - W.y))]); if (gone) note(`${Math.round(Math.hypot(W.x - x, W.y - y))} from where it fell`);
  }

  // ---------- one that died of frost ----------
  if (who === 'wanderer') {
    G.clear(); ED.corpses.length = 0; ED.L.RST = null; W = X.spawnMonster('warden', x, y, { instant: true, level: 1 }); W.facing = 0; W.ai.wd.b = null; G.put(h, x - 15, y, 0); await G.step(2); W.hp = 1; X.dealDamage(W, { src: h, amount: 9, el: 'frost', kb: 0, ang: 0, tags: ['spell'] }); await G.step(150); const b = await by(W), had = !!u(W); G.hold(h, 'interact', true); await G.step(40); G.push(h, Math.cos(b), Math.sin(b)); await G.step(90); G.push(h, 0, 0); G.hold(h, 'interact', false); await G.step(20); check(had && W.lies.ice, 'one that died of frost has its bell, and is ice still when he has dragged it', [had, W.lies]);
    G.page.window.__edFalls.foeShatter(W, { src: h, ang: 0, dmg: 40 }); await G.step(60); await by(W); check(W.lies.bones && !u(W), 'struck to lumps of ice it has neither heels nor a bell', [!!W.lies.bones, u(W) && u(W).text(h)]); await G.step(120 * 8); check(!ED.corpses.includes(W), 'and they melt as any', W.deadT);
  }

  if (who === 'wanderer') {
    const { heroRun, corpseTime } = X.TUNE; X.TUNE.corpseTime = 1.6; W = await laid(); await by(W); await G.step(220);
    check(ED.corpses.includes(W) && !!u(W), 'the bell is still there at the shortest life of a corpse', W.deadT);
    X.TUNE.corpseTime = corpseTime; W = await laid(); await by(W);
    for (let i = 0; i < 161; i++) { const q = G.foe('husk', x + 40, y); q.alive = false; q.deadT = 0; } await G.step(10);
    check(ED.corpses.length <= 160 && ED.corpses.includes(W) && !!u(W), 'a pile of newer bodies leaves room for one with a bell', [ED.corpses.length, !!u(W)]);
    W = await laid(); const a = await by(W); X.TUNE.heroRun = 1.5;
    const m = X.spawnMonster('husk', W.x + 55 * Math.cos(a), W.y + 55 * Math.sin(a), { instant: true, level: 1 }), Q = R.put(m, 'sleeps', m.x, m.y, 0);
    await G.step(10); G.hold(h, 'interact'); await G.step(45); G.push(h, Math.cos(a), Math.sin(a)); let noise = 0;
    const listen = () => { noise = Math.max(noise, R.loud(h)); }; await G.step(95, listen); const hauled = !!(h.act && h.act.haul); G.hold(h, 'interact', false); G.push(h, 0, 0); await G.step(45, listen); X.TUNE.heroRun = heroRun;
    check(hauled && !Q.lvl && !noise, 'dragged past a sleeper at a fast run, still unheard even as he lets it go', [hauled, Q.lvl, noise]);
    W = await laid(); await by(W); rang = null; await tap(G, h); await G.until(() => h.act && h.act.name === 'RST_ring', 90); await G.step(28); G.push(h, -1, 0); await G.step(5); G.push(h, 0, 0); await G.step(120);
    check(!rang && W.RST_laid.u.at === 0, 'a step after the first stroke breaks off the bell'); await by(W); await tap(G, h); await G.step(130); check(rang && W.RST_laid.u.at === 1, 'he can kneel and try again');
  }

  // ---------- one that rang ----------
  W = await laid(true); await by(W); check(!u(W) && !W.RST_laid, `${who}: one that has rung its bell has nothing to give`, !!W.RST_laid);
  function far(Q, d) { return G.find((px, py) => X.botWalkable(ED.L, px, py) && X.botWalkable(ED.L, px + 24, py + 12) && Math.abs(Math.hypot(px - Q.x, py - Q.y) - d) < 12) || [Q.x + 40, Q.y]; }
  function hidden(Q) { return G.find((px, py) => X.botWalkable(ED.L, px, py) && Math.hypot(px - Q.x, py - Q.y) > 200 && ED.foes.every(m => Math.hypot(px - m.x, py - m.y) > 150)) || [ED.L.start.x, ED.L.start.y]; }
}

// ---------- another hero can strike the ice while he rings ----------
{
  const G = await game({ depth: 3, heroes: 2, draw: 0 }), { ED, X, hs: [h, g] } = G; await G.step(200); G.clear(); ED.L.RST = null;
  const [x, y] = G.open(4), W = X.spawnMonster('warden', x, y, { instant: true, level: 1 }); W.facing = 0; W.ai.wd.b = null; G.put(h, x - 15, y, 0); G.put(g, x + 36, y, Math.PI); await G.step(2);
  W.hp = 1; X.dealDamage(W, { src: h, amount: 9, el: 'frost', kb: 0, ang: 0, tags: ['spell'] }); await G.step(150);
  G.put(h, W.x - 12, W.y, 0); G.put(g, W.x + 24, W.y, Math.PI); g.bot.input.aimAt = [W.x - 12, W.y]; g.bot.input.aimSource = 'bot'; ED.drops.length = 0; await G.step(8);
  let rings = 0; G.hear('rang', e => { if (e.what === 'bell') rings++; }); const use = player(G, h); use(true); await G.step(5); use(false);
  const on = await G.until(() => h.act && h.act.name === 'RST_ring', 90); await G.step(26); G.hold(g, 's0'); await G.step(150);
  check(on > 0 && W.lies.bones && W.RST_laid.u.dead && !rings && !W.RST_laid.u.at, 'a friend shatters the ice as he rings: there is no bell to spend or call anybody', [on, !!W.lies.bones, rings, W.RST_laid.u.at]);
}
done();
