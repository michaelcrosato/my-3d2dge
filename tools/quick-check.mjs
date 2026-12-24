// The repository's quick checks: no browser, a second or two, run with every change (npm run test:changed and npm test
// run it first, beside the version, syntax and map checks).
//   node tools/quick-check.mjs          every check; exit code 1 on a failure
// 1. assets: no binary file in the repository but fonts. A binary is a file with a zero byte in its first 8 KB, or a
//    picture, sound, model or archive by its extension: make it in code or as readable data instead.
// 2. the API boundary: engine-private members (names starting with _ that engine/my-3d2dge.js defines) used outside
//    engine/, or by a module (engine/modules/: a module uses only the core's public API).
// 3. the API index: API-INDEX.md is what tools/api-index.mjs makes of the engine today (node tools/build.mjs writes it),
//    every public name in it has a description, and it answers the lookups of tools/api-index-lookups.json. And the card
//    (API.md), the manual every agent reads first, names only what is there: the engine's names and its sections.
//    And a name is given once (3b): two sections built side by side can each define a call, an action or a pose of one name.
// 4. no code in a comment: a // comment at the end of a line of the sources whose text ends with a statement (a call or
//    an assignment after the comment's closing parenthesis, then a ;) has swallowed code that was meant to run.
// 5. the docs' lines: at most 400 characters in the Markdown that agents search (tables, code and the plans aside). A search
//    returns whole lines: one line of DESIGN.md was 6,775 characters long, and three agents' changes met on it.
// 6. the files the docs name are there (the plans, docs/HANDOFF-*.md, aside: they name what is to come).
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, openSync, readSync, closeSync, statSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { modules as allModules } from './engine-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(join(root, f), 'utf8');
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const problems = [], notes = [];
const fail = (part, m) => problems.push(`${part}: ${m}`);

/* 1. assets */
const FONTS = ['.woff2', '.woff', '.ttf', '.otf'];
const BINARY_EXT = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.ico', '.wav', '.mp3', '.ogg', '.flac', '.glb', '.fbx', '.blend', '.bin', '.wasm', '.zip', '.gz', '.mp4', '.webm'];
const APPROVED = [f => FONTS.includes(extname(f).toLowerCase())];
{
  let files = [];
  try { files = [...git('ls-files').split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')].filter(Boolean); }
  catch (e) { notes.push('assets: not a git checkout, skipped'); }
  const binary = f => {
    if (BINARY_EXT.includes(extname(f).toLowerCase())) return true;
    const p = join(root, f); if (!existsSync(p) || !statSync(p).isFile()) return false;
    const fd = openSync(p, 'r'), buf = Buffer.alloc(8192), n = readSync(fd, buf, 0, buf.length, 0); closeSync(fd);
    return buf.subarray(0, n).includes(0);
  };
  const found = files.filter(f => existsSync(join(root, f)) && binary(f)), approved = found.filter(f => APPROVED.some(ok => ok(f)));
  for (const f of found) if (!approved.includes(f)) fail('assets', `${f} is a binary file: make it in code or as readable data (a binary the owner approves goes in APPROVED here)`);
  console.log(`1. assets: ${approved.length} approved binary file(s)${approved.length ? ' (' + approved.join(', ') + ')' : ''}${found.length > approved.length ? ', ' + (found.length - approved.length) + ' not approved' : ''}`);
}

/* 2. the API boundary */
// what the engine keeps private: every _name it assigns, calls or defines as a member
const ENGINE = read('engine/my-3d2dge.js');
const PRIVATE = new Set([...ENGINE.matchAll(/(?:\bthis\.|^\s+|[{,]\s*)(_[A-Za-z]\w*)\s*(?:=[^=]|\(|:)/gm)].map(m => m[1]));
// private names that have a public twin now: a new use is pointed at it
const PROMOTED = {
  _w: 'rig.worldOffset(p)', _lastView: 'rig.lastView', _pose: 'rig.solvePose()', _build: 'game.lights.refresh()',
  _composite: 'r.actorNow(x, y, z, drawFn, o)', _fail: 'game.fail(where, err)', _isFront: 'map.isFront(cx, cy, view)',
  _levels: 'game.audio.applyVolume()', _note: 'game.shownNote'
};
const walk = d => readdirSync(join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
{
  const MODULE_FILES = [...allModules().values()].map(m => m.file);
  let n = 0;
  for (const f of [...walk('src').filter(f => /\.(js|html)$/.test(f) && !f.startsWith('src/mocap/sets/') && !f.startsWith('src/assets/sets/')), ...MODULE_FILES]) {
    const code = read(f).split('\n').map(l => /^\s*\*/.test(l) ? '' : l.replace(/(^|\s)\/\/.*$/, '')).join('\n');   // comments may name them
    const seen = new Set();
    for (const m of code.matchAll(/(?<!\bthis)\.(_[A-Za-z]\w*)\b/g)) {
      if (!PRIVATE.has(m[1]) || seen.has(m[1])) continue;
      seen.add(m[1]); n++;
      fail('boundary', `${f} uses the engine's private ${m[1]}: ` + (PROMOTED[m[1]] ? `use ${PROMOTED[m[1]]}` : `use the public API, or make ${m[1]} public (the engine, API.md)`));
    }
  }
  console.log(`2. the API boundary: ${n ? n + ' use(s) of engine-private members' : 'nothing outside engine/ uses its private members'}`);
}

/* 3. the API index, and the card's names by it */
{
  const { build, render, names, lookupReport } = await import(pathToFileURL(join(root, 'tools/api-index.mjs')).href), r = build(), want = render(r), lk = lookupReport(want);
  const have = existsSync(join(root, 'API-INDEX.md')) ? read('API-INDEX.md') : '';
  if (r.missing.length) fail('index', `${r.missing.length} public name(s) have no description (a doc comment above, or a // comment at the end of its line): ${r.missing.slice(0, 10).map(m => m.key).join(', ')}${r.missing.length > 10 ? ', ...' : ''}. node tools/api-index.mjs --missing lists them: document each, or make it private (_)`);
  if (have !== want) fail('index', 'API-INDEX.md is not what the engine gives today: run node tools/build.mjs (it writes the index)');
  for (const p of lk.problems) fail('index', p);
  // the card's names: `E.x`, then `game.x`, `hero.x`, `rig.x`, ... by what each name of an instance stands for there
  const card = read('API.md'), own = new Map(), add = (c, n) => own.set(c, (own.get(c) || new Set()).add(n)), wrong = new Set();
  for (const e of r.entries) { const p = e.key.split(/[#.]/); for (let k = 1; k < p.length; k++) add(p.slice(0, k).join('.'), p[k].split(' ')[0]); }
  const BODIES = ['Mover', 'Platformer', 'Body'], IS = { E: ['E'], px: ['E.px'], game: ['Game'], input: ['Input'], cam: ['Game.cam'], r: ['Renderer'], map: ['TileMap'], level: ['PlatformMap'], hero: BODIES, mover: BODIES, rig: ['Humanoid'], audio: ['ChipAudio'],
    lights: ['Lighting'], particles: ['Particles'], talk: ['Dialog'], menu: ['Menu'], ui: ['Shell'], flow: ['FlowField'], shots: ['Bullets'], slash: ['Attack'], mind: ['Suspicion'], wheel: ['Wheel'], use: ['Use'] };
  const ELSEWHERE = new Set(['E.World3D', 'game.js', 'r.viewport', 'rig.clips', 'hero.bumped']);   // (the 3D engine's; a file; set while the screen is split; mocap.js's; set by the level's move)
  const has = (cs, n) => cs.some(c => own.has(c) && own.get(c).has(n));
  for (const m of card.matchAll(/(?<![\w.'/-])(?:game\.)?([A-Za-z]\w*)\.([A-Za-z]\w*)/g)) if (IS[m[1]] && !has(IS[m[1]], m[2]) && !ELSEWHERE.has(m[1] + '.' + m[2])) wrong.add(m[1] + '.' + m[2]);
  // the bodies' tables: every option, call and field of a row is the body's own (or the thing's it names), its sections the engine's
  const secs = new Set([...ENGINE.matchAll(/^ \* (\d+[a-z]?)\. [A-Z]/gm)].map(m => m[1])); let rows = 0;
  for (const l of card.split('\n')) {
    const c = l.split('|').map(x => x.trim()); if (c.length !== 6 || !/^\d/.test(c[4])) continue;   // (| what | does | read | section |)
    rows++; for (const m of (c[1] + ' ' + c[3]).matchAll(/`([a-zA-Z]\w*)/g)) if (!has(BODIES, m[1]) && !['thrown', 'crashed', 'pull'].includes(m[1])) wrong.add('hero.' + m[1]);
    for (const n of c[4].split(', ')) if (!secs.has(n)) wrong.add('section ' + n);
  }
  if (rows < 20) fail('card', `only ${rows} rows of the bodies' tables were read: their form has changed (| option | what | read | section |)`);
  for (const m of card.matchAll(/\((\d\d?[a-z]?(?:, \d\d?[a-z]?)*)[);]/g)) for (const n of m[1].split(', ')) if (/[a-z]$/.test(n) && !secs.has(n)) wrong.add('section ' + n);
  if (wrong.size) fail('card', `API.md names what the engine does not have: ${[...wrong].join(', ')}. Correct the card (or document the name in the engine, so the index has it)`);
  console.log(`3. the API index: ${names(r)} public names, ${r.missing.length ? r.missing.length + ' without a description' : 'every one described'}${have === want ? '' : ', out of date'}; ${lk.line}`);
}

/* 3b. a name is given once */
// two sections written side by side can each give the engine a call, an action, a pose or a thing of one name: the later takes the place of the
// earlier without a word (E.together and the action 'pounce' did, December 2026). The engine is run with those tables watched
{
  const twice = []; let src = ENGINE;
  for (const [n, from] of [['E', "const E = { version: '"], ['ACTIONS', 'const ACTIONS = {'], ['HUMANOID_POSES', 'const HUMANOID_POSES = {'], ['GESTURES', 'const GESTURES = {'], ['HUMANOID_THINGS', 'const HUMANOID_THINGS = {']]) {
    const i = src.indexOf(from), k = i + `const ${n} = `.length, j = src.indexOf('};', i); if (i < 0 || j < 0) { fail('names', `the engine's table ${n} is not where this check looks for it (${from})`); continue; }
    src = src.slice(0, k) + `watched('${n}', ` + src.slice(k, j + 1) + ')' + src.slice(j + 1);
  }
  const watched = (n, table) => new Proxy(table, { set(t, k, v) { if (Object.hasOwn(t, k) && t[k] !== v && t[k] !== null) twice.push(n + '.' + String(k)); t[k] = v; return true; } });
  const ctx = { console: { log() {}, warn() {}, error() {} }, watched }; ctx.window = ctx; vm.createContext(ctx); vm.runInContext(src, ctx);
  if (twice.length) fail('names', `given twice in engine/my-3d2dge.js, the later in the earlier one's place: ${twice.join(', ')}. Give one of the two another name`);
}

/* 4. no code in a comment */
// a // comment put at the end of a line in the middle of it leaves what follows commented out: the code never runs, and
// nothing else notices (it happened four times in the Mode 7 kits, v0.102.0 and v0.103.0, and to a station's reset() in the Playground)
{
  const CODE = /\)\s+(?:(?:if|for|while|return|const|let|var|new)\b|[A-Za-z_$][\w$.\[\]]*\s*(?:(?:[-+*/%&|^]|\*\*|<<|>>>?|&&|\|\||\?\?)?=(?!=)|\+\+|--|\(|\.\w+\()).*[;}],?\s*$/;   // (after the comment's closing parenthesis: a statement, or a method of a block and its comma, to the line's end)
  let n = 0, seen = 0;
  const scan = d => { for (const e of readdirSync(join(root, d), { withFileTypes: true })) { const f = d + '/' + e.name; if (e.isDirectory()) scan(f); else if (f.endsWith('.js')) {
    seen++; read(f).split('\n').forEach((l, i) => { const t = l.trim(), c = l.indexOf('//'); if (c < 0 || t.startsWith('//') || t.startsWith('*') || /https?:/.test(l)) return;
      if (CODE.test(l.slice(c + 2).trim())) { n++; fail('comments', `${f}:${i + 1}: code after a // comment never runs: move the comment to the end of the line (${l.slice(c, c + 90).trim()}...)`); } }); } } };
  for (const d of ['engine', 'src']) scan(d);
  console.log(`4. code in comments: ${n ? n + ' line(s) whose comment swallowed code' : 'none'} (${seen} source files)`);
}

/* 5. the docs' lines; 6. the files they name */
{
  const list = (d, deep) => readdirSync(join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? (deep ? list(d + '/' + e.name, deep) : []) : e.name.endsWith('.md') && !e.name.startsWith('HANDOFF-') ? [d + '/' + e.name] : []);
  const docs = ['API.md', 'AI_GUIDE.md', ...list('docs'), ...list('src', true), ...list('engine', true)], MOST = 400; let long = 0;
  for (const f of docs) { let code = false; read(f).split('\n').forEach((l, i) => {
    if (/^\s*```/.test(l)) code = !code; else if (!code && l.length > MOST && !/^\s*\|/.test(l)) { long++; fail('lines', `${f}:${i + 1}: ${l.length} characters on one line: break it at its sentences, indented as its item is (the page reads the same)`); } }); }
  console.log(`5. the docs' lines: ${long ? long + ' too long' : 'none over ' + MOST + ' characters'} (${docs.length} files)`);
  // a blank (<name>, NN) or a * stands for any: its folder is looked for. A line with `git show` names what is gone, .gitignore's folders are
  // made on each machine, and another repository's path starts with its name
  const made = read('.gitignore').split('\n').filter(l => l.includes('/')); let named = 0, gone = 0;
  for (const f of ['CLAUDE.md', 'README.md', ...docs]) read(f).split('\n').forEach((l, i) => { if (!l.includes('git show')) for (const m of l.matchAll(/(?<![\w./:>-])(?:src|docs|tools|engine|examples|dist|vendor)\/[\w./<>*-]+/g)) {
    const p = m[0].replace(/[.,;:>]+$/, ''), any = p.search(/[<*]|NN/); named++;
    if (!made.some(d => p.startsWith(d)) && !existsSync(join(root, any < 0 ? p : p.slice(0, p.lastIndexOf('/', any) + 1)))) { gone++; fail('paths', `${f}:${i + 1} names ${p}, which is not there`); } } });
  console.log(`6. the files the docs name: ${gone ? gone + ' of ' + named + ' not there' : 'all ' + named + ' there'}`);
}

for (const n of notes) console.log('   note: ' + n);
if (problems.length) { console.error('quick check FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('quick checks ok');
