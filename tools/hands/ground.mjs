// What the other suites of this folder stand on: the library itself (lib.mjs). A depth with nothing in it, a hero who does
// what the test's hand does, a foe that stands where it was put and takes a blow, the world stepped and the same each time.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 1 }), { h, X } = G;
check(G.ED.mode === 'level' && G.ED.depth === 1, 'a depth is open', G.ED.mode);
check(!G.ED.foes.length && !G.L.things.length, 'nothing in it but what the test puts there', [G.ED.foes.length, G.L.things.length]);
const [x, y] = G.open(5); G.put(h, x, y, 0);
const m = G.foe('husk', x + 40, y); await G.step(60);
check(Math.hypot(h.x - x, h.y - y) < .5 && Math.hypot(m.x - x - 40, m.y - y) < .5, 'he and a foe stand where they were put', [h.x - x, m.x - x - 40]);
G.push(h, 1, 0); await G.step(12); G.push(h, 0, 0); check(h.x > x + 3, 'the test pushes his stick and he walks', h.x - x); await G.step(30);
G.put(h, x + 22, y, 0); h.aim = 0; const hp = m.hp; G.press(h, 's0'); const took = await G.until(() => m.hp < hp, 60);
check(took > 0, 'the test presses his blade and the foe takes the blow', took);
const husk = await G.until(() => !h.act, 240); check(husk >= 0, 'and his action ends', h.act && h.act.name);
const run = async () => { const Q = await game({ depth: 1, seed: 3, keep: true }); await Q.step(120); return Q.ED.foes.slice(0, 20).map(f => [f.kind, +f.x.toFixed(3), +f.y.toFixed(3)]).join(' '); };
check(await run() === await run(), 'the same seed gives the same world, step by step');
done();
