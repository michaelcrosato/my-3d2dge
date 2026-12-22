// One owner of a foe's body (src/emberdeep/30-foe-acts.js, part 1 and 2): an act takes it, stops what it was about, runs in one
// place, and lets go through end() alone, whatever ends it: its length, its own update, a higher one, a death, a pit, a boss's
// next phase, the level's end. Its flags each do what they say. What it wears is laid row over row, and with nothing on it a
// body wears what it wore before there were acts. What is dear is for the dozen nearest.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 1 }), { h, X, ED } = G, F = G.page.window.__edFoe, [x, y] = G.open(5);
const kind = (id, o) => { X.REG.foeActs[id] = Object.assign({ id }, o); return id; }, far = () => G.put(h, x - 70, y, 0);
check(!!F, 'the acts are there', 'no __edFoe'); far();

// its life
kind('t_lie', { rank: 3, noMind: true, noPush: true, wear: { rig: (m, u) => ({ down: 1 - u }) } });
let told = [], m = G.foe('husk', x, y), a = F.foeAct(m, { name: 't_lie', dur: .5, end: (why, q) => told.push([why, q === m]) });
check(a && m.act === a && a.noMind && a.noPush && !a.noFall, 'an act has the body, with its kind\'s flags', a && [a.noMind, a.noPush, a.noFall]);
await G.step(30); check(near(a.u, .5, .03) && F.foeWears(m).down < .55, 'half way through it is half up', [a.u, F.foeWears(m).down]);
await G.step(33); check(!m.act && told.length === 1 && told[0][0] === 'done' && told[0][1], 'its length over it lets go, and says so once', told);
told = []; F.foeAct(m, { name: 't_lie', end: w => told.push(w) }); await G.step(120); check(m.act && !told.length, 'with no length it stays until it is ended', told); F.endFoeAct(m); check(!m.act && told.join() === 'done', 'and ends by a word', told);
let n = 0; F.foeAct(m, { name: 't_lie', dur: 9, update: () => ++n < 5 }); await G.step(20); check(n === 5 && !m.act, 'its own update says when it is over', n); n = 0; F.foeAct(m, { name: 't_lie', dur: .1, update: () => { n++; } }); await G.step(20); check(n > 9 && n < 14 && !m.act, 'one that says nothing leaves that to its length', n);

// rank
kind('t_low', { rank: 1 }); kind('t_high', { rank: 6, noMind: true }); told = [];
F.foeAct(m, { name: 't_high', end: w => told.push('high ' + w) }); check(F.foeAct(m, { name: 't_lie' }) === null && m.act.name === 't_high', 'a lower one is refused'); F.endFoeAct(m, 'let go');
F.foeAct(m, { name: 't_low', end: w => told.push('low ' + w) }); F.foeAct(m, { name: 't_high' }); check(told.join() === 'high let go,low act' && m.act.name === 't_high', 'a higher one ends what there was', told); F.endFoeAct(m);
told = []; F.foeAct(m, { name: 't_lie', end: () => { told.push('a'); F.foeAct(m, { name: 't_high' }); } }); check(F.foeAct(m, { name: 't_lie' }) === null && m.act.name === 't_high', 'one that begins another as it ends has its way', m.act && m.act.name); F.endFoeAct(m);
check(F.foeAct(m, { name: 'no such' }) === null && !m.act, 'a kind there is none of takes nothing');

// what it was about is over: the warning on the floor, the blow, the turn to attack, each kind of mind
for (const id of ['husk', 'slime', 'crawler', 'webspinner', 'burrower', 'cultist', 'brute', 'duelist', 'monk', 'bat', 'imp', 'bloater', 'eye', 'wisp', 'bonethrower', 'warden']) {
  if (!X.REG.archetypes[id]) continue; G.clear(); G.put(h, x, y, 0); const q = G.foe(id, x + 40, y, { mind: true }); let busy = 0; q.cool = 0;
  const on = () => q.atk || q.sp || q.tok || ED.fx.some(f => f.kind === 'tele' && f.owner === q) || ['charge', 'spit', 'swell', 'cast', 'rite', 'beam'].some(k => q.ai[k] && q.ai[k] !== 0);
  for (let i = 0; i < 1500 && !busy; i++) { h.hp = h.maxHp; h.inv = 1; if (i % 200 === 199) G.put(h, q.x + (i % 400 > 200 ? 26 : 60), q.y, 0); await G.step(1); if (on()) busy = i + 1; }
  F.foeAct(q, { name: 't_lie' }); const under = !!q.untargetable, tele = ED.fx.filter(f => f.kind === 'tele' && f.owner === q && !f.cancelled).length, left = on() && !ED.fx.some(f => f.kind === 'tele' && f.owner === q);
  await G.step(60); const at = [q.vx, q.vy]; F.endFoeAct(q); let again = 0; for (let i = 0; i < 1800 && !again; i++) { h.hp = h.maxHp; h.inv = 1; if (i % 200 === 199) G.put(h, q.x + (i % 400 > 200 ? 26 : 60), q.y, 0); await G.step(1); if (on()) again = i + 1; }
  if (!check(busy && !tele && !left && Math.hypot(...at) < 5 && !under && again, `a ${id}: what it was about is over, and once free it fights again`, { busy, tele, left, under, at, again, state: q.ai.state || q.ai.s })) break;
}

// the flags
G.clear(); far(); let q = G.foe('husk', x, y, { mind: true }), p = G.foe('husk', x + 3, y); kind('t_all', { rank: 6, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, noHit: true }); G.put(h, x - 60, y); F.foeAct(q, { name: 't_all' }); q.z = 20;
await G.step(60); check(near(q.x, x, .01) && near(q.y, y, .01), 'no push: its neighbour goes, it stays', [q.x - x, p.x - x]); check(q.z === 20 && !q.air, 'no fall: it hangs where it is', q.z);
G.put(h, x - 4, y); await G.step(20); check(near(q.x, x, .01), 'and no hero shoves it', q.x - x); G.put(h, x - 60, y);
check(!F.aimable(q) && F.aimable(p), 'no target: aimable says so'); const hp = q.hp; check(X.dealDamage(q, { src: h, amount: 50, kb: 200 }) === 0 && q.hp === hp, 'no hit: a blow passes it', hp - q.hp);
q.st.burn = { t: 3, p: 40, src: h }; await G.step(60); check(q.hp === hp && q.st.burn, 'and what burns it waits', hp - q.hp); q.act.noHit = false; await G.step(30); check(q.hp < hp, 'until it may be struck', q.hp - hp);
q.vx = q.vy = 0; X.dealDamage(q, { src: h, amount: 5, kb: 300, up: 100, ang: 0 }); check(q.vx === 0 && !q.air && !(q.stunT > 0), 'no flinch: struck, it neither goes nor staggers', [q.vx, q.air, q.stunT]);
let got = 0; q.act.struck = hit => { got = hit.amount; }; X.dealDamage(q, { src: h, amount: 7, ang: 0 }); check(got === 7, 'its act hears of a blow', got); F.endFoeAct(q); q.z = 0;
q = G.foe('husk', x + 60, y); F.foeAct(q, { name: 't_lie', update: () => { q.vx = 30; q.vy = 0; } }); const x0 = q.x; await G.step(60); check(near(q.x - x0, 15, .6), 'an act that drives it writes its speed, exactly', q.x - x0); F.endFoeAct(q);

// chilled it is slower, stunned it stands, unless it is somebody else's doing
q = G.foe('husk', x + 60, y); a = F.foeAct(q, { name: 't_lie', dur: 10 }); q.st.stun = { t: 9, p: 0 }; await G.step(30); check(a.t === 0, 'stunned, its own act stands still', a.t); F.endFoeAct(q); a = F.foeAct(q, { name: 't_high', dur: 10 }); await G.step(30); check(near(a.t, .25, .02), 'what is done to it goes on', a.t); F.endFoeAct(q);

// the other ends
told = []; q = G.foe('husk', x + 60, y); F.foeAct(q, { name: 't_lie', end: w => told.push(w) }); X.dealDamage(q, { src: h, amount: 1e9 }); check(told.join() === 'dead' && !q.act, 'slain: dead', told);
told = []; const B = X.spawnBoss(Object.keys(X.REG.bosses)[0], x + 90, y, { noScars: true }); await G.step(400); F.foeAct(B, { name: 't_lie', end: w => told.push(w) }); await G.step(20); check(!told.length, 'a boss in an act', told); const at0 = ((B.bossDef.phases || [])[1] || {}).at || .5; B.hp = B.maxHp * (at0 - .01); await G.step(2); check(told.join() === 'phase' && !B.act && B.phase === 1, 'its next phase ends it', [told, B.phase]);
told = []; F.foeAct(B, { name: 't_lie', end: w => told.push(w) }); X.BUS.emit('levelEnd', { L: G.L }); check(told.join() === 'level' && !B.act, 'the level\'s end ends it', told);

// what it wears
G.clear(); far(); q = G.foe('husk', x, y); const bare = F.foeWears(q); check(bare.hurt === false && bare.expr === null && bare.attack === null && bare.stance === q.arch.stance && bare.x === q.x, 'with nothing on it: its walk alone', bare);
q.stunT = .3; check(F.foeWears(q).hurt === true && F.foeWears(q).expr === 'wince', 'a stagger'); q.rigState = { pose: 'cheer', expr: 'shout' }; check(F.foeWears(q).pose === 'cheer' && F.foeWears(q).hurt && F.foeWears(q).expr === 'shout', 'what its mind says over that', F.foeWears(q));
X.REG.foeWears.t_row = { id: 't_row', rank: 50, when: z => z === q, rig: () => ({ pose: 'block' }), blob: () => ({ squash: .4 }) }; await G.step(1); check(F.foeWears(q).pose === 'block' && F.foeWears(q).expr === 'shout', 'a row over that', F.foeWears(q)); F.foeAct(q, { name: 't_lie', rig: { pose: 'wave' } });
check(F.foeWears(q).pose === 'wave' && F.foeWears(q).down === 1 && q.rigState === null, 'its act over all, its own words over its kind\'s', F.foeWears(q)); delete X.REG.foeWears.t_row; F.endFoeAct(q);
kind('t_near', { rank: 1, wear: { rig: () => ({ pose: 'crouch' }), near: () => ({ dear: 1 }) } }); G.clear(); for (let i = 0; i < 30; i++) { const z = G.foe('husk', h.x + 20 + i * 4, y + (i % 2) * 8); z.r = 1; F.foeAct(z, { name: 't_near' }); } await G.step(1); const dear = ED.foes.filter(z => F.foeWears(z).dear).length; check(dear === 12 && F.foeWears(ED.foes[0]).dear && !F.foeWears(ED.foes[29]).dear && F.foeWears(ED.foes[29]).pose === 'crouch', 'the dear words: the dozen nearest, the rest a plain pose', dear);
done();
