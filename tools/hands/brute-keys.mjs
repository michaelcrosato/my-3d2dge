// A knee and a dazed giant, keys and buttons as the player reads them. A powerful first blow, in a crowd or from
// a second seat, and the ways a hero may turn down the opening. node tools/ed-hands-test.mjs brute-keys
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 6, draw: 0 }), { X, E, h } = G, W = G.page.window, H = W.__edHold, tips = W.__edTips;
const [x, y] = G.open(6), notices = W.__edUI.feed.top, I = X.game.input;
G.put(h, x, y, 0); h.bot = null; h.inv = 99; h.tips = []; X.UI.cardT = 0;
const giant = G.foe('brute', x + 18, y); H.dazed(giant, 5); await G.step(10);
const climb = giant.HLD_use?.tip?.[1];
G.clear(); for (const deed of ['finish', 'finish:2', 'finish:3']) tips.did(h, deed);
check(tips.finishes(h) === 3 && !tips.knows(h, 'hurl'), 'this hero has finished three foes and has yet to throw');
const a = G.foe('husk', x + 18, y); a.hp = a.maxHp * .1; a.reelT = X.game.time + 9;
G.foe('husk', x + 60, y); await G.step(9);
const hurl = W.__edTips.S.q.find(q => q.id === 'hurl')?.text || notices.find(n => n.tip === 'hurl')?.text;
check(!!climb && !!hurl && X.UI.promptVerb === 'Execute', 'both tips asked for, the button says Execute');
const text = E.font.text;
try {
  for (const [device, key] of [['touch', 'EXECUTE'], ['keyboard', 'E'], ['gamepad', 'L3']]) {
    const words = [];
    E.font.text = function(g, s, ...rest) { words.push(String(s).toUpperCase()); return text.call(this, g, s, ...rest); };
    for (const line of [climb, hurl]) {
      // Like TIP_say, resolve the queued lesson on the device that actually displays it.
      I.lastDevice = device; notices.length = 0;
      W.__edUI.notify(typeof line === 'function' ? line() : line || '', '#fff', 4); if (notices[0]) notices[0].t = .4;
      X.game.advance(1 / 120, { draw: true });
    }
    const actual = words.filter(s => /HOLD |DAZED GIANT/.test(s));
    check(actual.some(s => s.includes('HOLD ' + key + ' ')) && actual.some(s => s.includes('DAZED GIANT') && (device === 'touch' ? s.endsWith('CLIMBED') : s.includes('(' + key + ')'))),
      device + ': the hold names its button, the climb asks for a key only where there is one', actual);
  }
} finally { E.font.text = text; }

G.clear(); G.hand(h);
const hit = (m, opts = {}) => X.dealDamage(m, { amount: 451, el: 'phys', var: 0, crit: false, kb: 0, src: h, ...opts });
const make = () => {
  const m = G.foe('brute', x + 20, y, { hp: 1000 }); m.armor = 0;
  G.L.HLD_next = 0; return m;
};
const skill = h.slots[0]; h.skills[skill].mastery = 10;
const prone = make();
hit(prone, { amount: 2, kb: 60, up: 200 });
await G.until(() => prone.act?.name === 'floored', 300);
hit(prone, { amount: 700 });
check(prone.act?.name === 'floored' && prone.hp === 500, 'on the floor already, the blow leaves it there to get up first', [prone.hp, prone.act?.name]);
await G.until(() => H.open(prone), 400);
check(prone.act?.name === 'dazed' && H.open(prone), 'the climb offered as it gets to its feet'); G.clear();
const big = make(); hit(big, { skill });
const num = big.numQ?.p, screenX = t => X.game.view.p(t.x, t.y, 0)[0];
check(num && Math.abs(screenX(big) - screenX(num)) >= 19, 'the number rises beside the key', num && (screenX(big) - screenX(num)));
check(big.hp === 500, 'the mastery that takes it through half life leaves it there too', big.hp);
await G.step(5); check(H.open(big), 'his back offered after a mastered blow'); G.clear();
for (const [why, on, off] of [
  ['zero in Settings', () => { X.TUNE.bruteReel = 0; }, () => { X.TUNE.bruteReel = 3; }],
  ['the moves off', () => { X.MOV.off = true; }, () => { X.MOV.off = false; }],
  ['the opening giant', m => { G.L.OPN_B = m; }, () => { delete G.L.OPN_B; }],
  ['a show that did not ask', () => { G.ED.staged = { S: {} }; }, () => { G.ED.staged = null; }]
]) {
  const m = make(); on(m); hit(m, { amount: 700 }); off(); await G.step(3);
  check(m.hp === 300 && !H.open(m), why + ': no hand on the scales', m.hp); G.clear();
}
// On the ice, among the gears and in the nave, a Brute that can really fight back and not just a figure on a stage.
for (const depth of [6, 9, 12]) {
  const Q = await game({ depth, draw: 0 }), [u, v] = Q.open(4), q = Q.h, K = Q.page.window.__edHold;
  Q.put(q, u, v, 0); q.inv = 99;
  const m = Q.foe('brute', u + 20, v, { mind: true, hp: 1000 }); m.armor = 0;
  Q.X.dealDamage(m, { src: q, amount: 900, el: 'phys', var: 0, kb: 0, crit: false });
  await Q.step(8);
  check(Q.L.depth === depth && q.HND_u?.id === 'ride' && K.open(m), 'depth ' + depth + ': a blow that would nearly slay it offers the climb', [m.hp, m.act?.name, q.act?.name, q.HND_u?.id]);
}
done();
