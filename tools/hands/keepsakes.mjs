// Nobody saved, taken, saved, home for good. The day after, all eight gifts in the real places that can use them.
// The actual freeing scenes and the way to the stone have their own suites. Here we begin at the stone.
import { game, check, done, near, tap } from './lib.mjs';

const G = await game({ depth: 3, keep: true, draw: 0 }), { X, h, ED } = G, W = G.page.window, A = W.__edLost;
if (!check(A?.cast?.length === 8, 'eight names in the deep')) done();
const visit = async (d, k = 1) => {
  G.h.visits[d] = k - 1; const old = G.L;
  X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => old !== G.L, 360); await G.step(7); return G.L;
};
const town = async inside => { const old = G.L; X.goTown({ inside }); await G.until(() => G.L !== old, 300); await G.step(36); return G.L; };
const folk = () => G.L.npcs.filter(n => n.HME !== undefined), saved = () => X.loadHeroOrNew(h.character);
const q = () => G.L.HME_away?.get(h), empty = () => { ED.foes.length = ED.fx.length = ED.drops.length = 0; h.inv = 99; G.hand(h); };
h.bot = null; h.inv = 99;
check(!A.cast.some(p => A.here(h, p.id)) && A.missing(G.L)[0] === 0, 'a save without their names has them all to find');
check(A.lost(G.L, 0, h) && !A.home(G.L, 0, h) && !A.here(saved(), 0), 'carried off this time, never killed or counted home');
check(!A.missing(await visit(3, 2)).includes(0) && A.missing(await visit(4)).includes(0), 'the one they took waits somewhere deeper');
for (const [i, d] of [4, 4, 6, 7, 8, 10, 11, 12].entries()) {
  const l = await visit(d);
  check(A.missing(l).includes(i) && A.home(l, i, h) && !A.home(l, i, h) && A.here(saved(), i) && !A.with(h, i), 'one return for ' + A.cast[i].name + ', saved at the stone, no gift on that visit');
}
check(!A.missing(await visit(13)).length && A.cast.every(m => A.here(saved(), m.id)), 'the older cage is free to tell another story');
{
  const l = await town(), people = folk();
  check(people.length === 7 && new Set(people.map(n => n.S.name)).size === 7, 'seven people have their places in the square');
  const first = l.HME_house.day, child = people.find(n => n.HME === 5), pip = W.__edTown.npc('pip');
  const lines = people.map(n => n.S.lines(n, h));
  check(lines.every(a => a.length === 2 && a.every(s => s && !/kept\./.test(s))) && people.every(n => n.hands.length === 2), 'each has something to say, and hands to say it with');
  let steps = 0; G.put(h, 590, 320);
  await G.step(600, () => { if (Math.hypot(child.vx, child.vy) > 20 && Math.hypot(pip.vx, pip.vy) > 20 && Math.hypot(child.x - pip.x, child.y - pip.y) < 50) steps++; });
  check(steps > 10, 'Tovi runs with Pip', steps);
  const on = await town();
  check(on.HME_house.day !== first && folk().every((n, i) => n.S.lines(n, h)[1] !== lines[i][1]), 'next time up they have a different line');
}
const bar = await town('tavern'), seat = bar.TVN.seats.find(s => s.id === 'loaf');
check(bar.TVN.seats.length === 4 && seat && folk().length === 1 && folk()[0].HME === 0, 'Ketta is home behind the fourth stool');
h.gold = 100; G.put(h, seat.x, seat.y + 8); G.hand(h); await G.step(6); await tap(G, h); await G.step(138);
check(h.gold === 100 - X.TUNE.mealGold && h.supper === 'loaf' && saved().supper === 'loaf', 'a crust of her bread at the old price');
await tap(G, h); await G.step(8); await town(); const plain = h.stats.armor, speed = h.speedMul;
{
  const l = await visit(8), t = l.BWD.find(t => t.kind === 'BWD_door');
  check(!h.supper && h.stats.armor === plain + X.TUNE.kettaLoaf, 'the armor on the first step only after going down');
  check(near(h.speedMul, speed + X.TUNE.toviRun / 100) && h.buffs.some(b => b.id === 'HME_race'), 'the first strides go faster');
  const room = []; A.marks(l, h, t => room.push(t)); const was = room[0];
  check(room.length >= 1 && room.length <= X.TUNE.pennMarks && room.some(p => !l.seen[(p.y >> 4) * l.w + (p.x >> 4)]), 'Penn shows hoards in the dark');
  was.st = 1; const rest = []; A.marks(l, h, t => rest.push(t)); was.st = 0;
  check(!rest.includes(was), 'an opened hoard loses its cross');
  const fire = t.use.hold(h).secs;
  check(fire < X.TUNE.doorFuse && near(fire, X.TUNE.doorFuse * (1 - X.TUNE.kittFuse / 100)), 'Kitt trims the fuse');
  const light = X.game.lights, add = light.add; let lamp = 0;
  try {
    light.add = function(x, y, z, r, ...args) { if (r === X.TUNE.veyLamp && Math.hypot(h.x - x, h.y - y) < 6) lamp++; return add.call(this, x, y, z, r, ...args); };
    X.game.advance(1 / 120, { draw: true });
  } finally { light.add = add; }
  check(lamp > 0, 'Vey’s lamp shines at his belt');
  empty(); await G.step(754);
  check(!h.buffs.some(b => b.id === 'HME_race') && near(h.speedMul, speed), 'six seconds on, his own feet again');
}
{
  const l = await visit(3), D = W.__edEdge, B = D.bridges().find(b => b.must), S = B.S;
  check(h.stats.armor === plain && !h.buffs.some(b => b.id === 'TVN_loaf'), 'one depth of bread');
  empty(); G.put(h, ...D.point(S, -4, 0)); G.push(h, S.ux, S.uy);
  const at = await G.until(() => D.along(S, h.x, h.y) > S.len, 1040);
  check(at > 0 && !B.st && B.HME_pin && q().pins === 1, 'Gant saves the long bridge under him', [at, B.st, B.HME_pin, q().pins]);
  G.push(h, 0, 0);
  check(l.map.floorAt(...D.point(S, S.len / 2, 0)) !== 'pit', 'still a way back across it');
}
{
  await visit(4); empty(); const [x, y] = G.open(4); G.put(h, x, y, 0); const m = G.foe('husk', x + 39, y);
  await G.step(5); const a = q().shot;
  check(a && a.x < x && a.look.kind === 'arrow' && a.src === h, 'Sere shoots from behind him, to his name');
  await G.step(90); check(m.hp < m.maxHp && q().bolts === 1, 'the arrow strikes, one in a fight');
  await G.step(120); check(q().bolts === 1, 'the fight is still the same fight');
  h.inv = 0; h.hp = h.maxHp * .22; G.put(m, x + 21, y);
  const hit = () => X.dealDamage(h, { src: m, amount: 3, var: 0, crit: false, el: 'phys', kb: 0 });
  hit(); check(q().bell && m.vx > 0, 'the low note drives the enemy away');
  m.vx = m.vy = h.inv = 0; hit(); check(m.vx === 0 && h.hp > 0, 'a second blow rings no bell');
}
{
  X.MOV.off = true; const l = await visit(8);
  check(!q() && !l.BWD && !h.buffs.some(b => b.id === 'HME_race') && !A.missing(l).length, 'moves off keeps the deeds and gives none of their powers', [!!q(), !!l.BWD, h.buffs.map(b => b.id), A.missing(l)]);
  const home = await town(); check(!folk().length && !home.HME_house && saved().deeds.delvers === 255, 'their names still safe in his book');
}
done();
