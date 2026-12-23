/* A part for tools/hands/treasure-net.mjs alone (lib.mjs withPart): one of each of a depth's treasure round the landing of depth 1, the same on every copy of a shared world, as a placer puts
 * things there (17-hands.js). It is never in the game. */
def('placers', 'tstTreasure', { dressed: true, place(L0) {
  const m = L0.map, sx = Math.floor(L0.start.x / T16), sy = Math.floor(L0.start.y / T16), spots = [], open = (cx, cy) => m.walkable(cx, cy) && !(m.floorTags && m.floorTags[cy * m.w + cx]);
  for (let r = 3; r < 22 && spots.length < 7; r++) for (let k = 0; k < 32 && spots.length < 7; k++) { const cx = sx + Math.round(Math.cos(k / 32 * TAU) * r), cy = sy + Math.round(Math.sin(k / 32 * TAU) * r); if ([-1, 0, 1].every(a => [-1, 0, 1].every(b => open(cx + a, cy + b))) && spots.every(q => Math.abs(q[0] - cx) + Math.abs(q[1] - cy) > 4)) spots.push([cx, cy]); }
  for (const p of L0.props) p.hidden = true; L0.things.length = 0; L0.HND.uses.length = 0; TRS_of(L0).chests.length = 0; TRS_of(L0).breaks.length = 0;
  const at = i => [(spots[i][0] + .5) * T16, (spots[i][1] + .5) * T16]; ['plain', 'barred', 'cursed', 'bites'].forEach((k, i) => TRS_putChest(...at(i), k, Math.PI / 2)); TRS_putAltar(...at(4), 'thirst', Math.PI / 2); TRS_putFire(...at(5), false);
  const p = { name: 'crate', x: at(6)[0], y: at(6)[1], z: .1, o: { size: 1 } };   // (off the floor by a hair: the game's own placer leaves it to this one)
  L0.props.push(p); TRS_of(L0).breaks.push(addThing(L0, TRS_fragile(p, 'coin')));
} });
