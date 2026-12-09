/* ---------- the scenes, the start, the address and the handles ---------- */
// frames: the hall scene's draws, counted once whole, which the runner's watchdog reads (the list view's are not: a hall
// opened at #list has its first frame of the hall guarded once the player goes there)
const F = window.__front = { game, hero, frames: 0 };
window.__game = { game, front: F };   // the house's shape (src/starter/90-start.js), for the tools and tests
const de = document.documentElement;
/** the address's place: its hash, decoded */
const place = () => { const h = location.hash.slice(1); try { return decodeURIComponent(h); } catch (e) { return h; } };
/** is the address one of the list's forms (#list, #<section id>: the list shown over the hall)? */
const listForm = () => PLAY.lists.includes(place());

const hallScene = {
  view: 'iso', views: ['iso', 'threequarter'], input: KEYS, pausable: true, escape: 'back',
  camera: { zoom: [.75, 2], start: 1.25, tall: 1.5 },
  enter() { game.follow(hero); game.cam.snap = true; },
  update(dt) {
    if (game.input.pressed('list')) { game.input.consumeAll(); to('list'); return; }
    stepHero(dt);
  },
  draw(r) {
    drawWorld(r); drawHero(r);
    if (!F.frames++) try { performance.mark('front:frame'); } catch (e) { /* no performance marks here */ }   // (counted once the draw is whole)
  }
};
/** the list view: the list shown over the hall (html.listview, the canvas hidden), the engine holding only the keys that
 *  bring the hall back, so the page's own links, Tab and scrolling are the browser's */
const listScene = {
  input: LIST_KEYS,
  update() { if (game.input.pressed('cancel')) { game.input.consumeAll(); to('hall'); } },
  draw() { }
};

/* ---------- the address: the hall takes the page's classes over from the bootstrap (html.front; html.listview, the list
 * over it) and follows the address as it changes ---------- */
PLAY.taken = true;
/** the hall or the list, as the address says (the canvas refitted on the way back: a resize while it was hidden left
 *  it a pixel wide) */
function follow() {
  if (PLAY.failed) return;
  const l = listForm(); de.classList.toggle('front', !l); de.classList.toggle('listview', l);
  // the bar's Every page is Back to the hall while the list shows (its click reads the address at the time)
  const b = document.getElementById('front-list'), w = b && b.querySelector('[data-line]'), id = l ? 'front.bar.hall' : 'front.bar.list';
  if (w && w.dataset.line !== id) { b.setAttribute('href', l ? '#hall' : '#list'); w.dataset.line = id; w.textContent = say(id, null, l ? 'Back to the hall' : 'Every page'); }
  // the Shell over the hall only: its screens closed (a menu left open would take the list's first Escape, unseen) and
  // its HUD hidden (its hidden toast's shadow shows on the list's light page)
  if (l && game.shell && game.shell.screen) game.shell.hide();
  if (game.shell && game.shell.root) game.shell.root.style.display = l ? 'none' : '';
  if (l && game.sceneName !== 'list') game.go('list', null, { fade: 0 });
  else if (!l && game.sceneName === 'list') { game.screen.resize(); game.go('hall', null, { fade: 0 }); }
}
addEventListener('hashchange', follow);
/** go to one of the page's own places (#list, #hall, ...) as a new history entry. pushState, not a fragment link's own
 *  navigation: that fires popstate, which the engine reads as the phone's back gesture once a tap has armed it (it
 *  would open the pause menu) */
function to(hash) {
  if (place() === hash) return;
  try { window.history.pushState(null, '', '#' + hash); } catch (e) { location.hash = hash; return; }   // (a sandboxed frame: the plain way)
  follow();
  if (hash === 'list') window.scrollTo(0, 0);   // (the page's top: its title, and the bar's Back to the hall)
  else if (listForm()) { const el = document.getElementById(hash); if (el && el.scrollIntoView) el.scrollIntoView(); }
}
for (const a of document.querySelectorAll('#front-bar a[href^="#"]')) a.addEventListener('click', e => {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // (a new tab or window: the browser's)
  e.preventDefault(); to(a.hash.slice(1));
});

// the words the page holds (the bar's), in the player's language, and the count of notes to check
E.lang.fillPage(document.getElementById('front-bar'));
const count = document.getElementById('front-count'), check = sectionOf('check');
if (count) count.textContent = say('front.bar.left', { count: check ? check.entries.length : 0 }, '{count} left');

/** the session's checksum: the hero's place (tenths of a unit) and facing (hundredths of a radian); the engine adds the
 *  time, the camera and the scene */
game.stateHash = () => [Math.round(hero.x * 10), Math.round(hero.y * 10), Math.round(hero.facing * 100)];
game.debug = {
  snapshot() { return { scene: game.sceneName, frames: F.frames, hero: { x: Math.round(hero.x), y: Math.round(hero.y), cx: Math.floor(hero.x / T), cy: Math.floor(hero.y / T), facing: +hero.facing.toFixed(2) } }; },
  teleport(x, y) { hero.x = x; hero.y = y; hero.vx = hero.vy = 0; game.cam.snap = true; }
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

game.start({ scenes: { hall: hallScene, list: listScene }, scene: listForm() ? 'list' : 'hall' });
follow();
})();
