// The six powers in 41a-hand-powers.js, each on a piece the hero puts on. The triggers are played from the keys.
// Look for the point of impact, the two separate answers to a parried shot, the sweep around the side he didn't
// face, and a pack that flees the back he is riding. The numbers say when it happened in each picture.
// node tools/move-film.mjs hand-powers --measure [--only wingshear]
function wear(F, id, slot) {
  F.clear();
  const { h, X, ED } = F, L = ED.L;
  L.things.length = 0; L.HND.uses.length = 0; L.TRS = null; for (const p of L.props) p.hidden = true;
  const it = X.makeItem({ slot, rarity: 0, ilvl: 1 }); it.power = id; it.rarity = 3; X.equip(h, it, slot); if (!h.powers.includes(id)) throw new Error(id);
  F.read = { rolls: h.dodges, full: 0, hits: 0, fired: 0, stun: 0, ice: 0, fear: 0 };
  X.BUS.on('hit', e => { if (e.src === h && e.hit.cx) F.read.hits++; }, 'level');
  const on = { slingfire: 'hurled', stonebound: 'finished', wingshear: 'vaulted', prismguard: 'parried', frostlock: 'opened', dreadrider: 'mounted' };
  X.BUS.on(on[id], e => { if (e.h === h) F.read.fired++; }, 'level');
}
function tally(F) {
  const R = F.read, foes = F.ED.foes; R.rolls = F.h.dodges; R.full = Math.max(R.full, F.h.dodges);
  for (const [status, field] of [['freeze', 'ice'], ['fear', 'fear'], ['stun', 'stun']]) R[field] = Math.max(R[field], foes.filter(m => !!m.st[status]).length);
  return { ...R };
}
function room(F, back) {
  F.open(6); const [x, y] = F.way(back); F.put(F.h.x - x, F.h.y - y);
}
function wall(F, type, d) {
  const was = F.turned; F.turned = true; F.before(type, d); F.turned = was;
}
function pack(F, pts) { for (const [d, s] of pts) F.foe('husk', d, s, { hp: 900 }).ai.aware = true; }
function ready(F) { const m = F.foe('husk', 22, 0, { hp: 100 }); m.hp = m.maxHp * .1; m.reelT = F.game.time + 60; F.tick(24); return m; }
function power(name, slot, about, set, press, secs, ahead) {
  return { name, about, at: 'depth-1', size: '240x180', frames: 13, secs, press,
    set(F) { wear(F, name, slot); set(F); F.tick(4); const [x, y] = F.way(ahead); F.middle = [F.h.x + x, F.h.y + y, name === 'dreadrider' ? 26 : 18]; },
    numbers: tally, look(F) {
      if (name !== 'stonebound') return F.middle;
      const [x, y, z] = F.middle, k = Math.max(0, Math.min(1, (F.t - .92) / .23)) * .64;
      return [x + (F.h.x - x) * k, y + (F.h.y - y) * k, z];
    } };
}
export default [
  power('slingfire', 'gloves', 'throw the kneeling foe into eight, the fire hits before they can fly clear', F => {
    room(F, 34); ready(F); pack(F, [[74, 0], [84, 9], [84, -9], [96, 0], [72, 18], [72, -18], [90, 24], [90, -24]]);
  }, [[.03, 'interact', .82]], 2.1, 35),
  power('stonebound', 'legs', 'out of rolls, ram a foe against the wall to bring both charges back', F => {
    if (!F.turned) F.a = Math.PI; wall(F, 'wall', 40); F.ED.L.EXE_seen = new Set(); ready(F); F.h.dodges = 0; F.h.dodgeRe = F.X.TUNE.dodgeRecharge;
  }, [[.05, 'interact'], [.94, 'go', -1, 0], [.95, 'dodge'], [1.22, 'go']], 1.63, 13),
  power('prismguard', 'amulet', 'turn the firebolt, a wave of fire follows it through both foes', F => {
    room(F, 32); const h = F.h; window.__edArts.learn(h, 'guard'); h.ART_new = null; h.slots[2] = 'guard'; h.inv = 0;
    const m = F.foe('husk', 78, 0); pack(F, [[43, 0], [59, 8]]); F.tick(12);
    const p = F.X.FX.bolt({ team: 'foe', src: m, x: m.x, y: m.y, z: 11, ang: F.a + Math.PI, speed: 200, el: 'fire', hit: { amount: 12 } });
    const off = F.watch(() => { if (Math.hypot(p.x - h.x, p.y - h.y) < 23) { off(); F.hold('s2'); F.at(F.t + .4, () => F.hold('s2', false)); } });
  }, [], 1.34, 35),
  power('wingshear', 'boots', 'a blade held up over the wall, then down among the pack', F => {
    wall(F, 'low', 18); pack(F, [[51, 10], [54, -13], [64, 0]]); F.tick(8);
  }, [[.05, 'go', 1, 0], [.06, 'dodge'], [.24, 's0'], [.3, 'go']], 1.52, 29),
  power('frostlock', 'ring', 'strike a lid open in the middle of a pack', F => {
    room(F, 16); const [x, y] = F.way(21); window.__edTreasure.put(F.h.x + x, F.h.y + y, 'plain', F.a + Math.PI + .3);
    pack(F, [[46, 4], [17, -22], [40, 23], [-14, 18]]); F.tick(12);
  }, [[.05, 's0']], 1.15, 19),
  power('dreadrider', 'cloak', 'up on its back, six scatter', F => {
    room(F, 30); F.ED.L.t = 99; const m = F.foe('brute', 26, 0, { mind: true, hp: 900 });
    m.facing = F.a; m.ai.slamCd = m.ai.chargeCd = m.ai.heftCd = m.ai.hugCd = 99;
    pack(F, [[54, 4], [2, -25], [32, -26], [37, 28], [6, 31], [66, -16]]); window.__edHold.dazed(m, 9); F.tick(20);
  }, [[.05, 'interact']], 1.24, 23)
];
