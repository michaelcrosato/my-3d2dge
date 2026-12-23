// A foe lifted and thrown (src/emberdeep/23b-throw.js), and thrown at him by a Brute (31-monsters.js, MON_heft), for tools/move-film.mjs: the use key held on a husk on its knees, a pack ahead; the same with what is
// no person, with a knight, a keg to throw it at, one that lies; then the Brute with a husk, a keg and a slime beside it. Look at: is it across his hands and never through his head, does he walk under it, is the
// ring on the floor where it comes down, does it leave his hands and not jump, do they go down like pins.
// Usage: node tools/move-film.mjs hurl [--only hurl-slime] [--hero codex,dan] [--view iso,topdown] [--sides 4]
let m = null, b = null;
/** him in the middle of open floor, `far` of it free ahead of him. Turned (--sides): that way, wherever there is floor for it; else whichever way there is most */
const lane = (F, far) => {
  const L = F.ED.L, own = F.a; F.clear(); F.open(5); const x0 = F.h.x, y0 = F.h.y;
  for (let r = 0; r < 100; r++) for (let k = 0; k < 16; k++) {
    const a = F.turned ? own : Math.PI / 4 * (k % 8), x = x0 + Math.cos(k * 1.7) * r * 5, y = y0 + Math.sin(k * 1.7) * r * 5; let ok = true;
    for (let d = -20; d <= far && ok; d += 6) for (const s of [-14, 0, 14]) { const px = x + Math.cos(a) * d - Math.sin(a) * s, py = y + Math.sin(a) * d + Math.cos(a) * s; if (!F.X.botWalkable(L, px, py) || (L.things || []).some(t => !t.dead && t.solid && Math.hypot(t.x - px, t.y - py) < 12)) ok = false; }
    if (ok) { F.a = a; F.put(x, y, a); return; }
  }
  throw new Error('no floor so long' + (F.turned ? ' that way' : ''));
};
const PACK = [[70, 0], [80, 8], [80, -9], [92, 1], [74, 16], [74, -17]];
const one = (name, id = 'husk', o = {}) => ({ name, about: `a ${id} thrown`, at: 'depth-1', size: '230x190', secs: 2, frames: 16,
  set(F) { lane(F, 110); m = F.foe(id, 24); m.hp = m.maxHp * .1; m.reelT = F.game.time + 60; if (o.keg) F.keg(90); else for (const [a, s] of PACK) F.foe('husk', a, s, { hp: 900 }); if (o.set) o.set(F, m); F.tick(30); m.reelT = F.game.time + 60; },
  press: [[.1, 'interact', 1]].concat(o.press || []), numbers: F => ({ gap: Math.hypot(m.x - F.h.x, m.y - F.h.y), up: m.z }), look: F => { const [x, y] = F.way(24); return [F.h.x + x, F.h.y + y, 14]; } });
const lies = (F, q) => { const A = window.__edFoe; A.REG.acts.film_lies = { id: 'film_lies', rank: 3, noMind: true, wear: { rig: () => ({ down: 1, lie: 'back' }) } }; q.lies = { lie: 'back' }; A.foeAct(q, { name: 'film_lies' }); };
const heft = (name, load) => ({ name, about: `a Brute throws a ${load} at him`, at: 'depth-1', size: '250x150', secs: 2.4, frames: 14,
  set(F) { lane(F, 110); b = F.foe('brute', 100, 0, { mind: true }); if (load === 'keg') F.keg(104, 20); else F.foe(load, 104, 20); b.ai.slamCd = b.ai.chargeCd = 99; b.ai.heftCd = 0; F.tick(2); }, look: F => [(F.h.x + b.x) / 2, (F.h.y + b.y) / 2, 14] });
export default [one('hurl'), one('hurl-slime', 'slime'), one('hurl-crawler', 'crawler'), one('hurl-bat', 'bat'), one('hurl-eye', 'eye'), one('hurl-bloater', 'bloater'), one('hurl-knight', 'knight'), one('hurl-keg', 'husk', { keg: true }), one('hurl-skeleton', 'skeleton'), one('hurl-lying', 'husk', { set: lies }), one('hurl-fights-on', 'husk', { press: [[1.12, 's0', .8]] }), heft('heft', 'husk'), heft('heft-keg', 'keg'), heft('heft-slime', 'slime'), heft('heft-bat', 'bat')];
