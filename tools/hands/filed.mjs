// What a depth holds, in a shared world (src/emberdeep/17-hands.js, 5; 98-net.js): a part that files its own things, maker,
// ally and word (sample.js), played by three copies of the page in 52in1's own round over a poor network (150 +- 50 ms, one
// frame in twenty lost: tools/hub-page.mjs). A player's own copy begins what he presses at once, the host's hero of him does
// it, the third copy sees it: a tap, a hold that is let go, one held whole that opens a gate on every copy, a tap or a hold
// told apart alike, a floor that falls, a friend raised, a blow in the middle, one the host refuses, an ally's own record;
// a use that is spent is gone everywhere, and there again for him whose press the host never heard or did not take; and of
// two who press at the same moment the first has it, alone.
import { pageRound } from '../hub-page.mjs';
import { withPart, check, note, done } from './lib.mjs';

const R = await pageRound({ file: withPart(), n: 3, hz: 60, seed: 5, search: '&hubgoal=99', scenario: 'standard' }); await R.start();
const [HC, AC, BC] = R.cells, H = HC.copy.ed(), A = AC.copy.ed(), B = BC.copy.ed(), all = [H, A, B], S = c => c.copy.page.window.__sample, me = A.HUB.me, own = A.ED.heroes[0], his = X => X.ED.heroes.find(h => h.pid === me);
const wait = async (test, s = 4) => R.until(test, s * 1000, 10), run = s => R.C.advance(s * 1000), key = (c, down, code = 'KeyE') => { c.copy.sync(); c.copy.page.key(down ? 'keydown' : 'keyup', code); }, use = (X, k, i = 0) => X.ED.L.things.filter(t => t.kind === k)[i].use;
const errors = () => R.cells.flatMap(c => R.errors(c)), quiet = () => { for (const X of all) for (const h of X.ED.heroes) { h.inv = 9; } H.ED.foes.length = 0; for (const t of H.ED.L.things) if (t.kind === 'keg') t.dead = true; };   // (nobody else in it, and no kegs)
/** the hero of player p put at (x, y) on the host's copy and his own at once, and time for the two to settle */
const put = async (p, x, y) => { const X = all.find(q => q.HUB.me === p), h = H.ED.heroes.find(q => q.pid === p); for (const q of [h, X.ED.heroes[0]]) { q.x = x; q.y = y; q.vx = q.vy = 0; } await run(.8); };
/** the uses the sample part put there, five (beside them stand the depth's own: a chest's, a fire's, a chain's) */
const its = X => X.ED.L.HND.uses.filter(u => u.thing ? /^SMP_/.test(u.thing.kind) : u.id !== 'HK_save');
await run(1.5); quiet();
// The spring stands alone. A rescue travels with a player. Count the two sorts separately, even on copies that put their own player first.
const rescues = X => X.ED.L.HND.uses.filter(u => u.id === 'HK_save');
check(all.every(X => rescues(X).length === 3 && X.ED.heroes.every(h => rescues(X).some(u => u.of === h))),
  'each copy also assigns exactly one rescue to each of the three players', all.map(X => rescues(X).map(u => u.of?.pid)));
check(new Set(all.map(X => X.net.X.place.print)).size === 1 && all.every(X => its(X).length === 5), 'every copy built the same place, with what the part puts into it', all.map(X => [X.net.X.place.print, X.ED.L.HND && its(X).length]));

// ---------- a tap ----------
const lid = X => use(X, 'SMP_lid').thing; await put(me, lid(A).x + 14, lid(A).y); const line = A.UI.prompt, purse = () => all.map(X => his(X).gold), gold0 = purse(), b0 = R.cells.map(c => S(c).SMP.bursts);
key(AC, true); const mine = await wait(() => lid(A).open, 1), early = lid(H).open; key(AC, false); const theirs = await wait(() => lid(H).open && lid(B).open, 2); await run(.6);
check(/Open it/.test(line || '') && mine && !early && theirs, 'a lid tapped is open on his own copy before the host has heard of it, then on the host\'s and the third', [line, mine, early, theirs]);
await run(1.4); check(purse().every((n, k) => n === gold0[k] + 7) && R.cells.every((c, k) => S(c).SMP.bursts === b0[k] + 1), 'the coin in it is his once; the burst is seen once on every copy', [gold0, purse(), R.cells.map((c, k) => S(c).SMP.bursts - b0[k])]);
const bid = B.HUB.me, left = X => [its(X).length, its(X).includes(lid(X).use)].join(); await put(me, lid(A).x + 60, lid(A).y); await put(bid, lid(B).x - 14, lid(B).y); const his2 = [B.UI.prompt, B.UI.promptVerb]; check(!his2[0] && !his2[1] && all.every(X => left(X) === '4,false'), 'with nothing more to do at it (u.dead) its use is gone on every copy: a friend beside it is offered nothing', [his2, all.map(left)]);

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
const springs = all.map(X => X.hands.uses().find(u => u.text === 'Drink')), there = X => X.hands.uses().includes(springs[all.indexOf(X)]), drunk = () => R.cells.map(c => S(c).SMP.drinks).join(), at5 = springs[1]; S(HC).SMP.dry = true;
await put(me, at5.x + 14, at5.y); const thirst = A.UI.prompt; key(AC, true); await run(.1); key(AC, false); const hope = !there(A) && drunk() === '0,1,0'; await run(1.6); check(/Drink/.test(thirst || '') && hope && all.every(there) && drunk() === '0,1,0' && /Drink/.test(A.UI.prompt || ''), 'one the host refuses is undone on his copy: spent by his press, it is there to be used again', [thirst, hope, all.map(there), drunk(), A.UI.prompt]);
const forced = all.map((X, k) => X.hands.addUse(X.ED.L, { thing: both(X), id: 'force', rank: 5, text: 'Force it', verb: 'Force', can: () => k > 0, press(h, u) { both(X).open = true; u.dead = true; } })), crate = () => all.map(X => both(X).open ? 1 : 0).join('');
await put(me, both(A).x + 14, both(A).y); key(AC, true); await run(.1); key(AC, false); const sprung = [crate(), forced[1].dead]; await run(1.6); check(sprung.join() === '010,true' && crate() === '000' && !forced[1].dead && A.hands.uses().includes(forced[1]), 'and so is what it did to a thing, and a use that was added in play', [sprung, crate(), forced[1].dead]); for (const u of forced) u.dead = true; await put(me, at5.x + 14, at5.y);
S(HC).SMP.dry = false; const send0 = AC.end.send; AC.end.send = () => {}; key(AC, true); await run(.1); key(AC, false); await run(.5); AC.end.send = send0; const alone = !there(A); await run(1.6); check(alone && all.every(there) && drunk() === '0,2,0', 'one the host never heard of (half a second of his words lost) is there again too', [alone, all.map(there), drunk()]);
key(AC, true); await run(.1); key(AC, false); await run(1.2); check(drunk() === '1,3,0' && !all.some(there), 'done there, a place alone is gone on every copy', [drunk(), all.map(there)]);
S(AC).say('SMP_hop', own, 0, ['yes', 3]); await run(.6); S(AC).say('SMP_hop', own, 0, ['no']); await run(1.2); check(JSON.stringify(S(HC).SMP.hops) === JSON.stringify([[me, 'yes', 3]]) && JSON.stringify(S(AC).SMP.missed) === JSON.stringify([me, 'no', null]), 'a word of the part\'s own reaches the host once, and is told back where it could not be', [S(HC).SMP.hops, S(AC).SMP.missed]);

// ---------- two at the same moment ----------
const twice = {}; for (const [how, secs] of [['tapped', .05], ['held', 1]]) for (const gap of [0, .12]) {   // (one that opens but once, by a tap or a hold, on the lid that is both: added on every copy, its own id and the higher rank)
  const O = all.map(X => { const s = { open: false, n: 0 }, opens = () => { s.open = true; s.n++; }; s.u = X.hands.addUse(X.ED.L, { thing: both(X), id: 'once' + how + (gap ? 'b' : 'a'), rank: 5, text: 'Break it', verb: 'Break', can: () => !s.open, press: opens, hold: { secs: .5, done: opens } }); return s; });
  await put(bid, both(B).x - 14, both(B).y); await put(me, both(A).x + 14, both(A).y); const offered = [A, B].every(X => /Break/.test(X.UI.prompt || ''));
  key(AC, true); if (gap) await run(Math.min(gap, secs)); if (gap > secs) { key(AC, false); await run(gap - secs); } key(BC, true); await run(secs); key(AC, false); key(BC, false); await run(1.6); twice[how + ', ' + gap] = offered ? O[0].n : 'not offered to both'; for (const s of O) s.u.dead = true; await run(.2);
}
check(Object.values(twice).every(n => n === 1), 'two devices press at the same moment, or a tenth of a second apart: the host opens it once', twice);

// ---------- a floor that falls, an ally ----------
const planks = X => use(X, 'SMP_planks').thing, row = planks(H).row, floors = () => all.map(X => row.map(([a, b]) => X.ED.L.map.floorTags[b * X.ED.L.map.w + a]).join()); const span = floors(); await put(me, planks(A).x - 10, planks(A).y); key(AC, true); await run(.1); key(AC, false); await wait(() => floors().every(f => f === 'pit,pit'), 3);
check(span.every(f => f === 'span,span') && floors().every(f => f === 'pit,pit') && all.every(X => planks(X).gone === 2), 'the planks he kicks go one by one, and the floor with them on every copy', [span, floors()]);
S(HC).dog(H.ED.heroes[0], lid(H).x + 30, lid(H).y); await run(1); const dogs = all.map(X => X.ED.allies.filter(a => a.kind === 'SMP_dog')); check(dogs.every(d => d.length === 1) && dogs[2][0].tail > .2, 'an ally of the part\'s is on every copy, with its own record', dogs.map(d => d.map(a => a.tail))); 
/** a use put on the same body on each copy (body(X)), good for one press, pressed by the player (there: he stands by it already): how often each copy's press ran, and whether it is gone from every copy then
 *  while another of the same name, added after, stays; a second one there, its own id and the higher rank, takes the press */
const bodies = async (body, two, there, brief) => {   // (brief: one who lies slain is gone in a second and a half)
  const n = [0, 0, 0], other = [0, 0, 0], q = body(H); if (!all.every(body)) return 'not on every copy'; if (!there) await put(me, q.x + (q.r || 5) + 9, q.y);
  const U = all.flatMap((X, i) => [X.hands.addUse(X.ED.L, { of: body(X), text: 'Pat it', verb: 'Pat', press(h, u) { n[i]++; u.dead = true; } })].concat(two ? [X.hands.addUse(X.ED.L, { of: body(X), id: 'five', rank: 1, text: 'Clap', verb: 'Clap', press(h, u) { other[i]++; u.dead = true; } })] : []));
  const spent = two ? U.filter((u, i) => i % 2) : U, still = l => l.map(u => all.some(X => X.hands.uses().includes(u)) ? 1 : 0).join('');
  await run(.1); key(AC, true); await run(.1); key(AC, false); await run(brief ? .55 : .8); const gone = still(spent); if (two) for (const u of U) u.dead = true;
  const next = all.map(X => X.hands.addUse(X.ED.L, { of: body(X), text: 'Again', press() {} })); await run(brief ? .2 : 1); const stay = still(next); for (const u of next) u.dead = true; await run(.1); return `${(two ? other.concat(n) : n).join('')}, left ${gone}, the next ${stay}`;
};
await put(me, lid(H).x - 40, lid(H).y); his(H).inv = own.inv = 9; const husk = H.spawnMonster('husk', lid(H).x - 26, lid(H).y, { instant: true }); await wait(() => all.every(X => X.ED.foes.length === 1), 2); H.dealDamage(husk, { src: H.ED.heroes[0], team: 'hero', amount: 1e5, var: 0, crit: false, el: 'phys', kb: 0 }); await wait(() => all.every(X => X.ED.corpses.length === 1), 2);
const pat = [await bodies(X => X.ED.corpses.find(m => m.kind === 'husk'), false, true, true), await bodies(X => X.ED.allies.find(a => a.kind === 'SMP_dog')), await bodies(X => X.ED.heroes.find(h => h.pid === B.HUB.me) || X.party.all.find(h => h.pid === B.HUB.me), true)];
check(pat[0].startsWith('110,') && pat[1].startsWith('110,') && pat[2].startsWith('110000,'), 'a use on one who lies dead, on an ally and on a friend (the one meant of his two): his own copy and the host do it, once', pat);
check(pat.every(p => p.endsWith(', left 000, the next 111')), 'spent (u.dead), it is gone from the third copy too, though it was added in play; a new one of its name is not', pat);
const lapsed = H.hands.addUse(H.ED.L, { thing: both(H), id: 'late', text: 'Late', press() {} }); lapsed.dead = true; await run(.6); const tardy = B.hands.addUse(B.ED.L, { thing: both(B), id: 'late', text: 'Late', press() {} }); await run(1); check(!B.hands.uses().includes(tardy), 'one a copy hears of only after the host has spent it goes there too', B.hands.uses().map(u => u.id));
dogs[0][0].alive = false; H.ED.allies.length = 0; await run(.6); check(B.ED.allies.length === 0 && S(BC).SMP.wags === -1, 'and gone on every copy');

// ---------- a friend raised, and a blow in the middle (he rises by himself three seconds after his fall: 98-hub.js) ----------
const down = B.HUB.me, fallen = X => X.ED.heroes.find(h => h.pid === down); for (const X of all) X.TUNE.coopRaise = 1 / X.TUNE.coopPull; await put(down, lid(A).x + 30, lid(A).y + 30); await put(me, fallen(H).x + 10, fallen(H).y);
const hd = fallen(H), hh = his(H); let by = null; H.BUS.on('heroRaise', e => { by = e.h === hd && e.by === hh; }); hd.inv = 0; H.party.kill(H.ED.heroes.indexOf(hd)); await wait(() => fallen(A).dead && fallen(B).dead, 1); await run(.1); const said = A.UI.prompt; let begun = 0, was = null; AC.after = () => { const a = own.act; if (a && a !== was && a.atUse) begun++; was = a; };
key(AC, true); await run(.6); const ks = all.map(X => { const q = his(X); return q.act && q.act.atUse ? +q.act.k.toFixed(2) : -1; }), once = begun; hh.react({ src: { x: hh.x + 14, y: hh.y, team: 'foe' }, kb: 10, dmg: 0, amount: 0 }); const cut = !hh.act, back = await wait(() => hh.act && hh.act.atUse, .8), lies = hd.dead;
const rose = await wait(() => all.every(X => !fallen(X).dead), 2); key(AC, false); await run(.6); AC.after = null;
check(/Raise/.test(said || '') && ks.every(k => k > .05 && k < .7) && once === 1, 'his raise of a friend goes on without a break on his own copy too, and all see how far it is', [said, ks, once]);
check(cut && back && lies && rose && by && begun === 2, 'a blow the host deals him breaks it, it starts over with the key still down, and the friend is up on every copy', [cut, back, lies, rose, by, begun]);
const E = errors(); check(!E.length, 'no copy has an error', E.slice(0, 3)); note(`${H.HUB.now.toFixed(0)} s of play`); done();
