// The Bulwark's shield (src/emberdeep/31a-taken-shield.js) for tools/move-film.mjs: its guard broken a second time, and off its arm it comes; snatched up; worn, and three blows on it; thrown through a line. Look at: does it leave the
// arm it was on, does it lie flat, is it on his forearm and before his chest wherever he runs, does it come up and he go into his knees as a blow lands, does it fly flat.
// Usage: node tools/move-film.mjs taken-shield [--only taken-shield-throw] [--hero codex,dan] [--view iso,topdown] [--sides 4]
const S = () => window.__edShield, ready = F => { F.clear(); F.open(5); F.quiet(); const h = F.h; h.ember = 100; h.hp = h.maxHp; if (h.SHD_on) h.SHD_on = null; F.ED.L.things = F.ED.L.things.filter(t => t.kind !== 'SHD_shield'); };
const gives = (F, n = 3) => { const t = S().make(F.ED.L, { x: F.h.x, y: F.h.y, n }); S().wears(F.h, t); return t; };
const aim = (F, ahead = 100) => { const [dx, dy] = F.way(ahead), x = F.h.x + dx, y = F.h.y + dy; F.watch(() => { F.h.aim = F.a; F.h.tx = x; F.h.ty = y; }); };
const base = { at: 'depth-4', size: '150x120', view: ['iso', 'topdown'], frames: 12, look: F => [F.h.x + Math.cos(F.a) * 16, F.h.y + Math.sin(F.a) * 16, 12] };
const row = (name, about, o) => Object.assign({ name, about }, base, o);
export default [
  row('off', 'its guard broken for the second time', { set(F) { ready(F); aim(F); const m = F.m = F.foe('bulwark', 26, 0, { hp: 9000 }); m.SHD_broke = 1; m.rigState = { pose: 'block' }; F.tick(10); }, each(F, t) { if (F.m && !F.done1 && t > .12) { F.done1 = true; F.X.dealDamage(F.m, { src: F.h, amount: 5, el: 'phys', kb: 240, ang: F.a, tags: ['melee'], var: 0 }); } }, secs: 1.3 }),
  row('take', 'snatched up and worn', { set(F) { ready(F); aim(F); const [dx, dy] = F.way(24, 4), t = S().make(F.ED.L, { x: F.h.x + dx, y: F.h.y + dy, st: 1, lay: 1, yaw: .6 }); F.t0 = t; F.tick(8); }, press: [[.05, 'go', 1, .1], [.18, 'interact'], [.8, 'go']], secs: 1.3 }),
  row('block', 'blows on it', { set(F) { ready(F); aim(F); gives(F); const m = F.foe('husk', 21, 0, { mind: true, hp: 60 }), h = F.h, [dx, dy] = F.way(21); m.hp = m.maxHp = 60; F.watch(() => { const A = m.atk; if (m.alive && !m.act && !(A && A.phase !== 'wind')) { m.x = h.x + dx; m.y = h.y + dy; m.cool = Math.min(m.cool, -2); } }); F.until(() => m.atk && m.atk.phase === 'wind', 4); }, secs: 1.6 }),
  row('run', 'run with', { set(F) { ready(F); aim(F); gives(F, 2); F.tick(20); }, press: [[.05, 'go', 1, 0], [.5, 'go', 0, 1], [.9, 'go', -1, 0]], secs: 1.4, look: undefined }),
  row('throw', 'thrown through a line', { size: '250x140', look: F => [F.h.x + Math.cos(F.a) * 60, F.h.y + Math.sin(F.a) * 60, 12], set(F) { ready(F); aim(F); const t = gives(F); t.pressed = -9; t.t = 9; for (const [a, r] of [[44, 3], [66, -4], [88, 2]]) F.foe('husk', a, r, { hp: 900 }); F.tick(30); }, press: [[.1, 'interact']], secs: 1.4 })
];
