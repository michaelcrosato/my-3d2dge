// The Spring Court, south of the green. The real button, turn and rebound for each hero. Run with
// node tools/stations-test.mjs spring-court after a build. Joint and timing checks live in tools/moves/tumbling.mjs.
import { station, check, every, done, HEROES } from './lib.mjs';

const mat = station('tumbling'), vaults = station('vault_run'), tape = station('bounds'), gate = station('spring_court');
for (const S of [gate, mat, vaults, tape]) await S.stands(S === mat ? HEROES : ['wanderer']);
const menu = await gate.visit({}, F => {
  const key = k => F.key(k).tick(2).key(k, false).tick(4), rows = () => F.PG.pauseRows().map(r => r[0]);
  const go = id => { const i = rows().indexOf(F.line('sign.' + id)); if (i < 0) throw new Error('no row for ' + id);
    for (let n = 0; F.X.UI.focus !== i && n < 18; n++) key('ArrowDown'); key('Enter'); };
  const places = [];
  for (const id of ['tumbling', 'vault_run', 'bounds']) {
    key('Escape'); go('spring_court'); go(id); F.tick(15);
    places.push([F.PG.station, F.h.x, F.h.y, F.X.UI.isOpen('pause')]);
  }
  return places;
});
check(menu && ['tumbling', 'vault_run', 'bounds'].every((id, i) => menu[i][0] === id && !menu[i][3]), 'the pause menu takes the player to each of the three lanes', menu);
const lanes = await gate.visit({}, F => {
  const bad = [];
  for (const id of ['tumbling', 'vault_run', 'bounds']) {
    F.spot(id).tick(5); const { x, y } = F.h;
    for (const at of [100, 285, 460, 583]) { F.put(at, y, 0).tick(5); if (F.PG.station !== id) bad.push([id, at, F.PG.station]); }
    F.key('KeyY').tick(2).key('KeyY', false).tick(6); if (Math.hypot(F.h.x - x, F.h.y - y) > 1) bad.push([id, F.h.x, F.h.y]);
  }
  return bad;
});
check(lanes && !lanes.length, 'the prompt and Y stay with the lane all the way to its far end', lanes);
const pass = (F, [back, link]) => {
  const h = F.h, acts = [], down = [], turns = [], m = F.PG.ground('springCourt'); let last, both = 0;
  if (!back) F.go(1, 0).tick(16);
  const x = h.x;
  const off = F.watch(() => {
    const a = h.action; if (!a) return;
    if (a !== last) { acts.push(a.name); turns.push(0); last = a; }
    if (F.rig.J.head[2] < F.rig.J.hipC[2]) turns[turns.length - 1]++;
    if (a.beat === 'plant' && (F.rig.contacts || []).filter(q => q.limb.startsWith('hand') && q.off < .35).length === 2) both++;
    if (a.beat === 'land' && !down.includes(a)) down.push(a);
  });
  F.press('dodge').tick(2);
  if (link && F.until(() => F.beat === 'plant', .6) >= 0) F.press('dodge').tick(15).until(() => acts.length === 2, 1);
  F.until(() => F.beat === 'plant', .65); F.press('jump').tick(6);
  const time = F.until(() => !h.action, 2.5); off(); F.go();
  return { back, link, acts, down: down.length, both, time, x: h.x - x, y: h.y - m.mat, z: h.z, on: h.onGround, turns };
};
const runs = await mat.visits(HEROES.flatMap(hero => [false, true].map(back => [{ hero, into: .5 }, pass, [back, hero === 'wanderer']])));
every(runs, q => {
  if (!q) return false;
  const a = q.back ? 'backHandspring' : 'handspring', b = q.back ? 'backLayout' : 'frontPike';
  return q.acts.join() === (q.link ? [a, a, b] : [a, b]).join() && q.down === q.acts.length && q.turns.every(n => n >= 4) && q.time > 0 && q.on &&
    Math.abs(q.y) < .5 && !q.z && (q.back ? -q.x : q.x) > (q.link ? 105 : 70) && (!q.link || q.both >= 10);
}, 'both directions, a second spring and the jump off the hands reach the feet of every hero');
const balances = await mat.visits([false, true].map(back => [{ into: .4 }, (F, back) => {
  if (!back) F.go(1, 0).tick(16);
  F.hold('dodge').tick(45).go().tick(14);
  const x = F.h.x, a = F.act, locked = () => (F.rig.contacts || []).filter(q => q.off < .1).length === 2;
  const planted = locked(); F.game.rotateView(45); F.go(1, 0).tick(26); const J = F.rig.J;
  const split = Math.abs(J.footL[0] - J.footR[0]), drift = Math.abs(F.h.x - x);
  F.game.rotateView(-45); F.go(0, 1).tick(28); const across = Math.abs(F.rig.J.footL[1] - F.rig.J.footR[1]), still = locked();
  F.go(); if (back) F.press('jump'); else F.hold('dodge', false);
  F.tick(35); const then = F.act; F.hold('dodge', false).tick(75);
  return { back, a, planted, split, across, drift, still, then, end: F.act };
}, back]));
every(balances, q => q && q.planted && q.still && q.drift < .01 && q.split > 18 && q.across > 20 && !q.end && (q.back ? q.then === 'backLayout' : !q.then),
  'both hands hold through a camera turn, a split and a straddle until release or rebound');
mat.shows();
const old = await mat.visit({}, F => { F.go().press('dodge').tick(12); F.key('KeyY').tick(1).key('KeyY', false).tick(12);
  const at = [F.h.x, F.h.y, F.act]; F.put(320, F.PG.ground('springCourt').tape, 0).tick(15).press('dodge').tick(3); return { at, roll: F.act }; });
check(old && old.at[0] === 288 && old.at[1] === 2448 && !old.at[2] && old.roll === 'roll', 'reset breaks a pass, and off the mat Roll is still the roll', old);
const run = (F, pace) => {
  const h = F.h, acts = [], speeds = [], marks = F.PG.ground('springCourt').horses; F.keys(1, 0); if (pace !== 'run') F.hold(pace);
  for (const [x] of marks) {
    if (F.until(() => h.x >= x - 15, 6) < 0) break;
    const v = () => Math.hypot(h.vx, h.vy), before = v(); F.press('jump').tick(2);
    acts.push(F.act === 'vault' ? h.action.form || 'speed' : F.act);
    F.until(() => !h.action, 1.3); speeds.push([before, v()]);
  }
  F.keys(); return { pace, acts, speeds, x: h.x, z: h.z, y: h.y, goal: marks[2][0] + 16 };
};
every(await vaults.visits(['walk', 'run', 'sprint'].map(p => [{ into: .5 }, run, p])), q => q &&
  q.acts.join() === Array(3).fill(({ walk: 'step', run: 'speed', sprint: 'kong' })[q.pace]).join() && q.x > q.goal && !q.z && q.speeds.every(([a, b]) => Math.abs(a - b) < 8),
'over all three horses by the keys, a safety vault, speed vault or kong, out at pace');
const jumps = await tape.visits([['tap', 30], ['run', 53], ['sprint', 78]].map(([how, goal]) => [{ view: 'topdown', into: .5 }, (F, [how, goal]) => {
  F.go(1, 0); if (how === 'sprint') F.hold('sprint'); F.until(() => F.h.x >= 136, 2); const x = F.h.x;
  F.hold('jump').tick(2); if (how === 'tap') F.hold('jump', false);
  let apex = 0; const time = F.until(() => { apex = Math.max(apex, F.h.z); return F.h.onGround; }, 1.5);
  return { how, goal, apex, time, distance: F.h.x - x };
}, [how, goal]]));
every(jumps, q => q && q.time > .15 && Math.abs(q.distance - q.goal) < 6 && (q.how === 'tap' ? q.apex < 14 : q.apex > 30), 'the chalk marks measure three real jumps');
done();
