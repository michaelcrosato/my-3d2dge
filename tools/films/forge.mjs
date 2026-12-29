// Harrow's yard at work, all three heroes and all views. The iron: his body leads the hammer, the head meets the steel, and Harrow answers. The post: watch the sack leave the peg and Pip put it back.
// Usage: node tools/move-film.mjs forge --measure [--only iron|straw|pip]
const forge = () => window.__edForge, yard = () => forge().yard;
const stroke = F => {
  const Z = forge(), a = yard().a; F.put(a.x + 16, a.y - 5, 2.85); Z.temper(F.h, F.h.gear.weapon, 3); F.tick(4);
  F.hold('interact'); if (F.until(() => yard().busy && yard().busy.u, 4) < 0) throw Error('no hammer'); F.hold('interact', false);
};
const hit = F => F.X.dealDamage(yard().m, { src: F.h, amount: 18, ang: 0, kb: 120 });
function lineUp(F) {
  const m = yard().m; F.put(m.x - 20, m.y + 3, 0); F.tick(10); hit(F); hit(F); F.tick(12);
}
export default [
  { name: 'iron', about: 'the hammer and the tongs', at: 'town', secs: 1.09, frames: 12, size: '154x154', set: stroke, look: () => [yard().a.x, yard().a.y, 26], press: [[.52, 'interact']],
    numbers(F) { const W = yard().busy; return W ? { heat: W.heat.toFixed(2), gap: forge().geom(yard(), W).contact.toFixed(1), strikes: W.marks.length } : {}; } },
  { name: 'straw', about: 'the third hit knocks off the head', at: 'town', secs: 1.2, frames: 10, size: '172x138', set(F) { lineUp(F); F.press('s0'); },
    look: () => [yard().m.x, yard().m.y, 18], numbers: () => ({ up: yard().sack ? yard().sack.z.toFixed(1) : 'peg' }) },
  { name: 'pip', about: 'Pip lifts, runs with it and leaps to put it back on the peg', at: 'town', secs: 2.1, frames: 14, size: '174x124', set(F) {
    lineUp(F); hit(F); if (F.until(() => yard().sack && yard().sack.phase === 'reach', 12) < 0) throw Error('Pip did not come');
  }, look: () => [yard().m.x + 12, yard().m.y, 15], numbers: () => ({ part: yard().sack ? yard().sack.phase : 'peg' }) }
];
