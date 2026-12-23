// Moments of Emberdeep as the game draws them: one move of the Wanderer's, Codex's and Dan's in the four views, its frames side by side
// from the first to the last. All of it on one sheet at the size a player sees it (the game's own pixels: 427 x 240 of them fill a window of
// 1280 x 720), and enlarged on a sheet a hero. Twelve rows take about five seconds. A move is judged first on one bare figure, from every
// side (tools/pose-strip.mjs); this is how it is met: on a depth's floor, in its light, with whom it is done to, beside whoever stands by.
// Usage: node tools/build.mjs, then node tools/move-film.mjs <a moment> [options]
//   node tools/move-film.mjs ledge                    a name of MOV.stage (24-moves.js), at the first depth that has a place for it
//   node tools/move-film.mjs execution --measure      a spec: a file of tools/films/ by its name, or any file by its path
//   node tools/move-film.mjs "playground/yard/{hero}/new/kerb" --do "hold('sprint'); go(1, 0)" --secs 1.6
//                                                     an address of the page, what follows its #, and what is done there (F's calls, below)
//   node tools/move-film.mjs rope --compare before.html     each row with the same row of another build under it, and which frames differ
//                                                     (the page from before: git show origin/main:examples/emberdeep.html > before.html)
//   node tools/move-film.mjs --list                   the names there are, and the specs
// THE PICTURES. check-output/move-film/<name>.png has every row at real size: judge by that one, a figure of thirty pixels. <name>-x2-<hero>.png has
//   his four views enlarged: look there for what is wrong. No sheet is over 2560 pixels a side or 3.66 million in all, so whoever
//   opens one is shown it dot for dot; what does not fit goes on in a -2. Under a frame: the second it is of, and what begins in it (an action by its
//   name, a part of one, a blow that lands: hit, a foe that dies: kill). A row's heading says how long what he did took.
// WHAT IS FILMED
//   --hero wanderer,codex   whose, all three without it; a new hero by his id
//   --view iso,topdown      which views; the ground's four without it (the side course has one, its own)
//   --sides 4               the same with him facing each of so many ways, east first, a row each. A spec's scene turns with him; ledge
//                           and letgo take the lip on that side
//   --secs 1.2              from the moment's first frame; without it till what he does is over and --hold (.2) more, 2.6 at most
//   --frames 16             so many, evenly from the first to the last;  --every 3: each third sixtieth of a second, so many of them
//   --depth 8               where a name of MOV.stage is played;  --way 0,1  its second word (a side, or which rope)
//   --query mechs=dark      behind the page's ?;  --page other.html  another build;  --seed 3  another run of the dice (1)
// HOW IT LOOKS
//   --size 120x100          a picture, in the game's pixels, his feet nearly three quarters down it. Where that cuts him it is said: --size 150x130
//   --still                 the picture stays where he began, and he goes across it (it goes along with him without)
//   --scale 3               how much the second sheets enlarge (2; 0: none of them);  --wide 0  one sheet each, however large
//   --zoom 2                the game's own zoom, as the player's wheel sets it
//   --out dir/name.png      where to;  --jobs 4  pages at a time
// WHAT IT MEASURES
//   --measure               numbers under each frame, in the world's units, and the worst of each row in the console:
//                             feet  the lower foot over the floor: 0 stands on it, + is in the air, - is in the floor or under a lip
//                             slid  how far a foot that stands has gone since it came down
//                             leap  the most a joint moved in one sixtieth since the frame before, in his own frame, and which (a pop shows here)
//                             hand  L and R, how far each is from what it holds: the points a contact or the spec's touch has it on, and what
//                                   the state of his body says (hang: the lip, swing: the rope over him, hold: the thing in his hands)
//                           and whatever the spec's numbers(F) gives, by its name
//   --compare page.html     the other build's rows, tagged "before", the pixels that differ under each frame;  --expect-same  exit code 1 when any does
// A SPEC is a module, export default { ... } or a list of them ([{ name: 'a', ... }, ...]; --only a). Its functions run in the page and get F, a hand
// in the game (tools/ed-page.mjs: its header lists the calls); what they share they keep in the file, which imports nothing. Every field but at can go:
//   about      what it is, a line: the sheet's title and --list's
//   at         the page's address behind the #: 'depth-1', 'town', 'proving', 'playground/yard/{hero}/new/vault', 'playground/side/{hero}/ladder'
//   foes       [['husk', 26], ['skeleton', 40, -20, { mind: true }]]: the depth emptied, him in the middle of open floor (room: 5 cells
//              round), each foe so far ahead of him and to his right, doing nothing unless it has a mind
//   stage, way  a name of MOV.stage and its second word, once the foes stand
//   set(F)     whatever else makes the scene, before the first frame. What it ticks is not filmed
//   press      [[.1, 'interact'], [.3, 's0', .2], [.5, 'go', 1, 0], [.9, 'go']]: at that second a tap, one held so long, the stick pushed (ahead,
//              right; from the way he faces) or let go
//   each(F, t)  every sixtieth of a second, before its picture;  until(F)  true where it is over (then --hold more)
//   look(F)    the point the picture is centred on, instead of him: the middle between two;  touch: { R: F => [x, y, z] or null, L }  for --measure
//   numbers(F)  { gap: 3.2, held: 'yes' }: under each frame with --measure   (what --do does can set both: const m = foe('husk', 20); F.numbers = () => ({ hand: near(m) }))
//   hero, view, sides, secs, frames, every, size, still, query, zoom   as the options, which win over them
// --selftest: this tool's own check, about ten seconds. Exit code 1 when something went wrong in the page (an error, a warning, a line that is none, a
// place that is not there), 2 for a slip in the options.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { GROUND_VIEWS, HEROES, launch, planned, root, stageNames, visit } from './ed-page.mjs';

const VALUED = ['hero', 'heroes', 'view', 'views', 'sides', 'secs', 'hold', 'frames', 'every', 'depth', 'way', 'query', 'page', 'seed', 'size', 'scale', 'wide', 'zoom', 'out', 'compare', 'do', 'only', 'jobs'], FLAGS = ['still', 'measure', 'expect-same', 'list', 'selftest', 'help'];
const FILMS = join(root, 'tools/films'), AT = { pant: 1, knock: 1, carry: 1, throw: 1, teeter: 3, ledge: 3, letgo: 3, rope: 3, cable: 13, roll: 13, swim: 14 };   // (AT: where those of 24-moves.js show; one it has not is looked for)
/** something the command line has wrong: said in a line, exit code 2 */
class Slip extends Error {}
const slip = m => { throw new Slip('move-film: ' + m); }, here = p => { const r = relative(process.cwd(), p); return !r || r.startsWith('..') ? p : r.split('\\').join('/'); }, specs = () => existsSync(FILMS) ? readdirSync(FILMS).filter(f => f.endsWith('.mjs')).map(f => f.slice(0, -4)).sort() : [];

/** the command line read and held to what there is; what: the moment's own word */
function options(args) {
  const odd = args.filter(a => a.startsWith('--') && !VALUED.includes(a.slice(2)) && !FLAGS.includes(a.slice(2))); if (odd.length) slip('no option ' + odd.join(', ') + '. There are: ' + [...VALUED, ...FLAGS].map(o => '--' + o).join(', '));
  const opt = (...ns) => { for (const n of ns) { const i = args.indexOf('--' + n); if (i >= 0) { if (args[i + 1] === undefined || /^--[a-z]/.test(args[i + 1])) slip('--' + n + ' wants a value'); return args[i + 1]; } } return undefined; };
  const number = (n, lo, hi) => { const v = opt(n); if (v === undefined) return undefined; if (v === '' || !(+v >= lo && +v <= hi)) slip(`--${n} is a number from ${lo} to ${hi}`); return +v; }, list = (...ns) => { const v = opt(...ns); return v === undefined ? undefined : v.split(',').map(s => s.trim()).filter(Boolean); };
  const words = args.filter((a, i) => !a.startsWith('--') && !(i && args[i - 1].startsWith('--') && VALUED.includes(args[i - 1].slice(2)))); if (words.length > 1) slip(`one moment at a time (${words.join(', ')}): quote an address, put a value after its option`);
  const pages = ['page', 'compare'].map(n => { const f = opt(n); if (f !== undefined && !existsSync(resolve(f))) slip(`--${n}: ${f} is not there`); return f === undefined ? undefined : resolve(f); }), way = opt('way');
  return { what: words[0], hero: list('hero', 'heroes'), view: opt('view', 'views') === 'all' ? GROUND_VIEWS : list('view', 'views'), sides: number('sides', 1, 16), secs: number('secs', .02, 20), hold: number('hold', 0, 5), frames: number('frames', 1, 60), every: number('every', 1, 60), depth: number('depth', 1, 999), way: way === undefined ? undefined : way.includes(',') ? way.split(',').map(Number) : +way,
    query: opt('query'), page: pages[0] || join(root, 'examples/emberdeep.html'), compare: pages[1], seed: number('seed', 0, 1e9) ?? 1, size: opt('size'), scale: number('scale', 0, 8) ?? 2, wide: number('wide', 0, 30000) ?? 2560, zoom: number('zoom', .5, 4), out: opt('out'), do: opt('do'), only: list('only'),
    jobs: number('jobs', 1, 16) || Math.max(2, Math.min(4, Math.floor(cpus().length / 5))), still: args.includes('--still') || undefined, measure: args.includes('--measure'), same: args.includes('--expect-same') };
}
/** what the moment's word names, as specs: [{ name, code (the module's text, or null), i (which of its list), ...what it says }] */
async function moment(o, browser) {
  const w = o.what; if (!w) slip('what is it to film? A name of MOV.stage, a spec of tools/films/ or an address (--list has the names, the head of tools/move-film.mjs the rest)');
  const file = /\.m?js$/.test(w) ? resolve(w) : /^[\w-]+$/.test(w) && specs().includes(w) ? join(FILMS, w + '.mjs') : null;
  if (file) {
    if (!existsSync(file)) slip('no spec ' + w); let D; try { D = (await import(pathToFileURL(file).href)).default; } catch (e) { slip(`${w} is no module that loads by itself: ${e.message}`); } if (!D) slip(`${w} exports no moment: export default { at: 'depth-1', ... }`);
    const all = [].concat(D).map((S, i) => ({ ...S, name: S.name || (Array.isArray(D) ? String(i + 1) : ''), code: readFileSync(file, 'utf8'), i })), bad = all.find(S => !S.at); if (bad) slip(`${w}${bad.name ? ', ' + bad.name : ''}: at says where (at: 'depth-1')`);
    if (o.only) for (const n of o.only) if (!all.some(S => S.name === n)) slip(`--only: no "${n}" in ${w} (there are ${all.map(S => S.name || 'one without a name').join(', ')})`);
    return all.filter(S => !o.only || o.only.includes(S.name)).map(S => ({ ...S, short: S.name, name: basename(file).replace(/\.m?js$/, '') + (S.name ? '-' + S.name : '') }));
  }
  if (/[/{]|^(depth-\d+|town|proving|title|gallery|playground)$/.test(w)) return [{ name: w.replace(/^playground\//, '').replace(/\{hero\}\/?/g, '').replace(/\/new(?=\/|$)/, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '') || 'page', at: w, about: w, code: null, own: true }];
  let depth = o.depth || AT[w];
  if (!AT[w] || !depth) {   // (a name it has not heard of: is it one of the page's, and where)
    const V = await visit(browser, { at: 'depth-' + (o.depth || 1), page: o.page, query: o.query, seed: o.seed });
    try {
      const names = await V.page.evaluate(stageNames); if (!names.includes(w)) slip(`no moment "${w}". MOV.stage has ${names.join(', ')}; tools/films/ ${specs().join(', ') || 'none yet'}; and any address of the page (depth-3, playground/yard/{hero}/new/vault)`);
      depth = await V.run((F, [name, way, order]) => { for (const d of order) { if (F.ED.depth !== d) { F.X.descend(d); F.until(() => F.ED.depth === d && F.place === 'depth' && F.h && !F.h.act && !F.h.z, 8); } F.clear(); if (F.X.MOV.stage(name, way)) return d; } return 0; }, [w, o.way, o.depth ? [o.depth] : Array.from({ length: await V.page.evaluate(planned) }, (_, i) => i + 1)]);
      if (!depth) slip(`${o.depth ? 'depth ' + o.depth : 'no depth of the plan'} has a place for "${w}"${o.way === undefined ? '' : ' that way'}`);
    } finally { await V.close(); }
  }
  return [{ name: w, at: 'depth-' + depth, stage: w, way: o.way, about: `MOV.stage('${w}')`, code: null }];
}

/** in the page: the scene set, each sixtieth of a second from the moment's first frame pictured until it is over, the frames asked for laid side by side. F: the hand; O: what the row is.
 *  -> { url (n pictures w by h, side by side), n, t, says, nums (a list a frame), ticks, pick, acts: [[name, from, secs]], worst, cut } */
function film(F, O) {
  const S = O.i === null ? {} : [].concat(F.spec)[O.i], X = F.X, g = F.game, [w, h] = O.size; F.quiet(); if (O.zoom) g.setZoom(O.zoom); F.turned = O.a !== null; F.a = F.turned ? O.a : F.place === 'yard' ? F.h.facing : 0;
  if (O.foes) { F.clear().open(O.room); for (const f of O.foes) F.foe(...f); } else if (O.stage) F.clear(); else if (O.a !== null && F.h) { F.h.facing = F.a; if (F.h.aim !== undefined) F.h.aim = F.a; }
  if (S.set) S.set(F); if (O.foes) F.tick(30);
  if (O.stage) F.stage(O.stage, O.way !== null ? O.way : O.a !== null && /^(ledge|letgo)$/.test(O.stage) ? F.way().map(Math.round) : undefined);
  if (O.do) { const at = Object.keys(F).filter(k => /^[a-z]\w*$/i.test(k) && k !== 'spec'); new Function(...at, 'F', O.do)(...at.map(k => F[k]), F); }
  F.zero(); for (const [t, a, ...r] of S.press || []) F.at(t, () => { if (a === 'go') F.go(...(r.length ? F.way(...r) : [])); else if (r[0]) { F.hold(a); F.at(t + r[0], () => F.hold(a, false)); } else F.press(a); });
  const kept = [], acts = [], news = [], ears = ['hit', 'kill'].map(ev => { const on = e => { if (!news.includes(ev) && e.tgt && Math.hypot(e.tgt.x - F.h.x, e.tgt.y - F.h.y) < w) news.push(ev); }; X.BUS.on(ev, on); return () => X.BUS.off(ev, on); }), size = () => (F.rig && F.rig.o && F.rig.o.size) || 1, foot = {}, H = F.h, still = O.still ? [H.x, H.y, (H.z || 0) + 13] : null, dec = v => (Math.abs(v) < .05 ? 0 : v).toFixed(1);
  /** how far a hand is from what the state of his body says it has: the lip (hang, hangZ), the rope or the line over him (swing), the sides and the bottom of the thing in his hands (hold); null for none of them */
  const held = p => { const b = F.h, rs = typeof b.rigState === 'function' ? null : b.rigState, dx = p[0] - b.x, dy = p[1] - b.y, z = p[2] - (b.z || 0), c = Math.cos(b.facing), s = Math.sin(b.facing); if (!rs) return null; if (rs.hang) return Math.abs(z - (rs.hangZ || 0)); if (rs.swing !== undefined && rs.swing !== null) return Math.hypot(dx, dy);
    if (rs.hold && rs.hold.length > 3) { const [d, up, hw, th] = rs.hold; return Math.hypot(Math.max(0, Math.abs(dx * c + dy * s - d) - hw), Math.max(0, Math.abs(dy * c - dx * s) - hw), Math.max(0, up - z, z - up - th)); } return null; };
  const touch = S.touch || F.touch, numbers = S.numbers || F.numbers; let J0 = null, over = -1, acted = false, A0 = null, b0 = '';
  const most = O.ticks || Math.round((O.secs || (S.until ? 6 : 2.6)) * 60), hold = Math.round(O.hold * 60);
  for (let i = 0; i < most; i++) {
    F.tick(1); if (S.each) S.each(F, F.t); const D = F.doing, k = { t: F.t, says: '', m: null }, box = { w, h, at: S.look ? S.look(F) : still }; k.c = F.grab(box);
    if (D !== A0) { if (A0 && acts.length) acts[acts.length - 1][2] = F.t - acts[acts.length - 1][1]; if (D) { acts.push([F.act, F.t, 0]); k.says = F.act; } A0 = D; b0 = F.beat; } else if (F.beat !== b0) { b0 = F.beat; if (D && b0) k.says = b0; } else if (D && acts.length) acts[acts.length - 1][2] = F.t - acts[acts.length - 1][1];
    if (news.length) k.hit = news.splice(0).join(' ');
    { const [x, y] = F.corner(box); k.cut = 0; if (F.rig && F.rig.J) for (const j in F.rig.J) if (j !== 'bladeDir' && Array.isArray(F.rig.J[j])) { const p = F.px(F.joint(j), F.h); k.cut = Math.max(k.cut, x - p[0] + 7, y - p[1] + 7, p[0] - x - w + 7, p[1] - y - h + 3); } }   // (a joint is a middle: a head, a hand and what it holds are drawn round it)
    if (O.measure) {
      const m = k.m = {}, R = F.rig, J = {}, up = []; for (const s of ['L', 'R']) { const f = F.map && F.foot(s); if (!f) { foot[s] = null; continue; } const z = f[2] - F.floor(f[0], f[1]), q = foot[s]; up.push(z); foot[s] = z < .8 * size() ? { x: f[0], y: f[1], slid: q ? q.slid + Math.hypot(f[0] - q.x, f[1] - q.y) : 0 } : null; }
      if (up.length) { m.feet = Math.min(...up); m.slid = Math.max(...['L', 'R'].map(s => foot[s] ? foot[s].slid : 0)); }
      for (const j in R.J) if (j !== 'bladeDir' && Array.isArray(R.J[j])) { J[j] = R.J[j].slice(); const d = J0 && J0[j] ? Math.hypot(...J[j].map((v, a) => v - J0[j][a])) : 0; if (d > (m.leap || 0)) { m.leap = d; m.which = j; } } J0 = J;
      for (const s of ['L', 'R']) { const T = touch && touch[s] && touch[s](F), C = !T && (R.contacts || []).find(c => c.limb === 'hand' + s && c.w > .5); const p = F.hand(s), at = T ? F.off(p, T) : C ? C.off : p ? held(p) : null; if (at !== null) m['hand' + s] = at; }
      if (numbers) m.own = numbers(F) || {};
    }
    kept.push(k); if (F.act) acted = true;
    if (!O.ticks && !O.secs) { const end = S.until ? S.until(F) : acted && !F.act; if (!end) over = -1; else if (over < 0) over = i; if (over >= 0 && i - over >= hold) break; }
  }
  for (const f of ears) f(); const T = kept.length, n = O.pick ? O.pick.length : O.every ? Math.min(O.frames, Math.ceil(T / O.every)) : Math.min(O.frames, T), pick = O.pick || Array.from({ length: n }, (_, i) => O.every ? i * O.every : n < 2 ? 0 : Math.round(i * (T - 1) / (n - 1)));
  // the frames shown, side by side; what happened since the one before is said under each
  const c = document.createElement('canvas'); c.width = w * n; c.height = h; const q = c.getContext('2d'), says = [], nums = [], worst = {}; const bad = (name, v, t, more = '') => { if (Number.isFinite(v) && !(worst[name] && Math.abs(worst[name].v) >= Math.abs(v))) worst[name] = { v, t, more }; };
  pick.forEach((at, i) => {
    const from = i ? pick[i - 1] + 1 : 0, span = kept.slice(from, at + 1), k = kept[at]; if (!k) return; q.drawImage(k.c, i * w, 0); says.push([...new Set(span.flatMap(s => [s.says, s.hit]).filter(Boolean))].join(' '));
    if (!O.measure) return; const L = [], m = k.m, jump = span.reduce((a, b) => (b.m.leap || 0) > (a.m.leap || 0) ? b : a).m; if (m.feet !== undefined) L.push(`feet ${dec(m.feet)} slid ${dec(m.slid)}`); if (jump.leap) L.push(`leap ${dec(jump.leap)} ${jump.which}`);
    const hs = ['L', 'R'].filter(s => m['hand' + s] !== undefined); if (hs.length) L.push('hand ' + hs.map(s => s + dec(m['hand' + s])).join(' ')); for (const [name, v] of Object.entries(m.own || {})) L.push(`${name} ${typeof v === 'number' ? dec(v) : v}`); nums.push(L);
  });
  if (O.measure) for (const k of kept) { const m = k.m; bad('feet', m.feet, k.t); bad('slid', m.slid, k.t); bad('leap', m.leap, k.t, ' ' + m.which); bad('handL', m.handL, k.t); bad('handR', m.handR, k.t); for (const [name, v] of Object.entries(m.own || {})) if (typeof v === 'number') bad(name, v, k.t); }
  return { url: c.toDataURL('image/png'), n, t: pick.map(i => kept[i].t), says, nums, ticks: T, pick, acts: acts.map(([name, t, s]) => [name, t, s]), worst, cut: pick.filter(i => kept[i].cut > 0).length, by: Math.ceil(Math.max(...pick.map(i => kept[i].cut))), full: !O.secs && !O.ticks && T >= most };
}

/** in a page of its own: rows laid out on sheets no larger than wide a side, each picture scale times. -> { sheets: [{ url, w, h }], differ: a list a row that has two builds: how many pixels each frame differs by } */
async function lay([rows, O]) {
  const { w, h, scale, wide } = O, PAD = 6, GAP = 3, HEAD = 15, LINE = 11, W = w * scale, H = h * scale, limit = wide || 1e9, most = wide ? 3.66e6 : 1e12, load = async url => { const i = new Image(); i.src = url; await i.decode(); return i; }, fits = Math.max(1, Math.floor((limit - PAD * 2 + GAP) / (W + GAP))), N = Math.max(1, ...rows.flatMap(r => r.strips.map(s => s.n || 0))), per = Math.ceil(N / Math.ceil(N / fits)), across = Math.max(480, PAD * 2 + per * (W + GAP)), blocks = [], differ = [];
  for (const r of rows) {
    const strips = []; for (const s of r.strips) strips.push(Object.assign({ img: s.url ? await load(s.url) : null }, s)); const [A, B] = strips;
    if (A && B && A.img && B.img) { const px = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); return new Uint32Array(g.getImageData(0, 0, c.width, c.height).data.buffer); }, a = px(A.img), b = px(B.img), W0 = A.img.width, n = Array(A.n).fill(0); for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) n[Math.floor(k % W0 / w)]++; B.differ = n; differ.push(n); }
    const lines = s => s.img ? 1 + Math.max(0, ...(s.nums || []).map(l => l.length)) : 1, tall = strips.map(s => s.img ? Math.ceil(s.n / per) * (H + lines(s) * LINE + 5) : LINE + 4); blocks.push({ r, strips, lines, h: HEAD + tall.reduce((a, b) => a + b, 0) + strips.length * (strips.length > 1 ? LINE : 0) + 6 });
  }
  const pages = []; for (const b of blocks) { let p = pages[pages.length - 1]; if (!p || (p.h + b.h) * across > most || p.h + b.h > limit) pages.push(p = { h: PAD + HEAD, list: [] }); p.list.push(b); p.h += b.h; }
  const sheets = pages.map((p, no) => {
    const c = document.createElement('canvas'); c.width = across; c.height = p.h + PAD; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#1b1b24'; g.fillRect(0, 0, c.width, c.height); g.font = '10px monospace'; const say = (t, x, y, col = '#c8c8e0', most = 1e4) => { g.fillStyle = col; g.fillText(String(t).slice(0, most), x, y); };
    say(O.title + (pages.length > 1 ? `  (${no + 1} of ${pages.length})` : ''), PAD, PAD + 8, '#8f8aa8'); let y = PAD + HEAD;
    for (const b of p.list) {
      say(b.r.hero, PAD, y + 10, '#ffd36a'); say(b.r.label, PAD + (b.r.hero.length + 1) * 6, y + 10); y += HEAD;
      for (const s of b.strips) {
        if (b.strips.length > 1) { say(s.tag, PAD, y + 8, s.tag === 'now' ? '#7ad88a' : '#ff9ad8'); y += LINE; } if (!s.img) { say(s.note, PAD, y + 9, '#ff8a7a'); y += LINE + 4; continue; }
        const L = b.lines(s), fit = Math.floor(W / 6);
        for (let i = 0; i < s.n; i++) {
          const x = PAD + (i % per) * (W + GAP), Y = y + Math.floor(i / per) * (H + L * LINE + 5); g.drawImage(s.img, i * w, 0, w, h, x, Y, W, H); const t = s.t[i].toFixed(2).replace(/^0/, ''); say(t, x, Y + H + 9); if (s.differ) say(s.differ[i] ? s.differ[i] + ' px' : 'same', x + (t.length + 1) * 6, Y + H + 9, s.differ[i] ? '#ff7ae8' : '#6f6a88'); else say(s.says[i], x + (t.length + 1) * 6, Y + H + 9, '#ffb04a', fit - t.length - 1);
          (s.nums[i] || []).forEach((l, k) => say(l, x, Y + H + 9 + (k + 1) * LINE, '#9ab8e8', fit));
        }
        y += Math.ceil(s.n / per) * (H + L * LINE + 5);
      }
      y += 6;
    }
    return { url: c.toDataURL('image/png'), w: c.width, h: c.height };
  });
  return { sheets, differ };
}

/** one spec filmed: its rows run side by side, its sheets written. -> { name, rows, sheets: [{ file, w, h }], differ, errors } */
async function shoot(browser, S, o, write = true) {
  const heroes = o.hero || [].concat(S.hero || HEROES), side = /^playground\/side/.test(S.at), views = side ? ['side'] : o.view || [].concat(S.view || GROUND_VIEWS), sides = o.sides || S.sides || 0, size = String(o.size || S.size || '120x100').split('x').map(Number), errors = [];
  if (!(size.length === 2 && size.every(v => v >= 16 && v <= 420))) slip('--size is wide x high in the game\'s pixels: 120x100'); for (const v of views) if (!side && !GROUND_VIEWS.includes(v)) slip(`--view: no view "${v}" (there are ${GROUND_VIEWS.join(', ')}, or all)`);
  const O = { i: S.code ? S.i : null, stage: S.stage || null, way: S.way ?? null, foes: S.foes || null, room: S.room, do: o.do || null, secs: o.secs || S.secs || 0, hold: o.hold ?? S.hold ?? .2, frames: Math.round(o.frames || S.frames || 16), every: Math.round(o.every || S.every || 0), size, still: o.still || S.still || false, zoom: o.zoom || S.zoom || 0, measure: o.measure };
  const rows = heroes.flatMap(hero => Array.from({ length: sides || 1 }, (_, k) => k).flatMap(k => views.map(view => ({ hero, view, a: sides ? k / sides * Math.PI * 2 : null })))), left = rows.slice();
  const run = async (r, page, more) => {
    let V = null; const tag = `${r.hero}, ${r.view}${r.a === null ? '' : `, facing ${Math.round(r.a * 180 / Math.PI)}`}${page === o.page ? '' : ', the build before'}`;
    try { V = await visit(browser, { at: S.at, hero: r.hero, view: r.view, query: [S.query, o.query].filter(Boolean).join('&'), seed: o.seed, page }); if (S.code) await V.load(S.code); return await V.run(film, { ...O, a: r.a, ...more }); }
    catch (e) { if (page === o.page) errors.push(`${tag}: ${e.message}`); return { url: null, note: e.message, says: [], nums: [], acts: [] }; }
    finally { if (V) { for (const p of V.problems()) errors.push(`${tag}: ${p}`); await V.close(); } }
  };
  await Promise.all(Array.from({ length: Math.min(o.jobs, left.length) }, async () => { for (let r; (r = left.shift());) { r.now = await run(r, o.page); if (o.compare) r.before = r.now.url ? await run(r, o.compare, { ticks: r.now.ticks, pick: r.now.pick }) : { url: null, note: 'not filmed' }; } }));
  // what he did, from the first of it to the last
  const did = q => q.acts.length ? q.acts.map(([n, , s]) => `${n} ${s.toFixed(2)} s`).slice(0, 5).join(', ') + (q.acts.length > 5 ? ' ...' : '') : `${((q.ticks || 0) / 60).toFixed(2)} s`;
  for (const r of rows) { if (r.now.url) r.now.did = did(r.now); r.label = `${r.view}${r.a === null ? '' : `, facing ${Math.round(r.a * 180 / Math.PI)}`}   ${r.now.did || 'no picture'}`; r.strips = o.compare ? [{ ...r.now, tag: 'now' }, { ...r.before, tag: 'before' }] : [r.now]; }
  const base = resolve(o.out || join('check-output/move-film', S.name + '.png')).replace(/\.png$/, '') + (o.out && o.many ? '-' + S.short : ''), sheets = [], title = `${S.about && S.about !== S.at ? S.about + (S.about.includes(S.name) ? '' : ' (' + S.name + ')') + '   ' : ''}${S.at}${o.query || S.query ? ' ?' + [S.query, o.query].filter(Boolean).join('&') : ''}   seed ${o.seed}`, p = await (await browser.newContext()).newPage(); let differ = [];
  const put = async (list, scale, tail) => { const R = await p.evaluate(lay, [list.map(({ hero, label, strips }) => ({ hero, label, strips })), { w: size[0], h: size[1], scale, wide: o.wide, title }]); R.sheets.forEach((s, i) => { const file = `${base}${tail}${i ? '-' + (i + 1) : ''}.png`; if (write) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, Buffer.from(s.url.split(',')[1], 'base64')); } sheets.push({ file, w: s.w, h: s.h, scale }); }); return R.differ; };
  differ = await put(rows, 1, ''); if (o.scale > 1) for (const hero of heroes) await put(rows.filter(r => r.hero === hero), o.scale, `-x${o.scale}-${hero}`); await p.context().close();
  return { name: S.name, rows, sheets, differ, errors: [...new Set(errors)] };
}
/** what is said of one in the console */
function told(S, R, o, secs) {
  const out = [`${S.name}: ${S.about || S.at}, ${R.rows.length} row${R.rows.length > 1 ? 's' : ''} in ${secs.toFixed(1)} s`], num = q => Object.entries(q.worst || {}).map(([n, w]) => `${n} ${w.v.toFixed(1)}${w.more} at ${w.t.toFixed(2)}`).join('; '), same = []; let k = 0;
  for (const r of R.rows) {   // (views that say the same are one line)
    const q = r.now; if (!q.url) continue; const d = r.before && r.before.url ? R.differ[k++] : null, text = `${q.did}${q.full ? ' (it went on: --secs for more)' : ''}${d ? `, ${d.filter(Boolean).length || 'none'} of ${d.length} frames differ from the build before` : r.before ? ', the build before: ' + r.before.note : ''}${o.measure ? '\n              the most: ' + num(q) : ''}`;
    const s = same.find(s => s.hero === r.hero && s.a === r.a && s.text === text); if (s) s.views.push(r.view); else same.push({ hero: r.hero, a: r.a, text, views: [r.view] });
  }
  for (const s of same) out.push(`  ${s.hero.padEnd(9)} ${s.views.length === 4 ? 'all four views' : s.views.join(', ')}${s.a === null ? '' : `, facing ${Math.round(s.a * 180 / Math.PI)}`}: ${s.text}`);
  const cut = R.rows.filter(r => r.now.cut); if (cut.length && !o.still) { const by = Math.max(...cut.map(r => r.now.by)), [w, h] = String(o.size || S.size || '120x100').split('x').map(Number); out.push(`  part of him is outside the picture in ${cut.map(r => `${r.hero}'s ${r.view}${r.a === null ? '' : ' at ' + Math.round(r.a * 180 / Math.PI)} (${r.now.cut} of ${r.now.n})`).join(', ')}: --size ${w + by * 2 + 8}x${h + by * 2 + 8}`); }
  for (const s of R.sheets) out.push(`  ${here(s.file)}  ${s.w} x ${s.h}${s.scale > 1 ? ', ' + s.scale + ' times' : ', real size'}`);
  if (R.errors.length) out.push('  WENT WRONG:\n    ' + R.errors.join('\n    ')); return out.join('\n');
}

/* ---- the tool's own check ---- */
async function selftest(browser) {
  const t0 = Date.now(), bad = [], ok = (c, what) => { if (!c) bad.push(what); }, O = (...a) => Object.assign(options(a), { jobs: Math.min(4, Math.max(2, cpus().length - 1)) }), one = async (...a) => { const o = O(...a), [S] = await moment(o, browser); return shoot(browser, S, o, false); };
  // a staged move of all three, in two views: each does it, whole in the picture, at one speed in both views, and the frames go on
  const A = await one('ledge', '--view', 'iso,topdown', '--frames', '6', '--measure', '--scale', '0', '--size', '130x130'); ok(A.rows.length === 6 && A.rows.every(r => r.now.url && r.now.n === 6 && r.now.acts[0] && r.now.acts[0][0] === 'MOV_hang' && r.now.acts[0][2] > .8 && r.now.says[0] === 'MOV_hang'), 'ledge: three heroes hang at a lip in two views: ' + JSON.stringify(A.rows.map(r => r.now.acts)));
  ok(!A.errors.length && A.rows.every(r => !r.now.cut), 'ledge: nothing wrong, each whole in his picture: ' + [...A.errors, ...A.rows.map(r => r.now.cut)].join(' ')); ok(HEROES.every(h => new Set(A.rows.filter(r => r.hero === h).map(r => r.now.ticks)).size === 1), 'ledge: as long in either view'); ok(A.sheets.length === 1 && A.sheets[0].w <= 2560 && A.sheets[0].w * A.sheets[0].h <= 3.7e6, 'one sheet, no larger than a look: ' + JSON.stringify(A.sheets));
  const W = A.rows[0].now, feet = W.nums.map(l => parseFloat(l[0].slice(5))); ok(feet.some(v => v < -8) && Math.abs(feet[feet.length - 1]) < 1.5, `the numbers: his feet are far under the lip as he hangs and on the floor as he ends (${feet.join(' ')})`);
  // the same again is the same to the pixel, and so is a comparison with itself; with its moves off the page before has no such moment, and says so
  const B = await one('ledge', '--hero', 'wanderer', '--view', 'iso', '--frames', '6', '--size', '130x130', '--compare', join(root, 'examples/emberdeep.html')); ok(B.rows[0].now.url === W.url, 'the same command gives the same pixels'); ok(B.differ.length === 1 && B.differ[0].length === 6 && !B.differ[0].some(Boolean), 'a build differs from itself in no frame: ' + JSON.stringify(B.differ)); ok(B.sheets.length === 2 && /ledge-x2-wanderer\.png$/.test(B.sheets[1].file), 'and the enlargement is a sheet of his: ' + B.sheets.map(s => s.file));
  // a spec: a foe before him, a press, its own numbers; turned four ways; another seed is another picture
  const C = await one('execution', '--hero', 'wanderer', '--view', 'iso', '--sides', '4', '--frames', '8', '--measure', '--scale', '0'); ok(C.rows.length === 4 && C.rows.every(r => r.now.url && r.now.acts.some(a => a[0] === 'execute') && r.now.says.some(s => /kill/.test(s))) && new Set(C.rows.map(r => r.now.url)).size === 4, 'execution: pressed, he executes, facing each of four ways: ' + JSON.stringify(C.rows.map(r => [r.now.note, r.now.acts, r.now.says])));
  ok(!C.errors.length && C.rows.every(r => r.now.nums.every(l => l.some(s => /^gap /.test(s)))), 'execution: the spec\'s own number under every frame, nothing wrong: ' + C.errors.join(' '));
  // the yard, by an address and a line of what to do
  const Y = await one('playground/yard/{hero}/new/kerb', '--hero', 'wanderer', '--view', 'brawler', '--do', 'hold("sprint"); go(1, 0); when(h => h.vx > 100, () => press("jump"))', '--secs', '1', '--frames', '5', '--scale', '0', '--still', '--size', '200x90'); ok(Y.rows[0].now.n === 5 && Y.name === 'yard-kerb' && !Y.errors.length, 'an address: ' + JSON.stringify([Y.name, Y.rows[0].now.n, Y.errors]));
  // what goes wrong is said: a name that is none with the right ones, an option that is none, no place for it, an error in the scene
  const said = async (...a) => { try { const R = await one(...a); return R.errors.join(' | '); } catch (e) { return (e instanceof Slip ? 'slip: ' : 'threw: ') + e.message; } };
  const no = [[['legde'], /^slip: .*no moment "legde".*ledge, letgo.*execution/], [['ledge', '--frame', '3'], /^slip: .*no option --frame/], [['ledge', '--depth', '1', '--hero', 'dan', '--view', 'iso'], /has no place for "ledge"/], [['ledge', '--view', 'isometric'], /^slip: .*no view "isometric"/], [['ledge', '--hero', 'conan', '--view', 'iso'], /no hero "conan" \(there are wanderer, codex, dan/], [['depth-1', '--hero', 'dan', '--view', 'iso', '--secs', '.1', '--do', 'foe("hsuk", 20)'], /no monster "hsuk".*husk/], [['depth-1', '--hero', 'dan', '--view', 'iso', '--secs', '.1', '--do', 'E.t("move.none.name")'], /no such line: move\.none\.name/], [['depth-3', '--hero', 'dan', '--view', 'iso', '--secs', '.1', '--do', 'before("pit"); foe("husk", 60)'], /no floor for a husk 60 ahead/]];
  const N = await one('depth-1', '--hero', 'wanderer', '--view', 'iso', '--sides', '4', '--secs', '.1', '--frames', '2', '--scale', '0', '--do', 'clear(); before("wall", 22); foe("husk", 12)'); ok(!N.errors.length && N.rows.every(r => r.now.url), 'a wall before him on each of four sides, and a foe between: ' + N.errors.join(' '));
  await Promise.all(no.map(async ([a, re]) => { const s = await said(...a); ok(re.test(s), `${a.join(' ')}: ${s || 'nothing said'}`); }));
  console.log(bad.length ? 'move-film FAILED:\n  ' + bad.join('\n  ') : `move-film ok in ${((Date.now() - t0) / 1000).toFixed(1)} s: three heroes at a lip, the same twice to the pixel, a build against itself, an execution from four sides, a wall on each side, the yard, and ${no.length} slips each named`); return bad.length ? 1 : 0;
}

let browser = null, code = 0;
try {
  const args = process.argv.slice(2), o = options(args.filter(a => a !== '--selftest')); if (args.includes('--help')) { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '')); process.exit(0); }
  if (!existsSync(o.page)) slip(`${here(o.page)} is not there: node tools/build.mjs builds the page`); browser = await launch();
  if (args.includes('--selftest')) code = await selftest(browser);
  else if (args.includes('--list')) {
    const V = await visit(browser, { page: o.page, into: 0 }); console.log('MOV.stage: ' + (await V.page.evaluate(stageNames)).join(', ')); await V.close();
    for (const f of specs()) for (const S of [].concat((await import(pathToFileURL(join(FILMS, f + '.mjs')).href)).default)) console.log(`${f}${S.name ? ' --only ' + S.name : ''}: ${S.about || S.at}`);
  } else {
    const list = await moment(o, browser); o.many = list.length > 1;
    for (const S of list) { const t = Date.now(), R = await shoot(browser, S, o); console.log(told(S, R, o, (Date.now() - t) / 1000)); if (R.errors.length || R.rows.some(r => !r.now.url) || (o.same && (R.differ.length < R.rows.length || R.differ.some(d => d.some(Boolean))))) code = 1; }
  }
} catch (e) { if (!(e instanceof Slip)) throw e; console.error(e.message); code = 2; } finally { if (browser) await browser.close(); }
process.exit(code);
