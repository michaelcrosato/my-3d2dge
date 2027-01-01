# The controls standard: a DualSense on a TV first

Every game on my-3D2dge (the kits, Emberdeep, a builder's game) plays to this standard. It is the owner's (2026-11-16),
quoted first; the rest of this page says how the engine meets each clause and what a game does for the rest. It is a
standard for the controls and the interface only: a game's rules, levels and scoring stay as they are.
What bringing the kits and Emberdeep to it taught, for an agent doing the same to another game:
`docs/CONTROLS-PLAYBOOK.md` (the process, the cost and the tools), with `docs/CONTROLS-TOUCH.md`, `docs/CONTROLS-PAD.md`
and `docs/CONTROLS-TV.md`.

> **10-Foot Controller-First Philosophy.** Design the game around a PS5 DualSense (or any pad the browser reports in its
> standard mapping) played on a TV at 10 feet. With keyboard and mouse, it's the same game on the same screens, not a
> separate desktop layout, but they should feel native, not like stand-ins for controller buttons. The keyboard uses the
> keys PC players expect for the genre. The mouse aims, looks, and clicks menu items and things in the world (hover moves
> the focus) wherever the genre uses it. On-screen prompts follow the input used last: PlayStation glyphs for the
> controller (with a Settings option to show Xbox glyphs, A B X Y, instead), and keys and mouse buttons for keyboard and
> mouse.
>
> PS5 DualSense enhanced features where they make sense for the game: light bar, gyro, touchpad, analog triggers,
> adaptive triggers, haptics, speaker, and mic. PS5-only features are extras. The game must be fully playable on any
> controller. Features that need permission (like the mic) can only be turned on in the game's settings if the player has
> already allowed them in their 52in1 settings.
>
> Do not use overly dense, web-style data screens.
>
> Tertiary: Touch-only devices. Design the game for touch on a phone, played in both portrait (9:16) and landscape (16:9).
> Redesign the mobile UI from the ground up if needed for the best experience. Touch is an add-on and must not influence
> the way the game is played on gamepad or mouse/keyboard.
> - Allow players to swipe away temporary dialogue, notifications, and menus.
> - Use multitouch support.
> - Use contact/context-sensitive pop-up actions where needed.
> - Use assists to make up for the limits of touch controls: automate common, low-skill actions that are simple to code.
>   For example: Hack-and-slash: auto basic attack, so the player's other hand is free for abilities, Dual-stick shooter:
>   auto-fire at nearby enemies when the aim stick isn't in use, Racing: auto acceleration and gear changes, aim assist
>   when a player is aiming as is relatively close to the intended target. If the automation is complicated to implement
>   it is probably something that shouldn't be automated.

## What the engine gives every game

| Clause | The engine | Where |
|---|---|---|
| Controller first | Actions bound to the standard mapping (`Pad0` ✕ … `Pad15`), the left stick as the d-pad in menus, every menu driven by the pad, the triggers' travel (`input.value(a)`), a rumble on any pad (`input.rumble`, and every `game.hitFx`). `Pad16` (PS) is never pressed into a game: it is the 52in1 hub's, and so is Options while Create is held. `Pad17` is the DualSense's touchpad click. | section 5 INPUT |
| Prompts follow the input used last | `input.lastDevice` and `input.label(action)` (or `{key:action}` in a line; an open E.Dialog builds its pages again for a new device, calling again a line given as a function, `() => E.t(id)`): ✕ ○ □ △ L1 R1 L2 R2 Create Options Touchpad by default; Settings, Controls, Controller, **Button symbols** shows A B X Y LB RB LT RT View Menu instead. Keys and mouse buttons for the keyboard and mouse. The pixel font draws ✕ ○ □ △ in the PlayStation buttons' colours; the Shell draws a controller's buttons as chips. | `Input`, `E.font`, `E.Shell` |
| Native keyboard and mouse | The presets' keys, the player's rebinding, the mouse over a menu entry moves the focus (`E.Menu`, `E.Dialog`'s choices, every Shell screen), a click picks it. | presets, Shell |
| 10 feet | The Shell (pause, settings, controls, the HUD pieces) grows with the window: 14 px text on a laptop, about twice that on a 1,920 px TV. Settings and Controls are short pages behind tabs (L1 R1 or Q E), the focused row's help under the list, the buttons that work the screen along the bottom. | `E.Shell` |
| DualSense extras | The `dualsense` module: light bar, player lights, adaptive triggers, gyro aim, touchpad fingers and swipes, the controller's speaker, the microphone, each a row on the Controls screen's Controller tab. | `engine/modules/dualsense.js` |
| Permissions | The game never asks. Inside 52in1 the hub holds the controller: the module drives it through 52in1's own channel (`window.AIHubSettings`: `hub.dualsense` and `hub.openMicrophone()`), each extra only while 52in1's Settings allow it, and never opens it over WebHID (D107). On a page of its own, WebHID, the controller's speaker and the microphone are found without a prompt (`navigator.hid.getDevices()`, the Permissions API, the frame's Permissions Policy): only what the player already allowed works. Until then the row is locked and says so. | `dualsense` module |
| 52in1's volumes | Inside 52in1 the game's music is also times the hub's Music volume and every other sound (effects, the voice bus) its Sound effects volume, again when they change (`window.AIHubSettings` `music`, `effects` and its `change` event); the game's own Volume, Music and Effects settings still multiply, and the hub applies its master volume itself. | `game.audio` |
| Touch: a thumb's size | By touch (`layoutDevice` 'touch') E.Menu's rows, E.Dialog's choices, the Shell's tabs and sliders are at least 44 CSS px; a menu stays on the screen, the rows that fit below its place shown (at least three) and the rest scrolling under a finger. `input.layoutDevice` is the device in use, held while a press that can still be a tap is down and for the step that reads its tap: nothing grows under a finger, so the first tap after the keys or a pad picks what it pressed on, and the rows grow after it (a layout of the game's own sized by the device reads it too; prompts read `lastDevice`). A finger moved past a tap's reach (12 CSS px: a thumb steering) is no tap though it comes back, as on a phone, and holds nothing; a mouse's click is lifted near where it pressed, wherever it went between, and its press holds until it lifts. A new scene or Shell screen is laid out for the device in use (a thumb resting on the stick as GAME OVER or Settings comes up); a box play goes on under (a radio) keeps clear of the touch buttons as they come back. A pad, keys and a mouse see them as before. | `Input`, `Menu`, `Dialog`, `Shell` |
| Touch: nothing over a button | While touch buttons are on the screen, the Shell's pieces at the bottom (the toast on a narrow screen, the prompt, the tip, the tutorial card, the minimap, the key strip) stand above them, all of them (in two columns, those that come and go too: nothing moves as a fight's BLOCK pops up), or beside them where a short screen on its side has no room above (the screen's and the buttons' call: no toast tips it); and above one another where they meet (the toast over the card and the minimap or beside them, the prompt over the key strip), so a finger on the card's × or the minimap takes it, not the toast. Nothing a finger takes moves as the toast and the prompt come and go: their places are kept while they're away, and a toast of more than a line stands in the way a line's would, the card, the minimap and the key strip where they were (only the prompt and the tip over it give way). The minimap is no taller than the room under the status column. Where the toast, the prompt and the tip won't fit one above another, the toast stands over the tip while it's up; where nothing else keeps the toast and the prompt on the screen (3D SHOOTER's ten buttons upright, a phone 320 high on its side with every piece up; while a toast of several lines is up, a phone 320 wide upright or 640 wide on its side with the minimap), a tutorial card lies under the others, in its place, and the tap that takes the toast away takes nothing under it; where even that leaves no room (a phone 320 high on its side, 3D SHOOTER's ten buttons upright, no card to lie under), the prompt lies under a toast of several lines while it's up, the toast standing in its place too; then the toast is set tight, then stands no taller than its room, its last lines faded under its title: never past the top or on a button (D121). Without touch buttons each piece stands where it always did (a desk's and a TV's as before). | `Shell` |
| Touch: swipe away | `input.swipe()` (a one-finger flick). E.Dialog skips its text and closes (a question goes to its last page), E.Menu cancels on a sideways one, `game.note` goes, the Shell's toast and tutorial card go at a swipe and its screens go back. A flick that begins on the move stick's half is the stick's, but E.Menu and a modal E.Dialog take it too where the game read no steer from the stick (`move()`, `drag()`) from a quarter of a second before it landed: a game over, a result menu. | `Input`, `Dialog`, `Menu`, `Shell` |
| Touch: multitouch | The move stick and every touch button take a finger each; a pinch zooms where the scene allows. A tap is its own finger's (`input.clicked()`): lifted never having wandered 12 CSS px from where it landed, whatever the stick's thumb or another finger does meanwhile; the stick's thumb steering is never one. | `Input` |
| Touch: context actions | `input.touchSet(action, label, show)` pops a button up only where it has something to do (TALK beside someone) and relabels it. In the row layout the others close up round a hidden button, so the buttons that come and go go first in the row (the far end from the corner) and never slide another under a thumb; one a thumb holds while another must stay put (AIM and FIRE) stays shown and is relabelled. | `Input` |
| Touch: assists | `input.assist`: true while the player plays by touch and Settings, Touch, **Touch assists** is on (the default). Every assist is gated on it, so a pad, a keyboard and a mouse play as before. `E.assist.nearest(x, y, targets, range)` and `E.assist.aim(x, y, dx, dy, targets, { cone, range })` for auto-attack and aim assist. | `Input`, `E.assist` |

## What a game does

1. **Keys by genre.** The keys a PC player of the genre reaches for first (the table below), the old ones kept as
   alternates where they don't clash. One action per key in a scene: a key that both attacks and talks is a bug. Never
   Ctrl (or ⌘) beside WASD: the browser closes the tab on Ctrl+W before the page hears it, so crouch is C. Where Ctrl is
   the genre's own (an RTS's Ctrl and a digit for a group), leaving the page asks first while a match runs (on a page of
   its own; D112).
2. **The pad in the PlayStation layout.** ✕ confirms and jumps, ○ goes back (and dodges in action), □ and △ the next
   actions, R2 and L2 the analog pair (throttle and brake, fire and aim), R1 and L1 the shoulder actions, Options pauses,
   the touchpad click (`Pad17`) opens the map where there is one, always with another button as well.
3. **The mouse where the genre has it.** It aims (toward the pointer: `game.mouseGround()`, `input.pointer()`), it looks
   (the 3D cameras' pointer lock), it clicks menu entries and things in the world (`input.clicked()`, `game.mouseGround()`), and its
   hover moves the focus in every list the game draws itself.
4. **Prompts from `label()`.** Every key or button a player reads comes from `input.label(action)` or a `{key:action}`
   line. No `PRESS ENTER`, no `Z`, no `A BUTTON` written into a line.
5. **Readable at ten feet.** No dense, web-style screens: short lists, one thing a row, the details of the focused one
   beside or below it; big type for what matters (`E.Menu`'s `scale`, the Shell's TV size). On a TV the words a player
   reads are in the normal font: a line too long is worded shorter or loses its last hint, never shrunk to the tiny one
   (Emberdeep: `UI_tv()`, `UI_tfit`).
6. **DualSense extras where they mean something**: the light bar shows a state (health, danger, the team), the triggers
   push back on throttle, brake, bowstring or gun, gyro aim fine-tunes an aim on top of the stick, the touchpad opens the
   map. Each has another way in: the game is whole on any controller.
7. **Touch on its own terms, upright and on its side.** Every temporary box, banner and menu of the game's own swipes away
   (`input.swipe(true)`; a game over or a result menu too, its `onCancel` read once it has shown a moment, so a dodge
   mashed as the run ends is no answer: the starters' `backOut`), context buttons appear only where they act (`touchSet`),
   and the move stick's half stays the stick's in play (a menu of the engine's that nothing steers under backs out on a
   flick there too): upright, a row of four or more buttons that would reach across the middle goes in two columns in
   the corner (`layout: 'grid'`, see `tools/fixtures/columns.html`). The simple, common, low-skill
   actions run by themselves on touch (the table below), each `if (input.assist)`. Something complicated to automate is
   left to the player. Everything a thumb presses is at least 44 CSS px on every phone held either way: a screen too
   small for its layout splits into pages under thumb-tall tabs (Emberdeep's bag and shops: a row of tabs held upright, a
   rail of them down the right on its side), turned by a tap, a flick, or L1 R1, rather than shrink. A button that
   spends acts when the finger lifts, so a swipe that begins on it presses nothing.

## Quick slots and the wheel

What a player carries (weapons, tools, items, gestures) is a choice that stays until it changes: it gets slots, and a
wheel where a game has more things than slots. A move never does: a move comes from the stick, a tap or a hold, the
body's state and the world in front of it. Both are an option a game takes: every preset keeps its d-pad on the moves.

- **Slots.** `E.Input.slots(preset)` is a copy of a preset whose d-pad no longer moves: its up, right, down and left are
  `slot1` to `slot4` (clockwise from the top), beside the number keys 1 to 4 (a digit the preset uses stays its own;
  `{ keys: false }` leaves all four out). The left stick, the keys and the touch stick move as before, and every menu
  still answers to the d-pad: `E.Menu`, `E.Dialog`'s choices and the Shell's screens read `input.nav(way)` (the move as
  a menu reads it, held it repeats), and a menu of the game's own does the same. `input.dpad(way)` is the d-pad's press
  alone. Two at one keyboard have no slot keys (a half has no key to spare); each one's pad has its d-pad.
- **Readying uses nothing.** A slot's press readies its thing on the press and says so; the thing is used by the attack
  button, a tap its light use and held its charged one. Putting a thing away is a slot like the others, and the attack
  button takes the thing out again on the press that uses it.
- **The wheel.** `new E.Wheel(game, entries, { hold: 'slot1', keys: ['slot1', 'slot2', 'slot3', 'slot4'] })`, with
  `wheel.update()` and `wheel.draw(r)` each step. A tap of its action is the game's still (the slot's own thing); held
  past a quarter of a second the wheel opens with the thing in use lit. The right stick lights the entry it points at
  (and it stays lit when the stick comes back), the mouse the entry that lies its way from the wheel's middle, an
  entry's key lights it, and `prev` and `next` (the mouse's wheel, say) step round. Letting the button go picks the one
  lit; a click or a tap on an entry picks it at once. It never pauses or slows the game: the body moves on by the left
  stick under it, a pick is input like any other (a recorded session replays it), and a pick never makes a move.
- **By touch** a button of the game's readies the next thing or opens the wheel (`wheel.show()`: a tap on an entry
  picks, a tap beside them closes it). A wheel drawn on the canvas must not stand under the game's own touch buttons,
  which would take its taps: set `wheel.x` and `wheel.y` beside them (`wheel.entryAt(i)` says where its entries
  stand).
- **In Emberdeep** the playground's yard has them (the new version; `93-playground.js`): the sword, the bow and his
  hands free on the first three slots, the first held for the wheel of his things and the third for the wheel of his
  gestures, which has three pages (what he says, what he feels, dances and rest), turned by Tab or a pad's left shoulder
  while it is open. By touch a ninth button, THINGS, opens the wheel of his things beside the buttons, and each tap more
  the next page of the wheel of his gestures. Emberdeep's own game keeps its d-pad as it is, and has a wheel on a button it
  had already: the next point. The sword is put away and
  drawn by the body's own hand, on the move (`hero.sheathe()`, `hero.unsheathe()`), and the third slot pressed again
  while it is away moves it between his hip and his back. What he has off a rack is put away as the tap ends, so that
  he keeps it when he holds that slot for the wheel: he waves with the lantern up, and sits down on the grass with the
  lute. The attack button's draw is at once: its cut is on the same press, and a game that strikes asks `hero.sheathed`
  first.

- **A wheel with no button of its own.** Emberdeep's game has no button free, on a pad least of all, so its wheel of
  gestures (a wave, a cheer, a dance; `src/emberdeep/89-feelings.js`) is on **the use button held with nothing to use**. A press made
  for something never opens it: only a fresh one, with no prompt over him nor just before, standing still, out of a fight, for
  .3 s; so it costs no other press of that button its time. The mouse or the right stick says which, or, for half a keyboard,
  the way he walks: his legs stand still for it, and that push is the wheel's till it is let go. Rested on, the picture at its
  foot turns it to its other page. By touch, where the use button shows only
  while there is something to use, the bar's EMOTE has its place and opens the wheel for a tap. A blow, a roll, a skill
  is as fast under it, and under any gesture picked on it, as without.

## The use button, one prompt

One button does the one thing in front of the body (△, or E: the third-person preset's `interact`), and one prompt
says what it would do. `E.Use` picks that one thing; the game does it and shows the words.

- **A set order, then the nearest.** The game gives it the things that can be used now and each one's kind. It takes
  the earliest kind in its order (a seat, a person, a fixture, a pickup, unless the game gives another), and of one
  kind the nearest. So a pot at the feet of someone to talk to never takes the button from him.
- **No flicker.** The thing it has stays the button's while the body shifts: until another of its kind is clearly
  nearer, or it is a little past the reach it was taken at. An earlier kind coming into reach takes its place at once.
- **In front, in reach, on his level.** A thing counts within the button's range of its rim, inside an arc round the
  way the body faces, near its height; at a run the reach is a little longer, so a press on the way in still lands.
  A thing may have a reach and an arc of its own (a pickup taken from any side).
- **The prompt is the game's to show**, from `use.prompt` and `use.label()`: the Shell's `ui.hud({ prompt })`, or a
  line of its own. By touch the button says the verb (`input.touchSet`).
- **On the press.** `use.update(dt, body, things)` answers the thing on the step the button is pressed. What is held
  is thrown on the press too; setting it down is another button's (a tap is told from a hold only when the button
  comes up, and the press would have to wait for that).
- `use.choose(thing)` puts one thing over the order while it stays in reach, for a game that lets the player pick
  between two; `use.all` lists what is in reach, in the order the button would take them.
- **What it began it ends.** On a seat, over a book, the same button gets him up or closes it: the game gives the
  button that one thing while it lasts, and the prompt and the word on a touch button say so. No second button to find.
- **In Emberdeep** the playground's yard has it (the new version; `93-playground.js`, `usable`, `useHow`): it works what
  is worked by hand (held, it winds a crank on), opens and shuts doors, takes a seat and gets him off it, takes a book
  and puts it back, kneels to a job and gets up from it, and sets what he carries on a table or a shelf he stands
  before; anywhere else it throws it. On a ride the stick drives, sprint is faster and the walk key slower. The guard is
  on the pull button (F, K, L1), where there is nothing to pull and the sword is ready.

## The right stick, one order

A game with a wheel, an aim and a camera to turn gives the right stick three jobs. They never meet when they are
asked in one order:

1. **A wheel open has it.** The stick lights the entry it points at (`E.Wheel` reads it itself).
2. **Else an aim held has it** (a bow drawn, a throw wound up). `game.aimAngle(body)` is the way the player aims, or
   null while nothing aims and the body keeps its own facing. The stick aims through the view: up on the stick is up
   the screen, however the view is turned. On a keyboard the mouse aims, from the body to the point under the
   pointer. With `{ since }` (a time of `input.clock`: when the aim began) a mouse that has lain still since then,
   no button of it down, aims nothing, so a pointer left over the game does not aim for a player on the keys.
3. **Else it turns the camera**, in a game that turns one. In a ground view the turn is by steps: `PadRAxisLeft` and
   `PadRAxisRight` (the stick past halfway to a side) on two actions of the game's own, `input.repeat(action, delay,
   rate)` to turn on while it is held, and each step a `game.rotateView(45)`. A push begun for a wheel or an aim
   turns nothing until the stick has been back in the middle, so letting a wheel go never swings the view.

The engine offers the aim and the turn and a game chooses: in a 2D game the stick aims at all times (Emberdeep's own
game), in a 3D one it looks. Choosing between two things in reach is the stick's only where a game gives it that
over the camera (`use.choose`).

- **In Emberdeep** the playground's yard has the order (the new version; `93-playground.js`, `stickStep`): the two
  wheels, then the drawn bow's aim (he turns to it and the arrow flies there; the mouse aims it too, once it moves
  or draws by its button), then the view's turn, the same step the keys [ and ] make, at once and on while held.
  Emberdeep's own game keeps the stick as its aim.

## A move with no button: the stick's quick turn

A twirl need not cost a button. With `twirlSpin: true` on an `E.Mover` or an `E.Platformer`, a quick full turn of the
stick asks for one (Super Mario Odyssey's spin): the turns of the last .55 s are summed while the stick stays out past
seven tenths of its reach, so turning round, a run round a bend, or a turn that passes the middle never makes one.
The keys' eight ways and a d-pad, gone round as quickly, make it too. A game still gives the twirl a key where it has
one to spare, and says the turn in its how-to: the Controls screen can neither list nor rebind a gesture. On a side
view the turn passes down and up on its way, so a game whose down ducks or pounds, or whose up takes hold of
something, turns it on knowing that. The playground's yard has it on.

## Touch: sprint at the stick's rim

Where a game has more buttons than a thumb's corner holds, sprint can leave the buttons: with the touch assists on
(`input.assist`), the stick pushed past nine tenths (`input.stickOn`, `input.stick`) is the sprint, and the freed
place goes to something else. With the assists off the SPRINT button is there, since a touch screen adds to how a
game plays and changes nothing of it. The 3D shooter does this, and the playground's yard does (`rimStep`: it holds
the sprint action as its button would, `input.hold('sprint', on)`, so everything that reads the action reads the rim).

## By genre

Each cell is true of the kits its row names, as their own keys (`KEYS`) have them; where the kits differ, it names
the kit.

| Genre (kits) | Keyboard and mouse | Pad (PlayStation) | Touch assists (`input.assist`) |
|---|---|---|---|
| Hack-and-slash (Emberdeep) | WASD move, the mouse aims, left and right click and 1-4 the skills, Space dodge, Q potion, E interact (held with nothing to use, the wheel of gestures), T portal, R creep, I bag, Tab map, Esc menu | left stick move, right stick aim, □ △ ○ L1 R1 R2 the skills, ✕ dodge, L2 potion, L3 interact (held, the wheel), R3 portal, the touchpad map, Create the bag | the basic attack by itself at a foe in reach; aim onto the nearest foe |
| Shoot-'em-up (shooter) | arrows or WASD move, Space, Z, J or left click fire (held), X or K bomb | ✕ or R2 fire, ○ or L2 bomb | fire by itself |
| 3D action | WASD or arrows; J or left click attack, Shift or K dash, Space jump, E, L or right click the bolt (toward the pointer), Q, Tab or middle click lock on, C the camera, a click takes the mouse to look (in the chase camera and first person) | left stick move; the right stick turns the camera, ✕ jump, □ or R2 attack, ○ dash, △ or R1 the bolt, L2 (or L1) lock-on, R3 the camera | a swing at a foe in reach, the bolt aimed onto one |
| 3D shooter | WASD, the mouse looks (a click takes it), left click or J fire, right click or K aim, R reload, Space jump, C crouch, Shift sprint, E use, G grenade, Q or the wheel swap | L2 aim, R2 fire, ✕ jump, ○ crouch, L3 sprint, □ reload, △ swap, L1 grenade, gyro aim | fire by itself at a foe under the sights, the aim drawn onto one, a sprint at the stick's rim |

## Two to four players on one machine (Emberdeep)

MULTIPLAYER on Emberdeep's title: a controller each (all of the pad row above, each its own prompts and vibration), or two
at one keyboard, a half each; on one screen, or split (the lobby's VIEW), each with a view, a HUD and a large map (his own map
key) of his own. Split, player 1's mouse aims from his own view, over the others' too, and presses nothing there; the zoom is
his, for all. Options on a controller joins, in the lobby or at any time in play; 2 on the keyboard joins
in the lobby. Player 1 plays on whatever opened the lobby; a phone's other players need a controller. Every action
has its place in both halves (`PTY_halves` and `PTY_RIGHT`, `src/emberdeep/19-heroes.js`; `tools/ed-party-sim.mjs`, halves,
holds no key in both and none doing two things in play):

| Action | Player 1, the left half | The other, the right half |
|---|---|---|
| move, and through menus | WASD | the arrows |
| the mouse | aims; left and right click the first two skills | none: he aims where he walks, onto the nearest foe |
| skills 1 and 2 | F, G | `.` or Num 1, `/` or Num 2 |
| skills 3 to 6 | 1 2 3 4 | `,` L `;` `'` or Num 3 to 6 |
| dodge, potion, use (held: the wheel of gestures, picked with the mouse or, on the right, the arrows), portal | Space or Shift, Q, E, T | right Shift or Num 0, K or Num 7, Enter, J or Num 8 |
| walk softly, on and off | R | N |
| bag, skills, passives, map, labels | B or C, **X**, **Y**, Tab, Z or Alt | P or Num 9, O, I, U or Num `.`, M |
| menu; choose, back | Esc; Space or F, Esc or G | Backspace; Enter or `.`, Backspace or `/` |
| in a panel: the second action, tabs, totals, centre, zoom | V; Tab; Tab; R; E Q | Delete or `,`; `[` `]`; U; J or Home; `=` `-` |
| the camera, the sound, the HUD | V (view), 0 (reset), H | none |

The left half is player 1's own keys (Settings, Controls) less the right's, with a key under his left hand for each action
that loses its last; while two share the keyboard he can read it there, not change it. The others' keys and buttons are on
Controls' Player 2 to 4 pages. Many keyboards drop some keys pressed together: controllers are the better way to play.

Versus (the lobby's MODE row) plays on the same keys and buttons, but for the portal's, which does nothing there: nobody walks
out of a round, and nobody new joins one. Options on another controller takes over from a player whose own is gone.

## Checks

- `tools/contract-test.mjs` and `tools/standard-test.mjs`: the glyphs, `label()` on each device, the Shell's tabs, hover
  and swipes, `input.swipe()`, `input.assist`, `E.assist`, a dialog swiped away, `input.layoutDevice` held under a press
  and let go by a finger's drag (no tap after it, though it comes back) or a new scene, a mouse's held until it lifts.
- `tools/phone-test.mjs`: every kit on an emulated phone, upright and on its side; the engine's menus, a dialog's
  choices and the Shell's tabs and sliders a thumb's size, and a finger's first tap after the keys picking what it
  pressed on (a slow one too), a thumb resting on the stick keeping no new scene or Shell screen small; a flick
  on the stick's half backing out of GAME OVER and a result menu, and steering in play;
  the Shell's toast, prompt, tip and card over no touch button on four phones held either way (the 3D kits' in
  `tools/kit3d-test.mjs`); a tap with two thumbs on the glass counting in every order the stick's thumb lands, steers
  and lifts around it.
- `tools/audio-test.mjs`: inside 52in1, the music and the effects follow its Music and Sound effects volumes.
- The dualsense module's manual example runs headless (no DualSense: every call does nothing).
