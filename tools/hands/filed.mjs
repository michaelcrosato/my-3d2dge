// What a depth holds, in a shared world (src/emberdeep/17-hands.js, 5; 98-net.js): a part that files its own things, maker,
// ally and word (sample.js), played by three copies of the page in 52in1's own round over a poor network (150 +- 50 ms, one
// frame in twenty lost: tools/hub-page.mjs). A player's own copy begins what he presses at once, the host's hero of him does
// it, the third copy sees it: a tap, a hold that is let go, one held whole that opens a gate on every copy, a tap or a hold
// told apart alike, a floor that falls, a friend raised, a blow in the middle, one the host refuses, an ally's own record.
import { pageRound } from '../hub-page.mjs';
import { withPart, check, note, done } from './lib.mjs';

const R = await pageRound({ file: withPart(), n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const [HC, AC, BC] = R.cells, H = HC.copy.ed(), A = AC.copy.ed(), B = BC.copy.ed(), all = [H, A, B], S = c => c.copy.page.window.__sample, me = A.HUB.me, own = A.ED.heroes[0], his = X => X.ED.heroes.find(h => h.pid === me);
const wait = async (test, s = 4) => R.until(test, s * 1000, 10), run = s => R.C.advance(s * 1000), key = (c, down, code = 'KeyE') => { c.copy.sync(); c.copy.page.key(down ? 'keydown' : 'keyup', code); }, use = (X, k, i = 0) => X.ED.L.things.filter(t => t.kind === k)[i].use;
const errors = () => R.cells.flatMap(c => R.errors(c)), quiet = () => { for (const X of all) for (const h of X.ED.heroes) { h.inv = 9; } H.ED.foes.length = 0; for (const t of H.ED.L.things) if (t.kind === 'keg') t.dead = true; };   // (nobody else in it, and no kegs)
/** the hero of player p put at (x, y) on the host's copy and his own at once, and time for the two to settle */
const put = async (p, x, y) => { const X = all.find(q => q.HUB.me === p), h = H.ED.heroes.find(q => q.pid === p); for (const q of [h, X.ED.heroes[0]]) { q.x = x; q.y = y; q.vx = q.vy = 0; } await run(.8); };
await run(1.5); quiet();
check(new Set(all.map(X => X.net.X.place.print)).size === 1 && all.every(X => X.ED.L.HND.uses.length === 4), 'every copy built the same place, with what the part puts into it', all.map(X => [X.net.X.place.print, X.ED.L.HND && X.ED.L.HND.uses.length]));

// ---------- a tap ----------
const lid = X => use(X, 'SMP_lid').thing; await put(me, lid(A).x + 14, lid(A).y); const line = A.UI.prompt, purse = () => all.map(X => his(X).gold), gold0 = purse(), b0 = R.cells.map(c => S(c).SMP.bursts);
key(AC, true); const mine = await wait(() => lid(A).open, 1), early = lid(H).open; key(AC, false); const theirs = await wait(() => lid(H).open && lid(B).open, 2); await run(.6);
check(/Open it/.test(line || '') && mine && !early && theirs, 'a lid tapped is open on his own copy before the host has heard of it, then on the host\'s and the third', [line, mine, early, theirs]);
await run(1.4); check(purse().every((n, k) => n === gold0[k] + 7) && R.cells.every((c, k) => S(c).SMP.bursts === b0[k] + 1), 'the coin in it is his once; the burst is seen once on every copy', [gold0, purse(), R.cells.map((c, k) => S(c).SMP.bursts - b0[k])]);

// ---------- a hold ----------
const wheel = X => use(X, 'SMP_wheel'), kneels = X => { const h = his(X); return !!(h.rigState && h.rigState.pose === 'kneel'); }; await put(me, wheel(A).thing.x, wheel(A).thing.y + 12); key(AC, true); await run(1); const at = all.map(X => wheel(X).k), who = all.map(X => wheel(X).who && wheel(X).who.pid === me), pose = all.map(kneels);
check(at.every(k => k > .15 && k < .55) && at[0] < at[1] + .02 && at[1] - at[2] < .35 && who.every(Boolean) && pose.every(Boolean), 'held, all three have him at it on his knees, and how far he has come', [at, who, pose]);
key(AC, false); await run(.35); const kept = all.map(X => wheel(X).at); await run(3.2); const sunk = all.map(X => wheel(X).at); check(kept.every(v => v > .1) && sunk.every(v => v === 0) && all.every(X => !his(X).act), 'let go, what he had stays on it a moment and sinks back on all of them', [kept, sunk]);
const [cx, cy] = wheel(H).thing.gate[0], gate = () => all.map(X => X.ED.L.map.cell(cx, cy)); const shut = gate(); key(AC, true); const up = await wait(() => all.every(X => wheel(X).thing.up), 4); key(AC, false); check(shut.every(c => c === 3) && up && gate().every(c => c === 0), 'held whole, the gate is open on every copy, its floor too', [shut, gate()]);

// ---------- a tap or a hold, each time alike ----------
const both = X => use(X, 'SMP_lid', 1).thing, count = X => [both(X).taps || 0, both(X).holds || 0]; await put(me, both(A).x + 14, both(A).y); let taps = 0, holds = 0;
for (let k = 0; k < 10; k++) { const long = k % 3 === 1; key(AC, true); await run(long ? .9 : .05 + .012 * k); key(AC, false); await run(.7); if (long) holds++; else taps++; }
check(JSON.stringify(count(H)) === JSON.stringify([taps, holds]) && JSON.stringify(count(B)) === JSON.stringify([taps, holds]), 'ten presses of one that is both: the host does each as his own copy did', [count(H), count(A), count(B), [taps, holds]]);

// ---------- one the host refuses, a word of the part's own ----------
lid(H).open = false; lid(H).shut = true; await run(1); for (const X of [A, B]) lid(X).open = false; const spent = use(A, 'SMP_lid'), press0 = spent.press; spent.press = (h, u) => { press0(h, u); u.dead = true; }; await put(me, lid(A).x + 14, lid(A).y); key(AC, true); const hope = await wait(() => lid(A).open, 1); key(AC, false); await run(1.6);
check(hope && !lid(A).open && !lid(H).open && !spent.dead && A.ED.L.HND.uses.includes(spent), 'one the host refuses is undone on his copy, and there to be used again', [hope, lid(A).open, lid(H).open, spent.dead]);
S(AC).say('SMP_hop', own, 0, ['yes', 3]); await run(.6); S(AC).say('SMP_hop', own, 0, ['no']); await run(1.2); check(JSON.stringify(S(HC).SMP.hops) === JSON.stringify([[me, 'yes', 3]]) && JSON.stringify(S(AC).SMP.missed) === JSON.stringify([me, 'no', null]), 'a word of the part\'s own reaches the host once, and is told back where it could not be', [S(HC).SMP.hops, S(AC).SMP.missed]);

// ---------- a floor that falls, an ally ----------
const planks = X => use(X, 'SMP_planks').thing, row = planks(H).row, floors = () => all.map(X => row.map(([a, b]) => X.ED.L.map.floorTags[b * X.ED.L.map.w + a]).join()); const span = floors(); await put(me, planks(A).x - 10, planks(A).y); key(AC, true); await run(.1); key(AC, false); await wait(() => floors().every(f => f === 'pit,pit'), 3);
check(span.every(f => f === 'span,span') && floors().every(f => f === 'pit,pit') && all.every(X => planks(X).gone === 2), 'the planks he kicks go one by one, and the floor with them on every copy', [span, floors()]);
S(HC).dog(H.ED.heroes[0], lid(H).x + 30, lid(H).y); await run(1); const dogs = all.map(X => X.ED.allies.filter(a => a.kind === 'SMP_dog')); check(dogs.every(d => d.length === 1) && dogs[2][0].tail > .2, 'an ally of the part\'s is on every copy, with its own record', dogs.map(d => d.map(a => a.tail))); 
/** a use put on the same body on each copy (body(X)), pressed by the player (there: he stands by it already): how often each copy's press ran; a second one there, its own id and the higher rank, takes the press */
const bodies = async (body, two, there) => {
  const n = [0, 0, 0], other = [0, 0, 0], q = body(H); if (!all.every(body)) return 'not on every copy'; if (!there) await put(me, q.x + (q.r || 5) + 9, q.y);
  const U = all.flatMap((X, i) => [X.hands.addUse(X.ED.L, { of: body(X), text: 'Pat it', verb: 'Pat', press() { n[i]++; } })].concat(two ? [X.hands.addUse(X.ED.L, { of: body(X), id: 'five', rank: 1, text: 'Clap', verb: 'Clap', press() { other[i]++; } })] : []));
  await run(.1); key(AC, true); await run(.1); key(AC, false); await run(.9); for (const u of U) u.dead = true; await run(.1); return (two ? other.concat(n) : n).join('');
};
await put(me, lid(H).x - 40, lid(H).y); his(H).inv = own.inv = 9; const husk = H.spawnMonster('husk', lid(H).x - 26, lid(H).y, { instant: true }); await wait(() => all.every(X => X.ED.foes.length === 1), 2); H.dealDamage(husk, { src: H.ED.heroes[0], team: 'hero', amount: 1e5, var: 0, crit: false, el: 'phys', kb: 0 }); await wait(() => all.every(X => X.ED.corpses.length === 1), 2);
const pat = [await bodies(X => X.ED.corpses.find(m => m.kind === 'husk'), false, true), await bodies(X => X.ED.allies.find(a => a.kind === 'SMP_dog')), await bodies(X => X.ED.heroes.find(h => h.pid === B.HUB.me) || X.party.all.find(h => h.pid === B.HUB.me), true)];
check(pat[0] === '110' && pat[1] === '110' && pat[2] === '110000', 'a use on one who lies dead, on an ally and on a friend (the one meant of his two): his own copy and the host do it, once', pat);
dogs[0][0].alive = false; H.ED.allies.length = 0; await run(.6); check(B.ED.allies.length === 0 && S(BC).SMP.wags === -1, 'and gone on every copy');

// ---------- a friend raised, and a blow in the middle (he rises by himself three seconds after his fall: 98-hub.js) ----------
const down = B.HUB.me, fallen = X => X.ED.heroes.find(h => h.pid === down); for (const X of all) X.TUNE.coopRaise = 1; await put(down, lid(A).x + 30, lid(A).y + 30); await put(me, fallen(H).x + 10, fallen(H).y);
const hd = fallen(H), hh = his(H); let by = null; H.BUS.on('heroRaise', e => { by = e.h === hd && e.by === hh; }); hd.inv = 0; H.party.kill(H.ED.heroes.indexOf(hd)); await wait(() => fallen(A).dead && fallen(B).dead, 1); await run(.1); const said = A.UI.prompt; let begun = 0, was = null; AC.after = () => { const a = own.act; if (a && a !== was && a.atUse) begun++; was = a; };
key(AC, true); await run(.6); const ks = all.map(X => { const q = his(X); return q.act && q.act.atUse ? +q.act.k.toFixed(2) : -1; }), once = begun; hh.react({ src: { x: hh.x + 14, y: hh.y, team: 'foe' }, kb: 10, dmg: 0, amount: 0 }); const cut = !hh.act, back = await wait(() => hh.act && hh.act.atUse, .8), lies = hd.dead;
const rose = await wait(() => all.every(X => !fallen(X).dead), 2); key(AC, false); await run(.6); AC.after = null;
check(/Raise/.test(said || '') && ks.every(k => k > .05 && k < .7) && once === 1, 'his raise of a friend goes on without a break on his own copy too, and all see how far it is', [said, ks, once]);
check(cut && back && lies && rose && by && begun === 2, 'a blow the host deals him breaks it, it starts over with the key still down, and the friend is up on every copy', [cut, back, lies, rose, by, begun]);
const E = errors(); check(!E.length, 'no copy has an error', E.slice(0, 3)); note(`${H.HUB.now.toFixed(0)} s of play`); done();
