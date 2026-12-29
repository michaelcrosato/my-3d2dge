// node tools/move-film.mjs tavern [--only dine] --measure
// Three bodies and the room that moves with them. Inspect the first foot on the table, the first bite, where each
// vessel meets the hand and where the mug meets its fellow. On the step off a chair or the board the sword comes back.
const bar = (F, x, y, a) => {
  Object.assign(F.h, { gold: 100, maxDepth: 10, newcomer: undefined, tips: ['feel'] });
  if (F.until(() => F.ED.L.TVN && F.ED.L.t > .04, 4) < 0) throw Error('Tavern did not open');
  F.X.UI.card = null; F.X.UI.cardT = 0; F.put(x, y, a); F.tick(15);
};
export default [
  { name: 'dine', about: 'Take the stool, lift the spoon, hear the road', at: 'tavern', size: '115x92', frames: 11, secs: 2.08, set(F) { bar(F, 71, 103, -1.3); }, press: [[.04, 'interact'], [1.87, 'go', -1], [2, 'go']] },
  { name: 'round', about: 'A round for the house', at: 'tavern', size: '178x136', frames: 10, secs: 2.3, set(F) { bar(F, 166, 96, .61); }, press: [[.05, 'interact']], look() { return [187, 90, 20]; } },
  { name: 'step', about: 'Up on the board, change step, stamp and leap down', at: 'tavern', size: '140x134', frames: 13, secs: 3.3, set(F) { bar(F, 134, 166, -1.1); }, press: [[.04, 'interact'], [.62, 's0'], [1.34, 'interact'], [2, 's0'], [2.88, 'go', 1], [3.2, 'go']] },
  { name: 'crowd', about: 'Finch, a drink and the keeper at work', at: 'tavern', size: '322x205', frames: 5, secs: 7.6, still: true, set(F) { bar(F, 101, 102, -1.1); }, press: [[.04, 'interact']], look() { return [137, 111, 5]; } }
];
