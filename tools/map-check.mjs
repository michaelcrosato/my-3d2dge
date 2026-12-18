// The map's check: every path and npm script that the files an agent opens first name must exist. Those files are
// CLAUDE.md (the rules and the map) and README.md (the tour). An agent that opens the repository cold goes where they
// point, so a file that was moved, renamed or deleted has to leave them in the same change: a map that names what is
// gone costs every later reader a search. Quick, no browser, no dependencies; npm run test:changed and npm test always
// run it, beside the version, syntax and doctrine checks (tools/test-run.mjs).
// AGENTS.md is a link to CLAUDE.md, so the agents that load AGENTS.md by themselves read the same words (D276): this
// check fails when it is anything else (a Windows checkout without links leaves the text "CLAUDE.md", which passes),
// and says CLAUDE.md's size beside what those agents read of it (Antigravity the first 24,000 bytes, Codex 32 KiB).
//   node tools/map-check.mjs              CLAUDE.md and README.md, and AGENTS.md's link; exit code 1 when a name leads nowhere
//   node tools/map-check.mjs docs/KITS.md other Markdown files, by the same rules
// What it reads, in `code` and in fenced blocks, and as the target of a [link](target):
//   a path    a name under engine/, src/, tools/, docs/, dist/, examples/, vendor/ or .claude/ must be a file or a folder.
//             A pattern (src/starter/<NN>-<genre>.js, docs/HANDOFF-*.md) is held to the folder it names. A path after
//             a colon is a commit's (git show 24aee29:docs/HANDOFF-GENRES.md) and is not read
//   a file    a bare NAME.md, index.html or package.json must be some tracked file's name (DESIGN.md is Emberdeep's)
//   a script  npm run <name> must be one of package.json's scripts (npm test is its "test")
// What is gone is said in words, without its path: the changelog and the decisions log keep the history.
// And the map is whole: every Markdown file in docs/ is named in CLAUDE.md, by its path or by a pattern
// (docs/HANDOFF-*.md), so a new doc is put where an agent will find it.
import { readFileSync, existsSync, readdirSync, lstatSync, readlinkSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const given = process.argv.slice(2).filter(a => !a.startsWith('--'));
const FILES = given.length ? given : ['CLAUDE.md', 'README.md'];
const TOPS = 'engine|src|tools|docs|dist|examples|vendor|\\.claude|\\.github';
// a path inside a span: at its start or after a space, a quote, a bracket or an equals sign (never after a colon or a
// slash: a commit's path, an address); it ends where a pattern begins (< * { [) or the text does
const PATH = new RegExp('(?:^|[\\s"\'(=])/?((?:' + TOPS + ')/[A-Za-z0-9_./-]*)', 'g');
const BARE = /^(?:[A-Z][A-Za-z0-9_-]*\.md|index\.html|package\.json)$/;
const SCRIPT = /\bnpm (?:run ([a-z][a-z0-9:_-]*)|(test)\b)/g;

const scripts = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).scripts || {};
let names = null;   // every tracked file's name, for a bare NAME.md (read once, on the first that needs it)
const tracked = n => {
  if (!names) {
    try { names = new Set(execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 }).split('\n').map(f => basename(f))); }
    catch (e) { names = new Set(); }   // (not a checkout: the handoff package, a zip)
  }
  return !names.size || names.has(n);
};

const problems = [];
let paths = 0, runs = 0;
for (const file of FILES) {
  if (!existsSync(join(root, file))) { problems.push(`${file}: the file itself is missing`); continue; }
  const at = dirname(file);   // (a link's target is read from the file's own folder, then from the root)
  const here = p => existsSync(join(root, p)) || existsSync(join(root, at, p));
  let fenced = false;
  readFileSync(join(root, file), 'utf8').split('\n').forEach((line, i) => {
    const where = `${file}:${i + 1}`;
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; return; }
    const spans = fenced ? [line] : [...line.matchAll(/`([^`]+)`/g)].map(m => m[1]);
    for (const span of spans) {
      for (const m of span.matchAll(PATH)) {
        const next = span[m.index + m[0].length] || '', pattern = '<*{['.includes(next) && next !== '';
        let p = m[1].replace(/[.,;:]+$/, '');   // (a sentence's full stop is not the path's)
        if (pattern) p = p.slice(0, p.lastIndexOf('/') + 1);   // (held to its folder)
        paths++;
        if (!here(p)) problems.push(`${where}: ${p} does not exist`);
      }
      const bare = span.trim();
      if (BARE.test(bare)) { paths++; if (!here(bare) && !tracked(bare)) problems.push(`${where}: no file is named ${bare}`); }
      for (const m of span.matchAll(SCRIPT)) {
        const name = m[1] || m[2];
        runs++;
        if (!(name in scripts)) problems.push(`${where}: package.json has no script "${name}"`);
      }
    }
    if (!fenced) for (const m of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = m[1].replace(/[#?].*$/, '');
      if (!target || /^[a-z][a-z0-9+.-]*:/i.test(m[1])) continue;   // (a place on the page; a web address)
      paths++;
      if (!here(target)) problems.push(`${where}: the link's target ${target} does not exist`);
    }
  });
}

// every doc on the map (the default run only: a file given by name is checked for what it names)
let docs = 0;
if (!given.length && existsSync(join(root, 'CLAUDE.md'))) {
  const named = [...readFileSync(join(root, 'CLAUDE.md'), 'utf8').matchAll(/`(docs\/[^`\s]+)`/g)].map(m => m[1]);
  const covers = (n, f) => n === f || (n.includes('*') && new RegExp('^' + n.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*') + '$').test(f));
  for (const f of readdirSync(join(root, 'docs')).filter(f => f.endsWith('.md')).map(f => 'docs/' + f)) {
    docs++;
    if (!named.some(n => covers(n, f))) problems.push(`CLAUDE.md: ${f} is not on the map (a row of "Find it fast" that says what it answers)`);
  }
}

// AGENTS.md is CLAUDE.md, by a link (the default run only)
let size = '';
if (!given.length) {
  const A = join(root, 'AGENTS.md');
  let link = null; try { link = lstatSync(A).isSymbolicLink() ? readlinkSync(A) : readFileSync(A, 'utf8').trim(); } catch (e) { /* missing */ }
  if (link !== 'CLAUDE.md') problems.push(`AGENTS.md: must be a link to CLAUDE.md (ln -s CLAUDE.md AGENTS.md), so every agent reads one file; it is ${link === null ? 'missing' : 'something else'}`);
  const n = statSync(join(root, 'CLAUDE.md')).size;
  size = `; CLAUDE.md is ${n} bytes${n > 24000 ? ' (Antigravity reads only the first 24,000 of AGENTS.md, its link: put what every agent needs above that)' : ''}`;
}

if (problems.length) {
  console.error(`map: ${problems.length} problem(s). Name what exists; what is gone is said in words, without its path:`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log(`map ok: ${paths} paths and ${runs} npm scripts named in ${FILES.join(', ')} exist${docs ? `; ${docs} docs on the map` : ''}${size}`);
