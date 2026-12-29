// Three copies on the real co-op protocol. A guest reaches another guest. The other player sees the same hand, the
// hero on the floor sees it too, and the host alone spends it. The other ways out of a fall still work.
import { pageRound } from '../hub-page.mjs';
import { check, done, FILE } from './lib.mjs';
const R = await pageRound({ file: FILE, n: 3, hz: 60, draw: 850, seed: 5, search: '&hubgoal=9', scenario: 'standard' }); await R.start();
const [host, by, down] = R.cells, all = R.cells.map(c => c.copy.ed()), [H, A, B] = all, L = H.ED.L, hero = (X, Y) => X.ED.heroes.find(h => h.pid === Y.HUB.me);
const run = ms => R.C.advance(ms), wait = (fn, ms) => R.until(fn, ms, 10), key = (c, on) => { c.copy.sync(); c.copy.page.key(on ? 'keydown' : 'keyup', 'KeyE'); };
H.ED.foes.length = 0; for (const X of all) for (const h of X.ED.heroes) { h.bot = null; h.inv = 120; } await run(1500);
const free = (x, y) => {
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if (!H.botWalkable(L, x + i * 10, y + j * 10)) return false;
  return !L.things.some(t => !t.dead && Math.hypot(t.x - x, t.y - y) < 48 && t.solid);
};
let spot; for (let i = 3; !spot && i < L.w - 3; i++) for (let j = 3; !spot && j < L.h - 3; j++) if (free(16 * i + 8, 16 * j + 8)) spot = [16 * i + 8, 16 * j + 8];
const [x, y] = spot, pair = (X, i) => hero(X, i ? B : A), kill = () => { const f = pair(H, 1); f.inv = 0; H.party.kill(H.ED.heroes.indexOf(f)); f.vx = f.vy = 0; };
const place = async d => {
  for (const X of all) {
    for (const [i, Y] of all.entries()) { const h = hero(X, Y); Object.assign(h, { x: x + (i === 0 ? -32 : i === 1 ? -d / 2 : d / 2), y: i ? y : y - 32, facing: i === 2 ? Math.PI : 0, vx: 0, vy: 0, inv: 99 }); }
  }
  await run(610);
};
const stale = [0, 0, 0], counts = [0, 0, 0], contact = [0, 0, 0], worst = [0, 0, 0], claps = [0, 0, 0]; let five = false;
for (const [i, X] of all.entries()) {
  X.BUS.on('heroRaise', e => { if (e.h === pair(X, 1) && e.by === pair(X, 0)) counts[i]++; });
  R.cells[i].after = () => {
    const a = pair(X, 0), b = pair(X, 1);
    if (!five && counts[i] && (b?.dead || b?.act?.name === 'PTY_up')) stale[i]++;
    if (a?.rigState?.handR >= .99 && b?.rigState?.handR >= .99) {
      const p = a.rig.hand('R'), q = b.rig.hand('R'), off = Math.hypot(...p.map((v, k) => v - q[k]));
      if (five) { if (off < .7 && p[2] > 29) claps[i]++; }
      else { contact[i]++; worst[i] = Math.max(worst[i], off); }
    }
  };
}
await place(45); kill(); await run(2320); const moved = all.map(X => x + 22.5 - pair(X, 1).x);
check(moved.every(q => q > 2) && all.every(X => pair(X, 1).dead), 'the guest on the floor crawls on the host, the other player’s copy and their own', moved);
const auto = await wait(() => all.every(X => !pair(X, 1).dead), 2000); await run(1100);
check(auto && counts.every(n => n === 0), 'three seconds without a rescue still bring them back at the entrance');
await place(12); const m = H.spawnMonster('husk', x + 30, y, { instant: true }); m.arch = Object.assign(Object.create(m.arch), { ai() {} }); m.reelT = H.game.time + 9; m.ai.aware = false; await run(460); kill();
const ready = await wait(() => /Raise/.test(A.UI.prompt || ''), 720); key(by, true); const up = await wait(() => counts.every(n => n), 1800); key(by, false); await run(470);
check(ready && up && counts.every(n => n === 1) && all.every(X => !pair(X, 1).dead) && m.alive && !m.exeBy, 'the first press beside the fallen guest saves them exactly once in spite of a kneeling foe', [ready, up, counts, m.alive, !!m.exeBy, all.map(X => [pair(X, 1).dead, pair(X, 1).act?.name, pair(X, 0).act?.name])]);
check(stale.every(n => !n), 'once the raise arrives a late frame cannot put them down again or have them stand a second time', stale);
check(contact.every(n => n > 6) && worst.every(n => n < .7), 'the grip holds on all three screens', [contact, worst]);
H.ED.foes.length = 0; await run(380); await place(12); five = true;
H.BUS.emit('bossDown', { m: { boss: true, bosOwnDeath: true } }); const called = await wait(() => /five/i.test(A.UI.prompt || ''), 1000);
key(by, true); await run(70); key(by, false); await run(1600);
check(called && claps.every(n => n > 0) && all.every(X => !pair(X, 0).act && !pair(X, 1).act), 'two guests high five with one press, seen on every copy', [called, claps]);
await place(12); kill(); await wait(() => /Raise/.test(A.UI.prompt || ''), 720); key(by, true); await run(320);
// After letting go, the guest may see the two a different distance apart from the host. Press again
// while they are still beyond the reach of an ordinary first press, then have the other guest leave.
key(by, false);
const apart = await wait(() => {
  const a = pair(A, 0), b = pair(A, 1);
  return !a.act && !pair(H, 0).act && b.dead && Math.hypot(a.x - b.x, a.y - b.y) > 18;
}, 550);
const again = A.UI.prompt; key(by, true); await run(440);
check(apart && /Raise/.test(again || '') && pair(A, 0).act?.atUse?.raise, 'a guest can offer the same hand again from the interrupted grip', [apart, again, pair(A, 0).act?.name]);
const began = pair(H, 0).act?.atUse?.raise; R.leave(down); await run(900); key(by, false);
check(began && [H, A].every(X => !pair(X, 1) && !pair(X, 0).act?.atUse?.raise) && counts[0] === 1, 'a guest leaves during the pull and both copies let go', [began, counts]);
const large = R.cells.flatMap(c => c.copy.sent.filter(([, bytes, reliable]) => !reliable && bytes > 1100));
check(!large.length, 'even the paired poses stay in the shared world’s packet', large.slice(0, 3));
const faults = [host, by].flatMap(c => R.errors(c)); check(!faults.length, 'the copies recorded no errors', faults.slice(0, 3)); done();
