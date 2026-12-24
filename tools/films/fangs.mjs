// Wolves and the boar (src/emberdeep/34-fangs.js) for tools/move-film.mjs, beside him on a depth's floor: a pack at rest and the way it wakes; the feint before him and the leap from behind; one met in the air by
// his blade; the bite of one he stands among; the boar's charge, into him, into a wall, over the ice; its tusks; how each dies.
// Usage: node tools/move-film.mjs fangs --only leap,wall [--view iso] [--every 3]
const pack = (F, at, o = {}) => { F.clear(); F.open(5); F.god(); return at.map(([d, r]) => { const m = F.foe('wolf', d, r, Object.assign({ mind: true, hp: 1e6 }, o)); m.pack = 901; m.ai.st = 'ring'; m.ai.aware = true; m.cool = 9; return m; }); };
const mind = m => m.ai, tusks = (F, d, r = 0, back = 0) => { F.clear(); F.open(5); F.god(); if (back) F.put(F.h.x + Math.cos(F.a) * back, F.h.y + Math.sin(F.a) * back, F.h.facing); const m = F.foe('boar', d, r, { mind: true, hp: 1e6 }); m.ai.st = 'trot'; m.ai.aware = true; m.cool = 0; return m; };
const wide = { at: 'depth-6', size: '200x140', hero: 'wanderer' }, mid = (F, m) => [(F.h.x + m.x) / 2, (F.h.y + m.y) / 2, 10];
export default [
  { ...wide, name: 'rest', about: 'a pack at rest, and how it wakes', set: F => { F.clear(); F.open(5); F.god(); const S = window.__edFangs; F.m = S.settle(F.ED.L, F.X.RNG ? F.X.RNG('film') : F.X.rnd, 'wolf', 4, F.h.x + Math.cos(F.a) * 62, F.h.y + Math.sin(F.a) * 62); for (const m of F.m) m.ai.aware = false; F.h.inv = 9; }, look: F => mid(F, F.m[0]), secs: 2.6, frames: 16 },
  { ...wide, name: 'leap', about: 'one snaps before him, one leaps from behind', set: F => { const [a, b, c] = F.m = pack(F, [[40, 8], [-46, -14], [6, 50]]); F.X.BUS && 0; const P = window.__edFangs.pack(a, 0); P.next = 0; P.woke = true; }, press: [], secs: 2, frames: 20, still: true, look: F => [F.h.x, F.h.y, 10] },
  { ...wide, name: 'swat', about: 'his blade meets it in the air', set: F => { const [a] = F.m = pack(F, [[52, 0]]); window.__edFangs.coil(a, F.h); }, press: [[.62, 's0']], secs: 1.8, frames: 18, still: true, look: F => [F.h.x + 18, F.h.y, 10] },
  { ...wide, name: 'nip', about: 'he stands among them', set: F => { const [a] = F.m = pack(F, [[20, 0]]); a.cool = 0; }, secs: 1.2, frames: 14 },
  { ...wide, name: 'charge', about: 'the boar has him', set: F => { F.m = tusks(F, 74); F.god(false); F.h.hp = F.h.maxHp = 1e5; }, secs: 2.2, frames: 20, still: true, look: F => [F.h.x, F.h.y, 10] },
  { ...wide, name: 'gore', about: 'close by it tosses him', set: F => { F.m = tusks(F, 22); F.m.cool = 9; F.god(false); F.h.hp = F.h.maxHp = 1e5; }, secs: 1.6, frames: 16, still: true },
  { ...wide, name: 'wall', about: 'a wall stops it', set: F => { F.clear(); F.god(); F.before('wall', 16); const f = F.h.facing + Math.PI; F.h.facing = f; const m = F.X.spawnMonster('boar', F.h.x + Math.cos(f) * 78, F.h.y + Math.sin(f) * 78, { instant: true }); m.hp = m.maxHp = 1e6; m.facing = f + Math.PI; m.ai.st = 'trot'; m.ai.aware = true; m.cool = 0; F.m = m; F.x0 = [F.h.x + Math.cos(f) * 26, F.h.y + Math.sin(f) * 26, 8]; }, press: [[.95, 'go', 0, 1], [1.4, 'go']], secs: 4, frames: 20, still: true, look: F => F.x0 },
  { ...wide, name: 'dies', about: 'both, slain', set: F => { F.clear(); F.open(5); F.god(); F.m = ['wolf', 'boar'].map((k, i) => F.foe(k, 26, i ? 16 : -16, { hp: 1 })); }, each: (F, t) => { if (t > .1 && !F.done) { F.done = true; for (const m of F.m) F.X.dealDamage(m, { src: F.h, amount: 99, kb: 160, el: 'phys', ang: F.a }); } }, secs: 2, frames: 14, still: true },
  // had by him (23-executions.js's finishers and 23b-throw.js, where they are there)
  { ...wide, name: 'reels', about: 'near its end: a wolf, a boar', set: F => { F.clear(); F.open(5); F.god(); F.m = ['wolf', 'boar'].map((k, i) => near(F, k, 30, i ? 20 : -20)); }, secs: 1.6, frames: 8, still: true },
  had('scruff', 'wolf', 'by the scruff, into its pack'), had('under', 'wolf', 'its last spring'), had('tusks', 'boar', 'by the tusks, over'),
  had(null, 'wolf', 'lifted and hurled', 'lift-wolf'), had(null, 'boar', 'lifted and hurled', 'lift-boar')
];
/** a foe as near its end as one that can be had is */
function near(F, kind, d, r = 0) { const m = F.foe(kind, d, r, { mind: true, hp: 100 }); m.hp = 8; m.reelT = F.game.time + 60; m.ai.aware = true; return m; }
/** him where so much floor is free ahead of him */
function lane(F, far) {
  const L = F.ED.L, x0 = F.h.x, y0 = F.h.y; for (let r = 0; r < 60; r++) for (let k = 0; k < 16; k++) {
    const a = Math.PI / 4 * (k % 8), x = x0 + Math.cos(k * 1.7) * r * 5, y = y0 + Math.sin(k * 1.7) * r * 5; let ok = true; for (let d = -16; d <= far && ok; d += 6) for (const q of [-13, 0, 13]) { const u = x + Math.cos(a) * d - Math.sin(a) * q, v = y + Math.sin(a) * d + Math.cos(a) * q; if (!F.X.botWalkable(L, u, v) || L.things.some(t => !t.dead && t.solid && Math.hypot(t.x - u, t.y - v) < 12)) ok = false; } if (ok) { F.a = a; F.put(x, y, a); return; }
  }
}
/** hero before one that can be had: his tap (which: the finisher asked for), or the button held (which: null) */
function had(which, kind, about, name = which) {
  return { at: 'depth-6', size: '220x150', name, about, still: true, secs: which ? 1.7 : 2.2, frames: which ? 18 : 20, press: [[.1, 'interact', which ? 0 : 1]], look: F => [F.h.x + 34 * Math.cos(F.a), F.h.y + 34 * Math.sin(F.a), 12],
    set: F => { F.clear(); F.open(5); F.god(); lane(F, 104); const X = window.__edExe; if (!X || !X.EXE) throw new Error('no finishers in this page'); X.EXE.force = which; F.ED.L.EXE_seen = new Set(); F.m = near(F, kind, 25); for (const [d, r] of [[78, -8], [86, 10], [96, 0]]) F.foe(kind === 'wolf' ? 'wolf' : 'husk', d, r, { hp: 900 }); F.tick(20); F.m.reelT = F.game.time + 60; } };
}
