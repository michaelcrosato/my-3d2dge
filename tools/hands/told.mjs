// What hands do is told once and alike (src/emberdeep/71-hands.js: HND_EVENTS, handsEvent, handsFault): whoever adds a hold,
// a lid or a ride emits these, and this holds every one of them to what DESIGN.md says of it (Hands: sounds and events).
//   1. DESIGN.md's table and the code's are the same: every event, its fields, which may be left out, the words of each
//   2. the source: every handsEvent('name', ...) names one of them; none is sent past it (BUS.emit), none of the events that
//      were there before is doubled; every sound of hands a part plays is one there is
//   3. handsEvent tells BUS once, fills in the hero it is about and where, and gives the event back
//   4. what does not fit is named (a field left out, a word that is none of its words, one too many, no place, a name that is no event)
//      in the console, once, and told all the same
//   5. a power's listener (eventHeroes) finds the hero of each
// A test of a part that emits one: import nothing, listen for it (BUS.on(name, fn, 'level')) and ask
// window.__edHands.fault(name, e), '' where all is well; the console's word fails the suites that read it by itself.
// Usage: node tools/build.mjs, then node tools/hands/told.mjs [--file <a built page>]   (no browser; exit code 1 on a failure)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from '../page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..'), at = process.argv.indexOf('--file'); let fails = 0;
const ok = (c, what, detail) => { if (!c) fails++; console.log(`  ${c ? 'ok  ' : 'FAIL'} ${what}${c || detail === undefined ? '' : ': ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const page = open(resolve(root, at >= 0 ? process.argv[at + 1] : 'examples/emberdeep.html'), { hash: '#depth-1' }), X = page.window.__ed, H = page.window.__edHands, ED = X.ED; for (let i = 0; i < 200 && !(X.game.sceneName && ED.mode); i++) { page.tick(); await null; }
const names = Object.keys(H.EVENTS), said = () => page.logs.filter(l => /handsEvent/.test(l[1])).length;

console.log('1. the table');
const doc = readFileSync(join(root, 'src/emberdeep/DESIGN.md'), 'utf8'), part = doc.slice(doc.indexOf('### Hands: sounds and events'), doc.indexOf('## Core features added after')), rows = [...part.matchAll(/^ *\| `(\w+)` \| (.*?) ?\| (.*?) \| (.*) \|$/gm)].map(m => [m[1], m[2], m[3]]);
ok(rows.map(r => r[0]).join() === names.join(), `the ${names.length} events of DESIGN.md's table are the code's, in one order`, [names.filter(n => !rows.some(r => r[0] === n)), rows.map(r => r[0]).filter(n => !names.includes(n))]);
const shape = S => Object.entries(S).map(([k, T]) => Array.isArray(T) ? `${k}(${T.join(' ')})` : k).sort().join('; '), told = r => [...r.matchAll(/`(\w+\??)`(?: \(([^)]*)\))?/g)].map(m => m[2] ? `${m[1]}(${m[2].replace(/,/g, '')})` : m[1]).sort().join('; ');
const off = rows.filter(([n, to, f]) => H.EVENTS[n] && (told(f) !== shape(H.EVENTS[n][1]) || [...to.matchAll(/`(\w+)`/g)].map(m => m[1]).join() !== H.EVENTS[n][0].join()));
ok(!off.length, 'each happens to the same, with the same fields and the same words', off.map(([n, to, f]) => `${n}: DESIGN.md has ${to}: ${told(f)}, the code ${H.EVENTS[n][0]}: ${shape(H.EVENTS[n][1])}`).join(' | '));

console.log('2. the source');
const dir = join(root, 'src/emberdeep'), wrong = [], OLD = ['execute', 'alarm', 'thingHit', 'kill', 'bossDown', 'pickup', 'perfectDodge', 'heroFall', 'heroRaise']; let calls = 0, plays = 0;
for (const f of readdirSync(dir).filter(f => f.endsWith('.js'))) readFileSync(join(dir, f), 'utf8').split('\n').forEach((l, i) => {
  const where = `${f}:${i + 1}`; for (const m of l.matchAll(/handsEvent\('(\w+)'/g)) { calls++; if (!names.includes(m[1])) wrong.push(`${where} tells ${m[1]}, which is no event of hands`); }
  for (const m of l.matchAll(/BUS\.emit\('(\w+)'/g)) if (names.includes(m[1])) wrong.push(`${where} sends ${m[1]} past handsEvent`);
  for (const m of l.matchAll(/'(hnd_\w*[a-z])'/g)) { plays++; if (!X.game.audio.presets[m[1]]) wrong.push(`${where} plays ${m[1]}, and there is no such sound`); }
});
ok(!wrong.length, `every event told and every sound played is one there is (${calls} told, ${plays} sounds named)`, wrong.join('; ')); ok(!names.some(n => OLD.includes(n)), 'none is one of those that were there already');

console.log('3. told');
ED.foes.length = 0; const h = ED.hero, foe = { team: 'foe', x: 40, y: 50, alive: true }, thing = { kind: 'gate', x: 7, y: 9 }, got = []; for (const n of names) X.BUS.on(n, e => got.push([n, e]));
/** an event of that name as it happens to `to`, with everything it wants and nothing it may leave out; all: everything */
const make = (n, to, all) => {
  const e = to === 'm' ? { m: foe } : to === 'h' ? { h } : to === 'thing' ? { thing } : {}, by = to === 'h' ? foe : h;
  for (const [q, T] of Object.entries(H.EVENTS[n][1])) { if (q.endsWith('?') && !all) continue; const k = q.replace('?', ''); e[k] = Array.isArray(T) ? T[0] : { unit: by, any: k === 'by' ? by : thing, k: .5, n: 3, yes: true, id: 'guard' }[T]; }
  if (!to && !e.thing) { e.x = 3; e.y = 4; } return e;
};
const faults = []; let made = 0; for (const n of names) for (const to of H.EVENTS[n][0].length ? H.EVENTS[n][0] : ['']) for (const all of [false, true]) { made++; got.length = 0; const e = make(n, to, all), back = H.event(n, e), bad = H.fault(n, e); if (bad || back !== e || got.length !== 1 || got[0][0] !== n || got[0][1] !== e || !Number.isFinite(e.x) || !Number.isFinite(e.y) || e.h === undefined) faults.push(`${n} to ${to}${all ? ', whole' : ''}: ${bad || 'told ' + got.length + ' times, at ' + e.x + ',' + e.y}`); }
ok(!faults.length && said() === 0, `each, whoever it happens to, reaches its listeners once, as it is, with its hero and its place, and the console is silent (${made} made)`, faults.join('; ') + ' ' + JSON.stringify(page.logs.slice(-2)));
const s = H.event('seized', { h, by: foe, how: 'hug' }), r = H.event('seized', { m: foe, by: h }), c = H.event('crashed', { m: foe, by: null, into: 'wall', who: null, ang: 1, speed: 130 }), g = H.event('crashed', { thing, into: 'floor', k: 1, x: 1, y: 2 }), o = H.event('opened', { what: 'chest', how: 'hand', by: h, thing });
ok(s.h === h && r.h === h && r.m === foe && c.h === null && g.h === null && o.h === h, 'its hero: whom it happens to, or whose doing it was, or nobody'); ok(s.x === h.x && r.x === 40 && c.y === 50 && g.x === 1 && g.y === 2 && o.x === 7, 'where: whom it happens to, the thing, or as it was said', [s.x, r.x, c.y, g.x, o.x]);
ok(c.k === .5 && H.event('crashed', { m: foe, into: 'floor', speed: 900 }).k === 1 && H.event('crashed', { m: foe, into: 'foe', who: foe }).k === .5 && g.k === 1, 'how hard a crash is: as it was said, else by its speed', c.k);

console.log('4. what does not fit');
const no = (n, e, re) => { const w = said(), before = got.length; H.event(n, e); return re.test(H.fault(n, e)) && said() === w + 1 && (got.length === before + 1 || !names.includes(n)); }, A = [
  [no('landed', { h }, /^landed wants k$/), 'a field left out'], [no('seized', { by: h }, /^seized wants m or h, whom it happens to$/), 'nobody it happens to, though somebody did it'], [no('seized', { h, by: foe, how: 'grab' }, /how is grab, not one of hug, pin/), 'a word that is none of its words'], [no('landed', { h, k: 4 }, /k is 4, not k/), 'a number out of its range'],
  [no('opened', { what: 'chest', how: 'hand', chest: thing }, /carries no chest/), 'a field it has not'], [no('pulled', { h: foe, what: 'lever', done: true }, /^pulled: h is something else, not hero$/), 'a foe for a hero'], [no('felled', { m: h }, /m is something else, not foe/), 'and a hero for a foe'], [no('opened', { what: 'chest', how: 'hand' }, /^opened wants its place/), 'nothing that says where'], [no('grabbed', { h }, /no event of hands is called grabbed/), 'a name that is no event']];
for (const [c, what] of A) ok(c, what + ': named, and told all the same'); { const w = said(); H.event('landed', { h, k: 4 }); ok(said() === w, 'once each, not at every step'); }

console.log('5. whose');
const q = X.party.add({ character: 'codex' }); H.event('mounted', { h: q, on: foe }); ok(got[got.length - 1][1].h === q && H.event('hurled', { m: foe, by: q, ang: 0, speed: 240 }).h === q, 'a friend\'s hands are his own, not player 1\'s'); X.party.remove(1);
ok(!X.game.errors.length && !page.errors.length, 'no error in the page', page.errors.slice(0, 2)); console.log(fails ? `told: FAILED (${fails})` : 'told: all passed'); process.exit(fails ? 1 : 0);
