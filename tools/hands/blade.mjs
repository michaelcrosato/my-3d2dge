// What the basic attack is made of beside its chain (src/emberdeep/24b-step-and-blade.js), for all three heroes: the third blow with the stick toward the
// foe runs the line through and away from it is a cut and a hop out of reach, let go the one it always was; a perfect dodge leaves whoever struck open,
// and the attack then is a lunge at it that breaks its stance (one with a man's body reels, an elite only near half its life, a wall between and it is no
// lunge); a skill pressed lying is a sweep as he rises, spending nothing; on a rope, a line and a pad's arc it is a dive at where he aims; two seconds of a
// clear run are a sprint, not with a foe near that knows of him, and the attack out of it a cut through whoever stands ahead. None of it with
// ?moves=off, and none for the autopilot.
import { game, check, near, done } from './lib.mjs';

const HEROES = ['wanderer', 'codex', 'dan'], OLD = { wanderer: 'spin', codex: '', dan: 'dan_scissor' }, ON = { wanderer: 'STB_lance', codex: 'STB_lance', dan: 'dan_drive' }, OFF = { wanderer: 'STB_partcut', codex: 'STB_partcut', dan: 'dan_tail' };
const aim = (h, m) => { h.tx = m.x; h.ty = m.y; h.bot.input.aimAt = [m.x, m.y]; }, spec = h => { const a = h.act && h.act.rig && h.act.rig.attack; return a ? a.spec.name : ''; };
/** what his figure shows of that word */
const said = (h, k) => !!(h.rigState && h.rigState[k]);

for (const c of HEROES) {
  const G = await game({ depth: 1, search: '?character=' + c }), { X, ED } = G, h = G.h, [x, y] = G.open(4), basic = h.slots[0], R = X.REG.skills; h.maxHp = h.hp = 1e4; X.computeStats && 0;
  const fresh = async () => { ED.foes.length = 0; ED.fx.length = 0; ED.allies.length = 0; if (h.act) h.act = null; h.combos = undefined; h.STB_open = null; h.perfectT = 0; h.cds = {}; h.ember = h.maxEmber; h.slotQ = null; h.dodgeT = 0; h.dodges = 2; G.push(h, 0, 0); await G.step(80); };

  /* ---------- the third blow ---------- */
  for (const [way, want] of [[0, OLD], [1, ON], [-1, OFF]]) {
    await fresh(); G.put(h, x, y, 0); const F = [[24, 0], [38, 3], [20, 14]].map(([a, b]) => G.foe('husk', x + a, y + b)); aim(h, F[0]); await G.step(2); const names = []; let n = 0, at = null, hit = null, x0 = 0, back = 0, faces = 0; const mine = new Set(); G.hear('hit', e => { if (e.src === h && n === 3) mine.add(e.tgt); });
    for (; n < 3; n++) { if (n === 2) { G.push(h, way, 0); x0 = h.x; } F.forEach((m, i) => { if (n < 2) G.put(m, x + [24, 38, 20][i], y + [0, 3, 14][i]); }); aim(h, F[0]); G.press(h, 's0'); await G.step(2); names.push(spec(h)); if (c === 'codex' && n < 2) await G.step(32); if (n === 2) await G.until(() => spec(h) === want[c], 60); if (n < 2 && c !== 'codex') await G.until(() => h.act && h.act.rig.attack && h.act.rig.attack.phase === 'recover', 60); }
    names.push(spec(h)); G.push(h, 0, 0); await G.until(() => { back = Math.min(back, h.x - x0); if (Math.abs(back) > 8) faces = Math.max(faces, Math.abs(h.facing)); if (!names.includes(spec(h))) names.push(spec(h)); return !h.act; }, 200);
    if (way === 0) check(c === 'codex' ? !names.some(q => /^STB/.test(q)) : names.includes(OLD[c]), `${c}: the third with the stick let go is the one it always was`, names);
    if (way > 0) { check(names.includes(ON[c]), `${c}: toward the foe it is a thrust`, names); await G.step(60); check(F.slice(0, 2).every(m => m.hp < 1e4), `${c}: that runs the line through`, F.map(m => 1e4 - m.hp)); }
    if (way < 0) check(names.includes(OFF[c]) && back < -28 && faces < .6 && F[0].hp < 1e4, `${c}: away from it a cut and a hop out of reach, its face to the foe`, [names, back, faces]);
  }

  /* ---------- a riposte ---------- */
  {
    await fresh(); G.put(h, x, y, 0); const m = G.foe('husk', x + 60, y), by = G.foe('husk', x + 34, y + 3); aim(h, m); await G.step(2); const base = X.heroHit(h, 1, { skill: basic }).amount; X.step.opens(h, m); let blow = 0, broke = 0; G.hear('hit', e => { if (e.src === h && e.tgt === m) blow = Math.max(blow, e.dmg); }); G.hear('guardBroken', e => { if (e.m === m && e.by === h) broke++; });
    G.press(h, 's0'); await G.step(3); const act = h.act && h.act.name; await G.until(() => !h.act, 200); const d = Math.hypot(h.x - m.x, h.y - m.y);
    check(act === 'STB_lunge' && d < 34, `${c}: at one who lies open to him the attack is a lunge, from wherever he is`, [act, d]); check(blow > base * 1.6 && broke === 1 && m.reelT > G.X.game.time, `${c}: a heavy one that breaks its stance: it reels`, [blow, base, broke, m.reelT - X.game.time]); check(by.hp < 1e4 && !(by.reelT > X.game.time), `${c}: through whoever stands between`, 1e4 - by.hp); check(!h.STB_open, `${c}: once`, h.STB_open);
    await fresh(); G.put(h, x, y, 0); const e = G.foe('husk', x + 40, y, { elite: 1 }); await G.step(2); X.step.opens(h, e); aim(h, e); G.press(h, 's0'); await G.step(90); const whole = e.reelT > X.game.time; await G.until(() => !h.act, 200); G.put(h, x, y, 0); G.put(e, x + 40, y); e.hp = e.maxHp * .4; h.cds = {}; await G.step(2); X.step.opens(h, e); aim(h, e); G.press(h, 's0'); await G.step(90); check(!whole && e.reelT > X.game.time, `${c}: an elite reels only once half its life is gone`, [whole, e.reelT - X.game.time]);
    await fresh(); G.put(h, x, y, 0); const q = G.foe('husk', x + 30, y); await G.step(2); X.step.opens(h, q); await G.step(Math.round(X.TUNE.openTime * 120) + 12); check(!h.STB_open, `${c}: he lies open for a moment only`, h.STB_open && h.STB_open.t); X.step.opens(h, q); q.x = x + 400; await G.step(2); aim(h, q); G.press(h, 's0'); await G.step(4); check(!(h.act && h.act.name === 'STB_lunge'), `${c}: out of reach the attack is what it always was`, h.act && h.act.name);
  }

  /* ---------- up swinging ---------- */
  {
    await fresh(); G.put(h, x, y, 0); const F = [[20, 0], [-18, 6], [3, 20], [60, 0]].map(([a, b]) => G.foe('husk', x + a, y + b)), was = F.map(m => Math.hypot(m.x - x, m.y - y)); h.inv = 0; X.dealDamage(h, { src: F[3], amount: 1, el: 'phys', kb: 30, knockdown: true, ang: Math.PI }); const E0 = h.ember = h.maxEmber; h.dodges = 2; let up = null; G.hear('risen', e => { if (e.h === h) up = e.how; });
    await G.step(4); const lay = h.act && h.act.felled; const k = h.slots[1] ? 's1' : 's0'; G.press(h, k); await G.until(() => h.act && h.act.name === 'STB_rise', 120); const cds = Object.keys(h.cds).length; await G.until(() => !h.act, 200); check(lay && up === 'swing' && h.ember >= E0 - 1e-6 && !cds && h.dodges === 2, `${c}: a skill pressed lying is a sweep as he rises, and spends nothing`, [lay, up, E0 - h.ember, cds, h.dodges]);
    await G.step(30); check(F.slice(0, 3).every((m, i) => m.hp < 1e4 && Math.hypot(m.x - x, m.y - y) > was[i] + 8) && F[3].hp === 1e4, `${c}: it throws whoever stands nearest`, F.map((m, i) => [1e4 - m.hp, Math.hypot(m.x - x, m.y - y) - was[i]]));
  }

  /* ---------- the cut out of a sprint ---------- */
  {
    await fresh(); G.put(h, x - 40, y, 0); const F = [0, 1, 2].map(i => G.foe('husk', x - 6 + i * 16, y + (i % 2 ? 5 : -5))), n = new Map(); G.hear('hit', e => { if (e.src === h) n.set(e.tgt, (n.get(e.tgt) || 0) + 1); }); aim(h, { x: x + 90, y }); await G.step(2); h.STB_go = Object.assign(h.STB_go || {}, { k: 1, t: 9, on: true, look: 9, near: false, seen: 0, a: 0 }); G.push(h, 1, 0); G.press(h, 's0'); await G.step(2); const act = h.act && h.act.name, word = said(h, 'dashCut'); G.push(h, 0, 0); const x0 = h.x; await G.until(() => !h.act, 200);
    check(act === 'STB_dash' && word && h.x - x0 > 60 && F.every(m => n.get(m) === 1), `${c}: out of a sprint the attack goes through whoever stands ahead, each struck once`, [act, word, h.x - x0, F.map(m => n.get(m) || 0)]);
  }
}

/* ---------- a dive ---------- */
for (const [mech, depth, begin] of [['a pad\'s arc', 13, (G, h) => { const p = G.L.MKB_pads.find(q => q.to); G.put(h, p.x, p.y, 0); }], ['a rope', 3, (G, h) => { const R0 = G.L.MOV.ropes[0]; G.put(h, R0.a[0], R0.a[1], 0); G.press(h, 'interact'); }], ['a line', 13, (G, h) => { const C = G.L.MOV.cables[0]; G.put(h, C.a[0], C.a[1], 0); G.press(h, 'interact'); }]]) {
  const G = await game({ depth, keep: true }), { X, ED } = G, h = G.h; ED.foes.length = 0; h.maxHp = h.hp = 1e4; await G.step(10); begin(G, h); const up = await G.until(() => X.step.dives(h) && X.step.diveAt(h), 400); if (!check(up >= 0, `${mech}: he may dive off it`, [h.act && h.act.name])) continue;
  const L = ED.L; let best = null; for (let a = 0; a < 24 && !best; a++) for (let d = 100; d > 30; d -= 10) { h.tx = h.x + Math.cos(a / 24 * 6.283) * d; h.ty = h.y + Math.sin(a / 24 * 6.283) * d; h.bot.input.aimAt = [h.tx, h.ty]; const at = X.step.diveAt(h); if (at && Math.hypot(at[0] - h.tx, at[1] - h.ty) < 6) { best = at; break; } }
  if (!check(!!best, `${mech}: there is floor to dive at`)) continue; const m = G.foe('husk', best[0] + 4, best[1]); await G.step(1); h.bot.input.aimAt = best; h.tx = best[0]; h.ty = best[1]; const at = X.step.diveAt(h), z0 = h.z; G.press(h, 's0'); await G.step(2); const act = h.act && h.act.name; await G.until(() => !h.act, 300);
  check(act === 'STB_dive' && Math.hypot(h.x - at[0], h.y - at[1]) < 9 && !(h.z > 0) && X.botWalkable(L, h.x, h.y) && m.hp < 1e4, `${mech}: pressed there he comes down where he aims, blade first, on whoever stands there`, [act, z0, Math.hypot(h.x - at[0], h.y - at[1]), 1e4 - m.hp]);
}

/* ---------- a sprint ---------- */
{
  const G = await game({ depth: 1 }), { X, ED } = G, h = G.h, [x, y] = G.open(4), top = X.characterOf(h).speed * X.TUNE.heroRun * h.speedMul;
  /** he runs round and round in the open for s seconds: the fastest he was in the last half second */
  const runs = async (s, each) => { let v = 0, n = 0; const N = Math.round(s * 120); await G.step(N, i => { const a = Math.atan2(h.y - y, h.x - x), d = Math.hypot(h.x - x, h.y - y), w = a + Math.PI / 2 + (d - 34) * .05; G.push(h, Math.cos(w), Math.sin(w)); if (each) each(i); if (++n > N - 60) v = Math.max(v, Math.hypot(h.vx, h.vy)); }); return v / top; };
  G.put(h, x + 34, y, 0); let k = await runs(1.6); check(near(k, 1, .03), 'he runs as fast as ever for the first two seconds', k); k = await runs(1.6); check(near(k, X.TUNE.sprint, .04) && h.rigState.sprint, 'and then he leans into a sprint', k); G.push(h, 0, 0); await G.step(30); G.put(h, x + 34, y, 0); k = await runs(1); check(near(k, 1, .03), 'a stand ends it', k);
  await runs(2); const m = G.foe('husk', x, y); k = await runs(1); check(k > 1.2, 'seen at a sprint, he keeps it long enough to be at them', k); k = await runs(1.4); check(k < 1.05, 'and no longer', k); k = await runs(2.6); check(near(k, 1, .03), 'with a foe near that knows of him he runs as ever', k); m.ai.aware = false; k = await runs(3); check(k > 1.2, 'one that does not know of him is no matter', k); ED.foes.length = 0;
  await runs(1); X.TUNE.sprint = 1; k = await runs(3); check(near(k, 1, .03), 'the knob at 1 turns it off', k); X.TUNE.sprint = 1.3; h.bot = null; X.bot(true); const B = ED.hero.bot; B.manual = true; let v = 0; G.put(h, x + 34, y, 0); await G.step(420, () => { const a = Math.atan2(h.y - y, h.x - x), w = a + Math.PI / 2 + (Math.hypot(h.x - x, h.y - y) - 34) * .05; B.input.worldMove = [Math.cos(w), Math.sin(w)]; v = Math.max(v, Math.hypot(h.vx, h.vy)); }); check(v < top * 1.03, 'the autopilot never sprints', v / top);
}

/* ---------- with the moves off ---------- */
{
  const G = await game({ depth: 1, search: '?moves=off' }), { X, ED } = G, h = G.h, [x, y] = G.open(4); G.put(h, x, y, 0); const m = G.foe('husk', x + 24, y); aim(h, m); X.step.opens(h, m); check(!h.STB_open, 'with ?moves=off nobody lies open'); const names = [];
  for (let n = 0; n < 3; n++) { if (n === 2) G.push(h, 1, 0); G.put(m, x + 24, y); G.press(h, 's0'); await G.step(2); await G.until(() => { if (spec(h) && !names.includes(spec(h))) names.push(spec(h)); return h.act && h.act.rig.attack && h.act.rig.attack.phase === 'recover'; }, 60); }
  check(names.join() === 'slash,backslash,spin', 'the third blow is the spin, wherever the stick is', names); G.push(h, 0, 0); await G.step(80); h.inv = 0; X.dealDamage(h, { src: m, amount: 1, el: 'phys', kb: 30, knockdown: true, ang: 0 }); await G.step(4); G.press(h, 's0'); let rose = false; await G.step(120, () => { if (h.act && h.act.name === 'STB_rise') rose = true; }); check(!rose, 'and he gets up as he did');
}
done();
