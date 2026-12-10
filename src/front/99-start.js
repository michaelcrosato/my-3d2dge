/* ---------- the scenes, the start, the address and the handles ---------- */
/** the nearest place to the Wanderer (its key: a station's, 'board', 'waystone', 'ilsa'), within reach of its ring, or null */
function nearest() {
  let best = null, bd = 10;
  for (const p of P.places) { const d = Math.hypot(hero.x - p.x, hero.y - p.y); if (d < bd) { bd = d; best = p.key; } }
  return best;
}
// frames: the hall scene's draws, counted once whole, which the runner's watchdog reads (the list view's are not: a hall
// opened at #list has its first frame of the hall guarded once the player goes there). The rest: src/front/DESIGN.md, Handles
const F = window.__front = {
  game, ui, hero, frames: 0,
  /** card: the key of the station whose card is open, or null; leaving: the leave under way ({ key, a: the anchor, lang }) or null;
   *  arrival: the return the hall enters with (routeOf); redirect: an address that changed during that return's iris */
  card: null, leaving: null, arrival: null, redirect: null,
  /** plan(labs, cards): the layout of any list (10-plan.js); layout: the one the hall stands on; stations: its stations */
  plan: (labs, cards) => plan(labs, cards), layout: P, stations: P.stations,
  /** a station (or the Board, the waystone) by its key */
  station: key => P.byKey[key] || P.placeOf[key] || null,
  near: nearest,
  /** stand the Wanderer on a place's ring; open what it holds; leave by a station's Play (or by its link of that label) */
  go: key => stand(key), open: key => openPlace(key),
  leave: (key, label) => { const s = P.byKey[key]; if (!s) return false; const l = label && s.links.find(([t]) => t === label); leave(s, l ? l[1] : s.main); return true; },
  /** the list view (true) or the hall (false) */
  list: on => to(on ? 'list' : 'hall'),
  /** the notes' tried marks: on(key), the version a note was tried on (or null); mark(key, on); left(), the notes still to try */
  tried: { on: key => P.byKey[key] ? triedOn(P.byKey[key]) : null, mark: (key, on) => { if (P.byKey[key]) markTried(P.byKey[key], on !== false); }, left: () => untried().map(n => n.key) },
  /** Ilsa (30-hero.js): said, the kind of line she said last ('first', 'back', 'done': ilsaKind) or null; talk(), TALK by her */
  ilsa: { get said() { return ilsa.said; }, talk: () => talk() },
  /** the opening (50-arrive.js, D130): kind, what this load plays ('full', 'iris' on a later visit of the version,
   *  'cut' under reduced motion, 'none' at an address that asks for something); phase, its step by name ('gate', 'pan',
   *  'fall', 'land'; 'done' at its end; 'none' when it never plays); skip(), its end at once, as a key's */
  opening: { get kind() { return OPEN.kind; }, get phase() { return OPEN.phase; }, skip: () => openEnd(true) },
  /** the map (40-cards.js): open(), the Shell's map of the hall, fresh; marks(), its markers as drawn now (a ! is the
   *  one labelled '!'); tiles, the E.TileMap the hall stands on (its walls, its isFront) */
  map: { open: () => openMap(), marks: () => mapMarks(), tiles: map },
  /** the lights (25-lights.js, D131): rule, the rule's choice by the pointer, apart from the step-down (true: lit); lit,
   *  the lights on now; median, the last 2 s's median frame cost (game.stats.updateMs + renderMs, ms); force(ms), that
   *  cost read as ms from now on (null: the real one again), so a test can make the step-down come */
  budget: { get rule() { return LIGHT.rule; }, get lit() { return game.lights.enabled; }, get median() { return LIGHT.median; }, force: ms => { LIGHT.forced = ms === null || ms === undefined ? null : +ms; } },
  /** the toys (60-toys.js, A6): the kata and the dummies (SWING needs no handle: game.input.tap('swing') is the engine's) */
  toys: toyHandle
};
window.__game = { game, front: F };   // the house's shape (src/starter/90-start.js), for the tools and tests
const de = document.documentElement;
/** is the address one of the list's forms (#list, #<section id>: the list shown over the hall)? */
const listForm = () => PLAY.lists.includes(place());

/** a click or a tap in the hall: on a station's thing (as drawn: r.pick) or its ring, walk there and open it; on the
 *  floor, walk there */
function clickAt(c) {
  const hit = game.r.pick(c[0], c[1]).find(k => typeof k === 'string' && P.placeOf[k]);
  if (hit) { const p = P.placeOf[hit]; walkTo(p.x, p.y, hit); return; }
  const g = game.view.toGround(c[0] + game.r.ix, c[1] + game.r.iy); if (!g) return;
  const ring = P.places.find(p => Math.hypot(g[0] - p.x, g[1] - p.y) < 9);
  if (ring) { walkTo(ring.x, ring.y, ring.key); return; }
  const cx = Math.floor(g[0] / T), cy = Math.floor(g[1] / T);
  if (walkable(cx, cy)) { const c = at(cx, cy); walkTo(c.x, c.y, null); }   // (the cell's centre: a point by a wall is out of his reach)
}
/** the HUD, once a hall step (each hud() call hides what it leaves out): a scaffold's question as its tip while he
 *  stands on its ring (too long for words in the world); by a place, a prompt naming USE's key or button in the
 *  engine's own glyph (E on a keyboard, ✕ on a pad: the Shell's prompt by act), and by the dummies SWING's, but on touch,
 *  where their own buttons say it; and on a desktop and a TV the minimap, the ! marks on it and a click on it the map
 *  (40-cards.js; none under a coarse pointer, where the pause menu's Map is the way) */
function hudFor(near, toy) {
  const p = near && P.placeOf[near], q = p && p.kind === 'scaffold' && p.entry.question, touch = game.input.lastDevice === 'touch';
  ui.hud({ tip: q ? { title: titleOf(p), text: say(lineOf(p) + '.question', null, q) } : toy && toy.kind === 'pad' ? padTip(toy.id) : null,   // (a pad's call: 60-toys.js)
    prompt: touch ? null : toy ? { act: 'confirm', label: toy.kind === 'pad' ? say('front.prompt.use', null, 'Use') : say('front.prompt.light', null, 'Light') }
      : near ? { act: 'confirm', label: near === 'ilsa' ? say('front.prompt.talk', null, 'Talk') : say('front.prompt.open', null, 'Open') }
      : byDummies() ? { act: 'swing', label: say('action.swing', null, 'Swing') } : null,
    counts: TOY.found ? [[say('front.hud.embers', null, 'Embers'), nBits(TOY.found) + '/' + FINDS.length]] : null,   // (the embers found: 60-toys.js)
    minimap: LIGHT.rule ? { map, at: hero, markers: [...markedPlaces()].map(k => ({ x: P.placeOf[k].px, y: P.placeOf[k].py, kind: 'diamond', color: '#ffcc55' })), onClick: () => openMap(), camera: true } : null });
}
let wasOpen = false;
const hallScene = {
  view: 'iso', views: ['iso', 'threequarter'], input: KEYS, pausable: true, escape: 'back',
  // (start: Emberdeep's resting zoom, src/emberdeep/00-core.js:82; tall, a phone held upright: 1, so its 320 game px
  // across hold the Hall's middle, its four braziers, the Board and the road's sign, not the circle alone as 1.5 did)
  camera: { zoom: [.75, 2], start: 1.25, tall: 1 },
  touch: { buttons: ['confirm', 'swing', 'waystone'], layout: 'row' },   // (USE first: it comes and goes; SWING always there)
  enter(d) {
    idleEnd(); game.timeScale = 1; game.follow(hero); game.cam.snap = true; F.leaving = null;   // (a leave cut short, by the list view: Play works again)
    lightsFor(true);   // (the lights as the rule and the step-down say: 25-lights.js)
    songFor(true);   // (the title song, once a gesture has come: 70-audio.js)
    if (F.redirect) { d = F.redirect; F.redirect = null; }   // (the address changed during a return's iris: what it names now)
    if (d && d.lost) welcome(false, false, true);   // (an address that names no place: its toast, and Ilsa quiet this visit)
    if (OPEN.phase === 'armed') openBegin(); else openEnd(false);   // (the opening, on the first enter of a load that plays it; never again)
    if (d) arrive(d);
    padsEnter();   // (the pads' view and weather again in the Rune Hall, or RESET's restore out of it: 60-toys.js)
  },
  exit() { openEnd(false); idleEnd(); },   // (leaving the hall during the opening: L, Every page, Play, a waystone jump)
  update(dt) {
    const I = game.input, open = !!ui.screen, toy = toyNear(), near = toy ? null : nearest();   // (a toy first: 60-toys.js)
    I.touchSet('confirm', toy ? (toy.kind === 'pad' ? say('front.touch.use', null, 'USE') : say('front.touch.light', null, 'LIGHT')) : near === 'ilsa' ? say('front.touch.talk', null, 'TALK') : say('front.touch.open', null, 'OPEN'), !!(toy || near) && !open);
    I.touchSet('waystone', say('front.touch.waystone', null, 'TRAVEL'), !open); I.touchSet('swing', null, !open);   // (SWING's label its action's: action.swing)
    if (stepOpening(dt)) { ui.hud(); stepIlsa(dt); stepWorld(dt); stepRunes(); stepKata(dt); stepToys(dt); LOGO_A.a = Math.max(LOGO_A.to, LOGO_A.a - dt * 2); return; }   // (the opening holds the step, the HUD away: 50-arrive.js)
    const c = open || wasOpen ? null : I.clicked(); wasOpen = open;   // (a click in the step a screen closed was the screen's)
    if (!open) welcome(START !== null && R0 && !Object.keys(R0).length, !!(R0 && R0.iris));   // (Ilsa's word, once a visit: 30-hero.js)
    if (!open) {   // (while a screen is open the Shell holds every action back)
      if (I.pressed('list')) { I.consumeAll(); to('list'); return; }
      if (I.pressed('waystone')) { directory(); return; }
      if (I.pressed('inbox')) { inbox(); return; }
      if (I.pressed('map')) { openMap(); return; }
      if (I.pressed('confirm') && toy) useToy(toy);
      else if (I.pressed('confirm') && near) { openPlace(near); return; }
      if (I.buffered('swing') && swing()) I.consume('swing');   // (the kata: 60-toys.js)
      if (c) clickAt(c);
    }
    stepKata(dt); stepHero(dt); stepIlsa(dt); stepWorld(dt); stepRunes(); stepToys(dt); stepIdle(dt, open);   // (the toys and the idle: 60-toys.js)
    const t2 = toyNear(); hudFor(t2 ? null : nearest(), t2);
    // the logo fades once he moves off the circle, a key is pressed or a screen opens (the opening's at his landing)
    if (LOGO_A.to && (I.anyPressed() || open || Math.hypot(hero.x - C0.x, hero.y - C0.y) > 12)) LOGO_A.to = 0;
    LOGO_A.a = Math.max(LOGO_A.to, LOGO_A.a - dt * 2);
  },
  back() { if (opening()) { openEnd(true); game.input.consumeAll(); return true; } if (!goal) return false; goal = null; return true; },   // (Escape skips the opening, stops a walk; else the pause menu)
  draw(r) {
    drawWorld(r); drawHero(r); drawLogo(r, LOGO_A.a); budgetFrame(); logoToast();
    if (!F.frames++) try { performance.mark('front:frame'); } catch (e) { /* no performance marks here */ }   // (counted once the draw is whole)
  }
};
/** the logo's opacity (a) and what it heads for (to): shown over a fresh start (no address, or #hall: over the Gate in
 *  the opening, 50-arrive.js), then fading */
const LOGO_A = { a: 0, to: 0 };
// wider than a phone the Shell's toast comes down from the top, under the bar (page/head.html), where the logo stands:
// while the logo is to show (on a later visit, until the first input) a toast comes up from the foot instead
// (html.front-logo), and keeps that place until it has gone (.5 s after), so it never jumps; the place changes only
// while it is hidden, with no slide. Drawn: the page's look alone, nothing a step reads
let logoHold = -1;
const logoToast = () => {
  const t = ui.root && ui.root.querySelector('.esh-toast'), has = de.classList.contains('front-logo');
  if (t && t.classList.contains('on')) logoHold = game.real + .5;   // (game.real: the real seconds)
  const want = LOGO_A.to > 0 || (has && game.real < logoHold);
  if (want === has) return;
  if (t) t.style.transition = 'none';
  de.classList.toggle('front-logo', want);
  if (t) { void t.offsetHeight; t.style.transition = ''; }
};
/** the list view: the list shown over the hall (html.listview, the canvas hidden), the engine holding only the keys that
 *  bring the hall back, so the page's own links, Tab and scrolling are the browser's */
const listScene = {
  input: LIST_KEYS,
  enter() { lightsFor(false); songFor(false); ui.hud(); },
  update() { if (game.input.pressed('cancel')) { game.input.consumeAll(); to('hall'); return; } listPad(); },
  draw() { }
};

/* ---------- the address: the hall takes the page's classes over from the bootstrap (html.front; html.listview, the list
 * over it) and follows the address as it changes ---------- */
PLAY.taken = true;
/** the hall or the list, as the address says (the canvas refitted on the way back: a resize while it was hidden left
 *  it a pixel wide); in the hall, what the address asks (arrived: at start the start did that) */
function follow(arrived) {
  if (PLAY.failed) return;
  const l = listForm(); de.classList.toggle('front', !l); de.classList.toggle('listview', l);
  // the bar's Every page is Back to the hall while the list shows (its click reads the address at the time)
  const b = document.getElementById('front-list'), w = b && b.querySelector('[data-line]'), id = l ? 'front.bar.hall' : 'front.bar.list';
  if (w && w.dataset.line !== id) { b.setAttribute('href', l ? '#hall' : '#list'); w.dataset.line = id; w.textContent = say(id, null, l ? 'Back to the hall' : 'Every page'); }
  // the Shell over the hall only: its screens closed (a menu left open would take the list's first Escape, unseen) and
  // its HUD hidden (its hidden toast's shadow shows on the list's light page)
  if (l && game.shell && game.shell.screen) game.shell.hide();
  if (l && F.leaving) { F.leaving = null; keep.remove('left'); }   // (a leave cut short: its swirl never reached the page)
  if (game.shell && game.shell.root) game.shell.root.style.display = l ? 'none' : '';
  if (l && game.sceneName !== 'list') { F.arrival = F.redirect = null; game.go('list', null, { fade: 0 }); }
  else if (!l && arrived !== true && game.sceneName === 'blank') { const R = routeOf(place()); if (F.arrival) F.arrival = R; F.redirect = R; }   // (a return's iris under way: it lands where the address now says)
  else if (!l && game.sceneName === 'list') { game.screen.resize(); game.go('hall', routeOf(place()), { fade: 0 }); }
  else if (!l && arrived !== true && game.sceneName === 'hall') arrive(routeOf(place()));
}
addEventListener('hashchange', () => follow());
/** go to one of the page's own places (#list, #hall, ...) as a new history entry. pushState, not a fragment link's own
 *  navigation: that fires popstate, which the engine reads as the phone's back gesture once a tap has armed it (it
 *  would open the pause menu) */
function to(hash) {
  if (place() === hash) { if (!listForm()) follow(); return; }   // (the address already says it: do it again, as #board's To check after the inbox closed)
  try { window.history.pushState(null, '', '#' + hash); } catch (e) { location.hash = hash; return; }   // (a sandboxed frame: the plain way)
  follow(hash === 'hall');
  if (hash === 'list') window.scrollTo(0, 0);   // (the page's top: its title, and the bar's Back to the hall)
  else if (listForm()) { const el = document.getElementById(hash); if (el && el.scrollIntoView) el.scrollIntoView(); }
}
for (const a of document.querySelectorAll('#front-bar a[href^="#"]')) a.addEventListener('click', e => {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // (a new tab or window: the browser's)
  e.preventDefault(); to(a.hash.slice(1));
});
// the bar's Play Emberdeep (?play=emberdeep) is a plain link: it leaves the page with the hall scene still running, so
// its click ends an opening under way first (the version kept as opened: Back finds him on the circle, not the opening),
// and leaves front:left for its page's station (the Gate: the one a #<page id> return finds, routeOf), so that page's
// All labs (?#emberdeep) brings the language back. It carries the address's ?lang= (the list's tail puts it on at the
// first paint, page/list-tail.js; a return's language, put back since by 00-core.js, goes on here)
for (const a of document.querySelectorAll('#front-bar a:not([href^="#"])')) carry(a).addEventListener('click', e => {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // (a new tab or window: this page goes on)
  openEnd(false);
  const s = P.stations.find(t => !t.note && t.play === playOf(a.getAttribute('href')));
  if (s) keep.set('left', { key: s.key, v: E.version, lang: langOf(), page: s.play });
});
// under ?lang= the list's own anchors carry it too (carry), so a page followed from the list view (a click, Enter, the
// pad's ✕) or by a station's Play or link opens in the address's language: after the plan read their addresses (a
// route keys a note's tried mark, 40-cards.js HASH), and never without ?lang=, when #list stays the list's own
for (const a of document.querySelectorAll('#list a')) carry(a);
// the bar dims while a pad is in use (html.front-pad, .35: page/head.html), the hall's alone (the list view's pad steps
// through its links, so there it stays whole), and is whole again at a key, a click or a touch; read every step, paused
// or not, so a press in the pause menu counts. And the right stick scrolls an open screen's panel, 600 px a second at
// full tilt: the Shell scrolls one only to keep the focus in view, and a card's buttons all stand beside its words on a
// TV, so a pad never reached a long note's last lines (the page's scroll alone: nothing the game reads)
game.hook('input', dt => {
  const I = game.input; de.classList.toggle('front-pad', I.lastDevice === 'gamepad');
  const a = ui.screen && I.padAim, m = a && a[1] && ui.root && ui.root.querySelector('.esh-sh .esh-mod');
  if (m) m.scrollTop += a[1] * 600 * dt;
});

// the words the page holds (the bar's), in the player's language, and the count of notes left to try
const START = listForm() ? null : place(), R0 = START === null ? null : routeOf(START);
if (START !== null) returned(START); else keep.remove('left');   // (a return's language back in the address before a word shows; a list view's start describes no return: the bar's Play from #list comes Back there)
E.lang.fillPage(document.getElementById('front-bar'));
barCount();

/** the session's checksum: the hero's place (tenths of a unit; his height, whole units) and facing (hundredths of a
 *  radian), the open screen and card, a leave under way, the opening's step and the toys' state as the hall records it
 *  (60-toys.js toyHash; never the lights, which the step-down may change); the engine adds the time, the camera and the
 *  scene */
game.stateHash = () => [Math.round(hero.x * 10), Math.round(hero.y * 10), Math.round(hero.z), Math.round(hero.facing * 100), ui.screen || '', ui.screen === 'card' ? F.card : '', F.leaving ? 1 : 0, OPEN.phase, ...toyHash()];
game.debug = {
  snapshot() { return { scene: game.sceneName, frames: F.frames, screen: ui.screen, card: ui.screen === 'card' ? F.card : null, near: nearest(), lit: game.lights.enabled, runes: NOTES.length - untried().length, flare: FLARE.t, ilsa: ilsa.said, opening: OPEN.phase, toys: toySnap(), hero: { x: Math.round(hero.x), y: Math.round(hero.y), z: Math.round(hero.z), cx: Math.floor(hero.x / T), cy: Math.floor(hero.y / T), facing: +hero.facing.toFixed(2) } }; },
  teleport(x, y) { openEnd(false); hero.x = x; hero.y = y; hero.vx = hero.vy = 0; game.cam.snap = true; }
};

// the late parts (the motion capture: window.__play.late) run once the page is parsed and the hall has drawn, never on
// its first frame's path; in a recorded or replayed session the frames wait for the page to load, so they run first
// there, and a replay sees what the recording saw. In order, each needing the ones before it: the first that throws
// stops the rest, with a warning (never an error: the hall goes on without them)
const SESSION = E.session, late = () => {
  for (const f of PLAY.late) try { PLAY.run(f); } catch (e) { console.warn('my-3D2dge: the hall could not run ' + f + ': ' + ((e && e.message) || e)); return; }
};
const whenDrawn = () => { if (PLAY.failed) return; if (F.frames > 0 || (SESSION && (SESSION.recording || SESSION.replaying))) late(); else requestAnimationFrame(whenDrawn); };
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', whenDrawn); else whenDrawn();

// a return irises in from the blank scene, and so does a later visit of the version (on the circle); a first one plays
// the opening in the hall (50-arrive.js); any other address starts in the hall (or the list view) at once
OPEN.kind = openingKind(R0); if (OPEN.kind === 'full') OPEN.phase = 'armed';
if (R0 && R0.iris) F.arrival = R0; else if (OPEN.kind === 'iris') F.arrival = {};
if (R0 && !Object.keys(R0).length) LOGO_A.a = LOGO_A.to = 1;   // (a fresh start: the logo over the hall)
game.start({ scenes: { blank: blankScene, hall: hallScene, list: listScene, leave: leaveScene }, scene: START === null ? 'list' : F.arrival ? 'blank' : 'hall', data: R0 && !F.arrival ? R0 : undefined });
follow(true);
})();
