// The powers and the passive that live on bodies in the air go on with a thrown one (src/emberdeep/30-foe-acts.js; 41-loot.js,
// 28-progression.js): Ninepins sends on whom it bowls over into the next, Skyfall strikes harder what is aloft and bursts where it
// lands, Seismic's wave leaves a kick and lifts what stands before him, Juggernaut stands up under a body a brute throws at him.
// And what chooses its foes (a leap of lightning, bolts from above) passes over the one a friend has in his hands, however near;
// what strikes all it covers takes that one too.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 6 }), { X, h, ED } = G, F = G.page.window.__edFoe, [x, y] = G.open(4), hits = []; X.TUNE.dmgVariance = 0; h.critChance = 0; G.hear('hit', e => hits.push(e));
const fresh = (...powers) => { G.clear(); hits.length = 0; h.act = null; h.powers = powers; h.inv = 0; h.hp = h.maxHp; G.put(h, x - 60, y, 0); }, foe = (id, dx, dy = 0) => { const m = G.foe(id, x + dx, y + dy); m.armor = 0; m.res = {}; m.hp = m.maxHp = 1000; return m; }, proc = m => hits.filter(e => e.tgt === m && e.hit.proc);

// Ninepins: the thrown one bowls over the first, the first the next, which stands out of the throw's own way
for (const on of [false, true]) { fresh(...(on ? ['ninepins'] : [])); const m = foe('husk', -40), a = foe('skeleton', -10), b = foe('skeleton', 22, 1); F.flingFoe(m, { by: h, ang: 0, speed: 220, up: 40, hits: { foe: Object.assign({}, F.FOE_FLING.foe, { most: 1, keep: 0 }) } }); await G.step(60); check(proc(b).length === (on ? 1 : 0) && hits.some(e => e.tgt === a), on ? 'with Ninepins the bowled one bowls the next over' : 'without it the throw ends with the first', [hits.map(e => [e.tgt === m ? 'thrown' : e.tgt === a ? 'first' : 'next', !!e.hit.proc])]); }

// Skyfall: half as much again on what is in the air, and a burst where it comes down
const took = async (...p) => { fresh(...p); const m = foe('husk', -40), a = foe('skeleton', -10), c = foe('skeleton', 44, 12); F.flingFoe(m, { by: h, ang: 0, speed: 220, up: 40, hits: { foe: Object.assign({}, F.FOE_FLING.foe, { most: 1, keep: 0 }) } }); await G.until(() => hits.some(e => e.tgt === a), 60); const e = hits.find(q => q.tgt === a), lost = (1000 - a.hp) / e.dmg; await G.until(() => !a.air && a.z <= 0, 200); await G.step(40); return { lost, burst: hits.filter(q => q.hit.proc && (q.hit.tags || []).includes('aoe')).length, c }; };
const plain = await took(), sky = await took('skyfall'); check(near(plain.lost, 1, .01) && near(sky.lost, 1.5, .01), 'Skyfall: half as much again on whom it sends into the air', [plain.lost, sky.lost]); check(!plain.burst && sky.burst > 0, 'and a burst where that one lands', [plain.burst, sky.burst]);

// Seismic: a kick's wave
fresh('seismic'); h.level = 30; h.skills.kick = { rank: 1 }; h.slots[1] = 'kick'; h.ember = h.maxEmber; h.cds = {}; const far = foe('husk', -5); h.aim = 0; G.press(h, 's1'); const up = await G.until(() => far.air, 120); check(up > 0 && hits.some(e => e.tgt === far && e.hit.proc), 'Seismic: a kick still sends its wave, and it lifts who stands in it', [up, hits.length]);

// Juggernaut: under a body thrown at him
for (const on of [false, true]) { fresh(); h.tree = on ? ['ks_juggernaut'] : []; G.put(h, x + 10, y, Math.PI); const b = foe('brute', -50), m = foe('husk', -38); let hurt = 0; G.hear('hurt', () => { hurt++; }); F.flingFoe(m, { by: b, to: [x + 10, y], up: 70 }); await G.until(() => hurt, 90); const down = !!h.act && h.act.name === 'down', shove = Math.hypot(h.vx, h.vy); check(hurt === 1 && down === !on, on ? 'Juggernaut stands under a thrown body' : 'a thrown body knocks him down', [hurt, down, shove, h.act && h.act.name]); h.act = null; await G.step(5); }

// a foe in a friend's hands beside him, two others further off: whom each power that chooses takes
const friend = X.party.add({ character: 'codex' }); G.hand(friend); const three = async () => { fresh(); for (const q of [h, friend]) { q.act = null; q.inv = 1e9; } h.level = 60; h.ember = h.maxEmber = 500; h.cds = {}; h.st = {}; h._cx = []; G.put(h, x, y, 0); G.put(friend, x + 10, y, 0); const m = foe('husk', 12), a = foe('skeleton', 44), b = foe('skeleton', 56, 22); for (const z of [m, a, b]) z.hp = z.maxHp = 1e7; friend.act = { name: 't_carry', holds: m, t: 0, moveK: 0, cancel: false, rig: { hold: [0, 36, 5, 8] }, update: () => true }; const c = F.holdFoe(m, friend); await G.step(4, () => { c.u = 1; }); return { m, a, b, c, n: z => hits.filter(e => e.tgt === z).length }; };
const cast = async (id, rune, n = 160) => { const o = await three(); h.skills[id] = { rank: 5, rune }; h.slots[2] = id; h.aim = 0; h.tx = o.a.x; h.ty = o.a.y; hits.length = 0; const at = []; const st0 = X.FX.strike; X.FX.strike = q => { at.push(q); return st0(q); }; try { X.useSlot(h, 2); await G.step(n, () => { o.c.u = 1; }); } finally { X.FX.strike = st0; } return Object.assign(o, { at }); };
let o = await cast('chainlightning'); check(o.m.act === o.c && o.n(o.a) === 1 && o.n(o.b) === 1 && !o.n(o.m), 'Chain Lightning leaps past the one in a friend\'s hands', [o.n(o.m), o.n(o.a), o.n(o.b)]);
o = await cast('warcry', 'thunder'); check(o.at.length === 2 && o.at.every(q => Math.hypot(q.x - o.m.x, q.y - o.m.y) > 20) && o.n(o.a) > 0, 'War Cry\'s Thunder calls its bolts on the two others', o.at.map(q => [q.x - x, q.y - y])); check(o.n(o.m) === 1, 'the cry itself, which covers all, reaches it too', o.n(o.m));
o = await three(); h._cx = [{ id: 'cx.quaff.strikes.storm.1', t: 'quaff', e: 'strikes', el: 'storm', rank: 1, k: 1 }]; hits.length = 0; { const at = [], st0 = X.FX.strike; X.FX.strike = q => { at.push(q); return st0(q); }; X.BUS.emit('potion', { h }); X.FX.strike = st0; h._cx = []; check(at.length === 2 && at.every(q => Math.hypot(q.x - o.m.x, q.y - o.m.y) > 20), 'a composed power\'s strikes too', at.map(q => [q.x - x, q.y - y])); }
o = await three(); h.powers = ['tempest']; hits.length = 0; await G.step(1200, () => { o.c.u = 1; h.ember = h.maxEmber; }); check(!o.n(o.m) && o.n(o.a) > 2 && o.n(o.b) > 2, 'Tempest strikes the two others', [o.n(o.m), o.n(o.a), o.n(o.b)]);
done();
