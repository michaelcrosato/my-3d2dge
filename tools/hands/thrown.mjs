// A foe thrown (src/emberdeep/30-foe-acts.js, part 3): it goes where it was thrown, bowls over whom it meets, breaks on a wall
// and on the floor, each once and with its numbers (FOE_FLING), in the name of whoever threw it; over the void it falls, his too.
// (What stands about, and the numbers of the pads, the ice and the kick: crash.mjs)
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 6 }), { X, ED, h } = G, F = G.page.window.__edFoe, [x, y] = G.open(4), N = F.FOE_FLING; X.TUNE.dmgVariance = 0; h.critChance = 0;
const told = []; for (const ev of ['hurled', 'crashed']) G.hear(ev, e => told.push([ev, e.into || '', e.who, e.by, e]));
const hits = []; G.hear('hit', e => hits.push([e.tgt, e.dmg, e.src, e.hit])); const mine = k => X.heroHit(h, k, { el: 'phys', tags: ['aoe'] }).amount, stun = k => Math.max(X.REG.statuses.stun.dur, k), clear = () => { G.clear(); told.length = hits.length = 0; h.act = null; G.put(h, x - 60, y, 0); };
const bare = (m, hp = 1000) => { m.armor = 0; m.res = {}; m.hp = m.maxHp = hp; return m; };

// where it goes, and the floor
clear(); let m = bare(G.foe('husk', x - 40, y)), ends = [], a = F.flingFoe(m, { by: h, to: [x + 20, y], up: 90, end: w => ends.push(w) }); check(a && m.act === a && m.air && told[0][0] === 'hurled', 'it flies', told.map(t => t[0]));
let top = 0, down = 0; const at = await G.until(() => { top = Math.max(top, m.z); down = Math.max(down, m.act ? F.foeWears(m).down || 0 : 0); return told.some(t => t[1] === 'floor'); }, 300); check(at > 0 && near(m.x, x + 20, 4) && near(m.y, y, 2) && top > 6 && down === 1, 'to where it was thrown, laid flat', [m.x - x, m.y - y, top, down]);
check(hits.length === 1 && near(hits[0][1], mine(N.floor.own) + 1000 * N.floor.life, .01) && near(m.st.stun.t, stun(N.floor.stun), .02) && hits[0][2] === h, 'the floor: its own numbers, in its thrower\'s name', [hits.map(q => q[1]), mine(N.floor.own) + 1000 * N.floor.life, m.st.stun && m.st.stun.t]);
await G.step(80); check(ends.join() === 'floor' && m.act && m.act.name === 'floored' && !m.air && m.z === 0 && told.filter(t => t[1] === 'floor').length === 1 && !m.flungBy, 'at rest it is over: one crash, and nobody\'s any more; it lies there (30-foe-falls.js)', [ends, told.length, m.air]);

// into its pack
clear(); m = bare(G.foe('husk', x - 40, y)); const pack = [0, 1, 2, 3, 4].map(i => bare(G.foe('skeleton', x - 14 + i * 15, y + (i % 2) * 2))); F.flingFoe(m, { by: h, ang: 0, speed: 300, up: 60 }); await G.step(1); const seen = new Set(); await G.step(90, () => pack.forEach(p => { if (p.air) seen.add(p); }));
const struck = told.filter(t => t[1] === 'foe').map(t => t[2]); check(struck.length === N.foe.most && new Set(struck).size === N.foe.most && struck.every(p => pack.includes(p)) && seen.size >= N.foe.most, 'it bowls over the first three, each once', [struck.length, seen.size]);
const one = hits.find(q => q[0] === struck[0]), self = hits.find(q => q[0] === m); check(near(one[1], mine(N.foe.hit), .01) && one[3].kb === N.foe.kb && near(self[1], mine(N.foe.own), .01), 'by its numbers, them and itself', [one[1], mine(N.foe.hit), self[1]]); check(struck[0] === pack[0] && pack[0].x > x - 14 + 5, 'the way it flew', pack[0].x - x);

// a wall
clear(); const M = G.L.map, w = G.find((wx, wy) => [0, -16, -32, -48].every(d => X.botWalkable(G.L, wx + d, wy)) && M.heightAt(wx + 16, wy) > 30); m = bare(G.foe('husk', w[0] - 40, w[1])); ends = []; F.flingFoe(m, { by: h, ang: 0, speed: 260, up: 60, end: q => ends.push(q) }); await G.until(() => ends.length, 200);
check(ends.join() === 'wall' && told.at(-1)[1] === 'wall' && near(hits[0][1], mine(N.wall.own) + 1000 * N.wall.life, .01) && near(m.st.stun.t, stun(N.wall.stun), .02) && m.lying === 'seat', 'a wall: broken on it, and down it', [ends, hits.map(q => q[1]), m.vx]); await G.step(120); check(m.alive && m.z === 0 && X.botWalkable(G.L, m.x, m.y) && told.length === 2, 'and it falls at its foot', [m.z, told.length]);

// a flyer, a ball, and one thrown out of his hands
for (const id of ['bat', 'slime', 'crawler', 'eye']) { clear(); m = bare(G.foe(id, x - 40, y)); F.flingFoe(m, { by: h, ang: 0, speed: 200, up: 80 }); await G.step(150); check(m.alive && !m.act && told.some(t => t[1] === 'floor'), `a ${id} thrown comes down`, [m.act && m.act.name, told.map(t => t[1])]); }
clear(); G.put(h, x - 40, y, 0); m = bare(G.foe('husk', x - 26, y)); ends = []; h.act = { name: 't_carry', holds: m, t: 0, moveK: 0, update: () => true, rig: { hold: [0, 36, 5, 8] } }; const c = F.holdFoe(m, h, { end: q => ends.push(q) }); c.u = 1; await G.step(20); c.u = 1; const z0 = m.z; F.flingFoe(m, { ang: 0, speed: 200 }); h.act = null; check(ends.join() === 'flung' && m.act.name === 'thrown' && m.z >= z0 - .01 && m.flungBy === h, 'out of his hands it starts where they are, in his name', [ends, m.z, z0]); await G.step(120); check((!m.act || m.act.name === 'floored') && hits.every(q => q[2] === h), 'and all it does is his');

// thrown by a foe at a hero
clear(); G.put(h, x + 10, y, Math.PI); h.inv = 0; const hp = h.hp, b = G.foe('brute', x - 50, y); m = bare(G.foe('husk', x - 38, y)); F.flingFoe(m, { by: b, to: [x + 10, y], up: 70 }); let hurt = null; G.hear('hurt', e => { hurt = e; }); await G.step(80); check(hurt && hurt.hit.src === b && h.hp < hp && hits.some(q => q[0] === m && q[2] === b), 'a brute\'s throw strikes the hero, once, and is the brute\'s', [hurt && hurt.hit.amount, hp - h.hp]); h.act = null; h.hp = h.maxHp;

// over the void: his
const V = await game({ depth: 13 }), lip = V.find((wx, wy) => [0, -16, -32].every(d => V.X.botWalkable(V.L, wx + d, wy)) && [16, 32, 48, 64, 80].every(d => V.L.map.floorAt(wx + d, wy) === 'pit' && V.L.map.heightAt(wx + d, wy) === 0)), P = V.X.party.add({ character: 'dan' }); V.hand(P); V.put(P, lip[0] - 30, lip[1], 0);
for (const up of [70, 260]) { m = V.foe('husk', lip[0] - 8, lip[1]); m.hp = 40; ends = []; let by = null; V.hear('kill', e => { if (e.tgt === m) by = e.src; }); V.page.window.__edFoe.flingFoe(m, { by: P, to: [lip[0] + 44, lip[1]], up, end: q => ends.push(q) }); await V.step(420); check(!m.alive && ends.join() === 'fell' && by === P, `over the void ${up > 100 ? 'from high up' : 'low'} it falls, and is his who threw it`, [m.alive, ends, by && by.character, V.floor(m.x, m.y)]); }
done();
