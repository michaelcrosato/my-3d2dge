// The row of the playground (src/emberdeep/93-playground.js, WHAT AILS HIM): fourteen plates, beside each a thing that does something to whoever steps on it, a stone face and a perch between
// them; the ailments are the engine's (section 28: tools/ailments-test.mjs holds their figures and their rules). What this holds, a line a case, each on a page of its own:
//   1. the addresses of all sixteen, for the three heroes: the reset point, the sign, the how-to
//   2. a foot on a plate, and who stays on it has what is to be had there, a while after the foot and not at once; none of it costs a heart, and all of it is over by itself or by what the sign says. And so has who comes along the
//      row from either side and stops on it, whichever way he then faces
//   3. who runs across a plate that winds up is past it
//   4. how he gets out, plate by plate, each beside the same plate with nothing done: the sword put away, a turned back, presses, the stick from side to side, the wheel, a cut, standing still, the fire. A cut made on a plate has its
//      thing from wherever on the plate he stands and whichever way he came. The magnet has him by his blade's end, or his gun's, and by nothing that is no steel; in the mire his legs are gone where they go in. And what a sign says it
//      says to a phone too
//   5. the stone face has whoever moves while its eyes are open and nobody who stands; the perch's sack has him tottering, the stick away from the drop saves him and none lets him fall; ducked, it goes over him
//   6. while a thing has his hands, or a spell, he cuts nothing, rolls nowhere and is offered nothing; a reset takes all of it off him, and none of it is there in the version as it is in the game
// Usage: node tools/build.mjs, then node tools/stations/ailments.mjs   (or node tools/stations-test.mjs ailments)
import { station, check, every, done, HEROES, secs } from './lib.mjs';

const PLATES = [['coil', 'shocked'], ['lamp', 'blinded'], ['magnet', 'lifted'], ['bell', 'deafened'], ['scarecrow', 'afraid'], ['web', 'stuck'], ['whirl', 'dizzy'], ['vent', 'frozen'], ['mire', 'pgMired'], ['mushroom', 'sick'], ['gas', 'coughing'], ['toadstools', 'pgSpell'], ['spring', 'wet'], ['fire', 'hot']];
const S = Object.fromEntries([...PLATES.map(p => p[0]), 'stare', 'perch'].map(id => [id, station(id)])), HUNG = (id, name, hero = 'wanderer') => (id === 'magnet' && hero === 'wanderer' ? 'pgHung' : name);   // (a person hangs by what he holds, the others are lifted)

console.log('1. the addresses'); for (const id in S) await S[id].stands();

console.log('2. a foot on a plate');
/** he is put on the plate and stays (or runs over it): when the thing took him, what he had, when he was rid of it */
const stay = (F, [id, name, over]) => {
  const row = F.PG.ground('row'), p = row.plates.find(q => q.n === over.n), h = F.h, had = new Set(); let on = -1, off = -1, z = 0; const seen = F.watch(() => { const a = h.ails(name) > 0; if (h.ailing) had.add(h.ailing.name); if (a && on < 0) on = F.t; if (!a && on >= 0 && off < 0) off = F.t; z = Math.max(z, h.z); });
  if (over.run) { F.put(p.x - 60, p.y, 0).tick(4).zero(); F.go(1, 0).tick(80).go().tick(30); } else { F.put(p.x + 1, p.y + 1, -Math.PI / 2).zero(); F.tick(Math.round(60 * over.secs)); } seen();
  return { id, on, off, had: [...had], z, words: F.words, x: h.x - p.x, hearts: F.PG.inYard.hp && F.PG.inYard.hp.n, now: h.ailing && h.ailing.name };
};
const R = (await Promise.all(HEROES.map(async hero => (await Promise.all(PLATES.map(([id, name], i) => S[id].visit({ hero }, stay, [id, HUNG(id, name, hero), { n: i + 1, secs: 2.2 }])))).map((r, i) => Object.assign({ hero, id: PLATES[i][0] }, r))))).flat();
every(R, r => r.on > .2 && r.on < 1.6, 'who stays on a plate has what its thing gives, and not at once: ' + R.slice(0, 14).map(r => r.id + ' ' + secs(r.on)).join(', '));
every(R, r => r.words?.length > 0, 'and a word for it rises');
every(R, r => !!r.words && (r.hearts === undefined || r.hearts === 3), 'none costs a heart');
const ALONG = await Promise.all(PLATES.flatMap(([id, name], i) => [1, -1].map(way => S[id].visit({}, (F, [id, name, n, way]) => { const p = F.PG.ground('row').plates[n], h = F.h; F.put(p.x - 38 * way, p.y, way > 0 ? 0 : Math.PI).tick(6); F.go(way, 0); F.until(() => Math.abs(h.x - p.x) < 4, 3); F.go(); return { id, way, on: F.until(() => h.ails(name) > 0, 2.4) }; }, [id, HUNG(id, name), i, way]))));
every(ALONG, r => r && r.on >= 0, 'and who comes along the row, from the west or the east, and stops on it has it as well');

console.log('3. run over'); const O = await Promise.all(PLATES.map(([id, name], i) => S[id].visit({}, stay, [id, HUNG(id, name), { n: i + 1, run: true }])));
every(O, r => r && r.on < 0, 'who runs across is past it');
every(O, r => r && r.x > 40, 'and none of them stops him');

console.log('4. how he gets out');
const at = (F, n) => { const p = F.PG.ground('row').plates[n - 1]; F.put(p.x + 1, p.y + 1, -Math.PI / 2).zero(); return p; };
/** the same plate twice: with nothing done, and with the way out: how long it had him */
async function outOf(id, n, name, way, arg, need, what) {
  const f = (F, [n, name, way, arg]) => { const p = F.PG.ground('row').plates[n - 1]; F.put(p.x + 1, p.y + 1, -Math.PI / 2).zero(); const h = F.h, on = F.until(() => h.ails(name) > 0, 3), t = F.t; if (way) (0, eval)('(' + way + ')')(F, h, arg); const off = F.until(() => !h.ails(name), 14 - (F.t - t)); return { on, had: off < 0 ? -1 : F.t - t, by: h.freedBy, words: F.words, ail: h.ailing && h.ailing.name }; };
  const [a, b] = await S[id].visits([[{}, f, [n, name, null]], [{}, f, [n, name, String(way), arg]]]); check(!!a && !!b && a.on > 0 && b.had >= 0 && need(b.had, a.had < 0 ? 99 : a.had, b), `${what}: ${secs(b && b.had)} for ${secs(a && a.had)} left to itself`, [a, b]); return b;
}
const mash = (F, h, k) => { for (let i = 0; i < 90 && h.ails(k[0]) > 0; i++) { F.press(k[1 + i % (k.length - 1)]).tick(7); } }, rock = (F, h, k) => { for (let i = 0; i < 60 && h.ails(k) > 0; i++) { F.go(i & 1 ? -1 : 1, 0).tick(8); } F.go(); };
await outOf('lamp', 2, 'blinded', (F, h) => { F.go(0, 1).tick(14).go(); }, 0, (b, a) => b < 1.1 && a > 5, 'the lamp: his back to it');
await outOf('magnet', 3, 'pgHung', (F, h) => { F.tick(20); F.press('slot3'); }, 0, (b, a, r) => b < .8 && a > 2, 'the magnet: the sword put away, and he drops');
await outOf('web', 6, 'stuck', mash, ['stuck', 'jump', 'attack'], (b, a) => b < 2 && a > 5, 'the web: any button, again and again');
await outOf('web', 6, 'stuck', rock, 'stuck', (b, a) => b < 2.4 && a > 5, 'the web: the stick from side to side');
await outOf('whirl', 7, 'dizzy', mash, ['dizzy', 'jump'], (b, a) => b < 2 && a > 2.2, 'the whirligig: any button brings him round');
await outOf('vent', 8, 'frozen', rock, 'frozen', (b, a) => b < 1.8 && a > 2.4, 'the ice: the stick from side to side');
await outOf('mire', 9, 'pgMired', rock, 'pgMired', (b, a) => b < 1.6 && a > 7, 'the mire: the stick from side to side');
await outOf('mire', 9, 'pgMired', mash, ['pgMired', 'jump', 'attack', 'dodge'], (b, a) => b > 6, 'the mire: buttons are no way out');
await outOf('mushroom', 10, 'sick', (F, h) => { F.go(1, 0); F.until(() => !h.ails('sick'), 9); F.go(); }, 0, (b, a) => a < 4 && b > a + 2, 'the mushroom: standing still he is rid of it; walking he carries it about');
await outOf('toadstools', 12, 'pgSpell', mash, ['pgSpell', 'jump', 'attack'], (b, a, r) => b < 1.2 && a > 2 && !r.ail, 'the toadstools: any button, and he never sleeps');
{ const v = await S.vent.visit({}, F => { const p = F.PG.ground('row').plates[7], h = F.h; F.put(p.x, p.y, -Math.PI / 2); const cold = F.until(() => h.ails('cold') > 0, 6); return { cold, on: h.ails('frozen') }; }); check(v && v.cold > 3 && !v.on, `and out of it he is cold (${secs(v && v.cold)} from the foot)`, v); }
{
  const [far, near, cut, late, webbed] = await Promise.all([S.bell.visit({}, F => { const p = F.PG.ground('row').plates[3]; F.put(p.x, p.y, 0).tick(10); F.go(1, 0).tick(45).go(); let on = 0; const off = F.watch(() => { if (F.h.ails('deafened')) on++; }); F.tick(200); off(); return on / 60; }), S.bell.visit({}, F => { const p = F.PG.ground('row').plates[3]; F.put(p.x, p.y, 0); let on = 0; const off = F.watch(() => { if (F.h.ails('deafened')) on++; }); F.tick(200); off(); return on / 60; }),
    S.scarecrow.visit({}, F => { const p = F.PG.ground('row').plates[4]; F.put(p.x, p.y - 10, -Math.PI / 2).tick(3); F.press('attack'); let on = 0; const off = F.watch(() => { if (F.h.ails('afraid')) on++; }); F.tick(150); off(); return [on, F.words]; }), S.scarecrow.visit({}, F => { const p = F.PG.ground('row').plates[4], y = F.h.y; F.put(p.x, p.y, -Math.PI / 2); F.until(() => F.h.ails('afraid') > 0, 2); const d0 = F.off(F.h, p.thing); F.tick(60); return [d0, F.off(F.h, p.thing)]; }),
    S.web.visit({}, F => { const p = F.PG.ground('row').plates[5]; F.put(p.x, p.y - 10, -Math.PI / 2).tick(2); F.press('attack'); let on = 0; const off = F.watch(() => { if (F.h.ails('stuck')) on++; }); F.tick(150); off(); return on; })]);
  check(near > 1 && far < near - .25, `the bell: ${secs(near)} deaf on its plate, ${secs(far)} from where he had run to`); check(cut && cut[0] === 0, 'the scarecrow: cut down before its arms are up, it frightens nobody', cut); check(late && late[1] > late[0] + 60, 'and awake it has him run from it', late); check(webbed === 0, 'the web: cut down, it has nobody', webbed);
  const [gas, wet, dry, warm] = await Promise.all([S.gas.visit({}, F => { const p = F.PG.ground('row').plates[10], h = F.h; F.put(p.x, p.y, -Math.PI / 2); const on = F.until(() => h.ails('coughing') > 0, 3), at = F.walk([p.thing[0] + 12, p.thing[1]], () => F.prompt === 'shut_gas', 4); F.press('interact'); const shut = F.until(() => F.words.includes(F.line('say.shut_off').toUpperCase()), 4); F.until(() => !F.act, 3); F.put(p.x, p.y, -Math.PI / 2); let coughs = 0; F.until(() => !h.ails('coughing'), 4); const off = F.watch(() => { if (h.ails('coughing')) coughs++; }); F.tick(120); off(); return { on, at, shut, coughs }; }),
    S.spring.visit({}, F => { const p = F.PG.ground('row').plates[12], h = F.h; F.put(p.x, p.y, -Math.PI / 2); const on = F.until(() => h.ails('wet') > 0, 3), off = F.until(() => !h.ails('wet'), 9); return { on, off, cold: h.ails('cold') }; }), S.spring.visit({}, F => { const p = F.PG.ground('row').plates[12], h = F.h; F.put(p.x, p.y, -Math.PI / 2); F.until(() => h.ails('wet') > 0, 3); let c = 0; F.go(1, 0); for (let i = 0; i < 16; i++) { F.go(i & 1 ? -1 : 1, 0).tick(18); c = Math.max(c, h.ails('cold')); } F.go(); return { wet: h.ails('wet'), c }; }),
    S.fire.visit({}, F => { const p = F.PG.ground('row').plates[13], h = F.h; h.ail('cold', { time: 20 }); h.ail('wet', { time: 20 }); F.put(p.x, p.y - 30, -Math.PI / 2).tick(6); const at = F.walk(p.thing, () => F.prompt === 'warm_hands', 3); F.press('interact'); const on = F.until(() => F.act === 'warm', 2), off = F.until(() => !h.ails('cold') && !h.ails('wet'), 4), up = F.prompt; F.press('interact'); return { at, on, off, up, over: F.until(() => !F.act, 2) }; })]);
  check(gas && gas.on > 0 && gas.at >= 0 && gas.shut > 0 && gas.coughs === 0, 'the gas: the wheel on its pipe shuts it, and the plate is clear', gas); check(wet && wet.on > 0 && wet.off > 0 && wet.off < 3.4 && !wet.cold, `the spring: standing still he shakes himself dry (${secs(wet && wet.off)})`, wet); check(dry && dry.wet > 0 && dry.c > 0, 'and running about he stays wet, and gets cold', dry);
  check(warm && warm.at >= 0 && warm.on >= 0 && warm.off > 0 && warm.up === 'stand' && warm.over >= 0, `the fire: his hands held to it, the cold and the wet are gone in ${secs(warm && warm.off)}, and a press gets him up`, warm);
}

const WHEEL = await S.gas.visit({}, F => { const out = [], p = F.PG.ground('row').plates[10], W = [p.thing[0] + 12, p.thing[1] - .4]; for (const run of [false, true]) for (let a = 0; a < 360; a += 45) { F.spot('gas').tick(10); const g = () => F.PG.ground('row').gas; F.put(W[0] + 52 * Math.cos(a * Math.PI / 180), W[1] + 52 * Math.sin(a * Math.PI / 180), a * Math.PI / 180 + Math.PI).tick(4).fresh(); F.hold('sprint', run); const t = F.walk(W, () => F.prompt === 'shut_gas', 2); F.hold('sprint', false); if (t < 0) continue; F.press('interact'); F.until(() => F.words.includes('SHUT OFF'), 2.5); out.push({ a, run, got: F.words.includes('SHUT OFF') }); F.tick(60); } return out; });
every(WHEEL || [], w => w.got, 'the wheel on the gas pipe: whoever is offered it, walking or at a sprint, has it for a press on the prompt\'s first step'); check((WHEEL || []).length > 8, 'and it is offered from most sides', (WHEEL || []).length);
{
  const spots = [[0, 0], [0, 12], [0, -10], [11, 4], [-11, 4]], CUT = await Promise.all([['scarecrow', 4, 'afraid'], ['web', 5, 'stuck']].flatMap(([id, n, name]) => spots.flatMap(([x, y]) => [0, 180, 90].map(face => S[id].visit({}, (F, [id, n, name, x, y, face]) => { const p = F.PG.ground('row').plates[n], h = F.h; F.put(p.x + x, p.y + y, face * Math.PI / 180); F.until(() => F.PG.ground('row')[id].k > 0, 1); F.tick(5).press('attack'); let had = 0; const off = F.watch(() => { if (h.ails(name) > 0) had++; }); F.tick(70); off(); return { id, x, y, face, had, off: F.off(h, [...p.thing, 0]) }; }, [id, n, name, x, y, face])))));
  every(CUT, c => c && !c.had && c.off > 18 && c.off < 34, 'a cut has the scarecrow, and the web, from anywhere on the plate and with his face or his back to it; and he ends up before it, not past it');
  const HELD = ['sword', 'blades', 'shield', 'torch', 'longgun', 'crossbow'], M = await S.magnet.visit({}, (F, HELD) => { const p = F.PG.ground('row').plates[2], out = []; for (const id of [...HELD, 'club', 'staff', 'bow', 'ball', 'rake', 'bell', 'away']) { F.h.ail(null); F.spot('magnet').tick(100); F.PG.ready(id); F.tick(30); F.put(p.x, p.y, 0); const on = F.until(() => F.h.ailing, 1), t = (F.tick(40), F.h.ailing && F.rig.tip()); out.push({ id, on, name: F.h.ailing && F.h.ailing.name, off: t ? F.off(t, [p.x, p.y, 46.5]) : null, up: F.h.z }); } return out; }, HELD);
  every((M || []).slice(0, 6), m => m.name === 'pgHung' && m.off < (m.id === 'blades' ? 5 : 2.5) && m.up > 3, 'the magnet has him by the end of what steel he holds, off the ground: ' + HELD.join(', ')); every((M || []).slice(6), m => m.on < 0, 'and has no hold on a club, a staff, a bow, a ball, a rake, a bell or an empty hand');
  const MUD = await Promise.all(['iso', 'topdown', 'side'].map(view => S.mire.visit({ view }, (F, view) => {   // (each foot, where it would be seen under the mud, is the pool's own colour, at ten moments: now and then a bubble is there, and in the flattest view the rim round his legs)
    const p = F.PG.ground('row').plates[8]; F.quiet(); F.put(p.x, p.y, -Math.PI / 2); F.until(() => F.h.ails('pgMired') > 0, 2); F.tick(30); const c = F.game.screen.buf.getContext('2d'), at = q => Array.from(c.getImageData(Math.round(q[0]), Math.round(q[1]), 1, 1).data).slice(0, 3), mud = at(F.px(view === 'side' ? [p.x + 9, p.y, -5] : [p.x + (view === 'iso' ? 8 : 12), p.y + (view === 'iso' ? -8 : 1), 0]));
    let hid = 0; const odd = []; for (let k = 0; k < 10; k++) { F.tick(3); const sunk = 1 + 7 * F.h.ails('pgMired'); for (const s of ['L', 'R']) { const f = F.foot(s), q = at(F.px([f[0], f[1], f[2] - sunk], F.h)); if (q.every((v, i) => Math.abs(v - mud[i]) < 14)) hid++; else odd.push(q.join()); } }
    return { view, mud, hid, odd };
  }, view)));
  every(MUD, m => m && m.hid >= 10, `in the mire his feet are not to be seen, in any view (${MUD.map(m => m && m.hid).join(', ')} of 20 looks)`);
  const LINES = await S.magnet.visit({}, (F, ids) => { const keys = ids.map(id => F.PG.howto(id).length); F.I.lastDevice = 'touch'; return ids.map((id, i) => ({ id, keys: keys[i], touch: F.PG.howto(id).length })); }, [...Object.keys(S), 'arms', 'shieldman', 'guns', 'staff', 'low_wall', 'post_gun', 'saddle']);
  every(LINES || [], l => l.keys > 1 && l.touch >= l.keys, 'none of these stations, nor of the arms\', says less on a phone than at the keys');
}

console.log('5. the stone face, and the perch');
{
  const G = await S.stare.visits([[{}, F => { const h = F.h, G = () => F.PG.ground('row').stare; F.put(632, 1470, Math.PI / 2).zero(); F.tick(420); return { ...G(), had: h.ails('petrified') }; }], [{}, F => { const h = F.h, G = () => F.PG.ground('row').stare; F.put(632, 1440, Math.PI / 2); F.until(() => G().eyes === 2, 6); F.go(0, 1); const on = F.until(() => h.ails('petrified') > 0, 1), x = [h.x, h.y]; F.tick(40); const off = F.until(() => !h.ails('petrified'), 5); F.go(); return { on, off, moved: F.off(x, h), ...G() }; }],
    [{}, F => { const h = F.h, G = () => F.PG.ground('row').stare; F.put(632, 1424, Math.PI / 2).tick(3); F.until(() => G().eyes === 0, 6); let n = 0; while (h.y < 1520 && n++ < 900) { F.go(0, G().eyes === 2 ? 0 : 1).tick(1); } F.go(); return { ...G(), y: h.y, words: F.words }; }]]);
  check(G[0] && !G[0].caught, 'who stands still before the stone face is let be, seven seconds long', G[0]); check(G[1] && G[1].on >= 0 && G[1].caught === 1 && G[1].off > 1, `who moves while its eyes are open is a statue for ${secs(G[1] && G[1].off + 2 / 3)}`, G[1]); check(G[2] && G[2].past === 1 && !G[2].caught, 'and who goes while they are shut and stands while they are open is past it', G[2]);
  const up = (F, way) => { const h = F.h, G = () => F.PG.ground('row').perch; F.until(() => Math.abs(G().y - 1472) > 34, 4); F.put(63, 1470, -Math.PI / 2, 15).tick(4); let on = 0, low = 99; if (way === 'duck') F.hold('crouch'); const off = F.watch(() => { const a = h.ails('tottering') > 0; if (a) on++; low = Math.min(low, h.z); F.go(0, way === 'save' && a ? (h.y > 1472 ? -1 : 1) : 0); }); F.tick(way === 'duck' ? 260 : 280); off(); return { on, low, z: h.z, ...G() }; };
  const P = await S.perch.visits(['save', 'none', 'duck'].map(w => [{}, up, w])); check(P[0] && P[0].saved >= 2 && P[0].low > 13 && P[0].best >= 2, `the perch: the stick away from the drop saves him, ${P[0] && P[0].saved} swings running`, P[0]); check(P[1] && P[1].on > 20 && P[1].low < 3, 'with none he hangs there and goes over', P[1]); check(P[2] && !P[2].hits && P[2].z > 13, 'and ducked, the sack goes over him', P[2]);
}

console.log('6. his hands, a reset, and as in the game');
{
  const H = await S.web.visits([[{}, F => { const p = F.PG.ground('row').plates[5]; F.put(p.x, p.y, -Math.PI / 2); F.until(() => F.h.ails('stuck') > 0, 3); const seen = new Set(), x = [F.h.x, F.h.y]; const off = F.watch(() => { if (F.PG.inYard.blade && F.PG.inYard.blade.busy) seen.add('cut'); if (F.h.rolling) seen.add('roll'); if (F.prompt) seen.add(F.prompt); }); F.press('attack').tick(12).press('dodge').tick(12).press('interact').tick(12); off(); return { seen: [...seen], off: F.off(x, F.h) }; }], [{}, F => { const p = F.PG.ground('row').plates[5]; F.put(p.x, p.y, -Math.PI / 2); F.until(() => F.h.ails('stuck') > 0, 3); F.spot('web').tick(3); return { ail: F.h.ailing, has: F.PG.ground('row').web.has }; }]]);
  check(H[0] && !H[0].seen.length && H[0].off < 2, 'held fast, his presses tear at the web: no cut, no roll, no prompt', H[0]); check(H[1] && !H[1].ail && !H[1].has, 'a reset has none of it on him', H[1]);
  // (what holds him has his presses spent on it by the engine; under a spell nothing holds him, and there it is the page that must refuse them)
  const HELD = [['coil', 0], ['magnet', 2], ['web', 5], ['vent', 7], ['mire', 8], ['toadstools', 11]], N = await Promise.all(HELD.map(([id, k]) => S[id].visit({}, (F, [id, k]) => { const p = F.PG.ground('row').plates[k], B = F.PG.inYard.blade; F.put(p.x, p.y, -Math.PI / 2); const on = F.until(() => F.h.ailing && !F.h.ailing.hands, 3); let cut = 0, roll = 0, went = 0; const off = F.watch(() => { if (!F.h.ailing || F.h.ailing.hands) return; if (B.busy) cut++; if (F.h.rolling) roll++; if (F.prompt) went++; }); F.press('attack').tick(10).press('dodge').tick(10).press('interact').tick(6); off(); return { id, on, cut, roll, went }; }, [id, k])));
  every(N, q => q && q.on >= 0 && !q.cut && !q.roll && !q.went, `with no hands of his own he cuts nothing, rolls nowhere and is offered nothing: ${HELD.map(q => q[0]).join(', ')}`);
  const V = await S.vent.visit({ version: 'game' }, F => { const P = F.PG.ground('row').plates, h = F.ED ? F.ED.hero : F.h; let n = 0; for (const p of P) { h.x = p.x; h.y = p.y; F.tick(100); if (F.h.ailing || (F.PG.ground('row')[['coil', 'lamp', 'magnet', 'bell', 'scarecrow', 'web', 'whirl', 'vent', 'mire', 'mushroom', 'gas', 'toadstools', 'spring', 'fire'][p.n - 1]] || {}).n) n++; } return n; }); check(V === 0, 'as in the game the things only stand there', V);
}
done();
