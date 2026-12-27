// Foes with no person's body, done by hand (src/emberdeep/33a-beasts-by-hand.js): how each dies by what struck it, and lies; a let-go bloater's way round the room; the flinch that has a direction; laid flat by a heavy blow, and up again;
// a spider that crouches to spring, or rears, turned over on its back and open; a bloater and an eye sent off like balls; the reel, the finishers and the lift of every kind; what a thrown one does where it ends; a bloater held too long; each of it at the edge of a void;
// with the moves off nothing of it. What a shared world sees of it: beasts-wire.mjs; a player's own keys: beasts-pressed.mjs.
import { game, check, done, note, near } from './lib.mjs';

const G = await game({ at: 'proving', draw: 0 }), { X, ED, E, h } = G, [x, y] = G.open(7), W = G.page.window, B = W.__edBeasts, F = W.__edFoe, now = () => X.game.time, TUNE = X.TUNE; G.put(h, x, y, 0); h.crit = 0; h.stats.crit = h.critChance = 0;
const KINDS = ['slime', 'mireslime', 'imp', 'bat', 'bloater', 'wisp', 'crawler', 'webspinner', 'broodling', 'burrower', 'eye'], told = []; for (const ev of ['felled', 'hurled', 'crashed', 'risen']) G.hear(ev, e => told.push([ev, e.m && e.m.kind, e]));
/** a beast before him, as it lives: in the air what flies, out of its hole a worm; o.hp its life */
const beast = (kind, dx = 30, dy = 0, o = {}) => { const m = G.foe(kind, x + dx, y + dy, Object.assign({ roost: false }, o)); m.facing = Math.PI; if (m.arch.flies) m.z = kind === 'eye' ? 22 : 14; if (kind === 'burrower') { m.hz = 14; m.ai.state = 'up'; m.ai.t = 99; m.untargetable = false; } return m; };
const HITS = { cut: { spec: 'slash' }, thrust: { spec: 'thrust' }, down: { spec: 'overhead' }, great: { spec: 'spin', kb: 230 }, blast: { kb: 200, up: 110, tags: ['aoe', 'blast'] }, fire: { el: 'fire', kb: 30, tags: ['spell'] }, frost: { el: 'frost', kb: 30, tags: ['spell'] }, storm: { el: 'storm', kb: 20, tags: ['spell'] }, venom: { el: 'venom', kb: 0, tags: ['dot'] } };
const strike = (m, o = {}, amount = 1) => { const was = h.act; if (o.spec) h.act = { rig: { attack: { spec: E.move(o.spec).spec, phase: 'active', u: .5 } } }; X.dealDamage(m, Object.assign({ src: h, amount, el: 'phys', kb: 70, ang: 0, tags: ['melee'] }, o)); h.act = was; };
const fresh = () => { G.clear(); G.put(h, x, y, 0); h.hp = h.maxHp; h.act = null; h.EXE_last = []; told.length = 0; };

console.log('1. how each dies, by what struck it');
{
  // (all of them at once, a blow at a time, on a page that draws)
  const D = await game({ at: 'proving' }), [dx, dy] = D.open(7), dh = D.h, dE = D.E; D.put(dh, dx, dy + 60, 0); const ways = {}, bad = [], seen = new Set();
  for (const [name, hit] of Object.entries(HITS)) {
    D.clear(); D.put(dh, dx, dy + 70, 0); dh.act = null; dh.hp = dh.maxHp; const L = KINDS.map((kind, i) => { const m = D.foe(kind, dx - 75 + 38 * (i % 5), dy - 40 + 34 * Math.floor(i / 5), { roost: false, hp: 100 }); m.facing = Math.PI; if (m.arch.flies) m.z = 14; if (kind === 'burrower') { m.hz = 14; m.ai.state = 'up'; m.ai.t = 99; m.untargetable = false; } return m; }); await D.step(4);
    if (hit.spec) dh.act = { rig: { attack: { spec: dE.move(hit.spec).spec, phase: 'active', u: .5 } } }; for (const m of L) { m.hp = 1; D.X.dealDamage(m, Object.assign({ src: dh, amount: 5, el: 'phys', kb: 70, ang: 0, tags: ['melee'] }, hit)); } dh.act = null;
    L.forEach((m, i) => { const q = m.lies; if (m.alive || !q || !q.way) bad.push([KINDS[i], name, m.alive, q]); else { (ways[KINDS[i]] || (ways[KINDS[i]] = {}))[name] = q.way; seen.add(q.way); } });
    const odd = new Set(); await D.step(400, () => { L.forEach((m, i) => { if (![m.x, m.y, m.z].every(Number.isFinite)) odd.add([KINDS[i], name, 'NaN'].join(' ')); else if (Math.hypot(m.x - dx, m.y - dy) > 330) odd.add([KINDS[i], name, 'gone off'].join(' ')); }); });
    bad.push(...odd); L.forEach((m, i) => { const q = m.lies || {}; if (!m.gone && !q.still && !q.bones) bad.push([KINDS[i], name, 'not still', q.way, m.z, m.vx, m.vy]); else if (!m.gone && !(m.z < 7)) bad.push([KINDS[i], name, 'in the air', m.z]); });
  }
  check(!bad.length && !D.errs().length, `${KINDS.length} kinds, ${Object.keys(HITS).length} blows: each has a way to go, is drawn, and is through with it in three and a half seconds, on the floor`, [bad.slice(0, 6), D.errs().slice(0, 3)]);
  const many = KINDS.filter(k => k !== 'mireslime').map(k => [k, new Set(Object.values(ways[k])).size]); check(many.every(([, n]) => n >= 4), 'each has four ways at least', many); note(`${seen.size} ways: ${[...seen].join(' ')}`);
  const at = (k, b) => ways[k][b]; check(at('slime', 'cut') === 'halves' && at('slime', 'down') === 'splat' && at('slime', 'blast') === 'bursts' && at('slime', 'fire') === 'boils' && at('slime', 'storm') === 'fizzes' && at('slime', 'venom') === 'melts' && at('slime', 'frost') === 'ice', 'a slime: halved, flattened, burst, boiled, fizzed, melted, in the ice', ways.slime);
  check(at('crawler', 'cut') === 'turns' && at('crawler', 'down') === 'crushed' && at('bat', 'cut') === 'spins' && at('bat', 'down') === 'slapped' && at('eye', 'cut') === 'rolls' && at('eye', 'thrust') === 'pops' && at('burrower', 'great') === 'hauled' && at('burrower', 'down') === 'driven' && at('wisp', 'cut') === 'gutters' && at('imp', 'cut') === 'tumbles' && at('bloater', 'cut') === 'balloon' && at('bloater', 'great') === 'ball', 'and the others by theirs', ways);
}
{ fresh(); const m = beast('crawler', 30, 0, { hp: 100 }); m.hp = 1; strike(m, HITS.cut, 5); const x0 = m.x; await G.step(300); check(m.x > x0 + 8 && ED.corpses.includes(m) && m.body.rig.W.curl > .9 && m.body.rig.over > .9, 'a spider goes over the way it was struck, and lies there on its back, curled up', [m.x - x0, m.body.rig.W.curl]); const was = TUNE.corpseTime; TUNE.corpseTime = 4; await G.step(120); const on = ED.corpses.includes(m); await G.step(120); check(on && !ED.corpses.includes(m), 'it lies there as long as people do, and no longer', m.deadT); TUNE.corpseTime = was; }
{ fresh(); const m = beast('slime', 30, 0, { hp: 100 }); m.hp = 1; strike(m, HITS.frost, 5); await G.step(80); const stood = m.lies.ice && m.lies.still; h.facing = h.aim = 0; W.__edFalls.foeShatter(m, { src: h, ang: 0, dmg: 40 }); const n = (m.lies.parts || []).length; await G.step(150); check(stood && !m.lies.ice && n >= 3 && m.lies.parts.every(p => p.gone || p.z < 6), 'in the ice it stands as a statue; struck again it is lumps of ice on the floor', [stood, n]); }
{ fresh(); const m = beast('mireslime', 30, 0, { hp: 100 }); m.hp = 1; strike(m, HITS.frost, 5); await G.step(30); check(m.lies.way === 'splat' && ED.foes.filter(q => q.kind === 'mireslime').length === 2, 'a mire slime is not done yet, whatever slew it: what is left of it lies there, and two spring out of it', [m.lies.way, ED.foes.map(q => q.kind)]); }

{ const out = []; for (const [kind, hit, up] of [['burrower', 'cut'], ['burrower', 'fire'], ['burrower', 'cut', 22], ['slime', 'down'], ['slime', 'down', 12], ['mireslime', 'cut', 12]]) { fresh(); const m = beast(kind, 30, 0, { hp: 100 }); if (up) { m.z = up; m.vz = 30; m.air = true; await G.step(3); } strike(m, HITS[hit], 300); await G.step(420); out.push([kind, hit, up || 0, m.lies.way, !!m.lies.still, m.z]); } check(out.every(o => o[4] && o[5] === 0) && out[2][3] === 'hauled', 'slain by a blow far beyond its life, on the floor or in the air, it lies still on the floor in the end, and costs nothing more; a worm in the air has left its hole', out); }

console.log('2. the bloater let go of');
{
  const run = async () => { fresh(); const m = beast('bloater', 30, 0, { hp: 100 }), q = G.foe('husk', x - 60, y + 40); m.ph = 1.3; m.hp = 1; strike(m, HITS.cut, 5); const P = []; let len = 0, px = m.x, py = m.y, up = 0; await G.step(200, () => { if (m.gone) return false; if (m.x === px && m.y === py) return true; len += Math.hypot(m.x - px, m.y - py); px = m.x; py = m.y; up = Math.max(up, m.z); P.push([+m.x.toFixed(2), +m.y.toFixed(2)]); if (!X.botWalkable(G.L, m.x, m.y)) P.bad = true; }); return { P, len, up, s: P.length / 120, gone: m.gone, q }; };
  const a = await run(), b = await run(); check(a.gone && a.s > .9 && a.s < 1.4 && a.len > 110 && a.up > 8 && !a.P.bad, 'cut, it goes round the room, over the floor and nowhere else, and bursts at the end of it', [a.s, a.len, a.up]); check(JSON.stringify(a.P) === JSON.stringify(b.P), 'the same way each time, so that every copy has it take the same', [a.P.length, b.P.length]);
}
{ fresh(); const m = beast('bloater', 30, 0, { hp: 100 }), q = G.foe('husk', x + 74, y + 2); m.hp = 1; strike(m, HITS.great, 5); let when = -1; await G.step(160, i => { if (m.gone && when < 0) when = i; }); check(when > 5 && when < 100 && q.hp < q.maxHp, 'by a great blow it is a ball, and bursts on whom it meets', [when, q.maxHp - q.hp]); }
{ fresh(); const m = beast('bloater', 30, 0, { hp: 100 }); m.hp = 1; m.z = 0; strike(m, HITS.frost, 5); let when = -1; await G.step(300, i => { if (m.gone && when < 0) when = i; }); check(when > 40 && when < 110, 'frozen, and at rest in its ice, it bursts all the same', when); }

console.log('3. struck');
{ const lean = []; for (const kind of ['slime', 'bloater', 'bat']) { fresh(); const m = beast(kind); await G.step(6); strike(m, { kb: 70 }); let far = 0; await G.step(24, () => { far = Math.max(far, m.blob.J.x); }); await G.step(120); lean.push([kind, +far.toFixed(2), Math.abs(m.blob.J.x) < .08]); } check(lean.every(l => l[1] > .2 && l[2]), 'jelly leans the way it was struck, and stands up again', lean); }
{ fresh(); const m = beast('crawler'), e = beast('eye', 0, 40), w = beast('wisp', 0, -40), b = beast('burrower', -40, 0); await G.step(6); for (const q of [m, e, w, b]) B.flinch(q, Math.PI / 2, 90); let c = 0, v = 0, r = 0; await G.step(12, () => { c = Math.max(c, m.body.rig.J.y); v = Math.max(v, w.wisp.y); r = Math.max(r, b.body.rig.seg[0].y - b.y); }); check(c > 1 && v > 1 && r > 1 && e.body.rig.look[1] > .3, 'a spider is knocked over its feet, a wisp streams, a worm\'s neck goes aside, an eye looks where it was knocked', [c, v, r, e.body.rig.look]); }
{ const out = []; for (const kind of ['slime', 'imp', 'bat', 'crawler', 'burrower', 'eye', 'wisp']) { fresh(); const m = beast(kind); await G.step(10); strike(m, { kb: 260 }); const name = m.act && m.act.name; await G.step(75); const z = m.z; let t = -1; await G.step(420, i => { if (!m.act && t < 0) t = i; return t < 0; }); strike(m, { kb: 260 }); const again = m.act && m.act.name; out.push([kind, name, z < 7, t > 30 && t < 400, again]); } check(out.every(o => o[1] === 'floored' && o[2] && o[3] && !o[4]), 'a blow heavy for its weight lays any of them flat, it gets up by itself, and the next one does not', out); }
{ fresh(); const m = beast('slime'); strike(m, { kb: 60 }); check(!m.act, 'a light one does not', m.act && m.act.name); const w = beast('burrower', 0, 30); await G.step(4); strike(w, { kb: 130 }); await G.step(80); check(w.body.rig.seg.slice(4).every(q => q.z < 6), 'a worm dragged out of its hole lies on the floor from its neck back, and does not hang in the air', w.body.rig.seg.map(q => +q.z.toFixed(1))); }

{ fresh(); const m = beast('slime'), t = ED.t; ED.t = 40; strike(m, { kb: 60 }); const now = F.foeWears(m).eyes; ED.t = 0; await G.step(3); const then = F.foeWears(m).eyes; ED.t = t; check(now === 'wince' && then !== 'wince', 'it winces as it is struck, and not for the first minute after he has been home, when the world\'s clock begins anew', [now, then]); }
{ fresh(); const m = G.foe('crawler', x + 44, y, { mind: true }); let leaps = 0, flat = 0, was = false; await G.step(120 * 12, () => { h.inv = 9; if (m.bstPounce && !was) leaps++; was = m.bstPounce; if (m.act) flat++; }); h.inv = 0; check(leaps > 2 && !flat, 'a spider that springs at him lands on its feet, and comes on', [leaps, flat]); }
{ const N = await game({ depth: 7, keep: true, draw: 0 }), n = N.L.mkaNests[0], at = N.find((a, b) => N.X.botWalkable(N.L, a, b) && Math.abs(Math.hypot(a - n.x, b - n.y) - 70) < 12), born = new Map(); for (const m of N.ED.foes) m.alive = false; N.put(N.h, ...at); await N.step(120 * 9, i => { N.h.inv = 9; for (const m of n.kids) { if (!born.has(m)) born.set(m, [i, 0]); const q = born.get(m); if (!q[1] && i > q[0] + 6 && m.z <= 0 && !m.air && !m.act) q[1] = i; } }); const up = [...born.values()].filter(q => q[1]).map(q => (q[1] - q[0]) / 120); check(up.length > 1 && up.every(s => s < 1), 'and what a nest throws out is on its feet where it comes down', up); }

console.log('4. a spider on its back');
{
  const flip = async (st, o = {}) => { fresh(); const m = beast(o.kind || 'crawler', 24); await G.step(4); m.ai.state = st; if (st === 'rear') { m.ai.state = undefined; m.bp.rear = 1; } strike(m, { kb: o.kb || 40 }); const n = m.act && m.act.name; await G.step(50); return [m, n]; };
  const [m, n] = await flip('crouch'), hp = m.hp; strike(m, { kb: 0 }, 100); const open = hp - m.hp; check(n === 'flipped' && B.poised && told.some(t => t[0] === 'felled'), 'struck as it crouches to spring it goes over on its back', n); check(near(open, 100 * TUNE.flipHit, 100 * TUNE.flipHit * .2), 'and there it lies open: a blow does so many times as much', [open, TUNE.flipHit]); let up = -1; await G.step(500, i => { if (!m.act && up < 0) up = i; return up < 0; }); const hp1 = m.hp; strike(m, { kb: 0 }, 100); check(up > 120 && near(hp1 - m.hp, 100, 20), 'until it is on its feet again', [up, hp1 - m.hp]);
  const [, r] = await flip('rear', { kind: 'webspinner' }), [, no] = await flip('chase'), [, soft] = await flip('crouch', { kb: 10 }); check(r === 'flipped' && !no && !soft, 'so does a spinner that rears; one on its feet does not, nor one just touched', [r, no, soft]); const was = TUNE.flipHit; TUNE.flipHit = 0; const [, z] = await flip('crouch'); TUNE.flipHit = was; check(!z, 'and with the knob at nought nobody', z);
}

console.log('5. sent off like balls');
{
  fresh(); let m = beast('bloater', 24); await G.step(4); m.ai.swell = .2; strike(m, { kb: 60 }); const n = m.act && m.act.name, q = G.foe('husk', x + 110, y); let when = -1; const x0 = m.x; await G.step(260, i => { if (m.gone && when < 0) when = i; return when < 0; }); check(n === 'bowled' && when > 10 && m.x > x0 + 30 && q.hp < q.maxHp, 'a bloater that swells, shoved, rolls off and bursts on whom it meets', [n, when, m.x - x0, q.maxHp - q.hp]); check(h.hp === h.maxHp && told.some(t => t[0] === 'hurled' && t[2].by === h), 'it is his doing, and none of it is his to take', [h.hp, told.map(t => t[0])]);
  fresh(); m = beast('bloater', 24); await G.step(4); strike(m, { kb: 60 }); const calm = m.act && m.act.name; strike(m, { kb: 250, up: 105 }); const boot = m.act && m.act.name; when = -1; await G.step(260, i => { if (m.gone && when < 0) when = i; return when < 0; }); check(!calm && boot === 'bowled' && when > 60, 'one that does not swell stands a blow, and a boot sends it off, with its fuse running', [calm, boot, when]);
  fresh(); m = beast('eye', 24); await G.step(4); strike(m, { kb: 60 }); const flying = m.act && m.act.name; W.__edFalls.foeFloor(m, { lie: 'back' }); await G.step(60); const A = [G.foe('husk', x + 60, y), G.foe('husk', x + 90, y + 4), G.foe('husk', x + 90, y - 60)]; strike(m, { kb: 90 }); const ball = m.act && m.act.name, hits = []; G.hear('hit', e => { if (A.includes(e.tgt)) hits.push(A.indexOf(e.tgt)); }); await G.step(260);
  check(!flying && ball === 'bowled' && hits.filter(i => i === 0).length === 1 && hits.includes(1) && !hits.includes(2) && m.alive, 'an eye that is down rolls through those in its way, each once, and nobody else', [flying, ball, hits]); await G.until(() => !m.act, 400); check(!m.act && m.alive, 'comes to rest, and is up again', m.act && m.act.name);
  const was = TUNE.bowlHit; TUNE.bowlHit = 0; fresh(); m = beast('bloater', 24); m.ai.swell = .2; strike(m, { kb: 90 }); check(!m.act || m.act.name !== 'bowled', 'with the knob at nought nothing rolls', m.act && m.act.name); TUNE.bowlHit = was;
}

console.log('6. nearly done for: finished, lifted, thrown');
const reels = (kind, dx = 24, dy = 0) => { const m = beast(kind, dx, dy); m.hp = m.maxHp * .05; if (m.arch.flies) m.z = 5; m.reelT = now() + 9; return m; };
{ const out = []; for (const [kind, how, way] of [['slime', 'tread', 'splat'], ['crawler', 'flip', 'pinned'], ['webspinner', 'flip', 'pinned'], ['eye', 'blind', 'pops'], ['burrower', 'haul', 'slammed'], ['wisp', 'snuff', 'pinched']]) { fresh(); const m = reels(kind); await G.step(10); const V = W.__edExe, k = V.kind(h, m); V.start(h, m, 'finish'); const id = h.act.x.F.id; await G.until(() => !m.alive && !h.act, 300); await G.step(20); out.push([kind, k, id === how, !m.alive, m.lies && m.lies.way === way]); } check(out.every(o => o[1] === 'finish' && o[2] && o[3] && o[4]), 'each is offered, has a finisher of its own, and lies as that leaves it', out); }
{
  const out = {}; for (const kind of ['slime', 'imp', 'bat', 'wisp', 'crawler', 'webspinner', 'burrower', 'eye', 'bloater']) {
    fresh(); h.stats.foeGrip = undefined; const m = reels(kind), P = [G.foe('husk', x + 108, y), G.foe('husk', x + 124, y + 14)]; h.facing = h.aim = 0; await G.step(10); G.hold(h, 'interact', true); const up = await G.until(() => m.act && m.act.name === 'aloft', 200), w = F.foeWears(m), z = m.z; await G.step(20); G.hold(h, 'interact', false); await G.until(() => !m.alive && !m.act, 420); await G.step(60); const st = P.map(q => Object.keys(q.st)); out[kind] = { up, z, w, hurt: P.map(q => q.maxHp - q.hp > 0), st, dead: !m.alive || m.gone, way: m.lies && m.lies.way };
  }
  check(Object.values(out).every(o => o.up > 0 && o.z > 14), 'every kind can be lifted', Object.entries(out).map(([k, o]) => [k, o.up, o.z])); check(out.slime.w.drape === 1 && out.crawler.w.over === 1 && Array.isArray(out.crawler.w.grip) && out.bat.w.eyes === 'wide' && !!out.burrower.w.lay && out.wisp.w.gut === 1, 'and looks it: draped, held by its legs, across his hands');
  check(Object.values(out).every(o => o.dead && o.hurt[0]), 'thrown, each strikes the pack and is done for', Object.entries(out).map(([k, o]) => [k, o.dead, o.hurt, o.way]));
}
{
  const ends = async (kind, set) => { fresh(); const m = reels(kind, 24), P = [G.foe('husk', x + 100, y + 12), G.foe('husk', x + 92, y - 14)]; await G.step(10); if (set) set(m, P); W.__edThrow ? W.__edThrow.fling(h, m, { to: [x + 96, y] }) : F.flingFoe(m, { by: h, to: [x + 96, y], act: 'hurled', noHit: true }); const st = P.map(() => new Set()); await G.step(120, () => { P.forEach((q, i) => { for (const k in q.st) st[i].add(k); }); }); return { m, P, st }; };
  const w = await ends('wisp', m => { m.el = 'frost'; }), s = await ends('slime'), sp = await ends('webspinner'), im = await ends('imp'); check(w.st.every(q => q.has('chill') || q.has('freeze')) && w.P.every(q => q.hp < q.maxHp), 'a wisp goes off where it ends, with what it is made of', w.st.map(q => [...q])); check(im.st.every(q => q.has('burn')), 'an imp in fire', im.st.map(q => [...q])); check(s.st.every(q => q.has('slow')), 'a slime sticks to them', s.st.map(q => [...q])); check(sp.st.every(q => q.has('stun')) && G.floor(sp.m.x, sp.m.y) !== undefined, 'a spinner\'s silk holds them', sp.st.map(q => [...q]));
  const was = TUNE.throwEnds; TUNE.throwEnds = 0; const z = await ends('slime'); TUNE.throwEnds = was; check(z.st.every(q => !q.has('slow')), 'with the knob at nought a body is a body', z.st.map(q => [...q]));
}
{ fresh(); const m = reels('eye', 24), P = [G.foe('husk', x + 130, y + 2), G.foe('husk', x + 156, y - 2)]; await G.step(10); W.__edThrow.fling(h, m, { to: [x + 90, y] }); let rolled = false; await G.step(700, () => { if (m.act && m.act.name === 'bowled') rolled = true; return m.alive; }); check(rolled && !m.alive && m.lies.way === 'rolls' && P[0].hp < P[0].maxHp, 'a thrown eye rolls on, through who is behind, and is done for as it comes to rest', [rolled, m.alive, m.lies && m.lies.way, P.map(q => q.maxHp - q.hp)]); }
{ fresh(); const m = reels('bloater', 24), hp = h.hp; await G.step(10); G.hold(h, 'interact', true); await G.until(() => m.act && m.act.name === 'aloft', 200); const s0 = m.MON_swell || 0; await G.step(240); const s1 = m.MON_swell, told0 = m.alive; await G.until(() => !m.alive, 120 * 8); G.hold(h, 'interact', false); await G.step(20); check(told0 && s1 > s0 && !m.alive && h.hp < hp && !(h.act && h.act.name === 'THR_carry'), 'a bloater held up swells, and held to the end of his grip it goes off in his hands', [s0, s1, m.alive, hp - h.hp]); }
{ fresh(); h.inv = 1e9; const m = reels('bloater', 24), rings = () => ED.fx.filter(f => f.kind === 'tele' && f.owner === m && !f.cancelled).length, lift = async () => { m.hp = m.maxHp * .05; m.reelT = now() + 9; G.hold(h, 'interact', true); await G.until(() => m.act && m.act.name === 'aloft', 300); }; await G.step(10); await lift(); await G.until(() => rings() || !m.alive, 1200); const first = rings(), big = m.MON_swell; await G.step(6); G.hold(h, 'interact', false); h.dodges = 2; G.press(h, 'dodge'); await G.step(6); const left = [rings(), m.MON_swell, m.act && m.act.name]; await G.until(() => !h.act, 200); G.put(m, h.x + 20, h.y, Math.PI); h.facing = h.aim = 0; await G.step(4); await lift(); let again = 0; await G.until(() => { again = Math.max(again, rings()); return !m.alive; }, 1200); G.hold(h, 'interact', false); h.inv = 0;
  check(first === 1 && big > .7 && left[0] === 0 && !left[1] && again === 1 && !m.alive, 'dropped as its ring stands it is calm again, and the ring is gone; lifted anew it has one anew before it goes off', [first, big, left, again, m.alive]); }

{
  const speed = X.DIFF.foeSpeed, grip = TUNE.foeGrip; TUNE.foeGrip = 2;
  for (const k of [.5, 2]) {
    fresh(); h.inv = 9; X.DIFF.foeSpeed = k; const m = reels('bloater'); m.stunT = 60; await G.step(10); G.hold(h, 'interact'); await G.until(() => m.act && m.act.name === 'aloft', 200);
    let last = 0, missing = 0, peak = 0;
    await G.step(300, () => { if (!m.alive || !h.act) return false; const f = ED.fx.find(f => f.kind === 'tele' && f.owner === m && !f.cancelled), left = h.act.grip;
      if (left > .02 && left < .33 && !f) missing++; if (f) { last = f.t / f.dur; peak = Math.max(peak, Math.abs(last - (1 - left / .35))); } });
    G.hold(h, 'interact', false); check(m.MON_popped && !missing && last > .94 && peak < .03, `foe speed ×${k}: the warning fills with the last third of his grip`, [missing, last, peak]); h.inv = 0;
  }
  X.DIFF.foeSpeed = speed; TUNE.foeGrip = grip;
}

console.log('7. at the edge of a void');
{
  const V = await game({ depth: 3, draw: 0 }), L = V.L, vh = V.h, pit = (a, b) => V.floor(a, b) === 'pit', VW = V.page.window; let at = null;
  for (let cy = 3; cy < L.h - 3 && !at; cy++) for (let cx = 3; cx < L.w - 3 && !at; cx++) for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const a = (cx + .5) * 16, b = (cy + .5) * 16; if (!at && [-3, -2, -1, 0].every(k => V.X.botWalkable(L, a + dx * 16 * k, b + dy * 16 * k)) && [1, 2, 3, 4, 5].every(k => pit(a + dx * 16 * k, b + dy * 16 * k))) at = [a, b, dx, dy]; }
  const [ex, ey, dx, dy] = at, ang = Math.atan2(dy, dx), there = async (kind, d, o = {}) => { V.clear(); V.put(vh, ex - dx * 44, ey - dy * 44, ang); const m = V.foe(kind, ex + dx * d, ey + dy * d, Object.assign({ roost: false }, o)); if (m.arch.flies) m.z = 20; await V.step(3); return m; }, hits = (m, o) => V.X.dealDamage(m, Object.assign({ src: vh, amount: 1, el: 'phys', kb: 70, ang, tags: ['melee'] }, o));
  /** for how many steps m is about something on the void as if that were a floor; it lives, or not, after n */
  const over = async (m, n) => { let on = 0; await V.step(n, () => { vh.inv = 9; if (m.alive && m.act && pit(m.x, m.y) && m.z <= 1) on++; }); return on; };
  let m = await there('wisp', 40, { hp: 100 }); m.hp = 1; hits(m, { amount: 9, el: 'frost', kb: 30, tags: ['spell'] }); await V.step(200); check(!m.alive && m.gone && !V.ED.corpses.includes(m), 'a wisp that dies of frost over a void falls into it, and does not lie there on nothing', [m.lies.way, m.gone, m.z]);
  m = await there('bloater', -2, { hp: 100 }); m.hp = 1; m.x = ex + dx * 40; m.y = ey + dy * 40; m.z = 15; hits(m, { amount: 9, el: 'frost', kb: 0, tags: ['spell'] }); await V.step(200);
  check(m.gone && !m.MON_popped && !V.ED.fx.some(f => f.kind === 'area' || f.kind === 'tele'), 'over the void the ice and the warning fall away, and nothing bursts', [m.lies.way, m.lies.dark, m.MON_popped]);
  m = await there('eye', -20, { mind: true }); VW.__edFalls.foeFloor(m, { lie: 'back' }); await V.step(50); hits(m, { kb: 120 }); const ball = m.act && m.act.name; let on = await over(m, 300); check(ball === 'bowled' && on < 12 && m.alive && !m.act && m.z > 10, 'an eye booted over the edge does not roll on over the void: its wings have it again', [ball, on, m.act && m.act.name, m.z]);
  m = await there('eye', -34); m.hp = m.maxHp * .05; VW.__edThrow.fling(vh, m, { to: [ex - dx * 6, ey - dy * 6] }); on = await over(m, 400); check(on < 12 && !m.alive && !V.ED.corpses.includes(m), 'a thrown one that rolls over it is done for, and is the dark\'s', [on, m.alive, m.lies && m.lies.way]);
  m = await there('imp', -4, { hp: 100 }); m.kbT = 0; m.hp = 1; let jump = 0, x0 = m.x, y0 = m.y; hits(m, { amount: 5, el: 'venom', kb: 0, tags: ['dot'] }); await V.step(200, () => { jump = Math.max(jump, Math.hypot(m.x - x0, m.y - y0)); x0 = m.x; y0 = m.y; return !m.gone; }); check(jump < 3, 'nobody slain at the edge is set back on it in one step', [jump, m.lies.way, m.gone]);
  let W0 = null; const top = (a, b) => L.map.heightAt(a, b), bad = []; for (let cy = 3; cy < L.h - 3 && !W0; cy++) for (let cx = 3; cx < L.w - 3 && !W0; cx++) { const H = top((cx + .5) * 16, (cy + .5) * 16); if (H > 0 && H <= 20) W0 = [(cx + .5) * 16, (cy + .5) * 16]; }
  for (const kind of ['bat', 'eye', 'imp', 'crawler']) { m = await there(kind, -4, { hp: 100 }); [m.x, m.y] = W0; m.z = 22; m.hp = 1; jump = 0; [x0, y0] = W0; hits(m, { amount: 5, el: 'storm', kb: 20, tags: ['spell'] }); await V.step(300, () => { jump = Math.max(jump, Math.hypot(m.x - x0, m.y - y0)); x0 = m.x; y0 = m.y; }); if (!(jump < 3) || top(m.x, m.y) > 0) bad.push([kind, jump, top(m.x, m.y)]); }
  check(!bad.length, 'and whoever is slain right over a low wall slips off it: he is not beside it in one step', bad);
}

console.log('8. with the moves off');
{ const O = await game({ depth: 1, search: '?moves=off', draw: 0 }), oh = O.h, [ox, oy] = O.open(5), oF = O.page.window.__edFoe; O.put(oh, ox, oy, 0); const bad = [];
  for (const kind of KINDS) { O.clear(); const m = O.foe(kind, ox + 26, oy, { roost: false, hp: 100 }); if (m.arch.flies) m.z = 14; await O.step(4); const w = oF.foeWears(m), J = m.blob && m.blob.J, wi = m.wisp; O.X.dealDamage(m, { src: oh, amount: 1, el: 'phys', kb: 260, ang: 0, tags: ['melee'] }); const act = m.act && m.act.name; m.hp = 1; O.X.dealDamage(m, { src: oh, amount: 5, el: 'phys', kb: 70, ang: 0, tags: ['melee'] }); if (J || wi || act || m.lies || w.eyes || w.sag) bad.push([kind, !!J, !!wi, act, m.lies]); if (kind !== 'bloater' && kind !== 'mireslime') { const n = await O.until(() => !O.ED.corpses.includes(m), 420); if (n < 0) bad.push([kind, 'lies on']); } }
  check(!bad.length && !O.X.MOV.applied, 'they die and are struck as they were', bad.slice(0, 5)); }

console.log('9. the fuse and the body');
for (const how of ['air', 'shattered', 'buried']) {
  fresh(); h.inv = 9; const m = beast('bloater', 30, 0, { hp: 100 }), q = G.foe('husk', x + 46, y); m.hp = 1; if (how === 'air') m.z = 18; strike(m, HITS.frost, 5);
  await G.step(5); if (how === 'buried') for (let i = 0; i < 164; i++) { const s = beast('slime', -72, 40); s.alive = false; s.deadT = 0; }
  await G.until(() => m.deadT > .505, 60); if (how === 'shattered') W.__edFalls.foeShatter(m, { src: h, ang: 0, dmg: 1 });
  const bits = !!m.lies.bones, early = !!m.MON_popped, hp = q.hp; await G.step(70); const pools = ED.fx.filter(f => f.kind === 'area' && f.el === 'frost').length;
  check(bits === (how !== 'buried') && !early && m.MON_popped && m.gone && pools === 1 && hp > q.hp, `frozen, ${how}: one burst at the end of its fuse and one pool`, [bits, early, !!m.MON_popped, pools, hp - q.hp]); h.inv = 0;
}
for (const [hit, way] of [[HITS.great, 'ball'], [HITS.cut, 'balloon']]) {
  fresh(); const m = beast('bloater', 30, 0, { hp: 100 }); m.hp = 1; strike(m, hit, 5); let roll = 0, ran = false, wane = 0, last = 0, jump = 0;
  await G.step(65, () => { const J = m.blob.J; jump = Math.max(jump, Math.abs(J.roll - last)); last = J.roll; roll = Math.max(roll, Math.abs(J.roll)); if (J.run > 0 && J.eyes) ran = true; wane = Math.max(wane, J.wane); });
  check(m.lies.way === way && roll > 1 && ran && jump < .3 && (way !== 'balloon' || wane > .05), `${way}: its feet turn over it as it swells`, [roll, ran, wane, jump]);
}


async function waitingPortal(heroes) {
  const Q = await game({ depth: 1, draw: 0, heroes }), { X, ED, h, L } = Q, [x, y] = Q.open(4); await Q.step(200); Q.clear(); L.RST = null;
  Q.hs.forEach((q, i) => { Q.put(q, x - 22, y - 22 * i, 0); q.inv = 100; }); h.bot = null; Q.page.key('keydown', 'KeyT'); await Q.step(2); Q.page.key('keyup', 'KeyT'); await Q.step(130); Q.hand(h);
  const pt = L.portal; if (!check(!!pt, `${heroes === 1 ? 'alone' : 'in a party'}: the portal opens`)) return null; pt.t = 1;
  return { Q, X, ED, h, L, x, y, pt };
}
console.log('10. home and back while a fuse burns');
for (const heroes of [1, 2]) {
  const run = await waitingPortal(heroes); if (!run) continue;
  const { Q, X, ED, h, L, x, y, pt } = run, ice = Q.page.window.__edFalls.FAL;
  const slain = (dx, dy, el, z = 0) => { const m = Q.foe('bloater', x + dx, y + dy, { hp: 100 }); m.hp = 1; m.ph = 6.08; m.facing = Math.PI; m.z = z; X.dealDamage(m, { src: h, amount: 5, el, kb: el === 'phys' ? 50 : 0, ang: 0, tags: ['melee'] }); return m; };
  const moving = slain(18, 0, 'phys'), frozen = slain(32, -46, 'frost'), broken = slain(-35, -44, 'frost', 18), all = [moving, frozen, broken], ages = () => all.map(m => m.lies.t), go = async (p, q) => { const was = ED.L; Q.put(q, p.x + 8, p.y); await Q.until(() => ED.L !== was, 400); };
  Q.hear('step', () => { if (ED.savedLevel && all.length === 3) all.push(slain(-44, 38, 'fire')); });   // (a last blow, after this step has gathered the dead)
  await go(pt, h); const left = ages(); await Q.step(360); const paused = ED.mode === 'town' && left[0] > 0 && left[3] === 0 && ages().every((t, i) => t === left[i] && t < all[i].lies.boom) && !ED.fx.some(f => f.kind === 'tele');
  if (!check(paused && ED.L.portal, 'the fuses wait behind the portal and no warning follows him home', [left, ages()])) continue;
  await go(ED.L.portal, Q.hs[heroes - 1]); const on = m => { const a = m.lies, f = a.ring; return ED.fx.includes(f) && !f.cancelled && near(f.x, m.x) && near(f.y, m.y) && near(f.t, a.t) && near(f.dur, a.boom); };
  check(ED.L === L && ED.fx.filter(f => f.kind === 'tele').length === all.length && all.every(on) && broken.lies.bones, 'back, one warning each at the same place and as full as its fuse, even where the ice already broke', ages());
  if (heroes === 1) { const was = ages(); X.UI.open('skills'); await Q.step(240); X.UI.closeAll(); check(ages().every((t, i) => t === was[i]) && all.every(on), 'a panel holds each fuse and its ring together'); }
  let lost = 0, moved = 0; const ox = moving.x, oy = moving.y;
  await Q.step(220, () => {
    if (frozen.lies.ice && frozen.deadT > .5) { const body = ice.ice.find(t => t.m === frozen && !t.dead); if (body) body.onHit({ src: h, ang: 0 }); }
    for (const m of all) if (!m.gone && !on(m)) lost++; moved = Math.max(moved, Math.hypot(moving.x - ox, moving.y - oy));
  });
  check(frozen.lies.bones && moved > 10 && !lost, 'the rings follow the moving body and last through a blow on the ice', [!!frozen.lies.bones, moved, lost]);
  check(all.every(m => m.MON_popped && m.lies.t >= m.lies.boom && m.lies.t < m.lies.boom + .01) && !ED.fx.some(f => f.kind === 'tele') && ED.fx.filter(f => f.kind === 'area').length === all.length, 'each goes off once at its old deadline, leaving its pool and no ring', ages());
}

console.log('11. leaving a bloater alive on a lit fuse');
for (const rolling of [false, true]) {
  const run = await waitingPortal(1); if (!run) continue;
  const { Q, ED, h, L, pt } = run; const m = Q.foe('bloater', pt.x + 22, pt.y, { hp: 100, mind: true }); m.ai.aware = true;
  const warnings = () => ED.fx.filter(f => f.kind === 'tele' && f.owner === m && !f.cancelled), kind = rolling ? 'bowled' : 'swelling';
  if (rolling) Q.page.window.__edBeasts.bowl(m, 0, 130, h);
  Q.put(h, pt.x + 8, pt.y); await Q.step(15); const before = warnings()[0]; await Q.until(() => ED.L !== L, 400); await Q.step(360);
  if (!check(before && !warnings().length && ED.mode === 'town' && m.alive, kind + ': the ring stays behind')) continue;
  const t = m.ai.swell, p = ED.L.portal; Q.put(h, p.x + 8, p.y); await Q.until(() => ED.L === L, 400);
  if (rolling) {   // (levelEnd releases the ball, so its warning must stay gone)
    check(!m.act && m.ai.swell === undefined && !warnings().length, 'a cancelled roll leaves no stray ring'); continue;
  }
  const f = warnings()[0]; check(warnings().length === 1 && f.t >= t && f.t < t + .01 && f.dur === before.dur, kind + ': back with the same time left', [t, f && f.t]);
  await Q.step(160); check(m.MON_popped && !warnings().length && ED.fx.filter(f => f.kind === 'area').length === 1, kind + ': one burst and no stray ring');
}

done();
