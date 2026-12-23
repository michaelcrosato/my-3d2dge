// The fair's instruments (src/emberdeep/93-playground.js, THE INSTRUMENTS; what is heard is src/emberdeep/72-music.js, how he plays is the engine's section 29): whoever plays one plays the tune's own part of
// it, on its beat. (That each is taken off the red table and hung back there by hand is racks.mjs's, which goes through every rack.) What it holds, a line a case, each on a page of its own:
//   1. the table's address, for the three heroes
//   2. the lute, the pipe and the drum: the attack button held, his part of the song comes in and what the synthesizer had of it steps back; the strokes his hands make fall on the tune's beat, within a
//      twentieth of a second, once he is in step; he walks as he plays; let go, he plays the bar out and is done, and the song is whole again
//   3. a tap is two bars of it, and no more
//   4. pressed on the beat while he plays, a stroke counts and the people warm to it; pressed off it, it does not
//   5. the horn is one call, and everybody at the fair turns to him and answers it
//   6. away from the fair, where no tune is, he plays his part all the same; and with another thing readied, or put away, it is over at once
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

console.log('6. where no tune is, and when it is put away');
const N = await S.visit({ into: 2.5 }, F => {
  const A = F.game.audio, sfx = A.sfx; let n = 0; F.PG.ready('lute'); F.put(700, 912, 0).tick(120); const tune = F.PG.ground('fair').tune.on; A.sfx = function (v, o) { if ([].concat(v).some(q => /^mus_lute/.test(q.wave))) n++; return sfx.call(this, v, o); };
  F.hold('attack').tick(240); const alone = n; F.PG.ready('sword'); F.tick(2); const act = F.act; F.hold('attack', false); const at = n; F.tick(120); A.sfx = sfx; return { tune, alone, act, later: n - at };
});
check(N && !N.tune && N.alone >= 4, 'on the back lane, with no tune about, he plays his own part, beat by beat', N); check(N && N.act !== 'lute' && !N.later, 'and with the sword ready instead it is over at once', N);
await S.visit({ into: 2.5 }, F => { for (const id of ['lute', 'drum']) { F.PG.ready(id); F.put(1210, 1016, Math.PI / 4, 12).tick(30); F.hold('attack').tick(80).strip(id, .55, { n: 8, w: 76, h: 84 }); F.hold('attack', false).tick(200); } });
done();
