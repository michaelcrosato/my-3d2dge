// The Shoulder Charge (src/emberdeep/28a-arts.js) for tools/move-film.mjs: one before him and a pack behind, no wall near: carried, and thrown off his shoulder at the end; into a wall with whom he carries; alone into it; into a
// Brute, that stops him; through a keg; and Codex and Dan the same, who have a pose of their own. Look at: is he low behind his shoulder with his arm back, is the one he carries on it and not in it, do the others go to their
// own side, does the wall stop him with a jolt, does he stand up out of it.
// Usage: node tools/move-film.mjs charge [--only charge-wall] [--hero codex,dan] [--view iso,topdown] [--sides 4]
/** him in the middle of open floor, `far` of it free ahead of him; ends: with a wall right behind that, met squarely */
const lane = (F, far, ends = false) => {
  const L = F.ED.L, own = F.a; F.clear(); F.open(5); const x0 = F.h.x, y0 = F.h.y, wall = (x, y) => L.map.cell(Math.floor(x / 16), Math.floor(y / 16)) === 1;
  for (let r = 0; r < 160; r++) for (let k = 0; k < 16; k++) {
    const a = F.turned ? own : ends ? Math.PI / 2 * (k % 4) : Math.PI / 4 * (k % 8), x = x0 + Math.cos(k * 1.7) * r * 5, y = y0 + Math.sin(k * 1.7) * r * 5, at = (d, s) => [x + Math.cos(a) * d - Math.sin(a) * s, y + Math.sin(a) * d + Math.cos(a) * s]; let ok = true;
    for (let d = -20; d <= far && ok; d += 6) for (const s of [-14, 0, 14]) { const [px, py] = at(d, s); if (!F.X.botWalkable(L, px, py) || L.map.solidAt(px, py) || (L.things || []).some(t => !t.dead && t.solid && Math.hypot(t.x - px, t.y - py) < 12)) ok = false; }
    if (ok && ends) for (const s of [-16, 0, 16]) if (!wall(...at(far + 10, s)) || !wall(...at(far + 20, s))) ok = false;
    if (ok) { F.a = a; F.put(x, y, a); return; }
  }
  throw new Error('no floor so long' + (F.turned ? ' that way' : ''));
};
const has = F => { const h = F.h; window.__edArts.learn(h, 'charge'); h.ART_new = null; h.slots[2] = 'charge'; h.ember = 100; h.cds = {}; F.quiet(); };
const base = { at: 'depth-1', size: '250x150', frames: 14, press: [[.1, 's2']], look: F => [F.h.x + Math.cos(F.a) * 20, F.h.y + Math.sin(F.a) * 20, 14] };
export default [
  Object.assign({ name: 'charge', about: 'carried, and thrown into the pack', set(F) { lane(F, 200); has(F); F.foe('husk', 40, 0, { hp: 900 }); for (const [a, s] of [[74, 9], [84, -10], [100, 4], [196, 4], [204, -8], [190, 14]]) F.foe('husk', a, s, { hp: 900 }); F.tick(10); }, secs: 1.6 }, base),
  Object.assign({ name: 'charge-wall', about: 'into the wall with it', set(F) { lane(F, 104, true); has(F); F.foe('husk', 36, 0, { hp: 900 }); F.foe('husk', 92, 12, { hp: 900 }); F.foe('husk', 88, -13, { hp: 900 }); F.tick(10); }, secs: 1.5 }, base),
  Object.assign({ name: 'charge-alone', about: 'alone into it', set(F) { lane(F, 80, true); has(F); F.tick(10); }, secs: 1.1 }, base),
  Object.assign({ name: 'charge-brute', about: 'into a Brute', set(F) { lane(F, 120); has(F); F.foe('brute', 90, 0, { hp: 9000 }); F.tick(10); }, secs: 1.2 }, base),
  Object.assign({ name: 'charge-keg', about: 'through a keg, a husk behind it', set(F) { lane(F, 180); has(F); F.keg(50, 3); F.foe('husk', 90, 0, { hp: 900 }); F.tick(10); }, secs: 1.4 }, base)
];
