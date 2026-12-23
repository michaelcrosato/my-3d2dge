// Fingers on the edge (src/emberdeep/48b-hands-b.js, 2). A foe with a person's body that goes over the side, whoever sent it, may catch the lip: it hangs two seconds and falls by itself, and the fall is won, paid
// once. A heel on its fingers (the use) or a blow at it sends it down before that and pays: gold, a roll back, life. Only a champion or a rare climbs back, and stands on firm floor. One shoved to the brink totters:
// any touch sends it over, let be it finds its feet. Hands come up over a bridge he stands on, and one stamped on never comes. Ten over, five back, five trodden: each paid once. With the moves off they fall.
import { game, check, note, done, tap } from './lib.mjs';

const T = 16, G = await game({ depth: 3, keep: true, draw: 0 }), { X, ED, h } = G, D = G.page.window.__edEdge, L = G.L, m = L.map, FG = D.FG; ED.foes.length = 0; for (const t of L.things) if (t.kind === 'HNB_lurk') t.dead = true; await G.step(4);
const tag = (cx, cy) => m.floorTags[cy * m.w + cx], still = q => { q.arch = Object.assign(Object.create(q.arch), { ai() {} }); return q; }, kills = [], runs = []; X.BUS.on('kill', e => kills.push(e.tgt), 'global'); X.BUS.on('execute', e => { if (e.how === 'stamp') runs.push(e); }, 'global');
/** lips with the drop on one of the four sides, three cells of floor before them and nothing standing there: [x, y (on the edge), dx, dy] */
const lips = []; for (let cy = 4; cy < m.h - 4; cy++) for (let cx = 4; cx < m.w - 4; cx++) for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) if ([-1, 0, 1].every(s => tag(cx + dx - s * dy, cy + dy + s * dx) === 'pit' && tag(cx + 2 * dx - s * dy, cy + 2 * dy + s * dx) === 'pit' && [0, 1, 2].every(k => m.walkable(cx - k * dx - s * dy, cy - k * dy + s * dx) && !tag(cx - k * dx - s * dy, cy - k * dy + s * dx)))) { const x = (cx + .5 + dx * .5) * T, y = (cy + .5 + dy * .5) * T; if (![...L.props, ...L.torches, ...L.things].some(p => !p.dead && Math.hypot(p.x - x, p.y - y) < 26)) lips.push([x, y, dx, dy]); }
check(lips.length > 6 && new Set(lips.map(q => q[2] + ',' + q[3])).size === 4, 'the first visit has lips on all four sides', lips.length);
/** a foe shoved over lip q, him standing d before it; how long till it hangs */
const over = async (q, o = {}, d = 26) => { const [x, y, dx, dy] = q; G.put(h, x - dx * d, y - dy * d, Math.atan2(dy, dx)); h.inv = 9; const f = still(G.foe(o.kind || 'skeleton', x - dx * 5, y - dy * 5, o)); f.vx = dx * 160; f.vy = dy * 160; f.kbT = .25; f.stunT = .3; f.hitBy = h; f.flungBy = h; const t = await G.until(() => f.act && f.act.name === 'fingers' || !f.alive, 60); return [f, t]; };
X.TUNE.lipCatch = 1;

// ---------- it hangs, and falls ----------
{
  const odd = [], secs = []; for (const q of [0, 1, 2, 3].map(k => lips.find(l => [[1, 0], [0, 1], [-1, 0], [0, -1]][k].join() === l[2] + ',' + l[3]))) {
    const n0 = kills.length, [f, t] = await over(q), on = f.act, z = []; if (!on) { odd.push('did not catch it'); continue; } await G.step(60, () => { z.push(f.z); }); const cold = X.nearestEnemy ? X.nearestEnemy('hero', f.x, f.y, 40) === f : f.act && !f.act.noTarget, x = f.x, y = f.y; const s = await G.until(() => !f.act || f.act.name !== 'fingers', 600); secs.push((s + 60) / 120); await G.until(() => !f.alive, 300); await G.step(60);
    if (t < 0 || Math.min(...z) > -20 || Math.hypot(x - q[0], y - q[1]) > 12 || f.alive || kills.filter(k => k === f).length !== 1 || kills.length !== n0 + 1 || f.act || cold) odd.push([q, t, Math.min(...z), x - q[0], y - q[1], f.alive, kills.length - n0]);
  }
  check(!odd.length, 'over each of the four sides: it hangs by the lip, no aim picks it, it falls by itself and is paid once', odd); check(secs.every(s => Math.abs(s - X.TUNE.lipHang) < .4), 'two seconds of it', secs);
}
{ X.TUNE.lipCatch = .5; let n = 0; const all = 40; for (let k = 0; k < all; k++) { const [f] = await over(lips[k % lips.length]); if (f.alive && f.act) n++; ED.foes.length = 0; } X.TUNE.lipCatch = 1; check(n > all * .3 && n < all * .7, 'half of them catch it (TUNE.lipCatch)', n); }
{ const odd = []; for (const [kind, o] of [['blob', {}], ['bat', {}], ['brute', {}]]) if (X.reg ? X.reg.archetypes[kind] : true) { let f = null; try { [f] = await over(lips[1], Object.assign({ kind }, o)); } catch (e) { continue; } if (f.act && f.act.name === 'fingers') odd.push(kind); ED.foes.length = 0; } check(!odd.length, 'one without hands, one that flies and one too heavy do not', odd); }

// ---------- trodden, or struck ----------
{
  X.TUNE.goldDrop = 1; const [f] = await over(lips[0]); await G.step(50); h.dodges = 0; h.dodgeRe = 9; h.hp = h.maxHp * .5; const hp = h.hp, line = String((X.hands.useOf(h) || {}).text || ''), g0 = ED.drops.length + h.gold; await tap(G, h); const act = h.act && h.act.name; await G.until(() => !f.act, 60); const at = runs.length, paid = ED.drops.length + h.gold - g0, dodge = h.dodges, more = h.hp - hp; await G.step(300);
  check(/Stamp/.test(line) && act === 'HNB_stamp' && at === 1 && paid > 0 && dodge === 1 && more > 0 && !f.alive && kills.filter(k => k === f).length === 1, 'the use says so; his heel sends it down, and pays gold, a roll and life', [line, act, at, paid, dodge, more, f.alive]);
  const [f2] = await over(lips[1]); await G.step(40); const g1 = ED.drops.length; X.dealDamage ? X.dealDamage(f2, X.heroHit(h, 1, { tags: ['melee'] })) : f2.act.spec.struck({ src: h }, f2, f2.act); const loose = !f2.act; await G.step(300); check(loose && ED.drops.length > g1 - 1 && !f2.alive && kills.filter(k => k === f2).length === 1, 'a blow at it does the same, and it is paid once', [loose, f2.alive]);
}

// ---------- who climbs back; ten over, five back, five trodden ----------
{
  const n0 = kills.length, back = [], gone = []; for (let k = 0; k < 10; k++) { const [f] = await over(lips[(k * 3) % lips.length], { elite: k % 2 ? 1 : 0, affixes: [] }); if (!f.act) { back.push('no hold'); continue; } if (k % 2) { await G.until(() => !f.act, 600); await G.step(20); back.push(f.alive && !f.z && X.botWalkable(L, f.x, f.y) && f.hp > 1); } else { await G.step(30); await tap(G, h); await G.until(() => !f.alive, 400); await G.step(40); gone.push(kills.filter(q => q === f).length); } if (k % 2) ED.foes.splice(ED.foes.indexOf(f), 1); }
  check(back.length === 5 && back.every(b => b === true), 'a champion climbs back and stands on firm floor', back); check(gone.length === 5 && gone.every(n => n === 1) && kills.length === n0 + 5, 'ten over the side, five back, five trodden: five kills, each once', [gone, kills.length - n0]);
}

// ---------- the brink ----------
{
  const q = lips[2], [x, y, dx, dy] = q, push = () => { ED.foes.length = 0; G.put(h, x - dx * 60, y - dy * 60); const f = still(G.foe('husk', x - dx * 21, y - dy * 21)); f.facing = Math.atan2(-dy, -dx); f.vx = dx * 130; f.vy = dy * 130; f.kbT = .09; f.stunT = .2; return f; };
  const a = push(), t = await G.until(() => a.act && a.act.name === 'totters', 90); const secs = await G.until(() => !a.act, 200); await G.step(30); check(t > 0 && Math.abs(secs / 120 - FG.totter) < .1 && a.alive && X.botWalkable(L, a.x, a.y), 'shoved to the brink he totters half a second, and let be he stands', [t, secs, a.alive]);
  X.TUNE.lipCatch = 0; const b = push(); await G.until(() => b.act && b.act.name === 'totters', 90); G.put(h, b.x - dx * 12, b.y - dy * 12); await G.step(200); check(!b.alive, 'a shoulder against him, and he is over', [b.x, b.y]); X.TUNE.lipCatch = 1;
}

// ---------- hands come up over a bridge ----------
{
  const V = await game({ depth: 3, keep: true, draw: 0 }), Q = V.X, DV = V.page.window.__edEdge, t = V.L.things.find(q => q.kind === 'HNB_lurk'); V.ED.foes.length = 0; check(!!t, 'they wait under a bridge of the first visit'); V.put(V.h, V.L.start.x, V.L.start.y); await V.step(200); const calm = V.ED.foes.length;
  V.put(V.h, t.x, t.y); V.h.inv = 99; await V.step(100); const up = V.ED.foes.filter(f => f.act && f.act.name === 'fingers'), low = up.every(f => f.z < -5); let trod = null; for (const f of up) if (!trod) { DV.loose(f, V.h); trod = f; } await V.step(500); const came = V.ED.foes.filter(f => f.alive && f !== trod);
  check(!calm && up.length >= 2 && low, 'none till he is on it; then hands over both sides of it', [calm, up.length, low]); check(trod && !trod.alive && came.length === t.n - 1 && came.every(f => !f.act && !f.z && Q.botWalkable(V.L, f.x, f.y)), 'one trodden on never comes, the others stand on the bridge', [trod && trod.alive, came.length, t.n]);
}

// ---------- with the moves off ----------
{ const Q = await game({ depth: 3, keep: true, search: '?moves=off', draw: 0 }); Q.ED.foes.length = 0; Q.X.TUNE.lipCatch = 1; const q = lips[0], f = still(Q.foe('skeleton', q[0] - q[2] * 5, q[1] - q[3] * 5)); f.vx = q[2] * 160; f.vy = q[3] * 160; f.kbT = .25; let held = false; await Q.step(240, () => { if (f.act) held = true; }); check(!held && !f.alive, 'with the moves off it falls at once', [held, f.alive]); }
note(`${lips.length} lips`); done();
