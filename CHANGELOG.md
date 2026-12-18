# Changelog

What each release changed. The version changes at a release (a hand-in to 52in1, or when the owner asks), not at every
merge: `node tools/version.mjs X.Y.Z` writes the number everywhere and opens its section here, written from the merges
since the last release (`git log --oneline`). Every version before 0.180.0, one section a merge, is in git:
`git show d7663b5d519a7541b638c0926e997f9742591919:CHANGELOG.md`.

## 0.181.0 (2026-12-18)

- **Tools**: a change runs the suites it can break (D276, `docs/HANDOFF-LEAN2.md` stage 4): a doc selects only the suites
  that read it (an edit to Emberdeep's `DESIGN.md` now runs the four quick checks, not 33 jobs); an asset set only the
  kits that inline it; `package.json`'s scripts alone only the quick checks. On `test:changed` the slowest suites run a
  quick form (the hub, `hub-full` merged into it; the party simulation 44 minutes to 12; the attract mode 16 to 5),
  whole in `npm test`, on main and when their own files change. An engine edit's run goes from about 31 minutes to 21,
  an Emberdeep code edit's from 22 to 15.
- **Tools**: the 22 move suites are one, `moves` (`tools/moves/`, `npm run test:moves`); `--list` says how long a choice
  takes, on the measured minutes. Nothing is removed: every suite still guards something that stays.
- **Docs**: the plan's The suites: each suite's minutes, what it guards, what changed, and the kits' share, marked to go
  with them. The lean repo's second pass is done but for the owner's list (For the owner).

## 0.180.0 (2026-12-18)

- **Engine**: one page a kit (D275, `docs/HANDOFF-LEAN2.md` stage 3): the combined pages `dist/my-3d2dge.html` and
  `dist/my-3d2dge-3d.html` retire; the play file carries each kit's own page (`?play=shooter`, `?play=3d-action`,
  `?play=3d-shooter`) and the old addresses lead there; the families menus go. The kit diet goes (`tools/diet.mjs` and
  the build's `DIET`): a kit carries the whole minified engine, the shooter 346k tokens, 3D action 367k, 3D shooter
  441k (the owner's word: the kits are not handoffs any more). A new engine section needs no row in the build.
- **Engine**: the five labs (arena, asset lab, mocap lab, perspective lab, stress test) take the minified core: 9.75 MB
  to 6.28 MB; Emberdeep keeps the readable engine.
- **Emberdeep**: the Workshop's anvil is the shooter's station and its door 3D action's; the 3D shooter stands beside the
  door. In the play file the kits' settings start fresh and three To check cards show untried again: their routes moved.
- **Tools**: the Codex pictures' tool (`tools/ed-codex-showcase.mjs`) and `tools/ed-balance.mjs` (D254) go; the suites
  check the old addresses land on their kits. The bulk data leaves default searches: the imported asset and mocap sets
  and the `.tsv` ledgers (`.ignore`), and the handoff package has an `.ignore` of its own: a broad `rg` reads 36% less
  in the repository and 96% less in the package; a named path or `rg -uu` still reads them.
- **Docs**: the Codex pictures (1.2 MB, the old body) go: README and `docs/CODEX.md` link the playground's yard, and no
  approved binary file is left. `docs/HANDOFF-LEAN2.md` gains For the owner: about 50 KB of core code nothing kept
  calls (tweens and scripts, weather, save slots, transitions, input sequences, gestures, picking, the free camera,
  `E.SpatialHash`, three 3D things), for his call. CLAUDE.md and a route no longer name what went.
