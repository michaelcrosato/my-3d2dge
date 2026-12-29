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
  F.until(() => F.h.act?.pair?.E0.phase === 'on', 3);
}
export default [
  { name: 'bloodknot', about: 'An amulet keeps the rider on a bleeding Cinder King', at: 'depth-5', size: '188x170', secs: 1.85, frames: 16, set: ride, press: [[.03, 's0'], [.03, 'go', 1, 0]],
    look: () => [boss.x, boss.y, 34], numbers: F => ({ blood: boss.st.bleed?.t || 0, left: F.h.act?.pair?.E0.grip ?? -1, locked: F.h.act?.pair?.RTN ? 1 : 0 }) }
];
