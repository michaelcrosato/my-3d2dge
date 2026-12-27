// Where packs rest (src/emberdeep/33a-at-rest.js, the placer rest): a depth has some, the first two one for sure, a fire, the first that is met; they are foes that stood there before, none more and none
// fewer, as strong as they were; off the landing and the waystone, no watch's light on the landing, no camp on another nor on a powder keg; the way through stays open; the same on every copy of a shared
// world, whichever view its player has; none where nothing new may stand, and none with the share at nought. Each has a seat or a bed of his own there, no wall between him and what they lie round, and no camp is
// where the tide comes over it.
import { game, check, note, done } from './lib.mjs';

const G = await game({ depth: 1, keep: true, draw: 0 }), { X, ED } = G, R = G.page.window.__edRest; let got = 0; X.BUS.on('levelStart', () => { got++; }, 'global');
const visit = async (d, v = 1) => { got = 0; ED.hero.visits = { [d]: v - 1 }; X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => got, 60); return ED.L; }, dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const said = L => (L.RST ? L.RST.packs : []).map(P => [P.kind, Math.round(P.x), Math.round(P.y), P.all.map(m => `${m.kind} ${m.RST.as} ${m.x.toFixed(1)} ${m.y.toFixed(1)}`)]), foes = () => ED.foes.map(m => [m.kind, Math.round(m.maxHp), m.level, m.elite, (m.affixes || []).join('+')]).sort().join('|');
const packs = () => new Set(ED.foes.map(m => m.pack).filter(Boolean)).size, share = X.TUNE.restShare;

{ let levels = 0, all = 0, rest = 0, bad = [], kinds = {}, first = 0, seen = 0;
  for (let d = 1; d <= 14; d++) for (let v = 1; v <= (d < 3 ? 6 : 2); v++) {
    const L = await visit(d, v), S = said(L), Q = L.RST ? L.RST.packs : [], at = `${d}.${v}`; levels++; all += packs(); rest += Q.length; for (const P of Q) kinds[P.kind] = (kinds[P.kind] || 0) + 1;
    if (d < 3) { first++; if (Q.length && Q[0].kind === 'fire' && Q[0].all.length > 3) seen++; else bad.push(at + ': no fire to be met first'); }
    for (const P of Q) {
      if (dist(P, L.start) < R.RST.off - 1) bad.push(at + ': at the landing'); if (L.exit && dist(P, L.exit) < 83) bad.push(at + ': at the waystone'); if (Q.some(q => q !== P && dist(q, P) < 100)) bad.push(at + ': one camp on another');
      if (P.fire && L.things.some(t => t.kind === 'keg' && !t.dead && dist(t, P) < 28)) bad.push(at + ': a keg in the fire');
      for (const m of P.all) {
        if (!X.botWalkable(L, m.x, m.y)) bad.push(`${at}: ${m.RST.as} stands where nobody can`); if (m.boss || m.elite === 2 || m.arch.noPack) bad.push(`${at}: ${m.kind} at rest`); if (!R.still(m) || m.ai.aware) bad.push(`${at}: ${m.RST.as} is awake`);
        if (m.RST.as === 'watch' && dist(m, L.start) < X.TUNE.restEye + 20 && L.map.los(m.x, m.y, L.start.x, L.start.y)) bad.push(at + ': the watch looks at the landing');
      }
      if (P.all.some(m => ED.foes.filter(q => q.pack === m.pack).length !== P.all.length)) bad.push(at + ': half a pack');
    }
  }
  check(!bad.length, `${rest} packs of ${all} rest in ${levels} levels, each where it may`, bad.slice(0, 8)); check(seen === first, 'each of the first two depths has a fire to be met first', [seen, first]); check(rest / all > .14 && rest / all < .32, `one in four or five (${(all / rest).toFixed(1)})`, rest / all);
  check(Object.keys(kinds).length >= 6, 'and each kind of camp turns up', kinds); note(JSON.stringify(kinds)); }

// ---------- the same foes, the same way through ----------
for (const [d, v] of [[1, 1], [2, 3], [6, 1], [9, 2]]) {
  X.TUNE.restShare = 0; const L0 = await visit(d, v), bare = foes(), none = said(L0), way = X.MKB_reach ? X.MKB_reach(L0) : null; X.TUNE.restShare = share; const L1 = await visit(d, v), laid = said(L1), view = X.game.view.id;
  check(!none.length && laid.length > 0, `depth ${d}: with the share at nought none rests, else ${laid.length}`, [none.length, laid.length]); check(foes() === bare, `depth ${d}: the same foes, as many and as strong`); if (way !== null) check(X.MKB_reach(L1) === way, `depth ${d}: as much floor is reached`, [way, X.MKB_reach(L1)]);
  const again = said(await visit(d, v)); X.game.setView('topdown'); const other = said(await visit(d, v)); X.game.setView(view); check(JSON.stringify(laid) === JSON.stringify(again), `depth ${d}: the same again`); check(JSON.stringify(laid) === JSON.stringify(other), `depth ${d}: the same for whoever looks from above`, laid.map((q, i) => (JSON.stringify(q) !== JSON.stringify(other[i]) ? [q, other[i]] : 0)).filter(Boolean));
}
for (const [d, v] of [[1, 3], [9, 3]]) { X.TUNE.restShare = 1; const view = X.game.view.id, iso = said(await visit(d, v)); X.game.setView('topdown'); const top = said(await visit(d, v)); X.game.setView(view); X.TUNE.restShare = share; check(iso.length > 4 && JSON.stringify(iso) === JSON.stringify(top), `depth ${d}: nor do its bats, each on a wall that this view shows, move anybody`, iso.filter((q, i) => q !== top[i]).slice(0, 2)); }   // (said's words of each pack)
{ const bad = []; let n = 0; for (const [d, v] of [[7, 8], [87, 7], [105, 8], [18, 2], [24, 1], [28, 1], [28, 2], [32, 1], [36, 2], [44, 1], [47, 2], [54, 1]]) { const L = await visit(d, v), stools = L.props.filter(p => p.name === 'rst:stool'); for (const P of L.RST ? L.RST.packs : []) for (const m of P.all) { n++; const off = Math.min(99, ...stools.map(p => dist(p, m))); if (m.RST.as === 'bets' && off > 1.5) bad.push(`${d}.${v}: a ${m.kind} sits ${off.toFixed(1)} beside his stool`); if (P.kind !== 'heap') for (const q of P.all) if (q !== m && P.all.indexOf(q) < P.all.indexOf(m) && dist(q, m) < 7.5) bad.push(`${d}.${v}: ${m.RST.as} and ${q.RST.as} ${dist(q, m).toFixed(1)} apart`); } } check(!bad.length && n > 100, `where walls, rails and canals crowd a camp each of its ${n} has a seat or a bed of his own`, bad);
  const apart = []; let seen = 0; for (const [d, v] of [[4, 2], [18, 3], [26, 2], [29, 3], [57, 2], [59, 3]]) { const L = await visit(d, v); for (const P of L.RST ? L.RST.packs : []) if (P.kind !== 'wall' && P.kind !== 'roost') for (const m of P.all) { seen++; if (!L.map.los(P.x, P.y, m.x, m.y)) apart.push(`${d}.${v}: a ${m.kind} that ${m.RST.as} ${dist(m, P).toFixed(0)} from the middle of a ${P.kind}`); } } check(!apart.length && seen > 80, `and no wall stands between any of ${seen} and what they lie round`, apart);
  const wet = []; let heaps = 0; for (const [d, v] of [[17, 1], [33, 1], [39, 1], [42, 2], [57, 1], [57, 2], [105, 8]]) { const L = await visit(d, v), tide = new Set(L.MKB_fl && L.MKB_fl.band);
    for (const P of L.RST ? L.RST.packs : []) { if (P.kind === 'heap' && ((d === 42 || d === 57) && v === 2)) heaps++; for (const m of P.all) if (!X.botWalkable(L, m.x, m.y) || tide.has(Math.floor(m.y / 16) * L.w + Math.floor(m.x / 16))) wet.push(`${d}.${v}: a ${m.kind} at ${P.kind} on ${G.floor(m.x, m.y) || 'tidal ground'}`); }
  } check(!wet.length && heaps >= 2, 'nobody rests on lava or in the path of a tide, even at the edge of a heap', [heaps, wet]); }
{ const told = []; for (const n of [0, 1, 2]) { X.TUNE.restShare = 0; const L = await visit(4, 1); X.TUNE.restShare = share; const was = L.rec.rest; L.rec.rest = n; X.REG.placers.rest.place(L, X.RNG('told')); told.push(said(L).length); if (was === undefined) delete L.rec.rest; } check(told.join() === '0,1,2', 'a level laid out by hand says how many (rec.rest)', told); }
{ X.TUNE.restShare = 1; const L = await visit(1, 1), n = said(L).length, m = packs(); X.TUNE.restShare = share; check(n > m * .5, `with all of them at rest ${n} of ${m} packs find a place`, [n, m]); }

// ---------- a cage over their fire ----------
{ let some = 0; for (const [d, v] of [[1, 1], [2, 1], [4, 1], [8, 2]]) { const L = await visit(d, v), h = ED.hero, P = L.RST && L.RST.packs.find(p => p.cage); if (!P) continue; some++; await G.until(() => !(h.act && h.act.name === 'dropin'), 900); h.hp = h.maxHp = 1e9; h.inv = 1e9; const C = P.cage, near = P.all.filter(m => dist(m, C) < 25), hp = near.map(m => m.hp); check(dist(P, C) < 1 && P.fire.st === 1 && near.length > 1, `depth ${d}: a cage hangs over their fire, ${near.length} sit under it`, [dist(P, C), near.length]);
    G.hand(h); G.put(h, C.ring.x + 40, C.ring.y); const at = G.find((x, y) => X.botWalkable(L, x, y) && Math.abs(Math.hypot(x - P.x, y - P.y) - 120) < 14); if (at) G.put(h, ...at); await G.step(20); C.ring.onHit({ src: h, tags: ['melee'], ang: 0 }); await G.step(90); check(C.st > 1 && P.fire.st === 2 && near.every((m, i) => !m.alive || m.hp < hp[i]) && P.st === 2, `depth ${d}: a blow at its ring brings it down on all of them and on the fire, and whoever is left is up`, [C.st, P.fire.st, near.map((m, i) => [m.alive, m.hp, hp[i]]), P.st]); }
  check(some > 0, 'there is such a camp among them', some); }

// ---------- let be, they rest on ----------
for (const d of [1, 3, 4, 7, 8, 9, 12, 13]) {
  const L = await visit(d, 2), Q = L.RST ? L.RST.packs : [], h = ED.hero; if (!Q.length) continue; await G.until(() => !(h.act && h.act.name === 'dropin'), 900); h.maxHp = h.hp = 1e9; h.inv = 99; for (const m of ED.foes) if (!m.RST) m.alive = false; const P = Q[0], at = G.find((x, y) => X.botWalkable(L, x, y) && Math.abs(Math.hypot(x - P.x, y - P.y) - 230) < 14) || [L.start.x, L.start.y];
  G.hand(h); G.put(h, ...at); const was = P.all.map(m => [m.x, m.y, m.z]); await G.step(720, i => { if (i % 60 === 0) h.inv = 99; }); const off = Math.max(...P.all.map((m, i) => Math.hypot(m.x - was[i][0], m.y - was[i][1]) + Math.abs(m.z - was[i][2])));
  check(P.st === 0 && P.near && P.all.every(m => R.still(m)) && off < 1, `depth ${d}, ${P.kind}: six seconds on they are where they were, and asleep to him`, [P.st, P.near, P.all.map(m => m.act && m.act.name), off]);
  if (d === 1) { const m = P.all.find(q => q.alive), x0 = m.x; await G.step(60, () => { m.drift = [90, 0]; }); check(Math.abs(m.x - x0) < 1, 'no wind carries one off who sits or lies there', m.x - x0); }
}

// ---------- where nothing new may stand ----------
for (const [q, what] of [['?moves=off', 'with the moves off'], ['?place=off', 'with nothing placed']]) { const B = await game({ depth: 1, keep: true, draw: 0, search: q }); check(!B.L.RST || !B.L.RST.packs.length, `${what} nobody rests`, said(B.L)); check(B.ED.foes.every(m => !m.act), 'and every foe has its own mind'); }
{ const B = await game({ at: 'proving', keep: true, draw: 0 }); await B.step(240); check(!B.L.RST || !B.L.RST.packs.length, 'nor in the Proving Grounds'); }
done();
