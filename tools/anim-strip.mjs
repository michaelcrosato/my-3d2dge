// Frame strips of animation clips with no browser: each clip as a row of frames from its start to its end, on the
// engine's Humanoid as a game shows it (the engine's own draw and the clip player, src/mocap/mocap.js, on a canvas in
// plain JavaScript, tools/soft-canvas.mjs), and each frame in words (where the body, the hands and the feet are), for
// choosing a clip, checking one that was cut or edited, and finding the moment to hang a cue on (a hit, a footstep).
// Usage: node tools/anim-strip.mjs src/mocap/sets/hero.js [more sets] [--clips Victory,"Head Nod",SET:Clip] [--frames 8]
//          [--view side] [--facing 0] [--rig '{"build":"heroic","weapon":null}'] [--out check-output/anim-strips]
//          [--rows 6] [--scale 2] [--no-png]
// --clips: the clips to draw (all of the sets' clips without it); a name in two of the sets is picked as SET:Clip
// --view: side (the default), iso, threequarter, topdown, brawler; --facing: the way the figure faces, in degrees
// --rig: the Humanoid's options as JSON (the game's own figure: its build, weapon, cape), the engine's defaults without
// --no-png: the words alone (no picture is written)
// Prints, a clip: its length, whether it loops and travels, its tags and description, a line a frame, the moments
// worth a cue, and the line that plays it. Writes <out>/<set>-1.png, -2.png ... (--rows clips a sheet; the frames run
// left to right, each with its time in seconds under it). Needs no build and no packages.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { SoftCanvas, png } from './soft-canvas.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), VALUED = ['clips', 'frames', 'view', 'facing', 'rig', 'out', 'rows', 'scale'], FLAGS = ['no-png'];
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const files = args.filter((a, i) => !a.startsWith('--') && !VALUED.includes((args[i - 1] || '').slice(2)));
const USAGE = 'Usage: node tools/anim-strip.mjs set.js [more sets] [--clips A,B,SET:C] [--frames 8] [--view side] [--facing 0] [--rig \'{"build":"heroic"}\'] [--out dir] [--rows 6] [--scale 2] [--no-png]';
const stop = (msg, code = 1) => { console.error(msg); process.exit(code); };
const unknown = args.filter(a => a.startsWith('--') && !VALUED.includes(a.slice(2)) && !FLAGS.includes(a.slice(2)));
if (unknown.length) stop('anim-strip: no option ' + unknown.join(', ') + '. Options: ' + [...VALUED, ...FLAGS].map(o => '--' + o).join(', ') + '\n' + USAGE, 2);
if (!files.length) stop(USAGE + '\nThe sets: ' + ['hero', 'quaternius', 'mesh2motion', 'cmu'].map(s => 'src/mocap/sets/' + s + '.js').join(', ') + ' (node tools/anim-find.mjs "words" searches them)', 2);

/* the engine, the clip code and the sets, as a page's scripts would load them (the full engine: the repository's source, or the package's file) */
const engineFile = ['engine/my-3d2dge.js', 'my-3d2dge.js'].map(f => join(root, f)).find(f => existsSync(f));
if (!engineFile) stop('anim-strip: no engine beside the tools (engine/my-3d2dge.js, or my-3d2dge.js in the handoff package)');
const warns = [], ctx = { console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of [engineFile, join(root, 'src/mocap/readable.js'), join(root, 'src/mocap/mocap.js')]) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
const E = ctx.My3D2dge, Mocap = ctx.Mocap, SETS = [];
for (const f of files) {
  if (!existsSync(resolve(f))) stop('anim-strip: no file ' + f);
  const had = new Set(Object.keys(ctx.MOCAP || {})); vm.runInContext(readFileSync(resolve(f), 'utf8'), ctx, { filename: f });
  const added = Object.keys(ctx.MOCAP || {}).filter(k => !had.has(k)); if (added.length !== 1) stop('anim-strip: ' + f + ' should define one animation set (window.MOCAP.NAME), found ' + added.length);
  SETS.push({ name: added[0], file: f, lib: Mocap.load(ctx.MOCAP[added[0]]) });
}

/* which clips */
const picks = [];
if (opt('clips')) for (const want of opt('clips').split(',').map(s => s.trim()).filter(Boolean)) {
  const [setName, clipName] = want.includes(':') ? [want.slice(0, want.indexOf(':')), want.slice(want.indexOf(':') + 1)] : [null, want];
  const hits = SETS.filter(S => (!setName || S.name === setName) && S.lib.clip(clipName));
  if (hits.length > 1) stop(`anim-strip: "${clipName}" is in ${hits.map(S => S.name).join(' and ')}: name one, as ${hits[0].name}:${clipName}`);
  if (!hits.length) { try { (SETS.find(S => S.name === setName) || SETS[0]).lib.need(clipName, 'anim-strip --clips'); } catch (e) { stop(e.message); } }
  picks.push([hits[0], clipName]);
} else for (const S of SETS) for (const n of S.lib.names) picks.push([S, n]);

const VIEW = E.VIEWS[opt('view', 'side')]; if (!VIEW) stop('anim-strip: no view "' + opt('view') + '". Views: ' + Object.keys(E.VIEWS).filter(v => v !== 'overhead').join(', '));
let RIG = {}; if (opt('rig')) { try { RIG = JSON.parse(opt('rig')); } catch (e) { stop('anim-strip: --rig is the Humanoid\'s options as JSON, such as \'{"build":"heroic","weapon":null}\' (' + e.message + ')'); } }
const FRAMES = Math.max(2, Math.min(24, +opt('frames', 8) || 8)), ROWS = Math.max(1, +opt('rows', 6) || 6), SCALE = Math.max(1, Math.min(6, Math.round(+opt('scale', 2)) || 2));
const FACING = (+opt('facing', 0) || 0) * Math.PI / 180, OUT = resolve(opt('out', 'check-output/anim-strips')), STATE = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: FACING }, STEP = 1 / 60;
const mk = () => new E.Humanoid(Object.assign({ seed: 1 }, RIG));

/* a frame's size: room for the figure with an arm (and a blade) over its head, and lying its whole length */
const o0 = mk().o, UNIT = VIEW.scale * (o0.size || 1), REACH = Math.ceil((o0.hipZ + o0.torso + o0.neck + o0.headR * 2 + o0.armUpper + o0.armLower + (o0.weapon ? (o0.bladeLen || 0) * .6 : 0)) * UNIT);
const CW = REACH + 26, GY = REACH + 6, CH = GY + 16, HEAD = 12, BG = '#1e1c2c';

/* ---- a frame in words: read from the rig's joints (rig.J: forward, right, up, in the body's own frame) ---- */
const pct = v => Math.round(v * 100) + '%', deg = r => Math.round(r * 180 / Math.PI);
function words(rig) {
  const J = rig.J, o = rig.o, stand = o.hipZ + o.torso + o.neck + o.headR, floor = .07 * o.hipZ;
  const up = [J.shC[0] - J.hipC[0], J.shC[1] - J.hipC[1], J.shC[2] - J.hipC[2]], len = Math.hypot(...up) || 1, tilt = Math.acos(Math.max(-1, Math.min(1, up[2] / len)));
  const lowest = Math.min(...['footL', 'footR', 'kneeL', 'kneeR', 'hipC', 'handL', 'handR', 'head'].map(k => J[k][2] - (k === 'head' ? o.headR : 0))), air = lowest > floor, hips = J.hipC[2] / o.hipZ, head = J.head[2] / stand;
  const down = tilt > 1.05 && head < .5, over = tilt > 2.1 && J.head[2] < J.hipC[2];   // (lying; head under the hips)
  const body = over ? 'upside down' : down ? 'lying down' : air ? 'in the air' : hips < .5 ? 'down low' : hips < .82 ? 'crouched or seated' : 'standing';
  const flat = Math.hypot(up[0], up[1]), lean = tilt < .14 || tilt > 1.05 ? (tilt > 1.05 ? 'flat' : 'upright') : deg(tilt) + '° ' + (Math.abs(up[0]) >= Math.abs(up[1]) ? (up[0] > 0 ? 'forward' : 'back') : up[1] > 0 ? 'to its right' : 'to its left');
  const arm = o.armUpper + o.armLower;
  const hand = s => {
    const h = J['hand' + s], f = h[0] - J.shC[0], r = (h[1] - J.shC[1]) * (s === 'L' ? -1 : 1), z = h[2];
    if (down || over) return z < floor * 1.4 ? 'on the ground' : 'raised ' + pct(z / o.hipZ);   // (a body off its feet: how high the hand is, of the standing hips)
    const high = z < floor * 1.4 ? 'on the ground' : z > J.head[2] + o.headR * .8 ? 'over the head' : z > J.shC[2] + o.neck * .4 ? 'by the head' : z > J.shC[2] - o.torso * .22 ? 'at the shoulder' : z > J.hipC[2] + o.torso * .3 ? 'at the chest'
      : z > J.hipC[2] - o.torso * .1 ? 'at the waist' : z > J.hipC[2] - o.legUpper * .75 ? 'by the thigh' : 'by the knee';
    const where = [f > arm * .32 ? 'in front' : f < -arm * .25 ? 'behind' : '', r > o.shoulderHalf + arm * .45 ? 'out wide' : r < o.shoulderHalf * .35 ? 'across the body' : ''].filter(Boolean).join(', ');
    return high + (where ? ', ' + where : '');
  };
  const leg = o.legUpper + o.legLower;
  const foot = s => { const p = J['foot' + s], f = p[0] - J.hipC[0]; return (p[2] > floor ? 'up ' + pct(p[2] / o.hipZ) : 'down') + (f > leg * .28 ? ' ahead' : f < -leg * .28 ? ' behind' : ''); };
  const fl = foot('L'), fr = foot('R'), spin = rig.spin || 0;
  return { body: body + (body === 'standing' ? '' : ' (hips ' + pct(hips) + ')'), lean: flat < 1e-9 ? 'upright' : lean, L: hand('L'), R: hand('R'), feet: fl === fr ? 'both ' + fl : 'left ' + fl + ', right ' + fr,
    turn: Math.abs(spin) > .26 ? 'turned ' + Math.abs(deg(spin)) + '° to its ' + (spin > 0 ? 'right' : 'left') : '', air: air && !down && !over, head, hips };
}

/* ---- one clip: played once through the player at 60 steps a second, a frame drawn and read as it passes each moment ---- */
function shoot(S, name) {
  const L = S.lib, c = L.clip(name), rig = Mocap.drive(mk(), L), P = rig.clips, o = rig.o, cells = [], rows = [], track = [];
  const times = Array.from({ length: FRAMES }, (_, i) => c.loop ? c.dur * i / FRAMES : c.dur * i / (FRAMES - 1));
  P.play(name, { fade: 0, hold: true, loop: false });
  let next = 0, travel = [0, 0], far = 0; const steps = Math.ceil(c.dur / STEP - 1e-6);
  for (let i = 0; i <= steps; i++) {
    rig.update(i ? STEP : 0, STATE); travel[0] += P.moved[0]; travel[1] += P.moved[1]; far = Math.max(far, Math.hypot(...travel));
    const t = P.time, W = words(rig), J = rig.J;
    track.push({ t, handL: J.handL.slice(), handR: J.handR.slice(), footL: J.footL.slice(), footR: J.footR.slice(), air: W.air, head: W.head });
    while (next < FRAMES && t >= times[next] - STEP / 2) {
      next++;
      rows.push(Object.assign({ t }, W, { moved: travel.slice() }));
      const cell = new SoftCanvas(CW, CH, BG); cell.fillStyle = '#3a3654'; if (VIEW.pitchDeg < 40) cell.fillRect(3, GY, CW - 6, 1);
      rig.draw(cell, CW >> 1, GY, VIEW); cell.outline();
      E.font.text(cell, t.toFixed(2), CW >> 1, GY + 5, '#b9b3d6', { align: 'center', outline: false });
      cells.push(cell);
    }
  }
  // the moments worth a cue: the fastest hand or foot (a strike lands about there), the feet off the ground, the head at its lowest
  const names = { handL: 'left hand', handR: 'right hand', footL: 'left foot', footR: 'right foot' }; let fast = null;
  for (let i = 1; i < track.length; i++) for (const k of Object.keys(names)) {
    const a = track[i - 1][k], b = track[i][k], v = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / STEP;
    if (!fast || v > fast.v) fast = { v, k, t: track[i].t };
  }
  const moments = [];
  if (fast && fast.v > (o.armUpper + o.armLower) * 3) moments.push(`${names[fast.k]} fastest at ${fast.t.toFixed(2)} s`);
  const runs = []; for (const s of track) { const r = runs[runs.length - 1]; if (!s.air) continue; if (r && s.t - r[1] < STEP * 1.5) r[1] = s.t; else runs.push([s.t, s.t]); }   // (each stretch with nothing on the ground)
  const air = runs.filter(r => r[1] - r[0] >= STEP * 3).slice(0, 3); if (air.length) moments.push('off the ground ' + air.map(r => `${r[0].toFixed(2)} to ${r[1].toFixed(2)} s`).join(' and '));
  const low = track.reduce((m, s) => s.head < m.head ? s : m, track[0]); if (low.head < .6) moments.push(`head lowest at ${low.t.toFixed(2)} s (${pct(Math.max(0, low.head))} of standing)`);
  return { S, name, c, cells, rows, moments, travel, far, skipped: cells.reduce((m, cell) => Object.assign(m, cell.skipped), {}) };
}

const shots = picks.map(([S, n]) => shoot(S, n));

/* ---- the words ---- */
const pad = (rows, k) => Math.max(k.length, ...rows.map(r => String(r[k] || '').length)) + 2, q = n => /^[A-Za-z0-9_]+$/.test(n) ? n : '"' + n + '"';
for (const s of shots) {
  const c = s.c, end = Math.hypot(...s.travel), tags = Array.isArray(c.tags) ? c.tags.join(' ') : c.tags || '';
  const goes = s.far <= .5 ? 'stays in place' : end > s.far * .9 ? `travels ${end.toFixed(1)} world units (rig.clips.moved)` : `travels ${s.far.toFixed(1)} world units out and ends ${end.toFixed(1)} from its start (rig.clips.moved)`;
  console.log(`\n${s.S.name}:${s.name}  ${c.dur.toFixed(2)} s, ${c.loop ? 'loops' : 'plays once'}, ${goes}${tags ? '  [' + tags + ']' : ''}${c.desc ? '\n  ' + c.desc : ''}`);
  const R = s.rows.map(r => ({ time: r.t.toFixed(2), body: r.body + (r.turn ? ', ' + r.turn : ''), lean: r.lean, 'left hand': r.L, 'right hand': r.R, feet: r.feet })), cols = ['time', 'body', 'lean', 'left hand', 'right hand', 'feet'];
  console.log('  ' + cols.map(k => k.padEnd(pad(R, k))).join('').trimEnd());
  for (const r of R) console.log('  ' + cols.map(k => r[k].padEnd(pad(R, k))).join('').trimEnd());
  if (s.moments.length) console.log('  moments: ' + s.moments.join('; '));
  console.log(`  play it: rig.clips.play('${s.name.replace(/'/g, "\\'")}')   (after Mocap.drive(rig, MOCAP.${s.S.name}))`);
}

/* ---- the pictures: a sheet of ROWS clips, each a heading and its frames ---- */
const skipped = shots.reduce((m, s) => Object.assign(m, s.skipped), {});
if (!args.includes('--no-png')) {
  mkdirSync(OUT, { recursive: true });
  const count = {}, shown = f => { const r = relative(process.cwd(), f); return r && !r.startsWith('..') ? r : f; };
  for (const S of SETS) {
    const mine = shots.filter(s => s.S === S);
    for (let i = 0; i < mine.length; i += ROWS) {
      const part = mine.slice(i, i + ROWS), sheet = new SoftCanvas(CW * FRAMES, part.length * (HEAD + CH), BG);
      part.forEach((s, r) => {
        const y = r * (HEAD + CH); sheet.fillStyle = '#2a2740'; sheet.fillRect(0, y, sheet.width, HEAD);
        let head = `${s.name}  ${s.c.dur.toFixed(2)} s  ${s.c.loop ? 'loops' : 'once'}${s.far > .5 ? '  travels' : ''}`; while (E.font.width(head) > sheet.width - 8 && head.length > 4) head = head.slice(0, -1);
        E.font.text(sheet, head, 4, y + 2, '#ffe9a8', { outline: false });
        s.cells.forEach((cell, f) => sheet.blit(cell, f * CW, y + HEAD));
      });
      const n = count[S.name] = (count[S.name] || 0) + 1, file = join(OUT, S.name.toLowerCase() + '-' + n + '.png');
      writeFileSync(file, png(sheet, SCALE));
      console.log(`\nwrote ${shown(file)} (${sheet.width * SCALE} x ${sheet.height * SCALE}): ${part.map(s => s.name).join(', ')}; ${FRAMES} frames each, left to right, ${opt('view', 'side')} view`);
    }
  }
}
if (Object.keys(skipped).length) console.log('\nnot drawn (this canvas draws rectangles alone): ' + Object.entries(skipped).map(([k, v]) => k + ' x' + v).join(', '));
if (warns.length) console.log('\nthe engine warned:\n  ' + [...new Set(warns)].slice(0, 5).join('\n  '));
