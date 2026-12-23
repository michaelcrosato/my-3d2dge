// What a hero shows with his hands (src/emberdeep/89-feelings.js) in a shared world on 52in1 (src/emberdeep/98-net.js), three copies of the page in one round: what he picks on his own copy the host's hero of him does too, once, and the third
// copy sees it in the words of his body; the place he points at is marked on every copy; walking out of a dance he is walking there too, and both stand in one place; a word nobody knows is not obeyed; and by the use key held, no other way.
import { check, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 3, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard' }), [A, B, D] = R.cells; await R.start(); const X = R.cells.map(c => c.copy.ed()), W = R.cells.map(c => c.copy.page.window), go = ms => R.C.advance(ms);
const [H, C, T] = X, own = C.ED.heroes[0], pid = own.pid, h2 = H.ED.heroes.find(h => h.pid === pid), him = () => (T.net.W.get('hero', pid) || (T.ED.all || []).find(h => h.pid === pid) || null), key = (cell, code, on) => { cell.copy.sync(); cell.copy.page.key(on ? 'keydown' : 'keyup', code); };
const quiet = () => { for (const x of X) for (const h of x.ED.heroes) { h.bot = null; h.hp = h.maxHp; h.inv = 9; } for (const m of H.ED.foes) m.alive = false; };
check(H.HUB.isHost && C.ED.net === 'client' && T.ED.net === 'client' && !!h2, 'three copies of one world', X.map(x => x.ED.net)); quiet(); await go(1200); quiet();
/** what each copy sees him do from now on: his hero's gesture on his own, on the host's, and the words of him on the third */
let seen; const watch = () => { seen = { own: new Set(), host: new Set(), third: new Set(), begun: 0 }; }; watch();
H.BUS.on('feel', ({ h }) => { if (h === h2) seen.begun++; }, 'global'); const word = (h, k) => { const s = h && h.rigState && h.rigState.act; if (s) seen[k].add(s); };
A.after = () => word(h2, 'host'); B.after = () => word(own, 'own'); D.after = () => word(him(), 'third');

for (const id of ['wave', 'joy', 'bow', 'applaud']) { quiet(); watch(); W[1].__edFeel.feel(own, id); await go(900); check(seen.own.has(id) && seen.host.has(id) && seen.third.has(id) && seen.begun === 1, `${id}: on his own copy, on the host's once, and on the third`, { own: [...seen.own], host: [...seen.host], third: [...seen.third], begun: seen.begun }); await go(1900); }
{ quiet(); watch(); W[1].__edFeel.feel(own, 'dance'); await go(1300); const a = [...seen.own][0]; check(!!a && seen.host.has(a) && seen.third.has(a), `the same dance everywhere (${a})`, [[...seen.host], [...seen.third]]); key(B, 'KeyD', true); await go(700); key(B, 'KeyD', false); await go(900); check(!own.act && !h2.act && Math.hypot(own.x + C.net.W.offset()[0] - h2.x, own.y + C.net.W.offset()[1] - h2.y) < 6, 'he walks out of it, there too, and both stand in one place', [own.act && own.act.name, h2.act && h2.act.name, own.x - h2.x, own.y - h2.y]); }
/** by his own keys on his copy: the wheel held open, its page turned to by resting on its foot, picture i lit, and let go; what stood open meanwhile */
async function picks(i, page = 0) { key(B, 'KeyE', true); await go(500); const F = W[1].__edFeel.of(own), open = W[1].__edFeel.open(own), there = W[0].__edFeel.open(h2); if (page) { F.wheel.i = 4; await go(400); } F.wheel.i = i; await go(50); key(B, 'KeyE', false); return [open, there, F.page]; }
{ quiet(); const marks = () => X.map(x => x.ED.fx.length), n = marks(), w = await picks(1, 1); let most = n.slice(); for (let k = 0; k < 12; k++) { await go(60); marks().forEach((m, i) => { most[i] = Math.max(most[i], m); }); } check(w[2] === 1 && most.every((m, i) => m > n[i]), 'the place he points at is marked on every copy', [w, n, most]); await go(2600); check(marks().every((m, i) => m <= n[i]), 'for a while', marks()); }
{ quiet(); watch(); const [open, there] = await picks(1); await go(700); check(open && !there && seen.host.has('joy') && seen.third.has('joy'), 'held on his copy the wheel opens there and nowhere else, and what he picks all of them see', [open, there, [...seen.host]]); await go(1500); }
{ quiet(); watch(); for (const w of ['stoops', '__proto__', 'constructor', 7, null]) H.net.DID.feel.go(h2, [w, 0, 0]); await go(300); check(!seen.host.size && !h2.act, 'a word that is none of the wheel\'s nobody obeys', [...seen.host]); }
const errs = X.flatMap(x => x.game.errors.map(e => e.where + ': ' + e.message)); check(!errs.length, 'no error on any', errs.slice(0, 3));
done();
