// Registration, switches and ordering. The six real plays share ed-reel-test's full runs (tools/show-depths.mjs).
import { game, check, done } from './lib.mjs';
import { depthClips } from '../show-depths.mjs';

const G = await game({ at: 'title', draw: 0 }), off = await game({ at: 'title', draw: 0, search: '?moves=off' });
const plain = off.page.window.attract.clips, clips = G.page.window.attract.clips;
for (const id of depthClips) {
  const S = G.X.REG.scene[id];
  check(clips.includes(id) && S?.clip?.plan === 'hands' && S.botStep && Array.isArray(S.hands) && S.hands.length, id + ' directs the show with named hands');
  check(!plain.includes(id) && !off.X.REG.scene[id], id + ' is absent with moves off');
}
check(plain.every((id, i) => clips[i] === id), 'every old take still has its number');
done();
