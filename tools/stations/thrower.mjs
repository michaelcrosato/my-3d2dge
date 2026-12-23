// The thrower of the yard's ring (src/emberdeep/93-playground.js, station thrower; what he does of a throw is his body's: the engine's section 25, tools/moves/falls.mjs): a plate, a frame that
// rolls round it, a ram that swings. A thing that acts on him by itself: copy this for one. What it holds:
//   1. its address, for the three heroes
//   2. he stands on the plate: thrown in turn from ahead, behind, a side, up, and at the wall. Which side he comes down on, how far he turned over, that he sits at the wall's foot, and that he is up again
//      within three seconds; nobody has his figure through the floor
//   3. lying there: the stick takes him back on hands and heels, the roll over aside, a jump has him up sooner
//   4. the frame never stands between him and whoever looks on, in the four views; stood by the plate and not on it, nothing happens
//   5. no captured clip lies over his fall (mocapW), and thrown down from behind he is on his face: the drill's second line
// Usage: node tools/build.mjs, then node tools/stations/thrower.mjs   (or node tools/stations-test.mjs thrower)
import { station, check, every, done } from './lib.mjs';

const S = station('thrower');
console.log('1. its address'); await S.stands();

console.log('2. on the plate: five throws in turn');
const fell = (F, face) => {
  const T = () => F.PG.ground('ring').thrower, out = []; F.spot('thrower').tick(4);
  for (let i = 0; i < 5; i++) {
    F.put(T().x, T().y, face); const n = T().n, w = { next: T().next, lie: null, over: 0, low: 99, clip: 0, seat: false, face }; const off = F.watch(() => { const h = F.h, s = h.rigState(); if (h.lying) { w.lie = w.lie || h.lying; if (h.lying === 'seat') w.seat = true; if (!h.onGround) w.lie = h.lying; else if (!w.down) { w.down = true; w.lie = h.lying; } } if (s.tumble) w.over = Math.max(w.over, Math.abs(s.tumble)); w.low = Math.min(w.low, F.head()[2]); if (h.downed) w.clip = Math.max(w.clip, F.rig.mocap ? F.rig.mocapW || 0 : 0); });
    w.thrown = F.until(() => T().n > n, 5); w.up = F.until(() => !F.h.downed && F.h.onGround && !F.act, 4); off(); out.push(w); F.until(() => T().ph === 'drawn', 5);
  }
  return out;
};
const R = await S.visits([.6, 2.4].map(face => [{}, fell, face])), all = R.flat();
every(all, w => w && w.thrown > .3 && w.thrown < 3, 'he is thrown within three seconds of standing there');
check(R.every(r => r && r.map(w => w.next).join() === 'ahead,behind,side,up,wall'), 'from ahead, from behind, from a side, up, at the wall', R.map(r => r && r.map(w => w.next)));
const by = k => all.filter(w => w && w.next === k);
every(by('ahead'), w => w.lie === 'face' && w.over > .9, 'from ahead he goes over backward, and is on his face'); every(by('behind'), w => w.lie === 'back' && w.over > .9, 'from behind over forward, and on his back');
every(by('side'), w => /left|right/.test(w.lie) && w.over > .9, 'from a side over sideways, and on a side'); every(by('up'), w => w.over > .9, 'up, he turns over too'); every(by('wall'), w => w.seat, 'at the wall he goes down it and sits at its foot');
every(all, w => w && w.up > .4 && w.up < 3.2, 'and is up again within three seconds'); every(all, w => w && w.low > 0, 'his head is never in the ground'); every(all, w => w && w.clip === 0, 'no captured clip lies over any of it');

console.log('3. lying there');
const lies = (F, how) => {
  const T = () => F.PG.ground('ring').thrower; F.spot('thrower').tick(4); F.put(T().x, T().y, .6); F.until(() => T().n > 0, 5); F.until(() => F.h.onGround && F.h.lying, 3); F.tick(6); const x = F.h.x, y = F.h.y, f = F.h.facing; let scr = 0; const off = F.watch(() => { if (F.h.scrambling) scr++; });
  if (how === 'stick') F.go(-Math.cos(f + 1.2), -Math.sin(f + 1.2)); else if (how) F.press(how); const up = F.until(() => !F.h.downed && !F.act, 5); off(); F.go(); return { how, scr, up, far: Math.hypot(F.h.x - x, F.h.y - y), act: F.act };
};
const [none, stick, roll, jump] = await S.visits([null, 'stick', 'dodge', 'jump'].map(how => [{}, lies, how]));
check(stick && stick.scr > 10 && stick.far > 8, 'the stick held, he scrambles back on hands and heels', stick); check(roll && none && roll.far > 14 && roll.up < none.up, 'the roll takes him over aside and up', { roll, none }); check(jump && none && jump.up < none.up - .1, 'a jump has him up sooner', { jump, none });

console.log('4. who looks on');
const seen = await S.visits(['iso', 'threequarter', 'topdown', 'brawler'].map(view => [{ view }, F => { const T = () => F.PG.ground('ring').thrower, V = F.game.view, out = []; F.spot('thrower').tick(4); for (let i = 0; i < 4; i++) { F.put(T().x, T().y, .3 + i); const n = T().n; F.until(() => T().n > n, 5); out.push(Math.cos(T().q) * V.fx + Math.sin(T().q) * V.fy); F.until(() => !F.h.downed && T().ph === 'drawn', 8); } return Math.max(...out); }]));
check(seen.every(v => v !== null && v < .1), 'the frame is never on the side of him that is toward the camera, in the four views', seen);
const by0 = await S.visit({}, F => { const T = F.PG.ground('ring').thrower; F.spot('thrower'); F.put(T.x + 14, T.y + 14, 0); F.tick(200); return { n: F.PG.ground('ring').thrower.n, down: F.h.downed }; }); check(by0 && by0.n === 0 && !by0.down, 'beside the plate nothing happens', by0);

console.log('5. the drill: hit from behind he goes forward');
const D = await S.visit({}, F => { const b = F.h; b.mercy = 0; F.tick(30); b.facing = 0; const hit = b.knock({ x: b.x - 20, y: b.y }, { weight: 'down' }); const x = b.x; F.until(() => b.onGround && b.lying, 3); F.tick(20); return { hit, lying: b.lying, went: b.x - x, head: F.head()[0] - b.x, clip: F.rig.mocap ? F.rig.mocapW : 0 }; });
check(D && D.hit && D.lying === 'face' && D.went > 6 && D.head > 6 && !D.clip, 'thrown down from behind he goes forward, and lies on his face with his head ahead of him', D);
await S.visit({}, F => { const T = F.PG.ground('ring').thrower; F.spot('thrower').tick(4); F.put(T.x, T.y, .6); F.until(() => F.PG.ground('ring').thrower.ph === 'swings', 5); F.strip('ahead', 1.6, { n: 9, w: 120, h: 110, at: { x: T.x, y: T.y } }); });
done();
