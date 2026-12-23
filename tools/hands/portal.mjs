// A town portal (src/emberdeep/58-way-down.js, 90-scenes.js): he steps in, a hand first, and out of it on the other side, blinking; the town home and the depth again as it was
// left. What must hold: half a second at the most on either side, nobody left on the portal or in it, the party together, the depth the very one, and a new hero's first homecoming.
import { game, check, note, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, ED } = G; let h = G.h;
/** he walks into the open portal pt of the level now; steps until the place it leads to */
const goIn = async (G, q, pt) => { const L = G.ED.L; let n = 0, step = 0; const acts = new Set(); q.x = pt.x + 8; q.y = pt.y; await G.step(300, () => { n++; if (q.act) acts.add(q.act.name); if (q.act && q.act.name === 'portalin') step++; if (G.ED.L !== L) return false; }); return { n, step, acts: [...acts].join() }; };
const out = async (G, qs) => { let n = 0, hid = 0; await G.step(400, () => { n++; if (qs.every(q => !q.act || q.act.free)) return false; }); return n; };

// ---- home and back, each hero ----
for (const id of Object.keys(X.CHARACTERS)) {
  if (h.character !== id) { const q = X.newHero(id); ED.heroes[0] = ED.hero = q; h = q; X.game.go('level', { depth: 1 }); await G.until(() => ED.mode === 'level' && ED.hero.act, 200); await G.until(() => !ED.hero.act, 400); G.hand(h); G.clear(); }
  const [x, y] = G.open(3), L1 = ED.L; G.put(h, x, y, 0); G.page.key('keydown', 'KeyT'); await G.step(2); G.page.key('keyup', 'KeyT'); await G.step(130); const pt = ED.L.portal; if (!check(!!pt, `${id}: his portal opens`)) continue; pt.t = 1; const foe = G.foe('husk', x + 90, y);
  const a = await goIn(G, h, pt), town = ED.L; check(ED.mode === 'town' && a.acts.startsWith('portalin') && a.n <= 75, `${id} steps in and is home ${a.n} steps on, the fade and all`, a); await G.step(1); G.hand(h);
  const s = h.rigState, began = h.act && h.act.name; const b = await out(G, [h]); check(began === 'portalout' && b <= 40, `and out of it, his again ${b} steps later`, [began, b, s && s.through]); await G.step(80);
  const far = Math.hypot(h.x - ED.L.portal.x, h.y - ED.L.portal.y); check(!h.act && h.z === 0 && far > 12 && X.botWalkable(ED.L, h.x, h.y) && ED.L === town, `on open paving, ${Math.round(far)} from it: it does not take him back at once`, [h.act && h.act.name, far]);
  const c = await goIn(G, h, ED.L.portal); check(ED.mode === 'level' && ED.L === L1 && ED.foes.includes(foe) && !ED.L.portal && c.n <= 75, `back through it, the depth is the very one, its foes in it (${c.n} steps)`, [ED.mode, ED.L === L1, c]); await G.step(1); G.hand(h); await out(G, [h]); await G.step(100);
  check(!h.act && h.z === 0 && !ED.L.DWN_shut && X.botWalkable(ED.L, h.x, h.y), 'and the portal has drawn in behind him', [h.act && h.act.name, ED.L.DWN_shut]); ED.foes.length = 0;
}
check(!X.MOV.applied, 'none of it counts as a move of the fight');

// ---- the stick ends the blinking, not the step ----
{ const [x, y] = G.open(3); G.put(h, x, y, 0); ED.L.portal = { x: x + 24, y, t: 1 }; await goIn(G, h, ED.L.portal); await G.step(1); G.hand(h); G.push(h, 1, 0); let hid = 0, n = 0; await G.step(200, () => { n++; const W = X.DWN.look(h, X.game.view); if (h.act && h.act.pt && !(W && W.cut)) hid++; if (!h.act) return false; }); check(!hid && n > 25 && n < 45 && !h.act, `held from the first moment, the stick has him as he is out of it (${n} steps), never half in it`, [n, hid]); G.push(h, 0, 0); }

// ---- the key he walks in with is still down as he comes out: it takes him on, not back in ----
{ const v = X.game.view, l = Math.hypot(v.ax, v.ay), u = [v.ax / l, v.ay / l], bad = [], out = {}; let open = 0, back = 0;
  for (const [name, sx, sy] of [['left', -1, 0], ['right', 1, 0], ['up', 0, -1], ['down', 0, 1], ['left+up', -1, -1], ['right+up', 1, -1], ['left+down', -1, 1], ['right+down', 1, 1]]) {
    if (ED.mode !== 'level') { X.game.go('level', { depth: 1 }); await G.until(() => ED.mode === 'level' && ED.hero.act, 300); await G.until(() => !ED.hero.act, 400); } h = ED.hero; const I = G.hand(h), d = v.screenDirToGround(sx, sy), n = Math.hypot(d[0], d[1]), w = [d[0] / n, d[1] / n], [x, y] = G.open(3), L1 = ED.L; G.clear();
    ED.L.portal = { x, y, t: 1 }; G.put(h, x - w[0] * 22, y - w[1] * 22, 0); I.worldMove = w; await G.until(() => ED.L !== L1, 300); if (ED.mode !== 'town') { bad.push([name, 'never home']); continue; } if (ED.L.portal.t >= 1) open++; const T = ED.L, P = T.portal, p = q => (q.x - P.x) * u[0] + (q.y - P.y) * u[1];
    await G.step(84); I.worldMove = [0, 0]; out[name] = Math.round(p(h)); await G.step(90); if (ED.L !== T || h.act) { bad.push([name, 'back below']); continue; }
    if (name === 'left') { G.put(h, P.x - 30, P.y); await G.step(10); I.worldMove = [1, 0]; await G.until(() => ED.L !== T, 300); I.worldMove = [0, 0]; if (ED.L === L1) back++; await G.until(() => !ED.hero.act, 200); }   // (and walked into again, it takes him)
    else { X.game.go('level', { depth: 1 }); await G.until(() => ED.mode === 'level' && ED.L !== L1, 300); }
  }
  check(!bad.length, 'whatever key he went in with, held on for .7 s in town, he is still there', bad); check(out.left < -20 && out.right > 20, `he comes out on the side he walks to (${out.left} and ${out.right} from it, left and right)`, out); check(open === 8, "and the town's portal is open as he does", open); check(back === 1, 'walked into again after that, it takes him back below', back); h = ED.hero; G.hand(h); await G.step(60); }

// ---- where there is little room beside it ----
{ X.game.go('level', { depth: 3 }); await G.until(() => ED.depth === 3 && ED.hero.act, 400); h = G.h; G.hand(h); await G.until(() => !h.act, 400); G.clear(); const v = X.game.view, l = Math.hypot(v.ax, v.ay), u = [v.ax / l, v.ay / l], open = (x, y) => X.botWalkable(ED.L, x, y) && !/pit|deep/.test(G.floor(x, y) || ''), tight = []; for (let cy = 1; cy < ED.L.h - 1; cy++) for (let cx = 1; cx < ED.L.w - 1; cx++) { const x = cx * 16 + 8, y = cy * 16 + 8; if (open(x, y) && !open(x + u[0] * 13, y + u[1] * 13) && !open(x - u[0] * 13, y - u[1] * 13)) tight.push([x, y]); }
  const bad = []; for (const [x, y] of tight.slice(0, 6)) { const L3 = ED.L; G.put(h, x, y); ED.L.portal = { x, y, t: 1 }; await goIn(G, h, ED.L.portal); await G.step(1); G.hand(h); await G.step(120); if (ED.mode !== 'town') { bad.push([x, y, 'not home']); continue; } await goIn(G, h, ED.L.portal); await G.step(1); G.hand(h); await G.step(140); if (ED.L !== L3 || !open(h.x, h.y) || h.act || Math.hypot(h.x - x, h.y - y) > 20) bad.push([x, y, h.x - x, h.y - y]); ED.foes.length = 0; }
  check(tight.length > 0 && !bad.length, `beside a wall he goes in and comes out on open floor all the same (${Math.min(6, tight.length)} of ${tight.length} such places)`, bad); }

// ---- a party ----
{ const P = await game({ depth: 2, heroes: 3, draw: 0 }), { X, ED } = P, [x, y] = P.open(3), D = P.hs[1]; P.hs.forEach((q, k) => P.put(q, x + 40 + k * 14, y)); ED.L.portal = { x, y, t: 1 }; const a = await goIn(P, D, ED.L.portal); check(ED.mode === 'town' && ED.heroes.length === 3, 'a seat walking in takes the party home', a); await P.step(1);
  const all = () => P.hs.every(q => q.act && q.act.name === 'portalout'); check(all(), 'each comes out of it', P.hs.map(q => q.act && q.act.name)); const first = []; await P.step(400, i => { P.hs.forEach((q, k) => { if (first[k] === undefined && !(q.act && q.act.pt)) first[k] = i; }); if (P.hs.every(q => !q.act)) return false; });
  check(first[0] < first[1] && first[1] < first[2] && P.hs.every(q => Math.hypot(q.x - ED.L.portal.x, q.y - ED.L.portal.y) > 11 && X.botWalkable(ED.L, q.x, q.y)) && P.hs.every((q, i) => P.hs.every((o, j) => i === j || Math.hypot(q.x - o.x, q.y - o.y) > 8)), `one after another (${first.join(', ')}), nobody on the portal, nobody on another`, [first, P.hs.map(q => [Math.round(q.x - ED.L.portal.x), Math.round(q.y - ED.L.portal.y)])]); }

// ---- the moves off ----
{ const O = await game({ depth: 1, search: '?moves=off', draw: 0 }), { X, ED, h } = O, [x, y] = O.open(3); O.put(h, x, y); ED.L.portal = { x: x + 20, y, t: 1 }; const a = await goIn(O, h, ED.L.portal); await O.step(2); check(ED.mode === 'town' && a.acts === '' && !h.act && Math.abs(h.y - ED.L.portalSpot.y - 22) < .5, 'with ?moves=off he is home at once, stood below it, as he was', [a, h.act && h.act.name]); }
done();
