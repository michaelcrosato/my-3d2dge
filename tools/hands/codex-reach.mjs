// Codex fights at quill range. A foe brought to its knees there must offer both uses
// (23-executions.js, 23b-throw.js), including in a room with a boss. The old takedown, boss,
// unattended pilot and two other heroes have their own reach.
import { game, player, check, done } from './lib.mjs';

const G = await game({ depth: 1, search: '?character=codex', draw: 0 }), { X, ED, h } = G, [x, y] = G.open(5);
const stand = (d, kind = 'husk') => {
  G.clear(); G.put(h, x - 38, y, 0); h.EXE_last = []; h.st = {}; h.cds = {}; h.slotQ = null;
  const m = G.foe(kind, h.x + d, y); m.facing = Math.PI; m.hp = 2; m.reelT = X.game.time + 2;
  return m;
};
const use = player(G, h);
let pages = 0, hits = 0;
G.hear('execute', e => { if (e.h === h && e.how === 'folio') pages++; });
G.hear('hit', e => { if (e.src === h) hits++; });
{
  const m = stand(90); await G.step(40); const read = h.exeCur?.m === m, low = m.rig.head()[2];
  let tick = 0, touch = -1, stood = -1, near = 1e3, step = 0, was = [h.x, h.y];
  const follow = () => {
    tick++; near = Math.min(near, Math.hypot(h.x - m.x, h.y - m.y));
    step = Math.max(step, Math.hypot(h.x - was[0], h.y - was[1])); was = [h.x, h.y];
    if (h.act?.name !== 'THR_grab') return;
    if (stood < 0 && m.rig.head()[2] > low + 6) stood = tick;
    if (touch < 0) for (const joint of ['head', 'shC', 'shL', 'shR', 'handL', 'handR', 'hipC', 'elbowL', 'elbowR']) {
      const [u, v, z] = m.rig.worldOffset(m.rig.J[joint]);
      for (const side of ['L', 'R']) {
        const [a, b, c] = h.rig.hand(side);
        if (Math.hypot(m.x + u - a, m.y + v - b, m.z + z - c) < 4.2) touch = tick;
      }
    }
  };
  use(true); await G.step(7, follow); use(false); await G.step(220, follow);
  check(step < 8 && stood > 0 && touch > 0 && touch <= stood + 3, 'it glides up to the collar and the hand is there as the husk rises', [step, touch, stood]);
  check(read && near < 19 && pages === 1 && h.manuscript === 1 && !m.alive && !h.act, 'from 90 out it closes the gap, draws one foe into the book and earns a page', [read, near, pages, h.manuscript, m.alive]);
}
{
  const m = stand(90); ED.boss = G.foe('husk', x, y + 68); ED.boss.boss = true;
  await G.step(4); const read = h.exeCur?.m === m; let sent = 0;
  G.hear('hurled', e => { if (e.h === h && e.m === m) sent++; });
  use(true); await G.step(105);
  const above = m.act?.name === 'aloft' && m.z > 30 && Math.hypot(m.x - h.x, m.y - h.y) < 10;
  use(false); await G.step(216);
  check(read && above && sent === 1 && !m.alive && !h.act, 'a boss elsewhere in the room leaves it the same hold and release', [read, above, sent, m.alive]);
}
{
  const m = stand(90), I = X.game.input, before = hits;
  await G.step(100, () => { I.lastDevice = 'touch'; });
  check(I.assist && m.alive && h.exeCur?.m === m && hits === before && !h.act, 'even after the time to read it, the touch assist leaves this one to the player', [I.assist, m.alive, hits - before, h.act?.name]);
  m.reelT = 0; await G.step(100, () => { I.lastDevice = 'touch'; });
  check(hits > before && !m.alive, 'when it gets up the same assist strikes it'); I.lastDevice = 'keyboard';
}
{
  const m = stand(90); await G.step(4); const cx = Math.floor(x / 16), cy = Math.floor(y / 16), map = G.L.map, was = map.cell(cx, cy);
  map.set(cx, cy, 1); await G.step(4); const hidden = !h.exeCur;
  map.set(cx, cy, was); await G.step(4); const seen = h.exeCur?.m === m;
  m.x = h.x + 96 + m.r; await G.step(4);
  check(hidden && seen && !h.exeCur, 'no offer through masonry or beyond 95 plus the body', [hidden, seen, !!h.exeCur]);
}
{
  const m = stand(80, 'warden'); m.reelT = 0; m.facing = 0; m.alarmed = false;
  const K = G.page.window.__edExe;
  check(K.kind(h, m) === 'silent' && !K.target(h), 'an unaware back is still a short takedown');
  const boss = stand(92); ED.boss = boss; boss.boss = true; boss.act = { name: 'last' };
  check(!K.target(h), 'a boss at its last keeps its own reach'); boss.x = h.x + 60;
  check(K.target(h)?.m === boss, 'a boss within that reach is offered');
}
{
  const pad = { id: 'Standard Gamepad', connected: true, index: 0, mapping: 'standard', timestamp: 1, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ value: 0, pressed: false })) };
  const navigator = G.page.window.navigator, saved = navigator.getGamepads;
  navigator.getGamepads = () => [pad];
  const m = stand(90); await G.step(6); let angle = null;
  G.hear('hurled', e => { if (e.m === m) angle = e.ang; });
  const hold = on => { pad.buttons[10] = { value: +on, pressed: on, touched: on }; pad.timestamp++; };
  hold(true); await G.step(90);
  const above = m.act?.name === 'aloft'; [pad.axes[2], pad.axes[3]] = X.game.view.groundDirToScreen(0, 1); pad.timestamp++;
  await G.step(20); hold(false); await G.step(170);
  check(above && angle !== null && Math.abs(angle - Math.PI / 2) < .1, 'L3 lifts from 90 away, the right stick sends it across the original line', [above, angle]);
  navigator.getGamepads = saved;
}
{
  const m = stand(90); X.bot(true); await G.step(12);
  check(!m.exeBy && h.act?.name !== 'execute', 'the unattended pilot cannot begin one from 90 away', h.act?.name);
}
{
  const m = stand(90), by = G.hand(h), seat = X.party.add({ character: 'wanderer' }), friend = G.hs[1];
  G.put(friend, h.x - 12, y); X.party.kill(1); G.put(friend, h.x - 12, y); await G.step(3);
  const raise = /Raise/.test(X.party.promptOf(h) || '');
  by.aimAt = [m.x, m.y]; await G.step(3);
  check(seat && raise && h.exeCur?.m === m, 'the fallen friend wins until Codex points at the distant knee', [raise, !!h.exeCur]);
}
for (const search of ['?character=wanderer', '?character=dan', '?character=codex&moves=off']) {
  const P = await game({ depth: 1, search, draw: 0 }), [x0, y0] = P.open(4), hero = P.h;
  P.put(hero, x0, y0, 0); const m = P.foe('husk', x0 + 50, y0); m.reelT = P.X.game.time + 3; m.hp = 1; await P.step(2); const out = !hero.exeCur;
  m.x = x0 + 39; await P.step(2); check(out && hero.exeCur?.m === m, search + ' keeps the original reach', [out, !!hero.exeCur]);
}
done();
