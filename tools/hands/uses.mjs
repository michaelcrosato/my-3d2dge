// A use of the depth's (src/emberdeep/17-hands.js, 2): who is offered which, when, and what a press does. Within reach and
// not through a wall; one at a time, the nearest or the higher rank, kept while no other is clearly nearer; in its place
// among all that asks for the button (a fallen friend unless he points at a foe, what he holds, an item, a keg, then these); no lid
// in a fight; nothing for a moment after a foe has slipped away; each hero his own, and of two who press at once the first
// alone; nothing opened that has gone before the beat is over; none for the autopilot but in a show; in the Proving Grounds
// and the town too; none with the moves off.
import { game, player, tap, check, done } from './lib.mjs';

const G = await game({ depth: 1, heroes: 2 }), { X, ED } = G, [h, q] = G.hs, H = X.hands, says = u => X.party.promptOf(u) || '', at = u => H.useOf(u);
const [x, y] = G.open(5); let n = 0; const far = () => G.put(q, x, y + 100); far();
const chest = (dx, dy, o = {}) => { const t = H.addThing(G.L, { kind: 'tst', x: x + dx, y: y + dy, r: 5, solid: false, hittable: false, update() {}, draw() {} }); return H.addUse(G.L, Object.assign({ thing: t, text: 'Open it', verb: 'Open', press() { n++; } }, o)); };
const none = () => { G.L.HND.uses.length = 0; G.L.things.length = 0; ED.drops.length = 0; }, stand = async (dx = 0, dy = 0, k = 2) => { G.put(h, x + dx, y + dy, 0); await G.step(k); };

// ---------- one use ----------
const u = chest(0, 0); await stand(26); const out = [says(h), at(h)]; await tap(G, h); await stand(18); const near = [says(h), X.UI.promptVerb, at(h) === u]; await tap(G, h); const once = n; await G.step(30);
check(!out[0] && !out[1] && near[0] === '{key:interact} Open it' && near[1] === 'Open' && near[2], 'by it he reads its line and the touch button its word; further off nothing', [out, near]);
check(once === 1 && n === 1, 'a press works it, once; one made out of reach nothing', [once, n]);
const wall = [Math.floor((x + 16) / 16), Math.floor(y / 16)], c0 = G.L.map.cell(...wall); u.r = 30; await stand(38); const clear = says(h); G.L.map.set(...wall, 1); await stand(38); const shut = says(h); u.sight = false; await stand(38); const thin = says(h); delete u.sight; u.r = undefined; G.L.map.set(...wall, c0);
check(!!clear && !shut && !!thin, 'not through a wall, but where the wall is part of it (sight: false)', [clear, shut, thin]);
u.can = () => false; await stand(12); check(!says(h), 'none where it says he may not'); u.can = undefined; u.thing.dead = true; await G.step(2); check(!says(h) && !H.uses().includes(u) && u.dead, 'gone with its thing');

// ---------- several ----------
none(); const a = chest(-20, 0, { text: 'A' }), b = chest(20, 0, { text: 'B' }); let turns = 0, was = null; await stand(-14); for (let k = 0; k <= 56; k++) { G.put(h, x - 14 + k / 2, y); await G.step(1); if (at(h) !== was) { turns++; was = at(h); } }
check(turns === 2 && was === b, 'walking from one to the next he is offered the one, then the other', turns);
G.put(h, x, y); await G.step(1); was = at(h); turns = 0; for (let k = 0; k < 60; k++) { G.put(h, x + (k & 1 ? 2.5 : -2.5), y); await G.step(1); if (at(h) !== was) { turns++; was = at(h); } } check(turns === 0 && !!was, 'between two of them it does not flicker', turns);
a.rank = 1; a.thing.x = x - 12; b.thing.x = x + 12; await stand(2); check(at(h) === a, 'the higher rank comes before the nearer', says(h));

// ---------- the order of all that asks for the button ----------
none(); const m = G.foe('husk', x + 14, y); m.reelT = X.game.time + 9; m.ai.aware = false; await stand();
const lid = chest(0, 8, { text: 'lid' }), up = chest(0, -8, { text: 'climb', foe: true }), mine = chest(6, 6, { text: 'mine' }); mine.by = h;
X.party.kill(1); G.put(q, x - 8, y); q.dead = true; q.alive = false; const keg = G.thing('keg', x, y + 12), item = { kind: 'item', item: X.makeItem({ slot: 'helm', ilvl: 3 }), x, y: y - 3, z: 0, vx: 0, vy: 0, vz: 0, t: 1, rest: true, bounces: 0, noAuto: true }; ED.drops.push(item);
const order = [], go = [() => { X.reviveHero(q); far(); }, () => { m.alive = false; }, () => { up.dead = true; }, () => { mine.dead = true; }, () => { ED.drops.length = 0; }, () => { keg.dead = true; }, () => { lid.dead = true; }];
for (const f of go) { G.put(h, x, y, 0); await G.step(1); order.push(says(h).replace('{key:interact} ', '').replace(/ .*/, '')); f(); await G.step(60); } order.push(says(h));
check(JSON.stringify(order) === JSON.stringify(['Raise', 'Execute', 'climb', 'mine', 'Pick', 'Lift', 'lid', '']), 'first a fallen friend, then a foe to be had, what he holds, an item, a keg, and then the rest', order);
none(); far(); const mid = G.thing('keg', x + 9, y); await stand(); await tap(G, h); await G.step(70); const up2 = [says(h), !!h.act && h.act.holds === mid]; X.party.kill(1); G.put(q, x - 8, y); q.dead = true; q.alive = false; await G.step(1); const fell = says(h); let kneels = false;
await tap(G, h, 'interact', 115, i => { if (i === 19) kneels = !!h.act?.atUse?.raise && !mid.heldBy && !mid.dead && mid.solid; });
check(/Throw/.test(up2[0]) && up2[1] && /Raise/.test(fell) && kneels && !q.dead && mid.solid, 'with a keg in his hands as well, he sets it down, steps clear of it and finishes the raise', [up2, fell, kneels, q.dead]);
X.reviveHero(q); far(); await G.step(10);

// A kneeling foe used to take the press meant for the friend at his feet, even with the button held all the way.
{
  const J = await game({ heroes: 2, draw: 0 }), [by, down] = J.hs, [x, y] = J.open(), line = () => J.X.party.promptOf(by) || '';
  for (const d of [20, 38]) {
    J.clear(); J.put(by, x, y, 0); J.put(down, x - 12, y); J.X.party.kill(1); J.put(down, x - 12, y);
    const foe = J.foe('husk', x + d, y); foe.reelT = J.X.game.time + 9; await J.step(); const offered = line();
    J.hold(by, 'interact'); await J.step(); const act = by.act?.name; await J.step(110); J.hold(by, 'interact', false);
    check(/Raise/.test(offered) && act === 'PTY_raise' && !down.dead && foe.alive && !foe.exeBy, 'a friend 12 off, a husk ' + d + ' off, holding use raises the friend', [offered, act, !!down.dead]);
    J.X.reviveHero(down); J.hand(by); await J.step(50);
  }
  for (const aim of ['stick', 'cursor']) {
    J.clear(); J.put(by, x, y, 0); J.put(down, x - 12, y); J.X.party.kill(1); J.put(down, x - 12, y); const foe = J.foe('husk', x + 38, y), nearer = J.foe('husk', x + 18, y + 6); foe.reelT = nearer.reelT = J.X.game.time + 9;
    if (aim === 'stick') J.push(by, 1, 0); else by.bot.input.aimAt = [foe.x, foe.y]; await J.step(); const choice = by.exeCur?.m === foe;
    await tap(J, by, 'interact', 35); check(choice && by.act?.holds === foe && !nearer.exeBy && down.dead, 'point at the farther foe with the ' + aim + ' and that is the one taken', [choice, by.act?.name, !!down.dead]);
    J.X.reviveHero(down); J.hand(by); await J.step(160);
  }
  J.clear(); J.put(by, x, y); J.put(down, x + 60, y); const gone = J.foe('husk', x + 20, y); gone.reelT = J.X.game.time + 2; await J.step(2); const had = line(); gone.x += 90;
  J.X.party.kill(1); J.put(down, x - 12, y); await J.step(); const now = line(); await tap(J, by, 'interact', 5);
  check(/Execute/.test(had) && /Raise/.test(now) && by.act?.name === 'PTY_raise', 'a raise never waits through the beat after a foe slips away', [had, now, by.act?.name]);
}

// ---------- a fight, and a foe who slips away ----------
none(); chest(0, 10, { text: 'lid' }); const f = G.foe('husk', x + 60, y); await stand(); const hot = says(h); f.ai.aware = false; await G.step(2); const calm = says(h); f.ai.aware = true; f.x = x + 95; await G.step(2); const off = says(h);
check(!hot && /lid/.test(calm) && /lid/.test(off), 'no lid while a foe that knows of him is within 90; one that does not, or is further, is no fight', [hot, calm, off]);
f.x = x + 40; chest(8, 0, { text: 'way out', fight: true }); await G.step(2); const way = says(h); H.uses()[1].dead = true; G.thing('keg', x, y - 11); await G.step(2); check(/way out/.test(way) && /Lift/.test(says(h)), 'in it what says so (fight: true), and a keg', [way, says(h)]);
f.ai.aware = false; f.x = x + 20; f.reelT = X.game.time + 5; await G.step(2); const had = says(h); f.x = x + 300; await G.step(1); const quiet = [says(h)]; await tap(G, h); quiet.push(!!h.act); await G.step(40); quiet.push(says(h)); await G.step(10);
check(/Execute/.test(had) && !quiet[0] && !quiet[1] && !quiet[2] && /Lift/.test(says(h)), 'for .4 s after a foe he could have had has slipped out of reach the press does nothing else', [had, quiet, says(h)]);

// ---------- whose ----------
none(); ED.foes.length = 0; chest(-30, 0, { text: 'A' }); const two = chest(30, 0, { text: 'B' }); G.put(h, x - 24, y); G.put(q, x + 24, y); await G.step(2); const each = [says(h), says(q)]; n = 0; await tap(G, q); check(/A/.test(each[0]) && /B/.test(each[1]) && n === 1, 'two heroes, each his own', [each, n]);
two.who = null; two.hold = { secs: 5 }; two.press = undefined; q.bot.input._d.interact = true; q.bot.input._p.interact = true; await G.step(10); G.put(h, x + 34, y + 6); await G.step(2); const one = says(h); two.many = true; await G.step(2); check(two.who === q && !one && /B/.test(says(h)), 'one that another is at is offered to nobody else, but where it takes several (many)', [one, says(h)]); q.bot.input._d.interact = false; far(); await G.step(2);
none(); chest(0, 10); const hand = h.bot; n = 0; const auto = show => { h.bot = Object.assign({}, hand, { manual: false, show, think: 1e9, t: 0, ignore: new Map(), flow: null, ft: [-1, -1], total: 1, lx: h.x, ly: h.y, side: 1, stuck: 0, stuckSum: 0, lastHit: 0, holdT: 0, tgtT: 0, retreat: 0, input: X.party.makeInput() }); };
G.L.exit.open = false; auto(false); await stand(0, 0, 60); const bot = [says(h), at(h), n]; auto(true); await stand(0, 0, 60); const shown = n; h.bot = hand; check(!bot[0] && !bot[1] && bot[2] === 0 && shown > 0, 'the autopilot is offered none, and takes it in a show', [bot[0], !!bot[1], bot[2], shown]);

none(); chest(0, 10, { text: 'Barred', verb: 'Look', press: undefined }); await stand(); const bars = [says(h), X.UI.promptVerb]; await tap(G, h); await G.step(4); check(bars[0] === 'Barred' && !bars[1] && !h.act && /Barred/.test(says(h)), 'one with neither press nor hold says its line, with no key and no word on the button, and a press does nothing', bars);

// ---------- two players at once ----------
const D = await game({ depth: 1, heroes: 2 }), HD = D.X.hands, [p, q2] = D.hs, [kx, ky] = D.open(5), key = [player(D, p), player(D, q2)];
/** something that opens but once: by a press that takes its use away ('dead'), or begins an action of its own that opens it a moment later ('act': atUse), by a tap, a hold, or either; the two stand by it, press it `gap` steps apart and keep the key down for `keep`: how often it opened */
const race = async (how, gap, keep) => {
  let k = 0, open = false; const opens = () => { open = true; k++; }, t = HD.addThing(D.L, { kind: 'tst', x: kx, y: ky, r: 6, solid: false, hittable: false, update() {}, draw() {} });
  const w = HD.addUse(D.L, Object.assign({ thing: t, text: 'Open it', verb: 'Open' }, how === 'dead' ? { press(a, v) { opens(); v.dead = true; } } : { can: () => !open }, how === 'act' ? { press(a, v) { a.act = { name: 'tstOpen', t: 0, atUse: v, moveK: 0, rig: {}, update(dt) { this.t += dt; if (this.t < .3) return true; opens(); return false; } }; } } : null, how === 'tap' || how === 'either' ? { press: opens } : null, how === 'hold' || how === 'either' ? { hold: { secs: .4, done: opens } } : null));
  D.put(p, kx - 13, ky); D.put(q2, kx + 13, ky); await D.step(4); const offered = HD.useOf(p) === w && HD.useOf(q2) === w;
  for (let i = 0; i < gap + keep + 80; i++) { for (const j of [0, 1]) { if (i === j * gap) key[j](true); if (i === j * gap + keep) key[j](false); } await D.step(1); }
  t.dead = true; await D.step(3); return offered ? k : 'not offered to both';
};
const pays = {}; for (const [how, keep] of [['dead', 4], ['act', 4], ['tap', 4], ['hold', 90], ['either', 4], ['either', 90]]) for (const gap of [0, 1, 6, 19]) pays[`${how} for ${keep}, ${gap} apart`] = await race(how, gap, keep);
check(Object.values(pays).every(k => k === 1), 'two who press at the same moment, or within the beat of a tap or a hold: the first has it, once', pays);
/** what one press does when the thing goes meanwhile, before it is a tap or a hold */
const heardOf = []; D.hear('use', e => heardOf.push(e.what)); const lost = {}; for (const [what, f] of [['its end', (t, w) => { t.dead = true; }], ['taken away', (t, w) => { w.dead = true; }], ['not his any more', (t, w) => { w.can = () => false; }], ['out of reach', t => { t.x += 200; }]]) for (const keep of [false, true]) {
  let k = 0; const t = HD.addThing(D.L, { kind: 'tst', x: kx, y: ky, r: 6, solid: false, hittable: false, update() {}, draw() {} }), w = HD.addUse(D.L, { thing: t, text: 'Open it', verb: 'Open', press() { k++; }, hold: { secs: .2, done() { k++; } } });
  D.put(q2, kx, ky + 100); D.put(p, kx - 13, ky); await D.step(4); key[0](true); await D.step(4); const beat = !!p.act; if (!keep) key[0](false); f(t, w); await D.step(60); key[0](false); t.dead = true; await D.step(3); lost[what + (keep ? ', held' : ', tapped')] = beat ? k + ' ' + heardOf.splice(0).join(' ') : 'no beat';
}
check(Object.values(lost).every(k => k === '0 begin stop'), 'gone, taken away, not his any more or moved off within that beat: nothing is opened, and it is told that he left off', lost);

// ---------- where ----------
X.game.go('proving'); await G.until(() => ED.mode === 'proving', 300); G.hand(h); G.put(h, h.x, h.y); await G.step(2); n = 0; H.addUse(G.L, { x: h.x + 8, y: h.y, text: 'P', verb: 'P', press() { n++; } }); await G.step(2); const hall = says(h); await tap(G, h);
X.game.go('town', {}); await G.until(() => ED.mode === 'town', 300); G.hand(h); await G.step(60); const spot = G.find((px, py) => X.botWalkable(ED.L, px, py) && !ED.L.npcs.some(v => Math.hypot(v.x - px, v.y - py) < 60) && !(ED.L.uses || []).some(v => Math.hypot(v.x - px, v.y - py) < 60) && Math.hypot(ED.L.waystone.x - px, ED.L.waystone.y - py) > 60);
G.put(h, ...spot); H.addUse(ED.L, { x: h.x + 8, y: h.y, text: 'T', verb: 'T', press() { n += 10; } }); await G.step(2); const street = says(h); await tap(G, h); check(/P/.test(hall) && /T/.test(street) && n === 11, 'in the Proving Grounds and in the town as well', [hall, street, n]);
const O = await game({ depth: 1, search: '?moves=off' }), [ox, oy] = O.open(5); O.put(O.h, ox, oy); O.X.hands.addUse(O.L, { x: ox + 8, y: oy, text: 'O', press() {} }); await O.step(3); check(!O.X.party.promptOf(O.h), 'none with the moves off', O.X.party.promptOf(O.h));
done();
