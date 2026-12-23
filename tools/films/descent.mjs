// The way down (src/emberdeep/58-way-down.js) for tools/move-film.mjs: the leap into the waystone, the fall and landing of each theme (on depth 1's floor, whatever its own), the step into a portal and the
// line of light. Look at: does he gather before he springs, is he head first as he goes in, does the near rim hide him; do the fall and the landing read at the size of a player's screen, in every view; does
// what stands there with him (the slab, the puffball, the rope, the gear) carry his feet.
// Usage: node tools/move-film.mjs descent --only leap [--hero dan] [--view iso]     (leap, crypt, ruins, forge, frost, fungal, mine, clockwork, abyss, ossuary, sky, aqueduct, cavern, portal, line)
const THEMES = ['crypt', 'ruins', 'forge', 'frost', 'fungal', 'mine', 'clockwork', 'abyss', 'ossuary', 'sky', 'aqueduct', 'cavern'];
let spot = null;
const here = F => { spot = [F.h.x, F.h.y]; };
export default [
  { name: 'leap', about: 'the leap into the waystone', at: 'depth-2', secs: .8, size: '130x150', set(F) { const e = F.ED.L.exit; F.clear(); F.god(); F.h.x = e.x; F.h.y = e.y; F.h.vx = F.h.vy = 0; F.game.cam.snap = true; F.until(() => F.h.act, 2); here(F); spot = [e.x, e.y]; }, look: () => [spot[0], spot[1], 0] },
  ...THEMES.map(as => ({ name: as, about: 'the fall into a depth, and how the ' + as + ' lands him', at: 'depth-1', secs: 1.15, size: '130x150', set(F) { F.clear(); F.god(); here(F); F.X.dropIn(F.h, 150, { way: true, as }); }, look: () => [spot[0], spot[1], 0] })),
  { name: 'portal', about: 'the step into a town portal', at: 'depth-1', secs: .3, size: '120x100', set(F) { F.clear(); here(F); const v = F.game.view, l = Math.hypot(v.ax, v.ay), q = { x: F.h.x + 14 * v.ax / l, y: F.h.y + 14 * v.ay / l, t: 1 }; F.ED.L.portal = q; F.X.DWN.through(F.h, q, () => {}); }, look: () => [spot[0] + 7, spot[1], 0] },
  { name: 'line', about: 'there again out of the line of light', at: 'depth-1', secs: .6, size: '100x110', set(F) { F.clear(); here(F); F.X.DWN.appear(F.h, '#ffb040'); } }
];
