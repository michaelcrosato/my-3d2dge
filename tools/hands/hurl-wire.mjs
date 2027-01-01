// A finisher and a throw in a shared world on 52in1 (src/emberdeep/23-executions.js, 23b-throw.js, their part of 98-net.js), two copies
// of the page in one round (tools/hub-page.mjs) and the way between them, played by a client's own key: a tap is a tap and a hold a hold
// on both copies; the host's hero of him plays the same finisher the same way, and the foe falls on both; one held goes up over his head
// on each copy, is there while he walks, and flies to where his own copy aimed it; it bowls over its pack on the host, and lies on both
// where the host has it; what another has had first he lets be; a third eye sees one crash of it, not two. A slow tap, let go of as he has it by the collar, finishes on both; the two
// copies have it lie at the same place, over his shoulder too, and a slime a splat on both; a kick he cuts short with a roll as it lands goes off on both.
// The reel sent before a kick cannot be spent twice on the guest. A survivor may reel again, and a late death leaves a landed strike alone.
import { check, near, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard' }), [A, B] = R.cells;
await R.start(); const H = A.copy.ed(), C = B.copy.ed(), h1 = H.ED.heroes[0], h2 = H.ED.heroes[1], own = C.ED.heroes[0], pageB = B.copy.page, exe = [A, B].map(c => c.copy.page.window.__edExe);
let each = null; B.after = () => each && each(); const go = ms => R.C.advance(ms), rest = q => { q.vx *= .8; q.vy *= .8; };
const L = H.ED.L, free = (x, y, r) => { for (let a = 0; a < 16; a++) for (let d = 8; d <= r; d += 8) if (!H.botWalkable(L, x + Math.cos(a * Math.PI / 8) * d, y + Math.sin(a * Math.PI / 8) * d)) return false; return true; }; let spot = null; for (let r = 88; r > 50 && !spot; r -= 8) for (let cy = 2; cy < L.h - 2 && !spot; cy++) for (let cx = 2; cx < L.w - 2 && !spot; cx++) if (free(cx * 16 + 8, cy * 16 + 8, r)) spot = [cx * 16 + 8, cy * 16 + 8];
const [x, y] = spot, still = () => { for (const X of [H, C]) for (const h of X.ED.heroes) { h.bot = null; h.inv = 9; h.hp = h.maxHp; } }; for (const m of H.ED.foes) m.alive = false;
const stand = async () => { for (const X of [H, C]) for (const h of X.ED.heroes) if (h.act) h.act = null; Object.assign(h1, { x: x - 30, y: y - 46, vx: 0, vy: 0 }); Object.assign(h2, { x: x - 34, y, vx: 0, vy: 0, facing: 0, aim: 0 }); Object.assign(own, { x: x - 34, y, vx: 0, vy: 0, facing: 0, aim: 0 }); still(); await go(1200); still(); };
const born = (id, dx, dy, hp = 60) => { const m = H.spawnMonster(id, x + dx, y + dy, { instant: true, level: 1 }); m.hp = m.maxHp = hp; m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai: rest }); return m; }, there = m => C.net.W.get('foe', H.net.W.idOf(m)), clear = async () => { for (const m of H.ED.foes) m.alive = false; await go(900); };
const reels = m => { m.hp = m.maxHp * .2; m.reelT = H.game.time + 9; }, key = on => pageB.key(on ? 'keydown' : 'keyup', 'KeyE');
await stand(); await go(1500);

/* ---------- a tap ---------- */
for (const id of ['skeleton', 'slime']) {
  await stand(); const m = born(id, -12, 0); await go(700); reels(m); await go(500); const q = there(m), did = { host: null, own: null, told: 0 }, hp0 = h2.hp = h2.maxHp * .5; let lies = null;
  A.after = () => { if (h2.act && h2.act.name === 'execute' && !did.host) did.host = h2.act.how.slice(); }; each = () => { if (own.act && own.act.name === 'execute' && !did.own) did.own = own.act.how.slice(); if (own.act && own.act.name === 'THR_carry') did.lifted = true; }; const off = H.BUS.on('execute', e => { if (e.m === m) did.told++; }, 'global');
  check(!!own.exeCur && own.exeCur.m === q, `${id}: his copy offers it`, [!!q, own.exeCur && own.exeCur.kind, q && q.act && q.act.name]); key(true); await go(60); key(false); await go(2600); A.after = null; each = null;
  check(did.own && did.host && did.own[0] === did.host[0] && near(did.own[1], did.host[1], .02) && !did.lifted, 'tapped, both copies play the same finisher the same way', did); check(did.told === 1 && !m.alive && !C.ED.foes.includes(q), 'and it falls on both, once', [did.told, m.alive, C.ED.foes.includes(q)]); check(h2.hp > hp0, 'he has his life for it', [hp0, h2.hp]);
  if (id === 'skeleton') { lies = q.lies; check(lies && (lies.paired || lies.dieBy), 'it lies there as it was left', lies); } else check(m.lies.way === 'splat' && q.lies.way === 'splat', 'a splat on both', [m.lies, q.lies]); check(!own.act && !h2.act, 'both are through with it', [own.act && own.act.name, h2.act && h2.act.name]); await clear();
}

/* ---------- a slow tap; the way it goes; a kick cut short ---------- */
for (const [name, force, ms, kind] of [['a slow tap', null, 215, 'husk'], ['over his shoulder', 'over', 60, 'husk'], ['the boot, and he rolls as it lands', 'boot', 60, 'husk'], ['the same with a slime', 'boot', 60, 'slime']]) {
  await stand(); const m = born(kind, -12, 0), cut = force === 'boot'; await go(700); reels(m); await go(500); const q = there(m), did = { own: null, host: null, flew: 0, rolled: false, lay: [null, null], how: '' }; C.ED.L.EXE_seen = new Set(); if (force) exe[1].EXE.force = force;
  A.after = () => { const a = h2.act; if (a && a.name === 'execute' && !did.host) did.host = a.how.slice(); if (a && a.part === 'hurl') did.hurled = true; if (!m.alive && !did.lay[0] && !m.EXE_x) did.lay[0] = [m.x, m.y]; }; each = () => { const a = own.act; if (a && a.name === 'execute') { if (!did.own) did.own = a.how.slice(); if (cut && a.x && a.x.struck && !did.rolled) { did.rolled = true; own.dodges = 2; pageB.key('keydown', 'Space'); } } if (q && !q.alive && !did.lay[1] && !q.EXE_x) did.lay[1] = [q.x, q.y]; };
  H.BUS.on('hurled', e => { if (e.m === m) did.flew++; }, 'global'); H.BUS.on('kill', e => { if (e.tgt === m) did.how = ((e.hit && e.hit.tags) || []).join('+'); }, 'global'); key(true); await go(ms); key(false); await go(300); pageB.key('keyup', 'Space'); await go(2300); exe[1].EXE.force = null; A.after = null; each = null;
  check(did.own && did.host && did.own[0] === did.host[0] && !did.hurled && !m.alive && !C.ED.foes.includes(q), `${name}: finished on both copies, by the same`, [did, m.alive, C.ED.foes.includes(q)]); if (cut) check(did.rolled && did.flew === 1 && /body|fall/.test(did.how), 'it goes off from his boot all the same, and dies of what it meets', did);
  else check(did.lay[0] && did.lay[1] && Math.hypot(did.lay[0][0] - did.lay[1][0], did.lay[0][1] - did.lay[1][1]) < 7, 'and lies at the same place on both', did.lay); await clear();
}

/* ---------- a hold, a walk, a throw ---------- */
{
  await stand(); const m = born('husk', -12, 0), pack = [[56, 0], [66, 9], [66, -9]].map(([a, b]) => born('skeleton', a, b, 4e3)); await go(700); reels(m); await go(500); const q = there(m), seen = { host: new Set(), own: new Set() }; let up = [0, 0], at = [null, null], bad = 0;
  A.after = () => { const a = h2.act; if (a) seen.host.add(a.name + (a.part ? ':' + a.part : '')); if (m.act && m.act.name === 'aloft') up[0]++; if (a && a.to && !at[0]) at[0] = a.to.slice(); }; each = () => { const a = own.act; if (a) seen.own.add(a.name + (a.part ? ':' + a.part : '')); if (q.act && q.act.name === 'aloft') { up[1]++; if (Math.hypot(q.x - own.x, q.y - own.y) > 14 || q.z < 15) bad++; } if (a && a.to && !at[1]) at[1] = a.to.slice(); };
  let crash = 0; const off = H.BUS.on('crashed', e => { if (e.m === m) crash++; }, 'global'); key(true); await go(1500); const high = [m.z, q.z]; pageB.key('keydown', 'KeyD'); await go(300); pageB.key('keyup', 'KeyD'); await go(200); key(false); await go(400); const fly = [m.act && m.act.name, q.act && q.act.name]; await go(2400);
  check(seen.own.has('THR_carry:up') && seen.host.has('THR_carry:up') && !seen.own.has('execute') && !seen.host.has('execute'), 'held, it goes up over his head on both copies', [[...seen.own], [...seen.host]]); check(high[0] > 20 && high[1] > 20 && up[0] > 40 && up[1] > 40 && !bad, 'and is there while he walks', [high, up, bad]);
  check(at[0] && at[1] && near(at[0][0], at[1][0], .2) && near(at[0][1], at[1][1], .2), 'the host throws it where his own copy aimed', at); check(seen.host.has('THR_carry:hurl') && !m.alive, 'thrown it is dead where it comes down', [[...seen.host], m.alive, fly]); check(crash >= 1 && pack.filter(p => p.hp < p.maxHp).length >= 2, 'and its pack has been in its way', [crash, pack.map(p => p.maxHp - p.hp)]);
  check(!C.ED.foes.includes(q) && !own.act && !h2.act, 'nobody has anything in hand after', [own.act && own.act.name, h2.act && h2.act.name]); A.after = null; each = null; await clear();
}

/* ---------- the host's own hero, as the other copy sees him ---------- */
{
  await stand(); const m = born('husk', -6, 0); await go(700); h1.x = x - 30; h1.y = y; h1.facing = h1.aim = 0; reels(m); await go(300); h1.bot = { manual: true, input: Object.assign(H.party.makeInput(), { down: a => a === 'interact' }) }; A.copy.page.window.__edThrow.grab(h1, m); await go(1000); const him = C.ED.heroes.find(h => h !== own), q = there(m), s = him.rigState || {}, over = q && Math.hypot(q.x - him.x, q.y - him.y);
  check(s.hold && !C.rows.holds(s) && q && q.act && q.act.rank === 6 && q.z > 18 && over < 8, 'over his head on this copy too, and no keg painted in his hands', [!!s.hold, s.hold, !!C.rows.holds(s), q && q.act && q.act.name, q && q.z, over]); h1.bot = null; h1.act = null; m.alive = false; await go(900); await clear();
}

/* ---------- another was first ---------- */
{
  await stand(); const m = born('husk', -12, 0); await go(700); reels(m); await go(500); const q = there(m); H.ED.foes.length; const F0 = A.copy.page.window.__edFoe; h1.x = x - 12; h1.y = y - 14; h1.act = { name: 't_carry', t: 0, holds: m, on: true, moveK: 0, cancel: false, rig: {}, update() { return this.on; } }; F0.holdFoe(m, h1); own.exeCur = null; key(true); await go(30); await go(1400); key(false); await go(900);
  check(m.alive && m.act && m.act.by === h1 && (!own.act || !own.act.holds) && !(h2.act && h2.act.holds === m), 'what the host\'s hero has in hand he does not get', [m.act && m.act.name, own.act && own.act.name, h2.act && h2.act.name]); h1.act.on = false; await go(600); await clear();
}
/* ---------- the host's old reel reaches a body just kicked ---------- */
{
  await stand(); const m = born('husk', -12, 0); await go(700); reels(m); await go(500);
  const q = there(m), K = C.net.W.o.kinds.foe, old = H.net.W.o.kinds.foe.pack(m), put = v => K.apply(v, old, 1 / 120, () => 0);
  // One packet, taken before the strike. Try it on the floor as the guest has it, then once the host has it back.
  const landed = () => ({ ...q, ai: { ...q.ai }, st: {}, act: null, exeBy: null, air: false, z: 0, NET_own: C.game.time + 1 });
  const fresh = landed(); put(fresh); check(exe[1].kind(own, fresh) === 'finish', 'a predicted body still offers an unspent reel');
  exe[1].EXE.force = 'boot'; key(true); await go(60); key(false);
  const hit = await R.until(() => own.act?.name === 'execute' && own.act.x?.struck && q.exeBy === own, 2000, 5); exe[1].EXE.force = null;
  if (check(hit && own.act.x.F.id === 'boot', 'the guest has landed the kick', [hit, own.act?.name, own.act?.x?.F?.id])) {
    const v = landed(); put(v); put(v);
    check(!exe[1].kind(own, v) && !(v.reelT > C.game.time), 'an older reel cannot offer a second finisher where the kick lands');
    v.NET_own = 0; put(v); check(exe[1].kind(own, v) === 'finish', 'a survivor back on the host can be finished again');
    // A late death while the guest still holds the victim: losing the pose first must not cancel the landed strike.
    const held = own.act; q.act = null; q.NET_own = 0; put(q); K.gone(q, ['d', 0, 0, 0, 0, 1]);
    check(own.act === held, 'a late death leaves the guest\'s landed strike alone');
  }
}
// Predict the grip and the flight on the guest, never the crawler's decision or the pit's protection.
{
  const interrupted = cell => {
    const X = cell.copy.ed(), F = cell.copy.page.window.__edFoe, h = X.ED.heroes[0];
    const m = X.spawnMonster('crawler', h.x + 10, h.y, { instant: true });
    m.bstPounce = m.ai.cling = true; m.untargetable = false;
    F.foeStops(m);
    F.REG.acts.hurled.end('fell', m, { noHit: true });
    const w = X.spawnMonster('wisp', h.x - 12, h.y, { instant: true });
    w.ai.bank = 2; w.ai.over = 1; F.foeStops(w);
    return [m.bstPounce, m.ai.cling, !!m.THR_void, m.untargetable, w.ai.bank, w.ai.over];
  };
  const host = interrupted(A), guest = interrupted(B);
  check(host[4] === 0 && host[5] === 0 && guest[4] === 2 && guest[5] === 1, 'only the host resets the wisp’s charge when interrupted', [host, guest]);
  check(!host[0] && !host[1] && host[2] && host[3], 'the host stops a pounce and guards the body thrown into a pit', host);
  check(guest[0] && guest[1] && !guest[2] && !guest[3], 'a predicted throw leaves the crawler and the fall to the host', guest);
}
const errs = R.cells.flatMap(c => R.errors(c)), S = C.net.stats; check(!errs.length && !S.faults && !S.bad && !C.HUB.stats.refused, 'no error, no fault, nothing refused', [errs.slice(0, 2), S.faults, S.bad]);
done();
