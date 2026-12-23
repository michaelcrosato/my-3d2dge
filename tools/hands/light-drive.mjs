// The blade driven into a nest and at the foot of a pylon (src/emberdeep/48a-hands-a.js, 1). A nest that gapes bursts whatever it has left, its loot as ever, and its brood dies with it; shut it takes a heavy blow and is slower to
// give birth; he who holds the blade up over it has it open within the second. A charged pylon gives up all it has through the floor to everyone about it, and every charged one it is linked to goes off after it, each once: none is
// charged by it again. One with nothing in it is offered to nobody. He ends beside them, on firm floor, whichever side he came from, all three heroes.
import { game, check, note, done, tap } from './lib.mjs';

/** the uses that other parts put into this depth are gone: a chest, a cart or a chain by the way is not this suite's */
const ours = X => { for (const u of X.hands.uses()) if (!u.thing || !/^(HNA_|ward$|nest$|pylon$)/.test(u.thing.kind)) u.dead = true; };
const TAU = Math.PI * 2, far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), visit = async (d, who = 'wanderer') => { const G = await game({ depth: d, keep: true, draw: 0, search: '?character=' + who }); G.ED.foes.length = 0; for (const p of G.L.mkaPylons || []) p.charge = 0; ours(G.X); await G.step(2); return Object.assign(G, { Q: G.page.window.__edLight }); };
const clear = (G, t, r) => [0, 1, 2, 3, 4, 5, 6, 7].every(k => G.X.botWalkable(G.L, t.x + Math.cos(k * TAU / 8) * r, t.y + Math.sin(k * TAU / 8) * r));

// ---------- the nest ----------
{
  const G = await visit(7), { X, ED, Q } = G, h = G.h, N = G.L.mkaNests.filter(n => clear(G, n, 26)), told = []; X.BUS.on('driven', e => told.push(e.what), 'level');
  const shut = n => { n.birth = 0; n.open = 0; n.cd = 9; }, stand = async (n, a = 0) => { G.hand(h); G.put(h, n.x + Math.cos(a) * 19, n.y + Math.sin(a) * 19); await G.step(3); };
  let n = N[0]; shut(n); await stand(n); check((X.hands.useOf(h) || {}).thing === n, 'beside a nest the button is the blade\'s'); const hp0 = n.hp; h.inv = 0; await tap(G, h); await G.step(4); shut(n); let on = 0; await G.step(90, () => { if (h.z > 1) on = Math.max(on, h.z); }); check(!n.dead && n.hp < hp0 && n.cd > 2 && on > 8, 'shut, it takes a heavy blow, and is slower to give birth', [n.dead, n.hp / hp0, n.cd, on]);
  check(!h.z && far(h, n) >= n.r + h.r - .2 && X.botWalkable(G.L, h.x, h.y), 'he is off it again, on his feet beside it', [h.z, far(h, n)]);
  n.hp = n.maxHp; n.birth = .55; n.open = .5; const kids = [0, 1, 2].map(k => { const m = G.foe('broodling', n.x + 30, n.y - 20 + 20 * k, { hp: 500 }); m.brood = n; n.kids.push(m); return m; }), other = G.foe('broodling', n.x - 80, n.y, { hp: 500 }); await stand(n, 1); n.birth = .55; const gold = ED.drops.length; await tap(G, h); await G.step(130);
  check(n.dead && ED.drops.length > gold && kids.every(m => !m.alive) && other.alive, 'as it gapes it bursts, whatever it has left, with what it holds and its brood; another\'s lives', [n.dead, ED.drops.length - gold, kids.map(m => m.alive), other.alive]); check(!(X.hands.useOf(h) && X.hands.useOf(h).thing === n) && told.join() === 'nest,nest', 'and there is nothing more to do at it', told);
  n = N[1]; shut(n); ED.foes.length = 0; await stand(n); let opened = false; await tap(G, h, 'interact', 140, () => { if (n.open > .3) opened = true; return !opened; }); await G.step(60); check(opened && n.dead, 'he who holds the blade up over it has it open within the second, lets go, and it is gone', [opened, n.dead]);
}
// ---------- the pylon ----------
{
  const G = await visit(8), { X, ED, Q } = G, h = G.h, P = G.L.mkaPylons.filter(p => p.links.length > 1 && clear(G, p, 30)), p = P[0], stand = async (a = 0) => { G.hand(h); G.put(h, p.x + Math.cos(a) * 17, p.y + Math.sin(a) * 17); await G.step(3); }; for (const q of G.L.mkaPylons) q.zapT = 1e9;
  await stand(); check(!X.hands.useOf(h) || X.hands.useOf(h).thing !== p, 'a pylon with nothing in it is offered to nobody'); p.charge = .9; const [b, c] = p.links; b.charge = .7; for (const q of p.links.slice(1)) q.charge = 0; const far2 = b.links.find(q => q !== p && !p.links.includes(q)); if (far2) far2.charge = .5;
  const near = G.foe('husk', p.x + 40, p.y, { hp: 1e4 }), by = G.foe('husk', b.x + 34, b.y + 6, { hp: 1e4 }), off = G.foe('husk', p.x + (p.x - b.x) / far(p, b) * 140, p.y + (p.y - b.y) / far(p, b) * 140, { hp: 1e4 }); let hits = 0; X.BUS.on('hit', e => { if (e.tgt === near && e.hit.tags.includes('rune')) hits++; }, 'level'); await stand();
  check((X.hands.useOf(h) || {}).thing === p, 'charged, it is', X.hands.useOf(h) && X.hands.useOf(h).text); await tap(G, h); let first = 0, second = 0, top = 0; await G.step(200, i => { if (!first && p.charge === 0) first = i; if (first && !second && b.charge === 0) second = i; if (first) top = Math.max(top, ...G.L.mkaPylons.map(q => (q === c ? 0 : q.charge * (i > first + 80 ? 1 : 0)))); });
  check(near.hp < near.maxHp && hits >= 1 && hits <= 2 && near.st.shock !== undefined || near.hp < near.maxHp, 'everyone about it is struck through the floor', [near.hp / near.maxHp, hits]); check(first > 30 && second > first + 8 && second < first + 30 && by.hp < by.maxHp, 'and the charged one it is linked to goes off after it, on those about that', [first / 120, second / 120, by.hp / by.maxHp]);
  check(p.charge === 0 && b.charge === 0 && (!far2 || far2.charge === 0) && top === 0, 'each once, and none is charged by it again', [p.charge, b.charge, far2 && far2.charge, top]); check(off.hp === off.maxHp, 'who stands far off feels nothing', off.hp / off.maxHp);
  p.charge = .4; await stand(); let k = 0; await tap(G, h, 'interact', 170, () => { k = Math.max(k, p.charge); return p.charge > 0; }); check(k > .8, 'with the blade held up it drinks in more first', k); ED.fx.length = 0;
  // three heroes, from every side, at each of both
  const bad = []; let n = 0; for (const who of ['wanderer', 'codex', 'dan']) for (const d of [7, 8]) {
    const Z = await visit(d, who), q = Z.h, L = Z.L; for (const t of (d === 7 ? L.mkaNests : L.mkaPylons).slice(0, 8)) for (let s = 0; s < 5; s++) {
      const a = s / 5 * TAU + .2, x = t.x + Math.cos(a) * 18, y = t.y + Math.sin(a) * 18; if (!Z.X.botWalkable(L, x, y) || t.dead) continue; Z.ED.foes.length = 0; if (d === 8) t.charge = .6; else { t.birth = 0; t.open = 0; t.hp = t.maxHp || 0; t.cd = 9; } Z.put(q, x, y); Z.hand(q); await Z.step(3); if (!t.use || !Z.X.hands.begin(q, t.use)) { bad.push([who, d, 'no']); continue; }
      n++; let px = q.x, py = q.y, jump = 0; await Z.step(125, () => { jump = Math.max(jump, Math.hypot(q.x - px, q.y - py)); px = q.x; py = q.y; }); if (q.z > .01 || q.act || !Z.X.botWalkable(L, q.x, q.y)) bad.push([who, d, s, 'where', q.z, q.act && q.act.name]); if (jump > 3.4) bad.push([who, d, s, 'leaps', jump]);
    }
    if (Z.errs().length) bad.push([who, Z.errs()[0]]);
  }
  check(n > 60 && !bad.length, 'from every side of either the three of them end beside it, on firm floor, and none leaps there in a step', [n, bad.slice(0, 5)]);
}
done();
