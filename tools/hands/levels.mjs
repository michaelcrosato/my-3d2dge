// A print of the levels, kept in levels.txt beside this: how the first visits of depths 1 to 15 stand (their recipe, their
// cells, foes and drops as a number, as 98-hub.js prints a place; every kind of thing and the set dressing) and the
// mixes of depths 16 to 60. A line that differs is a level that moved, which nothing may do by accident: players know
// them, a race's times were measured on them, and a bug report's seed must build what its player saw. What a part places
// into a depth (17-hands.js, def('placers', ...)) has lines of its own, a + and its name: the ground's lines are taken with
// nothing placed (MOV.noPlace), and beside them the level as it is played is held to them: but for what the placers say
// they did, it is the same.
//   node tools/hands/levels.mjs --write   writes levels.txt anew (after a change that means to move a level, or adds a
//                                         placer: look at the difference git shows, and say in the report what moved)
//   node tools/hands/levels.mjs --time    what each placer takes to find its places, depth by depth, in ms (the best of four visits, the machine warm: a first
//                                         visit in a browser takes some twice as long). For whoever changes a search; nothing is checked, a time is the machine's
import vm from 'node:vm';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { game, check, note, done } from './lib.mjs';

const AT = join(dirname(fileURLToPath(import.meta.url)), 'levels.txt'), HEAD = '# The levels as tools/hands/levels.mjs reads them (its header says what a line is). node tools/hands/levels.mjs --write writes this file anew';
const hash = v => { let h = 2166136261; for (const c of JSON.stringify(v)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }, r1 = v => Math.round(v * 10) / 10;
const counts = list => { const n = {}; for (const k of list) n[k] = (n[k] || 0) + 1; return Object.keys(n).sort().map(k => k + ' ' + n[k]).join(', '); };
const G = await game({ depth: 1, keep: true, draw: 0 }), { X, ED } = G, H = X.hands; let got = null; X.BUS.on('levelStart', ({ L }) => { got = read(L); }, 'global');   // (the last to hear of it: everything is placed, nothing has moved)
const thing = t => [t.kind, r1(t.x), r1(t.y)], prop = p => [p.name, r1(p.x), r1(p.y)], was = new Map(), foe = m => [m.kind, ...(was.get(m) || [m.x, m.y]).map(r1), Math.round(m.maxHp), m.elite || 0, (m.affixes || []).join('+')], drop = d => [d.kind, r1(d.x), r1(d.y)];
/** a level as it stands, and what each placer says it did */
function read(L) {
  const log = H.log(); was.clear(); for (const p of log) for (const [m, x, y] of p.moved || []) if (!was.has(m)) was.set(m, [x, y]);   // (a foe that a placer says it has moved, where it stood before)
  const out = k => new Set(log.flatMap(p => p[k])), cells = new Set(log.flatMap(p => p.cells)), hid = out('hid'), rest = (list, k, f) => { const no = out(k); return list.filter(o => !no.has(o)).map(f); };
  return { rec: L.rec, fp: X.hub.fingerprint(false), things: rest(L.things, 'things', thing), props: rest(L.props, 'props', prop), foes: rest(ED.foes, 'foes', foe), drops: rest(ED.drops, 'drops', drop), w: L.w, cells: Array.from(L.cells), tags: L.map.floorTags.map((t, i) => (t || '') + (L.map.blocked[i] ? '#' : '')), moved: cells,
    placed: log.map(p => ({ id: p.id, line: [counts(p.things.map(t => t.kind)) || 'no thing', p.uses.length + ' uses', p.foes.length && p.foes.length + ' foes', p.moved.length && p.moved.length + ' moved', p.drops.length && p.drops.length + ' drops', p.cells.length && p.cells.length + ' cells', p.hid.length && p.hid.length + ' props hidden', p.props.length && p.props.length + ' props'].filter(Boolean).join(', ') + '  ' + hash([p.things.map(thing), p.uses.map(u => (u.thing ? thing(u.thing) : [u.x, u.y])), p.foes.map(foe), p.drops.map(drop), p.cells, p.hid.map(prop), p.props.map(prop), ...(p.moved.length ? [p.moved.map(([m]) => [m.kind, r1(m.x), r1(m.y)])] : [])]) })) };
}
/** the first visit of depth d, as it is entered: with nothing placed, or as it is played (the page's Math.random begins anew for each: a few bats of depth 14 stand where it says) */
const seeds = d => vm.runInContext(`{ let s = ${d} * 7919 >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, G.page.window);
const visit = async (d, bare) => { seeds(d); X.MOV.noPlace = bare; H.HND.keep = !bare; ED.hero.visits = {}; got = null; X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => got, 30); return got; };
if (process.argv.includes('--time')) {
  const T = {}, ids = Object.keys(X.REG.placers), rows = []; for (const id of ids) { const S = X.REG.placers[id], place = S.place; if (place) S.place = function (...a) { const t = performance.now(); try { return place.apply(this, a); } finally { T[id] = (T[id] || 0) + performance.now() - t; } }; }
  for (let k = 0; k < 5; k++) for (let d = 1; d <= 15; d++) { for (const id of ids) T[id] = 0; await visit(d, false); if (k) for (const id of ids) { const r = rows[d] || (rows[d] = {}); r[id] = Math.min(r[id] === undefined ? 1e9 : r[id], T[id]); } }
  const dear = ids.filter(id => rows.some(r => r && r[id] >= 1)), cell = v => (v >= .05 ? v.toFixed(1) : '.').padStart(9); note('depth' + 'all'.padStart(9) + dear.map(id => id.padStart(9)).join(''));
  for (let d = 1; d <= 15; d++) note(String(d).padEnd(5) + cell(ids.reduce((n, id) => n + rows[d][id], 0)) + dear.map(id => cell(rows[d][id])).join('')); done();
}
const mix = q => `${q.rec.theme} ${q.rec.layout} ${q.rec.mechs.join('+')} ${q.rec.boss || '-'} seed ${q.rec.seed}`;

const lines = [HEAD], moved = [];
for (let d = 1; d <= 15; d++) {
  const a = await visit(d, true), b = await visit(d, false), kinds = [...new Set(a.things.map(t => t[0]))].sort();
  lines.push(`${d} ${mix(a)} print ${a.fp}`, `${d} foes ${a.foes.length} ${hash(a.foes)}: ${counts(a.foes.map(f => f[0]))}`); for (const k of kinds) { const q = a.things.filter(t => t[0] === k); lines.push(`${d} ${k} ${q.length} ${hash(q)}`); } lines.push(`${d} props ${a.props.length} ${hash(a.props)}`);
  for (const p of b.placed) lines.push(`${d} + ${p.id}: ${p.line}`);
  const off = ['foes', 'drops', 'things'].filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k])); if (a.cells.some((c, i) => !b.moved.has(i) && (c !== b.cells[i] || a.tags[i] !== b.tags[i]))) off.push('cells'); if (off.length) moved.push(`depth ${d}: ${off.join(', ')}`);
  if (JSON.stringify(a.props) !== JSON.stringify(b.props)) lines.push(`${d} props as played ${b.props.length} ${hash(b.props)}`);
}
for (let d = 16; d <= 60; d++) { const a = await visit(d, true); lines.push(`${d} ${mix(a)} print ${a.fp}`); }
check(!moved.length, 'what stands in a depth is where it was with nothing placed: a placer moves nothing but what it says', moved);

if (process.argv.includes('--write')) { writeFileSync(AT, lines.join('\n') + '\n'); note(`levels.txt written: ${lines.length} lines`); done(); }
let kept = []; try { kept = readFileSync(AT, 'utf8').trimEnd().split('\n'); } catch (e) { /* none yet: every line is new */ }
const K = new Set(kept), N = new Set(lines), gone = kept.filter(l => !N.has(l)), fresh = lines.filter(l => !K.has(l)); for (const l of gone.slice(0, 12)) note('was  ' + l.slice(0, 200)); for (const l of fresh.slice(0, 12)) note('is   ' + l.slice(0, 200));
check(!gone.length && !fresh.length, `every level is as levels.txt has it (if it is meant: node tools/hands/levels.mjs --write)`, `${gone.length} lines gone, ${fresh.length} new`);
done();
