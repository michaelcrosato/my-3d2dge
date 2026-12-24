// The Shield Ride (src/emberdeep/28c-shield-ride.js) for tools/move-film.mjs: onto it and down the floor; steered; through a pack, with somebody beside his way; off a rim over the gap; over deep water; into a wall; into a
// Brute; off it into a plunge; and the two runes. Look at: is the shield under his feet and he side on to the way he goes, does he lean into the turn and not out of it, are those before him thrown to their own sides, does he
// clear the gap and land in his knees, does the wall buck him off onto his feet.
// Usage: node tools/move-film.mjs shield-ride [--only shield-ride-gap] [--hero codex,dan] [--view iso,topdown] [--sides 4]
const has = (F, rune) => { const h = F.h; window.__edArts.learn(h, 'shieldride'); h.ART_new = null; h.slots[2] = 'shieldride'; if (rune) h.skills.shieldride.rune = rune; h.ember = 100; h.cds = {}; h.hp = h.maxHp; F.quiet(); };
/** him in open floor with `far` of it free ahead; end: 'wall' (one square across the end), 'gap' (a drop with floor beyond it within the shield's reach), 'none' (a drop with nothing beyond) */
const lane = (F, far, end = '', on = null) => {
  const L = F.ED.L, M = L.map, own = F.a, R = window.__edRide; F.clear(); const ok = (x, y, d) => (on ? on(L, x, y, d) && (d > 4 || F.X.botWalkable(L, x, y)) : F.X.botWalkable(L, x, y)) && !M.solidAt(x, y) && !(L.things || []).some(t => !t.dead && t.solid && Math.hypot(t.x - x, t.y - y) < 14); let best = null;
  for (let cy = 1; cy < L.h - 1; cy++) for (let cx = 1; cx < L.w - 1; cx++) for (let k = 0; k < (end ? 4 : 8); k++) {
    const a = F.turned ? own : end ? Math.PI / 2 * k : Math.PI / 4 * k, c = Math.cos(a), s = Math.sin(a), x = (cx + .5) * 16, y = (cy + .5) * 16, at = (d, q) => [x + c * d - s * q, y + s * d + c * q]; let good = true;
    for (let d = -16; d <= far && good; d += 8) for (const q of [-12, 0, 12]) if (!ok(...at(d, q), d)) { good = false; break; } if (!good) continue;
    if (end === 'wall') { if (![-14, 0, 14].every(q => M.cell(Math.floor(at(far + 12, q)[0] / 16), Math.floor(at(far + 12, q)[1] / 16)) === 1)) continue; }
    else if (end) { const p = at(far + 14, 0); if (M.floorAt(...p) !== 'pit' || M.solidAt(...p)) continue; const h = F.h, was = [h.x, h.y]; [h.x, h.y] = at(far - 4, 0); const d = R.over(h, c, s); [h.x, h.y] = was; if ((end === 'gap') !== (d > 60)) continue; }
    const d = Math.hypot(x - F.h.x, y - F.h.y); if (!best || d < best.d) best = { x, y, a, d };
  }
  if (!best) throw new Error('no such floor in this depth: ' + end + ' ' + far); F.a = best.a; F.put(best.x, best.y, best.a); F.watch(() => { if (!F.h.act) F.h.aim = F.a; });   // (nobody else has a say in where he looks)
};
const base = { at: 'depth-1', size: '230x140', view: ['iso', 'topdown'], frames: 12, press: [[.1, 's2']], look: F => [F.h.x + Math.cos(F.a) * 26, F.h.y + Math.sin(F.a) * 26, 12] };
const row = (name, about, o) => Object.assign({ name, about }, base, o);
export default [
  row('alone', 'onto it, and down the floor', { set(F) { lane(F, 200); has(F); F.tick(5); }, secs: 1.6 }),
  row('steer', 'steered to the right, and back', { set(F) { lane(F, 130); has(F); F.tick(5); }, press: [[.1, 's2'], [.35, 'go', .3, 1], [.8, 'go', .5, -1], [1.25, 'go']], secs: 1.6 }),
  row('pack', 'through a pack, one beside his way', { set(F) { lane(F, 200); has(F); for (const [a, r] of [[62, 3], [80, -6], [100, 7], [128, 0]]) F.foe('husk', a, r, { hp: 900 }); F.foe('husk', 92, 24, { hp: 900 }); F.foe('skeleton', 118, -25, { hp: 900 }); F.tick(5); }, secs: 1.5 }),
  row('gap', 'off the rim and over', { at: 'depth-3', set(F) { lane(F, 56, 'gap'); has(F); F.tick(5); }, secs: 1.7, look: undefined }),
  row('brink', 'a drop with nothing beyond it', { at: 'depth-3', set(F) { lane(F, 56, 'none'); has(F); F.tick(5); }, secs: 1.1, look: undefined }),
  row('wall', 'into a wall', { set(F) { lane(F, 88, 'wall'); has(F); F.tick(5); }, secs: 1.4 }),
  row('brute', 'into a Brute', { set(F) { lane(F, 130); has(F); F.foe('brute', 96, 0, { hp: 9000 }); F.tick(5); }, secs: 1.4 }),
  row('plunge', 'off it into a plunge', { set(F) { lane(F, 200); has(F); for (const [a, r] of [[150, 0], [160, 10], [158, -11]]) F.foe('husk', a, r, { hp: 900 }); F.tick(5); }, press: [[.1, 's2'], [.5, 's0']], secs: 1.5 }),
  row('runaway', 'the rune Runaway: it runs on alone', { set(F) { lane(F, 200); has(F, 'runaway'); for (const [a, r] of [[180, 0], [195, 8], [190, -9]]) F.foe('husk', a, r, { hp: 900 }); F.tick(5); }, press: [[.1, 's2'], [.45, 'dodge']], secs: 2 }),
  row('ricochet', 'the rune Ricochet', { set(F) { lane(F, 72, 'wall'); has(F, 'ricochet'); F.tick(5); }, press: [[.1, 's2'], [.2, 'go', 1, .5]], secs: 1.7 }),
  row('ice', 'on ice: twice as far', { at: 'depth-6', set(F) { lane(F, 200, '', (L, x, y) => L.map.floorAt(x, y) === 'ice'); has(F); F.tick(5); }, secs: 2 }),
  row('water', 'over deep water', { at: 'depth-17', set(F) { lane(F, 100, '', (L, x, y, d) => (d < 28 ? F.X.botWalkable(L, x, y) || L.map.floorAt(x, y) === 'deep' : L.map.floorAt(x, y) === 'deep')); has(F); F.tick(5); }, secs: 2 })
];
