// A guest takes a bar. Both copies see it turn, and the host sends the pack flying once. The guest must be able to let go on his own, even before hearing back.
import { pageRound } from '../hub-page.mjs';
import { FILE, check, done } from './lib.mjs';
const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const gc = R.cells[1], [host, guest] = R.cells.map(c => c.copy.ed()), pid = guest.HUB.me, all = [host, guest], his = X => X.ED.heroes.find(h => h.pid === pid);
const advance = s => R.C.advance(1000 * s), wait = async (test, s = 3) => R.until(test, s * 1000, 10);
const key = (on, code = 'KeyE') => { gc.copy.sync(); gc.copy.page.key(on ? 'keydown' : 'keyup', code); };
host.game.go('level', { depth: 9, round: true }, { fade: .1 }); await wait(() => all.every(X => X.ED.L?.depth === 9 && X.ED.L.t > .5), 12);
host.ED.foes = []; await advance(1.2);
const S = all.map(X => X.ED.L.WHL);
if (!check(S.every(q => q && q.axles.length === 3) && S[0].axles.every((a, i) => a.use.n === S[1].axles[i].use.n), 'the three bars have the same names on each copy')) done();
const place = async (i, sign) => {
  for (const [j, X] of all.entries()) {
    const p = his(X), t = S[j].axles[i], dir = sign * t.g.way, a = t.WHL.angle;
    p.inv = 99; p.x = t.x + Math.cos(a) * 33 + Math.sin(a) * dir * 13; p.y = t.y + Math.sin(a) * 33 - Math.cos(a) * dir * 13; p.vx = p.vy = p.z = 0; p.drift = null;
  }
  await advance(.13); check(guest.hands.useOf(his(guest)) === S[1].axles[i].use, 'the guest sees the prompt');
};
await place(0, -1); key(true); await advance(.055);
check(S[1].by === his(guest), 'the guest takes the bar on this press');
await wait(() => S.every(q => q.extra < -100)); await advance(.12);
check(S[0].by === his(host) && S.every(q => q.extra < -100), 'both copies have him turning the train back', S.map(q => [q.by?.pid, q.extra]));
key(false); await wait(() => S.every(q => !q.by && !q.extra)); await advance(.5);
check(S.every(q => !q.by && !q.extra && !q.kick) && Math.abs(S[0].travel - S[1].travel) < 1, 'when he lets go both agree how far the train turned', S.map(q => [q.by?.pid, q.travel]));
await place(2, 1);
const t = S[0].axles[2], m = host.spawnMonster('husk', t.x - t.g.rad * .8, t.y, { instant: true, level: 1 });
m.hp = m.maxHp = 1e4; m.arch = Object.assign(Object.create(m.arch), { ai() {} });
let count = 0; host.BUS.on('hurled', e => { if (e.m === m && e.by === his(host)) count++; }, 'level');
key(true); await advance(.42); key(true, 'KeyD'); await wait(() => S.every(q => q.kick)); key(false, 'KeyD'); key(false);
check(S.every(q => q.kick === 1) && count === 1, 'the running kick shows on both copies with one flight on the host, to the guest’s name', [S.map(q => q.kick), count]);
await advance(1.8);
check(S.every(q => !q.by && q.extra === 0 && q.kick === 1) && Math.abs(S[0].axles[2].WHL.angle - S[1].axles[2].WHL.angle) < .01, 'the drive and the bar come to rest together');
const errs = R.cells.flatMap(c => R.errors(c)); check(!errs.length && !guest.net.stats.bad && !guest.net.stats.faults, 'no error or network fault', [errs.slice(0, 3), guest.net.stats.bad, guest.net.stats.faults]);
done();
