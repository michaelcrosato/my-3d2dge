// The playground's grounds for the moves of hands (src/emberdeep/93-playground.js: the farm, the fair, the row, the
// ring, the works; the manual is there, GROUNDS OF STATIONS, THINGS and RACKS), with no browser. Two halves.
// What whoever builds there has to give: every thing he can have ready and every station of these grounds is gone
// through by its block, so a new one is held to this with nothing added here, and named when it lacks something: its
// words, its picture, a peg to itself; free ground to stand on, a sign near enough for its lines and clear of the others.
// Each thing is taken off its rack, used (a tap of the button and a hold of it) and put back; at each station what it offers is used; and the game's own hero is
// stood at each. The page may meet no error in any of it.
// And that the calls do what their manual says: a ground's sleep, the slots and the racks, the plates, the straw men, the
// trough, the last steps to a thing, the fair's tune, the wheel's second page; and by a station, a thing and a plate of the
// test's own (PG.make), what no block there needs yet and the next will: his figure is told a station's words wherever he is
// and whatever he does, a thing is told that it is his before its first press, and a plate however he goes from it.
// What is seen, and pressed by each hero in both versions: part 29 of tools/ed-playground-test.mjs. A thing walked up to
// from every side at three sizes, and how it looks in his hand on the way: tools/stations/racks.mjs and trough.mjs.
import { readFileSync } from 'node:fs';
import { game, check, near, done } from './lib.mjs';

const G = await game({ at: 'playground/yard/wanderer/new/farm', keep: true, draw: 0 }), { X, E } = G, P = X.PG, I = X.game.input, T = k => { const w = E.t('playground.' + k); return w === 'playground.' + k ? '' : w; };
const Y = () => P.inYard, M = () => Y().mover, his = () => Object.values(P.racks).flatMap(R => R.things).filter(t => t.his).map(t => t.id).join();
const at = (x, y, way = 0) => Object.assign(M(), { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: way });
const tap = async (a, n = 40) => { I.tap(a); await G.step(n); };
const look = () => X.game.advance(1 / 120, { draw: true });   // (a step with its frame drawn: the others go undrawn, for speed)
const list = q => q.length ? q.slice(0, 8).join('; ') + (q.length > 8 ? ` and ${q.length - 8} more` : '') : '';

// ---- a shape's name is its own: all of the page's are in one list, and of two by one name the later is drawn for both (and stands in the way as itself)
const page = file => readFileSync(new URL('../../src/emberdeep/93-playground.' + file, import.meta.url), 'utf8'), again = l => l.filter((n, i) => l.indexOf(n) !== i);
const shapes = [...page('js').matchAll(/^E\.SHAPES\.(\w+) = /gm)].map(m => m[1]), twice = again(shapes);
check(shapes.length > 100 && !twice.length, `each of the page's ${shapes.length} shapes has a name to itself`, twice.join(', '));
// ---- and so is a station's (its address, its sign, its how-to) and a line's id: of two by one name in the words' file the later is read, and nothing says so. (Two pieces of work that each make a station "rope" merge without a word)
const made = P.stations.map(q => q.id), words = page('lines.json').split(/^ {2}"(?=\w+": \{$)/m).slice(1).map(q => [q.slice(0, q.indexOf('"')), [...q.matchAll(/^ {4}"([^"]+)":/gm)].map(m => m[1])]), both = [...again(made), ...words.flatMap(([k, l]) => again(l).map(id => k + ' ' + id))];
check(made.length > 60 && words[0][0] === 'lines' && words[0][1].length > 700 && !both.length, `and so has each of its ${made.length} stations and of its ${words[0][1].length} lines`, both.join(', '));

// ---- the things, by their blocks
const things = P.things, bad = [], on = {};
for (const [id, D] of Object.entries(things)) {
  const say = f => bad.push(`the ${id} ${f}`), n = T('thing.' + id);
  if (!n) say(`has no name (thing.${id})`); else if (n.length > 8) say('has a name over 8 letters'); if (!T('say.ready.' + id)) say(`has no word as it becomes his (say.ready.${id})`); if (!D.art) say('has no picture (art)');
  if (id !== 'away' && !D.does) say('does nothing at the attack button (cuts, aim or press)'); if (!D.slot && !D.rack) say('is in no slot and on no rack'); if (!D.rack) continue;
  if (!T('prompt.' + id)) say(`has no prompt (prompt.${id})`); if (!(D.peg < D.pegs)) say('hangs on no peg that is there: ' + D.rack + ' ' + D.peg); if (!D.drawn) say('has no shape on its rack');
  const k = D.rack + ' ' + D.peg; if (on[k]) say(`is on the peg of the ${on[k]} (${k})`); on[k] = id;
}
check(!bad.length, `each of the ${Object.keys(things).length} things he can have ready has its words, its picture and a peg to itself`, list(bad));

// ---- each off its rack, used, and back
const racked = Object.entries(P.racks).flatMap(([, R]) => R.things.map(t => Object.assign({}, t, { z: R.z, way: R.facing }))), wrong = [];
/** him before a peg, facing it: on the side of the rack that has the rack's own ground */
const before = t => { const [x, y, w] = [t.way, t.way + Math.PI].map(w => [t.x + Math.cos(w) * 15, t.y + Math.sin(w) * 15, w]).find(q => near(Y().map.groundAt(q[0], q[1], 5, t.z), t.z, 1)) || [t.x, t.y, t.way]; at(x, y, w + Math.PI); M().z = t.z; };
for (const t of racked) {
  await G.until(() => !P.hands.fetching, 120); P.ready('sword'); await G.step(12); before(t); await G.step(8); look();
  if (P.prompt !== t.id) { wrong.push(`the ${t.id} is not offered at its peg (${P.prompt})`); continue; }
  await tap('interact', 64); await G.until(() => his() === t.id, 480); if (his() !== t.id || Y().ready !== t.id) wrong.push(`the ${t.id} is not his once taken (${his()}, ${Y().ready})`);
  const D = P.make.THINGS[t.id]; if (D.does) { let n = 0; I.tap('attack'); await G.step(150, () => { const A = M().action; if (D.does.some(a => M().does(a) || (A && !A.done && A.name === a))) n++; }); if (n < 40) wrong.push(`a tap of the button does nothing one could see with the ${t.id} (${(n / 120).toFixed(2)} s of its work)`); }
  look(); I.hold('attack', true); await G.step(30); look(); I.hold('attack', false); await G.step(60); await G.until(() => !M().action || M().action.done, 240); look(); if (Y().ready !== t.id) wrong.push(`the ${t.id} is his no more after its use (${Y().ready})`);
  before(t); await G.step(8); if (t.heap) continue; if (P.prompt !== 'hang_back') wrong.push(`the ${t.id} is not taken back at its peg (${P.prompt})`);
  { await tap('interact', 64); if (his() || Y().ready !== 'away') wrong.push(`the ${t.id} is not back on its peg (${his()}, ${Y().ready})`); }
}
check(!wrong.length, `each of the ${racked.length} that lie on a rack is taken there, used and put back`, list(wrong));

// ---- the stations, by their blocks
const ST = P.stations, no = [], errs = () => G.errs().length;
P.ready('sword'); await G.step(30);
for (const Q of ST) {
  const say = f => no.push(Q.id + ' ' + f), sign = Q.sign && T('sign.' + Q.id);
  if (Q.sign && !sign) say(`has no words for its sign (sign.${Q.id})`); else if (sign && sign.length > 24) say('has a sign over 24 letters');
  for (let i = 1; i <= Q.howto; i++) { const k = 'howto.yard.' + Q.id + (Q.howto > 1 ? '.' + i : ''); if (!T(k)) say(`lacks a how-to line (${k})`); }
  if (Q.howto && T('howto.yard.' + Q.id + '.' + (Q.howto + 1))) say('has more how-to lines than it says'); if (!Q.spot) continue;
  P.spot(Q.id); at(688, 1160); await G.step(4); look(); if (P.station) say('is met from ' + P.station + ', and not as by its address');   // (a new body, on the path between the cottage and the farm, at no station: the one he is at is kept to a while)
  P.spot(Q.id); await G.step(8); const m = M(); if (!near(m.x, Q.spot[0], 3) || !near(m.y, Q.spot[1], 3) || !near(m.z, Q.spot[2], 1)) say(`does not stand him where it says (${[m.x, m.y, m.z].map(Math.round)}, not ${Q.spot.slice(0, 3)})`);
  if (Q.howto && Q.sign && Math.hypot(Q.sign[0] - Q.spot[0], Q.sign[1] - Q.spot[1]) > (Q.sign[3] || 56)) say('has its reset point out of its sign\'s reach');
  const n = errs(); await G.step(20); look(); if (Q.howto && (P.prompt || P.station !== Q.id)) say(`has its how-to unread at its reset point (${P.prompt ? 'the prompt ' + P.prompt + ' stands in its place: a step further off' : 'he is at ' + P.station})`);
  I.hold('move', X.game.view.groundDirToScreen(Math.cos(Q.spot[3]), Math.sin(Q.spot[3]))); await G.step(80, () => !P.prompt); I.hold('move', false); const ask = P.prompt; if (ask) { await tap('interact', 30); look(); await G.step(90); look(); } if (errs() > n) say(`meets an error there${ask ? ', or as what it offers is used (' + ask + ')' : ''}: ${G.errs().slice(-1)[0]}`);
}
ST.forEach((q, i) => ST.slice(i + 1).forEach(o => { if (q.sign && o.sign && near(q.sign[0], o.sign[0], 60) && near(q.sign[1], o.sign[1], 24) && near(q.sign[2], o.sign[2], 12)) no.push(`the signs of ${q.id} and ${o.id} are in each other's way`); }));
check(!no.length, `each of the ${ST.length} stations of these grounds has its sign, its lines, and free ground to stand him on, and what it offers can be used`, list(no));

// ---- and as in the game
P.version('game'); await G.step(30); const h = G.ED.hero, n0 = errs(); for (const Q of ST.filter(q => q.spot)) { Object.assign(h, { x: Q.spot[0], y: Q.spot[1], vx: 0, vy: 0 }); await G.step(12); look(); }
check(errs() === n0 && P.prompt === null, 'as in the game nothing of it is offered, and the page meets no error there', G.errs().slice(-1)[0]);
P.version('new'); await G.step(30);

// ---- a ground sleeps while he is far
const IDS = ['farm', 'fair', 'row', 'ring', 'works'], awake = () => IDS.filter(k => P.ground(k).awake).join();
P.spot('gestures'); await G.step(5); const far = awake(); const seen = []; for (const [k, id] of [['farm', 'trough'], ['fair', 'stage'], ['row', 'plates'], ['ring', 'straw'], ['works', 'mill']]) { P.spot(id); await G.step(5); seen.push(P.ground(k).awake); }
check(far === '' && seen.every(Boolean), 'a ground sleeps while he is far from it and is awake as he stands in it', far + ' / ' + seen);
P.spot('trough'); await G.step(5); P.spot('gestures'); await G.step(5); const r0 = P.ground('farm').rings; await G.step(240); check(P.ground('farm').rings === r0, 'asleep, nothing in it goes on (the trough\'s rings stand)', [r0, P.ground('farm').rings]);

// ---- the calls
P.spot('straw'); await G.step(10); const h0 = P.ground('ring').straw[0].hits; await tap('attack', 20); let most = 0; await G.step(240, () => { most = Math.max(most, P.ground('ring').straw[0].tip); });
const s = P.ground('ring').straw[0]; check(s.hits === h0 + 1 && most >= 7 && s.tip === 0, 'a straw man struck once leans, sways and is still again', [s.hits - h0, most, s.tip]);
const PL = P.ground('row').plates; at(PL[13].x, PL[13].y); await G.step(40); const lit = P.ground('row'); at(PL[13].x, PL[13].y - 30); await G.step(120); const out = P.ground('row');
check(PL.length === 14 && lit.on === 14 && lit.k[13] > .95 && out.on === 0 && out.k[13] === 0, 'a plate is lit under him and dark behind him', [lit.on, lit.k[13], out.on, out.k[13]]);
const W = P.ground('farm').trough, d0 = P.ground('farm').dips; at(W.x - 40, W.y, 0); await G.step(10); at(W.x - 32, W.y + 3, 0); await G.step(10); const offered = P.prompt; await tap('interact', 90); check(offered === 'dip' && P.ground('farm').dips === d0 + 1, 'the use button pressed a step off the trough takes him to it, and his hand is in', [offered, P.ground('farm').dips - d0]);
P.spot('stage'); await G.step(30); const t0 = P.ground('fair').tune; await G.step(120); const t1 = P.ground('fair').tune, beats = t1.beat + t1.u - t0.beat - t0.u; check(t0.on && near(beats, t1.bpm / 60, .02), 'the fair\'s tune keeps the game\'s time', [beats, t1.bpm]);
P.spot('gestures'); await G.step(5); check(!P.ground('fair').tune.on && !X.game.audio.song, 'and is over as he leaves');
I.hold('slot3', true); await G.step(50); const w = Y().wheels.gestures, one = w.items.map(i => i.id).join(); I.tap('pgPage'); await G.step(4); const two = w.items.map(i => i.id).join(); I.tap('slot1'); await G.step(4); I.hold('slot3', false); await G.step(6);
check(one === P.hands.says.join() && two === P.hands.feels.join() && Y().gesture === P.hands.feels[0] && P.hands.page === 0, 'the gestures\' wheel has a second page, and an entry of it is made', [one, two, Y().gesture]);
await G.step(300); P.ready('away'); await G.step(60); I.hold('pull', true); await G.step(50); const g = [!!M().guarding, !!M().sheathed, Y().ready]; I.hold('pull', false); await G.step(50); check(g.join() === 'true,true,away' && Y().ready === 'away', 'with the sword put away the block button is his bare fists', g);
await G.step(30); P.ready('sword'); await G.step(30);

// ---- what a block is promised, by blocks of this test's own
const K = P.make, told = async () => { const R = Y().rig, up = R.update; let st = null; R.update = function (dt, s) { st = s; return up.call(this, dt, s); }; await G.step(3); delete R.update; return st; };
{ // a station with a seat and a word of its own, on the ring's straight for runs, which stays clear
  const l = P.ground('ring').places.lane, q = { x: (l.x0 + l.x1) / 2, y: l.y }, S = K.newSeat(Y().map.solid('bench', q.x, q.y, 0), { at: [0, 0, 8.5] }), got = {}; K.station('ring', 'a_test', Object.assign(K.seatsAt(() => [S]), { state: () => ({ mine: 1 }) }));
  at(q.x + 40, q.y, Math.PI); await G.step(20); got.foot = await told(); M().sit(S, { reach: 64 }); await G.until(() => M().seated && !M().seating); got.seat = await told(); M().stand(); await G.step(120); M().kneelAt([M().x + 12, M().y, 4], {}); await G.step(60); got.knee = M().kneeling ? await told() : null; M().kneelAt(null); await G.step(90);
  check(Object.values(got).every(s => s && s.mine === 1) && got.seat.sheathe && got.knee.sheathe, 'a station\'s words reach his figure on foot, on a seat and on a knee, with what the older grounds say there', Object.fromEntries(Object.entries(got).map(([k, s]) => [k, s && [s.mine, s.sheathe]])));
}
{ // a slot's thing that is pressed, held and let go (slot 5: none of the four keys', whoever has the last of them)
  const log = [], D = K.THINGS.a_test = { slot: 5, press: () => log.push('press'), hold(m, s) { this.s = s; if (log.at(-1) !== 'hold') log.push('hold'); }, let: () => log.push('let'), take: m => log.push(m === M() ? 'take' : 'take another'), quit: () => log.push('quit') };
  const hold = async () => { log.length = D.s = 0; I.hold('attack', true); await G.step(60); const down = log.join(' '); I.hold('attack', false); await G.step(12); return [down, near(D.s, .5, .02), log.join(' ')].join('; '); };
  P.ready('a_test'); await G.step(60); const first = log.join(' '), had = await hold(); log.length = 0; await tap('slot3', 60); const put = log.join(' '), drawn = await hold(); log.length = 0; P.spot('straw'); await G.step(6); const moved = log.join(' '); log.length = 0; P.ready('sword'); await G.step(6);
  check(first === 'take' && had === 'press hold; true; press hold let', 'a thing readied is told so; pressed, it is held on for as long as the button is, and then let go', [first, had]);
  check(put === 'quit' && drawn === 'take press hold; true; take press hold let', 'pressed while it is put away it is his before it is pressed, and held on all the same', [put, drawn]);
  check(moved === 'quit take' && log.join(' ') === 'quit', 'a new body of his is told of anew, and it is told when it is his no more', [moved, log.join(' ')]); delete K.THINGS.a_test; await G.step(30);
}
{ // a plate that counts who comes and goes
  const log = [], q = PL[4], got = {}; K.plate(5, 'a_plate', { on: () => log.push('on'), off: () => log.push('off') });
  const from = async (way, go, n = 20) => { P.version('new'); P.hero('wanderer'); at(q.x, q.y - 40); await G.step(20); log.length = 0; at(q.x, q.y); await G.step(20); for (const f of go) { f(); await G.step(n); } got[way] = log.join(' '); };
  await from('on his feet', [() => at(q.x, q.y + 40)]); await from('put far off', [() => P.spot('gestures')]); await from('another hero', [() => P.hero('codex')]); await from('the game\'s, and back', [() => P.version('game'), () => P.version('new')]);
  await from('out of the yard', [P.pauseRows().at(-1)[1]], 240);
  check(got['on his feet'] === 'on off' && got['put far off'] === 'on off' && got['another hero'] === 'on off on' && got['the game\'s, and back'] === 'on off on off on' && got['out of the yard'] === 'on off' && G.ED.mode !== 'playground', 'a plate is told however he goes from it, and of whoever stands there in his place', got);
}
done();
