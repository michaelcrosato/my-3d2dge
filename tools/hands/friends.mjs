// A fallen hero and the friend who comes for them. The first press, their bodies at every step and what the rest of the party can still do.
import { game, check, near, done, player } from './lib.mjs';
const G = await game({ heroes: 4, draw: 0 }), { X, ED, hs } = G, P = X.party, [x, y] = G.open(), say = h => P.promptOf(h) || '';
const gap = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), hand = u => u.rig.hand('R');
const rest = () => {
  G.clear(); for (let i = 0; i < hs.length; i++) { const u = hs[i]; if (u.dead) X.reviveHero(u); u.HFL_up = null; u.dodgeT = 0; G.hand(u); G.put(u, x - 52 + i * 30, y + 75, 0); }
};
const fall = (h, f, d = 12) => { G.put(h, x, y, 0); G.put(f, x + d, y, Math.PI); P.kill(hs.indexOf(f)); G.put(f, x + d, y, Math.PI); };
const events = []; G.hear('heroRaise', e => events.push(e));
for (let i = 0; i < 3; i++) {
  const h = hs[(i + 1) % 3], f = hs[i]; rest(); fall(h, f, 30); await G.step(200); const from = f.x, z = f.rig.J.head[2]; await G.step(90);
  check(f.dead && from - f.x > 4 && f.x > x + 12 && z < 18, f.character + ' comes towards help low on the floor', [from - f.x, f.x - x, z]);
  const first = await G.until(() => /Raise/.test(say(h)), 220); G.hold(h, 'interact'); await G.step();
  const go = h.act?.name, start = X.game.time, seen = events.length, life = f.potions = 2; let worst = 0, on = 0, lo = 99, hi = 0;
  const waited = await G.until(() => {
    if (h.rigState?.handR >= .99 && f.rigState?.handR >= .99) { on++; const a = hand(h), b = hand(f); worst = Math.max(worst, gap(a, b)); lo = Math.min(lo, a[2]); hi = Math.max(hi, a[2]); }
    return !f.dead;
  }, 210);
  G.hold(h, 'interact', false);
  check(first >= 0 && go === 'PTY_raise' && near(X.game.time - start, X.TUNE.coopRaise * .6, .01) && f.alive && !f.dead && f.potions === life && near(f.hp / f.maxHp, X.TUNE.coopRaiseLife, .01) && events.length === seen + 1 && events.at(-1).by === h, h.character + ' pulls ' + f.character + ' up in 60% of the old time', [first, go, waited, X.game.time - start, f.hp, f.potions]);
  check(on > 27 && worst < .4 && hi - lo > 6, 'one continuous grip, up from the floor', [on, worst, lo, hi]);
  await G.step(18);
}
rest(); const [a, b, c, d] = hs; fall(a, b); G.put(c, x + 24, y); P.split(true); await G.step();
const hit = player(G, a), other = player(G, c), offered = [say(a), say(c)]; hit(true); other(true); await G.step(20);
check(offered.every(s => /Raise/.test(s)) && [a, c].filter(h => h.act?.atUse?.raise).length === 1, 'two first presses in a split give the fallen friend to one pair of hands', [offered, a.act?.name, c.act?.name]);
hit(false); other(false); await G.step(8); check(!a.act && !c.act && b.dead, 'both let go and the friend is still down', [a.act?.name, c.act?.name]);
// The pair step apart to reach down. Let go before or after the clasp and press again without moving.
// A foe at the helper's feet must not get this second press just because the animation put the two friends apart.
P.split(false);
for (const [steps, wait] of [[26, 4], [39, 8], [39, 54], [60, 12]]) {
  rest(); fall(b, c, 6); const lift = player(G, b); await G.step(4); lift(true); await G.step(steps);
  const pulling = b.act?.atUse?.of === c, away = Math.hypot(c.x - b.x, c.y - b.y), m = G.foe('husk', b.x - 18, b.y); m.reelT = X.game.time + 4;
  G.put(a, c.x + (wait > 30 ? 35 : 21), c.y); lift(false); await G.step(wait); const offered = say(b), far = say(a);
  lift(true); await G.step(); const again = b.act?.atUse?.of === c; await G.step(115); lift(false); await G.step(2);
  check(pulling && away > 18 && /Raise/.test(offered) && !/Raise/.test(far) && again && !c.dead && m.alive && !m.exeBy,
    'Codex can start the pull again from the step it took (' + steps + ' down, ' + wait + ' up)', [away, offered, far, again, c.dead, b.act?.name]);
}
rest(); P.split(false); fall(a, b); G.hold(a, 'interact'); await G.step(54); a.react({ amount: 1, dmg: 1, kb: 0 }); const broken = !a.act; await G.step(64); const still = b.dead; await G.step(70); G.hold(a, 'interact', false);
check(broken && still && !b.dead, 'a hit breaks the grip and the same press starts it over', [broken, still, !!b.dead]);
rest(); fall(a, b); G.hold(a, 'interact'); await G.step(40); G.hold(a, 'dodge'); await G.step(); const rolled = !!(a.dodgeT > 0 || a.act?.dodges) && b.dead; G.hold(a, 'dodge', false); G.hold(a, 'interact', false); await G.step(70);
check(rolled && b.dead, 'a roll still breaks it');
rest(); fall(a, b, 34); const cx = Math.floor(x / 16) + 1, cy = Math.floor(y / 16), old = G.L.map.cell(cx, cy); G.L.map.set(cx, cy, 1); await G.step(400);
check(b.dead && b.x > x + 24 && !/Raise/.test(say(a)), 'no crawl through a wall', b.x - x); G.L.map.set(cx, cy, old);
rest(); G.put(a, x, y); G.put(b, x + 12, y); await G.step(2); const plain = say(a); X.BUS.emit('bossDown', { m: { x, y, boss: true, bosOwnDeath: true } }); await G.step(2);
const victory = say(a); G.hold(a, 'interact'); await G.step(); G.hold(a, 'interact', false); let palms = 0, above = 0; await G.step(150, () => {
  if (a.rigState?.handR >= .99 && b.rigState?.handR >= .99 && gap(hand(a), hand(b)) < .4) { palms++; above = Math.max(above, hand(a)[2]); }
});
check(/lift/i.test(plain) && /five/i.test(victory) && palms >= 5 && above > 31 && !a.act && !b.act && /lift/i.test(say(a)), 'one tap after a boss and their palms meet high over their heads, then the old lift is back', [plain, victory, palms, above, a.act?.name, b.act?.name, say(a)]);
rest(); fall(a, d); G.hold(a, 'interact'); await G.step(45); const started = a.act?.name; P.remove(3); await G.step(4); G.hold(a, 'interact', false);
check(started === 'PTY_raise' && !a.act && !hs.includes(d), 'the one being raised leaves and the grip is gone');
rest(); G.put(a, x, y, 0); const seat = P.add({ character: 'codex' }); G.hand(seat); G.put(seat, x + 12, y, Math.PI); await G.step(2);
const offeredAgain = say(a); G.press(a, 'interact'); await G.step(46); const joined = a.act?.name === 'FRD_five' && seat.act?.name === 'FRD_five';
P.kill(3); await G.step(6); check(/five/i.test(offeredAgain) && joined && seat.dead && seat.lies?.dieBy && !seat.lies?.paired && !a.act, 'a seat joining after a victory can celebrate, and a fatal hit mid-clap still brings them down normally', [offeredAgain, joined, seat.lies?.dieBy, seat.lies?.paired, a.act?.name]);
const O = await game({ heroes: 2, search: '?moves=off', draw: 0 }), [h, f] = O.hs, [ox, oy] = O.open(); O.put(h, ox, oy); O.put(f, ox + 38, oy); O.X.party.kill(1); O.put(f, ox + 38, oy); await O.step(300); const distance = f.x - h.x; O.put(h, f.x - 12, f.y); O.hold(h, 'interact'); await O.step(123); const kneel = f.dead && h.act?.name === 'PTY_raise' && h.act.rig?.pose === 'kneel'; await O.step(61);
check(near(distance, 38) && kneel && !f.dead && f.act?.name === 'PTY_up', 'with moves off they wait, kneel and rise as before', [distance, kneel, f.act?.name]);
done();
