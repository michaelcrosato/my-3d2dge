// The rooms made by hand (src/emberdeep/48c-room-book.js) for tools/move-film.mjs, each in a depth that has it: the ring and its waves, somebody let out of a cell, a sealed door that has had what it asks for, and the rest of the book.
// Usage: node tools/move-film.mjs rooms --only ring,cell [--view iso] [--every 3]
const B = () => window.__edBook, G = () => window.__edGates, T = 16;
/** that room cut into the depth he is in, where it stands best, nobody else near, and him before its mouth: u to the right of it, v into the room */
const room = (F, id, u = 0, v = -26, o = {}) => {
  const { X, ED } = F, L = ED.L, h = F.h; for (const q of (L.RMB || { rooms: [] }).rooms) if (q.page === id) F.q = q; const q = F.q || B().place(L, id, window.__edTreasure.way(L), B().rng(5), []); if (!q) throw new Error('depth ' + ED.depth + ' has no place for the room "' + id + '"'); if (!F.q && q.wall) G().listens(L, q.wall); F.q = q;
  const [x, y] = q.mouth.length ? B().at(q, u, v) : [q.mid[0] + u, q.mid[1] + v]; for (const m of ED.foes.slice()) if (Math.hypot(m.x - x, m.y - y) < 210 && !(q.foes || []).includes(m)) ED.foes.splice(ED.foes.indexOf(m), 1); h.act = null; F.put(x, y, q.side === 'W' ? Math.PI : -Math.PI / 2); X.UI.cardT = 0; F.god(); F.quiet(); if (o.off) for (const m of q.foes || []) { m.ai.aware = false; } return q;
};
const mid = F => { const q = F.q, g = q.gate || q.wall; return [g.x, g.y, 10]; }, into = v => F => { const [x, y] = B().at(F.q, 0, v); return [x, y, 8]; };
/** a room as it lies there, him u beside and v inside its mouth, the picture on what is c into it */
const lies = (name, id, depth, size, c, v = -14, u = 0, more = {}) => Object.assign({ name, at: 'depth-' + depth, about: 'as he finds it', size, still: true, look: into(c), set: F => { room(F, id, u, v); }, secs: .6, frames: 2 }, more);
export default [
  { name: 'cell', at: 'depth-4', about: 'he heaves it up, and out they run', size: '210x160', still: true, look: mid, set: F => room(F, 'cell', 0, -24), press: [[1.2, 'interact']], secs: 6.4, frames: 30 },
  { name: 'ring', at: 'depth-4', about: 'its chains struck, the gates down, the first of them up', size: '340x220', still: true, look: F => [F.q.ring.x + 20, F.q.ring.y + 14, 8], set: F => { room(F, 'ring', 0, 60); }, press: [[.2, 'interact']], secs: 3.2, frames: 18 },
  { name: 'ring-won', at: 'depth-4', about: 'the last of them down: a chain parts, the lid flies up', size: '340x220', still: true, look: F => [F.q.ring.x + 20, F.q.ring.y + 14, 8], set: F => { room(F, 'ring', 0, 60); const t = F.q.ring; t.st = 1; t.n = t.posts.length; t.gone = t.n - 1; t.foes = []; t.by = F.h; for (const g of [F.q.gate]) { g.to = 0; g.z = 0; } for (let i = 0; i < t.gone; i++) { t.snap[i] = 9; t.lamp[i] = .8; } }, secs: 3, frames: 16 },
  lies('barracks-lies', 'barracks', 8, '360x220', 44, 20, 0, { secs: 3, frames: 6 }),
  { name: 'ring-vault', at: 'depth-5', about: 'the ring in a side vault of a boss', size: '360x230', still: true, look: F => [F.q.ring.x, F.q.ring.y + 8, 8], set: F => { room(F, 'ring_vault', 26, 6); }, press: [[.3, 'interact']], secs: 2.4, frames: 8 },
  { name: 'barracks', at: 'depth-8', about: 'one of them struck, and they are all up', size: '360x220', still: true, look: into(44), set: F => { room(F, 'barracks', 0, 34); }, press: [[.5, 's0', .1]], secs: 2.4, frames: 14 },
  lies('throne-lies', 'throne', 12, '360x240', 70, -8),
  { name: 'throne', at: 'depth-12', about: 'he comes up the cloth, and they rise', size: '360x240', still: true, look: into(70), set: F => { room(F, 'throne', 0, 6); }, press: [[.1, 'go', 1, 0, 2]], secs: 2.8, frames: 14 },
  lies('idol-lies', 'idol', 8, '380x240', 80, -8),
  { name: 'idol', at: 'depth-8', about: 'taken: the stone behind it goes, and he runs', size: '380x240', still: true, look: into(80), set: F => { room(F, 'idol', 0, 112); }, press: [[.2, 'interact'], [.75, 'go', -1, 0, 3]], secs: 3.6, frames: 24 },
  lies('cellar-lies', 'cellar', 14, '340x220', 44, -10),
  { name: 'cellar', at: 'depth-14', about: 'one of the casks has legs', size: '340x220', still: true, look: into(36), set: F => { const q = room(F, 'cellar', 0, 26); }, each: (F, t) => { if (t > .3 && !F.gone) { F.gone = true; B().caskUp(F.X.ED.L.things.find(k => k.kind === 'RMB_cask'), F.h); } }, secs: 3, frames: 18 },
  lies('library-lies', 'library', 9, '340x220', 44, -10),
  { name: 'library', at: 'depth-9', about: 'the book that has the depth in it', size: '300x200', still: true, look: into(40), set: F => { const q = room(F, 'library', 0, 0), t = F.X.ED.L.things.find(k => k.kind === 'RMB_atlas'); F.put(t.x + (q.side === 'W' ? 14 : 0), t.y + (q.side === 'W' ? 0 : 14), q.side === 'W' ? Math.PI : -Math.PI / 2); }, press: [[.2, 'interact']], secs: 1.9, frames: 14 },
  lies('gap-lies', 'gap', 12, '360x250', 66, -8),
  lies('smithy-lies', 'smithy', 9, '340x220', 48, -8, 0, { secs: 2.4, frames: 14 }),
  { name: 'smithy', at: 'depth-9', about: 'his blade in the coals', size: '300x200', still: true, look: into(66), set: F => { const q = room(F, 'smithy', 0, 0), t = F.X.ED.L.things.find(k => k.kind === 'RMB_forge'); for (const m of (q.foes || []).slice()) F.X.ED.foes.splice(F.X.ED.foes.indexOf(m), 1); F.put(t.x + (q.side === 'W' ? 20 : 0), t.y + (q.side === 'W' ? 0 : 20), q.side === 'W' ? Math.PI : -Math.PI / 2); }, press: [[.2, 'interact']], secs: 1.6, frames: 12 },
  { name: 'gibbet', at: 'depth-3', about: 'wound in from over the dark, and let out', size: '340x230', still: true, look: F => [F.q.cage.x + 10, F.q.cage.y, 14], set: F => { const q = room(F, 'gibbet', 0, 0), w = q.cage.wind; F.put(w.x + Math.cos(w.face) * 13, w.y + Math.sin(w.face) * 13, w.face + Math.PI); }, press: [[.3, 'interact', 1.9]], secs: 7, frames: 30 },
  { name: 'vault', at: 'depth-6', about: 'the last it asked for is done, and it goes down', size: '300x210', still: true, look: into(16), set: F => { room(F, 'vault', 0, -26); }, each: (F, t) => { if (t > .4 && !F.fed) { F.fed = true; G().feeds(F.q.wall, { x: F.h.x + 30, y: F.h.y + 20, z: 0 }, 9, F.h); } }, secs: 4, frames: 20 },
  { name: 'vaults', at: 'depth-12', about: 'one that burns by the streak', size: '260x180', still: true, look: into(4), set: F => { room(F, 'vault', 0, -30); }, each: (F, t) => { const S = F.X.ED.L.MKB_rush; if (S) S.n = Math.floor(t * 4); }, secs: 3.4, frames: 12 },
  { name: 'perch', at: 'depth-4', about: 'up between the stone feet, and down on them blade first', foes: [['husk', 62, -12], ['husk', 70, 8], ['skeleton', 80, -4]], size: '260x190', still: true, set: F => { const h = F.h; F.plinth = B().plinth(F.X.ED.L, h.x + 18, h.y); h.facing = h.aim = 0; F.god(); F.quiet(); }, press: [[.15, 'interact'], [.9, 's0', .1]], secs: 2, frames: 16 }
];
