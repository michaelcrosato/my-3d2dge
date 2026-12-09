/* ---------- the Wanderer: Emberdeep's hero in his classic look, walking (A1), and walking where he is sent (A2) ----------
 * His look is Emberdeep's HERO_LOOK (src/emberdeep/20-hero.js:10-13), copied: the hall never loads Emberdeep. The move
 * is the stick's or the keys' screen direction put on the ground (view.screenDirToGround), so up is up in every view. A
 * click or a tap sends him: on a station, to its ring, where its card opens; on the floor, there (E.FlowField over the
 * plan's cells); a move of his own ends it */
const LOOK = { outfit: 'tunic', hair: 'short', sleeves: 'short', armor: false, hat: null, weapon: 'sword', bladeLen: 11, cape: { len: 6, width: 5, seg: 2.5 },
  colors: { skin: '#f1c7a0', hair: '#2e2230', cloth: '#2f8f86', pants: '#3b3552', boot: '#6a4128', belt: '#e0a84a', cape: '#c8452f', capeIn: '#7a2622', metal: '#dce8f1', metalDk: '#7f93ab', hilt: '#e8b04e', glove: null, trim: null } };
const HERO_XRAY = { color: '#8fe3ff', outline: '#e8fdff', actors: true };   // (Emberdeep's: his outline shows through a wall in front)
const SPEED = 70;   // units a second
const hero = Object.assign(at(CIRCLE.cx, CIRCLE.cy), { z: 0, vx: 0, vy: 0, r: 4.5, facing: Math.PI / 2 * .9, rig: new E.Humanoid(JSON.parse(JSON.stringify(LOOK))) });
hero.rig.update(0, { x: hero.x, y: hero.y, z: 0, facing: hero.facing });
/** a walk the Wanderer was sent on, by a click or a tap: { x, y, key (the place to open on arrival, or null), t } */
let goal = null;
const ff = new E.FlowField(map);
/** send the Wanderer walking to a world point (the plan's cells: walls and things walked round), to open key there */
function walkTo(x, y, key) { goal = { x, y, key: key || null, t: 0 }; }
/** stand the Wanderer on the rune circle (where he starts, and where an address the hall doesn't know leaves him) */
function toCircle() { const c = at(CIRCLE.cx, CIRCLE.cy); hero.x = c.x; hero.y = c.y; hero.vx = hero.vy = 0; goal = null; game.cam.snap = true; }
/** stand the Wanderer on a place's ring, facing it */
function stand(key) { const p = P.placeOf[key]; if (!p) return false; hero.x = p.x; hero.y = p.y; hero.vx = hero.vy = 0; hero.facing = -Math.PI / 2; goal = null; game.cam.snap = true; return true; }
function stepHero(dt) {
  const h = hero, open = !!ui.screen, mv = open ? [0, 0] : game.input.move(), d = game.view.screenDirToGround(mv[0], mv[1]);   // (a screen holds him: the stick still reads under it)
  let n = Math.min(1, Math.hypot(d[0], d[1])), a = Math.atan2(d[1], d[0]);
  if (n > .1 || open) goal = null;   // (a move of his own, or a screen, ends a walk)
  else if (goal) {
    goal.t += dt; ff.update(goal.x, goal.y);
    const cx = Math.floor(h.x / T), cy = Math.floor(h.y / T), far = ff.d[cy * map.w + cx];
    if (Math.hypot(goal.x - h.x, goal.y - h.y) < 3) { const k = goal.key; goal = null; h.facing = -Math.PI / 2; if (k) openPlace(k); }
    else if (far >= 1e9 || goal.t > 30) goal = null;   // (nowhere he can walk to)
    else { const v = ff.dir(h.x, h.y, goal.x, goal.y); a = Math.atan2(v[1], v[0]); n = Math.min(1, Math.hypot(goal.x - h.x, goal.y - h.y) / 8 + .35); }
  }
  if (n > .1) { h.vx = Math.cos(a) * SPEED * n; h.vy = Math.sin(a) * SPEED * n; h.facing = E.approachAng(h.facing, a, dt * 14); }
  else { h.vx = 0; h.vy = 0; }
  h.x += h.vx * dt; h.y += h.vy * dt; map.collide(h);
  h.rig.update(dt, { x: h.x, y: h.y, z: 0, vx: h.vx, vy: h.vy, facing: h.facing });
}
function drawHero(r) {
  const h = hero;
  r.shadow(h.x, h.y, 5.5, .55);
  r.actor(h.x, h.y, 0, (g, ox, oy) => h.rig.draw(g, ox, oy, r.view), { xray: HERO_XRAY });
}

/* ---------- Ilsa, the waykeeper, by her waystone (docs/HANDOFF-FRONT.md 3.5 item 2, 3.7) ----------
 * As Emberhold draws her (src/emberdeep/56-town.js:1196-1258, townNPC('ilsa')), copied; never the fallback green's
 * waykeeper (55-town-core.js:107-109: a helmet, the lantern in the right hand, no sword), whom Emberdeep builds only
 * without a TOWN.build, and 56-town.js:1841 sets one. A heroic build, armour, a tunic, a blonde ponytail under a gold
 * circlet, a cape and a sword (:1219-1220; the circlet, ilsaCirclet, :1204-1215), her lantern in her left hand (:1221),
 * raised by the hand's two-bone IK as Emberdeep's rig hook raises it (:786-805, to her guard step's mark, :1227), painted
 * as paintItem paints one (:829-833, with rigScreen, 55-town-core.js:15), and its light (:1244-1246, glowAt :235; unlit,
 * a halo). She stands guard on her own cell beside the stone (10-plan.js SLOTS.ilsa), looking about as on that step
 * (:1225), and turns to the Wanderer, smiling, when he comes near (55-town-core.js:56). By her, USE is TALK. Her three
 * lines (ilsaSay): the first visit's, the waystone explained; the notes still to try, as a count; every one tried. She
 * says one as the hall welcomes the player (welcome: once a visit) and at each TALK. All on dt and game.time */
const ILSA = {
  rig: { build: 'heroic', size: 1.02, weapon: 'sword', bladeLen: 12, armor: true, outfit: 'tunic', hair: 'ponytail', cape: { len: 7, width: 6, seg: 2.5 }, face: { bangs: .45 },
    colors: { cloth: '#3a5a8a', cape: '#2a3a6a', capeIn: '#1a2440', hair: '#c8a060', trim: '#e8c860', skin: '#e8c0a0', pants: '#2e3448', boot: '#3a3040', belt: '#6a4a2a', metal: '#c8d4e4', metalDk: '#6a7a90', hilt: '#e8c860', eye: '#2a2a3a', iris: '#3a6aa8' } },
  /** what she holds (:1221), and where her left hand raises it: a mark from her shoulders' centre (:1227), the elbow bent
   *  by the hint (:794) */
  items: [{ kind: 'lantern', hand: 'L', color: '#8ff0e0' }], ik: [4.4, -3.4, -2.6, 'sh'], hint: [-1, -.8, -.3],
  /** her guard step: d seconds, looking about face +- sway, turning at turn (:1225); how near is near (:1217) */
  guard: { d: 4.6, face: Math.PI / 2, sway: .5, turn: 2.5 }, talkR: 30,
  /** the lantern's light (radius, intensity times her flicker, colour) and the glow on the ground under it (:1244-1246) */
  light: { r: 52, i: .65, color: '#6fd6cc' }, glow: { dz: -4, r: 9, k: 1.1, color: '#8ff0e0' }
};
const TAU = Math.PI * 2;
/** her flicker at time t (56-town.js:1244: her own, not the braziers') */
const ilsaFlicker = t => .9 + .1 * Math.sin(t * 7) * Math.sin(t * 3.3);
/** Ilsa: where she stands (her place's cell), her facing, the kind of line she said last (ilsaSay), her body */
const ilsa = { x: 0, y: 0, facing: ILSA.guard.face, said: null, rig: new E.Humanoid(JSON.parse(JSON.stringify(ILSA.rig))) };
{ const p = P.placeOf.ilsa; if (p) { ilsa.x = p.px; ilsa.y = p.py; } }
ilsa.rig.update(0, { x: ilsa.x, y: ilsa.y, z: 0, facing: ilsa.facing });
/** a point in a rig's own frame -> screen pixels, in the view it was drawn in (src/emberdeep/55-town-core.js:15) */
function rigScreen(rig, p, ox, oy, view) { const v = rig.lastView || view, w = rig.worldOffset(p), s = v.p(w[0], w[1], w[2]); return [ox + s[0], oy + s[1], v.depth(w[0], w[1], w[2])]; }
/** a gold circlet round her brow with a teal gem at the front (src/emberdeep/56-town.js:1204-1215; px is E.px, and the
 *  gem's prayer, n.prayK, never comes: she doesn't kneel here) */
function ilsaCirclet(g, rig, ox, oy, view, n) {
  const J = rig.J, R = rig.o.headR, H = J.head, v = view.id === 'portrait' ? view : rig.lastView || view;
  const W = (f, r, z) => rig.worldOffset([H[0] + f * R, H[1] + r * R, H[2] + z * R]), S = w => { const q = v.p(w[0], w[1], w[2]); return [ox + q[0], oy + q[1]]; };
  const c = rig.worldOffset(H), dc = v.depth(c[0], c[1], c[2]), c0 = S(c), c1 = S(W(0, 1, 0)), rs = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), lw = Math.max(1, Math.round(rs * .22));
  let prev = null;
  for (let i = 0; i <= 20; i++) {   // the band: only the arc on the camera's side of the head
    const a = i / 20 * TAU, w = W(Math.cos(a) * 1.02, Math.sin(a) * 1.02, .4), d = v.depth(w[0], w[1], w[2]), p = S(w);
    if (prev && d > dc - .15 && prev.d > dc - .15) { E.px.line(g, prev.p[0], prev.p[1] + 1, p[0], p[1] + 1, '#8a6a2a', lw); E.px.line(g, prev.p[0], prev.p[1], p[0], p[1], '#f0cc60', lw); }
    prev = { p, d };
  }
  const gw = W(1.04, 0, .45); if (v.depth(gw[0], gw[1], gw[2]) > dc) { const q = S(gw), k = n.prayK || 0; E.px.disc(g, q[0], q[1], Math.max(1, rs * .3), '#2a8a8a'); E.px.dot(g, q[0], q[1], k > .4 ? '#ffffff' : '#8ff0e0'); }
}
/** a lantern in a rig's hand: an iron lantern on a short chain, a teal flame inside (paintItem's, src/emberdeep/
 *  56-town.js:807-808 and its lantern, :829-833; px is E.px) */
function paintLantern(g, rig, ox, oy, view, it) {
  const H = rig.J['hand' + (it.hand || 'R')], z = (view.zoom || 1) * rig.o.size, [hx, hy] = rigScreen(rig, H, ox, oy, view);
  const [lx, ly] = [hx, hy + 4 * z], c = it.color || '#8ff0e0';
  E.px.line(g, hx, hy, lx, ly - 2.5 * z, '#2a2430');
  E.px.rect(g, lx - 2.2 * z, ly - 3 * z, 4.4 * z, 1.2 * z, '#2a2430'); E.px.rect(g, lx - 2 * z, ly - 1.8 * z, 4 * z, 4.2 * z, c); E.px.rect(g, lx - 1.2 * z, ly - 1.2 * z, 1.4 * z, 2.8 * z, '#f0fffc');
  E.px.rect(g, lx - 2.2 * z, ly + 2.4 * z, 4.4 * z, 1.2 * z, '#2a2430'); E.px.rect(g, lx - .4 * z, ly - 1.8 * z, Math.max(1, .8 * z), 4.2 * z, '#3a3440');
}
/** her left hand to the lantern's mark (the rig hook's IK, src/emberdeep/56-town.js:791-795, at full weight), after each
 *  step's pose */
function ilsaIK() {
  const rig = ilsa.rig, J = rig.J, o = rig.o, T = ILSA.ik; if (!J.shL) return;
  const b = J.shC, [el, hd] = E.ik3(J.shL, [b[0] + T[0], b[1] + T[1], b[2] + T[2]], o.armUpper, o.armLower, ILSA.hint);
  J.elbowL = el; J.handL = hd;
}
/** her step: looking about, or turned to the Wanderer when he is near */
function stepIlsa(dt) {
  const n = ilsa, G = ILSA.guard, near = Math.hypot(hero.x - n.x, hero.y - n.y) < ILSA.talkR;
  const want = near ? Math.atan2(hero.y - n.y, hero.x - n.x) : G.face + Math.sin((game.time % G.d) / G.d * TAU) * G.sway;
  n.facing = E.approachAng(n.facing, want, dt * (near ? 5 : G.turn));
  n.rig.update(dt, { x: n.x, y: n.y, z: 0, facing: n.facing, expr: near ? 'smile' : null });
  ilsaIK();
}
/** her figure, outlined as Emberdeep's townsfolk are (drawNPC, src/emberdeep/55-town-core.js:62-70; a click or a tap
 *  on it walks to her: pick), the lantern before or behind her as the rig hook paints it (56-town.js:798-802), and its
 *  light: lit, the canvas lighting's (:1246, glowAt's ground light :235); unlit (a phone), a halo flickering on game
 *  time, as the fires' are (05-look.js fireHalo) */
function drawIlsa(r) {
  const n = ilsa, rig = n.rig, it = ILSA.items[0];
  r.shadow(n.x, n.y, 5 * ILSA.rig.size, .5);
  r.actor(n.x, n.y, 0, (g, ox, oy) => {
    const J = rig.J, v = rig.lastView || r.view, c = rig.worldOffset(E.V3.lerp(J.hipC, J.shC, .5)), w = rig.worldOffset(J.handL);
    const far = v.depth(w[0], w[1], w[2]) < v.depth(c[0], c[1], c[2]) - .4 * rig.o.size;
    if (far) paintLantern(g, rig, ox, oy, r.view, it);
    rig.draw(g, ox, oy, r.view);
    if (!far) paintLantern(g, rig, ox, oy, r.view, it);
    ilsaCirclet(g, rig, ox, oy, r.view, n);
  }, { outline: true, pick: 'ilsa' });
  if (!r.visible(n.x, n.y, 0, 200, 200, 200)) return;
  const q = rig.worldOffset(rig.J.handL), x = n.x + q[0], y = n.y + q[1], z = q[2], fl = ilsaFlicker(game.time), Lg = ILSA.light, Gw = ILSA.glow, L = game.lights;
  if (L.enabled) {
    const [sx, sy] = r.w(x, y, z + Gw.dz), gp = r.view.toGround(sx + r.ix, sy + r.iy);
    if (gp) L.add(gp[0], gp[1], 0, Gw.r, Gw.k, { color: Gw.color }); else L.add(x, y, z + Gw.dz, Gw.r, Gw.k, { color: Gw.color });
    L.add(x, y, z, Lg.r, Lg.i * fl, { color: Lg.color });
  } else r.queue(x, y, z, g => { const [sx, sy] = r.w(x, y, z); r.glowDisc(g, sx, sy, 7 * fl, Lg.color, .18 * fl); }, { emissive: true, bias: .003 });
}

/* ---------- her words ---------- */
/** the version the opening last played on (front:opened), as the page loaded: unset, this is the hall's first visit */
const OPENED = keep.get('opened', null);
const ILSA_EN = { first: 'The waystone remembers every page this engine has made. Touch it and go anywhere.', back: 'Back already? The Board still holds {count} notes.', done: 'Every rune is lit. Emberdeep waits.' };
/** the kind of line that fits now: done once every note is tried; first on a first visit (or with no notes at all);
 *  else back, the notes still to try */
const ilsaKind = first => NOTES.length && !untried().length ? 'done' : first || !NOTES.length ? 'first' : 'back';
/** Ilsa says a line (its kind: ilsaKind), as a toast under her name; she stirs as she speaks (her greeting's kick,
 *  src/emberdeep/56-town.js:912) */
function ilsaSay(kind) {
  ilsa.said = kind; ilsa.rig.kick(2.5);
  const text = kind === 'back' ? say('front.ilsa.back', { count: untried().length }, ILSA_EN.back) : say('front.ilsa.' + kind, null, ILSA_EN[kind]);
  ui.toast(say('front.ilsa.name', null, 'Ilsa'), text, 6);
}
/** TALK by her: her lines in turn, the waystone's and the notes left (every note tried: that line) */
function talk() { ilsaSay(ilsaKind(ilsa.said !== 'first')); }
let welcomed = false;
/** the hall's welcome, once a visit, the first time the hall shows with nothing open over it (a card or the inbox an
 *  address opened: once it closes; on a fresh start, the opening's end, A3 item 5): a fresh start (no address, or #hall)
 *  keeps the version as opened (front:opened), and Ilsa greets: her first line on a first visit that is no return
 *  (ret), else the notes left (or every one tried). quiet: no word this visit (a lost address's toast says more) */
function welcome(fresh, ret, quiet) {
  if (welcomed) return;
  welcomed = true;
  if (fresh) keep.set('opened', E.version);
  if (!quiet) ilsaSay(ilsaKind(!OPENED && !ret));
}
