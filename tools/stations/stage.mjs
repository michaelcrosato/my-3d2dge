// The fair's stage (src/emberdeep/93-playground.js, THE PEOPLE: the show, the dances; the dances themselves and the one for two are the engine's, section 29): he dances to the tune, alone or hand in hand with the dancer, and
// the people come and warm to it. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. on its boards, for the three heroes and at half and double size: the use button dances, at once, and each press after it is another of the dances he has, none twice before he has done them all; the stick ends it
//   3. a dance goes by the tune's beat: a step of it begins on one
//   4. the show: while he dances they come before the stage and begin to clap, more of them the longer he does; strokes on the beat (the attack button, which draws no blade while he dances) bring the best there is, an encore; when
//      he stops they applaud, and go back to their business
//   5. with her, for the three heroes and at half and double size: their hands are together as they go round, neither comes off the boards, and nothing he has is in his hands meanwhile; the attack button is a shout there too;
//      as she goes round before him nothing of him is painted over her (the outline a hero has behind what hides him)
//   6. let go of at five moments of it, by the same button: each steps back from the other, face to face the whole time, never nearer than they were, and bows with the feet still; and she goes home only then. By the stick he
//      is off at once, and she bows to him alone
//   7. the picture: in the four views, wherever on the boards he plays, all seven who stand before the stage are in it, over the band at its foot, and he too, and the people's sign is out of their faces; and it is as it was once they have done clapping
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
  const then = F.prompt, blade = F.PG.inYard.blade, k = G().show.strokes; for (let q = 0; q < 90; q++) { const u = F.PG.ground('fair').tune.u; if (u > .96 || u < .04) break; go(1); } F.press('attack'); go(6); const hey = G().show.strokes - k; F.go(1, 0); go(30); F.go(); return { prompt, on: on / 60, out, turn, held: n ? hand / n : 0, then, hey, blade: blade.busy };
}]));
every(T, t => t && t.prompt === 'dance_with' && t.on < 2.6, 'beside her the button is a dance with her, and their hands are together'); every(T, t => t && t.turn > 5 && !t.out, 'they go round and round, on the boards');
every(T, t => t && t.then === 'dance_part' && t.hey === 1 && !t.blade, 'the same button would let go of her; the other is a stroke on the beat, as when he dances alone');
every(T.filter((t, i) => WHO[i][0] === 'wanderer' && WHO[i][1] === 1), t => t && t.held > .8, 'a person of her own height has her by both hands all the way round');
const N = await S.visit({ into: 2 }, F => { const all = F.PG.make.THINGS, out = []; for (const id of Object.keys(all).filter(id => all[id].rack && !all[id].worn && typeof all[id].state === 'function')) { F.spot('stage'); F.PG.ready(id); F.put(1200, 1018, 0, 12).tick(20); if (all[id].up === false) F.press('attack').tick(30); const had = JSON.stringify(all[id].state(F.h)); F.go(1, 0); F.until(() => F.prompt === 'dance_with', 3); F.go().press('interact').tick(80); out.push({ id, had, act: F.act, has: Object.assign({}, all[id].state(F.h)) }); F.go(-1, 0).tick(30).go(); F.tick(70); if (all[id].up) F.press('attack').tick(60); } return out; });
every(N || [], n => n.act === 'round' && n.had !== 'null' && Object.values(n.has).every(v => !v || v === 'pgLuteBack'), 'what he had in his hand is out of it as long as she has both (' + (N || []).map(n => n.id).join(', ') + ')');
const G5 = await S.visit({ into: 2 }, F => {
  const her = () => { const G = F.PG.ground('fair').crowd; return G.people[G.her]; }, eye = F.game.view.screenDirToGround(0, 1), b = F.game.screen.buf, c = b.getContext('2d'); F.put(1200, 1018, 0, 12).tick(10); F.go(1, 0); F.until(() => F.prompt === 'dance_with', 3); F.go().press('interact'); F.until(() => F.beat === 'round', 3); let front = 0, drawn = 0, most = 0;
  for (let i = 0; i < 260; i++) { F.tick(1); const p = her(); if ((p.x - F.h.x) * eye[0] + (p.y - F.h.y) * eye[1] < 6) continue; front++; const q = F.px([p.x, p.y, p.z]), d = c.getImageData(Math.max(0, Math.round(q[0]) - 8), Math.max(0, Math.round(q[1]) - 38), 17, 34).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (Math.min(d[k], d[k + 1], d[k + 2]) > 232) n++; if (n > 14) drawn++; most = Math.max(most, n); } return { front, drawn, most };   // (its line is white, and she has none)
});
check(G5 && G5.front > 40 && !G5.drawn, 'and she before him is she: nothing of him is drawn over her', G5);

console.log('6. they part');
/** in the page: the dance taken up and let go of so many steps into it, by the button or the stick: how soon, how near they came, how they stood, how far she slid as she bowed, and after it */
const parts = (F, { waits, stick }) => waits.map(wait => {
  const G = () => F.PG.ground('fair').crowd, her = () => G().people[G().her], go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, far = () => { const p = her(); return Math.hypot(p.x - F.h.x, p.y - F.h.y); }, off = (a, b) => Math.abs(F.E.angDiff(a.facing, Math.atan2(b.y - a.y, b.x - a.x)));
  F.spot('stage'); go(120); F.put(1200, 1018, 0, 12); go(10); let t = 0; F.go(1, 0); while (t++ < 180 && F.prompt !== 'dance_with') go(1); F.go().press('interact'); t = 0; while (t++ < 240 && F.beat !== 'round') go(1); go(20); const ring = far(); go(wait);
  const w = { wait, at: F.beat, ring, from: far(), least: 99, off: 0, slide: 0, let0: 0, bows: 0 }; if (stick) { const p = her(); F.go(F.h.x - p.x, F.h.y - p.y); } else F.press('interact');
  while (w.let0 < 60 && her().round) { go(1); w.let0++; } let was = null; while (w.bows < 120 && her().parts) { go(1); w.bows++; const p = her(); w.least = Math.min(w.least, far()); w.off = Math.max(w.off, off(p, stick ? p : F.h), stick ? 0 : off(F.h, p)); if (w.bows > 27) { if (was) w.slide += Math.hypot(p.x - was.x, p.y - was.y); was = p; } }
  w.act = F.act; w.end = far(); const p0 = her(); go(18); const p1 = her(); w.stays = Math.hypot(p1.x - p0.x, p1.y - p0.y); F.go(); let near = 99; for (let i = 0; i < 300; i++) { go(1); near = Math.min(near, far()); } w.near = near; w.home = her().act; return w;
});
const L6 = (await S.visits([...WHO.map(([hero, size]) => [{ hero, size, into: 2 }, parts, { waits: [0, 70, 150, 178, 205] }]), [{ into: 2 }, parts, { waits: [30, 178, 205], stick: true }], [{ hero: 'dan', into: 2 }, parts, { waits: [30], stick: true }]])).map((r, i) => (r || [null]).map(w => Object.assign({ who: i < WHO.length ? WHO[i].join(' ') : 'by the stick', size: i < WHO.length ? WHO[i][1] : 1 }, w)));
const button = L6.slice(0, WHO.length).flat(), stick = L6.slice(WHO.length).flat();
every(button, w => w.let0 <= 3 && w.bows > 30 && w.bows < 60, 'the button lets go of her on the press, and they bow'); check(new Set(button.map(w => w.at)).size === 3, 'from the round, under the raised hand and in the twirl', [...new Set(button.map(w => w.at))]);
every(button, w => w.off < .05 && w.least > w.from - 1 && w.end > 1.7 * w.ring, 'each steps back from the other, face to face, and no nearer than they danced'); every(button, w => w.slide < .6 && w.stays < 1 && w.near > 3.8 + 4.8 * w.size, 'she bows with her feet still, stands a moment, and goes home round him and not through him');
every(stick, w => w.let0 < 24 && w.act !== 'round' && w.bows > 30 && w.slide < .6 && w.end > w.from, 'the stick has him off at once, and she steps back and bows by herself');

console.log('7. the picture');
const V7 = (await S.visits(['iso', 'threequarter', 'topdown', 'brawler'].map(view => [{ view, into: 2 }, (F, view) => [[1160, 1012], [1216, 1022], [1276, 1030]].map(([x, y]) => {
  const G = () => F.PG.ground('fair').crowd, b = F.game.screen.buf, up = -F.E.charView(F.game.view).bz, seen = p => { const q = F.px([p.x, p.y, p.z]); return q[0] > 4 && q[0] < b.width - 4 && q[1] - 16 * up < b.height - 24 && q[1] - 30 * up > 2; };   // (his chest, as his figure is drawn, over the legend; his head under the top)
  F.PG.ready('lute'); F.put(x, y, Math.PI / 2, 12).tick(20); F.hold('attack').tick(300); const w = { view, x, all: G().people.filter(p => p.z < 5 && seen(p)).length, he: seen(F.h), lean: G().lean, sign: G().sign }; F.hold('attack', false); F.until(() => !F.act, 6); F.tick(40); w.clap = G().people.filter(p => p.z < 5 && seen(p)).length; F.tick(260); w.after = F.game.cam.offset; w.back = G().sign; F.tick(60); return w;
}), view]))).flatMap(r => r || []);
every(V7, w => w.all === 7 && w.he && w.clap === 7, 'all seven are in the picture as he plays and as they clap, and he is'); every(V7, w => w.after === null, 'and then the camera is where it was'); every(V7, w => w.sign === false && w.back === true, 'their sign is away meanwhile, and up again after it');
await S.visit({ into: 2 }, F => { F.put(1206, 1018, Math.PI / 2, 12).tick(20).press('interact').tick(90).strip('dance', 1.1, { n: 8, w: 110, h: 100 }); F.go(1, 0); F.until(() => F.prompt === 'dance_with', 3); F.go().press('interact').tick(150).strip('two', 2.4, { n: 8, w: 110, h: 100 }); });
done();
