// Emberdeep's print: what the autopilot does in ten seconds of each of the fifteen planned depths with each hero, the moves
// off (?moves=off), kept in tools/fixtures/ed-print.json and compared: every number drawn from Math.random, the hero's place
// and life, every monster's place and life, step by step. It is for what must not change play: a change under the floor (who
// owns a monster's body, a faster crowd, a file cut in two) leaves it alone; one that means to change play writes it anew, and
// says in its commit why each run differs.
//   node tools/ed-print-test.mjs                          the page (examples/emberdeep.html: node tools/build.mjs first) held to the print
//   node tools/ed-print-test.mjs --write                  the print written anew from the page
//   node tools/ed-print-test.mjs --against <a page>       the page beside another one (main's), run by run: the first step where they part, what
//                                                         differs there, what had just happened, and whose random numbers those of that step were
//   --depth 1-15 or 4,8    --hero wanderer,codex,dan      those runs alone (a print is written anew for them, the others kept)
//   --file <a page>                                       another page than examples/emberdeep.html
// A page changed on purpose: run --against the page of the commit before (a worktree of main has one). The step it names is
// where the first of your changes shows; everything after follows from it. When two branches have both written the print, take
// either and write it anew: it is never merged by hand.
// It needs no browser (tools/page.mjs), about a second and a half a run. Numbers are kept to a millionth, so it holds from one
// machine to the next; it does not hold from one V8 to another (its Math.exp and its like), which the print names: a run that
// differs under another says so.
import vm from 'node:vm';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from './page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2), opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] || '' : null; }, has = k => args.includes('--' + k);
const PRINT = join(root, 'tools/fixtures/ed-print.json'), FILE = resolve(opt('file') || join(root, 'examples/emberdeep.html')), HEROES = ['wanderer', 'codex', 'dan'], STEPS = 600, STEP = 1 / 60, EVERY = 50;
for (let i = 0; i < args.length; i++) { if (!/^--(write|against|depth|hero|file)$/.test(args[i])) { console.error(`ed-print: ${args[i]}? (its header says what there is)`); process.exit(2); } if (args[i] !== '--write') i++; }
const heroes = (opt('hero') || HEROES.join()).split(','), depths = (opt('depth') || '1-15').split(',').flatMap(d => { const [a, b = a] = d.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
if (heroes.some(h => !HEROES.includes(h)) || depths.some(d => !(d >= 1 && d <= 15))) { console.error(`ed-print: depths 1 to 15, heroes ${HEROES.join(', ')}`); process.exit(2); }
if (!existsSync(FILE)) { console.error(`ed-print: no page ${FILE}: node tools/build.mjs`); process.exit(2); }

const settle = () => new Promise(r => setImmediate(r)), num = v => +(+v || 0).toFixed(6);
/** one run of a page: { lines: a line a step, marks: what happened ([step, words]), errors }. o.at: the step whose numbers' takers are written down (o.took) */
async function play(file, depth, hero, o = {}) {
  const p = open(file, { hash: '#depth-' + depth, search: '?moves=off&character=' + hero, before: w => { w.__drawn = 0; vm.runInContext(`{ let s = 1; Math.random = () => { __drawn++; s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w); } });
  const X = p.window.__ed; if (!X) throw new Error(`${file}: no window.__ed: ${p.errors.slice(0, 3).join(' | ')}`);
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  if (!X.ED.hero || X.ED.hero.character !== hero || X.ED.depth !== depth) throw new Error(`${file}: asked for ${hero} at depth ${depth}, it opened ${X.ED.hero && X.ED.hero.character} at ${X.ED.depth}`);
  const ED = X.ED, lines = [], marks = [], mark = s => marks.push([lines.length, s]); X.BUS.on('execute', e => mark('an execution (' + e.m.kind + ')')); X.BUS.on('kill', e => mark('a ' + (e.tgt.kind || e.tgt.character) + ' slain')); X.BUS.on('heroDie', () => mark('the hero slain'));
  let on = false; if (o.at !== undefined) { const M = vm.runInContext('Math', p.window), Err = vm.runInContext('Error', p.window), rnd = M.random; Err.stackTraceLimit = 8; o.took = new Map(); M.random = () => { if (on) { const who = String(new Err().stack).split('\n').slice(2, 6).map(l => (/at (?:Object\.)?([\w$.<>]+) /.exec(l) || [])[1]).filter(Boolean).join(' < '); o.took.set(who, (o.took.get(who) || 0) + 1); } return rnd(); }; }
  X.bot(true);
  for (let i = 0; i < (o.at === undefined ? STEPS : o.at + 1); i++) {
    X.game.hitstop = 0; on = i === o.at; X.game.advance(STEP); on = false; p.clock(1000 * STEP); if (i % 30 === 29) await null;   // (no hit stop: each step is one of the world)
    const h = ED.hero; lines.push([p.window.__drawn, h ? [num(h.x), num(h.y), num(h.z), num(h.hp), (h.act && (h.act.name || h.act.skill)) || '-'].join() : '-', ED.foes.map(m => [m.kind, num(m.x), num(m.y), num(m.z), num(m.hp)].join()).join(' ')].join('|'));
  }
  await settle(); return { lines, marks, errors: [...p.errors, ...X.game.errors.map(e => e.where + ': ' + e.message)] };
}
/** a run as it is kept: every EVERY steps the numbers drawn, the hero, how many monsters with how much life, and a number that stands for every step so far */
function digest(lines) {
  let a = 0x811c9dc5, b = 5381; const out = [];
  lines.forEach((l, i) => { for (let k = 0; k < l.length; k++) { a = Math.imul(a ^ l.charCodeAt(k), 0x01000193); b = Math.imul(b, 33) ^ l.charCodeAt(k); } if ((i + 1) % EVERY) return; const [n, h, f] = l.split('|'), F = f ? f.split(' ') : [], [x, y, , hp] = h.split(','); out.push(`${i + 1}: ${n} drawn, he at ${Math.round(x)},${Math.round(y)} with ${Math.round(hp)}, ${F.length} with ${Math.round(F.reduce((s, q) => s + +q.split(',')[4], 0))} #${(a >>> 0).toString(16)}${(b >>> 0).toString(16)}`); });
  return out;
}
const name = (d, h) => `${d} ${h}`, V8 = process.versions.v8.split('.').slice(0, 2).join('.'), t0 = Date.now(), secs = () => ((Date.now() - t0) / 1000).toFixed(0) + ' s';
let bad = 0;

if (opt('against') !== null) {   // ---- beside another page
  const other = resolve(opt('against')); if (!existsSync(other)) { console.error(`ed-print: no page ${other}`); process.exit(2); }
  for (const d of depths) for (const h of heroes) {
    const a = await play(other, d, h), b = await play(FILE, d, h); let i = 0; while (i < STEPS && a.lines[i] === b.lines[i]) i++; if (b.errors.length) { bad++; console.log(`FAIL  depth ${name(d, h)}: ${b.errors.slice(0, 2).join(' | ')}`); }
    if (i === STEPS) { console.log(`same  depth ${name(d, h)}`); continue; } bad++;
    const [na, ha, fa] = a.lines[i].split('|'), [nb, hb, fb] = b.lines[i].split('|'), A = fa.split(' '), B = fb.split(' '), say = []; if (ha !== hb) say.push(`the hero ${ha} there, ${hb} here`); if (A.length !== B.length) say.push(`${A.length} monsters there, ${B.length} here`); else A.forEach((q, k) => { if (q !== B[k] && say.length < 5) say.push(`${q} there, ${B[k]} here`); });
    console.log(`OTHER depth ${name(d, h)}: from step ${i}${say.length ? ': ' + say.join('; ') : ''}`); const last = b.marks.filter(m => m[0] <= i).slice(-2).map(m => `${m[1]} (step ${m[0]})`); const doing = hb.split(',')[4]; if (last.length || doing !== '-') console.log('        ' + [doing !== '-' && 'he is in: ' + doing, last.length && 'before it: ' + last.join(', ')].filter(Boolean).join('; '));
    if (na !== nb) { const p = { at: i }, q = { at: i }; await play(other, d, h, p); await play(FILE, d, h, q); console.log(`        ${na} numbers drawn there, ${nb} here; of that step's:`); for (const k of new Set([...p.took.keys(), ...q.took.keys()])) if ((p.took.get(k) || 0) !== (q.took.get(k) || 0)) console.log(`          ${p.took.get(k) || 0} there, ${q.took.get(k) || 0} here: ${k}`); }
  }
  console.log(bad ? `\ned-print: ${bad} of ${depths.length * heroes.length} runs differ (${secs()})` : `\ned-print: the two pages play the same (${secs()})`); process.exit(bad ? 1 : 0);
}

const kept = existsSync(PRINT) ? JSON.parse(readFileSync(PRINT, 'utf8')) : { runs: {} }, now = {};
for (const d of depths) for (const h of heroes) {
  const r = await play(FILE, d, h), D = digest(r.lines), was = kept.runs[name(d, h)] || []; now[name(d, h)] = D; if (r.errors.length) { bad++; console.log(`FAIL  depth ${name(d, h)}: ${r.errors.slice(0, 2).join(' | ')}`); }
  if (has('write')) continue; const i = D.findIndex((l, k) => l !== was[k]); if (i < 0) { console.log(`ok    depth ${name(d, h)}`); continue; }
  bad++; console.log(`FAIL  depth ${name(d, h)}: another run from between step ${i * EVERY} and ${(i + 1) * EVERY}\n        kept ${was[i] || '(nothing)'}\n        now  ${D[i]}`);
}
if (has('write')) {
  if (bad) { console.log('\ned-print: not written: a page with errors is no print'); process.exit(1); }
  const runs = Object.assign({}, kept.runs, now), L = []; for (let d = 1; d <= 15; d++) for (const h of HEROES) if (runs[name(d, h)]) L.push(`    ${JSON.stringify(name(d, h))}: ${JSON.stringify(runs[name(d, h)])}`);
  writeFileSync(PRINT, `{\n  "about": "Emberdeep's print: node tools/ed-print-test.mjs (its header). Written by --write, never by hand.",\n  "v8": ${JSON.stringify(V8)},\n  "runs": {\n${L.join(',\n')}\n  }\n}\n`);
  console.log(`ed-print: ${Object.keys(now).length} runs written to tools/fixtures/ed-print.json (${secs()})`); process.exit(0);
}
if (bad && kept.v8 !== V8) console.log(`\n(The print was taken under V8 ${kept.v8}, this is ${V8}: its numbers may differ with nothing changed. Compare with the page before: --against)`);
console.log(bad ? `\ned-print: ${bad} of ${depths.length * heroes.length} runs are not the print's (${secs()}). Meant? --against the page before names the first step; then --write` : `\ned-print: all ${depths.length * heroes.length} runs are the print's (${secs()})`);
process.exit(bad ? 1 : 0);
