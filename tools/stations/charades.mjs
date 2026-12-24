// Charades: the hat of cards by the fair's stage (src/emberdeep/93-playground.js, CHARADES), and with it the place every captured clip has in the yard (docs/CLIPS.md). What it holds, each on a page of its own:
//   1. its address, for the three heroes
//   2. a card drawn: he goes up on the boards by himself and is what it says; the people come to the front; two of them guess wrong, then one has it and they cheer; he bows, and they clap for it
//   3. every card there is, one after another by the same button on the boards: each has its word, all its clips play on him, he keeps his place, and no joint of his is no number
//   4. a step, a jump, the sword and Y each end it there and then: no clip on him, and he is his own again
//   5. Codex and Dan have not the clips: they are offered no card, and the dance as ever
//   6. no clip of the set is without a part: each is a card's, or one that the yard plays by its name
// Usage: node tools/build.mjs, then node tools/stations/charades.mjs   (or node tools/stations-test.mjs charades). Pictures: check-output/stations/charades-*.png
import { readFileSync } from 'node:fs';
import { station, check, every, done } from './lib.mjs';

const S = station('charades');
console.log('1. its address'); await S.stands();

console.log('2. a card drawn');
const D = await S.visit({ into: 1 }, F => {
  const G = () => F.PG.ground('fair'), C = () => G().charades, happy = () => G().crowd.people.filter(p => /joy|pump|applaud/.test(p.act)).length; F.put(1110, 1000, -Math.PI / 2).tick(10); const asks = F.prompt; F.press('interact').tick(3); const card = C().card, word = F.PG.said, up = F.until(() => !C().going, 5), at = [F.h.x, F.h.y, F.h.z], says = [];
  F.tick(20); const clip = C().clip, off = F.watch(() => { for (const w of C().says) if (!says.includes(w)) says.push(w); }); const got = F.until(() => C().got !== null, 9); F.tick(12); F.shot('bear'); F.tick(30); const glad = happy(), front = G().crowd.people.filter(p => p.y > 1070 && p.y < 1110 && p.x > 1140 && p.x < 1310).length, bow = F.until(() => F.act === 'bow', 4); off(); const claps = F.until(() => happy() >= 4, 4);
  return { asks, card, word, up, at, clip, says, right: F.line('fair.right', { what: F.line('card.bear') }), got, glad, front, bow, claps, card2: C().card, clip2: (F.tick(60), C().clip) }; });
check(D && D.asks === 'card' && D.card === 'bear' && /BEAR/.test(D.word), 'the button by the hat draws a card, and it says what he is', D);
check(D && D.up > 0 && D.up < 4 && Math.hypot(D.at[0] - 1214, D.at[1] - 1008) < 6 && D.at[2] === 12 && D.clip === 'Bear', 'he goes up on the boards by himself, and is it', D);
check(D && D.says.length === 3 && D.says.slice(0, 2).every(w => /\?$/.test(w)) && /BEAR!$/i.test(D.says[2]) && D.got > 3, `they guess: ${D && D.says.join(' ')}`, D);
check(D && D.front >= 5 && D.glad >= 5, 'from before the stage, and all of them are glad of it', D);
check(D && D.bow >= 0 && D.claps >= 0 && D.card2 === null && D.clip2 === null, 'then he bows and they clap, and nothing of the card is left on him', D);

console.log('3. every card');
/** in the page: the cards from the one after skip on, so many of them, each till it is guessed */
const cards = (F, [skip, n]) => {
  const C = () => F.PG.ground('fair').charades, out = []; F.put(1214, 1008, Math.PI / 2, 12).tick(10); F.put(1110, 1000, -Math.PI / 2, 0).tick(10).press('interact').tick(4); F.until(() => !C().going, 5); for (let i = 0; i < skip; i++) F.press('interact').tick(4);
  for (let i = 0; i < n; i++) {
    const R = { id: C().card, clips: [], off: 0, bad: 0, says: 0, asks: F.prompt }; const see = F.watch(() => { const c = C().clip; if (c && !R.clips.includes(c)) R.clips.push(c); R.off = Math.max(R.off, Math.hypot(F.h.x - 1214, F.h.y - 1008)); if (!Object.values(F.PG.inYard.rig.J).every(p => !Array.isArray(p) || p.every(Number.isFinite))) R.bad++; R.says = Math.max(R.says, C().n); });
    R.word = F.line('card.' + R.id); F.tick(75); F.shot(R.id); R.got = F.until(() => C().got !== null, 12); F.tick(20); see(); out.push(R); F.press('interact').tick(4);
  }
  return { out, all: C().cards, clips: C().clips };
};
const K = await S.visits([0, 5, 10, 14].map((skip, i) => [{ into: .5 }, cards, [skip, [5, 5, 4, 4][i]]])), R = K.flatMap(k => (k ? k.out : [])), all = K[0] ? K[0].all : [];
check(all.length === 18 && all.every(id => R.some(r => r.id === id)), `there are ${all.length}, and the button on the boards goes through them`, R.map(r => r.id));
every(R, r => r.asks === 'card_next' && r.got > 0 && r.says === 3 && /^[A-Z]/.test(r.word) && !/^playground\./i.test(r.word), 'each has its word and is guessed at the third try');
every(R, r => r.clips.length && r.off < 6 && !r.bad, 'each of them plays on him where he stands, every joint a number');
check(K[0] && K[0].clips.every(c => R.some(r => r.clips.includes(c))), 'and so does every clip of theirs', K[0] && K[0].clips.filter(c => !R.some(r => r.clips.includes(c))));

console.log('4. what ends it');
const E4 = await S.visits(['step', 'jump', 'sword', 'again'].map(how => [{ into: .5 }, (F, how) => { const C = () => F.PG.ground('fair').charades; F.put(1110, 1000, -Math.PI / 2).tick(10).press('interact').tick(4); F.until(() => !C().going, 5); F.tick(60); const was = C().clip; if (how === 'step') F.go(1, 0).tick(4).go(); else if (how === 'jump') F.press('jump').tick(3); else if (how === 'sword') F.press('attack').tick(3); else F.PG.again(); F.tick(3); const card = C().card; F.tick(30); return { how, was, card, clip: C().clip, z: F.h.z }; }, how]));
every(E4, r => r && r.was === 'Bear' && r.card === null && r.clip === null, 'the stick, a jump, the sword and Y: it is over, and nothing of it is left on him');

console.log('5. whose bodies have no clips');
const O = await S.visits(['codex', 'dan'].map(hero => [{ hero, into: .5 }, F => { F.put(1110, 1000, -Math.PI / 2).tick(10); const by = F.prompt; F.put(1214, 1012, Math.PI / 2, 12).tick(10); return { by, on: F.prompt }; }]));
every(O, r => r && r.by !== 'card' && r.on === 'dance', 'they are offered none, and the dance on the boards');

console.log('6. a part for every clip');
const code = readFileSync('src/emberdeep/93-playground.js', 'utf8'), set = [...readFileSync('src/mocap/sets/yard.js', 'utf8').matchAll(/^"([^"]+)": \{"clip"/gm)].map(m => m[1]), idle = set.filter(n => !code.includes(`'${n}'`)); check(set.length > 30 && !idle.length, `all ${set.length} clips of the set are played in the yard`, idle);
done();
