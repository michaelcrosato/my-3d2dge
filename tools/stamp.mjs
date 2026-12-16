// The build stamp, for a copy of the built pages made to share or host: every built page and engine file says
// 'dev-build' where the build goes (My3D2dge.build, the Emberdeep title, its Settings, the Labs page and the home page,
// the Mocap Lab), and this replaces it with '<commit> <date>', so the copy shows exactly which commit it runs. Run it on
// the copy, not on the repository: the repo's own files keep the placeholder, so a rebuild still matches them byte for byte.
// Usage: node tools/stamp.mjs [--commit a1b2c3d] [--date 2026-10-07] [--dry]
//   the commit comes from --commit, else git; the date is today (UTC)
// As a module (tools/package.mjs): stampOf({ commit, date, dirty }) is the stamp, stampText(text, stamp) a text
// stamped; the command runs only when this file is the script run.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
/** the placeholder every built page and engine file carries where the build goes */
export const PLACEHOLDER = 'dev-build';
/** the stamp: '<commit7> <date>', or '<commit7>-dirty <date>' with dirty (sources or built pages not committed); commit
 *  defaults to git's HEAD ('unknown' outside a checkout), date to today (UTC) */
export function stampOf({ commit = '', date = '', dirty = false } = {}) {
  if (!commit) { try { commit = execSync('git rev-parse HEAD', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { commit = 'unknown'; } }
  return commit.slice(0, 7) + (dirty ? '-dirty' : '') + ' ' + (date || new Date().toISOString().slice(0, 10));
}
/** a text with every placeholder replaced by the stamp: { text, n } (n: how many there were) */
export function stampText(s, stamp) {
  const n = s.split(PLACEHOLDER).length - 1;
  return { text: n ? s.replaceAll(PLACEHOLDER, stamp) : s, n };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const opt = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
  const stamp = stampOf({ commit: opt('commit') || '', date: opt('date') || '' });
  const dry = process.argv.includes('--dry');
  // the built files: the home page, the built pages and the engine files (not the sources, not the CMU library's data)
  const files = existsSync(join(root, 'index.html')) ? ['index.html'] : [];
  for (const dir of ['examples', 'dist', 'dist/kits', 'dist/handoff']) {
    if (!existsSync(join(root, dir))) continue;
    for (const f of readdirSync(join(root, dir))) if (/\.(html|js)$/.test(f)) files.push(join(dir, f));
  }
  let n = 0;
  for (const f of files) {
    const { text, n: k } = stampText(readFileSync(join(root, f), 'utf8'), stamp);
    if (!k) continue;
    n += k;
    if (!dry) writeFileSync(join(root, f), text);
    console.log(`${dry ? 'would stamp' : 'stamped'} ${f} (${k})`);
  }
  console.log(`build ${stamp}: ${n} placeholder${n === 1 ? '' : 's'} in ${files.length} files${dry ? ' (dry run)' : ''}`);
}
