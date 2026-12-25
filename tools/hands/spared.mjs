// A foe that can be had is spared a moment where a hand plays (src/emberdeep/23-executions.js, EXE_spares; TUNE.exeSpare), so that the key over its head can be read: on its knees or thrown on its back, no swing, no shot, no burn and no
// blast reaches it, and no aim picks it; his grab has it all the while, and so has a body thrown at it. Then it is struck down as ever. One that went down out of his reach has its moment again as the key first stands over it, and that
// once. Not where nobody but an autopilot plays, nor with the knob at nought. Who may have one from where: from 40 off, Codex, who fights from afar, from 95, and there he does it.
import { game, tap, check, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, ED } = G, W = G.page.window, h = G.h, [x, y] = G.open(5), T = X.TUNE, secs = T.exeSpare, foes = W.__edFoe;
const fresh = () => { G.clear(); h.act = null; h.cds = {}; h.slotQ = null; h.inv = 1e9; h.hp = h.maxHp; h.EXE_last = []; const I = h.bot && h.bot.manual ? h.bot.input : G.hand(h); I._d = {}; I._p = {}; I.aimAt = null; I.worldMove = [0, 0]; G.put(h, x, y, 0); };
/** a husk so far ahead, brought near its end by a blow that has it reel, and down (on its knees, or, back: true, on its back) */
const down = async (dx = 24, back = false, id = 'husk') => { const m = G.foe(id, x + dx, y, { hp: 100 }); m.hp = 20; X.dealDamage(m, Object.assign(X.heroHit(h, .01), { amount: 1, kb: back ? 400 : 60, ang: 0, crit: false })); if (back) foes.foeAct(m, { name: 'floored', rig: { lie: 'back' }, c: 0, len: 1 }); await G.until(() => !m.air && m.act && (m.act.name === 'reeling' || m.act.name === 'floored') && m.EXE_s, 120); move(m, dx); return m; }, move = (m, dx) => { m.x = x + dx; m.y = y; m.vx = m.vy = 0; m.kbT = 0; };   // (G.put would take it out of its act)
const strike = m => { const was = m.hp; X.dealDamage(m, Object.assign(X.heroHit(h, 9), { crit: false, kb: 0, tags: ['aoe'] })); return was - m.hp; };   // (one that no height goes over)

console.log('1. its moment');
for (const back of [false, true]) {
  fresh(); let m = await down(24, back); const name = m.act.name, blow = strike(m), aim = foes.aimable(m); m.st.burn = { t: 9, p: 300, src: h }; const hp = m.hp; await G.step(Math.round(secs * 60)); const burnt = hp - m.hp; m.st = {}; m.hp = 20;
  await G.step(Math.round(secs * 60) + 4); const late = strike(m); check(name === (back ? 'floored' : 'reeling') && blow === 0 && !aim && burnt === 0 && late > 0, `${back ? 'thrown on its back' : 'on its knees'}: neither a blow nor a burn reaches it, nor any aim; ${secs} s later a blow does`, { name, blow, aim, burnt, late });
}
{ fresh(); const m = await down(22), hp = m.hp, I = h.bot.input; I.aimAt = [m.x, m.y]; let hurt = -1; await G.step(200, t => { I._d.s0 = true; if (!h.act) I._p.s0 = true; if (hurt < 0 && (m.hp < hp || !m.alive)) hurt = t; }); check(hurt >= secs * 120 - 2 && hurt < 200, 'with the attack held down his swings pass it by, and then they have it', hurt); }
{ fresh(); const m = await down(24); await tap(G, h); await G.until(() => !m.alive, 200); check(!m.alive, 'his grab has it all the while: tapped, it is finished', h.act && h.act.name); }
{ fresh(); const m = await down(60), o = G.foe('husk', x + 20, y); foes.flingFoe(o, { by: h, ang: 0, speed: 260, up: 40 }); const hp = m.hp; let met = -1; await G.step(Math.round(secs * 120) - 4, t => { if (met < 0 && m.hp < hp) met = t; }); check(met >= 0, 'a body thrown at it meets it', [met, m.hp]); }

console.log('2. out of his reach, and in it');
{ fresh(); const m = await down(75); await G.step(Math.round(secs * 120) + 10); const past = foes.aimable(m); move(m, 24); m.reelT = X.game.time + 2; await G.step(2); const again = [!!h.exeCur, foes.aimable(m), strike(m)]; await G.step(Math.round(secs * 120) + 4); const over = foes.aimable(m); move(m, 75); await G.step(4); move(m, 24); m.reelT = X.game.time + 2; await G.step(3);
  check(past && again[0] && !again[1] && again[2] === 0 && over && foes.aimable(m), 'it went down out of his reach: as the key first stands over it, its moment begins again, and not a third time', { past, again, over, third: !foes.aimable(m) }); }

{ fresh(); const m = await down(75); m.reelT = X.game.time + .1; move(m, 24); await G.step(1); const lit = !!h.exeCur; let gone = -1; await G.step(200, t => { if (gone < 0 && !h.exeCur) gone = t; }); check(lit && gone > 60 && gone < 130, 'one that had nearly come to as he got there is to be had long enough to read its key', [lit, gone]); }
{ fresh(); const m = await down(24); m.vx = 170; m.kbT = .3; let on = 0, flick = 0, was = false; m.reelT = X.game.time + 3; h.EXE_sign = null; await G.step(90, () => { const c = !!h.exeCur; if (c !== was) flick++; was = c; if (c) on++; }); check(flick <= 1, 'one that slides away from him yet is offered as it lies still, if it is in his reach then, and its key does not flicker', [flick, on, Math.round(m.x - x)]); }
{ fresh(); const m = G.foe('skeleton', x + 24, y, { hp: 100 }); m.hp = 10; m.reelT = X.game.time + 2; foes.foeAct(m, { name: 'flipped', rig: { lie: 'back' }, c: 0, len: 1 }); await G.step(3); check(strike(m) === 0 && !foes.aimable(m), 'whatever has hold of it as it goes down: on its back with its legs in the air too', m.act && m.act.name); }

console.log('3. where there is none');
{ fresh(); T.exeSpare = 0; const m = await (async () => { const m = G.foe('husk', x + 24, y, { hp: 100 }); m.hp = 20; X.dealDamage(m, Object.assign(X.heroHit(h, .01), { amount: 1, kb: 60, ang: 0, crit: false })); await G.until(() => m.act && m.act.name === 'reeling', 60); return m; })(); const a = [foes.aimable(m), strike(m) > 0]; T.exeSpare = secs; check(a[0] && a[1], 'with the knob at nought it can be struck at once', a); }
{ fresh(); X.bot(true); h.bot.show = false; const m = G.foe('slime', x + 60, y, { hp: 100 }); m.hp = 20; m.reelT = X.game.time + 2; await G.until(() => m.act && m.act.name === 'reeling', 60); const a = [m.act && m.act.name, foes.aimable(m), strike(m) > 0]; X.bot(false); G.hand(h); h.act = null; check(a[0] === 'reeling' && a[1] && a[2], 'nor where an autopilot plays alone', a); }

console.log('4. from how far');
for (const [hero, near, far] of [['wanderer', 38, 60], ['codex', 90, 125], ['dan', 38, 60]]) {
  const P = await game({ at: 'proving', draw: 0, search: '?character=' + hero }), q = P.h, [px, py] = P.open(8), at = async d => { P.clear(); q.act = null; q.inv = 1e9; P.put(q, px - 50, py, 0); const m = P.foe('husk', px - 50 + d, py); m.hp = m.maxHp * .1; m.reelT = P.X.game.time + 9; await P.step(6); return m; };
  const m1 = await at(far), no = !!q.exeCur, m0 = await at(near), yes = !!q.exeCur && q.exeCur.m === m0; await tap(P, q); let top = 0; const x0 = q.x; await P.until(() => { top = Math.max(top, Math.abs(q.x - x0)); return !m0.alive; }, 240); await P.until(() => !q.act, 300);
  check(!no && yes && !m0.alive && m1.maxHp > 0 && q.z === 0 && P.X.botWalkable(P.L, q.x, q.y), `${hero}: a foe on its knees is his from ${near} off, not from ${far}, and a tap finishes it`, { no, yes, dead: !m0.alive, went: Math.round(top), z: q.z });
}
done();
