// The same second attack while the key comes up, then the use button pressed after a third of a second.
// At normal reach for each hero, with a clear view or with eight standing round the two.
// node tools/move-film.mjs read-knee --hero wanderer,codex,dan --view iso,topdown,side --measure
const study = (name, lift, crowd = false) => ({
  name, at: 'depth-1', about: lift ? 'reach, lift, aim and let go' : 'read and finish while swinging', size: '252x170', frames: lift ? 16 : 12, secs: lift ? 2.15 : 1.6,
  set(F) {
    F.clear(); F.open(5); F.ED.L.things.length = 0;
    const d = F.h.character === 'codex' ? 90 : 20, [dx, dy] = F.way(d / 2);
    F.put(F.h.x - dx, F.h.y - dy); F.tick(18);
    const m = F.m = F.foe('husk', d, 0, { hp: 100 }); m.hp = 2;
    if (crowd) F.crowd(8);
    F.X.dealDamage(m, { src: F.h, amount: 1, crit: false, var: 0, el: 'phys', kb: 23, ang: F.a, tags: ['melee'] });
  },
  press: [[0, 's0', .38], [.35, 'interact', lift ? 1 : .08], ...(lift ? [[1.1, 'go', 1, 0], [1.4, 'go']] : [])],
  look: F => [(F.h.x + F.m.x) / 2, (F.h.y + F.m.y) / 2, 20],
  numbers: F => ({ gap: F.off(F.h, F.m), sign: +(F.h.exeCur?.m === F.m), up: F.m.z, shoulder: F.near(F.joint('shC', F.m)) })
});
export default [study('read-finish', false), study('read-lift', true), study('crowded-lift', true, true)];
