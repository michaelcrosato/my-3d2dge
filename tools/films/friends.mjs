// node tools/move-film.mjs friends --only crawl,raise,clap --measure
// Hold use for the friend at your feet, even with a pack about, and tap after a boss. Every row changes both heroes.
function pair(F, d) {
  F.clear().quiet(); const { X, h, ED } = F, L = ED.L; L.things.length = L.HND.uses.length = 0; L.mechs.length = 0;
  F.open(4); const f = F.friend = X.party.add({ character: { wanderer: 'codex', codex: 'dan', dan: 'wanderer' }[h.character] });
  f.bot = null; const v = F.game.view.screenDirToGround(1, 0), a = F.a + Math.atan2(v[1], v[0]);
  F.put(h.x, h.y, a); Object.assign(f, { x: h.x + d * Math.cos(a), y: h.y + d * Math.sin(a), z: 0, vx: 0, vy: 0, facing: a + Math.PI, aim: a + Math.PI });
  F.tick(24);
}
function down(F, d) {
  pair(F, d); F.X.party.kill(1); F.friend.vx = F.friend.vy = 0;
}
const base = { at: 'depth-1', size: '168x140', look: F => [(F.h.x + F.friend.x) / 2, (F.h.y + F.friend.y) / 2, 17 * (F.E.charView(F.game.view).bz / F.game.view.bz)], frames: 12,
  touch: { R: F => F.h.rigState?.handR >= .99 ? F.hand('R', F.friend) : null },
  numbers: F => ({ part: F.h.act?.FRD?.A?.beat || (F.friend.rigState?.fallen ? 'crawl' : '') }) };
const raise = { ...base, secs: 1.2, set(F) { down(F, 20); F.tick(114); }, press: [[.08, 'interact', 1.02]] };
export default [
  { ...base, name: 'crawl', about: 'the last yards on the elbows and a hand held up', set(F) { down(F, 30); F.tick(57); }, secs: 2.06 },
  { ...raise, name: 'raise', about: 'reach, take the strain, pull a friend up by the hand' },
  { ...raise, name: 'amid', about: 'rescue at the first sight of a fallen friend among eight foes', set(F) {
    raise.set(F); F.crowd(8); for (const m of F.ED.foes) m.reelT = F.game.time + 4; F.tick(1);
  } },
  { ...base, name: 'clap', about: 'one press after a boss, hands high overhead', set(F) { pair(F, 13); F.X.BUS.emit('bossDown', { m: { bosOwnDeath: true, boss: true } }); F.tick(5); }, press: [[.05, 'interact']], secs: 1.17 }
];
