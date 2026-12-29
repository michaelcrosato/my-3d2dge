// The Last Tether (41b-return.js). Ride and stab by the buttons, keep the same grip through the real bucks, the ice and a bolt,
// then let go by choice, lose it as the wound shuts, or bring the boss down. Include the four bodies of the endless game.
import { game, check, tap, done } from './lib.mjs';
const G = await game({ depth: 5, draw: 0 }), { X, ED } = G, [x, y] = G.open(8), B = G.page.window.__edGiants, H = G.page.window.__edHold;
const bodies = ['cinderking', 'broodmother', 'wyrm', 'boneking', 'colossus', 'fleshtitan', 'reaver'];
let h, m, p;
const loose = u => { if (u.act) { const a = u.act; u.act = null; if (a.end) a.end(true); } };
async function ride(i, who, wear = true, guard = false) {
  loose(G.h); G.clear(); H.HLD.pairs.clear(); H.HLD.had = null;
  h = ED.hero = ED.heroes[0] = X.newHero(who); G.hand(h); G.put(h, x, y, 0);
  if (wear) X.equip(h, X.makeItem({ unique: 'bloodknot', ilvl: 8 }));
  Object.assign(h, { hp: 5000, maxHp: 5000, inv: 0, st: {}, dodges: 2 });
  const id = i < 3 ? bodies[i] : B.compose(20, bodies[i], 'knot_' + bodies[i]);
  m = ED.boss = X.spawnBoss(id, x + 30, y, { level: 5 });
  Object.assign(m, { x: x + 30, y, dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, facing: 0, maxHp: 4000, hp: 4000, untargetable: false });
  m.ai.aware = true; if (m.bst) { m.bst.introDone = true; m.bst.intro = -1; } if (i === 2) { m.hz = 14; m.body.rig.reset(m.x, y, 14, 0, 'line'); }
  ED.L.things.length = 0; await G.step(3); B.spends(m);
  await G.until(() => h.HND_u?.id === 'ride', 60); await tap(G, h); await G.until(() => h.act?.pair?.E0.phase === 'on', 300);
  p = h.act?.pair;
  if (!check(p && p.m === m && p.E0.phase === 'on', who + ' reaches the back of ' + bodies[i], [m.act?.name, h.act?.name])) return false;
  if (guard) m.onBeforeHit = () => 0;
  p.E0.grip = .61; await tap(G, h, 's0'); await G.until(() => p.wounds, 130); await G.step(10); return true;
}
for (const [i, body] of bodies.entries()) {
  if (!await ride(i, ['wanderer', 'codex', 'dan'][i % 3])) continue;
  const R = p.E0, wear = p.RTN?.wear, w = m.st.bleed;
  check(w && w.src === h && w.p > 0 && R.grip === .61, body + ' bleeds from a stab without giving any grip back', [w?.p, R.grip]);
  h.stats.dodge = h.inv = 0; const loss = X.dealDamage(h, { src: m, amount: 15, var: 0, crit: false, tags: ['proj'] }); h.st.freeze = { t: .25 };
  let lost = false; await G.step(145, () => { if (R.grip !== .61) lost = true; });
  check(!lost && loss > 0 && p.swings > 0 && R.phase === 'on' && !h.st.freeze, 'the bolt hurts and the buck goes through, but all of the grip holds', [lost, loss, R.grip, p.swings, R.phase, !!h.st.freeze]);
  if (i === 0) {
    await G.until(() => !m.st.bleed); await G.until(() => R.grip < .60, 320);
    check(!p.RTN && R.o.wear === wear && R.grip < .60, 'the wound closes and the next buck tires him as before', [R.grip, wear, R.o.wear]);
  } else if (i === 1) {
    X.equip(h, X.makeItem({ base: 'amulet', rarity: 0 })); await G.step(10);
    check(!p.RTN && m.st.bleed && R.o.wear === wear, 'take the amulet off and only the wound remains');
  } else if (i === 3) {
    G.hold(h, 's0'); await G.until(() => m.act?.name === 'toppled', 800); G.hold(h, 's0', false);
    check(m.act?.name === 'toppled' && h.act?.name === 'BRD_atop', 'the last stab still brings it down', [m.act?.name, h.act?.name]); continue;
  }
  if (R.phase === 'on') {
    await tap(G, h, i % 2 ? 'dodge' : 'interact'); await G.step(5);
    check(R.why === 'off', 'a deliberate press lets go', [R.why, R.phase, h.act?.name]);
  }
}
// The back and the rider project at different heights in a steep view. Count the lowest pixel of the actual grip pips.
function gripGap() {
  const r = X.game.r, px = G.E.px, was = px.rect;
  let gap = Infinity;
  px.rect = (g, a, b, w, k, col, ...args) => {
    if (col === '#a8f070' && w === 4 && k === 4) {
      const V = G.E.charView(r.view), y = r.w(h.x, h.y, h.z)[1];
      const joint = j => y + V.p(...h.rig.worldOffset(h.rig.J[j]))[1];
      gap = Math.min(gap, Math.min(joint('head'), joint('handL'), joint('handR')) - b - k);
    }
    return was(g, a, b, w, k, col, ...args);
  };
  try { X.game.advance(0, { draw: true }); } finally { px.rect = was; }
  return gap;
}
const oldView = X.game.view.id;
X.chooseView('topdown'); X.game.cam.snap = true;
for (const knot of [true, false]) for (const i of [1, 2]) {
  if (!await ride(i, i === 1 ? 'codex' : 'dan', knot)) continue;
  const gaps = [gripGap()];
  for (let j = 0; j < 3; j++) { await G.step(22); gaps.push(gripGap()); }
  check(gaps.every(v => Number.isFinite(v) && v > 5), (knot ? 'stitched' : 'ordinary') + ' grip marks stay above the head and hands on ' + bodies[i], gaps);
}
X.chooseView(oldView);
if (await ride(0, 'wanderer', true, true)) {
  check(!m.st.bleed && !p.RTN, 'a stab that never got through draws no blood');
  // Hub rounds have a fixed kit. Exercise the owner's ride directly with a worn amulet and the
  // wound netStPut gives a client. Ice and a reported hit reach it in the same step.
  const R = p.E0, wear = R.o.wear, grip = R.grip, step = () => p.act.update(1 / 120);
  ED.net = 'client'; h.bot = null;
  const hit = X.heroHit(h, 1, { tags: ['melee', 'ride'] }); hit.statusPower = 10;
  X.BUS.emit('hit', { tgt: m, src: h, hit, dmg: 10 });
  check(!m.st.bleed, 'the client cannot open a wound');
  m.st.bleed = { t: .4, n: 1, p: 0 }; h.st.freeze = { t: .1 }; h.NET_hn = 1; step();
  check(X.net.own() === h && !p.far && p.RTN && R.o.wear === 0 && R.grip === grip && !h.st.freeze && p.hurt === 1,
    'a mirrored bleed holds the local grip through ice and a reported hit', [grip, R.grip, R.o.wear, p.hurt, !!p.RTN]);
  delete m.st.bleed; step();
  check(!p.RTN && R.o.wear === wear, 'wear returns as soon as the wound disappears');
  m.st.bleed = { t: .4, n: 1, p: 0 };
  ED.heroes.unshift(X.newHero('codex')); step(); ED.heroes.shift();
  check(!p.RTN, 'a client does not bind another rider');
  for (const [o, k, v] of [[ED, 'round', {}], [X.party.PTY, 'vs', {}], [X.MOV, 'off', true]]) {
    const was = o[k]; o[k] = v; step(); o[k] = was;
    check(!p.RTN, 'no grip power with ' + k + ' set');
  }
  ED.net = null;
}
if (await ride(0, 'codex', false)) {
  m.st.bleed = { t: 3, p: 1, src: h }; await G.step(160);
  check(!p.RTN && p.E0.grip < .61, 'bleeding without the amulet does not hold a rider');
}
X.TUNE.knotBleed = 0;
if (await ride(0, 'dan')) {
  check(!m.st.bleed && !p.RTN, 'at zero the amulet itself opens no wound');
  const f = X.newHero('codex'); ED.heroes.push(f); G.hand(f); G.put(f, x - 80, y, 0);
  X.dealDamage(m, { src: f, amount: 3, var: 0, crit: false, status: 'bleed', statusChance: 1, statusPower: 1 }); await G.step(110);
  check(p.RTN && m.st.bleed?.src === f && p.E0.grip === .61, 'a friend’s wound holds too and stays the friend’s', [p.E0.grip, m.st.bleed?.src?.character]);
}
done();
