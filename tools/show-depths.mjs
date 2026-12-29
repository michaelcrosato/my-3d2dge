// The six rooms on Emberdeep's reel. ed-reel-test.mjs installs this ear just after
// attract.play() starts the clip and reads its complaints at the end. The events,
// collision results and actions are the game's own, never a cue from its director.
export const depthClips = ['maw-light', 'hoard', 'hungry-chest', 'falling-bridge', 'mine-cart', 'shut-ring'];
export function depthWitness(X, c) {
  if (!depthClips.includes(c.id)) return () => [];
  const { ED } = X, h = ED.hero, L = ED.L, acts = new Set(), used = new Set(), opened = [], killed = new Set();
  const hear = (k, f) => X.BUS.on(k, e => { if (ED.staged === c && !c.done) f(e); }, 'level');
  const ring = L.things.find(t => t.kind === 'RMB_ring'), gate = ring?.q.gate;
  let light, high, kindled, thrown, glass, jaws, mimic, span, pack = [], cart, off, seated, swinging, struck, far = 0, gong, barred, freed;
  let x = h.x, y = h.y, jump = 0, carried = 0;
  hear('step', () => {
    if (h.act) acts.add(h.act.name);
    const d = Math.hypot(h.x - x, h.y - y); x = h.x; y = h.y;
    if (h.bot.manual) jump = Math.max(jump, d);
    // The ordinary pilot can pick up another after the throw. Follow the first lamp alone.
    if (!light && h.HNA_l?.what === 'lantern') light = h.HNA_l;
    if (light && h.HNA_l === light) {
      carried += d; if (light.up > .8) high = true;
      if (L.MKB_lanterns.some(t => t !== light.home && t.fuel > .5)) kindled = true;
    }
    if (cart?.rider === h && h.act?.cart === cart && h.act.rig?.seat) {
      if (h.act.rig.handL && cart.v > 100) seated = true;
      if (h.act.rig.attack) swinging = true;
    }
    if (gate?.shut && ring.st === 1) barred = true;
    if (barred && !gate.shut && ring.st === 2) freed = true;
  });
  hear('use', e => { if (e.h === h && e.what === 'begin' && e.u.thing) used.add(e.u.thing); });
  hear('opened', e => { if (e.by === h && e.what === 'chest') opened.push(e); });
  hear('hurled', e => { if (e.by === h && e.thing === light) thrown = e.thing; });
  hear('broke', e => {
    if (e.by !== h) return;
    if (e.what === 'bottle' && e.thing === thrown) glass = e.thing;
    if (e.what === 'bridge' && !span) { span = e.thing; pack = span.on.filter(u => u.team === 'foe'); }
  });
  hear('seized', e => { if (e.h === h && e.how === 'jaws') jaws = e.by; });
  hear('freed', e => { if (e.h === h && e.by?.kind === 'mimic') mimic = e.by; });
  hear('kill', e => killed.add(e.tgt));
  hear('hit', e => { if (cart?.rider === h && e.src === h && e.tgt?.team === 'foe' && e.hit.tags?.includes('body')) struck = true; });
  hear('mounted', e => { if (e.h === h && e.on?.kind === 'HNB_cart' && !cart) cart = e.on; });
  hear('leaptOff', e => { if (e.h === h && e.on === cart && !off) { off = e.on; far = off.far; } });
  hear('rang', e => { if (e.h === h && e.what === 'gong') gong = e.thing; });
  return () => {
    const bad = [], fail = s => bad.push(s);
    if (c.hops || !(jump < 12)) fail('a hop or jump in position (' + jump.toFixed(1) + ') during a directed move');
    if (c.id === 'maw-light') {
      if (!(light && used.has(light) && high && carried > 120 && kindled)) fail('lantern not lifted, carried and used to kindle another (' + Math.round(carried) + ' units)');
      if (!thrown || glass !== light) fail('the same lantern did not fly from the hand and burst');
    } else if (c.id === 'hoard') {
      const [a, b] = opened;
      if (!(acts.has('TRS_boot') && a?.thing.what === 'plain' && b?.thing.what === 'cursed' && [a, b].every(e => used.has(e.thing) && e.how === 'hand'))) fail('two hoards not opened by hand, the second cursed');
    } else if (c.id === 'hungry-chest') {
      if (!(acts.has('TRS_bitten') && jaws?.what === 'bites' && used.has(jaws) && acts.has('down') && acts.has('STB_rise') && killed.has(mimic))) fail('no bite, knockdown, rising sweep and kill of the mimic');
    } else if (c.id === 'falling-bridge') {
      if (!(span?.st === 2 && span.harm.slice(0, 2).some(n => n >= X.TUNE.bridgeCuts) && pack.filter(m => killed.has(m)).length >= 3)) fail('no pack went down with the cut bridge (' + pack.length + ' on it)');
    } else if (c.id === 'mine-cart') {
      if (!(cart && used.has(cart) && seated && off === cart && far > 1000 && acts.has('HNB_ride') && acts.has('HNB_steps'))) fail('no return journey by cart (' + Math.round(far) + ' units)');
      if (!(swinging && struck)) fail('missing swing from the seat or impact of the cart on a foe');
    } else {
      if (!(acts.has('RMB_strike') && used.has(ring) && gong === ring && barred)) fail('no blow on the chains followed by a shut gate');
      if (!(ring?.gone === 3 && freed && opened.some(e => e.thing === ring && e.how === 'deed'))) fail('three waves, a gate opened and the prize not all seen');
    }
    return bad;
  };
}
