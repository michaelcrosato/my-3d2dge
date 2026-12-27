// Foes with no person's body, done by hand (src/emberdeep/33a-beasts-by-hand.js), for tools/move-film.mjs: the kinds side by side on the screen, struck from its left, on bare floor. dies-<blow>-a, -b, -c: slain by a cut, a thrust, a blow
// from above, a great one, a blast, fire, frost, lightning, venom. light, heavy, up: struck and living; flip: a spider about to spring is turned over; bowl, kick: a bloater shoved as it swells, and booted; ball: an eye on the floor, into three
// husks. ails-<status>. reel: nearly done for. <kind>-done, -held, -hurl: finished, lifted, thrown into three. Look at: can one tell at the size a player sees it what struck it, and which way; does what lies there read as that kind; is
// nothing in the air that ought to lie; do all three heroes have it in their hands.
// Usage: node tools/move-film.mjs beasts --only dies-cut-a,dies-great-b [--view iso,topdown] ; --only slime-hurl,eye-hurl --hero codex,dan
/** a place on the picture, a across and b down it from his feet, as a way over the ground; from the side, where all stand on one line, across alone */
const on = (v, a, b) => v.toGround(a, b) || v.screenDirToGround(1, 0).map(q => q * a / (v.scale || 1));
let M = [], C = [0, 0];
const A = ['slime', 'imp', 'bat', 'wisp'], B = ['crawler', 'burrower', 'eye', 'bloater'], D = ['mireslime', 'webspinner', 'broodling'], bare = F => { F.X.OPT.fullLight = true; F.X.OPT.numbers = F.X.OPT.bars = false; F.X.UI.hideHud = true; for (const p of F.ED.L.props) p.hidden = true; F.god(); };
/** the kinds in a row across the screen, gap apart, doing nothing, before the viewer, and him out of the way below (or above) them */
const line = (F, kinds, gap, more = {}) => {
  bare(F); const v = F.game.view, f = on(v, 0, 1), q = on(v, 0, -76), a = Math.atan2(f[1], f[0]); C = [F.h.x, F.h.y]; F.put(C[0] + q[0], C[1] + q[1], a);
  M = kinds.map((k, i) => { const [x, y] = on(v, (i - (kinds.length - 1) / 2) * gap, 8), m = F.X.spawnMonster(k, C[0] + x, C[1] + y, { instant: true, roost: false }); m.maxHp = more.hp || 1e5; m.hp = more.life || m.maxHp; m.noLoot = true; m.arch = Object.assign(Object.create(m.arch), { ai: () => {} }); m.facing = a; if (m.arch.flies) m.z = k === 'eye' ? 22 : 15; if (m.hz !== undefined) { m.hz = 14; m.untargetable = false; } return m; });
  F.tick(20); F.done = false;
};
const at = F => [C[0], C[1], 9], base = { at: 'proving', foes: [], hero: ['wanderer'], still: true, look: at };
/** hit, from the left of the screen, every one of them; spec: the blow it is one of (E.MOVES) */
const strike = (F, hit) => { const q = on(F.game.view, 1, 0), ang = Math.atan2(q[1], q[0]), was = F.h.act; if (hit.spec) F.h.act = { rig: { attack: { spec: F.E.move(hit.spec).spec, phase: 'active', u: .5 } } }; for (const m of M) F.X.dealDamage(m, Object.assign({ src: F.h, amount: 20, el: 'phys', kb: 70, ang, noNumber: true, tags: ['melee'] }, hit)); F.h.act = was; };
const struck = (name, about, kinds, hit, o = {}) => ({ ...base, name, about, size: '290x90', secs: 1.7, frames: 12, ...o, set(F) { line(F, kinds, 74, o); if (o.also) o.also(F, M); }, args: { hit }, each(F, t) { if (t > .05 && !F.done) { F.done = true; if (o.before) o.before(F, M); strike(F, hit); } } });
const BLOWS = { cut: { spec: 'slash' }, thrust: { spec: 'thrust' }, down: { spec: 'overhead' }, great: { spec: 'spin', kb: 230 }, blast: { kb: 200, up: 110, tags: ['aoe', 'blast'] }, fire: { el: 'fire', tags: ['spell'], kb: 30 }, frost: { el: 'frost', tags: ['spell'], kb: 30 }, storm: { el: 'storm', tags: ['spell'], kb: 20 }, venom: { el: 'venom', tags: ['dot'], kb: 0 } };
const alive = (name, about, hit, o) => [struck(name + '-a', about, A, { amount: 1, ...hit }, o), struck(name + '-b', about, B, { amount: 1, ...hit }, o)];
const husks = (F, spots) => { for (const [a, b] of spots) { const p = on(F.game.view, a, b), m = F.X.spawnMonster('husk', M[0].x + p[0], M[0].y + p[1], { instant: true }); m.hp = m.maxHp = 1e4; m.arch = Object.assign(Object.create(m.arch), { ai: () => {} }); } };
const ail = id => ({ ...base, name: 'ails-' + id, about: `${id}, on each`, size: '350x70', secs: 1.2, frames: 6, set(F) { line(F, [...A, ...B], 42); for (const m of M) { if (id === 'wet') window.__edAil.bag(m).wet = 6; else m.st[id] = { t: 9, p: 0, n: 3 }; if (id === 'stun') m.stunT = 9; if (id === 'fear') m.speedK = 0; } F.tick(id === 'stun' ? 60 : 4); }, each() { if (id === 'fear') for (const m of M) { m.x = m.x0 = m.x0 === undefined ? m.x : m.x0; m.y = m.y0 = m.y0 === undefined ? m.y : m.y0; } } });
/** one before him, nearly done for, he looking to the right of the screen */
const had = (kind, name, press, secs, o = {}) => ({ ...base, hero: undefined, name: kind + '-' + name, about: `a ${kind}: ${name}`, size: '170x120', secs, frames: 14, press, look: F => { const p = on(F.game.view, o.on || 0, 0); return [C[0] + p[0], C[1] + p[1], 13]; }, ...o.row,
  set(F) { bare(F); C = [F.h.x, F.h.y]; const v = F.game.view, q = on(v, -18, 6), r = on(v, 1, .12); F.a = Math.atan2(r[1], r[0]); F.put(C[0] + q[0], C[1] + q[1], F.a); const m = F.foe(kind, 22); m.maxHp = 1e4; m.hp = 1; m.noLoot = true; if (m.arch.flies) m.z = 5; if (m.hz !== undefined) { m.hz = 14; m.untargetable = false; } M = [m]; if (o.pack) for (const [a, b] of [[80, 0], [92, 10], [96, -12]]) F.foe('husk', a, b, { hp: 9000 }); m.stunT = 9; m.reelT = F.game.time + 60; F.tick(30); m.reelT = F.game.time + 60; } });
/** A lethal cut, a boot, ice broken as it comes down: keep the warning and the body together on the picture, right up to the burst. */
const bursts = (name, hit, secs, also) => struck('bloater-' + name, 'a bloater slain: ' + name, ['bloater'], hit, { size: name === 'cut' ? '256x150' : name === 'ice' ? '194x146' : '210x146', zoom: name === 'cut' ? .75 : 1, hero: undefined, secs, hp: 100, life: 1, before(F, [m]) { if (name === 'ice') m.z = 18; },
  look: F => [(M[0].x + F.h.x) / 2, (M[0].y + F.h.y) / 2, 9], also(F, [m]) { const q = on(F.game.view, -40, 4); F.put(C[0] + q[0], C[1] + q[1], Math.atan2(-q[1], -q[0])); if (name === 'cut') m.ph = 6.08; if (also) also(F, m); } });
export default [
  bursts('cut', BLOWS.cut, 1.42), bursts('boot', BLOWS.great, .7, F => husks(F, [[98, 0]])), bursts('ice', BLOWS.frost, 1.1),
  had('bloater', 'grip', [[.05, 'interact', 4]], 3.1, { row: { size: '182x174', look: () => [C[0], C[1], 21], each(F) { F.X.TUNE.foeGrip = 2; F.X.DIFF.foeSpeed = 2; } } }),
  ...Object.entries(BLOWS).flatMap(([n, h]) => [['a', A], ['b', B], ['c', D]].map(([s, K]) => struck(`dies-${n}-${s}`, `slain: ${n}`, K, h, { hp: 100, life: 3 }))),
  ...alive('light', 'struck', {}, { secs: .7 }), ...alive('heavy', 'laid flat', { kb: 230 }, { secs: 2 }), ...alive('up', 'sent up', { kb: 90, up: 190 }, { secs: 2 }),
  struck('flip', 'a spider about to spring', ['crawler', 'webspinner'], { amount: 1 }, { size: '200x90', secs: 2.8, also(F, L) { L[0].ai.state = 'crouch'; L[0].bp.crouch = 1; L[1].bp.rear = 1; L[1].ai.spit = .5; F.tick(10); } }),
  struck('bowl', 'a swelling bloater shoved', ['bloater'], { amount: 1, kb: 90 }, { size: '290x120', secs: 1.6, also(F, L) { L[0].ai.swell = .3; } }), struck('kick', 'a bloater booted', ['bloater'], { amount: 1, kb: 250, up: 105 }, { size: '290x120', secs: 1.6 }),
  struck('ball', 'an eye on the floor, booted', ['eye'], { amount: 1, kb: 90 }, { size: '290x120', secs: 2.2, also(F, L) { window.__edFalls.foeFloor(L[0], { lie: 'back' }); F.tick(30); husks(F, [[60, 0], [80, 10], [84, -14]]); } }),
  ...['stun', 'fear', 'burn', 'poison', 'bleed', 'chill', 'shock', 'curse', 'freeze', 'wet'].map(ail),
  ...[['a', A], ['b', B]].map(([s, K]) => ({ ...base, name: 'reel-' + s, about: 'nearly done for', size: '290x90', secs: 1.8, frames: 9, set(F) { line(F, K, 74, { life: 1 }); for (const m of M) { m.stunT = 5; m.reelT = F.game.time + 9; } } })),
  ...[...A, ...B, 'webspinner'].flatMap(k => [had(k, 'done', [[.05, 'interact']], 1.5), had(k, 'held', [[.05, 'interact', 9]], 1.8), had(k, 'hurl', [[.05, 'interact', .9]], 2.9, { pack: true, on: 80, row: { size: '230x100', frames: 20 } })])
];
