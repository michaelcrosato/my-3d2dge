# Handoff: what waits on the owner

> **Status (2026-12-29):** the one short list of what only the owner can do, gathered when the finished plans were folded
> (D268, the lean plan's stage 4: `git show 13cf4f0:docs/HANDOFF-LEAN.md`). Each line says where its full text is (`git show c90d6af:<the plan>`); a line goes
> when it is done, and this file when none is left.

## Play and judge

- **The controls standard on the real devices** (a TV and a DualSense, a phone held both ways, a touch laptop): Emberdeep
  and the kept kits (the 2D shooter, 3D action and the 3D shooter: D274; `git show c90d6af:docs/HANDOFF-CONTROLS.md`, 1;
  `git show c90d6af:docs/HANDOFF-FINISH.md`, B1).

## Questions whose defaults stand until you answer

- **The Lantern Quarter:** its names, a curator in the museum, Emberdeep's title first on the home, a song for the houses
  (`git show c90d6af:docs/HANDOFF-MUSEUM.md`, 8); 52in1's hold, storage in 52in1's frame, the way home from the starters,
  the hub's back (`git show c90d6af:docs/HANDOFF-FRONT.md`, 8: questions 2, 3, 5 and 10).
- **The plan that replaces co-op** (`git show c90d6af:docs/HANDOFF-FINISH.md`, B3), and the agent's Part C after your answers.
- **How soon the title is there** (the play file, on 52in1 and on a slow phone; measured 2026-12-23, before the hands' first wave).
  The home goes without the playground and its engine (`tools/play.mjs`, THE PLAYGROUND APART): 1.58 MB arrive before the title,
  packed, where main had 1.92 and v0.185.0 had 1.28. Over 4 Mbit it is there about half a second later than in v0.185.0 and 0.8 to 1
  second sooner than on main. So the aim, no later than in v0.185.0, is not reached, and what the game itself uses goes on adding to it
  (the first wave 160 KB, 0.4 s on a slow phone). It stands so by default, and no release is sold on opening faster. To reach it takes
  52in1 too: its player takes its loading card away at the frame's load event alone, so the file has to end itself at the title, and
  whatever comes after it is the file read a second time; were it a word from the game, the file could go on arriving behind a running
  title, and more of the game could come after. What is left here is about 140 KB, each with its price: function names cut short (an
  error no longer says where), a round's own parts in a page of their own, the engine's names nobody says.
- **Two of the bosses' numbers** (found as their rides were reviewed, 2026-12-25; both are balance, so both stand as they are). A hero far too strong for a boss takes it past the end of a phase in the 2.2 seconds of its waking: only the first
  blow of all is stopped there (`BRD_meets`, `35a-boss-rides.js`), so at level 45 he had the Cinder King of depth 5 at his last at once; to hold every blow would have it untouchable for that long. And each stab on the Flesh Titan's back opens a boil that
  strikes the Titan itself for four blows more (`BRD_boil`, `35b-giants.js`).
- **Outside models for audits:** which to keep? In three rounds on 2026-12-18 GPT's and Gemini's claims held up best; most
  that failed the check were Grok's and Muse's.

## GitHub

- **Let GitHub hold the gate:** a green `tests` job is what a pull request needs to merge (`CLAUDE.md`), by rule only.
  Settings, Branches, main, "Require status checks", `tests` makes GitHub refuse a merge without it.

## 52in1

- **Hands milestones.** You asked for the current build on the wall and in the Lab at the pause after #566, after the lost delvers and at completion. The first two are live through michaelcrosato/52in1#53 and #54. They use the existing entry without a release or version bump.
- **Optional account saves.** 52in1 added Saves v1 on 29 December. Emberdeep keeps its existing local saves. Decide separately whether to let 52in1 copy game progress between a signed-in player’s devices and which save slots to include. Device settings should stay local.
- **Large covers.** The site serves the regular covers. Sending their large originals to `52in1-strips` needs the hosting account’s Cloudflare access. Run `pnpm strips:upload` in the hosting checkout with those frames in `.cache/strips/`.
- **Outside this plan**, who puts a build there after a merged playable change? Until you say, agents ask first.
- **The usual hand-in:** a package after a change to the games (`node tools/package.mjs --check` on a clean main), handed in by
  you (`git show c90d6af:docs/HANDOFF-52IN1.md`, Part M). `drive-emberdeep-foundry` stays on 52in1 until you remove it.
