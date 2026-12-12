// The kits suite's part that needs no browser: every 2D kit in dist/kits/ (node tools/build.mjs writes them), the file a
// model gets, opened in a stand-in page (tools/page.mjs: a window of 960 x 640 made in Node, as tools/kits-test.mjs
// opens in a browser) and held to what that suite holds it to:
//   1. its title: no errors, and its menu lists its one slice
//   2. its proof: the slice's run(600) twice gives the same hash, with no errors
//   3. its bot, where its slice has one (bot(): it plays to the end through the game's own rules, as a player would): the
//      end it must reach (tools/kit-bots.mjs, BOTS: the list the browser suite reads), with no errors
//   4. nothing the kit diet left out was called (its stubs warn "left out of this kit")
// So a change to the engine or to a starter that stops a kit's game being played to its end shows where no browser
// starts: a hero that a hit now drops onto spikes, a boss that can't be reached, a part the diet cut that a game calls.
// What it cannot see, and tools/kits-test.mjs (in a browser) does: a pixel (the stand-in page draws nothing: a draw's
// errors show, no picture does), the 3D kits (they build their world with WebGL), a kit's size in tokens, its words
// in the test languages, the two racers' GBA screen, the reference editions' title menu, and --compare. A pass here
// is not a pass there: a browser lays text out by its font, and a proof's hash here need not be a browser's.
// Each kit plays in a process of its own (a kit that hangs or throws stops only itself), --jobs at a time (the
// machine's cores, 8 at most); a kit has --limit seconds to finish (900). The whole suite takes a few minutes: the
// park's ten days and the RTS's match are the long ones.
//   --dir <dir>   the kits of another build, in place of dist/kits. git keeps every build's kits, so whether a bot
//                 that fails here failed before a change is one command away:
//                 git show <commit>:dist/kits/my-3d2dge-<id>.html > <dir>/my-3d2dge-<id>.html
// Usage: node tools/kits-node-test.mjs [--dir <dir>] [--jobs n] [--limit s] [kit ...]   (exit code 1 on a failure)
import { spawn } from 'node:child_process';
import { readdirSync, statSync, existsSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from './page.mjs';
import { BOTS } from './kit-bots.mjs';

const self = fileURLToPath(import.meta.url), root = join(dirname(self), '..');
const args = process.argv.slice(2), VALUED = ['dir', 'jobs', 'limit', 'one'], opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };

// one kit, in this process: what its page said, as a line of JSON (the suite's other half reads it)
if (opt('one')) {
  const file = opt('one'), id = args[args.indexOf('--one') + 2], out = { id };
  const page = open(file, { width: 960, height: 640 }), G = page.window.__game, t0 = Date.now();
  const errs = (game, from = 0) => game.errors.slice(from).map(e => (e.where ? e.where + ': ' : '') + e.message);
  if (!G || !G.game) out.title = { started: false, errors: page.errors.slice(0, 3) };
  else {
    const game = G.game, slice = G.scenes && G.scenes[id];
    for (let i = 0; i < 30; i++) page.tick();   // (half a second of frames: its boot screen, its title drawn)
    out.title = { started: true, scene: game.sceneName, menu: G.titleMenu ? G.titleMenu.items.map(x => typeof x === 'string' ? x : x.label) : null, errors: [...page.errors, ...errs(game)].slice(0, 3) };
    if (slice && typeof slice.run === 'function') {
      const e0 = game.errors.length, p0 = page.errors.length;
      try { out.proof = { r: [slice.run(600), slice.run(600)] }; } catch (e) { out.proof = { thrown: e.message }; }
      out.proof.errors = [...errs(game, e0), ...page.errors.slice(p0)].slice(0, 3);
    }
    if (slice && typeof slice.bot === 'function') {
      const p0 = page.errors.length, t = Date.now();
      try { out.bot = { r: slice.bot() }; } catch (e) { out.bot = { r: { thrown: e.message } }; }
      out.bot.errors = page.errors.slice(p0, p0 + 3); out.bot.seconds = (Date.now() - t) / 1000;
    }
    out.left = page.logs.filter(l => /left out of this kit/.test(l[1])).map(l => l[1]).slice(0, 3);
  }
  out.seconds = (Date.now() - t0) / 1000;
  process.stdout.write(JSON.stringify(out) + '\n', () => process.exit(0));   // (the page's timers and its loop end with the process)
} else {
  const K = opt('dir') ? resolve(opt('dir')) : join(root, 'dist/kits'), jobs = Math.max(1, +opt('jobs') || Math.min(8, availableParallelism())), limit = +opt('limit') || 900;
  const only = args.filter((a, i) => !a.startsWith('--') && !(i && VALUED.includes(args[i - 1].slice(2)) && args[i - 1].startsWith('--')));
  const three = only.filter(k => k.startsWith('3d-'));
  if (three.length) console.log(`${three.join(', ')}: a 3D kit builds its world with WebGL, which the stand-in page has none of: node tools/kits-test.mjs ${three.join(' ')} plays it, in a browser`);
  if (three.length && three.length === only.length) process.exit(2);   // (nothing asked for that plays here)
  const kits = (existsSync(K) ? readdirSync(K) : []).filter(f => /^my-3d2dge-.+\.html$/.test(f) && !f.startsWith('my-3d2dge-3d-')).sort().map(f => ({ file: f, id: f.replace(/^my-3d2dge-|\.html$/g, '') }))
    .filter(k => !only.length || only.includes(k.id));
  if (!kits.length) { console.error(`no 2D kits in ${K}${opt('dir') ? '' : ' (run node tools/build.mjs)'}${only.length ? ' named ' + only.filter(k => !three.includes(k)).join(', ') : ''}`); process.exit(1); }

  const problems = [], t0 = Date.now();
  // a result as a line to read: a long list as its first and last few, a long line cut
  const short = (v, n = 1500) => { const s = typeof v === 'string' ? v : JSON.stringify(v, (k, x) => Array.isArray(x) && x.length > 12 ? [...x.slice(0, 5), `… ${x.length - 8} more …`, ...x.slice(-3)] : x); return s && s.length > n ? s.slice(0, n) + '…' : s; };
  // a kit played in a process of its own: its line of JSON, or why there is none
  const play = k => new Promise(done => {
    const c = spawn(process.execPath, [self, '--one', join(K, k.file), k.id], { stdio: ['ignore', 'pipe', 'pipe'] }), t = Date.now();
    let out = '', err = '', late = false;
    const timer = setTimeout(() => { late = true; c.kill('SIGKILL'); }, limit * 1000);
    c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { err += d; });
    c.on('close', code => {
      clearTimeout(timer);
      let r = null; try { r = JSON.parse(out.trim().split('\n').pop()); } catch (e) { /* no line: it stopped first */ }
      done(r || { failed: late ? `it did not finish in ${limit} s` : `it stopped (exit code ${code}) with no result: ${short(err.trim().split('\n').slice(-4).join(' | '), 600)}`, seconds: (Date.now() - t) / 1000 });
    });
  });
  // a kit's checks, from what its page said
  const report = (k, r) => {
    const lines = [], check = (name, ok, detail = '') => { lines.push(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
    lines.push(`\n${k.file} (${statSync(join(K, k.file)).size.toLocaleString('en')} bytes, ${r.seconds.toFixed(1)} s)`);
    if (r.failed) { check(k.file + ': played in the stand-in page', false, r.failed); return lines; }
    const T = r.title;
    if (!T.started) { check(k.file + ': the title', false, 'it did not start: ' + short(T.errors.join(' | '), 700)); return lines; }
    check(k.file + ': the title, its menu listing its one slice', T.scene === 'title' && !T.errors.length && Array.isArray(T.menu) && T.menu.length === 1, JSON.stringify(T.menu) + (T.scene === 'title' ? '' : ' at ' + T.scene) + (T.errors.length ? ' ' + short(T.errors.join(' | '), 700) : ''));
    const P = r.proof;
    check(`${k.file}: ${k.id}.run(600) twice, the same hash, no errors`, !!P && !P.thrown && P.r[0] === P.r[1] && P.r[0] !== undefined && P.r[0] !== null && !P.errors.length,
      !P ? 'the slice has no run(n)' : P.thrown || (P.r.join(', then ') + (P.errors.length ? ' ' + short(P.errors.join(' | '), 700) : '')));
    const B = BOTS[k.id];
    if (B || r.bot) {
      const b = r.bot && r.bot.r; let ok = false, why = '';
      if (!r.bot) why = 'the slice has no bot() and tools/kit-bots.mjs expects one';
      else if (!B) why = 'no expectation in BOTS (tools/kit-bots.mjs) ' + short(b);
      else { try { ok = !!b && !b.thrown && !b.errors && !!B.ok(b) && !r.bot.errors.length; } catch (e) { why = 'its result is not the shape its expectation reads (' + e.message + ') '; } if (!ok) why += short(b) + (r.bot.errors.length ? ' ' + short(r.bot.errors.join(' | '), 500) : ''); }
      check(`${k.file}: its bot ${B ? B.say : 'plays'}, with no errors`, ok, ok ? `in ${r.bot.seconds.toFixed(1)} s` : why);
    }
    check(`${k.file}: nothing the kit diet left out was called`, !r.left.length, r.left.join(' | '));
    return lines;
  };
  // --jobs kits at a time, each kit's lines printed in the kits' order as soon as the ones before it are in
  console.log(`${kits.length} 2D kit${kits.length === 1 ? '' : 's'} of ${K}, each in a stand-in page (tools/page.mjs), ${Math.min(jobs, kits.length)} at a time`);
  const done = new Array(kits.length); let next = 0, shown = 0;
  const worker = async () => { while (next < kits.length) { const i = next++; done[i] = report(kits[i], await play(kits[i])); while (shown < kits.length && done[shown]) console.log(done[shown++].join('\n')); } };
  await Promise.all(Array.from({ length: Math.min(jobs, kits.length) }, worker));
  console.log(`\n${problems.length ? problems.length + ' FAILED' : 'all passed'} in ${((Date.now() - t0) / 1000).toFixed(1)} s (${kits.length} 2D kit${kits.length === 1 ? '' : 's'}, no browser)`);
  process.exit(problems.length ? 1 : 0);
}
