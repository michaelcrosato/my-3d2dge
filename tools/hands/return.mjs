// Homeward (41b-return.js). Through the real use, the heave, the return, a turn, a second heave and a real crash. The thing in flight is the only one.
// One crew, walls on the way out and back, an interception, a miss while both hands are needed elsewhere, a shield that keeps its marks.
import { game, check, done, tap } from './lib.mjs';

const G = await game({ depth: 5, draw: 0 }), { X, ED } = G, S = G.page.window.__edShield, [x, y] = G.open(8), M = ED.L.map;
const cx = Math.floor(x / 16), cy = Math.floor(y / 16), hits = new Map(), hurled = [], crashes = [];
let h, I;
G.hear('hit', e => { if (e.src === h) hits.set(e.tgt, 1 + (hits.get(e.tgt) || 0)); });
G.hear('hurled', e => hurled.push(e)); G.hear('crashed', e => crashes.push(e));
function fresh(who = 'wanderer', bare = false) {
  if (G.h.act?.end) G.h.act.end(true);
  G.clear(); hits.clear(); hurled.length = crashes.length = 0;
  h = ED.hero = ED.heroes[0] = X.newHero(who); I = G.hand(h);
  if (!bare) X.equip(h, X.makeItem({ unique: 'homeward', ilvl: 8 }));
  G.put(h, x, y, 0); h.hp = h.maxHp = 4000; I.aimAt = [x + 94, y]; return h;
}
const wall = (k, v) => { for (let b = -2; b <= 2; b++) M.set(cx + k, cy + b, v); };
async function throwOne(kind = 'husk') {
  const m = G.foe(kind, x + 22, y); m.hp = m.maxHp * .1; m.reelT = X.game.time + 9;
  await G.step(8); G.hold(h, 'interact'); await G.step(1); I._p.interact = false;
  await G.until(() => h.act?.part === 'up', 130); await G.step(14); G.hold(h, 'interact', false);
  await G.until(() => m.act?.name === 'hurled', 90); return m;
}
async function throwShield() {
  const t = S.make(G.L, { x, y, n: 2, hue: '#456789' }); S.wears(h, t);
  await G.step(70); await tap(G, h); await G.until(() => t.st === 3, 80); return t;
}
// A husk's chest and hips have thickness. Measure from the midpoint of the palms to the actual axis through both joints.
function hands(m) {
  const at = k => m.rig.worldOffset(m.rig.J[k]).map((v, i) => v + [m.x, m.y, m.z][i]);
  const p = at('hipC'), line = at('shC').map((v, i) => v - p[i]), l = h.rig.hand('L'), r = h.rig.hand('R');
  const mid = l.map((v, i) => (v + r[i]) * .5 - p[i]), dot = a => a.reduce((n, v, i) => n + v * line[i], 0), u = Math.max(0, Math.min(1, dot(mid) / dot(line)));
  return Math.hypot(...mid.map((v, i) => v - line[i] * u));
}
const catchOne = async (m, keep = false) => {
  const back = await G.until(() => m.act?.RTN?.back || m.RTN?.back, 160);
  if (back < 0) return null;
  if (keep) G.hold(h, 'interact');
  const caught = await G.until(() => h.act?.RTN?.caught, 190); return caught >= 0 ? h.act.RTN : null;
};

for (const id of ['wanderer', 'codex', 'dan']) {
  fresh(id); const before = h.slots.join(), m = await throwOne(), target = G.foe('husk', x + 90, y + 3);
  const f = await catchOne(m, true);
  if (check(f && f.obj === m && m.act.by === h && f.trail.length > 6 && f.trail.some(p => p[2] > 20), id + ' takes the same body in both hands', [h.act?.name, m.act?.name, m.z])) {
    check(hits.get(target) === 1 && crashes.filter(e => e.m === m && e.into === 'floor').length === 1, 'a body in the crowd, hit once by the throw', [hits.get(target), crashes.map(e => e.into)]);
    const old = m.hp, hp = h.hp; h.inv = 0;
    X.dealDamage(h, { src: target, amount: 10, kb: 0, el: 'phys', crit: false, var: 0, tags: ['proj'] });
    check(m.hp < old && h.hp === hp, 'the caught foe screens the first shot, even as the elbows give');
    let gap = hands(m), n = 0;
    const side = id === 'codex', rig = m.rig, draw = rig.draw, cheat = rig.o.cheat, view = X.game.view.id;
    let seen = 0, skewed = false, leaked = false;
    if (side) {
      X.chooseView('side'); X.game.cam.snap = true;
      rig.draw = function (...args) { seen++; if (this.o.cheat !== 0) skewed = true; return draw.apply(this, args); };
    }
    const measure = () => {
      if (h.act?.holds !== m || m.act?.by !== h) return;
      if (side && n % 2 === 0) { X.game.advance(0, { draw: true }); if (rig.o.cheat !== cheat) leaked = true; }
      gap = Math.max(gap, hands(m)); n++;
    };
    await G.step(100, () => { measure(); if (h.act?.part === 'up') return false; });
    check(h.act?.holds === m && m.act?.name === 'aloft' && G.hs.length === 1 && ED.foes.filter(o => o === m).length === 1, 'holding Use keeps it overhead without making another');
    I.aimAt = [x - 82, y + 14]; await G.step(35, measure); G.hold(h, 'interact', false); await G.step(210, measure);
    if (side) {
      rig.draw = draw; X.chooseView(view);
      check(seen > 15 && !skewed && !leaked, 'in profile neither body turns away from the grip, and each draw restores the figure', [seen, skewed, leaked]);
    }
    check(n > 65 && gap < 3.4, 'through the catch, the turn and the whole windup, the weight stays on the hands', [n, gap]);
    check(hurled.length === 2 && hurled.every(e => e.by === h && e.m === m) && !m.alive && m.x < x - 55 && h.slots.join() === before && !h.act, 'let go the other way, one last throw, six skills untouched', [hurled.length, m.x - x, h.act?.name]);
  }
  fresh(id); wall(7, 1); const t = await throwShield(), u = G.foe('husk', x + 54, y);
  await G.until(() => t.RTN?.back, 80);
  const v = G.foe('husk', x + 64, y + 15); G.push(h, 0, -.3);
  await G.until(() => h.SHD_on === t, 140); G.push(h, 0, 0);
  const tip = h.act?.RTN?.trail.at(-1), left = h.rig.hand('L');
  check(tip && t.st === 2 && t.by === h && t.n === 2 && Math.hypot(...left.map((p, i) => p - tip[i])) < .1, id + ' catches the same shield by its strap on the run', [t.st, t.n, tip, left]);
  check(hits.get(u) === 1 && hits.get(v) === 1, 'once out and a fresh foe on the way back', [hits.get(u), hits.get(v)]); wall(7, 0);
  let bare = 0;
  await G.step(45, () => {
    if (id !== 'wanderer' || h.rig.tip('L')) return;
    let inHand = false;
    t.draw({ view: X.game.view, w: (x, y, z) => [x, y - z], visible: () => true, shadow() {}, actor() { inHand = true; } });
    if (!inHand) bare++;
  });
  if (id === 'wanderer') check(!bare, 'the shield is visible on every step from palm to arm', bare);
}

fresh();
{ const m = await throwOne('eye'), f = await catchOne(m, true);
  check(f?.caught && hurled.length === 1, 'an Eye comes back to the hands before its roll');
  if (f) {
    await G.step(48); I.aimAt = [x - 95, y]; G.hold(h, 'interact', false);
    const roll = await G.until(() => m.act?.name === 'bowled', 180);
    check(roll >= 0 && m.vx < 0 && hurled.length === 2, 'the next throw still goes bowling in the new direction', [roll, hurled.length, m.vx]);
    await G.step(420);
  }
}
fresh('codex');
{ const m = await throwOne('eye'), back = await G.until(() => h.act?.RTN, 180);
  await tap(G, h, 'dodge'); let rolled = false; await G.step(175, () => { if (m.act?.name === 'bowled') rolled = true; });
  check(back >= 0 && !rolled && hurled.length === 1 && !h.act?.RTN, 'lose a catch and the Eye cannot bowl from a dead stop', [back, rolled, hurled.length, h.act?.name, m.act?.name, m.vx]);
}
// The palms follow the weight without the Gloves too, including a quarter turn through the carry.
for (const who of ['wanderer', 'codex', 'dan']) {
  fresh(who, true);
  const m = G.foe('husk', x + 21, y); m.hp = m.maxHp * .12; m.reelT = X.game.time + 9;
  await G.step(12); G.hold(h, 'interact'); await G.step(); I._p.interact = false;
  await G.until(() => h.act?.part === 'up', 200); await G.step(12);
  I.aimAt = [x, y + 94]; G.push(h, 0, 1); await G.step(42); G.push(h, 0, 0); G.hold(h, 'interact', false);
  let ticks = 0, gap = 0;
  await G.step(230, () => {
    if (h.act?.part === 'hurl' && h.act.holds === m && m.act?.by === h) { ticks++; gap = Math.max(gap, hands(m)); }
  });
  check(ticks > 14 && gap < 3.4, who + ' keeps the weight on both palms through the ordinary windup', [ticks, gap]);
  check(!m.alive && hurled.length === 1 && !h.act, who + ' gives one ordinary throw with bare hands');
}
fresh();
{ const m = await throwOne('slime'); await G.step(360);
  check(!m.alive && hurled.length === 2 && !h.act, 'even a slime, with the button left up, goes straight into the second throw', [m.alive, hurled.length, h.act?.name]); }
fresh();
{ const m = await throwOne(); await G.until(() => h.act?.RTN, 160); await tap(G, h, 'dodge'); await G.step(180);
  check(!m.alive && hurled.length === 1 && !h.act, 'roll during the reach and it drops there without a second throw', [m.alive, hurled.length, h.act?.name]); }
fresh();
{ const m = await throwOne(); await G.until(() => m.act?.RTN?.back, 120); G.hold(h, 's0'); await G.step(100); G.hold(h, 's0', false);
  check(!m.alive && hurled.length === 1 && !h.act?.RTN, 'an attack takes the hand before a catch can', [m.alive, h.act?.name]); }
fresh(); wall(4, 1);
{ const m = await throwOne(); await G.step(150);
  check(!m.alive && m.x < x + 64 && crashes.some(e => e.into === 'wall'), 'a heaved foe dies on the wall', [m.alive, m.x - x]); }
wall(4, 0); fresh();
{ const m = await throwOne(); await G.until(() => m.act?.RTN?.back, 120); wall(4, 1); await G.step(150);
  check(!m.alive && m.x > x + 60 && !h.act, 'a new wall stops the return on its far side', [m.alive, m.x - x, h.act?.name]); }
wall(4, 0);
for (const tag of ['pit', 'deep', 'lava']) {
  fresh(); const cells = [];
  for (let i = 4; i < 8; i++) for (let j = -1; j < 2; j++) cells.push((cy + j) * M.w + cx + i);
  M.floorTags ||= new Array(M.w * M.h).fill(null); const was = cells.map(i => M.floorTags[i]); for (const i of cells) M.floorTags[i] = tag;
  const m = await throwOne(); await G.step(240);
  check(!m.alive && hurled.length === 1 && !h.act, 'nothing to bounce on over ' + tag, [m.alive, hurled.length, h.act?.name]);
  cells.forEach((c, i) => { M.floorTags[c] = was[i]; });
}
fresh(); wall(7, 1);
{ const t = await throwShield(); await G.until(() => t.RTN?.back, 90); wall(4, 1); await G.step(110);
  check(!h.SHD_on && t.st === 4 && t.x > x + 60, 'the closed way leaves the shield spent on that side', [t.st, t.x - x]); }
wall(4, 0); fresh();
{ const t = await throwShield(); await G.until(() => t.RTN?.back, 90);
  const q = S.make(G.L, { x, y, n: 1 }); S.wears(h, q); await G.step(125);
  check(h.SHD_on === q && q.n === 1 && t.st === 4, 'it never knocks another shield off his arm', [t.st, q.st]); }
wall(7, 0); fresh();
{ const m = await throwOne(); const f = X.party.add({ character: 'codex' }); G.hand(f); G.put(f, x + 35, y, 0);
  await catchOne(m, true); check(m.act?.by === h && !f.act && !f.SHD_on, 'a partner in its path neither catches it nor gets hurt', [m.act?.name, f.act?.name]);
  G.hold(h, 'interact', false); await G.step(220);
  G.put(h, x - 40, y, 0); G.put(f, x, y, 0); X.equip(f, X.makeItem({ unique: 'homeward', ilvl: 8 })); h = f; I = f.bot.input; I.aimAt = [x + 92, y];
  wall(7, 1); const t = await throwShield(); await G.until(() => f.SHD_on === t, 180);
  check(ED.heroes[1] === f && f.SHD_on === t && !G.h.SHD_on, 'a second player catches their own shield', [f.SHD_on?.st, t.st]); }
done();
