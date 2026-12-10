/* ---------- the look: Emberdeep's Rune Hall (src/front/DESIGN.md, Emberdeep's, copied; A3) ----------
 * Every value here is Emberdeep's, copied with where it lives there (tools/front-test.mjs group 10 checks each against
 * Emberdeep's own: Emberdeep is never edited, and the hall never loads it). The Rune Hall is Emberdeep's title room
 * (src/emberdeep/90-scenes.js:189-203), 30 x 24 cells, its walls the hall's (HALL): its cell (x, y) is the hall's
 * (HALL.x0 + x, HALL.y0 + y), so its pillars, wall cells, stand where Emberdeep's do. Its rune circle stands on a cell's
 * centre (CIRCLE), Emberdeep's on a cell's corner, so the braziers, points, stand half a cell over too: each on its
 * own cell's centre, at Emberdeep's distance from the circle. Constants and functions only (P, map and hero are
 * declared by later parts) */

/** the title room's pillars, each the top left of a 2 x 2 block of wall type 2, and its braziers, at cell corners
 *  (src/emberdeep/90-scenes.js:195, :198), in its own cells */
const TITLE_ROOM = { pillars: [[6, 5], [22, 5], [6, 17], [22, 17]], braziers: [[10, 8], [20, 8], [10, 16], [20, 16]] };
/** the pillars' wall: Emberdeep's crypt wall type 2 (src/emberdeep/50-levels-core.js:228) */
const PILLAR_WALL = { h: 36, top: '#6a6280', side: '#4a4360', line: '#302a40', course: 10, roof: 'slab' };
/** a brazier: its colour (src/emberdeep/90-scenes.js:198; the flame's colours key on this very string,
 *  50-levels-core.js:461-462) and its light, at height z, radius and intensity times flicker
 *  (50-levels-core.js:476), on a body of radius r (90-scenes.js:198) */
const BRAZIER = { color: '#ff9a4a', z: 16, radius: 124, i: 1.25, r: 4.5 };
/** a flame's flicker at time t, about .9 (src/emberdeep/50-levels-core.js:454). The hall gives it game time plus a
 *  fixed phase per fire, never Emberdeep's clock (drawTorches steps each brazier's own 1/60 a draw from a random phase,
 *  :473, 90-scenes.js:198) */
const flicker = t => .9 + Math.sin(t * 13) * .05 + Math.sin(t * 29) * .04 + Math.sin(t * 7.3) * .04;
/** a brazier's bowl on its stand (src/emberdeep/50-levels-core.js:456-459, as Emberdeep draws it; px is E.px) */
function drawBrazierBase(g, r, b) {
  r.box(g, b.x - 3, b.y - 3, 0, b.x + 3, b.y + 3, 8, '#5d566f', '#433d55');
  E.px.poly(g, r.groundPts(b.x, b.y, 5.5, 14, 11), '#2b2430'); E.px.poly(g, r.groundPts(b.x, b.y, 5.5, 14, 9), '#3a3036');
}
/** a brazier's fire: its coals and three tongues of flame swaying on b.t (src/emberdeep/50-levels-core.js:460-469) */
function drawBrazierFlame(g, r, b) {
  E.px.glow(g, .9); E.px.poly(g, r.groundPts(b.x, b.y, 4, 12, 11.2), b.color === '#ff9a4a' ? '#ff8a3c' : b.color);
  const sc = r.view.scale, t = b.t, hot = b.color === '#ff9a4a' ? ['#ff7a2a', '#ffd36a'] : [b.color, E.tones(b.color).hi];
  for (let k = 0; k < 3; k++) {
    const a = k * 2.1 + t * .6, bx = b.x + Math.cos(a) * 1.6, by = b.y + Math.sin(a) * 1.6, h = 7 + Math.sin(t * 9 + k * 2) * 2.2 + Math.sin(t * 17 + k) * 1.2, sw = Math.sin(t * 6 + k * 1.7) * 1.4;
    const [x0, y0] = r.w(bx, by, 11), [tx, ty] = r.w(bx + sw, by, 11 + h), w = 2.2 * sc;
    E.px.poly(g, [[x0 - w, y0], [tx, ty], [x0 + w, y0]], hot[0]);
    const [mx, my] = r.w(bx + sw * .5, by, 11 + h * .65); E.px.poly(g, [[x0 - w * .55, y0], [mx, my], [x0 + w * .55, y0]], hot[1]);
  }
}
/** queue a brazier, its bowl and its fire (the fire emissive: no lighting dims it), as drawTorches queues one
 *  (src/emberdeep/50-levels-core.js:474; never its clock, its heat, its shadow or its caster: GPU lighting's) */
function queueBrazier(r, b) {
  if (!r.visible(b.x, b.y, 0)) return;
  r.queue(b.x, b.y, 0, g => drawBrazierBase(g, r, b)); r.queue(b.x, b.y, 11, g => drawBrazierFlame(g, r, b), { emissive: true, bias: .002 });
}
/** the embers a lit brazier throws up, eight a second from one of them (src/emberdeep/90-scenes.js:224) */
const EMBERS = { rate: 8, z: 14, spread: 6, v: 14, vz: [20, 40], max: 1.2, color: '#ff8a3a' };
/** the rune light over the circle: colour, height, radius and intensity at time t (src/emberdeep/90-scenes.js:237) */
const RUNE_LIGHT = { color: '#4fe0cc', z: 3, radius: 78, i: t => .55 + .12 * Math.sin(t * 1.7) };
/** how lit what no light reaches is: Emberdeep's title room .1 (src/emberdeep/90-scenes.js:200; its levels .14,
 *  00-core.js:57). The hall's is its own (HALL_AMBIENT, D131): a phone shows every room at full light, so a desktop
 *  may dim what lies between the fires, never black it out */
const TITLE_AMBIENT = .1, HALL_AMBIENT = .58;
/** the logo: Emberdeep's title colours and depth, scale 3 on a screen under 260 high, else 4 (src/emberdeep/
 *  90-scenes.js:241); its version's colour (:248, where Emberdeep draws its own upper-cased words: the hall shows
 *  E.versionLabel()'s, as a line); the dark band behind it, bg at .55 (:240) */
const LOGO = { colors: ['#fff6c8', '#ffd36a', '#ff8a3a', '#b83a1a'], depth: 3, scale: H => H < 260 ? 3 : 4, version: '#6f6788', band: .55 };
/** Emberdeep's heroes, the ones a player picks: their ids, names and colours, and each one's save slot (saveKey, else
 *  'ed:save:' + its id), in the order Emberdeep registers them (src/emberdeep/18-characters.js:72-77, the Wanderer, the
 *  original slot his; 21-codex.js:441-444; 22-char-dan.js:517-518). The Gate's banners and its card (40-cards.js) */
const HEROES = { wanderer: { name: 'Wanderer', color: '#6fd6cc', saveKey: 'ed:save' }, codex: { name: 'Codex', color: '#9cebdd' }, dan: { name: 'Dan', color: '#c890ff' } };
/** the hero Emberdeep opens with: the one its last choice names (E.store ed:character, the Wanderer without one), an id
 *  it doesn't know counting as the Wanderer (src/emberdeep/18-characters.js:51, :55) */
const ED_CHOICE = { key: 'ed:character', fallback: 'wanderer' };
/** a hero's id as Emberdeep reads one: one it doesn't know is the Wanderer's (src/emberdeep/18-characters.js:51) */
const heroId = id => Object.hasOwn(HEROES, id) ? id : 'wanderer';
/** a hero's save slot, as Emberdeep's characterSaveKey makes it (src/emberdeep/18-characters.js:60) */
const saveKeyOf = id => HEROES[heroId(id)].saveKey || 'ed:save:' + heroId(id);
/** the banners by the Gate, in the colours of Emberdeep's other heroes */
const BANNERS = [{ id: 'codex', color: HEROES.codex.color, cx: 26 }, { id: 'dan', color: HEROES.dan.color, cx: 38 }];
/** moss on the flagstones beside a wall (the stress test's colours, src/stress.game.js:44; Emberdeep's rule, a wall
 *  of type 1 beside the cell and noise over .55: 50-levels-core.js:323-324) */
const MOSS = [E.hex('#3f5a44'), E.hex('#4d6b4b')];

/* ---------- the glow a phone sees (D131): without canvas lighting, the light of the fires and the circle is baked into
 * the floor (floorTex, while unlit()), and each fire draws a disc that flickers on game time ---------- */
const WARM = E.hex(BRAZIER.color), TEAL = E.hex(RUNE_LIGHT.color);
/** a floor colour c lit by the glows of the fires at fs ([x, y, strength]) and of the circle at c0 ({ x, y }) */
function glowTex(c, x, y, fs, c0) {
  let w = 0;
  for (const [fx, fy, k] of fs) { const d2 = ((x - fx) ** 2 + (y - fy) ** 2) / 4900; if (d2 < 1) w += (1 - d2) * k; }   // (a pool 70 units across)
  const t2 = c0 ? ((x - c0.x) ** 2 + (y - c0.y) ** 2) / 4096 : 1, tl = t2 < 1 ? (1 - t2) * .3 : 0, a = Math.min(.55, w * .42);
  if (a < .02 && tl < .02) return c;
  const o = [0, 1, 2].map(i => Math.round(c[i] + (WARM[i] - c[i]) * a + (TEAL[i] - c[i]) * tl));
  return c.length > 3 ? o.concat(c.slice(3)) : o;
}
/** a fire's halo while unlit, in the colour of its light: a disc over the flame whose size and strength flicker on game
 *  time (lit, the fire's light is its glow, as in Emberdeep, and a disc would read as a glass ball) */
function fireHalo(r, x, y, z, t, R = 9) {
  if (game.lights.enabled) return;
  const f = flicker(t);
  r.queue(x, y, z, g => { const [sx, sy] = r.w(x, y, z); r.glowDisc(g, sx, sy, R * f, BRAZIER.color, .16 * f); r.glowDisc(g, sx, sy, R * .5 * f, '#ffd36a', .22); }, { emissive: true, bias: .003 });
}

/* ---------- the Ember Gate: two posts of the pillars' stone, a lintel, and a sheet of fire between them ---------- */
/** the Gate at a place p ({ px, py }), its fire flickering on t (game time) and k times as tall (it grows with the toys:
 *  60-toys.js gateSize; roaring, it licks over the lintel); pick: what r.pick finds there */
function queueGate(r, p, t, pick, k = 1) {
  const x = p.px, y = p.py, S = PILLAR_WALL, H = 42, w = 15;
  if (!r.visible(x, y, 0, 80, 120 * k, 40)) return;
  const box = () => { const a = r.w(x - w - 3, y, H + 7), b = r.w(x + w + 3, y, 0), c = r.w(x - w - 3, y, 0), d = r.w(x + w + 3, y, H + 7); return [Math.min(a[0], c[0]) - 4, Math.min(a[1], d[1]) - 4, Math.max(b[0], d[0]) + 4, Math.max(b[1], c[1]) + 4]; };
  r.queue(x, y - 2, 0, g => {
    r.box(g, x - w - 3, y - 3, 0, x - w + 3, y + 3, H, S.top, S.side); r.box(g, x + w - 3, y - 3, 0, x + w + 3, y + 3, H, S.top, S.side);
    r.box(g, x - w - 5, y - 4, H, x + w + 5, y + 4, H + 7, S.top, S.side);
  }, { pick, box: box() });
  r.queue(x, y, 1, g => {   // the fire: a bed of coals and seven tongues, each on its own clock
    E.px.glow(g, 1);
    const sc = r.view.scale, [ax, ay] = r.w(x - w + 3, y, 1), [bx, by] = r.w(x + w - 3, y, 1);
    E.px.poly(g, [[ax, ay - 2 * sc], [bx, by - 2 * sc], [bx, by + 1], [ax, ay + 1]], '#ff8a3c');
    for (let i = 0; i < 7; i++) {
      const u = (i + .5) / 7, fx = x - w + 3 + u * (2 * w - 6), tt = t + i * 1.3, h = Math.min(H + 6, ((18 + 10 * Math.sin(u * Math.PI)) * (.8 + .2 * flicker(tt)) + Math.sin(tt * 7) * 3) * k), sw = Math.sin(tt * 5 + i) * 2 * k;
      const [x0, y0] = r.w(fx, y, 1), [tx, ty] = r.w(fx + sw, y, 1 + h), [mx, my] = r.w(fx + sw * .5, y, 1 + h * .6), hw = 2.6 * sc;
      E.px.poly(g, [[x0 - hw, y0], [tx, ty], [x0 + hw, y0]], i & 1 ? '#ff7a2a' : '#ff9a4a');
      E.px.poly(g, [[x0 - hw * .5, y0], [mx, my], [x0 + hw * .5, y0]], '#ffd36a');
    }
  }, { emissive: true, bias: .002 });
}

/* ---------- the logo: MY-3D2DGE over the Gate as the hall opens, and the version under it, both lines ---------- */
/** the logo and the version under it, at opacity a, their top below the bar's bottom (the bar wraps to two rows on a
 *  phone: measured, never Emberdeep's top + 5 or 14), centred, over Emberdeep's dark band (.55 of bg from the top,
 *  src/emberdeep/90-scenes.js:240), here down to the version's foot so its dim words read over any floor */
function drawLogo(r, a) {
  if (!(a > 0)) return;
  const bar = document.getElementById('front-bar'), rc = bar && bar.getBoundingClientRect(), s = rc && rc.height > 0 ? game.screen.clientToScreen(0, rc.bottom) : null;
  const top = Math.max(4, s ? Math.ceil(s[1] - game.screen.iy) + 6 : 6);
  r.overlay(g => {
    const W = r.W, word = say('front.logo', null, 'MY-3D2DGE'), ver = say('front.version', { version: E.versionLabel() }, '{version}');
    let sc = LOGO.scale(r.H); while (sc > 1 && E.font.width(word, { scale: sc }) + LOGO.depth + 8 > W) sc--;   // (a narrow screen: smaller, never cut)
    const th = E.font.height(1, { scale: sc }) + LOGO.depth, vy = top + th + 4, foot = vy + E.font.height(1) + 5;
    E.px.blend(g, LOGO.band * a, 'normal', () => E.px.rect(g, 0, 0, W, foot, BG));
    E.px.blend(g, a, 'normal', () => {
      E.font.title(g, word, W / 2, top, { scale: sc, colors: LOGO.colors, depth: LOGO.depth, align: 'center' });
      E.font.text(g, ver, W / 2, vy, LOGO.version, { align: 'center', outline: false, shadow: BG });
    });
  });
}
