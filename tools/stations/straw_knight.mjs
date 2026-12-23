// The straw knight of the yard's ring (src/emberdeep/93-playground.js, station straw_knight): he fights a little, and falls by what he is struck with, as the foes of the depths do (FAL_words, 30-foe-falls.js).
//   1. its address, for the three heroes
//   2. two cuts he takes on his feet, the third throws him over; from ahead and from behind he lands on another side; he lies, gets up and is whole again
//   3. an arrow brings him to his knees, a thing thrown at him blows him away
//   4. he strikes who stands before him, lightly; nobody is thrown down by it, and on a guard it is met
// Usage: node tools/build.mjs, then node tools/stations/straw_knight.mjs   (or node tools/stations-test.mjs straw_knight)
import { station, check, every, done } from './lib.mjs';

const S = station('straw_knight');
console.log('1. its address'); await S.stands();

console.log('2. three cuts');
const cut = (F, side) => {
  const K = () => F.PG.ground('ring').straw_knight, k = K(); F.put(k.x - 20 * side, k.y, side > 0 ? 0 : Math.PI); F.at(.02, () => F.press('attack')).at(.4, () => F.press('attack')).at(.8, () => F.press('attack')); let two = null; const off = F.watch(() => { if (K().hits === 2 && two === null) two = K().lies; });
  F.zero(); const fell = F.until(() => K().lies, 4), by = K().last, up = F.until(() => K().up, 6); F.until(() => !K().up, 3); off(); return { fell, by, two, landed: K().landed, up, hits: K().hits, side };
};
const C = await S.visits([1, -1].map(side => [{}, cut, side]));
every(C, c => c && c.fell > .4 && c.fell < 3 && c.two === null && c.by === 'over', 'two he takes on his feet, the third throws him over'); every(C, c => c && c.landed === 1, 'he lands once'); every(C, c => c && c.up > .5 && c.hits === 0, 'he lies there, gets up and is whole again');

console.log('3. what else strikes him');
const by = await S.visits([['arrow'], ['pot']].map(q => [{}, (F, [what]) => {
  const K = () => F.PG.ground('ring').straw_knight, G = F.PG.ground('ring'), k = K(), P = F.PG.inYard; F.put(k.x - 34, k.y, 0);
  if (what === 'arrow') { for (let i = 0; i < 3 && !K().lies; i++) { F.PG.inYard.arrows.push({ x: K().x - 12, y: K().y, z: 14, vx: 260, vy: 0, vz: 0, pw: 1, life: 1.5, ball: 0, stuck: 0, d: [1, 0, 0] }); F.tick(30); } }
  else { const p = P.pots[0]; Object.assign(p, { x: K().x - 14, y: K().y, z: 12, vx: 160, vy: 0, vz: 20, thrown: F.h, gone: 0 }); F.tick(20); }
  return { what, by: K().last, fell: K().fell };
}, q]));
check(by[0] && by[0].by === 'knees', 'an arrow, and another: to his knees', by[0]); check(by[1] && by[1].by === 'blown', 'a pot thrown at him blows him away', by[1]);

console.log('4. he strikes');
const H = await S.visits([0, 1].map(guards => [{}, (F, guards) => { const K = F.PG.ground('ring').straw_knight; F.put(K.x - 19, K.y, 0); if (guards) F.hold('pull'); let hit = 0, met = 0, down = false; F.watch(() => { if (F.h.stun > 0) hit++; if (F.h.blocked) met++; if (F.h.downed) down = true; }); F.tick(60 * 6); return { guards, hit, met, down }; }, guards]));
check(H[0] && H[0].hit > 0 && !H[0].down, 'who stands before him is struck, and stands', H[0]); check(H[1] && H[1].met > 0, 'on a guard he is met', H[1]);
await S.visit({}, F => { const k = F.PG.ground('ring').straw_knight; F.put(k.x - 20, k.y, 0); for (const t of [.02, .4, .8]) F.at(t, () => F.press('attack')); F.zero(); F.strip('three-cuts', 3.4, { n: 12, w: 100, h: 84, at: { x: k.x + 16, y: k.y } }); });
done();
