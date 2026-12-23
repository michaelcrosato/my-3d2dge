// Every station the playground has an address for (src/emberdeep/93-playground.js: YARD_SPOTS, SIDE_SPOTS), whether or not it has a suite of its own here. A station added there is
// looked at from its first day, and one whose words were forgotten is named: its how-to is built from a pattern, so nothing else misses it, and a player would read
// playground.howto.yard.salute.1. What it holds, a line a hero and a place:
//   each of the three put at each reset point in turn: he is there a tenth of a second later, on his feet and at rest (the crowd of one may have shoved him a step), the station has
//   its how-to and its sign, and every one of them is words; and by touch and on a pad, too, each has something to say (a line that names a key the device has none for is left out)
// Usage: node tools/build.mjs, then node tools/stations/all.mjs   (or node tools/stations-test.mjs all)
import { station, check, done, HEROES } from './lib.mjs';

/** in the page: what is amiss at each station of the place he is in */
const round = (F, side) => {
  const bad = [], words = s => /[a-z]{2}/i.test(s) && !/^[a-z0-9_]+(\.[a-z0-9_]+)+$/i.test(s) && !/\{key/.test(s), ids = Object.keys(F.PG.spots);
  const was = F.I.lastDevice; for (const dev of ['touch', 'gamepad']) { F.I.lastDevice = dev; for (const id of ids) if (!F.PG.howto(id).length) bad.push(`${id}: nothing to read with a ${dev}`); } F.I.lastDevice = was;
  for (const id of ids) {
    F.spot(id).tick(6); const h = F.h, s = F.PG.spots[id], off = Math.hypot(h.x - s[0], side ? 0 : h.y - s[1]), v = Math.hypot(h.vx || 0, h.vy || 0, h.vz || 0), how = F.PG.howto(id), plate = F.line('sign.' + id), why = [];
    if (off > 10 || Math.abs((h.z || 0) - s[2]) > 2) why.push(`he is ${off.toFixed(1)} from its reset point and ${((h.z || 0) - s[2]).toFixed(1)} over it`); if (v > 3) why.push(`he moves at ${v.toFixed(0)}`);
    if (!how.length) why.push('no how-to (HOWTO has its count)'); for (const l of [...how, plate]) if (!words(l)) why.push(`"${l}" is no line`); if (why.length) bad.push(id + ': ' + why.join(', '));
  }
  return { n: ids.length, bad };
};
for (const [place, first, side] of [['the yard', 'vault', false], ['the side course', 'ladder', true]]) {
  console.log(`${place}, from station to station`); const R = await station(first, { side }).visits(HEROES.map(hero => [{ hero, into: .3 }, round, side]));
  R.forEach((r, i) => check(!!r && r.n > 5 && !r.bad.length, `${HEROES[i]} stands at each of its ${r && r.n}, and each says in words what it is and how`, r && r.bad.join('; ')));
}
done();
