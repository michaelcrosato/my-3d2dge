// The use button (engine/my-3d2dge.js and the agent edition: E.Use, section 21): one button does the one thing in front
// of a body, and one prompt says what (docs/CONTROLS.md, The use button; docs/HANDOFF-MOVES.md, F3). Each case scripted
// with no browser, at the engine's own 120 steps a second.
//   1. reach: a thing is the button's within its range of the thing's rim (a radius, or a box's half sizes), in front of
//      the body (arc), near its height (dz); the body's speed adds to the reach (lead); a thing's own range and arc
//   2. the order: of two things in reach the earlier kind is taken, whichever is nearer; of one kind the nearest; a kind
//      that is not in the order comes after them all; use.all lists them as it would take them
//   3. no flicker: between two things of one kind it keeps the one it has until the other is nearer by more than
//      `nearer`; it keeps a thing a little past the reach it took it at (keep), and lets it go beyond that; an earlier
//      kind coming into reach takes its place at once; a thing gone from the list is let go
//   4. the press: update() answers the thing on the step its button is pressed, once, and null with nothing in reach;
//      use.prompt is the thing's words (a string or a function of it), use.t the game time it has had the thing
//   5. how: things that are not the game's own to write on, their kind and words from o.how; null from it leaves one out
//   6. choose(thing): the player's own choice between two stays over the order until it is out of reach
//   7. the agent edition has it, the same
// Usage: node tools/moves/use.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const E = load('full', { modules: [], console: quiet }), A = load('agent', { modules: [], console: quiet });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120;
const world = (Eng, o) => { const game = new Eng.Game({ headless: true, input: { ...Eng.Input.DEFAULT, interact: ['KeyE', 'Pad3'] } }); game.start({ update() {}, draw() {} }); return { game, use: new Eng.Use(game, o), I: game.input }; };
const man = (x = 0, y = 0, facing = 0) => ({ x, y, z: 0, facing, vx: 0, vy: 0 });
const name = t => t ? t.id : 'none';

for (const [ed, Eng] of [['full', E], ['agent', A]]) {
  const full = ed === 'full', say = s => full ? s : 'the agent edition: ' + s;
  // 1. reach
  { const { use } = world(Eng), B = man(), chest = { id: 'chest', x: 30, y: 0, hx: 6, hy: 5, kind: 'fixture' }, pot = { id: 'pot', x: 0, y: 30, r: 5, kind: 'pickup' };
    const at = (x, y, f = 0, v = 0) => { Object.assign(B, { x, y, facing: f, vx: v, vy: 0 }); use.update(DT, B, [chest, pot]); return name(use.thing); };
    if (full) {
      check('a box is in reach within 15 of its side, not of its middle', at(8, 0) === 'none' && at(9.5, 0) === 'chest', `${at(8, 0)} ${at(9.5, 0)}`);
      check('a round thing within 15 of its rim', (use.update(DT, Object.assign(B, { x: 0, y: 9, facing: Math.PI / 2 }), [pot]), name(use.thing)) === 'none' && (use.update(DT, Object.assign(B, { y: 11 }), [pot]), name(use.thing)) === 'pot');
      check('only what the body faces: behind it, nothing', at(12, 0, 0) === 'chest' && (use.update(DT, Object.assign(B, { x: 12, y: 0, facing: Math.PI }), [chest]), name(use.thing)) === 'none');
      const hi = world(Eng).use; B.x = 12; B.y = 0; B.facing = 0; B.vx = 0; hi.update(DT, Object.assign({}, B, { z: 20 }), [chest]); const up = name(hi.thing); hi.update(DT, Object.assign({}, B, { z: 6 }), [chest]);
      check('nor what is a storey under it (dz: E.HEIGHTS.level)', up === 'none' && name(hi.thing) === 'chest', up + ' ' + name(hi.thing));
      const run = world(Eng).use; run.update(DT, Object.assign(man(0, 0), { vx: 100 }), [chest]); const fast = name(run.thing); const still = world(Eng).use; still.update(DT, man(0, 0), [chest]);
      check('at a run the reach is longer by .16 s of his speed (lead)', fast === 'chest' && name(still.thing) === 'none', fast + ' ' + name(still.thing));
      const own = world(Eng).use, far = { id: 'man', x: 30, y: 0, kind: 'person', range: 26 }, side = { id: 'ring', x: 0, y: -12, kind: 'pickup', arc: Math.PI };
      own.update(DT, man(5, 0), [far]); const a = name(own.thing); own.update(DT, man(0, 0), [side]);
      check('a thing\'s own range and arc are used for it', a === 'man' && name(own.thing) === 'ring', a + ' ' + name(own.thing)); }
    else check(say('it reaches a box by its side, within 15 of it'), at(8, 0) === 'none' && at(9.5, 0) === 'chest'); }
  // 2. the order
  { const { use } = world(Eng, { arc: Math.PI }), B = man(), seat = { id: 'seat', x: 12, y: 0, kind: 'seat' }, who = { id: 'who', x: -10, y: 0, kind: 'person' }, box = { id: 'box', x: 0, y: 6, kind: 'fixture' }, pot = { id: 'pot', x: 0, y: -3, kind: 'pickup' }, odd = { id: 'odd', x: 1, y: 1, kind: 'shrine' }, box2 = { id: 'box2', x: 0, y: -13, kind: 'fixture' };
    use.update(DT, B, [odd, pot, box, who, seat, box2]);
    check(say('the earliest kind of the order is taken, whichever is nearer, and use.all lists them as it would take them'), name(use.thing) === 'seat' && use.kind === 'seat' && use.all.map(name).join(' ') === 'seat who box box2 pot odd', use.all.map(name).join(' '));
    const u2 = world(Eng, { arc: Math.PI }).use; u2.update(DT, B, [box2, box]);
    check(say('of one kind the nearest'), name(u2.thing) === 'box');
    const u3 = world(Eng, { arc: Math.PI, order: ['pickup', 'fixture'] }).use; u3.update(DT, B, [box, pot, who]);
    check(say('the order is the game\'s to give'), name(u3.thing) === 'pot' && u3.all.map(name).join(' ') === 'pot box who', u3.all.map(name).join(' ')); }
  // 3. no flicker
  if (full) { const { use } = world(Eng, { arc: Math.PI }), B = man(), a = { id: 'a', x: -10, y: 0, kind: 'fixture' }, b = { id: 'b', x: 10, y: 0, kind: 'fixture' }, seen = [];
    const at = x => { B.x = x; use.update(DT, B, [a, b]); return name(use.thing); };
    at(-1); for (const x of [-1, 1, -1, 1.5, -.5, 1.9, 0, 1.9]) seen.push(at(x));
    check('between two of a kind it keeps the one it has while he shifts', seen.every(n => n === 'a'), seen.join(' '));
    check('until the other is nearer by more than 4', at(2.1) === 'b' && at(1) === 'b' && at(-1.9) === 'b' && at(-2.1) === 'a');
    const k = world(Eng, { arc: Math.PI }).use, t = { id: 't', x: 0, y: 0, kind: 'fixture' }, C = man(14, 0); k.update(DT, C, [t]); const took = name(k.thing); C.x = 18; k.update(DT, C, [t]); const kept = name(k.thing); C.x = 19; k.update(DT, C, [t]); const gone = name(k.thing); C.x = 18; k.update(DT, C, [t]);
    check('a thing is kept a quarter past the reach it was taken at, let go beyond, and not taken again from there', took === 't' && kept === 't' && gone === 'none' && name(k.thing) === 'none', [took, kept, gone, name(k.thing)].join(' '));
    const o = world(Eng, { arc: Math.PI }).use, pot = { id: 'pot', x: 3, y: 0, kind: 'pickup' }, who = { id: 'who', x: 20, y: 0, kind: 'person' }, D = man(0, 0); o.update(DT, D, [pot, who]); const first = name(o.thing); D.x = 5.5; o.update(DT, D, [pot, who]);
    check('an earlier kind coming into reach takes its place at once', first === 'pot' && name(o.thing) === 'who', first + ' ' + name(o.thing));
    o.update(DT, D, [pot]); const left = name(o.thing); o.update(DT, D, null);
    check('a thing gone from the list is let go, and with no list there is nothing', left === 'pot' && o.thing === null && o.prompt === '' && o.all.length === 0); }
  // 4. the press
  { const { game, use, I } = world(Eng, { arc: Math.PI }), B = man(), box = { id: 'box', x: 8, y: 0, kind: 'fixture', prompt: 'Open the box' }, sign = { id: 'sign', x: 8, y: 0, kind: 'fixture', prompt: t => 'Read the ' + t.id }, got = [];
    game.scene.update = dt => { const hit = use.update(dt, B, B.list); if (hit) got.push(hit.id + (use.pressed ? '!' : '')); };
    B.list = [box]; game.advance(.5); const t = use.t, words = use.prompt; I.press('KeyE'); game.advance(DT * 3); I.release('KeyE'); game.advance(.1);
    check(say('the step its button is pressed, update() answers the thing, once'), got.join(' ') === 'box!' && !use.pressed, got.join(' '));
    check(say('use.prompt is its words, use.t the game time it has had it, use.label() the button\'s name'), words === 'Open the box' && Math.abs(t - .5) < .02 && use.label() === 'E', `${words}, ${t.toFixed(2)}, ${use.label()}`);
    B.list = [sign]; game.advance(DT * 2); const fn = use.prompt, t2 = use.t; B.list = []; I.press('KeyE'); game.advance(DT * 3); I.release('KeyE');
    check(say('a prompt may be a function of the thing; another thing starts its time again; with nothing in reach a press is nothing'), fn === 'Read the sign' && t2 < .03 && got.length === 1, `${fn}, ${t2.toFixed(3)}, ${got.length}`); }
  // 5. how
  if (full) { const body = { id: 'npc', x: 8, y: 0, kind: 'goblin' }, crate = { id: 'crate', x: 4, y: 0, kind: 'wood' }, rock = { id: 'rock', x: 2, y: 0 };
    const { use } = world(Eng, { arc: Math.PI, how: t => t === body ? { kind: 'person', prompt: 'Talk' } : t === crate ? { kind: 'pickup', prompt: 'Lift' } : null }); use.update(DT, man(), [rock, crate, body]);
    check('o.how says how a thing is used where its own fields mean something else, and null from it leaves the thing out', name(use.thing) === 'npc' && use.kind === 'person' && use.prompt === 'Talk' && use.all.map(name).join(' ') === 'npc crate' && body.kind === 'goblin', use.all.map(name).join(' ')); }
  // 6. choose
  if (full) { const { use } = world(Eng, { arc: Math.PI }), B = man(), who = { id: 'who', x: 8, y: 0, kind: 'person' }, pot = { id: 'pot', x: -6, y: 0, kind: 'pickup' };
    use.update(DT, B, [who, pot]); const by = name(use.thing); use.choose(pot); use.update(DT, B, [who, pot]); const chosen = name(use.thing); use.update(DT, B, [who, pot]); const stays = name(use.thing);
    B.x = 14; use.update(DT, B, [who, pot]); const out = name(use.thing); B.x = 0; use.update(DT, B, [who, pot]);
    check('choose(thing) holds one over the order until it is out of reach, and then the order is back', by === 'who' && chosen === 'pot' && stays === 'pot' && out === 'who' && name(use.thing) === 'who', [by, chosen, stays, out, name(use.thing)].join(' ')); }
}
check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} problem${problems.length > 1 ? 's' : ''}:\n  ` + problems.join('\n  ') + '\n' : '\nall the use button\'s checks pass\n');
process.exit(problems.length ? 1 : 0);
