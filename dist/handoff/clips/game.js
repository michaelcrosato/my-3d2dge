// The handoff package's clips example: a figure that plays motion clips by name. The clips are captured movement (a
// cheer, a reach, a fall, getting up, a roll: moves.js, six clips cut from the sets in src/mocap/sets/), and the clip
// player (rig.clips, from Mocap.drive) plays one over the figure's own animation: it keeps the clip's clock, fades it in
// and out, crosses from one clip into the next and lets go at the end, so the game only says which clip and when.
// Every way to play one is here, each a few lines:
//   a gesture            rig.clips.play('Victory', { until: 'move' })           plays once; lets go if the body walks off
//   while walking        rig.clips.play('PickUp_Table', { mask: 'upper' })      arms and chest only, the legs keep walking
//   a pose that stays    rig.clips.play('Death01', { hold: true })              lies there until the next play
//   one after another    rig.clips.play('LayToIdle')                            crosses over from the clip before it
//   a moment in a clip   cues: [[.45, grab]]                                    the hand is on the thing: take it then
//   a clip that travels  rig.clips.moved                                        the roll carries the body: add it each step
//   a loop               rig.clips.play('Idle_FoldArms_Loop', { until: 'move' })
// and what the game reads back instead of keeping flags of its own: rig.clips.name, is(name), done.
// The page loads, after the engine: src/mocap/readable.js, src/mocap/mocap.js, then the set (moves.js).
// Find other clips: node tools/anim-find.mjs "sit down". See one without a browser, frame by frame as a picture and in
// words (which moment a hand reaches, when the feet leave the ground): node tools/anim-strip.mjs clips/moves.js.
// Cut your own set: node tools/anim-set.mjs src/mocap/sets/quaternius.js --clips Sitting_Enter,Sitting_Idle_Loop --name MINE --out mine.js
// Copy it and make it your game. Test it headless: node clips/test.mjs. Check it in a browser: node tools/check.mjs clips/index.html
(() => {
const E = My3D2dge;
// the keys (the controls standard: WASD or the arrows move; the menu's keys come from E.Input.MENU)
const KEYS = { ...E.Input.MENU, cheer: ['KeyJ', 'Pad2'], take: ['KeyE', 'Pad3'], fall: ['KeyL', 'Pad1'], roll: ['Space', 'Pad0'] };
const game = new E.Game({ canvas: 'screen', res: 'snes', expand: true, view: 'iso', views: ['iso', 'threequarter'], input: KEYS,
  menu: { controls: { cheer: E.t('clips.controls.cheer'), take: E.t('clips.controls.take'), fall: E.t('clips.controls.fall'), roll: E.t('clips.controls.roll') } },
  draw: true });   // (headless too: clips/test.mjs draws every advance on a stand-in, so a draw error shows in game.errors)
const ui = new E.Shell(game);   // the HTML HUD; headless, it draws nothing
const map = new E.TileMap({
  rows: ['################',
         '#..............#',
         '#..............#',
         '#...@......t...#',
         '#..............#',
         '#..............#',
         '#..............#',
         '################'],
  legend: { '#': 1, '@': 'hero', t: 'table' },
  types: { 1: { h: 40, top: '#5a5068', side: '#3e3650', cut: true } },
  floorMat: 'planks'
});
const T = map.find('table'), table = map.solid('table', T.x, T.y);   // a table, solid where it stands; a gem lies on it
const GEM = E.sprite(['.c.', 'cCc', '.c.'], { c: '#48c8f0', C: '#e8faff' }, 2);
// what the HUD says is on the body: the clip's name read back from the player, as a line
const NOW = { Victory: 'clips.now.cheer', PickUp_Table: 'clips.now.take', Death01: 'clips.now.fall', LayToIdle: 'clips.now.rise', Roll_RM: 'clips.now.roll', Idle_FoldArms_Loop: 'clips.now.wait' };
let hero, rig, still, gems, gemBack;

function reset() {
  const h = map.find('hero');
  hero = new E.Mover({ x: h.x, y: h.y, r: 5 }); hero.facing = 0;
  rig = new E.Humanoid({ size: 1.2, build: 'heroic', weapon: null, seed: 7, colors: { cloth: '#3a6a5a' } });   // (seed: its blinks and fidgets are the same every run, so a test reads the same pose)
  Mocap.drive(rig, MOCAP.MOVES);   // once: the rig can play this set's clips (rig.clips), at its own build
  still = 0; gems = 0; gemBack = 0;
}
// the reach's moment (a cue, .45 seconds into the clip: the hand is over the table): the gem is taken then, not at the key press
const grab = () => { if (!gemBack && E.dist(hero, table) < 24) { gems++; gemBack = 4; game.audio.sfx('coin'); } };

const play = {
  pausable: true, touch: ['cheer', 'take', 'fall', 'roll'],
  enter() { game.follow(hero, { z: 16 }); game.cam.bounds = v => map.bounds(v); },
  exit() { ui.hud({}); },
  update(dt) {
    const I = game.input, C = rig.clips;
    // the clip on the body is the state: no flags of the game's own to keep in step with it
    const lying = C.is('Death01'), whole = lying || C.is('LayToIdle') || C.is('Roll_RM');   // (a whole-body clip has the body)
    hero.update(dt, map, whole ? {} : I);   // ({}: no intent, it stands; the body walks only when it is free)
    const walks = Math.hypot(hero.vx, hero.vy) > 12, wants = I.move().some(v => Math.abs(v) > .25);
    still = walks || C.name ? 0 : still + dt;
    gemBack = Math.max(0, gemBack - dt);
    if (lying) {
      // down: any key gets up, once the fall has ended (done). LayToIdle crosses over from the fall's last pose
      if (C.done && (wants || I.pressed('fall') || I.pressed('cheer') || I.pressed('roll'))) C.play('LayToIdle', { fade: .2 });
    } else if (!whole) {
      // a gesture: plays once and lets go by itself. until: 'move' lets go early when the body walks off (it would slide);
      // cues: sounds at the moments the feet leave the ground and land (tools/anim-strip.mjs prints such moments)
      if (I.pressed('cheer')) C.play('Victory', { until: 'move', cues: [[.53, () => game.audio.sfx('jump')], [1.18, () => game.audio.sfx('land')]] });
      // arms and chest only: the legs keep walking under it
      else if (I.pressed('take')) C.play('PickUp_Table', { mask: 'upper', cues: [[.45, grab]] });
      // a fall: hold keeps its last pose, lying there, until the next play
      else if (I.pressed('fall')) C.play('Death01', { hold: true, cues: [[1.1, () => { game.audio.sfx('hurt'); game.shake(3); }]] });
      // a clip that travels (its root moves): the body goes with it, below
      else if (I.pressed('roll')) { C.play('Roll_RM', { fade: .08 }); game.audio.sfx('whoosh'); }
      // nothing to do for a while: a loop, until the body walks
      else if (still > 3) C.play('Idle_FoldArms_Loop', { fade: .4, out: .3, until: 'move' });
    }
    rig.update(dt, hero.rigState());   // poses the rig, and steps the clip: there is no clock to keep
    // a travelling clip: what it carried the body this step ([forward, to its right], world units), turned by the
    // body's facing, then out of the walls
    const [f, s] = C.moved;
    if (f || s) { const c = Math.cos(hero.facing), n = Math.sin(hero.facing); hero.x += c * f - n * s; hero.y += n * f + c * s; map.collide(hero); }
    ui.hud({ status: E.t(NOW[C.name] || 'clips.now.own'), counts: [[E.t('clips.hud.gems'), gems]],
      keys: [[I.moveLabel(), E.t('clips.keys.move')], [{ act: 'cheer' }, E.t('clips.keys.cheer')], [{ act: 'take' }, E.t('clips.keys.take')], [{ act: 'fall' }, E.t('clips.keys.fall')], [{ act: 'roll' }, E.t('clips.keys.roll')]] });
  },
  draw(r) {
    map.drawFloor(r); map.queueWalls(r);
    r.shape('table', T.x, T.y);
    if (!gemBack) r.sprite(T.x, T.y, table.top + 5, GEM, { glow: .6 });
    r.shadow(hero.x, hero.y, 7, .35, undefined, hero.groundZ || 0);
    r.actor(hero.x, hero.y, hero.z, (g, ox, oy) => rig.draw(g, ox, oy, r.view));
  }
};

reset();
// a handle for tests and tools (node clips/test.mjs, tools/check.mjs prints snapshot(), tools/replay.mjs logs it)
const round = v => Math.round(v * 100) / 100;
game.debug = {
  snapshot: () => ({ scene: game.sceneName, hero: [hero.x, hero.y, hero.z].map(v => Math.round(v * 10) / 10), clip: rig.clips.name, playing: rig.clips.playing,
    time: round(rig.clips.time), weight: round(rig.clips.w), head: Math.round(rig.J.head[2]), gems }),
  teleport(x, y, facing = hero.facing) { Object.assign(hero, { x, y, z: 0, vx: 0, vy: 0, vz: 0, onGround: true, facing }); }
};
game.start({ scenes: { play }, scene: 'play' });
})();
