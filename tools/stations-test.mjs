// The stations suite: the playground's stations (src/emberdeep/93-playground.js), each held to its move in the built page, in Chromium on a clock that moves only when it is told to, so a
// busy machine gives the same numbers as a calm one. A station's suite is a file of its own in tools/stations/, its header its manual, on the folder's library
// (tools/stations/lib.mjs: his address, a walk up to a thing from each side at three sizes, a press on the frame its prompt shows, the word that rises, a
// picture). This runs them in turn in one process with one browser, as tools/moves-test.mjs runs the engine's: a file dropped into the folder runs with the others, so whoever
// adds a station adds a file and touches no list. (The older stations' cases are parts 10 to 28 of tools/ed-playground-test.mjs, most of them in real time.)
//   all       every station that has an address, whether or not it has a file: he stands there, and it says in words what it is and how
//   hearth    a thing used by a prompt: the one to copy for one;  vault  a move made at a run, with no prompt
// node tools/stations/<name>.mjs runs one alone. Pictures: check-output/stations/.
// Usage: node tools/build.mjs, then node tools/stations-test.mjs [name ...] [--part 1/3] [--file <a built page>]
//        (every one named runs, or a third of them all; exit code 1 when one fails, 2 for a name that is no suite)
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { close } from './stations/lib.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'stations'), all = readdirSync(dir).filter(f => f.endsWith('.mjs') && f !== 'lib.mjs').map(f => f.slice(0, -4)).sort();
const args = process.argv.slice(2), file = args.indexOf('--file'); if (file >= 0) args.splice(file, 2);   // (the page: the library reads it off the same line)
const at = args.indexOf('--part'), [part, of] = at >= 0 ? args.splice(at, 2)[1].split('/').map(Number) : [1, 1], unknown = args.filter(n => !all.includes(n));
if (unknown.length) { console.error(`stations: no suite ${unknown.join(', ')} in tools/stations/ (${all.join(', ')})`); process.exit(2); }
const names = (args.length ? args : all).filter((n, i) => i % of === part - 1);

// a suite ends with done(), which calls process.exit(code): here that ends its turn, not the run
const exit = process.exit, t0 = Date.now(), ran = [];
class Ended { constructor(code) { this.code = code; } }
for (const name of names) {
  console.log(`\n▶ ${name} (tools/stations/${name}.mjs)`);
  const t = Date.now(); let code = null;
  process.exit = c => { throw new Ended(c || 0); };
  try { await import(pathToFileURL(join(dir, name + '.mjs')).href); }
  catch (e) { if (e instanceof Ended) code = e.code; else { code = 1; console.log(`  FAIL ${name} threw: ${e && e.stack || e}`); } }
  finally { process.exit = exit; }
  if (code === null) { code = 1; console.log(`  FAIL ${name} ended without done(): its last line says how it went`); }
  ran.push({ name, ok: code === 0, s: (Date.now() - t) / 1000 });
}
await close();
const failed = ran.filter(d => !d.ok);
console.log('\n' + ran.map(d => `${d.ok ? 'ok  ' : 'FAIL'} ${d.name.padEnd(17)} ${d.s.toFixed(1)} s`).join('\n'));
console.log(failed.length ? `\nstations: FAILED ${failed.map(d => d.name).join(', ')} (${failed.length} of ${ran.length})` : `\nstations: all ${ran.length} passed in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
exit(failed.length ? 1 : 0);
