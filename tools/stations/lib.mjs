// The stations' library (tools/stations-test.mjs runs the suites of this folder): a station of the playground (src/emberdeep/93-playground.js) held to its move
// in the built page, in Chromium, on a clock that moves only when it is told to (tools/ed-page.mjs). A case takes about a second and gives the same numbers on
// any machine, however busy. A suite is one file of this folder, one station, its header its manual, what it holds a line a case:
//   import { station, check, every, done } from './lib.mjs';
//   const S = station('hearth');
//   await S.stands();                                          // its address: he stands at its reset point, its sign and its how-to there, all of it words
//   const W = await S.walkUps({ from: ['s', 'se', 'sw'], prompt: 'light_fire' },
//     F => ({ lit: F.until(() => F.PG.ground('cottage').hearth.on, 3) }));     // from three sides at three sizes, the use key on the first frame the prompt shows
//   every(W, w => w.lit > 0, 'pressed as the prompt shows, he lights it');
//   done();                                                    // the last line: what went wrong in the pages counts too
// node tools/build.mjs first; then node tools/stations/<name>.mjs runs one alone, --file <a built page> on another build.
// What runs in the page is a function sent there as its text: it knows F, the hand in the page (tools/ed-page.mjs, its header lists the calls: go, press, until,
// watch, act, prompt, words, hand('L'), near(p), shot('name') ...), its second word and the page, and nothing of the file it is written in.
// station(id)             the station's name ->
//   visit(o, fn, arg)     a page of its own at the station's address, a second and a half after it opened, and what fn(F, arg) gives back there. o: hero ('wanderer'),
//                         size (1, .5, 1.5, 2: the yard's), view ('iso'), version ('new'), query, into (seconds)
//   visits(list)          several side by side: [[o, fn, arg], ...] -> what each gave
//   stands(heroes)        at its address he is at its reset point, at rest, facing it, its own sign the nearest, its how-to lines whole: checked for each hero (all three)
//   walkUps(o, fn)        he is put so far from a thing on each side and walks at it until its prompt shows; on that frame the stick is let go and the key pressed, and fn(F, w)
//                         goes on from there. o: prompt: the id, or several; from: sides of it by the compass (['n', 'e', 's', 'w']; a wall's thing has fewer) or degrees;
//                         to: F => the thing or its point (without it the one straight ahead of the reset point that the prompt is for); press ('interact'; null: none); sizes ([1, .5, 2]); far (44; nearer where that is no floor); held (0: seconds he
//                         still pushes after the press); heroes (['wanderer']), views (['iso']), secs (4: to get there). -> a row a walk: { hero, view, size, from,
//                         prompt: seconds until it showed, -1 for never, gap: how far off he was, ...what fn gave }; a side with no floor to come from is an error:
//                         name another
//   shows(more)           what tools/yard-names.mjs says is to be seen at this station, held to what was really played near him in all the pages this suite has opened of it so far (visit, visits, walkUps): a name written there and seen in none of them fails.
//                         more: a list of names ('a jig') seen some other way, each with a reason beside it in the suite. Say it last, once the cases have run
//   The pictures fn takes (F.shot, F.strip) are check-output/stations/<id>-<name>.png, each named as it is written
// check(ok, what, detail)   a line of the report; a false one fails the file, its detail printed.  every(rows, test, what)   one check over all the rows, the ones that
//   fail it printed.  note(text)   a line that checks nothing.  secs(v)   .35 s, or never.  HEROES   the three.  done()
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { HEROES, launch, root, visit as open } from '../ed-page.mjs';
import { KIND, YARD, plays } from '../yard-names.mjs';

export { HEROES };
const at = process.argv.indexOf('--file'), FILE = at >= 0 ? process.argv[at + 1] : 'examples/emberdeep.html', OUT = join(root, 'check-output/stations'), AT_ONCE = Math.max(1, Math.min(4, availableParallelism() - 1));
// The plates and other groups of stations can ask for dozens of single visits at once. Bound the
// number of open pages across the whole browser, even for visits made outside visits(list).
const waiting = [];
let free = AT_ONCE;
async function enter() { if (free) free--; else await new Promise(resolve => waiting.push(resolve)); }
function leave() { if (waiting.length) waiting.shift()(); else free++; }

let fails = 0, told = [], browser = null;
const say = v => v === undefined ? '' : ': ' + (typeof v === 'string' ? v : JSON.stringify(v, (k, x) => typeof x === 'number' ? +x.toFixed(3) : x));
export function check(ok, what, detail) { if (!ok) fails++; console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${what}${ok ? '' : say(detail)}`); return !!ok; }
export function every(rows, test, what) { const bad = rows.filter(r => !test(r)); return check(rows.length > 0 && !bad.length, `${what} (${rows.length - bad.length} of ${rows.length})`, bad.length ? bad.slice(0, 4) : 'no row to look at'); }
export const note = text => console.log('       ' + text), secs = v => Number.isFinite(v) && v >= 0 ? v.toFixed(2) + ' s' : 'never';
/** the file's end: what the pages reported (an error, a warning, a line that is none) fails it. The runner takes the exit for the file's turn */
export function report() { if (told.length) check(false, 'nothing went wrong in the pages', [...new Set(told)].slice(0, 6).join(' | ')); const n = fails; fails = 0; told = []; return n; }
// A directly run suite can throw while inspecting a missing result, before it calls done().
// The grouped runner drains this report after each suite. Print any remainder at exit.
process.once('exit', () => { if (told.length && report()) process.exitCode = 1; });
export function done() { process.exit(report() ? 1 : 0); }
/** the runner's: the browser every file shares, shut */
export const close = async () => { if (browser) await (await browser).close(); browser = null; };

export function station(id) {
  const played = new Set();
  /** a page at the station; what fn gives there. An error in it is the case's: printed, and null */
  async function visit(o = {}, fn = () => null, arg) {
    const { hero = 'wanderer', size = 1, version = 'new', view = 'iso', query = '', into = 1.5 } = o, addr = `playground/yard/${hero}/${version}/${id}`; let V = null;
    await enter();
    try {
      V = await open(await (browser || (browser = launch())), { at: addr, hero, view, query, into, page: FILE, early: plays }); const there = await V.run((F, [id, size]) => { if (!F.PG.spots[id]) return Object.keys(F.PG.spots); if (size !== 1) F.size(size).spot(id).tick(12); F.zero(); return null; }, [id, size]);
      if (there) throw new Error(`no station "${id}" in the yard (there are ${there.join(', ')})`);
      const out = await V.run(fn, arg), shots = await V.run(F => F.shots); for (const n of await V.run(() => [...window.__played])) played.add(n); for (const name in shots) { const file = join(OUT, `${id}-${name}.png`); mkdirSync(OUT, { recursive: true }); writeFileSync(file, Buffer.from(shots[name].split(',')[1], 'base64')); note('picture: ' + file.slice(root.length + 1).replace(/\\/g, '/')); }
      return out;
    } catch (e) { told.push(`${addr}: ${e.message}`); return null; } finally {
      try { if (V) { for (const p of V.problems()) told.push(`${addr}: ${p}`); await V.close(); } }
      catch (e) { told.push(`${addr}: ${e.message}`); }
      finally { leave(); }
    }
  }
  const visits = list => Promise.all(list.map(args => visit(...args)));
  /** its address, for each hero */
  async function stands(heroes = HEROES) {
    const R = await visits(heroes.map(hero => [{ hero, into: .3 }, (F, id) => { const s = F.PG.spots[id], h = F.h, how = F.PG.howto(id); return { off: Math.hypot(h.x - s[0], h.y - s[1]) + Math.abs((h.z || 0) - s[2]), v: Math.hypot(h.vx || 0, h.vy || 0, h.vz || 0), turn: Math.abs(F.E.angDiff(h.facing, s[3])), sign: F.PG.station, plate: F.line('sign.' + id), how, act: F.act }; }, id]));
    const words = s => /[a-z]{2}/i.test(s) && !/^[a-z0-9_]+(\.[a-z0-9_]+)+$/i.test(s) && !/\{key/.test(s);
    R.forEach((r, i) => check(!!r && r.off < 3 && r.v < 1 && r.turn < .05 && r.sign === id && words(r.plate) && r.how.length > 0 && r.how.every(words), `${heroes[i]} at its address: at its reset point, at rest, facing it; its sign ("${r && r.plate}"), its how-to of ${r && r.how.length}`, r || 'no page'));
    return R;
  }
  /** up to a thing from each side, at each size, the key on the first frame its prompt shows */
  async function walkUps({ to = null, from = ['n', 'e', 's', 'w'], prompt, press = 'interact', sizes = [1, .5, 2], far = 44, held = 0, heroes = ['wanderer'], views = ['iso'], secs = 4 }, fn = null) {
    const rows = await visits(heroes.flatMap(hero => views.flatMap(view => sizes.map(size => [{ hero, size, view }, (F, o) => {
      const ANGLE = { e: 0, se: 45, s: 90, sw: 135, w: 180, nw: 225, n: 270, ne: 315 }, then = o.fn && (0, eval)('(' + o.fn + ')'), shows = () => o.prompt.includes(F.prompt), out = []; let thing = o.to && (0, eval)('(' + o.to + ')');
      if (!thing) {   // (none said: the one the prompt is for when he walks straight ahead from the reset point, which faces it)
        const f = F.spot(o.id).tick(6).h.facing; F.go(Math.cos(f), Math.sin(f)); const met = F.until(shows, 3); F.go(); const T = F.PG.inYard.use && F.PG.inYard.use.thing; if (met < 0 || !T || T.x === undefined) throw new Error(`straight ahead of its reset point ${met < 0 ? `"${o.prompt.join('", "')}" never shows (${F.prompt || 'nothing'} does)` : 'the prompt is for no one thing'}: say where it is, to: F => the thing or its point`); thing = () => T;
      }
      const point = () => { const p = thing(F); return Array.isArray(p) ? p : [p.x, p.y]; };
      for (const from of o.from) {
        F.spot(o.id).tick(6); const a = (typeof from === 'number' ? from : ANGLE[from]) * Math.PI / 180, p = point(); if (Number.isNaN(a)) throw new Error(`from "${from}": n, ne, e, se, s, sw, w, nw or degrees`);
        let far = o.far; while (far > 16 && !F.free(p[0] + Math.cos(a) * far, p[1] + Math.sin(a) * far)) far -= 2; if (far <= 16) throw new Error(`from ${from} there is no floor to come from (${p.map(Math.round)})`);
        F.put(p[0] + Math.cos(a) * far, p[1] + Math.sin(a) * far, a + Math.PI).tick(10); const w = { hero: o.hero, view: o.view, size: o.size, from }; if (shows()) throw new Error(`from ${from} its prompt shows already where he is put, ${far} off: far: more`);
        F.fresh(); w.prompt = F.walk(point, shows, o.secs, !!o.held); { const q = point(); w.gap = Math.hypot(q[0] - F.h.x, q[1] - F.h.y); }
        if (w.prompt >= 0 && o.press) F.press(o.press); if (o.held) { F.tick(Math.round(o.held * 60)); F.go(); } if (then && w.prompt >= 0) Object.assign(w, then(F, w)); F.go(); out.push(w);
      }
      return out;
    }, { id, hero, view, size, to: to && String(to), fn: fn ? String(fn) : null, from, prompt: [].concat(prompt), press, far, held, secs }]))));
    return rows.flatMap(r => r || []);
  }
  /** its row of tools/yard-names.mjs, against what was played */
  function shows(more = []) {
    const row = Object.entries(YARD[id] || {}).flatMap(([k, list]) => list.split(' ').map(n => [k, n])), none = row.filter(([k, n]) => !played.has(`${k} ${n}`) && !more.includes(`${k} ${n}`)); if (process.argv.includes('--played')) note(`${id}, played: ${[...played].sort().join(', ')}`);
    return check(row.length > 0 && !none.length, `${id}: each of the ${row.length} names the closing check has here was played (tools/yard-names.mjs)`, none.map(([k, n]) => `${KIND[k]} ${n}`).join(', ') || 'it has no row there');
  }
  return { id, visit, visits, stands, walkUps, shows };
}
