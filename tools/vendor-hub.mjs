// Vendors 52in1's own files into vendor/hub/ (git show c90d6af:docs/HANDOFF-52IN1.md, call 4; D147): the session client a game pastes
// unmodified as its first script (session.js: the AI Hub Session Protocol), the harness that tests a game in each online
// mode (harness.html, with the bridge, the round and the motion checks it loads), the catalogue's checker (catalogue-check.mjs) and their
// licence (MIT). The one code in a game that this repository did not write, and the tools that judge a game as the hub
// will: pinned by sha256 here, so a page carries the client byte for byte (the hub swaps an unmodified copy for each new
// version) and a check runs offline. Upgrading is a deliberate change: run with --update, read what changed in 52in1's
// standards (https://52in1.com/lib/hub/README.md, catalogue.md, languages.md), copy the new pins it prints into PINS.
// Usage: node tools/vendor-hub.mjs              fetch the files from 52in1 and write vendor/hub/ (refused where one differs from its pin)
//        node tools/vendor-hub.mjs --from <dir>  the same from a folder holding them (a checkout of 52in1: its lib/hub/)
//        node tools/vendor-hub.mjs --update      fetch them whatever their pins, write them, and print the new pins
//        node tools/vendor-hub.mjs --check       verify vendor/hub/ against the pins (no network; tools/catalogue-test.mjs runs it)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve as resolvePath } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
/** where the files come from, the day they were last read there, the client's version, and each file's pin */
export const HUB = {
  dir: 'vendor/hub', source: 'https://52in1.com/lib/hub/', fetched: '2026-12-29', client: '1.6.0', license: 'MIT',
  note: 'AI Hub Session Protocol v1 (client 1.6.0), AI Hub Catalogue v1 and its checker, as 52in1 published them. session.js is pasted unmodified as the first script of a page that plays sessions (hub:session 1); harness.html loads bridge.js and round.js beside it; catalogue-check.mjs runs with node (no dependencies).',
  PINS: {
    'session.js': '1b41a0ebc2d732fc9bed0130c5894c45cc326f8fb3ab47f8ad11c58b010159f6',
    'harness.html': 'f51955044ee9ec3a012fba863ce027fa436974c353f6a5a23be7a738c5fbfe95',
    'bridge.js': 'c6dd12fad2df37baab39c9cda234560cb80382a8edb8d8299e8ea7706b390c35',
    'round.js': '8670adebe700d0ab7b4a515ac2130c67bc51c3028777e689990496305fc9678a',
    'smooth.js': '3c9f100e0968c2611c28cde54790d5353b04c1e7dede0437fe13f51738a570d3',
    'catalogue-check.mjs': '603caf8087301b66c6b3297553822c1e40c99e3daeabca85def5d67ce0e8fcb0',
    LICENSE: '8cef5e5cd1e7e5310ae7ed27b245d5abc3f8e8e4bc05e1731dcfa710d58d2d53'
  }
};
const sha = buf => createHash('sha256').update(buf).digest('hex');

/** the problems with vendor/hub/ as it is on disk: a file missing or not its pin, a VERSION.json that disagrees ([] when all is well) */
export function checkHub() {
  const bad = [], out = join(root, HUB.dir);
  for (const [name, pin] of Object.entries(HUB.PINS)) {
    const p = join(out, name);
    if (!existsSync(p)) bad.push(HUB.dir + '/' + name + ': missing (node tools/vendor-hub.mjs)');
    else if (sha(readFileSync(p)) !== pin) bad.push(HUB.dir + '/' + name + ': not the pinned file (its sha256 differs from tools/vendor-hub.mjs PINS): never edited by hand');
  }
  let v = null; try { v = JSON.parse(readFileSync(join(out, 'VERSION.json'), 'utf8')); } catch (e) { bad.push(HUB.dir + '/VERSION.json: missing or not JSON'); }
  if (v) for (const [name, pin] of Object.entries(HUB.PINS)) if (!v.files || !v.files[name] || v.files[name].sha256 !== pin) bad.push(HUB.dir + '/VERSION.json: ' + name + ' is not the pin tools/vendor-hub.mjs holds');
  return bad;
}

/** a file's bytes from 52in1, or from a folder holding them */
async function get(name, from) {
  if (from) return readFileSync(join(resolvePath(from), name));
  const r = await fetch(HUB.source + name, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(HUB.source + name + ': ' + r.status + ' ' + r.statusText);
  return Buffer.from(await r.arrayBuffer());
}

if (resolvePath(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), at = a.indexOf('--from'), from = at < 0 ? null : a[at + 1], update = a.includes('--update');
  if (a.includes('--check')) {
    const bad = checkHub();
    if (bad.length) { console.error('vendor hub check FAILED:\n  ' + bad.join('\n  ')); process.exit(1); }
    console.log(`vendor hub check passed: ${Object.keys(HUB.PINS).length} files of ${HUB.source} (client ${HUB.client}, read ${HUB.fetched})`);
  } else {
    const got = {}, wrong = [];
    for (const name of Object.keys(HUB.PINS)) { got[name] = await get(name, from); if (sha(got[name]) !== HUB.PINS[name]) wrong.push(name); }
    if (wrong.length && !update) {
      console.error(`vendor hub: ${wrong.join(', ')} differ${wrong.length === 1 ? 's' : ''} from ${wrong.length === 1 ? 'its pin' : 'their pins'}: 52in1 has published a new version. Read what changed in its standards, then run node tools/vendor-hub.mjs --update and copy the new pins into PINS`);
      process.exit(1);
    }
    const out = join(root, HUB.dir); mkdirSync(out, { recursive: true });
    const files = {};
    for (const [name, buf] of Object.entries(got)) { writeFileSync(join(out, name), buf); files[name] = { bytes: buf.length, sha256: sha(buf) }; }
    const client = (/^\/\*! aihub-session (\S+)/.exec(got['session.js'].toString('utf8')) || [])[1] || '?';
    writeFileSync(join(out, 'VERSION.json'), JSON.stringify({ source: HUB.source, fetched: update ? new Date().toISOString().slice(0, 10) : HUB.fetched, client, license: HUB.license, note: HUB.note, files }, null, 2) + '\n');
    console.log('vendored', Object.entries(files).map(([n, f]) => `${n} ${(f.bytes / 1024).toFixed(0)} KB`).join(', '), '->', HUB.dir, '(client ' + client + ')');
    if (update) console.log('the pins (PINS in tools/vendor-hub.mjs; and client and fetched in HUB):\n' + Object.entries(files).map(([n, f]) => `    ${/^\w+$/.test(n) ? n : `'${n}'`}: '${f.sha256}'`).join(',\n'));
  }
}
