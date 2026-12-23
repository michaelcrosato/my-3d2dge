// The first vault of a newcomer's first depth (src/emberdeep/59-opening.js, 48-rooms.js, 28a-arts.js) for tools/move-film.mjs: the cracked wall as it stands, its light on the floor; worn open by plain blows, a stone more
// out with each; blown open by the kegs that lean on it; and the tome behind it, read. Look at: is it a crack with light behind it, in each view, and not a lamp; does the wall come down where the crack was; does his hand lie on the page.
// Usage: node tools/move-film.mjs opening [--only crack] [--hero codex,dan] [--view iso,topdown]
const wall = F => F.ED.L.RMS[0].wall, alone = F => { F.clear(); F.god(); F.quiet(); }, before = (F, d) => { const w = wall(F); F.a = -Math.PI / 2; F.put(w.face[0], w.face[1] + d, -Math.PI / 2); };
const noKegs = F => { for (const t of F.ED.L.things) if (t.kind === 'keg') { t.dead = true; t.hidden = true; } F.ED.L.things = F.ED.L.things.filter(t => t.kind !== 'keg'); };
const tome = F => F.ED.L.things.find(t => t.kind === 'ART_tome'), base = { at: 'depth-1', query: 'opening=on', still: true, size: '170x130' };
export default [
  Object.assign({ name: 'crack', about: 'light behind a wall', set: F => { alone(F); noKegs(F); before(F, 40); F.tick(60); }, press: [], secs: 1.5, frames: 4, look: F => [wall(F).face[0], wall(F).face[1] + 12, 14] }, base),
  Object.assign({ name: 'worn', about: 'six blows wear it open', set: F => { alone(F); noKegs(F); before(F, 15); F.tick(20); }, press: [[.05, 's0', 3.6]], secs: 4.2, frames: 14, look: F => [wall(F).face[0], wall(F).face[1] + 6, 14] }, base),
  Object.assign({ name: 'blown', about: 'the kegs that lean on it', set: F => { alone(F); before(F, 74); F.tick(20); const k = F.ED.L.things.filter(t => t.kind === 'keg').sort((a, b) => Math.hypot(a.x - F.h.x, a.y - F.h.y) - Math.hypot(b.x - F.h.x, b.y - F.h.y))[0]; k.onHit({ src: F.h, tags: ['blast'], ang: 0 }); }, press: [], secs: 2.6, frames: 14, look: F => [wall(F).face[0], wall(F).face[1] + 8, 14] }, base, { size: '210x160' }),
  Object.assign({ name: 'tome', about: 'the tome read', set: F => { alone(F); noKegs(F); window.__edRooms.fall(wall(F), null, 'self'); F.tick(150); const t = tome(F); F.a = -Math.PI / 2; F.put(t.x, t.y + 22, -Math.PI / 2); F.tick(20); }, press: [[.1, 'interact']], secs: 2.4, frames: 14, look: F => [tome(F).x, tome(F).y + 8, 16] }, base, { size: '130x130' })
];
