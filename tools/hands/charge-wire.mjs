// The Shoulder Charge, a cracked wall and a tome in a shared world on 52in1 (src/emberdeep/28a-arts.js, 48-rooms.js), three copies of the page in one round (tools/hub-page.mjs; the room behind the wall: rooms-part.js) and
// the way between them. A player presses his own key: he runs at once on his own copy, and the same way on the host's and the third; whom he meets is on his shoulder on all of them, and is crushed against the wall, once;
// all have him at the same place after. A blow on the crack knocks a stone out on every copy, a blast brings it down on every copy, its room open there and what is in it there; the tome he reads is read on all, the art is
// his, and the third has it to read still.
import { check, near, note, done, withPart } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: withPart('rooms-part.js'), n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }), [A, B, D] = R.cells;
await R.start(); const all = [A, B, D], H = A.copy.ed(), C = B.copy.ed(), V = D.copy.ed(), WA = A.copy.page.window, me = C.HUB.me, own = C.ED.heroes[0], his = X => X.ED.heroes.find(h => h.pid === me), pageB = B.copy.page, h2 = his(H);
let each = null; B.after = () => each && each(); const run = ms => R.C.advance(ms), rest = q => { q.vx *= .8; q.vy *= .8; }, L = H.ED.L, wall = (x, y) => L.map.cell(Math.floor(x / 16), Math.floor(y / 16)) === 1; H.ED.foes.length = 0;
for (const c of [A, B, D]) { const h = his(c.copy.ed()), W = c.copy.page.window; W.__edArts.learn(h, 'charge'); h.slots[2] = 'charge'; h.ART_new = null; h.arts = []; }
/** a lane of open floor that ends at a wall, 104 from him */
let P = null; for (let k = 0; k < 4 && !P; k++) { const a = k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); for (let cy = 2; cy < L.h - 2 && !P; cy++) for (let cx = 2; cx < L.w - 2 && !P; cx++) { const x = cx * 16 + 8, y = cy * 16 + 8, at = (d, q) => [x + c * d - s * q, y + s * d + c * q]; let ok = true; for (let d = -14; d <= 104 && ok; d += 7) for (const q of [-13, 0, 13]) if (!H.botWalkable(L, ...at(d, q)) || L.map.solidAt(...at(d, q)) || L.things.some(t => t.solid && !t.dead && Math.hypot(t.x - at(d, q)[0], t.y - at(d, q)[1]) < 13)) ok = false; if (ok && [-13, 0, 13].every(q => wall(...at(114, q)) && wall(...at(124, q)))) P = [x, y, a]; } }
const [x, y, a] = P, at = (d, q = 0) => [x + Math.cos(a) * d - Math.sin(a) * q, y + Math.sin(a) * d + Math.cos(a) * q], still = () => { for (const c of all) for (const h of c.copy.ed().ED.heroes) { h.bot = null; h.inv = 9; h.hp = h.maxHp; } };
const put = async (px, py, f = 0) => { for (const h of [h2, own]) { h.act = null; Object.assign(h, { x: px, y: py, vx: 0, vy: 0, facing: f, aim: f, cds: {}, ember: 100 }); } still(); await run(900); still(); }, key = (down, code) => { B.copy.sync(); pageB.key(down ? 'keydown' : 'keyup', code); };
const born = (id, d, q = 0, hp = 4e3) => { const m = H.spawnMonster(id, ...at(d, q), { instant: true, level: 1 }); m.hp = m.maxHp = hp; m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); return m; }, there = (X, m) => X.net.W.get('foe', H.net.W.idOf(m));

// ---------- he presses, and all have it ----------
{
  await put(x, y, a); const m = born('husk', 38); await run(900); const [q, z] = [there(C, m), there(V, m)], seen = { host: 0, own: 0, third: 0, ran: [0, 0, 0], gap: 0 }; let hits = 0; const off = H.BUS.on('hit', e => { if (e.src === h2 && e.tgt === m) hits++; }, 'global');
  A.after = () => { if (h2.act && h2.act.name === 'ART_charge') seen.ran[0]++; if (h2.act && h2.act.holds === m) seen.host++; }; each = () => { own.aim = own.facing = a; if (own.act && own.act.name === 'ART_charge') seen.ran[1]++; if (q && q.act && q.act.name === 'rammed') { seen.own++; seen.gap = Math.max(seen.gap, Math.hypot(q.x - own.x, q.y - own.y)); } };
  D.after = () => { const h = his(V); if (h && h.rigState && h.rigState.charging) seen.ran[2]++; if (z && z.act && z.act.name === 'rammed') seen.third++; }; key(true, 'Digit1'); await run(50); key(false, 'Digit1'); const soon = own.act && own.act.name; await run(2200); A.after = D.after = each = null;
  check(soon === 'ART_charge', 'he is off at once on his own copy', soon); check(seen.ran.every(n => n > 6), 'and runs on the host\'s and the third too, in his own picture', seen.ran); check(seen.host > 8 && seen.own > 4 && seen.third > 4 && seen.gap < 26, 'whom he met is on his shoulder on all three', seen);
  check(hits === 2, 'struck as he took it, and once against the wall', hits); check(near(own.x, h2.x, 9) && near(own.y, h2.y, 9) && !own.act && !h2.act, 'they have him at the same place after, his hands free', [own.x - h2.x, own.y - h2.y, own.act && own.act.name, h2.act && h2.act.name]); check(q && near(q.x, m.x, 9) && near(q.y, m.y, 9) && !(q.act && q.act.name === 'rammed'), 'and it lies where it lies', q && [q.x - m.x, q.y - m.y, q.act && q.act.name]); H.ED.foes.length = 0; await run(600);
}

// ---------- the crack, the wall, the tome ----------
{
  const room = all.map(c => (c.copy.ed().ED.L.RMS || [])[0]), w = room.map(q => q && q.wall); check(room.every(q => q && !q.open), 'every copy has the room, shut', [H.ED.L.rec.layout, H.ED.depth, room.map(q => !!q)]); WA.__edRooms.struck(w[0], { src: H.ED.heroes[0], tags: ['melee'] }); await run(700); check(w[0].hurt > 0 && w.every(t => near(t.hurt, w[0].hurt, .011)) && room.every(q => !q.open), 'a blow knocks a stone out of it on all three', w.map(t => t.hurt));
  WA.__edRooms.struck(w[0], { src: H.ED.heroes[0], tags: ['blast'] }); await run(900); check(room.every((q, i) => q.open && q.cells.every(c => all[i].copy.ed().botWalkable(all[i].copy.ed().ED.L, (c.cx + .5) * 16, (c.cy + .5) * 16)) && q.made.every(o => !o.hidden)), 'a blast brings it down on all three, its room open and what is in it there', room.map(q => q.open));
  const tome = all.map(c => c.copy.ed().ED.L.things.find(t => t.kind === 'ART_tome')); for (const c of all) { const h = his(c.copy.ed()); delete h.skills.charge; h.slots[2] = null; } await put(tome[0].x, tome[0].y + 18, -Math.PI / 2); key(true, 'KeyE'); await run(60); key(false, 'KeyE'); const has = await R.until(() => own.arts.includes('charge') && h2.arts.includes('charge'), 2500, 10); await run(700);
  check(has && own.slots[2] === 'charge' && h2.slots[2] === 'charge', 'he reads it: the art is his on his own copy and the host\'s, in his third slot', [own.arts, h2.arts, own.slots]); check(tome.every(t => t.read.length === 1 && t.read[0] === tome[0].read[0]) && tome.every(t => t.glow > .5), 'read by him on all three, and lit still for the others', tome.map(t => [t.read, t.glow]));
}
const errs = R.cells.flatMap(c => R.errors(c)), S2 = C.net.stats; check(!errs.length && !S2.faults && !S2.bad && !C.HUB.stats.refused, 'no error, no fault, nothing refused', [errs.slice(0, 2), S2.faults, S2.bad]);
done();
