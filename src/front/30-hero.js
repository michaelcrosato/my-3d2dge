/* ---------- the Wanderer: Emberdeep's hero in his classic look, walking (A1) ----------
 * His look is Emberdeep's HERO_LOOK (src/emberdeep/20-hero.js:10-13), copied: the hall never loads Emberdeep. The move
 * is the stick's or the keys' screen direction put on the ground (view.screenDirToGround), so up is up in every view */
const LOOK = { outfit: 'tunic', hair: 'short', sleeves: 'short', armor: false, hat: null, weapon: 'sword', bladeLen: 11, cape: { len: 6, width: 5, seg: 2.5 },
  colors: { skin: '#f1c7a0', hair: '#2e2230', cloth: '#2f8f86', pants: '#3b3552', boot: '#6a4128', belt: '#e0a84a', cape: '#c8452f', capeIn: '#7a2622', metal: '#dce8f1', metalDk: '#7f93ab', hilt: '#e8b04e', glove: null, trim: null } };
const HERO_XRAY = { color: '#8fe3ff', outline: '#e8fdff', actors: true };   // (Emberdeep's: his outline shows through a wall in front)
const SPEED = 70;   // units a second
const hero = Object.assign(at(CIRCLE.cx, CIRCLE.cy), { z: 0, vx: 0, vy: 0, r: 4.5, facing: Math.PI / 2 * .9, rig: new E.Humanoid(JSON.parse(JSON.stringify(LOOK))) });
hero.rig.update(0, { x: hero.x, y: hero.y, z: 0, facing: hero.facing });
function stepHero(dt) {
  const h = hero, mv = game.input.move(), d = game.view.screenDirToGround(mv[0], mv[1]), n = Math.min(1, Math.hypot(d[0], d[1]));
  if (n > .1) { const a = Math.atan2(d[1], d[0]); h.vx = Math.cos(a) * SPEED * n; h.vy = Math.sin(a) * SPEED * n; h.facing = E.approachAng(h.facing, a, dt * 14); }
  else { h.vx = 0; h.vy = 0; }
  h.x += h.vx * dt; h.y += h.vy * dt; map.collide(h);
  h.rig.update(dt, { x: h.x, y: h.y, z: 0, vx: h.vx, vy: h.vy, facing: h.facing });
}
function drawHero(r) {
  const h = hero;
  r.shadow(h.x, h.y, 5.5, .55);
  r.actor(h.x, h.y, 0, (g, ox, oy) => h.rig.draw(g, ox, oy, r.view), { xray: HERO_XRAY });
}
