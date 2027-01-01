// The test runner: every suite (npm test), or only the ones that cover what changed (npm run test:changed), with how long
// each took. Changes are read from git against main (committed and not), so a lab change runs the lab's suites and not
// Emberdeep's, and a docs change runs the quick checks only.
//   node tools/test-run.mjs --changed [--base origin/main]   the suites that cover the changed files (the default)
//   node tools/test-run.mjs --all                           every suite, in order (what npm test runs)
//   node tools/test-run.mjs --list                          what --changed would run, and why, and about how long, without running it
//   node tools/test-run.mjs --list --files a,b              what a change to those files would run (package.json counts as its dependencies)
//   --jobs N    so many suites at a time, whatever they take; without it as many as fit what the machine has free as it
//               starts: its threads less the load on them (other agents' runs), its memory less 3 GB (room, below)
//   --whole     the suites with a quick form in full (ed-attract, hub, ed-net-sim: below)
//   --shard i/n one share of the chosen jobs, for machines that run side by side (GitHub's: .github/workflows/tests.yml); with --list it
//               says the share and runs nothing
// Beside others, a suite writes to check-output/test-run/<suite>.log and its line comes as it ends; the ones that time
// real sound or frames (alone, below) run last, beside each other alone; and what failed beside others runs again, a few at a time and
// then alone, on the screen: only that counts, and the summary names it, for its test to be mended.
// What counts as changed: source files, not what the build writes (examples/, dist/, index.html) and not the changelog. A change to
// the engine, the build, the engine's loader or the dependencies runs everything (package.json's scripts are none: a change to
// them alone runs the quick checks); a change to a module (engine/modules/) runs contract and modules, and the kits,
// kits-node and phone tests (kit3d, in 3D) of the kits that carry it; an asset set (src/assets/sets/) the same four
// of the kits that inline it; a doc in a folder of code (a .md under src/ or engine/: Emberdeep's DESIGN.md and
// TUNING.md) only a suite that names it whole (DOC, below). Three suites play every clip, every mode of 52in1's harness
// or every shape of a shared world (ed-attract, hub, ed-net-sim): they run in their quick form, here and on main, unless their own files changed (quick and full, in the
// table) or --whole asks; the whole of the first two runs before every hand-in (tools/package.mjs --check). The quick checks (version,
// syntax, quick, map) always run.
// Exit code 1 when a suite fails (all chosen suites run; the failures are listed at the end).
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { closeSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { cpus, freemem, loadavg } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { modules as allModules, resolve as resolveModules, sliceModules } from './engine-lib.mjs';

// [name, command, paths it covers (a prefix, or a whole path), { mins: about how long it takes on GitHub's machines (.1
// without one: seconds; 2026-12-27): the shares are dealt by it, and so is a machine's first run of a suite; --list adds it up;
// parts: the parts it runs in, side by side: [its arguments, its minutes (an even share of mins without them)]; cores: how many it keeps busy where that is not a browser's
// one and a half; alone: it times real sound or frames; quiet: a part of it does, so it runs with those
// on a machine that runs many at once, and beside others on a small one; quick: its shorter form
// ({ args added to the command, parts, mins }), what runs unless one of full's paths changed (its own files, where what the
// quick form leaves out could break) or --whole asks }]
const HEROES = ['wanderer', 'codex', 'dan'];
// the longest files of three folders, in minutes (inJobs, below); a run says under each job which took half a minute or more
const HANDS_LONG = { yard: 3.5, 'boss-wire': 2.9, 'boss-ends': 2.6, 'edge-net': 2.3, 'hold-wire': 1.8, wire: 1.4, deeds: 1.4, shows: 1.3, 'book-wire': 1.3, 'light-net': 1.3, townsfolk: 1.1, 'home-played': 1.1, treasure: 1.1, finish: 1, 'hound-net': .9, 'shapes-play': .9, 'book-more': .9, homecoming: .8,
  filed: .8, 'step-wire': .8, 'hurl-wire': .8, hurl: .8, blade: .8, 'edge-carts': .7, 'hold-ends': .7, 'descent-wire': .7, tips: .6, 'arts-wire': .6, fangs: .6, ails: .6, 'light-rune': .6, opening: .6, 'feelings-wire': .5, 'rest-places': .5, thrown: .5, 'light-gale': .5 };
const MOVES_LONG = { carry: 4.4, snap: 3.7, feet: 1.2, mass: .8, contacts: .7, friends: .6, walk: .6, 'mover-ways': .5, knock: .5 };
const STATIONS_LONG = { works: 6.7, ailments: 6.8, racks: 5.8, friends: 4.9, 'range-arms': 4.4, beasts: 4.5, crowd: 4.5, stage: 4, music: 3.2, ways: 2.6, hole: 2.4, green_work: 2.3, stand: 2.2, shieldman: 2.2, court: 2.1, beds: 2.1, catch: 1.9, keeper: 1.8, shore: 1.7, strikes: 1.7, 'farm-work': 1.6, strong_man: 1.6,
  pitcher: 1.2, hook: 1.2, nine_pins: 1.1, thrower: 1, finish: .9, charades: .9, runners: .8, rope: .7, trough: .7 };
/** Group a folder's files into jobs of about seven minutes. The times come from the last runs on GitHub.
 *  A new file gets the folder's usual time. Counting files alone once gave a single job 44 minutes of work.
 *  Name every file in the command, so a new one runs and a missing one is an error. */
function inJobs(dir, each, long) {
  const names = readdirSync(dir).filter(f => f.endsWith('.mjs') && (dir === 'tools/moves' || f !== 'lib.mjs')).map(f => f.slice(0, -4)).sort();
  for (const n of names) if (!/^[a-z0-9_][\w-]*$/i.test(n)) throw new Error(`Use a plain suite name in the shell command for ${dir}/${n}.mjs`);
  const of = n => Object.hasOwn(long, n) ? long[n] : each, count = Math.min(names.length, Math.ceil(names.reduce((t, n) => t + of(n), 0) / 7));
  const jobs = Array.from({ length: count }, () => [[], 0]);
  for (const n of names.sort((a, b) => of(b) - of(a))) {
    const j = jobs.reduce((a, b) => b[1] < a[1] ? b : a); j[0].push(n); j[1] += of(n);
  }
  return { parts: jobs.map(([n, m]) => [n.sort().join(' '), m]) };
}
const SUITES = [
  ['version', 'node tools/version.mjs --check', ['*']],
  ['syntax', 'node tools/ed-syntax.mjs', ['*']],   // (Emberdeep's parts)
  ['quick', 'node tools/quick-check.mjs', ['*']],
  ['map', 'node tools/map-check.mjs', ['*']],   // (every path and npm script CLAUDE.md and README.md name exists; AGENTS.md links to CLAUDE.md)
  ['look', 'node tools/look.mjs --selftest', ['tools/look.mjs', '.github/workflows/look.yml']],   // (no browser: seconds; a picture printed into a log and read back out of it)
  ['pose-strip', 'node tools/pose-strip.mjs --selftest', ['tools/pose-strip.mjs', 'tools/filmstrip.mjs', 'src/emberdeep/20-hero.js'], { mins: .3 }],   // (a move drawn from several sides: whole in every view, its hands and feet measured, its slips; 20-hero.js has the dress)
  ['asked', 'node tools/asked.mjs --selftest', ['tools/asked.mjs', 'tools/ed-hud-test.mjs', 'tools/ed-rider-test.mjs', 'tools/ed-moves-test.mjs', 'tools/ed-party-sim.mjs', 'tools/ed-party-test.mjs', 'tools/ed-net-test.mjs', 'tools/ed-character-test.mjs', 'tools/determinism-test.mjs', 'tools/memory-test.mjs', 'tools/hub-sim.mjs', 'tools/hub-page.mjs', 'tools/stations-test.mjs', 'tools/moves-test.mjs']],   // (no browser: a second; a suite asked for a part it has not says so, and does not pass)
  ['ed-words', 'node tools/ed-words.mjs --check', ['src/emberdeep/', 'src/labs.json', 'tools/ed-words.mjs', 'tools/page.mjs', 'tools/ed-page.mjs'], { mins: 0.8, cores: 1 }],   // (no browser: Emberdeep's lines files and its code agree, no English is left in the code, and the built page asks for no line that is none: DESIGN.md Words)
  ['ed-controls', 'node tools/ed-controls-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-controls-test.mjs', 'tools/ed-windows.mjs', 'engine/modules/dualsense.js'], { mins: 3.6, alone: true, parts: [['--only desk', .6], ['--only phone,finger', .8], ['--only hub,pair', 2.2]] }],
  // the windows as a player finds them: the title's menu, the character select, Settings by the mouse, a finger and the keys, every page at seven sizes
  ['ed-windows', 'node tools/ed-windows-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-windows-test.mjs', 'tools/ed-windows.mjs'], { mins: 1.6, parts: [['--only title,select,mouse,touch', .6], ['--only shapes', 1]] }],
  // The first frame of a prompt on a phone, the mouse over the skill bar and the pixels of a joined boss and rider
  ['ed-hud', 'node tools/ed-hud-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-hud-test.mjs', 'tools/ed-page.mjs', 'tools/filmstrip.mjs', 'tools/asked.mjs'], { mins: .6 }],
  ['ed-rider', 'node tools/ed-rider-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-rider-test.mjs', 'tools/ed-page.mjs', 'tools/filmstrip.mjs', 'tools/asked.mjs', 'tools/films/bosses.mjs', 'tools/films/hook.mjs'], { mins: 1 }],
  ['ed-saves', 'node tools/ed-saves-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-saves-test.mjs', 'tools/page.mjs', 'tools/play.mjs'], { mins: .5 }],
  ['ed-codex', 'node tools/ed-codex-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-codex-test.mjs', 'tools/ed-windows.mjs'], { mins: 0.9 }],
  ['ed-character', 'node tools/ed-character-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-character-test.mjs', 'tools/ed-windows.mjs'], { mins: 3.3 }],
  // the hero's moves (src/emberdeep/24-moves.js, Part G): inert in play (the autopilot with them off and on, step by
  // step) and each reaction when it should, in Chromium (about a minute)
  ['ed-moves', 'node tools/ed-moves-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-moves-test.mjs', 'tools/ed-page.mjs'], { mins: 8.8 }],
  // what bodies do to each other and what hands do in the deep (docs/HANDOFF-HANDS.md): a file a subject in tools/hands/, on
  // the built page with no browser (some ten seconds each; the longest play a shared world, or a whole boss)
  ['ed-hands', 'node tools/ed-hands-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-hands-test.mjs', 'tools/hands/', 'tools/hub-page.mjs', 'tools/page.mjs'],
    inJobs('tools/hands', .25, HANDS_LONG)],
  // ten seconds of the autopilot in each planned depth with each hero, the moves off, held to tools/fixtures/ed-print.json: what is
  // not meant to change play changes nothing of it; what is writes it anew (its header)
  ['ed-print', 'node tools/ed-print-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-print-test.mjs', 'tools/fixtures/ed-print.json', 'tools/page.mjs'], { cores: 1, mins: 3.4, parts: HEROES.map(h => ['--hero ' + h]) }],
  // the playground (src/emberdeep/93-playground.js): every hero in both versions, the Gallery's Clips reel and
  // the addresses, on a phone too, in Chromium (about a minute)
  ['ed-playground', 'node tools/ed-playground-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/mocap/', 'tools/ed-playground-test.mjs'],
    { mins: 28, parts: [['10 16', 2.9], ['10d 10g', 3], ['1 23 24', 3.4], ['8 17 18 25 26', 2.9], ['27', 4], ['28', 4.6], ['29', 5], ['--skip 1 8 10 10d 10g 16 17 18 23 24 25 26 27 28 29', 2.2]] }],
  // its stations on a virtual clock, a file each in tools/stations/ (all of those with an address in one of them): run in turn, one browser to a part
  ['stations', 'node tools/stations-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/mocap/', 'tools/stations-test.mjs', 'tools/stations/', 'tools/ed-page.mjs', 'tools/filmstrip.mjs'], inJobs('tools/stations', .5, STATIONS_LONG)],
  // is all the engine can do to be seen in the playground: each name of its lists has a station, or a reason (no browser)
  ['yard-names', 'node tools/yard-names-test.mjs', ['engine/my-3d2dge.js', 'src/emberdeep/', 'tools/yard-names-test.mjs', 'tools/hands/lib.mjs', 'tools/page.mjs'], { cores: 1, mins: .2 }],
  ['new-character', 'node tools/new-character.mjs --test', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/new-character.mjs', 'tools/ed-character-test.mjs'], { mins: 1.5 }],
  ['ed-tune', 'node tools/ed-tune-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-tune-test.mjs', 'tools/ed-windows.mjs']],
  ['ed-scenes', 'node tools/ed-scenes-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/assets/sets/emberdeep.js', 'tools/ed-scenes-test.mjs', 'tools/ed-page.mjs'], { mins: 0.3 }],
  // the attract mode's clips and the moments (src/emberdeep/91-attract.js, 91-reel.js): each to its end and the same start
  // whatever came before, in Node
  ['ed-reel', 'node tools/ed-reel-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-reel-test.mjs', 'tools/show-depths.mjs', 'tools/page.mjs', 'tools/ed-page.mjs', 'engine/modules/hub.js', 'vendor/hub/round.js'], { mins: 6.5, cores: 5 }],   // (no browser: Emberdeep in tools/page.mjs)
  // window.attract in Chromium: its API, every clip from the title (its time, its first frames lit), idle, every input that
  // ends it, real time on a slow processor, ?noui. Quick: two clips (a boss's depth, the town) and no real time; ed-reel
  // plays every clip to its end, with no browser, on every change to Emberdeep
  ['ed-attract', 'node tools/ed-attract-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-attract-test.mjs', 'tools/filmstrip.mjs'],
    { mins: 18, parts: [['--skip 4,5,6,7,8', 11], ['--skip 2,6,7,8', 4], ['--skip 2,4,5', 3]], quick: { mins: 2.8, parts: [['--only molten-throne,lantern-quarter --skip 5,6', 1.9], ['--skip 2,4,6,7,8', .9]] }, full: ['src/emberdeep/90-scenes.js', 'src/emberdeep/91-attract.js', 'src/emberdeep/91-reel.js', 'tools/ed-attract-test.mjs', 'tools/filmstrip.mjs'] }],
  // several heroes in one world (src/emberdeep/19-heroes.js, 86-party.js, Part H): the census of player 1's literal ED.hero
  // and game.input, one hero alone as before, bot parties of 2 to 4 through depths 1 to 3, the party's rules by hand, one
  // character twice, each mechanic, a split screen's world; then what needs a screen (the HUD's halves and plates, the
  // camera's frame, real keys and pads, the split screen's views)
  ['ed-party-sim', 'node tools/ed-party-sim.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-sim.mjs', 'tools/page.mjs'],
    { cores: 1, parts: [['--only parties:4', 2.6], ['--only parties:3,alone', 3.5], ['--only parties:2,rules', 2.4], ['--only mechs', 4], ['--only split,twins,halves,census', 2.2], ['--only versus', 2.8]] }],   // (no browser: Emberdeep in tools/page.mjs)
  ['ed-party', 'node tools/ed-party-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-test.mjs'], { mins: 10.5, parts: [['--only split', 2.7], ['--only versus,alone,lobby', 2.3], ['--only pads,halves,screen,rules,coming,touch,session', 5.5]] }],
  ['standard', 'node tools/standard-test.mjs', ['tools/standard-test.mjs'], { mins: 0.3 }],
  ['phone', 'node tools/phone-test.mjs', ['src/starter/', 'src/starter.template.html', 'tools/phone-test.mjs', 'tools/replay.mjs', 'tools/fixtures/touchless.html', 'tools/fixtures/fingers.html', 'tools/fixtures/columns.html'], { mins: 2.4, quiet: true }],
  ['kits', 'node tools/kits-test.mjs', ['engine/my-3d2dge-3d.js', 'src/starter/', 'src/starter3d', 'src/starter.template.html', 'src/starter3d.template.html', 'vendor/three-', 'vendor/rapier', 'tools/kits-test.mjs', 'tools/kit-bots.mjs', 'tools/filmstrip.mjs'], { mins: 2.1 }],
  ['kits-node', 'node tools/kits-node-test.mjs', ['src/starter/', 'src/starter.template.html', 'tools/kits-node-test.mjs', 'tools/kit-bots.mjs', 'tools/page.mjs'], { cores: 1, mins: 0.8 }],   // (no browser: each 2D kit in a stand-in page, its bot to the end; under a minute)
  ['contract', 'node tools/contract-test.mjs', ['API.md', 'AI_GUIDE.md', 'API-INDEX.md', 'docs/ASSETS.md', 'docs/CLIPS.md', 'engine/modules/', 'tools/contract-test.mjs', 'vendor/hub/session.js', 'vendor/hub/round.js'], { mins: 0.5 }],   // (the cards' examples and paths; 52in1's client and its round.js: E.Hub's checks run over the one and against the other)
  ['card', 'node tools/card-test.mjs', ['API.md', 'tools/card-test.mjs']],   // (no browser: a second; every call the card writes down, made as it is written)
  ['motion', 'node tools/motion-test.mjs', ['tools/motion-test.mjs', 'tools/fixtures/motion.html', 'tools/filmstrip.mjs']],   // (the white fade and the screen filter: seconds)
  ['players', 'node tools/players-test.mjs', ['tools/players-test.mjs', 'tools/fixtures/players.html', 'tools/filmstrip.mjs'], { mins: 0.2 }],
  ['traversal', 'node tools/traversal-test.mjs', ['tools/traversal-test.mjs', 'tools/fixtures/traversal.html', 'tools/filmstrip.mjs'], { mins: 0.8 }],
  // the engine's bodies move by move (E.Platformer's, E.Mover's, the Humanoid's head): each move's suite a file of tools/moves/,
  // all of them run in turn in one process
  ['moves', 'node tools/moves-test.mjs', ['tools/moves-test.mjs', 'tools/moves/'], { cores: 1, ...inJobs('tools/moves', .2, MOVES_LONG) }],   // (no browser: the engine in Node)
  ['views', 'node tools/views-test.mjs', ['tools/views-test.mjs', 'tools/fixtures/bigmap.html', 'tools/filmstrip.mjs'], { mins: 0.4 }],   // (a TileMap's floor baked in chunks, its big map in three views)
  ['crowd', 'node tools/crowd-test.mjs', ['tools/crowd-test.mjs'], { mins: 0.2 }],   // (r.actor's picture put together, what is off the screen, kept images, in Chromium, no build)
  // the film of a moment, every hero in every view on one sheet (a tool to look with, its header its manual): held to what it films and measures, in Chromium
  ['move-film', 'node tools/move-film.mjs --selftest', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/move-film.mjs', 'tools/ed-page.mjs', 'tools/films/', 'tools/filmstrip.mjs'], { mins: 0.8 }],
  // a frame drawn in memory (engine section 4b) against the browser's own canvas: random calls, whole frames, the ways out, and the built Emberdeep both ways
  ['memory', 'node tools/memory-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/memory-test.mjs'], { mins: 0.6 }],
  ['modules', 'node tools/modules-test.mjs', ['engine/modules/', 'src/starter/00-shell.js', 'tools/fixtures/', 'tools/modules-test.mjs', 'tools/api-index.mjs', 'tools/quick-check.mjs', 'tools/contract-test.mjs', 'tools/test-run.mjs'], { mins: 0.7 }],   // (and the runner's choice for a module: --list)
  ['clips', 'node tools/clips-test.mjs', ['src/mocap/', 'docs/CLIPS.md', 'tools/clips-test.mjs', 'tools/anim-strip.mjs', 'tools/anim-set.mjs', 'tools/soft-canvas.mjs', 'tools/mocap-lib.mjs']],   // (no browser: the engine in Node)
  ['ed-manners', 'node tools/ed-manners-test.mjs', ['src/emberdeep/', 'tools/ed-manners-test.mjs'], { mins: 1.3 }],
  ['determinism', 'node tools/determinism-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/starter/', 'src/starter.template.html', 'tools/fixtures/players.html', 'tools/filmstrip.mjs', 'tools/determinism-test.mjs'], { mins: 0.9 }],
  ['replay', 'node tools/replay-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/starter/', 'src/starter.template.html', 'src/labs.template.html', 'src/labs.json', 'tools/fixtures/players.html', 'tools/play.mjs', 'tools/shed.mjs', 'tools/replay.mjs', 'tools/replay-test.mjs', 'tools/ed-windows.mjs', 'engine/modules/dualsense.js'], { mins: 2.4 }],
  ['assets', 'node tools/assets-test.mjs', ['tools/assets-test.mjs', 'tools/asset-', 'src/assets/', 'src/starter/30-shooter.js', 'src/starter3d/10-action.js', 'src/emberdeep/53-scenes.js', 'src/emberdeep/56-town.js']],   // (the games' cut sets against the code that names their shapes)
  ['labs', 'node tools/labs-test.mjs', ['src/', 'engine/my-3d2dge-3d.js', 'tools/routes.json', 'tools/play.mjs', 'tools/shed.mjs', 'tools/labs-test.mjs', 'tools/ed-windows.mjs'], { mins: 1.6 }],
  // Emberhold's Lantern Quarter and the houses you walk into (git show c90d6af:docs/HANDOFF-MUSEUM.md, section 5): the town, going in and
  // out, the museum, the routes, the Workshop, and the play file's home (D139: its boot, the list, the returns)
  ['quarter', 'node tools/quarter-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'src/labs.json', 'tools/play.mjs', 'tools/shed.mjs', 'tools/quarter-test.mjs'], { mins: 2.4 }],
  // what a visitor waits for before the title: the play file's home without the playground and what only that needs, that no part leans on it, and the way in to it and back, on a line that is lost too
  ['title', 'node tools/title-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'src/mocap/', 'tools/play.mjs', 'tools/shed.mjs', 'tools/home-rules.mjs', 'tools/title-test.mjs', 'tools/ed-print-test.mjs', 'tools/figure-states.mjs', 'tools/page.mjs', 'tools/replay.mjs'], { mins: 1.5 }],
  ['audio', 'node tools/audio-test.mjs', ['tools/audio-test.mjs', 'tools/fixtures/audio.html'], { mins: 1.4, alone: true }],
  ['ed-sounds', 'node tools/ed-sounds.mjs --check', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-sounds.mjs', 'tools/soft-audio.mjs', 'tools/page.mjs'], { cores: 1 }],   // (no browser: Emberdeep in tools/page.mjs, its sound into a card made of numbers: how loud, how sharp and how like another each sound of hands is)
  // 52in1's checker on Emberdeep's page and the play file, offline: every source either page carries (the play file every
  // page, the kits' modules, the 3D engine and its libraries, the card the kits inline; the core is EVERYTHING's)
  ['catalogue', 'node tools/catalogue-test.mjs', ['src/', 'engine/modules/', 'engine/my-3d2dge-3d.js', 'API.md', 'vendor/', 'tools/play.mjs', 'tools/shed.mjs', 'tools/catalogue-test.mjs', 'tools/vendor-hub.mjs']],   // (no browser: seconds)
  // 52in1 sessions (E.Hub and E.HubWorld, engine/modules/hub.js and hub-world.js): 52in1's own round, bridges and
  // client with the modules and their fixture, headless; then 52in1's harness in Chromium on the fixture,
  // and on the play file and Emberdeep's page: the whole of hub-check's plan on the play file, which 52in1 has,
  // and Emberdeep's finish (every mode at every count, about twenty minutes), quick on --changed (four minutes) but when
  // 52in1's files or the test change; Emberdeep's round driven step by step in the scripted hub (ed-hub)
  ['hub-sim', 'node tools/hub-sim.mjs', ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'tools/hub-sim.mjs', 'tools/hub-page.mjs', 'tools/page.mjs', 'tools/fixtures/hub.html'], { cores: 1, mins: 0.5 }],   // (no browser: seconds)
  ['hub', 'node tools/hub-test.mjs', ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'src/emberdeep/', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/hub-test.mjs', 'tools/fixtures/hub.html', 'tools/fixtures/hub-host.html', 'tools/play.mjs', 'tools/shed.mjs'],
    { mins: 21, quick: { args: '--quick', mins: 3.3 }, full: ['engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'tools/hub-test.mjs'] }],
  ['ed-hub', 'node tools/ed-hub-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'tools/ed-hub-test.mjs', 'tools/fixtures/hub-host.html', 'tools/play.mjs', 'tools/shed.mjs'], { mins: 5.1, parts: [['--round', 1], ['--ghost --moments', 1.6], ['--card --corner', 2.5]] }],
  // Emberdeep's shared world (98-net.js): the built page four times over in 52in1's round, headless, each copy played by its
  // autopilot, against the host's (and everything its world makes filed for the other copies); then in Chromium, in the scripted hub
  ['ed-net-sim', 'node tools/hub-sim.mjs --page examples/emberdeep.html', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'engine/modules/hub.js', 'vendor/hub/', 'tools/hub-sim.mjs', 'tools/hub-page.mjs', 'tools/page.mjs'],
    { cores: 1, mins: 12, parts: [['--play co-op'], ['--play versus']], quick: { args: '--quick', mins: 4.5 }, full: ['src/emberdeep/98-net.js', 'engine/modules/hub-world.js', 'engine/modules/hub.js', 'vendor/hub/', 'tools/hub-sim.mjs', 'tools/hub-page.mjs'] }],   // (no browser; whole: 3 and 4 players, a server, 30 and 144 Hz, who leaves)
  ['ed-net-census', 'node tools/hub-sim.mjs --page examples/emberdeep.html --census', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'engine/modules/hub.js', 'vendor/hub/', 'tools/hub-sim.mjs', 'tools/hub-page.mjs', 'tools/page.mjs', 'tools/ed-page.mjs'], { mins: 9, cores: 1, parts: [['--play co-op', 8.2], ['--play versus', 0.8]] }],   // (no browser: eight minutes)
  ['ed-net-purity', 'node tools/hub-sim.mjs --page examples/emberdeep.html --purity', ['src/emberdeep/98-net.js', 'engine/modules/hub-world.js', 'tools/hub-sim.mjs', 'tools/hub-page.mjs'], { mins: 4.6, cores: 1 }],   // (no browser. What a copy moves of the host's world by itself, and has not filed so (17-hands.js netFile, local): every part can, so main runs it after each merge)
  ['ed-net', 'node tools/ed-net-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub.js', 'engine/modules/hub-world.js', 'vendor/hub/', 'tools/ed-net-test.mjs', 'tools/fixtures/hub-host.html'], { mins: 6.5, parts: [['--only 1,2,3,4,5,6', 2.1], ['--only 7,8', 2.9], ['--only 9,10,11', 1.5]] }],
  // the package for 52in1 (tools/package.mjs, Part L of git show c90d6af:docs/HANDOFF-52IN1.md): written under check-output/ (stamped
  // -dirty before a commit), its game held to the play file by 52in1's checker on the package (offline), and its three covers
  // taken and checked (Chromium, about a minute): what makes it (its clock is filmstrip's), and what its covers show
  // (the title, the staged scenes, the deep link #scene/ and the play file passing it on, the Hall of the Road's route)
  ['package', 'node tools/package.mjs --out check-output/package --test', ['tools/package.mjs', 'tools/stamp.mjs', 'tools/filmstrip.mjs', 'tools/catalogue-test.mjs', 'tools/vendor-hub.mjs', 'vendor/hub/', 'src/emberdeep/91-reel.js', 'src/emberdeep/91-attract.js', 'src/emberdeep/90-scenes.js', 'src/emberdeep/99-start.js', 'src/emberdeep/56-town.js', 'src/emberdeep/57-quarter.js', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/play.mjs', 'tools/shed.mjs'], { mins: 0.4 }],
  ['kit3d', 'node tools/kit3d-test.mjs', ['engine/my-3d2dge-3d.js', 'src/starter3d', 'vendor/three-', 'vendor/rapier', 'tools/routes.json', 'tools/kit3d-test.mjs', 'tools/vendor-3d.mjs', 'tools/asset-lib.mjs', 'tools/check.mjs'], { mins: 7.3, parts: [['--only shapes', 3.3], ['--only kits', 1.4], ['--only phone', 2.1], ['--only quick,camera,fps,check', .5]] }]
];
// changes that run everything: the engine (every page and suite uses it), the build, the engine's loader (every tool's),
// the dependencies (package-lock.json, and package.json but for its scripts and its version: scriptsOnly); not the 3D engine
// (only the 3D kits load it: kit3d covers it) and not a module (only dist/my-3d2dge.js and the kits that name it carry it: MODULE below)
const EVERYTHING = ['engine/', 'tools/build.mjs', 'tools/slim.mjs', 'tools/engine-lib.mjs', 'tools/lines.mjs', 'tools/browser.mjs', 'package.json', 'package-lock.json'], NOT_EVERYTHING = ['engine/my-3d2dge-3d.js', 'engine/modules/'];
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
// a doc in a folder of code (a .md under src/ or engine/: Emberdeep's DESIGN.md and TUNING.md, the modules' README) is none
// of that folder's code, and no suite of it reads one: only a path that names it whole selects a suite for it
const DOC = /^(src|engine)\/.+\.md$/;
// what is not a source: the build's output, the changelog, test pictures
const IGNORE = ['examples/', 'dist/', 'index.html', 'check-output/', 'CHANGELOG.md'];

const args = process.argv.slice(2), opt = k => args.includes('--' + k);
// --help, or an option it doesn't know: the usage above and nothing run (a stray word once started the suites)
const odd = args.filter(a => a.startsWith('-') && !['--changed', '--base', '--all', '--list', '--files', '--jobs', '--whole', '--shard'].includes(a));
if (odd.length) {
  const asked = /^--?h(elp)?$/.test(odd[0]);
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '') + (asked ? '' : '\nno such option: ' + odd.join(' ')));
  process.exit(asked ? 0 : 2);
}
const baseArg = args.includes('--base') ? args[args.indexOf('--base') + 1] : null;
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();

/** the changed source files since base (committed, staged, unstaged, untracked), minus version-only changes; scripts: package.json
 *  changed in its scripts alone (an npm script is no dependency: --files can't tell, and counts it as one) */
function changedFiles() {
  if (args.includes('--files')) return { base: 'given', files: args[args.indexOf('--files') + 1].split(',').filter(f => !IGNORE.some(p => f.startsWith(p))) };
  let base = baseArg;
  if (!base) { try { execFileSync('git', ['fetch', '-q', 'origin', 'main:refs/remotes/origin/main'], { stdio: 'ignore', timeout: 20000 }); } catch (e) { /* offline: the last fetched main */ } base = 'origin/main'; }
  const mb = git('merge-base', 'HEAD', base);
  const files = new Set([...git('diff', '--name-only', mb).split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')].filter(Boolean));
  const out = [];
  for (const f of files) {
    if (IGNORE.some(p => f.startsWith(p))) continue;
    out.push(f);
  }
  return { base: mb.slice(0, 7), files: out.sort(), scripts: out.includes('package.json') && scriptsOnly(mb) };
}
/** true when package.json differs from base's in its scripts and its version alone, every other field as it was */
function scriptsOnly(base) {
  const rest = text => { const p = JSON.parse(text); delete p.scripts; delete p.version; return JSON.stringify(p); };
  try { return rest(git('show', base + ':package.json')) === rest(readFileSync('package.json', 'utf8')); } catch (e) { return false; }
}
const covers = (paths, f) => paths.some(p => p === '*' || f === p || (f.startsWith(p) && !DOC.test(f))) && !(paths === EVERYTHING && NOT_EVERYTHING.some(p => f === p || f.startsWith(p)));

/** a suite in its quick form, if it has one (--whole: as it is) */
const quick = s => { const q = !opt('whole') && s[3] && s[3].quick; return q ? [s[0], q.args ? s[1] + ' ' + q.args : s[1], s[2], { ...s[3], parts: q.parts, mins: q.mins, form: 'quick' }] : s; };

let chosen, why = {};
if (opt('all')) chosen = SUITES.map(quick);
else {
  const { base, files, scripts } = changedFiles(), every = files.filter(f => covers(EVERYTHING, f) && !(scripts && f === 'package.json')), all = every.length > 0;
  console.log(`changed since ${base}: ${files.length ? files.join(', ') : 'nothing but version numbers, the build\'s output or the changelog'}${scripts ? ' (package.json: its scripts alone)' : ''}`);
  chosen = SUITES.filter(([name, , paths]) => {
    if (all || paths[0] === '*') { why[name] = all ? 'everything (' + every.join(', ') + ')' : 'always'; return true; }
    const hit = files.filter(f => covers(paths, f)); if (hit.length) why[name] = hit.slice(0, 3).join(', ') + (hit.length > 3 ? ' and ' + (hit.length - 3) + ' more' : '');
    return hit.length > 0;
  }).map(s => s.slice());
  // a module changed: the kits, kits-node and phone tests of the 2D kits that carry it, kits and kit3d for a 3D kit that does; an
  // asset set: the kits, kits-node and phone tests (kit3d, in 3D) of the kits that inline it (unless something else asks for the whole suite)
  const mods = files.map(f => (MODULE.exec(f) || [])[1]).filter(Boolean), sets = files.filter(f => SET.test(f)), add = {};
  const more = (name, ids, because) => { if (!ids.length) return; const a = add[name] = add[name] || { ids: new Set(), why: [] }; ids.forEach(id => a.ids.add(id)); a.why.push(because + ': ' + ids.join(', ')); };
  if (mods.length) { const k = carriers(mods), b = 'the kits that carry ' + mods.join(', '); more('phone', k['2d'], b); more('kits', [...k['2d'], ...k['3d'].map(x => '3d-' + x)], b); more('kits-node', k['2d'], b); more('kit3d', k['3d'], b); }
  if (sets.length) { const k = inliners(sets), b = 'the kits that inline ' + sets.map(f => f.split('/').pop()).join(', '); more('phone', k['2d'], b); more('kits', [...k['2d'], ...k['3d'].map(x => '3d-' + x)], b); more('kits-node', k['2d'], b); more('kit3d', k['3d'], b); }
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
    if (!opt('whole')) why[s[0]] += ' (its quick form; --whole runs the whole)';
    return quick(s);
  });
  chosen.sort((a, b) => SUITES.findIndex(s => s[0] === a[0]) - SUITES.findIndex(s => s[0] === b[0]));
  for (const [name] of chosen) console.log(`  ${name.padEnd(13)} ${why[name]}`);
  const skipped = SUITES.filter(s => !chosen.some(c => c[0] === s[0])).map(s => s[0]);
  if (skipped.length) console.log(`  skipped: ${skipped.join(', ')}`);
}
/** the jobs of the chosen suites: a suite, or each part of one that is run in parts (a quick form's named so) */
const jobsOf = list => list.flatMap(([name, cmd, , o = {}]) => (o.parts || [['']]).map(([part, mins = (o.mins || .1) / (o.parts || ['']).length], i) => ({ name, id: name + (o.form ? ' ' + o.form : '') + (o.parts ? ' ' + (i + 1) + '/' + o.parts.length : ''), cmd: part ? cmd + ' ' + part : cmd, alone: !!o.alone || (!!o.quiet && cpus().length >= 16), cores: o.cores || 1.5, mins })));
// --shard i/n: dealt by the table's minutes, the longest job first to the lightest share, so every machine deals alike whatever it
// remembers of its own runs; every share builds for itself
let mine = null;
if (args.includes('--shard')) {
  const [i, n] = String(args[args.indexOf('--shard') + 1]).split('/').map(Number);
  if (!(n >= 1 && i >= 1 && i <= n)) { console.error('--shard i/n: i from 1 to n'); process.exit(2); }
  const at = args.includes('--jobs') ? +args[args.indexOf('--jobs') + 1] || 1 : 1, weigh = j => j.mins * (j.alone ? at : 1);   // (one that runs alone holds the whole machine)
  const all = jobsOf(chosen), load = Array(n).fill(0), share = new Map();
  for (const [j] of all.map((j, k) => [j, k]).sort((a, b) => weigh(b[0]) - weigh(a[0]) || a[1] - b[1])) { const k = load.indexOf(Math.min(...load)); load[k] += weigh(j); share.set(j.id, k); }
  mine = new Set(all.filter(j => share.get(j.id) === i - 1).map(j => j.id));
  console.log(`  share ${i} of ${n}: ${mine.size} of ${all.length} jobs, about ${Math.round(load[i - 1])} min by the table: ${[...mine].join(', ') || 'none'}`);
}
// How many at a time. A suite in a browser keeps about a core and a half busy and one without a browser about one, and each
// takes under a GB (measured 2026-12-18). A job starts while its cores and a GB fit in what is free, read again as the run goes:
// three quarters of the threads (the rest is for whoever works on the machine) less the load of others (other agents' runs; a
// quarter of the threads at least, on a busy machine), the memory less 3 GB. --jobs N (TEST_JOBS): N at a time instead
const FIXED = Math.max(0, +(args.includes('--jobs') ? args[args.indexOf('--jobs') + 1] : process.env.TEST_JOBS) || 0), THREADS = cpus().length;
const gbOf = j => Math.max(1, j.cores / 2), sum = (on, f) => [...on].reduce((t, j) => t + f(j), 0);
/** what is there for this run's jobs, those that are on counted in: { cores, gb } */
const room = (on = []) => { const own = sum(on, j => j.cores); return { cores: Math.max(THREADS / 4, 1.5, (THREADS < 16 ? THREADS : THREADS * .75) - Math.max(0, loadavg()[0] - own)), gb: Math.max(1, freemem() / 2 ** 30 - 3 + sum(on, gbOf) * .7) }; };
const N = FIXED || Math.max(1, Math.floor(Math.min(room().cores / 1.5, room().gb)));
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
/* ---- each suite's last time here, to deal the longest first (in the folder git shares between its worktrees) ---- */
const LOGS = join('check-output', 'test-run'), KEEP = (() => { try { return join(resolve(git('rev-parse', '--git-common-dir')), 'test-run'); } catch (e) { return null; } })();
const readJson = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch (e) { return {}; } };
const TIMES = KEEP && join(KEEP, 'times.json'), took = TIMES ? readJson(TIMES) : {};
/** kept beside what another run may have written meanwhile */
const keep = (file, key, value) => { if (!file) return; mkdirSync(KEEP, { recursive: true }); const all = readJson(file); all[key] = value; writeFileSync(file + '.' + process.pid, JSON.stringify(all, null, 1)); renameSync(file + '.' + process.pid, file); };

// the jobs: a suite, or each part of one that is run in parts, longest first (by its last time here, else by the table's)
const jobs = jobsOf(chosen).filter(j => !mine || mine.has(j.id));
for (const j of jobs) j.s = took[j.cmd] || j.mins * 60;
const left = jobs;
if (left.length) console.log(`\n${left.length} to run, ${N === 1 ? 'one after another' : `${FIXED ? N + ' at a time (--jobs)' : 'about ' + N + ' at a time now, more as the machine has room'}, each into ${LOGS}/`}${left.some(j => j.alone) && N > 1 ? '; ' + left.filter(j => j.alone).map(j => j.id).join(' and ') + ' alone, last' : ''}`);
mkdirSync(LOGS, { recursive: true });
const live = new Set(), logOf = j => join(LOGS, j.id.replace(/[ /]/g, '-') + '.log');
const stopAll = code => { for (const p of live) try { process.kill(-p.pid); } catch (e) { /* gone */ } process.exit(code); };
process.on('SIGINT', () => stopAll(130)); process.on('SIGTERM', () => stopAll(143));
/** which files of a folder's job took half a minute or more, as its log says it ("ok   yard 175.6 s"), in minutes: what inJobs' lists above are written from */
function longest(j) {
  if (!['ed-hands', 'moves', 'stations'].includes(j.name)) return '';
  const L = [...readFileSync(logOf(j), 'utf8').matchAll(/^(?:ok  |FAIL) ([a-z][\w-]*) +([\d.]+) s$/gm)].map(m => [m[1], +m[2]]).filter(m => m[1] >= 30).sort((a, b) => b[1] - a[1]);
  return L.length ? `\n       in minutes: ${L.map(([n, s]) => `${n} ${(s / 60).toFixed(1)}`).join(', ')}` : '';
}
/** a job, into its log (beside others) or on the screen; { ok, s } */
const run = (j, shown) => new Promise(done => {
  const t = Date.now(), fd = shown ? null : openSync(logOf(j), 'w');
  if (shown) console.log(`\n▶ ${j.id}: ${j.cmd}`);
  const p = spawn(j.cmd, { shell: true, detached: true, stdio: shown ? 'inherit' : ['ignore', fd, fd] }); live.add(p);
  p.on('exit', code => {
    live.delete(p); if (fd !== null) closeSync(fd);
    j.ok = code === 0; j.took = (Date.now() - t) / 1000;
    if (j.ok) keep(TIMES, j.cmd, Math.round(j.took));
    if (!shown) console.log(`${j.ok ? 'ok  ' : 'FAIL'} ${j.id.padEnd(17)} ${fmt(j.took)}${j.ok ? '' : `, beside others: ${logOf(j)}`}${longest(j)}`);
    done();
  });
});
if (N === 1) for (const j of left) await run(j, true);
else {
  // the longest first, each as soon as there is room for it beside those that run (most: so many at once at the most)
  const dealt = (list, most = Infinity) => new Promise(done => {
    const queue = list.slice().sort((a, b) => b.s - a.s), on = new Set();
    const fits = j => { if (!on.size) return true; if (FIXED || on.size >= most) return on.size < Math.min(FIXED || most, most); const r = room(on); return sum(on, k => k.cores) + j.cores <= r.cores && sum(on, gbOf) + gbOf(j) <= r.gb; };
    const deal = () => {
      for (let i = queue.findIndex(fits); i >= 0; i = queue.findIndex(fits)) { const j = queue.splice(i, 1)[0]; on.add(j); run(j).then(() => { on.delete(j); deal(); }); }
      if (!on.size) { clearInterval(again); done(); }
    }, again = setInterval(() => queue.length && deal(), 20000);   // (others may have finished meanwhile)
    deal();
  });
  await dealt(left.filter(j => !j.alone));
  // the ones that time real sound or frames: the machine to themselves, together where it has threads to spare
  const quiet = left.filter(j => j.alone);
  if (THREADS >= 16) await Promise.all(quiet.map(j => run(j))); else for (const j of quiet) await run(j);
  // what failed beside others runs again, three at a time at the most, and what fails then once more with the machine to itself,
  // on the screen: only that counts (a check that fails only on a busy machine is the test's to mend, never the game's)
  const again = left.filter(j => !j.ok); for (const j of again) { j.beside = logOf(j) + '.busy'; renameSync(logOf(j), j.beside); }
  if (again.length > 1) await dealt(again, 3);
  for (const j of again.filter(j => !j.ok)) await run(j, true);
}
const failed = left.filter(j => !j.ok), beside = left.filter(j => j.ok && j.beside);
console.log('\n' + jobs.map(j => `${j.ok ? 'ok  ' : 'FAIL'} ${j.id.padEnd(17)} ${fmt(j.took)}${j.beside ? ', again' : ''}`).join('\n'));
if (beside.length) console.log(`failed on a busy machine, passed again (the test's to mend): ${beside.map(j => `${j.id} (${j.beside})`).join(', ')}`);
console.log(`${failed.length ? 'FAILED: ' + failed.map(j => j.id).join(', ') : 'all passed'} in ${fmt((Date.now() - t0) / 1000)}${opt('all') ? '' : ' (' + chosen.length + ' of ' + SUITES.length + ' suites)'}`);
process.exit(failed.length ? 1 : 0);
