# The 3D engine, for whoever changes it

`engine/my-3d2dge-3d.js` puts a real 3D world under a my-3D2dge game, drawn by three.js r182 and simulated by Rapier 0.19.3. What it does
and how a game uses it is its header, its whole manual, with a complete game; the 2D side of a 3D game is the card (`API.md`). This page is
what neither says: how it is checked, and what was learned the hard way.

| What | Where |
| --- | --- |
| The engine (an ES module) | `engine/my-3d2dge-3d.js`; handed to an agent as `dist/my-3d2dge-3d.js`, with `dist/my-3d2dge.js` and the two libraries, `vendor/three-0.182.0/` and `vendor/rapier3d-simd-compat-0.19.3/`, at the paths its manual's page names |
| Two whole games on it | `src/starter3d/10-action.js` (a torch-lit hall: a combo, a dash, lock-on, five waves and a knight) and `src/starter3d/30-shooter.js` (a badlands two kilometres across, in first or third person); their kits, `dist/kits/my-3d2dge-3d-action.html` and `-shooter.html`, are each one file that opens from a disk, the two libraries packed in as text and made modules by the page (`packImportmap`, `tools/build.mjs`) |
| The libraries | pinned, with checksums: `node tools/vendor-3d.mjs --check` |

Its rules: WebGPURenderer and node materials only, no compute or storage buffers, vendored imports, nothing read back from the GPU. The
world steps in the game's fixed steps and the camera's pose is worked out in them, so `world.hash()` after the same inputs is the same on
WebGPU, WebGL 2 and run again. Every shader is built in a warm-up frame behind the boot screen, so none stalls the game.

## Checks

`node tools/kit3d-test.mjs`: the 3D labs' rules on the 3D engine's and the kits' sources (WebGPURenderer and node
materials only, no compute or storage buffers, nothing read back from the GPU, vendored imports); the manual's quick
start run as the manual hosts it; every 3D page on WebGL 2 and WebGPU (SwiftShader, through the stand-in canvas the 3D
labs' tests use): the title draws, each slice starts, its proof gives the same hash twice and on both backends, a few
seconds of scripted play move the hero and build no GPU pipeline mid-game; the camera's lock-on at four refresh rates'
steps; every core shape built and drawn on both backends, solid where it stands (a hero stops at a crate, lands on a
table), and a sheet of each beside its 2D picture; every kit on an upright phone (the 3D picture lies exactly under the
game's, the touch buttons are there). Pictures in `check-output/kit3d/`.

## Things to know

- **three r182 needs `GPUShaderStage` to load**: it reads WebGPU's stage numbers in its first lines, so in a browser without
  WebGPU (Firefox on Linux, any browser on a plain http address but localhost) it threw before it could fall back to WebGL 2.
  The 2D engine, which runs before any module, defines them where they are missing (`GPULighting`'s section).
- **three r182's `compileAsync`** left a light's shadow without its map in this setup (an error on the next frame), so
  `world.prepare()` draws a warm-up frame instead.
- **Rapier's character controller follows a moving floor on some steps and not others.** `world.step` carries a hero on
  a moving platform by the platform's own step, unless the controller has already added it that step.
- **Point lights' shadows are expensive**: each renders the scene six times. A world makes one torch shadow by default
  (`torchShadows`), the 3D Prototype two; a sun's shadow is one pass.
- **Nested TSL `select()`** chains rendered a material black on WebGL 2 here (each branch alone was right); a sum of
  weights (1 for the matching kind, 0 for the rest) picks a pattern instead.
- **`world.pen` and `overlay.pen` hold what a frame drew until it rendered** (they empty after the render, not before it:
  until v0.47.0 a game's own pen drawing was wiped by `world.draw` itself).
- **An `InstancedMesh` of more than 1,000 instances** never uses `DynamicDrawUsage` (three r182 drops its updates); with
  1,000 or fewer each such mesh's shader is its own, so the card atlas pages keep room for 1,001.
- **Such a mesh's matrices upload in the ranges of the frame before** (three r182 uploads a render object's geometry,
  then updates its nodes, which copy the mesh's update ranges), so a slot past the last frame's count drew, for one
  frame, whatever it last held: zeros, or a part from frames ago. On the overlay, whose camera is the origin, a zero
  matrix put an outline's corners at the eye and filled the screen with ink on the first shot (until v0.48.0). So the pen's
  batches and the card pages upload up to the most slots ever drawn and some room past them, and a slot never drawn holds
  a part a hundred kilometres away and a millimetre across; a part of no width (no normals: a NaN outline) isn't drawn.
- **A world drew its last step as it was** (until v0.51.0). The steps run 120 times a second, so a 144 Hz display showed
  one frame in six again (no step ran) and a 90 Hz one alternated one and two steps a frame: every still was right and
  the motion juddered (measured at 144 Hz: the camera's move from frame to frame varied by 45% in the shooter, the
  platformer and the action kit). Now `world.draw` puts the actors and the camera part way between the last two steps
  (`game.alpha`), and a pause or a hit-stop shows the last step as it is; a camera pose the game sets itself in `onDraw`
  is the game's to place, and what a game draws with the pen is drawn where its own numbers say: the shooter draws its
  soldiers and camera part way itself (`keepPrev`, `between`, the frame's clock `drawT`).
