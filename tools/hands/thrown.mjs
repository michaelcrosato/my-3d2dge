// A foe thrown (src/emberdeep/30-foe-acts.js, part 3): it goes where it was thrown, bowls over whom it meets, breaks on a wall
// and on the floor, each once and with its numbers (FOE_FLING), in the name of whoever threw it; over the void it falls, his too,
// but one with wings. The rock stops it from any height, by each of the three heroes; a keg or a low wall it passes over if it is
// higher, breaks on where it comes down on one, and comes off by its side: never through the rock, never far in one step.
// (What stands about, and the numbers of the pads, the ice and the kick: crash.mjs)
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 7 }), { X, ED, h } = G, F = G.page.window.__edFoe, [x, y] = G.open(4), N = F.FOE_FLING; X.TUNE.dmgVariance = 0; h.critChance = 0;   // (depth 7: the widest floor of depth 6 is a frozen lake, where whoever is bowled over slides into the next)
const told = []; for (const ev of ['hurled', 'crashed']) G.hear(ev, e => told.push([ev, e.into || '', e.who, e.by, e]));
const hits = []; G.hear('hit', e => hits.push([e.tgt, e.dmg, e.src, e.hit])); const mine = k => X.heroHit(h, k, { el: 'phys', tags: ['aoe'] }).amount, stun = k => Math.max(X.REG.statuses.stun.dur, k), clear = () => { G.clear(); told.length = hits.length = 0; h.act = null; G.put(h, x - 60, y, 0); };
const bare = (m, hp = 1000) => { m.armor = 0; m.res = {}; m.hp = m.maxHp = hp; return m; };

// where it goes, and the floor
clear(); let m = bare(G.foe('husk', x - 40, y)), ends = [], a = F.flingFoe(m, { by: h, to: [x + 20, y], up: 90, end: w => ends.push(w) }); check(a && m.act === a && m.air && told[0][0] === 'hurled', 'it flies', told.map(t => t[0]));
let top = 0, down = 0; const at = await G.until(() => { top = Math.max(top, m.z); down = Math.max(down, m.act ? F.foeWears(m).down || 0 : 0); return told.some(t => t[1] === 'floor'); }, 300); check(at > 0 && near(m.x, x + 20, 4) && near(m.y, y, 2) && top > 6 && down === 1, 'to where it was thrown, laid flat', [m.x - x, m.y - y, top, down]);
check(hits.length === 1 && near(hits[0][1], mine(N.floor.own) + 1000 * N.floor.life, .01) && near(m.st.stun.t, stun(N.floor.stun), .02) && hits[0][2] === h, 'the floor: its own numbers, in its thrower\'s name', [hits.map(q => q[1]), mine(N.floor.own) + 1000 * N.floor.life, m.st.stun && m.st.stun.t]);
await G.step(80); check(ends.join() === 'floor' && m.act && m.act.name === 'floored' && !m.air && m.z === 0 && told.filter(t => t[1] === 'floor').length === 1 && !m.flungBy, 'at rest it is over: one crash, and nobody\'s any more; it lies there (30-foe-falls.js)', [ends, told.length, m.air]);

// a flight of another kind, made of this one with a picture of its own
clear(); X.REG.foeActs.t_ball = Object.assign({}, X.REG.foeActs.thrown, { id: 't_ball', wear: { rig: () => ({ down: .5 }) } }); m = bare(G.foe('husk', x - 40, y)); ends = []; a = F.flingFoe(m, { by: h, act: 't_ball', ang: 0, speed: 150, end: w => ends.push(w) }); check(a && m.act.name === 't_ball' && F.foeWears(m).down === .5, 'another kind of flight has its own picture', m.act && m.act.name); await G.step(200); check(ends.join() === 'floor' && told.filter(t => t[1] === 'floor').length === 1 && !m.act, 'and goes as this one does', [ends, told.map(t => t[1])]); delete X.REG.foeActs.t_ball;

// into its pack
clear(); m = bare(G.foe('husk', x - 40, y)); const pack = [0, 1, 2, 3, 4].map(i => bare(G.foe('skeleton', x - 14 + i * 15, y + (i % 2) * 2))); F.flingFoe(m, { by: h, ang: 0, speed: 300, up: 60 }); await G.step(1); const seen = new Set(); await G.step(90, () => pack.forEach(p => { if (p.air) seen.add(p); }));
const struck = told.filter(t => t[1] === 'foe').map(t => t[2]); check(struck.length === N.foe.most && new Set(struck).size === N.foe.most && struck.every(p => pack.includes(p)) && seen.size >= N.foe.most, 'it bowls over the first three, each once', [struck.length, seen.size]);
const one = hits.find(q => q[0] === struck[0]), self = hits.find(q => q[0] === m); check(near(one[1], mine(N.foe.hit), .01) && one[3].kb === N.foe.kb && near(self[1], mine(N.foe.own), .01), 'by its numbers, them and itself', [one[1], mine(N.foe.hit), self[1]]); check(struck[0] === pack[0] && pack[0].x > x - 14 + 5, 'the way it flew', pack[0].x - x);

// one that does not give way: it is struck, and what was thrown at it falls before it
for (const id of ['brute', 'boss']) { clear(); const b = id === 'boss' ? X.spawnBoss('cinderking', x + 30, y, { noScars: true }) : bare(G.foe('brute', x + 30, y)); if (id === 'boss') { b.arch = Object.assign(Object.create(b.arch), { ai: G.idle, update: undefined }); b.dormant = false; b.introT = 0; b.hp = b.maxHp = 1e6; G.put(b, x + 30, y, Math.PI); await G.step(2); hits.length = told.length = 0; } m = bare(G.foe('husk', x - 40, y)); m.z = 30; F.flingFoe(m, { by: h, ang: 0, speed: 240, up: 60 }); let past = -99; await G.step(120, () => { past = Math.max(past, m.x - b.x); }); check(told.filter(t => t[1] === 'foe' && t[2] === b).length === 1 && hits.some(q => q[0] === b) && past < 0 && m.alive && m.z === 0, `thrown at a ${id}: it strikes it, and falls before it`, [told.map(t => t[1]), past, m.z]); }
G.clear(); ED.boss = null;

// a wall
clear(); const M = G.L.map, w = G.find((wx, wy) => [0, -16, -32, -48].every(d => X.botWalkable(G.L, wx + d, wy)) && M.heightAt(wx + 16, wy) > 30); m = bare(G.foe('husk', w[0] - 40, w[1])); ends = []; F.flingFoe(m, { by: h, ang: 0, speed: 260, up: 60, end: q => ends.push(q) }); await G.until(() => ends.length, 200);
check(ends.join() === 'wall' && told.at(-1)[1] === 'wall' && near(hits[0][1], mine(N.wall.own) + 1000 * N.wall.life, .01) && near(m.st.stun.t, stun(N.wall.stun), .02) && m.lying === 'seat', 'a wall: broken on it, and down it', [ends, hits.map(q => q[1]), m.vx]); await G.step(120); check(m.alive && m.z === 0 && X.botWalkable(G.L, m.x, m.y) && told.length === 2, 'and it falls at its foot', [m.z, told.length]);

// a flyer, a ball, and one thrown out of his hands
for (const id of ['bat', 'slime', 'crawler', 'eye']) { clear(); m = bare(G.foe(id, x - 40, y)); F.flingFoe(m, { by: h, ang: 0, speed: 200, up: 80 }); await G.step(60); const lay = m.act && m.act.name; await G.step(180); check(m.alive && (lay === 'floored' || id === 'bat') && !m.act && told.some(t => t[1] === 'floor'), `a ${id} thrown comes down, lies there and gets up (a bat takes off again)`, [lay, m.act && m.act.name, told.map(t => t[1])]); }
clear(); G.put(h, x - 40, y, 0); m = bare(G.foe('husk', x - 26, y)); ends = []; h.act = { name: 't_carry', holds: m, t: 0, moveK: 0, update: () => true, rig: { hold: [0, 36, 5, 8] } }; const c = F.holdFoe(m, h, { end: q => ends.push(q) }); c.u = 1; await G.step(20); c.u = 1; const z0 = m.z; F.flingFoe(m, { ang: 0, speed: 200 }); h.act = null; check(ends.join() === 'flung' && m.act.name === 'thrown' && m.z >= z0 - .01 && m.flungBy === h, 'out of his hands it starts where they are, in his name', [ends, m.z, z0]); await G.step(120); check((!m.act || m.act.name === 'floored') && hits.every(q => q[2] === h), 'and all it does is his');

// from over his head, by each hero, at the rock: it ends there however he throws it, and never gets over
{
  const D1 = await game({ depth: 1, draw: 0 }), X1 = D1.X, L = D1.L, M1 = L.map, F1 = D1.page.window.__edFoe, rock = (px, py) => M1.heightAt(px, py) > 24, spots = []; for (const character of ['codex', 'dan']) D1.hand(X1.party.add({ character }));
  for (let cy = 2; cy < L.h - 2; cy++) for (let cx = 6; cx < L.w - 2; cx++) if ([0, 1, 2, 3, 4].every(d => X1.botWalkable(L, (cx - d) * 16 + 8, cy * 16 + 8)) && rock((cx + 1) * 16 + 8, cy * 16 + 8)) spots.push([cx * 16 + 8, cy * 16 + 8]);
  const hold = (q, m) => { q.act = { name: 't_carry', holds: m, t: 0, moveK: 0, cancel: false, face: q.facing, rig: { hold: [0, 36, 5, 8] }, update: () => true }; const a = F1.holdFoe(m, q); return D1.step(12, () => { a.u = 1; }); };
  const fly = async (m, o, n = 200, each) => { let e = null, most = 0, over = 0, was = [m.x, m.y]; F1.flingFoe(m, Object.assign({ end: w => { e = w; } }, o)); for (const q of D1.hs) q.act = null; await D1.step(n, () => { most = Math.max(most, Math.hypot(m.x - was[0], m.y - was[1])); was = [m.x, m.y]; if (rock(m.x, m.y)) over++; return each && each(); }); return { e, most, over }; };
  const away = q => { D1.clear(); D1.hs.forEach((p, i) => { p.act = null; p.inv = 9; p.st = {}; if (p !== q) D1.put(p, spots[0][0] - 60, spots[0][1] - 20 + 20 * i, 0); }); };
  for (const q of D1.hs) {
    const ends = [], from = []; for (const up of [undefined, 90, 260]) for (const k of [0, 5]) { const [wx, wy] = spots[(k * 7 + 3) % spots.length]; away(q); D1.put(q, wx - 40, wy, 0); const z = D1.foe('husk', wx - 26, wy); await hold(q, z); from.push(z.z); const r = await fly(z, { ang: 0, up }); ends.push(r.e + (r.over ? ' over it' : '') + (z.x > wx + 10 ? ' beyond it' : '')); }
    check(from.every(v => v > 28) && ends.every(e => e === 'wall'), `${q.character} throws it from ${Math.round(Math.min(...from))} high at the rock: it ends there, thrown flat or up`, [from[0], ends]);
  }
  // anywhere, at any place he may point to
  const cells = []; for (let cy = 1; cy < L.h - 1; cy++) for (let cx = 1; cx < L.w - 1; cx++) if ([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => X1.botWalkable(L, (cx + a) * 16 + 8, (cy + b) * 16 + 8))) cells.push([cx * 16 + 8, cy * 16 + 8]);
  let rs = 5, bad = [], N1 = 0; const R = (a, b) => { rs = (rs * 1103515245 + 12345) >>> 0; return a + (b - a) * rs / 4294967296; };
  for (let k = 0; k < 90; k++) { const q = D1.hs[k % 3], [cx, cy] = cells[Math.floor(R(0, cells.length))]; away(q); D1.put(q, cx, cy, R(0, 6.28)); const z = D1.foe(k % 5 ? 'husk' : 'crawler', cx + 5, cy); await hold(q, z); const an = R(0, 6.28), d = R(40, 110), r = await fly(z, { to: [q.x + Math.cos(an) * d, q.y + Math.sin(an) * d], up: k % 4 ? undefined : 150 }, 230); N1++; if (r.over || r.most > 6 || !z.alive || !X1.botWalkable(L, z.x, z.y) || (z.act && !/^(floored|rising)$/.test(z.act.name)) || z.z > 0) bad.push([q.character, r.over, +r.most.toFixed(1), z.act && z.act.name, z.z]); }
  check(!bad.length, `${N1} throws from overhead, anywhere: none over the rock, none in jumps, each on open floor (lying there yet, or up again)`, bad.slice(0, 4));

  // over a keg, onto a keg, onto a low wall
  const [kx, ky] = D1.open(4), tell = []; D1.hear('crashed', e => tell.push([e.into, e.who]));
  const h1 = D1.h, at = async (to, up) => { away(h1); D1.put(h1, kx - 46, ky, 0); const k = D1.thing('keg', kx, ky), z = D1.foe('husk', kx - 34, ky), p = [], o = { k, z, lit: false, slow: 0 }; z.hp = z.maxHp = 1e5; await hold(h1, z); tell.length = 0; let was = z.x;
    const r = await fly(z, { to, up }, 200, () => { if (k.fuse >= 0) { o.lit = true; k.fuse = 9; } const d = Math.hypot(z.x - kx, z.y - ky); if (z.z > 15 && d < 12 && z.act && z.act.name === 'thrown' && z.x - was < .2) o.slow++; was = z.x; p.push(d); }); return Object.assign(o, { r, into: tell.map(t => t[0]), near: Math.min(...p), far: p.at(-1) }); };   // (its fuse kept from running out; slow: steps in which it hung over it)
  let c = await at([kx + 40, ky], 60); check(!c.lit && c.into[0] === 'floor' && c.z.x > kx + 25 && c.near < 5 && !c.slow, 'thrown over a keg it passes over it, held up by nothing, and lands beyond', [c.lit, c.into, c.z.x - kx, c.near, c.slow]);
  for (const up of [60, 220]) { c = await at([kx, ky], up); check(c.lit && c.into[0] === 'thing' && c.r.e === 'thing' && c.r.most < 5 && c.z.z === 0 && c.far > 9.5, `down on a keg from ${up > 100 ? 'high up' : 'over his head'}: it breaks on it, the keg lights, and it comes off its side`, [c.lit, c.into, c.r.e, c.r.most, c.far]); }
  const low = []; for (let cy = 3; cy < L.h - 3; cy++) for (let cx = 6; cx < L.w - 3; cx++) { const v = M1.heightAt(cx * 16 + 8, cy * 16 + 8); if (v > 0 && v < 20 && [1, 2, 3].every(d => X1.botWalkable(L, (cx - d) * 16 + 8, cy * 16 + 8))) low.push([cx * 16 + 8, cy * 16 + 8, v]); }
  if (check(low.length, 'depth 1 has a low wall with room before it', low.length)) { const seen = []; for (const [lx, ly, v] of low.slice(0, 3)) for (const off of [-4, 0, 4]) for (const up of [60, 200]) { away(h1); D1.put(h1, lx - 46, ly, 0); const z = D1.foe('husk', lx - 34, ly); z.hp = z.maxHp = 1e5; await hold(h1, z); const r = await fly(z, { to: [lx + off, ly], up }); seen.push([r.e, +r.most.toFixed(1), z.z, M1.heightAt(z.x, z.y)]); }
    check(seen.every(q => q[0] === 'wall' && q[1] < 6 && q[2] === 0 && !q[3]), 'down on a low wall: broken on it, and off its side in no jump', seen.filter(q => q[0] !== 'wall' || q[1] >= 6 || q[2] || q[3]).slice(0, 4)); }

  // on a post that stands against the rock, its middle towards the rock: off by a side that is open, not up and down on it for ever; and out of the map nothing flies
  { const took = []; for (const k of [1, 9, 17]) { const [wx, wy] = spots[k % spots.length]; away(h1); D1.put(h1, wx - 60, wy, 0); const t = D1.thing({ kind: 't_post', x: wx + 2, y: wy, r: 5, solid: true, top: 20 }), z = D1.foe('husk', wx + 4, wy); z.z = 44; z.air = true; z.vz = 0; z.vx = 6; took.push([await D1.until(() => !z.air && z.z <= 0, 400), rock(z.x, z.y), Math.round(Math.hypot(z.x - t.x, z.y - t.y))]); } check(took.every(q => q[0] > 0 && q[0] < 200 && !q[1] && q[2] >= 9), 'down on a post against the rock it comes off by an open side', took); }
  { const z = D1.foe('husk', kx, ky); z.z = 60; z.air = true; z.vz = 40; z.vx = -1500; z.vy = -1500; let out = 0; await D1.step(200, () => { if (z.x < 0 || z.y < 0 || rock(z.x, z.y)) out++; }); check(!out && X1.botWalkable(L, z.x, z.y), 'struck by however much, it stays inside the walls', [out, z.x, z.y]); }
}

// thrown by a foe at a hero
clear(); G.put(h, x + 10, y, Math.PI); h.inv = 0; const hp = h.hp, b = G.foe('brute', x - 50, y); m = bare(G.foe('husk', x - 38, y)); F.flingFoe(m, { by: b, to: [x + 10, y], up: 70 }); let hurt = null; G.hear('hurt', e => { hurt = e; }); await G.step(80); check(hurt && hurt.hit.src === b && h.hp < hp && hits.some(q => q[0] === m && q[2] === b), 'a brute\'s throw strikes the hero, once, and is the brute\'s', [hurt && hurt.hit.amount, hp - h.hp]); h.act = null; h.hp = h.maxHp;

// over the void: his
const V = await game({ depth: 13 }), lip = V.find((wx, wy) => [0, -16, -32].every(d => V.X.botWalkable(V.L, wx + d, wy)) && [16, 32, 48, 64, 80].every(d => V.L.map.floorAt(wx + d, wy) === 'pit' && V.L.map.heightAt(wx + d, wy) === 0)), P = V.X.party.add({ character: 'dan' }); V.hand(P); V.put(P, lip[0] - 30, lip[1], 0);
for (const up of [70, 260]) { m = V.foe('husk', lip[0] - 8, lip[1]); m.hp = 40; ends = []; let by = null; V.hear('kill', e => { if (e.tgt === m) by = e.src; }); V.page.window.__edFoe.flingFoe(m, { by: P, to: [lip[0] + 44, lip[1]], up, end: q => ends.push(q) }); await V.step(420); check(!m.alive && ends.join() === 'fell' && by === P, `over the void ${up > 100 ? 'from high up' : 'low'} it falls, and is his who threw it`, [m.alive, ends, by && by.character, V.floor(m.x, m.y)]); }
{   // at the map's edge the void goes on: it falls there, and is no more
  const W = V.L.w * 16, z = V.foe('husk', lip[0], lip[1]); let by = null; V.hear('kill', e => { if (e.tgt === z) by = e.src; }); z.hp = 40; z.x = W - 30; z.y = lip[1]; V.page.window.__edFoe.flingFoe(z, { by: P, ang: 0, speed: 700, up: 90 }); let out = 0; await V.step(500, () => { if (z.x > W) out++; }); check(!out && !z.alive && by === P, 'thrown over the edge of the map it falls inside it', [out, z.alive, z.x - W]); V.clear();
}
for (const id of ['bat', 'eye']) { m = V.foe(id, lip[0] - 8, lip[1], { mind: true }); ends = []; let hit = 0; V.hear('crashed', () => { hit++; }); V.page.window.__edFoe.flingFoe(m, { by: P, to: [lip[0] + 44, lip[1]], up: 80, end: q => ends.push(q) }); const z = []; await V.step(300, () => { z.push(m.z); }); const jump = Math.max(...z.map((q, i) => i ? Math.abs(q - z[i - 1]) : 0)); check(m.alive && m.hp === m.maxHp && !hit && ends.join() === 'flew' && m.z > 8 && jump < 4, `a ${id} thrown out over the void meets no floor there, and its wings have it again`, [m.alive, hit, ends, m.z, jump]); V.clear(); }

// into deep water: it wades out by itself, to a bank, and is not put there in one step
{
  const D = await game({ depth: 14, draw: 0 }), L = D.L, deep = []; for (let cy = 2; cy < L.h - 2; cy++) for (let cx = 6; cx < L.w - 6; cx++) if (D.floor(cx * 16 + 8, cy * 16 + 8) === 'deep') for (const [i, j] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) if ([2, 3, 4].every(d => D.X.botWalkable(L, (cx + i * d) * 16 + 8, (cy + j * d) * 16 + 8))) deep.push([cx * 16 + 8, cy * 16 + 8, i, j]);
  const got = []; for (const k of [0, .3, .6, .9]) { const [wx, wy, i, j] = deep[Math.floor(k * deep.length)]; D.clear(); D.put(D.h, wx + i * 46, wy + j * 46, 0); D.h.inv = 9; const z = D.foe('husk', wx + i * 34, wy + j * 34); z.z = 30; D.page.window.__edFoe.flingFoe(z, { by: D.h, to: [wx, wy], up: 60 }); let most = 0, was = [z.x, z.y], wet = 0; await D.step(260, () => { most = Math.max(most, Math.hypot(z.x - was[0], z.y - was[1])); was = [z.x, z.y]; if (z.z <= 0 && D.floor(z.x, z.y) === 'deep') wet++; }); got.push([wet, +most.toFixed(1), D.X.botWalkable(L, z.x, z.y), z.alive]); }
  check(deep.length && got.every(q => q[0] > 0 && q[1] < 5 && q[2] && q[3]), 'thrown into a canal it is out on a bank a moment later, and never in a jump', got);
}
done();
