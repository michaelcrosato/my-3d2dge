// Physical powers on the two uniques (41b-return.js). Usage: node tools/move-film.mjs return --measure
// The colours belong on the wrist, in every view. Look for a loop on an actual grip, even when a buck turns both of them on the same frame.
let boss;
const wear = (F, unique) => F.X.equip(F.h, F.X.makeItem({ unique, ilvl: 8 }));
function ride(F) {
  F.clear(); F.open(8); wear(F, 'bloodknot'); F.ED.L.things.length = 0;
  const [dx, dy] = F.way(30), x = F.h.x + dx, y = F.h.y + dy;
  boss = F.X.spawnBoss('cinderking', x, y, { level: 5 }); F.ED.boss = boss;
  Object.assign(boss, { x, y, dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, facing: F.a, hp: 2500, maxHp: 4000, untargetable: false });
  boss.ai.aware = true; F.tick(4);
  F.X.dealDamage(boss, { src: F.h, amount: 500, el: 'phys', kb: 0, crit: false, var: 0 });
  F.until(() => F.h.HND_u?.id === 'ride', .8); F.press('interact');
  F.until(() => F.h.act?.pair?.E0?.phase === 'on', 4);
  F.press('s0'); F.until(() => F.h.rigState.stabs > .25, 2);
}

// Measure each palm to the torso axis, through the catch and the second windup.
// The shield's last sample is its middle on the frame it reached the palm.
let cargo, shield, steered, waiting;
function take(F, heavy, pack) {
  steered = waiting = false; F.clear(); F.open(8); const [sx, sy] = F.way(-32); F.put(F.h.x + sx, F.h.y + sy); F.ED.L.things.length = 0; wear(F, 'homeward'); shield = !heavy;
  if (shield) {
    const S = window.__edShield, [dx, dy] = F.way(90);
    cargo = S.make(F.ED.L, { x: F.h.x, y: F.h.y, n: 2 }); S.wears(F.h, cargo);
    F.map.set(Math.floor((F.h.x + dx) / 16), Math.floor((F.h.y + dy) / 16), 1);
    F.tick(26); F.go(...F.way()); F.press('interact');
    F.until(() => cargo.st === 3, 1); F.go();
  } else {
    cargo = F.foe('husk', 22, 0, { hp: 90 }); cargo.hp *= .1; cargo.reelT = F.game.time + 15;
    F.tick(15); F.hold('interact'); F.until(() => F.h.act?.part === 'up', 1.3);
    if (pack) for (const [dx, dy] of [[69, 0], [80, 10], [78, -8], [94, 1], [76, 21], [80, -21], [-72, 4], [-57, 0]]) F.foe('husk', dx, dy);
    F.go(...F.way()); F.tick(6); F.hold('interact', false); F.until(() => cargo.act?.name === 'hurled', .8); F.go();
    F.until(() => cargo.act?.u > .84, .6);
  }
}
const hand = (F, side) => {
  const a = F.h.act, f = a?.RTN;
  if (shield) return f?.caught && side === 'L' && !a.yielded ? f.trail.at(-1).slice(0, 3) : null;
  if (a?.holds !== cargo || cargo.act?.by !== F.h) return null;
  const p = F.hand(side), q = F.joint('hipC', cargo), e = F.joint('shC', cargo), d = e.map((v, i) => v - q[i]);
  const t = Math.max(0, Math.min(1, p.reduce((k, v, i) => k + (v - q[i]) * d[i], 0) / d.reduce((k, v) => k + v * v, 0)));
  return q.map((v, i) => v + d[i] * t);
};
const rebound = (name, heavy = true, pack = false) => ({
  name, about: heavy ? 'A heaved husk bounces back. Take the weight and let it fly the other way.' : 'A shield with a crack in it, struck off a wall and caught by the strap.',
  at: 'depth-5', size: '202x152', secs: pack ? 1.68 : heavy ? 1.16 : .88, frames: 16,
  set(F) { take(F, heavy, pack); },
  each(F) {
    const a = F.h.act;
    if (heavy && !pack && a?.RTN && !waiting) { waiting = true; F.hold('interact'); }
    if (heavy && !steered && (pack ? a?.RTN?.caught : a?.part === 'up')) {
      steered = true; F.go(...F.way(-1));
      if (!pack) F.at(F.t + .19, () => F.hold('interact', false));
      F.at(F.t + .37, () => F.go());
    }
  },
  touch: { L: F => hand(F, 'L'), R: F => hand(F, 'R') },
  look(F) { return [F.h.x * .61 + cargo.x * .39, F.h.y * .61 + cargo.y * .39, 22 * F.E.charView(F.game.view).bz / F.game.view.bz]; },
  numbers(F) { return { back: Number(!!(cargo.act?.RTN || cargo.RTN)?.back), caught: +!!F.h.act?.RTN?.caught, up: cargo.z, gap: Math.hypot(F.h.x - cargo.x, F.h.y - cargo.y), sent: +(F.h.act?.part === 'hurl') }; }
});

export default [
  { name: 'bloodknot', about: 'An amulet keeps the rider on a bleeding Cinder King', at: 'depth-5', size: '174x150', secs: 2.4, frames: 16, set: ride,
    look: F => [F.h.x, F.h.y, (F.h.z * .87 + 4) * F.E.charView(F.game.view).bz / F.game.view.bz], numbers: F => ({ blood: boss.st.bleed?.t || 0, left: F.h.act?.pair?.E0?.grip ?? -1, locked: F.h.act?.pair?.RTN ? 1 : 0 }) },
  rebound('homeward'), rebound('twice', true, true), rebound('turn', false)
];
