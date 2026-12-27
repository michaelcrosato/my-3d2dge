// Gates and how they open (src/emberdeep/48d-gates.js) for tools/move-film.mjs: a grate heaved up and gone under, borne for a friend, dropped on whoever is under it; a lever, a plate with a body on it, a windlass, a sealed door.
// Usage: node tools/move-film.mjs gates --only heave,drop [--view iso] [--every 3]
const G = () => window.__edGates, T = 16;
/** a stretch of wall two cells to the north of him, a doorway two cells wide in it, and nothing else about */
const wall = (F, o = {}) => {
  F.clear(); F.open(6); const L = F.ED.L; L.things.length = 0; if (L.HND) L.HND.uses.length = 0; L.TRS = null; for (const p of L.props) if (Math.hypot(p.x - F.h.x, p.y - F.h.y) < 150) p.hidden = true; for (const b of L.torches) if (Math.hypot(b.x - F.h.x, b.y - F.h.y) < 60) b.x += 120; F.god();
  const cx = Math.floor(F.h.x / T), cy = Math.floor(F.h.y / T); F.cx = cx; F.cy = cy; F.X.hands.changeFloor(L, [-5, -4, -3, -2, 1, 2, 3, 4].map(i => ({ cx: cx + i, cy: cy - 1, wall: 1 })), { force: true }); F.g = G().gate(L, [[cx - 1, cy - 1], [cx, cy - 1]], 'N', o); F.put(cx * T, (cy + (o.from || 1.1)) * T, -Math.PI / 2); return L;
};
const base = { at: 'depth-4', size: '190x150', still: true, look: F => [F.cx * T, (F.cy - .3) * T, 8] };
export default [
  { ...base, name: 'heave', size: '190x184', about: 'a tap: up over his head, under it, and it falls behind him', set: F => { wall(F); for (const [x, y] of [[-6, 38], [14, 46]]) { const m = F.foe('husk', 0, 0, { mind: true, hp: 60 }); m.x = F.cx * T + x; m.y = F.cy * T + y; m.ai.aware = true; } }, press: [[.12, 'interact']], secs: 1.7, frames: 20 },
  { ...base, name: 'bear', about: 'held: he bears it', set: F => wall(F), press: [[.12, 'interact', 1.7]], secs: 2.3, frames: 20 },
  { ...base, name: 'back', about: 'from the other side', set: F => { wall(F); F.put(F.cx * T, (F.cy - 1.9) * T, Math.PI / 2); }, press: [[.12, 'interact']], secs: 1.4, frames: 16 },
  { ...base, name: 'drop', about: 'let fall on two who stand under it', set: F => { wall(F, { up: true, from: 2.4 }); for (const x of [-7, 7]) { const m = F.foe('skeleton', 0, 0, { hp: 40 }); m.x = F.cx * T + x; m.y = (F.cy - .3) * T; m.facing = Math.PI / 2; } F.g.by = F.h; }, each: (F, t) => { if (t > .25 && t < .28) G().drops(F.g, F.h); }, secs: 1.6, frames: 18 },
  { ...base, name: 'lever', about: 'thrown, and it goes up', set: F => { const L = wall(F, { from: 1.4 }); F.lv = G().lever(L, (F.cx + 1.9) * T, (F.cy + 1) * T, Math.PI / 2, { does: (h, on) => (on ? G().opens(F.g, h) : G().drops(F.g, h)), back: true, shines: true, to: [F.g.x, F.g.y] }); F.put((F.cx + 1.2) * T, (F.cy + 2) * T, -1); }, press: [[.12, 'interact'], [1.5, 'interact']], secs: 2.6, frames: 20 },
  { ...base, name: 'plate', about: 'a body on the plate holds it open', set: F => { const L = wall(F, { from: 2.2 }); F.pl = G().plate(L, (F.cx + 2.5) * T, (F.cy + 1.5) * T, F.g); }, each: (F, t) => { const h = F.h, on = t > .35 && t < 1.7; if (on !== !!F.stood) { F.stood = on; [h.x, h.y] = on ? [F.pl.x, F.pl.y] : [F.pl.x - 30, F.pl.y + 4]; } }, secs: 2.6, frames: 16 },
  { ...base, name: 'windlass', about: 'wound, hand over hand', set: F => { const L = wall(F, { from: 1.4 }); F.w = G().windlass(L, (F.cx + 2) * T, (F.cy + .8) * T, Math.PI / 2, { text: 'gate.prompt.lever', secs: 1.6, done: h => G().opens(F.g, h) }); F.put((F.cx + 2) * T, (F.cy + 1.7) * T, -Math.PI / 2); }, press: [[.1, 'interact', 1.9]], secs: 2.6, frames: 20 }
];
