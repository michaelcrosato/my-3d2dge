// What hands do is heard from where it is done (src/emberdeep/71-hands.js: sfxAt, sfxBody, sfxRun), by the calls the game's
// sound gets: no sound is made here (how each sounds is node tools/ed-sounds.mjs --check).
//   1. sfxAt: whole beside him, less with the way, nothing past 280, { far } times that; in a party by whoever is nearest;
//      in a shared world by this copy's own hero; a pitch never quite the same but for the ones in tune; ten of one kind at once each softer; { side } from the
//      side of the picture it is on; a small one of player 1's own hands to his controller, nobody else's; in the playground whole
//   2. sfxBody: the floor chooses (stone, planks, soft, water), or what a crash says it went into; the heavier the deeper, the
//      harder the louder; a skeleton rattles
//   3. sfxRun: once each `every` of the way whatever the steps, forward or back; quicker, higher and louder with speed
//   4. every name given to sfx, sfxAt and sfxRun anywhere in the game's sources is a sound the page has: one that is none is silence, and a line in a console nobody reads
// Usage: node tools/build.mjs, then node tools/hands/heard.mjs [--file <a built page>]   (no browser; exit code 1 on a failure)
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from '../page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..'), at = process.argv.indexOf('--file'); let fails = 0;
const ok = (c, what, detail) => { if (!c) fails++; console.log(`  ${c ? 'ok  ' : 'FAIL'} ${what}${c || detail === undefined ? '' : ': ' + JSON.stringify(detail)}`); };
const page = open(resolve(root, at >= 0 ? process.argv[at + 1] : 'examples/emberdeep.html'), { hash: '#depth-1' }), X = page.window.__ed, H = page.window.__edHands, ED = X.ED; for (let i = 0; i < 200 && !(X.game.sceneName && ED.mode); i++) { page.tick(); await null; }
const calls = [], A = X.game.audio; A.sfx = (n, o) => { calls.push([n, o || {}]); return { playing: true }; }; const heard = fn => { calls.length = 0; fn(); return calls.slice(); };
ED.foes.length = 0; const h = ED.hero, near = (a, b, by = .01) => Math.abs(a - b) <= by, there = (d, e = 0) => ({ x: h.x + d, y: h.y + e }), breath = () => { X.game.real += 1; }, vol = (d, o) => { breath(); const c = heard(() => H.at('hnd_grip', there(d), o)); return c.length ? c[0][1].vol : 0; };

console.log('1. from its place');
ok(vol(0) === 1 && vol(79) === 1 && near(vol(180), .5) && vol(300) === 0, 'whole within 80, half at 180, nothing past 280', [vol(0), vol(79), vol(180), vol(300)]);
ok(near(vol(180, { vol: .4 }), .2) && near(vol(540, { far: 3 }), .5) && vol(300, { far: 3 }) > .85, '{ vol } times that; { far: 3 }: three times as far', [vol(180, { vol: .4 }), vol(540, { far: 3 })]);
ok(H.at('hnd_grip', there(400)) === null && H.at('hnd_grip', there(0)).playing, 'null where nobody hears it, else its handle');
const v = n => heard(() => H.at(n, there(0)))[0][1].vary; ok(v('hnd_grip') === .07 && v('hnd_parry') < .01 && v('hnd_secret') < .01 && heard(() => H.at('hnd_grip', there(0), { vary: .2 }))[0][1].vary === .2, 'never twice the same, but the ones in tune', [v('hnd_grip'), v('hnd_parry')]);
const pan = (x, y) => heard(() => H.at('hnd_gate_land', there(x, y), { far: 4, side: true }))[0][1].pan, R = X.game.view.screenDirToGround(1, 0), l = Math.hypot(...R); ok(pan(R[0] / l * 300, R[1] / l * 300) > .5 && pan(-R[0] / l * 300, -R[1] / l * 300) < -.5 && !('pan' in heard(() => H.at('hnd_gate_land', there(300, 0), { far: 4 }))[0][1]), '{ side: true }: from the right what is right of him, from the left what is left', [pan(R[0] / l * 300, R[1] / l * 300)]);
const pad = [], ds = page.window.My3D2dge.DualSense.attach(X.game); ds.speaker = n => { pad.push(n); return { playing: true }; };
H.at('hnd_grip', h); H.at('hnd_body_stone', h); H.at('hnd_grip', there(0)); ok(pad.join() === 'hnd_grip', 'a small one of his own hands goes to his controller: not a body, nor another\'s grip beside him', pad);
breath(); const ten = heard(() => { for (let i = 0; i < 10; i++) { H.at('hnd_burst_wood', there(0)); X.game.real += .04; } }).map(k => k[1].vol), one = (breath(), heard(() => H.at('hnd_burst_wood', there(0)))[0][1].vol); ok(ten[0] === 1 && ten.every((u, i) => !i || u < ten[i - 1]) && ten[9] < .3 && one === 1, 'ten of one kind in a breath, each softer than the last; after it whole again', ten.map(u => +u.toFixed(2)));
const q = X.party.add({ character: 'codex' }); q.x = h.x + 1000; q.y = h.y; pad.length = 0; breath(); let c = heard(() => H.at('hnd_grip', q)); ok(c.length === 1 && c[0][1].vol === 1 && !pad.length, 'in a party whoever is nearest hears it, and a friend\'s hands are not on player 1\'s controller', [c, pad]);
ED.net = 'client'; c = heard(() => H.at('hnd_body_stone', q)); const own = heard(() => H.at('hnd_body_stone', h)); ED.net = null; ok(!c.length && own.length === 1, 'in a shared world this copy\'s own hero is the ear', [c.length, own.length]); X.party.remove(1);
const mode = ED.mode; ED.mode = 'playground'; ok(vol(5000) === 1, 'in the playground, where he is no hero of the world, whole'); ED.mode = mode;

console.log('2. a body');
const L = ED.L, i = Math.floor(h.y / 16) * L.w + Math.floor(h.x / 16), was = L.map.floorTags[i], theme = L.theme, body = (o, u = {}) => (breath(), heard)(() => H.body(Object.assign({ x: h.x, y: h.y, team: 'foe', mass: 1 }, u), o)), on = (tag, id) => { L.map.floorTags[i] = tag; L.theme = id ? { id } : theme; const n = body()[0][0].slice(9); L.map.floorTags[i] = was; L.theme = theme; return n; };
const F = { bare: on(null, 'crypt'), ice: on('ice', 'frost'), water: on('water', 'aqueduct'), snow: on('snow', 'frost'), web: on('web', 'cavern'), planks: on('bridge', 'ruins'), arch: on('bridge', 'sky'), moss: on(null, 'fungal') };
ok(JSON.stringify(Object.values(F)) === '["stone","stone","water","soft","soft","wood","stone","soft"]', 'the floor chooses: stone, ice, water, snow, silk, a bridge of planks, one of stone, the warrens', F);
ok(['wall', 'foe', 'hero', 'thing', 'water', 'floor'].map(into => body({ into })[0][0].slice(9)).join() === 'wall,body,body,wood,water,stone', 'in its place what a crash says it went into', ['wall', 'foe', 'hero', 'thing', 'water', 'floor'].map(into => body({ into })[0][0]));
const p = (m, s) => body({}, { mass: m, scale: s })[0][1].pitch; ok(p(1) === 1 && p(3) < .85 && p(99) >= .55 && p(.35) > 1.15 && p(1, 1.6) < .9, 'the heavier the deeper, the smaller the higher', [p(.35), p(1), p(3), p(99), p(1, 1.6)]);
ok(body({ hard: 1 })[0][1].vol === 1 && body({ hard: 0 })[0][1].vol === .5 && body({ hard: 9 })[0][1].vol === 1, 'the harder the louder'); ok(body({}, { rig: { o: { skeleton: true } } }).map(k => k[0]).pop() === 'hnd_bones', 'a skeleton rattles');

console.log('3. what turns or rolls');
const run = (step, k, n = 240) => { const o = there(0), T = []; const C = heard(() => { for (let j = 0; j < n; j++) if (H.run(o, 'hnd_cart', step, 24, k)) T.push(j); }); return { n: C.length, T, o: C[0] && C[0][1] }; };
const slow = run(.5, .2), fast = run(2, .9), back = run(-2, .9), fine = run(.25, .2, 480); ok(slow.n === 5 && fast.n === 20 && back.n === 20 && fine.n === 5 && slow.T.length === 5, 'once every 24 units, whatever the steps, and back as well', [slow.n, fast.n, back.n, fine.n]);
ok(fast.o.pitch > slow.o.pitch && fast.o.vol > slow.o.vol, 'faster is higher and louder', [slow.o, fast.o]); { const o = there(0), C = heard(() => { for (let j = 0; j < 48; j++) { H.run(o, 'hnd_cart', 1, 24); H.run(o, 'hnd_chain', 1, 12); } }); ok(C.filter(k => k[0] === 'hnd_cart').length === 2 && C.filter(k => k[0] === 'hnd_chain').length === 4, 'two of them on one thing, each by its own way', C.map(k => k[0])); }
console.log('4. every sound asked for is one there is');
{ // (the words of a call's own argument: sfxAt(e < 2 ? 'a' : 'b', at) asks for a or b. Not what is compared with, nor what another call in it is given (isHis('shield') ? ...), nor a piece of a name put together as it is asked for; nor a sound that is made there and then, [{ wave: ... }])
  const dir = join(root, 'src/emberdeep'), asked = new Map(); for (const f of readdirSync(dir).filter(f => f.endsWith('.js'))) {
    const s = readFileSync(join(dir, f), 'utf8'); for (const m of s.matchAll(/(?<![\w$])(sfx|sfxAt|sfxRun)\(/g)) {
      if (/function\s*$/.test(s.slice(Math.max(0, m.index - 12), m.index))) continue; const args = ['']; let d = 0, q = ''; for (let i = m.index + m[0].length; i < s.length; i++) { const c = s[i]; if (q) { args[args.length - 1] += c; if (c === '\\') args[args.length - 1] += s[++i]; else if (c === q) q = ''; continue; } if (c === "'" || c === '"' || c === '`') q = c; else if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) { if (!d--) break; } else if (c === ',' && !d) { args.push(''); continue; } args[args.length - 1] += c; }
      const own = (args[m[1] === 'sfxRun' ? 1 : 0] || '').trim(), a = (/^[[{]/.test(own) ? '' : own).replace(/[\w$.]+\([^()]*\)/g, '').replace(/[=!]==?\s*(['"])[^'"]*\1|(['"])[^'"]*\2\s*[=!]==?/g, ''); for (const w of a.matchAll(/(\+\s*)?(['"])([\w:-]+)\2(\s*\+)?/g)) if (!w[1] && !w[4]) asked.set(w[3], f + ':' + s.slice(0, m.index).split('\n').length); } }
  const none = [...asked].filter(([n]) => !Object.hasOwn(A.presets, n)); ok(asked.size > 150 && !none.length, `${asked.size} of them in the sources, each one of the page's ${Object.keys(A.presets).length}`, none.length ? none : asked.size); }
ok(!page.errors.length && !X.game.errors.length, 'no error in the page', page.errors.slice(0, 2)); console.log(fails ? `heard: FAILED (${fails})` : 'heard: all passed'); process.exit(fails ? 1 : 0);
