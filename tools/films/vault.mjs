// The yard's knee-high block, run at and vaulted (src/emberdeep/93-playground.js, the station vault) for tools/move-film.mjs. Look at: a hand on its top, no foot
// into it, no stop on either side of it. Codex and Dan have no vault of their own: they go over it as they can.
// Usage: node tools/move-film.mjs vault [--measure]
export default {
  about: 'a run at the yard\'s block, and over it', at: 'playground/yard/{hero}/new/vault', secs: .8, size: '120x100',
  set(F) { F.go(0, -1); if (F.until(() => F.h.y < 304) < 0) throw new Error('he never came to the block'); F.press('jump'); }
};
