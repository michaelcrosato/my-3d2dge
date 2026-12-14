# Handoff: Emberdeep on 52in1, the design of Parts K and L, Emberdeep's own card and the package

> **Status (2026-12-14, at v0.151.2):** K-1 and K-2 are built and reviewed on branch `claude/52in1-part-k` (commit `036ca9d2`, WIP); L-1 on branch `claude/52in1-part-l` (commit `8953e343`, WIP). Their notes (the changelog lines for each version, the decisions, what to redo at the rebase) are in [HANDOFF-52IN1-NOTES.md](HANDOFF-52IN1-NOTES.md). They land after J, in order: K-1, K-2, L-1; then L-2 (the package on main, every check) and the Part M ask. This is the frozen design the implementing agents were briefed with, part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md) (the plan, its status and its rules); where the code as built differs, the code wins, and the parts landed since it was written moved line numbers (re-find a line by its quoted text). Paths under `scratch/` were a working session's scratch files and are gone. This file goes when its parts have landed.

---


The brief for the agents who build Parts K and L of `docs/HANDOFF-52IN1.md`. It is Design 1 with the reviewer's
thirteen grafts and every factual error fixed. Each claim below was checked against the code. Line numbers are main's
at v0.147.0 (`1ff564ac`) unless a worktree is named (`.claude/worktrees/part-b5`, `part-d`, `part-e`). D to J land
before K and will move some of them, so find a function by its name, not by its number.

**Sources.**
- **The standards** are 52in1's `lib/hub/` files: https://52in1.com/lib/hub/README.md (the session protocol),
  `catalogue.md` and `languages.md`. Local copies are in `scratch/hub-lib/`, and
  52in1's checkout is `/home/micha/dev/52in1/lib/hub/`.
- **`vendor/hub/` holds only** `LICENSE`, `VERSION.json`, `bridge.js`, `catalogue-check.mjs`, `harness.html`,
  `round.js` and `session.js`. These are byte for byte the same as the scratchpad copies (checked with `cmp`).
- **Line references.** "README l. N" and "catalogue l. N" mean the scratchpad copies of 52in1's files.

**Nothing in the repository was changed.** The only probe was Design 1's JPEG probe
(`scratch/hijkl/jpeg-probe.mjs`), which the reviewer re-ran (46.5 KB, §4.3).

---

## 0. In one page

| Version | Kind | What |
| --- | --- | --- |
| **K-1** | minor (Engine, Tools) | E.Hub's local round (`join({ local })`) plays a card on E.Hub's own clock. A server copy answers nothing. `tools/fixtures/hub.html?card=1` proves the module's answer keys in 52in1's harness. `tools/fixtures/hub-host.html` sends 52in1's bridge card and records the answers. Contract test 22 runs on both editions. |
| **K-2** | minor (Emberdeep, Tools, Docs) | New `src/emberdeep/98-hub-card.js` and `98-hub-card.lines.json` (area `lineup`). The join line in `00-core.js` gains `card: true, moreKeys: ['KeyT']`. Guards go in `61-controls.js` and `90-scenes.js`. `hubLocal` gains `card` and `players`, and `__ed.hub` gains `card` and `cardFrame`. Tests: `ed-hub-test.mjs` §9 and `--card-shots`, a card check in `hub-test.mjs`, and a `card` screen in B5's `ed-lang-test.mjs`. The screenshots and a filmstrip are read before it lands. **K-2 needs B5 on main** (§5). |
| **L-1** | minor (Tools, Docs) | New `tools/package.mjs` and `tools/clock-lib.mjs`, which becomes the one copy of filmstrip's repeatable clock. `tools/stamp.mjs` exports its stamp. `catalogue-test.mjs --package` checks a package. `hub-test.mjs` runs the finish on any Emberdeep it is given. E's attract test gains `--page`. Also a `.gitignore` entry, a `package` row in SUITES and a row in AGENTS.md. There is no npm script (§4.6). |
| **L-2** | patch (Docs) | Every L3 check is run on main's package. The checker's online notes go into the plan, then the plan's status and the one-line ask for Part M. |

---

## 1. What the card is held to

**The protocol** (README, "The card", l. 246-296; "Moments", l. 238-244):

- **Taking the card.** `connect({ card: true })`. The hub's card steps aside at `ready()`, and the game's screen is
  the card until `start`.
- **Answers.** The card is on screen from its first `card` event, and answers count from then. "the hub drops one
  sent before".
- **What it shows.**
  - the game's name;
  - the players in their colours, and who is ready;
  - how to win;
  - this player's controls;
  - the time left.
- **Ready.** Enter, Cross (button 0) or a tap.
- **More time.** Triangle (button 3), a key the card names, or a tap. A second More takes it back.
- **No effect on the round.**
  - No menus, settings or choices.
  - In parallel and ghost, no numbers from `Math.random`; use `AIHub.rng('card')`.
- **The event** comes whenever it changes, and every second while the countdown runs. Its fields:

  | Field | Meaning |
  | --- | --- |
  | `left` | ms until the start; `null` while paused or starting |
  | `paused` | |
  | `starting` | |
  | `ready` | ids |
  | `asking` | a count, never who |
  | `asked` | |
- **Moments.** Only the round's first moment has a card. Each later moment has the hub's cue, and the game "has no card
  of its own then" (l. 242-244).

**The bridge** (`vendor/hub/bridge.js`):

- **An answer** (l. 192-197):
  - without `card: true` it is an issue (l. 193);
  - before the welcome, after `start`, or before the first card was sent, it is dropped silently (l. 195);
  - anything but `ready` or `more` is an issue (l. 196).
- **`card(state)`** (l. 382-386) checks only that the copy owns its card, was welcomed, and has not started or ended.
  It does **not** check that the copy has readied.
- **The ready gate** is `showsCard`, which is `ownsCard && readySent && !ended` (l. 435-437). The harness checks it
  before it sends.

**The client** (`vendor/hub/session.js:327-332`):
- It ignores an answer before the welcome, after the end, or after `start`.
- A bad answer warns with `[AIHub] …`, which fails hub-check.
- It does not remove duplicates. Two `more` answers for one press would cancel each other.

**The harness** (`vendor/hub/harness.html`):

- **The ticker** runs every 250 ms until release (l. 276-280). Each tick, `tickCard` posts to each cell whose bridge
  `showsCard`, but only when the card has changed, with `left` compared in whole seconds (l. 376-387).
- **`answerCard`** adds 10 s to the time left on each new ask, and ignores a server cell (l. 390-407).
- **`releaseRound`** sends one last card with `left: null, starting: true` (l. 369-372), and then the ticker stops.
  That is why no later moment ever gets a card.
- **The conformance check** (l. 553-560):
  1. Every copy readies within 20 s.
  2. It waits up to 2 s for every player cell's `cardSent`.
  3. `poke(cell, 'Enter')` sends a synthetic keydown on `activeElement` or `body`, and the keyup 120 ms later
     (l. 500-507).
  4. Every player must have answered within 3 s. The check is named "its own card: Enter answers Ready".
- **The moments path** (l. 676-724) has no card check, and only step 0 is released through the card.
- **`round.js`** keeps `caps.card` from the hello (l. 852). Only step 0 waits on the gate (l. 1185-1188, 1402-1404).

**What E.Hub (C-1) does today** (`engine/modules/hub.js`):

- **Keys.** `READY_KEYS = ['Enter','NumpadEnter','Pad0']` and `MORE_KEYS = ['Pad3']` (l. 66). The `moreKeys: []`
  default is in the constructor (l. 221-222).
- **When answer keys are read.** Answer keys are read as edges of `game.input.held` inside `tick()`, before the input
  lock consumes the presses (l. 361-365). So no scene of Emberdeep ever sees them.
- **When `answer()` refuses.** Without `o.card`, before the first card, outside phase `card`, or for a word other
  than `ready` or `more` (l. 297-300).
- **`_card`** stores the event and emits it (l. 301).
- **The held set** (`_held`) only advances while `this.card` is set. So an Enter that went down before the card
  message arrived still counts when the first card lands. The harness's race needs exactly this: the poke can come
  before the frame has handled the card's `postMessage`. **K must not "fix" it.**
- **The fallback timer** (`_arm`, l. 256-259) ticks every 50 ms when no step ran for 40 ms. So a slow frame still sees
  a 120 ms press.
- **What the lock does not reach.** `consumeAll()` (engine l. 1167) does not clear the pinch (`_zoomNow`, l. 1251),
  and the wheel is a DOM listener. Both bypass the lock.

---

## 2. K-1: the local round's card, the server, the fixtures (`engine/modules/hub.js`)

### 2.1 The local round plays a card

Today `localClient(L, ms, later)` (l. 190-208) has `answer() {}` and sends no `card` event. K-1 adds the following.

- **Options.**
  - `local.card` is the card's length in seconds. With 0 or absent there is no card, exactly as today.
  - `local.readyAt[i]` gives the seconds after the first card when stand-in seat `i` (1 to n−1) readies. The default
    is `1 + 2i`.
  - `local.players` (1 to 4) already exists (l. 193).
- **`connect(opts)`** keeps `cardOn = !!(opts && opts.card) && L.card > 0`. A card is played only when both hold.
- **`ready()` with `cardOn`** starts the card state:

  ```
  C = { tick: now, left: card*1000, ready: Set, asking: Set, startAt: null }
  ```

  It emits the first card at once (`left` = card × 1000, `ready []`), and **sets no timer**.
- **`ready()` without `cardOn`** keeps today's path, untouched. **Contract test 20 stays byte for byte.**
- **`step(now)`** is new. `Session.tick` calls it between the `_readyNext` line (l. 369) and `_sync()` (l. 370):
  `if (this.local && this._c.step) this._c.step(this._ms())`. It runs on E.Hub's own clock (`o.now`, else
  `performance.now`). **Graft 7:** the card, the start, the time-up and the end are all driven from here, never from
  `later`'s real `setTimeout`. So a virtual clock (`filmstrip --seed`, the contract test's pages) reaches each of them
  on the same frame every run. Before the start, each step:
  1. readies each stand-in seat whose time has come, and drops its ask;
  2. `paused = asking.size > n / 2`; while not paused, `left` drains by `now − tick`;
  3. when `left ≤ 0` or every seat is ready: `starting = true`, `startAt = now + 500`;
  4. emits `card` when the card changes or the whole seconds of `left` change, as the harness does (l. 382-384).

  `left` is `null` while paused or starting.
- **After that, `step(now)`:**
  - at `startAt`: `goAt = now + countdown`, then it emits `start { in }`;
  - at `goAt + limitMs`: it emits `time-up { graceMs }`;
  - after the grace: the end. The grace is 2 s in moments and 5 s otherwise, as today.
- **`answer(what)`** works only while `C` is set and before `startAt`:
  - `ready` adds seat 0 and drops its ask;
  - `more` toggles seat 0's ask. A new ask adds 10 s and un-readies, as `answerCard` does (harness l. 390-407).

  It emits the changed card synchronously.
- **The header** (l. 18-19) gets a short wording change:
  `local ({ seed, mode, moment, players, card }: a round offline; card: seconds of a card, with join's card)`. The doc
  comment on `localClient` holds the rest, `readyAt` included. The header's budget is a soft 1,500 tokens (D98).

### 2.2 A server copy answers nothing (graft 6)

- **`answer()`** gains `this.server ||` in its refusal (l. 298). That refuses the key edges (which call
  `this.answer`, l. 363) and a game's taps alike.
- The doc comment and the header's `S.answer` phrase say "never on a server".
- The harness drops a server's answer anyway (l. 391), but the client would still post one.

### 2.3 The fixtures

**`tools/fixtures/hub.html`**, with `&card=1`:
- It joins with `card: true` (l. 38). While `S.phase === 'card' && S.card` it draws a plain text card: the seconds
  left, who is ready, "Enter: ready / T: more".
- It passes `moreKeys: ['KeyT']`.

This lets 52in1's own harness prove E.Hub's answer keys before Emberdeep uses them. No fixture used a card until now.

**`tools/fixtures/hub-host.html`:**
- Each cell gains `answers: []`, filled by `createBridge({ …, onAnswer: what => c.answers.push({ what, at:
  performance.now() }) })` (l. 51). `onAnswer` defaults to a no-op (bridge.js:129).
- **`host.card(i, state)`** sends `c.bridge.card(state)` only when the cell is not gone and `c.bridge.showsCard`.
  It returns whether it sent (graft 5: as `tickCard` does, never to a copy that has not readied).
- **`host.cardAll(state)`** does the same to every cell, the server included, as the harness does. It returns the
  count.
- The header comment names both.

**`tools/hub-test.mjs`** gets the fixture's card run:
- the page list gains `FIXTURE + '?card=1'`;
- `planOf` gives it parallel at 2 under `--quick`, and parallel 2, ghost 4, moments 2 and the shared world's server
  run in the full plan.

### 2.4 Contract test 22 (`tools/contract-test.mjs`, `hubs(ed)`, both editions)

Model it on test 16 (l. 2051-2065), with `hubGame(P, { tick: ed === 'agent' })` and
`local: { seed: 7, players: 3, card: 6 }`, joined with `card: true, moreKeys: ['KeyT']`.

**The card's course:**
- There is no card before `ready()`.
- The first card comes at `ready()`, with `left` 6000 and `ready []`.
- KeyT at 1 s: `asked` is true and `left` grows by 10 s. KeyT again at 1.5 s: `asked` is false. That is exactly
  two `answer` calls (spy on the local client).
- Enter at 2 s: `ready [0]`. Seat 1 readies at 3 s (`[0, 1]`) and seat 2 at 5 s.
- Then a `starting` card with `left: null`, `start` 0.5 s later, play 3 s after that, and `answer()` false after
  `start`.

**Pause and stand-ins:**
- A one-seat local round with KeyT pressed: `paused` is true, `left` is null, and the time does not drain for 2 s.
  KeyT again: it drains again.
- Pad button 0 readies and pad button 3 asks, through `game.input.press('Pad0' | 'Pad3')`.

**Without a card:** the same local round joined without `card` sends no `card` event, and starts 0.5 s after
`ready()`.

**A server:** a client-stub round, `P.welcome({ mode: 'shared-world', server: true })`, joined with `card: true`.
After a `card` event, Enter posts no `answer`, and `S.answer('ready')` is false.

**Both runs:** nothing is posted by the local rounds, and there is no `[AIHub]` line.

Test 20 is untouched.

---

## 3. K-2: the card in Emberdeep

### 3.1 Seams: what K takes from each part, and what it adds to its files

| Part | K takes | K adds to its files |
| --- | --- | --- |
| C-1 `E.Hub` | `HUB.card`, `HUB.phase`, `HUB.answer`, `HUB.on('card' \| 'start' \| 'end')`, `HUB.players[].name/color/left`, `HUB.rng`, `HUB.server`, `HUB.mode/play/moment`; the key and pad answers | K-1 (§2) |
| C-2 `98-hub.js` | `ED.round`, `hubSeeded` (l. 31-35); the round's hero built under it (l. 53); the world held during the card (`hubGate`, l. 83-91); the depth's card held whole for the 3-2-1; the music stopped at enter (l. 66); the depth's song at `start` (l. 210); `ready()` once depth 1 is built (l. 204); the round HUD hidden with the HUD (l. 209) | `hubLocal` (l. 23-27): `card: 30` when `?hubtest` names `card`, and `players` from `?hubplayers=N` (1-4). Both are read from `qs`, because `hubLocal` runs at the join (`00-core.js:60`), before `ED` (l. 66) and this file's consts exist |
| D (ghost) | the body stand-in of `hubGhostBody` (part-d `98-hub.js:266-270`: `{ character, gear, potionT: 0, hp: 1, maxHp: 1, dead: false, act: null, dodgeT: 0, woundK: 0, drinkK: 0 }`, built with `Math.random` swapped and put back), and its colour check `/^#[0-9a-f]{3,8}$/i` (l. 297) | nothing. Before `start` no frames flow, so no ghost is drawn. Their names hide with the HUD (part-d l. 363) |
| E (scenes) | nothing at run time | nothing. In a session `play()` rejects |
| F (moments) | the first moment readies after its set-up, so the card comes over it; its goal line `moment.<id with _>.goal` (`91-reel.lines.json`); the head's `hub:session-goal-moments` | `hubLocal`'s `?moment=ID` branch (design-EF §5.3) gains the same `card` and `players` (graft 7), so moment 1's card plays offline |
| G (moves) | the lively pose keys `lookAt`, `stretch`, `tap`, `sit` | nothing. The Humanoid already reads them on main (engine `_movePose` l. 8208, `HOOKS.pose` l. 8430). G gives them to CodexRig and DanRig (design-G §5) |
| H, I | nothing. A session is one player a device | nothing |
| J (shared world) | a seat's own hero where J keeps one (`hubCardHero(p)`, the one function to fit); J's goal line for `HUB.play` where J made one; J's round state, if J does not set `ED.round` (`hubCardUp` names it) | nothing |

### 3.2 The file and its load order

**Load order.** `98-hub-card.js` sorts before `98-hub.js`, because `-` (0x2D) comes before `.` (0x2E) under the
build's `.sort()`. The sort is where `@inline-parts` expands (`tools/build.mjs:439-440`), and `ed-syntax.mjs:23`,
`ed-build.mjs:18` and `ed-words.mjs:45` sort the same way. So:
- its `HUB.on('start')` runs before C-2's, which plays the depth's song;
- its BUS `draw` listener runs before 98-hub.js's.

**What runs at load.** At load the file only declares its functions and one state object, and registers its
listeners. It calls 98-hub.js's functions only at run time.

**`hubCardUp()`** is a hoisted declaration that reads only `HUB` (`00-core.js:60`) and `ED` (l. 66). It never reads
`HUB_K`, a `const` still in its temporal dead zone while 61 loads. `applyControls` calls `syncTouchControls(true)`
(`61-controls.js:171`), and that may run at load.

```js
/** the game's own card is on screen: from its first card event until start, on a player's copy in a round */
function hubCardUp() { return HUB.phase === 'card' && HUB.card !== null && !HUB.server && !!ED.round; }
```

"Only the first moment has a card" follows from the protocol. Later moments get no card event (§1), so `hubCardUp()`
is never true there.

### 3.3 Listeners and state

**State.**

```js
const HUB_K = { card, at, first, hud, seats: new Map(), motes, buttons, press, shown: { cards: 0, frames: 0, first: null, start: null }, taps: 0 };
```

Its times come from `wallClock()` (`00-core.js:201`, `performance.now()/1000`). That is the card's own clock, not
gameplay, and it is virtual under `filmstrip --seed`.

**`HUB.on('card', hubCardEvent)`:**
- Nothing on a server.
- Nothing outside phase `card`. The event is stored after `start` too (hub.js l. 301).
- It keeps the event and `at`, and counts `shown.cards`.
- **On the first card:**
  1. saves `UI.hideHud` and sets it true. That hides the HUD, the foe bars, the depth's card, prompts, the notice
     feed (`60-ui-core.js:701`), the round HUD (`98-hub.js:209`) and the ghosts' names;
  2. `UI.closeAll()` (l. 25);
  3. `playSong('title')` (`70-audio.js:44`). The engine already multiplies the music by `AIHubSettings.music`
     (engine l. 10984-10987);
  4. builds the motes from `HUB.rng('card')`, taken once and kept.
- **On a change:**
  - a newly ready seat starts its cheer;
  - my own ready plays `sfx('confirm')`, and another's `sfx('select', { vol: .5 })`;
  - my ask toggling plays `select` or `cancel`.

  `sfx` draws on the audio's own stream, never `Math.random` (engine l. 10958-10960, 11058).

**`HUB.on('start')` and `HUB.on('end')`** (graft 9: a round voided during the card ends without a start) do the
following once:
- put back `UI.hideHud` if it was saved;
- note `shown.start`;
- clear the seats and the press.

**`BUS.on('draw', e => { if (hubCardUp()) { hubCardDraw(e.r); HUB_K.shown.frames++; } })`.**
- BUS `draw` is emitted inside `worldDraw` (`90-scenes.js:114`).
- With the HUD hidden, the card's overlay is the last one drawn, but for the developer overlay (`devDraw`, l. 116).
  Panels and talk are closed.
- A level-scoped listener that runs after it returns while the HUD is hidden (`MKB_rushHud`,
  `47-mechanics-b.js:515`).

**Taps.**
- `canvas.addEventListener('pointerdown', hubCardPress)`, and `pointermove`, `pointerup` and `pointercancel` to
  `hubCardLift`. They are passive and never call `preventDefault`, so the engine's own pinch tracking is untouched.
- Direct DOM is needed because E.Hub's lock consumes `pressed('click')`, so `hot()` and `button()`
  (`60-ui-core.js:81, 188`) cannot fire during the card.
- Points map with `UI_hud(e.clientX, e.clientY)` (`60-ui-core.js:73`).

### 3.4 Answers: one path per press

| Input | Who answers |
| --- | --- |
| Enter, NumpadEnter, Cross (Pad0): Ready | E.Hub's tick |
| Triangle (Pad3), T (`moreKeys: ['KeyT']`; 52in1's own example card uses T, `hub-lib/examples/parallel.html:675`): More | E.Hub's tick |
| A tap or a left click on READY or MORE TIME | K: `HUB.answer(…)` |

Keys and pads have one path, and taps the other, so no press sends `more` twice. Taps get no edge cases from the
keys. T is Emberdeep's `portal` key (`00-core.js:41`). On the card it is consumed by the lock, and in a round
`hubLevel` suppresses the portal anyway.

**A tap counts only when all of these hold** (the rule of `UI_tapped`, `60-ui-core.js:79`):
- its `pointerdown` came while `hubCardUp()` was true. A press made before the first card belongs to the hub's
  results;
- the same `pointerId` lifted on the same button;
- it never went 12 CSS px from where it landed.

READY when already ready does nothing. MORE TIME after READY sends `more`, which un-readies, as the protocol has it.
`HUB_K.taps` counts the answers sent this way.

### 3.5 What it draws

`hubCardDraw(r)` is
`r.overlay(g => { const f = HUD_in(g, r); try { hubCardFrame(g, f.W, f.H); } finally { HUD_out(g); } })`, the HUD's
frame, clear of notches (`60-ui-core.js:291-298`). `hubCardFrame(g, W, H)` does three things:
- steps the bodies by `clamp(wall dt, 0, .1)`;
- lays the card out and paints it;
- keeps `HUB_K.buttons` in screen UI pixels (the frame's plus `UI.frame.l/t`).

Tests call it directly.

**The world.** Depth 1 (or the moment's set-up) stays behind the card, gated, and dimmed with
`px.blend(g, .62, 'normal', …'#05040a')`. Over it go ember motes from `HUB_K.motes`, moved by wall time.

**The title.** `E.font.title(g, 'EMBERDEEP' /* not words */, …)` in the title's colours `['#fff6c8', '#ffd36a',
'#ff8a3a', '#b83a1a']` (`90-scenes.js:279`):
- scale 4 when H ≥ 300, 3 when H ≥ 200, else 2;
- under it, the round's kind: `lineup.mode.*`.

**The line-up** has one slot per `HUB.players` entry, in seat order. Each hero is drawn as the bag's paper doll is
(`42-inventory.js:520-537`):
- a `new E.View('portrait', 'Card' /* not words */, 0, 16, sc, 1)`, with
  `sc = clamp((slotH − 26) / (characterOf(h).dollHeight || 31), 1, 3)`;
- the body drawn into its own canvas (`E.mkCanvas`), then the outline pass (four offsets, `source-in`), filled with
  **the seat's colour** where the doll uses `#0c0818`;
- standing on a rune ellipse in that colour, with an additive glow;
- the name above it: the hub's, drawn as text and fitted with `UI_fit`. An empty name is `'P' + (id + 1)`, and a
  colour is checked with D's pattern;
- a ▼ and `lineup.you` over my own hero (`p.id === HUB.me`);
- under it, `lineup.state.ready` in green, or `…`;
- a seat that left drawn at 35% grey, with `lineup.state.left`.

**The bodies.** `hubCardBody(p)` builds `charRig(stand, heroLook(h), { colors: Object.assign({},
heroLook(h).colors), seed })` (`18-characters.js:68-71`, `20-hero.js:35`).
- `h = hubCardHero(p)`: J's hero for that seat where J keeps one, else `ED.hero`. In parallel, ghost and moments,
  every copy plays the same hero, built under `hubSeeded` (C-2) or the moment's set-up (F). So `ED.hero` is every
  seat's kit.
- `stand` is D's stand-in with `character: h.character, gear: h.gear`.
- **Construction is seeded.** It runs with `Math.random = HUB.rng('card:body:' + p.id)` and puts the old one back in
  `finally`. DanRig draws `Math.random` in its constructor (`22-char-dan.js:34`). A Humanoid takes its own stream from
  `over.seed` (engine l. 4766), and its updates draw only on that stream (l. 4881).
- After each update, `settleCape(rig, dt, .35)` runs, as the doll does (`42-inventory.js:510`).

**Poses.** `hubCardPose(seat, t)` uses `u = t + 2.3 · i`, with no randomness.

| When | Pose |
| --- | --- |
| waiting, `u % 12` in [2, 4.5) | a glance, `lookAt: { yaw: .9 · sin(…), pitch: 0 }` |
| waiting, in [6, 7.4) | `stretch: 1` |
| waiting, in [9, 12) | `pose: 'hips', tap: true` |
| on readying | `pose: 'cheer', expr: 'shout'` for 1.2 s, then `stance: 'ready'` |
| my copy, while I ask | `sit: true` |
| while starting | everyone `stance: 'ready'` |
| a seat that left | `pose: 'kneel'` |

The engine's Humanoid has all of these (engine l. 4833-4871; the move poses through `_movePose`). They face
`π/2 + .35 · (i − (n − 1)/2)`, turned toward the middle. π/2 is the front: the doll's own facing,
`42-inventory.js:474`.

**How to win.** `hubCardGoal()`:
- parallel and ghost: `lineup.goal.descent`;
- moments (graft 12): `lineup.goal.moments`, and under it `lineup.goal.first` with `{goal}` filled by F's
  `moment.<id>.goal`;
- shared world: J's goal line for `HUB.play` where J made one, else `lineup.goal.co_op` or `lineup.goal.versus`.

It is wrapped with `E.font.wrap` and set in capitals (`CAPS`).

**This player's controls.** `legendLines({ round: true, touch })` (§3.7), for the device in use (`ctlDevice()`,
`61-controls.js:92`). `touch` is the touch layer's own rule:
`CONTROL.touch === 'on' || (CONTROL.touch === 'auto' && matchMedia('(any-pointer: coarse)').matches)`. It has to be
passed in, because the layer itself is hidden during the card, and the legend reads `TOUCH.el`
(`90-scenes.js:193`).

**The time left.**
- Normally: `left − (now − at) · 1000`, shown as `lineup.starts_in` with whole seconds in `{count}`, over a bar
  draining against the largest `left` seen.
- While paused: `lineup.paused` instead.
- While starting: `lineup.starting` instead.
- Under it: `lineup.asking` with `{count}`, or `lineup.asked` when it was me.

**Buttons.**
- `[READY  Enter|✕]` and `[MORE TIME  T|△]`. The key names come from `codeLabel('Enter' | 'KeyT' | 'Pad0' |
  'Pad3')` (`61-controls.js:161`) for the device, isolated with `ISO` (`00-core.js:165`). On touch the button shows
  the word alone.
- Drawn with `E.ui.box` in `button()`'s colours (`60-ui-core.js:188-192`), lit under the mouse. At least `UI_finger()`
  tall (l. 107).
- `lineup.button.readied` (dimmed) once I am ready, and `lineup.button.take_back` while I ask.

**Layout.**
- Landscape: bands from top to bottom.
- Upright (`UI_tall()`, `60-ui-core.js:85`): a 2×2 grid of seats for three or four, and the buttons side by side at
  the bottom.
- When it does not fit, in this order:
  1. drop the kind line;
  2. step the logo down;
  3. keep one legend row;
  4. shrink the heroes down to `sc` 1.

### 3.6 What it must not do, and what holds it

- **No `Math.random` and no particles.**
  - The motes and the bodies take their numbers from `HUB.rng`. The card never calls `P.*`.
  - The world behind it is C-2's. Its draws on `Math.random` during the wait were already there under the hub's card,
    and `hubSeeded` makes them harmless (D157).
  - The test traps both (§3.9 g).
- **No change to the round.**
  - The world stays gated (C-2), and E.Hub consumes the presses (C-1).
  - The wheel and the pinch are held while the card is up. Both bypass the lock, and both would save `OPT.zoom`
    (`90-scenes.js:547, 552, 561, 564`).
  - The bodies belong to no `ED` list.
  - Nothing is written to storage.
- **Nothing on a server copy.** `hubCardUp()` is false there, and E.Hub refuses its answers (§2.2).

### 3.7 Shared-file edits, exactly

These are guards, each a line where no registry or BUS event would do. They are added to DESIGN.md's "The guards"
(Sessions (52in1)).

1. **`00-core.js:60`**: `E.Hub.join({ game, card: true, moreKeys: ['KeyT'], score: …, final: …, state: …, local:
   hubLocal() })`. This makes the hello say `card: true` and turns on the harness's check. **It lands in the same
   version as the drawing:** with `card: true` and no card, the hub's card would step aside at `ready()` and leave
   nothing.
2. **`61-controls.js:640-644`**, `syncTouchControls`'s `show`, becomes
   `!UI.top()?.dom && !hubCardUp() && (…)`. E's `?noui` puts `!UI_bare() &&` into the same expression
   (design-EF §4). `show` is the first entry of the `key` array (l. 646), so the layer is rebuilt as the card comes
   and goes. `updateUI` calls it on every gated step (`60-ui-core.js:112`, from `hubGate`).
3. **`90-scenes.js:190`**: `function legendLines(o = {})`.
   - `o.round` leaves out `title.legend.portal` and `title.legend.menu`, and the touch line's `pause` and `portal`
     buttons, as `61-controls.js:706` does in a round.
   - `o.touch` (a boolean) takes the place of `TOUCH.el` in the touch test (l. 193).
   - Called with no argument, it does exactly what it did. `legendRows` (l. 204) is unchanged.
4. **`90-scenes.js:552`**: `if (UI.modal || hubCardUp()) { PINCH.k = 1; return; }`.
   **`90-scenes.js:564`**: `|| hubCardUp()` in the wheel's early return.
5. **`98-hub.js:23-27`** (and F's `?moment=` branch): the two local keys of §3.1:
   `const card = (qs.get('hubtest') || '').split(',').includes('card') ? 30 : 0`, and
   `players = clamp(+qs.get('hubplayers') | 0, 1, 4)`.
6. **`99-start.js:42`**, the `hub:` entry of `window.__ed` (l. 41-42), gains `card: hubCardState, cardFrame:
   hubCardFrame`. `hubCardState()` returns:

   ```
   { up, shown, taps, mode, play, server: HUB.server, left, paused, starting, asking, asked, ready,
     seats: [{ id, name, color, me, ready, left, pose }],
     buttons: [{ answer, x, y, w, h, cx, cy }] }
   ```

   `cx` and `cy` are the button's centre in client CSS px. They are the inverse of `UI_hud` (`clientToScreen`, engine
   l. 759-763, minus `ix`, which cancels):
   `cx = rect.left + ((x + w/2) · S + OX − round(fx · S)) / dpr`, and the same for y with `OY`, `fy`.

### 3.8 Words: `98-hub-card.lines.json`, area `lineup`

The `card` area belongs to `60-ui-core` (DESIGN.md, Words: `60-ui-core` hud, ui, pause, death, waystone, card; for
example `card.new`). So K takes `lineup` and adds `98-hub-card lineup` to that list.

| Id | English | Max |
| --- | --- | --- |
| `lineup.mode.parallel`, `.ghost`, `.moments`, `.co_op`, `.versus` | Race · Ghost race · Moments · Co-op · Versus | 16 |
| `lineup.goal.descent` | Descend five depths and slay the Cinder King | 60 |
| `lineup.goal.moments` | the head's `hub:session-goal-moments` (F), word for word | 60 |
| `lineup.goal.first` | First: {goal} | 72 |
| `lineup.goal.co_op`, `.versus` | the head's `hub:session-goal-co-op` / `-versus` (J), word for word; only if J made no lines of its own | 60 |
| `lineup.you` | You | 8 |
| `lineup.state.ready`, `.left` | Ready · Left | 12 |
| `lineup.button.ready`, `.readied`, `.more`, `.take_back` | Ready · You're ready · More time · Take it back | 14 |
| `lineup.starts_in` | one: Starts in {count} second / other: Starts in {count} seconds | 28 |
| `lineup.starting` | Starting | 16 |
| `lineup.paused` | Paused: most players asked for more time | 48 |
| `lineup.asking` | one: {count} player asked for more time / other: {count} players asked for more time | 40 |
| `lineup.asked` | You asked for more time | 32 |

- Every line gets a note on where it shows. `lineup.state.left` is "a seat whose player left the round".
  `lineup.goal.first`'s `{goal}` is the first moment's goal line.
- `ed-hub-test` holds each `lineup.goal.*` English line equal to its head tag. Today `hub:session-goal` is
  `src/emberdeep.template.html:22`. So the card and the wall never drift.
- `node tools/ed-words.mjs --ids` must pass.

### 3.9 Tests, screenshots and the filmstrip

**`tools/ed-hub-test.mjs` §9, "the card"** (through hub-host).

The pads are stubbed: `navigator.getGamepads` returns `window.__pads`, as E's attract test does. The answers are
read from each cell's `answers` (what the hub took) and its `posts` of `type: 'answer'` (what the game sent).

- **(a)** After ready, before any `host.card`: `up` is false, and an Enter pressed and released posts no answer.
- **(b)** `host.cardAll({ left: 10000, paused: false, starting: false, ready: [], asking: 0, asked: false })`. Within
  300 ms on each copy:
  - `up` is true and `UI.hideHud` is true;
  - with `CONTROL.touch = 'on'` set before, `TOUCH.el` is null.
- **(c)** In the hub's answers:
  - Enter gives `ready`;
  - KeyT gives one `more`, and KeyT again a second;
  - pad button 0 gives `ready`, and pad button 3 `more`;
  - each press gives one post only.
- **(d)** Taps (`pointerType: 'touch'`) at `buttons[].cx/cy`:
  - READY gives `ready`, and MORE TIME gives `more`;
  - a 20 px drag gives nothing;
  - a press made before the first card and lifted after it gives nothing;
  - a mouse click on READY gives `ready`.
- **(e)** Each state shows as sent:
  - `ready [0, 1]` marks both seats;
  - `paused: true, left: null` shows the paused line;
  - `starting: true, left: null` shows the starting line;
  - `asking: 2, asked: true` shows Take it back and `lineup.asked`.
- **(f)** Nothing pressed on the card changes the round: every key above, the wheel, and a pinch (two synthetic
  `PointerEvent` touches, ids 11 and 12, spread over 10 steps). The following all stay as they were:
  - the hero's position;
  - `game.zoom`, `OPT`, and `localStorage` byte for byte;
  - the depth's fingerprint (`hubFingerprint`, both copies equal).
- **(g)** In one frame:
  1. `Math.random` and `P.add` are replaced by functions that throw;
  2. `__ed.hub.cardFrame(E.ctx2d(E.mkCanvas(320, 180)), 320, 180)` runs 120 times, the first card's bodies included,
     and throws nothing;
  3. both are put back.
- **(h)** `host.release()`. At `start`:
  - `up` is false, and `hideHud` is back as it was;
  - the depth's card shows in the 3-2-1;
  - C-2's check 3 still holds.
- **(h′)** A round voided during the card (`host.leave` of every other copy, then the round's end): `hideHud` is put
  back (graft 9).
- **(i)** Moments (`&mode=moments`): moment 1 shows the card. Moment 2's frames get no `host.card`, as the harness
  sends none after release, and `up` stays false through the cue and the 3-2-1.
- **(j)** `&mode=shared-world&scenario=server`. On the server frame, `host.card` gives:
  - nothing drawn (`shown.frames` 0);
  - Enter sends nothing;
  - `hideHud` untouched.
- **(k)** The local round (`?hubtest=round,card&hubplayers=3&seed=1`, served directly):
  - the stand-ins ready at 3 s and 5 s;
  - after the starting card, `start` comes, and the depth's song with it.
- **(l)** No `[AIHub]` line and no page error.

**`tools/hub-test.mjs`.**

- **The frames' read** (l. 132, graft 1) gains this field, safe on the fixture, which has no `__ed`:

  ```js
  card: window.__ed && __ed.hub && __ed.hub.card ? (({ shown, server }) => ({ shown, server }))(__ed.hub.card()) : null
  ```

  Written as `__ed.hub.card ? …`, it throws a ReferenceError there, and the `.catch(() => null)` then drops the
  frame's whole record. "E.Hub refused no send on any copy" would then fail on every fixture run.
- **A new check, outside moments, for pages whose frames carry `card`:** "every player's copy drew its own card once
  its first card event came (`shown.cards > 0` and `shown.frames > 0`), the server's none (`shown.frames === 0`)".
  Moments are left out because the frames read at the end are the last moment's.
- **What K must pass** is the harness's own "its own card: Enter answers Ready": in every non-moments mode, at every
  count, on the poor network, with the host leaving, and with the server.
- **Watch the 4-player runs.** The ticks must see the 120 ms Enter (§1, risk 1).

**B5's `tools/ed-lang-test.mjs`** gains a last screen, `card`:
- It navigates the same page to `?lang=<the page's lang>&hubtest=round,card&hubplayers=4&seed=1`, where
  `page.addInitScript` puts `__LT` back.
- It waits for `#e3-boot` to go and for `__ed.hub.card().up`, then steps until seat 1 is ready.
- The seats' names are exempt from the en-XA check. They are the hub's, drawn as text, not lines.

It is checked for en-XA brackets, zh-XC rows and missing glyphs, and ar-XB direction, at all three sizes. If B5 is
still not on main when K-2 is ready, see §5.

**Screenshots, read** (`node tools/ed-hub-test.mjs --card-shots`) are written to
`check-output/ed-hub/card/<n>p-<shape>-<lang>.png`, from the local round:
- n = 1 to 4, at 960×600, 640×360, 390×844 (dpr 3, touch), 844×390 (dpr 3, touch) and 1600×900, in `en`;
- `en-XA`, `zh-XC` and `ar-XB` at 960×600 and 390×844, at 4 players;
- hub-host's 2-player and 4-player grids, with its names ("Green Heron", `hub-host.html:24`).

**The filmstrip, read:**

```
node tools/filmstrip.mjs "examples/emberdeep.html?hubtest=round,card&hubplayers=4&seed=1" --seed 1 --steps "wait:2500 rec:24:6"
```

It must show the lively idles, then seat 1 cheering and taking the ready stance. Set the wait so the strip spans 2 s to
5 s after the first card. Under `--seed` the local card is on E.Hub's clock (§2.1), so the frames are the same every
run.

**Decisions to log (K).**
1. The card is drawn over the gated depth, from the first `card` event until `start` (or the end), with the HUD and the
   touch buttons hidden. "First moment only" follows from that.
2. More time is T, answered by E.Hub along with Enter, Cross and Triangle. Taps are the game's. One path per press.
3. The local round's card runs on E.Hub's clock, and the test flags `?hubtest=card` and `?hubplayers=N` extend D158.
4. The wheel and the pinch are held during the card.
5. A server copy answers nothing (E.Hub).

---

## 4. L: the package

### 4.1 Every rule, and who checks it

| Rule (catalogue) | Where it is checked |
| --- | --- |
| Layout: `games/FILE.html` and `covers/SLUG/0-2.jpg`, nothing else (l. 50-80) | the checker, offline. `checkTarget` warns on anything else, and on a cover folder with no game (`catalogue-check.mjs:1189-1221`) |
| FILE is letters, digits and hyphens; a trailing version makes a new build | the checker, offline. `^[A-Za-z0-9][A-Za-z0-9.-]*$` (l. 1120) lets `-vX.Y.Z`'s dots pass. `parseVersion` (l. 168-177) reads `emberdeep-v0.160.0` as `emberdeep`, version 0.160.0. The wall's own `my-3d2dge-v0.140.0.html` is named this way |
| SLUG unique in the package | the checker, offline (l. 1210-1213) |
| Slug and name against the wall | the checker, **online only** (`libraryProblems`, l. 1263-1296; `--offline` skips it) |
| One file at most 25 MiB | the checker (l. 1145). Emberdeep with 79 translations: catalogue-test (D154) |
| The head: tags, order, lengths, session tags, lines block | the checker, `checkPage` (l. 665-). Part A's suite holds them |
| Covers: 1920×1440, baseline, quality 90 exactly; three different; ≥ 54,000 B or a warning "very little in it" | the checker, `stripProblems` (l. 1058-1086; `STRIP` l. 61, `big` l. 63, `jpegInfo` l. 999) |
| Covers' content: not loading, blank, error or debug; English; outside a session; nothing over them that isn't the game's (catalogue l. 296-320) | L's own checks (§4.3), and reading them |
| Fills the window at 1600, 2100 and 1200 × 900; the three test languages; no console error (catalogue l. 524-546) | `--check`'s browser block (§4.5) |
| The harness, for `hub:session` 1 | `hub-test.mjs` on the package's Emberdeep (§4.5) |

### 4.2 `tools/package.mjs`

```
node tools/package.mjs [--out <dir>] [--test | --check [--library <games.json>]] [--no-covers] [--force]
```

`--out` defaults to `examples/PACKAGE`.

1. **Out.** The output must be `examples/PACKAGE` or a path under `check-output/`. Anything else is refused, before
   anything is deleted (graft 4).
2. **The build is current.** Each page's engine version (`const E = { version: '…'`, the pattern of
   `tools/version.mjs:21`) must be `package.json`'s. Otherwise it stops with "run node tools/build.mjs".
3. **A clean tree, for a package to hand in** (not `--test`; graft 3). `git status --porcelain -- engine src tools
   vendor package.json examples/emberdeep.html index.html` must be empty. That proves the built pages are the
   committed ones, from committed sources, so an old build of the same version cannot be packaged.
   - `--force` packages anyway and stamps `<commit7>-dirty`.
   - **`--test` never refuses** and stamps `-dirty` when the tree is dirty, so `npm run test:changed` can run before a
     commit.
4. **Start clean.** `rmSync(out, { recursive: true, force: true })`, after step 1's guard.
5. **The games.**
   - `games/emberdeep-v${v}.html`: `examples/emberdeep.html`, stamped, then
     `<meta name="my3d2dge:standalone" content="1">\n` put before the first `</head>`. That is A5's flag (D148), read by
     `57-quarter.js:355`, in the same place `quarter-test.mjs:410-415` puts it. The checker reads no non-`hub:` meta.
     The client stays the first script: it is at byte 72 today, and the head ends at 567,127 B.
   - `games/my-3d2dge-v${v}.html`: `index.html`, stamped. Its 7 placeholders sit in `text/plain` parts, which a text
     replace reaches. `tools/stamp.mjs` already stamps it.
6. **The stamp.** `tools/stamp.mjs` exports `stampOf({ commit, date })` and `stampText(s, stamp)`. Its command runs
   only when it is the script run (`process.argv[1]`), so `npm run stamp` is unchanged. **The date is the commit's**
   (`git show -s --format=%cs HEAD`), so a package of one commit is the same bytes on any day.
7. **The covers** (§4.3), unless `--no-covers`.
8. **The checks.**
   - `--test`: `node tools/catalogue-test.mjs --package <out>`, offline (§4.6), and the covers' own checks.
   - `--check`: everything in §4.5.
9. **The report.** Each file's size, slug and version, then every ✗, ! and · against the accepted list. The checker's
   own list is printed as 52in1 prints it (`node vendor/hub/catalogue-check.mjs <out>`, which re-runs itself with
   `--experimental-vm-modules`, l. 1352-1358), ready to paste into the plan.

### 4.3 The covers

**The probe** (`hijkl/jpeg-probe.mjs`, re-run by the reviewer).
- **The setup.** A 480×360 canvas stretched to a 960×720 viewport at `deviceScaleFactor` 2, painted in 4-canvas-pixel
  blocks (16 device px) of a hue gradient with seeded random saturation and lightness, then
  `screenshot({ type: 'jpeg', quality: 90 })`.
- **What passed.** The checker's `jpegInfo` reads 1920×1440, baseline, quality 90, and `exact: true` for all three.
- **What warned.** At about 46.5 KB, `stripProblems` warned "very little in it". Flat-coloured pixel blocks compress
  well. Emberdeep is pixel art at 6× here: S = 6 at 1920×1440 (`BASE`, `00-core.js:29`, engine l. 710-711). Its depths
  are dark (`bg #05040a`, ambient .14). **So the 54,000 B floor is a real risk**, and the suite fails on that warning
  (risk 3).

**How the covers are taken.**
- A static server rooted at `<out>`, so each page loads from `games/…` as it will on 52in1.
- A fresh context: 960×720 at `deviceScaleFactor` 2, `locale: 'en-US'`, no storage.
- **The repeatable clock** comes from `tools/clock-lib.mjs`'s `repeatable([seed, hz])`: filmstrip's (l. 43-58) with
  `navigator.getGamepads` returning `window.__pads` (empty), as E's attract test has it.
  - **One copy (graft 13):** in L-1, `filmstrip.mjs` and `ed-attract-test.mjs` import it, and both their copies go.
    filmstrip's behaviour is unchanged, because `__pads` stays empty, and the determinism suite proves it.
  - Seed 1, so two runs give the same frames.
- **Each shot:**
  1. ticks `__film.tick()` until `#e3-boot` is gone and the shot's condition holds;
  2. asserts that `game.booted` has settled, there is no `game.bootError`, and no console error or page error;
  3. takes `page.screenshot({ type: 'jpeg', quality: 90 })`.

| Game | Frame | Address | When |
| --- | --- | --- | --- |
| emberdeep | 0 | `?lang=en` | `__ed.ED.mode === 'title'`, then 216 frames (3.6 s), before E's 10 s attract idle. Emberdeep's own title: EVERY PAGE shows only on the play file's home (`90-scenes.js:145-148`) |
| emberdeep | 1 | `?lang=en&noui=1#scene/molten-throne` | `__ed.ED.staged.id` is the clip, and `ED.staged.t ≥ __ed.REG.scene[id].shot` (14: part-e `91-reel.js:123`) |
| emberdeep | 2 | `?lang=en&noui=1#scene/proving-grounds` | its `shot` (16: part-e l. 128) |
| my-3d2dge | 0 | `?lang=en` | the title, 3.6 s in, with EVERY PAGE and TO CHECK: the play file's face, unlike Emberdeep's |
| my-3d2dge | 1 | `?lang=en&noui=1#scene/lantern-quarter` | its `shot` (8: part-e l. 107): the Lantern Quarter, the play file's own place |
| my-3d2dge | 2 | `?lang=en&noui=1#scene/codex` | its `shot` (12: part-e l. 140): depth 9 and the Codex, a scene Emberdeep's strip does not use |

Both plays of each strip are staged scenes with `?noui`, which is what L2 asks. That replaces Design 1's `#museum`
(graft 11).

- Each play-file shot asserts `__ed.ED.staged.id`, which proves the play file passes `#scene/` through to its home
  (E's deep link, part-e `99-start.js:15`).
- The ids and `shot`s are read from `REG.scene` at run time. If E renamed a clip, take E's landed names.

**The covers' own checks:**
- the checker's `jpegInfo` and `stripProblems` (imported), where **any** problem fails, the size warning included;
- each frame decoded in the page (an `<img>` drawn to a 64×48 canvas) to luminance: a standard deviation over 12, and
  every pair of frames differing by a mean of more than 6 levels.

Then every frame is read before the hand-in.

### 4.4 Out of git, the doctrine check, the build, searches and the map

- **Git.** `.gitignore` gains `examples/PACKAGE/`. The suite writes `check-output/package/`, which is already ignored.
- **The doctrine check** searches `git ls-files` plus `--others --exclude-standard` for binaries
  (`doctrine-check.mjs:54-60`), so ignored files never enter it.
- **The build** deletes only `dist/handoff` (`build.mjs:511`) and never walks into `examples/PACKAGE`. Don't edit
  `tools/build.mjs` to say so: it is in `EVERYTHING` (`test-run.mjs:92`), and editing it would run every suite. Say it
  in `package.mjs`'s header.
- **Searches.** `.ignore` already leaves out `/examples/`. `stamp.mjs` lists `examples/` without recursing (l. 21-24).
  `modules-test.mjs:30` skips `examples`.
- **`test-run.mjs`.** `IGNORE` already has `examples/` (l. 104).
- **The map check.** It fails on a path under `examples/` that does not exist (`map-check.mjs:9`), and a fresh clone
  has no package. So the three map files say it in words: "the package for 52in1, which `node tools/package.mjs` writes
  into `examples/` (git-ignored)".

### 4.5 `--check`: every L3 check on the package

1. **The pin is current.**
   - Run `node tools/vendor-hub.mjs`. It fetches 52in1's live files and is refused where one differs from its pin.
   - If it is refused, the standards have moved: re-pin (`--update`) in a version of its own, read what changed, and
     start again. The catalogue asks for the live checker (l. 529-532).
2. **The checker, against the wall:** `node tools/catalogue-test.mjs --package <out> --online` (or
   `--library <games.json>`).
   - There may be no ✗, and every ! and · must be in the accepted list (§4.6).
   - A · "emberdeep is on the wall as …" (l. 1267) is not accepted, so it **fails**. It would make ours a build of
     someone else's game, and goes to the owner as a renaming call.
3. **The harness.**

   ```
   node tools/hub-test.mjs <out>/games/emberdeep-v${v}.html --no-fixture
   ```

   - It covers every mode `hub:multiplayer` names, at hub-check's counts, on the poor network, with the host leaving,
     a shared world with the server, `momentMinimum=5` and `sendMinimum=30`, and E's moment triples.
   - It checks the client as one pristine copy, and runs the page on its own.
   - **The finish runs on this copy** (graft 10). `hub-test`'s `FINISH` today runs only for
     `/examples/emberdeep.html` (l. 35, l. 206-211). L-1 makes it run for every Emberdeep named:
     `/^\/(?:examples\/emberdeep|.+\/games\/emberdeep-v[\d.]+)\.html$/`, with `?hubtest=bot&hubgoal=1` appended to
     that page.
4. **The browser, for both games** (in `package.mjs`, Chromium). Errors are collected from `console` (error) and
   `pageerror`.
   - **Fill (graft 2).** At 1600×900, 2100×900 and 1200×900 (dpr 1), and at 390×844 and 844×390 (dpr 3, touch):
     - the canvas's client rect equals the viewport (±0.5 px);
     - `game.screen.OX <= 0 && OY <= 0`.

     **Not `=== 0`.** Emberdeep takes `W = ceil(pw / S)` (engine l. 710-711), so the picture overfills by a pixel or
     two. At 844×390 and dpr 3, S = 5, W = 507, and OX = floor((2532 − 2535) / 2) = −2 (l. 713).
   - **The three test languages.**
     - Emberdeep: B5's `node tools/ed-lang-test.mjs <out>/games/emberdeep-v${v}.html` (it takes a page).
     - The play file: its title, `#quarter` and `?list` in each of `?lang=en-XA`, `zh-XC` and `ar-XB`. Each checks
       `My3D2dge.lang.code` (API-INDEX l. 402), `document.documentElement.dir === 'rtl'` for ar-XB, and no error, with
       a screenshot to `check-output/package/lang/` to read.

     The play file's word-by-word en-XA checks are quarter-test's, on the same bytes but the stamp.
5. **The attract test:** `node tools/ed-attract-test.mjs --page <out>/games/emberdeep-v${v}.html`. `--page` is one
   line in E's tool, `FILE = resolve(opt('page') || 'examples/emberdeep.html')` (part-e l. 31).
6. **Size.**
   - the checker's 25 MiB a file;
   - catalogue-test's Emberdeep with 79 translations within 25 MiB;
   - the play file within `LIMITS.file` (15,204,352 B, `tools/play.mjs`), with its head within 120,000 B.

### 4.6 The suite, the script and the docs

**`catalogue-test.mjs --package <dir> [--online | --library f]`.**
- It runs the checker once on the folder (`--json`, `--offline` unless told otherwise), then holds each game of the
  report to its `PAGES` entry by slug (`emberdeep` and `my-3d2dge`), **without** the package-only exemption (l. 73).
  So the covers count.
- **`ACCEPTED` gains the online notes:**
  - Emberdeep's namesake warning, "the wall already shows a game called "Emberdeep" (…): this one would show as
    "Emberdeep (Opus 5.5 xhigh)"" (A7, D146; `catalogue-check.mjs:1272`);
  - the play file's · note, "my-3d2dge is on the wall as my-3D2dge: this is its build X.Y.Z" (l. 1267).
- **The dialog note's pattern is fixed** (l. 39) to `/^(?:games\/)?[\w.-]+\.html:(\d+) shows a browser dialog/`. In a
  package the note names `games/my-3d2dge-v….html`, because `gamesIn` gives each game `rel: games/NAME`
  (`catalogue-check.mjs:1181`), and today's `^[\w.-]+` does not match that.
- **Package mode also checks** that:
  - the standalone meta is in Emberdeep's copy only (l. 94's check inverted for it);
  - both copies are stamped (no `dev-build`).

**SUITES** (`tools/test-run.mjs`):

```js
['package', 'node tools/package.mjs --out check-output/package --test', ['tools/package.mjs', 'tools/stamp.mjs', 'tools/clock-lib.mjs', 'tools/catalogue-test.mjs', 'vendor/hub/', 'src/emberdeep/91-reel.js', 'src/emberdeep/90-scenes.js', 'src/emberdeep/99-start.js', 'src/emberdeep.template.html', 'src/labs.template.html', 'tools/play.mjs']],   // (Chromium: the covers; about two minutes)
```

- `tools/clock-lib.mjs` joins the `contract` and `determinism` rows, which list `tools/filmstrip.mjs` (l. 35, 66), and
  E's `ed-attract` row.
- `tools/hub-test.mjs` is already in the `hub` row.

**No npm script.** A new script in `package.json` would make `test:changed` run every suite (`package.json` is in
`EVERYTHING`, `test-run.mjs:92`). The command is
`node tools/build.mjs && node tools/package.mjs --check`.

**Docs.**
- AGENTS.md:
  - a "Find it fast" row: "the package for 52in1, and its checks: `node tools/package.mjs` (`--test`, `--check`)";
  - a sentence in "What is what", in words (§4.4).
- `package.mjs`'s header says what it writes, why `examples/PACKAGE` is ignored, and that the build never cleans it.

**Decisions to log (L).**
1. The covers: six shots, and why (the play file's are staged scenes too).
2. Covers on the repeatable clock, from the one `clock-lib`, with the commit's date in the stamp.
3. The suite's package lives in `check-output`, and `--test` stamps `-dirty`.
4. The online notes accepted, and the slug's · made a failure.
5. No npm script.

---

## 5. Order of work

Every version follows CLAUDE.md's flow:
1. `git fetch origin main`, rebase, and read what landed;
2. `node tools/version.mjs X.Y.Z` and the changelog lines;
3. `npm run test:changed`;
4. push and squash merge `vX.Y.Z: …`;
5. the full `npm test` in the background.

Decision numbers are settled at the rebase. D159 is the last today, and D to J take theirs first.

**Order of the parts:** B5 (v0.147.1, committed on `claude/52in1-part-b5`), then D, E, F, G, H, I, J, then K-1, K-2,
L-1 and L-2. K-1 touches only `hub.js`'s local client, `answer()` and the fixtures, so it may land earlier if a slot
opens.

| Version | What | Run while working | Done when |
| --- | --- | --- | --- |
| K-1, minor (Engine, Tools) | §2 | `node tools/contract-test.mjs`, `node tools/hub-sim.mjs`, `node tools/hub-test.mjs --quick` | `test:changed` passes. A change to `engine/modules/hub.js` runs contract, agent, modules, catalogue, hub-sim, hub and ed-hub, not every suite: modules are in `NOT_EVERYTHING` (`test-run.mjs:92`), and no kit carries `hub`. The fixture's card passes 52in1's "its own card: Enter answers Ready" |
| K-2, minor (Emberdeep, Tools, Docs) | §3; DESIGN.md (Words: `98-hub-card lineup`; Sessions (52in1): the card, its guards, `?hubtest=card` and `?hubplayers`) | `node tools/ed-syntax.mjs --all`, `node tools/ed-words.mjs --ids`, `node tools/ed-hub-test.mjs`, `node tools/ed-hub-test.mjs --card-shots`, `node tools/ed-lang-test.mjs --screens card` | `test:changed` passes. The full `node tools/hub-test.mjs --no-fixture` passes in every mode of the head with the card check. The screenshots and the filmstrip have been read |
| L-1, minor (Tools, Docs) | §4.2-4.6 | `node tools/package.mjs --out check-output/package --test` | the `package` suite passes, and one `--check` run on the branch (its package in `check-output/`) |
| L-2, patch (Docs) | After the merge, `node tools/build.mjs && node tools/package.mjs --check` on main, stamped with main's commit. The notes go in the plan under Part L ("*At Part L:* …"), with the Progress rows and the status "waiting for the owner" | | every check of §4.5 passed on the package that is handed in |

**B5 (graft 8).** `tools/ed-lang-test.mjs` exists only in the part-b5 worktree. K-2 starts from a main that has it.
If B5 is still not on main when the rest of K-2 is done:
- K-2 lands with `--card-shots`' three languages read by eye;
- the `card` screen goes in with B5, or in the first version after it.

**Part M,** the one-line ask. No 15-minute wake-up: the plan keeps publishing for the owner (Part M):

> The package of vX.Y.Z (`<commit>`) waits in my-3d2dge's `examples/PACKAGE` with every check passed: with your word,
> run `pnpm ingest examples/PACKAGE --dry-run` in /home/micha/dev/52in1, then again without
> `--dry-run`.

---

## 6. Risks

1. **The 120 ms Enter under load.** E.Hub sees it as an edge of `held`. A keydown and keyup handled in the same blocked
   stretch of over 120 ms leave no edge.
   - Measure in the 4-player runs.
   - If one is missed: in K-1, E.Hub also counts an answer key's `keydown` (on `window`, capture phase) while its card
     is up.
2. **The `emberdeep` slug** may be taken before ingest. §4.5 makes that a failure on purpose.
3. **Covers under 54,000 B.**
   - Pick brighter or busier shots and seconds: a boss's fire, a wave, lit town.
   - If no reasonable shot reaches the floor, accepting the warning is a call. Log it, with each frame's bytes, and add
     it to `ACCEPTED`. Never add noise to a picture.
4. **The play file's routes.** `#scene/` is asserted per shot, not assumed.
5. **Heads and sizes.**
   - Emberdeep's head is 567,127 B at v0.147.0, and D to J add lines. The hub's scan reads the first 512 KB for its
     tags (`catalogue-check.mjs:687`). The tags sit at the top, and catalogue-test (A7) holds the entry's bytes.
   - The play file is 14.10 MiB of its 14.5 MiB (`LIMITS.file`), and it carries Emberdeep, which D to J grow. If L's
     size check fails, trimming or raising is a call (D125).
6. **E's wall cap and the virtual clock.** The cap's timer is real, but it compares `wallClock()`, which is virtual
   (design-EF §3.4). Watch for a clip that ends before its `shot`.
7. **The gap between `ready()` and the first card.** For up to about 0.4 s (one 250 ms tick plus latency) the gated
   depth shows with its HUD, before the card's event lands. The protocol puts the card "on screen from its first
   `card` event".
   - Read the harness runs' screenshots.
   - If it shows, hide the HUD from `ready()` in a session with `card: true`, the line-up still waiting for its event.
8. **B5's timing** (§5).

---

## 7. What changed from Design 1

**Grafts applied:**

| # | Graft | Where |
| --- | --- | --- |
| 1 | hub-test's frame read, safe without `__ed` | §3.9 |
| 2 | the fill check, `OX <= 0 && OY <= 0` and the canvas rect | §4.5 |
| 3 | `--test` never refuses a dirty tree; a hand-in package refuses unless the sources and built pages are committed | §4.2 |
| 4 | the `rmSync` guard | §4.2 |
| 5 | hub-host's `host.card` only to a copy that `showsCard` | §2.3 |
| 6 | no answer from a server: in `answer()` itself, which covers keys and taps | §2.2 |
| 7 | `card` in F's `?moment=` branch, and the local card stepped on E.Hub's clock | §2.1, §3.7 |
| 8 | K-2 depends on B5 | §5 |
| 9 | `hideHud` put back on `end` | §3.3, test h′ |
| 10 | the finish on the package copy | §4.5 |
| 11 | the play file's covers are staged scenes with `?noui` | §4.3 |
| 12 | the round's moments goal beside the first moment's | §3.5, §3.8 |
| 13 | one clock-lib, the other two copies removed in L-1 | §4.3 |

**Factual errors fixed:**

1. **Paths.** `vendor/hub/README.md` and `vendor/hub/catalogue.md` do not exist. The standards are 52in1's `lib/hub/`.
2. **hub.js lines.** The fallback timer is l. 256-259, not 337-341. `moreKeys`' default is l. 221-222. l. 66 has only
   the two key arrays.
3. **`bridge.card`** has no ready gate. The gate is `showsCard`, which `tickCard` checks.
4. **`tickCard`** runs every 250 ms but posts only on a change, in whole seconds of `left`.
5. **The hub-test snippet** threw a ReferenceError on the fixture (graft 1).
6. **A module change does not run every suite** (`NOT_EVERYTHING`, `test-run.mjs:92`).
7. **Fill.** `OX === 0` fails at 844×390 at dpr 3 (OX = −2) though the picture fills.
8. **The sort.** It is `build.mjs:439-440` (`@inline-parts`), not l. 197, which is kitCodes.
9. **Line references.**
   - `UI_tapped` is `60-ui-core.js:79`;
   - `hubSeeded` is `98-hub.js:31-35`, the hero is built at l. 53, and `hubScene` is l. 58;
   - `STRIP` is `catalogue-check.mjs:61`, and `big` l. 63;
   - the doll is `42-inventory.js:520-537`;
   - the audio's stream is used at engine l. 11058;
   - `parseVersion` is l. 168-177.

   `__ed.hub` is `99-start.js:42` on main, and in the part-b5 and part-d worktrees too. The reviewer's 43 does not
   match the code.
10. **Why later moments get no card.** The bridge keeps `step`. The reason is that the harness's ticker stops at
    release, and the hub plays its cue.
11. **The probe** was 16-device-pixel blocks of a seeded hue gradient, not a flat picture.
12. **`tools/ed-lang-test.mjs`** exists only in part-b5. E's `ed-attract-test.mjs` exists only in part-e, which is
    expected, since E lands first.
13. **The build header line** is dropped: editing `tools/build.mjs` would run every suite.
14. **The npm script** is dropped, because of `package.json`'s place in `EVERYTHING`.
15. **The lively poses** need no part of G for the Wanderer: the Humanoid reads them on main.

---

## 8. Files

**K-1:**
- `engine/modules/hub.js` (`localClient`, `Session.tick`, `answer`, the header);
- `tools/contract-test.mjs` (test 22);
- `tools/fixtures/hub.html` (`&card=1`);
- `tools/fixtures/hub-host.html` (`answers`, `card`, `cardAll`);
- `tools/hub-test.mjs` (the fixture's card runs);
- `CHANGELOG.md`, `docs/DECISIONS.md`, `docs/HANDOFF-52IN1.md` (Progress).

**K-2:**
- `src/emberdeep/98-hub-card.js` and `98-hub-card.lines.json` (new);
- `src/emberdeep/00-core.js` (the join), `61-controls.js` (`show`), `90-scenes.js` (`legendLines`, the pinch, the
  wheel), `98-hub.js` (`hubLocal`, both branches), `99-start.js` (`__ed.hub`);
- `src/emberdeep/DESIGN.md`;
- `tools/ed-hub-test.mjs` (§9, `--card-shots`), `tools/hub-test.mjs` (the card read and check),
  `tools/ed-lang-test.mjs` (the `card` screen);
- `CHANGELOG.md`, `docs/DECISIONS.md`, `docs/HANDOFF-52IN1.md`.

**L-1:**
- `tools/package.mjs` and `tools/clock-lib.mjs` (new);
- `tools/stamp.mjs` (exports), `tools/filmstrip.mjs` and `tools/ed-attract-test.mjs` (import the clock; `--page`),
  `tools/catalogue-test.mjs` (`--package`, the pattern, `ACCEPTED`), `tools/hub-test.mjs` (the finish on any Emberdeep),
  `tools/test-run.mjs` (the row; clock-lib in three rows);
- `.gitignore`, `AGENTS.md`, `CHANGELOG.md`, `docs/DECISIONS.md`, `docs/HANDOFF-52IN1.md`.

**L-2:** `docs/HANDOFF-52IN1.md` (Part L's notes, Progress, status), `CHANGELOG.md`. Also `tools/catalogue-test.mjs`
if the online run finds a note to accept; then it is a Tools and Docs patch.
