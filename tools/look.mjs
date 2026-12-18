// Look: pictures from a real browser for a session whose machine has none. GitHub's machines take them
// (.github/workflows/look.yml: Actions, Look, Run workflow, or the API, on any branch) and print them into the job's
// log; this same tool reads them back out of a saved log. So a change can be seen before it merges (CLAUDE.md, Before pushing:
// a change that draws is done when its pictures are looked at) where nothing can open a page.
//   on GitHub:  LOOK_COMMANDS=<one command a line> node tools/look.mjs
//               runs each line after the build, with no shell: only `node tools/<tool>.mjs <arguments>` (check.mjs,
//               filmstrip.mjs, a suite that takes screenshots), a quoted argument kept whole. Then every .png and .jpg
//               written under check-output/ since it began is printed between two marked lines, in base64
//   here:       node tools/look.mjs --read job.log [--out check-output/look]
//               writes the pictures of a saved log (gh api repos/<owner>/<repo>/actions/jobs/<id>/logs > job.log), each
//               checked against the hash its line carries, and says where
//               node tools/look.mjs --selftest    a picture printed and read back, the same bytes (no browser)
// To ask for a look from a shell (the branch must hold the workflow; a second command after a real line break):
//   gh api -X POST repos/<owner>/<repo>/actions/workflows/look.yml/dispatches -f ref=<branch> \
//     -f 'inputs[commands]=node tools/check.mjs "examples/emberdeep.html#playground" --seconds 2'
// A picture over 3 MB, or past 24 MB in all, is named and left out: crop it (filmstrip's --crop) or take fewer.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2), opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const MARK = '@@LOOK', END = '@@LOOK-END', ROW = '@@', WIDE = 3000, MOST = 3 * 2 ** 20, MOST_ALL = 24 * 2 ** 20;
const hashOf = b => createHash('sha256').update(b).digest('hex');

/** a picture as the lines a log carries: its name, size and hash, its bytes in base64, its end */
function printed(name, bytes) {
  const b64 = bytes.toString('base64'), out = [`${MARK} ${name} ${bytes.length} ${hashOf(bytes)}`];
  for (let i = 0; i < b64.length; i += WIDE) out.push(ROW + ' ' + b64.slice(i, i + WIDE));
  out.push(`${END} ${name}`);
  return out;
}
/** the pictures in a log's text (a job's log gives every line a time first: left off): [{ name, bytes, ok }] */
function read(text) {
  const found = []; let cur = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/^\uFEFF?\d{4}-\d\d-\d\dT[\d:.]+Z /, '');
    if (line.startsWith(END + ' ')) { if (cur) { const bytes = Buffer.from(cur.rows.join(''), 'base64'); found.push({ name: cur.name, bytes, ok: bytes.length === cur.size && hashOf(bytes) === cur.hash }); } cur = null; }
    else if (line.startsWith(MARK + ' ')) { const [, name, size, hash] = line.split(' '); cur = { name, size: +size, hash, rows: [] }; }
    else if (cur && line.startsWith(ROW + ' ')) cur.rows.push(line.slice(ROW.length + 1));
  }
  return found;
}
/** a command line as its arguments, a quoted one kept whole ("a b" or 'a b'); null when a quote never closes */
function words(line) {
  const out = []; let cur = '', quote = null, any = false;
  for (const ch of line) {
    if (quote) { if (ch === quote) quote = null; else cur += ch; }
    else if (ch === '"' || ch === "'") { quote = ch; any = true; }
    else if (/\s/.test(ch)) { if (cur || any) out.push(cur); cur = ''; any = false; }
    else cur += ch;
  }
  if (quote) return null;
  if (cur || any) out.push(cur);
  return out;
}
/** every picture under a folder, newest last */
function pictures(dir, since) {
  const out = [];
  const walk = d => { for (const f of readdirSync(d, { withFileTypes: true })) { const p = join(d, f.name); if (f.isDirectory()) walk(p); else if (/\.(png|jpe?g)$/i.test(f.name) && statSync(p).mtimeMs >= since) out.push(p); } };
  if (existsSync(dir)) walk(dir);
  return out.sort((a, b) => statSync(a).mtimeMs - statSync(b).mtimeMs || (a < b ? -1 : 1));
}

if (args.includes('--selftest')) {
  // a small picture's bytes (any bytes do: nothing here draws them), printed as a log has them and read back
  const bytes = Buffer.from(Array.from({ length: 7001 }, (q, i) => (i * 37 + 11) % 256)), log = ['2026-01-01T00:00:00.0000000Z some other line', ...printed('check-output/a/b.png', bytes).map(l => '2026-01-01T00:00:00.0000000Z ' + l), 'the end'].join('\n');
  const got = read(log), w = words('node tools/check.mjs "examples/a b.html#x" --seconds 2');
  const ok = got.length === 1 && got[0].ok && got[0].name === 'check-output/a/b.png' && got[0].bytes.equals(bytes) && w && w.length === 5 && w[2] === 'examples/a b.html#x' && words('node "open') === null;
  // and through a pipe, as a job's log takes it: 6 MB of pictures printed by a process of its own, every byte read back
  // (a process that ends by process.exit() loses what a pipe has not yet taken: the first long look lost 32 of 37 pictures)
  const far = spawnSync(process.execPath, [fileURLToPath(import.meta.url), '--selftest-print'], { encoding: 'utf8', maxBuffer: 64 * 2 ** 20 }), sent = read(far.stdout || '');
  const piped = far.status === 0 && sent.length === 3 && sent.every(p => p.ok && p.bytes.length === 2 * 2 ** 20);
  console.log(ok && piped ? 'look ok: a picture printed and read back, the same bytes; a quoted argument kept whole; 6 MB through a pipe, whole' : 'look FAILED: ' + JSON.stringify({ found: got.length, ok: got[0] && got[0].ok, words: w, piped: sent.length, status: far.status }));
  process.exitCode = ok && piped ? 0 : 1;
}
else if (args.includes('--selftest-print')) {   // (the self-test's other process: three pictures of 2 MB, printed as the commands' are and ended as they end)
  for (let k = 0; k < 3; k++) console.log(printed(`check-output/selftest/${k}.png`, Buffer.from(Array.from({ length: 2 * 2 ** 20 }, (q, i) => (i * 31 + k * 7) % 256))).join('\n'));
  process.exitCode = 0;
}

else if (args.includes('--read')) {
  const file = opt('read'), out = resolve(opt('out', 'check-output/look'));
  if (!file || !existsSync(file)) { console.error('Usage: node tools/look.mjs --read job.log [--out check-output/look]'); process.exit(2); }
  const found = read(readFileSync(file, 'utf8')); let bad = 0;
  for (const p of found) {
    const to = resolve(out, p.name.replace(/^check-output\//, ''));
    if (relative(out, to).startsWith('..') || !p.ok) { bad++; console.log(`  left out: ${p.name} (${p.ok ? 'a path outside the folder' : 'its bytes are not the ones its line names: the log is cut or changed'})`); continue; }
    mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, p.bytes);
    console.log(`  ${relative(process.cwd(), to).split(sep).join('/')}  ${p.bytes.length} B`);
  }
  console.log(found.length ? `${found.length - bad} of ${found.length} pictures written under ${relative(process.cwd(), out).split(sep).join('/') || '.'}` : 'no picture in this log');
  process.exitCode = bad || !found.length ? 1 : 0;
}
else {

// on GitHub (or any machine with a browser): the commands, then the pictures they wrote
const lines = (process.env.LOOK_COMMANDS || '').split(/\r?\n| ;; /).map(l => l.trim()).filter(Boolean);
if (!lines.length) { console.error('LOOK_COMMANDS is empty: one command a line, each `node tools/<tool>.mjs <arguments>`'); process.exit(2); }
const t0 = Date.now() - 1000; let failed = 0;
for (const line of lines) {
  const w = words(line);
  if (!w || w[0] !== 'node' || !/^tools\/[\w.-]+\.mjs$/.test(w[1] || '') || w[1] === 'tools/look.mjs') { console.log(`\n✗ not run: ${line}\n  (only \`node tools/<tool>.mjs <arguments>\`, and no look inside a look)`); failed++; continue; }
  console.log(`\n▶ ${line}`);
  const r = spawnSync(process.execPath, w.slice(1), { stdio: 'inherit' });
  if (r.status !== 0) { failed++; console.log(`  (it ended with code ${r.status}: its pictures, if it wrote any, follow all the same)`); }
}
const found = pictures('check-output', t0); let all = 0, shown = 0;
console.log(`\n${found.length} pictures written under check-output/ by ${lines.length} command${lines.length === 1 ? '' : 's'}:`);
for (const p of found) {
  const bytes = readFileSync(p), name = p.split(sep).join('/');
  if (bytes.length > MOST || all + bytes.length > MOST_ALL) { console.log(`  left out: ${name}, ${bytes.length} B (${bytes.length > MOST ? 'over 3 MB' : 'past 24 MB in all'})`); continue; }
  all += bytes.length; shown++;
  console.log(printed(name, bytes).join('\n'));
}
console.log(`${shown} of ${found.length} pictures printed, ${all} B. Read them out of this log with: node tools/look.mjs --read <the saved log>`);
process.exitCode = failed ? 1 : 0;   // (never process.exit() here: it would end the process before the log's pipe has taken the pictures)
}
