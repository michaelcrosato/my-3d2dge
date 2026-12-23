// The works (src/emberdeep/93-playground.js: THE WORKS; the engine's section 34): one of each heavy thing, and what each is for. The use button held is his strength: what is let go of falls, runs back or rolls on.
// What it holds, a line a case, each on a page of its own:
//   1. their addresses, for the three heroes: each reset point, its sign, its how-to
//   2. each walked up to from the sides it has, at his own size, half and double, the use key on the first frame its prompt shows: he has it
//   3. the ram's door: held, five blows and he has had enough; let out he is mild, and may be stroked; let go too soon he is out, and knocks him down
//   4. the hens' gate: up, they are all through under it, and home again; let go over one of them, she is none the worse
//   5. the pillar goes over at the third heave, and the vault opens; the chain has the mill going, and it runs down as he lets go
//   6. the bucket comes up with something else each time; the block falls the harder the higher it hung, and drives the post in
//   7. the capstan: Wat takes a bar, the bell goes up and rings, and comes down
//   8. the table over in time stops the corks; too late, he has them
//   9. the cart: filled under the chute, tipped at the furnace; three loads, and Hob makes something
//  10. the boulder let go down the alley has skittles down, and Pip sets them up; so has the cask
//  11. the rope: with his weight in time to it he has Nell in the mire; held and no more, he is in it
//  12. Codex and Dan have the door, the pillar, the capstan, the cart and the boulder, and are asked nothing at the others
// Usage: node tools/build.mjs, then node tools/stations/works.mjs   (or node tools/stations-test.mjs works)
import { station, check, every, note, done } from './lib.mjs';

const S = station('works'), IDS = ['works', 'ram', 'hens', 'pillar', 'mill', 'well', 'wheel', 'capstan', 'upend', 'coal', 'alley', 'rope'], W = id => new Function('return F => F.PG.ground("works").' + id)();
console.log('1. their addresses'); for (const id of IDS) await station(id).stands(id === 'works' ? undefined : ['wanderer']);

console.log('2. walked up to');
const UP = [['ram', 'hold_shut', ['s', 'se'], [88, 1784]], ['hens', 'lift_gate', ['s', 'se', 'sw'], [240, 1722]], ['pillar', 'rock_pillar', ['w'], [436, 1722]], ['mill', 'haul_chain', ['s', 'se', 'sw'], [626, 1774]], ['well', 'wind_well', ['n', 's', 'se'], [84, 1858]], ['wheel', 'wind_wheel', ['n', 'nw', 'ne'], [166, 1848]], ['capstan', 'walk_capstan', ['n', 's', 'w', 'e'], [316, 1864]], ['upend', 'throw_table', ['s', 'se', 'sw'], [444, 1850]], ['coal', 'take_cart', ['w', 'sw', 'nw'], [476, 1938]], ['alley', 'roll_boulder', ['w'], [92, 1954], 46, [1, .5]], ['rope', 'take_rope', ['w', 'nw', 'sw'], [310, 1944], 40]];
for (const [id, prompt, from, to, far = 62, sizes = [1, .5, 2]] of UP) {
  const R = await station(id).walkUps({ to: new Function('return F => ' + JSON.stringify(to))(), from, far, sizes, prompt }, F => { F.hold('interact'); const had = F.until(() => F.PG.ground('works').at || F.PG.ground('works').rope.on, 2); F.tick(30); const on = F.PG.ground('works').at, off = F.hold('interact', false).until(() => !F.PG.ground('works').at && !F.PG.ground('works').rope.on, 12); return { had, on, off }; });
  every(R, w => w.prompt >= 0 && w.had >= 0 && w.off >= 0, `${id}: he has it from each side, and lets go with the button`);
}

console.log('3. the ram\'s door');
const D = await station('ram').visit({}, F => { const o = {}, R = () => F.PG.ground('works').ram; F.PG.ready('away'); F.put(88, 1806, -1.57).tick(10); F.walk(() => [88, 1784], () => F.prompt === 'hold_shut', 3); F.press('interact').hold('interact'); F.tick(40); o.back = Math.abs(F.E.angDiff(F.h.facing, 1.57)) < .3; o.enough = F.until(() => R().st === 'beaten', 40); o.held = [R().held, R().out]; F.hold('interact', false).tick(200); o.ask = F.prompt; F.press('interact').tick(10); F.put(140, 1812, 2.6); o.mild = F.until(() => R().st === 'mild', 9); F.tick(60); const b = R().ram; F.put(b.x + 20, b.y + 10, 3).tick(20); o.stroke = F.prompt; return o; });
check(D && D.back && D.held[0] === 5 && D.held[1] === 0 && D.enough > 5, 'his back to the door he holds five blows, and the ram has had enough', D); check(D && D.ask === 'let_out' && D.mild > 0 && D.stroke === 'stroke', 'let out, he is mild, and may be stroked', D);
const O = await station('ram').visit({}, F => { const o = {}, R = () => F.PG.ground('works').ram; F.put(88, 1802, -1.57); o.out = F.until(() => R().out > 0, 14); let down = 0; o.down = F.until(() => { if (F.h.downed) down++; return down > 3; }, 8); o.home = F.until(() => R().st === 'calm' && !R().door.on, 20); return o; });
check(O && O.out > 0 && O.down >= 0 && O.home > 0, 'with nobody at the door he is out, knocks him down, and goes home', O);

console.log('4. the hens\' gate');
const H = await station('hens').visit({}, F => { const o = {}, G = () => F.PG.ground('works').hens; F.PG.ready('away'); const lift = () => { F.put(240, 1752, -1.57).tick(20); F.walk(() => [240, 1722], () => F.prompt === 'lift_gate', 3); F.press('interact').hold('interact'); }; lift(); o.up = F.until(() => G().gate.at > .9, 4); o.out = F.until(() => G().out === 8, 8); F.hold('interact', false); F.tick(60 * 14); lift(); o.home = F.until(() => G().out === 0, 9); F.hold('interact', false); o.all = G().all; o.sinks = 0; F.tick(60 * 11); lift(); F.until(() => G().gate.at > .9, 4); o.lasts = F.until(() => G().gate.at < .1, 14); F.hold('interact', false).tick(120); return o; });
check(H && H.up >= 0 && H.out > 0 && H.home > 0 && H.all === 2, 'all eight go out under it, and home again', H); check(H && H.lasts > 6 && H.lasts < 11, 'he cannot hold it for ever', H && H.lasts);

console.log('5. the pillar and the vault, the chain and the mill');
const V = await station('pillar').visit({}, F => { const o = {}, P = () => F.PG.ground('works').pillar; const seen = []; for (let i = 0; i < 2; i++) { F.PG.ready('away'); F.put(408, 1722, 0).tick(20); F.walk(() => [436, 1722], () => F.prompt === 'rock_pillar', 3); let n = 0, was = ''; F.press('interact').hold('interact'); const t = F.until(() => { const b = F.beat; if (b === 'heave' && was !== 'heave') n++; was = b; return P().on; }, 8), lean = 0; F.hold('interact', false); const open = F.until(() => P().open >= 1, 6); F.tick(20); seen.push([t, n, open, F.words.slice(-1)[0]]); F.put(384, 1790, 0); F.until(() => !P().on, 20); F.tick(90); } o.seen = seen; return o; });
check(V && V.seen.every(q => q[0] > 0 && q[1] === 3 && q[2] > 0) && V.seen[0][3] !== V.seen[1][3], 'three heaves have it over, the vault opens, and something else is in it the next time', V);
const M = await station('mill').visit({}, F => { const o = {}, P = () => F.PG.ground('works').mill; F.PG.ready('away'); F.put(626, 1802, -1.57).tick(20); F.walk(() => [626, 1774], () => F.prompt === 'haul_chain', 3); F.press('interact').hold('interact'); o.up = F.until(() => P().at >= .99, 8); o.beats = F.until(() => P().beats >= 8, 14); o.shoe = P().made; F.hold('interact', false).tick(60 * 9); o.down = [P().at, P().run, P().v]; return o; });
check(M && M.up > 1 && M.beats > 0 && M.shoe === 1 && M.down[0] === 0 && M.down[1] === 0 && M.down[2] < .05, 'hauled down it lifts the sluice, the hammer beats a horseshoe, and all of it runs down again', M);

console.log('6. the well and the driver');
const B = await station('well').visit({}, F => { const o = { of: [] }, P = () => F.PG.ground('works').well; F.PG.ready('away'); for (let i = 0; i < 3; i++) { F.put(84, 1886, -1.57).tick(20); F.walk(() => [84, 1858], () => F.prompt === 'wind_well', 3); F.press('interact').hold('interact'); F.until(() => P().st === 'up', 9); o.of.push(P().find); F.hold('interact', false); F.until(() => P().st === 'down', 12); F.tick(10); } F.put(84, 1886, -1.57).tick(20); F.walk(() => [84, 1858], () => F.prompt === 'wind_well', 3); F.press('interact').hold('interact').tick(140).hold('interact', false).tick(10); const a = P().at; F.tick(150); o.back = [a, P().at]; return o; });
check(B && new Set(B.of).size === 3 && B.of.every(Boolean), 'the bucket has something else in it each time', B); check(B && B.back[0] > .3 && B.back[1] < .05, 'let go half way, it runs back', B && B.back);
const Q = await station('wheel').visit({}, F => { const o = {}, P = () => F.PG.ground('works').wheel; F.PG.ready('away'); const wind = at => { F.put(166, 1812, 1.57).tick(20); F.walk(() => [166, 1848], () => F.prompt === 'wind_wheel', 3); F.press('interact').hold('interact'); F.until(() => P().at >= at, 9); F.hold('interact', false); const h = P().h; F.until(() => P().blows > n, 4); n = P().blows; const d = h - P().h, k = P().last; F.tick(120); return [k, d]; }; let n = 0; o.low = wind(.35); o.high = wind(.99); o.more = wind(.99); o.done = P().done; return o; });
check(Q && Q.low[0] < .5 && Q.high[0] > .9 && Q.high[1] > Q.low[1] * 1.8, 'the block falls the harder the higher it hung', Q); check(Q && Q.done >= 1, 'and has the post in', Q);

console.log('7. the capstan and the bell');
const C = await station('capstan').visit({}, F => { const o = {}, P = () => F.PG.ground('works').capstan; F.PG.ready('away'); F.put(316, 1902, -1.57).tick(20); F.walk(() => [316, 1864], () => F.prompt === 'walk_capstan', 3); F.press('interact').hold('interact'); o.wat = F.until(() => P().wat === 'capstan', 6); o.top = F.until(() => P().rung, 14); F.hold('interact', false); o.down = F.until(() => P().at <= 0 && !P().rung, 20); o.wats = P().wat; return o; });
check(C && C.wat >= 0 && C.top > 2 && C.down > 5 && C.wats === null, 'Wat takes a bar, it rings at the top, and comes down', C);

console.log('8. the table and the corks');
const K = await station('upend').visit({}, F => { const o = {}, P = () => F.PG.ground('works').upend; F.PG.ready('away'); F.put(444, 1886, -1.57).tick(6); F.walk(() => [444, 1850], () => F.prompt === 'throw_table', 3); F.press('interact').hold('interact'); o.over = F.until(() => P().on, 3); F.hold('interact', false); F.tick(45); o.low = F.act === 'cower'; F.until(() => P().st === 'spent', 9); o.saved = [P().stopped, P().hits]; F.tick(90); o.up = !F.act; F.put(444, 1930, -1.57); o.again = F.until(() => P().st === 'calm' && !P().on, 14); F.tick(90); F.put(444, 1870, -1.57); F.until(() => P().st === 'spent', 12); o.late = [P().stopped, P().hits]; return o; });
check(K && K.over > 0 && K.low && K.saved[0] >= 6 && K.saved[1] === 0 && K.up, 'behind it in time he has none of them, and gets up when they are spent', K); check(K && K.again > 0 && K.late[0] === 0 && K.late[1] >= 3, 'too late he has them', K && K.late);

console.log('9. the cart');
const G = await station('coal').visit({}, F => {
  const o = { fill: [], loads: [] }, P = () => F.PG.ground('works').coal, th = F.PG.make.works.things.find(t => t.way === 'cart'), at = (x, y, a) => { Object.assign(th, { x, y, facing: a, v: 0 }); F.map.moveSolid(th.solid, x, y, 0, { facing: a }); F.put(x - 27 * Math.cos(a), y - 27 * Math.sin(a), a).tick(8); F.press('interact').hold('interact').tick(30); }; F.PG.ready('away');
  F.put(462, 1940, 0).tick(8); F.press('interact').hold('interact').tick(20); F.go(1, 0); o.pace = F.until(() => P().cart.x > 530, 5); F.go().hold('interact', false).tick(40);
  for (let i = 0; i < 3; i++) { at(520, 1902, 0); F.go(1, 0); F.until(() => P().cart.x > 536, 4); F.go(); o.fill.push(F.until(() => P().load >= 1, 4)); F.hold('interact', false).tick(30); at(652, 1948, -1.57); F.go(0, -1); o.loads.push(F.until(() => P().loads > i, 6)); F.go().hold('interact', false).tick(30); } o.heat = P().heat; o.forging = P().forging; o.made = F.until(() => P().made > 0, 12); return o;
});
check(G && G.pace > 0 && G.fill.every(t => t > .5) && G.loads.every(t => t > 0), 'under the chute it fills, and at the furnace it tips', G); check(G && G.heat > .7 && G.made > 4, 'three loads, and Hob has made something', G);

console.log('10. the alley');
const A = await station('alley').visit({}, F => { const o = {}, P = () => F.PG.ground('works').alley; F.PG.ready('away'); const roll = (id, y, till) => { F.put(60, y, 0).tick(20); F.walk(() => [92, y], () => F.prompt === id, 3); const ask = F.prompt; F.press('interact').hold('interact').tick(20); F.go(1, 0); const n = P().n, k = id === 'roll_cask' ? 'cask' : 'ball'; F.until(() => P()[k][0] > till, 5); F.hold('interact', false).go(); const t = F.until(() => P().n > n, 9), down = P().down; F.put(150, 1900, 0); const up = F.until(() => P().st === 'up', 12); F.tick(10); return [ask, t, down, up, P().ball.map(Math.round), P().cask.map(Math.round)]; }; o.ball = roll('roll_boulder', 1954, 116); o.cask = roll('roll_cask', 1932, 116); return o; });
check(A && A.ball[2] >= 5 && A.ball[3] > 0 && Math.abs(A.ball[4][0] - 92) < 4, 'the boulder has skittles down, Pip sets them up, and it is back at its place', A); check(A && A.cask[2] >= 2 && A.cask[3] > 0, 'so has the cask', A && A.cask);

console.log('11. the rope');
const N = await station('rope').visit({}, F => { const o = {}, P = () => F.PG.ground('works').rope, take = () => { F.put(284, 1944, 0).tick(20); F.walk(() => [310, 1944], () => F.prompt === 'take_rope', 3); F.press('interact').hold('interact'); F.until(() => P().on, 2); }; F.PG.ready('away'); take(); let was = ''; o.won = F.until(() => { const b = P().beat; if (b === 'pull' && was !== 'pull') { F.hold('interact', false).tick(1); F.press('interact').hold('interact'); } was = b; return P().won > 0; }, 30); F.until(() => !P().on, 5); F.hold('interact', false).tick(140); take(); o.lost = F.until(() => P().lost > 0, 30); F.hold('interact', false); F.until(() => !P().on, 5); o.nell = P().nell; F.tick(200); o.up = !F.act; return o; });
check(N && N.won > 4 && N.won < 20, 'his weight in it at each pull, he has her in the mire', N); check(N && N.lost > 4 && N.lost < 20 && N.up, 'only holding on, he is in it himself, and gets up', N);

console.log('12. Codex and Dan');
const X = await S.visits(['codex', 'dan'].map(hero => [{ hero }, F => { const o = {}, P = () => F.PG.ground('works'); for (const [id, x, y, a, tx, ty] of [['ram', 88, 1806, -1.57, 88, 1784], ['pillar', 408, 1722, 0, 436, 1722], ['capstan', 316, 1902, -1.57, 316, 1864], ['coal', 462, 1938, 0, 478, 1938], ['alley', 60, 1954, 0, 92, 1954], ['well', 84, 1888, -1.57, 84, 1858], ['mill', 626, 1802, -1.57, 626, 1774], ['hens', 240, 1752, -1.57, 240, 1722], ['upend', 444, 1886, -1.57, 444, 1850], ['rope', 284, 1944, 0, 310, 1944]]) { F.put(x, y, a).tick(20); F.walk(() => [tx, ty], () => F.prompt, 1.2); const ask = F.prompt; let had = null; if (ask) { F.press('interact').hold('interact').tick(40); had = P().at; F.hold('interact', false).tick(60); } o[id] = [ask, had]; } return o; }]));
X.forEach((x, i) => check(x && ['ram', 'pillar', 'capstan', 'coal', 'alley'].every(k => x[k][0] && x[k][1]) && ['well', 'mill', 'hens', 'upend', 'rope'].every(k => !x[k][0]), `${['Codex', 'Dan'][i]} has the five a body of his can lean on, and is asked nothing at the rest`, x));
await station('ram').visit({}, F => { F.PG.ready('away'); F.put(88, 1806, -1.57).tick(10); F.walk(() => [88, 1784], () => F.prompt === 'hold_shut', 3); F.press('interact').hold('interact'); F.until(() => F.PG.ground('works').ram.st === 'charge', 9); F.strip('held', 1.2, { n: 8, w: 130, h: 120 }); });
done();
