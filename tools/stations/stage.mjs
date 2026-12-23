// The fair's stage (src/emberdeep/93-playground.js, THE PEOPLE: the show, the dances; the dances themselves and the one for two are the engine's, section 29): he dances to the tune, alone or hand in hand with the dancer, and
// the people come and warm to it. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. on its boards, for the three heroes and at half and double size: the use button dances, at once, and each press after it is another of the dances he has, none twice before he has done them all; the stick ends it
//   3. a dance goes by the tune's beat: a step of it begins on one
//   4. the show: while he dances they come before the stage and begin to clap, more of them the longer he does; strokes on the beat (the attack button, which draws no blade while he dances) bring the best there is, an encore; when
//      he stops they applaud, and go back to their business
//   5. with her, for the three heroes and at half and double size: their hands are together as they go round, neither comes off the boards, the same button parts them with a bow, and the stick at once
// Usage: node tools/build.mjs, then node tools/stations/stage.mjs   (or node tools/stations-test.mjs stage). Pictures: check-output/stations/stage-dance.png, stage-two.png
import { station, check, every, done, HEROES } from './lib.mjs';

const S = station('stage'), WHO = [...HEROES.map(hero => [hero, 1]), ['wanderer', .5], ['wanderer', 2]];
console.log('1. its address'); await S.stands();

console.log('2. he dances');
const D = await S.visits(WHO.map(([hero, size]) => [{ hero, size, into: 2 }, F => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, has = ['groove', 'jig', 'whirl', 'hopak'].filter(n => F.PG.hands.eases.includes(n)), seen = []; F.put(1200, 1016, Math.PI / 2, 12); go(20); const first = F.prompt; let slow = 0;
  for (let i = 0; i < has.length + 1; i++) { F.press('interact'); let t = 0; while (t < 60 && (!has.includes(F.act) || F.act === seen[seen.length - 1])) { go(1); t++; } slow = Math.max(slow, t / 60); seen.push(F.act); go(40); }
  const then = F.prompt, x = F.h.x; F.go(-1, 0); let end = 0; while (end < 60 && F.act) { go(1); end++; } go(20); F.go(); return { first, then, has, seen, slow, end: end / 60, went: x - F.h.x, z: F.h.z };
}]));
every(D, d => d && d.first === 'dance' && d.then === 'dance_next' && d.slow < .2, 'the use button dances, from the step it is pressed');
every(D, d => d && d.seen.slice(0, d.has.length).join() === d.has.join() && d.seen[d.has.length] === d.has[0], 'one after another, each he has, and round again');
every(D, d => d && d.end < .3 && d.went > 6, 'the stick ends it, and he walks');

console.log('3. on the beat');
const O = await S.visits(HEROES.map(hero => [{ hero, into: 2 }, F => {   // (a jig: down on one foot half way through each beat. When its beats begin, against the tune's)
  const G = () => F.PG.ground('fair').tune, off = []; F.put(1200, 1016, Math.PI / 2, 12).tick(20); F.PG.gesture('jig'); for (let i = 0; i < 150; i++) F.game.advance(1 / 60);
  let was = F.beat; for (let i = 0; i < 300; i++) { F.game.advance(1 / 60); const b = F.beat; if (b !== was && b === 'hop') { const u = G().u; off.push(Math.min(u, 1 - u) * 60 / G().bpm); } was = b; } return { n: off.length, off: Math.max(...off) };
}]));
every(O, o => o && o.n >= 8 && o.off < .05, "each hop begins within a twentieth of a second of the tune's beat");

console.log('4. the show');
const W = await S.visits(HEROES.map(hero => [{ hero, into: 2 }, F => {
  const G = () => F.PG.ground('fair').crowd, go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, folk = () => G().people.filter(p => p.z < 5), clap = () => folk().filter(p => /clapAlong|groove|jig|whirl|hopak/.test(p.act)).length, out = { claps: [] }, had = F.PG.inYard.ready; F.put(1210, 1016, Math.PI / 2, 12); go(20); F.press('interact'); go(300);
  out.near = folk().filter(p => p.y < 1108 && !p.going).length; out.claps.push(clap()); out.k = [G().show.k];
  let n = 0; while (!G().show.encores && n < 40) { let q = 0; while (q++ < 60) { const u = F.PG.ground('fair').tune.u; if (u > .96 || u < .04) break; go(1); } F.press('attack'); go(14); n++; if (n === 6) { out.claps.push(clap()); out.k.push(G().show.k); } }
  out.strokes = n; out.encore = G().show.encores; out.blade = F.PG.inYard.blade.busy || F.PG.inYard.ready !== had; go(10); out.flowers = G().flowers; go(120); F.go(-1, 0); go(6); F.go(); go(75); out.thanks = folk().filter(p => /applaud|joy|pump/.test(p.act)).length; go(720); out.home = folk().filter(p => /talk|attend|wait|sitDown|jig|swayAlong/.test(p.act)).length; out.shown = G().show.k; return out;
}]));
every(W, w => w && w.near >= 6, 'five seconds in, they stand before the stage');
every(W, w => w && w.claps[1] > w.claps[0] && w.claps[1] >= 5 && w.k[1] > w.k[0], 'the better they like it the more of them clap');
every(W, w => w && w.encore === 1 && w.strokes <= 20 && w.flowers > 3, 'and strokes on the beat bring an encore, and flowers'); every(W, w => w && !w.blade, 'and draw no blade');
every(W, w => w && w.thanks >= 5 && w.home === 7 && w.shown < .1, 'he stops: they applaud, and then go home');

console.log('5. with her');
const T = await S.visits(WHO.map(([hero, size]) => [{ hero, size, into: 2 }, F => {
  const G = () => F.PG.ground('fair').crowd, her = () => G().people[G().her], go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, B = { x0: 1136, x1: 1296, y0: 976, y1: 1040 }; F.put(1200, 1018, 0, 12); go(10); let t = 0; F.go(1, 0); while (t < 120 && F.prompt !== 'dance_with') { go(1); t++; } F.go(); const prompt = F.prompt; F.press('interact');
  let on = 0; while (on < 180 && !(her().round && F.beat === 'round')) { go(1); on++; } let out = 0, turn = 0, was = F.h.facing, hand = 0, n = 0; for (let i = 0; i < 240; i++) { go(1); const h = F.h, p = her(); if (h.x < B.x0 || h.x > B.x1 || h.y < B.y0 || h.y > B.y1 || p.x < B.x0 || p.x > B.x1 || p.y < B.y0 || p.y > B.y1 || h.z < 11 || p.z < 11) out++; turn += Math.abs(F.E.angDiff(was, h.facing)); was = h.facing; const c = (F.rig.contacts || []).filter(c => /^hand/.test(c.limb) && c.w > .9); if (F.beat === 'round') { n++; if (c.length === 2 && c.every(q => q.off < 3)) hand++; } }
  const then = F.prompt; F.press('interact'); go(12); const bow = [F.act, her().act, her().round]; go(120); F.press('interact'); go(4); const again = F.prompt; F.put(F.h.x, F.h.y, 0, 12); t = 0; F.go(1, 0); while (t < 120 && F.prompt !== 'dance_with') { go(1); t++; } F.go(); F.press('interact'); go(90); const two = her().round; F.go(-1, 0); let let0 = 0; while (let0 < 60 && her().round) { go(1); let0++; } F.go(); return { prompt, on: on / 60, out, turn, held: n ? hand / n : 0, then, bow, two, stick: let0 / 60, act: F.act, again };
}]));
every(T, t => t && t.prompt === 'dance_with' && t.on < 2.6, 'beside her the button is a dance with her, and their hands are together'); every(T, t => t && t.turn > 5 && !t.out, 'they go round and round, on the boards');
every(T, t => t && t.then === 'dance_part' && t.bow[0] === 'bow' && t.bow[1] === 'bow' && !t.bow[2], 'the same button parts them, and they bow'); every(T, t => t && t.two && t.stick > .1 && t.stick < .4, 'the stick lets go of her at once');
every(T.filter((t, i) => WHO[i][0] === 'wanderer' && WHO[i][1] === 1), t => t && t.held > .8, 'a person of her own height has her by both hands all the way round');
await S.visit({ into: 2 }, F => { F.put(1206, 1018, Math.PI / 2, 12).tick(20).press('interact').tick(90).strip('dance', 1.1, { n: 8, w: 110, h: 100 }); F.go(1, 0); F.until(() => F.prompt === 'dance_with', 3); F.go().press('interact').tick(150).strip('two', 2.4, { n: 8, w: 110, h: 100 }); });
done();
