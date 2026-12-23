// The blade, the light, the tide and the wind in a shared world (src/emberdeep/48a-hands-a.js; 98-net.js), three copies. What a guest does with his hands is done on his own copy at once and by the host's hero of him just after, and all three
// have the same in the end: a rune circle spent and whoever knelt in it struck, a pylon's charge gone through the floor, a nest burst; a brand in his hand on every screen, thrown and burning on every one, or knocked from it by the host's word; a
// canal run dry, cell for cell, what lay in it there once, and full again; a gust ridden to one place.
import { pageRound } from '../hub-page.mjs';
import { FILE, check, note, done } from './lib.mjs';

const R = await pageRound({ file: FILE, n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const [HC, AC, BC] = R.cells, H = HC.copy.ed(), A = AC.copy.ed(), B = BC.copy.ed(), all = [H, A, B], Q = X => [HC, AC, BC][all.indexOf(X)].copy.page.window.__edLight, me = A.HUB.me, own = () => A.ED.heroes[0], his = X => X.ED.heroes.find(h => h.pid === me);
const run = s => R.C.advance(s * 1000), wait = async (test, s = 4) => R.until(test, s * 1000, 10), key = (down, code = 'KeyE') => { AC.copy.sync(); AC.copy.page.key(down ? 'keydown' : 'keyup', code); }, tap = async code => { key(true, code); await run(.06); key(false, code); };
const go = async d => { H.game.go('level', { depth: d, round: true }, { fade: .1 }); await wait(() => all.every(X => X.ED.L && X.ED.L.depth === d && X.ED.L.t > .4), 12); await run(1.5); for (const X of all) for (const h of X.ED.heroes) h.inv = 99; H.ED.foes.length = 0; await run(.5); };
/** the guest put at (x, y) on the host's copy and his own at once, time for the two to settle */
const put = async (x, y, pid = me, C = A) => { for (const X of [H, C]) { const q = X.ED.heroes.find(h => h.pid === pid); q.x = x; q.y = y; q.vx = q.vy = 0; } await run(.8); }, watch = (x, y) => put(x, y, B.HUB.me, B), still = m => { m.arch = Object.assign(Object.create(m.arch), { ai() {} }); m.hp = m.maxHp = 1e4; return m; };
const near = (list, by) => Math.max(...list.map(p => Math.hypot(p[0] - list[0][0], p[1] - list[0][1]))) < by, open = (X, t, r) => [0, 1, 2, 3, 4, 5, 6, 7].every(k => X.botWalkable(X.ED.L, t.x + Math.cos(k * .785) * r, t.y + Math.sin(k * .785) * r)), foeOn = (X, f) => X.net.W.get('foe', f.NET_id);

// ---------- the rune ----------
await go(2);
{
  const k = H.ED.L.mkaWards.findIndex(w => open(H, w, 44)), W = all.map(X => X.ED.L.mkaWards[k]); await put(W[1].x - 13, W[1].y); await watch(W[1].x - 60, W[1].y); const foes = [0, 1, 2, 3].map(i => still(H.spawnMonster('husk', W[0].x + Math.cos(i * 1.6) * 17, W[0].y + Math.sin(i * 1.6) * 17, { instant: true }))); await run(.6); const says = A.UI.prompt;
  await tap(); await run(.04); const quick = own().act && own().act.name; let pose = false, knelt = false; await wait(() => { if (his(B).rigState && his(B).rigState.hnaDrive) pose = true; const f = foeOn(B, foes[0]); if (f && f.act && f.act.name === 'bound') knelt = true; return W.every(w => w.spent > 0) && pose && knelt; }, 3); await run(.6);
  check(/Drive/.test(says || '') && quick === 'HNA_drive' && foes.every(f => f.hp < f.maxHp), 'a guest is offered the circle, leaps on his own copy at once, and the host strikes all who knelt in it', [says, quick, foes.map(f => f.hp / f.maxHp)]); check(pose && knelt, 'the third copy sees him do it, and them on their knees', [pose, knelt]);
  check(W.every(w => w.spent > 5) && Math.max(...W.map(w => w.spent)) - Math.min(...W.map(w => w.spent)) < 2, 'and the circle is spent on every copy', W.map(w => w.spent)); check(near(all.map(X => [his(X).x, his(X).y]), 8), 'he stands in one place', all.map(X => [his(X).x, his(X).y].map(Math.round))); H.ED.foes.length = 0;
}
// ---------- a brand ----------
await go(1);
{
  const k = Q(H).lights().findIndex(t => t.what === 'torch' && open(H, t.home, 60)), T = all.map(X => Q(X).lights()[k]); check(T.every(t => t && t.home.x === T[0].home.x), 'every copy has the same fires'); await put(T[1].home.x - 11, T[1].home.y + 5); await watch(T[1].home.x - 50, T[1].home.y); await tap(); await run(.05); const quick = own().HNA_l === T[1]; await wait(() => T.every(t => t.st === 1), 2); await run(.3);
  check(quick && T.every((t, i) => t.st === 1 && t.by === his(all[i])) && his(B).rigState.off === 'torch', 'a guest has the brand in his hand at once, and on every screen', [quick, T.map(t => t.st), his(B).rigState.off]);
  const foe = still(H.spawnMonster('husk', T[0].home.x + 46, T[0].home.y, { instant: true })); await run(.4); key(true); await run(.3); const cocked = await wait(() => his(B).rigState.hnaLamp > 1.5, 2), c = own(); c.tx = foe.x; key(false); await run(.1); const flown = T[1].st; await wait(() => T.every(t => t.st === 4), 3); const fire = all.map(X => X.ED.fx.some(f => f.kind === 'area' && f.el === 'fire')); check(cocked && flown === 2 && T.every(t => t.st === 4) && fire.every(Boolean), 'the others see him draw it back; thrown it is gone from every hand, and burns on every copy', [cocked, flown, T.map(t => t.st), fire]); H.ED.foes.length = 0; await wait(() => T.every(t => t.st === 3), 14); check(T.every(t => t.st === 3), 'and the fire has another on all three', T.map(t => t.st));
  await put(T[1].home.x - 11, T[1].home.y + 5); await tap(); await wait(() => T.every(t => t.st === 1), 2); await run(.5); const g = his(H); g.inv = 0; H.dealDamage(g, { src: null, amount: g.maxHp * .3, el: 'phys', ang: 0, tags: [], crit: false }); await wait(() => T.every(t => t.st === 0), 3); await run(.4); check(T.every(t => t.st === 0 && t.fuel > .3) && !own().HNA_l && near(T.map(t => [t.x, t.y]), 6), 'a heavy blow of the host\'s knocks it from his hand: it burns on the floor in one place', [T.map(t => t.st), !!own().HNA_l, T.map(t => [t.x, t.y].map(Math.round))]); for (const X of all) for (const h of X.ED.heroes) { h.inv = 99; h.hp = h.maxHp; }
}
// ---------- the gust ----------
await go(4);
{
  const i = H.ED.L.mkaLanes.reduce((b, l, k, a) => (l.len > a[b].len ? k : b), 0), ln = A.ED.L.mkaLanes[i], at = u => [ln.x + ln.dir[0] * u, ln.y + ln.dir[1] * u]; await put(...at(14)); await watch(...at(ln.len * .5)); let rode = false, seen = false, top = 0; const v = A.game.view, way = ln.dir;
  await wait(() => ln.gust > .55 && ln.gust < .8, 6); const [x0, y0] = at(14); for (const X of [H, A]) { const q = his(X); q.x = x0; q.y = y0; } const I = A.game.input, S = v.groundDirToScreen(...way), keys = [S[0] > .3 ? 'KeyD' : S[0] < -.3 ? 'KeyA' : null, S[1] > .3 ? 'KeyS' : S[1] < -.3 ? 'KeyW' : null].filter(Boolean); for (const c of keys) key(true, c); await run(.1); await tap('Space'); await wait(() => { const a = own().act; if (a && a.name === 'HNA_ride') rode = true; if (his(B).rigState && his(B).rigState.hnaRide) seen = true; top = Math.max(top, his(H).z || 0); return rode && !a; }, 3); for (const c of keys) key(false, c); await wait(() => { if (his(B).rigState && his(B).rigState.hnaRide) seen = true; return seen; }, 1.5); await run(1.2);
  check(rode && seen && top > 20, 'a guest rides the gust on his own copy, the host\'s hero of him does, and the third sees it', [rode, seen, top, ln.gust]); check(near(all.map(X => [his(X).x, his(X).y]), 14) && Math.hypot(own().x - x0, own().y - y0) > 60, 'and he comes down in one place', all.map(X => [his(X).x, his(X).y].map(Math.round)));
}
// ---------- a pylon ----------
await go(8);
{
  const i = H.ED.L.mkaPylons.findIndex(p => p.links.length && open(H, p, 26)), P = all.map(X => X.ED.L.mkaPylons[i]); P[0].charge = .95; await put(P[1].x + 17, P[1].y); await watch(P[1].x - 60, P[1].y); const foe = still(H.spawnMonster('husk', P[0].x - 30, P[0].y, { instant: true })); await run(.6); P[0].charge = .9; await run(.3); const says = A.UI.prompt; await tap(); await wait(() => P.every(p => p.charge < .1), 3); await run(.4);
  check(/Drive/.test(says || '') && P.every(p => p.charge < .1) && foe.hp < foe.maxHp, 'a guest earths a pylon: it is empty on every copy, and the host strikes whom it reached', [says, P.map(p => p.charge), foe.hp / foe.maxHp]); H.ED.foes.length = 0;
}
// ---------- the sluice ----------
await go(14);
{
  const T = all.map(X => X.ED.L.things.find(t => t.kind === 'HNA_sluice')), tags = X => { const s = T[all.indexOf(X)]; return s.all.map(i => X.ED.L.map.floorTags[i] || '-').join(); }; await put(T[1].x + Math.cos(T[1].a) * 9, T[1].y + Math.sin(T[1].a) * 9); await watch(T[1].x + Math.cos(T[1].a) * 40, T[1].y + Math.sin(T[1].a) * 40); const drops = H.ED.drops.length, says = A.UI.prompt; key(true); await run(.6); const wound = [0, 0, 0]; await wait(() => { T.forEach((t, i) => { wound[i] = Math.max(wound[i], t.use.k || 0, t.use.at || 0); }); return T.every(t => t.st === 1); }, 5); key(false); await run(1.6);
  check(/sluice/i.test(says || '') && wound.every(k => k > .2), 'a guest winds the sluice, and the wheel turns on every copy', [says, wound]); check(T.every(t => t.st === 1) && new Set(all.map(tags)).size === 1 && /bed/.test(tags(A)) && !/deep/.test(tags(A)), 'the canal is dry on every copy, cell for cell', all.map(X => tags(X).slice(0, 30))); check(H.ED.drops.length - drops >= 3 && T.every(t => t.paid), 'what lay in it is there, once', [H.ED.drops.length - drops, T.map(t => t.paid)]);
  const s = T[0], w = H.ED.L.w, foe = still(H.spawnMonster('husk', (s.cells[3] % w + .5) * 16, (Math.floor(s.cells[3] / w) + .5) * 16, { instant: true })); await run(.5); await tap(); await wait(() => T.every(t => t.st === 0), 5); await run(.5); check(T.every(t => t.st === 0) && new Set(all.map(tags)).size === 1 && !/bed/.test(tags(A)) && /deep/.test(tags(B)), 'he lets the water in again: every copy has the canal as it was', [T.map(t => t.st), all.map(X => tags(X).slice(0, 30))]); check(foe.hp < foe.maxHp, 'and the host has the wave strike who stood in it', foe.hp / foe.maxHp);
}
const errs = R.cells.flatMap(c => R.errors(c)); check(!errs.length, 'no copy has an error', errs.slice(0, 3));
done();
