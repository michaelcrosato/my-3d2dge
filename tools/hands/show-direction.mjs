// The old take numbers and challenges, and the difference between a directed action and ordinary autopilot.
// Nothing a clip borrows ever changes how the player starts the next game.
import { game, check, done } from './lib.mjs';

const takes = ['powder-vaults', 'lantern-quarter', 'sundered-bridges', 'molten-throne', 'proving-grounds', 'brood-warrens', 'codex', 'rime-deep', 'webbed-lair', 'howling-galleries', 'dan', 'shuddering-descent', 'drowned-aqueduct', 'leaping-spires'];
const moments = ['powder-vaults', 'sundered-bridges', 'molten-throne', 'brood-warrens', 'rime-deep', 'webbed-lair', 'howling-galleries', 'shuddering-descent', 'keg-toss', 'drowned-aqueduct', 'spire-lines'];
const shows = ['over-the-brink', 'three-judgments', 'break-the-crown', 'wyrm-rider', 'maw-light', 'hoard', 'hungry-chest', 'falling-bridge', 'mine-cart', 'shut-ring'];
for (const off of [true, false]) {
  const G = await game({ at: 'title', search: off ? '?moves=off' : '', draw: 0 }), { X, ED } = G;
  const S = X.REG.scene, A = G.page.window.attract, ids = Object.keys(S).filter(k => S[k].moment);
  const want = off ? takes : takes.concat(shows), timed = off ? moments : moments.concat(['rime-sprint', 'over-the-brink', 'break-the-crown']);
  check(A.clips.join() === want.join(), off ? 'moves off keeps just the old reel' : 'the old takes have the same numbers and the ten follow them', A.clips);
  check(ids.join() === timed.join(), off ? 'moves off keeps the old challenges' : 'the sprint, throw and ride follow all eleven originals', ids);
  if (off) continue;
  check(shows.every(id => S[id]?.clip?.plan === 'hands' && typeof S[id].botStep === 'function' && S[id].shot > 0 && S[id].shot < S[id].clip.secs && Array.isArray(S[id].hands)), 'each clip directs its own presses and names its shot and its scenery');
  // No attack by the ordinary bot on the first step, no borrowed invulnerability during a bite.
  // Use a known opening to exercise direction independently of changes to the cast.
  const prime = S[takes[0]], log = [], focus = X.game.focus.bind(X.game);
  let aim, adjusted = 0;
  X.game.focus = (...a) => { if (aim && a.every((v, i) => v === aim[i])) adjusted++; return focus(...a); };
  S[takes[0]] = { ...prime, hands: [], clip: { ...prime.clip, plan: 'hands', takesHits: true },
    frame(c, h, [x, y, z]) { return (aim = [x + 16, y - 8, z + 4]); },
    botStep(c, h, I) { log.push([h.bot.manual, h.bot.show, Object.values(I._p).some(Boolean)]); } };
  X.sceneStart(takes[0], { fade: 0 }); await G.step(12);
  check(log.length && log.every(([manual, show, pressed]) => manual && show && !pressed), 'the plan has the very first press', log[0]);
  check(!X.DEV.god && ED.demo && G.h.alive, 'a bite may actually land in the show');
  check(!(X.UI.card && X.UI.cardT > 0), 'the full depth card stays out of a directed shot');
  check(adjusted > 0, 'the camera can follow the meeting point in a clip', adjusted);
  const c = ED.staged; c.goal = [G.h.x + 80, G.h.y]; await G.step(510);
  check(!c.hops, 'the runner never hops the hands out of a hold');
  S[takes[0]] = prime; X.sceneStart(takes[0], { fade: 0 }); await G.step(12);
  check(!!X.DEV.god && G.h.bot.show && !G.h.bot.manual, 'a cut gives the ordinary clip its autopilot and protection back');
  G.page.key('keydown', 'KeyW'); await G.step(85);
  check(!ED.staged && ED.mode === 'title' && !X.DEV.god, 'a key returns the borrowed settings');
}
done();
