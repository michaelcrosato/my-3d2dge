// The fair's instruments (src/emberdeep/93-playground.js, THE INSTRUMENTS; what is heard is src/emberdeep/72-music.js, how he plays is the engine's section 29): whoever plays one plays the tune's own part of
// it, on its beat. (That each is taken off the red table and hung back there by hand is racks.mjs's, which goes through every rack.) What it holds, a line a case, each on a page of its own:
//   1. the table's address, for the three heroes
//   2. the lute, the pipe and the drum: the attack button held, his part of the song comes in and what the synthesizer had of it steps back; the strokes his hands make fall on the tune's beat, within a
//      twentieth of a second, once he is in step; he walks as he plays; let go, he plays the bar out and is done, and the song is whole again
//   3. a tap is two bars of it, and no more
//   4. pressed on the beat while he plays, a stroke counts and the people warm to it; pressed off it, it does not
//   5. the horn is one call, and everybody at the fair turns to him and answers it: a tap is one, pressed anew it is another, and held it goes on
//   6. away from the fair, where no tune is, he plays his part all the same; and with another thing readied, or put away, it is over at once
//   7. begun where no tune is and carried in at the gate, or the other way: let go of, he is done within a bar and a half, a tap of it by itself
//   8. on a bench and on the grass the button plays, and he stays sat
//   9. the lute is one thing all the way: seen in every frame from his back to his hands and home again, once, and with no leap
//  10. played on the green, nobody stands between him and the eye, in the four views; and by the wheel's key held he keeps what he has, tapped he puts it away
// Usage: node tools/build.mjs, then node tools/stations/music.mjs   (or node tools/stations-test.mjs music). Pictures: check-output/stations/music-lute.png, music-drum.png
import { station, check, every, done } from './lib.mjs';

const S = station('music');
console.log('1. its address'); await S.stands();

/** in the page: an instrument played on the stage's front, held for four seconds and let go: its tracks' volumes, how far his strokes fall from the beat, how fast he walks, and when it is over */
const plays = (F, id) => {
  const A = F.game.audio, G = () => F.PG.ground('fair'), P = () => G().music, vol = n => A.pos.layers[A.song.tracks.findIndex(t => t.name === n)], parts = A.song.src.parts[id], off = [];
  F.PG.ready(id); F.put(1210, 1064, 0).tick(40); const before = [...parts.in, ...Object.keys(parts.out)].map(vol); F.hold('attack'); const on = F.until(() => parts.in.every(n => vol(n) === 1), 2), back = Object.entries(parts.out).every(([n, v]) => Math.abs(vol(n) - v) < .01);
  let was = ''; const note = F.watch(() => { const b = F.beat, u = G().tune.u; if (b !== was && F.t > 2.2 && /^(down|right|left|rise|dip)/.test(b)) { const half = u * 2 % 1, d = Math.min(half, 1 - half) / 2; off.push(d * 60 / G().tune.bpm); } was = b; });
  F.zero(); F.go(1, 0).tick(150); const v = Math.hypot(F.h.vx, F.h.vy), x = F.h.x; F.go(-1, 0).tick(90).go(); note(); F.hold('attack', false); const over = F.until(() => !F.act, 6); F.tick(4);
  return { id, before, on, back, off: Math.max(...off), n: off.length, v, x, over, after: [...parts.in.map(vol), ...Object.keys(parts.out).map(vol)], left: parts.in.length };
};
console.log('2. his part of the tune, on its beat');
const W = await S.visits(['lute', 'pipe', 'drum'].map(id => [{ into: 2.5 }, plays, id]));
every(W, w => w && w.before.slice(0, w.left).every(v => v === 0) && w.on > .1 && w.on < 1 && w.back, 'his part comes in as his hands begin, and what the synthesizer had of it steps back');
every(W, w => w && w.n >= 3 && w.off < .05, "the strokes of his hands fall on the tune's beat, or half way to the next");
every(W, w => w && w.v > 15, 'he walks as he plays');
every(W, w => w && w.over >= 0 && w.over < 2.6 && w.after.every((v, i) => (i < w.left ? v === 0 : v === 1)), 'let go, he plays the bar out, and the song is whole again');

console.log('3. a tap');
const T = await S.visit({ into: 2.5 }, F => { F.PG.ready('lute'); F.put(1210, 1064, 0).tick(30); F.zero(); F.press('attack'); F.tick(20); const on = F.act; const secs = F.until(() => !F.act, 9); return { on, secs, bpm: F.PG.ground('fair').tune.bpm }; });
check(T && T.on === 'lute' && T.secs > 3.4 && T.secs < 6, 'two bars of it, and he stops by himself', T);

console.log('4. on the beat, and off it');
/** in the page: twelve presses while he plays, each at the same place in the tune's beat */
const strokes = (F, at) => {
  const G = () => F.PG.ground('fair'), near = () => { const d = Math.abs(G().tune.u - at); return Math.min(d, 1 - d) < .04; }; F.PG.ready('drum'); F.put(1210, 1016, Math.PI / 2, 12).tick(30); F.hold('attack').tick(70); F.hold('attack', false);
  const k = G().crowd.show.k, n = G().crowd.show.strokes; for (let i = 0; i < 12; i++) { F.until(near, 2); F.press('attack').tick(18); } const S1 = G().crowd.show; return { at, k, up: S1.k - k + S1.encores, strokes: S1.strokes - n };
};
const [on, off] = await S.visits([0, .5].map(at => [{ into: 2.5 }, strokes, at]));
check(on && on.strokes === 12 && on.up > .4, 'twelve strokes on the beat are twelve, and the people warm to him', on);
check(off && off.strokes === 0 && off.up < .25, 'twelve between two beats are none', off);

console.log('5. the horn');
const H = await S.visit({ into: 2.5 }, F => { const G = () => F.PG.ground('fair').crowd; F.PG.ready('horn'); F.put(1210, 1064, Math.PI / 2).tick(40); F.press('attack'); const blows = F.until(() => F.beat === 'blow', 2); F.tick(40); const turned = G().people.filter(p => Math.abs(F.E.angDiff(p.facing, Math.atan2(F.h.y - p.y, F.h.x - p.x))) < .5).length, up = F.until(() => G().people.filter(p => /joy|pump/.test(p.act)).length >= 5, 3); return { blows, turned, up, over: F.until(() => !F.act, 4), all: G().people.length }; });
check(H && H.blows >= 0 && H.turned >= 6, 'they turn to him', H); check(H && H.up >= 0 && H.over >= 0, 'and throw up their arms', H);
const HC = await S.visit({ into: 2.5 }, F => { const A = F.game.audio, sfx = A.sfx, at = []; A.sfx = function (v, o) { if ([].concat(v).some(q => q && q.wave === 'mus_horn')) at.push(+F.t.toFixed(2)); return sfx.call(this, v, o); }; const how = f => { F.PG.ready('horn'); F.put(1210, 1064, Math.PI / 2).tick(60).zero(); at.length = 0; f(); F.until(() => F.t > .4 && !F.act, 12); return { calls: at.slice(), over: F.t }; };
  const tap = how(() => F.press('attack')), twice = how(() => { F.press('attack').tick(8).press('attack').tick(8).press('attack'); }), anew = how(() => { F.press('attack').tick(80).press('attack'); }), held = how(() => { F.hold('attack').tick(150).hold('attack', false); }); A.sfx = sfx; return { tap, twice, anew, held }; });
check(HC && HC.tap.calls.length === 1 && HC.tap.over < 2.6 && HC.twice.calls.length === 1, 'a tap is one call, and two hasty ones no more', HC); check(HC && HC.anew.calls.length === 2 && HC.held.calls.length === 2, 'pressed anew he calls again, and held he goes on', HC);

console.log('6. where no tune is, and when it is put away');
const N = await S.visit({ into: 2.5 }, F => {
  const A = F.game.audio, sfx = A.sfx; let n = 0; F.PG.ready('lute'); F.put(700, 912, 0).tick(120); const tune = F.PG.ground('fair').tune.on; A.sfx = function (v, o) { if ([].concat(v).some(q => /^mus_lute/.test(q.wave))) n++; return sfx.call(this, v, o); };
  F.hold('attack').tick(240); const alone = n; F.PG.ready('sword'); F.tick(2); const act = F.act; F.hold('attack', false); const at = n; F.tick(120); A.sfx = sfx; return { tune, alone, act, later: n - at };
});
check(N && !N.tune && N.alone >= 4, 'on the back lane, with no tune about, he plays his own part, beat by beat', N); check(N && N.act !== 'lute' && !N.later, 'and with the sword ready instead it is over at once', N);

console.log('7. in at the gate, and out');
const I = await S.visits(['in', 'out', 'tap'].map(how => [{ into: 2.5 }, (F, how) => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, walk = L => { for (const [x, y] of L) for (let i = 0; i < 500 && Math.hypot(F.h.x - x, F.h.y - y) > 7; i++) { F.go(x - F.h.x, y - F.h.y); go(1); } F.go(); }, tune = () => F.PG.ground('fair').tune.on; go(1800); F.PG.ready('lute'); const inn = [[1088, 912], [1100, 1040]], out = [[1088, 960], [1088, 912], [940, 912]];
  if (how === 'out') F.put(1100, 1040, 0); else F.put(how === 'in' ? 960 : 990, 912, 0); go(90); const from = tune(); if (how === 'tap') F.press('attack'); else F.hold('attack'); go(50); const on = F.act; walk(how === 'out' ? out : inn); const plays = F.act, to = tune(); F.hold('attack', false); let n = 0; while (n < 900 && F.act) { go(1); n++; } return { how, from, to, on, plays, over: n / 60 };
}, how]));
every(I, w => w && w.from !== w.to && w.on === 'lute' && (w.how === 'tap' || w.plays === 'lute') && w.over < (w.how === 'tap' ? 4.6 : 2), 'he is done as soon after it is let go of as anywhere');

console.log('8. sat');
const B8 = await station('fair_bench').visit({ into: 2 }, F => ['lute', 'pipe', 'drum', 'horn'].map(id => { F.spot('fair_bench'); F.PG.ready(id); F.tick(10); F.walk([1168, 1212], () => F.prompt === 'sit', 3); F.press('interact').tick(100); const sat = !!F.h.seated, low = F.head()[2]; F.press('attack').tick(50); const on = F.act, stays = !!F.h.seated && Math.abs(F.head()[2] - low) < 6; F.until(() => !F.act, 8); F.press('interact').tick(80); return { id, sat, on, stays, up: !F.h.seated }; }));
every(B8 || [], b => b.sat && b.on === b.id && b.stays && b.up, 'on the bench he plays each of them, and stays on it till he gets up');
const G8 = await S.visit({ into: 2 }, F => ['lute', 'drum'].map(id => { F.spot('crowd').tick(60); F.PG.ready(id); F.put(1216, 1108, Math.PI / 4).tick(20); F.PG.gesture('sitDown'); F.tick(150); const low = F.head()[2] - F.h.z; F.press('attack').tick(60); const w = { id, low, on: !!F.h.does(id), sat: !!F.h.does('sitDown'), head: F.head()[2] - F.h.z, round: F.PG.ground('fair').crowd.people.filter(p => p.act === 'sitDown').length }; F.until(() => !F.h.does(id), 8); w.after = !!F.h.does('sitDown'); F.go(1, 0).tick(60).go(); w.up = !F.act; return w; }));
every(G8 || [], g => g.on && g.sat && g.low < 18 && g.head < 18 && g.after && g.up, 'and on the grass, where he stays sat after it'); check((G8 || []).some(g => g.round >= 1), 'and some of them sit there and listen', G8);

console.log('9. from his back to his hands');
const L9 = await S.visits([Math.PI / 4, -Math.PI / 2, Math.PI].map(a => [{ into: 2 }, (F, a) => {
  const V = F.E.V3, T = F.E.Humanoid.things.lute, own = T.draw, at = []; let now = []; T.draw = function (w) { if (w.rig === F.rig) { const { J, o } = w; now.push(V.add(V.lerp(J.hipC, J.shC, .36), w.by(o.torsoW * .5 + 2.6, 1.3 * w.side, 0))); } return own.call(this, w); };
  F.PG.ready('lute'); F.put(1210, 1016, a, 12).tick(40); const frame = () => { now = []; F.tick(1); at.push(now); }; for (let i = 0; i < 6; i++) frame(); F.press('attack'); let end = -1; for (let i = 0; i < 420 && (end < 0 || i < end + 40); i++) { frame(); if (i > 10 && end < 0 && !F.act) end = i; } T.draw = own;
  let leap = 0; for (let i = 1; i < at.length; i++) if (at[i][0] && at[i - 1][0]) leap = Math.max(leap, V.len(V.sub(at[i][0], at[i - 1][0]))); return { a, frames: at.length, once: at.every(q => q.length === 1), leap, back: at[0][0] && at[0][0][0], front: Math.max(...at.map(q => (q[0] ? q[0][0] : -9))), end };
}, a]));
every(L9, l => l && l.end > 0 && l.once && l.leap < 2.6 && l.back < -2 && l.front > 2, 'once in every frame, on his back, round to his belly and home, and nowhere a leap');

console.log('10. who stands where');
const W10 = (await S.visits(['iso', 'threequarter', 'topdown', 'brawler'].map(view => [{ view, into: 2 }, F => [[1306, 1078, Math.PI], [1216, 1100, Math.PI / 2], [1160, 1112, 0]].map(([x, y, a]) => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, d = F.game.view.screenDirToGround(0, 1); F.PG.ready('sword'); F.spot('crowd'); go(240); F.PG.ready('lute'); F.put(x, y, a); go(20); F.hold('attack'); go(200); const N = F.PG.ground('fair').crowd.people.filter(p => { const X = p.x - F.h.x, Y = p.y - F.h.y, on = X * d[0] + Y * d[1], off = Math.abs(Y * d[0] - X * d[1]); return p.z < 5 && on > 3 && on < 44 && off < 15; }).length; F.hold('attack', false); go(240); return { x, y, before: N }; })]))).flatMap(r => r || []);
every(W10, w => w.before === 0, 'a show on the green: nobody between him and the eye');
const K = await S.visit({ into: 2 }, F => ['lute', 'lantern', 'can', 'horn'].map(id => { F.PG.ready(id); F.put(1216, 1108, 0).tick(30); F.hold('slot3').tick(40); const open = F.PG.inYard.ready, wheel = F.PG.hands.open; F.hold('slot3', false).tick(30); const after = F.PG.inYard.ready; F.press('slot3').tick(8); return { id, open, wheel, after, tap: F.PG.inYard.ready }; }));
every(K || [], k => k.open === k.id && k.after === k.id && k.tap !== k.id, "the wheel's key held leaves him what he has, and tapped it is put away");
await S.visit({ into: 2.5 }, F => { for (const id of ['lute', 'drum']) { F.PG.ready(id); F.put(1210, 1016, Math.PI / 4, 12).tick(30); F.hold('attack').tick(80).strip(id, .55, { n: 8, w: 76, h: 84 }); F.hold('attack', false).tick(200); } });
done();
