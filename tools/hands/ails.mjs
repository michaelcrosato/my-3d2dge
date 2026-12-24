// What ails a body, seen on it, and what it does (src/emberdeep/30-foe-ails.js, 24e-hero-ails.js): every status says its word on every kind of body and is gone from it with the status; the last third tells that it is
// about to be free; a wind-up is never hidden, and no hero's shot leaves from anywhere else for what ails him; a foe that flies comes down; the numbers of each status are as they were. What is drawn beside a body is on it, whatever it
// is and however large (every boss, every beast). Then the rules, each with its knob: out of the ice, off a shield (held, and clicked at any pace with the stick held at it: every click is a blow), a guard thrown open, lightning between the
// wet, a boss's roar. Less motion: no flicker. A great crowd costs no more poses than one that is well.
import { game, check, note, near, done } from './lib.mjs';

const A = G => G.page.window.__edAil, W = G => G.page.window.__edFoe, hall = async o => { const g = await game(Object.assign({ at: 'proving' }, o)); g.X.PROVE.wave = 0; g.X.PROVE.next = 1e9; g.clear(); return g; }, G = await hall(), { X, ED, E } = G, h = G.h, [x, y] = G.open(7), give = (m, id, t, o = {}) => (m.st[id] = Object.assign({ t, p: 0 }, o)), says = m => W(G).foeWears(m);
const away = () => G.put(h, x - 60, y - 30, 0), fresh = (id = 'husk', dx = 0, dy = 0, o) => { G.clear(); away(); return G.foe(id, x + dx, y + dy, o); };

console.log('1. every status on a person\'s body');
{
  const WORD = { stun: 'dizzy', fear: 'afraid', burn: 'burning', poison: 'sick', chill: 'cold' }, POSE = { bleed: 'ailSore', curse: 'ailBowed' }, bad = [];
  for (const [id, w] of Object.entries(WORD)) { const m = fresh(); await G.step(10); give(m, id, 1, { n: 3 }); await G.step(12); const s = says(m); if (!s[w]) bad.push([id, 'says nothing']); delete m.st[id]; await G.step(8); if (says(m)[w]) bad.push([id, 'says it still']); }
  for (const [id, p] of Object.entries(POSE)) { const m = fresh(); await G.step(10); give(m, id, 1); await G.step(12); if (says(m).pose !== p) bad.push([id, says(m).pose]); delete m.st[id]; await G.step(8); if (says(m).pose === p) bad.push([id, 'keeps it']); }
  check(!bad.length, 'stunned, afraid, burning, poisoned, chilled, bleeding, cursed: each its own word, and gone with it', bad);
  const m = fresh(); await G.step(10); give(m, 'shock', 3); await G.step(6); const at = !!says(m).shocked; let on = 0, gap = 0, since = 0; await G.step(330, () => { if (says(m).shocked) { on++; since = 0; } else gap = Math.max(gap, ++since); }); check(at && on > 30 && on < 110 && gap < 72, 'lightning flings it out as it strikes, and jerks it once in every half second after: without its colour too it is seen', [at, on, gap / 120]);
  const q = fresh(); await G.step(10); const J0 = JSON.stringify(q.rig.J); give(q, 'chill', 9, { n: 1 }); await G.step(20); const k1 = says(q).skinK; q.st.chill.n = 4; await G.step(20); const k4 = says(q).skinK; check(says(q).skin === 'ice' && k1 > .1 && k1 < .4 && k4 > .6 && k4 < 1 && JSON.stringify(q.rig.J) !== J0, 'the ice stands as high up it as the chill has stacks, and never all over it', [k1, k4]);
}
console.log('2. how much is left of it');
{
  const m = fresh(); await G.step(10); give(m, 'stun', 1.2); const D = []; await G.step(143, i => { if (i % 12 === 0) D.push(says(m).dizzy); }); check(D[0] > .9 && D.every((v, i) => !i || v < D[i - 1]) && D[D.length - 1] < .15, 'a stun says how much of it is left, and falls to nothing', D.map(v => +v.toFixed(2)));
  await G.step(6); check(!says(m).dizzy && !m.st.stun, 'then it is over');
  m.stunT = 0; await G.step(60); m.stunT = .9; await G.step(6); const s0 = says(m); await G.step(40); const s1 = says(m); check(s0.hurt && !s0.dizzy && !s1.hurt && s1.dizzy > .3, 'a long stagger is a flinch first, and reeling after', [s0.hurt, s0.dizzy, s1.hurt, s1.dizzy]);
  m.stunT = 0; await G.step(60); m.stunT = .3; await G.step(4); let reels = false; await G.step(40, () => { if (says(m).dizzy) reels = true; }); check(!reels, 'and a short one is a flinch and no more');
}
console.log('3. in the ice');
{
  const m = fresh(); await G.step(37); give(m, 'freeze', 1.2); await G.step(3); const J = JSON.stringify(m.rig.J), dead = []; await G.step(80, i => { if (JSON.stringify(m.rig.J) !== J) dead.push(i); }); check(!dead.length, 'it stands as it was caught, to the bit', dead.slice(0, 3));
  let stirs = 0; await G.step(56, () => { if (JSON.stringify(m.rig.J) !== J) stirs++; }); check(stirs > 20 && m.st.freeze, 'in the last of it it trembles', stirs); let burst = false; await G.step(30, () => { if ((m.rig.events || []).some(e => e.name === 'breakOut' && e.beat === 'burst')) burst = true; }); check(!m.st.freeze && burst, 'and it bursts out of it');
  const q = fresh(); q.maxHp = q.hp = 1e6; await G.step(37); give(q, 'freeze', 2); await G.step(20); const K = JSON.stringify(q.rig.J); X.dealDamage(q, { src: h, amount: 1, el: 'phys', kb: 0, ang: 0, tags: ['melee'] }); let rocks = false; await G.step(14, () => { if (JSON.stringify(q.rig.J) !== K) rocks = true; }); check(rocks && q.st.freeze, 'a blow rocks it on its feet');
}
console.log('4. a wind-up is seen as ever');
{
  const m = fresh('husk', 0, 0), far = []; const spec = m.arch.attacks[0].spec; const shape = async st => { const q = fresh(); q.facing = 1; await G.step(20); for (const id of st) give(q, id, 9, { n: 4 }); await G.step(30); q.atk = new E.Attack(spec); q.atk.start(); const out = []; for (let i = 0; i < 200 && q.atk.busy; i++) { q.atk.update(1 / 120); q.facing = 1; await G.step(1); if (q.atk.phase === 'active') out.push(q.rig.hand('R').map((v, k) => v - [q.x, q.y, q.z][k])); } return out; };
  const well = await shape([]); for (const id of ['burn', 'poison', 'bleed', 'curse', 'shock']) { const ill = await shape([id]); far.push([id, Math.max(...well.map((p, i) => (ill[i] ? Math.hypot(...p.map((v, k) => v - ill[i][k])) : 99)))]); }
  check(well.length > 4 && far.every(([, d]) => d < .5), 'burning, poisoned, bleeding, cursed or shocked, its claw goes where it goes when it is well', far.map(([a, d]) => a + ' ' + d.toFixed(2))); void m;
}
console.log('5. where it can run no further it cowers');
{
  const L = G.L, spot = G.find((px, py) => X.botWalkable(L, px, py) && X.botWalkable(L, px - 16, py - 16) && X.botWalkable(L, px - 32, py - 32) && L.map.solidAt(px + 14, py) && L.map.solidAt(px, py + 14)); const m = fresh(); G.put(h, spot[0] - 34, spot[1] - 34, 0); G.put(m, spot[0] - 18, spot[1] - 18, 0); A(G).fear(m, 3, h); await G.step(12); const runs = says(m); await G.step(150); const s = says(m); check(runs.afraid > .5 && Math.hypot(runs.vx, runs.vy) > 5 && s.afraid > 0 && s.vx === 0 && s.vy === 0, 'afraid it runs, and in a corner it stands and cowers', [runs.vx, s.vx, s.afraid]);
}
console.log('6. the beasts, each in its own way');
{
  const S = {}; for (const id of ['slime', 'bat', 'crawler', 'imp', 'eye', 'wisp', 'burrower']) { const m = fresh(id, 0, 0, id === 'bat' ? { roost: false } : {}); if (m.arch.flies) m.z = 14; if (id === 'burrower') { m.hz = 14; m.ai.state = 'up'; m.ai.t = 9; m.untargetable = false; } await G.step(12); give(m, 'stun', 2); await G.step(70); S[id] = Object.assign({ z: m.z }, says(m)); S[id].body = m.body && m.body.rig; S[id].wisp = m.wisp; }
  check(S.slime.flat > .3 && S.slime.eyes === 'dizzy' && S.imp.lean && S.imp.eyes === 'dizzy', 'a slime runs flat, an imp rolls its head', [S.slime.flat, S.imp.lean]); check(S.crawler.over === 1 && S.crawler.kick > .5 && S.crawler.body.W.over > .9, 'a spider lies on its back, its legs going', [S.crawler.over, S.crawler.kick]); check(S.bat.z === 0 && S.bat.out > .5 && S.bat.roll > 3, 'a bat is on the floor, on its back, its wings spread', [S.bat.z, S.bat.out, S.bat.roll]);
  check(S.eye.z < 1 && S.eye.dizzy === 1 && S.eye.body.lift > 3, 'an eye rolls about on the floor, not half in it', [S.eye.z, S.eye.body.lift]); check(S.wisp.dim > .3 && S.wisp.wisp.dim > .3, 'a wisp burns low', S.wisp.dim); check(!!S.burrower.lay && S.burrower.body.seg[0].z < 5, 'a worm hangs over the rim of its hole, its head on the floor', S.burrower.body.seg[0].z);
  for (const id of ['bat', 'wisp']) { const m = G.clear() || G.foe(id, x, y, Object.assign({ mind: true }, id === 'bat' ? { roost: false } : {})); G.put(h, x - 200, y, 0); m.ai.aware = false; await G.step(200); const z0 = m.z; give(m, 'freeze', 1.2); const Z = []; await G.step(140, () => Z.push(m.z)); const low = Math.min(...Z), leap = []; let was = m.z; await G.step(160, () => { leap.push(Math.abs(m.z - was)); was = m.z; }); check(z0 > 10 && low < 6 && m.z > 10 && Math.max(...leap) < 1.2, `a ${id} in the ice comes down out of the air, and climbs back in no jump`, [z0, low, m.z, Math.max(...leap)]); }
  const m = G.clear() || G.foe('slime', x, y, { mind: true }); G.put(h, x - 70, y, 0); const up = await G.until(() => m.z > 6, 900); give(m, 'freeze', 1.2); await G.step(70); check(up >= 0 && m.z === 0 && m.ai.state === 'idle', 'and a slime frozen in the middle of its hop does not hang there', [up, m.z, m.ai.state]);
}
console.log('   and what is drawn beside it is on it, whatever body it is');
{
  // (AIL_frame's points against where the body is drawn: its own actor's place and the box of its parts, by the rig's numbers)
  const R = X.game.r || X.game.renderer, off = [], small = [], Fr = A(G).frame, view = X.game.view; const px = p => R.w(p[0], p[1], p[2]);
  const spans = m => { const b = m.body && m.body.rig, z = m.z || 0; if (m.build === 'worm') { const L = b.seg.filter(q => q.z > -q.r * .3); return L.length ? { pts: L.map(q => px([q.x, q.y, q.z])), r: L[0].r * view.scale * 1.6 } : null; } if (m.build === 'crawler') return { pts: [[b.x, b.y, b.bz]].map(px), r: 13 * b.o.size * view.scale }; if (m.build === 'eye') return { pts: [px([b.x, b.y, b.z])], r: b.o.R * b.o.size * view.scale * 1.7 }; const H = m.rig ? 0 : (m.head || 14) * (m.boss ? 1 : m.scale || 1); return { pts: [px([m.x, m.y, z + H / 2])], r: Math.max(H, 9) * view.scale * 1.1 }; };
  const look = async (m, id) => { await G.step(20); const F = Fr(m, R), S = spans(m); if (!F) { if (S && !(m.build === 'worm')) off.push([id, 'none']); return; } if (m.rig) { const h = px(m.rig.head()), q = F.at('head'); if (Math.hypot(q[0] - h[0], q[1] - h[1]) > 30) off.push([id, 'head', q, h]); return; } for (const [j, h] of [[0, .1], [-.9, .4], [.9, .4], [0, .95]]) { const q = F.at(j, h), d = Math.min(...S.pts.map(p => Math.hypot(p[0] - q[0], p[1] - q[1]))); if (!(d < S.r)) off.push([id, j, h, Math.round(d), Math.round(S.r)]); } if (!(F.u >= 1 && F.u < 3.2)) small.push([id, F.u]); };
  for (const id of ['slime', 'imp', 'bat', 'wisp', 'crawler', 'webspinner', 'broodling', 'burrower', 'eye', 'bloater', 'mireslime']) { G.clear(); away(); const m = G.foe(id, x, y, id === 'bat' ? { roost: false } : {}); await look(m, id); G.clear(); const big = G.foe(id, x, y, Object.assign({ scale: 1.32 }, id === 'bat' ? { roost: false } : {})); await look(big, id + ', a giant'); }
  for (const id of Object.keys(X.REG.bosses)) { G.clear(); away(); const m = X.spawnBoss(id, x, y); if (!m) continue; m.dormant = false; m.introT = 0; if (m.hz !== undefined) m.hz = 40; await look(m, id); m.alive = false; } G.clear(); ED.boss = null;
  check(!off.length, 'slime, bat, wisp, spider, worm, eye, a giant of each and every boss: its fire, its lightning and its wound are on it', off.slice(0, 5)); check(!small.length, 'and of its size, never a bar across the screen', small);
}
console.log('7. what has hold of its body has it');
{
  const m = fresh(); for (const id of ['stun', 'burn', 'chill']) give(m, id, 9, { n: 3 }); await G.step(20); const F = W(G); F.foeAct(m, { name: 'floored', dur: 2, rig: { lie: 'back' }, len: 2, c: 0 }); await G.step(20); const s = says(m); check(m.act && s.down > 0 && !s.dizzy && !s.burning && !s.cold, 'laid flat it lies, whatever ails it', [s.down, s.dizzy, s.burning, s.cold]);
  const q = fresh('husk', 14, 0); G.put(h, x, y, 0); q.hp = 1; q.maxHp = 100; for (const id of ['stun', 'burn', 'chill']) give(q, id, 9, { n: 3 }); q.st.burn.p = 0; await G.step(12); W(G).exeStart(h, q, 'finish'); const on = await G.until(() => q.act && q.act.name === 'finished', 60), t = says(q); check(on >= 0 && !t.dizzy && !t.burning && !t.cold && !t.pose, 'an execution has a stunned, burning, chilled one as any other', [on, h.act && h.act.name, t.dizzy, t.burning, t.cold, t.pose]); await G.until(() => !h.act, 400);
}
console.log('8. less motion: no flicker');
{
  X.game.reduceMotion = true; const m = fresh(); await G.step(10); give(m, 'shock', 3); let turns = 0, was = false, most = 0, J = null; await G.step(340, i => { const on = !!says(m).shocked; if (on !== was) { turns++; was = on; } if (i > 5 && i < 20 && m.rig.J.handR) { if (J) most = Math.max(most, Math.hypot(...m.rig.J.handR.map((v, k) => v - J[k]))); J = m.rig.J.handR.slice(); } });
  check(turns <= 2, 'shocked, it is flung out once, and stands still after', turns); note('the most its hand goes in a step of it: ' + most.toFixed(2)); X.game.reduceMotion = false;
}
console.log('9. a great crowd');
{
  G.clear(); away(); const N = []; for (let i = 0; i < 150; i++) { const a = i * 2.4, r = 20 + Math.sqrt(i) * 14; const m = G.foe('husk', x + Math.cos(a) * r, y + Math.sin(a) * r); if (m) N.push(m); } X.OPT.lod = false; let n = 0; for (const m of N) { const u = m.rig.update.bind(m.rig); m.rig.update = (dt, s) => { n++; u(dt, s); }; }
  const count = async () => { await G.step(40); n = 0; await G.step(60); return n / 60; }; const well = await count(); for (const [i, m] of N.entries()) give(m, ['burn', 'poison', 'stun', 'curse', 'bleed'][i % 5], 99, { n: 3 }); const ill = await count(); for (const m of N) { m.st = {}; give(m, 'freeze', 99); } const ice = await count(); X.OPT.lod = true;
  check(ill < well * .5 && ice < 2, 'a hundred and fifty that ail are posed less than half as often as if they were well, and statues not at all', [well, ill, ice]);
}

console.log('10. out of the ice');
const frees = async (g, q, how, n = 0) => { q.st = {}; q.act = null; q.dodgeT = 0; q.inv = 0; g.push(q, 0, 0); await g.step(4); if (how === 'held') g.push(q, 1, 0); q.st.freeze = { t: .6 }; let on = 1; const k = await g.until(() => { if (how === 'shaken' && ++n % 9 === 0) { on = -on; g.push(q, on, 0); } if (how === 'pressed') q.bot.input._p.dodge = ++n % 9 === 0; return !q.st.freeze; }, 200); g.push(q, 0, 0); q.bot.input._p.dodge = false; return k / 120; };
{
  const D = {}; for (const how of ['still', 'held', 'shaken', 'pressed']) D[how] = await frees(G, h, how); check(near(D.still, .6, .03) && near(D.held, .6, .03) && D.shaken < .4 && D.pressed < .4, 'waiting takes what it took; from side to side he is out in half of it, and so by pressing', D);
  X.TUNE.iceShake = 0; const off = await frees(G, h, 'shaken'); X.TUNE.iceShake = X.TUNE_KNOBS.find(k => k.id === 'iceShake').def; check(near(off, .6, .03), 'its knob at 0: he waits it out', off);
  G.push(h, 1, 0); await G.step(20); G.push(h, 0, 0); h.st.freeze = { t: .6 }; await G.step(4); const s = h.rigState, f0 = s.facing; G.push(h, -1, 0); await G.step(4); check(s.frozen > .5 && s.skin === 'ice' && h.rigState.facing === f0, 'he stands in it as he was caught, and looks where he looked', [s.frozen, s.skin, f0, h.rigState.facing]); G.push(h, 0, 0); h.st = {}; await G.step(60);
}
console.log('11. a blade off a shield; a guard thrown open');
{
  G.clear(); G.put(h, x, y, 0); const m = G.foe('bulwark', x + 20, y, { hp: 1e6 }), heard = []; m.facing = Math.PI; m.rigState = { pose: 'block' }; G.hear('guardBroken', e => heard.push(e.m === m && e.by === h)); let recoil = 0, broke = -1, words = 0; const add = X.game.particles.add.bind(X.game.particles); X.game.particles.add = o => { if (o.kind === 'text' && /GUARD/.test(o.text)) words++; return add(o); }; h.crit = 0;
  G.hold(h, 's0'); G.push(h, 1, 0); await G.step(260, i => { m.facing = Math.PI; if (h.rigState.recoil > 0) recoil++; if (broke < 0 && m.openK > 0) broke = i; }); G.hold(h, 's0', false); G.push(h, 0, 0);
  check(recoil > 10, 'each cut on the shield is thrown back', recoil); check(broke > 0 && broke < 260, 'the chain goes on, and its last blow breaks the guard', broke / 120); check(heard.length > 0 && heard.every(Boolean), 'told, with who did it', heard); const first = words;
  await G.step(200); m.MON_brokeT = 0; m.stunT = 0; m.openK = 0; G.put(h, x, y, 0); G.put(m, x + 20, y, Math.PI); m.rigState = { pose: 'block' }; X.dealDamage(m, { src: h, amount: 1, el: 'phys', kb: 260, ang: 0, tags: ['melee'] }); await G.step(20); const s = says(m); check(m.openK > .5 && s.thrownOpen > .5 && !s.dizzy, 'its arms are flung wide for as long as it stands open', [m.openK, s.thrownOpen]); check(first === 1 && words === 1, 'GUARD BROKEN is said the first time, and never again', [first, words]);
  await G.step(130); check(!(m.openK > 0) && !says(m).thrownOpen, 'and it is up again'); X.game.particles.add = add;
  X.TUNE.bladeRecoil = 0; m.MON_brokeT = 0; m.stunT = 0; m.SHD_broke = 0; m.SHD_off = false; /* (its guard broken twice, its shield is off its arm: 31a-taken-shield.js) */ G.put(h, x, y, 0); G.put(m, x + 20, y, Math.PI); m.rigState = { pose: 'block' }; let none = 0, was = -1; G.hold(h, 's0'); G.push(h, 1, 0); await G.step(260, i => { m.facing = Math.PI; if (h.rigState.recoil > 0) none++; if (was < 0 && m.openK > 0) was = i; }); G.hold(h, 's0', false); G.push(h, 0, 0); X.TUNE.bladeRecoil = X.TUNE_KNOBS.find(k => k.id === 'bladeRecoil').def; check(none === 0 && was > 0 && broke - was < 40, 'its knob at 0: none; and with it he is through the guard no more than a third of a second later', [none, broke / 120, was / 120]); await G.step(80);
}
{
  // clicked, as most play: a press of one step, so many a second, the stick held at it all the while. Each is a blow, as long as the chain can go so fast, and none is lost to his arm on its way back
  const at = async (q, rate, way, secs = 3) => {
    const g = q.g, u = g.h; g.clear(); if (u.act) u.act = null; u.combos = {}; u.slotQ = null; u.crit = 0; g.put(u, q.x, q.y, 0); await g.step(60); const m = g.foe('bulwark', q.x + 20, q.y, { hp: 1e6 }); let blows = 0, clicks = 0, broke = -1, next = 0; g.hear('hit', e => { if (e.tgt === m && e.src === u) blows++; }); g.push(u, way, 0);
    await g.step(Math.round(120 * secs), i => { u.bot.input._p.s0 = false; if (i >= next) { u.bot.input._p.s0 = true; clicks++; next += 120 / rate; } m.facing = Math.PI; if (m.MON_brokeT > 0) { m.MON_brokeT -= 1 / 120; if (broke < 0) broke = i / 120; } m.rigState = m.stunT > 0 || m.MON_brokeT > 0 ? null : { pose: 'block' }; if (Math.hypot(m.x - u.x, m.y - u.y) > 24) g.put(m, u.x + 20, u.y); }); u.bot.input._p.s0 = false; g.push(u, 0, 0); await g.step(60); return { blows, clicks, broke };
  };
  const him = { g: G, x, y }, D = await hall({ search: '?character=dan' }), dan = { g: D, x: D.open(7)[0], y: D.open(7)[1] }, bad = [], seen = [];
  for (const [q, n] of [[him, 'the Wanderer'], [dan, 'Dan']]) for (const rate of [2, 3, 5, 8]) { const r = await at(q, rate, 1), most = Math.min(r.clicks, 3 * 3.1); seen.push(`${n} ${rate}: ${r.blows} of ${r.clicks}, ${r.broke.toFixed(2)}`); if (r.blows < most - 1.5 || !(r.broke > 0 && r.broke < (rate === 2 ? 1.3 : 1))) bad.push([n, rate, r]); }
  check(!bad.length, 'clicked 2, 3, 5 or 8 times a second with the stick held at it, every click is a blow, and the third breaks the guard', bad.length ? bad : seen); note(seen.join('; '));
  const still = []; for (const [q, n] of [[him, 'the Wanderer'], [dan, 'Dan']]) for (const way of [0, 1]) { const r = await at(q, 5, way, 1.6); if (!(r.broke > 0 && r.broke < 1.1)) still.push([n, way, r]); } check(!still.length, 'and so it does with the stick let go: the last blow of a chain is a heavy one, however it goes', still);
  // what a guest's own copy works out: a shield that cannot take the blow throws none back
  { G.clear(); G.put(h, x, y, 0); const m = G.foe('bulwark', x + 20, y, { hp: 1e6 }), hit = { src: h, kb: 40, ang: 0, tags: ['melee'] }, R = G.page.window.__edAil.rebounds, set = () => { m.facing = Math.PI; m.rigState = { pose: 'block' }; m.stunT = 0; m.st = {}; m.openK = 0; m.MON_brokeT = 0; m.atk = null; }; set(); const up = R(m, hit), off = [() => { m.st.stun = { t: 2, p: 0, n: 1 }; }, () => { m.st.freeze = { t: 2, p: 0, n: 1 }; }, () => { m.stunT = 1; }, () => { m.openK = .8; }].map(f => { set(); f(); return R(m, hit); }); check(up && off.every(q => !q), 'a raised shield throws a blade back, on every copy; stunned, in the ice or flung open it does not', [up, off]); }
  // what ends the swing ends the recoil: a roll out of it, and the next press is a blow
  G.clear(); h.combos = {}; h.dodges = 3; G.put(h, x, y, 0); await G.step(60); const m = G.foe('bulwark', x + 20, y, { hp: 1e6 }); m.facing = Math.PI; m.rigState = { pose: 'block' }; G.press(h, 's0'); const back = await G.until(() => { m.facing = Math.PI; m.rigState = { pose: 'block' }; return h.rigState.recoil > 0; }, 60); h.bot.input._p.s0 = false; const pace = (G.push(h, 0, 1), await G.step(12), Math.hypot(h.vx, h.vy)); G.press(h, 'dodge'); await G.step(4); h.bot.input._p.dodge = false; const rolls = h.dodgeT > 0; await G.until(() => !(h.dodgeT > 0) && !h.act, 200); G.push(h, 0, 0); G.press(h, 's0'); const on = await G.until(() => h.act && h.act.rig.attack, 8); h.bot.input._p.s0 = false; check(back > 0 && pace > 40 && rolls && on >= 0, 'his arm on its way back he walks at his own pace; a roll has him out of it, and nothing of it is left for his next blow', [back, pace, rolls, on]); await G.step(80);
}
console.log('12. lightning between the wet');
{
  const row = async (wet, n = 4) => { G.clear(); away(); const L = Array.from({ length: n }, (_, i) => G.foe('husk', x + i * 30, y)); await G.step(4); for (const m of L) A(G).bag(m).wet = wet ? 4 : 0; const hp = L.map(m => m.hp); X.dealDamage(L[0], { src: h, amount: 100, el: 'storm', kb: 0, var: 0, crit: false, statusChance: 0, tags: [] }); await G.step(60); return [L.map((m, i) => Math.round(hp[i] - m.hp)), L.map(m => !!m.st.shock)]; };
  const [dry] = await row(false), [wet, shock] = await row(true); check(dry[0] > 90 && dry.slice(1).every(d => d === 0), 'dry, it strikes the one it strikes', dry); check(wet[1] > 40 && wet[2] > 15 && wet[3] > 5 && wet[1] > wet[2] && wet[2] > wet[3] && shock.every(Boolean), 'wet, it leaps on from one to the next, half as strong each time, and shocks them all', [wet, shock]);
  X.TUNE.wetLeap = 0; const [off] = await row(true); X.TUNE.wetLeap = X.TUNE_KNOBS.find(k => k.id === 'wetLeap').def; check(off.slice(1).every(d => d === 0), 'its knob at 0: it does not', off);
  const q = fresh(); A(G).bag(q).wet = 6; const s = says(q); let shook = -1; await G.step(700, i => { if (!(A(G).ailWet(q) > 0)) { shook = i; return false; } }); check(s.wet > .9 && shook > 0 && shook < 420, 'one that stands about shakes itself dry before its time', [s.wet, shook / 120]);
}
console.log('13. a boss\'s roar');
{
  const roar = async f => { G.clear(); G.put(h, x, y, 0); h.st = {}; h.dodges = 3; A(G).bag(h).deaf = 0; await G.step(6); const b = G.foe('husk', x + 60, y); if (f) await f(); A(G).roar(b); await G.step(3); return A(G).bag(h).deaf > 0; };
  const walks = async () => { G.push(h, -1, 0); await G.step(20); const x0 = h.x; await G.step(40); G.push(h, 0, 0); return x0 - h.x; }, pace = (G.put(h, x, y, 0), await walks()), stood = await roar(), s = h.rigState, slow = await walks(); check(stood && s.deafened === 1, 'whoever stands near holds his ears', [stood, s.deafened]); check(near(slow / pace, .6, .03), 'and is slower on his feet, by the same all the while', [pace, slow]);
  G.push(h, -1, 0); G.press(h, 'dodge'); await G.step(8); const freed = !(A(G).bag(h).deaf > 0) && h.dodgeT > 0; h.bot.input._p.dodge = false; G.push(h, 0, 0); check(freed, 'a roll has him out of it at once'); await G.step(80);
  const rolled = await roar(async () => { G.push(h, -1, 0); G.press(h, 'dodge'); await G.step(4); h.bot.input._p.dodge = false; G.push(h, 0, 0); }); check(!rolled, 'who rolls through it is spared'); await G.step(80); G.clear(); G.put(h, x, y, 0); await G.step(6); A(G).roar({ x: x + 200, y, r: 6 }); await G.step(2); check(!(A(G).bag(h).deaf > 0), 'and who stands far off');
  const au = X.game.audio, loud = au.sfxVolume; await roar(); await G.step(20); const dull = au.sfxVolume; h.inv = 0; X.dealDamage(h, { src: null, amount: 1e6, el: 'phys', tags: [] }); await G.step(420); check(dull < loud * .8 && !h.alive && near(au.sfxVolume, loud, .01), 'slain while deaf, the world is loud again as he lies there', [loud, dull, au.sfxVolume]); X.reviveHero(h); X.UI.closeAll(); G.hand(h); await G.step(30);
}
console.log('14. no shot leaves from anywhere else');
{
  const Q = await hall({ heroes: 3 }), bad = [], off = [], [px, py] = Q.open(7), ILL = ['burn', 'poison', 'bleed', 'curse', 'chill', 'shock', 'slow', 'wet'], [wan, cdx, dan] = Q.hs; let shots = 0, blows = 0; for (const q of Q.hs) q.level = 30;
  // (press key of hero q with those statuses on him: where each of his bolts left from, and where his hand was through the blow, by how far the blow was)
  const does = async (q, key, st) => {
    Q.clear(); for (const o of Q.hs) Q.put(o, o === q ? px : px - 90, o === q ? py : py - 60 + 30 * Q.hs.indexOf(o), .4); q.st = {}; q.cds = {}; q.combos = {}; Object.assign(A(Q).bag(q), { wet: 0, deaf: 0, cough: -9, silk: -9, z: -9 }); await Q.step(60);
    for (const id of st) { if (id === 'wet') A(Q).bag(q).wet = 6; else q.st[id] = { t: 9, p: 0, n: 4 }; } await Q.step(40); q.ember = q.maxEmber; q.aim = q.facing = .4; q.bot.input.aimAt = [q.x + Math.cos(.4) * 80, q.y + Math.sin(.4) * 80]; const bolts = [], hand = [], seen = new Set(); Q.press(q, key);
    await Q.step(90, () => { const a = q.act && q.act.rig && q.act.rig.attack; if (a && a.phase === 'active') hand.push([a.u, ...q.rig.hand('R').map((v, k) => v - [q.x, q.y, q.z][k])]); for (const f of Q.ED.fx) if (f.kind === 'bolt' && f.src === q && !seen.has(f)) { seen.add(f); bolts.push([f.x - f.vx * f.t - q.x, f.y - f.vy * f.t - q.y, f.z]); } }); q.bot.input._p[key] = false; return { bolts, hand };
  };
  for (const [q, key] of [[wan, 's1'], [cdx, 's0'], [cdx, 's2']]) { const well = (await does(q, key, [])).bolts; shots += well.length ? 1 : 0; for (const id of ILL) { const ill = (await does(q, key, [id])).bolts; if (ill.length !== well.length || ill.some((p, i) => Math.hypot(...p.map((v, k) => v - well[i][k])) > 1.1)) bad.push([q.character, key, id, well[0], ill[0]]); } }   // (a unit: slowed in silk his cast takes longer, and Codex's quill has always left .99 from there)
  for (const q of [wan, dan]) { const well = (await does(q, 's0', [])).hand; blows += well.length > 4 ? 1 : 0; for (const id of ILL) { const ill = (await does(q, 's0', [id])).hand, far = Math.max(...ill.map(p => { const n = well.reduce((m, w) => (Math.abs(w[0] - p[0]) < Math.abs(m[0] - p[0]) ? w : m)); return Math.hypot(p[1] - n[1], p[2] - n[2], p[3] - n[3]); })); if (!ill.length || far > (q === dan ? 6 : 3)) off.push([q.character, id, far]); } }
  check(shots === 3 && !bad.length, 'the Wanderer\'s ember, Codex\'s quill and his fan of pages leave from where they would, whatever ails them', [shots, ...bad.slice(0, 4)]); check(blows === 2 && !off.length, 'and a blade, the Wanderer\'s or Dan\'s, goes the way it would (Dan straightens up into it)', [blows, ...off.slice(0, 6)]);
}
console.log('15. with the moves off');
{
  const O = await hall({ search: '?moves=off' }), [ox, oy] = O.open(5), m = O.foe('husk', ox, oy); for (const id of ['stun', 'burn', 'chill', 'curse', 'shock']) m.st[id] = { t: 3, p: 0, n: 3 }; await O.step(20); const s = W(O).foeWears(m); check(!s.dizzy && !s.burning && !s.cold && !s.pose && !s.shocked && !m.AIL, 'nothing of it: a status is a tint and some sparks', [s.dizzy, s.burning, !!m.AIL]);
}
done();
