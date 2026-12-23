// The thrower and the straw knight of the yard's ring (src/emberdeep/93-playground.js, A1) for tools/move-film.mjs. Look at: does he fall away from the ram, over in the air, does he
// land as he turned, does he get up from there; does the knight go down by what struck him, and is he up again as a body is.
// Usage: node tools/move-film.mjs thrower [--only up,wall] [--hero wanderer]
const at = 'playground/yard/wanderer/new/', K = F => F.PG.ground('ring').thrower;
const on = (n, o = {}) => ({ at: at + 'thrower', name: o.name, about: o.about, size: o.size || '170x130', secs: o.secs || 2.6, frames: 18, still: true,
  set(F) { F.spot('thrower').tick(4); const T = K(F); F.put(T.x, T.y, o.face === undefined ? .6 : o.face); for (let i = 0; i < 6000 && !(K(F).n === n && (n === 3 ? K(F).ph === 'drawn' : K(F).ph === 'swings' && !K(F).met)); i++) { if (K(F).n < n || K(F).ph !== 'swings') { const h = F.h; if (h.onGround && !h.downed && !h.action && Math.hypot(h.x - T.x, h.y - T.y) > 5) F.put(T.x, T.y, o.face === undefined ? .6 : o.face); } F.tick(1); } if (n === 3) F.tick(22); }, look: F => { const T = K(F), h = F.h; return [(T.x + h.x) / 2, (T.y + h.y) / 2, 10 + (h.z || 0) * .4]; }, press: o.press, move: o.move });
const knight = (name, about, o) => Object.assign({ at: at + 'straw_knight', name, about, size: '110x90', secs: 3.6, frames: 18, still: true, look: F => { const S = F.PG.ground('ring').straw_knight; return [S.x, S.y, 0]; } }, o);
export default [
  on(0, { name: 'ahead', about: 'thrown from ahead' }), on(1, { name: 'behind', about: 'thrown from behind' }), on(2, { name: 'side', about: 'thrown from the side' }), on(3, { name: 'up', about: 'thrown up', size: '150x190' }), on(4, { name: 'wall', about: 'thrown at the wall' }),
  knight('cuts', 'three cuts', { set(F) { const S = F.PG.ground('ring').straw_knight; F.put(S.x - 20, S.y, 0); }, press: [[.1, 'attack'], [.45, 'attack'], [.8, 'attack']] }),
  knight('knight-behind', 'cut from behind', { set(F) { const S = F.PG.ground('ring').straw_knight; F.put(S.x + 20, S.y, Math.PI); }, press: [[.1, 'attack'], [.45, 'attack'], [.8, 'attack']] })
];
