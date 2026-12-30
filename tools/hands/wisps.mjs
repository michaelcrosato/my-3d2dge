// Make the first waystone fightable with a sword. Watch the rare of the real pack, then watch an orb
// over a pit or a floor with nobody else to get between it and the blade. Leave flight and shot clocks in charge.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 3, keep: true, draw: 0 }), { X, ED, h, L } = G, pit = m => L.map.floorAt(m.x, m.y) === 'pit';
const far = m => Math.hypot(m.x - h.x, m.y - h.y), e = L.exit;
const pack = ED.foes.filter(m => m.kind === 'wisp' && Math.hypot(m.x - e.x, m.y - e.y) < 90);
const rare = pack.find(m => m.elite === 2);
if (!check(rare && pack.length === 9, 'the same nine wisps guard the stone')) done();
L.leaving = true; X.DEV.god = true; G.put(h, e.x, e.y - 29);
let openings = 0, closed = false, coming = false, retreat = false, held = 0, shots = 0, last = false;
// Watch for half a minute. A shot from above the lip before the first approach still counts against him.
await G.step(3600, () => {
  const near = far(rare) <= 26 && !pit(rare);
  if (near) { if (!last) openings++; held++; coming = true; }
  if (near && rare.ai.charge > 0) shots++;
  if (coming && far(rare) >= 50) retreat = true;
  if (pit(rare)) closed = true;
  last = near;
});
check(closed && shots && openings >= 2 && held >= 180 && retreat, 'the rare comes over stone to charge within a sword’s reach and returns to its orbit', [openings, held, shots, retreat]);

// On the same bank put one ordinary wisp out of reach. Hold the sword on it when it comes back.
G.clear(); G.put(h, e.x, e.y - 29, 0);
const m = G.foe('wisp', h.x + 94, h.y, { mind: true, hp: pack.find(q => !q.elite).maxHp }), I = G.hand(h);
m.ai.orbit = 1; m.ai.fire = 3; const hits = [];
G.hear('hit', o => { if (o.tgt === m && o.src === h && o.hit.tags.includes('melee')) hits.push([m.hp, far(m)]); });
check(pit(m), 'a target far out above the chasm');
let near = 0;
await G.step(2000, () => {
  if (!m.alive) return false;
  I.aimAt = [m.x, m.y]; I._d.s0 = !!(near || (!pit(m) && far(m) < 28)); if (I._d.s0) near++;
});
check(hits.length >= 2 && !m.alive && !pit(h), 'a standing swordsman can answer, then finish it with the blade', [near, m.hp, hits]);

// Same old steering over safe ground and with the switch or the new knob off. Pin the first frame of an
// ordinary orbit, then give it all the warning in the world.
G.clear();
const orb = X.REG.ai.orb, free = G.open(3);
for (const [name, bank, off, wait, trial] of [['solid ground', false, false, 1, false], ['moves off', true, true, 1, false], ['disabled', true, false, 0, false], ['a race', true, false, 1, true], ['the crossing', true, false, 1, false]]) {
  const q = G.foe('wisp', 0, 0, { mind: true }), ai = q.ai;
  const [x, y] = bank ? [e.x + 94, e.y - 29] : free;
  G.put(h, x - (bank ? 94 : 24), y); G.put(q, x, y);
  Object.assign(ai, { orbit: 1, fire: 2.25, t: 1, aware: true });
  X.MOV.off = off; X.TUNE.wispBank = wait; ED.round = trial ? {} : null;
  // At rest in the same spot. Read the intended acceleration without letting a wall redirect it.
  for (let n = 0; n < 132; n++) { q.vx = q.vy = 0; orb.update(q, 1 / 120); }
  const rush = name === 'the crossing';
  check(pit(q) === bank && (rush ? q.vx < 0 && Math.abs(q.vy) < 1e-6 : q.vx >= 0 && q.vy < 0), name + (rush ? ' brings it in' : ' keeps the old circle'), [q.vx, q.vy, pit(q)]);
  if (rush) {
    X.MOV.off = true; q.vx = q.vy = 0; orb.update(q, 1 / 120);
    check(!ai.bank && !ai.swoop && q.vy < 0, 'switching off in mid-flight restores the old path and height');
    X.MOV.off = false; ai.charge = .58; ai.over = 1; q.vx = q.vy = 0; orb.update(q, .1);
    check(Math.abs(ai.charge - .48) < 1e-6 && !ai.bank && q.vy < 0, 'an orb with a bolt forming finishes the charge where it started');
  }
  ED.round = null; X.MOV.off = false;
}
done();
