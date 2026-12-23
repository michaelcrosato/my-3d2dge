/* A part for tools/hands/charge-wire.mjs alone (lib.mjs withPart): a room behind a cracked wall with a tome in it, as near the landing as there is rock for one, the same on every copy of a shared world, as a placer
 * puts things there (17-hands.js). It is never in the game. */
def('placers', 'tstRoom', { place(L0) {
  if (!REG.rooms.tst_room) def('rooms', 'tst_room', { rows: ['c...', '.T..', ' MM '], put: { T: (L1, x, y) => [ART_tome(L1, x + 8, y, 'charge', Math.PI / 2)] } }); let at = null, bd = 1e9;
  for (let cy = 2; cy < L0.h - 2; cy++) for (let cx = 2; cx < L0.w - 2; cx++) { const d = Math.hypot((cx + .5) * T16 - L0.start.x, (cy + .5) * T16 - L0.start.y); if (d < bd && RMS_fits(L0, 'tst_room', { cx, cy })) { bd = d; at = { cx, cy }; } } if (at) RMS_cut(L0, 'tst_room', at);
} });
