// The engine as the tools load it: the core (engine/my-3d2dge.js), then its modules (engine/modules/<name>.js: one
// general system each, in a file of its own that loads after the core; engine/modules/README.md says how one is
// written). Every tool that runs the engine, or reads its manuals, takes them from here, so they all see the same one.
// A module's header (/*! ... */) is its manual. Its first lines say what it is and which modules it needs:
//   my-3D2dge module ARCADE v0.60.0: the coin-op's frame: scores, lives, credits, turns, the attract mode
//   https://github.com/michaelcrosato/my-3d2dge (MIT License)
//   Loads after engine/my-3d2dge.js. Needs: no other module.
// ("Needs: hub." for one built on another.)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const CORE = 'engine/my-3d2dge.js', MODULES = 'engine/modules';
const read = f => readFileSync(join(root, f), 'utf8');

/** a source's manual: its header comment (/*! ... *\/), as written; '' without one */
export const manualOf = src => { const m = /^\/\*![\s\S]*?\*\//.exec(src); return m ? m[0] : ''; };
/** a manual's fenced examples (```js name ... ```): [{ name, code }] (an unnamed one is #1, #2, ...) */
export const examplesOf = text => [...text.matchAll(/```js( [\w-]+)?\n([\s\S]*?)\n```/g)].map((m, i) => ({ name: (m[1] || '').trim() || '#' + (i + 1), code: m[2] }));

/** every module, by name: { name, file (from the repository's root), src, manual, about, needs: [names] }. A module's
 *  name is its file's */
export function modules() {
  const out = new Map();
  for (const f of readdirSync(join(root, MODULES)).filter(f => /^[a-z][a-z0-9-]*\.js$/.test(f)).sort()) {
    const name = f.slice(0, -3), file = MODULES + '/' + f, src = read(file), manual = manualOf(src);
    const head = new RegExp('^\\/\\*!\\s*\\nmy-3D2dge module ' + name.toUpperCase() + ' v[\\d.]+: (.+)\\n').exec(manual);
    if (!head) throw new Error(`${file}: its manual starts "/*!" then "my-3D2dge module ${name.toUpperCase()} v<version>: what it is" (engine/modules/README.md)`);
    const needs = /^Loads after engine\/my-3d2dge\.js\. Needs: (no other module|[a-z0-9, -]+)\./m.exec(manual);
    if (!needs) throw new Error(`${file}: its manual's third line says "Loads after engine/my-3d2dge.js. Needs: no other module." (or the modules it needs)`);
    out.set(name, { name, file, src, manual, about: head[1], needs: needs[1] === 'no other module' ? [] : needs[1].split(/,\s*/) });
  }
  for (const m of out.values()) for (const n of m.needs) if (!out.has(n)) throw new Error(`${m.file}: needs the module ${n}, which isn't in ${MODULES}/`);
  return out;
}

/** the modules a list of names needs, in load order: each after the ones it needs; names: 'all', or an array */
export function resolve(names = 'all', all = modules()) {
  const want = names === 'all' ? [...all.keys()] : names, out = [], seen = new Set();
  const add = (n, path) => {
    const m = all.get(n); if (!m) throw new Error(`no module named ${n} (${MODULES}/ has ${[...all.keys()].join(', ') || 'none'})`);
    if (path.includes(n)) throw new Error(`the modules need each other in a circle: ${path.concat(n).join(' -> ')}`);
    if (seen.has(n)) return; seen.add(n);
    for (const d of m.needs) add(d, path.concat(n));
    out.push(m);
  };
  for (const n of want) add(n, []);
  return out;
}

/** the engine's source followed by its modules (all of them, by default; [] for none), as one script */
export const engineSource = (names = 'all') => [read(CORE), ...resolve(names).map(m => m.src)].join('\n');

/** the engine run in a vm context of its own, as a page's scripts would run it: its My3D2dge. o.console replaces the
 *  console; o.modules picks the modules ('all', by default); o.globals are the page's own (a stubbed navigator) */
export function load(o = {}) {
  const ctx = Object.assign({ console: o.console || console }, o.globals); vm.createContext(ctx);
  vm.runInContext(read(CORE), ctx, { filename: CORE });
  for (const m of resolve(o.modules || 'all')) vm.runInContext(m.src, ctx, { filename: m.file });
  return ctx.My3D2dge;
}

/** two views of a game's own beside the ready-made ones, straight on and tilted 55 degrees and 25 ('steep', 'low'), for what must hold in any view there may be: the engine they were added to, back */
export function ownViews(E) { E.VIEWS.steep = new E.View('steep', 'Steep', 0, 55, 1.5, 1.35); E.VIEWS.low = new E.View('low', 'Low', 0, 25, 1.5, 1); return E; }

/** the modules a slice names in its header ("@modules arcade dualsense"), from its source: [names] */
export const sliceModules = src => { const m = /@modules ([a-z0-9 -]+)/.exec(src.slice(0, src.indexOf('*/') + 2)); return m ? m[1].trim().split(/\s+/) : []; };
