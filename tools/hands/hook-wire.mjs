// A shared descent, three real copies. A hero who missed his step, another's use button across the gap, a witness. Nobody needs a different hand of skills in a seeded round.
import { check, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' });
await R.start();
const all = R.cells, [A, B, C] = all, H = A.copy.ed(), L = H.ED.L, step = ms => R.C.advance(ms);
const hero = (cell, who) => cell.copy.ed().ED.heroes.find(h => h.pid === who.copy.ed().HUB.me);
const key = (cell, on, code = 'KeyE') => { cell.copy.sync(); cell.copy.page.key(on ? 'keydown' : 'keyup', code); };
const free = (x, y) => H.botWalkable(L, x, y) && !L.things.some(t => t.solid && !t.dead && Math.hypot(t.x - x, t.y - y) < 18);
let x, y;
outer: for (let cy = 3; cy < L.h - 3; cy++) for (let cx = 3; cx < L.w - 9; cx++) {
  let good = true;
  for (let j = -2; j <= 2 && good; j++) for (let i = -2; i <= 8 && good; i++) good = free((cx + i + .5) * 16, (cy + j + .5) * 16);
  if (good) { x = (cx + .5) * 16; y = (cy + .5) * 16; break outer; }
}
if (!x) throw new Error('no band of open floor');
for (const c of all) {
  const X = c.copy.ed(), pit = [];
  for (let j = -2; j <= 2; j++) for (let i = 2; i <= 4; i++) pit.push({ cx: Math.floor(x / 16) + i, cy: Math.floor(y / 16) + j, tag: 'pit' });
  X.hands.HND.told++; X.hands.changeFloor(X.ED.L, pit, { force: true, paint: false }); X.hands.HND.told--;
  X.ED.L.mkaPit = true;
  for (const h of X.ED.heroes) { h.bot = null; h.hp = h.maxHp; h.st = {}; h.inv = 90; }
}
H.ED.foes.length = 0;
const at = (u, a, b) => Object.assign(u, { x: a, y: b, z: 0, vx: 0, vy: 0, facing: 0, aim: 0, inv: 90, act: null });
const pose = (c, p) => hero(c, p).act?.name;
async function tryIt(by, friend, how = '') {
  const alone = how === 'alone', climb = alone || how === 'climb', late = how === 'after', answer = late ? 'KeyJ' : 'Space';
  const witness = all.find(c => c !== by && c !== friend);
  for (const c of all) { at(hero(c, by), x, y); at(hero(c, friend), x + 102, y); at(hero(c, witness), x - 12, y + 27); }
  await step(750);
  const atHome = hero(by, by), E = by.copy.ed(), trace = all.map(() => ({ line: 0, up: 0, flight: 0 })), raw = atHome.slots.join();
  for (const c of new Set([A, friend])) at(hero(c, friend), x + 68, y);
  const own = hero(friend, friend), rolls = own.dodges;
  let first = -1, letGo = false, pressed = -1, last, back = 0;
  for (let i = 0; i < 160; i++) {
    await step(15);
    if (!alone && first < 0 && E.hands.useOf(atHome)?.id === 'HK_save') { first = i; key(by, true); }
    if (first >= 0 && i >= first + 4 && !letGo) { key(by, false); letGo = true; }
    if (pressed < 0 && ((climb && (alone || (first >= 0 && i >= first + 3)) && own.act?.part === 'hang') || (late && own.act?.name === 'HK_saved'))) { key(friend, true, answer); pressed = i; }
    if (pressed >= 0 && i === pressed + 4) key(friend, false, answer);
    if (pressed >= 0 && last !== undefined) back = Math.max(back, last - own.x);
    last = own.x;
    for (const [j, c] of all.entries()) {
      const f = hero(c, friend), t = trace[j], s = hero(c, by).rigState?.silkLine;
      if (Array.isArray(s) && s.length === 5 && s[0] > .4) t.line++;
      if (pose(c, friend) === 'HK_saved') t.flight++;
      if (f.act?.part === 'climb') { if (f.act.ownClimb) t.own = true; else t.auto = true; }
      if (t.flight && f.act?.skill) t.struck = f.act.skill;
      if (f.dodgeT > 0 || f.dodges < rolls) t.rolled = true;
      if (f.z > 6) t.up++;
    }
  }
  const landed = all.map(c => { const f = hero(c, friend); return [Math.round(f.x - x), Math.round(f.y - y), f.z, pose(c, friend)]; });
  if (climb) {
    check(pressed >= 0 && (alone || (letGo && first >= 0)) && trace[0].own && trace[all.indexOf(friend)].own, 'a guest rolls up the lip on his own copy and the host’s' + (alone ? ' without a rescue' : ' as a friend casts'), [first, pressed, trace]);
    check(back < 3 && trace.every(t => !t.flight && !t.rolled) && landed.every(a => a[0] > 72 && Math.abs(a[1]) < 16 && a[2] === 0 && !a[3]), 'the climb keeps its bank in every view, with no snap back, tug or extra roll', [trace, landed, back]);
    return;
  }
  if (late) check(pressed >= 0 && trace[0].struck === own.slots[0] && trace[all.indexOf(friend)].struck === own.slots[0], 'a blow pressed on the line waits for the guest’s feet on both copies', [pressed, trace]);
  if (how === 'auto') check(trace[0].auto && !trace[0].own, 'on a slow link the line can catch a friend already climbing by himself', trace);
  check(first >= 0 && letGo && !atHome.slots.includes('hook') && raw === atHome.slots.join(), (by === A ? 'the host' : 'a guest') + ' can rescue a hanging ally with a tap and no book', [first, raw]);
  check(trace.every(t => t.line >= 4 && t.flight >= 3 && t.up >= 2), 'both players and a third see the silk, the catch and the body in the air', trace);
  check(landed.every(a => Math.abs(a[0]) < 23 && Math.abs(a[1]) < 16 && a[2] === 0 && !a[3]), 'each copy has the rescued hero on the near bank, free', landed);
}
await tryIt(A, B);
await tryIt(B, A);
await tryIt(B, C, 'auto');
await tryIt(A, B, 'climb');
await tryIt(B, C, 'climb');
await tryIt(A, B, 'alone');
await tryIt(A, B, 'after');
const errors = all.flatMap(c => R.errors(c)), stats = all.map(c => c.copy.ed().net.stats);
check(!errors.length && stats.every(s => !s.bad && !s.faults) && all.every(c => !c.copy.ed().HUB.stats.refused), 'no faults or rejected messages', [errors.slice(0, 2), stats.map(s => [s.bad, s.faults])]);
done();
