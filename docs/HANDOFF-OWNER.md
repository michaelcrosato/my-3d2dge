# Handoff: what waits on the owner

> **Status (2026-12-18):** the one short list of what only the owner can do, gathered when the finished plans were folded
> (D268, the lean plan's stage 4: `git show 13cf4f0:docs/HANDOFF-LEAN.md`). Each line says where its full text is (`git show c90d6af:<the plan>`); a line goes
> when it is done, and this file when none is left.

## Play and judge

- **The controls standard on the real devices** (a TV and a DualSense, a phone held both ways, a touch laptop): Emberdeep
  and the kept kits (the 2D shooter, 3D action and the 3D shooter: D274; `git show c90d6af:docs/HANDOFF-CONTROLS.md`, 1;
  `git show c90d6af:docs/HANDOFF-FINISH.md`, B1).
- **The kept kits' To check cards** (`src/labs.json`, section `check`; the Labs page's To check): the shooter's
  horizontal stage and 3D action's lock-on, beside the two on the controls standard; each asks what to look for
  (`git show c90d6af:docs/HANDOFF-REVIEW.md`, 1). The others went with their kits (D274).

## Questions whose defaults stand until you answer

- **The Lantern Quarter:** its names, a curator in the museum, Emberdeep's title first on the home, a song for the houses
  (`git show c90d6af:docs/HANDOFF-MUSEUM.md`, 8); 52in1's hold, storage in 52in1's frame, the way home from the starters,
  tried marks, the hub's back (`git show c90d6af:docs/HANDOFF-FRONT.md`, 8: questions 2, 3, 5, 6 and 10).
- **The plan that replaces co-op** (`git show c90d6af:docs/HANDOFF-FINISH.md`, B3), and the agent's Part C after your answers.
- **The agent edition:** keep it or retire it? It is a copy of the engine cut down by hand, and every fix is ported to it by
  hand: in one day of the Moves plan (2026-12-18) 620 lines, for 1,170 of the main engine's. It was the one file with its
  manual on top; since 2026-12-19 `dist/my-3d2dge.js` has that too. What it still has alone is its size, a quarter. Until
  you answer it is kept in step.
- **The agents' benchmark** (`tools/agent-bench.mjs`, its briefs): each run pays for an agent, and it has had none since October:
  keep it or retire it? A blind trial by a helper agent (2026-12-19) answered the same question with a one-page brief.
- **Outside models for audits:** which to keep? In three rounds on 2026-12-18 GPT's and Gemini's claims held up best; most
  that failed the check were Grok's and Muse's.

## GitHub

- **Let GitHub hold the gate:** a green `tests` job is what a pull request needs to merge (`CLAUDE.md`), by rule only.
  Settings, Branches, main, "Require status checks", `tests` makes GitHub refuse a merge without it.

## 52in1

- **Who puts a build there:** agents after every merged playable change, or only you? Until you say, they ask first.
- **The hand-in:** a package after a change to the games (`node tools/package.mjs --check` on a clean main), handed in by
  you (`git show c90d6af:docs/HANDOFF-52IN1.md`, Part M). `drive-emberdeep-foundry` stays on 52in1 until you remove it.
