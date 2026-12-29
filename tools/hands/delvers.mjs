// A10g. A traveller's hand, not a weight over the head. One party and three bodies on the same open floor.
// node tools/ed-hands-test.mjs delvers
import { game, tap, check, player, done } from './lib.mjs';
const G = await game({ depth: 4, heroes: 3, draw: 0 }), { X, ED, L, hs } = G, D = G.page.window.__edDelvers, [x, y] = G.open(3);
if (!check(D && D.free, 'a release can be followed all the way to the stone')) done();
const reset = (id, h, lie) => {
  G.clear(); L.DLV = null; L.mechs.length = 0;
  for (const [i, q] of hs.entries()) { G.put(q, x, y + (q === h ? 0 : 32 + 9 * i), 0); G.hand(q); q.inv = 0; q.dodgeQ = q.dodgeT = 0; }
  return D.free(L, id, h, { x: x + 16, y, facing: Math.PI, lie });
};
const both = (h, d) => { const c = d.contact; if (!c || c.w < .99) return null; const p = D.hand(h.rig, 'hand' + c.side), q = c.other ? D.hand(d.rig, 'hand' + c.other) : c.at; return Math.hypot(...p.map((v, i) => v - q[i])); };
for (const [i, h] of hs.entries()) {
  const d = reset(i === 2 ? 2 : i, h, i === 1 ? 'seat' : undefined), key = h.character;
  const I = G.hand(h); I.lastDevice = ['keyboard', 'pad', 'touch'][i]; I.assist = i === 2;
  await G.step(12); check(X.hands.useOf(h) === d.use && !L.HME_returned, key + ' sees a way to help before anything is earned');
  await tap(G, h); const pose = new Set(); let gap = 0, arms = 0, knees = 0;
  const grip = () => { const v = both(h, d); if (v !== null) { gap = Math.max(gap, v); if (d.contact.other) arms++; else knees++; } };
  await G.step(160, () => { pose.add(h.rigState.pair); grip(); });
  check(pose.has(i === 1 ? 'helpUp' : 'hug') && pose.has('pickUp.up') && d.phase === 'walk' && D.carrying(h) === d && !h.act, key + ' thanks, steps in and lifts without holding the button', [...pose]);
  const ally = hs[(i + 1) % 3]; G.put(ally, h.x - 19, h.y + 4);
  const foe = G.foe('husk', h.x - 12, h.y - 3), ahead = G.foe('husk', h.x + 25, h.y), hp = ahead.hp;
  check(X.party.target(foe) === h, 'an awake pack hunts the carrier even with a nearer hero');
  G.press(h, 'dodge'); const rolls = h.dodges;
  await G.step(30, grip);
  check(h.dodges === rolls && h.dodgeT <= 0 && !(h.dodgeQ > 0) && d.phase === 'walk', key + ' cannot roll and spends no dodge');
  check(foe.hp < foe.maxHp && ahead.hp === hp, 'the passenger strikes back only behind the hero', [foe.hp, ahead.hp]);
  G.hold(h, 's0'); G.push(h, 1, 0); await G.step(82, k => { if (k % 15 === 0) G.press(h, 's0'); grip(); });
  check(ahead.hp < ahead.maxHp && d.phase === 'walk' && knees > 90 && (i !== 1 || arms > 10) && gap < 1.5, key + ' fights with the right and keeps hold with the left', [ahead.hp, knees, arms, gap]);
  const u = h.slots.indexOf('leap') < 0 ? 5 : h.slots.indexOf('leap'), original = h.slots[u]; h.slots[u] = 'leap'; h.skills.leap = { rank: 1 };
  const ember = h.ember; X.useSlot(h, u); h.slots[u] = original;
  check(h.ember === ember && !h.cds.leap && h.act?.skill !== 'leap', 'a leap spends nothing and stays out of the queue');
  G.press(h, 'interact'); const to = await G.until(() => d.phase === 'down', 20); G.hold(h, 's0', false); G.push(h, 0, 0); await G.step(82);
  check(d.phase === 'free' && !d.carrier && X.botWalkable(L, d.x, d.y) && !h.act?.delver, key + ' sets them down even with attack held', [d.phase, h.act?.name, to, X.party.promptOf(h), X.hands.useOf(h)?.thing?.kind]);
  ED.foes.length = 0; G.put(ally, d.x - 13, d.y, 0); await G.step(8); await tap(G, ally); await G.step(84);
  check(D.carrying(ally) === d && !D.carrying(h) && d.phase === 'walk', 'another hero can take the next stretch', [ally.character, d.phase, X.party.promptOf(ally)]);
  const by = i === 1 ? -1 : 1, start = ally.y; G.push(ally, 0, by); await G.step(26); G.push(ally, 0, 0);
  check((ally.y - start) * by > 6 && Math.abs(d.y - ally.y) < 14 && D.carrying(ally) === d, 'the passenger stays on through a turn across the screen');
  const block = i === 0 && G.thing({ kind: 'pillar', x: d.x, y: d.y, solid: true, r: 4 });
  const head = () => d.z + d.rig.worldOffset(d.rig.J.head)[2]; let last = head(), low = last, jump = 0;
  const fall = () => { const z = head(); jump = Math.max(jump, Math.abs(z - last)); last = z; low = Math.min(low, z); };
  ally.inv = 0; X.dealDamage(ally, { amount: 1, el: 'phys', var: 0, crit: false, kb: 0, knockdown: true }); fall(); await G.step(63, fall);
  check(!d.carrier && d.phase === 'free' && !d.z && X.botWalkable(L, d.x, d.y) && (!block || Math.hypot(d.x - block.x, d.y - block.y) >= block.r + d.r), 'a fall leaves the traveller on clear land');
  check(low > 3 && jump < 5, 'no head below the paving, even in the first frame of the blow', [low, jump]);
  if (block) block.dead = true;
  G.put(h, d.x, d.y + 14, -Math.PI / 2); await G.step(6); await tap(G, h); await G.step(95);
  check(d.carrier === h && d.phase === 'walk', key + ' can lift again from the other side after the fall', [d.phase, X.party.promptOf(h)]);
}
{
  const [a, b] = hs, d = reset(0, a); G.put(b, x + 22, y + 6); const p = player(G, a), q = player(G, b);
  await G.step(22); p(true); q(true); await G.step(2); p(false); q(false);
  check(d.carrier === a && a.act?.delver === d && !b.act?.delver, 'two real presses in one step still have one owner');
}
for (const h of hs) {
  const d = reset(5, h);
  await G.step(2); await tap(G, h); await G.step(120);
  if (h === G.h) {
    h.bot.input.lastDevice = 'touch'; G.press(h, 'dodge'); await G.step(2);
    const line = X.party.promptOf(h), note = G.page.window.__edUI.feed.quick.at(-1)?.text;
    check(/Tovi/i.test(note) && /wait/i.test(line) && !line.includes(note), 'the blocked roll explains why, without repeating the Wait prompt', [line, note]);
  }
  let gap = 0, n = 0, run = 0;
  G.push(h, 1, 0); await G.step(138, k => {
    const v = both(h, d); if (v !== null) { gap = Math.max(gap, v); n++; }
    if (Math.hypot(d.vx, d.vy) > 54) run++;
    if (k === 50) G.push(h, -1, 0);
    if (k === 75) G.hold(h, 's0');
  });
  G.hold(h, 's0', false); G.push(h, 0, 0);
  check(d.phase === 'walk' && d.z === 0 && run > 22 && n > 122 && gap < 1.4, 'Tovi follows ' + h.character + ' by hand through a reversal and a blow', [d.phase, run, n, gap]);
}
{
  const h = hs[0], d = reset(4, h); await G.step(2); await tap(G, h); await G.step(160);
  let n = 0; G.hear('delverHome', () => n++); const e = L.exit; h.x = e.x + 10; h.y = e.y; e.open = true; await G.step(5);
  check(L.HME_returned && n === 1 && !D.carrying(h) && hs.every(q => G.page.window.__edLost.here(q, d.id)), 'the stone answers once for the whole party', [d.phase, n]);
}
done();
