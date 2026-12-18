// The test runner: every suite (npm test), or only the ones that cover what changed (npm run test:changed), with how long
// each took. Changes are read from git against main (committed and not), so a lab change runs the lab's suites and not
// Emberdeep's, and a docs change runs the quick checks only.
//   node tools/test-run.mjs --changed [--base origin/main]   the suites that cover the changed files (the default)
//   node tools/test-run.mjs --all                           every suite, in order (what npm test runs)
//   node tools/test-run.mjs --list                          what --changed would run, and why, and about how long, without running it
//   node tools/test-run.mjs --list --files a,b              what a change to those files would run (package.json counts as its dependencies)
//   --jobs N    so many suites at a time (by default what the machine has room for: one for every five threads and every
//               2.5 GB free, six at most; 1 runs them one after another, on the screen)
//   --again     every suite chosen, though it has passed on this very tree already
//   --shard i/n one share of the chosen jobs, for machines that run side by side (GitHub's: .github/workflows/tests.yml); with --list it
//               says the share and runs nothing
//   --waiting   the suites that rest for the owner's word too (WAITING, below): neither --all nor --changed chooses one without it
// Beside others, a suite writes to check-output/test-run/<suite>.log and its line comes as it ends; the ones that time
// real sound or frames (alone, below) run last, by themselves; and what failed beside others runs once more alone, on the
// screen: only that counts, and the summary names it, for its test to be mended. A pass is remembered for the tree it was
// made on (in git's own folder), so npm test on main just after a merge runs only what its branch did not: nothing, when
// the change ran every suite and main had not moved.
// What counts as changed: source files, not what the build writes (examples/, dist/, index.html) and not the changelog; a file whose
// only changes are version numbers (the bump touches the engine, the docs and the kits) counts as unchanged. A change to
// the engine, the build, the engine's loader or the dependencies runs everything (package.json's scripts are none: a change to
// them alone runs the quick checks); a change to a module (engine/modules/) runs contract, agent and modules, and the kits,
// kits-node and phone tests (kit3d, in 3D) of the kits that carry it; an asset set (src/assets/sets/) the kits and kits-node
// tests of the kits that inline it; a doc in a folder of code (a .md under src/ or engine/: Emberdeep's DESIGN.md and
// TUNING.md) only a suite that names it whole (DOC, below). The longest suites have a quick form, which --changed runs
// unless the suite's own files changed (quick and full, in the table); --all runs the whole. The quick checks (version,
// syntax, doctrine, map) always run.
// Exit code 1 when a suite fails (all chosen suites run; the failures are listed at the end).
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { closeSync, copyFileSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { cpus, freemem } from 'node:os';
import { join, resolve } from 'node:path';
import { modules as allModules, resolve as resolveModules, sliceModules } from './engine-lib.mjs';

// [name, command, paths it covers (a prefix, or a whole path), { mins: about how long it takes, measured six at a time (.1
// without one: seconds): the first run on a machine deals its jobs by it, the shares are dealt by it and --list adds it up;
// parts: the arguments of the parts it runs in, side by side; alone: it times real sound or frames; quick: its shorter form
// ({ args added to the command, parts, mins }), what --changed runs unless one of full's paths changed (its own files, where
// what the quick form leaves out could break); --all runs the whole }]
const SUITES = [
  ['version', 'node tools/version.mjs --check', ['*']],
  ['syntax', 'node tools/ed-syntax.mjs --all', ['*']],   // (Emberdeep's parts)
  ['doctrine', 'node tools/doctrine-check.mjs', ['*']],
  ['map', 'node tools/map-check.mjs', ['*']],   // (every path and npm script AGENTS.md, CLAUDE.md and README.md name exists)
  ['look', 'node tools/look.mjs --selftest', ['tools/look.mjs', '.github/workflows/look.yml']],   // (no browser: seconds; a picture printed into a log and read back out of it)
  ['ed-words', 'node tools/ed-words.mjs --ids', ['src/emberdeep/', 'src/labs.json', 'tools/ed-words.mjs', 'tools/lines.mjs']],   // (no browser: seconds; Emberdeep's lines files and its code agree, DESIGN.md Words)
  ['ed-controls', 'node tools/ed-controls-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-controls-test.mjs', 'engine/modules/dualsense.js'], { mins: 3, alone: true }],
  ['ed-codex', 'node tools/ed-codex-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-codex-test.mjs'], { mins: .7 }],
  ['ed-character', 'node tools/ed-character-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-character-test.mjs', 'tools/character-check.mjs'], { mins: 2.5 }],
  // the hero's moves (src/emberdeep/24-moves.js, Part G): inert in play (the autopilot with them off and on, step by
  // step) and each reaction when it should, in Chromium (about a minute)
  ['ed-moves', 'node tools/ed-moves-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-moves-test.mjs'], { mins: 2.5 }],
  // the playground (src/emberdeep/93-playground.js, under the Gallery): every hero in both versions, the side course, the
  // Clips reel and its addresses, on a phone too, in Chromium (about a minute)
  ['ed-playground', 'node tools/ed-playground-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/mocap/', 'tools/ed-playground-test.mjs'], { mins: 1.8 }],
  ['new-character', 'node tools/new-character.mjs --test', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/new-character.mjs'], { mins: 1.4 }],
  ['ed-tune', 'node tools/ed-tune-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-tune-test.mjs']],
  ['ed-scenes', 'node tools/ed-scenes-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/assets/sets/emberdeep.js', 'tools/ed-scenes-test.mjs'], { mins: .3 }],
  // Emberdeep in the three test languages (B5 of git show c90d6af:docs/HANDOFF-52IN1.md): its parts and their lines files, the page, the
  // block's writer; the engine's side (section 6b: E.t, the test languages, the device's font) is the engine's, whose
  // change runs every suite (EVERYTHING, below)
  ['ed-lang', 'node tools/ed-lang-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/lines.mjs', 'tools/ed-lang-test.mjs'], { mins: 12 }],
  // the attract mode's clips and the moments (src/emberdeep/91-attract.js, 91-reel.js): each to its end and the same start
  // whatever came before, in Node
  ['ed-reel', 'node tools/ed-reel-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-reel-test.mjs', 'tools/page.mjs', 'engine/modules/hub.js'], { mins: 7 }],   // (no browser: Emberdeep in tools/page.mjs)
  // window.attract in Chromium: its API, every clip from the title (its time, its first frames lit), idle, every input that
  // ends it, real time on a slow processor, ?noui. Quick: two clips (a boss's depth, the town) and no real time; ed-reel
  // plays every clip to its end, with no browser, on every change to Emberdeep
  ['ed-attract', 'node tools/ed-attract-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-attract-test.mjs', 'tools/filmstrip.mjs'],
    { mins: 16, quick: { args: '--only molten-throne,lantern-quarter --skip 6', mins: 5 }, full: ['src/emberdeep/90-scenes.js', 'src/emberdeep/91-attract.js', 'src/emberdeep/91-reel.js', 'tools/ed-attract-test.mjs', 'tools/filmstrip.mjs'] }],
  // several heroes in one world (src/emberdeep/19-heroes.js, 86-party.js, Part H): the census of player 1's literal ED.hero
  // and game.input, one hero alone as before, bot parties of 2 to 4 through depths 1 to 3, the party's rules by hand, one
  // character twice, each mechanic, a split screen's world; then what needs a screen (the HUD's halves and plates, the
  // camera's frame, real keys and pads, the split screen's views). Quick: the census, one hero alone, a party of two, the
  // rules, twins and halves; the whole when the party's own files change
  ['ed-party-sim', 'node tools/ed-party-sim.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-sim.mjs', 'tools/page.mjs'],
    { mins: 44, parts: ['--only parties:4', '--only parties:3,alone', '--only parties:2,rules', '--only mechs', '--only split,twins,halves,census', '--only versus'],
      quick: { mins: 12, parts: ['--only census,twins,halves,rules', '--only parties:2', '--only alone'] }, full: ['src/emberdeep/19-heroes.js', 'src/emberdeep/85-join.js', 'src/emberdeep/86-party.js', 'src/emberdeep/87-versus.js', 'src/emberdeep/88-split.js', 'tools/ed-party-sim.mjs', 'tools/page.mjs'] }],   // (no browser: Emberdeep in tools/page.mjs; forty minutes of work, in six parts of ten or less)
  ['ed-party', 'node tools/ed-party-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-test.mjs'], { mins: 8 }],
  ['bench', 'node tools/agent-bench.mjs --selftest', ['tools/agent-bench']],
  ['standard', 'node tools/standard-test.mjs', ['tools/standard-test.mjs', 'src/starter/', 'src/starter.template.html', 'src/handoff/'], { mins: .25 }],
  ['phone', 'node tools/phone-test.mjs', ['src/starter/', 'tools/phone-test.mjs', 'tools/build.mjs', 'tools/fixtures/touchless.html'], { mins: 1.7 }],
  ['kits', 'node tools/kits-test.mjs', ['src/starter/', 'src/starter3d', 'src/starter.template.html', 'src/starter3d.template.html', 'tools/kits-test.mjs', 'tools/kit-bots.mjs', 'tools/filmstrip.mjs'], { mins: 1.4 }],
  ['kits-node', 'node tools/kits-node-test.mjs', ['src/starter/', 'src/starter.template.html', 'tools/kits-node-test.mjs', 'tools/kit-bots.mjs', 'tools/page.mjs'], { mins: .3 }],   // (no browser: each 2D kit in a stand-in page, its bot to the end; under a minute)
  ['contract', 'node tools/contract-test.mjs', ['API.md', 'AI_GUIDE.md', 'API-INDEX.md', 'docs/ASSETS.md', 'docs/CLIPS.md', 'src/handoff/', 'src/handoff/README.md', 'src/handoff/kits/README.md', 'src/mocap/mocap.js', 'tools/anim-find.mjs', 'tools/anim-strip.mjs', 'tools/soft-canvas.mjs', 'engine/modules/', 'tools/contract-test.mjs', 'tools/api-index.mjs', 'tools/check.mjs', 'tools/replay.mjs', 'tools/filmstrip.mjs', 'vendor/hub/session.js', 'vendor/hub/round.js'], { mins: .5 }],   // (the cards' examples and paths, the handoff package's two READMEs as it holds them; 52in1's client and its round.js: E.Hub's checks run over the one and against the other)
  ['agent', 'node tools/agent-test.mjs', ['API.md', 'AI_GUIDE.md', 'src/mocap/', 'src/starter/', 'engine/modules/', 'tools/agent-test.mjs', 'tools/anim-set.mjs', 'tools/cmu.mjs', 'tools/mocap-lib.mjs'], { mins: .6 }],
  ['motion', 'node tools/motion-test.mjs', ['tools/motion-test.mjs', 'tools/fixtures/motion.html', 'tools/filmstrip.mjs']],   // (the white fade and the screen filter: seconds)
  ['players', 'node tools/players-test.mjs', ['tools/players-test.mjs', 'tools/fixtures/players.html', 'tools/filmstrip.mjs'], { mins: .2 }],
  ['traversal', 'node tools/traversal-test.mjs', ['tools/traversal-test.mjs', 'tools/fixtures/traversal.html', 'tools/filmstrip.mjs'], { mins: .6 }],
  // the engine's bodies move by move (E.Platformer's, E.Mover's, the Humanoid's head): each move's suite a file of tools/moves/,
  // all of them run in turn in one process
  ['moves', 'node tools/moves-test.mjs', ['tools/moves-test.mjs', 'tools/moves/'], { mins: 3 }],   // (no browser: the engine in Node)
  ['views', 'node tools/views-test.mjs', ['engine/modules/mode7.js', 'tools/views-test.mjs', 'tools/fixtures/views.html', 'tools/filmstrip.mjs'], { mins: .5 }],
  ['modules', 'node tools/modules-test.mjs', ['engine/modules/', 'tools/fixtures/', 'tools/modules-test.mjs', 'tools/api-index.mjs', 'tools/doctrine-check.mjs', 'tools/contract-test.mjs', 'tools/agent-test.mjs', 'tools/version.mjs', 'tools/test-run.mjs'], { mins: .3 }],   // (and the runner's choice for a module: --list)
  ['clips', 'node tools/clips-test.mjs', ['src/mocap/', 'src/handoff/clips/', 'engine/my-3d2dge.js', 'engine/my-3d2dge-agent.js', 'tools/clips-test.mjs', 'tools/anim-find.mjs', 'tools/anim-strip.mjs', 'tools/anim-set.mjs', 'tools/soft-canvas.mjs', 'tools/mocap-lib.mjs', 'tools/lines.mjs']],   // (no browser: the engine in Node)
  ['mocap', 'node tools/mocap-test.mjs', ['src/mocap/', 'src/mocap.template.html', 'src/mocap.game.js', 'tools/mocap-test.mjs', 'tools/mocap-lib.mjs', 'tools/anim-'], { mins: 2.8 }],
  ['ed-clips', 'node tools/ed-clips-test.mjs', ['src/emberdeep/', 'src/mocap/', 'tools/ed-clips-test.mjs'], { mins: .75 }],
  ['determinism', 'node tools/determinism-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/starter/', 'src/starter.template.html', 'tools/fixtures/players.html', 'tools/filmstrip.mjs', 'tools/determinism-test.mjs'], { mins: 1.4 }],
  ['replay', 'node tools/replay-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/starter/', 'src/starter.template.html', 'src/labs.template.html', 'src/labs.json', 'tools/fixtures/players.html', 'tools/play.mjs', 'tools/replay.mjs', 'tools/replay-test.mjs'], { mins: 2.2 }],
  ['assets', 'node tools/assets-test.mjs', ['tools/assets-test.mjs', 'tools/asset-', 'src/assets/']],
  ['labs', 'node tools/labs-test.mjs', ['src/', 'tools/routes.json', 'tools/play.mjs', 'tools/labs-test.mjs'], { mins: 1.9 }],
  // Emberhold's Lantern Quarter and the houses you walk into (git show c90d6af:docs/HANDOFF-MUSEUM.md, section 5): the town, going in and
  // out, the museum, the routes, the Workshop, and the play file's home (D139: its boot, the list, the returns)
  ['quarter', 'node tools/quarter-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'src/labs.json', 'tools/play.mjs', 'tools/lines.mjs', 'tools/lines-scan.mjs', 'tools/routes.json', 'tools/quarter-test.mjs'], { mins: 1.6 }],
  ['audio', 'node tools/audio-test.mjs', ['tools/audio-test.mjs', 'tools/fixtures/audio.html'], { mins: 3.4, alone: true }],
  ['stress', 'node tools/stress-test.mjs', ['src/stress.', 'engine/modules/mode7.js', 'tools/routes.json', 'tools/stress-test.mjs'], { mins: .2 }],
  // 52in1's checker on Emberdeep's page and the play file, offline: every source either page carries (the play file every
  // page, the kits' modules, the 3D engine and its libraries, the card the kits inline; the core is EVERYTHING's)
  ['catalogue', 'node tools/catalogue-test.mjs', ['src/', 'engine/modules/', 'engine/my-3d2dge-3d.js', 'API.md', 'vendor/', 'tools/play.mjs', 'tools/lines.mjs', 'tools/catalogue-test.mjs', 'tools/vendor-hub.mjs']],   // (no browser: seconds)
  // 52in1 sessions (E.Hub and E.HubWorld, engine/modules/hub.js and hub-world.js): 52in1's own round, bridges and
  // client with the modules and their fixture, headless; then 52in1's harness in Chromium on the fixture, both
  // editions, and on the play file and Emberdeep's page: the whole of hub-check's plan on the play file, which 52in1 has,
  // and Emberdeep's finish (every mode at every count, about twenty minutes), quick on --changed (four minutes) but when
  // 52in1's files or the test change; Emberdeep's round driven step by step in the scripted hub (ed-hub)
  ['hub-sim', 'node tools/hub-sim.mjs', ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'tools/hub-sim.mjs', 'tools/fixtures/hub.html'], { mins: .4 }],   // (no browser: seconds)
  ['hub', 'node tools/hub-test.mjs', ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/hub-test.mjs', 'tools/fixtures/hub.html', 'tools/fixtures/hub-host.html', 'tools/play.mjs'],
    { mins: 21, quick: { args: '--quick', mins: 4.4 }, full: ['vendor/hub/', 'tools/hub-test.mjs'] }],
  ['ed-hub', 'node tools/ed-hub-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub.js', 'tools/ed-hub-test.mjs', 'tools/fixtures/hub-host.html', 'tools/play.mjs'], { mins: 5.5 }],
  // Emberdeep's shared world (98-net.js): the built page four times over in 52in1's round, headless, each copy played by its
  // autopilot, against the host's (and everything its world makes filed for the other copies); then in Chromium, in the scripted hub
  ['ed-net-sim', 'node tools/hub-sim.mjs --page examples/emberdeep.html --quick', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'engine/modules/hub.js', 'tools/hub-sim.mjs', 'tools/hub-page.mjs', 'tools/page.mjs'], { mins: 1.4 }],   // (no browser: a minute)
  ['ed-net-census', 'node tools/hub-sim.mjs --page examples/emberdeep.html --census', ['src/emberdeep/', 'tools/hub-page.mjs'], { mins: 3.6 }],   // (no browser: three minutes)
  ['ed-net', 'node tools/ed-net-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'tools/ed-net-test.mjs', 'tools/fixtures/hub-host.html'], { mins: 5.6 }],
  // the package for 52in1 (tools/package.mjs, Part L of git show c90d6af:docs/HANDOFF-52IN1.md): written under check-output/ (stamped
  // -dirty before a commit), its game held to the play file by 52in1's checker on the package (offline), and its three covers
  // taken and checked (Chromium, about a minute): what makes it (its clock is filmstrip's), and what its covers show
  // (the title, the staged scenes, the deep link #scene/ and the play file passing it on, the Hall of the Road's route)
  ['package', 'node tools/package.mjs --out check-output/package --test', ['tools/package.mjs', 'tools/stamp.mjs', 'tools/filmstrip.mjs', 'tools/catalogue-test.mjs', 'tools/vendor-hub.mjs', 'vendor/hub/', 'src/emberdeep/91-reel.js', 'src/emberdeep/91-attract.js', 'src/emberdeep/90-scenes.js', 'src/emberdeep/99-start.js', 'src/emberdeep/56-town.js', 'src/emberdeep/57-quarter.js', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/play.mjs'], { mins: .3 }],
  ['kit3d', 'node tools/kit3d-test.mjs', ['engine/my-3d2dge-3d.js', 'src/starter3d', 'vendor/three-', 'vendor/rapier', 'tools/routes.json', 'API.md', 'tools/kit3d-test.mjs', 'tools/vendor-3d.mjs', 'src/handoff/', 'tools/check.mjs'], { mins: 3 }]
];
// changes that run everything: the engine (every page and suite uses it), the build, the engine's loader (every tool's),
// the dependencies (package.json: installs keep no lockfile, and a bump that changes only its version counts as
// unchanged, as does one to its scripts alone: scriptsOnly; or a lockfile if one comes); not the 3D engine (only the 3D
// kits load it: kit3d covers it) and not a module (only dist/my-3d2dge.js and the kits that name it carry it: MODULE below)
// Suites that rest until the owner says otherwise: never chosen, by --changed or by --all, and each run says so (--waiting runs them all the
// same). D261, the owner's word (2026-12-18): no translation work until he starts it himself. So the suite that lays every screen of
// Emberdeep out in the three test languages rests, and what it would find is nobody's to mend yet. When he starts: take its line out.
const WAITING = { 'ed-lang': 'no translation work until the owner starts it (D261)' };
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
// an asset set (src/assets/sets/<name>.js) and the kits that inline it: the kit templates' @inline-with lines (a slice, its set).
// The suites that read every set name the folder (assets; labs and catalogue, through the Asset Lab), Emberdeep's its own
const SET = /^src\/assets\/sets\/[^/]+\.js$/;
function inliners(files) {
  const out = { '2d': [], '3d': [] };
  for (const [tpl, kind] of [['src/starter.template.html', '2d'], ['src/starter3d.template.html', '3d']]) for (const [, slice, set] of readFileSync(tpl, 'utf8').matchAll(/<!-- @inline-with (\S+) (\S+) -->/g))
    if (files.includes(set)) out[kind].push(slice.replace(/^\d+-|\.js$/g, ''));
  return out;
}
// a doc in a folder of code (a .md under src/ or engine/: Emberdeep's DESIGN.md and TUNING.md, the modules' README, the
// handoff package's two) is none of that folder's code, and no suite of it reads one: only a path that names it whole selects
// a suite for it (contract reads the package's two, as the build copies them)
const DOC = /^(src|engine)\/.+\.md$/;
// what is not a source: the build's output, the changelog, test pictures
const IGNORE = ['examples/', 'dist/', 'index.html', 'check-output/', 'CHANGELOG.md'];

const args = process.argv.slice(2), opt = k => args.includes('--' + k);
const baseArg = args.includes('--base') ? args[args.indexOf('--base') + 1] : null;
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();

/** the changed source files since base (committed, staged, unstaged, untracked), minus version-only changes; scripts: package.json
 *  changed in its scripts alone (an npm script is no dependency: --files can't tell, and counts it as one) */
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
  return { base: mb.slice(0, 7), files: out.sort(), scripts: out.includes('package.json') && scriptsOnly(mb) };
}
/** true when package.json differs from base's in its scripts and its version alone, every other field as it was */
function scriptsOnly(base) {
  const rest = text => { const p = JSON.parse(text); delete p.scripts; delete p.version; return JSON.stringify(p); };
  try { return rest(git('show', base + ':package.json')) === rest(readFileSync('package.json', 'utf8')); } catch (e) { return false; }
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
const covers = (paths, f) => paths.some(p => p === '*' || f === p || (f.startsWith(p) && !DOC.test(f))) && !(paths === EVERYTHING && NOT_EVERYTHING.some(p => f === p || f.startsWith(p)));

let chosen, why = {};
const rests = name => !opt('waiting') && WAITING[name], resting = () => SUITES.filter(s => rests(s[0])).map(s => `  resting: ${s[0]}, ${WAITING[s[0]]}; --waiting runs it`).join('\n');
if (opt('all')) { chosen = SUITES.filter(s => !rests(s[0])); if (resting()) console.log(resting()); }
else {
  const { base, files, scripts } = changedFiles(), every = files.filter(f => covers(EVERYTHING, f) && !(scripts && f === 'package.json')), all = every.length > 0;
  console.log(`changed since ${base}: ${files.length ? files.join(', ') : 'nothing but version numbers, the build\'s output or the changelog'}${scripts ? ' (package.json: its scripts alone)' : ''}`);
  chosen = SUITES.filter(([name, , paths]) => {
    if (all || paths[0] === '*') { why[name] = all ? 'everything (' + every.join(', ') + ')' : 'always'; return true; }
    const hit = files.filter(f => covers(paths, f)); if (hit.length) why[name] = hit.slice(0, 3).join(', ') + (hit.length > 3 ? ' and ' + (hit.length - 3) + ' more' : '');
    return hit.length > 0;
  }).map(s => s.slice());
  // a module changed: the kits, kits-node and phone tests of the 2D kits that carry it, kits and kit3d for a 3D kit that does; an
  // asset set: the kits and kits-node tests of the kits that inline it (unless something else asks for the whole suite)
  const mods = files.map(f => (MODULE.exec(f) || [])[1]).filter(Boolean), sets = files.filter(f => SET.test(f)), add = {};
  const more = (name, ids, because) => { if (!ids.length) return; const a = add[name] = add[name] || { ids: new Set(), why: [] }; ids.forEach(id => a.ids.add(id)); a.why.push(because + ': ' + ids.join(', ')); };
  if (mods.length) { const k = carriers(mods), b = 'the kits that carry ' + mods.join(', '); more('phone', k['2d'], b); more('kits', [...k['2d'], ...k['3d'].map(x => '3d-' + x)], b); more('kits-node', k['2d'], b); more('kit3d', k['3d'], b); }
  if (sets.length) { const k = inliners(sets), b = 'the kits that inline ' + sets.map(f => f.split('/').pop()).join(', '); more('kits', [...k['2d'], ...k['3d'].map(x => '3d-' + x)], b); more('kits-node', k['2d'], b); }
  if (!all) for (const [name, a] of Object.entries(add)) {
    if (chosen.some(s => s[0] === name)) continue;
    const suite = SUITES.find(s => s[0] === name).slice(); if (name !== 'kit3d') suite[1] += ' ' + [...a.ids].join(' ');
    chosen.push(suite); why[name] = a.why.join('; ');
  }
  // a suite with a quick form runs it, unless a change to one of its own files (full) asks for the whole
  chosen = chosen.map(s => {
    const o = s[3] || {}; if (!o.quick) return s;
    const own = files.filter(f => covers(o.full || [], f));
    if (own.length) { why[s[0]] += '; the whole: ' + own.slice(0, 2).join(', ') + (own.length > 2 ? ' and more' : ''); return s; }
    why[s[0]] += ' (its quick form; npm test runs the whole)';
    return [s[0], o.quick.args ? s[1] + ' ' + o.quick.args : s[1], s[2], { ...o, parts: o.quick.parts, mins: o.quick.mins, form: 'quick' }];
  });
  chosen.sort((a, b) => SUITES.findIndex(s => s[0] === a[0]) - SUITES.findIndex(s => s[0] === b[0]));
  chosen = chosen.filter(s => !rests(s[0]));
  for (const [name] of chosen) console.log(`  ${name.padEnd(13)} ${why[name]}`);
  const skipped = SUITES.filter(s => !chosen.some(c => c[0] === s[0]) && !rests(s[0])).map(s => s[0]);
  if (skipped.length) console.log(`  skipped: ${skipped.join(', ')}`);
  if (resting()) console.log(resting());
}
/** the jobs of the chosen suites: a suite, or each part of one that is run in parts (a quick form's named so) */
const jobsOf = list => list.flatMap(([name, cmd, , o = {}]) => (o.parts || ['']).map((part, i) => ({ name, id: name + (o.form ? ' ' + o.form : '') + (o.parts ? ' ' + (i + 1) + '/' + o.parts.length : ''), cmd: part ? cmd + ' ' + part : cmd, alone: !!o.alone, mins: (o.mins || .1) / (o.parts || ['']).length })));
// --shard i/n: dealt by the table's minutes, the longest job first to the lightest share, so every machine deals alike whatever it
// remembers of its own runs; every share builds for itself
let mine = null;
if (args.includes('--shard')) {
  const [i, n] = String(args[args.indexOf('--shard') + 1]).split('/').map(Number);
  if (!(n >= 1 && i >= 1 && i <= n)) { console.error('--shard i/n: i from 1 to n'); process.exit(2); }
  const all = jobsOf(chosen), load = Array(n).fill(0), share = new Map();
  for (const [j] of all.map((j, k) => [j, k]).sort((a, b) => b[0].mins - a[0].mins || a[1] - b[1])) { const k = load.indexOf(Math.min(...load)); load[k] += j.mins; share.set(j.id, k); }
  mine = new Set(all.filter(j => share.get(j.id) === i - 1).map(j => j.id));
  console.log(`  share ${i} of ${n}: ${mine.size} of ${all.length} jobs, about ${Math.round(load[i - 1])} min by the table: ${[...mine].join(', ') || 'none'}`);
}
// so many at a time: what the machine has room for (one for every five threads and every 2.5 GB free, six at most), or --jobs
const N = Math.max(1, +(args.includes('--jobs') ? args[args.indexOf('--jobs') + 1] : process.env.TEST_JOBS) || Math.min(6, Math.floor(cpus().length / 5), Math.floor(freemem() / 2 ** 30 / 2.5)));
if (opt('list')) {
  // about how long, by the table's minutes: the jobs' minutes added up, and the run's own way, the longest first to whichever
  // of the N is free, the alone ones after them
  const js = jobsOf(chosen).filter(j => !mine || mine.has(j.id)), free = Array(N).fill(0), mn = m => m < 10 ? m.toFixed(1) : Math.round(m);
  for (const j of js.filter(j => !j.alone).sort((a, b) => b.mins - a.mins)) free[free.indexOf(Math.min(...free))] += j.mins;
  const work = js.reduce((t, j) => t + j.mins, 0), span = Math.max(...free) + js.filter(j => j.alone).reduce((t, j) => t + j.mins, 0);
  console.log(`  ${js.length} jobs: about ${mn(work)} min of work by the table's minutes, about ${mn(span)} min ${N === 1 ? 'one after another' : N + ' at a time'} (--jobs; and the build)`);
  process.exit(0);
}

// build first (what the suites open), then the chosen suites, several at a time
const t0 = Date.now(), fmt = s => s >= 60 ? Math.floor(s / 60) + ' min ' + Math.round(s % 60) + ' s' : s.toFixed(1) + ' s';
{
  const t = Date.now(); console.log('\n▶ build: node tools/build.mjs');
  if (spawnSync('node tools/build.mjs', { shell: true, stdio: 'inherit' }).status !== 0) { console.error('the build failed'); process.exit(1); }
  console.log(`ok   build ${fmt((Date.now() - t) / 1000)}`);
}
/* ---- what has passed on this very tree already (--again runs it anyway) ----
   Kept by the tree's hash, as git would commit it now (the sources and what the build wrote from them), in the folder git
   shares between its worktrees, never in the repository: a change whose tests ran every suite before its merge has nothing
   left to run on main after it, when main is that tree; when main had moved, its tree is another and they all run. Only a
   pass is kept, by the suite's whole command, with Node's version */
const LOGS = join('check-output', 'test-run'), KEEP = (() => { try { return join(resolve(git('rev-parse', '--git-common-dir')), 'test-run'); } catch (e) { return null; } })();
const readJson = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch (e) { return {}; } };
/** the hash of the working tree as git would commit it (null: not a git checkout), through an index of its own */
function treeNow() {
  try {
    const index = join(KEEP, 'index-' + process.pid); mkdirSync(KEEP, { recursive: true }); copyFileSync(join(resolve(git('rev-parse', '--git-dir')), 'index'), index);
    const env = { ...process.env, GIT_INDEX_FILE: index };
    try { execFileSync('git', ['add', '-A'], { env, stdio: 'ignore' }); return execFileSync('git', ['write-tree'], { env, encoding: 'utf8' }).trim(); } finally { rmSync(index, { force: true }); }
  } catch (e) { return null; }
}
const TREE = KEEP && treeNow(), PASSES = TREE && join(KEEP, `${TREE}-${process.version}.json`), passed = PASSES && !opt('again') ? readJson(PASSES) : {}, TIMES = KEEP && join(KEEP, 'times.json'), took = TIMES ? readJson(TIMES) : {};
/** kept beside what another run may have written meanwhile */
const keep = (file, key, value) => { if (!file) return; const all = readJson(file); all[key] = value; writeFileSync(file + '.' + process.pid, JSON.stringify(all, null, 1)); renameSync(file + '.' + process.pid, file); };

// the jobs: a suite, or each part of one that is run in parts, longest first (by its last time here, else by the table's)
const jobs = jobsOf(chosen).filter(j => !mine || mine.has(j.id));
for (const j of jobs) { j.s = took[j.cmd] || j.mins * 60; j.kept = passed[j.cmd]; }
const left = jobs.filter(j => !j.kept);
if (left.length < jobs.length) console.log(`\npassed on this very tree already: ${[...new Set(jobs.filter(j => j.kept).map(j => j.name))].join(', ')} (--again runs them again)`);
if (left.length) console.log(`\n${left.length} to run, ${N === 1 ? 'one after another' : `${N} at a time (--jobs), each into ${LOGS}/`}${left.some(j => j.alone) && N > 1 ? '; ' + left.filter(j => j.alone).map(j => j.id).join(' and ') + ' alone, last' : ''}`);
mkdirSync(LOGS, { recursive: true });
const live = new Set(), logOf = j => join(LOGS, j.id.replace(/[ /]/g, '-') + '.log');
const stopAll = code => { for (const p of live) try { process.kill(-p.pid); } catch (e) { /* gone */ } process.exit(code); };
process.on('SIGINT', () => stopAll(130)); process.on('SIGTERM', () => stopAll(143));
/** a job, into its log (beside others) or on the screen; { ok, s } */
const run = (j, shown) => new Promise(done => {
  const t = Date.now(), fd = shown ? null : openSync(logOf(j), 'w');
  if (shown) console.log(`\n▶ ${j.id}: ${j.cmd}`);
  const p = spawn(j.cmd, { shell: true, detached: true, stdio: shown ? 'inherit' : ['ignore', fd, fd] }); live.add(p);
  p.on('exit', code => {
    live.delete(p); if (fd !== null) closeSync(fd);
    j.ok = code === 0; j.took = (Date.now() - t) / 1000;
    if (j.ok) { keep(PASSES, j.cmd, { s: Math.round(j.took), at: new Date().toISOString() }); keep(TIMES, j.cmd, Math.round(j.took)); }
    if (!shown) console.log(`${j.ok ? 'ok  ' : 'FAIL'} ${j.id.padEnd(17)} ${fmt(j.took)}${j.ok ? '' : `, beside others: ${logOf(j)}`}`);
    done();
  });
});
if (N === 1) for (const j of left) await run(j, true);
else {
  const queue = left.filter(j => !j.alone).sort((a, b) => b.s - a.s);
  await Promise.all(Array.from({ length: N }, async () => { while (queue.length) await run(queue.shift()); }));
  for (const j of left.filter(j => j.alone)) await run(j);
  // what failed beside others is run once more with the machine to itself, on the screen: only that counts (a check that
  // fails only on a busy machine is the test's to mend, never the game's)
  for (const j of left.filter(j => !j.ok)) { const log = logOf(j); await run(j, true); if (j.ok) j.beside = log; }
}
const failed = left.filter(j => !j.ok), beside = left.filter(j => j.beside);
console.log('\n' + jobs.map(j => j.kept ? `ok   ${j.id.padEnd(17)} (passed on this tree ${j.kept.at.slice(0, 16).replace('T', ' ')} UTC)` : `${j.ok ? 'ok  ' : 'FAIL'} ${j.id.padEnd(17)} ${fmt(j.took)}${j.beside ? ', alone' : ''}`).join('\n'));
if (beside.length) console.log(`failed beside others, passed alone (the test's to mend): ${beside.map(j => `${j.id} (${j.beside})`).join(', ')}`);
console.log(`${failed.length ? 'FAILED: ' + failed.map(j => j.id).join(', ') : 'all passed'} in ${fmt((Date.now() - t0) / 1000)}${opt('all') ? '' : ' (' + chosen.length + ' of ' + SUITES.length + ' suites)'}`);
process.exit(failed.length ? 1 : 0);
