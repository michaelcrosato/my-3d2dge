// One owner of a foe's body (src/emberdeep/30-foe-acts.js, part 1 and 2): an act takes it, stops what it was about, runs in one
// place, and lets go through end() alone, whatever ends it: its length, its own update, a higher one, a death, a pit, a boss's
// next phase, the level's end. Its flags each do what they say, and what has no floor under it as its mind stops comes down.
// What it wears is laid row over row, and with nothing on it a body wears what it wore before there were acts; a body of a new
// kind brings its own words. What is dear is for the dozen nearest. The examples of the file's header work as they stand there.
import { readFileSync } from 'node:fs';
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
  if (!check(busy && !tele && !left && Math.hypot(...at) < 15 && !under && again, `a ${id}: what it was about is over, and once free it fights again`, { busy, tele, left, under, at, again, state: q.ai.state || q.ai.s })) break;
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

// off the floor as its mind stops: down it comes, unless its act says no fall; over the void what has wings has them again
G.clear(); G.put(h, x, y, 0); for (const id of ['slime', 'bat', 'eye', 'wisp', 'crawler']) {
  const z = G.foe(id, x + 46, y, { mind: true }); z.cool = 0; const up = await G.until(() => { h.hp = h.maxHp; h.inv = 1; return z.z > 8; }, 1500); a = F.foeAct(z, { name: 't_lie', dur: 2 }); let most = 0, was = z.z; await G.step(100, () => { most = Math.max(most, was - z.z); was = z.z; });
  check(up >= 0 && z.z === 0 && z.act === a && most < 4, `a ${id} taken off the floor comes down to it, and its act goes on`, [up, z.z, z.act && z.act.name, most]); F.endFoeAct(z);
  if (z.arch.flies) { most = was = 0; await G.step(120, () => { h.hp = h.maxHp; h.inv = 1; most = Math.max(most, z.z - was); was = z.z; }); check(z.alive && z.z > 8 && most < 3, 'let go it has its wings again, and climbs in no jump', [z.z, most]); }
  z.z = 12; z.vz = 0; z.air = false; F.foeAct(z, { name: 't_high', noFall: true }); await G.step(60); check(z.z === 12, 'with no fall it hangs there', z.z); F.endFoeAct(z); G.clear(); }
far();

// chilled it is slower, stunned it stands, unless it is somebody else's doing
q = G.foe('husk', x + 60, y); a = F.foeAct(q, { name: 't_lie', dur: 10 }); q.st.stun = { t: 9, p: 0 }; await G.step(30); check(a.t === 0, 'stunned, its own act stands still', a.t); F.endFoeAct(q); a = F.foeAct(q, { name: 't_high', dur: 10 }); await G.step(30); check(near(a.t, .25, .02), 'what is done to it goes on', a.t); F.endFoeAct(q);

// the other ends
told = []; q = G.foe('husk', x + 60, y); F.foeAct(q, { name: 't_lie', end: w => told.push(w) }); X.dealDamage(q, { src: h, amount: 1e9 }); check(told.join() === 'dead' && !q.act, 'slain: dead', told);
told = []; const B = X.spawnBoss(Object.keys(X.REG.bosses)[0], x + 90, y, { noScars: true }); await G.step(400); F.foeAct(B, { name: 't_lie', end: w => told.push(w) }); await G.step(20); check(!told.length, 'a boss in an act', told); const at0 = ((B.bossDef.phases || [])[1] || {}).at || .5; X.TUNE.bossSpent = 0; B.hp = B.maxHp * (at0 - .01); await G.until(() => told.length, 30); check(told.join() === 'phase' && !B.act && B.phase === 1, 'its next phase ends it', [told, B.phase]);   // (bossSpent at 0: else it is spent first, and that ends it: boss-ride.mjs)
told = []; F.foeAct(B, { name: 't_lie', end: w => told.push(w) }); X.BUS.emit('levelEnd', { L: G.L }); check(told.join() === 'level' && !B.act, 'the level\'s end ends it', told);

// what it wears
G.clear(); far(); q = G.foe('husk', x, y); const bare = F.foeWears(q); check(bare.hurt === false && bare.expr === null && bare.attack === null && bare.stance === q.arch.stance && bare.x === q.x, 'with nothing on it: its walk alone', bare);
q.stunT = .3; check(F.foeWears(q).hurt === true && F.foeWears(q).expr === 'wince', 'a stagger'); q.rigState = { pose: 'cheer', expr: 'shout' }; check(F.foeWears(q).pose === 'cheer' && F.foeWears(q).hurt && F.foeWears(q).expr === 'shout', 'what its mind says over that', F.foeWears(q));
X.REG.foeWears.t_row = { id: 't_row', rank: 50, when: z => z === q, rig: () => ({ pose: 'block' }), blob: () => ({ squash: .4 }) }; await G.step(8); check(F.foeWears(q).pose === 'block' && F.foeWears(q).expr === 'shout', 'a row over that', F.foeWears(q)); F.foeAct(q, { name: 't_lie', rig: { pose: 'wave' } });
check(F.foeWears(q).pose === 'wave' && F.foeWears(q).down === 1 && q.rigState === null, 'its act over all, its own words over its kind\'s', F.foeWears(q)); delete X.REG.foeWears.t_row; F.endFoeAct(q);
// a body of a new kind: no words, its own, a row's and its act's
let seen = null; const wolf = extra => { X.REG.archetypes.t_wolf = Object.assign({}, X.REG.archetypes.husk, { id: 't_wolf', onSpawn: undefined, onDie: undefined, update: undefined, react: undefined, draw: undefined, body: () => Object.assign({ kind: 't_wolf', kick() {}, draw() {}, update(dt, z) { seen = F.foeWears(z); } }, extra) }); return G.foe('t_wolf', x + 30, y); };
let w = wolf(); w.stunT = 1; await G.step(2); check(seen && !Object.keys(seen).length, 'a body of a new kind that says nothing of itself wears no words, and is told so', seen); X.REG.foeWears.t_howl = { id: 't_howl', rank: 45, when: z => z.stunT > 0, t_wolf: () => ({ howl: 1 }) }; w.stunT = 1; await G.step(2); check(seen && seen.howl === 1, 'a row for it', seen); seen = seen || {};
w = wolf({ bare: (z, still) => still ? { gait: 0 } : { gait: 1 } }); w.stunT = 1; await G.step(2); seen = seen || {}; check(seen.gait === 1 && seen.howl === 1, 'over its own', seen); kind('t_limp', { rank: 6, noMind: true, wear: { t_wolf: (z, u) => ({ limp: 1 - u }) } }); F.foeAct(w, { name: 't_limp' }); await G.step(2); seen = seen || {}; check(seen.gait === 0 && seen.howl === 1 && seen.limp === 1, 'its mind stopped, its own words are no mind\'s, and its act\'s lie over all', seen); delete X.REG.foeWears.t_howl; delete X.REG.archetypes.t_wolf; G.clear();

// the header's examples, as they stand there
{
  const head = readFileSync(new URL('../../src/emberdeep/30-foe-acts.js', import.meta.url), 'utf8').split('=========== */')[0], lines = head.split('\n').filter(l => /^ \*      (def|foeAct)\(/.test(l)).map(l => l.slice(2).trim().replace(/\s*\/\/.*$/, '')), def = (k, id, o) => { X.REG[k][id] = Object.assign({ id }, o); }, run = (l, m) => new Function('def', 'foeAct', 'm', l)(def, F.foeAct, m);
  check(lines.length === 3, 'the header has its three examples', lines); X.REG.foeActs.getting_up = { id: 'getting_up', rank: 3, noMind: true, wear: { rig: (z, u) => ({ down: 1 - u }) } }; const m1 = G.foe('husk', x, y), m2 = G.foe('slime', x + 30, y), down = [], names = new Set(); for (const l of lines) { run(l, m1); if (/^foeAct/.test(l)) run(l, m2); }
  await G.step(260, () => { down.push(m1.rig.downW || 0, m2.blob.sq); names.add(m1.act ? m1.act.name : '-'); }); check([...names].join() === 'lying,getting_up,-' && Math.max(...down) === 1 && Math.min(...down) < -.2, 'lying, then getting up: a husk is flat and a slime too', [[...names], Math.max(...down), Math.min(...down)]);
  const told = [], tell = z => { const b = z.rig || z.blob, u0 = b.update; b.update = function (dt, s) { told.push(s.pose || s.squash); return u0.call(this, dt, s); }; }; tell(m1); tell(m2); for (const z of [m1, m2]) z.st.fear = { t: 5, p: 0 }; await G.step(6); const row = Object.values(X.REG.foeWears).find(q => q.rank === 50); check(row && row.when(m1) && told.length > 3 && told.every(v => v === 'cheer' || v === .2), 'the row for a status: what its bodies are posed by', told); delete X.REG.foeWears[row.id]; for (const id of ['lying', 'getting_up']) delete X.REG.foeActs[id];
}

// the Wyrm's height is its act's
{
  G.clear(); G.put(h, x, y, 0); const b = X.spawnBoss('wyrm', x + 60, y, { noScars: true }); b.hp = b.maxHp = 1e6; const up = await G.until(() => { h.hp = h.maxHp; h.inv = 1; h.st = {}; return b.hz > 30 && !(b.introT > 0) && !!b.pat; }, 6000), hz = b.hz; F.foeAct(b, { name: 't_high' }); let off = 0; await G.step(200, () => { off = Math.max(off, Math.abs(b.hz - hz)); });
  check(up >= 0 && off === 0 && !b.untargetable, 'the Wyrm in an act stays as high as it was, and can be struck', [up, hz, off, b.untargetable]); b.act.update = () => { b.hz = 60; }; await G.step(60); check(b.hz === 60, 'an act that lifts it writes its height', b.hz); const at = [b.x, b.y]; await G.step(60); check(near(b.x, at[0], .5) && near(b.y, at[1], .5), 'and nothing nudges it aside', [b.x - at[0], b.y - at[1]]); F.endFoeAct(b); await G.step(300, () => { h.inv = 1; }); check(b.hz !== 60, 'let go, it goes its own way again', b.hz); G.clear(); ED.boss = null;
}
kind('t_near', { rank: 1, wear: { rig: () => ({ pose: 'crouch' }), near: () => ({ dear: 1 }) } }); G.clear(); for (let i = 0; i < 30; i++) { const z = G.foe('husk', h.x + 20 + i * 4, y + (i % 2) * 8); z.r = 1; F.foeAct(z, { name: 't_near' }); } await G.step(1); const dear = ED.foes.filter(z => F.foeWears(z).dear).length; check(dear === 12 && F.foeWears(ED.foes[0]).dear && !F.foeWears(ED.foes[29]).dear && F.foeWears(ED.foes[29]).pose === 'crouch', 'the dear words: the dozen nearest, the rest a plain pose', dear);
done();
