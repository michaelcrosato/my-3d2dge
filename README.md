# my-3D2dge

**My "3D" 2D Game Engine:** a retro-modern 2D game engine made for AI models to build games with. Everything is drawn by code, with no image or sound files: characters are 3D skeletons drawn as crisp pixel art, and the same world plays isometric, three-quarter, top-down, side-on or as a brawler. It is for remaking the games of the 8-bit to 64-bit eras, and for new ones in their spirit that look and play like modern remasters.

| You want to | Go to |
|---|---|
| **play** | [`index.html`](index.html): download it and open it in a browser. One file (about 12 MB) with everything in it: Emberdeep, the labs, the kits |
| **have an AI model build a game** | [Hand it to an AI model](#hand-it-to-an-ai-model): one file, its manual on top |
| **build a game yourself, or look something up** | [`API.md`](API.md), the card: two complete games and the whole API on a page. [`AI_GUIDE.md`](AI_GUIDE.md): a recipe for each genre, and what makes a game look good. [`API-INDEX.md`](API-INDEX.md): every name, a line each |
| **change this repository** | [`CLAUDE.md`](CLAUDE.md): the rules, and where things are ([`AGENTS.md`](AGENTS.md) is a link to it) |

## Hand it to an AI model

Give it one of these. Each opens with its own manual, then says which line each part of the code starts on, so the model reads the top and gets to work. The engine is the model's to change too.

| Hand over | For | What it reads first |
|---|---|---|
| [`dist/my-3d2dge.js`](dist/my-3d2dge.js) | **any 2D game**: the whole engine and its modules in one file | the card, about 16,000 tokens of 560,000; behind it the guide, with a recipe for each genre |
| [`dist/my-3d2dge-3d.js`](dist/my-3d2dge-3d.js), with the file above and [`vendor/`](vendor)'s `three-0.182.0` and `rapier3d-simd-compat-0.19.3` | **a game in real 3D**: a three.js and Rapier world under the same engine. Served, not opened from a disk | its manual, about 6,300 tokens |
| the core 2D game, by the address you give | **work on Emberdeep**, or a game that starts from it | [`src/emberdeep/DESIGN.md`](src/emberdeep/DESIGN.md), searched, not read whole |

There is also [`dist/my-3d2dge-agent.js`](dist/my-3d2dge-agent.js), the agent edition: the essential engine alone, cut down by hand to a quarter of the size, for a model that has to hold all of it at once (no touch buttons, lights, props, backdrops or `E.Mover`). A game written on it runs unchanged on the whole engine.

## What is in it

- **Characters that move well.** Procedural skeletons with a gait, weapons, capes and hair that swing, 24 attacks that wind up and follow through, faces, and a head that looks at things; 329 captured clips for what code can't do.
- **A hero who can go anywhere.** Run, sprint, sneak, climb any wall, glide, swim, catch ledges, swing on a rope, climb poles, slide down a zip line or a hill, pick up, carry and throw, push blocks, wall-kick, ground-pound, take a hit and get up. Each move is an option of the body, in a ground view (`E.Mover`) or from the side (`E.Platformer`).
- **Levels as text**: rows of letters and a legend, with heights, slopes, water, ice, materials, props and lights.
- **What players expect, with no code**: a pause menu, settings, rebinding, full screen, gamepads (a DualSense on a TV first), touch, two to four players, split screen, saves, every word ready for translation.
- **Exact.** Fixed steps, so the same inputs play the same at any frame rate; a game runs in Node with no screen, and a session recorded on a phone replays frame by frame.

## Emberdeep, the signature game

[`examples/emberdeep.html`](examples/emberdeep.html) (the play file opens on it) is a fast hack-and-slash that goes down forever, in the spirit of Diablo and Path of Exile, and the showcase for all of the above: 30 skills with ranks and runes, a constellation of passive stars, loot that changes how the hero looks, one new element at every depth, bosses, a town, and co-op and versus (two on one machine, up to four on 52in1). Three heroes: the Wanderer, [Codex](docs/CODEX.md), a living book, and [Dan](docs/DAN.md), a scythed beast.

- **The playground**, every move a hero can make, in your hands: `examples/emberdeep.html#playground`, and `#playground/side`.
- **Straight to a place**: `#town`, `#depth-7`, `#proving` (a training ground), `#gallery` (every skill, monster and pose), `?character=codex`.
- **Settings** finds any option by name, and has the playtest tools: difficulty, tuning, travel, invulnerability, recording a session.

## The repository

| Where | What |
|---|---|
| `engine/` | the 2D engine, the 3D engine, the agent edition, and `modules/` (arcade, DualSense, online play) |
| `src/emberdeep/` | Emberdeep; `DESIGN.md` is its contract |
| `src/starter/`, `src/starter3d/` | the three kits: small complete games to read (a shoot-'em-up; in 3D, action and a shooter) |
| `src/assets/`, `src/mocap/` | the store: objects, materials and motion clips as readable data ([`docs/ASSETS.md`](docs/ASSETS.md), [`docs/CLIPS.md`](docs/CLIPS.md)) |
| `docs/` | a page a subject: controls, languages, characters, the 3D engine, plans in flight (`HANDOFF-*.md`) |
| `tools/` | build, check, film and replay; each tool's header says how to call it |
| `dist/`, `examples/`, `index.html`, `API-INDEX.md` | what the build writes: never edited by hand |

```
npm ci                        # once
node tools/build.mjs          # the sources into dist/, examples/ and index.html
npm run test:changed          # the suites your change can break
node tools/check.mjs <page>   # play a page, screenshot it, report errors and a thin look
```

`examples/labs.html` lists every page: the Asset Lab, the Mocap Lab, the kits (the 3D ones need `npx serve`). What each release changed is in [`CHANGELOG.md`](CHANGELOG.md).

MIT license.
