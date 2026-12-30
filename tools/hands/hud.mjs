// The depth card gives way to a real fight. What the last three hits can say about a death, in every layout.
import { game, player, check, done } from './lib.mjs';

for (const opening of [false, true]) {
  const G = await game({ depth: opening ? 1 : 4, search: '?opening=on', draw: 0 }), { X, h } = G, U = X.UI;
  player(G, h); const [x, y] = G.open(3); G.put(h, x, y);
  const m = G.foe('husk', x + 40, y); m.ai.aware = false;
  await G.step(24); const t = U.cardT; m.ai.aware = true; m.x = x + 96;
  await G.step(2); const fight = U.cardT;
  U.cardT = t; G.clear(); h.inv = 0;
  X.dealDamage(h, { amount: 3, el: 'phys', src: null, kb: 0, var: 0 }); await G.step(2);
  check(h.hp < h.maxHp && (opening ? U.card.dur === 2.6 && t > 2 && fight > t - .05 && U.cardT > t - .05 : t > 4 && fight <= 0 && U.cardT <= 0),
    opening ? 'the short opening card stays' : 'an unaware foe leaves time to read, an alert one at 96 or a distant hit clears the card', [t, fight, U.cardT, h.hp, h.maxHp]);
}

for (const [width, height, device] of [[1280,720,'mouse'], [1920,1080,'gamepad'], [640,360,'touch'], [390,844,'touch']]) {
  const G = await game({ depth: 4, size: [width, height], draw: 0 }), { X, h, E } = G, { game: g, UI, BUS } = X;
  player(G, h); g.input.lastDevice = device;
  const labels = [], say = E.font.text;
  E.font.text = function (ctx, s, x, y, c, o) { labels.push({ s, x, y, end: x + E.font.width(s, o) }); return say.apply(this, arguments); };
  const draw = blows => {
    const hit = (name, dmg) => ({ srcName: name, el: 'phys', dmg });
    for (const [name, dmg] of blows) BUS.emit('hurt', { tgt: h, dmg, hit: hit(name, dmg) });
    const last = hit('Bonethrower', 10);
    BUS.emit('hurt', { tgt: h, hit: last, dmg: 10 }); h.alive = false; h.dead = true; BUS.emit('heroDie', { h, hit: last });
    if (!UI.modal) UI.open('death');
    labels.length = 0; g.advance(1 / 60, { draw: true });
    const before = labels.find(l => l.s === 'BEFORE:'), row = labels.filter(q => q.y === before?.y && q.x >= before.x);
    return { row, end: (g.W + UI.panels.death.w(g.W)) / 2 - 7, killer: labels.some(q => q.s === 'Bonethrower') };
  };
  const a = draw([['Zergrim the Rotten',39], ['Bonethrower',10]]), b = draw([['Zergrim the Rotten',20], ['Husk',8], ['Frostbone',7], ['Husk',6]]), c = draw([['Husk',7], ['Husk',6], ['Husk',19], ['Frostbone',8]]);
  const told = (v, n) => v.killer && v.row.some(q => q.s.toUpperCase() === n + ' FROM ZERGRIM THE ROTTEN') && v.row.every((q, i) => q.end <= v.end && (!i || q.x > v.row[i - 1].end));
  check(told(a, 39) && told(b, 20) && c.row.length === 4 && !c.row.some(q => /from/i.test(q.s)), width + ' names the hard blow before the last, from twice its damage on', { a, b, c });
  const record = () => labels.some(q => /DEEPEST/.test(q.s));
  const depth = record();
  X.ED.mode = 'proving'; draw([]);
  check(depth && !record() && labels.some(q => q.s === 'PROVING'), width + ' reports a depth record in the descent alone, keeping the arena time clear', labels.filter(q => /DEEPEST|PROVING/.test(q.s)));
}
done();
