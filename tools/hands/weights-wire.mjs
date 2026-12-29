// The guest does the work. The host commits the floor, the wake and the spent opening. A third device watches.
import { pageRound } from '../hub-page.mjs';
import { FILE, check, done } from './lib.mjs';
const R = await pageRound({ file: FILE, n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const [HC, AC, BC] = R.cells, all = R.cells.map(c => c.copy.ed()), [H, A, B] = all, own = () => A.ED.heroes[0];
const run = s => R.C.advance(s * 1000), wait = (test, s = 4) => R.until(test, s * 1000, 10);
const key = on => { AC.copy.sync(); AC.copy.page.key(on ? 'keydown' : 'keyup', 'KeyE'); };
async function go(depth) {
  H.game.go('level', { depth, round: true }, { fade: .1 });
  await wait(() => all.every(X => X.ED.L?.depth === depth && X.ED.L.t > .4), 12); await run(1.2);
  H.ED.foes = H.ED.foes.filter(m => m.boss);
  for (const X of all) for (const h of X.ED.heroes) h.inv = 99;
}
async function put(x, y) {
  for (const X of [A, B]) for (const copy of [H, X]) {
    const h = copy.ED.heroes.find(h => h.pid === X.HUB.me);
    h.x = x + (X === B ? 9 : 0); h.y = y; h.vx = h.vy = 0;
  }
  await run(.8);
}
await go(3);
{
  const posts = all.map(X => X.ED.L.HVY[0]), t = posts[0];
  check(posts.every(p => p.x === t.x && p.y === t.y && p.tall === t.tall), 'all three find the same road on end');
  await put(t.x - Math.cos(t.dir) * 16, t.y - Math.sin(t.dir) * 16);
  key(true); await run(.17);
  check(own().act?.atUse === posts[1].use, 'the first shove is immediate on his own copy', A.UI.prompt);
  await wait(() => posts.every(p => p.st === 2)); key(false); await run(.3);
  const across = (X, p) => p.span > 0 && !p.solid && Array.from({ length: p.span }, (_, i) => X.ED.L.map.floorAt(p.x + Math.cos(p.dir) * (i + 1) * 16, p.y + Math.sin(p.dir) * (i + 1) * 16)).every(k => k === 'span');
  check(all.every((X, i) => posts[i].span === t.span && across(X, posts[i])), 'the bank is joined cell for cell on every copy', posts.map(p => [p.st, p.dir, p.span]));
}
await go(10);
{
  const ends = all.map(X => X.ED.L.HVY_silk), t = ends[0], bosses = all.map(X => X.ED.boss);
  await put(t.x, t.y + 13);
  key(true); await run(.15);
  check(bosses.every(m => m?.dormant) && own().act?.atUse === ends[1].use, 'the guest takes the silk before she wakes', [A.UI.prompt, own().act?.name]);
  await wait(() => bosses.every(m => m?.act?.name === 'spent')); key(false); await run(.26);
  check(ends.every(t => t.st === 2) && bosses.every(m => !m.dormant && m.body.rig.over > .9 && !m.bstLift && Math.hypot(m.x - t.x, m.y - t.y) < 40), 'three copies show the same opening, on her back at the guest’s feet', bosses.map((m, i) => [m?.dormant, m?.act?.name, m?.body.rig.over, ends[i].st]));
  key(true); await run(.11); key(false); await wait(() => bosses.every(m => m.act?.name === 'ridden'));
  check(bosses.every(m => m.act?.name === 'ridden') && own().act?.pair?.m === bosses[1], 'his next press begins the ride everywhere', [A.UI.prompt, own().act?.name, ...bosses.map(m => m.act?.name)]);
}
const errs = R.cells.flatMap(c => R.errors(c)); check(!errs.length, 'no error on any device', errs.slice(0, 4));
for (const X of [A, B]) check(!X.net.stats.faults && !X.net.stats.bad, 'no network fault', X.net.stats);
done();
