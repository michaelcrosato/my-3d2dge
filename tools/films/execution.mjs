// The execution (src/emberdeep/23-executions.js) for tools/move-film.mjs: a husk that reels, as a heavy blow near the end of its life leaves it, a leap away
// from him, two more bodies beside it, and the use key. Look at: does he come down on it, does the blade go in where it stands, does it fall with him.
// Usage: node tools/move-film.mjs execution [--sides 4] [--measure]
let m = null;
export default {
  about: 'a husk that reels is executed, two stand by', at: 'depth-1', size: '128x104',
  foes: [['husk', 27], ['husk', 38, 30], ['skeleton', 14, -34]],
  set(F) { m = F.ED.foes[0]; m.hp = 1; m.reelT = F.game.time + 9; },
  press: [[.15, 'interact']],
  numbers: F => ({ gap: Math.hypot(m.x - F.h.x, m.y - F.h.y), tip: F.off(F.rig.tip(), F.joint('shC', m) || m) })
};
