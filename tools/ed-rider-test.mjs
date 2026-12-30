// The real actor and the game frame at the top of the wheel. A head can be well inside the screen
// and gone from its drawing. Read the ink there, then draw the very same frame without the pair.
// Their pixels round the face must have made it all the way to the player.
// Usage: node tools/ed-rider-test.mjs [--file examples/emberdeep.html]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, root, visit } from './ed-page.mjs';
import { options } from './asked.mjs';

options(['file']);

function ride(F, { hook, outlines }) {
  const { game: g, X, E, h } = F, r = g.r, R = h.rig, spec = F.spec.find(s => s.name === (hook ? 'ride' : 'ride_king'));
  // Step on the film clock, drawing just the frames we read. The spent boss's slow motion ends on that same clock.
  const start = performance.now(), t = F.t;
  performance.now = () => start + 1000 * (F.t - t);
  window.__film.tick = () => g.advance(1 / 60);
  F.until(() => !F.act && !h.z, 8); F.tick(48); X.OPT.outlines = outlines; g.setZoom(2.5); spec.set(F); X.UI.hideHud = false; X.UI.cardT = 0; g.cam.snap = true;
  for (let i = 0; i < 180; i++) {
    if (i === (hook ? 5 : 30)) F.press(hook ? 's2' : 'interact');
    F.tick(); spec.each?.(F, (i + 1) / 60);
    if (h.act?.pair?.E0?.phase === 'on') break;
  }
  const p = h.act?.pair, m = p?.m;
  if (p?.E0?.phase !== 'on' || !!p.hooked !== hook) throw Error('did not get onto the mount ' + [F.act, p?.kind, p?.E0?.phase, p?.hooked].join(' '));
  const actor = r.actor, frames = [];
  for (let k = 0; k < (hook ? 3 : 4); k++) {
    // The King's arm and blade stretch out to the side even at the ordinary zoom.
    if (k === 3) { g.setZoom(1.25); window.__edGiants.topples(p, 0); if (F.until(() => h.act?.landed, 4) < 0) throw Error('did not ride him down'); }
    F.tick(12);
    // drawTogether projects the whole offset from the giant's root in the view for figures.
    const V = E.charView(g.view), at = R.head(), d = V.p(at[0] - m.rig.x, at[1] - m.rig.y, at[2] - (m.rig.z || 0));
    let omit = false, ink = 0, edge = 0, head;
    const patch = (c, x, y) => c.getImageData(Math.round(x) - 5, Math.round(y) - 5, 11, 11).data;
    const count = a => a.reduce((n, b, i) => n + (i % 4 === 3 && b > 0 ? 1 : 0), 0);
    r.actor = function (x, y, z, draw, o) {
      if (o?.key !== m) return actor.apply(this, arguments);
      if (omit) return;
      const root = r.w(m.x, m.y, m.z), base = r.w(x, y, z);
      head = [root[0] + d[0], root[1] + d[1]];
      return actor.call(this, x, y, z, (c, a, b) => {
        draw(c, a, b);
        ink = count(patch(c, a + head[0] - base[0], b + head[1] - base[1]));
        const { width: w, height: h } = c.canvas, strip = (...box) => count(c.getImageData(...box).data);
        edge = strip(0, 0, w, 1) + strip(0, h - 1, w, 1) + strip(0, 0, 1, h) + strip(w - 1, 0, 1, h);
      }, o);
    };
    const frame = () => { g.advance(0, { draw: true }); return head && patch(g.screen.ctx, ...head); };
    let withPair, bare;
    try { withPair = frame(); omit = true; bare = frame(); } finally { r.actor = actor; }
    let changed = 0;
    if (withPair && bare) for (let i = 0; i < bare.length; i += 4) if ([0, 1, 2].some(c => Math.abs(bare[i + c] - withPair[i + c]) > 4)) changed++;
    frames.push({ y: Math.round(head?.[1]), ink, edge, changed });
  }
  return frames;
}

// A pair can be perfectly inside the actor canvas while the King's forearm covers the whole folio.
// Play both approaches, then take only the rider out of the drawn frame. The King, his gear and the HUD stay in it.
function firstGrip(F, hook) {
  const { game: g, X, h, E } = F, R = h.rig, spec = F.spec.find(s => s.name === (hook ? 'king_hook' : 'ride_king'));
  let now = performance.now(); performance.now = () => now;
  window.__film.tick = () => { now += 1000 / 60; g.advance(1 / 60); };
  F.until(() => !F.act && !h.z, 8); F.tick(48); g.setZoom(2.5); spec.set(F); X.UI.hideHud = false; X.UI.cardT = 0; g.cam.snap = true; F.zero();
  const m = F.ED.boss, samples = hook ? [78, 88, 104] : [88, 98, 108], frames = [];
  const visible = read => {
    const full = read(), draw = R.draw; let bare, count = 0;
    try { R.draw = () => {}; bare = read(); } finally { R.draw = draw; }
    for (let j = 0; j < full.length; j += 4) if ([0, 1, 2].some(c => Math.abs(full[j + c] - bare[j + c]) > 4)) count++;
    return count;
  };
  const offset = v => { const a = R.head(); return E.charView(v).p(a[0] - m.rig.x, a[1] - m.rig.y, a[2] - m.rig.z); };
  for (const [t, act, ...args] of spec.press) F.at(t, () => act === 'go' ? F.go(...F.way(...args)) : F.press(act));
  for (let i = 1; i <= samples.at(-1); i++) {
    F.tick(); spec.each?.(F, F.t); if (!samples.includes(i)) continue;
    const p = h.act?.pair; if (!p || p.m !== m || !!p.hooked !== hook) throw Error('missed the climb at ' + [i, F.act, p?.kind, p?.E0?.phase, p?.hooked, m.act?.name].join(' '));
    const face = visible(() => {
      g.advance(0, { draw: true });
      const d = offset(g.view), [x, y] = g.r.w(m.x, m.y, m.z);
      return g.screen.ctx.getImageData(Math.round(x + d[0]) - 10, Math.round(y + d[1]) - 10, 21, 21).data;
    });
    const J = m.rig.J, frame = { i, phase: p.E0.phase, face, clear: J.handR[2] < J.shR[2] + 2.5 && J.bladeDir[2] < .35 };
    if (hook && i === 78) {   // The same pose from behind the shoulder. The cape must be under the book while it hangs.
      const v = new E.View('rear', 'Rear', -45 - m.facing * 180 / Math.PI, 48, 1.45 * 2.5, 1.18), d = offset(v);
      const c = new OffscreenCanvas(64, 64).getContext('2d');
      frame.rear = visible(() => {
        c.clearRect(0, 0, 64, 64); window.__edHold.pic(m, c, Math.round(32 - d[0]), Math.round(32 - d[1]), v);
        return c.getImageData(22, 22, 21, 21).data;
      });
    }
    frames.push(frame);
  }
  return frames;
}

// Draw twins in the same frame. The one on the right has its feet 260 pixels lower (off the screen)
// and its ink raised by that much. The whole picture, including the hidden part, must be identical.
function layers(F) {
  const g = F.game, scene = g.scene, was = scene.draw, keys = [{}, {}], light = g.lights.on, dust = g.particles.draw, bad = [];
  let mode = '', plain;
  g.lights.on = false; g.particles.draw = () => {};
  scene.draw = r => {
    const v = r.view;
    r.ctx.fillStyle = '#183458'; r.ctx.fillRect(0, 0, r.bw, r.bh);
    if (mode === 'trail') return;
    for (const i of [0, 1]) {
      const t = (100 + 200 * i + r.ix) / (v.ax ** 2 + v.ay ** 2), x = t * v.ax, y = t * v.ay;
      const z = (126 - r.w(x, y)[1]) / v.bz, dy = i * 260, low = z + dy / v.bz;
      r.actor(x, y, low, (c, a, b) => {
        b -= dy; c.fillStyle = '#da8234'; c.fillRect(a - 14, b - 42, 27, 26);
        c.fillStyle = '#fa58c5'; c.fillRect(a + 6, b - 36, 10, 40);
      }, { large: !!i, own: true, outline: mode !== 'bare', rim: mode !== 'bare', every: mode === 'kept' ? 9 : 0, key: keys[i],
        xray: mode === 'xray' && { actors: true }, flash: mode === 'flash', ghost: mode === 'ghost' && { life: .1 } });
      r.actor(x, y, z, (c, a, b) => { c.fillStyle = '#30353b'; c.fillRect(a - 18, b - 47, 16, 51); }, { bias: 1e4 });
    }
  };
  const read = x => g.screen.ctx.getImageData(x - 32, 76, 64, 64).data;
  try {
    for (mode of ['rim', 'bare', 'flash', 'kept', 'kept', 'xray', 'ghost', 'trail']) {
      g.advance(0, { draw: true });
      const left = read(100), right = read(300);
      if (left.some((c, i) => c !== right[i]) || !left.some((c, i) => c !== left[i % 4])) bad.push(mode);
      if (mode === 'rim') plain = left;
      if (['bare', 'xray', 'flash'].includes(mode) && left.every((c, i) => c === plain[i])) bad.push(mode + ' did nothing');
    }
  } finally { scene.draw = was; g.lights.on = light; g.particles.draw = dust; }
  return bad;
}

const at = process.argv.indexOf('--file'), page = at < 0 ? undefined : process.argv[at + 1], browser = await launch();
let bad = 0;
try {
  for (const [hero, view, outlines, hook] of [['wanderer', 'side', true, false], ['dan', 'iso', false, false], ['codex', 'side', false, true]]) {
    const v = await visit(browser, { page, into: .1, hero, view, at: hook ? 'depth-1' : 'depth-5', query: outlines ? '' : 'memory=off' });
    try {
      await v.load(readFileSync(join(root, 'tools/films', hook ? 'hook.mjs' : 'bosses.mjs'), 'utf8'));
      const frames = await v.run(ride, { outlines, hook }), masks = await v.run(layers), errors = v.problems();
      const ok = !errors.length && !masks.length && frames.every(f => f.y > 28 && f.y < 220 && f.ink > 60 && !f.edge && f.changed > 60);
      console.log(ok ? 'ok' : 'FAIL', hero, view, hook ? 'hook' : 'King', JSON.stringify(frames), ...masks, ...errors); if (!ok) bad++;
    } finally { await v.close(); }
  }
  for (const hook of [false, true]) {
    const v = await visit(browser, { page, into: .1, hero: 'codex', view: 'side', at: 'depth-5' });
    try {
      await v.load(readFileSync(join(root, 'tools/films/bosses.mjs'), 'utf8'));
      const frames = await v.run(firstGrip, hook), errors = v.problems();
      const ok = !errors.length && frames.length === 3 && frames[0].phase === 'leap' && frames[2].phase === 'on' && (!hook || frames[0].rear > 220) && frames.every(f => f.face > 220 && f.clear);
      console.log(ok ? 'ok' : 'FAIL', 'Codex on the King', hook ? 'by the hook' : 'by hand', JSON.stringify(frames), ...errors); if (!ok) bad++;
    } finally { await v.close(); }
  }
} finally { await browser.close(); }
if (bad) process.exitCode = 1;
