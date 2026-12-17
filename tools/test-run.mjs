// The test runner: every suite (npm test), or only the ones that cover what changed (npm run test:changed), with how long
// each took. Changes are read from git against main (committed and not), so a lab change runs the lab's suites and not
// Emberdeep's, and a docs change runs the quick checks only.
//   node tools/test-run.mjs --changed [--base origin/main]   the suites that cover the changed files (the default)
//   node tools/test-run.mjs --all                           every suite, in order (what npm test runs)
//   node tools/test-run.mjs --list                          what --changed would run, and why, without running it
//   node tools/test-run.mjs --list --files a,b              what a change to those files would run
// What counts as changed: source files, not what the build writes (examples/, dist/, index.html) and not the changelog; a file whose
// only changes are version numbers (the bump touches the engine, the docs and the kits) counts as unchanged. A change to
// the engine, the build, the engine's loader or the dependencies runs everything; a change to a module (engine/modules/)
// runs contract, agent and modules, and the kits, kits-node and phone tests (kit3d, in 3D) of the kits that carry it. The quick
// checks (version, syntax, doctrine, map) always run.
// Exit code 1 when a suite fails (all chosen suites run; the failures are listed at the end).
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { modules as allModules, resolve as resolveModules, sliceModules } from './engine-lib.mjs';

const SUITES = [   // [name, command, paths it covers (a prefix, or a whole path)]
  ['version', 'node tools/version.mjs --check', ['*']],
  ['syntax', 'node tools/ed-syntax.mjs --all', ['*']],   // (Emberdeep's parts)
  ['doctrine', 'node tools/doctrine-check.mjs', ['*']],
  ['map', 'node tools/map-check.mjs', ['*']],   // (every path and npm script AGENTS.md, CLAUDE.md and README.md name exists)
  ['ed-words', 'node tools/ed-words.mjs --ids', ['src/emberdeep/', 'src/labs.json', 'tools/ed-words.mjs', 'tools/lines.mjs']],   // (no browser: seconds; Emberdeep's lines files and its code agree, DESIGN.md Words)
  ['ed-controls', 'node tools/ed-controls-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-controls-test.mjs', 'engine/modules/dualsense.js']],
  ['ed-codex', 'node tools/ed-codex-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-codex-test.mjs']],
  ['ed-character', 'node tools/ed-character-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-character-test.mjs', 'tools/character-check.mjs', 'docs/CHARACTERS.md']],
  // the hero's moves (src/emberdeep/24-moves.js, Part G): inert in play (the autopilot with them off and on, step by
  // step) and each reaction when it should, in Chromium (about a minute)
  ['ed-moves', 'node tools/ed-moves-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-moves-test.mjs']],
  ['new-character', 'node tools/new-character.mjs --test', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/new-character.mjs', 'docs/CHARACTERS.md']],
  ['ed-tune', 'node tools/ed-tune-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-tune-test.mjs']],
  ['ed-scenes', 'node tools/ed-scenes-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/assets/sets/emberdeep.js', 'tools/ed-scenes-test.mjs']],
  // Emberdeep in the three test languages (B5 of docs/HANDOFF-52IN1.md): its parts and their lines files, the page, the
  // block's writer; the engine's side (section 6b: E.t, the test languages, the device's font) is the engine's, whose
  // change runs every suite (EVERYTHING, below)
  ['ed-lang', 'node tools/ed-lang-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/lines.mjs', 'tools/ed-lang-test.mjs']],
  // the attract mode's clips (src/emberdeep/91-attract.js, 91-reel.js): each to its end and the same start whatever came
  // before, in Node; then window.attract, the idle, every input that ends it and ?noui in Chromium
  ['ed-reel', 'node tools/ed-reel-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-reel-test.mjs', 'tools/page.mjs', 'engine/modules/hub.js']],   // (no browser: Emberdeep in tools/page.mjs, a few minutes)
  ['ed-attract', 'node tools/ed-attract-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-attract-test.mjs', 'tools/filmstrip.mjs']],
  // several heroes in one world (src/emberdeep/19-heroes.js, 86-party.js, Part H): the census of player 1's literal ED.hero
  // and game.input, one hero alone as before, bot parties of 2 to 4 through depths 1 to 3, the party's rules by hand, one
  // character twice, each mechanic, a split screen's world; then what needs a screen (the HUD's halves and plates, the
  // camera's frame, real keys and pads, the split screen's views)
  ['ed-party-sim', 'node tools/ed-party-sim.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-sim.mjs', 'tools/page.mjs']],   // (no browser: Emberdeep in tools/page.mjs; 30 to 45 minutes)
  ['ed-party', 'node tools/ed-party-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-test.mjs']],   // (five to eight minutes)
  ['bench', 'node tools/agent-bench.mjs --selftest', ['tools/agent-bench']],
  ['standard', 'node tools/standard-test.mjs', ['tools/standard-test.mjs', 'src/starter/', 'src/starter.template.html', 'src/handoff/']],
  ['phone', 'node tools/phone-test.mjs', ['src/starter/', 'tools/phone-test.mjs', 'tools/build.mjs', 'tools/diet.mjs', 'engine/modules/strategy.js', 'tools/fixtures/army.html', 'tools/fixtures/touchless.html']],
  ['kits', 'node tools/kits-test.mjs', ['src/starter/', 'src/starter3d', 'src/starter.template.html', 'src/starter3d.template.html', 'src/assets/sets/', 'tools/kits-test.mjs', 'tools/kit-bots.mjs', 'tools/diet.mjs', 'tools/filmstrip.mjs']],
  ['kits-node', 'node tools/kits-node-test.mjs', ['src/starter/', 'src/starter.template.html', 'src/assets/sets/', 'tools/kits-node-test.mjs', 'tools/kit-bots.mjs', 'tools/page.mjs', 'tools/diet.mjs']],   // (no browser: each 2D kit in a stand-in page, its bot to the end; a few minutes)
  ['contract', 'node tools/contract-test.mjs', ['API.md', 'AI_GUIDE.md', 'API-INDEX.md', 'docs/CLIPS.md', 'src/handoff/', 'src/mocap/mocap.js', 'tools/anim-find.mjs', 'tools/anim-strip.mjs', 'tools/soft-canvas.mjs', 'engine/modules/', 'tools/contract-test.mjs', 'tools/api-index.mjs', 'tools/check.mjs', 'tools/replay.mjs', 'tools/filmstrip.mjs', 'vendor/hub/session.js', 'vendor/hub/round.js']],   // (52in1's client and its round.js: E.Hub's checks run over the one and against the other)
  ['agent', 'node tools/agent-test.mjs', ['API.md', 'AI_GUIDE.md', 'src/mocap/', 'src/starter/', 'engine/modules/', 'tools/agent-test.mjs', 'tools/anim-set.mjs', 'tools/cmu.mjs', 'tools/mocap-lib.mjs']],
  ['motion', 'node tools/motion-test.mjs', ['tools/motion-test.mjs', 'tools/fixtures/motion.html', 'tools/filmstrip.mjs']],
  ['fight', 'node tools/fight-test.mjs', ['engine/modules/fight.js', 'src/starter/55-fighting.js', 'tools/fight-test.mjs']],
  ['players', 'node tools/players-test.mjs', ['tools/players-test.mjs', 'tools/fixtures/players.html', 'tools/filmstrip.mjs']],
  ['traversal', 'node tools/traversal-test.mjs', ['tools/traversal-test.mjs', 'tools/fixtures/traversal.html', 'tools/filmstrip.mjs']],
  ['acrobatics', 'node tools/acrobatics-test.mjs', ['tools/acrobatics-test.mjs']],   // (no browser: the engine in Node)
  ['lively', 'node tools/lively-test.mjs', ['tools/lively-test.mjs']],   // (no browser: the engine in Node)
  ['grab', 'node tools/grab-test.mjs', ['tools/grab-test.mjs']],   // (no browser: the engine in Node)
  ['mover-acrobatics', 'node tools/mover-acrobatics-test.mjs', ['tools/mover-acrobatics-test.mjs']],   // (no browser: the engine in Node)
  ['mover-grab', 'node tools/mover-grab-test.mjs', ['tools/mover-grab-test.mjs']],   // (no browser: the engine in Node)
  ['mover-roll', 'node tools/mover-roll-test.mjs', ['tools/mover-roll-test.mjs']],   // (no browser: the engine in Node)
  ['mover-sweep', 'node tools/mover-sweep-test.mjs', ['tools/mover-sweep-test.mjs']],   // (no browser: the engine in Node)
  ['mover-lively', 'node tools/mover-lively-test.mjs', ['tools/mover-lively-test.mjs']],   // (no browser: the engine in Node)
  ['mover-knock', 'node tools/mover-knock-test.mjs', ['tools/mover-knock-test.mjs']],   // (no browser: the engine in Node)
  ['mover-swim', 'node tools/mover-swim-test.mjs', ['tools/mover-swim-test.mjs']],   // (no browser: the engine in Node)
  ['mover-ledge', 'node tools/mover-ledge-test.mjs', ['tools/mover-ledge-test.mjs']],   // (no browser: the engine in Node)
  ['stomp', 'node tools/stomp-test.mjs', ['tools/stomp-test.mjs']],   // (no browser: the engine in Node)
  ['twirl', 'node tools/twirl-test.mjs', ['tools/twirl-test.mjs']],   // (no browser: the engine in Node)
  ['ride', 'node tools/ride-test.mjs', ['tools/ride-test.mjs']],   // (no browser: the engine in Node)
  ['shove', 'node tools/shove-test.mjs', ['tools/shove-test.mjs']],   // (no browser: the engine in Node)
  ['swing', 'node tools/swing-test.mjs', ['tools/swing-test.mjs']],   // (no browser: the engine in Node)
  ['pole', 'node tools/pole-test.mjs', ['tools/pole-test.mjs']],   // (no browser: the engine in Node)
  ['rail', 'node tools/rail-test.mjs', ['tools/rail-test.mjs']],   // (no browser: the engine in Node)
  ['knock', 'node tools/knock-test.mjs', ['tools/knock-test.mjs']],   // (no browser: the engine in Node)
  ['lookat', 'node tools/lookat-test.mjs', ['tools/lookat-test.mjs']],   // (no browser: the engine in Node)
  ['lively-head', 'node tools/lively-head-test.mjs', ['tools/lively-head-test.mjs']],   // (no browser: the engine in Node)
  ['views', 'node tools/views-test.mjs', ['engine/modules/mode7.js', 'engine/modules/road.js', 'tools/views-test.mjs', 'tools/fixtures/views.html', 'tools/filmstrip.mjs']],
  ['modules', 'node tools/modules-test.mjs', ['engine/modules/', 'tools/fixtures/', 'tools/modules-test.mjs', 'tools/api-index.mjs', 'tools/doctrine-check.mjs', 'tools/contract-test.mjs', 'tools/agent-test.mjs', 'tools/version.mjs']],
  ['clips', 'node tools/clips-test.mjs', ['src/mocap/', 'src/handoff/clips/', 'engine/my-3d2dge.js', 'engine/my-3d2dge-agent.js', 'tools/clips-test.mjs', 'tools/anim-find.mjs', 'tools/anim-strip.mjs', 'tools/anim-set.mjs', 'tools/soft-canvas.mjs', 'tools/mocap-lib.mjs', 'tools/lines.mjs']],   // (no browser: the engine in Node)
  ['mocap', 'node tools/mocap-test.mjs', ['src/mocap/', 'src/mocap.template.html', 'src/mocap.game.js', 'tools/mocap-test.mjs', 'tools/mocap-lib.mjs', 'tools/anim-']],
  ['ed-clips', 'node tools/ed-clips-test.mjs', ['src/emberdeep/', 'src/mocap/', 'tools/ed-clips-test.mjs']],
  ['determinism', 'node tools/determinism-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/starter/', 'src/starter.template.html', 'tools/filmstrip.mjs', 'tools/determinism-test.mjs']],
  ['replay', 'node tools/replay-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/starter/', 'src/starter.template.html', 'src/labs.template.html', 'tools/play.mjs', 'tools/replay.mjs', 'tools/replay-test.mjs']],
  ['assets', 'node tools/assets-test.mjs', ['docs/ASSETS.md', 'docs/ASSET-IMPORT.md', 'tools/assets-test.mjs', 'tools/asset-', 'src/assets/']],
  ['labs', 'node tools/labs-test.mjs', ['src/', 'tools/routes.json', 'tools/play.mjs', 'tools/labs-test.mjs']],
  // Emberhold's Lantern Quarter and the houses you walk into (docs/HANDOFF-MUSEUM.md, section 5): the town, going in and
  // out, the museum, the routes, the Workshop, and the play file's home (D139: its boot, the list, the returns, the budgets)
  ['quarter', 'node tools/quarter-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'src/labs.json', 'tools/play.mjs', 'tools/lines.mjs', 'tools/lines-scan.mjs', 'tools/routes.json', 'tools/quarter-test.mjs']],
  ['audio', 'node tools/audio-test.mjs', ['engine/modules/songs.js', 'engine/modules/rhythm.js', 'tools/audio-test.mjs', 'tools/fixtures/audio.html']],
  ['stress', 'node tools/stress-test.mjs', ['src/stress.', 'engine/modules/mode7.js', 'tools/routes.json', 'tools/stress-test.mjs']],
  // 52in1's checker on Emberdeep's page and the play file, offline: every source either page carries (the play file every
  // page, the kits' modules, the 3D engine and its libraries, the card the kits inline; the core is EVERYTHING's)
  ['catalogue', 'node tools/catalogue-test.mjs', ['src/', 'engine/modules/', 'engine/my-3d2dge-3d.js', 'API.md', 'vendor/', 'tools/play.mjs', 'tools/lines.mjs', 'tools/catalogue-test.mjs', 'tools/vendor-hub.mjs']],   // (no browser: seconds)
  // 52in1 sessions (E.Hub and E.HubWorld, engine/modules/hub.js and hub-world.js): 52in1's own round, bridges and
  // client with the modules and their fixture, headless; then 52in1's harness in Chromium on the fixture, both
  // editions, and on the play file and Emberdeep's page (the quick tier; the whole of hub-check's plan on the play file,
  // which 52in1 has, and Emberdeep's finish when the hub's files change, and in npm test); Emberdeep's round driven step by step in the scripted hub (ed-hub)
  ['hub-sim', 'node tools/hub-sim.mjs', ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'tools/hub-sim.mjs', 'tools/fixtures/hub.html']],   // (no browser: seconds)
  ['hub', 'node tools/hub-test.mjs --quick', ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/hub-test.mjs', 'tools/fixtures/hub.html', 'tools/fixtures/hub-host.html', 'tools/play.mjs']],
  ['ed-hub', 'node tools/ed-hub-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub.js', 'tools/ed-hub-test.mjs', 'tools/fixtures/hub-host.html', 'tools/play.mjs']],
  // Emberdeep's shared world (98-net.js): the built page four times over in 52in1's round, headless, each copy played by its
  // autopilot, against the host's (and everything its world makes filed for the other copies); then in Chromium, in the scripted hub
  ['ed-net-sim', 'node tools/hub-sim.mjs --page examples/emberdeep.html --quick', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'engine/modules/hub.js', 'tools/hub-sim.mjs', 'tools/hub-page.mjs', 'tools/page.mjs']],   // (no browser: a minute)
  ['ed-net-census', 'node tools/hub-sim.mjs --page examples/emberdeep.html --census', ['src/emberdeep/', 'tools/hub-page.mjs']],   // (no browser: three minutes)
  ['ed-net', 'node tools/ed-net-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'tools/ed-net-test.mjs', 'tools/fixtures/hub-host.html']],
  ['hub-full', 'node tools/hub-test.mjs', ['vendor/hub/']],   // (every mode at every count: about twenty-five minutes)
  // the package for 52in1 (tools/package.mjs, Part L of docs/HANDOFF-52IN1.md): written under check-output/ (stamped
  // -dirty before a commit), its game held to the play file by 52in1's checker on the package (offline), and its three covers
  // taken and checked (Chromium, about a minute): what makes it (its clock is filmstrip's), and what its covers show
  // (the title, the staged scenes, the deep link #scene/ and the play file passing it on, the Hall of the Road's route)
  ['package', 'node tools/package.mjs --out check-output/package --test', ['tools/package.mjs', 'tools/stamp.mjs', 'tools/filmstrip.mjs', 'tools/catalogue-test.mjs', 'tools/vendor-hub.mjs', 'vendor/hub/', 'src/emberdeep/91-reel.js', 'src/emberdeep/91-attract.js', 'src/emberdeep/90-scenes.js', 'src/emberdeep/99-start.js', 'src/emberdeep/56-town.js', 'src/emberdeep/57-quarter.js', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/play.mjs']],
  ['kit3d', 'node tools/kit3d-test.mjs', ['engine/my-3d2dge-3d.js', 'src/starter3d', 'vendor/three-', 'vendor/rapier', 'tools/routes.json', 'API.md', 'tools/kit3d-test.mjs', 'tools/vendor-3d.mjs', 'tools/diet.mjs', 'src/handoff/', 'tools/check.mjs']]
];
// changes that run everything: the engine (every page and suite uses it), the build, the engine's loader (every tool's),
// the dependencies (package.json: installs keep no lockfile, and a bump that changes only its version counts as
// unchanged; or a lockfile if one comes); not the 3D engine (only the 3D starter and kits load it: kit3d covers it) and
// not a module (only the reference editions and the kits that name it carry it: MODULE below)
const EVERYTHING = ['engine/', 'tools/build.mjs', 'tools/slim.mjs', 'tools/engine-lib.mjs', 'tools/browser.mjs', 'package.json', 'package-lock.json'], NOT_EVERYTHING = ['engine/my-3d2dge-3d.js', 'engine/modules/'];
// a module's file (engine/modules/<name>.js) and the kits that carry it: the slices that name it, or a module that needs it
const MODULE = /^engine\/modules\/([a-z0-9-]+)\.js$/;
function carriers(names) {
  const all = allModules(), out = { '2d': [], '3d': [] };
  for (const [dir, kind] of [['src/starter', '2d'], ['src/starter3d', '3d']]) for (const f of readdirSync(dir).filter(f => /^[1-8]\d-.+\.js$/.test(f))) {
    let mods = []; try { mods = resolveModules(sliceModules(readFileSync(dir + '/' + f, 'utf8')), all).map(m => m.name); } catch (e) { /* a module gone: its kits are the build's to report */ }
    if (mods.some(m => names.includes(m))) out[kind].push(f.replace(/^\d+-|\.js$/g, ''));
  }
  return out;
}
// what is not a source: the build's output, the changelog, test pictures
const IGNORE = ['examples/', 'dist/', 'index.html', 'check-output/', 'CHANGELOG.md'];

const args = process.argv.slice(2), opt = k => args.includes('--' + k);
const baseArg = args.includes('--base') ? args[args.indexOf('--base') + 1] : null;
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();

/** the changed source files since base (committed, staged, unstaged, untracked), minus version-only changes */
function changedFiles() {
  if (args.includes('--files')) return { base: 'given', files: args[args.indexOf('--files') + 1].split(',').filter(f => !IGNORE.some(p => f.startsWith(p))) };
  let base = baseArg;
  if (!base) { try { execFileSync('git', ['fetch', '-q', 'origin', 'main'], { stdio: 'ignore', timeout: 20000 }); } catch (e) { /* offline: the last fetched main */ } base = 'origin/main'; }
  const mb = git('merge-base', 'HEAD', base);
  const files = new Set([...git('diff', '--name-only', mb).split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')].filter(Boolean));
  const out = [];
  for (const f of files) {
    if (IGNORE.some(p => f.startsWith(p))) continue;
    if (versionOnly(mb, f)) continue;
    out.push(f);
  }
  return { base: mb.slice(0, 7), files: out.sort() };
}
/** true when every changed line of a tracked file differs only in its version numbers */
function versionOnly(base, f) {
  let d; try { d = git('diff', '-U0', base, '--', f); } catch (e) { return false; }
  if (!d) return false;   // (untracked: new)
  const norm = l => l.slice(1).replace(/\d+\.\d+\.\d+/g, 'V'), minus = [], plus = [];
  for (const l of d.split('\n')) {
    if (l.startsWith('---') || l.startsWith('+++')) continue;
    // (package.json: only its own version line; a dependency's new version is a dependency change)
    if (f === 'package.json' && /^[-+]/.test(l) && !/^\s*"version":/.test(l.slice(1))) return false;
    if (l.startsWith('-')) minus.push(norm(l)); else if (l.startsWith('+')) plus.push(norm(l));
  }
  return minus.length === plus.length && minus.sort().join('\n') === plus.sort().join('\n');
}
const covers = (paths, f) => paths.some(p => p === '*' || f === p || f.startsWith(p)) && !(paths === EVERYTHING && NOT_EVERYTHING.some(p => f === p || f.startsWith(p)));

let chosen, why = {};
if (opt('all')) chosen = SUITES;
else {
  const { base, files } = changedFiles(), all = files.some(f => covers(EVERYTHING, f));
  console.log(`changed since ${base}: ${files.length ? files.join(', ') : 'nothing but version numbers, the build\'s output or the changelog'}`);
  // a module changed: the kits, kits-node and phone tests of the 2D kits that carry it, kits and kit3d for a 3D kit that does (unless
  // something else asks for the whole suite)
  const mods = files.map(f => (MODULE.exec(f) || [])[1]).filter(Boolean), kits = mods.length ? carriers(mods) : null;
  chosen = SUITES.filter(([name, , paths]) => {
    if (all || paths[0] === '*') { why[name] = all ? 'everything (' + files.filter(f => covers(EVERYTHING, f)).join(', ') + ')' : 'always'; return true; }
    const hit = files.filter(f => covers(paths, f)); if (hit.length) why[name] = hit.slice(0, 3).join(', ') + (hit.length > 3 ? ' and ' + (hit.length - 3) + ' more' : '');
    return hit.length > 0;
  }).map(s => s.slice());
  if (kits && !all) for (const [name, ids] of [['phone', kits['2d']], ['kits', [...kits['2d'], ...kits['3d'].map(k => '3d-' + k)]], ['kits-node', kits['2d']], ['kit3d', kits['3d']]]) {
    if (chosen.some(s => s[0] === name) || !ids.length) continue;
    const suite = SUITES.find(s => s[0] === name).slice(); if (name !== 'kit3d') suite[1] += ' ' + ids.join(' ');
    chosen.push(suite); why[name] = 'the kits that carry ' + mods.join(', ') + ': ' + ids.join(', ');
  }
  chosen.sort((a, b) => SUITES.findIndex(s => s[0] === a[0]) - SUITES.findIndex(s => s[0] === b[0]));
  for (const [name] of chosen) console.log(`  ${name.padEnd(13)} ${why[name]}`);
  const skipped = SUITES.filter(s => !chosen.some(c => c[0] === s[0])).map(s => s[0]);
  if (skipped.length) console.log(`  skipped: ${skipped.join(', ')}`);
}
if (opt('list')) process.exit(0);

// build first (what the suites open), then each chosen suite in order
const t0 = Date.now(), times = [], failed = [];
const run = (name, cmd) => {
  const t = Date.now(); console.log(`\n▶ ${name}: ${cmd}`);
  const r = spawnSync(cmd, { shell: true, stdio: 'inherit' });
  const s = (Date.now() - t) / 1000; times.push([name, s, r.status === 0]); if (r.status !== 0) failed.push(name);
  return r.status === 0;
};
if (!run('build', 'node tools/build.mjs')) { console.error('the build failed'); process.exit(1); }
for (const [name, cmd] of chosen) run(name, cmd);
const fmt = s => s >= 60 ? Math.floor(s / 60) + ' min ' + Math.round(s % 60) + ' s' : s.toFixed(1) + ' s';
console.log('\n' + times.map(([n, s, ok]) => `${ok ? 'ok  ' : 'FAIL'} ${n.padEnd(13)} ${fmt(s)}`).join('\n'));
console.log(`${failed.length ? 'FAILED: ' + failed.join(', ') : 'all passed'} in ${fmt((Date.now() - t0) / 1000)}${opt('all') ? '' : ' (' + chosen.length + ' of ' + SUITES.length + ' suites)'}`);
process.exit(failed.length ? 1 : 0);
