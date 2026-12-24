// The faults of a foe's body that went with one owner of it (src/emberdeep/30-foe-acts.js, 23-executions.js, 30-monsters-core.js,
// 35-bosses-core.js): an execution's victim goes its way in every step, whoever stands about and strikes it, however fast the monsters run
// or how slowly he goes, and nothing it was about goes on;
// a hero over a foe's head does not shove it, one on the floor or in a roll does, and one he comes down on is put aside in steps; a foe launched over the void falls there, for whoever sent
// it; a boss that charges into a wall is dazed as long as the Brood Mother after her scuttle.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 1 }), { h, X, ED } = G, [x, y] = G.open(5);

/* ---------- the victim ---------- */
// (played twice, alone and in a crowd that shoves and strikes it: its way is the same to a hair. One finisher, told by name: which it is depends on who stands about)
const exe = G.page.window.__edExe, was = { alone: null };
for (const kind of ['finish', 'silent']) for (const crowd of [false, true]) {
  G.clear(); h.act = null; G.put(h, x - (kind === 'silent' ? 16 : 22), y, 0); exe.EXE.force = kind === 'silent' ? 'silent' : 'pierce'; G.L.EXE_seen = new Set(); const id = kind === 'silent' ? 'warden' : 'skeleton', m = G.foe(id, x, y); m.facing = kind === 'silent' ? 0 : Math.PI; if (kind === 'silent') { m.ai.aware = false; m.alarmed = false; } m.hp = 5;
  if (kind === 'finish') { m.reelT = 1e9; m.atk = null; X.FX.telegraph({ shape: 'circle', x, y, r: 20, dur: 5, owner: m }); m.tok = true; }
  let took = null, shed = 0; const way = []; G.hear('execute', e => { if (e.m === m) took = e.kind; }); await G.step(2); G.put(h, x - (kind === 'silent' ? 16 : 22), y, 0); Object.assign(m, { x, y, vx: 0, vy: 0 }); X.game.input.press('KeyE');
  const began = await G.until(() => h.act && h.act.name === 'execute', 60); X.game.input.release('KeyE'); if (!check(began >= 0 && m.exeBy === h, `${kind}${crowd ? ', in a crowd' : ''}: he has it`, [h.act && h.act.name, h.exeCur && h.exeCur.kind])) continue; check(m.act && m.act.name === 'finished', 'its act: finished', m.act && m.act.name);
  check(!m.tok && !ED.fx.some(f => f.kind === 'tele' && f.owner === m && !f.cancelled), 'its warning is taken back, its turn given back', [m.tok, ED.fx.length]);
  if (crowd) for (let i = 0; i < 4; i++) G.foe('husk', m.x + Math.cos(i * 1.6) * 7, m.y + Math.sin(i * 1.6) * 7);
  if (crowd) X.dealDamage(m, { src: h, amount: 1, kb: 300, up: 200, ang: 1 }); await G.step(400, () => { if (!m.alive) return false; way.push([m.x, m.y]); if (m.st.stun) shed++; });
  if (!crowd) was.alone = way; else { const n = Math.min(way.length, was.alone.length), off = Math.max(...way.slice(0, n).map((p, i) => Math.hypot(p[0] - was.alone[i][0], p[1] - was.alone[i][1]))); check(n > 15 && off < .001, 'nobody shoves it off its way', [n, off]); }
  check(!shed, 'held by its act, not by a stun', shed); await G.until(() => !h.act, 300); check(took === kind && !m.alive && !m.exeBy, 'and it falls to him', [took, m.alive]);
}
exe.EXE.force = null;

/* ---------- whoever's clock runs how: the monsters' (a player's setting, .25 to 4), his (a chill, a web, the ice) ---------- */
for (const [what, speed, st] of [['the monsters at half their speed', .5], ['at twice', 2], ['at four times', 4], ['he is chilled', 1, { chill: { t: 9, n: 3, p: 0, stacks: 3 } }], ['he is slowed by a web, they run faster', 1.5, { slow: { t: 9, p: .5 } }], ['he is frozen in the middle of it', 1, { freeze: { t: .6 } }]]) for (const whole of [true, false]) {
  G.clear(); h.act = null; h.st = {}; X.DIFF.foeSpeed = speed; G.put(h, x - 22, y, 0); G.L.EXE_seen = new Set(whole ? [] : ['skeleton']); exe.EXE.force = 'pierce'; const m = G.foe('skeleton', x, y, { mind: true }), us = [], way = []; m.facing = Math.PI; m.hp = 5; m.cool = 0; m.reelT = 1e9; G.foe('husk', x + 8, y + 4); await G.step(2); X.game.input.press('KeyE'); const began = await G.until(() => h.act && h.act.name === 'execute', 60); X.game.input.release('KeyE'); await G.step(4); Object.assign(h.st, st || {}); const a = m.act, was = { x: m.x, y: m.y }; let free = 0, bare = 0, jump = 0; h.hp = h.maxHp;
  await G.step(900, () => { if (!h.act) return false; if (h.inv <= 0) bare++; if (!m.alive) return; jump = Math.max(jump, Math.hypot(m.x - was.x, m.y - was.y)); was.x = m.x; was.y = m.y; way.push(Math.hypot(m.x - h.x, m.y - h.y)); if (m.act !== a) free++; else us.push(a.u); }); let back = 0; us.forEach((u, i) => { if (i && u < us[i - 1]) back++; });
  check(began >= 0 && a && a.name === 'finished' && !free && !m.alive && jump < 3 && Math.max(...way) < 34, `${what}${whole ? ', played whole' : ''}: it is his until it falls, and goes its way in steps`, [began, a && a.name, free, m.alive, +jump.toFixed(2), +Math.max(...way).toFixed(1)]); check(!back && us[0] < .4 && us.at(-1) > us[0] && !bare, 'how far it is goes by his own clock, and he is untouchable to the end', [us[0], us.at(-1), back, bare]); X.DIFF.foeSpeed = 1; h.st = {}; exe.EXE.force = null; await G.step(20);
}

/* ---------- a hero over its head ---------- */
for (const [id, top] of [['skeleton', true], ['slime', true], ['husk', false]]) {
  G.clear(); h.act = null; const m = G.foe(id, x, y), hd = m.head * m.scale; G.put(h, x - 30, y, 0); await G.step(2); const fly = z => { h.act = { name: 't_over', t: 0, z, moveK: 0, cancel: false, update() { this.t += 1 / 120; h.x = x - 3; h.y = y; h.vx = h.vy = 0; return this.t < .5; } }; };
  fly(top ? hd + 2 : 0); h.z = top ? hd + 2 : 0; await G.step(50); const d = Math.hypot(m.x - x, m.y - y); check(top ? d < .01 : d > 3, top ? `over a ${id}'s head he shoves it nowhere` : 'at its feet he does', d);
}
G.clear(); h.act = null; h.z = 0;
// in a roll he is not over anything, small as it is; come down on, it is put aside in steps
for (const id of ['broodling', 'crawler']) { G.clear(); h.act = null; G.put(h, x - 40, y, 0); h.dodges = 3; const L = [0, 1, 2].map(i => G.foe(id, x - 24 + i * 14, y + .1)); await G.step(2); G.push(h, 1, 0); G.press(h, 'dodge'); let top = 0; await G.step(60, () => { top = Math.max(top, h.z); }); G.push(h, 0, 0); const went = L.map((m, i) => Math.hypot(m.x - (x - 24 + i * 14), m.y - y)); check(top > 4 && top < 6 && went.every(d => d > 10), `he rolls through ${id}s: each is shoved aside`, [top, went]); await G.step(60); }
for (const id of ['slime', 'husk']) { G.clear(); h.act = null; G.put(h, x - 30, y, 0); const m = G.foe(id, x, y), hd = m.head * m.scale; await G.step(2); let most = 0, was = [m.x, m.y]; h.act = { name: 't_down', t: 0, z: hd + 12, moveK: 0, cancel: false, update(dt) { this.t += dt; this.z = Math.max(0, hd + 12 - this.t * 260); h.x = x - 2; h.y = y; h.vx = h.vy = 0; return this.t < .5; } }; h.z = hd + 12; await G.step(80, () => { most = Math.max(most, Math.hypot(m.x - was[0], m.y - was[1])); was = [m.x, m.y]; }); const d = Math.hypot(m.x - h.x, m.y - h.y); check(most < 3 && d > m.r + h.r, `he comes down on a ${id}: it is put aside, in steps`, [most, d]); }
G.clear(); h.act = null; h.z = 0;

/* ---------- a charge into a wall ---------- */
// (as it was before a boss could be brought down, and is with that off: with it on, the wall has it spent, on its knee and open to be climbed: boss-ride.mjs)
{
  const spent = X.TUNE.bossSpent; X.TUNE.bossSpent = 0;
  const M = G.L.map, w = G.find((wx, wy) => [0, -16, -32, -48, -64].every(d => [-16, 0, 16].every(e => X.botWalkable(G.L, wx + d, wy + e))) && M.solidAt(wx + 24, wy) && M.solidAt(wx + 40, wy)), id = Object.keys(X.REG.bosses).find(k => { const B = X.REG.bosses[k]; return X.REG.archetypes[B.arch || 'knight'].body === undefined || X.REG.archetypes[B.arch || 'knight'].body === 'humanoid'; });
  const b = X.spawnBoss(id, w[0] - 60, w[1], { noScars: true }); G.put(h, w[0], w[1], Math.PI); await G.step(420, () => { h.hp = h.maxHp; h.inv = 1; G.put(b, w[0] - 60, w[1], 0); }); G.put(h, w[0] + 6, w[1], Math.PI); b.pat = X.REG.patterns.charge.start(b, {}); G.put(h, x, y, 0); const P = b.pat; let t0 = -1, dazed = 0, moved = 0, pose = null, hurt = 0;
  await G.step(480, i => { h.hp = h.maxHp; h.inv = 1; if (P.crash === undefined) return; if (t0 < 0) { t0 = i; return; } if (b.pat !== P) return false; dazed++; moved = Math.max(moved, Math.hypot(b.vx, b.vy)); pose = b.rigState && b.rigState.pose; if (G.page.window.__edFoe.foeWears(b).hurt) hurt++; });
  check(t0 >= 0, 'a boss charges into a wall', [b.x - w[0], P.t]); const T = dazed / 120 * X.TUNE.bossTempo; check(near(T, 1.4, .08) && moved === 0 && pose === 'kneel' && hurt >= dazed - 1, 'and is dazed there, down on a knee, for 1.4 s', [T, moved, pose, hurt, dazed]); await G.step(300, () => { h.inv = 1; }); check(b.alive && b.pat !== P, 'then it fights on', b.lastPat); X.TUNE.bossSpent = spent;
}

/* ---------- launched over the void ---------- */
for (const depth of [13, 3]) {
  const V = await game({ depth }), L = V.L, lip = V.find((wx, wy) => [0, -16].every(d => V.X.botWalkable(L, wx + d, wy)) && [16, 32, 48, 64, 80, 96].every(d => L.map.floorAt(wx + d, wy) === 'pit' && L.map.heightAt(wx + d, wy) === 0)), P = V.X.party.add({ character: 'codex' }); V.hand(P); V.put(P, lip[0] - 20, lip[1], 0);
  const m = V.foe('husk', lip[0] - 2, lip[1]); m.hp = 60; let by = null; V.hear('kill', e => { if (e.tgt === m) by = e.src; }); V.X.dealDamage(m, { src: P, amount: 1, kb: 150, up: 180, ang: 0, stun: .1 }); await V.step(2); check(m.air, `depth ${depth}: a blow sends it up and out over the void`, m.z); await V.step(420);
  check(!m.alive && by === P, 'it falls there, and it is his who struck it', [m.alive, by && by.character, V.floor(m.x, m.y)]);
}
done();
