// A guest works the barracks doors and a table. The host owns the pack and the life of the wood. A third device watches both.
// Usage: node tools/ed-hands-test.mjs timber-wire
import { pageRound } from '../hub-page.mjs';
import { FILE, check, done } from './lib.mjs';
const R = await pageRound({ file: FILE, n: 3, hz: 60, draw: 0, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const all = R.cells.map(c => c.copy.ed()), [host, guest] = all, key = on => { const c = R.cells[1].copy; c.sync(); c.page.key(on ? 'keydown' : 'keyup', 'KeyE'); };
const run = s => R.C.advance(s * 1000), until = (fn, s = 5) => R.until(fn, s * 1000, 10), me = X => X.ED.heroes.find(h => h.pid === guest.HUB.me), them = kind => all.map(X => X.ED.L.BWD?.find(t => t.kind === kind));
const stand = async (t, d) => {
  for (const X of [host, guest]) Object.assign(me(X), { x: t.x + t.c * d, y: t.y + t.s * d, vx: 0, vy: 0 });
  await run(.6);
};
host.game.go('level', { depth: 11, round: true }, { fade: .1 }); await until(() => all.every(X => X.ED.L?.depth === 11 && X.ED.L.t > .4), 14); await run(1);
for (const X of all) for (const h of X.ED.heroes) h.inv = 99;
const doors = them('BWD_door'), tables = them('BWD_table');
if (!check(doors.every(t => t && t.x === doors[0].x && t.y === doors[0].y) && tables.every(t => t && t.x === tables[0].x && t.y === tables[0].y), 'door and table in the same places on three copies')) done();
host.ED.foes = host.ED.foes.filter(m => doors[0].q.foes.includes(m)); await run(.5);
await stand(doors[0], 10); key(true); await until(() => doors.every(t => t.st === 1 && t.gate.shut), 1.4);
check(doors.every(t => t.st === 1 && t.gate.shut) && doors[0].holder === me(host), 'a guest has the door and every copy bars the way', doors.map(t => [t.st, t.gate.shut, t.k]));
await until(() => doors.every(t => t.hits > 0), 1); check(doors.every(t => t.hits > 0), 'the pack beats on all three', doors.map(t => t.hits));
await until(() => doors[1].st === 3, 3); key(false); await run(1.4);
check(doors.every(t => t.st === 3 && !t.gate.shut && !t.cover) && doors[0].q.foes.some(m => !m.alive || m.hp < m.maxHp), 'one fuse, the pack struck, the way open everywhere', doors.map(t => [t.st, t.gate.shut]));
host.ED.foes.length = 0; await run(.5);
const t = tables[0], x = t.x + 18 * t.c, y = t.y + 18 * t.s;
await stand(t, -16); key(true); await run(.08); key(false); await until(() => tables.every(q => q.st === 2), 3); await run(.4);
check(tables.every(q => q.cover && Math.hypot(q.x - x, q.y - y) < .2), 'a guest turns it over and the same edge is cover everywhere', tables.map(q => [q.st, q.x, q.y]));
for (let i = 0; i < host.TUNE.tableShots; i++) host.FX.bolt({ team: 'foe', x: x + 10 * t.c, y: y + 10 * t.s, z: 10, ang: t.a + Math.PI, speed: 120, life: 1, look: { kind: 'bone' } });
await run(1.6); check(tables.every(q => q.st === 4 && !q.cover), 'the host counts the bones and every copy loses its cover', tables.map(q => [q.st, q.hits]));
const errs = R.cells.flatMap(c => R.errors(c)); check(!errs.length, 'no errors on any copy', errs.slice(0, 3)); for (const X of all.slice(1)) check(!X.net.stats.faults && !X.net.stats.bad, 'no fault in a guest copy', X.net.stats.bad);
done();
