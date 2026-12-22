// What a hero does as another screen has it: a ghost in a race, another player's hero in a shared world, both made from the frames he sends (src/emberdeep/98-hub.js
// hubFrame; 18-characters.js, one row a move: ghost, held). Every word a move has reaches them; a list does where a row carries it; what he holds is what his row
// says, not a powder keg.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, E, h } = G, R = X.rows, view = E.VIEWS.iso;
/** state s of his rig as a frame carries it there: what is sent, and the state a body is told over there */
const sent = s => { h.rigState = Object.assign({ x: h.x, y: h.y, z: 0, vx: 0, vy: 0, facing: .4 }, s); h.z = s.z || 0; const f = JSON.parse(JSON.stringify(X.hub.frame(null, h))); return { f, s: R.told(f) }; };

const lost = []; let n = 0;
for (const M of R.list) if (M.state && !M.look) { n++; const v = R.is(M, M.state), w = R.is(M, sent(M.state).s); if (w === null || (typeof v === 'number' && !near(v, w, .011)) || (typeof v === 'string' && v !== w)) lost.push([M.id, v, w]); }
check(!lost.length, `the words of all ${n} moves arrive as they were said`, lost);
check(near(sent({ hurt: true, hitK: .8, hitFrom: -1.2 }).s.hitFrom, -1.2, .011) && sent({ down: 1, lie: 'left' }).s.lie === 'left' && sent({ seat: 8, astride: true, seatBank: -.3 }).s.seatBank === -.3, 'and what goes with them: the side of a blow, the way he lies, how a seat leans');

// ---- a list ----
R.def('moves', 'test_span', { word: 'testSpan', state: { testSpan: [3, -4.25, 9] }, ghost: { keys: ['testSpan'] }, like: { pose: 'crouch' } });
let q = sent({ testSpan: [3, -4.25, 9], cold: .5 }); check(Array.isArray(q.s.testSpan) && q.s.testSpan.join() === '3,-4.25,9' && q.f.testSpan === undefined && q.s.cold === .5, 'a list travels once a row names its key, beside the words', [q.f, q.s.testSpan]);
q = sent({ hold: [.5, 28, 9, 20] }); check(q.s.hold && near(q.s.hold[2], 9, .06) && near(q.s.hold[3], 20, .06) && near(q.s.hold[1], 28, .5), 'a thing in both hands is as large there as here', q.s.hold);
q = sent({ hold: [.5, 28, 5, 12] }); check(q.s.hold && q.s.hold[2] === 5 && q.s.hold[3] === 12 && q.f.g.length <= 4, "and a keg's own size is not sent", q.f.g);
q = R.told(Object.assign({}, sent({}).f, { g: ['no_such_move', 1, 2] })); check(q.facing === .4 && q.hold === undefined, 'a move this build does not know is passed over', q);

// ---- what is in his hands ----
const rig = X.charRig(X.newHero('wanderer')), c = G.page.window.document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 200; const S = s => Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, s); for (let i = 0; i < 40; i++) rig.update(1 / 60, S({ hold: [.5, 30, 5, 12] }));
const paint = (s, net = null) => { G.ED.net = net; try { return R.paint(g, rig, 100, 120, view, S(s), 26); } finally { G.ED.net = null; } }, keg = paint({ hold: [.5, 30, 5, 12] }), hands = ['L', 'R'].map(k => { const p = rig.hand(k), v = view.p(p[0], p[1], p[2]); return [100 + v[0], 120 + v[1]]; });
check(keg && keg[2] > 6 && Math.abs(keg[0] + keg[2] / 2 - (hands[0][0] + hands[1][0]) / 2) < 4 && keg[1] < Math.min(hands[0][1], hands[1][1]), 'hold, and nothing else said: a keg over his head, on his hands', [keg, hands]);
const seen = []; R.def('moves', 'test_chest', { word: 'testChest', rank: 2, state: { testChest: 2 }, like: { pose: 'cheer' }, held(cv, x, y, o) { seen.push([x, y, o]); return [x - 4, y - 8, 8, 8]; } });
check(R.holds(S({ hold: [.5, 30, 5, 12], testChest: 2 })).id === 'test_chest' && paint({ hold: [.5, 30, 5, 12], testChest: 2 }, 'client')[2] === 8 && seen[0][2].v === 2 && seen[0][2].race === false, 'a row of a higher rank says what it is, and paints that', seen);
const between = [(hands[0][0] + hands[1][0]) / 2, (hands[0][1] + hands[1][1]) / 2]; check(Math.hypot(seen[0][0] - between[0], seen[0][1] - between[1]) < 9 && Math.hypot(seen[0][0] - (keg[0] + keg[2] / 2), seen[0][1] - (keg[1] + keg[3])) < 2, 'with its foot where a keg has its own: between his hands', [seen[0].slice(0, 2), between]);
paint({ testChest: 1 }); const at = seen[1][2].to(rig.hand('R')); check(near(seen[1][0], at[0], 1e-6) && near(seen[1][1], at[1], 1e-6) && seen[1][2].race === true, 'without hold it is at his right hand, and it can ask where any point of the world is on that canvas', [seen[1].slice(0, 2), at]);
R.def('moves', 'test_foe', { word: 'testFoe', rank: 3, state: { hold: [.5, 30, 5, 12], testFoe: true }, like: { pose: 'cheer' }, held: null }); check(paint({ hold: [.5, 30, 5, 12], testFoe: true }) === null && R.holds(S({ hold: [.5, 30, 5, 12], testFoe: true })).id === 'test_foe', 'and one that says null shows nothing: a foe held up is drawn by itself');
done();
