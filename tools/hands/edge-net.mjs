// Edges, rails and chains in a shared world (src/emberdeep/48b-hands-b.js; 98-net.js), three copies: a bridge falls on every copy, cell for cell, and the guest who stood on it hangs from the lip and is up again, by
// his own copy's word; of ten foes sent over the side five climb back and five are trodden on, the same ten everywhere, each paid once; a guest who stamps, who rides a cart, who swings round a chain, who strikes a
// cage's ring does it on his own copy at once, and the host's hero of him does the same: what stands where in the end is one on all three.
import { pageRound } from '../hub-page.mjs';
import { FILE, check, note, done } from './lib.mjs';

const T = 16, R = await pageRound({ file: FILE, n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const [HC, AC, BC] = R.cells, H = HC.copy.ed(), A = AC.copy.ed(), B = BC.copy.ed(), all = [H, A, B], D = X => [HC, AC, BC][all.indexOf(X)].copy.page.window.__edEdge, me = A.HUB.me, own = () => A.ED.heroes[0], his = X => X.ED.heroes.find(h => h.pid === me);
const run = s => R.C.advance(s * 1000), wait = async (test, s = 4) => R.until(test, s * 1000, 10), key = (down, code = 'KeyE') => { AC.copy.sync(); AC.copy.page.key(down ? 'keydown' : 'keyup', code); }, tap = async code => { key(true, code); await run(.06); key(false, code); };
const go = async (d, lurk = false) => { H.game.go('level', { depth: d, round: true }, { fade: .1 }); await wait(() => all.every(X => X.ED.L && X.ED.L.depth === d && X.ED.L.t > .4), 12); await run(1.5); for (const X of all) for (const h of X.ED.heroes) h.inv = 99; H.ED.foes.length = 0; if (!lurk) for (const t of H.ED.L.things) if (t.kind === 'HNB_lurk') t.dead = true; await run(.5); };
/** the guest put at (x, y) on the host's copy and his own at once, time for the two to settle */
const put = async (x, y, pid = me, C = A) => { for (const X of [H, C]) { const q = X.ED.heroes.find(h => h.pid === pid); q.x = x; q.y = y; q.vx = q.vy = 0; } await run(.8); }, watch = (x, y) => put(x, y, B.HUB.me, B), kills = []; H.BUS.on('kill', e => kills.push(e.tgt), 'global');
const thing = (X, kind, i = 0) => X.ED.L.things.filter(t => t.kind === kind)[i], still = m => { m.arch = Object.assign(Object.create(m.arch), { ai() {} }); return m; }, near = (list, by) => Math.max(...list.map(p => Math.hypot(p[0] - list[0][0], p[1] - list[0][1]))) < by;

// ---------- hands come up over a bridge a guest stands on ----------
await go(3, true);
{
  const t = H.ED.L.things.find(q => q.kind === 'HNB_lurk'), n = t.n; await put(t.x, t.y); await wait(() => H.ED.foes.filter(f => f.act && f.act.name === 'fingers').length === n, 3); await run(.4); const ids = X => X.ED.foes.filter(f => f.alive && f.act && f.act.name === 'fingers').map(f => f.NET_id).sort().join();
  check(H.ED.foes.length === n && [A, B].every(X => X.ED.foes.length === n && ids(X) === ids(H)) && ids(H).split(',').length === n, 'the host sends them, and every copy sees the same ones hang there, none of its own', all.map(X => [X.ED.foes.length, ids(X)])); H.ED.foes.length = 0; await run(.5);
}

// ---------- a bridge falls with a guest on it ----------
{
  const bs = all.map(X => D(X).bridges()), same = bs.every(b => b.length === bs[0].length && b.length && b.every((q, i) => q.cells.size === bs[0][i].cells.size && Math.round(q.x) === Math.round(bs[0][i].x))); check(same, 'every copy has the same rope bridges', bs.map(b => b.length));
  const k = 0, [hb, ab, bb] = bs.map(b => b[k]), S = hb.S, mid = hb.planks[hb.planks.length >> 1], [x, y] = D(H).point(S, mid.s, (mid.lo + mid.hi) / 2); await put(x, y); const names = []; let hung = false; D(H).snap(hb, S.len / 2, H.ED.heroes[0]); await wait(() => { const a = own().act; if (a && a.name === 'MOV_hang') hung = true; if (a) names.push(a.name); return ab.st === 2 && bb.st === 2 && hung && !own().act; }, 9); await run(1);
  const pit = X => [...D(X).bridges()[k].cells.keys()].every(i => X.ED.L.map.floorTags[i] === 'pit'); check([ab, bb, hb].every(b => b.st === 2) && all.every(pit), 'it is gone on every copy, all of it', [hb.st, ab.st, bb.st, all.map(pit)]);
  check(hung && own().alive && A.botWalkable(A.ED.L, own().x, own().y) && near([[own().x, own().y], [his(H).x, his(H).y], [his(B).x, his(B).y]], 12), 'the guest on it caught the lip by his own copy, and stands on firm floor on all three', [hung, own().x, his(H).x, his(B).x]);
}

// ---------- ten over the side ----------
{
  const L = H.ED.L, m = L.map, lips = [], tag = (a, b) => m.floorTags[b * m.w + a]; for (let cy = 4; cy < m.h - 4; cy++) for (let cx = 4; cx < m.w - 4; cx++) for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) if ([-1, 0, 1].every(s => tag(cx + dx - s * dy, cy + dy + s * dx) === 'pit' && tag(cx + 2 * dx - s * dy, cy + 2 * dy + s * dx) === 'pit' && [0, 1, 2].every(k => m.walkable(cx - k * dx - s * dy, cy - k * dy + s * dx) && !tag(cx - k * dx - s * dy, cy - k * dy + s * dx)))) lips.push([(cx + .5 + dx * .5) * T, (cy + .5 + dy * .5) * T, dx, dy]);
  H.TUNE.lipCatch = 1; H.TUNE.lipHang = 2; kills.length = 0; const ten = [], back = [], trod = [], shown = []; let ids = new Set();
  for (let k = 0; k < 10; k++) {
    const [x, y, dx, dy] = lips[(k * 5) % lips.length], f = still(H.spawnMonster('skeleton', x - dx * 5, y - dy * 5, { instant: true, elite: k % 2, affixes: [] })); f.hp = f.maxHp = 1e4; f.ai.aware = true; f.vx = dx * 160; f.vy = dy * 160; f.kbT = .25; f.stunT = .3; f.hitBy = f.flungBy = his(H); ten.push(f); await wait(() => f.act && f.act.name === 'fingers', 1); await run(.6);
    const seen = [A, B].map(X => { const q = X.net.W.get('foe', f.NET_id); return !!q && !!q.act && q.act.name === 'fingers' && q.z < -10; }); shown.push(seen.every(Boolean)); ids.add(f.NET_id);
    if (k % 2) { await wait(() => !f.act, 4); await run(.4); back.push(f.alive && [A, B].every(X => { const q = X.net.W.get('foe', f.NET_id); return q && q.alive && Math.hypot(q.x - f.x, q.y - f.y) < 10 && q.z === 0 && q.vz === 0 && !q.air && !q.act; })); H.ED.foes.splice(H.ED.foes.indexOf(f), 1); } else { D(H).loose(f, his(H)); await run(1.6); trod.push(!f.alive && [A, B].every(X => { const q = X.net.W.get('foe', f.NET_id); return !q || !q.alive; })); }
  }
  check(ids.size === 10 && shown.every(Boolean), 'ten over the side: each is seen to hang by the lip on every copy', shown); check(back.length === 5 && back.every(Boolean), 'five climb back, where the host has them', back); check(trod.length === 5 && trod.every(Boolean) && ten.filter((f, k) => !(k % 2)).every(f => kills.filter(q => q === f).length === 1) && kills.length === 5, 'five are trodden on: gone everywhere, each paid once', [trod, kills.length]);
  // a guest's own heel
  const [x, y, dx, dy] = lips[2]; await put(x - dx * 16, y - dy * 16); const f = still(H.spawnMonster('skeleton', x - dx * 4, y - dy * 4, { instant: true })); f.hp = f.maxHp = 1e4; f.vx = dx * 160; f.vy = dy * 160; f.kbT = .25; f.stunT = .3; await wait(() => { const q = A.net.W.get('foe', f.NET_id); return q && q.act && q.act.name === 'fingers'; }, 2); await run(.3); const says = A.UI.prompt; await tap(); await run(.12); const at = own().act && own().act.name; await wait(() => !f.alive, 3); await run(.6);
  check(/Stamp/.test(says || '') && at === 'HNB_stamp' && !f.alive && kills.filter(q => q === f).length === 1, 'a guest is offered it, stamps on his own copy at once, and the host has it fall to him', [says, at, f.alive, f.flungBy && f.flungBy.pid === me]);
}

// ---------- a guest in a cart ----------
const ring = all.map(X => X.REG.layouts.line); for (const X of all) X.REG.layouts.line = X.REG.layouts.halls; await go(8);   // (the short lines of other mines first: a ride there has an end)
{
  const [hc, ac, bc] = all.map(X => D(X).carts()[0]), d = D(A).railWays(A.ED.L, ac.i, null)[0], [a, b] = [[1, 0], [0, 1], [-1, 0], [0, -1]][d]; let sx = ac.x - b * 15, sy = ac.y + a * 15; if (!A.botWalkable(A.ED.L, sx, sy)) { sx = ac.x + b * 15; sy = ac.y - a * 15; } await put(sx, sy); await watch(sx, sy); const x0 = ac.x, y0 = ac.y, foe = still(H.spawnMonster('husk', hc.x + a * 90, hc.y + b * 90, { instant: true })); foe.hp = foe.maxHp = 1e4; await run(.3); const says = A.UI.prompt;
  await tap(); await run(.1); const quick = own().act && own().act.name; await wait(() => ac.v > 60, 2); let inB = 0, n = 0; const until = wait(() => !own().act || own().act.name !== 'HNB_ride', 12); for (let k = 0; k < 9; k++) { await run(.1); if (own().act && own().act.name === 'HNB_ride') { n++; if (bc.rider === his(B) && Math.hypot(his(B).x - bc.x, his(B).y - bc.y) < 26) inB++; } } await until; await run(1); await watch(own().x, own().y); await run(2);   // (a copy is told of what is near its hero: the third goes after them)
  check(/Ride/.test(says || '') && quick === 'HNB_ride' && foe.hp < foe.maxHp, 'a guest is offered it, is off at once on his own copy, and the host strikes whom he runs into', [says, quick, foe.hp / foe.maxHp]); check(n > 4 && inB >= n - 3, 'the third copy sees him in it', [inB, n]);
  check(Math.hypot(ac.x - x0, ac.y - y0) > 60 && near([hc, ac, bc].map(c => [c.x, c.y]), 6) && near([own(), his(H), his(B)].map(h => [h.x, h.y]), 12) && !own().act && A.botWalkable(A.ED.L, own().x, own().y) && !hc.rider && !bc.rider, 'at the end the cart and he are where they are on all three', [[hc, ac, bc].map(c => [c.x | 0, c.y | 0]), [own(), his(H), his(B)].map(h => [h.x | 0, h.y | 0])]);
}

all.forEach((X, i) => { X.REG.layouts.line = ring[i]; }); await go(3); await go(8);
{   // (on the ring of the mine, which has none: he leaps off in the middle of it, and comes down on every copy where he does on his own)
  const spots = []; for (let k = 0; k < 4; k++) { const [hc, ac] = [H, A].map(X => D(X).carts()[k % D(X).carts().length]), d = D(A).railWays(A.ED.L, ac.i, null)[0]; if (d === undefined || D(A).railRun(A.ED.L, ac.i, d) < 8) continue; const [a, b] = [[1, 0], [0, 1], [-1, 0], [0, -1]][d]; let sx = ac.x - b * 15, sy = ac.y + a * 15; if (!A.botWalkable(A.ED.L, sx, sy)) { sx = ac.x + b * 15; sy = ac.y - a * 15; } if (!A.botWalkable(A.ED.L, sx, sy)) continue;
    own().dodges = his(H).dodges = 2; await put(sx, sy); await watch(sx, sy); await tap(); await wait(() => own().act && own().act.name === 'HNB_ride' && ac.v > 150, 2); if (!own().act || own().act.name !== 'HNB_ride') continue; await tap('Space'); const at = own().act && own().act.name; await wait(() => !own().act, 3); await run(1.2); await watch(own().x, own().y); await run(1.5); spots.push([at, Math.round(Math.hypot(own().x - his(H).x, own().y - his(H).y)), Math.round(Math.hypot(own().x - his(B).x, own().y - his(B).y)), A.botWalkable(A.ED.L, own().x, own().y) && H.botWalkable(H.ED.L, his(H).x, his(H).y), !hc.rider && !ac.rider]); }
  check(spots.length > 1 && spots.every(q => q[0] === 'HNB_leap' && q[1] < 14 && q[2] < 14 && q[3] && q[4]), 'a guest who leaps off is where he is on all three, on open floor, and the cart is nobody\'s', spots); note(`${spots.length} leaps by a guest, ${Math.max(...spots.map(q => q[1]))} units apart at the most`);
}
await go(3); await go(8);
{   // (and once round it, nothing pressed: the cart brakes at its station, and he steps down there, by his own copy and by the host's hero of him alike)
  const [hc, ac, bc] = all.map(X => D(X).carts()[0]), i0 = ac.i, d = D(A).railWays(A.ED.L, i0, null)[0], [a, b] = [[1, 0], [0, 1], [-1, 0], [0, -1]][d]; let sx = ac.x - b * 15, sy = ac.y + a * 15; if (!A.botWalkable(A.ED.L, sx, sy)) { sx = ac.x + b * 15; sy = ac.y - a * 15; } await put(sx, sy); await watch(sx, sy); await tap(); await wait(() => own().act && own().act.name === 'HNB_ride', 2); const on = !!own().act; await wait(() => !own().act || own().act.name !== 'HNB_ride', 20); const out = own().act && own().act.name; await run(.7); const hot = [hc, ac, bc].map(c => c.hot > 0); await run(1);
  check(on && out === 'HNB_steps' && [hc, ac, bc].every(c => c.i === i0 && !c.rider) && near([hc, ac, bc].map(c => [c.x, c.y]), 6) && hot.every(Boolean) && near([own(), his(H), his(B)].map(h => [h.x, h.y]), 14) && all.every(X => { const h = X === A ? own() : his(X); return X.ED.L.map.floorAt(h.x, h.y) === 'boards'; }), 'once round the ring a guest\'s cart stands at its station again on all three, its brakes hot, and he on the platform', [on, out, [hc, ac, bc].map(c => [c.i === i0, c.x | 0, c.y | 0, !!c.rider]), hot, [own(), his(H), his(B)].map(h => [h.x | 0, h.y | 0])]);
}

// ---------- a guest round a chain, and a guest at a ring ----------
await go(5);
{
  const [hc, ac, bc] = all.map(X => D(X).chains()[0]); await put(ac.x + 15, ac.y); const f = still(H.spawnMonster('husk', hc.x, hc.y - 30, { instant: true })); f.hp = f.maxHp = 1e4; await run(.2); await tap(); await run(.1); const quick = own().act && own().act.name; await wait(() => bc.hung === his(B), 1); const seen = bc.hung === his(B); await wait(() => own().act && own().act.name === 'HNB_leap', 3); await run(2);
  check(quick === 'HNB_whirl' && seen && f.hp < f.maxHp && !hc.rider && !own().act && near([own(), his(H), his(B)].map(h => [h.x, h.y]), 12), 'a guest swings round a chain: at once on his own copy, seen on it by the third, the host\'s foe struck, all of one mind where he lands', [quick, seen, f.hp / f.maxHp, [own(), his(H), his(B)].map(h => [h.x | 0, h.y | 0])]);
  const cs = all.map(X => D(X).cages()[0]), g = still(H.spawnMonster('husk', cs[0].x, cs[0].y, { instant: true })); g.hp = g.maxHp = 1e4; await run(.3); cs[0].ring.onHit({ src: his(H), amount: 3, tags: ['melee'], kb: 30 }); await run(1.2); const in1 = [A, B].map(X => { const q = X.net.W.get('foe', g.NET_id); return q && q.act && q.act.name; }); check(cs.every(c => c.st === 2 && !c.z) && in1.every(n => n === 'caged') && g.hp < g.maxHp, 'a cage struck by a guest is down on every copy, and who is under it is shut in on all of them', [cs.map(c => c.st), in1]); await run(3); check(cs.every(c => c.st === 3 && !c.solid) && !g.act, 'and comes apart on all of them', cs.map(c => c.st));
}
const errs = R.cells.flatMap(c => R.errors(c)); check(!errs.length, 'no copy met an error', errs.slice(0, 3)); note(`${(R.C.T / 1000).toFixed(0)} s of a round of three`); done();
