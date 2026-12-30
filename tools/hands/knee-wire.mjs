// A guest's Codex from quill range (23-executions.js, 98-net.js). Check the actual button on both
// copies. The first tap at 90 is also within the old host's allowance for lag, so try the outer edge
// separately for the grab, the Brute's spring and the direct finisher on something too heavy to lift.
import { check, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';

const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 11, search: '&hubgoal=9', scenario: 'standard', draw: 0 }), [A, B] = R.cells;
await R.start();
const H = A.copy.ed(), C = B.copy.ed(), [host, guest] = H.ED.heroes, own = C.ED.heroes[0], L = H.ED.L;
const go = ms => R.C.advance(ms), key = on => B.copy.page.key(on ? 'keydown' : 'keyup', 'KeyE');
const lane = () => {
  for (let j = 3; j < L.h - 2; ++j) for (let i = 1; i < L.w - 8; ++i) {
    const x = i * 16 + 8, y = j * 16 + 8;
    if (Array.from({ length: 16 }, (_, n) => x + 8 * n).every(u => [-16, 0, 16].every(v => H.botWalkable(L, u, y + v))) && L.map.los(x, y, x + 120, y)) return [x, y];
  }
  throw Error('no clear lane');
};
const [x, y] = lane(), still = q => { q.vx = q.vy = 0; };
const stand = () => {
  for (const m of H.ED.foes) m.alive = false;
  for (const h of [host, guest, own]) Object.assign(h, { x, y: y - (h === host ? 16 : 0), vx: 0, vy: 0, aim: 0, facing: 0, bot: null, inv: 20, hp: h.maxHp });
};
stand(); await go(2400); stand();
check(guest.character === 'codex' && own.character === 'codex' && own.pid === guest.pid, 'the guest is Codex here and there');
for (const [kind, d] of [['tap', 90], ['throw', 98], ['heavy', 98], ['brute', 100]]) {
  stand(); await go(1000);
  const m = H.spawnMonster(kind === 'brute' ? 'brute' : 'husk', x + d, y, { instant: true, level: 1 });
  m.arch = Object.assign(Object.create(m.arch), { ai: still }); m.facing = Math.PI; m.hp = 2;
  await go(750);
  const q = C.net.W.get('foe', H.net.W.idOf(m));
  if (kind === 'heavy') m.mass = q.mass = 3;
  if (kind === 'tap') {
    const id = H.net.W.idOf(m), args = [id, m.x, m.y, 0];
    check(!H.net.DID.THR_grab.go(guest, args) && !guest.act && !m.exeBy, 'a press before a reel gets no grab');
  }
  const took = [new Set(), new Set()], death = [], sent = [];
  A.after = () => { if (guest.act) took[0].add(guest.act.name); }; B.after = () => { if (own.act) took[1].add(own.act.name); };
  H.BUS.on('execute', e => { if (e.m === m) death.push(e.h); }, 'global');
  H.BUS.on('hurled', e => { if (e.m === m) sent.push(e.h); }, 'global');
  m.reelT = H.game.time + 2;
  const visible = await R.until(() => own.exeCur?.m === q, 740, 8);
  if (kind === 'tap') {
    const shield = [m, q].map(a => [a.act?.name, a.act?.noHit, a.act?.noTarget]);
    const echo = C.net.X.echoes, ember = own.ember = 0;
    C.dealDamage(q, { src: own, amount: 10, skill: 'cx_quill', tags: ['proj'] });
    check(visible && shield.every(([a, b, c]) => a === 'reeling' && b && c), 'the key and the same protected knee reach the guest', shield);
    check(echo === C.net.X.echoes && ember === own.ember, 'a shot passing through it gives no flash or predicted ember', [echo, C.net.X.echoes, own.ember]);
  }
  await go(270);
  if (kind === 'tap') {
    const late = H.dealDamage(m, { src: host, amount: 8, crit: false, tags: ['proj'] });
    check(m.alive && !late, 'the host gives the guest time to see the key and press before another shot can kill it');
  }
  key(true); await go(kind === 'throw' ? 1050 : 70); key(false); await go(2700);
  A.after = B.after = null;
  const how = kind === 'throw' ? 'THR_carry' : 'execute', events = kind === 'throw' ? sent : death;
  check(visible && took.every(s => s.has(how)) && events.length === 1 && events[0] === guest && !m.alive && !C.ED.foes.includes(q) && !own.act && !guest.act,
    kind + ' at ' + d + ' starts on both and is counted once by the host', [visible, took.map(s => [...s]), death.length, sent.length, m.alive, own.act?.name, guest.act?.name]);
}
const errors = R.cells.flatMap(c => R.errors(c));
check(!errors.length && !C.net.stats.faults && !C.net.stats.bad && !C.HUB.stats.refused, 'no fault on either copy', errors.slice(0, 2));
done();
