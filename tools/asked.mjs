// What a suite is asked for by name: --only a,b and its kin (--heroes, --mechs, --mode ...), held to the names there are. A name that is none of them, an option the
// suite has not and a word that belongs to nothing end the run at once with the right ones, exit code 2. Without this a misspelled name ran nothing and
// said "all passed" in under a second, and a misspelled option ran everything.
//   import { asked, options, refuse } from './asked.mjs';
//   options(['only', 'page', 'depths'], ['-v']);             every option the suite has, first of all: those that take a value, then those that stand alone.
//                                                            --help prints the suite's own header
//   const ONLY = asked('only', ['inert', 'casts', 'lively']);   the names given, in the suite's own order; every name without the option
//   if (ONLY.includes('inert')) await inert();
//   asked('heroes', heroes, 'hero')                          what they are, for the line that refuses one: no hero "conan"
//   refuse('--depths is 3 or 1-15')                          the same end for whatever else the line has wrong
//   const names = share(all)                                 --part 2/3 taken off the line, and that share of the list: a share there is not, or one with nothing in it, is refused
// node tools/asked.mjs --selftest   each suite of Emberdeep's that takes names, given one it has not (no browser: a few seconds; node tools/build.mjs first)
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ME = basename(process.argv[1] || 'node').replace(/\.mjs$/, ''), line = () => process.argv.slice(2);
/** the run ends here: what is wrong with the line that started it */
export function refuse(why) { console.error(`${ME}: ${why}`); process.exit(2); }
/** the line held to the options there are */
export function options(valued, flags = []) {
  const args = line(), all = [...valued.map(o => `--${o} <...>`), ...flags].join(', ');
  if (args.includes('--help')) { console.log(readFileSync(process.argv[1], 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '')); process.exit(0); }
  for (let i = 0; i < args.length; i++) {
    const a = args[i]; if (flags.includes(a)) continue;
    if (!a.startsWith('--') || !valued.includes(a.slice(2))) refuse(`${a.startsWith('-') ? 'no option' : 'nothing asks for'} "${a}". There are ${all}`);
    if (args[++i] === undefined || /^--[a-z]/.test(args[i])) refuse(`${a} wants a value`);
  }
}
/** the names behind an option, each one of all, in all's order; all of them without the option */
export function asked(option, all, what = 'part') {
  const args = line(), i = args.indexOf('--' + option); if (i < 0) return all.slice();
  const want = String(args[i + 1] || '').split(',').map(s => s.trim()).filter(Boolean), odd = want.filter(n => !all.includes(n));
  if (!want.length || odd.length) refuse(`${odd.length ? `no ${what} ${odd.map(n => `"${n}"`).join(', ')}` : `--${option} names nothing`}. There ${all.length === 1 ? 'is' : 'are'} ${all.join(', ')}`);
  return all.filter(n => want.includes(n));
}
/** one share of a list by --part i/n (i from 1 to n), every nth name from the ith; all of it without the option */
export function share(all, args = line()) {
  const i = args.indexOf('--part'); if (i < 0) return all.slice();
  const m = /^(\d+)\/(\d+)$/.exec(args[i + 1] || ''), [part, of] = m ? [+m[1], +m[2]] : [0, 0];
  if (part < 1 || part > of) refuse(`--part is i/n, i from 1 to n: 2/3, not "${args[i + 1] || ''}"`);
  const mine = all.filter((n, k) => k % of === part - 1);
  if (!mine.length) refuse(`--part ${part}/${of} of ${all.length} name${all.length === 1 ? '' : 's'} is none at all`);
  return mine;
}

/* ---- its own check: every suite below is started with a name it has not, and one with an option it has not ---- */
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1] && line().includes('--selftest')) {
  const at = f => join(dirname(fileURLToPath(import.meta.url)), f), t0 = Date.now(), bad = [], CASES = [   // [the line, what its answer must name]
    ['ed-moves-test.mjs --only swmi', /no part "swmi".*inert, casts.*swim/], ['ed-moves-test.mjs --only carry,swmi', /no part "swmi"/], ['ed-moves-test.mjs --depths three', /--depths/], ['ed-moves-test.mjs --olny swim', /no option "--olny".*--only/],
    ['ed-party-sim.mjs --only nonsense', /no part "nonsense".*census.*parties:2.*split/], ['ed-party-sim.mjs --only mechs --mechs podwer', /no mechanic "podwer".*powder/], ['ed-net-test.mjs --only 99', /no group "99".*1, 2, 3/],
    ['ed-hud-test.mjs --only phon', /no part "phon".*phone, mouse/], ['ed-rider-test.mjs --fiel game', /no option "--fiel".*--file/],
    ['ed-controls-test.mjs --only dekc', /no part "dekc".*desk, phone/], ['ed-character-test.mjs --only moves,viod', /no part "viod".*moves, void/], ['determinism-test.mjs --only emberdeep-viod', /no case "emberdeep-viod".*emberdeep-void/], ['hub-sim.mjs --mode goast', /no mode "goast".*ghost/], ['hub-sim.mjs --mode parallel --players 4', /no round/], ['hub-sim.mjs --only ghost', /no option "--only".*--mode/],
    ['hub-sim.mjs --page examples/emberdeep.html --play coop', /no way to play "coop".*co-op, versus/], ['ed-party-test.mjs --only splti', /no part "splti".*split/], ['memory-test.mjs --only claps', /no part "claps".*calls/],
    ['stations-test.mjs --part 0/1', /--part is i\/n.*"0\/1"/], ['stations-test.mjs hearth --part 2/2', /is none at all/], ['stations-test.mjs hearht', /no suite "hearht".*hearth/], ['moves-test.mjs --part 2/1', /--part is i\/n/], ['moves-test.mjs --part', /--part is i\/n/]];
  const given = (a, f) => { const was = process.argv; process.argv = [was[0], was[1], ...a]; try { return f().join(' '); } finally { process.argv = was; } }, abc = () => asked('only', ['a', 'b', 'c']);
  if (given([], abc) !== 'a b c' || given(['--only', 'c,a'], abc) !== 'a c' || given(['--page', 'x', '--only', 'b'], abc) !== 'b') bad.push('all of them without the option, else the ones asked for in the suite\'s order');
  const total = CASES.length, run = ([cmd, re]) => new Promise(done => {
    const [f, ...a] = cmd.split(' '), p = spawn(process.execPath, [at(f), ...a], { stdio: ['ignore', 'pipe', 'pipe'] }), stop = setTimeout(() => p.kill(), 20000); let out = '';   // (one that goes on has refused nothing)
    for (const s of [p.stdout, p.stderr]) s.on('data', d => { out += d; });
    p.on('close', code => { clearTimeout(stop); if (code !== 2 || !re.test(out)) bad.push(`${cmd}: exit ${code}, ${out.trim().split('\n').pop().slice(0, 200) || 'nothing said'}`); done(); });
  });
  await Promise.all(Array.from({ length: 3 }, async () => { for (let c; (c = CASES.shift());) await run(c); }));
  console.log(bad.length ? 'asked FAILED:\n  ' + bad.join('\n  ') : `asked ok in ${((Date.now() - t0) / 1000).toFixed(1)} s: ${total} lines with a name or an option that is none, each refused with the right ones`); process.exit(bad.length ? 1 : 0);
}
