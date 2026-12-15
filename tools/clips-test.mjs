// The clip player suite (src/mocap/mocap.js: rig.clips, the player Mocap.drive gives a Humanoid): each case on a rig
// with no browser, on the full engine and on the agent edition.
//   1. a driven rig nobody asks to play: its joints are those of a rig that was never driven, step for step
//   2. a one-shot: it fades in over the rig's own animation, plays once, lets go, and the rig's own pose is back exactly
//   3. a loop stays until stop(); stop(0) lets go at once; hold keeps a one-shot's last pose
//   4. one clip into the next: play over a clip crosses over with no jump in any joint; then (a name, [name, options],
//      a function) runs at a one-shot's end
//   5. mask 'upper': the legs are the rig's own walk, the arms the clip's
//   6. until: 'move' lets go when the state says the body walks; a function of the state does too
//   7. cues fire once as the clip passes their moment, every time round a loop, at any frame rate
//   8. a clip that travels: moved adds up to what the clip says it travels, at any frame rate, round a loop's seam too
//   9. the clip named in the state (rig.update(dt, { clip })): a new name plays, the same name changes nothing, null lets
//      go; a one-shot played by hand over the state's loop goes back into the loop
//  10. the same play at 30, 60 and 120 steps a second ends in the same pose, at the same time
//  11. wrong names and options say what is there: a typing slip names the clip meant; a set that is not loaded, a body
//      that is no rig, an option that is none; lib.find searches names, tags and descriptions; a clip played again
//      every step (it would stay on its first pose) is said once, with what to write instead
//  12. what was there before still works: rig.mocap = lib.sample(clip, t) by hand, on a driven rig, as the lab and
//      Emberdeep play clips; and every clip of the hero's set plays whole with every joint a number
//  13. the tools and the package's example, once, from the sources: anim-find finds a clip by words, anim-strip says a
//      clip in words and draws its PNG, a wrong name in a command names the clip meant, the example's set
//      (src/handoff/clips/moves.js) is what anim-set cuts today, and the example (src/handoff/clips/) passes its own
//      test in a folder laid out as the handoff package is, in English and in the test language
// Usage: node tools/clips-test.mjs [--out check-output/clips-test]   (needs no build and no browser). Exit code 1 on failure.
import vm from 'node:vm';
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { root, EDITIONS } from './engine-lib.mjs';
import { join, resolve, dirname } from 'node:path';
import { gameLines, blockHTML } from './lines.mjs';

const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const f2 = v => (+v).toFixed(2), f3 = v => (+v).toFixed(3);
const read = f => readFileSync(join(root, f), 'utf8');
/** an engine edition with the clip code and the sets, as a page's scripts would load them */
function page(edition) {
  const warns = [], ctx = { console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of [EDITIONS[edition], 'src/mocap/readable.js', 'src/mocap/mocap.js', 'src/mocap/sets/hero.js', 'src/mocap/sets/quaternius.js', 'src/mocap/sets/mesh2motion.js']) vm.runInContext(read(f), ctx, { filename: f });
  return { E: ctx.My3D2dge, Mocap: ctx.Mocap, MOCAP: ctx.MOCAP, warns };
}
const KEYS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'shC', 'shL', 'shR', 'head', 'elbowL', 'elbowR', 'handL', 'handR'];
const ARMS = ['elbowL', 'elbowR', 'handL', 'handR'], LEGS = ['kneeL', 'kneeR', 'footL', 'footR'];
const gap = (a, b, keys = KEYS) => Math.max(...keys.map(k => Math.hypot(...a.J[k].map((v, j) => v - b.J[k][j]))));
const finite = rig => Object.values(rig.J).every(p => p.every(Number.isFinite));
const snap = rig => KEYS.map(k => rig.J[k].slice());
const jump = (rig, was) => Math.max(...KEYS.map((k, i) => Math.hypot(...rig.J[k].map((v, j) => v - was[i][j]))));

for (const edition of ['full', 'agent']) {
  console.log(`\n== the ${edition === 'full' ? 'full engine' : 'agent edition'} ==`);
  const { E, Mocap, MOCAP, warns } = page(edition);
  const mk = () => new E.Humanoid({ build: 'heroic', seed: 7 });
  const STAND = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, WALK = { x: 0, y: 0, z: 0, vx: 70, vy: 0, facing: 0 };
  /** a driven rig beside one that was never driven, stepped together */
  const pair = (set = MOCAP.HERO) => { const rig = Mocap.drive(mk(), set), own = mk(); const step = (n = 1, s = STAND, dt = 1 / 60) => { for (let i = 0; i < n; i++) { rig.update(dt, s); own.update(dt, s); } return rig; }; return { rig, own, step, C: rig.clips }; };

  console.log('1. a driven rig nobody asks to play');
  {
    const { rig, own, step, C } = pair(); let same = true;
    for (let i = 0; i < 240; i++) { step(1, i < 120 ? STAND : WALK); if (gap(rig, own) !== 0) same = false; }
    check('its joints are those of a rig that was never driven, step for step, standing and walking', same);
    check('rig.clips is its player, with nothing on it', C instanceof Mocap.Player && C.name === null && !C.playing && C.w === 0 && C.time === 0);
    check('Mocap.drive returns the rig, and driving it again with the same set keeps its player', Mocap.drive(rig, MOCAP.HERO) === rig && rig.clips === C);
    check('a set and its library both drive: Mocap.drive(rig, MOCAP.HERO) and Mocap.drive(rig, Mocap.load(MOCAP.HERO))', Mocap.drive(mk(), Mocap.load(MOCAP.HERO)).clips.lib.names.length === 15 && C.lib.names.length === 15);
    check('two rigs driven by one set share its library', Mocap.drive(mk(), MOCAP.HERO).clips.lib === C.lib);
  }

  console.log('2. a one-shot');
  {
    const { rig, own, step, C } = pair(); step(30);
    const dur = C.lib.clip('Victory').dur, back = C.play('Victory');
    check('play returns the player; the clip is on the rig from that moment', back === C && C.name === 'Victory' && C.playing && !C.done && C.dur === dur && C.time === 0);
    step(1); const w1 = C.w, g1 = gap(rig, own);
    check('it fades in over the rig\'s own animation: a little of it in the first step', w1 > 0 && w1 < .3 && g1 < 1.5, `w ${f2(w1)}, joints ${f2(g1)} from the rig's own`);
    step(11); check('and all of it after its fade (.12 s)', C.w === 1 && rig.mocapW === 1, `w ${f2(C.w)}`);
    let most = 0, ok = true, t = C.time; while (C.playing) { step(1); most = Math.max(most, gap(rig, own)); if (!finite(rig)) ok = false; if (C.playing) t = C.time; }
    check('it moves the rig (a jump with a fist raised), every joint a number', most > 10 && ok, `joints up to ${f2(most)} from the rig's own`);
    check('it ends at its length: done, no longer playing, still on the rig while it lets go', C.done && !C.playing && C.name === 'Victory' && Math.abs(t - dur) < .03, `ended at ${f2(t)} of ${f2(dur)} s`);
    step(20); check('then the rig\'s own animation has the body back, exactly, and the rig holds no pose', C.name === null && C.w === 0 && rig.mocap === null && gap(rig, own) === 0, `joints ${f3(gap(rig, own))} apart`);
    check('done stays until the next play', C.done && !C.play('Victory').done);
  }

  console.log('3. a loop, stop, hold');
  {
    const { rig, own, step, C } = pair(); step(30);
    C.play('Idle_FoldArms_Loop'); step(60 * 8);
    check('a loop is still playing after three times its length', C.playing && !C.done && C.w === 1 && C.time < C.dur && gap(rig, own) > 3, `at ${f2(C.time)} of ${f2(C.dur)} s`);
    C.stop(); check('stop() lets go: no longer playing', !C.playing && C.name === 'Idle_FoldArms_Loop');
    step(20); check('and the body is the rig\'s own again after its out time (.2 s)', C.name === null && gap(rig, own) === 0);
    C.play('Idle_FoldArms_Loop', { fade: 0 }); step(1); check('fade: 0 puts a clip on at once', C.w === 1 && gap(rig, own) > 3, `joints ${f2(gap(rig, own))} from the rig's own after one step`);
    C.stop(0); check('stop(0) takes it off at once', C.name === null && rig.mocap === null); step(1); check('the next step is the rig\'s own', gap(rig, own) === 0);
    C.play('Death01', { hold: true }); step(60 * 5);
    const held = snap(rig); step(60);
    check('hold keeps a one-shot\'s last pose: done, still on the rig at full weight, lying down', C.done && C.playing && C.w === 1 && C.time === C.dur && rig.J.head[2] < rig.o.hipZ, `head at ${f2(rig.J.head[2])}`);
    check('and it does not move while it holds', jump(rig, held) < .35, `joints moved ${f3(jump(rig, held))}`);   // (the rig breathes under it: nothing more)
    const lone = Mocap.drive(mk(), MOCAP.HERO); lone.clips.play('LayToIdle', { fade: 0 }); lone.update(1 / 60, STAND);   // (the clip's first pose alone: where the cross-over is going)
    const whole = gap(rig, lone); let was = snap(rig); C.play('LayToIdle'); step(1); const first = jump(rig, was);
    check('getting up from it crosses over from the fall: the first step moves a small part of the way to the new clip', first < whole * .25 + .2, `${f2(first)} of ${f2(whole)}`);
    step(150); check('and he ends standing on his own', C.name === null && C.done && gap(rig, own) === 0);
  }

  console.log('4. one clip into the next');
  {
    const { rig, step, C } = pair(); step(30);
    C.play('Idle_FoldArms_Loop'); step(60);
    const lone = Mocap.drive(mk(), MOCAP.HERO); lone.clips.play('Head Nod', { fade: 0 }); lone.update(1 / 60, STAND);
    const whole = gap(rig, lone); let was = snap(rig); C.play('Head Nod'); let big = 0, first = 0; for (let i = 0; i < 20; i++) { step(1); const j = jump(rig, was); if (!i) first = j; big = Math.max(big, j); was = snap(rig); }
    check('play over a playing clip crosses over: arms folded to arms down takes its fade, a part of the way each step', C.name === 'Head Nod' && C.w === 1 && whole > 5 && first < whole * .1 && big < whole * .3, `${f2(whole)} to go: ${f2(first)} in the first step, never more than ${f2(big)} in one`);
    was = snap(rig); C.play('Idle_FoldArms_Loop', { fade: 0 }); step(1);
    check('with fade: 0 it is there in one step', jump(rig, was) > whole * .7, `${f2(jump(rig, was))} in one step`);
    C.play('Head Nod', { then: 'Idle Listening' }); step(Math.ceil(C.dur * 60) + 10);
    check('then: a name plays at the one-shot\'s end', C.name === 'Idle Listening' && C.playing && C.w === 1);
    C.play('Head Nod', { then: ['Idle Listening', { speed: 2 }] }); step(Math.ceil(C.dur * 60) + 10);
    check('then: [name, options] plays it with those options', C.name === 'Idle Listening' && C.speed === 2);
    let told = 0; C.play('Head Nod', { then: p => { told += p === C ? 1 : 100; } }); step(Math.ceil(C.dur * 60) + 40);
    check('then: a function runs once, with the player, and the clip lets go', told === 1 && C.name === null);
    told = 0; C.play('Head Nod', { hold: true, then: () => { told++; } }); step(Math.ceil(C.dur * 60) + 40);
    check('with hold it runs once and the last pose stays', told === 1 && C.playing && C.done);
    told = 0; C.play('Idle_FoldArms_Loop', { then: () => { told++; } }); step(60 * 6);
    check('a loop has no end: its then never runs', told === 0 && C.playing);
    C.play('Idle_FoldArms_Loop', { loop: false }); step(60 * 4); check('loop: false plays a loop once', C.name === null && C.done);
    C.play('Head Nod', { loop: true }); step(60 * 6); check('loop: true sends a one-shot round', C.playing && !C.done && C.time < C.dur);
  }

  console.log('5. mask: upper');
  {
    const { rig, own, step, C } = pair(); step(60, WALK);
    C.play('PickUp_Table', { mask: 'upper', fade: 0 }); let legs = 0, arms = 0; for (let i = 0; i < 30; i++) { step(1, WALK); legs = Math.max(legs, gap(rig, own, LEGS)); arms = Math.max(arms, gap(rig, own, ARMS)); }
    check('the legs are the rig\'s own walk, exactly; the arms are the clip\'s', legs === 0 && arms > 4 && rig.mocapMask === 'upper', `legs ${f3(legs)}, arms ${f2(arms)} from the rig's own`);
    step(60, WALK); check('and the mask is gone with the clip', C.name === null && rig.mocapMask === null && gap(rig, own) === 0);
  }

  console.log('6. until');
  {
    const { rig, own, step, C } = pair(); step(30);
    C.play('Idle_FoldArms_Loop', { until: 'move' }); step(60);
    check('until: \'move\' keeps playing while the body stands', C.playing && C.w === 1);
    step(1, WALK); check('and lets go in the step the state says it walks', !C.playing);
    step(30, WALK); check('the walk is the rig\'s own again', C.name === null && gap(rig, own) === 0);
    C.play('Idle_FoldArms_Loop', { until: s => s.hurt > 0 }); step(30); const on = C.playing; step(1, Object.assign({ hurt: 1 }, STAND));
    check('until: a function of the state lets go when it says so', on && !C.playing);
    C.play('Idle_FoldArms_Loop', { until: 'move' }); step(40, WALK);
    check('played while it already walks, it lets go at once', C.name === null);
  }

  console.log('7. cues');
  {
    for (const fps of [30, 60, 120]) {
      const { step, C } = pair(), hits = [];
      C.play('Victory', { cues: [[0, () => hits.push('start')], [.5, p => hits.push('mid@' + f2(p.time))], [1, () => hits.push('late')]] }); step(fps * 3, STAND, 1 / fps);
      check(`at ${fps} steps a second each cue fires once, in order`, hits.length === 3 && hits[0] === 'start' && hits[1].startsWith('mid@') && hits[2] === 'late', hits.join(', '));
    }
    const { step, C } = pair(); let n = 0; C.play('Idle_FoldArms_Loop', { cues: [[1, () => { n++; }]] }); step(Math.round(60 * C.dur * 3.5));
    check('round a loop a cue fires every time round', n === 4, n + ' times in three and a half rounds');
    let cut = 0; C.play('Victory', { cues: [[.3, p => { cut++; p.play('Head Nod'); }]] }); step(120);
    check('a cue may play another clip', cut === 1 && (C.name === 'Head Nod' || C.name === null));
  }

  console.log('8. a clip that travels');
  {
    const lib = Mocap.load(MOCAP.QUATERNIUS), M2 = Mocap.load(MOCAP.MESH2MOTION), travels = lib.names.filter(n => lib.clip(n).keys[0].root), once = travels.find(n => !lib.clip(n).loop);
    const far = (L, n) => { const c = L.clip(n), a = L.moveAt(c, 0), b = L.moveAt(c, c.dur - 1e-6); return Math.hypot(b[0] - a[0], b[1] - a[1]); };
    const loops = M2.names.filter(n => M2.clip(n).keys[0].root && M2.clip(n).loop), loop = loops.find(n => far(M2, n) > 100), still = loops.find(n => far(M2, n) < 1);
    check('the sets have clips that travel: one-shots, a loop, and a loop whose root only sits off its middle', !!once && !!loop && !!still, `${once}; ${loop}; ${still}`);
    const world = (rig, L = lib) => rig.o.hipZ * rig.o.size / L.rest.hipZ;   // world units per mm of the clip (as the Mocap Lab moves its hero)
    for (const fps of [30, 60, 144]) {
      const rig = Mocap.drive(mk(), lib), C = rig.clips, c = lib.clip(once), sum = [0, 0];
      C.play(once, { hold: true }); for (let i = 0; i < Math.ceil(c.dur * fps) + 5; i++) { rig.update(1 / fps, STAND); sum[0] += C.moved[0]; sum[1] += C.moved[1]; }
      const end = lib.moveAt(c, c.dur).map(v => v * world(rig));
      check(`${once} at ${fps} steps a second: moved adds up to the clip's whole travel`, Math.hypot(sum[0] - end[0], sum[1] - end[1]) < .01 && Math.hypot(...end) > 1, `${f2(sum[0])}, ${f2(sum[1])} of ${f2(end[0])}, ${f2(end[1])} world units`);
    }
    { const rig = Mocap.drive(mk(), M2), C = rig.clips, c = M2.clip(loop), sum = [0, 0], fps = 60, rounds = 3;
      C.play(loop); for (let i = 0; i < Math.round(c.dur * fps * rounds); i++) { rig.update(1 / fps, STAND); sum[0] += C.moved[0]; sum[1] += C.moved[1]; }
      const end = M2.moveAt(c, c.dur - 1e-6).map(v => v * world(rig, M2) * rounds);
      check(`${loop}, a loop: three times round it has travelled three times its length`, Math.hypot(sum[0] - end[0], sum[1] - end[1]) < Math.hypot(...end) * .02 + .05 && Math.hypot(...end) > 1, `${f2(sum[0])}, ${f2(sum[1])} of ${f2(end[0])}, ${f2(end[1])} world units`);
      const off = Mocap.drive(mk(), M2), t = [0, 0]; off.clips.play(still); for (let i = 0; i < Math.round(M2.clip(still).dur * 60 * 3); i++) { off.update(1 / 60, STAND); t[0] += off.clips.moved[0]; t[1] += off.clips.moved[1]; }
      check(`${still}, a loop that runs on the spot: three times round it has gone nowhere`, Math.hypot(...t) < .01, `${f3(t[0])}, ${f3(t[1])}`);
      const one = Mocap.drive(mk(), M2), o = [0, 0]; one.clips.play(loop, { loop: false, hold: true }); for (let i = 0; i < Math.round(c.dur * 60) + 30; i++) { one.update(1 / 60, STAND); o[0] += one.clips.moved[0]; o[1] += one.clips.moved[1]; }
      check(`${loop} played once (loop: false): it travels its length and stays there`, Math.abs(Math.hypot(...o) - Math.hypot(...end) / rounds) < .05 && one.clips.done, `${f2(o[0])}, ${f2(o[1])} of ${f2(end[0] / rounds)}, ${f2(end[1] / rounds)}`);
    }
    { const rig = Mocap.drive(mk(), lib);
      const big = Mocap.drive(new E.Humanoid({ build: 'heroic', seed: 7, size: 2 }), lib); big.clips.play(once, { fade: 0 }); rig.clips.play(once, { fade: 0 }); big.update(.2, STAND); rig.update(.2, STAND);
      check('a rig twice the size travels twice as far', Math.abs(big.clips.moved[0] - rig.clips.moved[0] * 2) < 1e-9 && Math.abs(rig.clips.moved[0]) > .01, `${f2(big.clips.moved[0])} and ${f2(rig.clips.moved[0])}`); }
    { const { step, C } = pair(); C.play('Victory'); step(30); check('a clip that stays in place moves nothing', C.moved[0] === 0 && C.moved[1] === 0); }
  }

  console.log('9. the clip named in the state');
  {
    const { rig, own, step, C } = pair(); step(30);
    const sit = Object.assign({ clip: 'Idle_FoldArms_Loop' }, STAND);
    step(1, sit); check('a name in the state plays it', C.name === 'Idle_FoldArms_Loop' && C.playing);
    step(60 * 4, sit); check('the same name, step after step, lets it run on (it does not start again)', C.playing && C.w === 1 && gap(rig, own) > 3);
    step(1, Object.assign({ clip: null }, STAND)); check('null lets go', !C.playing);
    step(30, Object.assign({ clip: null }, STAND)); check('and the body is the rig\'s own', C.name === null && gap(rig, own) === 0);
    const nod = Object.assign({ clip: 'Head Nod' }, STAND); step(60 * 3, nod);
    check('a one-shot named in the state plays once, though the name stays', C.name === null && C.done);
    step(1, Object.assign({ clip: null }, STAND)); step(1, nod); check('named again after null, it plays again', C.name === 'Head Nod' && C.playing);
    step(1, Object.assign({ clip: ['PickUp_Table', { mask: 'upper', speed: 2 }] }, STAND)); check('[name, options] in the state plays it with those options', C.name === 'PickUp_Table' && C.speed === 2 && rig.mocapMask === 'upper');
    C.stop(0); C.play('Victory'); step(30, STAND); check('a state with no clip key leaves a clip played by hand alone', C.name === 'Victory' && C.playing);
    {
      const { rig, own, step, C } = pair(), sit = Object.assign({ clip: 'Idle_FoldArms_Loop' }, STAND); step(60, sit);
      C.play('Head Nod'); step(20, sit); check('a one-shot played by hand over the state\'s loop takes the body', C.name === 'Head Nod' && C.playing);
      let low = 1; for (let i = 0; i < 60 * 2; i++) { step(1, sit); low = Math.min(low, C.w); }
      check('at its end it goes back into the loop the state names, without letting go on the way', C.name === 'Idle_FoldArms_Loop' && C.playing && low === 1 && gap(rig, own) > 3, C.name + ' lowest weight ' + low);
      C.play('Head Nod', { then: () => {} }); step(60 * 2, sit); check('a one-shot with its own then does what that says instead', C.name === null);
      step(1, Object.assign({ clip: null }, STAND)); step(1, sit); C.stop(); step(40, sit); check('stop() lets go of the state\'s clip too, until the state names another', C.name === null);
    }
    for (const other of [12, { rounds: 6 }, true, 0]) step(1, Object.assign({}, STAND, { clip: other }));
    check('a clip in the state that is no name (a gun\'s rounds: 12) is the game\'s own: nothing changes', C.name === 'Victory' && C.playing);
    step(60 * 3, STAND); check('and when that one-shot ends with no clip named in the state, it lets go to the rig\'s own', C.name === null && gap(rig, own) === 0);
    let threw = ''; try { step(1, Object.assign({ clip: 'Head_Nod' }, STAND)); } catch (e) { threw = e.message; }
    check('a wrong name in the state throws, naming the clip meant', /no clip "Head_Nod"/.test(threw) && /Did you mean "Head Nod"/.test(threw), threw.slice(0, 90));
  }

  console.log('10. the same play at any frame rate');
  {
    const ends = [30, 60, 120].map(fps => { const { rig, step, C } = pair(); step(fps, STAND, 1 / fps); C.play('Chest_Open', { hold: true }); step(fps * 3, STAND, 1 / fps); return { fps, J: snap(rig), t: C.time }; });
    const far = Math.max(...ends.slice(1).map(e => Math.max(...e.J.map((p, i) => Math.hypot(...p.map((v, j) => v - ends[0].J[i][j]))))));
    check('held at its end it is the same pose at 30, 60 and 120 steps a second', far < .3 && ends.every(e => e.t === ends[0].t), `joints within ${f3(far)}`);   // (the rig's own breathing under it runs on its own clock)
    const mids = [30, 60, 120].map(fps => { const { rig, step, C } = pair(); C.play('Chest_Open', { fade: 0 }); step(Math.round(fps * .7), STAND, 1 / fps); return { J: snap(rig), t: C.time }; });
    const off = Math.max(...mids.slice(1).map(e => Math.max(...e.J.map((p, i) => Math.hypot(...p.map((v, j) => v - mids[0].J[i][j]))))));
    check('and .7 s in it is at the same moment of the clip', mids.every(e => Math.abs(e.t - .7) < 1e-9) && off < .6, `time ${mids.map(e => f3(e.t)).join(', ')}; joints within ${f3(off)}`);
  }

  console.log('11. wrong names and options say what is there');
  {
    const { rig, C } = pair(), lib = C.lib, q = Mocap.load(MOCAP.QUATERNIUS), said = f => { try { f(); return ''; } catch (e) { return e.message; } };
    const typo = said(() => C.play('Victroy'));
    check('a typing slip names the clip meant and the set\'s clips', /no clip "Victroy" in the set HERO/.test(typo) && /Did you mean "Victory"/.test(typo) && /Death01, LayToIdle/.test(typo) && /lib\.find/.test(typo), typo.slice(0, 110));
    check('another case or spacing finds it too', /Did you mean "Victory Fist Pump"/.test(said(() => C.play('victory_fist_pump'))) && /Did you mean "Idle_FoldArms_Loop"/.test(said(() => C.play('idle fold arms loop'))));
    check('a big set says how many clips it has instead of listing them', /QUATERNIUS has 88 clips \(lib\.names lists them\)/.test(said(() => q.sample('Idle_Lop', 0))) && /Did you mean "Idle_Loop"/.test(said(() => q.sample('Idle_Lop', 0))));
    check('lib.sample(null) says a clip is needed (lib.clip gives null for a name that is not there)', /needs a clip or its name, got null/.test(said(() => lib.sample(lib.clip('nope'), 0))));
    check('lib.clip still gives null for a name that is not there, and the clip for one that is', lib.clip('nope') === null && lib.clip('Victory').name === 'Victory');
    check('lib.sample and lib.moveAt take a name as well as a clip', lib.sample('Victory', .5).length === lib.P * 3 && lib.moveAt('Victory', .5) === null && q.moveAt(q.names.find(n => q.clip(n).keys[0].root), .2).length === 2);
    check('an option that is none names the options', /has no option "fadeIn"\. Options: speed, fade, out, loop, hold, mask, at, blade, until, then, cues/.test(said(() => C.play('Victory', { fadeIn: 1 }))));
    check('a mask, an until and cues of the wrong kind say what they take', /mask is "upper"/.test(said(() => C.play('Victory', { mask: 'legs' }))) && /until is "move" or a function/.test(said(() => C.play('Victory', { until: 'stop' }))) && /cues is \[\[seconds, fn\]/.test(said(() => C.play('Victory', { cues: [.3] }))) && /options is an object/.test(said(() => C.play('Victory', 2))));
    check('a play that threw changed nothing', C.name === null && !C.playing);
    const none = said(() => Mocap.drive(rig, MOCAP.NOPE));
    check('a set that is not loaded says which are, and what to load', /Mocap\.drive\(rig, set\) needs an animation set, got undefined/.test(none) && /Loaded sets: MOCAP\.HERO, MOCAP\.QUATERNIUS/.test(none) && /readable\.js, mocap\.js and the set/.test(none), none.slice(0, 80));
    check('Mocap.load says the same', /Mocap\.load\(set\) needs an animation set/.test(said(() => Mocap.load(undefined))));
    check('a body that is no rig says a Humanoid is needed', /needs a Humanoid/.test(said(() => Mocap.drive({ x: 0, y: 0 }, MOCAP.HERO))));
    const sit = q.find('sit'), sword = q.find('sword attack'), none2 = q.find('xyzzy');
    check('lib.find searches names, tags and descriptions, best first', sit[0].startsWith('Sitting') && sit.length > 2 && sword[0].startsWith('Sword') && sword.every(n => q.clip(n)) && none2.length === 0, `sit: ${sit.slice(0, 3).join(', ')}; sword attack: ${sword.slice(0, 3).join(', ')}`);
    check('and takes how many to give', q.find('idle', 3).length === 3 && q.find('idle', 50).length > 3);
  }

  {
    const { step, C } = pair(); for (let i = 0; i < 2; i++) { C.play('Victory'); step(1); }
    check('played twice in a row (a double press) warns nothing', !warns.length, warns.join(' | ').slice(0, 120));
    for (let i = 0; i < 8; i++) { C.play('Victory'); step(1); }
    check('played every step, it says once that the clip starts over each time, and how to play it instead', warns.length === 1 && /rig\.clips\.play\("Victory"\) is called every step/.test(warns[0]) && /rig\.clips\.is\("Victory"\)/.test(warns[0]) && /clip: "Victory"/.test(warns[0]), warns.join(' | ').slice(0, 160));
    warns.length = 0;
  }

  console.log('12. what was there before still works');
  {
    const lib = Mocap.load(MOCAP.HERO), rig = Mocap.drive(mk(), lib), own = mk(), clip = lib.clip('Victory'); let far = 0;
    for (let i = 1; i <= 60; i++) { own.update(1 / 60, STAND); rig.mocap = lib.sample(clip, i / 60); rig.update(1 / 60, STAND); far = Math.max(far, gap(rig, own)); }
    check('rig.mocap = lib.sample(clip, t) by hand moves a driven rig, and the player stays out of it', far > 10 && rig.clips.name === null, `joints up to ${f2(far)} from the rig's own`);
    rig.mocap = null; for (let i = 0; i < 10; i++) { rig.update(1 / 60, STAND); own.update(1 / 60, STAND); }
    check('rig.mocap = null gives the body back (the rig eases to its own pose in a few steps, as it did)', gap(rig, own) === 0);
    check('Mocap.load makes a library of its own each time (an edit to one does not reach another)', Mocap.load(MOCAP.HERO) !== Mocap.load(MOCAP.HERO));
    const bad = [];
    for (const name of lib.names) { const r = Mocap.drive(mk(), lib); r.clips.play(name, { loop: false }); let n = 0; while (r.clips.name && n++ < 60 * 30) { r.update(1 / 60, STAND); if (!finite(r)) { bad.push(name); break; } } if (r.clips.name) bad.push(name + ' never ended'); }
    check(`every clip of the hero's set (${lib.names.length}) plays whole through the player with every joint a number`, !bad.length, bad.join(', '));
  }
  check('no engine warnings', !warns.length, warns.slice(0, 3).join(' | '));
}

console.log('\n13. the tools and the package\'s example');
{
  const at = process.argv.indexOf('--out'), out = resolve(root, at > 0 ? process.argv[at + 1] : 'check-output/clips-test');
  rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  const node = (args, cwd = root, env = {}) => { const r = spawnSync(process.execPath, args, { cwd, encoding: 'utf8', env: { ...process.env, ...env } }); return { code: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
  const last = t => t.trim().split('\n').slice(-3).join(' | ').slice(0, 300), chk = (name, ok, detail) => check(name, ok, ok ? '' : detail);   // (what a command printed, only when it fails)

  const find = node(['tools/anim-find.mjs', 'sit down', '--top', '5']);
  chk('anim-find "sit down" finds the clips that sit down, with their sets and how to see, take and play one', find.code === 0 && /QUATERNIUS:Sitting_Enter/.test(find.out) && /anim-strip\.mjs/.test(find.out) && /rig\.clips\.play\(/.test(find.out), last(find.out));
  const loops = node(['tools/anim-find.mjs', 'idle', '--set', 'HERO', '--loop']);
  chk('anim-find --set HERO --loop keeps to that set\'s loops', loops.code === 0 && /HERO:Idle_FoldArms_Loop/.test(loops.out) && !/QUATERNIUS:|MESH2MOTION:|CMU:/.test(loops.out.split('\n\n')[0]), last(loops.out));
  const none = node(['tools/anim-find.mjs', 'xyzzy']);
  chk('anim-find with no match says so, and what to try', none.code === 0 && /no clip for "xyzzy"/.test(none.out), last(none.out));

  const strip = node(['tools/anim-strip.mjs', 'src/mocap/sets/hero.js', '--clips', 'Victory,Death01', '--frames', '6', '--out', out]);
  let png = null; try { png = readFileSync(join(out, 'hero-1.png')); } catch (e) {}
  chk('anim-strip says a clip in words: its length, each frame\'s body, hands and feet, and how to play it', strip.code === 0 && /HERO:Victory +1\.67 s, plays once/.test(strip.out) && /in the air/.test(strip.out) && /rig\.clips\.play\('Victory'\)/.test(strip.out) && /HERO:Death01/.test(strip.out), last(strip.out));
  chk('and draws its frames into one PNG with no browser', !!png && png.length > 1000 && png.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && /wrote .*hero-1\.png \(\d+ x \d+\)/.test(strip.out), png ? png.length + ' bytes' : 'no file');
  const views = ['side', 'iso', 'threequarter', 'topdown', 'brawler'].map(v => [v, node(['tools/anim-strip.mjs', 'src/mocap/sets/hero.js', '--clips', 'Victory', '--frames', '3', '--view', v, '--out', join(out, v)])]);
  chk('in every view', views.every(([, r]) => r.code === 0), views.filter(([, r]) => r.code !== 0).map(([v, r]) => v + ': ' + last(r.out)).join(' ; '));
  const slip = node(['tools/anim-strip.mjs', 'src/mocap/sets/hero.js', '--clips', 'Victroy', '--no-png']);
  chk('a wrong name in a command fails, names the clip meant and lists the set\'s', slip.code === 1 && /Did you mean "Victory"\?/.test(slip.out) && /HERO has 15 clips/.test(slip.out), last(slip.out));

  const cut = node(['tools/anim-set.mjs', 'src/mocap/sets/hero.js', 'src/mocap/sets/quaternius.js', '--clips', 'HERO:Victory,HERO:PickUp_Table,HERO:Death01,HERO:LayToIdle,HERO:Idle_FoldArms_Loop,Roll_RM', '--name', 'MOVES', '--title', 'Clips example', '--out', join(out, 'moves.js')]);
  let same = false; try { same = readFileSync(join(out, 'moves.js'), 'utf8') === read('src/handoff/clips/moves.js'); } catch (e) {}
  chk('the example\'s set is what anim-set cuts today from the hero\'s set and Quaternius\' (two sets that share a library)', cut.code === 0 && same, last(cut.out));

  // the example, in a folder laid out as the handoff package is (tools/build.mjs: its HANDOFF list)
  const pkg = join(out, 'package'), put = (to, text) => { mkdirSync(dirname(join(pkg, to)), { recursive: true }); writeFileSync(join(pkg, to), text); };
  put('my-3d2dge.js', read(EDITIONS.full));
  for (const f of ['src/mocap/readable.js', 'src/mocap/mocap.js']) put(f, read(f));
  for (const f of readdirSync(join(root, 'src/handoff/clips'))) put('clips/' + f, f === 'index.html' ? read('src/handoff/clips/' + f).replace('<!-- @lines -->', () => blockHTML(gameLines(['src/handoff/clips/game.js'], { modules: [] }))) : read('src/handoff/clips/' + f));
  const page = readFileSync(join(pkg, 'clips/index.html'), 'utf8'), srcs = [...page.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  chk('the example\'s page loads the engine, the two clip scripts, its set and its game, in that order', srcs.join(' ') === '../my-3d2dge.js ../src/mocap/readable.js ../src/mocap/mocap.js moves.js game.js', srcs.join(' '));
  const en = node(['clips/test.mjs'], pkg), xa = node(['clips/test.mjs'], pkg, { LANG_TEST: 'en-XA' });
  chk('the example passes its own test (node clips/test.mjs)', en.code === 0 && !/^FAIL /m.test(en.out) && (en.out.match(/^ok {3}/gm) || []).length >= 15, last(en.out));
  chk('and in the test language (LANG_TEST=en-XA)', xa.code === 0 && !/^FAIL /m.test(xa.out), last(xa.out));
}

console.log(problems.length ? `\n${problems.length} problem(s):\n  ` + problems.join('\n  ') : '\nall clip player checks passed');
process.exit(problems.length ? 1 : 0);
