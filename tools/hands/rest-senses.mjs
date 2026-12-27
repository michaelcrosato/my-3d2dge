// What a pack at rest hears and sees (src/emberdeep/33a-at-rest.js), for each hero: his run and not his walk, by the stick, by keys tapped or by the key that has him creep; the one on watch what comes into
// its light and nothing behind it, and only half as far one whom the dusk hides; a bolt that rings on the stone turns its head and wakes nobody; a fight and a blast next door wake them all; a keg thrown at
// their fire they look up at, and it goes off among them. Near them each step of a run sends its ring over the floor, as far as it is heard, and a walk sends none. With nobody near nothing of it is worked out.
import { game, check, tap, done } from './lib.mjs';

for (const who of ['wanderer', 'codex', 'dan']) {
  const G = await game({ depth: 1, draw: 0, search: '?character=' + who }), { X, ED } = G, R = G.page.window.__edRest, h = G.h; h.maxHp = h.hp = 1e7; h.inv = 1e9; const I = G.hand(h);
  /** a pack of n laid to rest on the widest floor; and a place d from its middle, in a line with it, on open floor: the way that is free the furthest, or that comes nearest to angle a */
  const lay = (kind, id = 'husk', n = 6) => { G.clear(); ED.L.RST = null; const [x, y] = G.open(4), g = Array.from({ length: n }, (_, i) => X.spawnMonster(id, x + i, y, { instant: true, level: 1 })); for (const m of g) m.pack = 77; R.lay(g, kind); return R.of(ED.L).packs[0]; };
  const free = (P, a) => { let d = 34; while (d < 260 && X.botWalkable(ED.L, P.x + Math.cos(a) * d, P.y + Math.sin(a) * d)) d += 5; return d; }, ways = P => Array.from({ length: 32 }, (_, i) => i / 32 * Math.PI * 2).sort((a, b) => free(P, b) - free(P, a));
  const from = (P, a, d) => { G.put(h, P.x + Math.cos(a) * d, P.y + Math.sin(a) * d, a + Math.PI); h.RST_v = 0; h.act = null; I.stop && I.stop(); };
  /** he goes in at so much of his stick, or by each: what he does at step i; how near he was as they stirred and as they woke, or that he got to within `to` of the middle */
  const goes = async (P, a, to, each) => { let stir = null, woke = null; await G.step(1400, i => { each(i, Math.cos(a + Math.PI), Math.sin(a + Math.PI)); const d = Math.hypot(h.x - P.x, h.y - P.y); if (P.st === 1 && stir === null) stir = d; if (P.st > 1) { woke = d; return false; } return d > to; }); G.push(h, 0, 0); return { stir, woke, d: Math.hypot(h.x - P.x, h.y - P.y) }; };

  // ---------- ears: a wall of bones that sleep, none on watch ----------
  let P = lay('wall', 'skeleton', 5), kind = 'wall'; if (!P) { P = lay('beds', 'husk', 5); kind = 'beds'; } const deaf = Q => { for (const m of Q.all) if (m.RST.as === 'watch') { m.alive = false; ED.foes.splice(ED.foes.indexOf(m), 1); } return Q; }; deaf(P); const again = () => deaf(kind === 'wall' ? lay('wall', 'skeleton', 5) : lay('beds', 'husk', 5)), a = ways(P)[0], far = Math.min(190, free(P, a) - 6);
  from(P, a, far); let r = await goes(P, a, 14, (i, x, y) => G.push(h, x, y)); check(r.woke !== null && r.stir > r.woke && r.woke < 90, `${who}: run at, they stir (${Math.round(r.stir)} off) and are up (${Math.round(r.woke)})`, r);
  P = again(); from(P, a, far); r = await goes(P, a, 22, (i, x, y) => G.push(h, x * .5, y * .5)); check(r.stir === null && r.d < 24, `${who}: at a walk he comes to them unheard`, r);
  P = again(); from(P, a, far); r = await goes(P, a, 22, (i, x, y) => (i % 30 < 13 ? G.push(h, x, y) : G.push(h, 0, 0))); check(r.woke === null && r.d < 24, `${who}: and with his keys tapped, four times a second`, r);
  P = again(); from(P, a, far); await G.step(2); await tap(G, h, 'walk'); await G.step(2); r = await goes(P, a, 22, (i, x, y) => G.push(h, x, y)); check(r.stir === null && r.d < 24 && h.RST_soft, `${who}: and by the key that has him creep`, [r, h.RST_soft]);
  h.speedMul = 1.6; P = again(); from(P, a, far); r = await goes(P, a, 22, (i, x, y) => G.push(h, x, y)); check(r.stir === null, `${who}: however quick his boots are`, r); h.speedMul = 1; h.RST_soft = false;

  P = again(); from(P, a, far); h.speedMul = 1.5; I.lastDevice = 'gamepad'; r = await goes(P, a, 15, (i, x, y) => G.push(h, x * .5, y * .5)); await G.step(45);
  check(!P.lvl && r.stir === null && r.d < 18, `${who}: even in quick boots half a stick is a walk, and no sound as he stops`, [r, P.lvl]); h.speedMul = 1; I.lastDevice = 'keyboard';

  // ---------- his steps ----------
  P = again(); from(P, a, Math.min(far, 120)); const S = ED.L.RST; let rings = 0, wide = 0; r = await goes(P, a, 14, (i, x, y) => { G.push(h, x, y); for (const q of S.rings) if (!q.seen) { q.seen = true; rings++; wide = Math.max(wide, q.r); } }); check(rings >= (who === 'codex' ? 1 : 2) && Math.abs(wide - R.loud(h)) < 40 && wide <= X.TUNE.restEar * R.RST.most, `${who}: each step of the run sends a ring, as wide as it is heard (${rings}, ${Math.round(wide)})`, [rings, wide]);
  P = again(); from(P, a, Math.min(far, 120)); S.rings.length = 0; rings = 0; const S2 = ED.L.RST; r = await goes(P, a, 40, (i, x, y) => { G.push(h, x * .5, y * .5); rings += S2.rings.length; }); check(rings === 0, `${who}: a walk sends none`, rings); { from(P, a, 60); G.push(h, .4, 0); await G.step(40); const s = h.rigState || {}; check(s.crouch || s.pose === 'crouch', `${who}: he goes low by them`, [s.crouch, s.pose]); G.push(h, 0, 0); }

  // ---------- eyes: the one on watch ----------
  P = lay('fire'); let w = P.all.find(m => m.RST.as === 'watch'); check(!!w, `${who}: a fire has one on watch`, P.all.map(m => m.RST.as)); if (w) {
    const stand = async (Q, m, off, d, secs) => { let t = -1; m.RST.t = null; m.RST.face = m.facing; const f = m.facing, turn = R.RST.turn; R.RST.turn = .001; G.put(h, m.x + Math.cos(f + off) * d, m.y + Math.sin(f + off) * d, 0); h.RST_v = 0; await G.step(Math.round(secs * 120), i => { if (Q.st > 1) { t = i / 120; return false; } }); R.RST.turn = turn; return t; };
    const look = (Q, m) => { for (let i = 0; i < 24; i++) { m.facing = i / 24 * Math.PI * 2; if ([30, 45, 60, 74].every(d => X.botWalkable(ED.L, m.x + Math.cos(m.facing) * d, m.y + Math.sin(m.facing) * d) && Q.all.every(q => q === m || Math.hypot(q.x - m.x - Math.cos(m.facing) * d, q.y - m.y - Math.sin(m.facing) * d) > 26))) return true; } return false; };
    check(look(P, w), `${who}: there is floor before it`); let t = await stand(P, w, 0, 70, 4); check(t > .4 && t < 2.4, `${who}: in its light he is noticed, and it takes a moment (${t.toFixed(2)} s)`, t); check(P.first === w && P.by === h, `${who}: it is the watch that woke them, and he whom it saw`, [P.first && P.first.RST.as, !!P.by]);
    P = lay('beds'); w = P.all.find(m => m.RST.as === 'watch'); look(P, w); t = await stand(P, w, Math.PI * .8, 20, 3); check(t < 0, `${who}: behind it he is not seen`, t);
    P = lay('fire'); w = P.all.find(m => m.RST.as === 'watch'); look(P, w); const T = G.page.window.__edTreasure; T.grant(h, 'dusk', ED.L); t = await stand(P, w, 0, 70, 3); check(t < 0, `${who}: nor in its light, with the dusk about him`, t); T.strip(h); }

  // ---------- a clatter, a fight, a blast, a keg ----------
  P = lay('fire'); w = P.all.find(m => m.RST.as === 'watch'); if (w) { G.put(h, ...far180(P)); await G.step(4); const x = w.x + Math.cos(w.facing + 2.2) * 40, y = w.y + Math.sin(w.facing + 2.2) * 40, f0 = w.facing; R.noise(x, y, R.RST.clatter, 0); await G.step(100); const to = Math.atan2(y - w.y, x - w.x), off = Math.abs(Math.atan2(Math.sin(w.facing - to), Math.cos(w.facing - to)));
    check(P.st === 1 && off < .3, `${who}: what rings on the stone turns the head of the one on watch`, [P.st, off]); for (let i = 0; i < 6; i++) { R.noise(x, y, R.RST.clatter, 0); await G.step(20); } check(P.st === 1, `${who}: and wakes nobody, however often`, P.st); await G.step(1100); check(P.st === 0 && P.all.every(m => R.still(m)), `${who}: they forget it`, [P.st, P.lvl]); }
  P = again(); G.put(h, ...far180(P)); await G.step(4); for (let i = 0; i < 9 && P.st < 2; i++) { R.noise(P.x + 40, P.y, R.RST.blow); await G.step(20); } check(P.st === 2, `${who}: a fight next door has them up`, P.st);
  P = lay('fire'); G.put(h, ...far180(P)); await G.step(4); check(P.near, `${who}: he is near enough for them to have a mind`); { const k = G.thing('keg', P.x + 5, P.y + 6); let looked = false, st = 0; await G.step(90, () => { if (P.st === 1) looked = true; st = P.st; return P.st < 2; }); check(looked && st === 2 && k.dead, `${who}: a keg in their fire has them stare at it, and goes off`, [looked, st, k.dead]); }

  // ---------- nobody near ----------
  P = again(); const out = G.find((x, y) => X.botWalkable(ED.L, x, y) && Math.hypot(x - P.x, y - P.y) > R.RST.near + 30); if (out) { G.put(h, ...out); await G.step(40); check(!P.near && P.lvl === 0, `${who}: with nobody near they have none`); }
  { P = again(); const was = R.RST.out, away = G.find((x, y) => X.botWalkable(ED.L, x, y) && Math.hypot(x - P.x, y - P.y) > R.RST.near + 60); R.RST.out = R.RST.near + 40;   // (540, which no picture shows; a depth is not always so wide)
    if (away) { let n = 0; for (const m of P.all) if (m.rig) { const u = m.rig.update; m.rig.update = function (...q) { n++; return u.apply(this, q); }; } G.put(h, ...away); X.game.cam.snap = true; await G.step(60); n = 0; const t0 = P.all.map(m => m.act.t); await G.step(240); check(n === 0 && P.all.every((m, i) => m.act.t === t0[i]), `${who}: and further off than any picture shows they have no step at all`, [n, P.all.map((m, i) => m.act.t - t0[i])]);
      const m = P.all.find(q => q.alive); m.st.burn = { t: 2, p: 1 }; X.dealDamage(m, { src: null, amount: 1, el: 'fire', kb: 0, ang: 0, tags: [] }); await G.step(200); check(P.st === 2 && P.all.every(q => !q.alive || !R.still(q)), `${who}: but whatever strikes one of them has them up all the same`, P.st); } R.RST.out = was; check(!!away, `${who}: there is a place so far off`); }
  function far180(Q) { const b = ways(Q)[0], d = Math.min(200, free(Q, b) - 6); return [Q.x + Math.cos(b) * d, Q.y + Math.sin(b) * d, b + Math.PI]; }
}
done();
