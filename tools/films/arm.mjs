// Varr's table, the breath he gives away and the winning shove. Watch the sleeve, both elbows and the two hands held together.
// node tools/move-film.mjs arm --measure [--only elbow,pin] [--zoom 1.5]
function table(F) {
  F.game.go('town', {inside:'tavern'}, {fade:0});
  F.until(() => F.ED.L.arm); const a = F.ED.L.arm;
  F.h.gold = 30; F.put(a.x - 24, a.y + 4, 0).tick(8);
}
function breath(F) {
  const m = F.ED.L.arm.match;
  if (m && m.phase === 'pull' && m.span - m.t <= .23 && !(m.used[0] || m.tap[0])) F.press('interact');
}
const base = { at: 'town', size: '152x132', look: F => { const a = F.ED.L.arm; return [a.x + 1, a.y, 10]; }, frames: 12,
  touch: { R: F => { const a = F.ED.L.arm, m = a.match; return m && (m.phase === 'pull' || (m.phase === 'pin' && m.t < .36)) ? a.varr.rig.hand('R') : null; } },
  numbers: F => { const m = F.ED.L.arm.match; return m ? { beat: m.phase, roll: m.side } : {}; } };
export default [
  { ...base, name: 'elbow', about: 'his elbow on the wood, and the breath before the push', set: table, press: [[.08,'interact'],[.65,'interact']], each: breath, secs: 2.75 },
  { ...base, name: 'pin', about: 'the champion goes down and the mugs jump', set(F) {
    table(F); F.press('interact').tick(32).press('interact').tick(44);
    F.until(() => { breath(F); const m = F.ED.L.arm.match; return m && m.k === 3 && m.span - m.t < .56; }, 5);
  }, each: breath, secs: 1.68 }
];
