# Standard features: what every game gets with no code

Full screen, settings, rebinding, pausing when the page is hidden: what players expect of a modern release comes with
every `new E.Game(...)` (engine section 10b, and `E.Shell`'s standard menu, 21d), so a game's code goes to the game. This is
the list, and how a game adjusts each or leaves it out. The review it came from, requirement by requirement, is in git:
`git show 729fb26e:docs/STANDARD-FEATURES.md`. `tools/standard-test.mjs` holds it on both editions.

## What a game gets, and how it adjusts it

| Feature | With no code | Adjust | Leave out |
| --- | --- | --- | --- |
| Pause menu (full engine) | a pausable scene pauses on Escape, P, Start, the touch START or the corner's menu button: Resume, Settings, Controls, Full screen, Help, Quit to title (asks first) | `menu: { items: [['Restart', fn]], quit: 'title' }` | `menu: false` (the canvas PAUSED overlay) |
| Settings | `game.settings`: Display (full screen, camera zoom where a scene allows it, pixel scaling), Sound (sound, volume, music, effects, sound in the background), Comfort (reduce motion, shake, flashes), saved per game; one tab a group (L1 R1, Q E), the focused row's help below the list, sized for a TV across a room (`docs/CONTROLS.md`) | `menu: { settings: [{ key, label, value, options, min, max }] }`, read `game.settings.key` | |
| Controls | a tab a device (keyboard and mouse, controller, touch), opening on the one used last: every action of the preset rebound by pressing the new key or button; the controller (dead zone, invert aim, button symbols: PlayStation or Xbox, vibration, and the DualSense's extras with the dualsense module); the touch buttons (visibility, side, size, opacity, touch assists); restore defaults | `menu: { controls: { attack: 'Sword', debug: false } }` | |
| Full screen | `game.fullscreen`; a phone's first tap; the corner's button; the menu; the player's choice kept | | `fullscreen: 'button'` (no tap) or `false` |
| Pausing by itself | a pausable scene pauses when the page is hidden, the window loses focus or the controller in use is unplugged; only the player resumes (`game.pauseReason`) | `game.pause(reason)`, `game.resume()` | `autoPause: false` |
| The corner | menu and full-screen buttons, top right in the safe area: on titles, pauses and game overs, when the mouse nears the top, and the menu on a touch screen without touch buttons | `game.menu('settings')` from a canvas title's OPTIONS | `corner: false` |
| Prompts | `game.input.label(action)`: the key or button on the device in use, after rebinding: ✕ ○ □ △ on a controller by default (drawn in their colours), A B X Y with Xbox symbols, keys and mouse buttons on a keyboard and mouse (`docs/CONTROLS.md`) | `settings.glyphs` | |
| Touch, the standard's (`docs/CONTROLS.md`) | a flick swipes away a dialog, a menu, a notice, the Shell's toast and card (`input.swipe()`); the game's touch assists run while `input.assist` (Settings, Touch assists) | `input.touchSet` for context buttons, `E.assist` for aim | Touch assists off in Settings |
| Boot (v0.24.0) | a page's splash from its first paint (the built pages have it); the game's heavy setup one step a frame behind a boot screen (the system's checks, a progress bar, the game's own lines), then a warm-up frame; any error before play becomes a report to screenshot | `game.start({ boot: { title, version, steps, messages, min } })`; `E.diagnose()` | `boot: false` |
| Phones | a viewport reaching the safe areas, no page gestures on the canvas, touch buttons in the safe areas, a stick with a dead zone, a fixed resolution filling a high-density screen | `settings.scale` | |

The agent edition has `game.settings`, `game.fullscreen`, the corner, the pausing and `input.label`, not the menu screens
(its corner's menu button pauses and resumes). Emberdeep and the labs with panels of their own keep theirs (`menu: false,
corner: false, fullscreen: 'button'`); Emberdeep's full screen now goes through `game.fullscreen`.

## Action coverage (the presets)

What each action answers to in every preset, before the player rebinds. Touch: the move stick is the screen's free side
(the left, or the right for a left-handed player); a scene's `touch: [...]` lists the buttons it needs; START is the
menu. Gamepad buttons are named by position, with the Xbox symbol (`input.label` shows the family's own).

| Action | Keyboard and mouse | Gamepad | Touch | Presets |
| --- | --- | --- | --- | --- |
| up / down / left / right | WASD, arrows | left stick (past halfway), d-pad | the stick (past halfway it presses these too) | all |
| start | Enter | Start | START | all (menus) |
| pause | Escape, P | Start | START, the corner's menu | all (pausable scenes) |
| confirm | Enter, Space, J, Z | A (south) | a tap on a menu | all (menus) |
| cancel | Escape, Backspace, X, K | B (east) | the menu's Back | all (menus) |
| attack | J, X, left click | A, RT (DEFAULT); X (PLATFORMER, THIRDPERSON) | a scene's button | DEFAULT, PLATFORMER, THIRDPERSON |
| dash | Space, Shift, K (DEFAULT); Shift, C, L (PLATFORMER) | B, LT (DEFAULT); B, RB (PLATFORMER) | a scene's button | DEFAULT, PLATFORMER |
| skill | L, E, right click (DEFAULT); E, V, right click | X, RB (DEFAULT); Y | a scene's button | DEFAULT, PLATFORMER |
| jump | Z (DEFAULT); Space, Z, K | Y (DEFAULT); A | a scene's button | DEFAULT, PLATFORMER, THIRDPERSON (Space) |
| sprint, crouch, interact, block, dodge, use, map | Shift; C; E, F; K, right click; L; Q; M, Tab | RT, L3; B; Y; LB; RB; LT; View | a scene's buttons | THIRDPERSON |
| fire, bomb | Space, Z, J, click (hold); X, K, right click | A, RT; B, LT | a scene's buttons | SHMUP |
| slot1 to slot4 (an option: what the hero has ready) | 1, 2, 3, 4 | the d-pad's up, right, down, left (it no longer moves; the menus keep it) | a scene's button | any, through `E.Input.slots(preset)` |
| menu (the engine's) | the corner's button | | START, the corner's button | every game |
| full screen (the engine's) | the corner's button, the menu (F11 is the browser's own) | the menu | a phone's first tap, the corner, the menu | every game |

Common actions never need a stick click or a two-button chord. On a touch screen without the engine's touch buttons, the
corner's menu button stays in reach while playing.

## What stays the game's job

Every gameplay scene
`pausable: true`; prompts from `input.label`; touch buttons for every action a level needs; the assists its mechanics
call for, as settings; its own saves, versioned, written at checkpoints, confirmed before a loss; a canvas HUD clear of a
phone's notch; nothing told by color alone.
