// A draw per available chest. At the ends of the three sliders the order and the one-per-depth limit matter most.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 1, keep: true, draw: 0 }), { ED, X } = G;
const T = X.TUNE, rolls = ['chestBarred', 'chestCursed', 'chestBites'];
T.madeRooms = 0; T.chestLeast = T.chestMost = 3;
for (const [d, flags, kind] of [[4, '010', 'cursed'], [7, '001', 'bites'], [9, '111', 'barred'], [13, '000', 'plain'], [2, '010', 'cursed']]) {
  for (let i = 0; i < rolls.length; i++) T[rolls[i]] = +flags[i];
  const was = ED.L; X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => ED.L !== was, 60);
  const got = ED.L.TRS.chests.map(t => t.what), want = ['plain', 'plain', 'plain']; want[d === 2 ? 1 : 0] = kind;
  check(got.join() === want.join(), 'depth ' + d + ' with ' + flags + ' on the three sliders', got);
}
for (const key of rolls) {
  const k = X.TUNE_KNOBS.find(k => k.id === key);
  check(!/^Share/.test(k.label) && /one per depth|one .*per depth/i.test(k.about), 'the help limits ' + k.id + ' to one per depth', [k.label, k.about]);
}
done();
