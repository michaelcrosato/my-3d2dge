# Codex, the Unwritten

Codex is the second playable hero in Emberdeep.
Open **NEW GAME** on the title, choose **Codex**, then **BEGIN** (**CONTINUE** once it has a save).
Its card there goes through its moves, and **GALLERY** looks it over.
Keyboard, mouse, controller and touch all use the existing customizable controls.

To see the rig move, open the playground's yard with Codex (`examples/emberdeep.html#playground/yard/codex`; PLAYGROUND on Emberdeep's title):
every move of his, live, in every view, as the game plays him or with the new moves.
(The pictures this page once showed were drawn before the body and its motion were reworked, D142, and went with D274.)

## Identity and animation

Codex is a lost archive that wrote itself a soul.
The silhouette is an open book suspended beneath an ivory mask and a segmented brass halo.
Detached gauntlets manipulate a feather quill; three paper leaves orbit the torso; two silk bookmarks trail beneath it.
The palette is parchment, dark ink, brass, sea-green light and lilac.
Weapon elements change the quill's light, and rare armor gilds the binding.
Up close: five written lines on each page with an illuminated initial, brass corners and a tooled diamond on the covers, three bands on the spine,
a seam mended in gold over the mask's left eye and its two ties trailing behind, a tick at each quarter of the halo and one bead riding its rim, a cuff, three fingers and a thumb on each gauntlet,
a split feather and a dark nib on the quill, forked bookmarks, and writing on the loose leaves.

`CodexRig` is a separate geometry and animation implementation.
It does not extend or reskin the humanoid rig.
Each step, `update()` chooses a pose (where the hands, the covers, the folio's lean, the mask, the halo and the leaves want to be) and carries every part toward it on a damped spring of its own,
so nothing snaps and each part settles a little late; `draw()` paints what was posed.
The bookmarks are two chains dragged through the world.

- **Glide**: no leg cycle. It leans into its travel (harder while it gathers speed, back as it brakes), banks into a strafe, and the bookmarks and the leaves stream behind.
  In a turn the mask looks round first and the folio and the hands come round late.
  Acceleration is softer than the Wanderer's.
- **Standing**: it bobs and looks about, and now and then a page turns itself. Waiting in town it bends its mask to read.
- **Foldstep**: the folio claps shut on the hands and the whole rig packs into a fast-moving sigil, with page-like afterimages and a papery synthesized sound. It springs open past flat as it lands.
- **Spells**: each has a wind-up and a release of its own, read from the cast's stroke (`codexStroke`: 0 to -0.5 through the wind-up, 1 at the cast, fading to 0).
  Quillshot draws the quill back and flicks it out, every other stroke from below.
  Margin Seal writes a ring in the air and stabs its centre.
  Razor Folio closes the book between the hands and snaps it open.
  Revision gathers the hands at its heart and rises as it opens.
  Living Index winds the leaves in overhead and flings them wide.
  The Last Word opens wide and rises as it draws the pack in, then claps the archive shut.
  A pose with no stroke (its arrival, the menu's preview) is held open.
- **Its moves** (`24-moves.js`, Part G; `docs/CHARACTERS.md`, A custom body): its mask turns to whatever it looks at (an unaware foe, a townsperson, a glance about; `headYaw` is the mask's turn) and only the mask;
  left alone it stretches (the gauntlets reach high, the covers fan) and drums a gauntlet on its cover;
  in town it settles open on the floor, tipped back, its gauntlets resting beside it, and dozing its mask slumps, its eyes go dark and the leaves and the halo all but stop;
  at a pit's edge the folio pitches over the drop and the gauntlets wheel; along a narrow bridge they spread wide; out of breath it sags low and forward, the covers riffle and the leaves hurry.
  The moves move its hands and quill by an offset laid over their springs, never through them, and an action, a roll or a blow empties them at once:
  a skill leaves from the hands where they would be without the moves (D174).
- **A keg in its gauntlets** (G-2, `24-moves.js`): it lifts a powder keg with a gauntlet at each side, the folio dipping to it, and holds it over the halo, its covers lying flat,
  a gauntlet gripping the keg's foot at each side; the throw flings both gauntlets forward and down, the folio pitching after them.
  The grip and the throw are laid over where the gauntlets' springs carry them, never through them, and an action empties them at once: a skill pressed during the throw leaves from where it would standing (D174, D175).
  A skill pressed while it holds one throws the keg: no spell, no ember, no manuscript page (the press never reaches the skill).
  Knocked off its feet, it flies a moment in its flinch and drops open on its back as before, and blinks once it is up.
- **In deep water** (G-3, `24-moves.js`) it skims: the folio dropped to half its hover and tipped nose down, its covers half shut on the pages, the mask held up to see ahead,
  the gauntlets paddling in turn (out ahead over the water, then back through its surface) and the leaves and the ribbons drawn out behind, rings spreading under it.
  No spell goes off until it is over a floor again.
  Its hands are moved by an offset over their springs, as by its other moves (D174).
  Slain there it drops open on its back, and floats.
- **Over the void** (G-4, `24-moves.js`) it hangs from its gauntlets: at a lip they grip the edge, the folio dangling half shut below them, its mask tipped up (over the lip where the floor stands before it);
  on a rope or a zip line both hold it over the halo and the folio swings under them by the rope's angle, the ribbons streaming.
  The grip is laid over the gauntlets' springs, as a keg's is (D174).
  Its launch and its line end in its foldstep's fold, rolling on.
- **How it dies** (`24d-hero-falls.js`) goes by what kills it: struck, it falls open on its back and its pages go up out of it; struck from behind it claps shut, tips over, slams on its face and bursts open there;
  struck from a side it is slapped open and over, and falls shut on its cover; in the fire it claps itself shut on the flames; worn away it closes, its hands folded on the cover, and tips over;
  frozen it goes over like a slab; lightning cuts what holds it together. Up again, it pushes itself onto its spine and beats its covers once.
- **Everything else a body can be told** (`24a-stand-ins.js`, one row a move) it shows as a book would: afraid or held it is shut, its hands over the mask or prying at its covers; reeling, its leaves fly round its head like stars;
  cold, it hugs its covers to; blinded, it feels ahead with the quill; struck by lightning it is snapped open past flat; at work it leans down over the thing as over a page;
  over a low wall it plants a gauntlet, claps shut and lies along the air; lying on its face it is a book dropped open. Laid over its springs like its other moves; a bolt leaves from where it always does in all of them,
  from a seat too, and only a hand that holds on (a great back, a rope, a block) is not a spell's. In ice it trembles whole as it gives: its folio, its mask and its leaves with the hands.
- **What it feels** (`24b-feelings.js`, a row a gesture) it says as a book too: for joy its leaves fly up and it opens past flat, it claps by its covers and its pages applaud, it laughs with the whole folio flapping, in anger it slams itself shut,
  in grief it sinks with its leaves hanging; it nods, bows, salutes with the quill, and dances the groove, the jig and the whirl, round on its own axis (`spin`) with its pages out. What wants a hand for a mug, a prayer or a squat's kicks it has not.
  In the dance for two it has its partner by both hands, the quill held up and away from her.
- **Blows**: struck, it reels back, the covers flinch and the mask is knocked askew.
  Knocked down or killed it comes unbound: the folio drops open on its back, the mask and the halo come to rest behind it, the hands and the quill fall beside it and the leaves flutter down last.
  It gathers itself the same way to rise.
  Drinking, the left hand lifts the flask to the mask.

`fold` (the foldstep, 0 to 1), `fall` (unbound, 0 to 1) and `run` keep their meanings: the game and the tests read them. The title, inventory turntable, gallery and spectral echo preserve the character's body.

The hover is cosmetic. Codex still collides with walls, is affected by ground hazards, and needs a dodge or a movement skill to cross gaps.

## Combat

Each Quillshot hit inscribes a manuscript page, up to three.
The orbiting leaves and HUD diamonds become gold.
The next signature spell consumes all three pages on release, becoming **Illuminated**.
Cancelling its wind-up does not spend the pages.

| Slot | Spell | Role | Rune choices |
| --- | --- | --- | --- |
| LMB / X | Quillshot | Free ranged generator; earns Ember and manuscript pages. | Double Script: two quills. True Name: homing and extra pierce. |
| RMB / Y | Margin Seal | Delayed frost burst at the aim point; slows the pack. | Binding Clause: stun. Postscript: a second burst. |
| 1 / B | Razor Folio | Five piercing pages fan out and return. | Loose Leaves: seven pages. Paper Cuts: bleeding. |
| 2 / LB | Revision | Restores life, cleanses damaging ailments, replenishes one dodge. | Hardcover: armor. Free Verse: movement speed. |
| 3 / RB | Living Index | Three orbiting leaves cut nearby enemies for four seconds. | Wide Margins: reach/duration. Book Ward: resistances. |
| 4 / RT | The Last Word | Pulls a pack inward and closes the archive in a void blast. | Full Stop: stun. Afterword: lingering damage. |

Illuminated offensive spells deal 50% more damage; Revision's healing is multiplied by 1.5.
Margin Seal and The Last Word also gain radius.
All six start at rank 1; spending points improves them normally, and rank 2 enables a rune.
Shared skills and the full gear, crafting, passive and endless mastery systems remain available.
Respecs retain starting ranks without refunding free points.

## Persistence and integration

- `ed:save` remains the Wanderer's slot, including legacy saves without a character field.
- `ed:save:codex` holds Codex's separate progression, inventory, stash, skills and records.
- `ed:character` remembers the chosen hero. `?character=codex` or `?character=wanderer` overrides selection for that page load and works with existing scene/depth links.
- Settings → Tools act on the current hero, whose rig is Codex's own. Gallery saves remain isolated.
- Codex is a playable character like any other (`docs/CHARACTERS.md`): `21-codex.js` draws and animates it and registers it with `def('characters', 'codex', ...)` (its body, starting gear, arrival, title pose,
  menu notes); `29-codex-skills.js` defines its combat.
  `18-characters.js` holds what every character shares, and `63-character-menu.js` the selection and preview.
- `npm run character:check -- codex` runs the character test and draws its character sheet; `tools/ed-codex-test.mjs` keeps what is Codex's own (its pages, its signature spells, the legacy-save handover).

## Verification and reproduction

His own suite is `node tools/ed-codex-test.mjs`; `node tools/ed-controls-test.mjs` plays the controls every hero shares.
Character checks cover legacy-save preservation, independent continuation, actual menu selection, movement/dodge input, inventory and progression, every signature spell, empowerment, runes, healing, sandbox isolation,
shared skills/equipment/passives/echoes, every camera view, death/revival, gamepad input and phone layout/touch input.
Tests use Chromium and a simulated standard gamepad; physical devices were not available.

`npm run character:check -- codex` draws the actual rig into its character sheet (every state in every view, with numbers for size, contrast and motion:
`check-output/sheet-codex.png`), and the playground's yard plays it live.
No generated image or external asset is substituted for the playable model.
