// The closing check of the hands' plan (docs/HANDOFF-HANDS.md): is everything the engine can do to be seen in the Playground? The owner's first question had two halves, what is missing, and what is there and shown nowhere: this holds the second for good. It reads the engine's own lists
// (E.ACTIONS, E.REACTIONS, E.MOVES, E.FIXTURES, E.GESTURES, E.AILMENTS, E.TOOLS, E.MOODS, E.BEASTS, every weapon, off hand and thing a hand can hold) and the page's (its stations, its wheel, what he can have ready), and every name has to have a place: a station with an address
// (#playground/yard/wanderer/new/<station>), an entry of the gestures' wheel, a thing on a rack, or a reason why not, in words. A name that has none fails, and so does a place that is not there. (That each action also plays on the bench, by its name, is part 28 of tools/ed-playground-test.mjs. What a
// station shows, its own suite holds it to: tools/stations/.)
// A NEW NAME in the engine: give it a station, and a word in YARD (tools/yard-names.mjs) beside that station's others; or a line in WHY there. Whether a station does show what its row says, its own suite holds (tools/stations/, S.shows(): the green's do, and whoever writes one can).
// The moods have no row: this puts START AS through its walks and asks the street who goes how, and a mood none of them has is a name without a place.
// Usage: node tools/build.mjs, then node tools/yard-names-test.mjs [--file <a built page>] [--list: every name with its place]
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { game, check, done } from './hands/lib.mjs';
import { YARD, COMES, WHY, KIND } from './yard-names.mjs';

// the engine by itself: on the page the game has added names of its own to its lists
const alone = { console: { log() {}, warn() {}, error() {} } }; alone.window = alone; createContext(alone); runInContext(readFileSync(new URL('../engine/my-3d2dge.js', import.meta.url), 'utf8'), alone);
const E = alone.My3D2dge, H = E.Humanoid, keys = o => Object.keys(o || {}), G = await game({ at: 'playground/yard/wanderer/new/green', keep: true, draw: 0 }), P = G.X.PG;
const NAMES = { a: keys(E.ACTIONS), r: keys(E.REACTIONS), m: keys(E.MOVES), f: keys(E.FIXTURES), b: keys(E.BEASTS), l: keys(E.AILMENTS), d: keys(E.MOODS), w: [...new Set([...keys(H.weapons), ...keys(H.offs), ...keys(H.things)])] };
for (const g of keys(E.GESTURES)) if (!NAMES.a.includes(g)) NAMES.a.push(g); for (const t of keys(E.TOOLS)) if (!NAMES.a.includes(t)) NAMES.a.push(t);   // (every one of them is an action as well)

// ---- the places
const spots = new Set([...keys(P.spots), ...keys(P.howto && P.howto.yard)]), has = id => spots.has(id);
const at = {}, put = (k, n, where) => (at[k + ' ' + n] = at[k + ' ' + n] || []).push(where), odd = [], gone = [], late = [];
const lay = (T, whose) => { for (const [id, K] of Object.entries(T)) { const there = has(id); if (!there && !whose) gone.push(id); for (const [k, list] of Object.entries(K)) for (const n of list.split(' ')) { if (!NAMES[k] || !NAMES[k].includes(n)) odd.push(`${id}: ${KIND[k]} ${n}`); else if (there) put(k, n, '#' + id); else if (whose) late.push([k, n, whose, id]); } } };
lay(YARD); for (const [whose, T] of Object.entries(COMES)) lay(T, whose);
for (const W of P.wheel || []) for (const id of W) if (NAMES.a.includes(id)) put('a', id, 'the wheel');
for (const [id, D] of Object.entries(P.make.THINGS)) { if (D.weapon) put('w', String(D.weapon), 'ready: ' + id); if (D.off) put('w', String(D.off), 'ready: ' + id); for (const n of D.does || []) if (NAMES.a.includes(n)) put('a', n, 'ready: ' + id); if (NAMES.w.includes(id)) put('w', id, 'ready: ' + id); }
for (const n of NAMES.l) if (at['a ' + n]) put('l', n, at['a ' + n][0]);   // (an ailment is the action of its name)
for (let i = 1, was = null; i < 40; i++) { P.startAs('mood', i); await G.step(2); const n = P.inYard.mover.mood; if (!n || n === was) break; was = n; if (NAMES.d.includes(n)) put('d', n, 'START AS'); else odd.push('START AS: mood ' + n); } P.startAs('mood', 0);   // (past the last of its choices it stays the last)
for (const n of P.ground('street').walks) if (NAMES.d.includes(n)) put('d', n, '#bump');
for (const [k, T] of Object.entries(WHY)) for (const n in T) { if (!NAMES[k].includes(n)) odd.push(`WHY: ${KIND[k]} ${n}`); else put(k, n, 'no station: ' + T[n]); }

// ---- every name
const come = new Set(late.map(([k, n]) => k + ' ' + n)), none = []; let n0 = 0; for (const k in NAMES) for (const n of NAMES[k]) { n0++; if (!at[k + ' ' + n] && !come.has(k + ' ' + n)) none.push(`${KIND[k]} ${n}`); }
if (process.argv.includes('--list')) for (const k in NAMES) for (const n of NAMES[k]) console.log(`${KIND[k].padEnd(16)} ${n.padEnd(14)} ${(at[k + ' ' + n] || ['still to come: ' + (late.find(q => q[0] === k && q[1] === n) || [])[2]]).join(', ')}`);
check(!odd.length, `each name written here is the engine's`, odd.join('; ')); check(!gone.length, `each of the ${keys(YARD).length} stations written here is on the page`, gone.join(', '));
check(!none.length, `each of the engine's ${n0} names has a place in the yard, or a reason why not`, none.join(', '));
const by = {}; for (const [k, n, w] of late) if (!at[k + ' ' + n]) (by[w] = by[w] || []).push(n); for (const w in by) console.log(`       still to come with ${w}: ${by[w].join(', ')}`);
if (!late.length && keys(COMES).length) console.log('       (all of them have come: the lines of COMES can go into YARD)');
done();
