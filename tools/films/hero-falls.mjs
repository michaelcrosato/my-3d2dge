// How the heroes go down (src/emberdeep/20-hero.js: knockDown, heroDie) for tools/move-film.mjs: knocked off his feet from every side and up again, and slain by each thing that slays.
// Look at: does he fall away from the blow, does he get up on his hands, does what killed him show, does he lie as the panel comes.
// Usage: node tools/move-film.mjs hero-falls [--only down-front,die-fire] [--hero codex] [--view iso] [--compare before.html]
const stand = F => { F.X.OPT.fullLight = true; F.a = 0; F.h.facing = F.h.aim = .6; F.ED.L.props = F.ED.L.props.filter(p => Math.hypot(p.x - F.h.x, p.y - F.h.y) > 90); F.god(false); F.X.DEV.god = false; };
/** struck from `side` of the way he faces (0 in front, pi behind) by a blow of these fields at .1 s */
const struck = (name, side, o, secs = 1.5) => ({ name, about: `${name}: ${JSON.stringify(o)}`, at: 'depth-1', foes: [], size: '110x90', secs, frames: 16, still: true, set(F) { stand(F); F.gone = false; }, look: F => [F.h.x, F.h.y, 0],
  each(F, t) { if (t < .1 || F.gone) return; F.gone = true; const h = F.h; h.inv = 0; if (o.small) h.hp = 1; F.X.dealDamage(h, Object.assign({ src: null, amount: 1, el: 'phys', kb: 120, ang: h.facing + side + Math.PI, crit: false, tags: ['melee'] }, o, o.die ? { amount: o.small ? 5 : 1e6, die: undefined, small: undefined } : null)); } });
export default [
  struck('down-front', 0, { kb: 230, knockdown: true }), struck('down-behind', Math.PI, { kb: 230, knockdown: true }), struck('down-side', Math.PI / 2, { kb: 230, knockdown: true }), struck('flinch', 0, { amount: 30 }, .9), struck('flinch-light', Math.PI / 2, { amount: 6 }, .9), struck('flinch-behind', Math.PI, { amount: 30 }, .9),
  struck('die-front', 0, { die: 1, small: 1 }, 3.2), struck('die-behind', Math.PI, { die: 1, small: 1 }, 3.2), struck('die-side', Math.PI / 2, { die: 1, small: 1 }, 3.2), struck('die-crushed', 0, { die: 1, kb: 260, knockdown: true }, 3.2),
  struck('die-fire', 0, { die: 1, el: 'fire' }, 3.4), struck('die-frost', 0, { die: 1, el: 'frost' }, 3.4), struck('die-storm', 0, { die: 1, el: 'storm' }, 3.4), struck('die-venom', 0, { die: 1, el: 'venom', kb: 0, tags: ['dot'] }, 3.6)
];
