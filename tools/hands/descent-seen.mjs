// What is seen of the way down on the picture (src/emberdeep/58-way-down.js; the cameras go by camUp, 90-scenes.js). What must hold: whoever comes down is in the picture, his feet over the skill bar, whenever he
// presses, whatever the theme, alone, with a friend on one screen and in a split; each hero goes down through the ring, not onto it; he is lit where he turns over; no word stands over him meanwhile, and what he has
// done down there is said at the foot of the picture without a flicker; once he is gone nothing of him is drawn.
import { game, check, near, done } from './lib.mjs';

const THEMES = ['crypt', 'ruins', 'forge', 'frost', 'fungal', 'mine', 'clockwork', 'abyss', 'ossuary', 'sky', 'aqueduct', 'cavern'], G = await game({ depth: 1, draw: 0, size: [1280, 720] }), { X, ED } = G, g = X.game, [ox, oy] = G.open(4);
g.advance(0, { draw: true }); const bar = X.UI.barTop, places = P => P.hs.map((h, k) => [ox + (k - (P.hs.length - 1) / 2) * 26, oy + (k % 2) * 16]);
/** everybody of P comes down as theme t has it, those of who pressing at `at` seconds: by how much each one's feet are under the top of the skill bar at the worst, and for how many steps. foot(h): [their y in his picture, the bar's] */
async function fall(P, t, at, who, foot) {
  const pl = places(P); P.hs.forEach((h, k) => { P.hand(h); P.put(h, ...pl[k], .7); h.cds = {}; h.ember = h.maxEmber; }); await P.step(30); P.hs.forEach((h, k) => P.X.dropIn(h, 150 + 14 * k, { way: true, as: t })); P.X.game.cam.snap = true; for (const v of P.X.game.viewports || []) v.cam.snap = true;
  const acts = P.hs.map(h => h.act), low = P.hs.map(() => -999), under = P.hs.map(() => 0); let after = 0; await P.step(230, i => { if (at !== null && i === Math.round(at * 120)) for (const k of who) P.press(P.hs[k], 's0'); P.hs.forEach((h, k) => { const [y, b] = foot(h); if (i > 3) low[k] = Math.max(low[k], y - b); if (y > b) under[k]++; }); if (P.hs.every((h, k) => h.act !== acts[k]) && ++after > 12) return false; });
  P.hs.forEach(h => { h.act = null; }); return { low: Math.max(...low), under: Math.max(...under) };
}
const one = h => [g.view.p(h.x, h.y, h.z || 0)[1] - g.cam.y, bar];

// ---- one hero ----
{ const bad = []; let worst = -999; for (const t of THEMES) for (const at of [null, .02, .1, .2, .35, .5]) { const r = await fall(G, t, at, [0], one); worst = Math.max(worst, r.low); if (r.low > 0) bad.push([t, at, Math.round(r.low)]); }
  check(!bad.length, `in every theme he lands over the skill bar, left alone or pressed at any moment of the fall (his feet ${Math.round(-worst)} pixels over it at the least, of ${g.H})`, bad.slice(0, 8)); await G.step(40); check(near(g.cam.smooth, X.TUNE.camSmooth), 'and the camera is its own again', g.cam.smooth);
  const other = []; for (const v of ['threequarter', 'brawler', 'topdown']) { g.setView(v); for (const t of ['crypt', 'frost', 'cavern']) for (const at of [.02, .35]) { const r = await fall(G, t, at, [0], one); if (r.low > 0) other.push([v, t, at, Math.round(r.low)]); } } g.setView('iso'); check(!other.length, 'in the other views too', other); }

// ---- with a friend: on one screen, and in a split ----
{ const P = await game({ depth: 1, draw: 0, size: [1280, 720], heroes: 2 }), Y = P.X, q = Y.game; q.advance(0, { draw: true }); const b = Y.UI.barTop, same = h => [q.view.p(h.x, h.y, h.z || 0)[1] - q.cam.y, b], bad = []; let most = 0;
  for (const t of ['crypt', 'frost', 'clockwork']) for (const at of [.02, .1, .3]) for (const who of [[0], [1], [0, 1]]) { const r = await fall(P, t, at, who, same); most = Math.max(most, r.under); if (r.under > 4) bad.push([t, at, who.join('+'), Math.round(r.low), r.under]); }
  check(!bad.length, `two on one screen, one pressing or both: neither lands behind the bar (for ${most} steps of 1/120 s at the most)`, bad.slice(0, 6));
}
{ const P = await game({ depth: 1, draw: 0, size: [1280, 720], heroes: 3 }), Y = P.X; Y.party.split(true); await P.step(6); const V = Y.party.views(), split = h => { const v = V.find(v => P.hs[v.seat] === h), i = V.indexOf(v); return [Y.party.inView(i, h.x, h.y, h.z || 0)[1], v.h - 24]; }, bad = []; let most = 0;
  for (const t of ['crypt', 'frost', 'cavern']) for (const at of [.02, .3]) { const r = await fall(P, t, at, [0, 1, 2], split); most = Math.max(most, r.under); if (r.under > 4) bad.push([t, at, Math.round(r.low), r.under]); }
  check(V.length === 3 && !bad.length, `in a split of three, each lands in the clear of his own view (${V[0].w} x ${V[0].h}; under the bar's top for ${most} steps at the most)`, [V.length, bad]); }

// ---- the leap, hero by hero: what is drawn of him, his light, the words ----
const N = G.page.window.__edUI, lamps = [], add = g.lights.add; g.lights.add = function (x, y, z, r, i, o) { if (o && o.color === '#c8fff4') lamps.push([x, y, i]); return add.apply(this, arguments); };
const draw = () => { lamps.length = 0; N.feed.rect = null; g.advance(0, { draw: true }); };
for (const id of Object.keys(X.CHARACTERS)) {
  if (ED.hero.character !== id) { X.selectCharacter(id); ED.heroes[0] = ED.hero = X.newHero(id); } X.game.go('level', { depth: 1 }); const L0 = ED.L; await G.until(() => ED.L !== L0 && ED.mode === 'level', 200); const h = ED.hero; G.hand(h); await G.until(() => !h.act, 400); G.clear(); X.UI.cardT = 0; X.UI.card = null; const e = ED.L.exit; e.open = true; G.put(h, e.x - 4, e.y, 0);
  await G.until(() => h.act && h.act.name === 'leapin', 200); N.notify('SOMETHING TO READ', '#ffffff', 9); let top = -99, lit = 0, said = new Set(), over = 0, rubbed = 0, drawn = 0, gone = 0; const L1 = ED.L, paint = h.rig.draw; h.rig.draw = function (...a) { drawn++; return paint.apply(this, a); };
  await G.step(140, i => {
    if (ED.L !== L1 || !h.act || h.act.name !== 'leapin') return false; const x = h.rigState.leapIn, J = h.rig.J; if (i > 0) said.add(X.party.promptOf(h)); if (x > .97 && x < 1) { top = -1e9; for (const k in J) if (J[k] && J[k].length === 3 && !/dir/i.test(k)) top = Math.max(top, J[k][2] + (h.z || 0)); }
    if (i % 6) return; drawn = 0; draw(); if (h.act.t > .16 && N.feed.rect) over++;
    if (x < .5 && X.DWN.shows(h) !== 1) rubbed++;   // (shows: how much of him the ice mirrors)
    if (x >= 1) { gone++; if (drawn || X.DWN.shows(h) > 0 || !X.DWN.gone(h)) rubbed++; return; }
    if (x > .4 && x < .75) { const a = g.view.p(h.x, h.y, (h.z || 0) + 14); if (lamps.some(([lx, ly, k]) => { const q = g.view.p(lx, ly, 0); return k > .9 && Math.hypot(q[0] - a[0], q[1] - a[1]) < 2; })) lit++; else lit = -99; }
  }); h.rig.draw = paint;
  check(top < 0 && top > -1e8, `${id} goes down through the ring, all of him (the highest of him ${(-top).toFixed(0)} under the floor at the end)`, top); check(lit > 1, 'lit where he turns over', lit); check(gone > 0 && !rubbed, 'and once he is gone nothing of him is drawn, his image in the ice neither', [gone, rubbed]);
  const words = [...said]; check(words.length === 1 && /CLEARED/.test(words[0] || ''), `what he has done is said at the foot of the picture from the first step to the last (${words[0]})`, words); check(!over && N.feed.top.some(n => /SOMETHING/.test(n.text) && n.t < 1) && N.feed.top.some(n => /CLEARED/.test(n.text) && n.t < .02), 'and no notice stands over him: they wait, what is said as he leaps from its first moment', [over, N.feed.top.map(n => [n.text, n.t])]); N.feed.top.length = 0;
}
g.lights.add = add; done();
