// A foe in somebody's hands (src/emberdeep/30-foe-acts.js, part 3): it is where his hands are in every frame, whichever of the
// three heroes he is and however he turns, low before him or high across him; what it was about is over; its statuses go on and
// it may die there, and he is told; it is let go by itself once he has it no more, falls from a height, stands on the floor, and
// is never left in a wall or over a pit he did not mean; who may not be had, and why. Two at once in one action's hands, and one
// that clings to him by itself. A frozen one goes up stiff and lies across him. A carry that ends in a finisher leaves it that.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 6 }), { X, ED } = G, F = G.page.window.__edFoe, [x, y] = G.open(4), h = G.h;
for (const character of ['codex', 'dan']) G.hand(X.party.add({ character }));   // (each of the three)
/** a hero's action that has foe m in hand; u: how high (the test's); it ends as on goes false */
const carry = (q, m, o = {}) => (q.act = Object.assign({ name: 't_carry', t: 0, holds: m, on: true, moveK: 1, cancel: false, update(dt) { this.t += dt; const u = m.act ? m.act.u : 0; this.rig = { hold: [6 - 6 * u, 14 + 22 * u, 5, 8] }; return this.on; } }, o));
const seize = (q, m, o) => { carry(q, m); return F.holdFoe(m, q, o); }, away = () => G.hs.forEach((q, k) => { q.act = null; G.put(q, x - 40, y - 24 + k * 24, 0); });

for (const q of G.hs) {
  G.clear(); away(); G.put(q, x, y, 0); const m = G.foe('husk', x + 14, y), a = seize(q, m); if (!check(a && m.act === a, `${q.character} takes hold of a husk`, F.holdNot(m, q))) continue;
  let lag = 0, off = 0, up = 0; await G.step(150, i => { G.push(q, Math.cos(i / 25), Math.sin(i / 25)); if (i < 3) return; const H = ['L', 'R'].map(s => q.rig.hand(s)), P = F.REG.acts.held.at(m, q, a), c = Math.cos(q.facing), s = Math.sin(q.facing); lag = Math.max(lag, Math.hypot(m.x - P[0], m.y - P[1], m.z - P[2]));
    const mx = (H[0][0] + H[1][0]) / 2 - m.x, my = (H[0][1] + H[1][1]) / 2 - m.y; if (a.u === 1) { off = Math.max(off, Math.abs(mx * c + my * s)); up = Math.max(up, Math.abs((H[0][2] + H[1][2]) / 2 + 1 - m.z)); } a.u = Math.min(1, i / 60); });
  check(lag < .01, 'as he walks and turns it is where his hands are, in the same step', lag); check(off < .5 && up < .5 && m.z > 20, 'up at last it lies across them', { off, up, z: m.z }); G.push(q, 0, 0);
  check(q.act && Math.hypot(q.x - x, q.y - y) > 4, 'and it shoves him nowhere, nor stops him', [q.x - x, q.y - y]);
}

// every kind of body, and who may not be had
G.clear(); away(); G.put(h, x, y, 0);
for (const id of ['husk', 'skeleton', 'slime', 'bat', 'imp', 'crawler', 'broodling', 'webspinner', 'eye', 'knight', 'bulwark']) { const m = G.foe(id, x + 16, y), a = seize(h, m); if (!check(a, `a ${id} may be had`, F.holdNot(m, h))) continue; await G.step(10); F.letGoFoe(m); h.act = null; m.hp = 0; ED.foes.length = 0; }
const why = (m, o) => F.holdNot(m, h, o); let m = G.foe('wisp', x + 16, y); check(why(m) === 'body' && F.holdFoe(m, h) === null, 'a wisp has no body to be had', why(m)); m = G.foe('burrower', x + 16, y); check(['body', 'under'].includes(why(m)), 'nor a burrower', why(m));
m = G.foe('brute', x + 16, y); check(why(m) === 'heavy' && !why(m, { mass: 9 }), 'a brute is too heavy, but for who can', [why(m), m.mass]); m = X.spawnMonster('husk', x + 16, y, {}); check(why(m) === 'under', 'one that is still coming in is not there yet: it is under the floor', why(m)); m = G.foe('husk', x + 16, y); m.untargetable = true; check(why(m) === 'under', 'one out of reach', why(m));
m = X.spawnBoss('cinderking', x + 60, y, { noScars: true }) || X.spawnBoss(Object.keys(X.REG.bosses)[0], x + 60, y); check(why(m) === 'boss', 'a boss', why(m)); G.clear();
m = G.foe('husk', x + 16, y); seize(h, m); check(F.holdNot(m, G.hs[1]) === 'taken' && F.holdFoe(m, G.hs[1]) === null, 'what one has another has not', F.holdNot(m, G.hs[1])); F.letGoFoe(m); h.act = null;

// frozen: it is not posed as it stands, and carried it is tipped over as it was caught, as stiff as a board
for (const q of G.hs) {
  G.clear(); away(); G.put(q, x, y, 0); const m = G.foe('husk', x + 14, y), c = m.rig.phase; await G.step(4); m.st.freeze = { t: 99 }; await G.step(1); const J0 = JSON.stringify(m.rig.J.shC), t0 = m.rig.t; const a = seize(q, m); if (!check(a, `${q.character} takes hold of a frozen husk`, F.holdNot(m, q))) continue; const low = m.rig.head()[2] - m.z; await G.step(60, i => { a.u = Math.min(1, i / 40); });
  const H = m.rig.head(), f = q.facing, P = F.REG.acts.held.at(m, q, a); check(low > 20 && m.rig.downW === 1 && H[2] - m.z < 10 && Math.hypot(H[0] - m.x, H[1] - m.y) > 8, 'it lies across his hands', [low, m.rig.downW, H[2] - m.z, Math.hypot(H[0] - m.x, H[1] - m.y)]); check(m.rig.t === t0 && Math.hypot(m.x - P[0], m.y - P[1], m.z - P[2]) < .01, 'in the shape it was caught in, and where his hands are', [m.rig.t - t0]); q.act = null;
}

// a wind, a pull: what adds to the speed of a held one adds to nothing
G.clear(); away(); G.put(h, x, y, 0); { const m = G.foe('husk', x + 14, y), a = seize(h, m); let most = 0; await G.step(120, () => { a.u = 1; most = Math.max(most, Math.hypot(m.vx, m.vy)); m.vx += 3; }); check(most < 3.01 && F.foeWears(m).vx <= 3, 'a wind blows on it for a second and it is no faster for it', most); const at = [m.x, m.y]; X.dealDamage(m, { src: h, amount: 1e9 }); h.act = null; await G.step(120); check(Math.hypot(m.x - at[0], m.y - at[1]) < 12, 'nor does it fly off as it is slain', Math.hypot(m.x - at[0], m.y - at[1])); }

// two in one action's hands: both are his while it names both
G.clear(); away(); G.put(h, x, y, 0); { const m1 = G.foe('skeleton', x + 14, y - 6), m2 = G.foe('skeleton', x + 14, y + 6), told = []; carry(h, [m1, m2]); for (const [k, z] of [['one', m1], ['two', m2]]) F.holdFoe(z, h, { end: w => told.push(k + ' ' + w), at: (q, by) => [by.x + 10, by.y + (z === m1 ? -7 : 7), 0, Math.PI] }); await G.step(40);
  check(m1.act && m2.act && !told.length && near(m1.y, h.y - 7, .01) && near(m2.y, h.y + 7, .01), 'two at once, holds: [one, two]: each where he has it', [told, m1.y - h.y, m2.y - h.y]); h.act.holds = [m2]; await G.step(2); check(told.join() === 'one lost' && m2.act, 'one named no more is let go, the other not', told); h.act = null; await G.step(2); check(told.join() === 'one lost,two lost', 'and the other with his action', told); }

// one that has its place by itself: a crawler on his back, whatever he does
G.clear(); away(); G.put(h, x, y, 0); { X.REG.foeActs.t_back = { id: 't_back', rank: 5, noMind: true, noPush: true, noFall: true, placed: true, keeps: (z, by, a) => !(by.dodgeT > 0 || (by.act && by.act.dodges > 0)) && a.t < 9, at: (z, by) => [by.x - Math.cos(by.facing) * 4, by.y - Math.sin(by.facing) * 4, 16, by.facing], wear: { crawler: () => ({ fang: 1 }) } };
  const c = G.foe('crawler', x + 12, y), told = [], a = F.foeAct(c, { name: 't_back', by: h, end: w => told.push(w) }); G.push(h, 1, 0); await G.step(60); check(a && c.act === a && h.x > x + 10 && !h.act && near(c.x, h.x - Math.cos(h.facing) * 4, .01) && c.z === 16, 'a crawler on his back stays there as he runs, with no action of his that says so', [told, h.x - x, c.x - h.x, c.z]); G.push(h, 0, 0);
  h.dodges = 3; G.press(h, 'dodge'); await G.step(3); check(told.join() === 'lost' && !c.act, 'until its own rule says no: a dodge, whichever it is', told); await G.step(80); F.foeAct(c, { name: 't_back', by: h, end: w => told.push(w) }); await G.step(2); h.dead = true; await G.step(2); check(told.join() === 'lost,lost' && !c.act, 'and it has none on a dead one', told); h.dead = false; h.act = null; delete X.REG.foeActs.t_back; }

// his carry ends as he begins to finish it: the finisher has it, whatever the carry's end() does
for (const lets of [true, false]) {
  G.clear(); away(); G.put(h, x - 14, y, 0); const z = G.foe('skeleton', x, y), why = []; z.hp = 5; z.facing = Math.PI; carry(h, z, { end() { if (lets) F.letGoFoe(z); } }); F.holdFoe(z, h, { end: w => why.push(w) }); await G.step(20); F.exeStart(h, z, 'finish'); const a = z.act, at = [z.x, z.y]; let off = 0, free = 0, n = 0; await G.step(400, () => { if (!z.alive || !h.act) return false; n++; off = Math.max(off, Math.hypot(z.x - at[0], z.y - at[1])); if (z.act !== a) free++; });
  check(a && a.name === 'finished' && !free && off < .001 && n > 60 && !z.alive, `a carry whose end ${lets ? 'lets go of it' : 'does nothing'}, then the finisher: held on its mark till it falls`, [a && a.name, free, off, n, z.alive, why]); check(why.length === 1, 'the carry told once', why); check(!F.letGoFoe(z), 'nothing to let go of after'); await G.until(() => !h.act, 300);
}
h.hp = h.maxHp;

// what it was about, its statuses, its death
G.clear(); G.put(h, x, y, 0); m = G.foe('skeleton', x + 20, y, { mind: true }); m.cool = 0; await G.until(() => m.atk, 600); check(!!m.atk, 'a skeleton raises its blade', m.ai.state); let ends = [], seized = 0, freed = []; G.hear('seized', e => { seized += e.m === m && e.by === h ? 1 : 0; }); G.hear('freed', e => freed.push(e.why));
seize(h, m, { end: w => ends.push(w) }); check(!m.atk && !m.tok && seized === 1, 'seized, its blow is over and its turn given back', [!!m.atk, m.tok, seized]); m.st.burn = { t: 5, p: 60, src: h }; const hp = m.hp; await G.step(60); check(m.hp < hp && m.act && !(m.kbT > 0), 'it burns on in his hands', hp - m.hp);
const z0 = m.z; X.dealDamage(m, { src: G.hs[1], amount: 30, kb: 300, up: 200 }); await G.step(2); check(m.act && Math.abs(m.z - z0) < 1 && !m.air, 'a blow reaches it there and takes it out of nobody\'s hands', [m.z - z0, m.air]);
m.hp = 1; m.st.burn = { t: 5, p: 900, src: h }; await G.step(5); check(!m.alive && ends.join() === 'dead' && !m.act, 'slain in his hands: he is told', ends); h.act = null;

// let go by itself
for (const [what, end] of [['his action over', () => { h.act.on = false; }], ['he has begun another', () => { h.act = { name: 't_other', t: 0, update: () => true }; }], ['he is slain', () => { h.act = null; h.dead = true; }]]) {
  G.clear(); h.dead = false; G.put(h, x, y, 0); ends = []; m = G.foe('husk', x + 14, y); const a = seize(h, m, { end: w => ends.push(w) }); await G.step(40, () => { a.u = 1; }); const high = m.z; end(); await G.step(2); check(ends.join() === 'lost' && !m.act, what + ': it is let go', ends); check(high > 20 && m.air, 'from up there it falls', [high, m.air]); await G.step(90); check(m.z === 0 && !m.air && m.alive && m.act && m.act.name === 'floored' && !!m.lying, 'and lies on the floor', [m.z, m.air]); await G.step(180); check(!m.act && !m.lying, 'and is up again', m.act && m.act.name); h.dead = false; h.act = null;
}
G.clear(); const q2 = G.hs[2]; away(); G.put(q2, x, y, 0); m = G.foe('husk', x + 14, y); seize(q2, m); await G.step(5); ED.heroes.splice(ED.heroes.indexOf(q2), 1); await G.step(2); check(!m.act, 'he has left the game: it is let go', m.act && m.act.name); ED.heroes.push(q2); q2.act = null;

// let go by his word, and where
G.clear(); away(); G.put(h, x, y, 0); m = G.foe('husk', x + 14, y); seize(h, m); await G.step(10); freed = []; check(F.letGoFoe(m) && !m.act && m.z === 0 && !m.air && near(m.stunT, .3, .01), 'let go low before him it stands there, staggered', [m.z, m.stunT]); check(freed.join() === 'let go' && !F.letGoFoe(m), 'once', freed); h.act = null;
const L = G.L, M = L.map, wall = G.find((wx, wy) => X.botWalkable(L, wx, wy) && X.botWalkable(L, wx - 16, wy) && M.heightAt(wx + 16, wy) > 20); G.put(h, wall[0] + 3, wall[1], 0); m = G.foe('husk', wall[0], wall[1]); seize(h, m); await G.step(20); const inWall = M.heightAt(m.x, m.y) > 0; F.letGoFoe(m); h.act = null; check(inWall && X.botWalkable(L, m.x, m.y), 'let go in a wall it stands beside him', [inWall, m.x - h.x, m.y - h.y]);

// over the void
const V = await game({ depth: 3 }), hv = V.h, Fv = V.page.window.__edFoe, Mv = V.L.map; const lip = V.find((wx, wy) => V.X.botWalkable(V.L, wx, wy) && V.X.botWalkable(V.L, wx - 16, wy) && [16, 32].every(d => Mv.floorAt(wx + d, wy) === 'pit' && Mv.heightAt(wx + d, wy) === 0)), take = (q, n, o) => { carry(q, n); return Fv.holdFoe(n, q, o); };
V.put(hv, lip[0] + 4, lip[1], 0); m = V.foe('husk', lip[0], lip[1]); take(hv, m); await V.step(30); const over = Mv.floorAt(m.x, m.y); check(over === 'pit' && m.act && m.alive, 'held out over the pit it hangs there', [over, m.act && m.act.name]); Fv.letGoFoe(m); check(V.X.botWalkable(V.L, m.x, m.y), 'let go by the way, it stands at the lip', Mv.floorAt(m.x, m.y)); hv.act = null; await V.step(120); check(m.alive, 'and lives');
V.put(hv, lip[0] + 4, lip[1], 0); V.put(m, lip[0], lip[1]); m.hp = 50; let killer = null; V.hear('kill', e => { killer = e.src; }); take(hv, m); await V.step(20); Fv.letGoFoe(m, { drop: true }); hv.act = null; await V.step(400); check(!m.alive && killer === hv, 'dropped there, it falls, and it is his', [m.alive, killer && killer.character]);

// a foe takes hold of a foe
G.clear(); away(); const b = G.foe('brute', x, y), s = G.foe('husk', x + 12, y); b.facing = 0; b.sp = { kind: 't_lift', holds: s, update: () => true }; const c = F.holdFoe(s, b); check(!!c, 'a brute picks up a husk', F.holdNot(s, b)); await G.step(40, i => { c.u = i / 40; }); check(s.act === c && s.z > 15 && Math.hypot(s.x - b.x, s.y - b.y) < b.r + 10, 'it is in its hands', [s.x - b.x, s.y - b.y, s.z]); b.hp = 0; X.dealDamage(b, { src: h, amount: 1e9 }); await G.step(2); check(!s.act && s.air, 'slain, it lets it fall', [!!s.act, s.air]);
done();
