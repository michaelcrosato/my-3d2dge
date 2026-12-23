// The way down in a shared world on 52in1 (src/emberdeep/58-way-down.js, 98-net.js): two copies of the page in one round. Each screen sees both heroes leap into the ring and both come down in the
// next depth as its theme lands them, the other's from the words of his body alone, with his set piece under him; nobody is left unseen, and each is his player's again when he is alone. On his own screen each
// lands over the skill bar, and a stick held on the way down throws nobody about.
import { check, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard' }), [A, B] = R.cells; await R.start(); const X = [A, B].map(c => c.copy.ed()), go = ms => R.C.advance(ms);
check(X[0].HUB.isHost && X[1].ED.net === 'client', 'two copies of one world', X.map(x => x.ED.net));
const still = () => { for (const x of X) { for (const h of x.ED.heroes) { h.bot = null; h.inv = 9; h.hp = h.maxHp; } x.TUNE.hazards = x.TUNE.hazards; } for (const m of X[0].ED.foes) m.alive = false; };
await go(900); still();
/** both on the stone of the depth they are in; what each screen sees of each hero until both are down in the next. press: each presses the use key in his fall */
async function down(press) {
  const d = X[0].ED.depth, e = X[0].ED.L.exit; e.open = true; X[0].ED.boss = null; for (const x of X) x.ED.heroes.forEach((h, k) => { h.x = e.x + (h.pid === X[0].ED.heroes[0].pid ? -4 : 4); h.y = e.y; h.vx = h.vy = 0; h.bot = null; });
  const seen = X.map(x => x.ED.heroes.map(h => ({ own: h === x.ED.heroes[0], pid: h.pid, leap: 0, gone: 0, fall: 0, land: 0, as: new Set(), left: 0, near: 1e9, low: -999, quick: false }))); let t = 0, at = [0, 0];
  const each = i => { const x = X[i], me = x.ED.heroes[0], mine = seen[i].find(v => v.own), F = me.act && me.act.drop, key = on => { R.cells[i].copy.sync(); R.cells[i].copy.page.key(on ? 'keydown' : 'keyup', 'KeyE'); };
    if (F && press && me.act.t > .1 && !mine.key) { mine.key = 1; key(true); } else if (mine.key === 1) { mine.key = 2; key(false); } if (F) { mine.quick = mine.quick || F.hurry; if (me.act.t > .04) mine.low = Math.max(mine.low, x.game.view.p(me.x, me.y, me.z || 0)[1] - x.game.cam.y - (x.game.H - 33)); }
    x.ED.heroes.forEach((h, k) => { const s = h.rigState || {}, q = seen[i].find(v => v.pid === h.pid); if (!q) return; q.leap = Math.max(q.leap, +s.leapIn || 0); if (s.leapIn >= 1) { const W = x.DWN.look(h, x.game.view); if (W && W.alpha === 0) q.gone++; } if (s.fallIn > 0) q.fall++; if (s.landIn > 0) { q.land++; q.as.add(s.landAs); q.near = Math.min(q.near, Math.hypot(h.x - s.dropX, h.y - s.dropY)); } q.left = Math.max(q.left, (x.ED.L.DWN_left || []).length); q.act = h.act && h.act.name; q.z = h.z; }); };
  A.after = () => each(0); B.after = () => each(1); for (let i = 0; i < 90 && !(X.every(x => x.ED.depth === d + 1 && x.ED.mode === 'level') && i > 40); i++) { await go(100); t += 100; } still(); await go(2600); A.after = B.after = null; return { seen, t, depth: X.map(x => x.ED.depth) };
}
for (const theme of ['crypt', 'ruins']) {
  const press = theme === 'ruins', r = await down(press); check(r.depth[0] === r.depth[1], `both copies are in depth ${r.depth[0]}`, r.depth);
  for (const [i, who] of [[0, 'the host'], [1, 'the client']]) for (const q of r.seen[i]) check(q.leap > .9 && q.gone > 0 && q.fall > (press ? 1 : 5) && q.land > 5 && [...q.as].join() === theme && q.left >= 2 && q.near < 1.5 && (q.act === null || q.act === undefined || !/leapin|dropin/.test(q.act)) && !(q.z > .5), `${who}'s screen: ${q.own ? 'his own hero' : 'the other'} leaps in, is gone, falls and lands as the ${theme} has it, on his place`, Object.assign({}, q, { as: [...q.as] }));
  const own = r.seen.map(l => l.find(q => q.own)); check(own.every(q => q.quick === press && q.low < 0), `on either screen its own hero lands over the skill bar${press ? ', the use key pressed in his fall' : ''} (${own.map(q => Math.round(-q.low)).join(' and ')} pixels over it)`, own.map(q => [q.quick, q.low]));
}
// ---- the stick held all the way down, on the client: the host's copy of him, half a second ahead, does not run off with it ----
{ const C = X[1], me = () => C.ED.heroes[0], key = on => { B.copy.sync(); B.copy.page.key(on ? 'keydown' : 'keyup', 'KeyD'); }, d = X[0].ED.depth + 1; X[0].descend(d); for (let i = 0; i < 300 && !(C.ED.depth === d && me().act && me().act.name === 'dropin'); i++) await go(16); still(); key(true);
  let was = null, big = 0, far = 0, free = 0; const x0 = me().x, y0 = me().y; B.after = () => { const h = me(), o = C.net.W.offset(), p = [h.x + o[0], h.y + o[1]]; if (!h.act || h.act.name !== 'dropin') { free++; if (was) big = Math.max(big, Math.hypot(p[0] - was[0], p[1] - was[1])); } was = p; far = Math.max(far, Math.hypot(h.x - x0, h.y - y0)); }; await go(2400); B.after = null; key(false); await go(300);
  check(free > 30 && far > 12 && big < 5, `a client who holds the stick as he comes down walks off from where he lands (${big.toFixed(1)} in a frame at the most)`, [free, far, big]); }
check(X.every(x => x.ED.heroes.every(h => { const W = x.DWN.look(h, x.game.view); return !W || W.alpha === 1; })), 'nobody is left unseen on either'); const errs = X.flatMap(x => x.game.errors.map(e => e.where + ': ' + e.message)); check(!errs.length, 'no error on either', errs.slice(0, 3));
done();
