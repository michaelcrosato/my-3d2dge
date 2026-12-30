// A boss brought down (src/emberdeep/35a-boss-rides.js, 35b-giants.js), for tools/move-film.mjs: each of the seven bodies spent, ridden and stabbed over, and the blow it dies by (from the floor, from its back, as it lies there); the King into
// his throne, the Wyrm's jaws, and a crawler on his back. Look at: is it plain from across the room that it is spent, does what comes off it come off, is he seen all the while (he is a sixth of it), do his feet stand on it, does he
// come down on open floor.
// Usage: node tools/move-film.mjs bosses [--only spent_king,ride_wyrm,end_colossus] [--hero codex,dan] [--view iso,topdown] [--sides 4]
let b = null;
const BODY = { king: 'cinderking', brood: 'broodmother', wyrm: 'wyrm', bones: 'boneking', colossus: 'colossus', titan: 'fleshtitan', reaver: 'reaver' }, PLANNED = ['king', 'brood', 'wyrm'];
/** the boss on open floor before him, awake and with nothing on its mind, at the share o.life of its life; o.back: its back to him */
const set = (F, who, o = {}) => {
  const X = F.X, id = PLANNED.includes(who) ? BODY[who] : window.__edGiants.compose(20, BODY[who], 'film_' + who); F.clear(); F.god(false); F.open(9); const [dx, dy] = F.way(o.d || 32, 0); b = X.spawnBoss(id, F.h.x + dx, F.h.y + dy, { level: 8 });
  Object.assign(b, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: F.h.x + dx, y: F.h.y + dy, facing: o.back ? F.a : F.a + Math.PI, untargetable: false }); b.ai.aware = true; if (b.bst) { b.bst.introDone = true; b.bst.intro = -1; } if (who === 'wyrm') { b.hz = 14; b.body.rig.reset(b.x, b.y, 14, b.facing, 'line'); }
  F.ED.boss = b; Object.assign(F.h, { maxHp: 1e5, hp: 1e5, inv: 9 }); b.hp = b.maxHp * (o.life || 1); if (o.phase) { b.phase = b.bosPh = o.phase; b.BRD.had = o.phase; } if (!o.throne) F.ED.L.things = F.ED.L.things.filter(t => t.kind !== 'throne'); F.tick(4);
};
const hit = (F, k) => F.X.dealDamage(b, { src: F.h, amount: b.maxHp * k, el: 'phys', kb: 60, crit: false, var: 0 }), at = k => (F, t) => { if (t > .2 && F.hitB !== b) { F.hitB = b; hit(F, k); } };
const film = (name, about, who, o = {}) => ({ name, about, at: 'depth-5', size: '220x190', secs: 5, frames: 18, set(F) { set(F, who, o); if (o.also) o.also(F); }, look: F => [b.x, b.y, who === 'wyrm' ? Math.max(22, F.h.z) : who === 'brood' ? 22 : 30], numbers: () => ({ act: b.act ? b.act.name : '-', wounds: b.BRD_n, off: b.BRD_x }), ...o });
/** he is up on it, and its life all but gone; down: it lies under him */
const near = (F, down) => { hit(F, .1); F.tick(24); F.press('interact'); F.tick(75); if (down) { F.h.act.pair.wounds = 2; F.press('s0'); F.tick(150); } b.phase = 2; b.BRD.had = 2; b.hp = 4; F.h.inv = 9; F.zero(); };
let m = null;
const cling = (name, about, press) => ({ name, about, at: 'depth-6', size: '140x120', secs: 3.4, frames: 24, set(F) { F.clear(); F.god(false); F.open(7); F.ED.L.t = 99; window.__edHold.HLD.had = null; F.X.TUNE.clingOdds = 1; m = F.foe('crawler', 44, 0, { mind: true, hp: 60 }); m.hp = m.maxHp = 60; m.ai.state = 'roam'; m.cool = 0; F.tick(2); }, look: F => [F.h.x, F.h.y, 16], press });
export default [
  ...Object.keys(BODY).map(w => film('spent_' + w, 'it is spent: nobody climbs it', w, { life: w === 'king' ? .62 : .68, d: w === 'king' ? 40 : 34, secs: 2.6, frames: 10, press: [], each: at(.1) })),
  ...Object.keys(BODY).map(w => film('ride_' + w, 'climbed, ridden, three stabs, and over it goes', w, { life: .68, back: true, d: 30, secs: 8, frames: 27, press: [[.5, 'interact'], [1.6, 's0'], [2.9, 's0'], [4.2, 's0'], [1.3, 'go', 1, 0]], each: at(.1) })),
  film('king_hook', 'up the silk, onto the King and off again', 'king', { life: .68, back: true, d: 78, secs: 3.8, frames: 24, press: [[.08, 's2'], [2.45, 'interact']],
    also(F) { const h = F.h; window.__edGiants.spends(b); window.__edArts.learn(h, 'hook'); h.ART_new = null; h.slots[2] = 'hook'; h.ember = h.maxEmber; h.cds = {}; h.inv = 8;
      F.watch(() => { F.I.aimSource = 'bot'; F.I.aimAt = [b.x, b.y]; }); F.tick(8); },
    look: F => [F.h.x, F.h.y, (F.h.z + 14) * F.E.charView(F.game.view).bz / F.game.view.bz] }),
  ...Object.keys(BODY).map(w => film('end_' + w, 'its last blow, from the floor', w, { life: .05, phase: 2, secs: 3.4, frames: 24, size: '240x220', press: [], also(F) { hit(F, .3); F.tick(40); F.press('interact'); F.zero(); }, look: () => [b.x, b.y, w === 'brood' ? 42 : 28] })),
  ...['king', 'brood', 'wyrm', 'bones'].flatMap(w => [film('up_' + w, 'its last blow, from its back', w, { life: .68, back: true, d: 30, secs: 3, frames: 20, press: [[.05, 's0']], also: F => near(F, false) }), film('down_' + w, 'its last blow, as it lies under him', w, { life: .68, back: true, d: 30, secs: 3, frames: 20, press: [[.05, 's0']], also: F => near(F, true) })]),
  film('lies', 'he stands on the fallen King, and strikes down into him', 'king', { life: .68, back: true, d: 30, secs: 5, frames: 24, press: [[0, 's0', 3]], also(F) { hit(F, .1); F.tick(24); F.press('interact'); F.tick(75); F.h.act.pair.wounds = 2; F.press('s0'); F.tick(70); F.zero(); } }),
  film('throne', 'the King, ridden into his own throne', 'king', { life: .62, throne: true, secs: 6, frames: 30, size: '260x220', press: [[.05, 'go', 1, 0]], also(F) { const T = F.ED.L.things.find(q => q.kind === 'throne'), a = Math.PI * 1.5; b.x = T.x; b.y = T.y + 110; F.a = a; b.facing = a; F.put(b.x, b.y + 30, a); F.h.inv = 9; hit(F, .1); F.tick(20); F.press('interact'); F.tick(44); F.zero(); } }),
  film('dives', 'the Wyrm has had enough of him: it rears, and has him in its jaws', 'wyrm', { life: .68, back: true, d: 30, secs: 4.4, frames: 24, press: [], each: F => { const p = F.h.act && F.h.act.pair; if (p && p.kind === 'ride') p.E0.grip = 1; F.h.inv = Math.min(F.h.inv, .1); }, also(F) { F.ED.L.t = 99; window.__edHold.HLD.had = null; hit(F, .1); F.tick(24); F.press('interact'); F.tick(75); F.h.act.pair.dive = 1.6; F.zero(); } }),
  film('jaws', 'its jaws, up from under him', 'wyrm', { life: .6, d: 60, phase: 1, secs: 4.6, frames: 27, press: [], also(F) { F.h.inv = 0; F.ED.L.t = 99; window.__edHold.HLD.had = null; b.patT = 0; b.pat = F.X.REG.patterns.wyrmjaws.start(b); }, look: F => [F.h.x, F.h.y, 28] }),
  cling('cling', 'a crawler on his back, and he rolls over it', [[2.3, 'go', 0, 1], [2.35, 'dodge'], [2.8, 'go']]), cling('shaken', 'he shakes it off', [[1.6, 'go', 1, 0], [1.8, 'go', -1, 0], [2, 'go', 1, 0], [2.2, 'go', -1, 0], [2.4, 'go', 1, 0], [2.6, 'go']])
];
