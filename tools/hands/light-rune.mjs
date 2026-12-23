// The blade driven into a rune circle (src/emberdeep/48a-hands-a.js, 1). Whoever stands round it is on his knees from the press on, and drawn into it; a third of a second later the blade is in, and they are struck and thrown off it, the
// circle dark for a while. With the button held he stands with the blade raised to the sky, clear of him from every side, while it draws in those further off, and it goes off as he lets go, or by itself; a heavy blow before it comes down frees
// them all. He comes to stand on firm floor from whichever side, all three heroes, and is his player's own again before half a second is over. He who keeps striking, or casting, is offered it too; and in the live fight of a first visit,
// run at with the attack held down, the offer stands a second and more: whoever presses six tenths of a second after he first sees it has the pack in it.
import { game, check, note, done, tap } from './lib.mjs';

const T = 16, TAU = Math.PI * 2, visit = async (o = {}) => {
  const G = await game(Object.assign({ depth: 2, keep: true, draw: 0 }, o)), { X, ED } = G, Q = G.page.window.__edLight; for (const k of ['vents', 'MKB_wells']) if (Array.isArray(G.L[k])) G.L[k].length = 0; ED.foes.length = 0; ED.drops.length = 0; for (const u of X.hands.uses()) if (!u.thing || !/^(HNA_|ward$)/.test(u.thing.kind)) u.dead = true;   // (what other parts put into this depth is not this suite's)
  const room = w => [0, 1, 2, 3, 4, 5, 6, 7].every(k => X.botWalkable(G.L, w.x + Math.cos(k * TAU / 8) * 56, w.y + Math.sin(k * TAU / 8) * 56)), W = G.L.mkaWards.find(room) || G.L.mkaWards[0];
  const ring = (n, d, o = {}) => Array.from({ length: n }, (_, k) => { const a = k / n * TAU + .3, r = Array.isArray(d) ? d[k % d.length] : d; return G.foe(k % 2 ? 'skeleton' : 'husk', W.x + Math.cos(a) * r, W.y + Math.sin(a) * r, Object.assign({ hp: 1e4 }, o)); });
  return Object.assign(G, { Q, W, ring, sweep() { ED.foes.length = 0; ED.fx.length = 0; W.spent = 0; G.hand(G.h); G.put(G.h, G.h.x, G.h.y); } });
}, far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), bound = m => !!m.act && m.act.name === 'bound';
const G = await visit(), { X, ED, Q, W } = G, h = G.h, K = Q.DRIVE;

// ---------- tapped ----------
{
  const six = G.ring(6, [16, 20, W.r + 8]), off = G.foe('husk', W.x + Q.holdsTo(W) + 8, W.y, { hp: 1e4 }), told = []; X.BUS.on('driven', e => told.push([e.what, e.n, e.h === h]), 'level'); G.put(h, W.x - 14, W.y + 6); await G.step(12); const u = X.hands.useOf(h);
  check(u && u.thing === W && /Drive/.test(String(u.text)) && W.n >= 4, 'in a circle with a crowd in it the button is the blade\'s', [u && u.text, W.n]); await tap(G, h); await G.step(3); const held = six.filter(bound).length; h.inv = 0; const hp0 = h.hp;
  let at = -1, high = 0, z = 0, vis = 9; await G.step(80, i => { high = Math.max(high, h.z); if (at < 0 && six[0].hp < six[0].maxHp) { at = i + 4; z = h.z; } if (at > 0 && vis === 9 && h.act && h.act.free) vis = i + 4; });
  check(held === 6 && !bound(off), 'all in it and round it are on their knees at once, one out of its reach is not', held); check(at > 30 && at < 48 && high > 10 && !z, 'a third of a second, over it in a leap, and the blade is in', [at / 120, high, z]);
  check(six.every(m => m.hp < m.maxHp && !bound(m)) && off.hp === off.maxHp, 'each of them is struck, once, and let go', six.map(m => (m.maxHp - m.hp) / six.length)); await G.step(20); check(six.filter(m => far(m, W) > W.r + 12).length >= 4, 'and thrown off it', six.map(m => Math.round(far(m, W))));
  check(vis > 0 && vis < 70 && !h.act && h.hp === hp0, 'he can act again after half a second (a tenth of it the stop as they leave the floor), unhurt', [vis / 120, h.act && h.act.name, h.hp / hp0]); check(told.length === 1 && told[0][0] === 'rune' && told[0][1] >= 5 && told[0][2], 'told once: how many it had in it', told);
  check(W.spent > 12 && !X.hands.useOf(h), 'the circle is spent', W.spent); six.forEach((m, k) => G.put(m, W.x + Math.cos(k) * 14, W.y + Math.sin(k) * 14)); G.put(h, W.x, W.y); await G.step(30);
  check(!(h.buffs || []).some(b => /ward/.test(b.id || b.key || '')) && six.every(m => !m.st.vuln) && !X.hands.useOf(h), 'and gives nobody anything: no power, none exposed, no blade', [six.filter(m => m.st.vuln).length]); await G.step(120 * 14); check(!W.spent && X.hands.useOf(h) && X.hands.useOf(h).thing === W, 'until it wakes again', W.spent); G.sweep();
}

// ---------- held ----------
{
  const near = G.ring(4, 18), out = G.ring(4, (Q.holdsTo(W) + Q.holdsTo(W, 1)) / 2), hit = m => (m.maxHp - m.hp); G.put(h, W.x - 12, W.y); await G.step(6); let k = 0, all = 0; await tap(G, h, 'interact', 400, () => { k = Math.max(k, (h.act && h.act.k) || 0); all = Math.max(all, near.concat(out).filter(bound).length); return !W.spent; });
  check(k > .99 && all === 8, 'held, it draws in those round it too, and goes off by itself when it is full', [k, all]); const full = near.reduce((a, m) => a + hit(m), 0) / 4; await G.step(80); G.sweep();
  const again = G.ring(4, 18); G.put(h, W.x - 12, W.y); await G.step(6); await tap(G, h, 'interact', 75); let n = await G.until(() => W.spent > 0, 60); const part = again.reduce((a, m) => a + hit(m), 0) / 4; check(n >= 0 && n < 30 && part > 0 && part < full * .95, 'let go sooner it comes down at once, and does less', [n / 120, part / full]); await G.step(80); G.sweep();
}

// ---------- as far as its sign promises ----------
{
  const far6 = G.ring(6, [Q.holdsTo(W) - 8, W.r + 20]), big = G.foe('brute', W.x + Q.holdsTo(W) - 10, W.y + 3, { hp: 1e5 }), d = W.r + Q.C.leap - 3, at = [0, 1, 2, 3, 4, 5, 6, 7].map(k => [W.x + Math.cos(k * TAU / 8) * d, W.y + Math.sin(k * TAU / 8) * d]).find(([x, y]) => X.botWalkable(G.L, x, y) && G.L.map.los(x, y, W.x, W.y)); G.put(h, ...at); await G.step(3);
  const says = (X.hands.useOf(h) || {}).thing === W, count = Q.inRune(W); let px = h.x, py = h.y, jump = 0; const go = () => { jump = Math.max(jump, Math.hypot(h.x - px, h.y - py)); px = h.x; py = h.y; }; await tap(G, h); await G.step(2, go); const held = far6.concat(big).filter(bound).length; await G.step(26, go); const close = far6.filter(m => far(m, W) < W.r + 14).length; await G.step(120, go);
  check(says && count === 7 && held === 7, 'from sixty off its rim he is offered it, and it takes hold of all its sign counted', [says, count, held]); check(close === 6 && far6.every(m => m.hp < m.maxHp) && big.hp < big.maxHp, 'draws them in while he is in the air, and strikes every one, the one too heavy to be drawn as well', [close, far6.map(m => m.hp / m.maxHp), big.hp / big.maxHp]);
  check(jump < 3.4 && far(h, W) < 14 && !h.z, 'he springs there and lands by it, in no single leap', [jump, far(h, W), h.z]); G.sweep();
  const wall = []; for (let y = -4; y < 5; y++) wall.push([Math.floor(W.x / T) + 3, Math.floor(W.y / T) + y]); const was = wall.map(([x, y]) => G.L.map.cell(x, y)); for (const [x, y] of wall) G.L.map.set(x, y, 1); const x = (wall[0][0] + 1.5) * T + 4, hid = [G.foe('husk', x, W.y), G.foe('husk', x + 4, W.y + 8), G.foe('husk', x + 4, W.y - 8)]; G.put(h, W.x - 12, W.y); await G.step(3); const none = Q.inRune(W); const one = G.foe('husk', W.x + 12, W.y); await G.step(2); const sees = (X.hands.useOf(h) || {}).thing === W; G.put(h, x + 6, W.y + 20); await G.step(2);
  check(!none && sees && !X.hands.useOf(h), 'nobody behind a wall counts, and nobody is offered it through one', [none, sees, X.hands.useOf(h) && X.hands.useOf(h).text]); for (const [x, y] of wall) G.L.map.set(x, y, 3); ED.foes.length = 0; const two = G.foe('husk', W.x + 12, W.y), over = G.foe('husk', x + 4, W.y - 8); G.put(h, x + 6, W.y); await G.step(3); const leaps = (X.hands.useOf(h) || {}).thing === W; await tap(G, h); await G.step(140); check(leaps && W.spent > 0 && two.hp < two.maxHp && over.hp === over.maxHp && far(h, W) < 14, 'over a low wall he springs, and draws nobody', [leaps, W.spent, two.hp / two.maxHp, over.hp / over.maxHp, far(h, W)]); wall.forEach(([x, y], i) => G.L.map.set(x, y, was[i])); G.sweep();
}

// ---------- the blade can be seen ----------
{
  const bad = []; for (const who of ['wanderer', 'codex', 'dan']) {
    const Z = await visit({ search: '?character=' + who, draw: 8 }), q = Z.h, w = Z.W; for (const view of ['iso', 'topdown']) for (const a of [0, .785, 2.356, 3.927]) {
      Z.sweep(); Z.X.game.setView(view); Z.ring(4, 17); Z.put(q, w.x - Math.cos(a) * 14, w.y - Math.sin(a) * 14, a); await Z.step(3); const I = q.bot.input; I._d.interact = true; Z.Q.runeDrive(q, w); let clear = 0, n = 0, down = 9;
      await Z.step(110, i => { if (q.rigState.hnaHigh > .1) { n++; const B = Z.Q.bladeLine(q), top = q.rig.head()[2] + 5; if (B && B.A[2] + B.n[2] * B.len > top + 14) clear++; } }); I._d.interact = false; await Z.step(40, () => { const B = Z.Q.bladeLine(q); if (B && B.t > .31 && B.t < .4) down = Math.min(down, B.A[2] + B.n[2] * B.len); });
      if (n < 40 || clear < n || down > .5) bad.push([who, view, a, n, clear, down]);
    } if (Z.errs().length) bad.push([who, Z.errs()[0]]);
  }
  check(!bad.length, 'held up, the blade of light stands well over his head whichever way he faces, all three, and goes into the floor with his', bad.slice(0, 4));
}

// ---------- the live fight ----------
{
  const all = []; for (const [who, seed] of [['wanderer', 1], ['wanderer', 5], ['dan', 2]]) {
    const Z = await game({ depth: 1, keep: true, draw: 0, seed, search: '?character=' + who }), { X, ED } = Z, q = Z.h, now = () => X.game.time; let L = null; X.BUS.on('levelStart', e => { L = e.L; }, 'global'); q.visits = { 2: 146 }; X.game.go('level', { depth: 2 }, { fade: 0 }); await Z.until(() => L, 80); q.hp = q.maxHp; const I = Z.hand(q), F = new Z.E.FlowField(L.map); F.update(L.exit.x, L.exit.y); let t0 = 0, last = 0, w = null, had = 0, pressed = false, n = 0; X.BUS.on('driven', e => { n = e.n; }, 'level');
    // (he runs for the waystone, and at whoever knows of him and is near, the attack held down all the while: as most do)
    await Z.step(1500, i => { const u = X.hands.useOf(q), on = !!u && !!u.thing && u.thing.kind === 'ward'; if (on) { if (!t0) { t0 = now(); w = u.thing; } last = now(); } if (seed !== 5 && t0 && now() - last > .3) return false; if (seed === 5 && t0 && now() - t0 > .6 && !pressed) { pressed = true; had = Z.page.window.__edLight.inRune(w); I._p.interact = true; return; } if (pressed) { I._p.interact = false; if (n) return false; } if (i % 4) return;
      let foe = null, bd = 60; for (const f of ED.foes) if (f.alive) { const d = Math.hypot(f.x - q.x, f.y - q.y); if (d < bd && ((f.ai && f.ai.aware) || d < 45)) { bd = d; foe = f; } } const way = foe ? (bd > 26 ? [(foe.x - q.x) / bd, (foe.y - q.y) / bd] : [0, 0]) : F.dir(q.x, q.y, L.exit.x, L.exit.y); Z.push(q, ...way); if (foe && bd < 34) { I.aimAt = [foe.x, foe.y]; Z.hold(q, 's0'); } else { Z.hold(q, 's0', false); I._p.s0 = false; } });
    all.push(seed === 5 ? ['pressed', had, n] : [who, +(last - t0).toFixed(2)]);
  }
  check(all[0][1] > 1 && all[2][1] > 1, 'on the stage chosen for newcomers, run at with the attack held down, the first offer stands more than a second', all); check(all[1][1] >= 5 && all[1][2] >= 5, 'and a press six tenths of a second after it first shows drives the blade in with the pack in it', all[1]); note(`the first offer: the Wanderer ${all[0][1]} s, Dan ${all[2][1]} s; pressed at .6 s: ${all[1][2]} in it`);
}

// ---------- broken off ----------
{
  const six = G.ring(6, 18); G.put(h, W.x - 12, W.y); await G.step(6); h.inv = 0; let was = 0; await tap(G, h, 'interact', 80, i => { if (i === 60) was = six.filter(bound).length; }); await G.step(90); G.sweep(); G.put(h, W.x - 12, W.y); const five = G.ring(5, 18); await G.step(4); await tap(G, h, 'interact', 70); G.hold(h, 'interact'); await G.step(1); const mid = five.filter(bound).length; h.inv = 0; const foe = five[0];
  G.press(h, 'dodge'); G.push(h, 1, 0); await G.step(6); G.push(h, 0, 0); G.hold(h, 'interact', false); check(was === 6 && mid === 5 && !five.some(bound) && !W.spent && foe.hp === foe.maxHp, 'a roll while the blade is still up lets them all go, the circle as it was', [was, mid, five.filter(bound).length, W.spent]); await G.step(60); G.sweep();
}

{
  const five = G.ring(5, 18); G.put(h, W.x - 12, W.y); h.hp = h.maxHp; await G.step(4); const I = h.bot.input; I._p.interact = I._d.interact = true; await G.step(1); I._p.interact = false; await G.step(70); h.inv = 0; const up = !!h.act && h.act.name === 'HNA_drive', src = five[0]; X.dealDamage(h, { src, amount: h.maxHp * .5, el: 'phys', ang: 0, kb: 60, tags: [], crit: false }); await G.step(16); check(up && !five.some(bound) && !W.spent && h.alive, 'a heavy blow there does the same', [up, five.filter(bound).length, W.spent, h.act && h.act.name]); h.hp = h.maxHp; G.hold(h, 'interact', false); await G.step(120); G.sweep();
  G.ring(5, 18); G.put(h, W.x - 12, W.y); await G.step(4); await tap(G, h); await G.step(14); h.inv = 0; X.dealDamage(h, { src: null, amount: h.maxHp * .5, el: 'phys', ang: 0, kb: 60, tags: [], crit: false }); G.press(h, 'dodge'); G.push(h, 1, 0); let z = h.z, drop = 0; await G.step(60, () => { drop = Math.max(drop, z - h.z); z = h.z; }); G.push(h, 0, 0); check(W.spent > 0 && drop < 3.5, 'in the middle of his leap neither a blow nor a roll does: he comes down with the blade, and never out of the air in one step', [W.spent, drop]); h.hp = h.maxHp; await G.step(60); G.sweep();
}

// ---------- from every side, all three ----------
{
  const bad = []; let n = 0; for (const who of ['wanderer', 'codex', 'dan']) {
    const Z = await visit({ search: '?character=' + who }), q = Z.h, L = Z.L; for (const w of L.mkaWards) for (let k = 0; k < 6; k++) {
      const a = k / 6 * TAU, x = w.x + Math.cos(a) * 15, y = w.y + Math.sin(a) * 15; Z.ED.foes.length = 0; w.spent = 0; if (!Z.X.botWalkable(L, x, y)) continue; Z.foe('husk', w.x - Math.cos(a) * 12, w.y - Math.sin(a) * 12); Z.put(q, x, y, a); await Z.step(3); if (!Z.Q.runeDrive(q, w)) { bad.push([who, 'no']); continue; }
      n++; let far = 0, px = q.x, py = q.y, jump = 0; await Z.step(90, () => { jump = Math.max(jump, Math.hypot(q.x - px, q.y - py)); px = q.x; py = q.y; }); if (!w.spent) bad.push([who, k, 'nothing']); if (q.z || !Z.X.botWalkable(L, q.x, q.y) || Math.hypot(q.x - w.x, q.y - w.y) > 24) bad.push([who, k, 'where', q.x - w.x, q.y - w.y]); if (jump > 3.2) bad.push([who, k, 'leaps', jump]);
    }
    if (Z.errs().length) bad.push([who, Z.errs()[0]]);
  }
  check(n > 60 && !bad.length, 'from every side, in every circle, the three of them come to stand on firm floor by it, and none leaps there in a step', [n, bad.slice(0, 5)]);
}

// ---------- while he keeps striking ----------
{
  G.sweep(); G.ring(5, 17); G.put(h, W.x - 12, W.y); await G.step(10); G.hold(h, 's0'); let seen = 0, blows = 0; X.BUS.on('strike', () => blows++, 'level'); await G.step(200, () => { if ((X.hands.useOf(h) || {}).thing === W) seen++; }); h.bot.input._p.interact = true; h.bot.input._d.interact = false; await G.step(2); const took = !!h.act && h.act.name === 'HNA_drive'; G.hold(h, 's0', false);
  check(blows > 1 && seen > 180 && took, 'he who keeps striking is offered it all the while, and a press in the midst of a swing takes it', [blows, seen, took]);
  const Z = await visit({ search: '?character=codex' }), q = Z.h; Z.ring(5, 17); Z.put(q, Z.W.x - 12, Z.W.y); await Z.step(10); let on = 0, casts = 0; await Z.step(200, () => { Z.hold(q, 's0'); q.ember = q.maxEmber; if (q.act && q.act.skill) casts++; if ((Z.X.hands.useOf(q) || {}).thing === Z.W) on++; }); q.bot.input._p.interact = true; await Z.step(2);
  check(casts > 60 && on > 180 && !!q.act && q.act.name === 'HNA_drive', 'and Codex, whose blows are casts', [casts, on, q.act && q.act.name]);
}

// ---------- a show's autopilot, and a plain one ----------
{
  for (const show of [true, false, null]) { const Z = await visit({ search: show !== false ? '?show' : '' }), q = Z.h, w = Z.W, all = []; if (show === null) { for (const o of Z.L.mkaWards) o.use = null; Z.L.HND.uses.length = 0; } Z.X.BUS.on('driven', e => all.push(e.n), 'global'); const spot = [0, 1, 2, 3, 4, 5, 6, 7].map(k => [w.x + Math.cos(k * .785) * 78, w.y + Math.sin(k * .785) * 78]).find(([x, y]) => Z.X.botWalkable(Z.L, x, y) && Z.L.map.los(x, y, w.x, w.y)); Z.ED.foes.length = 0; Z.put(q, spot[0], spot[1]);
    for (let k = 0; k < 6; k++) { const m = Z.X.spawnMonster('husk', spot[0] + (spot[0] - w.x) * .3 + (k - 2.5) * 5, spot[1] + (spot[1] - w.y) * .3 + (k % 2) * 6, { instant: true }); m.ai.aware = true; m.hp = m.maxHp = 9999; } q.bot = null; Z.X.bot(true); await Z.step(700, () => { q.hp = q.maxHp; return !all.length; }); if (show === null) { check(!all.length && !q.bot.HNA_luring, 'nor does a show\'s where the circles have no use, as in a staged clip', [all, q.bot.HNA_luring]); continue; }
    check(show ? all[0] >= 3 : !all.length, show ? 'a show\'s autopilot with a crowd on its heels makes for the circle, and drives the blade in once they are there' : 'a plain one does not', all); }
}

// ---------- not without the moves ----------
{ const Z = await visit({ search: '?moves=off' }); Z.ring(5, 17); Z.put(Z.h, Z.W.x - 12, Z.W.y); await Z.step(10); check(!Z.X.hands.uses().length && !Z.X.hands.useOf(Z.h), 'with the moves off there is none of it'); }
done();
