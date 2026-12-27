// The hands suite: Emberdeep's rules for what bodies do to each other and what hands do in the deep (docs/HANDOFF-HANDS.md),
// each on the built page with no browser. A suite is a file of its own in tools/hands/, its header its manual (what it holds
// and how), on the folder's library (tools/hands/lib.mjs: a depth with nothing in it but what the test puts there, a hero
// played by the test's hand, the world stepped by hand). This runs them in turn in one process, as tools/moves-test.mjs does
// the engine's: a file dropped into the folder runs with the others, so whoever adds a move or a thing adds a file and
// touches no list. node tools/hands/<name>.mjs runs one alone.
// Usage: node tools/build.mjs, then node tools/ed-hands-test.mjs [name ...] [--part 1/3] [--file <a built page>]
//        (needs no browser; every one named runs, or a third of them all; exit code 1 when one fails, 2 for a name that is no suite)
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { clean } from './hands/lib.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'hands'), all = readdirSync(dir).filter(f => f.endsWith('.mjs') && f !== 'lib.mjs').map(f => f.slice(0, -4)).sort();
const args = process.argv.slice(2), fileAt = args.indexOf('--file'); if (fileAt >= 0) args.splice(fileAt, 2);   // (the page: lib.mjs reads it off the same line)
const at = args.indexOf('--part'), [part, of] = at >= 0 ? args.splice(at, 2)[1].split('/').map(Number) : [1, 1];
const names = (args.length ? args : all).filter((n, i) => i % of === part - 1), unknown = names.filter(n => !all.includes(n));
if (unknown.length) { console.error(`ed-hands: no suite ${unknown.join(', ')} in tools/hands/ (${all.join(', ')})`); process.exit(2); }

// a suite ends with done(), which calls process.exit(code): here that ends its turn, not the run
const exit = process.exit, t0 = Date.now(), ran = [];
class Ended { constructor(code) { this.code = code; } }
for (const name of names) {
  console.log(`\n▶ ${name} (tools/hands/${name}.mjs)`);
  const t = Date.now(); let code = null; clean();
  process.exit = c => { throw new Ended(c || 0); };
  try { await import(pathToFileURL(join(dir, name + '.mjs')).href); }
  catch (e) { if (e instanceof Ended) code = e.code; else { code = 1; console.log(`  FAIL ${name} threw: ${e && e.stack || e}`); } }
  finally { process.exit = exit; }
  if (code === null) { code = 1; console.log(`  FAIL ${name} ended without done(): its last line says how it went`); }
  ran.push({ name, ok: code === 0, s: (Date.now() - t) / 1000 });
}
const failed = ran.filter(d => !d.ok);
console.log('\n' + ran.map(d => `${d.ok ? 'ok  ' : 'FAIL'} ${d.name.padEnd(17)} ${d.s.toFixed(1)} s`).join('\n'));
console.log(failed.length ? `\ned-hands: FAILED ${failed.map(d => d.name).join(', ')} (${failed.length} of ${ran.length})` : `\ned-hands: all ${ran.length} passed in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
exit(failed.length ? 1 : 0);
