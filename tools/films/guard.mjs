// The Ember Guard (src/emberdeep/28b-guard.js) for tools/move-film.mjs: raised and walked behind; a blow stopped; a blow met in time, that throws the striker open; a bone sent back to who threw it; the bash; beaten down;
// what goes through; and the two runes. Look at: is the shield before him whichever way he is turned, does each blow go into his knees, is the parry gold and hard where the perfect dodge is blue and slow, does the bone go
// back to the one who threw it, does the book of Codex stand like a wall and do Dan's scythes cross.
// Usage: node tools/move-film.mjs guard [--only guard-parry] [--hero codex,dan] [--view iso,topdown] [--sides 4]
/** m stands where it was put until it has begun its blow, so that this is sure to land (a pack waits on the camera's side, and a claw begun from there often falls short) */
const near = (F, m, ahead, right) => { const [dx, dy] = F.way(ahead, right); F.watch(() => { if (m.alive && !m.act && !(m.stunT > 0) && !m.openK && !m.GRD_free) { const A = m.atk; if (A && A.phase !== 'wind') { m.GRD_free = true; return; } m.x = F.h.x + dx; m.y = F.h.y + dy; m.cool = Math.min(m.cool, -2); } }); };
const has = (F, rune) => { const h = F.h; window.__edArts.learn(h, 'guard'); h.ART_new = null; h.slots[2] = 'guard'; if (rune) h.skills.guard.rune = rune; h.ember = 100; h.cds = {}; h.hp = h.maxHp; F.quiet(); };
/** a foe that swings by itself: its own mind, wide awake, right before him */
const minded = (F, id, ahead, right = 0, o = {}) => { const m = F.foe(id, ahead, right, Object.assign({ mind: true, hp: 60 }, o)); m.hp = m.maxHp = o.hp || 60; if (m.ai) m.ai.aware = true; m.cool = 0; near(F, m, ahead, right); return m; };
/** the guard goes up so long before the blow of m lands (sec before the end of its wind-up) */
const before = (F, m, sec, then) => F.watch(() => { const A = m.atk; if (F.done1 || !A || A.phase !== 'wind') return; const T = A.spec ? A.spec.wind : A.state.spec.wind; if ((1 - A.u) * T * 1 <= sec) { F.done1 = true; F.hold('s2'); if (then) then(); } });
const base = { at: 'depth-1', size: '150x120', view: ['iso', 'topdown'], frames: 12, look: F => [F.h.x + Math.cos(F.a) * 14, F.h.y + Math.sin(F.a) * 14, 12] };
const row = (name, about, o) => Object.assign({ name: 'guard-' + name, about }, base, o);
export default [
  row('walk', 'raised, walked behind, turned', { set(F) { F.clear(); F.open(5); has(F); F.tick(5); }, press: [[.1, 's2', 1.3], [.3, 'go', 1, 0], [.7, 'go', 0, 1], [1.1, 'go']], secs: 1.7, look: undefined }),
  row('block', 'a husk swings at it', { set(F) { F.clear(); F.open(5); has(F); F.m = minded(F, 'husk', 20); F.hold('s2'); F.tick(20); }, secs: 1.5 }),
  row('parry', 'met in time', { set(F) { F.clear(); F.open(5); has(F); F.done1 = false; F.m = minded(F, 'husk', 20); before(F, F.m, .06); F.until(() => F.done1, 3); }, secs: .9 }),
  row('bone', 'a bone sent back', { size: '230x140', set(F) { F.clear(); F.open(6); has(F); F.done1 = false; const m = F.m = minded(F, 'bonethrower', 82); m.hp = m.maxHp = 24; F.watch(() => { if (F.done1) return; const p = F.ED.fx.find(q => q.kind === 'bolt' && q.team === 'foe'); if (p && Math.hypot(p.x - F.h.x, p.y - F.h.y) < 26) { F.done1 = true; F.hold('s2'); } }); F.until(() => F.ED.fx.some(q => q.kind === 'bolt'), 4); }, secs: 1.1, look: F => [F.h.x + Math.cos(F.a) * 42, F.h.y + Math.sin(F.a) * 42, 12] }),
  row('bash', 'out of it, a bash', { set(F) { F.clear(); F.open(5); has(F); F.foe('husk', 21, 0, { hp: 900 }); F.foe('husk', 26, 14, { hp: 900 }); F.foe('husk', 30, -12, { hp: 900 }); F.hold('s2'); F.tick(20); }, press: [[.1, 's0']], secs: 1.1 }),
  row('spent', 'no ember left: beaten down', { set(F) { F.clear(); F.open(5); has(F); F.h.ember = 2; F.h.stats.emberRegen = 0; F.m = minded(F, 'husk', 20); F.hold('s2'); F.until(() => F.m.atk && F.m.atk.phase === 'wind', 4); }, secs: 1.4 }),
  row('through', 'a Brute: it goes through', { set(F) { F.clear(); F.open(5); has(F); F.m = minded(F, 'brute', 26, 0, { hp: 9000 }); F.hold('s2'); F.until(() => F.m.atk && F.m.atk.phase === 'wind', 6); }, secs: 1.2 }),
  row('reckoning', 'the rune Reckoning: four husks, and he lets go', { size: '200x140', set(F) { F.clear(); F.open(6); has(F, 'reckoning'); for (const [a, r] of [[20, 0], [24, 12], [26, -12], [38, 4]]) minded(F, 'husk', a, r, { hp: 200 }); F.hold('s2'); F.until(() => F.h.act && F.h.act.kept > .6, 6); }, press: [[.12, 's2', .01]], secs: 1.1 }),
  row('stand', 'the rune Stand Fast: all round', { set(F) { F.clear(); F.open(5); has(F, 'stand_fast'); for (const [a, r] of [[20, 0], [-18, 8], [4, -20], [2, 22]]) minded(F, 'husk', a, r, { hp: 200 }); F.hold('s2'); F.tick(30); }, secs: 1.4 })
];
