// A pack's banner (src/emberdeep/54d-banner.js) for tools/move-film.mjs: the three of them planted, one strained out in the midst of its pack, and at his back as he runs and strikes.
// Usage: node tools/move-film.mjs banner --only pull,back [--view iso] [--every 3]
const B = () => window.__edBanner, bare = F => { F.clear(); F.open(5); const L = F.ED.L; L.BAN = null; L.things.length = 0; if (L.HND) L.HND.uses.length = 0; L.TRS = null; for (const p of L.props) if (Math.hypot(p.x - F.h.x, p.y - F.h.y) < 110) p.hidden = true; F.god(); };
const at = (F, d, r = 0) => [F.h.x + Math.cos(F.a) * d - Math.sin(F.a) * r, F.h.y + Math.sin(F.a) * d + Math.cos(F.a) * r], base = { at: 'depth-3', size: '190x140' };
export default [
  { ...base, name: 'kinds', about: 'the three', hero: 'wanderer', set: F => { bare(F); ['wrath', 'haste', 'ward'].forEach((k, i) => B().plant(F.ED.L, ...at(F, 30, (i - 1) * 40), k, 700 + i)); }, secs: 1.2, frames: 8, still: true, size: '230x150' },
  { ...base, name: 'pull', about: 'strained out, in their midst', set: F => { bare(F); for (const [d, r] of [[46, 6], [30, -30], [34, 34], [-20, 26]]) { const m = F.foe('husk', d, r, { mind: true, hp: 1e6 }); m.pack = 705; m.ai.aware = true; } F.t0 = B().plant(F.ED.L, ...at(F, 17), 'wrath', 705); }, press: [[.1, 'interact']], secs: 2.2, frames: 20 },
  { ...base, name: 'back', about: 'its strength is his', set: F => { bare(F); F.t0 = B().plant(F.ED.L, ...at(F, 17), 'haste', 705); B().takes(F.h, F.t0); F.t0.st = 2; }, press: [[.1, 'go', 1, 0], [.8, 'go'], [.9, 's0'], [1.25, 's0'], [1.7, 'go', -1, -.6], [2.3, 'go']], secs: 2.6, frames: 18 }
];
