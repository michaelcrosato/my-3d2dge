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
